import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, hit, death, legs} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('goggle_lynx', {
  story: 'A lynx in brass snow goggles watches the ridges for the caravan. It pushes the goggles up to wash its face and never quite gets them back.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.5}, yaw: .7, pitch: .2
 })
 bone('heart', 0, 10, 4, 'root')
 box('lynx', 0, 15, 2, 10, 9, 20)
 box('white', 0, 11, 2, 8, 1, 18)
 box('white', 0, 14.5, -8.5, 9, 8, 3)
 bone('tail', 0, 17, 12)
 box('lynx', 0, 17.5, 14, 4, 4, 4, {pitch: 20})
 box('beak', 0, 18.2, 16.8, 3, 3, 2, {pitch: 20, pivot: [0, 17, 12]})

 bone('head', 0, 19, -8)
 box('lynx', 0, 22.5, -12, 10, 8, 8)
 box('white', 0, 20.5, -17, 5, 3, 2)
 box('beak', 0, 21.5, -18.4, 2, 1, 1)
 box('strap', 0, 26.5, -12, 11, 2, 9)
 for (const s of sides) {
  box('eye', s * 2.8, 23.5, -16.3, 3, 2, 1)
  box('white', s * 5.4, 20, -13, 2, 4, 4, {roll: s * 16})
  box('goggle', s * 2.6, 26.5, -16.8, 4, 3, 1)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 27, -10.5, 'head')
  box('lynxear', s * 3.2, 29.5, -10.5, 3, 4, 2, {roll: -s * 8, pivot: [s * 3, 27, -10.5]})
  box('down_black', s * 3.6, 32.5, -10.5, 1, 2, 1, {roll: -s * 8, pivot: [s * 3, 27, -10.5]})
 }

 for (const s of sides) for (const [name, at] of [['front', -5], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 10, at, 'root')
  box('lynx', s * 3, 6, at, 3, 8, 3)
  box('white', s * 3, 1, at - .5, 4, 2, 5)
 }
}

const lynxLegs = legs({height: 10, toe: 3, heel: 2, top: 0, half: 1.5, belly: 10.5})
export const motion = {
 clips: [
  {key: 'idle', length: 3.4, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'groom', length: 3.2, gesture: true}, hit(), death(2)
 ],
 ears(p, pitch, roll = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  p.turn('head', 2 * wave(u, .1), 12 * wave(u), 3 * wave(u, .3))
  motion.ears(p, 0, 3 * breath(u))
  p.turn('ear_left', -12 * hold(u, .34, .38, .42, .48))
  p.turn('tail', 10 * hold(u, .7, .74, .8, .86) * (1 + wave(u, 0, 12)) / 2)
 },
 walk(p, u) {
  p.move('heart', 0, .3 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1 * wave(u, .2))
  p.turn('head', -2 + 1.5 * wave(u, .2, 2), -2 * wave(u))
  lynxLegs.trot(p, u, 20, 1.3)
  p.turn('tail', 6 + 4 * wave(u, .2, 2))
 },
 groom(p, u) {
  const k = hold(u, .06, .2, .78, .92), lick = hold(u, .2, .28, .7, .78) * wave(u, 0, 6)
  p.turn('heart', 8 * k)
  p.move('heart', 0, -.6 * k)
  for (const s of sides) lynxLegs.plant(p, 'leg_rear_' + side(s), 6 * k)
  p.turn('leg_front_right', 46 * k + 6 * lick)
  p.move('leg_front_right', 0, 1.5 * k, -3 * k)
  lynxLegs.plant(p, 'leg_front_left', -6 * k)
  p.turn('head', -18 * k + 6 * lick, -20 * k, -10 * k)
  motion.ears(p, -6 * k, 6 * k)
  p.turn('tail', 0, 14 * k * wave(u, .2, 3))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 3 * k)
  p.turn('head', 8 * k, 12 * k)
  motion.ears(p, 24 * k, 12 * k)
  p.turn('tail', 20 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .48), rear = ramp(u, .12, .52), rest = ramp(u, .45, .86)
  lynxLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 8 * rest, 14 * rest, 6 * rest)
  p.move('head', 0, 0, -.8 * rest)
  p.move('head', 0, -1.2 * rest)
  motion.ears(p, 20 * rest, 14 * rest)
  p.turn('tail', -10 * rest, -20 * rest)
  return rest
 }
}
