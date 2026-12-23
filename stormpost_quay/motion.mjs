import roster from './roster.mjs'
import {products} from './models.mjs'
import {vertices, bounds, still} from './rig.mjs'
import {separateFaces} from '../_build/depth.mjs'
import {kartIds, kartClips, kartTriggers} from './karts.mjs'
import {range} from './curves.mjs'
import {trail} from './trail.mjs'

// Bones as exported, with the face separation inflation that lowers boxes slightly.
const exported = {}
function solid(id) {
 if (exported[id]) return exported[id]
 const {bones} = products.find(p => p.id === id)
 const inflated = bones.some(b => b.cubes.some(c => 'inflate' in c))
 const copy = inflated ? bones : structuredClone(bones)
 if (!inflated) separateFaces(id, copy)
 return exported[id] = copy
}
// Collects one frame of a clip. Bones named fx_ are effects such as steam, sparks and loose paper:
// they rest hidden inside the body, and neither the floor nor the clearance check sees them.
export const effect = name => name.startsWith('fx_')
function poser(id) {
 const pose = {}
 const channel = (name, key, rest = 0) => ((pose[name] ??= {})[key] ??= [rest, rest, rest])
 return {
  pose,
  // The exported bones, for poses solved from the floor up.
  get bones() { return solid(id) },
  // Lowers or raises the root so the lowest matching box touches the floor.
  land(weight = 1, pattern = /./) {
   const bones = solid(id)
   const full = Object.fromEntries(bones.map(({name}) => [name, {...still(), ...pose[name]}]))
   const {low} = bounds(vertices(bones, full, ({name}) => pattern.test(name) && !effect(name)))
   channel('heart', 'position')[1] -= low[1] * weight
  },
  turn(name, pitch = 0, yaw = 0, roll = 0) {
   [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
  },
  move(name, x = 0, y = 0, z = 0) {
   [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
  },
  grow(name, x, y = x, z = x) {
   [x, y, z].forEach((v, i) => { channel(name, 'scale', 1)[i] *= v })
  }
 }
}

export const motions = Object.fromEntries(roster.map(({id, motion}) => [id, motion]))
const alias = (id, find) => motions[id]?.clips.find(find)?.key
export const travel = id => kartIds.includes(id) ? 'drive' : alias(id, c => c.travel || c.key === 'walk')
export const gesture = id => alias(id, c => c.gesture)
export const triggers = id => kartIds.includes(id) ? kartTriggers(id) : motions[id].clips.filter(c => c.trigger).map(c => c.key)

// An effect is placed only in the frames that show it. While it is hidden it waits where it appears next, so it
// grows on the spot instead of flying in, and its tracks run through the whole clip.
function hidden(frames) {
 for (const name of new Set(frames.flatMap(pose => Object.keys(pose)).filter(effect))) {
  for (const key of ['rotation', 'position', 'scale']) {
   const placed = frames.map(pose => pose[name]?.[key])
   if (!placed.some(Boolean)) continue
   frames.forEach((pose, i) => { (pose[name] ??= {})[key] = placed[i] ?? placed.slice(i).find(Boolean) ?? placed.slice(0, i).findLast(Boolean) })
  }
 }
}

const tidy = values => values.map(n => +n.toFixed(3) || 0)
export function animate(id) {
 if (kartIds.includes(id)) return kartClips(id)
 const motion = motions[id]
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', step = motion.step ?? (length <= 1 ? .05 : .1), anim_time_update}) => {
  const count = Math.round(length / step)
  const frames = range(count + 1).map(i => {
   const p = poser(id)
   motion[key](p, i / count)
   return p.pose
  })
  if (motion.trail) trail(solid(id), frames, motion.trail, {key, step, loop: loop === true})
  hidden(frames)
  const bones = {}
  frames.forEach((pose, i) => {
   for (const [bone, channels] of Object.entries(pose)) for (const [channel, value] of Object.entries(channels)) {
    ((bones[bone] ??= {})[channel] ??= {})[(i * step).toFixed(2)] = tidy(value)
   }
  })
  for (const [bone, channels] of Object.entries(bones)) {
   for (const [channel, track] of Object.entries(channels)) {
    const rest = channel === 'scale' ? 1 : 0
    if (Object.values(track).every(v => v.every(n => n === rest))) delete channels[channel]
   }
   if (!Object.keys(channels).length) delete bones[bone]
  }
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...(anim_time_update ? {anim_time_update} : {}), bones}]
 }))
}
