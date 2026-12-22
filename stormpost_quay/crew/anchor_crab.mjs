import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, range, hit, death} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 8, 0, null)
 box('red', 0, 9, 0, 16, 6, 12)
 box('red', 0, 12.5, 0, 12, 1, 9)
 for (const s of sides) box('red', s * 4.5, 13.4, -2.5, 2, 1, 2)
 box('red', 0, 11.5, -6.4, 10, 2, 1)
 box('cream', 0, 6, 0, 13, 1, 10)
 box('navy', 0, 13, 1, 6, 1, 5)
 box('gold', 0, 13.5, 1, 4, 1, 3)
 bone('eyes', 0, 12, -5)
 for (const s of sides) {
  box('red', s * 2.5, 14, -5, 1, 4, 1)
  box('ink+glint:1', s * 2.5, 16.5, -5.2, 2, 2, 2)
 }
 for (const s of sides) for (const [i, z] of [-3, 1, 5].entries()) {
  bone('leg_' + i + '_' + side(s), s * 7, 8, z)
  within([s * 7, 8, z], {roll: -s * 30, yaw: s * (i - 1) * 14}, () => box('red', s * 3, 0, 0, 7, 2, 2))
  box('red', s * 12.6 , 3.5, z + (i - 1) * 1.4, 2, 7, 2)
  box('ink', s * 12.6, .5, z + (i - 1) * 1.4, 2, 1, 2)
 }
 for (const s of sides) {
  const big = s > 0
  bone('claw_' + side(s), s * 6, 9, -5)
  box('red', s * 7.5, 9, -8, 2, 2, 5)
  box('red', s * 8, 9.5, -12, big ? 5 : 4, big ? 5 : 4, 4)
  box('cream', s * 8, 9.5, -14.6, big ? 4 : 3, 1, 1)
  if (big) {
   box('gold', 8, 15, -12, 2, 8, 2)
   box('gold', 8, 20, -12, 4, 2, 2)
   box('gold', 8, 17, -12, 6, 1, 2)
   box('gold', 8, 11, -12, 8, 2, 2)
   for (const e of sides) box('gold', 8 + e * 4, 12.5, -12, 2, 3, 2)
  }
 }
}

const legs = sides.flatMap(s => range(3).map(i => ({bone: 'leg_' + i + '_' + side(s), s, i, delay: (i + (s > 0)) % 2 ? .5 : 0})))
const crab = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'scuttle', length: .6, loop: true, travel: true},
  {key: 'heave', length: 2.8, gesture: true, step: .05}, hit(), death(1.8)
 ],
 claws(p, big, small) {
  p.turn('claw_left', ...big)
  p.turn('claw_right', ...small)
 },
 plant(p, y) {
  p.move('heart', 0, y)
  for (const {bone} of legs) p.move(bone, 0, -y)
 },
 idle(p, u) {
  crab.plant(p, .3 * wave(u))
  p.turn('eyes', 3 * wave(u, .2, 2), 8 * wave(u, .1))
  crab.claws(p, [4 * wave(u, .1), 0, 0], [0, -6 * strike(u, .4, .06) - 6 * strike(u, .5, .06), 0])
 },
 scuttle(p, u) {
  p.move('heart', 0, .5)
  for (const {bone, s, delay} of legs) {
   p.turn(bone, 18 * wave(u, delay), 0, s * 10 * lift(u, delay))
   p.move(bone, 0, -.5 + .7 * lift(u, delay))
  }
  p.turn('eyes', 4 * wave(u, .2, 2))
  crab.claws(p, [6 * wave(u, .25), 0, 0], [-6 * wave(u, .25), 0, 0])
 },
 heave(p, u) {
  const k = hold(u, .08, .3, .62, .86), slam = strike(u, .64, .05)
  crab.plant(p, 1.2 * k - .6 * slam)
  crab.claws(p, [32 * k - 34 * slam, 0, -10 * k], [10 * k, 0, 8 * k * wave(u, 0, 3)])
  p.turn('eyes', -8 * k + 10 * slam, 0, 6 * k * wave(u, .1, 2))
  p.turn('heart', -3 * slam)
 },
 hit(p, u) {
  const k = breath(u)
  crab.plant(p, .6 * k)
  p.move('heart', 0, 0, 1.2 * k)
  for (const {bone} of legs) p.move(bone, 0, 0, -1.2 * k)
  p.turn('eyes', -16 * k)
  crab.claws(p, [16 * k, 0, -8 * k], [16 * k, 0, 8 * k])
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -5.4 * fall)
  for (const {bone, s} of legs) {
   p.move(bone, s * 3 * fall, 6 * fall)
   p.turn(bone, 0, 0, -s * 6 * fall)
  }
  p.turn('eyes', -30 * rest, 0, 10 * rest)
  crab.claws(p, [-6 * rest, 10 * rest, 0], [-4 * rest, -10 * rest, 0])
 }
}

export default {
 id: 'anchor_crab',
 story: 'A crab guards the spare anchor of the quay. It drops it on any airship that tries to leave without signing out.',
 role: 'Creature', health: 18, collision: {width: 1.4, height: 1}, yaw: .6, pitch: .3,
 egg: ['#b82e2e', '#eeb02e'], build, motion: crab
}
