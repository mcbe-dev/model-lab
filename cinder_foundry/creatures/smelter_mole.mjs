import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, hold, bounce, recoil, hit, death, pairs} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {floor} = Math

export function model(creature) {
 const {bone, box} = creature('smelter_mole', {
  story: 'A mole with a drill bit for a nose and a miner\'s lamp on its brow. It bores ore veins under the foundry floor and comes up wherever the furnace is hungry.',
  role: 'Creature', health: 22, collision: {width: .9, height: .8}, yaw: .62, pitch: .28
 })
 bone('heart', 0, 6, 2, null)
 box('coal', 0, 6.5, 2, 10, 8, 14)
 box('guard', 0, 11, 3, 8, 1, 9)
 box('slate', 0, 2.5, 2, 8, 1, 12)
 bone('tail', 0, 6, 9)
 box('red', 0, 6, 10, 1, 1, 2)
 bone('head', 0, 6, -5)
 box('coal', 0, 6.5, -7, 8, 6, 5)
 box('steel', 0, 10, -6.5, 6, 1, 3)
 box('lamp', 0, 10.5, -8.5, 3, 2, 1)
 for (const s of sides) box('eye', s * 2.5, 7.5, -9.7, 1, 1, 1)
 bone('drill', 0, 6, -9.5, 'head')
 box('steel', 0, 6, -10.5, 4, 4, 2)
 box('steel', 0, 6, -12.5, 3, 3, 2, {roll: 45})
 box('plate', 0, 6, -14, 2, 2, 2)
 box('ivory', 0, 6, -15.5, 1, 1, 1)
 for (const s of sides) {
  bone('leg_front_' + side(s), s * 4.5, 5, -3)
  box('slate', s * 5.5, 3, -3, 3, 4, 3)
  box('ivory', s * 6, 1, -5, 4, 2, 3)
  bone('leg_rear_' + side(s), s * 4, 4, 7)
  box('slate', s * 4.5, 2.5, 7, 3, 3, 3)
  box('slate', s * 4.5, .5, 6, 3, 1, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'bore', length: 2.4, gesture: true}, hit, death(1.8)
 ],
 // Whole turns only, so the bit lines up again at every loop.
 spin(p, turns) {
  p.turn('drill', 0, 0, 360 * turns)
 },
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .2 * breath(u))
  p.turn('head', 4 * hold(u, .1, .16, .28, .34) - 2 * wave(u, .2), 10 * hold(u, .5, .58, .74, .82))
  motion.spin(p, smooth((u - .14) / .2))
 },
 walk(p, u) {
  for (const {bone, s, e} of pairs) {
   const delay = s * e > 0 ? 0 : .5
   p.turn(bone, 28 * wave(u, delay), 0, -s * 6 * lift(u, delay))
  }
  p.turn('heart', 0, 5 * wave(u), 3 * wave(u, .25))
  p.turn('head', 0, -4 * wave(u))
  motion.spin(p, u)
  p.land(1, /leg_/)
 },
 bore(p, u) {
  const k = hold(u, .06, .2, .8, .94)
  p.turn('heart', 10 * k)
  p.turn('head', 14 * k, 0, 0)
  p.move('head', 0, 0, -1.2 * k * (1 + wave(u, 0, 8)) / 2)
  for (const s of sides) p.turn('leg_front_' + side(s), -24 * k + 18 * k * wave(u, s > 0 ? 0 : .5, 6))
  motion.spin(p, 4 * smooth(u))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', -8 * k)
  p.move('heart', 0, 0, 1.4 * k)
  p.turn('head', -12 * k, 10 * k)
  for (const s of sides) p.turn('leg_front_' + side(s), 20 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const rear = hold(u, 0, .14, .2, .32), flip = smooth((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', -10 * rear, 0, -92 * flip + 5 * bounce(u, .58, .07))
  for (const {bone, s, e} of pairs) p.turn(bone, e * 10 * rest, 0, s * 20 * rest)
  p.turn('head', -10 * rest)
  motion.spin(p, smooth(u / .5))
  p.land()
 }
}
