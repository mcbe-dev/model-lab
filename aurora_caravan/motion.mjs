import {sides} from './kit.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {side} from '../_build/sides.mjs'
import {kartMotion} from './kart-motion.mjs'
import {founders, crew} from './creatures/index.mjs'
import {wave, breath, smooth, ramp, hold, drop, poser, hit, death, plume, quiet} from './moves.mjs'

const {sin, cos, PI, max, min, abs} = Math

// Caravan machines in the Ember Rotor mold.
const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
const bounce = (u, at, width) => max(0, 1 - abs(u - at) / width) ** 2
const windDown = (u, end) => 1 - (1 - min(1, u / end)) ** 2
const copter = {
 clips: [
  {key: 'idle', length: 2, loop: true, spins: true}, {key: 'fly', length: 1, loop: true, travel: true, spins: true},
  {key: 'signal', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 1.5 * wave(u, .2), 4 * wave(u, .1), 1.5 * wave(u, .35))
  p.turn('rotor', 0, 1080 * u)
  p.turn('lantern', 5 * wave(u, .4), 0, 4 * wave(u, .6))
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 2.5 * wave(u))
  p.turn('rotor', 0, 720 * u)
  p.turn('lantern', -6 + 3 * wave(u, .3, 2), 0, -3 * wave(u, .2))
 },
 signal(p, u) {
  const k = hold(u, .06, .2, .8, .95), a = 4 * PI * ramp(u, .1, .9)
  p.move('heart', 0, 2.5 * k + .6 * wave(u, 0, 2))
  p.turn('heart', -4 * k, 14 * k * wave(u, .1))
  p.turn('rotor', 0, 2160 * u)
  p.turn('lantern', 32 * k * cos(a), 0, 32 * k * sin(a))
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 10 * k, 0, 12 * k)
  p.turn('rotor', 0, 360 * u)
  p.turn('lantern', -16 * k, 0, -10 * k)
 },
 death(p, u) {
  const fall = drop(u / .5), slip = smooth((u - .3) / .3), rock = wave(u, 0, 5) * bounce(u, .7, .14)
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45) + 2 * rock, 24 * fall, -8 * slip)
  p.turn('rotor', 0, 720 * windDown(u, .5))
  p.move('lantern', 15 * slip, 3.5 * slip)
  p.turn('lantern', 0, 0, 90 * slip)
  return fall
 }
}

const blowerWheels = ['front', 'rear'].flatMap(n => sides.map(s => 'wheel_' + n + '_' + side(s)))
const blower = {
 clips: [
  {key: 'idle', length: 2, loop: true, spins: true}, {key: 'roll', length: .8, loop: true, travel: true, spins: true},
  {key: 'blow', length: 3, gesture: true}, hit(), death(2)
 ],
 wheels(p, angle) {
  for (const name of blowerWheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('auger', -360 * u)
  p.turn('heart', 0, 0, .6 * wave(u, 0, 2))
  plume(p, 'steam', u, {cycles: 2, strength: .9, travel: [1, 12, 4]})
  quiet(p, 'spray')
  return 1
 },
 roll(p, u) {
  blower.wheels(p, -360 * u)
  p.turn('auger', -720 * u)
  p.turn('heart', .6 * wave(u, 0, 4))
  plume(p, 'steam', u, {cycles: 1, strength: 1.1, travel: [0, 10, 12]})
  plume(p, 'spray', u, {cycles: 2, strength: .7, travel: [9, 9, 2]})
  return 1
 },
 blow(p, u) {
  const k = hold(u, .08, .25, .75, .92), buzz = k * wave(u, 0, 24)
  p.turn('auger', -360 * u - 1080 * smooth((u - .08) / .84))
  p.move('heart', .2 * buzz, 0, -1.5 * k)
  p.turn('heart', -1.5 * k, 0, .6 * buzz)
  blower.wheels(p, -19 * k)
  plume(p, 'steam', u, {cycles: 3, strength: 1 + .5 * k, travel: [1, 14, 4]})
  plume(p, 'spray', u, {cycles: 6, strength: 1.3 * k, travel: [12, 14, 2]})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  p.turn('auger', -90 * u)
  blower.wheels(p, 25 * k)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [1, 12, 4]})
  quiet(p, 'spray')
  return 1
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), fall = drop((u - .2) / .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * fall - 4 * bounce(u, .6, .07))
  p.turn('auger', -360 * windDown(u, .5))
  blower.wheels(p, -40 * smooth(u / .6))
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [1, 12, 4]})
  quiet(p, 'spray')
  return 1
 }
}

