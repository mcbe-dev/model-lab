import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death, birdWings, birdWalk, birdDeath} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 8, 1, null)
 box('ink', 0, 9.5, 1, 8, 9, 10)
 box('cream', 0, 9, -3.5, 7, 7, 2)
 box('cream', 0, 5.2, 1, 6, 1, 8)
 bone('tail', 0, 8, 6)
 box('ink', 0, 8, 7, 5, 2, 3)
 for (const s of sides) {
  bone('wing_' + side(s), s * 4, 13, -1)
  box('ink', s * 4.6, 10, 1.5, 2, 7, 8)
  box('slate', s * 4.8, 7.5, 4, 2, 2, 4)
 }
 bone('head', 0, 13.5, -2)
 box('ink', 0, 16.5, -2.5, 7, 6, 6)
 box('cream', 0, 16, -3, 8, 4, 5)
 for (const s of sides) box('ink+glint:1', s * 2.2, 17, -5.8, 2, 2, 1)
 box('slate', 0, 16, -6.2, 3, 3, 2)
 box('orange', 0, 16, -7.6, 3, 3, 1)
 box('red', 0, 15.5, -8.6, 2, 2, 1)
 box('navy', 0, 20, -2.5, 6, 1, 5)
 bone('vane', 0, 20.5, -2.5, 'head')
 box('gold', 0, 23, -2.5, 1, 5, 1)
 box('gold', 0, 25, -2.5, 1, 1, 8)
 box('gold', 0, 25, -6.5, 1, 3, 1)
 box('red', 0, 25.5, 1, 0, 3, 3)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 5.5, 1)
  box('orange', s * 2, 3, 1, 1, 5, 1)
  box('orange', s * 2, .5, 0, 3, 1, 4)
 }
}

const puffin = {
 clips: [
  {key: 'idle', length: 2.6, loop: true, step: .05}, {key: 'waddle', length: .6, loop: true, travel: true},
  {key: 'forecast', length: 3, gesture: true, step: .05}, hit(), death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const s of sides) p.move('leg_' + side(s), 0, -.15 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .1), 14 * hold(u, .2, .26, .44, .5) - 10 * hold(u, .6, .66, .8, .86))
  p.turn('vane', 0, 30 * wave(u, .2))
  p.turn('tail', 4 * wave(u, .2))
  birdWings(p, 2 * wave(u, .1))
 },
 waddle(p, u) {
  birdWalk(p, u, 26, 1)
  p.move('heart', 0, .3 * lift(u, .25, 2))
  p.turn('heart', 0, 4 * wave(u), 6 * wave(u, .25))
  p.turn('head', 0, -3 * wave(u), -4 * wave(u, .25))
  p.turn('vane', 0, 40 * wave(u, .3))
  birdWings(p, 6 + 4 * wave(u, .3, 2))
  p.turn('tail', 0, 8 * wave(u, .1))
 },
 forecast(p, u) {
  const k = hold(u, .05, .2, .8, .95), flap = hold(u, .55, .6, .74, .8)
  p.turn('head', 24 * k, 0, 6 * k * wave(u, .2, 2))
  p.turn('vane', 0, 720 * smooth((u - .15) / .55))
  p.turn('heart', 4 * k)
  birdWings(p, 6 * k + 30 * flap * (.5 + .5 * wave(u, 0, 8)))
  p.turn('tail', 8 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 6 * k)
  p.turn('head', 10 * k, -10 * k)
  p.turn('vane', 0, 90 * k)
  birdWings(p, 26 * k)
  p.turn('tail', -10 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  birdDeath(p, u, 4.4)
  p.turn('head', -24 * rest, 14 * rest)
  p.move('head', 0, -1 * rest, -.4 * rest)
  p.turn('vane', 0, 200 * smooth(u / .8))
  birdWings(p, 22 * rest)
  p.turn('tail', -8 * rest)
 }
}

export default {
 id: 'weather_puffin',
 story: 'A puffin wears a weather vane on its cap and reads the wind for the morning flights. It is right four days in five and loud on all five.',
 role: 'Creature', health: 8, collision: {width: .6, height: 1.2}, yaw: .72, pitch: .22,
 egg: ['#15111b', '#e48a34'], build, motion: puffin
}
