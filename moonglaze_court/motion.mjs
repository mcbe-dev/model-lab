import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'
import {products} from './models.mjs'
import {vertices, bounds} from './rig.mjs'
import {kartMotion, layers} from './kart-motion.mjs'
import {creatures} from './creatures/index.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death} from './curves.mjs'
import {swing} from './limbs.mjs'

const {sin, cos, PI, max, min} = Math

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

// Court machines.
const pop = t => min(1, 5 * t) * (1 - t) * 1.2
function puffs(p, names, u, {cycles = 1, strength = 1, travel = [0, 0, 0]} = {}) {
 names.forEach((name, i) => {
  const t = ((cycles * u + i / names.length) % 1 + 1) % 1
  p.grow(name, max(0, strength * pop(t)))
  p.move(name, ...travel.map(v => v * t))
 })
}
const fall = (u, from, span) => min(1, max(0, (u - from) / span)) ** 2
const easeOut = (u, span) => 1 - (1 - min(1, u / span)) ** 2
const droplets = [0, 1, 2].map(i => 'drop_' + i)
const pairTassels = sides.map(s => 'tassel_' + side(s))

const censer = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'incense', length: 3, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 4 * wave(u, .1), 2 * wave(u, .35))
  p.turn('rotor', 0, 1080 * u)
  for (const s of sides) p.turn('pod_' + side(s), 4 * wave(u, .3 + s * .1))
  swing(p, pairTassels, u, 6, 4)
  puffs(p, droplets, u, {cycles: 2, strength: .9, travel: [0, -9, 0]})
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -12, 0, 2.5 * wave(u))
  p.turn('rotor', 0, 720 * u)
  for (const s of sides) p.turn('pod_' + side(s), 16 + 2 * wave(u, s * .25))
  pairTassels.forEach((name, i) => p.turn(name, -16 + 4 * wave(u, .2 + i * .1), 0, 3 * wave(u, .3)))
  puffs(p, droplets, u, {cycles: 2, strength: 1, travel: [0, -8, 7]})
 },
 incense(p, u) {
  const k = hold(u, .08, .3, .7, .92)
  p.move('heart', 0, 4 * k + .6 * wave(u, 0, 3))
  p.turn('heart', 0, 360 * smooth((u - .2) / .6), 0)
  p.turn('rotor', 0, 360 * (3 * u + 3 * smooth(u)))
  for (const s of sides) p.turn('pod_' + side(s), -22 * k)
  for (const s of sides) p.turn('tassel_' + side(s), 0, 0, s * 22 * k + 3 * wave(u, .2, 3))
  puffs(p, droplets, u, {cycles: 4, strength: 1 + .6 * k, travel: [0, -11, 0]})
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 10 * k, 0, 12 * k)
  p.turn('rotor', 0, 360 * u)
  for (const s of sides) p.turn('tassel_' + side(s), 14 * k, 0, s * 8 * k)
  puffs(p, droplets, u, {cycles: 1, strength: .8, travel: [0, -8, 0]})
 },
 death(p, u) {
  const drop = fall(u, 0, .45), tip = smooth((u - .4) / .25)
  p.turn('heart', 8 * hold(u, 0, .12, .2, .4), 30 * drop, 12 * tip - 2 * strike(u, .7, .1))
  p.turn('rotor', 0, 720 * easeOut(u, .55))
  for (const s of sides) {
   p.turn('pod_' + side(s), -10 * drop)
   p.turn('tassel_' + side(s), 0, 0, s * 70 * smooth(u / .4))
  }
  puffs(p, droplets, u, {cycles: 2, strength: 1 - smooth(u / .3), travel: [0, -6, 0]})
  p.land(drop)
 }
}

