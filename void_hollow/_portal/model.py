# Adapted from mcbe-dev/wiki trials/render-masks at 8f696889.
"""Bedrock geometry posed and rasterised offline. Editor space mirrors the file's X axis."""
import json
import math
import numpy as np
from PIL import Image

FACES = {"east": (0, (2, 1), (-1, -1)), "west": (0, (2, 1), (1, -1)), "up": (1, (0, 2), (1, 1)),
         "down": (1, (0, 2), (1, -1)), "south": (2, (0, 1), (1, -1)), "north": (2, (0, 1), (-1, -1))}
SIDE = dict(east=1, west=-1, up=1, down=-1, south=1, north=-1)


def euler(deg):
    x, y, z = np.radians(deg)
    cx, sx, cy, sy, cz, sz = math.cos(x), math.sin(x), math.cos(y), math.sin(y), math.cos(z), math.sin(z)
    return (np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]]) @ np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
            @ np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]))


def flip(v):
    return np.array([-v[0], v[1], v[2]], float)


def file_rotation(v):
    return euler([-v[0], -v[1], v[2]])


def box_uv(uv, size):
    u, v = uv
    x, y, z = [math.floor(s + 1e-6) for s in size]
    return dict(east=[u, v + z, u + z, v + z + y], west=[u + z + x, v + z, u + 2 * z + x, v + z + y],
                up=[u + z + x, v + z, u + z, v],
                down=[u + z + 2 * x, v, u + z + x, v + z] if y == 0 else [u + z + 2 * x, v + z, u + z + x, v],
                south=[u + 2 * z + x, v + z, u + 2 * z + 2 * x, v + z + y], north=[u + z, v + z, u + z + x, v + z + y])


def load(path, keep=lambda name: True):
    geo = json.load(open(path, encoding="utf-8"))["minecraft:geometry"][0]
    bones = {b["name"]: b for b in geo["bones"]}
    faces = []
    for b in geo["bones"]:
        if not keep(b["name"]):
            continue
        for ci, c in enumerate(b.get("cubes", [])):
            size = np.array(c["size"], float)
            lo = flip(c["origin"]) - [size[0], 0, 0]
            grow = size + 2 * c.get("inflate", 0)
            mid = lo + size / 2
            rot = file_rotation(c.get("rotation", [0, 0, 0]))
            pivot = flip(c.get("pivot", [0, 0, 0]))
            rects = box_uv(c["uv"], c["size"]) if isinstance(c["uv"], list) else {}
            if not rects:
                for n, f in c["uv"].items():
                    (u, v), (s, t) = f["uv"], f["uv_size"]
                    rects[n] = [u + s, v + t, u, v] if n in ("up", "down") else [u, v, u + s, v + t]
            for n, rect in rects.items():
                axis, (ua, va), (ud, vd) = FACES[n]
                w, h = grow[ua], grow[va]
                if w <= 0 or h <= 0 or rect[0] == rect[2] or rect[1] == rect[3]:
                    continue
                corners = []
                for v in (-.5, .5):
                    for u in (-.5, .5):
                        p = np.zeros(3)
                        p[axis] = SIDE[n] * grow[axis] / 2
                        p[ua], p[va] = u * w * ud, v * h * vd
                        corners.append(rot @ (mid + p - pivot) + pivot)
                faces.append(dict(bone=b["name"], cube=ci, name=n, size=(w, h), rect=rect, corners=np.array(corners)))
    return geo, bones, faces


def sample(track, t):
    if isinstance(track, list):
        return np.array(track, float)
    keys = sorted((float(k), v) for k, v in track.items())
    if t <= keys[0][0]:
        return np.array(keys[0][1], float)
    for (a, p), (b, q) in zip(keys, keys[1:]):
        if t <= b:
            return np.array(p, float) + (np.array(q, float) - p) * (t - a) / (b - a)
    return np.array(keys[-1][1], float)


