import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, hit, death, legs} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('tundra_wolf', {
  story: 'A grey wolf walks a little apart from the caravan and keeps the night watch. It accepted the scarf but still refuses the booties.',
  role: 'Creature', health: 30, collision: {width: 1, height: 1.7}, yaw: .72, pitch: .2
 })
 bone('heart', 0, 10, 5, 'root')
 box('pelt', 0, 15, 2, 10, 10, 22)
 box('white', 0, 10.5, 2, 8, 1, 18)
 box('white', 0, 15, -9, 11, 11, 4)
 box('pelt', 0, 20.5, -1, 8, 2, 14)
 box('scarf', 0, 20, -8.5, 12, 4, 6)
 bone('scarf_0', 3.5, 18.5, -11.6)
 box('sash:1', 3.5, 14.5, -11.6, 4, 8, 0)

 bone('head', 0, 19, -10)
 box('pelt', 0, 22.5, -14, 10, 8, 8)
 box('white', 0, 20.5, -20.5, 5, 4, 5)
 box('beak', 0, 21.9, -23.4, 3, 1, 1)
 for (const s of sides) {
  box('eye', s * 3, 23.5, -18.3, 3, 2, 1)
  box('white', s * 5.4, 21, -13, 2, 5, 6, {roll: s * 10})
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 26, -13, 'head')
  box('wolfear', s * 3.3, 28.5, -13, 3, 5, 2, {roll: -s * 10, pivot: [s * 3, 26, -13]})
 }
 bone('jaw', 0, 19.5, -18.5, 'head')
 box('white', 0, 18.8, -21, 4, 1, 5)

 bone('tail_0', 0, 18, 13)
 box('pelt', 0, 16.5, 15.5, 5, 5, 6, {pitch: -30})
 bone('tail_1', 0, 15, 18, 'tail_0')
 box('pelt', 0, 13, 20, 5, 6, 5, {pitch: -45})
 bone('tail_2', 0, 11, 22, 'tail_1')
 box('white', 0, 9.5, 23, 4, 4, 3, {pitch: -55})

 for (const s of sides) for (const [name, at] of [['front', -6], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 3.2, 10, at, 'root')
  box('pelt', s * 3.2, 6, at, 3, 8, 3)
  box('white', s * 3.2, 1, at - .5, 4, 2, 5)
 }
}

const wolfLegs = legs({height: 10, toe: 3, heel: 2, top: 0, half: 1.5, belly: 10})
export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .9, loop: true},
  {key: 'howl', length: 3.4, gesture: true}, hit(), death(2.2)
 ],
 tail(p, u, cycles, amount, lift = 0) {
  p.turn('tail_0', lift, amount * wave(u, 0, cycles))
  p.turn('tail_1', lift * .4, amount * 1.2 * wave(u, .1, cycles))
  p.turn('tail_2', lift * .3, amount * 1.4 * wave(u, .2, cycles))
 },
 ears(p, pitch, roll = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u) + 22 * hold(u, .5, .56, .66, .72), 2 * wave(u, .3))
  motion.ears(p, 0, 3 * breath(u))
  p.turn('ear_right', -10 * hold(u, .52, .56, .62, .68))
  motion.tail(p, u, 1, 5)
  p.turn('scarf_0', 4 * wave(u, .2, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', -3 + 2 * wave(u, .2, 2), -3 * wave(u))
  wolfLegs.trot(p, u, 22, 1.4)
  motion.tail(p, u, 1, 8, 6)
  p.turn('scarf_0', 10 + 6 * wave(u, .2, 2))
 },
 howl(p, u) {
  const k = hold(u, .06, .24, .76, .92), cry = hold(u, .24, .3, .7, .78)
  p.turn('heart', 10 * k)
  p.move('heart', 0, -.8 * k)
  for (const s of sides) wolfLegs.plant(p, 'leg_rear_' + side(s), 8 * k)
  p.turn('head', 46 * k + 3 * cry * wave(u, 0, 10), 0, 4 * cry * wave(u, .2, 3))
  p.turn('jaw', -26 * cry * (.8 + .2 * wave(u, 0, 5)))
  motion.ears(p, -16 * k, 8 * k)
  motion.tail(p, u, 2, 4 * k, -10 * k)
  p.turn('scarf_0', 16 * k + 6 * cry * wave(u, .1, 6))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 3 * k)
  p.turn('head', 10 * k, 10 * k)
  motion.ears(p, 20 * k, 10 * k)
  p.turn('jaw', -10 * k)
  p.turn('tail_0', 14 * k)
  p.turn('scarf_0', 14 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .5), rear = ramp(u, .14, .54), rest = ramp(u, .5, .88)
  wolfLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .22, .45) - 16 * rest, 14 * rest, 6 * rest)
  p.move('head', 0, -1.5 * rest)
  motion.ears(p, 24 * rest, 10 * rest)
  motion.tail(p, u, 0, 0, -8 * rest)
  p.turn('tail_0', 0, -34 * rest)
  p.turn('tail_1', 0, -24 * rest)
  p.turn('scarf_0', 20 * rest)
  return rest
 }
}
