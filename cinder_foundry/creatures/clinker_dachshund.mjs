import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, hit, death, pairs, trot} from '../curves.mjs'
import {dogEars} from '../poses.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

export function model(creature) {
 const {bone, box} = creature('clinker_dachshund', {
  story: 'A long low dog that noses through the ash pit for clinker. Its enamel ears drag in the cinders and its tail lamp shows where it has been digging.',
  role: 'Creature', health: 20, collision: {width: .7, height: .8}, yaw: .75, pitch: .24
 })
 bone('heart', 0, 8, 2, null)
 box('iron', 0, 8.5, 3, 7, 6, 22)
 box('guard', 0, 12, 3, 6, 1, 17)
 box('slate', 0, 5, 3, 5, 1, 18)
 for (const s of sides) box('stripes', s * 3.6, 8.5, 3, 1, 3, 14)
 bone('tail_0', 0, 10, 13.5)
 box('iron', 0, 11, 15.5, 2, 2, 4, {pitch: 25})
 bone('tail_1', 0, 12, 17, 'tail_0')
 box('red', 0, 13, 18.5, 2, 2, 3, {pitch: 40})
 box('lamp', 0, 14, 20, 2, 2, 2, {pitch: 40})
 bone('head', 0, 10, -7)
 box('iron', 0, 11.5, -10, 6, 6, 6)
 box('muzzle', 0, 9.5, -15.5, 4, 3, 5)
 box('slate', 0, 10.5, -18.3, 2, 1, 1)
 box('red', 0, 15, -10, 4, 1, 4)
 for (const s of sides) box('eye', s * 1.6, 12.5, -13.2, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 13.5, -9.5, 'head')
  box('red', s * 3.6, 10, -9.5, 1, 7, 4, {roll: s * 6, pivot: [s * 3, 13.5, -9.5]})
 }
 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 2.5, 6.5, z)
  box('iron', s * 2.5, 4, z, 2, 5, 2)
  box('slate', s * 2.5, 1, z - .5, 3, 2, 3)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.4, loop: true}, {key: 'walk', length: .6, loop: true},
  {key: 'dig', length: 2.6, gesture: true}, hit, death(1.8)
 ],
 tail(p, pitch, wag) {
  p.turn('tail_0', pitch, wag)
  p.turn('tail_1', pitch * .6, wag * 1.3)
 },
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .2 * breath(u))
  p.turn('head', 3 * wave(u, .1) - 6 * hold(u, .2, .28, .4, .48), -12 * hold(u, .55, .63, .8, .88))
  dogEars(p, 2 * wave(u, .15), 2 * breath(u))
  motion.tail(p, 2 * wave(u), 20 * wave(u, 0, 3))
 },
 walk(p, u) {
  trot(p, u, 30, 1)
  p.turn('heart', 0, 3 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
  dogEars(p, -4 + 6 * wave(u, .3, 2), 3 * breath(2 * u))
  motion.tail(p, 6, 16 * wave(u, .1))
  p.land(1, /leg_/)
 },
 dig(p, u) {
  const k = hold(u, .06, .2, .8, .94), scrape = k * wave(u, 0, 8)
  p.turn('heart', 7 * k)
  p.turn('head', 14 * k, 6 * k * wave(u, .1, 2))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), -26 * k + 34 * k * max(0, s * scrape))
   p.turn('leg_rear_' + side(s), -7 * k)
  }
  dogEars(p, 10 * k, 4 * k)
  motion.tail(p, 10 * k, 26 * k * wave(u, .1, 6))
  p.land(1, /leg_rear/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', 10 * k, 12 * k)
  p.turn('heart', 0, 6 * k)
  p.move('heart', 0, 0, 1.4 * k)
  dogEars(p, 20 * k, 12 * k)
  motion.tail(p, -14 * k, 0)
 },
 death(p, u) {
  const hop = hold(u, 0, .12, .18, .32), fall = drop((u - .16) / .32), rest = smooth((u - .46) / .3)
  p.turn('heart', 4 * hop, 0, -86 * fall + 5 * bounce(u, .56, .08))
  p.turn('head', 0, -6 * rest, 8 * rest)
  dogEars(p, 0, -12 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, e * (s < 0 ? 16 : 6) * rest)
  motion.tail(p, 0, 14 * rest)
  p.land()
 }
}
