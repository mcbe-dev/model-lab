import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death} from '../curves.mjs'
import {trot, lie} from './gaits.mjs'

export const id = 'porcelain_panda'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A panda cub painted in blue and white like the court dishes. It steals lotus stems from the pool and chews them in the shade of the pavilion.',
  role: 'Creature', health: 20, collision: {width: .9, height: 1.1}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 9, 2, null)
 box('marble', 0, 10, 3, 12, 10, 15)
 box('glaze', 0, 11, -2.5, 13, 6, 4)
 box('ivory', 0, 6, 3, 9, 2, 11)
 bone('tail', 0, 11, 10.5)
 box('marble', 0, 11, 11, 3, 3, 2)

 bone('head', 0, 13, -5)
 box('marble', 0, 16, -9, 11, 9, 8)
 box('ivory', 0, 14, -13.5, 5, 3, 2)
 box('glaze', 0, 15.3, -14.6, 2, 1, 1)
 for (const s of sides) {
  box('glaze', s * 2.8, 17, -13.1, 3, 3, 1)
  box('pearl', s * 2.8, 17.4, -13.7, 1, 1, 1)
  bone('ear_' + side(s), s * 4.5, 20.5, -8, 'head')
  box('glaze', s * 4.6, 21.5, -8, 3, 3, 2)
 }
 bone('stem', 0, 11, -12, 'head')
 box('vine', 0, 12.5, -14, 1, 1, 8, {yaw: 70, pivot: [0, 12.5, -14]})
 box('petal:2:0:100', -4, 12.5, -13, 2, 2, 2, {yaw: 70, pivot: [0, 12.5, -14]})

 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 7, z)
  box('glaze', s * 4, 4, z, 4, 6, 4)
  box('glaze', s * 4, 1, z - .5, 4, 2, 5)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'munch', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u, .2) * hold(u, .15, .3, .55, .7))
  p.turn('stem', 0, 6 * wave(u, .3))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 8 * hold(u, .8, .82, .85, .88))
  p.turn('tail', 0, 8 * wave(u, 0, 2))
 },
 walk(p, u) {
  // A heavy, rolling amble with the head swinging low.
  p.move('heart', 0, .4 * breath(2 * u))
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  p.turn('head', -2 + 2 * wave(u, .1, 2), -6 * wave(u))
  trot(p, u, 20, 1.2)
  p.turn('stem', 0, 8 * wave(u, .2))
  p.turn('tail', 0, 8 * wave(u, .2))
 },
 munch(p, u) {
  // Sit back, lift the lotus stem in both paws and chew.
  const sit = hold(u, .04, .22, .8, .96), chew = hold(u, .26, .32, .72, .78)
  p.turn('heart', 30 * sit)
  p.move('heart', 0, 2.8 * sit, 3 * sit)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -30 * sit)
   p.move('leg_rear_' + side(s), 0, 0, -1.4 * sit)
   p.turn('leg_front_' + side(s), 50 * sit + 6 * chew * wave(u, 0, 8), -s * 16 * sit)
  }
  p.turn('head', -24 * sit + 4 * chew * wave(u, 0, 8))
  p.move('stem', 0, 1.2 * sit, 0)
  p.turn('stem', 0, 0, 10 * chew * wave(u, 0, 4))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  p.turn('stem', 0, 0, -20 * k)
  p.turn('tail', 0, 12 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 3, 80)
  p.turn('head', -6 * rest, 18 * rest)
  p.move('head', 0, -.8 * rest)
  p.turn('stem', 0, 30 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 10 * rest)
 }
}