const gimbal = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'drift', length: 2, loop: true, travel: true},
  {key: 'level', length: 3, gesture: true}, hit(), death(2)
 ],
 rings(p, outer, inner) {
  p.turn('ring_outer', outer)
  p.turn('ring_inner', 0, inner)
 },
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2), 3 * wave(u), 2 * wave(u, .45))
  gimbal.rings(p, 360 * u, -720 * u)
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 3 * wave(u))
  gimbal.rings(p, 720 * u, -1080 * u)
 },
 level(p, u) {
  const spin = smooth(u / .45), flare = strike(u, .55, .1)
  p.move('heart', 0, 3 * hold(u, .1, .45, .75, 1) + 1.2 * flare)
  p.turn('heart', 0, 0, 3 * flare * wave(u, 0, 12))
  gimbal.rings(p, 720 * spin, -1080 * spin)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 14 * k, 0, 10 * k)
  gimbal.rings(p, 360 * u, -360 * u)
 },
 death(p, u) {
  const drop = fall(u, 0, .5), lean = smooth((u - .5) / .25)
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45), 20 * drop, 45 * lean - 3 * strike(u, .78, .08))
  gimbal.rings(p, 360 * easeOut(u, .5), -540 * easeOut(u, .5))
  p.land(drop)
 }
}

const mists = [0, 1, 2].map(i => 'mist_' + i)
const sampan = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'glide', length: 1, loop: true, travel: true},
  {key: 'twirl', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, 2 + .8 * wave(u))
  p.turn('heart', 1.2 * wave(u, .25), 0, 1.5 * wave(u, .4))
  p.turn('wheel', -720 * u)
  puffs(p, mists, u, {cycles: 2, travel: [0, -2, 6]})
 },
 glide(p, u) {
  p.move('heart', 0, 2 + .5 * wave(u, 0, 2))
  p.turn('heart', -3, 0, 2 * wave(u))
  p.turn('wheel', -720 * u)
  puffs(p, mists, u, {cycles: 2, strength: 1.1, travel: [0, -2, 8]})
 },
 twirl(p, u) {
  const k = smooth((u - .1) / .7), bank = hold(u, .08, .25, .65, .9)
  p.move('heart', 0, 2 + 1.5 * bank + .6 * wave(u, 0, 2))
  p.turn('heart', 0, 360 * k, 14 * bank)
  p.turn('wheel', -360 * (2 * u + 3 * smooth(u)))
  puffs(p, mists, u, {cycles: 3, strength: 1 + .5 * bank, travel: [0, -2, 6]})
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 2, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('wheel', -360 * u)
  puffs(p, mists, u, {travel: [0, -2, 6]})
 },
 death(p, u) {
  const sink = smooth(u / .5), tip = strike(u, .5, .1), rest = smooth((u - .5) / .3)
  p.move('heart', 0, 2 * (1 - sink))
  p.turn('heart', -3 * tip + 2 * rest, 30 * sink, 7 * tip + 5 * rest)
  p.turn('wheel', -720 * easeOut(u, .6))
  puffs(p, mists, u, {cycles: 2, strength: 1 - smooth(u / .4), travel: [0, -2, 6]})
  p.land(sink)
 }
}

const potWheels = ['front', 'rear'].flatMap(name => sides.map(s => 'wheel_' + name + '_' + side(s)))
const teapot = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'pour', length: 3, gesture: true}, hit(), death(2)
 ],
 wheels(p, angle) {
  for (const name of potWheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('spout', .9 * wave(u))
  p.land(1, /wheel_/)
 },
 roll(p, u) {
  teapot.wheels(p, -360 * u)
  p.turn('spout', 1.2 * wave(u, .2))
  p.land(1, /wheel_/)
 },
 pour(p, u) {
  const tilt = hold(u, .1, .3, .7, .9)
  p.turn('heart', -12 * tilt)
  p.turn('spout', -10 * tilt)
  teapot.wheels(p, 20 * tilt)
  p.land(1, /wheel_front/)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  teapot.wheels(p, 30 * k)
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), over = fall(u, .2, .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * over - 4 * strike(u, .6, .07))
  p.turn('spout', -8 * smooth(u / .5))
  teapot.wheels(p, -40 * smooth(u / .6))
  p.land()
 }
}

