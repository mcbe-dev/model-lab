import {products} from './models.mjs'
import {vertices, bounds} from './rig.mjs'
import {kartMotion, layers} from './kart-motion.mjs'
import {creatures} from './creatures/index.mjs'
import {machines} from './machines/index.mjs'

function poser() {
 const pose = {}
 const channel = (name, key) => ((pose[name] ??= {})[key] ??= [0, 0, 0])
 const p = {
  pose,
  turn(name, pitch = 0, yaw = 0, roll = 0) {
   [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
  },
  move(name, x = 0, y = 0, z = 0) {
   [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
  },
  // Scale a bone about its pivot. Used only to pop small puffs in and out.
  grow(name, x = 1, y = x, z = x) {
   (pose[name] ??= {}).scale = [x, y, z]
  },
  // After the pose is written, lift or lower the root so the lowest point of the
  // matching bones moves `amount` of the way to the floor.
  land(amount = 1, only) {
   p.landing = {amount, only}
  }
 }
 return p
}
function settle(id, p) {
 const {amount, only} = p.landing
 const {bones} = products.find(product => product.id === id)
 const low = bounds(vertices(bones, p.pose, bone => !only || only.test(bone.name))).low[1]
 p.move('heart', 0, -low * amount)
}

export const motions = Object.fromEntries([...creatures, ...machines].map(({id, motion}) => [id, motion]))
for (const product of products) if (product.kart) motions[product.id] = kartMotion(product)
export const alias = (id, find) => motions[id].clips.find(find)?.key
export const travel = id => alias(id, c => c.travel || c.key === 'walk')
export const gesture = id => alias(id, c => c.gesture)
export const triggers = id => motions[id].clips.filter(c => c.trigger).map(c => c.key)

const tidy = values => values.map(n => +n.toFixed(3) || 0)
export function animate(id) {
 const motion = motions[id], rig = products.find(product => product.id === id).bones
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', stride}) => {
  const step = length <= 1 || motion.fine || id === 'glaze_darter' ? .05 : .1
  const count = Math.round(length / step)
  const bones = {}
  for (let i = 0; i <= count; i++) {
   const p = poser()
   p.bones = rig
   motion[key](p, loop === true ? i % count / count : i / count)
   if (p.landing) settle(id, p)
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
  // A walk with a `stride` follows the ground speed, in blocks per second, so planted feet stay put.
  // `q.modified_distance_moved` counts limb swing, about four units a block, and would run too fast.
  const time = stride ? 'q.anim_time + q.delta_time * math.min(q.ground_speed, 3.0) * ' + +(length / stride).toFixed(4)
   : motion.clips.find(c => c.key === key).layer && layers[key]?.time
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...(time ? {anim_time_update: time} : {}), bones}]
 }))
}
