import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, hit, death, legs} from '../moves.mjs'

const {sin, PI} = Math

export function model(creature) {
 const {bone, box} = creature('sled_samoyed', {
  story: 'A samoyed in orange booties leads the sled team. It smiles at every storm, and the bell on its harness tells the others where to turn.',
  role: 'Creature', health: 30, collision: {width: 1, height: 1.8}, yaw: .74, pitch: .2, runs: true
 })
 bone('heart', 0, 10, 8, 'root')
 box('fluff', 0, 17, 2, 13, 13, 22)
 box('white', 0, 10.5, 2, 11, 2, 20)
 box('fluff', 0, 18, -10, 17, 15, 6)
 box('fluff', 0, 24.5, -6, 15, 4, 10)
 box('webbing', 0, 17, -3, 15, 15, 3)
 box('webbing', 0, 24, 5, 4, 1, 16)
 box('brass', 0, 24.5, 12, 4, 2, 3)
 for (const s of sides) {
  box('webbing', s * 7, 15, 5, 1, 3, 16)
  box('buckle', s * 7.4, 15, -3, 1, 4, 4)
 }
 bone('bell', 0, 12, -13)
 box('strap', 0, 11.5, -13.5, 2, 1, 1)
 box('brass', 0, 9.5, -14, 4, 4, 4)

 bone('head', 0, 24, -12)
 box('fluff', 0, 29.5, -17, 14, 12, 11)
 box('white', 0, 26.5, -25, 7, 5, 6)
 box('beak', 0, 28.2, -28.4, 3, 2, 1)
 for (const s of sides) {
  box('eye', s * 3.8, 30.5, -22.9, 3, 3, 1)
  box('blush', s * 5.4, 27.5, -22.8, 2, 1, 1)
  box('fluff', s * 7.4, 27.5, -16, 2, 6, 8)
  box('fluff', s * 4.6, 37, -15, 4, 4, 3, {roll: -s * 8})
  box('fluff', s * 5, 39.6, -15, 2, 2, 2, {roll: -s * 8})
  box('blush', s * 4.6, 37, -16.6, 2, 2, 1, {roll: -s * 8})
 }
 bone('jaw', 0, 25, -21.5, 'head')
 box('white', 0, 24.6, -24.5, 5, 2, 5)
 bone('tongue', 0, 25, -25, 'jaw')
 box('blush', 0, 24.6, -27.5, 3, 1, 4, {pitch: -22})

 let y = 22, z = 12
 for (const [i, [pitch, w, d]] of [[50, 7, 6], [86, 8, 6], [122, 8, 6], [160, 7, 5], [196, 5, 4]].entries()) {
  const a = pitch * Math.PI / 180
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('fluff', 0, y + Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d, {pitch: -pitch})
  y += Math.sin(a) * d
  z += Math.cos(a) * d
 }
 for (const s of sides) for (const [name, at] of [['front', -8], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 9, at, 'root')
  box('white', s * 4, 6.5, at, 5, 9, 5)
  box('boot', s * 4, 1.5, at - 1, 6, 3, 7)
  box('hem', s * 4, 3.5, at - 1, 7, 1, 8)
 }
}

const samoyedLegs = legs({height: 9, toe: 5, heel: 3, top: 2, half: 2.5, belly: 9.5})
export const motion = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: .8, loop: true}, {key: 'run', length: .5, loop: true},
  {key: 'shake', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 wag(p, u, cycles, amount, lift = 0) {
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, lift * (i ? .3 : 1), 0, amount * (i ? .35 : 1) * wave(u, i * .07, cycles))
 },
 pant(p, u, cycles, open = 1) {
  p.turn('jaw', open * (-6 - 4 * breath(cycles * u)))
  p.turn('tongue', open * 5 * wave(u, .1, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u, 0, 2))
  p.turn('head', 1.5 * wave(u, .1, 2), 6 * wave(u), 4 * hold(u, .55, .62, .78, .86))
  motion.pant(p, u, 6)
  motion.wag(p, u, 4, 8)
  p.turn('bell', 4 * wave(u, .2, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .9 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2))
  samoyedLegs.trot(p, u, 22, 1.4)
  motion.pant(p, u, 2)
  motion.wag(p, u, 2, 10)
  p.turn('bell', 10 * wave(u, .25, 2))
 },
 run(p, u) {
  const bob = 2.2 + .9 * wave(u, .05), rock = 4 * wave(u, .25)
  p.move('heart', 0, bob)
  p.turn('heart', rock)
  p.turn('head', -1.3 * rock)
  for (const s of sides) {
   const skew = s > 0 ? 0 : .08
   p.turn('leg_front_' + side(s), 32 * wave(u, skew))
   p.move('leg_front_' + side(s), 0, bob + 17 * sin(rock * PI / 180))
   p.turn('leg_rear_' + side(s), 32 * wave(u, .5 + skew))
   p.move('leg_rear_' + side(s), 0, bob)
  }
  motion.pant(p, u, 1, 1.4)
  p.turn('bell', 18 + 8 * wave(u, .2))
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [-14, -2, -2, 0, 0][i] + 4 * wave(u, i * .1))
 },
 shake(p, u) {
  const k = hold(u, .08, .2, .66, .8), shiver = k * wave(u, 0, 9)
  p.move('heart', 0, -.6 * hold(u, 0, .08, .7, .85))
  p.turn('heart', 0, 0, 7 * shiver)
  p.turn('head', -3 * k, 16 * k * wave(u, .04, 9), 10 * k * wave(u, .06, 9))
  p.turn('jaw', -4 * k)
  p.turn('bell', 0, 0, -14 * k * wave(u, .1, 9))
  motion.wag(p, u, 9, 12 * k)
  const settle = hold(u, .8, .86, .9, 1)
  p.turn('head', 4 * settle)
  motion.pant(p, u, 4, settle)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 3 * k)
  p.turn('head', 8 * k, 10 * k)
  p.turn('jaw', -10 * k)
  p.turn('bell', -18 * k)
  p.turn('tail_0', 16 * k)
 },
 death(p, u) {
  const front = ramp(u, .08, .48), rear = ramp(u, .1, .5), rest = ramp(u, .45, .85)
  samoyedLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .24, .5) - 22 * rest, 10 * rest)
  p.move('head', 0, -rest, -2 * rest)
  p.turn('tongue', -8 * rest)
  p.turn('bell', 20 * rest)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [20, 12, 10, 8, 6][i] * rest)
  return rest
 }
}
