import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {quadLegs, trot, lie} from './gaits.mjs'

export const id = 'lotus_deer'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A fawn whose antlers grew as lotus stems. Buds open at the tips each spring, and it lowers its head to let the moths drink.',
  role: 'Creature', health: 20, collision: {width: .8, height: 2.1}, yaw: .74, pitch: .18
 })
 bone('heart', 0, 17, 2, null)
 box('marble', 0, 17, 3, 8, 8, 15)
 box('glaze', 0, 21.5, 4, 6, 1, 12)
 box('stamp', 0, 17, 4, 9, 6, 9)
 box('ivory', 0, 13.5, 3, 6, 1, 10)
 bone('tail', 0, 20, 10)
 box('ivory', 0, 19, 11, 3, 3, 2, {pitch: -20})

 bone('neck', 0, 20, -3)
 box('marble', 0, 24, -5, 4, 9, 4, {pitch: 18})
 box('glaze', 0, 21.5, -5.5, 5, 3, 5, {pitch: 18})
 bone('head', 0, 28, -7, 'neck')
 box('marble', 0, 29.5, -8.5, 6, 5, 6)
 box('ivory', 0, 28.5, -13, 4, 3, 4)
 box('glaze', 0, 29.5, -15.2, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 3.1, 30.3, -10, 1, 3, 3)
  bone('ear_' + side(s), s * 3, 31, -7, 'head')
  box('marble', s * 5, 31.5, -7, 4, 2, 1, {roll: s * 20, pivot: [s * 3, 31, -7]})
  box('petal:2:10:90', s * 5, 31.5, -7.6, 3, 1, 1, {roll: s * 20, pivot: [s * 3, 31, -7]})
  const base = [s * 2, 32, -8]
  box('vine', s * 2.5, 35, -8, 1, 6, 1, {roll: -s * 12, pivot: base})
  box('vine', s * 4.3, 36.5, -8, 1, 4, 1, {roll: -s * 52, pivot: base})
  box('petal:2:0:100', s * 2.9, 39, -8, 2, 3, 2, {roll: -s * 12, pivot: base})
  box('petal:2:0:100', s * 7, 37.3, -8, 2, 3, 2, {roll: -s * 52, pivot: base})
 }

 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 2.8, 15, z)
  box('marble', s * 2.8, 11, z, 3, 7, 3)
  box('ivory', s * 2.8, 5, z, 2, 7, 2)
  box('glaze', s * 2.8, 1, z - .5, 3, 2, 3)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'graze', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('neck', 2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  for (const s of sides) p.turn('ear_' + side(s), 0, 12 * hold(u, s > 0 ? .7 : .74, s > 0 ? .72 : .76, s > 0 ? .76 : .8, s > 0 ? .8 : .84), 0)
  p.turn('tail', 20 * hold(u, .5, .52, .56, .6))
 },
 walk(p, u) {
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.5 * wave(u, .25))
  p.turn('neck', 3 * wave(u, .1, 2))
  p.turn('head', -3 * wave(u, .1, 2))
  trot(p, u, 18, 1.6)
  p.turn('tail', 8 * wave(u, 0, 2))
 },
 graze(p, u) {
  const k = hold(u, .05, .25, .75, .95), chew = hold(u, .3, .35, .65, .7)
  p.turn('neck', -62 * k)
  p.turn('head', 20 * k + 4 * chew * wave(u, 0, 10))
  p.move('heart', 0, -.4 * k)
  for (const name of quadLegs) p.move(name, 0, .4 * k)
  for (const s of sides) p.turn('leg_front_' + side(s), 0, 0, -s * 6 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, 16 * chew * wave(u, s > 0 ? 0 : .3, 2), 0)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 12 * k)
  p.turn('head', -8 * k, 8 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('tail', 20 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .35) / .5)
  lie(p, u, 12, 86)
  p.turn('neck', -34 * rest, 16 * rest)
  p.turn('head', 18 * rest, 8 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 10 * rest)
 }
}
