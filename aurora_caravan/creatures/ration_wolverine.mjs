import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, ramp, hold, hit, death, legs} from '../moves.mjs'

const {max, abs} = Math

export function model(creature) {
 const {bone, box} = creature('ration_wolverine', {
  story: 'A wolverine stole the biscuit tin on the first night and has carried it ever since. It shares, eventually, one biscuit at a time.',
  role: 'Creature', health: 24, collision: {width: .9, height: .9}, yaw: .72, pitch: .24
 })
 bone('heart', 0, 6, 3, 'root')
 box('wolverine', 0, 10, 2, 11, 8, 18)
 box('wolverine', 0, 9.5, -7.5, 10, 7, 3)
 box('wolverine', 0, 10, 12, 10, 7, 2)
 box('webbing', 0, 10.5, 3, 12, 8, 2)
 bone('tin', 0, 14, 3)
 box('tin', 0, 16, 3, 7, 4, 6)
 bone('lid', 0, 18, 6.5, 'tin')
 box('tin:lid', 0, 18.5, 3, 8, 1, 7)

 bone('head', 0, 10, -7)
 box('wolverine', 0, 12, -10.5, 9, 7, 7)
 box('tan', 0, 10.5, -15, 5, 3, 2)
 box('beak', 0, 11.5, -16.4, 2, 1, 1)
 box('tan', 0, 14.6, -14.1, 9, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.6, 13, -14.3, 3, 2, 1)
  box('brown', s * 3.6, 16, -9.5, 2, 2, 2)
 }
 bone('tail_0', 0, 12, 12.5)
 box('brown', 0, 11.5, 15, 4, 4, 5, {pitch: -10})
 bone('tail_1', 0, 11, 17.5, 'tail_0')
 box('brown', 0, 10.5, 19.5, 5, 5, 4)

 for (const s of sides) for (const [name, at] of [['front', -4.5], ['rear', 7.5]]) {
  bone('leg_' + name + '_' + side(s), s * 3.8, 6, at, 'root')
  box('brown', s * 3.8, 3.5, at, 3, 5, 3)
  box('beak', s * 3.8, .5, at - .5, 4, 1, 4)
 }
}

const wolverineLegs = legs({height: 6, toe: 2.5, heel: 1.5, top: 0, half: 1.5, belly: 6})
export const motion = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'lope', length: .7, loop: true, travel: true},
  {key: 'snack', length: 3.4, gesture: true}, hit(), death(1.8)
 ],
 tail(p, u, cycles, amount, lift = 0) {
  p.turn('tail_0', lift, amount * wave(u, 0, cycles))
  p.turn('tail_1', lift * .4, amount * 1.3 * wave(u, .12, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  p.turn('head', 3 * wave(u, .1, 2), 12 * wave(u), 3 * wave(u, .3))
  p.turn('head', -6 * hold(u, .6, .66, .72, .8) * (1 + wave(u, 0, 14)) / 2)
  motion.tail(p, u, 1, 6)
  p.turn('tin', 0, 0, 1 * wave(u, .2))
 },
 lope(p, u) {
  const arch = wave(u)
  p.move('root', 0, 1.2 * max(0, wave(u, .05)))
  p.turn('heart', 5 * arch)
  p.move('heart', 0, .4 * abs(arch))
  p.turn('head', -4 * arch)
  for (const s of sides) {
   wolverineLegs.plant(p, 'leg_front_' + side(s), -24 * wave(u, s > 0 ? .02 : .08))
   wolverineLegs.plant(p, 'leg_rear_' + side(s), -24 * wave(u, s > 0 ? .5 : .56))
  }
  p.turn('tin', -3 * arch, 0, 2 * wave(u, .25))
  p.turn('lid', 4 * lift(u, .2))
  motion.tail(p, u, 1, 6, -6 * wave(u, .15))
 },
 snack(p, u) {
  const look = hold(u, .06, .2, .8, .92), open = hold(u, .2, .3, .62, .72), chew = hold(u, .4, .46, .86, .92)
  p.turn('heart', 0, -8 * look)
  p.turn('head', 14 * look - 4 * chew * breath(6 * u), 40 * look * (1 - chew) + 10 * chew, 8 * look * (1 - chew))
  p.move('head', 0, 1.5 * look, -1.2 * look)
  p.turn('lid', 70 * open)
  p.turn('tin', 0, 6 * look)
  motion.tail(p, u, 3, 10 * look)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 4 * k)
  p.turn('head', 10 * k, 12 * k)
  p.turn('lid', 24 * k)
  p.turn('tail_0', 16 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  wolverineLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 10 * rest, 16 * rest, 6 * rest)
  p.turn('lid', 40 * hold(u, .1, .2, .5, .7))
  p.turn('tail_0', 0, -30 * rest)
  p.turn('tail_1', 0, -30 * rest)
  return rest
 }
}
