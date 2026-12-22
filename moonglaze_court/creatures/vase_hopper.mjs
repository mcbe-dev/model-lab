import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'

const {sin, cos, PI, min} = Math
export const id = 'vase_hopper'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A plum vase that woke when the moon fell into the pool. It hops after visitors, and its lid rattles every time it lands.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.9}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 2, 0, null)
 box('ivory', 0, 1, 0, 8, 2, 8)
 box('cuff', 0, 4, 0, 10, 4, 10)
 box('stamp', 0, 11, 0, 14, 10, 14)
 box('glaze', 0, 17, 0, 12, 2, 12)
 box('marble', 0, 19, 0, 9, 2, 9)
 box('banded', 0, 22.5, 0, 6, 5, 6)
 box('marble', 0, 25.5, 0, 8, 1, 8)
 for (const s of sides) box('eye', s * 3, 12.5, -7.1, 3, 3, 1)
 box('maw', 0, 9.5, -7.1, 4, 1, 1)

 bone('lid', 0, 26, 0)
 box('glaze', 0, 27, 0, 9, 2, 9)
 box('marble', 0, 28.5, 0, 5, 1, 5)
 lotus(0, 29, 0)

 for (const s of sides) {
  bone('handle_' + side(s), s * 5, 21, 0)
  box('glaze', s * 6.5, 21.5, 0, 3, 2, 2)
  box('ivory', s * 8, 19.5, 0, 2, 4, 2)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'hop', length: 1, loop: true, travel: true},
  {key: 'spin', length: 2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.turn('heart', 0, 0, 2 * wave(u))
  p.move('lid', 0, .3 * hold(u, .6, .62, .64, .66) + .3 * hold(u, .7, .72, .74, .76))
  p.turn('lid', 0, 6 * wave(u, .2))
  for (const s of sides) p.turn('handle_' + side(s), 0, 0, -s * 6 * wave(u, .1, 2))
 },
 hop(p, u) {
  const air = u < .25 || u > .75 ? 0 : sin(PI * (u - .25) / .5)
  const squash = hold(u, 0, .1, .14, .25) + hold(u, .75, .86, .9, 1)
  p.move('heart', 0, 6 * air)
  for (const s of sides) p.move('handle_' + side(s), 0, -1.2 * squash)
  p.move('lid', 0, -.8 * squash)
  p.turn('heart', 6 * air * cos(PI * (u - .25) / .5))
  p.move('lid', 0, 1.2 * strike(u, .8, .08) + .5 * strike(u, .9, .05))
  for (const s of sides) p.turn('handle_' + side(s), 0, 0, -s * 22 * air)
 },
 spin(p, u) {
  const k = smooth((u - .1) / .7)
  p.turn('heart', 0, 360 * k)
  p.move('heart', 0, 1.5 * sin(PI * k))
  p.move('lid', 0, 2 * sin(PI * k))
  p.turn('lid', 0, -200 * k)
  for (const s of sides) p.turn('handle_' + side(s), 0, 0, -s * 30 * sin(PI * k))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', -6 * k, 0, 6 * k)
  p.move('lid', 0, 2 * k)
  p.turn('lid', 10 * k, 0, -10 * k)
 },
 death(p, u) {
  // Two growing wobbles, then the vase tips onto its side and the lid rolls free.
  const rock = 10 * sin(2 * PI * 2 * min(u / .4, 1)) * smooth(u / .3) * (1 - smooth((u - .3) / .1))
  const tip = smooth((u - .38) / .3), slide = smooth((u - .5) / .35)
  p.turn('heart', 0, 0, rock - 90 * tip)
  p.move('heart', 0, 8.5 * tip)
  p.move('lid', 0, 4 * slide)
  p.turn('lid', 0, 0, -70 * slide)
  for (const s of sides) p.turn('handle_' + side(s), 0, 0, s * 10 * tip)
 }
}
