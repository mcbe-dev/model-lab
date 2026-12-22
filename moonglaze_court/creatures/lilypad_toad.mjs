import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'

const {sin, cos, PI} = Math

export const id = 'lilypad_toad'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A toad wears a lily pad for a hat and calls it an umbrella. It croaks once before rain and twice before guests.',
  role: 'Creature', health: 16, collision: {width: 1.3, height: 1.4}, yaw: .5, pitch: .24
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 8, 3, 22, 12, 18)
 box('glaze', 0, 13, 6, 20, 4, 13)
 box('marble', 0, 5, -3, 18, 7, 12)
 box('glaze', 0, 8, 10.5, 16, 8, 5)

 bone('throat', 0, 8, -6)
 box('stamp', 0, 7.5, -7.5, 19, 10, 5)

 bone('head', 0, 13, -1)
 box('marble', 0, 14.5, -3, 22, 5, 15)
 box('glaze', 0, 17, 0, 14, 3, 11)
 for (const s of sides) {
  box('marble', s * 7.5, 19, -5, 8, 7, 8)
  box('eye', s * 7.5, 19, -8, 5, 5, 4)
  box('glaze', s * 11, 18.5, -3.5, 2, 5, 5)
 }

 bone('pad', 0, 21, 4, 'head')
 box('vine', 0, 21, 5, 3, 6, 3)
 for (let i = 0; i < 8; i++) {
  const angle = i * 45, a = angle * Math.PI / 180
  const reach = i % 2 ? 8.4 : 7.6
  box('leaf', -reach * Math.sin(a), 24.2 + i % 2 * .3, 5 - reach * Math.cos(a), 9, 1, 12, {yaw: angle, pitch: -5 - i % 3 * 2})
 }
 box('leaf', 0, 25, 5, 10, 1, 10)
 for (const [x, z] of [[-11, 1], [4, 18], [12, 9]]) box('leaf', x, 22, z, 3, 3, 1, {yaw: x * 8})
 box('glaze', 0, 25.5, 5, 5, 1, 5)
 lotus(0, 25.5, 5)

 for (const s of sides) {
  bone('leg_front_' + side(s), s * 9, 8, -5)
  box('marble', s * 11, 5.5, -6, 6, 9, 7, {roll: s * 8})
  box('glaze', s * 11.4, 8, -6, 7, 3, 8, {roll: s * 8})
  for (let i = -1; i < 2; i++) box('ivory', s * 13 + i * 2.6, 1, -11, 2, 2, 6, {yaw: -i * 14})
  bone('leg_rear_' + side(s), s * 10, 8, 8)
  box('marble', s * 13, 6.5, 8, 7, 9, 12)
  box('glaze', s * 13, 10, 8, 8, 3, 10)
  box('marble', s * 14.5, 1.5, 4, 6, 3, 12)
  for (let i = -1; i < 2; i++) box('ivory', s * 14.5 + i * 2.4, 1, -3, 2, 2, 5, {yaw: -i * 14})
 }
}

const toadLegs = ['leg_front_right', 'leg_front_left', 'leg_rear_right', 'leg_rear_left']
export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: 1, loop: true, travel: true},
  {key: 'croak', length: 2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('throat', 0, 0, -.8 * breath(2 * u))
  p.turn('head', 1.5 * wave(u))
  p.turn('pad', 2 * wave(u, .15), 0, 3 * wave(u, .3))
 },
 hop(p, u) {
  const air = u < .2 || u > .8 ? 0 : sin(PI * (u - .2) / .6)
  const crouch = hold(u, 0, .12, .16, .26) + hold(u, .74, .84, .88, 1)
  p.move('heart', 0, 9 * air - crouch)
  p.turn('heart', 12 * air * cos(PI * (u - .2) / .6))
  for (const name of toadLegs) {
   const rear = name.includes('rear')
   p.move(name, 0, crouch)
   p.turn(name, (rear ? -44 : 26) * air)
  }
  p.turn('pad', -10 * air * cos(PI * (u - .2) / .6) + 8 * crouch)
 },
 croak(p, u) {
  const breath = hold(u, .05, .19, .22, .34) + .72 * hold(u, .46, .57, .61, .72)
  const note = hold(u, .19, .26, .31, .44) + .72 * hold(u, .57, .65, .72, .87)
  const pad = hold(u, .25, .32, .36, .51) - .65 * hold(u, .64, .73, .77, .94)
  p.move('throat', 0, -.6 * breath, -3.4 * breath)
  p.turn('head', 6 * note + 2 * breath)
  p.move('pad', 0, .8 * note)
  p.turn('pad', 0, 0, 5 * pad)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, -.8 * k)
  for (const name of toadLegs) p.move(name, 0, .8 * k)
  p.turn('pad', 16 * k)
 },
 death(p, u) {
  const flop = smooth(u / .5), rest = smooth((u - .4) / .4)
  p.move('heart', 0, -1.4 * flop)
  for (const name of toadLegs) {
   const s = name.endsWith('right') ? -1 : 1
   p.move(name, s * 3 * flop, 1.4 * flop, (name.includes('rear') ? 4 : -2) * flop)
  }
  p.turn('head', -4 * rest)
  p.move('pad', 0, 0, 4 * rest)
  p.turn('pad', 16 * rest, 0, 6 * rest)
 }
}
