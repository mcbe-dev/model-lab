import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {trot, lie} from './gaits.mjs'

export const id = 'lotus_pekingese'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A lapdog of the old court, small enough to sleep in a tea bowl. It carries its lotus like a crown and its plumed tail like a banner.',
  role: 'Companion', health: 12, collision: {width: .7, height: 1.1}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 8, 3, 10, 8, 14)
 box('glaze', 0, 12.5, 4, 8, 2, 11)
 box('ivory', 0, 5, 1, 8, 3, 10)
 box('crest', 0, 10, -4, 14, 8, 5)

 bone('head', 0, 12, -5)
 box('marble', 0, 15, -8, 12, 10, 8)
 box('glaze', 0, 20.5, -8, 9, 2, 7)
 box('muzzle', 0, 13, -12.5, 7, 4, 2)
 box('glaze', 0, 14.6, -13.8, 2, 1, 1)
 box('maw', 0, 11.6, -12.8, 3, 1, 1)
 for (const s of sides) box('eye', s * 3.4, 16.5, -11.8, 3, 3, 2)
 box('marble', 0, 22.3, -8, 6, 2, 6)
 lotus(0, 23, -8)
 for (const s of sides) {
  bone('ear_' + side(s), s * 5.5, 19, -7, 'head')
  box('marble', s * 7, 14.5, -7, 2, 9, 5, {roll: -s * 6})
  box('glaze', s * 7.2, 10.5, -7, 2, 1, 4, {roll: -s * 6, pivot: [s * 5.5, 19, -7]})
  box('ivory', s * 7.3, 9.5, -7, 2, 2, 4, {roll: -s * 6})
 }

 bone('tail', 0, 11, 9)
 box('marble', 0, 14, 10, 4, 6, 4, {pitch: -20})
 box('ivory', 0, 17.5, 8, 8, 4, 8, {pitch: 10})
 box('glaze', 0, 19.3, 5, 6, 3, 6, {pitch: 22})
 box('ivory', 0, 18.5, 1.5, 4, 2, 4, {pitch: 30})

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 6, z)
  box('marble', s * 3.5, 3.5, z, 3, 5, 3)
  box('ivory', s * 3.5, 1, z - .5, 4, 2, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'beg', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u, .2) * hold(u, .1, .3, .6, .8))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 3 * wave(u, .15))
  p.turn('tail', 0, 14 * wave(u, 0, 3) * hold(u, .55, .62, .82, .9))
 },
 walk(p, u) {
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
  trot(p, u, 26, 1.2)
  for (const s of sides) p.turn('ear_' + side(s), 6 * wave(u, .2, 2), 0, -s * 5 * wave(u, .1, 2))
  p.turn('tail', 0, 12 * wave(u, .2))
 },
 beg(p, u) {
  const up = hold(u, .06, .3, .7, .94), paw = hold(u, .3, .4, .6, .7)
  p.turn('heart', 38 * up)
  p.move('heart', 0, 1.5 * up, 2.4 * up)
  p.turn('head', -30 * up)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -38 * up)
   p.move('leg_rear_' + side(s), 0, 0, -1.2 * up)
   p.turn('leg_front_' + side(s), 30 * up + 18 * paw * wave(u, s > 0 ? 0 : .5, 6))
   p.turn('ear_' + side(s), 0, 0, s * 10 * paw)
  }
  p.turn('tail', 0, 18 * wave(u, 0, 6) * up)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  for (const s of sides) p.turn('ear_' + side(s), -20 * k, 0, s * 12 * k)
  p.turn('tail', -14 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  lie(p, u, 2.3, 78)
  p.turn('head', -4 * rest, 16 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 8 * rest)
  p.turn('tail', -16 * rest, 20 * rest)
 }
}
