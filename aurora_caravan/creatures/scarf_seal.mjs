import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, ramp, hold, bump, hit, death} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('scarf_seal', {
  story: 'A spotted seal guards the breathing hole beside the camp. Someone knitted it a scarf and it has been proud ever since.',
  role: 'Creature', health: 20, collision: {width: 1.4, height: 1.6}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 5, 4, 'root')
 box('seal', 0, 8, -2, 20, 14, 14)
 box('seal', 0, 7, 9, 18, 12, 10)
 box('sealskin', 0, 1.5, 3, 16, 3, 22)
 box('scarf', 0, 15.5, -4, 21, 5, 17)
 box('scarf', -4, 13.5, -12.5, 8, 6, 3)
 bone('scarf_0', -4, 11, -14.3)
 box('sash:2', -4, 6, -14.3, 8, 10, 0)

 bone('rump', 0, 6, 14)
 box('seal', 0, 5.5, 17.5, 13, 9, 9)
 box('sealskin', 0, 4, 24, 8, 6, 6)
 bone('fluke', 0, 3, 27, 'rump')
 for (const s of sides) {
  box('sealskin', s * 4.4, 3, 31, 6, 2, 9, {yaw: s * 24})
  for (const i of [-1, 0, 1]) box('sealskin', s * (6.6 + i * 1.8), 3, 35.8 - i * .8, 1, 1, 3, {yaw: s * 24})
 }

 bone('head', 0, 18, -5)
 box('sealskin', 0, 24, -7, 18, 12, 15)
 box('sealskin', 0, 30.5, -6, 14, 2, 11)
 for (const s of sides) {
  box('orb', s * 5.6, 25, -14, 4, 5, 2)
  box('tooth', s * 2.4, 20.8, -15.6, 5, 5, 4)
  box('seal', s * 4.8, 29.6, -13.2, 3, 1, 2)
 }
 box('beak', 0, 23.6, -17, 4, 2, 2)
 box('sealskin', 0, 18.6, -13.5, 7, 3, 5)
 for (const s of sides) {
  bone('flipper_' + side(s), s * 10, 4, -5)
  box('sealskin', s * 13.5, 2.8, -8, 10, 3, 8, {yaw: s * 22, roll: -s * 8})
  for (const i of [-1, 0, 1]) box('tooth', s * (18.8 + i * .9), 1.6, -10.2 + i * 2.4, 3, 2, 2, {yaw: s * 22})
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'scoot', length: 1.2, loop: true, travel: true},
  {key: 'applaud', length: 2.4, gesture: true}, hit(), death(2.2)
 ],
 scarf(p, u, pitch, cycles = 1) {
  p.turn('scarf_0', pitch + 4 * wave(u, .2, cycles))
 },
 idle(p, u) {
  p.move('head', 0, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 9 * wave(u), 3 * wave(u, .2))
  p.turn('rump', 0, 4 * wave(u, .2))
  p.turn('fluke', 6 * breath(2 * u), 5 * wave(u, .3))
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 3 * breath(u))
  motion.scarf(p, u, 4)
 },
 scoot(p, u) {
  const push = breath(u)
  p.turn('heart', 7 * push)
  p.move('heart', 0, 1.2 * push, -2.4 * wave(u, .1))
  p.turn('head', -5 * push)
  p.turn('rump', -8 * push)
  p.turn('fluke', 12 * breath(u + .15))
  for (const s of sides) p.turn('flipper_' + side(s), 0, -s * 22 * wave(u, .1), s * 12 * lift(u, .85) - s * 6 * push)
  motion.scarf(p, u, 8)
 },
 applaud(p, u) {
  const k = hold(u, .04, .2, .8, .97)
  p.turn('heart', 9 * k)
  p.move('heart', 0, 1.7 * k)
  p.turn('head', 4 * k, 4 * k * wave(u, 0, 2), 5 * k * wave(u, .1, 2))
  p.turn('rump', -9 * k)
  p.turn('fluke', 14 * k * breath(5 * u))
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * k * (36 * breath(5 * u) - 4))
  motion.scarf(p, u, 10 * k, 3)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('head', 0, 0, .8 * k)
  p.turn('head', 6 * k, 8 * k)
  p.turn('fluke', 18 * k)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 16 * k)
  motion.scarf(p, u, 10 * k)
 },
 death(p, u) {
  const roll = ramp(u, .16, .58), settle = ramp(u, .55, .85)
  const tuck = ramp(u, .1, .5)
  p.move('root', 8 * roll)
  p.turn('root', 0, 0, 84 * roll - 5 * bump(u, .64, .06))
  p.move('flipper_left', 2.4 * ramp(u, 0, .16))
  p.turn('flipper_left', 0, 48 * ramp(u, .04, .24), 6 * settle)
  p.move('flipper_right', -2 * tuck)
  p.turn('flipper_right', 0, 0, -84 * tuck)
  p.turn('head', 5 * hold(u, 0, .1, .2, .4), 0, -4 * settle)
  p.turn('rump', 0, 5 * settle)
  p.turn('fluke', 0, 6 * settle)
  return 1
 }
}
