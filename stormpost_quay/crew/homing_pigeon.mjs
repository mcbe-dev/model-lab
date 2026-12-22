import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 9, 1, null)
 box('slate', 0, 10, 1, 8, 8, 11)
 box('slate', 0, 14.4, 2, 6, 1, 8)
 box('moss', 0, 13, -4, 7, 5, 3)
 box('slate', 0, 8, -4, 6, 4, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 4, 13, -1)
  box('slate', s * 4.6, 10.5, 2, 2, 6, 10)
  box('navy', s * 4.8, 10, 4, 2, 2, 6)
  box('ink', s * 4.6, 9.5, 8, 2, 3, 3)
  // Two dark bars across the folded wing, the mark of a rock pigeon.
  for (const z of [1, 3.5]) box('ink', s * 4.7, 11, z, 2, 3, 1)
 }
 bone('tail', 0, 11, 6)
 within([0, 11, 6], {pitch: 10}, () => {
  box('slate', 0, 0, 3.5, 6, 1, 7)
  box('ink', 0, 0, 7.5, 6, 1, 1)
 })
 bone('head', 0, 14, -4)
 box('moss', 0, 15.5, -5, 5, 4, 4)
 box('slate', 0, 19, -6, 5, 5, 5)
 for (const s of sides) box('ink+glint:02', s * 2.6, 19.5, -6.5, 1, 2, 2)
 box('ink', 0, 18.5, -9.5, 2, 1, 2)
 box('cream', 0, 19.5, -9, 2, 1, 1)
 box('red', 0, 22, -6, 5, 1, 5)
 box('red', 0, 21.6, -9, 4, 1, 2)
 box('gold', 0, 22.6, -6, 3, 1, 3)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 6, 1)
  box('pink', s * 2, 3.5, 1, 1, 5, 1)
  box('pink', s * 2, .5, 0, 3, 1, 4)
  if (s > 0) {
   box('gold', s * 2, 4, 1, 2, 3, 2)
   box('red', s * 2, 5.8, 1, 2, 1, 2)
  }
 }
}

const pigeon = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, step: .05}, {key: 'walk', length: .6, loop: true, travel: true},
  {key: 'coo', length: 2.4, gesture: true, step: .05}, hit(), death(1.6)
 ],
 wings(p, roll, pitch = 0) {
  for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const s of sides) p.move('leg_' + side(s), 0, -.15 * wave(u, 0, 2))
  const glance = smooth((u - .15) / .04) - smooth((u - .45) / .04), back = smooth((u - .55) / .04) - smooth((u - .8) / .04)
  p.turn('head', 3 * strike(u, .5, .05), 28 * glance - 22 * back)
  p.turn('tail', 3 * wave(u, .2))
  pigeon.wings(p, 1.5 * wave(u, .1))
 },
 walk(p, u) {
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 28 * wave(u, delay))
   p.move('leg_' + side(s), 0, 1.2 * lift(u, delay))
  }
  p.move('heart', 0, .3 * lift(u, .25, 2))
  p.turn('heart', 0, 3 * wave(u), 3 * wave(u, .25))
  p.move('head', 0, .3 * wave(u, .35, 2), -1.2 * wave(u, .1, 2))
  p.turn('tail', 4 * wave(u, .2, 2))
  pigeon.wings(p, 2 * wave(u, .3, 2))
 },
 coo(p, u) {
  const k = hold(u, .06, .2, .78, .94), bow = strike(u, .34, .06) + strike(u, .52, .06) + strike(u, .7, .06)
  p.turn('heart', 7 * k)
  p.move('heart', 0, .6 * k)
  for (const s of sides) p.turn('leg_' + side(s), -7 * k)
  p.turn('head', -10 * k - 16 * bow)
  p.move('head', 0, .4 * k, .8 * k)
  p.turn('tail', -14 * k)
  pigeon.wings(p, 10 * k, -4 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 6 * k)
  p.turn('head', 10 * k, -10 * k)
  pigeon.wings(p, 26 * k)
  p.turn('tail', -10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -5.6 * fall)
  for (const s of sides) {
   p.turn('leg_' + side(s), 0, 0, s * 80 * fall)
   p.move('leg_' + side(s), s * 2 * smooth(u / .3), 2.2 * fall)
  }
  p.turn('head', -30 * rest, 14 * rest)
  p.move('head', 0, -1.4 * rest, -.6 * rest)
  pigeon.wings(p, 22 * rest)
  p.turn('tail', -10 * rest)
 }
}

export default {
 id: 'homing_pigeon',
 story: 'A pigeon flies the same route between two islands every day. It brings the reply back in a brass tube on its ankle.',
 role: 'Creature', health: 8, collision: {width: .6, height: .9}, yaw: .78, pitch: .24,
 egg: ['#6e7789', '#467d36'], build, motion: pigeon
}
