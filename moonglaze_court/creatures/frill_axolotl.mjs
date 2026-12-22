import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death} from '../curves.mjs'
import {chain} from './gaits.mjs'

export const id = 'frill_axolotl'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'An axolotl that lives under the lily pads and breathes through six glass petals. They glow brighter whenever someone drops a coin in the pool.',
  role: 'Creature', health: 12, collision: {width: .9, height: .6}, yaw: .74, pitch: .32
 })
 bone('heart', 0, 5, 2, null)
 box('marble', 0, 5, 3, 10, 6, 14)
 box('glaze', 0, 8.5, 3, 4, 1, 12)
 box('ivory', 0, 2.5, 3, 8, 1, 12)

 bone('head', 0, 5, -4)
 box('marble', 0, 6, -8.5, 12, 6, 9)
 box('ivory', 0, 4, -12.5, 10, 2, 2)
 box('maw', 0, 5.5, -13.1, 6, 1, 1)
 for (const s of sides) box('eye', s * 3.8, 8, -12.9, 3, 3, 2)
 for (const s of sides) {
  bone('gill_' + side(s), s * 5.5, 8, -7, 'head')
  for (const [i, z] of [-10, -7, -4].entries()) {
   const pivot = [s * 5.5, 8 - i, z]
   box('petal:3:0:100', s * 5.5, 12 - i, z, 1, 8, 2, {roll: -s * (28 + i * 28), yaw: s * (i - 1) * 14, pivot})
  }
 }

 let z = 10, y = 5
 for (let i = 0; i < 3; i++) {
  const w = [6, 4, 2][i], h = [5, 4, 3][i]
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y, z + 2.5, w, h, 6)
  box('fin', 0, y + h / 2 + 1, z + 2.5, 1, 3, 6)
  z += 5.5
 }

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 4.5, 4, z)
  box('marble', s * 6.5, 2.5, z, 4, 3, 3)
  box('ivory', s * 8, 1, z - .5, 3, 2, 4)
 }
}

const axolotlTail = ['tail_0', 'tail_1', 'tail_2']
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'smile', length: 2.4, gesture: true}, hit(), death(2)
 ],
 gills(p, amount, phase, u) {
  for (const s of sides) p.turn('gill_' + side(s), 0, 0, s * amount * wave(u, phase + (s > 0 ? 0 : .1)))
 },
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2))
  motion.gills(p, 8, .1, u)
  chain(p, axolotlTail, u, 5, 0, .15)
 },
 walk(p, u) {
  // Salamanders swing the spine in an S while diagonal feet step.
  p.turn('heart', 0, 8 * wave(u))
  p.turn('head', 0, -10 * wave(u, .05))
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   const delay = s * e > 0 ? 0 : .5
   p.turn('leg_' + name + '_' + side(s), 0, s * 26 * wave(u, delay), 0)
   p.move('leg_' + name + '_' + side(s), 0, .9 * lift(u, delay))
  }
  motion.gills(p, 6, 0, u)
  chain(p, axolotlTail, u, 9, 0, .1)
 },
 smile(p, u) {
  const k = hold(u, .05, .25, .7, .9), pulse = hold(u, .25, .32, .6, .68)
  p.turn('head', 14 * k)
  p.move('heart', 0, .6 * k)
  for (const s of sides) p.turn('gill_' + side(s), -10 * k, 0, -s * (16 * k + 8 * pulse * wave(u, 0, 5)))
  for (const name of axolotlTail) p.turn(name, 0, 10 * pulse * wave(u, 0, 3))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 8 * k, 3 * k)
  p.turn('head', 6 * k)
  for (const s of sides) p.turn('gill_' + side(s), 0, 0, s * 20 * k)
  for (const name of axolotlTail) p.turn(name, 0, -10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -2 * fall)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   p.move('leg_' + name + '_' + side(s), s * 1.5 * fall, 2 * fall)
   p.turn('leg_' + name + '_' + side(s), 0, -s * e * 30 * fall, 0)
  }
  p.turn('head', -3 * rest, 12 * rest)
  for (const s of sides) p.turn('gill_' + side(s), 0, 0, -s * 30 * rest)
  for (const [i, name] of axolotlTail.entries()) p.turn(name, 0, [10, 14, 16][i] * rest)
 }
}
