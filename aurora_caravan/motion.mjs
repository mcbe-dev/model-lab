import {vertices, bounds, poseAt} from './rig.mjs'
import {kartMotion} from './kart-motion.mjs'
import {founders, crew} from './creatures/index.mjs'
import {workshop} from './machines/index.mjs'
import {stable} from './karts/index.mjs'
import {poser} from './moves.mjs'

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
export function animate(id, rig) {
 const motion = motions[id]
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', spins, rate}) => {
  const count = Math.round(length / step), bones = {}
  for (let i = 0; i <= count; i++) {
   const p = poser()
   // A spinning loop keeps its last key a whole number of turns past the first.
   const weight = motion[key](p, loop === true && !spins ? i % count / count : i / count)
   if (weight) land(p, rig, weight)
   for (const [bone, channels] of Object.entries(p.pose)) for (const [channel, value] of Object.entries(channels)) {
    ((bones[bone] ??= {})[channel] ??= {})[(i * step).toFixed(2)] = tidy(value)
   }
  }
  for (const [bone, channels] of Object.entries(bones)) {
   for (const [channel, track] of Object.entries(channels)) {
    const rest = channel === 'scale' ? 1 : 0
    if (Object.values(track).every(v => v.every(n => n === rest))) delete channels[channel]
   }
   if (!Object.keys(channels).length) delete bones[bone]
  }
  // Kart wheels turn faster with ground speed.
  const time = rate ? {anim_time_update: 'q.anim_time + q.delta_time * math.clamp(q.ground_speed / 5.0, 0.4, 2.5)'} : {}
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...time, bones}]
 }))
}
