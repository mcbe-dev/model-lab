import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, bump, drop, hit, death} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('drift_narwhal', {
  story: 'A narwhal swims through the aurora above the caravan with the spare bedrolls strapped to its back. Its ice tusk always points at the next camp.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.6}, yaw: .64, pitch: .2, floats: true
 })
 bone('heart', 0, 14, 0, 'root')
 box('narwhal', 0, 14, 0, 12, 11, 20)
 box('belly', 0, 9, 0, 10, 2, 18)
 box('webbing', 0, 14, -3, 13, 12, 3)
 box('buckle', 0, 8.6, -3, 4, 1, 4)
 box('blanket', 0, 20, 2, 10, 2, 10)
 box('roll:x', 0, 23, 2.5, 14, 4, 5)
 for (const s of sides) {
  box('webbing', s * 4, 23, 2.5, 2, 5, 6)
  box('pouch', s * 6.6, 14, 4, 2, 5, 6)
  box('hem', s * 6.8, 17, 4, 3, 1, 7)
 }

 bone('head', 0, 14, -10)
 box('narwhal', 0, 14, -14, 10, 9, 8)
 box('narwhal', 0, 13.5, -18.5, 8, 7, 2)
 for (const s of sides) box('eye', s * 5, 15, -15, 1, 3, 3)
 bone('tusk', -1, 14.5, -19, 'head')
 box('ice', -1, 14.5, -21, 3, 3, 4)
 box('ice', -1, 15, -26, 2, 2, 7, {pitch: 4})
 box('ice', -1, 15.6, -32.5, 2, 2, 7, {pitch: 4})
 box('ice', -1, 16.1, -37.5, 1, 1, 5, {pitch: 4})

 for (const s of sides) {
  bone('flipper_' + side(s), s * 5.5, 10.5, -6)
  box('narwhal', s * 8.5, 9.5, -5, 6, 2, 5, {roll: -s * 24, yaw: -s * 18, pivot: [s * 5.5, 10.5, -6]})
 }
 bone('tail_0', 0, 14, 9)
 box('narwhal', 0, 14, 13.5, 9, 8, 9)
 bone('tail_1', 0, 14, 17.5, 'tail_0')
 box('narwhal', 0, 14, 21, 6, 6, 7)
 bone('tail_2', 0, 14, 24, 'tail_1')
 box('narwhal', 0, 14, 25.5, 4, 3, 3)
 for (const s of sides) box('narwhal', s * 4.5, 14, 28, 8, 2, 5, {yaw: -s * 22, pivot: [0, 14, 25.5]})
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'swim', length: 1.6, loop: true, travel: true},
  {key: 'breach', length: 3.2, gesture: true}, {key: 'lunge', length: 2, trigger: true}, hit(), death(2.4)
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
  p.move('root', 0, 6 + 1.5 * wave(u))
  motion.stroke(p, u, 2, 8)
  motion.fins(p, u, 2, 10)
  p.turn('head', 1.5 * wave(u, .3), 4 * wave(u))
 },
 swim(p, u) {
  p.move('root', 0, 7 + wave(u, .1))
  p.turn('heart', 0, 3 * wave(u, .3))
  motion.stroke(p, u, 1, 16)
  motion.fins(p, u, 1, 8, 16)
  p.turn('head', 0, -2 * wave(u, .3))
 },
 breach(p, u) {
  const k = hold(u, .04, .2, .8, .97)
  const up = hold(u, .06, .28, .34, .5), down = hold(u, .44, .6, .68, .94)
  p.move('root', 0, 6 + 9 * bump(u, .44, .3), -4 * up + 4 * down)
  p.turn('heart', 26 * up - 22 * down)
  motion.stroke(p, u, 4, 14 * k)
  motion.fins(p, u, 4, 18 * k, 10 * k)
  p.turn('head', 6 * up)
 },
 lunge(p, u) {
  const wind = hold(u, 0, .3, .36, .46), thrust = hold(u, .42, .52, .66, .92)
  p.move('root', 0, 6 + 2 * wind - 1.5 * thrust, 5 * wind - 14 * thrust)
  p.turn('heart', 10 * wind - 6 * thrust)
  p.turn('head', -4 * wind + 6 * thrust)
  p.turn('tail_0', -12 * wind + 16 * thrust * wave(u, 0, 4))
  p.turn('tail_1', -14 * wind + 20 * thrust * wave(u, .12, 4))
  p.turn('tail_2', -16 * wind + 24 * thrust * wave(u, .24, 4))
  motion.fins(p, u, 3, 6, 24 * thrust)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 6 - .8 * k, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('head', -6 * k)
  p.turn('tail_0', 12 * k)
  p.turn('tail_1', 10 * k)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 20 * k)
 },
 death(p, u) {
  const fall = drop(u / .55), roll = ramp(u, .06, .5), settle = ramp(u, .5, .85)
  p.move('root', 0, 6)
  p.turn('heart', -4 * settle, 0, 168 * roll)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * (24 * hold(u, .04, .2, .3, .6) - 10 * settle))
  p.turn('tail_0', -6 * settle + 10 * (1 - settle) * wave(u, 0, 3))
  p.turn('tail_1', -8 * settle + 12 * (1 - settle) * wave(u, .12, 3))
  p.turn('tail_2', -10 * settle)
  p.turn('head', 4 * settle)
  return fall
 }
}
