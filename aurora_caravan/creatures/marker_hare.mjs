import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, ramp, hold, bump, drop, hit, death, legs} from '../moves.mjs'

const {sin, cos, PI, max} = Math

export function model(creature) {
 const {bone, box} = creature('marker_hare', {
  story: 'An arctic hare runs ahead with the trail markers in its saddle pack. It thumps the ice twice where the crust is thin.',
  role: 'Creature', health: 12, collision: {width: .8, height: 1.4}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 6, 4, 'root')
 box('white', 0, 10.5, 1.5, 10, 9, 15)
 box('white', 0, 11, 6.5, 11, 10, 8)
 box('fluff', 0, 9.5, -6.5, 8, 8, 3)
 box('blanket', 0, 16.5, 3, 11, 2, 10)
 for (const s of sides) {
  box('blanket', s * 6, 14.5, 3, 2, 3, 10)
  box('pouch', s * 7, 10.5, 3.5, 2, 6, 7)
  box('hem', s * 7.2, 13.5, 3.5, 3, 1, 8)
  box('buckle', s * 8.2, 11, 3.5, 1, 3, 3)
 }
 box('roll:x', 0, 19.5, 5.5, 12, 4, 4)
 for (const s of sides) box('webbing', s * 4, 19.5, 5.5, 2, 5, 5)
 box('pole', -4, 24, 1, 1, 14, 1)
 box('brass', -4, 31.5, 1, 2, 1, 2)
 bone('pennant', -4, 30.5, 1.5)
 box('tag', -4, 28, 5, 0, 5, 7)
 bone('tail', 0, 12, 10.5)
 box('fluff', 0, 13, 11.5, 5, 5, 4)

 bone('head', 0, 13, -6)
 box('white', 0, 17, -10, 9, 8, 8)
 box('fluff', 0, 14.5, -14.5, 5, 3, 2)
 box('blush', 0, 16.4, -15.8, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.9, 18.5, -14.3, 3, 3, 1)
  box('white', s * 3.8, 15, -11, 3, 4, 6)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.2, 20.5, -8.5, 'head')
  box('ear', s * 2.6, 26, -8.5, 3, 12, 2, {roll: -s * 8, pivot: [s * 2.2, 20.5, -8.5]})
 }

 for (const s of sides) {
  bone('leg_front_' + side(s), s * 2.6, 7, -5, 'root')
  box('white', s * 2.6, 4.5, -5, 3, 6, 3)
  box('fluff', s * 2.6, 1, -5.5, 3, 2, 4)
  bone('leg_rear_' + side(s), s * 4.4, 9, 6.5, 'root')
  box('white', s * 4.4, 8, 6.5, 3, 7, 7)
  box('white', s * 4.4, 3.5, 8.5, 3, 4, 3)
  box('fluff', s * 4.4, 1, 5, 3, 2, 9)
  for (const i of [-1, 1]) box('tooth', s * 4.4 + i * .9, .8, .1, 1, 1, 1)
 }
}

const hareFront = legs({height: 7, toe: 2.5, heel: 1.5, top: 0, half: 0, belly: 0})
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'hop', length: .7, loop: true, travel: true},
  {key: 'thump', length: 2.4, gesture: true}, hit(), death(2)
 ],
 ears(p, pitch, roll = 0, yaw = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, s * yaw, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1, 2), 7 * wave(u), 2 * wave(u, .3))
  for (const s of sides) p.turn('ear_' + side(s), 3 * wave(u, s > 0 ? .1 : .35), 0, s * 3 * breath(2 * u))
  p.turn('ear_right', 0, 10 * hold(u, .55, .62, .72, .8))
  p.turn('tail', 0, 0, 8 * wave(u, .2, 2))
  p.turn('pennant', 0, 10 * wave(u, .25, 2))
 },
 hop(p, u) {
  const air = max(0, wave(u))
  p.move('root', 0, 3.6 * air + 1.2 * lift(u, .1))
  p.turn('heart', 4 * wave(u, -.04))
  p.turn('head', -5 * wave(u, -.04))
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -18 * lift(u, .1))
   hareFront.plant(p, 'leg_front_' + side(s), 26 * lift(u, .32) - 12 * lift(u, .72))
  }
  motion.ears(p, 4 + 12 * air)
  p.turn('tail', 12 * wave(u, .1))
  p.turn('pennant', 0, 14 * wave(u, .2))
 },
 thump(p, u) {
  const k = hold(u, .04, .2, .82, .97), a = 13 * k * PI / 180
  const stamp = bump(u, .42, .07) + bump(u, .6, .07), shake = bump(u, .46, .04) + bump(u, .64, .04)
  p.turn('heart', 13 * k - 1.2 * shake)
  p.move('heart', 0, 1.2 * k)
  p.turn('head', -11 * k)
  for (const s of sides) {
   p.move('leg_front_' + side(s), 0, cos(a) + 9 * sin(a) - 1 + 1.2 * k, sin(a) - 9 * cos(a) + 9)
   p.turn('leg_front_' + side(s), 28 * k)
  }
  p.move('leg_rear_right', 0, 1.2 * stamp)
  p.turn('leg_rear_right', 14 * stamp)
  motion.ears(p, -4 * k, 8 * k, 14 * k * wave(u, 0, 2))
  p.turn('tail', 0, 0, 10 * k * wave(u, 0, 6))
  p.turn('pennant', 0, 12 * wave(u, .1, 3) * k + 8 * shake)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 4 * k)
  p.turn('head', 6 * k, 9 * k)
  motion.ears(p, 24 * k, 6 * k)
  p.turn('pennant', 0, 18 * k)
 },
 death(p, u) {
  const tip = drop((u - .12) / .38), settle = ramp(u, .5, .82)
  p.move('root', 10 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 86 * tip - 5 * bump(u, .58, .07))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 16 * settle)
   p.turn('leg_rear_' + side(s), -22 * settle)
  }
  motion.ears(p, 26 * settle, 0, 0)
  p.turn('head', -6 * settle)
  p.turn('pennant', 0, 10 * (1 - settle) * wave(u, 0, 3))
  return 1
 }
}
