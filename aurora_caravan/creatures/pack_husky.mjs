import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, hit, death, legs} from '../moves.mjs'

const {sin, PI} = Math

export function model(creature) {
 const {bone, box} = creature('pack_husky', {
  story: 'A husky carries the tea, the stove and every spare sock. It counts the party at each stop and howls when someone is missing.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.9}, yaw: .74, pitch: .2, runs: true
 })
 bone('heart', 0, 9, 8, 'root')
 box('pelt', 0, 16, 2, 11, 12, 22)
 box('white', 0, 10.5, 2, 9, 2, 20)
 box('white', 0, 15.5, -9.5, 12, 12, 6)
 box('white', 0, 20, -12, 9, 8, 4, {pitch: 18})
 for (const s of sides) {
  box('pelt', s * 4.8, 15, 9, 4, 10, 9)
  box('pelt', s * 7, 10.5, 9, 1, 8, 8)
  box('white', s * 7, 10.5, -8, 1, 8, 7)
 }
 box('pelt', 0, 23, -9, 10, 8, 8, {pitch: -26})
 box('webbing', 0, 16, -4, 13, 14, 4)
 box('webbing', 0, 14.5, -11, 13, 3, 5)
 box('buckle', 0, 14.5, -13.8, 5, 5, 1)
 for (const s of sides) {
  box('webbing', s * 6.2, 18, -8, 1, 3, 8, {pitch: 18})
  box('buckle', s * 6.8, 18, -4, 1, 5, 5)
  box('pouch', s * 8.8, 15, 4, 5, 9, 10)
  box('hem', s * 8.8, 19.5, 4, 6, 2, 11)
  box('buckle', s * 11.6, 15.5, 4, 1, 4, 4)
 }
 box('blanket', 0, 22, 4, 13, 2, 12)
 box('roll:x', 0, 26, 4, 18, 7, 7)
 for (const s of sides) box('webbing', s * 5, 26, 4, 2, 8, 8)

 bone('head', 0, 26, -12)
 box('mask', 0, 30, -16, 13, 11, 10)
 for (const s of sides) {
  box('white', s * 6.2, 27, -14, 3, 7, 6)
  box('eye', s * 3.6, 30.5, -21, 3, 3, 1)
  box('pelt', s * 4.4, 37, -14.5, 5, 4, 3, {roll: -s * 6})
  box('pelt', s * 4.9, 39.8, -14.5, 3, 3, 2, {roll: -s * 6})
  box('pelt', s * 5.2, 41.6, -14.5, 1, 2, 2, {roll: -s * 6})
  box('blush', s * 4.4, 37.2, -16, 3, 3, 1, {roll: -s * 6})
 }
 box('white', 0, 28, -24, 6, 4, 7)
 box('beak', 0, 29.6, -27.4, 4, 2, 2)
 bone('jaw', 0, 25.8, -20.5, 'head')
 box('white', 0, 24.8, -23, 5, 2, 6)
 bone('tongue', 0, 26, -24, 'jaw')
 box('blush', 0, 25.4, -27.5, 3, 1, 5, {pitch: -24})

 let y = 20, z = 13
 for (const [i, [pitch, w, d]] of [[42, 5, 6], [72, 6, 6], [108, 7, 6], [148, 6, 5], [186, 4, 4]].entries()) {
  const a = pitch * Math.PI / 180
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box(i < 2 ? 'pelt' : 'white', 0, y + Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d, {pitch: -pitch})
  y += Math.sin(a) * d
  z += Math.cos(a) * d
 }
 for (const s of sides) for (const [name, at] of [['front', -8], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 3.6, 7, at, 'root')
  box('stocking', s * 3.6, 5, at, 5, 6, 5)
  box('white', s * 3.6, 1.5, at - 1, 6, 3, 7)
  for (const i of [-1, 0, 1]) box('tooth', s * 3.6 + i * 1.9, 1, at - 5, 1, 2, 1)
 }
}

const huskyLegs = legs({height: 7, toe: 5.5, heel: 2.5, top: 1, half: 2.5, belly: 9.5})
export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .8, loop: true}, {key: 'run', length: .5, loop: true},
  {key: 'howl', length: 2.8, gesture: true}, hit(), death(1.8)
 ],
 wag(p, u, cycles, amount) {
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 0, 0, amount * (i ? .4 : 1) * wave(u, i * .06, cycles))
 },
 pant(p, u, cycles) {
  p.turn('jaw', -5 - 4 * breath(cycles * u))
  p.turn('tongue', 4 * wave(u, .1, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 1.5 * wave(u, .1, 2), 8 * wave(u))
  motion.pant(p, u, 6)
  motion.wag(p, u, 4, 14)
 },
 walk(p, u) {
  p.move('heart', 0, 1 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2))
  huskyLegs.trot(p, u, 22, 1.2)
  motion.pant(p, u, 2)
  motion.wag(p, u, 2, 10)
 },
 run(p, u) {
  const bob = 2.4 + .9 * wave(u, .05), rock = 4 * wave(u, .25)
  p.move('heart', 0, bob)
  p.turn('heart', rock)
  p.turn('head', -1.3 * rock)
  for (const s of sides) {
   const skew = s > 0 ? 0 : .08
   p.turn('leg_front_' + side(s), 34 * wave(u, skew))
   p.move('leg_front_' + side(s), 0, bob + 16 * sin(rock * PI / 180))
   p.turn('leg_rear_' + side(s), 34 * wave(u, .5 + skew))
   p.move('leg_rear_' + side(s), 0, bob)
  }
  motion.pant(p, u, 1)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [26, -4, -6, -4, -4][i] + 4 * wave(u, i * .1))
 },
 howl(p, u) {
  const k = hold(u, .06, .28, .76, .96)
  p.turn('head', 40 * k + 1.5 * k * wave(u, 0, 8))
  p.move('head', 0, k, k)
  p.turn('jaw', -22 * k)
  p.turn('tongue', 10 * k)
  p.turn('tail_0', -10 * k)
  motion.wag(p, u, 2, 6 * (1 - k))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('head', 8 * k, 10 * k)
  p.turn('jaw', -12 * k)
  p.turn('tail_0', 14 * k)
 },
 death(p, u) {
  const front = ramp(u, .08, .48), rear = ramp(u, .1, .5), rest = ramp(u, .45, .85)
  huskyLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .24, .5) - 26 * rest, 8 * rest)
  p.move('head', 0, -rest, -2.4 * rest)
  p.turn('tongue', -8 * rest)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [26, 14, 12, 10, 8][i] * rest)
 }
}
