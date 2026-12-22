import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death} from '../curves.mjs'

export const id = 'lotus_swan'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A swan that nests in the largest lotus of the pool and carries a bloom between its wings wherever it walks. It bows its long neck to the moon before it sleeps.',
  role: 'Creature', health: 18, collision: {width: .9, height: 1.6}, yaw: .66, pitch: .22
 })
 bone('heart', 0, 9, 2, null)
 box('marble', 0, 9, 2, 10, 8, 16)
 box('ivory', 0, 6, 1, 8, 2, 12)
 box('marble', 0, 11, 10.5, 6, 4, 4, {pitch: -20})
 box('cuff', 0, 13.5, 2, 4, 1, 4)
 lotus(0, 14, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 5, 12, -2)
  box('marble', s * 5.6, 10.5, 3, 2, 6, 14, {pitch: 6})
  box('glaze', s * 5.7, 8.2, 3.5, 2, 1, 12, {pitch: 6, pivot: [s * 5.6, 10.5, 3]})
  box('ivory', s * 6.2, 12.5, 7, 1, 3, 9, {pitch: 18, pivot: [s * 5, 12, -2]})
 }

 bone('neck', 0, 11, -5)
 box('marble', 0, 14.5, -7, 4, 8, 4, {pitch: -16})
 bone('throat', 0, 18.5, -8, 'neck')
 box('ivory', 0, 22, -8, 3, 8, 3, {pitch: 10})
 bone('head', 0, 26, -8, 'throat')
 box('marble', 0, 27, -9.5, 4, 4, 5)
 box('glaze', 0, 26.5, -13.5, 2, 2, 4, {pitch: 14})
 box('maw', 0, 27.3, -11.5, 3, 1, 1)
 for (const s of sides) box('eye', s * 2.1, 28, -10, 1, 3, 3)

 for (const s of sides) {
  bone('leg_' + side(s), s * 3, 6, 3)
  box('glaze', s * 3, 3.5, 3, 2, 5, 2)
  bone('foot_' + side(s), s * 3, 1, 3, 'leg_' + side(s))
  box('fin', s * 3, .5, 1.5, 4, 1, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'spread', length: 3, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('neck', 2 * wave(u))
  p.turn('throat', -2 * wave(u, .1), 4 * wave(u, .15))
  p.turn('head', 2 * wave(u, .2), 8 * wave(u, .2) * hold(u, .1, .25, .5, .65))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
 },
 walk(p, u) {
  // A waddle: the body rolls over each planted foot and the neck counters it.
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 4 * wave(u), 5 * wave(u))
  p.turn('neck', -3 * wave(u, .1, 2), 0, -4 * wave(u))
  p.turn('throat', 3 * wave(u, .15, 2))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 22 * wave(u, delay))
   p.move('leg_' + side(s), 0, 1.2 * lift(u, delay))
   p.turn('foot_' + side(s), -22 * wave(u, delay) + 14 * lift(u, delay + .1))
   p.turn('wing_' + side(s), 0, 0, s * 3 * breath(2 * u))
  }
 },
 spread(p, u) {
  // Rise, open the wings wide and bow the neck to the moon.
  const open = hold(u, .06, .3, .7, .92), bow = hold(u, .3, .45, .62, .76)
  p.move('heart', 0, .6 * open)
  p.turn('heart', 6 * open)
  for (const s of sides) p.turn('wing_' + side(s), -8 * open, -s * 8 * open, s * 40 * open + s * 5 * bow * wave(u, 0, 4))
  p.turn('neck', 10 * open - 24 * bow)
  p.turn('throat', -16 * bow)
  p.turn('head', 30 * bow)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 12 * k)
  p.turn('throat', 8 * k)
  p.turn('head', -10 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 20 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -3.2 * fold)
  for (const s of sides) {
   p.turn('leg_' + side(s), -70 * fold)
   p.turn('foot_' + side(s), 70 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 16 * rest)
  }
  p.turn('neck', -50 * rest, 20 * rest)
  p.turn('throat', -10 * rest)
  p.turn('head', 40 * rest)
 }
}
