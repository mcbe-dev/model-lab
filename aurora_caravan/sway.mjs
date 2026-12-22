import {rotate, cubeSpace} from './rig.mjs'
import {angles, whole} from './limbs.mjs'

// Soft parts: ears, tails, scarf ends, bells and lanterns. A motion lists them
// under `soft`, and the builder hangs a damped spring on each one after it has
// sampled the clip. The part follows its authored pose late, overshoots and
// settles, so clips only animate what the creature moves on purpose.
//
// freq   swings per second. An ear is about 6, a tail 3, a lantern 1.5.
// damp   how fast a swing dies out. 1 never overshoots.
// hang   share that hangs plumb instead of following the parent's tilt.
// limit  widest swing in degrees from the authored pose.
// thick  half the thickness that rests on the floor.
// slack  share of `p.limp` the part feels. Ears keep their shape with a small one.
const {sin, cos, PI, max, min, hypot, acos} = Math
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const add = (a, b) => a.map((v, i) => v + b[i])
const scale = (a, k) => a.map(v => v * k)
const normal = a => scale(a, 1 / (hypot(...a) || 1))
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const unit = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const down = [0, -1, 0]
// Matrices are lists of three turned axes.
const times = (m, v) => [0, 1, 2].map(i => m[0][i] * v[0] + m[1][i] * v[1] + m[2][i] * v[2])
const product = (a, b) => b.map(axis => times(a, axis))
const transpose = m => [0, 1, 2].map(i => m.map(axis => axis[i]))
const matrix = ([a, b, c]) => unit.map(axis => rotate(axis, [-a, b, -c].map(v => v * PI / 180)))
function turn(from, to) {
 const axis = cross(from, to), c = dot(from, to), s = hypot(...axis)
 if (s < 1e-6) return unit
 const [x, y, z] = scale(axis, 1 / s), k = 1 - c
 return transpose([[c + x * x * k, x * y * k - z * s, x * z * k + y * s], [y * x * k + z * s, c + y * y * k, y * z * k - x * s], [z * x * k - y * s, z * y * k + x * s, c + z * z * k]])
}
function limited(from, to, limit) {
 const angle = acos(max(-1, min(1, dot(from, to)))), most = limit * PI / 180
 if (angle <= most) return to
 const side = normal(add(to, scale(from, -dot(from, to))))
 return add(scale(from, cos(most)), scale(side, sin(most)))
}

// The far end of a bone: the next soft bone hung from it, or its own boxes.
function tip(bones, bone, soft) {
 const next = bones.find(b => b.parent === bone.name && soft[b.name])
 if (next) {
  const to = next.pivot.map((v, i) => v - bone.pivot[i])
  if (hypot(...to) > 1) return to
 }
 const mass = bone.cubes.map(c => c.origin.map((v, i) => v + c.size[i] / 2 - bone.pivot[i]))
 const weight = bone.cubes.map(c => c.size.reduce((n, v) => n * max(1, v), 1)), total = weight.reduce((a, b) => a + b, 0)
 const center = [0, 1, 2].map(i => mass.reduce((n, m, k) => n + m[i] * weight[k], 0) / (total || 1))
 return hypot(...center) > .5 ? scale(center, max(1, 2.5 / hypot(...center))) : [0, -3, 0]
}

// How far the boxes of a bone reach along its own rod.
const length = (bone, rod) => max(1, ...bone.cubes.flatMap(cube => {
 const local = cubeSpace(cube)
 return corners.map(c => dot(rod, local(c).map((v, i) => v - bone.pivot[i])))
}))
const corners = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x, y, z])))