const aerosled = {
 clips: [
  {key: 'idle', length: 2, loop: true, spins: true}, {key: 'glide', length: 1, loop: true, travel: true, spins: true},
  {key: 'rev', length: 2.8, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.turn('propeller', 0, 0, 720 * u)
  plume(p, 'steam', u, {cycles: 2, strength: .8, travel: [0, 9, 4]})
  return 1
 },
 glide(p, u) {
  p.turn('propeller', 0, 0, 2160 * u)
  p.turn('heart', 1.2)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [0, 7, 14]})
  return 1
 },
 rev(p, u) {
  const k = hold(u, .06, .3, .7, .92)
  p.turn('propeller', 0, 0, 360 * u + 1800 * smooth((u - .05) / .85))
  p.turn('heart', 2 * k)
  plume(p, 'steam', u, {cycles: 4, strength: 1 + .6 * k, travel: [0, 12, 6 + 8 * k]})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', -4 * k, 0, 8 * k)
  p.move('heart', 0, 0, 1.5 * k)
  p.turn('propeller', 0, 0, 180 * u)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [0, 9, 4]})
  return 1
 },
 death(p, u) {
  const tip = drop((u - .25) / .35), rock = hold(u, 0, .1, .16, .3)
  p.turn('heart', -3 * rock, 0, -5 * rock + 84 * tip - 4 * bounce(u, .64, .07))
  p.turn('propeller', 0, 0, 540 * windDown(u, .6))
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [0, 9, 4]})
  return 1
 }
}

const crawlerWheels = sides.flatMap(s => [0, 1, 2].map(i => 'wheel_' + i + '_' + side(s)))
const crawler = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'crawl', length: 1.2, loop: true, travel: true, spins: true},
  {key: 'plow', length: 3.2, gesture: true}, hit(), death(2.2)
 ],
 wheels(p, angle) {
  for (const name of crawlerWheels) p.turn(name, angle)
 },
 idle(p, u) {
  plume(p, 'steam', u, {cycles: 2, strength: .9, travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 },
 crawl(p, u) {
  crawler.wheels(p, -720 * u)
  p.turn('plough', 4)
  plume(p, 'steam', u, {cycles: 1, strength: 1.1, travel: [0, 10, 10]})
  plume(p, 'spray', u, {cycles: 3, strength: .8, travel: [0, 5, -6]})
  return 1
 },
 plow(p, u) {
  const lower = hold(u, .06, .22, .66, .8), push = hold(u, .25, .4, .6, .75), dump = hold(u, .7, .8, .86, .96)
  p.move('plough', 0, -1.5 * lower + 2.5 * dump)
  p.turn('plough', -3 * lower + 10 * dump)
  p.move('heart', 0, 0, -3 * push)
  crawler.wheels(p, -69 * push)
  plume(p, 'steam', u, {cycles: 3, strength: 1 + .6 * push, travel: [1, 14, 4]})
  plume(p, 'spray', u, {cycles: 5, strength: 1.2 * push, travel: [0, 7, -5], spread: .31})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  p.move('heart', 0, 0, 1.5 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('plough', 6 * k)
  crawler.wheels(p, 30 * k)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 },
 death(p, u) {
  const slump = smooth((u - .1) / .35), rest = bounce(u, .5, .08)
  p.move('plough', 0, -1.8 * slump)
  p.turn('heart', -5 * slump + rest, 0, 7 * slump)
  crawler.wheels(p, -30 * smooth(u / .4))
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 }
}

const kettle = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, spins: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'whistle', length: 2.8, gesture: true}, hit(), death(2)
 ],
 spring(p, squash) {
  p.move('heart', 0, -squash)
  p.move('foot', 0, squash)
 },
 idle(p, u) {
  kettle.spring(p, 1.2 * breath(u))
  p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
  p.turn('vane', 0, 720 * u)
  plume(p, 'steam', u, {cycles: 2, strength: .8, travel: [3, 10, 0]})
  return 1
 },
 hop(p, u) {
  const crouch = bounce(u, 0, .16) + bounce(u, 1, .16), air = sin(PI * min(1, max(0, (u - .12) / .76)))
  kettle.spring(p, 1.8 * crouch)
  p.move('foot', 0, -2.5 * air)
  p.turn('heart', -6 * air + 3 * crouch)
  p.turn('vane', 0, 90 * air)
  p.move('root', 0, 8 * air)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [3, 8, 8]})
 },
 whistle(p, u) {
  const k = hold(u, .06, .2, .72, .9), shake = k * wave(u, 0, 14)
  kettle.spring(p, 1.4 * k)
  p.turn('heart', -2 * k, 0, 1.6 * shake)
  p.turn('vane', 0, 360 * u + 1440 * smooth((u - .05) / .8))
  plume(p, 'steam', u, {cycles: 4, strength: 1 + .8 * k, travel: [6 + 4 * k, 12 + 6 * k, 0]})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  kettle.spring(p, 1.3 * k)
  p.turn('heart', 9 * k, 0, 8 * k)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [3, 10, 0]})
  return 1
 },
 death(p, u) {
  const sag = smooth(u / .3), tip = drop((u - .3) / .3), rest = bounce(u, .64, .07)
  kettle.spring(p, 1.5 * sag)
  p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * tip - 3 * rest)
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [3, 10, 0]})
  return 1
 }
}

