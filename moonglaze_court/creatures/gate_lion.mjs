import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death} from '../curves.mjs'

const {sin, cos, PI, max, min} = Math

export const id = 'gate_lion'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'Two lions once flanked the court gate. One still stands, and it guards every doorway it finds with a lotus on its brow.',
  role: 'Creature', health: 40, collision: {width: 1.2, height: 2.4}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 14, 2, null)
 box('marble', 0, 15, 4, 14, 11, 22)
 box('stamp', 0, 14.5, 5, 16, 8, 14)
 box('glaze', 0, 21, 5, 12, 3, 18)
 box('marble', 0, 17, -7, 15, 13, 8)
 box('glaze', 0, 13, -10.5, 11, 4, 2)

 bone('head', 0, 24, -9)
 box('marble', 0, 26, -15, 12, 11, 9)
 box('glaze', 0, 32, -14.5, 13, 2, 9)
 box('muzzle', 0, 23, -21, 9, 6, 3)
 for (const s of sides) {
  box('eye', s * 3.4, 27.5, -20, 4, 4, 2)
  box('marble', s * 6.6, 31.5, -13, 3, 4, 3, {roll: -s * 20})
  box('ivory', s * 3, 19.5, -22, 1, 3, 1)
 }
 box('marble', 0, 33.5, -14.5, 7, 2, 7)
 lotus(0, 34, -14.5)
 bone('jaw', 0, 21, -17, 'head')
 box('marble', 0, 19, -19.5, 9, 3, 7)
 box('maw', 0, 20.6, -20, 7, 1, 5)
 bone('mane', 0, 26, -11, 'head')
 box('crest', 0, 26, -10, 18, 18, 3)
 for (let i = 0; i < 12; i++) {
  const angle = i * 30, a = angle * Math.PI / 180
  box(i % 2 ? 'ivory' : 'glaze', 10.5 * Math.sin(a), 26 + 10.5 * Math.cos(a), -9.5, 5, 7, 4, {roll: -angle})
 }

 for (const s of sides) for (const [name, z] of [['front', -6], ['rear', 11]]) {
  bone('leg_' + name + '_' + side(s), s * 5.5, 12, z)
  if (name === 'rear') {
   box('marble', s * 6, 11, z, 5, 10, 8)
   box('marble', s * 5.8, 5, z - 1, 4, 6, 5)
  } else box('marble', s * 5.6, 8, z, 5, 9, 6)
  box('cuff', s * 5.8, 4.5, z - 1, 6, 3, 7)
  box('marble', s * 5.8, 1.5, z - 1.5, 6, 3, 8)
  for (let i = -1; i < 2; i++) box('ivory', s * 5.8 + i * 2, 1, z - 6.2, 1, 2, 2)
 }
 const pitches = [-30, -62, -96]
 let z = 15, y = 18
 pitches.forEach((pitch, i) => {
  const a = pitch * Math.PI / 180, w = [4, 4, 3][i], d = 5
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d + 1, {pitch})
  y -= Math.sin(a) * d
  z += Math.cos(a) * d
 })
 box('glaze', 0, y + 1.5, z - 1, 7, 6, 6, {pitch: 20})
 box('ivory', 0, y + 5, z - 2.5, 4, 4, 4, {pitch: 20})
}

const lionLegs = sides.flatMap(s => ['front', 'rear'].map(name => 'leg_' + name + '_' + side(s)))
function lionTail(p, u, sway, lift = 0) {
 for (let i = 0; i < 3; i++) p.turn('tail_' + i, lift * (1 + i * .4), sway * (.5 + i * .3) * wave(u, .1 + i * .14))
}
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'rear', length: 2.8, gesture: true}, {key: 'pounce', length: 1.6, trigger: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2))
  p.turn('jaw', -3 * breath(u))
  p.turn('mane', 0, 0, 2 * wave(u, .3))
  lionTail(p, u, 6)
 },
 walk(p, u) {
  p.move('heart', 0, .6 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -5 * wave(u))
  p.turn('mane', 2 * wave(u, .2, 2))
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   const delay = s * e > 0 ? 0 : .5
   p.turn('leg_' + name + '_' + side(s), 18 * wave(u, delay))
   p.move('leg_' + name + '_' + side(s), 0, 1.4 * lift(u, delay))
  }
  lionTail(p, u, 10)
 },
 rear(p, u) {
  const up = hold(u, .06, .32, .56, .66), slam = hold(u, .6, .66, .74, .98)
  const roar = hold(u, .2, .32, .5, .6)
  p.turn('heart', 24 * up)
  p.move('heart', 0, 4.6 * up - .4 * slam)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -24 * up)
   p.move('leg_rear_' + side(s), 0, -1.2 * up, 1.6 * up)
   p.turn('leg_front_' + side(s), -26 * up + 6 * slam, 0, s * 6 * up)
  }
  p.turn('head', 8 * up - 4 * slam + 2 * roar * wave(u, 0, 10))
  p.turn('jaw', -30 * roar)
  p.turn('mane', 4 * roar, 0, 3 * roar * wave(u, 0, 7))
  lionTail(p, u, 8, -10 * up)
 },
 pounce(p, u) {
  const crouch = hold(u, 0, .28, .34, .42), leap = hold(u, .36, .52, .6, .74), settle = hold(u, .66, .74, .8, 1)
  const air = sin(PI * max(0, min(1, (u - .36) / .32)))
  p.move('heart', 0, -1.4 * crouch + 5 * air - .8 * settle, 2 * crouch - 9 * leap - 9 * smooth((u - .6) / .3) * (1 - smooth((u - .74) / .26)))
  p.turn('heart', -3 * crouch + 8 * air * cos(PI * max(0, min(1, (u - .36) / .32))))
  for (const s of sides) {
   p.move('leg_front_' + side(s), 0, 1.4 * crouch + .8 * settle)
   p.move('leg_rear_' + side(s), 0, 1.4 * crouch + .8 * settle)
   p.turn('leg_front_' + side(s), -20 * air)
   p.turn('leg_rear_' + side(s), 18 * air)
  }
  p.turn('head', 8 * crouch - 6 * air)
  p.turn('jaw', -24 * leap)
  lionTail(p, u, 6, 12 * crouch - 8 * air)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, 6 * k)
  p.turn('jaw', -10 * k)
  p.turn('mane', 0, 0, 5 * k)
  p.turn('heart', 0, 0, 2 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5), spread = smooth(u / .25)
  p.move('heart', 0, -5.5 * fall)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', 1]]) {
   p.move('leg_' + name + '_' + side(s), s * 5.5 * spread, 5.5 * fall, e * 1.5 * spread)
  }
  p.turn('head', 4 * rest, 14 * rest)
  p.turn('mane', 0, 0, 4 * rest)
  for (let i = 0; i < 3; i++) p.turn('tail_' + i, [20, 18, 10][i] * rest, 6 * rest)
 }
}
