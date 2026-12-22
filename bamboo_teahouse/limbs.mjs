import {transforms, vertices, bounds, rotate, effect} from './rig.mjs'
import {hold} from './beats.mjs'

const {sin, cos, acos, asin, atan2, sqrt, exp, hypot, abs, max, min, PI} = Math
const degrees = angle => { const n = angle * 180 / PI % 360; return n > 180 ? n - 360 : n < -180 ? n + 360 : n }
const minus = (a, b) => a.map((v, i) => v - b[i])
const plus = (a, b) => a.map((v, i) => v + b[i])

// One foot through a stride. While `down`, `reach` runs from 1 to -1 at one constant speed, so a planted foot moves
// with the floor instead of skating over it. `rise` lifts it on the way forward, `peel` is the heel coming up first
// and `toe` the toes reaching for the next step. `duty` is the part of the cycle spent on the floor.
export function stride(u, delay = 0, duty = .6) {
 const t = ((u - delay) % 1 + 1) % 1, down = t < duty
 if (down) return {reach: 1 - 2 * t / duty, rise: 0, peel: 0, toe: 0, down}
 const s = (t - duty) / (1 - duty), pace = -2 * (1 - duty) / duty
 const reach = -1 + 2 * s * s * (3 - 2 * s) + pace * s * (1 - s) * (1 - 2 * s)
 return {reach, rise: sin(PI * s), peel: hold(s, 0, .22, .32, .75), toe: hold(s, .5, .78, .88, 1), down}
}
// A part that was knocked and rings out: `t` and `at` in seconds, `hz` swings per second.
export const ring = (t, at, hz = 3, fade = 5) => t <= at ? 0 : sin(2 * PI * hz * (t - at)) * exp(-fade * (t - at))

const unturn = ([x, y, z], [a, b, c]) => {
 [x, y] = [cos(c) * x + sin(c) * y, cos(c) * y - sin(c) * x];
 [x, z] = [cos(b) * x - sin(b) * z, cos(b) * z + sin(b) * x]
 return [x, cos(a) * y + sin(a) * z, cos(a) * z - sin(a) * y]
}
const handed = ([x, y, z]) => [-x * PI / 180, y * PI / 180, -z * PI / 180]

