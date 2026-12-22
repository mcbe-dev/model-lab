import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death, kneel, pairs} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('hoist_giraffe', {
  story: 'The foundry crane grew legs and wandered off the gantry. It still carries the hook in its mouth and lowers it for anyone who needs a crucible lifted.',
  role: 'Creature', health: 44, collision: {width: 1.2, height: 3.6}, yaw: .62, pitch: .14
 })
 bone('heart', 0, 26, 2, null)
 box('iron', 0, 27, 2, 10, 9, 16)
 box('guard', 0, 32, 3, 9, 2, 8)
 box('slate', 0, 22.5, 2, 8, 1, 13)
 for (const s of sides) box('hazard', s * 5.3, 27, 4, 1, 6, 8)
 bone('tail', 0, 30, 10)
 box('steel', 0, 27, 10.5, 1, 6, 1)
 box('red', 0, 23.5, 10.5, 2, 2, 2)
 bone('neck', 0, 31, -5)
 box('steel', 0, 39.5, -5, 4, 23, 4)
 for (const y of [37, 42, 47]) box('plate', 0, y, -5, 5, 2, 5)
 bone('head', 0, 50, -6, 'neck')
 box('iron', 0, 52.5, -9, 6, 5, 9)
 box('red', 0, 55.5, -8, 5, 1, 6)
 box('slate', 0, 51.5, -14, 4, 3, 2)
 for (const s of sides) {
  box('eye', s * 1.5, 54, -13.7, 2, 2, 1)
  box('steel', s * 1.5, 57.5, -6, 1, 3, 1)
  box('lamp', s * 1.5, 59.5, -6, 2, 1, 2)
  box('red', s * 3.5, 55, -5.5, 2, 1, 3)
 }
 bone('hook', 0, 50, -14, 'head')
 box('steel', 0, 45.5, -14, 1, 9, 1)
 box('plate', 0, 40.5, -14, 3, 2, 3)
 box('steel', 1, 38.5, -14, 1, 3, 1)
 box('steel', -.5, 37.5, -14, 2, 1, 1)
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 24, z)
  box('steel', s * 3.5, 13, z, 3, 22, 3)
  box('red', s * 3.5, 12, z, 4, 2, 4)
  box('slate', s * 3.5, 1, z - .5, 4, 2, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true},
  {key: 'lower', length: 3.2, gesture: true}, hit, death(2.4)
 ],
 swing(p, k) {
  p.turn('hook', k)
 },
 idle(p, u) {
  p.move('heart', 0, -.3 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .3 * breath(u))
  p.turn('neck', 2 * wave(u, .1), 6 * hold(u, .1, .22, .4, .5) - 6 * hold(u, .58, .7, .84, .94))
  p.turn('head', -2 * wave(u, .1), 4 * wave(u, .2))
  motion.swing(p, 5 * wave(u, .25, 2))
  p.turn('tail', 0, 0, 14 * wave(u, 0, 2))
 },
 walk(p, u) {
  for (const {bone, s} of pairs) {
   const delay = s > 0 ? 0 : .5
   p.turn(bone, 16 * wave(u, delay))
   p.move(bone, 0, 1.6 * lift(u, delay) - 1.6)
  }
  p.turn('heart', 0, 2 * wave(u), 2.5 * wave(u))
  p.turn('neck', -3 + 4 * wave(u, .15, 2), -2 * wave(u))
  p.turn('head', 3 - 4 * wave(u, .15, 2))
  motion.swing(p, 10 * wave(u, .35, 2))
  p.turn('tail', 0, 0, 16 * wave(u, .2))
  p.land(1, /leg_/)
 },
 lower(p, u) {
  const k = hold(u, .08, .32, .7, .92), sway = k * hold(u, .3, .38, .62, .7)
  p.turn('neck', -34 * k)
  p.turn('head', 26 * k)
  motion.swing(p, 8 * k + 14 * sway * wave(u, 0, 4))
  for (const s of sides) p.turn('leg_front_' + side(s), 7 * k, 0, s * 8 * k)
  for (const s of sides) p.turn('leg_rear_' + side(s), 7 * k)
  p.turn('heart', -7 * k)
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('neck', -10 * k, 12 * k)
  p.turn('head', 10 * k)
  p.move('heart', 0, 0, 1.4 * k)
  motion.swing(p, 26 * k)
 },
 death(p, u) {
  const sway = hold(u, 0, .14, .2, .34), kneel = drop((u - .12) / .3), fall = drop((u - .34) / .3), rest = smooth((u - .6) / .3)
  p.turn('heart', 4 * sway - 8 * kneel, 0, -84 * fall + 4 * bounce(u, .66, .07))
  for (const {bone, e, s} of pairs) p.turn(bone, e * 30 * kneel - (s < 0 ? 10 : 4) * rest)
  p.turn('neck', -10 * sway + 30 * kneel - 20 * rest, 0, 10 * rest)
  p.turn('head', 8 * sway - 20 * kneel + 26 * rest)
  motion.swing(p, 30 * hold(u, .3, .45, .55, .7) + 60 * rest)
  p.land()
 }
}
