import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, bump, drop, hit, death, legs, carry} from '../moves.mjs'

const {max, abs} = Math

export function model(creature) {
 const {bone, box} = creature('lamp_ermine', {
  story: 'An ermine carries a tiny aurora lantern in its teeth and squeezes through snow tunnels to check the path from below.',
  role: 'Creature', health: 10, collision: {width: .6, height: .8}, yaw: .74, pitch: .24
 })
 bone('heart', 0, 5, 2, 'root')
 box('white', 0, 6.5, 1, 6, 5, 16)
 box('fluff', 0, 6, -7.5, 6, 6, 3)
 box('hem', 0, 8, -6, 7, 3, 3)
 box('pouch', 0, 9.5, 2, 5, 2, 6)

 bone('head', 0, 8, -8)
 box('white', 0, 10, -11.5, 6, 5, 6)
 box('white', 0, 9, -15.5, 4, 3, 3)
 box('beak', 0, 9.8, -17.4, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2, 11, -14.6, 3, 2, 1)
  box('white', s * 2.4, 13, -10, 2, 2, 1)
 }
 bone('lantern', 0, 8.5, -16, 'head')
 box('iron', 0, 7.5, -16.5, 1, 2, 1)
 box('iron', 0, 6, -16.5, 4, 1, 4)
 box('aurora', 0, 4, -16.5, 3, 3, 3)
 box('iron', 0, 2, -16.5, 4, 1, 4)

 bone('tail_0', 0, 7, 9)
 box('white', 0, 7.5, 12, 3, 3, 6)
 bone('tail_1', 0, 7.5, 15, 'tail_0')
 box('down_black', 0, 7.5, 17.5, 3, 3, 5)

 for (const s of sides) for (const [name, at] of [['front', -5], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 2, 5, at, 'root')
  box('white', s * 2, 2.5, at, 2, 5, 2)
  box('fluff', s * 2, .5, at - .5, 2, 1, 3)
 }
}

const ermineLegs = legs({height: 5, toe: 2, heel: 1, top: 0, half: 1, belly: 4})
const ermineHip = [0, 5, 6]
export const motion = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'bound', length: .6, loop: true, travel: true},
  {key: 'periscope', length: 3.2, gesture: true}, hit(), death(1.8)
 ],
 tail(p, u, cycles, amount, lift = 0) {
  p.turn('tail_0', lift + amount * .4 * wave(u, .1, cycles), amount * wave(u, 0, cycles))
  p.turn('tail_1', lift * .5, amount * 1.3 * wave(u, .15, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .1, 2), 14 * wave(u) + 20 * hold(u, .4, .44, .5, .54), 3 * wave(u, .3))
  p.turn('lantern', 6 * wave(u, .2, 2), 0, 5 * wave(u, .35))
  motion.tail(p, u, 2, 10)
 },
 bound(p, u) {
  const arch = wave(u)
  p.move('root', 0, 1.8 * max(0, wave(u, .05)))
  p.turn('heart', 8 * arch)
  p.move('heart', 0, .6 * abs(arch))
  p.turn('head', -6 * arch)
  for (const s of sides) {
   ermineLegs.plant(p, 'leg_front_' + side(s), -26 * wave(u, s > 0 ? .02 : .06))
   ermineLegs.plant(p, 'leg_rear_' + side(s), -26 * wave(u, s > 0 ? .5 : .54))
  }
  p.turn('lantern', 14 * wave(u, .25))
  motion.tail(p, u, 1, 6, -10 * wave(u, .15))
 },
 periscope(p, u) {
  const up = hold(u, .06, .24, .74, .9), look = hold(u, .26, .36, .44, .54) - hold(u, .48, .58, .64, .72)
  const pitch = 64 * up
  carry(p, 'heart', [0, 5, 2], ermineHip, pitch)
  for (const s of sides) {
   carry(p, 'leg_front_' + side(s), [s * 2, 5, -5], ermineHip, pitch)
   p.turn('leg_front_' + side(s), -50 * up)
   ermineLegs.plant(p, 'leg_rear_' + side(s), -8 * up)
  }
  p.turn('head', -28 * up, 70 * look)
  p.move('head', 0, .6 * up, -1.2 * up)
  p.turn('lantern', -36 * up + 6 * wave(u, .1, 4) * up)
  motion.tail(p, u, 3, 8 * up, -60 * up)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('head', 10 * k, 12 * k)
  p.turn('lantern', 20 * k)
  p.turn('tail_0', 18 * k)
 },
 death(p, u) {
  const tip = drop((u - .1) / .4), settle = ramp(u, .5, .82)
  p.move('root', 6 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 86 * tip - 5 * bump(u, .6, .07))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 16 * settle)
   p.turn('leg_rear_' + side(s), -16 * settle)
  }
  p.turn('head', -6 * settle, 10 * settle)
  p.turn('lantern', 30 * settle)
  p.turn('tail_0', 0, -20 * settle)
  p.turn('tail_1', 0, -20 * settle)
  return 1
 }
}
