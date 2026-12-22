import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, drop, hit, death} from '../moves.mjs'

const {abs} = Math

export function model(creature) {
 const {bone, box} = creature('courier_owl', {
  story: 'A snowy owl flies ahead of the caravan and reads the weather through two polished lenses.',
  role: 'Creature', health: 18, collision: {width: 1.1, height: 2.3}, yaw: .4, pitch: .12, floats: true
 })
 bone('heart', 0, 15, 0, 'root')
 box('plume', 0, 15, 0, 13, 14, 11)
 box('plume', 0, 8.5, 0, 10, 3, 9)
 box('down', 0, 14, -5.6, 9, 11, 2)
 box('scarf', 0, 22.5, -.5, 15, 4, 13)
 box('scarf', 4, 21.5, -7, 5, 5, 3)
 bone('scarf_0', 4.5, 20, -8.2)
 box('sash:0', 4.5, 16, -8.2, 5, 8, 0)
 bone('scarf_1', 4.5, 12, -8.2, 'scarf_0')
 box('sash:1', 4.5, 8, -8.2, 5, 8, 0)

 bone('head', 0, 24, 0)
 box('plume', 0, 30, 0, 15, 12, 12)
 box('down', 0, 28.5, -6.2, 13, 8, 2)
 for (const s of sides) box('eye', s * 3.9, 29, -7, 4, 5, 2)
 box('beak', 0, 27, -8, 3, 4, 3)
 box('beak', 0, 25, -8.4, 2, 2, 2)
 box('webbing', 0, 35, 0, 16, 3, 13)
 for (const s of sides) box('goggle', s * 4.1, 35.5, -7.2, 8, 7, 4)
 box('brass', 0, 35.5, -8, 2, 3, 3)

 for (const s of sides) {
  bone('wing_' + side(s), s * 7, 20, 0)
  box('plume', s * 9, 20, 0, 4, 3, 6)
  bone('arm_' + side(s), s * 10, 20, 0, 'wing_' + side(s))
  box('plume', s * 15.5, 20.2, -1, 11, 3, 5)
  box('feather', s * 15.5, 19.8, 4.5, 11, 2, 8)
  for (let i = 0; i < 4; i++) box('feather', s * (11.4 + i * 2.7), 19.2, 10 + i * .8, 2, 1, 7)
  bone('mid_' + side(s), s * 21, 20, 0, 'arm_' + side(s))
  box('plume', s * 26, 20.2, -1, 10, 3, 4)
  box('feather', s * 26, 19.8, 4.5, 10, 2, 8)
  for (let i = 0; i < 4; i++) box('feather', s * (22.3 + i * 2.5), 19.2, 11 + i * .6, 2, 1, 8)
  bone('tip_' + side(s), s * 31, 20, 0, 'mid_' + side(s))
  box('plume', s * 33.5, 20.1, 0, 5, 2, 6)
  for (const [i, angle] of [6, 24, 42, 60].entries()) box('feather', s * (32 + 6 * Math.cos(angle * Math.PI / 180)), 19.7 - i * .35, 1 + i * 1.6 + 6 * Math.sin(angle * Math.PI / 180), 11 - i, 1, 3, {yaw: -s * angle})
 }
 bone('fan', 0, 10, 5)
 for (const x of [-1, 0, 1]) box('feather', x * 3.6, 7.5 - Math.abs(x) * .6, 9.5, 4, 1, 12, {pitch: 28, yaw: x * 12})
 for (const s of sides) {
  bone('leg_' + side(s), s * 3.4, 8, -1)
  box('plume', s * 3.4, 5.5, -1, 4, 5, 5)
  box('brass', s * 3.4, 2.5, -1.5, 4, 2, 5)
  for (const i of [-1, 0, 1]) box('beak', s * 3.4 + i * 1.6, 1.5, -4.5, 1, 3, 2)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'scout', length: 3.2, gesture: true}, {key: 'dive', length: 2, trigger: true}, hit(), death(2)
 ],
 beat(p, u, cycles, amount, {tilt = 52, raise = 16} = {}) {
  for (const s of sides) {
   p.turn('wing_' + side(s), tilt)
   p.turn('arm_' + side(s), 0, 0, s * (raise + amount * wave(u, 0, cycles)))
   p.turn('mid_' + side(s), 0, 0, s * (6 + amount * .6 * wave(u, .16, cycles)))
   p.turn('tip_' + side(s), 0, 0, s * (6 + amount * .5 * wave(u, .28, cycles)))
  }
 },
 trail(p, u, pitch, cycles = 1) {
  p.turn('scarf_0', pitch + 5 * wave(u, 0, cycles))
  p.turn('scarf_1', pitch * .5 + 9 * wave(u, .2, cycles))
 },
 tuck(p, angle) {
  for (const s of sides) p.turn('leg_' + side(s), -angle)
 },
 idle(p, u) {
  p.move('root', 0, 8 + 1.4 * wave(u, .3, 3))
  motion.beat(p, u, 3, 24)
  p.turn('head', 0, 8 * wave(u))
  p.turn('fan', 5 * wave(u, .2, 3))
  motion.tuck(p, 12)
  motion.trail(p, u, 12, 2)
 },
 fly(p, u) {
  p.move('root', 0, 10 + 1.2 * wave(u, .3))
  p.turn('heart', -28)
  p.move('head', 0, 1.2, 0)
  p.turn('head', 18)
  motion.beat(p, u, 1, 30, {tilt: 40, raise: 12})
  p.turn('fan', -18 + 5 * wave(u, .2))
  motion.tuck(p, 34)
  motion.trail(p, u, 34, 1)
 },
 scout(p, u) {
  const look = hold(u, .08, .24, .38, .5) - hold(u, .46, .62, .78, .94)
  p.move('root', 0, 8 + 1.4 * wave(u, .3, 4))
  motion.beat(p, u, 4, 24)
  p.move('head', 0, .8 * abs(look))
  p.turn('head', 0, 82 * look, 5 * look)
  p.turn('fan', 5 * wave(u, .2, 4))
  motion.tuck(p, 12)
  motion.trail(p, u, 12, 2)
 },
 dive(p, u) {
  const climb = hold(u, 0, .28, .34, .48), swoop = hold(u, .36, .52, .62, .84)
  p.move('root', 0, 8 + 9 * climb - 3 * swoop, 5 * climb - 12 * swoop)
  p.turn('heart', 16 * climb - 46 * swoop)
  p.move('head', 0, 1.6 * swoop)
  p.turn('head', -8 * climb + 20 * swoop)
  for (const s of sides) {
   p.turn('wing_' + side(s), 52 - 36 * swoop)
   p.turn('arm_' + side(s), 0, 0, s * ((16 + 22 * wave(u, 0, 4)) * (1 - swoop) + 14 * climb + 26 * swoop))
   p.turn('mid_' + side(s), 0, 0, s * ((6 + 13 * wave(u, .16, 4)) * (1 - swoop) + 10 * swoop))
   p.turn('tip_' + side(s), 0, 0, s * ((6 + 11 * wave(u, .28, 4)) * (1 - swoop) + 10 * swoop))
  }
  p.turn('fan', -16 * swoop)
  motion.tuck(p, 12 + 20 * swoop)
  motion.trail(p, u, 12 + 34 * swoop, 2)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 8, 2 * k)
  p.turn('heart', 12 * k)
  motion.beat(p, u, 1, 24)
  p.turn('head', -8 * k)
  motion.tuck(p, 12)
  motion.trail(p, u, 12)
 },
 death(p, u) {
  const fall = drop(u / .5), back = ramp(u, .12, .58), settle = ramp(u, .5, .8)
  p.move('root', 0, 8)
  p.turn('heart', 84 * back)
  for (const s of sides) {
   p.turn('wing_' + side(s), 52 + 44 * back)
   p.turn('arm_' + side(s), 0, 0, s * (16 * (1 - back) + 34 * hold(u, .06, .24, .34, .62)))
   p.turn('mid_' + side(s), 0, 0, s * (6 * (1 - back) + 20 * hold(u, .1, .3, .4, .66)))
   p.turn('tip_' + side(s), 0, 0, s * (6 * (1 - back) + 16 * hold(u, .14, .36, .46, .7)))
   p.turn('leg_' + side(s), -12 * (1 - back) + 12 * settle)
  }
  p.turn('fan', 50 * back)
  p.turn('head', 0, 14 * settle)
  motion.trail(p, 0, 12 * (1 - back))
  return fall
 }
}
