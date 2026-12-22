// Legs solved from the floor up. Pose the body first, then place each foot: the joints above it follow, so a
// planted foot never slides, sinks or tilts, whatever the body does. Lengths are model units and angles degrees.
import {side} from '../_build/sides.mjs'
import {sides} from './kit.mjs'
import {smooth, hold} from './curves.mjs'

const {sin, cos, acos, asin, atan2, hypot, sqrt, PI, max, min} = Math
const clamp = v => max(-1, min(1, v))
const mod = v => (v % 1 + 1) % 1
const plus = (a, b) => a.map((v, i) => v + b[i])
const minus = (a, b) => a.map((v, i) => v - b[i])
const apply = (m, v) => m.map(row => row[0] * v[0] + row[1] * v[1] + row[2] * v[2])
const flip = m => [0, 1, 2].map(i => m.map(row => row[i]))
const times = (a, b) => flip(flip(b).map(column => apply(a, column)))

// Rotation matrices follow rig.mjs: pitch about X first, then yaw about Y, then roll about Z.
function matrix(pitch, yaw = 0, roll = 0) {
 const [a, b, c] = [pitch, yaw, roll].map(v => v * PI / 180)
 const [sa, ca, sb, cb, sc, cc] = [sin(a), cos(a), sin(b), cos(b), sin(c), cos(c)]
 return [
  [cc * cb, cc * sb * sa - sc * ca, cc * sb * ca + sc * sa],
  [sc * cb, sc * sb * sa + cc * ca, sc * sb * ca - cc * sa],
  [-sb, cb * sa, cb * ca]
 ]
}
const turnTo = angle => atan2(sin(angle), cos(angle))
const angles = m => [atan2(m[2][1], m[2][2]), asin(clamp(-m[2][0])), atan2(m[1][0], m[0][0])].map(v => v * 180 / PI)

const rigs = new WeakMap()
function rig(bones) {
 if (!rigs.has(bones)) rigs.set(bones, Object.fromEntries(bones.map(bone => [bone.name, bone])))
 return rigs.get(bones)
}
// World coordinates of a bone: m times a rest point, plus t.
function frame({bones, pose}, name) {
 if (!name) return {m: matrix(0), t: [0, 0, 0]}
 const {pivot, parent} = rig(bones)[name], {m, t} = frame({bones, pose}, parent)
 const {position = [0, 0, 0], rotation: [x, y, z] = [0, 0, 0]} = pose[name] ?? {}
 const turn = matrix(-x, y, -z)
 return {m: times(m, turn), t: plus(t, apply(m, minus(plus(pivot, position), apply(turn, pivot))))}
}
function set(p, name, turn, position) {
 p.turn(name)
 const [pitch, yaw, roll] = angles(turn)
 p.pose[name].rotation = [-pitch, yaw, -roll]
 if (position) p.pose[name].position = position
}

// The floor contact of a foot bone at rest: every corner, and the middle of its toe and heel edges.
const soles = new WeakMap()
function sole(bones, name) {
 const foot = rig(bones)[name]
 if (!soles.has(foot)) {
  const own = new Set([name])
  for (const bone of bones) if (own.has(bone.parent)) own.add(bone.name)
  const corners = bones.filter(bone => own.has(bone.name)).flatMap(({cubes}) => cubes.flatMap(({origin, size, rotation, pivot}) => {
   const turn = rotation && matrix(-rotation[0], rotation[1], -rotation[2])
   return [0, 1].flatMap(x => [0, 1].flatMap(y => [0, 1].map(z => {
    const corner = origin.map((v, i) => v + size[i] * [x, y, z][i])
    return turn ? plus(apply(turn, minus(corner, pivot)), pivot) : corner
   })))
  }))
  const low = min(...corners.map(c => c[1])), touching = corners.filter(c => c[1] < low + .6)
  const edge = (i, pick) => pick(...touching.map(c => c[i])), x = (edge(0, min) + edge(0, max)) / 2
  soles.set(foot, {corners, toe: [x, low, edge(2, min)], heel: [x, low, edge(2, max)]})
 }
 return soles.get(foot)
}

// Turns `arm` until it points along `to`, first in pitch and then in roll.
function aim(arm, to) {
 const flat = hypot(arm[1], arm[2]), z = max(-flat, min(flat, to[2])), y = -sqrt(max(0, flat * flat - z * z))
 return matrix((atan2(z, y) - atan2(arm[2], arm[1])) * 180 / PI, 0, (atan2(to[1], to[0]) - atan2(y, arm[0])) * 180 / PI)
}