def pose(bones, clip=None, t=0):
    out = {}

    def matrix(name):
        if name in out:
            return out[name]
        b = bones[name]
        m = matrix(b["parent"]) if b.get("parent") else np.eye(4)
        tracks = (clip or {}).get("bones", {}).get(name, {})
        rest = np.array(b.get("rotation", [0, 0, 0]), float)
        rot = rest + (sample(tracks["rotation"], t) if "rotation" in tracks else 0)
        pos = sample(tracks["position"], t) if "position" in tracks else np.zeros(3)
        scale = sample(tracks["scale"], t) if "scale" in tracks else np.ones(3)
        piv = flip(b.get("pivot", [0, 0, 0]))
        local = np.eye(4)
        local[:3, :3] = file_rotation(rot) @ np.diag(scale)
        local[:3, 3] = piv + flip(pos) - local[:3, :3] @ piv
        out[name] = m @ local
        return out[name]
    for n in bones:
        matrix(n)
    return out


def posed(faces, mats):
    return [(mats[f["bone"]] @ np.c_[f["corners"], np.ones(4)].T).T[:, :3] for f in faces]


def atlas(faces, texture, density=2, width=256, pad=1):
    """Give every face its own texels plus a border and resample the source texture into them."""
    src = np.array(Image.open(texture).convert("RGBA"))
    order = sorted(range(len(faces)), key=lambda i: -faces[i]["size"][1])
    x = y = row = 0
    for i in order:
        f = faces[i]
        w, h = [max(1, round(s * density)) for s in f["size"]]
        if x + w + 2 * pad > width:
            x, y, row = 0, y + row, 0
        f["cell"], f["pad"] = (x + pad, y + pad, w, h), pad
        x, row = x + w + 2 * pad, max(row, h + 2 * pad)
    height = 1
    while height < y + row:
        height *= 2
    out = np.zeros((height, width, 4), np.uint8)
    for f in faces:
        x, y, w, h = f["cell"]
        u0, v0, u1, v1 = f["rect"]
        us, vs = np.arange(-pad, w + pad).clip(0, w - 1) + .5, np.arange(-pad, h + pad).clip(0, h - 1) + .5
        us = np.floor(u0 + (u1 - u0) * us / w).astype(int).clip(0, src.shape[1] - 1)
        vs = np.floor(v0 + (v1 - v0) * vs / h).astype(int).clip(0, src.shape[0] - 1)
        out[y - pad:y + h + pad, x - pad:x + w + pad] = src[np.ix_(vs, us)]
    return out


def heights(faces, quads, shape):
    out = np.full(shape[:2], np.nan)
    for f, q in zip(faces, quads):
        x, y, w, h = f["cell"]
        pad = f["pad"]
        u, v = (np.arange(-pad, w + pad) + .5) / w, ((np.arange(-pad, h + pad) + .5) / h)[:, None]
        a, b, c, d = q[:, 1]
        out[y - pad:y + h + pad, x - pad:x + w + pad] = (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v
    return out


def geometry_bones(bones, faces, keep):
    """Rewrite the kept bones with one atlas cell per face."""
    cells = {(f["bone"], f["cube"], f["name"]): f["cell"] for f in faces}
    result = []
    for name, b in bones.items():
        if not keep(name):
            continue
        copy = {k: v for k, v in b.items() if k != "cubes"}
        cubes = []
        for ci, c in enumerate(b.get("cubes", [])):
            c = {k: v for k, v in c.items() if k not in ("uv", "mirror")}
            c["uv"] = {}
            for n in FACES:
                if (name, ci, n) in cells:
                    x, y, w, h = cells[name, ci, n]
                    c["uv"][n] = dict(uv=[x + w, y + h], uv_size=[-w, -h]) if n in ("up", "down") else dict(uv=[x, y], uv_size=[w, h])
            cubes.append(c)
        if cubes:
            copy["cubes"] = cubes
        result.append(copy)
    return result
