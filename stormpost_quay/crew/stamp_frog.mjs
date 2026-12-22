import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad} from '../curves.mjs'

function build({bone, box}) {
 bone('heart', 0, 5, 1, null)
 box('moss', 0, 5.5, 1, 12, 7, 12)
 box('cream', 0, 2.5, 0, 10, 1, 10)
 box('cream+airmail:4+bolt:4:2', 0, 9.3, 2, 8, 1, 8)
 box('leather', 0, 6, -2.5, 13, 2, 2)
 bone('head', 0, 8, -4)
 box('moss', 0, 10, -7, 12, 4, 6)
 for (const s of sides) {
  box('moss', s * 4, 12.5, -6.5, 4, 3, 4)
  box('ink+glint:1', s * 4, 13, -8.6, 2, 2, 1)
 }
 box('navy', 0, 13, -5, 4, 2, 4)
 box('gold', 0, 13, -7.1, 2, 1, 1)
 bone('jaw', 0, 8, -4, 'head')
 box('cream', 0, 7.5, -7.5, 11, 2, 6)
 box('pink', 0, 8.3, -8, 8, 1, 4)
 bone('tongue', 0, 8, -6, 'jaw')
 box('pink', 0, 8, -8, 2, 1, 4)
 box('pink', 0, 8, -10.5, 3, 1, 1)
 for (const s of sides) {
  bone('leg_front_' + side(s), s * 4.5, 4, -4)
  box('moss', s * 5, 2.5, -5, 3, 4, 3)
  box('moss', s * 5.5, .5, -6.5, 4, 1, 4)
  bone('leg_rear_' + side(s), s * 6, 5, 4)
  box('moss', s * 7, 3.5, 4.5, 3, 4, 7)
  box('moss', s * 7.5, .5, 1.5, 4, 1, 6)
 }
}

const frog = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'snap', length: 2, gesture: true, step: .05}, hit(), death(1.6)
 ],
 idle(p, u) {
  const gulp = strike(u, .2, .05) + strike(u, .4, .05) + strike(u, .6, .05)
  p.move('jaw', 0, -.5 * gulp)
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 6 * hold(u, .66, .7, .86, .9))
 },
 hop(p, u) {
  const air = lift(u)
  p.move('heart', 0, 3.4 * air)
  p.turn('heart', 7 * wave(u, .25))
  for (const {bone, e} of quad) {
   p.turn(bone, (e > 0 ? 14 : 16) * wave(u))
   if (e < 0) p.move(bone, 0, .6 * air, .8 * air)
  }
  p.turn('head', -4 * wave(u, .3))
 },
 snap(p, u) {
  const k = hold(u, .1, .3, .66, .82), out = hold(u, .42, .48, .54, .62)
  p.turn('head', 10 * k)
  p.turn('jaw', -20 * out - 4 * k)
  p.move('tongue', 0, 0, -7 * out)
  p.turn('tongue', 6 * out)
  p.move('heart', 0, .5 * k)
  for (const {bone, e} of quad) {
   p.move(bone, 0, -.5 * k)
   if (e > 0) p.turn(bone, -6 * k)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1.4 * k, .8 * k)
  p.turn('heart', 6 * k)
  p.turn('head', 6 * k, 0, 6 * k)
  p.turn('jaw', -10 * k)
  for (const {bone, e} of quad) p.turn(bone, (e > 0 ? -10 : 14) * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -2 * fall)
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 2.4 * fall, 2 * fall, -e * 1.5 * fall)
   p.turn(bone, 0, -s * e * 24 * fall)
  }
  p.turn('jaw', -12 * rest)
  p.move('tongue', 0, -.6 * rest, -2.4 * rest)
  p.turn('tongue', -10 * rest)
  p.turn('head', -4 * rest, 0, 6 * rest)
 }
}

export default {
 id: 'stamp_frog',
 story: 'A frog licks every stamp at the counter. It keeps one on its back for luck, and the glue has never run out.',
 role: 'Creature', health: 10, collision: {width: .8, height: .8}, yaw: .7, pitch: .32,
 egg: ['#67983a', '#ece0cb'], build, motion: frog
}
