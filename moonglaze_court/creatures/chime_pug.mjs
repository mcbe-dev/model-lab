import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'
import {trot, lie} from './gaits.mjs'

export const id = 'chime_pug'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A pug that wears a porcelain wind chime on its collar. It snores in the pavilion doorway, and the chime rings softly with every breath.',
  role: 'Companion', health: 14, collision: {width: .7, height: .9}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 9, 3, 10, 8, 13)
 box('glaze', 0, 13.5, 5, 7, 1, 9)
 box('cuff', 0, 10.5, -3.5, 11, 3, 3)
 box('ivory', 0, 6.4, 1, 8, 2, 10)

 bone('chime', 0, 9, -5)
 box('ivory', 0, 7.5, -5.5, 1, 3, 1)
 box('glaze', 0, 5, -5.5, 4, 3, 4)
 box('lamp', 0, 3, -5.5, 2, 2, 2)

 bone('head', 0, 12, -4)
 box('marble', 0, 14.5, -8, 10, 9, 7)
 box('glaze', 0, 13, -11.8, 7, 5, 1)
 box('ivory', 0, 11.5, -12.2, 4, 2, 1)
 box('maw', 0, 14.6, -12.4, 2, 1, 1)
 box('marble', 0, 17.5, -11.7, 8, 1, 1)
 for (const s of sides) {
  box('eye', s * 3.3, 16, -12.1, 3, 3, 1)
  bone('ear_' + side(s), s * 4.5, 18.5, -7, 'head')
  box('glaze', s * 5.5, 18, -7.5, 3, 3, 1, {roll: -s * 30, pivot: [s * 4.5, 18.5, -7]})
 }

 bone('tail', 0, 12, 9)
 box('marble', 0, 14, 9.5, 3, 4, 3, {pitch: -30})
 box('glaze', 0, 15.8, 7.8, 3, 3, 3)

 for (const s of sides) for (const [name, z] of [['front', -1], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 6, z)
  box('marble', s * 3.5, 3.5, z, 3, 5, 3)
  box('ivory', s * 3.5, 1, z - .5, 4, 2, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'tilt', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  // A snoring breath swells the chest and rocks the chime.
  p.move('heart', 0, .3 * breath(u))
  p.turn('heart', -1.5 * breath(u))
  p.turn('head', -2 * breath(u) + 1.5 * wave(u, .1), 0)
  p.turn('chime', 6 * wave(u, .15), 0, 4 * wave(u, .3))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 6 * hold(u, s > 0 ? .6 : .64, s > 0 ? .62 : .66, s > 0 ? .66 : .7, s > 0 ? .7 : .74))
  p.turn('tail', 0, 8 * wave(u, 0, 3) * hold(u, .1, .15, .3, .35))
 },
 walk(p, u) {
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -5 * wave(u))
  trot(p, u, 26, 1.2)
  p.turn('chime', 12 * wave(u, .2, 2), 0, 8 * wave(u, .3))
  p.turn('tail', 0, 14 * wave(u, .2, 2))
 },
 tilt(p, u) {
  // The famous head tilt, one side and then the other; the chime answers each turn.
  const left = hold(u, .06, .18, .38, .48), right = hold(u, .5, .6, .8, .92)
  p.turn('head', 4 * (left + right), 0, 24 * left - 24 * right)
  for (const s of sides) p.turn('ear_' + side(s), -10 * (s > 0 ? left : right), 0, 0)
  p.turn('chime', 0, 0, -10 * left + 10 * right + 8 * strike(u, .5, .1) * wave(u, 0, 10))
  p.turn('tail', 0, 16 * wave(u, 0, 6) * hold(u, .2, .3, .8, .9))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  p.turn('chime', -24 * k, 0, 12 * k)
  for (const s of sides) p.turn('ear_' + side(s), -14 * k)
  p.turn('tail', 0, 16 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 2.4, 80)
  p.turn('head', -6 * rest, 16 * rest)
  p.move('head', 0, -.6 * rest)
  p.turn('chime', 0, 0, 20 * rest)
  p.turn('tail', -12 * rest)
 }
}
