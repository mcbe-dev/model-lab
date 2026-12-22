import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, fall, hold, strike, hit, death} from '../curves.mjs'

function build({bone, box}) {
 bone('heart', 0, 8, 2, null)
 box('navy', 0, 7, 3, 10, 3, 16)
 box('red+bolt:02', 0, 14.5, 4, 12, 12, 12)
 box('window', 0, 15, -2.5, 11, 10, 2)
 box('guard', 0, 21.5, 4, 13, 2, 13)
 box('gold', 0, 23, 2, 3, 1, 3)
 box('cream+airmail:0123', 0, 14, 11.5, 9, 7, 2)
 for (const s of sides) {
  box('plate', s * 6.5, 14, 6, 1, 7, 6)
  box('slate', s * 4, 7, -5.5, 2, 3, 5)
 }
 box('gold', 0, 9.5, -6.5, 8, 2, 2)
 bone('wheel_front', 0, 5.2, -9.5)
 box('stripes', 0, 5.2, -9.5, 9, 10, 3)
 box('stripes', 0, 5.2, -9.5, 9, 3, 10)
 box('ink', 0, 5.2, -9.5, 9, 7, 7, {pitch: 45})
 for (const s of sides) box('gold', s * 5, 5.2, -9.5, 1, 3, 3)
 for (const s of sides) {
  bone('wheel_rear_' + side(s), s * 6.5, 4, 8)
  box('slate', s * 6.5, 4, 8, 3, 8, 3)
  box('slate', s * 6.5, 4, 8, 3, 3, 8)
  box('ink', s * 6.5, 4, 8, 3, 6, 6, {pitch: 45})
  box('gold', s * 8.2, 4, 8, 1, 3, 3)
 }
}

const trikeRear = sides.map(s => 'wheel_rear_' + side(s))
const trike = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'frank', length: 2.4, gesture: true}, hit(), death(2)
 ],
 wheels(p, turns) {
  p.turn('wheel_front', -360 * turns)
  for (const name of trikeRear) p.turn(name, -360 * turns)
 },
 idle(p, u) {
  p.turn('heart', 0, 0, .6 * wave(u, 0, 2))
  p.turn('wheel_front', -8 * wave(u))
 },
 roll(p, u) {
  trike.wheels(p, u)
  p.turn('heart', .5 * wave(u, 0, 4))
 },
 frank(p, u) {
  // Rears up on the rear wheels, then slams the inked drum down twice.
  const raise = hold(u, .06, .24, .3, .38) + hold(u, .44, .56, .62, .7)
  const slam = strike(u, .36, .05) + strike(u, .68, .05)
  p.turn('heart', 14 * raise - 2 * slam)
  p.turn('wheel_front', -360 * smooth((u - .1) / .7))
  p.land(1, /wheel_/)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 5 * k, 0, 4 * k)
  p.move('heart', 0, 0, 2 * k)
  trike.wheels(p, .08 * k)
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), tip = fall((u - .2) / .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * tip - 4 * strike(u, .6, .07))
  trike.wheels(p, -.12 * smooth(u / .6))
  p.land()
 }
}

export default {
 id: 'franking_trike',
 story: 'A franking machine on three wheels. It rolls down the sorting line on its own inked drum and stamps every letter it passes over.',
 role: 'Creature', health: 30, collision: {width: 1, height: 1.4}, yaw: .74, pitch: .22,
 egg: ['#1f475e', '#ece0cb'], build, motion: trike
}