export function limbs(bones, pose) {
 const rig = Object.fromEntries(bones.map(b => [b.name, b]))
 const put = (name, {rotation = [0, 0, 0], position = [0, 0, 0]}) => {
  pose[name] = {...pose[name], rotation: [-rotation[0], rotation[1], -rotation[2]], position}
 }
 // A world point in the rest coordinates of `name`, undoing everything its ancestors do in this frame.
 function local(name, point) {
  if (!name) return point
  const {pivot, parent} = rig[name], {rotation = [0, 0, 0], position = [0, 0, 0], scale = [1, 1, 1]} = pose[name] ?? {}
  const turned = unturn(minus(minus(local(parent, point), position), pivot), handed(rotation))
  return turned.map((v, i) => v / scale[i] + pivot[i])
 }
 const world = (name, point) => transforms(bones, pose)[name](point)
 // Turns `arm` until `from` points at `to`. Legs swing in roll and pitch, arms that point forward in yaw and pitch.
 function aim(from, to, yaw) {
  const [x, y, z] = from, flat = hypot(y, z)
  if (yaw) {
   const v = max(-flat, min(flat, to[1])), w = sqrt(max(0, flat * flat - v * v)) * (to[2] > 0 ? 1 : -1)
   return [atan2(w, v) - atan2(z, y), atan2(to[0], to[2]) - atan2(x, w), 0]
  }
  const w = max(-flat, min(flat, to[2])), v = sqrt(max(0, flat * flat - w * w)) * (to[1] > 0 ? 1 : -1)
  return [atan2(w, v) - atan2(z, y), 0, atan2(to[1], to[0]) - atan2(v, x)]
 }
 // Bends `upper` and its child `lower` so that `tip`, a rest point carried by `lower`, meets the world point `goal`.
 // Without `lower` the single part turns toward the goal. What the bones cannot reach becomes a shift of the socket.
 // `bend` 1 sends the joint forward (a knee), -1 backward (a hock or an elbow).
 function reach(upper, lower, tip, goal, {bend = 1, yaw = false} = {}) {
  const hip = rig[upper].pivot, target = minus(local(rig[upper].parent, goal), hip)
  let arm = minus(tip, hip), fold = 0
  if (lower) {
   const knee = rig[lower].pivot, thigh = minus(knee, hip), shin = minus(tip, knee)
   const a = hypot(thigh[1], thigh[2]), b = hypot(shin[1], shin[2])
   const span = hypot(...target) ** 2 - arm[0] ** 2
   const now = atan2(shin[2], shin[1]) - atan2(thigh[2], thigh[1])
   const want = acos(max(-1, min(1, (span - a * a - b * b) / (2 * a * b))))
   fold = (bend > 0 ? -want : want) - now
   arm = plus(thigh, rotate(shin, [fold, 0, 0]))
  }
  const size = hypot(...arm) / hypot(...target), turn = aim(arm, target.map(v => v * size), yaw)
  const slip = minus(target, rotate(arm, turn))
  put(upper, {rotation: turn.map(degrees), position: slip})
  if (lower) put(lower, {rotation: [degrees(fold), 0, 0]})
 }
 const below = name => {
  const set = new Set([name])
  for (const b of bones) if (set.has(b.parent)) set.add(b.name)
  return set
 }
 const part = (leg, kinds) => kinds.map(kind => leg.replace(/^leg/, kind)).find(name => rig[name])
 function drawn(leg, shin, tip) {
  const usual = leg.includes('rear') ? -1 : 1
  if (!shin) return usual
  const [, y, z] = rig[leg].pivot, [, knee, at] = rig[shin].pivot, off = at - z - (tip[2] - z) * (y - knee) / (y - tip[1])
  return abs(off) < .05 ? usual : off < 0 ? 1 : -1
 }
 // Puts one foot on its rest spot plus an offset, whatever the body above it does. Call it after posing the body.
 // `leg_x` may carry `shin_x` and that `paw_x` or `foot_x`; the paw stays level unless it gets a pitch of its own.
 // The lowest point of the leg lands exactly `y` above the floor. Forward is negative z. The knee bends the way the
 // rest pose has it: forward when the shin pivot sits in front of the line from hip to foot, backward behind it.
 function foot(leg, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0, roll = 0, bend} = {}) {
  const shin = part(leg, ['shin']), paw = part(leg, ['paw', 'foot']), set = below(leg)
  const parts = bones.filter(b => set.has(b.name) && !effect(b.name)), own = b => set.has(b.name) && !effect(b.name)
  const sole = bounds(vertices(parts.map(b => ({...b, parent: undefined})), {}))
  const carrier = rig[shin ?? leg].cubes.length ? rig[shin ?? leg] : rig[leg]
  const {low, high} = bounds(vertices([{...carrier, parent: undefined}], {}))
  const tip = paw ? rig[paw].pivot : [(low[0] + high[0]) / 2, low[1], (low[2] + high[2]) / 2]
  bend ??= drawn(leg, shin, tip)
  // The tilt of the sole depends on the bend, so the height is searched: secant steps, never longer than one unit.
  let drop = -sole.low[1], last
  for (let pass = 0; pass < 16; pass++) {
   reach(leg, shin, tip, plus(tip, [x, y + drop, z]), {bend})
   if (paw) level(paw, pitch, yaw, roll)
   const gap = y - bounds(vertices(bones, pose, own)).low[1]
   if (abs(gap) < .005) break
   const slope = last && abs(last.gap - gap) > 1e-6 ? (drop - last.drop) / (last.gap - gap) : 1
   last = {drop, gap}
   drop += max(-1, min(1, gap * (slope > 0 ? slope : 1)))
  }
 }
 // Gives a part a fixed facing in the world, whatever its parents do.
 function level(name, pitch = 0, yaw = 0, roll = 0) {
  const lift = [pitch, yaw, roll].map(v => v * PI / 180), up = rig[name].parent, base = up ? local(up, [0, 0, 0]) : [0, 0, 0]
  const axis = v => up ? minus(local(up, rotate(v, lift)), base) : rotate(v, lift)
  const [X, Y, Z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis)
  put(name, {rotation: [atan2(Y[2], Z[2]), asin(max(-1, min(1, -X[2]))), atan2(X[1], X[0])].map(degrees), position: pose[name]?.position ?? [0, 0, 0]})
 }
 return {reach, foot, level, world, local}
}

// How fast the floor runs under the planted feet of a walk, in units per second.
export function floorSpeed(bones, frames, step) {
 const speeds = []
 for (const {name} of bones.filter(b => b.name.startsWith('leg_'))) {
  const limb = ['leg', 'shin', 'paw', 'foot'].map(part => name.replace('leg', part))
  const soles = frames.map(pose => {
   const points = vertices(bones, pose, b => limb.includes(b.name)), low = min(...points.map(p => p[1]))
   const sole = points.filter(p => p[1] < low + .1)
   return {low, z: sole.reduce((sum, p) => sum + p[2], 0) / sole.length}
  })
  const floor = min(...soles.map(s => s.low)) + .1
  for (let i = 1; i < soles.length; i++) if (soles[i].low < floor && soles[i - 1].low < floor) speeds.push((soles[i].z - soles[i - 1].z) / step)
 }
 // The median ignores the frames in which a foot lands or peels off.
 return speeds.sort((a, b) => a - b)[speeds.length >> 1]
}
