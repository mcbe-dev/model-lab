import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {quadLegs, trot, lie} from './gaits.mjs'

export const id = 'temple_chow'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A chow from the temple kitchens with a cobalt tongue, as if it once drank the glaze. It walks the terrace on stiff legs and growls at nothing.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.9}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 13, 2, null)
 box('marble', 0, 13, 4, 14, 10, 20)
 box('glaze', 0, 18.5, 5, 11, 3, 16)
 box('stamp', 0, 13, 5, 15, 7, 12)
 box('ivory', 0, 18, -6, 18, 12, 8)

 bone('head', 0, 20, -9)
 box('marble', 0, 23, -13, 13, 11, 9)
 box('glaze', 0, 29, -12.5, 10, 2, 7)
 box('ivory', 0, 20.5, -19.5, 8, 6, 5)
 box('glaze', 0, 22.7, -22.3, 3, 2, 1)
 for (const s of sides) {
  box('eye', s * 3.6, 25, -17.8, 3, 3, 1)
  box('marble', s * 3.6, 26.8, -17.4, 4, 1, 2)
  box('marble', s * 4.5, 30.5, -11, 3, 4, 3, {roll: s * 8})
  // A chow's ruff stands out past the cheeks and breaks the square head.
  box('ivory', s * 7.6, 22, -12, 3, 10, 6, {roll: s * 12})
  box('marble', s * 6.6, 28, -12, 3, 3, 5, {roll: s * 24})
 }
 bone('tongue', 0, 18, -21, 'head')
 box('glaze', 0, 16.5, -21.5, 3, 3, 1)

 bone('tail', 0, 18, 12)
 box('ivory', 0, 21, 12.5, 7, 6, 6, {pitch: -20})
 box('marble', 0, 24, 9, 6, 4, 6, {pitch: 10})
 box('glaze', 0, 24.5, 5.5, 4, 3, 3)

 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 4.5, 10, z)
  box('marble', s * 4.5, 5.5, z, 5, 9, 5)
  box('cuff', s * 4.5, 3, z, 6, 3, 6)
  box('ivory', s * 4.5, 1, z - .5, 6, 2, 7)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'growl', length: 2.4, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 1.5 * wave(u, .1), 6 * wave(u, .2))
  p.move('tongue', 0, -.4 * breath(2 * u))
  p.turn('tail', 0, 6 * wave(u, .3))
 },
 walk(p, u) {
  // A chow walks stiff-legged: short swings and a level back.
  p.move('heart', 0, .4 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
  trot(p, u, 16, 1.4)
  p.turn('tail', 0, 8 * wave(u, .2))
  p.move('tongue', 0, -.3 * breath(2 * u))
 },
 growl(p, u) {
  const k = hold(u, .05, .25, .75, .95), shake = hold(u, .3, .4, .6, .7)
  p.turn('heart', -4 * k)
  p.move('heart', 0, -1 * k, 1 * k)
  for (const name of quadLegs) p.move(name, 0, k, -k)
  p.turn('head', -8 * k, 4 * shake * wave(u, 0, 9))
  p.move('tongue', 0, .8 * k, .4 * k)
  p.turn('tail', 12 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('head', 8 * k, 8 * k)
  p.turn('tail', 0, 14 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .35) / .5)
  lie(p, u, 6, 0, 84, 3)
  p.turn('head', -8 * rest, 16 * rest)
  p.move('tongue', 0, -1 * rest)
  p.turn('tail', -10 * rest, 10 * rest)
 }
}
