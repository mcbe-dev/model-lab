import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'

export const id = 'moon_moth'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A moth that only flies when the moon sits in the pool. It fans the lanterns with four pale wings and never lands on a lit one.',
  role: 'Creature', health: 8, collision: {width: .8, height: .8}, yaw: .62, pitch: .5, floats: true
 })
 bone('heart', 0, 22, 0, null)
 box('ivory', 0, 22, -1, 6, 6, 7)
 box('glaze', 0, 25, -1, 5, 1, 6)
 box('marble', 0, 21.5, 6, 5, 5, 8)
 box('banded', 0, 21, 11, 3, 3, 4)

 bone('head', 0, 22, -4)
 box('ivory', 0, 22, -6.5, 5, 5, 4)
 for (const s of sides) {
  box('eye', s * 2.4, 22.5, -8, 3, 3, 2)
  bone('antenna_' + side(s), s * 1.5, 24, -7, 'head')
  box('ivory', s * 2.5, 27.5, -9, 1, 7, 1, {pitch: 30, roll: -s * 20, pivot: [s * 1.5, 24, -7]})
  box('fin', s * 4, 28.5, -10.5, 4, 6, 0, {pitch: 30, roll: -s * 20, pivot: [s * 1.5, 24, -7]})
 }

 for (const s of sides) for (const [name, z, w, d, sweep] of [['fore', -2, 16, 11, -10], ['hind', 4, 12, 9, 18]]) {
  bone('wing_' + name + '_' + side(s), s * 2.5, 24, z)
  const turn = {yaw: s * sweep, pivot: [s * 2.5, 24, z]}
  box('plume', s * (2.5 + w / 2), 24, z + d / 2 - 2, w, 0, d, turn)
  if (name === 'hind') box('plume', s * 8, 24, z + d + 4, 3, 0, 10, turn)
 }
 for (const s of sides) for (let i = 0; i < 2; i++) {
  bone('leg_' + side(s) + '_' + i, s * 2, 19.5, i * 3 - 3)
  box('ivory', s * 3.5, 17, i * 3 - 3, 1, 5, 1, {roll: -s * 24})
 }
}

function mothWings(p, u, cycles, amount, rest = 0) {
 for (const s of sides) {
  p.turn('wing_fore_' + side(s), 0, 0, s * (amount * wave(u, 0, cycles) + rest))
  p.turn('wing_hind_' + side(s), 0, 0, s * (amount * .85 * wave(u, .06, cycles) + rest))
 }
}
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'dust', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', .6 * wave(u, .25), 1.4 * wave(u))
  p.turn('heart', 2 * wave(u, .1), 4 * wave(u, .3))
  mothWings(p, u, 4, 14, -8)
  for (const s of sides) p.turn('antenna_' + side(s), 6 * wave(u, s > 0 ? .1 : .35), 0, s * 4 * wave(u, .2))
  for (const s of sides) for (let i = 0; i < 2; i++) p.turn('leg_' + side(s) + '_' + i, 6 * wave(u, i * .2))
 },
 fly(p, u) {
  p.turn('heart', -8 + 3 * wave(u, .25, 2))
  p.move('heart', 0, 1.4 * wave(u, .25, 2))
  mothWings(p, u, 2, 34, -6)
  for (const s of sides) p.turn('antenna_' + side(s), -12, 0, s * 4 * wave(u, .1, 2))
  for (const s of sides) for (let i = 0; i < 2; i++) p.turn('leg_' + side(s) + '_' + i, -30)
 },
 dust(p, u) {
  // Two slow claps over the head shake glowing dust onto the lanterns.
  const clap = hold(u, .1, .3, .32, .45) + hold(u, .5, .7, .72, .85)
  p.move('heart', 0, 1.6 * hold(u, 0, .2, .8, 1) + .6 * wave(u, 0, 4))
  for (const s of sides) {
   p.turn('wing_fore_' + side(s), 0, 0, -s * 70 * clap)
   p.turn('wing_hind_' + side(s), 0, 0, -s * 58 * clap)
   p.turn('antenna_' + side(s), 16 * clap)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 10 * k, 0, 16 * k)
  mothWings(p, u, 2, 24)
 },
 death(p, u) {
  const sink = smooth(u / .75), flat = smooth((u - .5) / .4)
  p.move('heart', 0, -17.3 * sink)
  p.turn('heart', -6 * hold(u, 0, .25, .5, .8), 24 * sink)
  for (const s of sides) {
   p.turn('wing_fore_' + side(s), 0, 0, -s * (30 * hold(u, 0, .2, .3, .6) - 4 * flat))
   p.turn('wing_hind_' + side(s), 0, 0, -s * (24 * hold(u, .05, .25, .35, .65) - 4 * flat))
   p.turn('antenna_' + side(s), -30 * flat)
  }
  for (const s of sides) for (let i = 0; i < 2; i++) p.turn('leg_' + side(s) + '_' + i, -70 * sink)
 }
}
