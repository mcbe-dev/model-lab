import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, hit, death, pairs, trot} from '../curves.mjs'
import {dogEars} from '../poses.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('cinder_hound', {
  story: 'A night watch hound with a firebox in its chest and enamel ears that hang to its jaw. It walks the furnace line and shakes the soot off its coat at every corner.',
  role: 'Creature', health: 30, collision: {width: .9, height: 1.4}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 13, 2, null)
 box('iron', 0, 13.5, 3, 9, 8, 17)
 box('grate', 0, 13, -6, 7, 6, 2)
 box('guard', 0, 18, 4, 10, 2, 12)
 box('plate', 0, 16.5, -4.5, 10, 4, 3)
 box('slate', 0, 9.5, 3, 7, 1, 13)
 bone('tail_0', 0, 16, 11.5)
 box('iron', 0, 17.5, 13.5, 3, 3, 5, {pitch: 30})
 bone('tail_1', 0, 19, 15.5, 'tail_0')
 box('red', 0, 20.5, 17, 3, 3, 4, {pitch: 45})
 box('lamp', 0, 22.5, 18.5, 3, 3, 3, {pitch: 45})

 bone('head', 0, 18, -6)
 box('iron', 0, 21, -9.5, 9, 8, 8)
 box('muzzle', 0, 18, -15.5, 5, 4, 5)
 box('slate', 0, 19.5, -18.2, 3, 2, 1)
 box('red', 0, 25.5, -9.5, 7, 1, 6)
 for (const s of sides) box('eye', s * 2.4, 22, -13.7, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 24, -9.5, 'head')
  box('red', s * 5.5, 20.5, -9.5, 2, 8, 5, {roll: s * 8, pivot: [s * 4.5, 24, -9.5]})
  box('ivory', s * 5.9, 16, -9.5, 2, 2, 4, {roll: s * 8, pivot: [s * 4.5, 24, -9.5]})
 }
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 11, z)
  box('iron', s * 3, 6, z, 3, 8, 3)
  box('red', s * 3, 8.5, z, 4, 3, 4)
  box('slate', s * 3, 1, z - .5, 3, 2, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'shake', length: 2.2, gesture: true}, hit, death(2)
 ],
 tail(p, pitch, wag) {
  p.turn('tail_0', pitch, wag)
  p.turn('tail_1', pitch * .6, wag * 1.3)
 },
 idle(p, u) {
  p.move('heart', 0, -.3 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .3 * breath(u))
  p.turn('head', 2 * wave(u, .1), 14 * hold(u, .1, .2, .4, .5) - 10 * hold(u, .55, .65, .8, .9))
  dogEars(p, 2 * wave(u, .15), 3 * breath(u - .1))
  motion.tail(p, 2 * wave(u), 22 * hold(u, .6, .64, .76, .82) * wave(u, 0, 10))
 },
 walk(p, u) {
  trot(p, u, 22, 1.4)
  p.turn('heart', 1.5 * wave(u, .2, 2))
  p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
  dogEars(p, -6 + 8 * wave(u, .3, 2), 4 * breath(2 * u - .3))
  motion.tail(p, 6, 14 * wave(u, .1))
  p.land(1, /leg_/)
 },
 shake(p, u) {
  const k = hold(u, .06, .2, .78, .94), shiver = k * wave(u, 0, 9)
  p.turn('heart', 0, 0, 7 * shiver)
  for (const {bone} of pairs) p.turn(bone, 0, 0, -7 * shiver)
  p.turn('head', -3 * k, 0, 14 * k * wave(u, .08, 9))
  dogEars(p, -4 * k, 11 * k * (1 + wave(u, .18, 9)))
  motion.tail(p, 10 * k, 18 * k * wave(u, .25, 9))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', 8 * k, 10 * k)
  p.move('heart', 0, 0, 1.6 * k)
  dogEars(p, 18 * k, 12 * k)
  motion.tail(p, -18 * k, 0)
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .18) / .34), rest = smooth((u - .48) / .3)
  p.turn('heart', -5 * sag, 0, 8 * sag - 84 * fall + 5 * bounce(u, .59, .07))
  p.move('heart', -6 * fall)
  p.turn('head', -8 * sag + 6 * rest, 6 * rest)
  dogEars(p, 6 * rest, 10 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 12 * rest * (s > 0 ? 1 : .5))
  motion.tail(p, -12 * rest, 10 * rest)
  p.land()
 }
}