const parts = 5
export function soften(bones, frames, soft, {step, loop, settle}) {
 const count = frames.length, poses = frames.map(f => whole(f.pose)), rest = {position: [0, 0, 0], rotation: [0, 0, 0]}
 const loose = bones.filter(b => soft[b.name]).map(b => ({bone: b, reach: tip(bones, b, soft), ...{freq: 3, damp: .4, hang: 0, limit: 45, thick: 1, slack: 1}, ...soft[b.name]}))
 for (const l of loose) l.far = length(l.bone, normal(l.reach))
 const byName = new Map(loose.map(l => [l.bone.name, l])), dt = step / parts
 const frameAt = (i, share) => {
  const a = poses[i], b = poses[loop ? (i + 1) % count : min(count - 1, i + 1)]
  return name => {
   const [p, q] = [a[name] ?? rest, b[name] ?? rest]
   return {position: mix(p.position, q.position, share), rotation: mix(p.rotation, q.rotation, share)}
  }
 }
 const passes = loop ? Math.ceil(6 / (count * step)) + 1 : 1
 for (let pass = 0; pass < passes; pass++) for (let i = 0; i < count; i++) for (let part = 0; part < parts; part++) {
  const at = frameAt(i, part / parts), world = {}
  // A gesture hands its soft parts back in the authored pose.
  const fade = settle ? min(1, max(0, (count - 1 - i - part / parts) * step / .3)) : 1
  for (const {name, pivot, parent} of bones) {
   const up = world[parent] ?? {axes: unit, at: [0, 0, 0], from: [0, 0, 0]}
   const {position, rotation} = at(name), own = matrix(rotation)
   const spot = add(up.at, times(up.axes, add(pivot.map((v, k) => v - up.from[k]), position)))
   let axes = product(up.axes, own)
   const l = byName.get(name)
   if (l) {
    const limp = (frames[i].stance.limp ?? 0) * l.slack
    const size = hypot(...l.reach), rod = scale(l.reach, 1 / size), posed = times(axes, rod)
    const plumb = max(l.hang, 0), goal = normal(mix(mix(posed, times(own, rod), plumb), down, limp * .8))
    const w = 2 * PI * l.freq * (1 - .45 * limp), target = add(spot, scale(goal, size))
    if (!l.end) [l.end, l.speed] = [target, [0, 0, 0]]
    const push = l.end.map((v, k) => w * w * (target[k] - v) - 2 * l.damp * w * l.speed[k])
    l.speed = add(l.speed, scale(push, dt))
    const free = add(l.end, scale(l.speed, dt))
    let way = limited(posed, normal(add(free, scale(spot, -1))), limp ? l.limit + (170 - l.limit) * limp : l.limit)
    // The tip comes to rest on the floor instead of sinking through it.
    const low = (l.thick - spot[1]) / l.far
    if (way[1] < low && low < .98) {
     const side = hypot(way[0], way[2]), flat = Math.sqrt(1 - low * low)
     way = side > 1e-3 ? [way[0] / side * flat, low, way[2] / side * flat] : normal([0, low, flat])
    }
    const end = add(spot, scale(way, size))
    // Only the part of the speed across the rod survives, so the swing stays round.
    l.speed = scale(add(end, scale(l.end, -1)), 1 / dt)
    l.end = end
    const shown = fade < 1 ? normal(mix(posed, way, fade)) : way
    axes = product(turn(posed, shown), axes)
    if (!part && pass === passes - 1) {
     const local = angles(product(transpose(up.axes), axes))
     ;((frames[i].soft ??= {})[name] = [-local[0], local[1], -local[2]])
    }
   }
   world[name] = {axes, at: spot, from: pivot}
  }
 }
 for (const f of frames) {
  for (const [name, rotation] of Object.entries(f.soft)) (f.pose[name] ??= {}).rotation = rotation
  delete f.soft
 }
}

// Solved angles are read back from a matrix. Pick the reading closest to the
// frame before, so no part spins the long way round between two keys.
export function steady(frames, names) {
 for (let i = 1; i < frames.length; i++) for (const name of names) {
  const channels = frames[i].pose[name], last = frames[i - 1].pose[name]?.rotation
  if (!channels?.rotation || !last) continue
  const [a, b, c] = channels.rotation, near = (v, k) => v - 360 * Math.round((v - last[k]) / 360)
  const ways = [[a, b, c], [a + 180, 180 - b, c + 180]].map(way => way.map(near))
  const [one, two] = ways.map(way => way.reduce((n, v, k) => n + Math.abs(v - last[k]), 0))
  channels.rotation = two < one - 1 ? ways[1] : ways[0]
 }
}
