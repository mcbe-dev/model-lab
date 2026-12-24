# Adapted from mcbe-dev/wiki trials/render-masks at 8f696889.
"""Fold summon and death crossing times into a shared UV layout."""
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image
import model as M

STEP = 60


def crossing(faces, bones, anim, plane, rising, slack):
    """Per face the range of frames in which each texel may switch, and the clock window it covers.

    Frame 0 is never visible and the last frame always visible. Inside a range the texel is within slack of the plane.
    """
    count = round(anim["animation_length"] * STEP)
    times = (np.arange(count) + .5) / STEP
    turns = [anim]  # Portal rotations are numeric keyframes on the same clock.
    quads = np.array([[[q[:, 1] for q in M.posed(faces, M.pose(bones, a, t))] for t in (times[::-1] if rising else times)]
                      for a in turns]) - plane
    frames = np.arange(count + 1)[:, None, None]
    ranges = []
    for f, quad in zip(faces, np.moveaxis(quads, 2, 0)):
        w, h = f["cell"][2:]
        u, v = (np.arange(w) + .5) / w, ((np.arange(h) + .5) / h)[:, None]
        a, b, c, d = (quad[..., k, None, None] for k in range(4))
        height = (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v
        cost = np.where(height >= 0, -1, 1).sum(0).cumsum(0)
        best = np.concatenate([np.zeros((1, h, w), int), cost]).argmin(0)
        far = np.abs(height.mean(0)) > slack
        early = np.where(np.concatenate([np.ones((1, h, w), bool), far]) & (frames <= best), frames, 0).max(0)
        late = np.where(np.concatenate([far, np.ones((1, h, w), bool)]) & (frames >= best), frames, count).min(0)
        ranges.append(np.stack([early, best, late]).astype(float))
    return ranges, count


def fit(cell, axis):
    """Fewest texels along an axis whose ranges still overlap. cell is early, best, late x height x width x clip."""
    n = cell.shape[axis]
    fine = np.repeat(np.moveaxis(cell, axis, 1), 4, 1)
    for k in range(1, n):
        start = np.searchsorted(((np.arange(4 * n) + .5) * k / (4 * n)).astype(int), np.arange(k))
        early, late = np.maximum.reduceat(fine[0], start), np.minimum.reduceat(fine[2], start)
        if (early <= late).all():
            size = np.diff(np.append(start, 4 * n)).reshape(-1, *[1] * (fine.ndim - 2))
            return np.moveaxis(np.stack([early, np.add.reduceat(fine[1], start) / size, late]), 1, axis)
    return cell


def shrink(cells):
    """Return a signed UV rectangle per cell and a sheet of height x width x clip.

    A face of a cube crosses the plane along straight lines, so most cells need few texels along one axis.
    Equal and mirrored cells share texels.
    """
    unique, uses = {}, []
    for cell in cells:
        early, best, late = fit(fit(cell, 1), 2)
        small = np.rint(best).clip(early, late).astype(int)
        for fy, fx in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
            turned = small[::fy, ::fx]
            key = turned.shape, turned.tobytes()
            if key in unique:
                break
        else:
            fy = fx = 1
            key = small.shape, small.tobytes()
            unique[key] = small
        uses.append((key, fy, fx))
    grow = lambda n: n + 2 * (n > 1)
    order = sorted(unique, key=lambda k: (-k[0][0], -k[0][1]))
    best = None
    for width in (2 ** i for i in range(4, 11)):
        if width < max(grow(k[0][1]) for k in order):
            continue
        x = y = row = 0
        spots = {}
        for key in order:
            h, w = grow(key[0][0]), grow(key[0][1])
            if x + w > width:
                x, y, row = 0, y + row, 0
            spots[key] = x, y
            x, row = x + w, max(row, h)
        height = 2 ** int(np.ceil(np.log2(y + row)))
        if best is None or (width * height, abs(width - height)) < (best[0] * best[1], abs(best[0] - best[1])):
            best = width, height, spots
    width, height, spots = best
    sheet = np.zeros((height, width, cells[0].shape[3]), int)
    for key, (x, y) in spots.items():
        c = unique[key]
        c = np.pad(c, [(int(n > 1),) * 2 for n in c.shape[:2]] + [(0, 0)], "edge")
        sheet[y:y + c.shape[0], x:x + c.shape[1]] = c
    rects = []
    for key, fy, fx in uses:
        rect = []
        for at, n, sign in zip(spots[key], key[0][1::-1], (fx, fy)):
            a, size = (at + 1, n) if n > 1 else (at + .25, .5)
            rect.append((a, size) if sign > 0 else (a + size, -size))
        rects.append((rect[0][0], rect[1][0], rect[0][1], rect[1][1]))
    return rects, sheet


def encode(last, count, rising):
    """Alpha per texel and the clock window it covers. Alpha 128 to 254 is a time, 0 is never and 255 always visible."""
    inside = last[(last > 0) & (last < count)]
    first, final = (inside.min() - 1, inside.max() + 1) if inside.size else (0, count)
    alpha = np.rint(128 + 126 * (last - first) / (final - first)).clip(128, 254)
    alpha[last == 0], alpha[last == count] = 0, 255
    window = [first / STEP, final / STEP]
    if rising:
        window = [(count - final) / STEP, (count - first) / STEP]
    return alpha.astype(np.uint8), window


def threshold(clock, window, rising):
    low, high = window
    passed = f"({high:.4f} - {clock})" if rising else f"({clock} - {low:.4f})"
    return f"math.clamp(0.502 + 0.494 * {passed} / {high - low:.4f}, 0.502, 0.998)"



def bake(out, density):
    keep = lambda name: not name.startswith(("fx_", "portal"))
    geo, bones, faces = M.load(out / "body.json", keep)
    source = json.loads((out / "clips.json").read_text("utf-8"))
    clips = {"summon": "v.void_wake", "death": "v.void_fade"}
    event = {"description": dict(geo["description"])}
    event["description"]["identifier"] += "_event"
    spawn, death = clips
    plane, slack = 0, .25
    texture = out / "art.png"
    art = M.atlas(faces, texture, density)
    ranges, counts = zip(*(crossing(faces, bones, source[clip], plane, clip == spawn, slack) for clip in clips))
    cells = [np.stack(r, -1) for r in zip(*ranges)]
    for f, cell in zip(faces, cells):
        x, y, w, h = f["cell"]
        cell[:, art[y:y + h, x:x + w, 3] == 0] = 0
    rects, sheet = shrink(cells)
    for f, rect in zip(faces, rects):
        f["cell"] = rect
    event["description"].update(texture_width=sheet.shape[1], texture_height=sheet.shape[0])
    event["bones"] = M.geometry_bones(bones, faces, keep)
    tests = {}
    for i, (clip, clock) in enumerate(clips.items()):
        alpha, window = encode(sheet[..., i], counts[i], clip == spawn)
        image = np.full((*alpha.shape, 4), 255, np.uint8)
        image[..., 3] = alpha
        image[alpha == 0] = 0
        file = clip
        Image.fromarray(image, "RGBA").save(out / (file + ".png"), optimize=True)

        tests[clip] = threshold(clock, window, clip == spawn)
    fade = clips["death"]
    limit = f"0.5 / ({fade} > 0.0 ? {tests[death]} : {tests[spawn]})"
    (out / "mask.json").write_text(json.dumps(dict(geometry=event, alpha=limit), separators=(",", ":")), "utf-8")


if __name__ == "__main__":
    bake(Path(sys.argv[1]), int(sys.argv[2]))