// Places the last bone of `chain` on the floor. The chain lists one to three bones from the hip down: a rigid
// leg, a leg and a foot, or a thigh, a shin and a foot. `x` and `z` move the foot from its rest spot, `y` is the
// exact height of its lowest corner, and `pitch`, `yaw` and `roll` are its angles in the world. `bend` 1 sends the
// middle joint forward like a knee, -1 backward like a hock. A reach beyond the leg shifts the hip socket.
export function place(p, chain, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0, roll = 0, bend = 1} = {}) {
 const bones = rig(p.bones), hip = bones[chain[0]], foot = bones[chain.at(-1)]
 const turn = matrix(pitch, yaw, roll), {corners, toe, heel} = sole(p.bones, foot.name)
 const contact = pitch < 0 ? toe : heel, offset = apply(turn, minus(contact, foot.pivot))
 const low = min(...corners.map(c => apply(turn, minus(c, foot.pivot))[1]))
 const goal = [contact[0] + x - offset[0], y - low, contact[2] + z - offset[2]]
 const {m, t} = frame(p, hip.parent), target = apply(flip(m), minus(goal, t)), arm = minus(target, hip.pivot)
 if (chain.length === 1) return set(p, hip.name, times(flip(m), turn), arm)
 let limb = minus(foot.pivot, hip.pivot), knee
 if (chain.length === 3) {
  const joint = bones[chain[1]].pivot, thigh = minus(joint, hip.pivot), shin = minus(foot.pivot, joint)
  const a = hypot(thigh[1], thigh[2]), b = hypot(shin[1], shin[2])
  const span = hypot(...arm) ** 2 - limb[0] ** 2, now = atan2(shin[2], shin[1]) - atan2(thigh[2], thigh[1])
  knee = matrix((-bend * acos(clamp((span - a * a - b * b) / (2 * a * b))) - now) * 180 / PI)
  limb = plus(thigh, apply(knee, shin))
 }
 const swing = aim(limb, arm.map(v => v * hypot(...limb) / hypot(...arm)))
 set(p, hip.name, swing, minus(arm, apply(swing, limb)))
 if (knee) set(p, chain[1], knee)
 set(p, foot.name, times(flip(times(m, knee ? times(swing, knee) : swing)), turn))
}
// Places the tip of a leg that stands out sideways, such as a crab's. The hip swings in yaw and roll and the
// optional second bone folds in roll, the way it already bends at rest.
export function perch(p, chain, {x = 0, y = 0, z = 0} = {}) {
 const bones = rig(p.bones), hip = bones[chain[0]], last = bones[chain.at(-1)]
 const {corners, toe, heel} = sole(p.bones, last.name), tip = [toe[0], toe[1], (toe[2] + heel[2]) / 2]
 const {m, t} = frame(p, hip.parent), goal = [tip[0] + x, y, tip[2] + z]
 // The tilt of the tip decides which corner is lowest, so the height settles in a few passes.
 for (let pass = 0; pass < 6; pass++) {
  const arm = minus(apply(flip(m), minus(goal, t)), hip.pivot)
  let limb = minus(tip, hip.pivot), knee
  if (chain.length === 2) {
   const upper = minus(last.pivot, hip.pivot), lower = minus(tip, last.pivot)
   const a = hypot(upper[0], upper[1]), b = hypot(lower[0], lower[1])
   const now = turnTo(atan2(lower[1], lower[0]) - atan2(upper[1], upper[0])), span = hypot(...arm) ** 2 - limb[2] ** 2
   knee = matrix(0, 0, turnTo(Math.sign(now) * acos(clamp((span - a * a - b * b) / (2 * a * b))) - now) * 180 / PI)
   limb = plus(upper, apply(knee, lower))
  }
  // Roll sets the height and the spread of the leg, then yaw swings it around the vertical axis.
  const out = Math.sign(limb[0]) * sqrt(max(0, limb[0] ** 2 + limb[1] ** 2 - arm[1] ** 2))
  const roll = turnTo(atan2(arm[1], out) - atan2(limb[1], limb[0])), yaw = turnTo(atan2(limb[2], out) - atan2(arm[2], arm[0]))
  const swing = times(matrix(0, yaw * 180 / PI), matrix(0, 0, roll * 180 / PI))
  set(p, hip.name, swing, minus(arm, apply(swing, limb)))
  if (knee) set(p, last.name, knee)
  const foot = frame(p, last.name), gap = y - min(...corners.map(c => apply(foot.m, c)[1] + foot.t[1]))
  if (Math.abs(gap) < .002) break
  goal[1] += gap
 }
}
const put = (p, {chain, bend, splayed}, spot) => splayed ? perch(p, chain, spot) : place(p, chain, {bend, ...spot})
// Keeps every foot on its rest spot while the body breathes, leans or shakes.
export function stand(p, legs, spot) {
 for (const leg of legs) put(p, leg, spot)
}
// Gives a bone fixed angles in the world, such as a head that stays level over a rolling body.
export function level(p, name, pitch = 0, yaw = 0, roll = 0) {
 set(p, name, times(flip(frame(p, rig(p.bones)[name].parent).m), matrix(pitch, yaw, roll)))
}

