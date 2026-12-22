import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, range, hit, death, quad} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 6, 4, null)
 box('fur', 0, 6.5, 2, 9, 8, 12)
 box('fur', 0, 6.2, 8, 7, 7, 4)
 box('cream', 0, 3, 1, 7, 2, 11)
 box('leather', 0, 6.8, 2, 10, 9, 2)
 bone('pack', 0, 11, 4)
 box('cream+airmail+string:4+bolt:02', 0, 14, 5, 10, 8, 9)
 for (const s of sides) box('leather', s * 3, 14.1, 5, 2, 9, 10)
 box('gold', 0, 11, .2, 3, 2, 1)

 bone('head', 0, 8, -4)
 box('fur', 0, 9.5, -7.5, 8, 7, 7)
 box('fur', 0, 8, -12, 5, 4, 3)
 box('pink', 0, 9, -13.6, 2, 2, 1)
 for (const s of sides) {
  box('ink+glint:1', s * 2.8, 10.6, -11, 2, 3, 1)
  box('pink', s * 4, 7.5, -9.6, 1, 2, 2)
  for (const e of sides) box('cream', s * 4, 7.8 + e * .7, -12.6, 4, 0, 1, {roll: s * e * 10})
 }
 box('navy', 0, 15, -8, 7, 3, 6)
 box('gold', 0, 13.6, -8, 8, 1, 7)
 box('navy', 0, 16.8, -7.8, 8, 1, 7, {pitch: 6})
 box('bolt', 0, 15.2, -11.2, 1, 2, 1)
 box('ink', 0, 13.4, -12, 6, 1, 2, {pitch: 6})
 for (const s of sides) {
  bone('ear_' + side(s), s * 4, 13, -5, 'head')
  within([s * 7.4, 15.5, -5], {yaw: -s * 12}, () => {
   box('fur', 0, 0, 0, 8, 6, 2)
   box('fur', 0, 0, 0, 6, 8, 2)
   box('pink', 0, 0, -.8, 6, 4, 1)
   box('pink', 0, 0, -.8, 4, 6, 1)
  })
 }
 bone('letter', 0, 7, -13, 'head')
 box('cream+envelope:13', 0, 4.2, -14, 9, 6, 1, {pitch: -8})

 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.2, 3.5, z)
  box('fur', s * 3.4, 2.8, z, 3, 3, 4)
  box('pink', s * 3.4, .6, z - 1, 3, 1, 4)
 }
 const path = [[0, 5, 9.5, 0, 0], [0, 4, 14, 14, 24], [1, 4, 18, 48, 40], [4, 6, 21, 20, -20], [5, 9, 24.5, 4, -60]]
 path.forEach(([x, y, z], i) => {
  const next = path[i + 1] ?? [5, 9.5, 29]
  const step = next.slice(0, 3).map((v, k) => v - path[i][k]), length = Math.hypot(...step)
  bone('tail_' + i, x, y, z, i ? 'tail_' + (i - 1) : 'heart')
  within([x, y, z], {yaw: Math.atan2(step[0], step[2]) * 180 / Math.PI}, () =>
   box('pink', 0, step[1] / 2, Math.hypot(step[0], step[2]) / 2, i < 3 ? 2 : 1, i < 3 ? 2 : 1, Math.round(length) + 1, {pitch: -Math.asin(step[1] / length) * 180 / Math.PI}))
 })
}

const mouse = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, step: .05}, {key: 'scurry', length: .4, loop: true, travel: true},
  {key: 'present', length: 2.4, gesture: true, step: .05}, hit(), death(1.6)
 ],
 tail(p, u, yaw, pitch = 0) {
  for (const i of range(5)) p.turn('tail_' + i, pitch, yaw * wave(u, i * .12))
 },
 ears(p, yaw) {
  for (const s of sides) p.turn('ear_' + side(s), 0, s * yaw)
 },
 idle(p, u) {
  p.turn('head', 2 * wave(u, 0, 2) + 1.2 * hold(u, .5, .56, .74, .8) * wave(u, 0, 14), 7 * wave(u, .1))
  p.turn('letter', 3 * wave(u, .2, 2))
  mouse.ears(p, 12 * strike(u, .3, .06) + 12 * strike(u, .42, .06))
  mouse.tail(p, u, 9)
 },
 scurry(p, u) {
  p.move('heart', 0, .6 + .5 * breath(2 * u))
  p.turn('heart', 0, 4 * wave(u), 2 * wave(u, .25))
  p.turn('head', 3 * wave(u, .1), -5 * wave(u))
  for (const {bone, delay} of quad) {
   p.turn(bone, 26 * wave(u, delay))
   p.move(bone, 0, .5 + .5 * lift(u, delay))
  }
  mouse.ears(p, -14)
  mouse.tail(p, u, 10, 3)
 },
 present(p, u) {
  const k = hold(u, .05, .28, .72, .95)
  p.turn('heart', 30 * k)
  p.move('heart', 0, 1.4 * k, 2 * k)
  for (const {bone, e} of quad) {
   p.turn(bone, e > 0 ? 16 * k : -30 * k)
   if (e < 0) p.move(bone, 0, .6 * k, -.6 * k)
  }
  p.turn('head', -16 * k, 0, 5 * k * wave(u, 0, 3))
  p.turn('letter', 16 * k + 7 * k * wave(u, 0, 5))
  p.turn('tail_0', -26 * k)
  mouse.ears(p, 8 * k * wave(u, 0, 4))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1.5 * k, k)
  p.turn('head', 8 * k, 8 * k)
  mouse.ears(p, -20 * k)
  mouse.tail(p, u, 12)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -1.9 * fall)
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 2 * fall, 1.9 * fall, -e * 1.5 * fall)
   p.turn(bone, 0, -s * e * 24 * fall)
  }
  p.move('head', 0, -.6 * rest, -.8 * rest)
  p.turn('head', 0, 6 * rest, 4 * rest)
  p.turn('letter', 52 * rest)
  mouse.ears(p, -22 * rest)
  for (const i of [1, 2, 3]) p.turn('tail_' + i, [0, -4, -10, -12][i] * rest)
 }
}

export default {
 id: 'parcel_mouse',
 story: 'A mouse delivers the smallest parcels to the smallest doors. Return postage is one crumb of cheese.',
 role: 'Creature', health: 8, collision: {width: .7, height: .9}, yaw: .78, pitch: .24,
 egg: ['#dad3d1', '#ee9ca3'], build, motion: mouse
}
