import {transforms, vertices, bounds, rotate, effect} from './rig.mjs'
import {smooth} from './beats.mjs'

const {sin, cos, acos, asin, atan2, hypot, max, min, PI} = Math
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const plus = (a, b, k = 1) => a.map((v, i) => v + b[i] * k)
const minus = (a, b) => a.map((v, i) => v - b[i])
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k)
const norm = v => { const n = hypot(...v) || 1; return v.map(c => c / n) }
const handed = ([x, y, z]) => [-x * PI / 180, y * PI / 180, -z * PI / 180]
// A frame is its three axes. Turning a vector by it, or back out of it.
const turned = (frame, v) => axes[0].map((_, i) => frame[0][i] * v[0] + frame[1][i] * v[1] + frame[2][i] * v[2])
const unturned = (frame, v) => frame.map(axis => dot(axis, v))
const degrees = angle => angle * 180 / PI
// The shortest turn from one direction to another, applied to a vector.
function swing(from, to, v, share = 1) {
 const axis = cross(from, to), size = hypot(...axis)
 if (size < 1e-7) return v
 const k = axis.map(c => c / size), a = atan2(size, dot(from, to)) * share
 return plus(plus(v.map(c => c * cos(a)), cross(k, v), sin(a)), k, dot(k, v) * (1 - cos(a)))
}
const depth = (rig, name) => rig[name].parent ? 1 + depth(rig, rig[name].parent) : 0

// The bones that hang, together with everything they carry.
export function loose(bones, parts = {}) {
 const names = new Set(Object.keys(parts))
 for (const {name, parent} of bones) if (names.has(parent)) names.add(name)
 return names
}