// One foot through a stride that starts as it lands. On the floor it moves back at one constant speed, flattens
// from the heel and peels off over the toe. In the air it curls, swings forward and slows to the speed of the floor.
// reach: distance under the body while planted. duty: part of the cycle on the floor. lift: clearance.
// peel, curl and toe: heel-off angle, extra fold in the air and raised toe before landing. shift: middle of the stance.
export function step(phase, {reach, duty = .62, lift = 3, peel = 24, curl = 14, toe = 10, shift = 0}) {
 const at = mod(phase)
 if (at < duty) {
  const t = at / duty
  return {planted: true, y: 0, z: shift + reach * (t - .5), pitch: toe * (1 - smooth(t / .16)) - peel * smooth((t - .7) / .3)}
 }
 const t = (at - duty) / (1 - duty), drag = reach * (1 - duty) / duty
 return {
  planted: false,
  y: lift * sin(PI * t ** .85) ** 1.25,
  z: shift + reach * (.5 - t * t * (3 - 2 * t)) + drag * t * (1 - t) * (1 - 2 * t),
  pitch: toe * smooth((t - .5) / .5) - peel * (1 - smooth(t / .5)) - curl * hold(t, 0, .22, .3, .62)
 }
}
export function walk(p, u, legs, gait) {
 for (const {at, chain, bend, splayed, ...own} of legs) {
  const {y, z, pitch} = step(u - at, {...gait, ...own})
  put(p, {chain, bend, splayed}, {y, z, pitch})
 }
}

// Leg lists: the chain of each leg, the time it lands and the way its middle joint bends.
export const biped = ({parts = ['leg', 'shin', 'foot'], bend = 1} = {}) =>
 sides.map(s => ({s, chain: parts.map(part => part + '_' + side(s)), at: s > 0 ? 0 : .5, bend}))
// A heavy walk lands the feet one by one, rear before front on each side. A trot lands diagonal pairs together.
const beats = {walk: {rear: 0, front: .25}, amble: {rear: 0, front: .12}, trot: {rear: 0, front: .5}}
export const quadruped = ({front = ['leg', 'shin', 'foot'], rear = front, beat = 'walk', knee = 1, hock = -1} = {}) =>
 sides.flatMap(s => [['front', front, knee], ['rear', rear, hock]].map(([end, parts, bend]) => (
  {s, end, chain: parts.map(part => part + '_' + end + '_' + side(s)), at: mod(beats[beat][end] + (s > 0 ? 0 : .5)), bend})))

// Legs that stand out sideways step in two alternating groups.
export const splayed = (count, {parts = ['leg'], duty = .55} = {}) => sides.flatMap(s => Array.from({length: count}, (_, i) => (
 {s, i, splayed: true, duty, chain: parts.map(part => part + '_' + i + '_' + side(s)), at: (i + (s > 0 ? 0 : 1)) % 2 / 2})))

// Plays a walk by the distance covered instead of by the clock, so its feet hold the floor at any speed. The game
// reports the ground speed in blocks per second. The cap keeps the legs from spinning when a blow throws the body.
export const paced = (length, {reach, duty = .62}) =>
 ({anim_time_update: 'q.anim_time + q.delta_time * math.min(q.ground_speed, 3.0) * ' + +(16 * length * duty / reach).toFixed(4)})
