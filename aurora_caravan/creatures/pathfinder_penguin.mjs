import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, ramp, hold, bump, drop, hit, death} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('pathfinder_penguin', {
  story: 'A penguin in an orange parka cuts steps for everyone behind it. It has never been lost, only early.',
  role: 'Creature', health: 24, collision: {width: 1, height: 2.6}, yaw: -.36, pitch: .16
 })
 bone('heart', 0, 7, 0, 'root')
 box('fluff', 0, 9, 0, 22, 4, 17)
 box('coat', 0, 14, 0, 21, 8, 16)
 box('coat', 0, 20.5, 0, 18, 7, 14)
 box('fluff', 0, 14.5, -8, 4, 15, 2)
 box('brass', 0, 18, -9, 2, 2, 1)
 for (const s of sides) {
  box('pouch', s * 6, 13.5, -8.2, 5, 5, 2)
  box('hem', s * 6, 16, -8.4, 6, 1, 2)
  box('strap', s * 6, 20.5, -7.2, 3, 8, 1)
  box('buckle', s * 6, 20, -7.8, 3, 3, 1)
  box('fluff', s * 4.6, 22.5, -8, 4, 8, 3, {roll: -s * 32})
 }
 box('fluff', 0, 25, 1, 22, 5, 16)
 box('pelt', 0, 23, -7.2, 6, 5, 1)
 box('pouch', 0, 17, 10, 14, 13, 6)
 box('hem', 0, 23.5, 10, 15, 2, 7)
 box('buckle', 0, 17, 13.2, 4, 4, 1)
 box('roll:x', 0, 27.3, 11.5, 18, 6, 6)
 for (const s of sides) box('webbing', s * 5, 27.3, 11.5, 2, 7, 7)

 bone('head', 0, 27, 0)
 box('down_black', 0, 34, 0, 17, 14, 14)
 box('down_black', 0, 42, 0, 14, 3, 12)
 for (const s of sides) box('eye', s * 5, 34, -7, 3, 5, 2)
 box('bill', 0, 32.5, -8.5, 7, 3, 5)
 box('bill', 0, 30.5, -8, 5, 2, 4)
 box('webbing', 0, 40.5, 0, 18, 4, 15)
 for (const s of sides) box('goggle', s * 4.6, 41, -8.3, 9, 7, 4)
 box('brass', 0, 41, -9.4, 2, 3, 2)

 for (const s of sides) {
  bone('arm_' + side(s), s * 10, 22.5, 0)
  box('coat', s * 12.4, 18, 0, 5, 11, 8, {roll: s * 14})
  box('fluff', s * 14, 12, -.5, 6, 3, 9, {roll: s * 14})
  box('pelt', s * 15.4, 8.5, -2.5, 5, 5, 8)
  bone('leg_' + side(s), s * 5, 6, 0, 'root')
  box('pelt', s * 5, 4.5, .5, 5, 4, 5)
  box('boot', s * 5, 1.5, -2, 8, 3, 11)
  for (const i of [-1, 0, 1]) box('tooth', s * 5 + i * 2.6, 1, -8, 2, 2, 3)
 }
 bone('pick', -18, 9, -5, 'arm_right')
 box('wood', -18, 16.5, -5, 2, 33, 2)
 box('webbing', -18, 9, -5, 3, 5, 3)
 box('brass', -18, 1.5, -5, 3, 3, 3)
 box('brass', -18, 31, -5, 4, 4, 4)
 box('ice', -18.5, 34, -5, 8, 4, 3)
 box('ice', -24.5, 32.9, -5, 6, 3, 3, {roll: 22})
 box('ice', -28, 30.6, -5, 4, 2, 2, {roll: 46})
 box('ice', -13.4, 33.6, -5, 3, 3, 2, {roll: -14})
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'chip', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u))
  p.turn('arm_left', 3 * wave(u, .1), 0, 4 * breath(u))
  p.turn('arm_right', 0, 0, -1.5 * breath(u))
 },
 walk(p, u) {
  p.move('heart', 0, .8)
  p.turn('heart', 0, 3 * wave(u), 5 * wave(u, .25))
  p.turn('head', 0, -3 * wave(u), -4 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.move('leg_' + side(s), 0, 1.6 * lift(u, delay), -3 * wave(u, delay))
   p.turn('leg_' + side(s), 8 * lift(u, delay))
  }
  p.turn('arm_left', 14 * wave(u, .5), 0, 8)
  p.turn('arm_right', 5 * wave(u), 0, -3)
  p.turn('pick', -5 * wave(u))
  p.move('pick', 0, 1.6)
 },
 chip(p, u) {
  const wind = t => hold(t, 0, .6, .64, .8), hits = t => hold(t, .66, .8, .86, 1.04)
  const beat = u < .5 ? u * 2 : u * 2 - 1
  const raise = u < .5 ? wind(beat) : wind(beat), swing = hits(beat)
  p.turn('heart', 4 * raise - 8 * swing)
  p.turn('head', -2 * raise + 4 * swing)
  p.move('arm_right', -1.5 * (raise + swing))
  p.turn('arm_right', 100 * raise + 52 * swing)
  p.turn('pick', -10 * raise - 146 * swing)
  p.turn('arm_left', -14 * raise + 18 * swing, 0, 14 * (raise + swing))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 7 * k)
  p.turn('head', -5 * k, 6 * k)
  p.turn('arm_left', 0, 0, 24 * k)
  p.turn('arm_right', 0, 0, -8 * k)
 },
 death(p, u) {
  const tip = drop((u - .1) / .42), settle = ramp(u, .5, .8)
  p.move('root', 0, 0, -14 * tip)
  p.turn('root', -5 * hold(u, 0, .07, .1, .2) + 90 * tip - 6 * bump(u, .6, .07))
  for (const s of sides) {
   p.turn('arm_' + side(s), 0, 0, s * 26 * tip)
   p.turn('leg_' + side(s), 10 * tip * (s > 0 ? 1 : .4))
  }
  p.turn('pick', 0, 0, 34 * tip)
  p.turn('head', 0, 10 * settle)
  return 1
 }
}
