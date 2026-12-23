// Offline software renderer: nearest-neighbor texels, one light, soft glow and supersampling.
import {PNG} from 'pngjs'
import {hiddenFaces} from '../_build/faces.mjs'
import {transforms, cubeSpace, bounds, dot, hidden} from './rig.mjs'

const {sin, cos} = Math
const faces = [
 [[0, 0, -1], [1, 0, 0], [0, -1, 0], 1, 1], [[0, 0, 1], [-1, 0, 0], [0, -1, 0], 3, 1],
 [[1, 0, 0], [0, 0, 1], [0, -1, 0], 2, 1], [[-1, 0, 0], [0, 0, -1], [0, -1, 0], 0, 1],
 [[0, 1, 0], [1, 0, 0], [0, 0, -1], 1, 0], [[0, -1, 0], [1, 0, 0], [0, 0, 1], 4, 0]
]
const axes = (yaw, pitch) => ({
 view: [sin(yaw) * cos(pitch), sin(pitch), -cos(yaw) * cos(pitch)], right: [cos(yaw), 0, sin(yaw)],
 up: [-sin(yaw) * sin(pitch), cos(pitch), cos(yaw) * sin(pitch)]
})
export function fit(points, yaw, pitch, aspect = 1, margin = 1.14) {
 const {right, up} = axes(yaw, pitch), {low, high} = bounds(points.map(p => [dot(p, right), dot(p, up)]))
 return {
  span: margin * Math.max(high[0] - low[0], (high[1] - low[1]) * aspect),
  center: [(low[0] + high[0]) / 2, (low[1] + high[1]) / 2]
 }
}

