import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, knots, hit, death} from '../curves.mjs'

function build({bone, box, drum}) {
 bone('heart', 0, 5, 2, null)
 box('stone', 0, 5, 1, 11, 10, 14)
 box('stone', 0, 4.5, 10, 9, 8, 4)
 box('cream', 0, 4, -5.6, 9, 7, 1)
 box('navy', 0, 9.5, -5, 11, 3, 3)
 box('gold', 0, 9.2, -6.8, 2, 2, 1)
 bone('head', 0, 9, -5)
 box('stone', 0, 12.5, -7, 9, 8, 8)
 box('cream', 0, 11, -11.5, 5, 3, 2)
 box('ink', 0, 12.2, -12.6, 2, 1, 1)
 for (const s of sides) for (const e of sides) box('cream', s * 3.5, 11 + e * .6, -12, 3, 0, 1, {roll: s * e * 10})
 for (const s of sides) box('ink+glint:1', s * 2.4, 14, -11.2, 2, 2, 1)
 bone('buoy', 0, 16.5, -7, 'head')
 drum(['red', 'cream'], [0, 18.5, -7], 6, 4)
 box('gold', 0, 20.8, -7, 2, 1, 2)
 for (const s of sides) {
  bone('flipper_' + side(s), s * 5.5, 2, -3)
  box('stone', s * 7.5, 1, -2, 4, 1, 5, {yaw: -s * 20})
 }
 bone('tail', 0, 3, 12)
 box('stone', 0, 3, 13, 5, 4, 3)
 for (const s of sides) box('stone', s * 2.5, 1, 15.5, 4, 1, 5, {yaw: s * 20})
}

const seal = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'scoot', length: 1, loop: true, travel: true},
  {key: 'balance', length: 3.2, gesture: true, step: .05}, hit(), death(1.8)
 ],
 flippers(p, yaw, roll = 0) {
  for (const s of sides) p.turn('flipper_' + side(s), 0, s * yaw, s * roll)
 },
 idle(p, u) {
  p.turn('heart', .8 * wave(u))
  p.turn('head', 2 * wave(u, .1), 8 * hold(u, .3, .36, .5, .56) - 8 * hold(u, .66, .72, .84, .9))
  p.turn('buoy', 0, 0, 2 * wave(u, .2))
  seal.flippers(p, 4 * wave(u, .3))
  p.turn('tail', 4 * wave(u, .25))
 },
 scoot(p, u) {
  const surge = lift(u, .25)
  p.move('heart', 0, .6 * surge, -.8 * wave(u))
  p.turn('heart', -4 * surge)
  p.turn('head', 6 * surge, 0, 3 * wave(u, .25))
  p.turn('buoy', 0, 0, -4 * wave(u, .3))
  seal.flippers(p, 22 * wave(u, .1), -10 * surge)
  p.turn('tail', -10 * surge, 6 * wave(u, .2))
 },
 balance(p, u) {
  const k = hold(u, .05, .2, .8, .95), bob = strike(u, .36, .06) + strike(u, .56, .06)
  p.turn('head', 20 * k, 0, 4 * k * wave(u, .1, 2))
  p.move('buoy', 0, 3 * bob)
  p.turn('buoy', 0, 360 * smooth((u - .3) / .4), 6 * k * wave(u, .2, 3))
  seal.flippers(p, 30 * k * (.5 + .5 * wave(u, 0, 6)), -14 * k)
  p.turn('tail', -10 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 10 * k, 10 * k)
  p.turn('buoy', 0, 20 * k, 10 * k)
  p.turn('heart', 0, 0, 3 * k)
  seal.flippers(p, 0, -8 * k)
  p.turn('tail', 8 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.turn('head', 14 * fall, 12 * rest, 10 * rest)
  p.move('head', 0, 0, -.6 * fall)
  const roll = smooth((u - .1) / .35)
  p.move('buoy', -8.5 * roll, knots(u, [[0, 0], [.2, 1.2], [.42, .4], [.62, -11.5], [.7, -10.7], [.78, -11.5], [1, -11.5]]), -1 * roll)
  p.turn('buoy', 0, 0, 90 * smooth((u - .15) / .45))
  seal.flippers(p, 14 * rest, -6 * rest)
  p.turn('tail', -6 * rest)
 }
}

export default {
 id: 'buoy_seal',
 story: 'A seal balances the harbour buoy on its head while the airships moor. When the buoy is needed in the water, the seal goes with it.',
 role: 'Creature', health: 16, collision: {width: .9, height: 1.3}, yaw: .64, pitch: .22,
 egg: ['#8893a5', '#c93a35'], build, motion: seal
}
