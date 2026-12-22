import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, knots, hit, death, ears} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 12, 4, null)
 box('wood', 0, 17, 3, 10, 14, 9)
 box('cream', 0, 14, -2.5, 7, 5, 2)
 box('navy', 0, 21.5, 3, 11, 5, 10)
 box('gold', 0, 21.5, -2.2, 2, 2, 1)
 bone('letter', 0, 16, -2.5)
 box('cream+envelope:13', -1, 17, -2.5, 3, 4, 1, {roll: 10})
 box('cream+airmail', 1.5, 17, -2.2, 2, 3, 1, {roll: -12})
 bone('head', 0, 24, 2)
 box('wood', 0, 27.5, 1, 7, 7, 7)
 box('wood', 0, 26.5, -4, 5, 4, 4)
 box('cream', 0, 25, -4.2, 4, 1, 4)
 box('ink', 0, 27.6, -6.4, 2, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2, 29, -2.8, 2, 2, 1)
 box('navy', 0, 31.5, 1, 7, 2, 7)
 box('navy', 0, 31, -3.5, 6, 1, 2)
 box('gold', 0, 31.6, -2.8, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.5, 32, 2.5, 'head')
  box('wood', s * 2.8, 35, 2.5, 2, 6, 2, {roll: s * 10})
  box('pink', s * 2.8, 35, 1.4, 1, 4, 1, {roll: s * 10})
 }
 for (const s of sides) {
  bone('arm_' + side(s), s * 5, 21, 0)
  box('wood', s * 5.2, 18, -1, 2, 6, 2)
  box('wood', s * 5.2, 14.5, -1.5, 2, 2, 3)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 4, 12, 4)
  box('wood', s * 4.5, 9, 4.5, 4, 7, 7)
  box('wood', s * 4.5, 4, 6, 3, 4, 3)
  box('wood', s * 4.5, 1, 2, 3, 2, 10)
  box('cream', s * 4.5, 1, -3.5, 3, 2, 1)
 }
 bone('tail', 0, 12, 7.5)
 within([0, 12, 7.5], {pitch: 38}, () => {
  box('wood', 0, 0, 5, 4, 4, 10)
  box('wood', 0, 0, 11, 3, 3, 3)
 })
}

const kangaroo = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'hop', length: .7, loop: true, travel: true},
  {key: 'deliver', length: 3.2, gesture: true, step: .05}, hit(), death(1.8)
 ],
 arms(p, pitch, roll = 0) {
  for (const s of sides) p.turn('arm_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  for (const s of sides) p.move('leg_' + side(s), 0, -.2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * hold(u, .3, .36, .52, .58), 3 * wave(u, .2))
  ears(p, 0, 6 * strike(u, .7, .05))
  kangaroo.arms(p, 4 * wave(u, .2))
  p.turn('tail', 2 * wave(u, .3))
 },
 hop(p, u) {
  const air = lift(u, .5)
  p.move('heart', 0, 4 * air)
  p.turn('heart', -6 * air)
  for (const s of sides) {
   p.turn('leg_' + side(s), 26 * air)
   p.move('leg_' + side(s), 0, .8 * air, 1.5 * wave(u))
  }
  p.turn('head', -8 * wave(u, .3))
  ears(p, -10 - 8 * wave(u, .35), 0)
  kangaroo.arms(p, -14 + 10 * wave(u, .3))
  p.turn('tail', -16 * wave(u, .35))
 },
 deliver(p, u) {
  const k = hold(u, .05, .18, .82, .95), reach = hold(u, .2, .32, .7, .82), out = hold(u, .3, .42, .62, .74)
  p.turn('head', -16 * reach + 10 * out, 0, 6 * out)
  p.turn('arm_right', 30 * reach + 50 * out)
  p.turn('arm_left', 8 * k)
  p.move('letter', 0, 4 * out, -4 * out)
  p.turn('letter', 20 * out)
  p.turn('heart', -4 * k)
  ears(p, 8 * out, 0)
  p.turn('tail', 4 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1 * k)
  p.turn('heart', -5 * k)
  p.turn('head', 10 * k, 8 * k)
  ears(p, -18 * k, 0)
  kangaroo.arms(p, 20 * k, 10 * k)
  p.turn('tail', 6 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .4) / .5)
  p.turn('heart', 0, 0, 84 * fall)
  // Heights measured on the exported model keep the lowest point on the floor as the body tips over.
  p.move('heart', 7 * fall, knots(u, [[0, 0], [.1, .7], [.2, 1.3], [.25, 1.6], [.3, .9], [.35, -.3], [.4, -1.8], [.45, -3.2], [.5, -4.3], [.55, -4.7], [1, -4.5]]))
  p.turn('head', 0, 0, -10 * rest)
  ears(p, 0, 14 * rest)
  kangaroo.arms(p, 20 * rest, 10 * rest)
  for (const s of sides) p.turn('leg_' + side(s), -14 * rest)
  p.turn('tail', 0, 14 * rest)
 }
}

export default {
 id: 'pouch_kangaroo',
 story: 'A kangaroo carries the express letters in its pouch and hops them across the quay in four bounds. It has never been asked to sign for anything.',
 role: 'Creature', health: 20, collision: {width: .8, height: 2.2}, yaw: .7, pitch: .18,
 egg: ['#845733', '#1f475e'], build, motion: kangaroo
}
