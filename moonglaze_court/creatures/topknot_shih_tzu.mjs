import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {trot, lie} from './gaits.mjs'

export const id = 'topknot_shih_tzu'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A lion dog of the inner court whose coat sweeps the terrace like a robe. A maid ties its topknot with a cobalt cord each morning and hangs a moon bead from the bow.',
  role: 'Companion', health: 12, collision: {width: .7, height: 1.1}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 9, 3, 10, 7, 14)
 box('glaze', 0, 13, 4, 8, 2, 11)
 box('ivory', 0, 9.5, -4, 11, 8, 4)
 for (const s of sides) {
  box('ivory', s * 5.4, 6.5, 3, 2, 7, 13)
  box('glaze', s * 5.6, 3.5, 3, 2, 1, 12)
 }

 bone('head', 0, 12, -5)
 box('marble', 0, 15, -8.5, 11, 9, 8)
 box('ivory', 0, 13, -13, 6, 4, 2)
 box('glaze', 0, 14.6, -14.3, 2, 1, 1)
 box('ivory', 0, 10.5, -12.5, 5, 3, 2)
 box('maw', 0, 12.2, -14.1, 2, 1, 1)
 for (const s of sides) box('eye', s * 3.3, 16.3, -12.8, 3, 3, 1)
 box('glaze', 0, 19.9, -8.5, 8, 1, 6)
 for (const s of sides) {
  bone('ear_' + side(s), s * 5, 18, -8, 'head')
  box('marble', s * 6.2, 13, -8, 2, 10, 5, {roll: -s * 4})
  box('glaze', s * 6.4, 7.5, -8, 2, 1, 4, {roll: -s * 4, pivot: [s * 5, 18, -8]})
 }
 bone('topknot', 0, 20, -8.5, 'head')
 box('cuff', 0, 21, -8.5, 4, 2, 4)
 box('ivory', 0, 24, -8.5, 3, 4, 3, {pitch: -10})
 box('glaze', 0, 23.5, -6.6, 5, 2, 1)
 box('pearl', 0, 22, -5.8, 2, 2, 2)

 bone('tail', 0, 12, 9)
 box('ivory', 0, 15, 9.5, 4, 5, 4, {pitch: -24})
 box('marble', 0, 17.8, 7, 7, 3, 6, {pitch: 14})
 box('ivory', 0, 18.4, 3.6, 5, 2, 4, {pitch: 28})

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 6, z)
  box('marble', s * 3, 3.5, z, 3, 5, 3)
  box('ivory', s * 3, 1, z - .5, 4, 2, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'shake', length: 2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 9 * wave(u, .2) * hold(u, .1, .25, .5, .65))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 3 * wave(u, .15))
  p.turn('topknot', 3 * wave(u, .25), 0, 5 * wave(u, .3))
  p.turn('tail', 0, 12 * wave(u, 0, 4) * hold(u, .7, .75, .88, .94))
 },
 walk(p, u) {
  // Short legs patter under the coat; the robe and ears swing a beat late.
  p.move('heart', 0, .4 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
  trot(p, u, 24, 1.1)
  for (const s of sides) p.turn('ear_' + side(s), 5 * wave(u, .2, 2), 0, -s * 6 * wave(u, .15, 2))
  p.turn('topknot', 6 * wave(u, .2, 2), 0, 4 * wave(u, .3))
  p.turn('tail', 0, 12 * wave(u, .2))
 },
 shake(p, u) {
  // A wet-dog shake that starts at the head and runs down the coat.
  const k = hold(u, .1, .2, .7, .85), r = wave(u, 0, 9)
  p.turn('head', 0, 0, 22 * k * wave(u, 0, 9))
  p.turn('heart', 0, 0, 7 * k * wave(u, .08, 9))
  p.move('heart', 0, .4 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 30 * k * (.5 + .5 * r))
  p.turn('topknot', 0, 0, -20 * k * wave(u, .1, 9))
  p.turn('tail', 0, 20 * k * wave(u, .15, 9))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  for (const s of sides) p.turn('ear_' + side(s), -16 * k, 0, s * 10 * k)
  p.turn('topknot', -14 * k)
  p.turn('tail', -14 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 2.3, 78)
  p.turn('head', -4 * rest, 16 * rest)
  p.turn('topknot', 0, 0, 26 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 8 * rest)
  p.turn('tail', -14 * rest, 20 * rest)
 }
}