export function stage(w, h, {yaw, pitch, span, center}, {backdrop = true, quality = 1} = {}) {
 const W = w * quality, H = h * quality, scale = W / span
 const color = new Float32Array(W * H * 4), glow = new Float32Array(W * H), depth = new Float64Array(W * H).fill(-Infinity)
 const {view, right, up} = axes(yaw, pitch)
 const project = p => [W / 2 + (dot(p, right) - center[0]) * scale, H / 2 - (dot(p, up) - center[1]) * scale, dot(p, view)]
 if (backdrop) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const q = Math.max(0, 1 - 1.5 * (((x - W * .48) / W) ** 2 + ((y - H * .42) / H) ** 2)), low = y / H
  color.set([24 + 44 * q + 12 * low, 18 + 24 * q + 5 * low, 38 + 50 * q + 6 * low, 255], 4 * (y * W + x))
 }
 function shadow(at, rx, ry, strength) {
  const [cx, cy] = project(at), a = rx * scale, b = ry * scale
  for (let j = Math.max(0, Math.floor(cy - b)); j < Math.min(H, cy + b); j++) for (let i = Math.max(0, Math.floor(cx - a)); i < Math.min(W, cx + a); i++) {
   const v = Math.max(0, 1 - ((i - cx) / a) ** 2 - ((j - cy) / b) ** 2) ** 1.5 * strength, k = 4 * (j * W + i)
   for (let c = 0; c < 3; c++) color[k + c] *= 1 - v
  }
 }
 // Light spilled on the floor or a wall.
 function pool(at, rx, ry, strength, rgb) {
  const [cx, cy] = project(at), a = rx * scale, b = ry * scale
  for (let j = Math.max(0, Math.floor(cy - b)); j < Math.min(H, cy + b); j++) for (let i = Math.max(0, Math.floor(cx - a)); i < Math.min(W, cx + a); i++) {
   const v = Math.max(0, 1 - ((i - cx) / a) ** 2 - ((j - cy) / b) ** 2) ** 2 * strength, k = 4 * (j * W + i)
   for (let c = 0; c < 3; c++) color[k + c] += rgb[c] * v
  }
 }
 function place({bones, texture}, pose, {at = [0, 0, 0], turn = 0, shade = 1, scale: size = 1} = {}) {
  const orient = ([x, y, z]) => [x * cos(turn) + z * sin(turn), y, z * cos(turn) - x * sin(turn)]
  const space = transforms(bones, pose), covered = hiddenFaces(bones, texture)
  for (const bone of bones) {
   if (hidden(bone, bones, pose)) continue
   for (const cube of bone.cubes) {
    const local = cubeSpace(cube), [cw, ch, cd] = cube.size, [u, v] = cube.uv, skip = covered.get(cube)
    const world = p => orient(space[bone.name](local(p))).map((n, i) => n * size + at[i])
    for (const [normal, horizontal, vertical, column, row] of faces) {
     if (skip?.has(column + row * 5)) continue
     const facing = orient(space[bone.name](local(normal, true), true))
     if (dot(view, facing) < 1e-6) continue
     const [o, r, d] = [[-1, -1], [1, -1], [-1, 1]].map(([i, j]) => project(world(normal.map((n, k) => n + i * horizontal[k] + j * vertical[k]))))
     const A = r.map((n, i) => n - o[i]), B = d.map((n, i) => n - o[i]), area = A[0] * B[1] - A[1] * B[0]
     if (Math.abs(area) < 1e-8) continue
     const xs = [o[0], r[0], d[0], r[0] + B[0]], ys = [o[1], r[1], d[1], r[1] + B[1]]
     const light = shade * (.86 + dot(facing, [-.15, .18, -.13]))
     const left = [0, cd, cd + cw, 2 * cd + cw, cd + cw][column], columns = row && column % 2 === 0 ? cd : cw, rows = row ? ch : cd
     const x0 = Math.max(0, Math.floor(Math.min(...xs))), x1 = Math.min(W, Math.ceil(Math.max(...xs))), y1 = Math.min(H, Math.ceil(Math.max(...ys)))
     for (let y = Math.max(0, Math.floor(Math.min(...ys))); y < y1; y++) for (let x = x0; x < x1; x++) {
      const dx = x + .5 - o[0], dy = y + .5 - o[1]
      const i = (dx * B[1] - dy * B[0]) / area, j = (dy * A[0] - dx * A[1]) / area
      if (i < 0 || i >= 1 || j < 0 || j >= 1) continue
      const z = o[2] + i * A[2] + j * B[2], cell = y * W + x
      if (z < depth[cell]) continue
      const texel = 4 * ((v + cd * row + Math.floor(j * rows)) * texture.width + u + left + Math.floor(i * columns)), alpha = texture.data[texel + 3]
      if (!alpha) continue
      depth[cell] = z
      const emission = 1 - alpha / 255, level = light + (1.04 - light) * emission
      for (let c = 0; c < 3; c++) color[4 * cell + c] = texture.data[texel + c] * level
      color[4 * cell + 3] = 255
      glow[cell] = emission
     }
    }
   }
  }
 }
 function sparks(list) {
  for (const {xyz, radius, rgb, alpha, mask} of list) {
   const [sx, sy, z] = project(xyz), r = Math.max(1, radius * scale)
   for (let y = Math.max(0, Math.floor(sy - r)); y < Math.min(H, Math.ceil(sy + r)); y++) for (let x = Math.max(0, Math.floor(sx - r)); x < Math.min(W, Math.ceil(sx + r)); x++) {
    const k = y * W + x, a = alpha * mask(.5 + (x + .5 - sx) / (2 * r), .5 + (y + .5 - sy) / (2 * r))
    if (z < depth[k] || !a) continue
    for (let c = 0; c < 3; c++) color[4 * k + c] += (rgb[c] - color[4 * k + c]) * a
   }
  }
 }
 function halo(radius, strength) {
  let light = new Float32Array(W * H * 3)
  for (let i = 0; i < W * H; i++) if (glow[i] > .35) for (let c = 0; c < 3; c++) light[3 * i + c] = color[4 * i + c] * glow[i]
  const r = Math.max(1, Math.round(radius * scale))
  for (let pass = 0; pass < 2; pass++) light = blur(blur(light, W, H, r, true), W, H, r, false)
  for (let i = 0; i < W * H; i++) for (let c = 0; c < 3; c++) color[4 * i + c] += light[3 * i + c] * strength * (1 - glow[i] * .6)
 }
 function finish() {
  const image = new PNG({width: w, height: h}), n = quality * quality
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 4; c++) {
   let sum = 0
   for (let j = 0; j < quality; j++) for (let i = 0; i < quality; i++) sum += Math.min(255, color[4 * ((y * quality + j) * W + x * quality + i) + c])
   image.data[4 * (y * w + x) + c] = Math.round(sum / n)
  }
  return image
 }
 return {place, sparks, shadow, pool, halo, finish, project, scale, W, H, color, glow}
}

function blur(source, W, H, radius, horizontal) {
 const out = new Float32Array(source.length), weight = 1 / (2 * radius + 1)
 const [lines, length, step, jump] = horizontal ? [H, W, 1, W] : [W, H, W, 1]
 for (let line = 0; line < lines; line++) for (let c = 0; c < 3; c++) {
  let sum = 0
  const at = i => i < 0 || i >= length ? 0 : source[3 * (line * jump + i * step) + c]
  for (let i = -radius; i <= radius; i++) sum += at(i)
  for (let i = 0; i < length; i++) {
   out[3 * (line * jump + i * step) + c] = sum * weight
   sum += at(i + radius + 1) - at(i - radius)
  }
 }
 return out
}
