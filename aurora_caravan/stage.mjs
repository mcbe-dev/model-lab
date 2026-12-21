import {hiddenFaces} from '../_build/faces.mjs'
import {PNG} from 'pngjs'
import {thrustAlpha} from './kart-thrust.mjs'
import {transforms, cubeSpace, bounds} from './rig.mjs'

const {sin, cos} = Math
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const faces = [
 [[0, 0, -1], [1, 0, 0], [0, -1, 0], 1, 1], [[0, 0, 1], [-1, 0, 0], [0, -1, 0], 3, 1],
 [[1, 0, 0], [0, 0, 1], [0, -1, 0], 2, 1], [[-1, 0, 0], [0, 0, -1], [0, -1, 0], 0, 1],
 [[0, 1, 0], [1, 0, 0], [0, 0, -1], 1, 0], [[0, -1, 0], [1, 0, 0], [0, 0, 1], 4, 0]
]

export function axes(yaw, pitch) {
 return {
  view: [sin(yaw) * cos(pitch), sin(pitch), -cos(yaw) * cos(pitch)],
  right: [cos(yaw), 0, sin(yaw)],
  up: [-sin(yaw) * sin(pitch), cos(pitch), cos(yaw) * sin(pitch)]
 }
}
export function fit(points, yaw, pitch, aspect = 1, margin = 1.14) {
 const {right, up} = axes(yaw, pitch)
 const {low, high} = bounds(points.map(p => [dot(p, right), dot(p, up)]))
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
  const q = Math.max(0, 1 - 1.5 * (((x - W * .48) / W) ** 2 + ((y - H * .4) / H) ** 2))
  color.set([12 + 24 * q, 58 + 62 * q, 60 + 46 * q, 255], 4 * (y * W + x))
 }

 function shadow([x, y, z], rx, ry, strength) {
  const [cx, cy] = project([x, y, z])
  const [a, b] = [rx * scale, ry * scale]
  for (let j = Math.max(0, Math.floor(cy - b)); j < Math.min(H, cy + b); j++) for (let i = Math.max(0, Math.floor(cx - a)); i < Math.min(W, cx + a); i++) {
   const v = Math.max(0, 1 - ((i - cx) / a) ** 2 - ((j - cy) / b) ** 2) ** 1.5 * strength
   const k = 4 * (j * W + i)
   color[k] *= 1 - v
   color[k + 1] *= 1 - v
   color[k + 2] *= 1 - v * .8
  }
 }

 function place({bones, texture}, pose, {at = [0, 0, 0], turn = 0, shade = 1} = {}) {
  const orient = ([x, y, z]) => [x * cos(turn) + z * sin(turn), y, z * cos(turn) - x * sin(turn)]
  const space = transforms(bones, pose)
  const hidden = hiddenFaces(bones, texture)
  for (const {name, cubes} of bones) for (const cube of cubes) {
   const local = cubeSpace(cube), [cw, ch, cd] = cube.size, [u, v] = cube.uv
   const skip = hidden.get(cube)
   const world = p => orient(space[name](local(p))).map((n, i) => n + at[i])
   for (const [normal, horizontal, vertical, column, row] of faces) {
    if (skip?.has(column + row * 5)) continue
    const facing = orient(space[name](local(normal, true), true))
    if (dot(view, facing) < 1e-6) continue
    const [o, r, d] = [[-1, -1], [1, -1], [-1, 1]].map(([i, j]) => project(world(normal.map((n, k) => n + i * horizontal[k] + j * vertical[k]))))
    const A = r.map((n, i) => n - o[i]), B = d.map((n, i) => n - o[i]), area = A[0] * B[1] - A[1] * B[0]
    if (Math.abs(area) < 1e-8) continue
    const xs = [o[0], r[0], d[0], r[0] + B[0]], ys = [o[1], r[1], d[1], r[1] + B[1]]
    const light = shade * (.86 + dot(facing, [-.15, .18, -.13]))
    const left = [0, cd, cd + cw, 2 * cd + cw, cd + cw][column], columns = row && column % 2 === 0 ? cd : cw, rows = row ? ch : cd
    const x1 = Math.min(W, Math.ceil(Math.max(...xs))), y1 = Math.min(H, Math.ceil(Math.max(...ys)))
    for (let y = Math.max(0, Math.floor(Math.min(...ys))); y < y1; y++) for (let x = Math.max(0, Math.floor(Math.min(...xs))); x < x1; x++) {
     const dx = x + .5 - o[0], dy = y + .5 - o[1]
     const i = (dx * B[1] - dy * B[0]) / area, j = (dy * A[0] - dx * A[1]) / area
     if (i < 0 || i >= 1 || j < 0 || j >= 1) continue
     const z = o[2] + i * A[2] + j * B[2], cell = y * W + x
     if (z < depth[cell]) continue
     const texel = 4 * ((v + cd * row + Math.floor(j * rows)) * texture.width + u + left + Math.floor(i * columns))
     const alpha = texture.data[texel + 3]
     if (!alpha) continue
     depth[cell] = z
     const emission = 1 - alpha / 255
     const level = light + (1.04 - light) * emission
     for (let c = 0; c < 3; c++) color[4 * cell + c] = texture.data[texel + c] * level
     color[4 * cell + 3] = 255
     glow[cell] = emission
    }
   }
  }
 }

 function sparks(sprites) {
  const stack = sprites.map(p => {
   const at = project(p.xyz), tip = project(p.xyz.map((c, i) => c + 2 * p.forward[i]))
   const dx = tip[0] - at[0], dy = tip[1] - at[1], norm = Math.hypot(dx, dy)
   return {...p, at, axis: norm > .0001 ? [dx / norm, dy / norm] : [1, 0]}
  }).sort((a, b) => a.at[2] - b.at[2])
  for (const {at: [sx, sy, z], axis: [ax, ay], rgb, alpha, radius, stretch, spark, alphaSample} of stack) {
   const r = Math.max(1, radius * scale), wing = r * stretch, extent = Math.hypot(wing, r)
   for (let y = Math.max(0, Math.floor(sy - extent)); y < Math.min(H, Math.ceil(sy + extent)); y++) {
    for (let x = Math.max(0, Math.floor(sx - extent)); x < Math.min(W, Math.ceil(sx + extent)); x++) {
     const i = y * W + x
     if (z < depth[i]) continue
     const dx = x + .5 - sx, dy = y + .5 - sy
     const a = alpha * (alphaSample ?? thrustAlpha)(.5 + (dx * ax + dy * ay) / (2 * wing), .5 + (-dx * ay + dy * ax) / (2 * r), spark)
     for (let c = 0; c < 3; c++) color[4 * i + c] += (rgb[c] - color[4 * i + c]) * a
    }
   }
  }
 }

 function halo(radius, strength) {
  let light = new Float32Array(W * H * 3)
  for (let i = 0; i < W * H; i++) if (glow[i] > .35) for (let c = 0; c < 3; c++) light[3 * i + c] = color[4 * i + c] * glow[i]
  const r = Math.round(radius * scale)
  for (let pass = 0; pass < 2; pass++) light = blur(blur(light, W, H, r, 1), W, H, r, 0)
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
 function dot2(x, y, size, rgb, level) {
  for (let j = Math.floor(y); j < y + size; j++) for (let i = Math.floor(x); i < x + size; i++) {
   if (i < 0 || j < 0 || i >= W || j >= H) continue
   for (let c = 0; c < 3; c++) color[4 * (j * W + i) + c] = rgb[c]
   glow[j * W + i] = level
  }
 }
 function veil(x, y, w, h, rgb, strength) {
  for (let j = Math.max(0, Math.floor(y)); j < Math.min(H, y + h); j++) for (let i = Math.max(0, Math.floor(x)); i < Math.min(W, x + w); i++) {
   const share = strength * Math.max(0, (j - y) / h) ** 1.4 * Math.min(1, (y + h - j) / (h * .12))
   for (let c = 0; c < 3; c++) color[4 * (j * W + i) + c] += (rgb[c] - color[4 * (j * W + i) + c]) * share
  }
 }
 return {place, sparks, shadow, halo, finish, pixel: dot2, veil, W, H}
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
