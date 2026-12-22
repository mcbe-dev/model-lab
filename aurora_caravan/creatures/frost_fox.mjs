import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, bump, hit, death, legs} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('frost_fox', {
  story: 'An arctic fox scouts the drifts for mouse tunnels and for the caravan’s lost mittens. It keeps both in the same scarf.',
  role: 'Creature', health: 14, collision: {width: .7, height: 1.1}, yaw: .7, pitch: .2
 })
 bone('heart', 0, 7, 3, 'root')
 box('white', 0, 10, 1, 8, 7, 14)
 box('fluff', 0, 9.5, -6, 9, 8, 3)
 box('scarf', 0, 13, -5.5, 10, 4, 6)
 bone('scarf_0', 2.5, 12, -8.6)
 box('sash:1', 2.5, 8.5, -8.6, 4, 7, 0)

 bone('head', 0, 13, -7)
 box('white', 0, 16, -10.5, 9, 7, 7)
 box('white', 0, 14.5, -15.5, 4, 3, 3)
 box('beak', 0, 15.5, -17.4, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.6, 16.5, -14.3, 3, 2, 1)
  box('fluff', s * 4.8, 14.5, -10, 2, 4, 5, {roll: s * 12})
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.6, 19, -9.5, 'head')
  box('ear', s * 3, 21.5, -9.5, 3, 5, 2, {roll: -s * 12, pivot: [s * 2.6, 19, -9.5]})
 }

 bone('tail_0', 0, 11, 7.5)
 box('fluff', 0, 11.5, 10.5, 4, 4, 6, {pitch: 12})
 bone('tail_1', 0, 12, 13, 'tail_0')
 box('fluff', 0, 12.5, 16.5, 6, 6, 7, {pitch: 8})
 bone('tail_2', 0, 13, 20, 'tail_1')
 box('fluff', 0, 13, 22.5, 5, 5, 5)
 box('snow', 0, 13, 26, 3, 3, 2)

 for (const s of sides) for (const [name, at] of [['front', -4], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 2.6, 7, at, 'root')
  box('white', s * 2.6, 4.5, at, 3, 8, 3)
  box('fluff', s * 2.6, 1, at - .5, 3, 2, 4)
 }
}

const foxLegs = legs({height: 7, toe: 2.5, heel: 1.5, top: 1.5, half: 1.5, belly: 6.5})
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'pounce', length: 2.6, gesture: true}, hit(), death(2)
 ],
 brush(p, u, cycles, amount, lift = 0) {
  p.turn('tail_0', lift + amount * .3 * wave(u, .1, cycles), amount * wave(u, 0, cycles))
  p.turn('tail_1', -lift * .4, amount * 1.2 * wave(u, .12, cycles))
  p.turn('tail_2', -lift * .3, amount * 1.4 * wave(u, .24, cycles))
 },
 ears(p, pitch, roll = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1, 2), 10 * wave(u), 3 * wave(u, .25))
  motion.ears(p, 0, 4 * breath(2 * u))
  p.turn('ear_left', 0, 0, 14 * hold(u, .3, .34, .4, .46))
  motion.brush(p, u, 1, 8)
  p.turn('scarf_0', 4 * wave(u, .2, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  foxLegs.trot(p, u, 24, 1.2)
  motion.brush(p, u, 1, 10, 4)
  p.turn('scarf_0', 10 + 6 * wave(u, .2, 2))
 },
 pounce(p, u) {
  const crouch = hold(u, .04, .24, .38, .44), listen = hold(u, .04, .14, .38, .44)
  const leap = hold(u, .42, .52, .58, .66), dive = hold(u, .56, .64, .82, .92)
  const air = bump(u, .55, .12)
  p.move('root', 0, 9 * air, -8 * ramp(u, .44, .66) * (1 - ramp(u, .8, .98)))
  p.move('heart', 0, -1.6 * crouch - 1.2 * dive)
  p.turn('heart', -4 * crouch + 26 * leap - 38 * dive)
  p.turn('head', 4 * crouch - 10 * listen * wave(u, 0, 3) - 10 * leap + 24 * dive, 0, 14 * listen)
  p.move('head', 0, -1.2 * dive)
  motion.ears(p, -10 * listen, 8 * listen)
  for (const s of sides) {
   foxLegs.plant(p, 'leg_front_' + side(s), -12 * crouch + 20 * leap - 30 * dive)
   foxLegs.plant(p, 'leg_rear_' + side(s), 12 * crouch - 30 * leap + 14 * dive)
  }
  motion.brush(p, u, 2, 6 * (1 - dive), 16 * leap + 22 * dive)
  p.turn('scarf_0', 20 * leap - 10 * dive)
  return dive
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('head', 8 * k, 10 * k)
  motion.ears(p, 20 * k, 10 * k)
  p.turn('tail_0', 14 * k)
  p.turn('scarf_0', 12 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  foxLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 16 * rest, 12 * rest, 6 * rest)
  p.move('head', 0, -rest)
  motion.ears(p, 24 * rest, 10 * rest)
  p.turn('tail_0', 6 * rest, -40 * rest)
  p.turn('tail_1', 0, -40 * rest)
  p.turn('tail_2', 0, -30 * rest)
  return rest
 }
}