const bell = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'ring', length: 2.6, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('foot', 0, 1.2 * breath(u))
  p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
  p.land(1, /foot/)
 },
 hop(p, u) {
  const crouch = strike(u, 0, .16) + strike(u, 1, .16), push = hold(u, .08, .22, .5, .8)
  const air = sin(PI * min(1, max(0, (u - .12) / .76)))
  p.move('foot', 0, 1.3 * crouch - 3 * push)
  p.turn('heart', -6 * air + 4 * crouch)
  p.turn('foot', 6 * air)
  p.land(1, /foot/)
  p.move('heart', 0, 7 * air)
 },
 ring(p, u) {
  const k = hold(u, .06, .18, .72, .9), rock = k * wave(u, 0, 5)
  p.move('foot', 0, .8 * k)
  p.turn('heart', 0, 0, 12 * rock)
  p.turn('foot', 0, 0, -12 * rock)
  p.land(1, /foot/)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('foot', 0, 1.3 * k)
  p.turn('heart', 9 * k, 0, 8 * k)
  p.land(1, /foot/)
 },
 death(p, u) {
  const sag = smooth(u / .3), over = fall(u, .3, .3)
  p.move('foot', 0, 1.2 * sag)
  p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * over - 3 * strike(u, .64, .07))
  p.land()
 }
}

const strider = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
  {key: 'chime', length: 2.6, gesture: true}, hit(), death(2.2)
 ],
 knees(p, bend) {
  for (const s of sides) {
   p.turn('leg_' + side(s), bend)
   p.turn('shin_' + side(s), -2 * bend)
  }
 },
 idle(p, u) {
  strider.knees(p, 4 * breath(u))
  p.turn('heart', wave(u, .3), 4 * wave(u, .1), wave(u, .45))
  p.turn('vane', 0, 720 * u)
  swing(p, pairTassels, u, 5, 4)
  p.land(1, /shin_/)
 },
 walk(p, u) {
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 14 * up)
   p.turn('shin_' + side(s), -30 * up)
  }
  p.turn('vane', 0, 720 * u)
  pairTassels.forEach((name, i) => p.turn(name, -10 + 5 * wave(u, .2 + i * .5, 2)))
  p.land(1, /shin_/)
 },
 chime(p, u) {
  const k = hold(u, .06, .22, .7, .88)
  strider.knees(p, 10 * k)
  p.turn('heart', -12 * k, 0, 1.2 * k * wave(u, 0, 8))
  p.turn('vane', 0, 360 * (2 * u + 4 * smooth(u)))
  for (const s of sides) p.turn('tassel_' + side(s), 12 * k + 6 * k * wave(u, s * .1, 4), 0, s * 6 * k)
  p.land(1, /shin_/)
 },
 hit(p, u) {
  const k = breath(u)
  strider.knees(p, 9 * k)
  p.turn('heart', 7 * k, -5 * k)
  p.turn('vane', 0, 180 * u)
  for (const s of sides) p.turn('tassel_' + side(s), 12 * k)
  p.land(1, /shin_/)
 },
 death(p, u) {
  const buckle = smooth(u / .3), over = fall(u, .25, .32)
  strider.knees(p, 22 * buckle - 12 * over)
  p.turn('heart', -6 * hold(u, 0, .1, .18, .3) - 82 * over + 3 * strike(u, .6, .07), 25 * over)
  for (const s of sides) p.turn('leg_' + side(s), 14 * over)
  p.turn('vane', 0, 360 * easeOut(u, .6))
  p.land()
 }
}

export const motions = {
 ...Object.fromEntries(creatures.map(c => [c.id, c.motion])),
 censer_rotor: censer, moon_gimbal: gimbal, paddle_sampan: sampan, teapot_buggy: teapot,
 bell_hopper: bell, pagoda_strider: strider
}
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
  // A walk with a `stride` follows the distance covered, so planted feet stay put at any speed.
  const time = stride ? 'math.mod(q.modified_distance_moved * ' + +(length / stride).toFixed(4) + ', ' + length + ')'
   : motion.clips.find(c => c.key === key).layer && layers[key]?.time
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...(time ? {anim_time_update: time} : {}), bones}]
 }))
}