// Parts that hang or trail behind the body: a lantern, a bell, an ear, a chain of tail bones. Every part is a weight
// on a stick that chases the place where the pose puts it, so it lags, overshoots and settles in every clip, and a
// chain follows through from its root to its tip. The turn a clip gives such a bone is its resting place, not its path.
//   hz     swings per second: a lantern 1, a bell 2.5, a tail 2, an ear 4
//   fade   how fast it calms down: .1 rings for long, .5 settles at once, 1 never overshoots
//   hang   true for a part that gravity pulls straight down whatever the body does
//   limit  degrees it may leave its place, one number or [forward, backward, sideways]
//   gain   exaggerates the swing
// A key named after a clip overrides these in that clip, as in {hz: 1, fade: .1, hang: true, death: {limit: 20}}.
export function dangle(bones, frames, parts, {key, step, loop}) {
 const rig = Object.fromEntries(bones.map(b => [b.name, b]))
 const count = frames.length - 1, substeps = 12, dt = step / substeps
 for (const name of Object.keys(parts).sort((a, b) => depth(rig, a) - depth(rig, b))) {
  const {hz = 2, fade = .3, hang = false, limit = 45, gain = 1, ...clips} = parts[name]
  part(name, {hz, fade, hang, limit, gain, ...clips[key]})
 }
 function part(name, {hz, fade, hang, limit, gain}) {
  const {pivot, parent} = rig[name], family = loose(bones, {[name]: true})
  const own = ({name: bone}) => family.has(bone) && !effect(bone)
  const {low, high} = bounds(vertices(bones, undefined, own))
  const arm = minus(low.map((v, i) => (v + high[i]) / 2), pivot), length = max(1, hypot(...arm)), rest = norm(arm)
  // Where the pose puts the part in every frame: its socket, the frame it should have and the frame it hangs from.
  const goals = frames.map(pose => {
   const {position = [0, 0, 0], rotation = [0, 0, 0]} = pose[name] ?? {}
   const space = parent ? transforms(bones, pose)[parent] : v => v
   const base = axes.map(axis => space(axis, true)), socket = space(plus(pivot, position))
   const given = axes.map(axis => rotate(axis, handed(rotation)))
   const carried = given.map(axis => turned(base, axis))
   if (!hang) return {base, socket, frame: carried, carried}
   const ahead = turned(base, [0, 0, -1]), yaw = hypot(ahead[0], ahead[2]) > .2 ? atan2(-ahead[0], -ahead[2]) : 0
   return {base, socket, frame: given.map(axis => rotate(axis, [0, yaw, 0])), carried}
  })
  const reach = limit instanceof Array ? limit : [limit, limit, limit]
  // Keeps a direction inside the limit around the place the body carries it to, and its corners above the floor.
  function confine(i, direction) {
   const {carried} = goals[i], local = unturned(carried, direction)
   const lean = acos(max(-1, min(1, dot(local, rest)))), off = minus(local, rest)
   const size = hypot(...off) || 1, along = abs => abs / size
   const most = 1 / hypot(along(off[2]) / (off[2] < 0 ? reach[0] : reach[1]), along(hypot(off[0], off[1])) / reach[2]) * PI / 180
   let way = lean > most ? turned(carried, swing(rest, local, rest, most / lean)) : direction
   for (let pass = 0; pass < 10; pass++) {
    put(i, way)
    const {low: [, floor]} = bounds(vertices(bones, frames[i], own))
    if (floor > -.01) break
    way = norm(plus(way, [0, 1, 0], max(.02, -floor / length)))
   }
   return way
  }
  function put(i, way) {
   const {base, frame} = goals[i], from = turned(frame, rest)
   const [X, Y, Z] = frame.map(axis => unturned(base, swing(from, way, axis)))
   const rotation = [-degrees(atan2(Y[2], Z[2])), degrees(asin(max(-1, min(1, -X[2])))), -degrees(atan2(X[1], X[0]))]
   frames[i][name] = {...frames[i][name], rotation}
  }
  // Its place at rest already respects the limit and the floor, so a lantern that lies on the ground stays there.
  const target = frames.map((_, i) => confine(i, turned(goals[i].frame, rest)))
  const at = i => plus(goals[i].socket, target[i], length)
  const omega = 2 * PI * hz
  let bob = at(0), speed = [0, 0, 0], ways = []
  for (let lap = 0; lap < (loop ? 40 : 1); lap++) {
   let change = 0
   for (let i = lap ? 1 : 0; i <= count; i++) {
    if (i) {
     const [s0, s1, t0, t1] = [goals[i - 1].socket, goals[i].socket, at(i - 1), at(i)]
     const carry = minus(s1, s0).map(v => v / step)
     for (let n = 1; n <= substeps; n++) {
      const k = n / substeps, socket = mix(s0, s1, k), aim = mix(t0, t1, k)
      speed = speed.map((v, c) => v + (omega * omega * (aim[c] - bob[c]) - 2 * fade * omega * v) * dt)
      bob = plus(bob, speed, dt)
      const stick = norm(minus(bob, socket))
      bob = plus(socket, stick, length)
      const slip = minus(speed, carry)
      speed = plus(carry, plus(slip, stick, -dot(slip, stick)))
     }
    }
    const {socket} = goals[i], free = norm(minus(bob, socket))
    let way = gain === 1 ? free : swing(target[i], free, target[i], gain)
    // A clip that plays once ends in its resting place, so the next one can take over.
    if (!loop) way = norm(mix(way, target[i], smooth((i - count) * step / .4 + 1)))
    const held = confine(i, way)
    if (hypot(...minus(held, way)) > 1e-4) {
     bob = plus(socket, gain === 1 ? held : swing(target[i], held, target[i], 1 / gain), length)
     speed = speed.map(v => v * .4)
    }
    change = max(change, hypot(...minus(held, ways[i] ?? [9, 9, 9])))
    ways[i] = held
   }
   if (change < 1e-3) break
  }
  if (loop) put(0, ways[count])
  // Angles stay on one side of the half turn, so the game never winds a part around between two keys.
  for (let i = 1; i <= count; i++) {
   const before = frames[i - 1][name].rotation, now = frames[i][name].rotation
   now.forEach((v, c) => { now[c] = v + 360 * Math.round((before[c] - v) / 360) })
  }
 }
}
