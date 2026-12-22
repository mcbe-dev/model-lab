import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death} from '../curves.mjs'

export const id = 'kiln_hatchling'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A young maw, still warm from the kiln. It practices its roar on the snails and has never frightened one.',
  role: 'Juvenile', health: 20, collision: {width: 1, height: .9}, yaw: .82, pitch: .28
 })
 bone('heart', 0, 9, 0, null)
 box('marble', 0, 9, 1, 13, 9, 18)
 box('stamp', 0, 10, 1, 15, 8, 12)
 box('glaze', 0, 14.5, 1, 13, 3, 16)
 box('marble', 0, 16, 1, 9, 2, 9)
 lotus(0, 16.5, 1)

 bone('head', 0, 10, -8)
 box('marble', 0, 11, -12, 13, 9, 9)
 box('glaze', 0, 15, -11, 11, 2, 7)
 box('marble', 0, 10.5, -20, 10, 5, 9)
 for (const s of sides) {
  box('eye', s * 5, 12.5, -15, 4, 4, 4)
  box('marble', s * 5, 15.6, -13.5, 5, 2, 6, {roll: s * 10})
  box('ivory', s * 3, 13.5, -22.5, 3, 2, 3)
  box('ivory', s * 4.3, 7, -23, 1, 3, 1)
  box('ivory', s * 4.3, 7, -18, 1, 3, 1)
 }
 bone('jaw', 0, 7, -10, 'head')
 box('marble', 0, 5.5, -17, 9, 3, 13)
 box('maw', 0, 7.2, -17, 7, 1, 11)
 for (const s of sides) box('ivory', s * 3.7, 7.8, -21, 1, 3, 1)

 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 6.5, 8, z)
  box('marble', s * 8, 5.5, z, 5, 8, 6)
  box('glaze', s * 8, 5, z, 6, 2, 7)
  box('marble', s * 8, 1.5, z - 1, 6, 3, 7)
  for (let i = -1; i < 2; i++) box('ivory', s * 8 + i * 2, 1, z - 5.3, 1, 2, 3)
 }
 const pitches = [2, -16, -30, -42, -50]
 let z = 9, y = 10
 pitches.forEach((pitch, i) => {
  const a = pitch * Math.PI / 180, w = [10, 8, 7, 5, 4][i], h = [8, 7, 6, 5, 4][i], d = 5
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, h, d + 1, {pitch})
  box('glaze', 0, y - Math.sin(a) * d / 2 + Math.cos(a) * h / 2, z + Math.cos(a) * d / 2 + Math.sin(a) * h / 2, Math.max(2, w - 2), 2, 3, {pitch})
  y -= Math.sin(a) * d
  z += Math.cos(a) * d
 })
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'roar', length: 1.8, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u), 7 * wave(u, .2))
  p.turn('jaw', -4 * breath(u))
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 0, 8 * wave(u, i * .12))
 },
 walk(p, u) {
  p.move('heart', 0, 1.1)
  p.turn('heart', 0, 4 * wave(u), 2 * wave(u, .25))
  p.turn('head', 0, -7 * wave(u))
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   const delay = s * e > 0 ? 0 : .5
   p.turn('leg_' + name + '_' + side(s), 15 * wave(u, delay))
   p.move('leg_' + name + '_' + side(s), s * .6, 1.2 * lift(u, delay))
  }
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 0, 11 * wave(u, .1 + i * .12))
 },
 roar(p, u) {
  const k = hold(u, .05, .35, .68, .95)
  p.turn('heart', 5 * k)
  p.move('heart', 0, .6 * k)
  for (const s of sides) p.turn('leg_front_' + side(s), -5 * k)
  p.turn('head', 12 * k, 3 * k * wave(u, 0, 8))
  p.turn('jaw', -32 * k)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, -4 * k, 6 * wave(u, i * .1, 2))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 6 * k, 8 * k)
  p.turn('jaw', -10 * k)
  p.turn('heart', 0, 0, 3 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -4 * fall)
  for (const s of sides) for (const [name, e] of [['front', -1], ['rear', 1]]) {
   const spread = smooth(u / .25)
   p.move('leg_' + name + '_' + side(s), s * 3 * spread, 4 * fall, e * 2 * spread)
  }
  p.turn('head', -2 * rest, 8 * rest)
  p.move('head', 0, 1.2 * rest)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [2, 6, 8, 8, 8][i] * rest, 4 * rest)
 }
}
