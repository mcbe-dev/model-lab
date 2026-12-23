import {products} from './models.mjs'
import {vertices, bounds, poseAt, effect} from './rig.mjs'
import {sign} from '../_build/sides.mjs'
import {limbs, floorSpeed} from './limbs.mjs'
import {dangle, loose} from './dangle.mjs'
import {bake} from './spin.mjs'
import {founders} from './founders/index.mjs'
import {guests} from './guests/index.mjs'
import {machines} from './machines/index.mjs'
import {karts} from './karts/index.mjs'
import {kartMotion} from './karts/moves.mjs'
import {unit} from './beats.mjs'

const {abs} = Math

function poser(bones) {
 const pose = {}
 const channel = (name, key) => ((pose[name] ??= {})[key] ??= [0, 0, 0])
 const turn = (name, pitch = 0, yaw = 0, roll = 0) => [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
 const move = (name, x = 0, y = 0, z = 0) => [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
 function shut(amount) {
  for (const {name} of bones) {
   if (name.startsWith('lids')) move(name, 0, 0, -1.8 * amount)
   if (/^lid_(right|left)$/.test(name)) move(name, sign(name.slice(4)) * 1.8 * amount)
  }
 }
 const blink = (t, ...times) => shut(times.some(at => abs(t - at) < .07) ? 1 : 0)
 function squat(legs, depth) {
  move('heart', 0, -depth)
  for (const leg of legs) move(leg, 0, depth)
 }
 // Lets a part go from wherever the pose has it toward the given turn, and its socket back into place.
 // A bone the creature does not have is left out, so one beat serves legs with and without knees.
 const ease = (name, amount, pitch = 0, yaw = 0, roll = 0) => {
  if (!bones.some(b => b.name === name)) return
  const now = channel(name, 'rotation'), at = channel(name, 'position')
  ;[-pitch, yaw, -roll].forEach((v, i) => { now[i] += (v - now[i]) * amount; at[i] *= 1 - amount })
 }
 const grow = (name, x, y = x, z = x) => { pose[name] ??= {}; pose[name].scale = [x, y, z] }
 // Drops the whole body until the lowest matching solid part touches the floor; steam never counts.
 function land(weight = 1, pattern = /./) {
  const {low} = bounds(vertices(bones, {...poseAt(bones), ...full(pose)}, ({name}) => !effect(name) && pattern.test(name)))
  move('heart', 0, -low[1] * weight)
 }
 return {pose, turn, move, ease, shut, blink, squat, grow, land, ...limbs(bones, pose)}
}

export const motions = Object.fromEntries([...founders, ...guests, ...machines].map(({id, motion}) => [id, motion]))
for (const {id, moves} of karts) motions[id] = kartMotion(products.find(p => p.id === id), moves)
export const alias = (id, find) => motions[id].clips.find(find)?.key
export const travel = id => alias(id, c => c.travel || c.key === 'walk')
export const gesture = id => alias(id, c => c.gesture)
export const triggers = id => motions[id].clips.filter(c => c.trigger).map(c => c.key)

const tidy = values => values.map(n => +n.toFixed(3) || 0)
const step = .05
const near = (a, b) => a.every((v, i) => abs(v - b[i]) <= .02)
function thin(keys) {
 const kept = [0]
 for (let from = 0; from < keys.length - 1;) {
  let to = from + 1
  const fits = end => keys.slice(from + 1, end).every((v, i) => near(v, v.map((_, c) =>
   keys[from][c] + (keys[end][c] - keys[from][c]) * (i + 1) / (end - from))))
  while (to + 1 < keys.length && fits(to + 1)) to++
  kept.push(from = to)
 }
 return kept
}
function family(bones, root) {
 const names = new Set([root])
 for (const {name, parent} of bones) if (names.has(parent)) names.add(name)
 return bone => names.has(bone.name)
}
function full(pose) {
 return Object.fromEntries(Object.entries(pose).map(([name, {position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1]}]) => [name, {position, rotation, scale}]))
}
function lowest(bones, pose, root, skip) {
 return bounds(vertices(bones, {...poseAt(bones), ...full(pose)}, bone => family(bones, root)(bone) && !effect(bone.name) && !skip.has(bone.name))).low[1]
}
// Parts named in `dangles` swing on their own, so they neither hold the body up nor follow their curves to the letter.
// A clip marked `pace` follows the ground speed at which its planted feet stay with the floor.
export function animate(id) {
 const motion = motions[id], {bones} = products.find(p => p.id === id), hanging = loose(bones, motion.dangles)
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', settle = [], land, rate, pace}) => {
  const count = Math.round(length / step), frames = []
  for (let i = 0; i <= count; i++) {
   const p = poser(bones), u = loop === true ? i % count / count : i / count
   motion[key](p, u, u * length)
   for (const root of settle) p.move(root, 0, -lowest(bones, p.pose, root, hanging))
   if (land) p.move('heart', 0, -lowest(bones, p.pose, 'heart', hanging) * unit(u / .72) ** 2)
   frames.push(p.pose)
  }
  if (motion.dangles) dangle(bones, frames, motion.dangles, {key, step, loop: loop === true})
  if (motion.spins) bake(id, motion, {key, length, loop}, frames, step)
  if (pace) rate = 'q.anim_time + q.delta_time * math.clamp(q.ground_speed * ' + +(16 / floorSpeed(bones, frames, step)).toFixed(4) + ', 0.3, 3.0)'
  const tracks = {}
  for (const name of new Set(frames.flatMap(Object.keys))) for (const channel of ['position', 'rotation', 'scale']) {
   const rest = channel === 'scale' ? 1 : 0
   const keys = frames.map(pose => tidy(pose[name]?.[channel] ?? [rest, rest, rest]))
   if (keys.every(v => v.every(n => n === rest))) continue
   ;(tracks[name] ??= {})[channel] = Object.fromEntries(thin(keys).map(i => [(i * step).toFixed(2), keys[i]]))
  }
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...(rate ? {anim_time_update: rate} : {}), bones: tracks}]
 }))
}
