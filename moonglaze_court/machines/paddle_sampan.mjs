import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'
import {puffs, easeOut} from './parts.mjs'

export const id = 'paddle_sampan'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A pleasure boat that left the pool and kept going. It rides a cushion of mist across the terrace, its paddle wheel turning, a lotus on its roof.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.6}, yaw: .78, pitch: .26
 })
 bone('heart', 0, 8, 0, null)
 box('glaze', 0, 6, 0, 12, 3, 20)
 box('cuff', 0, 9.5, 0, 14, 5, 22)
 box('ivory', 0, 12.5, -10.5, 10, 1, 3)
 box('brass', 0, 13.5, 10, 12, 1, 2)
 box('marble', 0, 16, -2, 10, 8, 10)
 box('window', 0, 16, -7.5, 8, 7, 2)
 box('louver', 0, 16, 3.3, 7, 6, 1)
 box('step', 0, 21, -2, 14, 2, 14)
 box('glaze', 0, 22.5, -2, 8, 1, 8)
 lotus(0, 23, -2)
 for (const s of sides) {
  box('brass', s * 5, 13.5, -10, 1, 3, 1)
  box('lamp', s * 5, 16.5, -10, 2, 3, 2)
 }
 for (const s of sides) box('brass', s * 5, 10, 14.5, 1, 2, 9)
 bone('wheel', 0, 10, 18)
 box('brass', 0, 10, 18, 9, 2, 2)
 for (const s of sides) box('cloison', s * 4, 10, 18, 1, 6, 6)
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box('blade', 0, 10 + 4.5 * Math.cos(a), 18 + 4.5 * Math.sin(a), 7, 4, 1, {pitch: i * 45})
 }
 for (let i = 0; i < 3; i++) {
  bone('mist_' + i, 0, 5 - .4 * i, 2)
  box('mist', 0, 5 - .4 * i, 2, 5 - i, 1, 5 - i)
 }
}

const mists = [0, 1, 2].map(i => 'mist_' + i)
export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'glide', length: 1, loop: true, travel: true},
  {key: 'twirl', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, 2 + .8 * wave(u))
  p.turn('heart', 1.2 * wave(u, .25), 0, 1.5 * wave(u, .4))
  p.turn('wheel', -720 * u)
  puffs(p, mists, u, {cycles: 2, travel: [0, -2, 6]})
 },
 glide(p, u) {
  p.move('heart', 0, 2 + .5 * wave(u, 0, 2))
  p.turn('heart', -3, 0, 2 * wave(u))
  p.turn('wheel', -720 * u)
  puffs(p, mists, u, {cycles: 2, strength: 1.1, travel: [0, -2, 8]})
 },
 twirl(p, u) {
  const k = smooth((u - .1) / .7), bank = hold(u, .08, .25, .65, .9)
  p.move('heart', 0, 2 + 1.5 * bank + .6 * wave(u, 0, 2))
  p.turn('heart', 0, 360 * k, 14 * bank)
  p.turn('wheel', -360 * (2 * u + 3 * smooth(u)))
  puffs(p, mists, u, {cycles: 3, strength: 1 + .5 * bank, travel: [0, -2, 6]})
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 2, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('wheel', -360 * u)
  puffs(p, mists, u, {travel: [0, -2, 6]})
 },
 death(p, u) {
  const sink = smooth(u / .5), tip = strike(u, .5, .1), rest = smooth((u - .5) / .3)
  p.move('heart', 0, 2 * (1 - sink))
  p.turn('heart', -3 * tip + 2 * rest, 30 * sink, 7 * tip + 5 * rest)
  p.turn('wheel', -720 * easeOut(u, .6))
  puffs(p, mists, u, {cycles: 2, strength: 1 - smooth(u / .4), travel: [0, -2, 6]})
  p.land(sink)
 }
}
