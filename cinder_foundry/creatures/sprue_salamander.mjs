import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death, pairs} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('sprue_salamander', {
  story: 'It sleeps in the sprue channels after a pour and wakes when the metal sets. The bands on its back glow brighter the longer it basks.',
  role: 'Creature', health: 16, collision: {width: .8, height: .6}, yaw: .75, pitch: .32
 })
 bone('heart', 0, 4, 2, null)
 box('iron', 0, 4.5, 2, 8, 5, 14)
 box('slate', 0, 2, 2, 6, 1, 12)
 for (let i = 0; i < 4; i++) box('lava', 0, 7.2, -3.5 + i * 3.6, 6, 1, 2)
 for (const s of sides) box('red', s * 4.2, 5, 2, 1, 3, 12)
 bone('head', 0, 5, -5)
 box('iron', 0, 5.5, -8.5, 7, 4, 7)
 box('red', 0, 7.8, -8.5, 5, 1, 5)
 box('slate', 0, 4.5, -13, 5, 3, 2)
 for (const s of sides) box('eye', s * 2.6, 6.5, -12.2, 2, 2, 1)
 bone('tongue', 0, 4, -11, 'head')
 box('lava', 0, 4, -12, 1, 1, 4)
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 4, z)
  box('iron', s * 5.5, 4, z, 4, 2, 3)
  box('red', s * 7, 2, z, 2, 4, 2)
  box('slate', s * 7.5, .5, z - 1, 3, 1, 4)
 }
 bone('tail_0', 0, 4.5, 8.5)
 box('iron', 0, 4.5, 11, 6, 4, 6)
 box('lava', 0, 6.8, 11, 4, 1, 2)
 bone('tail_1', 0, 4.3, 13.5, 'tail_0')
 box('iron', 0, 4.2, 16, 4, 3, 6)
 box('lava', 0, 6, 16, 2, 1, 2)
 bone('tail_2', 0, 4, 18.5, 'tail_1')
 box('red', 0, 3.8, 21, 2, 2, 6)
 box('lamp', 0, 3.8, 24.5, 2, 2, 2)
}

const lizardLegs = pairs

export const motion = {
 clips: [
  {key: 'idle', length: 3.4, loop: true}, {key: 'crawl', length: .9, loop: true, travel: true},
  {key: 'bask', length: 2.8, gesture: true}, hit, death(2)
 ],
 tail(p, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw)
  p.turn('tail_1', pitch * .5, yaw * 1.2)
  p.turn('tail_2', 0, yaw * 1.5)
 },
 flick(p, k) {
  p.move('tongue', 0, 0, -3.5 * k)
 },
 idle(p, u) {
  p.move('heart', 0, .15 * breath(u))
  p.turn('head', 2 * wave(u, .1), 10 * hold(u, .1, .2, .36, .46) - 6 * hold(u, .6, .68, .8, .9))
  motion.flick(p, hold(u, .5, .53, .56, .6))
  motion.tail(p, 6 * wave(u, .2))
 },
 crawl(p, u) {
  for (const {bone, s, e} of lizardLegs) {
   const delay = s * e > 0 ? 0 : .5
   p.turn(bone, 0, -s * 26 * wave(u, delay), -s * 12 * lift(u, delay))
  }
  p.turn('heart', 0, 8 * wave(u, .25))
  p.turn('head', 0, -8 * wave(u, .25))
  motion.tail(p, -10 * wave(u, .4))
  p.land(1, /leg_/)
 },
 bask(p, u) {
  const k = hold(u, .06, .26, .74, .94)
  p.turn('heart', 12 * k)
  for (const {bone, e, s} of lizardLegs) p.turn(bone, e > 0 ? -12 * k : -12 * k, 0, e > 0 ? -s * 10 * k : 0)
  p.turn('head', 8 * k, 6 * k * wave(u, .1))
  motion.flick(p, k * hold(u, .4, .44, .48, .52) + k * hold(u, .58, .62, .66, .7))
  motion.tail(p, 18 * k * wave(u, 0, 2), -10 * k)
  p.land(1, /leg_rear|tail_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 0, 10 * k)
  p.turn('head', 10 * k, -12 * k)
  motion.tail(p, 20 * k, 6 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const rise = hold(u, 0, .14, .2, .34), fall = drop((u - .2) / .32), rest = smooth((u - .5) / .3)
  p.turn('heart', 8 * rise, 0, 84 * fall - 5 * bounce(u, .6, .07))
  p.turn('head', -6 * rest, 10 * rest)
  for (const {bone, e, s} of lizardLegs) p.turn(bone, 0, e * 14 * rest, -s * 10 * rest)
  motion.tail(p, -24 * rest)
  p.land()
 }
}
