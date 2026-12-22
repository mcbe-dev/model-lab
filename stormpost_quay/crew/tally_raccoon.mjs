import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad, trot, rear, ears, slump} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 9, 3, null)
 box('slate', 0, 10, 3, 11, 9, 16)
 box('cream', 0, 5.5, 2, 8, 1, 12)
 // The vest wraps the body top and sides, clear of its faces, so the body keeps its size.
 box('navy', 0, 10, -.5, 12, 10, 7)
 box('gold', 0, 9.5, -4.2, 1, 4, 1)
 box('cream', 0, 12.5, -4.2, 4, 2, 1)
 bone('head', 0, 13, -5)
 box('slate', 0, 15, -9, 10, 8, 8)
 box('ink', 0, 16, -13.2, 10, 3, 1)
 box('cream', 0, 18, -13.2, 8, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2.5, 16, -13.9, 2, 2, 1)
 for (const s of sides) box('fur', s * 5.4, 13, -11, 2, 3, 3)
 box('cream', 0, 13.5, -15, 5, 3, 4)
 box('ink', 0, 14.6, -17.4, 2, 1, 1)
 box('moss', 0, 19.6, -9.5, 11, 1, 8)
 box('moss', 0, 19.4, -14.5, 9, 1, 3, {pitch: 12})
 box('bill', 5.6, 18, -7.5, 1, 1, 6, {pitch: -10})
 box('pink', 5.6, 18.5, -4.5, 1, 1, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4, 19, -7, 'head')
  box('slate', s * 4, 21, -7, 3, 3, 2)
  box('ink', s * 4, 21, -8.2, 1, 2, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 8.5]]) {
  bone('leg_' + name + '_' + side(s), s * 3.8, 6, z)
  box('slate', s * 3.8, 4, z, 4, 5, 4)
  box('ink', s * 3.8, 1, z - .5, 4, 2, 5)
 }
 bone('tail_0', 0, 12, 11)
 within([0, 12, 11], {pitch: 22}, () => {
  box('slate', 0, 0, 3, 5, 5, 6)
  box('ink', 0, 0, 7, 5, 5, 2)
 })
 bone('tail_1', 0, 15.4, 18.6, 'tail_0')
 within([0, 15.4, 18.6], {pitch: 34}, () => {
  box('slate', 0, 0, 1.5, 4, 4, 3)
  box('ink', 0, 0, 4, 4, 4, 2)
  box('slate', 0, 0, 6.5, 3, 3, 3)
 })
}

const raccoon = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'walk', length: .8, loop: true, travel: true},
  {key: 'tally', length: 3.2, gesture: true, step: .05}, hit(), death(1.8)
 ],
 tail(p, u, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw * wave(u))
  p.turn('tail_1', pitch * .6, yaw * 1.3 * wave(u, .15))
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u, .2))
  ears(p, 6 * strike(u, .4, .05), 0)
  raccoon.tail(p, u, 7)
 },
 walk(p, u) {
  p.move('heart', 0, .3 * lift(u, .25, 2))
  p.turn('heart', 0, 2 * wave(u), 1.5 * wave(u, .25))
  trot(p, u, 24, 1.2)
  p.turn('head', -2 * wave(u, .1, 2), 3 * wave(u))
  raccoon.tail(p, u, 10, 3 * wave(u, .2, 2))
 },
 tally(p, u) {
  const k = hold(u, .06, .22, .78, .94), rub = hold(u, .26, .32, .7, .76)
  rear(p, 38 * k, [-7.5, 6])
  for (const {bone, s, e} of quad) {
   if (e > 0) {
    p.turn(bone, -2 * k + 14 * rub * wave(u, s > 0 ? 0 : .5, 6), s * -10 * k)
    p.move(bone, 0, 0, -1.2 * k)
   } else p.turn(bone, -38 * k)
  }
  p.turn('head', -30 * k + 8 * rub * strike(u, .5, .1))
  ears(p, 8 * k, 0)
  p.turn('tail_0', -30 * k)
  p.turn('tail_1', -8 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -8 * k)
  ears(p, -18 * k, 0)
  p.turn('heart', 0, 0, 3 * k)
  raccoon.tail(p, u, 10, 14 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 4.4, 5.5, 2)
  p.move('head', 0, -.4 * rest, -.6 * rest)
  p.turn('head', -6 * rest, 10 * rest, 6 * rest)
  ears(p, -14 * rest, 0)
  p.turn('tail_0', -18 * rest, 14 * rest)
  p.turn('tail_1', -20 * rest, 10 * rest)
 }
}

export default {
 id: 'tally_raccoon',
 story: 'A raccoon counts every parcel twice and the stamps three times. It washes its paws before it signs anything.',
 role: 'Creature', health: 14, collision: {width: .8, height: 1.3}, yaw: .68, pitch: .22,
 egg: ['#6e7789', '#15111b'], build, motion: raccoon
}
