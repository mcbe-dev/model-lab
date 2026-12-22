import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, hit, death} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('tipper_cart', {
  story: 'A coal tub that ran off its rails and kept going. It rolls to the furnace on its own, tips its load into the hearth and rolls back for more.',
  role: 'Creature', health: 34, collision: {width: 1, height: 1.2}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 6, 2, null)
 box('iron', 0, 6.5, 2, 12, 3, 18)
 box('steel', 0, 6.5, -8, 2, 2, 3)
 box('lamp', 0, 6.5, -10, 3, 3, 1)
 bone('bucket', 0, 8, 10)
 box('guard', 0, 13, 2, 14, 9, 16)
 box('coal', 0, 17.6, 2, 12, 1, 14)
 box('hazard', 0, 13, -6.4, 12, 7, 1)
 box('steel', 0, 17.8, -6.4, 16, 2, 2)
 box('steel', 0, 17.8, 10.4, 16, 2, 2)
 for (const s of sides) {
  box('eye', s * 3.2, 14.5, -7.3, 3, 3, 1)
  box('plate', s * 7.4, 13, 2, 1, 7, 12)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 8]]) {
  bone('wheel_' + name + '_' + side(s), s * 7, 4.3, z)
  box('slate', s * 7, 4.3, z, 2, 8, 3)
  box('slate', s * 7, 4.3, z, 2, 3, 8)
  box('slate', s * 7, 4.3, z, 2, 6, 6)
  box('steel', s * 8.2, 4.3, z, 1, 3, 3)
 }
}

const wheels = sides.flatMap(s => ['front', 'rear'].map(name => 'wheel_' + name + '_' + side(s)))

export const motion = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'tip', length: 2.8, gesture: true}, hit, death(2)
 ],
 spin(p, angle) {
  for (const name of wheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('bucket', -1.2 * breath(u))
  motion.spin(p, 4 * wave(u))
  p.turn('heart', 0, 0, .8 * wave(u, .2))
 },
 roll(p, u) {
  motion.spin(p, -360 * u)
  p.turn('bucket', .8 * wave(u, 0, 4))
 },
 tip(p, u) {
  const k = hold(u, .08, .34, .66, .9), jolt = bounce(u, .36, .05)
  p.turn('bucket', 52 * k + 3 * jolt)
  p.turn('heart', -1.5 * k)
  motion.spin(p, -12 * hold(u, 0, .08, .1, .2) + 12 * hold(u, .88, .94, .96, 1))
  p.land(1, /wheel_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  p.turn('bucket', 10 * k)
  motion.spin(p, 30 * k)
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), fall = drop((u - .2) / .32), rest = smooth((u - .5) / .3)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * fall - 4 * bounce(u, .6, .07))
  p.turn('bucket', 12 * rest)
  motion.spin(p, -40 * smooth(u / .6) - 20 * rest)
  p.land()
 }
}
