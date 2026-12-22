import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {quadLegs, trot, lie, chain} from './gaits.mjs'

const {sin, PI, max, min} = Math
export const id = 'moon_fox'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A fox that stole a drop of moonlight from the pool and hid it in the tip of its tail. The court has let it keep the light.',
  role: 'Creature', health: 16, collision: {width: .7, height: 1.2}, yaw: .8, pitch: .22
 })
 bone('heart', 0, 10, 2, null)
 box('marble', 0, 10, 3, 8, 7, 14)
 box('glaze', 0, 14, 4, 6, 2, 11)
 box('ivory', 0, 8, -3, 7, 6, 4)

 bone('head', 0, 13, -4)
 box('marble', 0, 15, -7.5, 8, 7, 7)
 box('glaze', 0, 19, -7, 6, 2, 5)
 box('ivory', 0, 13.5, -13, 4, 3, 5)
 box('glaze', 0, 14.6, -15.8, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.6, 16.5, -11, 3, 3, 1)
  box('ivory', s * 4.2, 13, -8, 1, 3, 4)
  bone('ear_' + side(s), s * 2.8, 18, -6, 'head')
  box('marble', s * 3, 20.5, -6, 4, 5, 2, {roll: -s * 10, pivot: [s * 2.8, 18, -6]})
  box('marble', s * 3.4, 23.5, -6, 2, 2, 2, {roll: -s * 10, pivot: [s * 2.8, 18, -6]})
  box('petal:2:10:90', s * 3, 20.5, -7.2, 2, 3, 1, {roll: -s * 10, pivot: [s * 2.8, 18, -6]})
 }

 // The brush rises behind the fox: each segment starts inside the last.
 let at = [12, 9]
 for (const [i, [length, w, rise]] of [[7, 5, 24], [8, 7, 42], [6, 6, 62]].entries()) {
  const a = rise * Math.PI / 180, dy = Math.sin(a), dz = Math.cos(a)
  bone('tail_' + i, 0, at[0], at[1], i ? 'tail_' + (i - 1) : 'heart')
  box(i === 2 ? 'ivory' : 'marble', 0, at[0] + dy * length / 2, at[1] + dz * length / 2, w, w, length + 1, {pitch: -rise})
  if (i === 1) box('glaze', 0, at[0] + dy * length / 2 + dz * w / 2, at[1] + dz * length / 2 - dy * w / 2, w - 2, 1, length - 2, {pitch: -rise})
  if (i === 2) box('pearl', 0, at[0] + dy * (length + 2), at[1] + dz * (length + 2), 4, 4, 4, {pitch: -rise})
  at = [at[0] + dy * length * .8, at[1] + dz * length * .8]
 }

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 2.8, 8, z)
  box('marble', s * 2.8, 5, z, 3, 6, 3)
  box('glaze', s * 2.8, 2.5, z, 3, 1, 3)
  box('ivory', s * 2.8, 1, z - .5, 3, 2, 4)
 }
}

const foxTail = ['tail_0', 'tail_1', 'tail_2']
export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'pounce', length: 2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  for (const s of sides) p.turn('ear_' + side(s), 6 * hold(u, .62, .66, .7, .76), 0, -s * 3 * wave(u, .2))
  chain(p, foxTail, u, 6, 2)
 },
 walk(p, u) {
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
  trot(p, u, 28, 1.3)
  chain(p, foxTail, u, 7, 3)
 },
 pounce(p, u) {
  // A mouse jump: crouch, arc up and dive nose first, then shake off.
  const crouch = hold(u, .02, .2, .26, .32), air = sin(PI * max(0, min(1, (u - .28) / .3)))
  const dive = hold(u, .36, .5, .58, .66), shake = hold(u, .66, .72, .84, .9)
  p.move('heart', 0, -1.2 * crouch + 7 * air, -5 * smooth((u - .28) / .3) * (1 - smooth((u - .7) / .3)))
  p.turn('heart', -6 * crouch + 22 * air - 26 * dive)
  for (const name of quadLegs) p.move(name, 0, 1.2 * crouch)
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 30 * air - 20 * dive)
   p.turn('leg_rear_' + side(s), -36 * air)
   p.turn('ear_' + side(s), 10 * crouch, 0, -s * 8 * shake)
  }
  p.turn('head', 8 * crouch - 10 * dive, 0, 16 * shake * wave(u, 0, 10))
  chain(p, foxTail, u, 4, 0)
  for (const name of foxTail) p.turn(name, 16 * air)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  for (const s of sides) p.turn('ear_' + side(s), -18 * k)
  for (const name of foxTail) p.turn(name, 10 * k, 8 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  lie(p, u, 4.4, 82)
  p.turn('head', -4 * rest, 20 * rest)
  p.move('head', 0, -1.5 * rest)
  for (const s of sides) p.turn('ear_' + side(s), -20 * rest)
  for (const [i, name] of foxTail.entries()) p.turn(name, -[18, 18, 10][i] * rest, [12, 22, 24][i] * rest)
 }
}
