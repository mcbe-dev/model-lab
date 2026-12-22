import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, recoil, hit, death, pairs, trot} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {min} = Math

export function model(creature) {
 const {bone, box} = creature('flywheel_tortoise', {
  story: 'An old tortoise that dozed under the line shaft until a flywheel settled on its shell. It keeps the wheel turning for the night shift and pulls its head in when the belts squeal.',
  role: 'Creature', health: 70, collision: {width: 1.2, height: 1.9}, yaw: .72, pitch: .2
 })
 bone('heart', 0, 6, 2, null)
 box('slate', 0, 4, 2, 14, 2, 18)
 box('iron', 0, 7.5, 2, 16, 5, 20)
 box('guard', 0, 11, 2, 14, 2, 16)
 box('red', 0, 12.5, 2, 10, 1, 12)
 for (const s of sides) {
  box('rib', s * 8.4, 7.5, 2, 1, 3, 18)
  box('iron', s * 2.5, 17.5, 2, 2, 11, 3)
  box('plate', s * 2.5, 22, 2, 2, 4, 6)
 }
 box('steel', 0, 22, 2, 7, 2, 2)
 bone('wheel', 0, 22, 2)
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box('steel', 0, 22 + 7.5 * Math.cos(a), 2 + 7.5 * Math.sin(a), 2, 2, 8, {pitch: i * 45})
 }
 box('red', 0, 22, 2, 1, 13, 2)
 box('red', 0, 22, 2, 1, 2, 13)
 box('lamp', 0, 22, 2, 3, 3, 3)
 bone('head', 0, 7, -8)
 box('iron', 0, 7, -9, 4, 4, 8)
 box('iron', 0, 8, -15, 6, 5, 6)
 box('red', 0, 10.8, -15, 4, 1, 4)
 box('slate', 0, 6.5, -18.4, 4, 2, 1)
 for (const s of sides) box('eye', s * 1.8, 9, -18.2, 2, 2, 1)
 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 6, 5, z)
  box('slate', s * 6.5, 3, z, 4, 5, 4)
  box('ivory', s * 6.5, .5, z - 2, 3, 1, 2)
 }
 bone('tail', 0, 5, 12)
 box('iron', 0, 5, 13.5, 2, 2, 3)
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.6, loop: true},
  {key: 'spin', length: 2.4, gesture: true}, hit, death(2.4)
 ],
 tuck(p, k) {
  p.move('head', 0, -.3 * k, 2.2 * k)
  p.turn('head', -6 * k)
 },
 idle(p, u) {
  p.turn('wheel', -360 * u)
  p.turn('head', 3 * wave(u, .1), 12 * hold(u, .1, .2, .4, .5) - 10 * hold(u, .56, .66, .84, .94))
  p.move('heart', 0, .2 * breath(u))
  p.turn('tail', 0, 6 * wave(u, .3))
 },
 walk(p, u) {
  trot(p, u, 14, 1.2)
  p.turn('wheel', -360 * u)
  p.turn('heart', 0, 2 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
  p.turn('tail', 0, 8 * wave(u, .2))
  p.land(1, /leg_/)
 },
 spin(p, u) {
  const k = hold(u, .06, .2, .8, .94)
  p.turn('wheel', -360 * (3 * smooth(u)))
  motion.tuck(p, k)
  p.turn('heart', 0, 0, 1.5 * k * wave(u, 0, 12))
  for (const {bone} of pairs) p.turn(bone, 0, 0, -1.5 * k * wave(u, 0, 12))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  motion.tuck(p, k)
  p.turn('wheel', 24 * k)
  p.turn('heart', 3 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const slow = 1 - (1 - min(1, u / .7)) ** 2, rest = smooth((u - .3) / .4)
  p.turn('wheel', -200 * slow)
  motion.tuck(p, hold(u, 0, .12, .2, .35))
  p.turn('head', -12 * rest, 14 * rest)
  p.move('head', 0, -1.2 * rest, -1 * rest)
  for (const {bone, s} of pairs) p.turn(bone, 0, 0, s * 34 * rest)
  p.turn('heart', 0, 0, 3 * bounce(u, .6, .1))
  p.land()
 }
}
