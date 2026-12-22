import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, hit, death, legs} from '../moves.mjs'

const {max} = Math

export function model(creature) {
 const {bone, box, beam} = creature('cairn_malamute', {
  story: 'A malamute hauls the marker stones and builds a cairn at every turn of the trail. It digs each one a proper footing first.',
  role: 'Creature', health: 34, collision: {width: 1.2, height: 2}, yaw: .74, pitch: .2
 })
 bone('heart', 0, 10, 8, 'root')
 box('pelt', 0, 17, 2, 13, 13, 24)
 box('white', 0, 11, 2, 11, 2, 22)
 box('white', 0, 16.5, -10.5, 14, 13, 6)
 box('pelt', 0, 24, -9, 12, 8, 8, {pitch: -26})
 box('webbing', 0, 17, -4, 15, 15, 3)
 box('webbing', 0, 17, 9, 15, 15, 3)
 box('blanket', 0, 24, 3, 14, 2, 14)
 for (const s of sides) {
  box('plank', s * 8.2, 18, 3, 1, 9, 13)
  box('webbing', s * 8.4, 18, 3, 1, 2, 15)
  box('buckle', s * 8.8, 18, 3, 1, 3, 3)
 }
 bone('cairn', 0, 25, 3)
 box('snow', 0, 27, 3.5, 7, 4, 7)
 box('snow', .5, 30.5, 3, 5, 3, 5, {yaw: 18})
 box('snow', 0, 33, 3.5, 3, 2, 3, {yaw: -12})
 box('hem', 0, 35, 3.5, 1, 2, 1)

 bone('head', 0, 27, -13)
 box('mask', 0, 31, -17.5, 14, 12, 11)
 box('white', 0, 28.5, -26, 7, 5, 6)
 box('beak', 0, 30.2, -29.4, 4, 2, 2)
 for (const s of sides) {
  box('white', s * 6.6, 28, -15, 3, 7, 7)
  box('eye', s * 3.8, 31.5, -23.4, 3, 3, 1)
  box('pelt', s * 4.6, 38.5, -16, 5, 4, 3, {roll: -s * 8})
  box('pelt', s * 5, 41.2, -16, 3, 2, 2, {roll: -s * 8})
  box('blush', s * 4.6, 38.6, -17.6, 3, 3, 1, {roll: -s * 8})
 }
 bone('jaw', 0, 26.5, -22.5, 'head')
 box('white', 0, 25.6, -25.5, 6, 2, 6)
 bone('tongue', 0, 26.5, -26, 'jaw')
 box('blush', 0, 26, -28.5, 3, 1, 4, {pitch: -20})

 let y = 21, z = 14
 for (const [i, [pitch, w, d]] of [[44, 6, 6], [76, 7, 6], [112, 7, 6], [150, 6, 5], [188, 4, 4]].entries()) {
  const a = pitch * Math.PI / 180
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box(i < 3 ? 'pelt' : 'white', 0, y + Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d, {pitch: -pitch})
  y += Math.sin(a) * d
  z += Math.cos(a) * d
 }
 for (const s of sides) for (const [name, at] of [['front', -9], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 8, at, 'root')
  box('stocking', s * 4, 5.5, at, 5, 7, 5)
  box('white', s * 4, 1.5, at - 1, 6, 3, 7)
  for (const i of [-1, 0, 1]) box('tooth', s * 4 + i * 1.9, 1, at - 5, 1, 2, 1)
 }
}

const malamuteLegs = legs({height: 8, toe: 4.5, heel: 2.5, top: 1, half: 2.5, belly: 10})
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .9, loop: true},
  {key: 'dig', length: 2.8, gesture: true}, hit(), death(2)
 ],
 wag(p, u, cycles, amount, lift = 0) {
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, lift * (i ? .3 : 1), 0, amount * (i ? .35 : 1) * wave(u, i * .07, cycles))
 },
 pant(p, u, cycles, open = 1) {
  p.turn('jaw', open * (-5 - 4 * breath(cycles * u)))
  p.turn('tongue', open * 4 * wave(u, .1, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .35 * wave(u))
  p.turn('head', 1.5 * wave(u, .1, 2), 7 * wave(u), 4 * hold(u, .6, .66, .8, .88))
  motion.pant(p, u, 5)
  motion.wag(p, u, 2, 7)
  p.turn('cairn', 0, 0, 1.2 * wave(u, .2))
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.4 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  malamuteLegs.trot(p, u, 20, 1.4)
  motion.pant(p, u, 2)
  motion.wag(p, u, 1, 10)
  p.turn('cairn', 2.5 * wave(u, .25, 2), 0, 2 * wave(u, .3))
 },
 dig(p, u) {
  const k = hold(u, .06, .18, .74, .88), scrape = k * wave(u, 0, 7)
  p.turn('heart', -3 * k)
  p.move('heart', 0, -.5 * k)
  p.turn('head', -18 * k + 3 * scrape, 10 * k * wave(u, .1, 2))
  p.move('head', 0, -1 * k)
  for (const s of sides) {
   const swing = k * wave(u, s > 0 ? 0 : .5, 7)
   malamuteLegs.plant(p, 'leg_front_' + side(s), -10 * k + 14 * swing, 1.2 * k * max(0, swing))
   malamuteLegs.plant(p, 'leg_rear_' + side(s), -6 * k)
  }
  motion.wag(p, u, 7, 12 * k, 10 * k)
  p.turn('cairn', 0, 0, 3 * scrape)
  const shake = hold(u, .86, .9, .94, 1)
  p.turn('head', 0, 10 * shake * wave(u, 0, 16))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 3 * k)
  p.turn('head', 8 * k, 10 * k)
  p.turn('jaw', -8 * k)
  p.turn('cairn', -8 * k, 0, 5 * k)
  p.turn('tail_0', 16 * k)
 },
 death(p, u) {
  const front = ramp(u, .08, .48), rear = ramp(u, .12, .52), rest = ramp(u, .45, .85)
  malamuteLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .24, .5) - 20 * rest, 12 * rest)
  p.move('head', 0, -rest, -2 * rest)
  p.turn('tongue', -8 * rest)
  p.turn('cairn', 0, 0, -10 * rest)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [20, 12, 10, 8, 6][i] * rest)
  return rest
 }
}
