import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, knots, hit, death, birdWings, birdWalk, birdDeath} from '../curves.mjs'

function build({bone, box}) {
 bone('heart', 0, 12, 2, null)
 box('fur', 0, 13, 3, 10, 9, 15)
 box('fur', 0, 15, 11.5, 7, 4, 4)
 box('cream', 0, 8.8, 3, 8, 1, 12)
 bone('satchel', 0, 17, 3)
 for (const s of sides) box('red+bolt:02', s * 6, 13.5, 3, 2, 6, 7)
 box('leather', 0, 17.8, 3, 11, 1, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 5, 16, -2)
  box('fur', s * 5.6, 14.5, 4, 2, 5, 12)
  box('slate', s * 5.6, 15, 10.5, 2, 4, 3)
 }
 bone('neck', 0, 16, -3)
 box('fur', 0, 21, -4, 4, 10, 4)
 box('red', 0, 18.5, -4, 5, 2, 5)
 bone('head', 0, 26, -4, 'neck')
 box('fur', 0, 28, -5, 5, 5, 6)
 box('bill', 0, 27.5, -9.5, 3, 2, 3)
 box('bill', 0, 28.8, -8.4, 2, 1, 1)
 for (const s of sides) box('ink+glint:02', s * 2.6, 29, -6, 1, 2, 2)
 box('navy', 0, 30.6, -5, 6, 2, 6)
 box('navy', 0, 30, -8.5, 4, 1, 2)
 box('gold', 0, 31, -8.2, 2, 1, 1)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2.5, 9, 3)
  box('bill', s * 2.5, 5, 3, 2, 8, 2)
  box('bill', s * 2.5, .5, 1.5, 4, 1, 5)
 }
}

const goose = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'walk', length: .7, loop: true, travel: true},
  {key: 'honk', length: 2.6, gesture: true, step: .05}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const s of sides) p.move('leg_' + side(s), 0, -.2 * wave(u, 0, 2))
  p.turn('neck', 3 * wave(u, .1), 6 * wave(u, .2))
  p.turn('head', -3 * wave(u, .15), 10 * hold(u, .4, .45, .6, .66))
  p.turn('satchel', 0, 0, 1.5 * wave(u, .3, 2))
  birdWings(p, 1.5 * wave(u, .1))
 },
 walk(p, u) {
  birdWalk(p, u, 26, 1.4)
  p.move('heart', 0, .4 * lift(u, .25, 2))
  p.turn('heart', 0, 4 * wave(u), 4 * wave(u, .25))
  p.turn('neck', 4 * wave(u, .1, 2))
  p.move('neck', 0, 0, -.8 * wave(u, .1, 2))
  p.turn('head', -4 * wave(u, .1, 2))
  p.turn('satchel', 0, 0, -4 * wave(u, .2))
  birdWings(p, 3 * wave(u, .3, 2))
 },
 honk(p, u) {
  const k = hold(u, .05, .22, .78, .94), honk = strike(u, .36, .05) + strike(u, .52, .05) + strike(u, .68, .05)
  p.turn('neck', 28 * k)
  p.move('neck', 0, -.6 * k, -1.4 * k)
  p.turn('head', -24 * k - 8 * honk)
  p.turn('heart', 6 * k)
  birdWings(p, 34 * k + 10 * honk, -6 * k)
  p.turn('satchel', 0, 0, 3 * honk)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 5 * k)
  p.turn('neck', -14 * k, -10 * k)
  p.turn('head', 10 * k)
  birdWings(p, 24 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  birdDeath(p, u, 0, 3.2)
  p.move('heart', 0, knots(u, [[0, 0], [.1, -.2], [.15, -.6], [.25, -1.2], [.3, -2.5], [.35, -4.1], [.4, -5.8], [.45, -7.2], [.5, -8], [1, -8]]))
  p.move('satchel', 0, 3 * smooth(u / .55))
  p.turn('neck', -50 * rest, 20 * rest)
  p.move('neck', 0, -2 * rest, -1 * rest)
  p.turn('head', 20 * rest, 0, 10 * rest)
  birdWings(p, 20 * rest)
  p.turn('satchel', 0, 0, 6 * rest)
 }
}

export default {
 id: 'courier_goose',
 story: 'A goose runs the parcel counter and lets nobody past without a stamp. The other couriers queue very politely.',
 role: 'Creature', health: 14, collision: {width: .7, height: 2}, yaw: .72, pitch: .2,
 egg: ['#f8f5f0', '#f2b22a'], build, motion: goose
}
