import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {trot, lie} from './gaits.mjs'

export const id = 'qilin_foal'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A young qilin born from the glaze kiln on the night the moon fell. Its single horn ends in a bud, and its hooves never crush the lotus it walks on.',
  role: 'Creature', health: 26, collision: {width: .8, height: 2}, yaw: .74, pitch: .18
 })
 bone('heart', 0, 16, 2, null)
 box('marble', 0, 16, 3, 8, 8, 15)
 box('stamp', 0, 16.5, 3, 9, 6, 9)
 box('glaze', 0, 20.5, 4, 6, 1, 12)
 box('ivory', 0, 12.5, 3, 6, 1, 10)
 bone('tail', 0, 19, 10)
 box('plume', 0, 17, 14, 0, 8, 6, {pitch: -30, pivot: [0, 19, 10]})

 bone('neck', 0, 19, -3)
 box('marble', 0, 23, -5, 4, 9, 5, {pitch: 18})
 box('fin', 0, 25, -2.6, 1, 9, 3, {pitch: 18})
 bone('head', 0, 27, -7, 'neck')
 box('marble', 0, 28.5, -8.5, 6, 6, 6)
 box('ivory', 0, 27, -13, 4, 4, 4)
 box('glaze', 0, 28.2, -15.1, 3, 1, 1)
 box('glaze', 0, 31.8, -8.5, 4, 1, 4)
 box('vine', 0, 34.5, -9, 1, 5, 1, {pitch: 20, pivot: [0, 32, -9]})
 box('petal:2:0:100', 0, 37.5, -10.2, 2, 3, 2, {pitch: 20, pivot: [0, 32, -9]})
 for (const s of sides) {
  box('eye', s * 3.1, 29.5, -10, 1, 3, 3)
  bone('ear_' + side(s), s * 3, 30.5, -7, 'head')
  box('marble', s * 4.6, 31, -7, 3, 2, 1, {roll: s * 24, pivot: [s * 3, 30.5, -7]})
  box('glaze', s * 3.2, 26, -11.6, 1, 2, 2)
 }

 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 2.8, 14, z)
  box('marble', s * 2.8, 10.5, z, 3, 7, 3)
  box('cuff', s * 2.8, 6, z, 3, 3, 3)
  box('ivory', s * 2.8, 3.5, z, 2, 3, 2)
  box('glaze', s * 2.8, 1, z - .5, 3, 2, 3)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'prance', length: 2.4, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('neck', 2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 9 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 10 * hold(u, .7, .72, .76, .8))
  p.turn('tail', 4 * wave(u, .3), 6 * wave(u, .2))
 },
 walk(p, u) {
  // A high-stepping foal trot with the tail streaming.
  p.move('heart', 0, .6 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.4 * wave(u, .25))
  p.turn('neck', 4 * wave(u, .1, 2))
  p.turn('head', -4 * wave(u, .1, 2))
  trot(p, u, 22, 2)
  p.turn('tail', -10 + 6 * wave(u, .2, 2), 8 * wave(u, .2))
 },
 prance(p, u) {
  // Rear onto the hind legs, paw the air twice and land.
  const up = hold(u, .08, .3, .62, .82), paw = hold(u, .28, .34, .58, .64)
  p.turn('heart', 26 * up)
  p.move('heart', 0, 2.2 * up, 2.6 * up)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -26 * up)
   p.move('leg_rear_' + side(s), 0, 0, -.4 * up)
   p.turn('leg_front_' + side(s), 40 * up + 26 * paw * wave(u, s > 0 ? 0 : .5, 4))
   p.turn('ear_' + side(s), -14 * up)
  }
  p.turn('neck', -12 * up)
  p.turn('head', -8 * up)
  p.turn('tail', -30 * up, 10 * paw * wave(u, 0, 4))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 12 * k)
  p.turn('head', -8 * k, 8 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('tail', -16 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 11, 86)
  p.turn('neck', -30 * rest, 16 * rest)
  p.turn('head', 18 * rest, 8 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 12 * rest)
  p.turn('tail', 20 * rest, 14 * rest)
 }
}
