import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, drop, hit, death} from '../moves.mjs'

export function model(creature) {
 const {bone, box, curve} = creature('lantern_beluga', {
  story: 'A beluga swims through the aurora with a lantern on a rod above its forehead. It sings to the caravan below, and the lantern hums along.',
  role: 'Creature', health: 28, collision: {width: 1.2, height: 1.6}, yaw: .64, pitch: .2, floats: true
 })
 bone('heart', 0, 14, 0, 'root')
 box('sealskin', 0, 14, 0, 12, 11, 20)
 box('belly', 0, 9, 0, 10, 2, 18)
 box('webbing', 0, 14, -3, 13, 12, 3)
 box('buckle', 0, 20, -3, 3, 1, 3)
 curve('pole', [[0, 19.5, -3], [0, 28, -6], [0, 30, -13]], [1, 1])
 bone('lantern', 0, 30, -14)
 box('iron', 0, 29, -14, 1, 2, 1)
 box('iron', 0, 27.5, -14, 4, 1, 4)
 box('aurora', 0, 25.5, -14, 3, 3, 3)
 box('iron', 0, 23.5, -14, 4, 1, 4)

 bone('head', 0, 14, -10)
 box('sealskin', 0, 13.5, -14, 10, 9, 8)
 box('sealskin', 0, 15, -18.5, 8, 6, 2)
 box('tooth', 0, 11, -18.8, 6, 2, 2)
 for (const s of sides) box('eye', s * 5, 14.5, -15, 1, 2, 2)
 for (const s of sides) {
  bone('flipper_' + side(s), s * 5.5, 10.5, -6)
  box('sealskin', s * 8.5, 9.5, -5, 6, 2, 5, {roll: -s * 24, yaw: -s * 18, pivot: [s * 5.5, 10.5, -6]})
 }
 bone('tail_0', 0, 14, 9)
 box('sealskin', 0, 14, 13.5, 9, 8, 9)
 bone('tail_1', 0, 14, 17.5, 'tail_0')
 box('sealskin', 0, 14, 21, 6, 6, 7)
 bone('tail_2', 0, 14, 24, 'tail_1')
 box('sealskin', 0, 14, 25.5, 4, 3, 3)
 for (const s of sides) box('sealskin', s * 4.5, 14, 28, 8, 2, 5, {yaw: -s * 22, pivot: [0, 14, 25.5]})
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'swim', length: 1.8, loop: true, travel: true},
  {key: 'sing', length: 3.6, gesture: true}, hit(), death(2.4)
 ],
 stroke(p, u, cycles, amount) {
  p.turn('heart', -.25 * amount * wave(u, .4, cycles))
  p.turn('tail_0', amount * wave(u, 0, cycles))
  p.turn('tail_1', 1.3 * amount * wave(u, .12, cycles))
  p.turn('tail_2', 1.6 * amount * wave(u, .24, cycles))
 },
 fins(p, u, cycles, amount, rest = 0) {
  for (const s of sides) p.turn('flipper_' + side(s), 0, -s * rest, s * amount * wave(u, .2, cycles))
 },
 idle(p, u) {
  p.move('root', 0, 6 + 1.4 * wave(u))
  motion.stroke(p, u, 2, 7)
  motion.fins(p, u, 2, 10)
  p.turn('head', 2 * wave(u, .3), 5 * wave(u))
  p.turn('lantern', 8 * wave(u, .35, 2), 0, 6 * wave(u, .1))
 },
 swim(p, u) {
  p.move('root', 0, 7 + wave(u, .1))
  p.turn('heart', 0, 3 * wave(u, .3))
  motion.stroke(p, u, 1, 15)
  motion.fins(p, u, 1, 8, 14)
  p.turn('head', 0, -3 * wave(u, .3))
  p.turn('lantern', -14 + 6 * wave(u, .3, 2), 0, 5 * wave(u, .4))
 },
 sing(p, u) {
  const k = hold(u, .06, .2, .8, .94), note = k * wave(u, 0, 5)
  p.move('root', 0, 6 + 1.6 * k + .6 * note)
  p.turn('heart', 10 * k)
  p.turn('head', 8 * k + 5 * note, 0, 4 * k * wave(u, .2, 2.5))
  motion.stroke(p, u, 2.5, 8 * k)
  motion.fins(p, u, 5, 16 * k, 8 * k)
  p.turn('lantern', -10 * k, 0, 20 * k * wave(u, .1, 2.5))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 6 - .8 * k, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('head', -6 * k)
  p.turn('tail_0', 12 * k)
  p.turn('lantern', 24 * k)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 20 * k)
 },
 death(p, u) {
  const fall = drop(u / .55), roll = ramp(u, .06, .5), settle = ramp(u, .5, .85)
  p.move('root', 0, 6)
  p.turn('heart', -4 * settle, 0, -150 * roll)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * (24 * hold(u, .04, .2, .3, .6) - 10 * settle))
  p.turn('tail_0', -6 * settle + 10 * (1 - settle) * wave(u, 0, 3))
  p.turn('tail_1', -8 * settle)
  p.turn('lantern', 0, 0, 120 * roll)
  p.turn('head', 4 * settle)
  return fall
 }
}
