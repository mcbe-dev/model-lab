import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {trot, lie, chain} from './gaits.mjs'

export const id = 'moon_saluki'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A sighthound that races the moon along the terrace rim every night and has never once let it win. Its feathered ears stream behind it like banners.',
  role: 'Creature', health: 18, collision: {width: .7, height: 1.6}, yaw: .74, pitch: .2
 })
 bone('heart', 0, 16, 2, null)
 box('marble', 0, 17, 3, 6, 6, 16)
 box('glaze', 0, 20.5, 4, 4, 1, 12)
 box('ivory', 0, 15.5, -4.5, 6, 8, 5)
 box('ivory', 0, 14, 4, 4, 2, 9)

 bone('neck', 0, 19, -5)
 box('marble', 0, 23, -7, 4, 9, 4, {pitch: 24})
 box('cuff', 0, 20.5, -6, 5, 3, 5, {pitch: 24})
 box('pearl', 0, 18.4, -8.6, 2, 2, 2)
 bone('head', 0, 27, -9, 'neck')
 box('marble', 0, 28, -10.5, 5, 5, 6)
 box('ivory', 0, 27, -15.5, 3, 3, 5)
 box('glaze', 0, 28, -18.2, 2, 1, 1)
 box('glaze', 0, 30.8, -10, 3, 1, 4)
 for (const s of sides) {
  box('eye', s * 2.6, 29, -12.6, 1, 3, 3)
  bone('ear_' + side(s), s * 2.6, 30, -9, 'head')
  box('drape', s * 3.6, 26, -8.5, 1, 8, 3, {roll: -s * 8, pivot: [s * 2.6, 30, -9]})
 }

 let at = [17, 10]
 for (const [i, [length, w, rise]] of [[6, 2, -40], [6, 2, -10], [5, 2, 30]].entries()) {
  const a = rise * Math.PI / 180, dy = Math.sin(a), dz = Math.cos(a)
  bone('tail_' + i, 0, at[0], at[1], i ? 'tail_' + (i - 1) : 'heart')
  box(i === 2 ? 'glaze' : 'marble', 0, at[0] + dy * length / 2, at[1] + dz * length / 2, w, w, length + 1, {pitch: -rise})
  at = [at[0] + dy * length * .85, at[1] + dz * length * .85]
 }

 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 2.2, 15, z)
  box('marble', s * 2.2, 11.5, z, 3, 8, 3)
  box('ivory', s * 2.2, 5, z, 2, 6, 2)
  box('glaze', s * 2.2, 1, z - .5, 3, 2, 3)
 }
}

const salukiTail = ['tail_0', 'tail_1', 'tail_2']
export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'bow', length: 2.6, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  p.turn('neck', 2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 4 * wave(u, .2))
  chain(p, salukiTail, u, 5, 2)
 },
 walk(p, u) {
  // A long, level stride: the back stays flat and the ears stream back.
  p.move('heart', 0, .6 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.2 * wave(u, .25))
  p.turn('neck', -6 + 3 * wave(u, .1, 2))
  p.turn('head', 6 - 3 * wave(u, .1, 2))
  trot(p, u, 30, 1.8)
  for (const s of sides) p.turn('ear_' + side(s), -18 + 6 * wave(u, .2, 2), 0, s * 4 * wave(u, .2, 2))
  chain(p, salukiTail, u, 8, 4)
 },
 bow(p, u) {
  // A play bow: chest down, rump high, tail wagging, then a bounce back up.
  const k = hold(u, .06, .26, .7, .9), wag = hold(u, .25, .32, .66, .72)
  p.turn('heart', -16 * k)
  p.move('heart', 0, -2.4 * k, 0)
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 46 * k)
   p.move('leg_front_' + side(s), 0, 2.4 * k, 1 * k)
   p.turn('leg_rear_' + side(s), 16 * k)
   p.move('leg_rear_' + side(s), 0, .2 * k)
   p.turn('ear_' + side(s), 0, 0, s * 12 * wag)
  }
  p.turn('neck', 14 * k)
  p.turn('head', 6 * k, 0, 10 * wag * wave(u, .1, 2))
  for (const [i, name] of salukiTail.entries()) p.turn(name, 14 * k, 22 * wag * wave(u, i * .08, 8))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('neck', 10 * k)
  p.turn('head', -8 * k, 8 * k)
  for (const s of sides) p.turn('ear_' + side(s), -20 * k)
  for (const name of salukiTail) p.turn(name, 14 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 11, 86)
  p.turn('neck', -30 * rest, 14 * rest)
  p.turn('head', 16 * rest, 8 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 10 * rest)
  for (const [i, name] of salukiTail.entries()) p.turn(name, -[10, 6, 0][i] * rest, [8, 10, 12][i] * rest)
 }
}
