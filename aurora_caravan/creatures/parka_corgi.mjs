import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, bump, hit, death, legs} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('parka_corgi', {
  story: 'A corgi in a tiny orange parka herds the caravan from behind. Nobody asked it to, and nobody has fallen behind since.',
  role: 'Creature', health: 18, collision: {width: .8, height: 1}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 6, 3, 'root')
 box('tan', 0, 10, 2, 10, 8, 18)
 box('white', 0, 6.5, 2, 8, 1, 16)
 box('white', 0, 10, -7.5, 9, 7, 3)
 box('coat', 0, 11.5, 1.5, 11, 6, 12)
 box('fluff', 0, 14.5, -4.5, 9, 2, 3)
 box('hem', 0, 8.5, 1.5, 12, 1, 13)
 box('patch', 0, 14.7, 2.5, 7, 1, 7)
 bone('tail', 0, 12, 11)
 box('fluff', 0, 12.5, 12.5, 4, 4, 3)

 bone('head', 0, 13, -7)
 box('tan', 0, 16, -10.5, 9, 8, 7)
 box('white', 0, 13.5, -15.5, 4, 3, 3)
 box('white', 0, 18, -14.2, 2, 4, 1)
 box('beak', 0, 14.6, -17.4, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.8, 16.5, -14.3, 3, 2, 1)
  box('white', s * 4.8, 14, -11, 1, 3, 5)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.6, 19.5, -10, 'head')
  box('tanear', s * 3.6, 22, -10, 4, 5, 2, {roll: -s * 18, pivot: [s * 2.6, 19.5, -10]})
 }

 for (const s of sides) for (const [name, at] of [['front', -4], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 5, at, 'root')
  box('tan', s * 3, 3, at, 3, 4, 3)
  box('white', s * 3, .5, at - .5, 3, 1, 4)
 }
}

const corgiLegs = legs({height: 5, toe: 2.5, heel: 1.5, top: 0, half: 1.5, belly: 6})
export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .6, loop: true},
  {key: 'wiggle', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 ears(p, pitch, roll = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1, 2), 9 * wave(u), 8 * hold(u, .3, .36, .5, .58))
  motion.ears(p, 0, 3 * breath(2 * u))
  p.turn('tail', 0, 20 * wave(u, 0, 4))
 },
 walk(p, u) {
  p.move('heart', 0, .4 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  corgiLegs.trot(p, u, 28, 1.1)
  motion.ears(p, -4 * wave(u, .2, 2))
  p.turn('tail', 0, 24 * wave(u, 0, 2))
 },
 wiggle(p, u) {
  const k = hold(u, .06, .16, .76, .9), hop = bump(u, .5, .08) + bump(u, .66, .08)
  p.move('root', 0, 2.4 * hop)
  p.turn('heart', -4 * k, 14 * k * wave(u, 0, 6), 3 * k * wave(u, .1, 6))
  p.turn('head', 6 * k, -16 * k * wave(u, 0, 6), 8 * k)
  motion.ears(p, -6 * k, 8 * k * breath(6 * u))
  p.turn('tail', 0, 30 * k * wave(u, 0, 12))
  for (const s of sides) corgiLegs.plant(p, 'leg_front_' + side(s), -12 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('head', 8 * k, 10 * k)
  motion.ears(p, 16 * k, 10 * k)
  p.turn('tail', 14 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  corgiLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 12 * rest, 14 * rest, 6 * rest)
  motion.ears(p, 18 * rest, 12 * rest)
  p.turn('tail', 0, -20 * rest)
  return rest
 }
}
