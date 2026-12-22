import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {trot, lie, chain} from './gaits.mjs'

const {sin, PI, max, min} = Math
export const id = 'pearl_otter'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'An otter that dives for the pearls the moon left in the pool. It keeps the best one on its belly and rolls it from paw to paw.',
  role: 'Creature', health: 16, collision: {width: .7, height: .8}, yaw: .74, pitch: .26
 })
 bone('heart', 0, 7, 2, null)
 box('marble', 0, 7, 3, 8, 7, 16)
 box('glaze', 0, 11, 4, 6, 2, 13)
 box('ivory', 0, 4.5, 1, 6, 2, 10)

 bone('head', 0, 9, -5)
 box('marble', 0, 10, -8.5, 7, 6, 6)
 box('glaze', 0, 13.5, -8, 5, 1, 4)
 box('ivory', 0, 9, -12.5, 5, 3, 3)
 box('glaze', 0, 10.4, -14.2, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.4, 11.6, -11.3, 3, 3, 1)
  box('marble', s * 3.4, 13.5, -7, 2, 2, 2)
  box('ivory', s * 3.6, 9, -13, 2, 1, 1, {yaw: -s * 20})
 }

 bone('pearl', 0, 5, -5)
 box('pearl', 0, 5, -7.5, 3, 3, 3)

 bone('tail_0', 0, 7, 10)
 box('marble', 0, 6.5, 13, 5, 4, 6, {pitch: 8})
 bone('tail_1', 0, 6, 15.5, 'tail_0')
 box('glaze', 0, 5.5, 19, 5, 2, 7, {pitch: 6})

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 5, z)
  box('marble', s * 3.6, 3, z, 3, 4, 3)
  box('ivory', s * 3.6, 1, z - .5, 3, 2, 4)
 }
}

const otterTail = ['tail_0', 'tail_1']
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'juggle', length: 2.8, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .1), 12 * wave(u, .25) * hold(u, .2, .35, .6, .75))
  p.move('pearl', .4 * wave(u, .3), 0, 0)
  chain(p, otterTail, u, 6)
 },
 walk(p, u) {
  // Otters lope: the back arches as the hind legs reach forward.
  p.move('heart', 0, .6 * breath(2 * u))
  p.turn('heart', 4 * wave(u, 0, 2), 2 * wave(u))
  p.turn('head', -3 * wave(u, 0, 2))
  trot(p, u, 30, 1)
  chain(p, otterTail, u, 6, 4)
 },
 juggle(p, u) {
  const sit = hold(u, .04, .2, .82, .96)
  const toss = [.32, .52, .72].reduce((sum, at) => sum + sin(PI * min(1, max(0, (u - at + .08) / .16))), 0)
  p.turn('heart', 36 * sit)
  p.move('heart', 0, 3.5 * sit, 3 * sit)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -36 * sit)
   p.move('leg_rear_' + side(s), 0, 0, -1.5 * sit)
   p.turn('leg_front_' + side(s), 10 * sit + 14 * toss)
  }
  p.turn('head', -30 * sit - 8 * toss)
  p.move('pearl', 0, 1 * sit + 5 * toss, -9 * sit)
  p.turn('pearl', 0, 180 * toss)
  for (const name of otterTail) p.turn(name, -34 * sit)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 8 * k)
  p.move('pearl', 0, 1.5 * k)
  for (const name of otterTail) p.turn(name, 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  lie(p, u, 1.7, 80)
  p.turn('head', -6 * rest, 22 * rest)
  p.move('head', 0, -1 * rest)
  p.move('pearl', 0, -.6 * rest, -1.5 * rest)
  for (const [i, name] of otterTail.entries()) p.turn(name, 6 * rest, [14, 18][i] * rest)
 }
}