const vaneLamp = {
 clips: [
  {key: 'idle', length: 4, loop: true, spins: true}, {key: 'drift', length: 2, loop: true, travel: true, spins: true},
  {key: 'gather', length: 3.2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2), 0, 2 * wave(u, .45))
  p.turn('cups', 0, 720 * u)
  plume(p, 'spark', u, {cycles: 4, strength: .9, travel: [0, -7, 0]})
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 3 * wave(u))
  p.turn('cups', 0, 1080 * u)
  plume(p, 'spark', u, {cycles: 2, strength: 1, travel: [0, -7, 8]})
 },
 gather(p, u) {
  const k = hold(u, .08, .3, .7, .92), glow = bounce(u, .5, .12)
  p.move('heart', 0, 3 * k + glow)
  p.turn('heart', 0, 20 * k * wave(u, .1), 2 * glow * wave(u, 0, 10))
  p.turn('cups', 0, 360 * u + 1800 * smooth((u - .05) / .8))
  plume(p, 'spark', u, {cycles: 4, strength: 1 + .8 * k, travel: [0, -7 - 2 * k, 0]})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 14 * k, 0, 10 * k)
  p.turn('cups', 0, 360 * u)
  plume(p, 'spark', u, {cycles: 1, strength: 1, travel: [0, -7, 0]})
 },
 death(p, u) {
  const fall = drop(u / .5), tip = smooth((u - .45) / .2), rock = bounce(u, .72, .12) * wave(u, 0, 4)
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45), 20 * fall, 38 * tip + 3 * rock)
  p.turn('cups', 0, 540 * windDown(u, .5))
  plume(p, 'spark', u, {cycles: 4, strength: 1 - smooth(u / .4), travel: [0, -7 * (1 - fall), 0]})
  return fall
 }
}

export const motions = {
 ...Object.fromEntries(Object.entries({...founders, ...crew}).map(([id, {motion}]) => [id, motion])),
 beacon_copter: copter, snow_blower: blower, aero_sled: aerosled, snow_crawler: crawler, kettle_hopper: kettle,
 vane_lantern: vaneLamp,
 ...Object.fromEntries(['sled_racer', 'kettle_rod', 'lantern_buggy', 'aurora_moto'].map(id => [id, kartMotion(id)]))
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
