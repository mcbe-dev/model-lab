import {vertices, bounds, poseAt} from './rig.mjs'
import {kartMotion} from './kart-motion.mjs'
import {founders, crew} from './creatures/index.mjs'
import {workshop} from './machines/index.mjs'
import {stable} from './karts/index.mjs'
import {solveLimbs} from './limbs.mjs'
import {soften, steady} from './sway.mjs'
import {poser} from './moves.mjs'

const {abs} = Math

export const motions = {
 ...Object.fromEntries(Object.entries({...founders, ...crew, ...workshop}).map(([id, {motion}]) => [id, motion])),
 ...Object.fromEntries(Object.keys(stable).map(id => [id, kartMotion(id)]))
}
const keyOf = (id, find) => motions[id].clips.find(find)?.key
export const travel = id => keyOf(id, c => c.travel || c.key === 'walk')
export const gesture = id => keyOf(id, c => c.gesture)
export const triggers = id => motions[id].clips.filter(c => c.trigger).map(c => c.key)

// Steam, thrown snow and sparks never hold a body off the floor.
const effect = name => /^(steam|spray|spark)_/.test(name)
function land(p, bones, weight) {
 const pose = poseAt(bones)
 for (const [name, channels] of Object.entries(p.pose)) Object.assign(pose[name], channels)
 p.move('root', 0, -weight * bounds(vertices(bones, pose, ({name}) => !effect(name))).low[1])
}
const step = .05
const tidy = values => values.map(n => +n.toFixed(3) || 0)
// Solved legs and soft parts move on every key. Drop the keys that a straight
// line between their neighbors already meets, closer than anyone can see.
const near = {rotation: .08, position: .02, scale: .005}
function thin(track, most) {
 const keys = Object.keys(track), times = keys.map(Number), kept = new Set([keys[0]])
 const straight = (a, c) => {
  for (let b = a + 1; b < c; b++) {
   const share = (times[b] - times[a]) / (times[c] - times[a])
   if (track[keys[b]].some((v, i) => abs(track[keys[a]][i] + (track[keys[c]][i] - track[keys[a]][i]) * share - v) > most)) return false
  }
  return true
 }
 for (let i = 0; i < keys.length - 1;) {
  let j = i + 1
  while (j + 1 < keys.length && straight(i, j + 1)) j++
  kept.add(keys[i = j])
 }
 return Object.fromEntries(keys.filter(key => kept.has(key)).map(key => [key, track[key]]))
}
export function animate(id, rig) {
 const motion = motions[id]
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', spins, rate}) => {
  const count = Math.round(length / step), bones = {}, frames = []
  for (let i = 0; i <= count; i++) {
   const p = poser()
   // A spinning loop keeps its last key a whole number of turns past the first.
   const at = loop === true && !spins ? i % count : i
   const weight = motion[key](p, at / count, at * step)
   if (motion.limbs) solveLimbs(p, rig, motion.limbs)
   if (weight) land(p, rig, weight)
   frames.push(p)
  }
  if (motion.soft) {
   soften(rig, loop === true ? frames.slice(0, -1) : frames, motion.soft, {step, loop: loop === true, settle: loop !== true && key !== 'death'})
   if (loop === true) for (const name of Object.keys(motion.soft)) (frames[count].pose[name] ??= {}).rotation = frames[0].pose[name].rotation
  }
  if (motion.limbs || motion.soft) steady(frames, [...Object.keys(motion.soft ?? {}), ...rig.map(b => b.name).filter(n => motion.limbs && /^(leg|shin|hock|paw)_/.test(n))])
  frames.forEach(({pose}, i) => {
   for (const [bone, channels] of Object.entries(pose)) for (const [channel, value] of Object.entries(channels)) {
    ((bones[bone] ??= {})[channel] ??= {})[(i * step).toFixed(2)] = tidy(value)
   }
  })
  for (const [bone, channels] of Object.entries(bones)) {
   for (const [channel, track] of Object.entries(channels)) {
    const rest = channel === 'scale' ? 1 : 0
    if (Object.values(track).every(v => v.every(n => n === rest))) delete channels[channel]
    // A solved leg slides on some frames only. The others hold it in place.
    else if (motion.limbs || motion.soft) channels[channel] = thin(Object.fromEntries(frames.map((_, i) => {
     const time = (i * step).toFixed(2)
     return [time, track[time] ?? [rest, rest, rest]]
    })), near[channel])
   }
   if (!Object.keys(channels).length) delete bones[bone]
  }
  // Kart wheels turn faster with ground speed. A stride keeps pace with it, from
  // the speed in blocks per second that its clip was drawn for.
  const time = rate ? {anim_time_update: rate === true ? 'q.anim_time + q.delta_time * math.clamp(q.ground_speed / 5.0, 0.4, 2.5)'
   : 'q.anim_time + q.delta_time * math.clamp(q.ground_speed / ' + rate + ', 0.5, 1.8)'} : {}
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...time, bones}]
 }))
}
