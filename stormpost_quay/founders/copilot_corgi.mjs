import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad} from '../curves.mjs'

function build({bone, box, within, goggle}) {
 bone('heart', 0, 11, 2, null)
 box('orange', 0, 12, 4, 13, 11, 20)
 box('cream', 0, 7, 2, 4, 4, 18)
 box('cream', 0, 13.5, -8, 12, 9, 6)
 box('cream', 0, 8, -8.5, 4, 5, 6)
 box('navy+bolt:02', 0, 13, 1, 15, 9, 13)
 box('navy', 0, 18, 1, 11, 2, 13)
 box('gold', 0, 13.2, -4.5, 16, 10, 2)
 box('gold', 0, 13.2, 6.5, 16, 10, 2)
 box('cream', 0, 8, 1, 16, 2, 13)
 box('knit', 0, 17, -9, 14, 5, 10)
 box('knit', 0, 15, -14, 6, 5, 3)
 bone('scarf', 0, 14, -14)
 box('knit', 0, 10.5, -14.4, 4, 8, 2)
 box('cream', 0, 6.2, -14.4, 4, 1, 2)

 bone('head', 0, 19, -9)
 box('leather', 0, 26, -11, 15, 12, 12)
 box('leather', 0, 32.4, -10.5, 11, 2, 10)
 box('orange+blaze:1', 0, 24.5, -17, 13, 10, 3)
 box('cream', 0, 21, -20.5, 8, 5, 6)
 box('ink', 0, 23.6, -23, 4, 2, 2)
 for (const s of sides) {
  box('cream', s * 5.5, 20.5, -16.5, 4, 5, 5)
  box('ink+glint:1', s * 4.4, 25.3, -18.4, 2, 3, 1)
  box('leather', s * 8, 21.5, -11, 2, 11, 9)
  box('leather', s * 8.4, 15.8, -11.5, 2, 3, 5)
  box('gold', s * 9, 19, -11, 2, 4, 4)
  goggle([s * 4.1, 31.5, -16.6], {pitch: 18, yaw: -s * 8}, 6, 1)
 }
 box('leather', 0, 31.5, -16, 14, 3, 2)
 for (const s of sides) {
  bone('ear_' + side(s), s * 6, 32, -8, 'head')
  within([s * 6.5, 32, -8], {roll: -s * 14}, () => {
   // The ear thins toward its tip, so the steps never share a face and need no inflation.
   box('orange', 0, 2.5, 0, 8, 6, 3)
   box('orange', 0, 6.5, .5, 6, 3, 2)
   box('orange', 0, 8.8, 1, 3, 2, 1)
   box('pink', 0, 3, -1.6, 5, 5, 1)
   box('pink', 0, 6.4, -.9, 3, 2, 1)
  })
 }
 bone('jaw', 0, 18.6, -17, 'head')
 box('cream', 0, 17.6, -19.5, 6, 2, 5)
 bone('tongue', 0, 18.6, -20, 'jaw')
 box('pink', 0, 18.8, -22, 4, 1, 4)
 box('pink', 0, 16.8, -24, 4, 4, 1)

 for (const s of sides) for (const [name, z] of [['front', -7], ['rear', 11]]) {
  bone('leg_' + name + '_' + side(s), s * 4.2, 9, z)
  box(name === 'rear' ? 'orange' : 'cream', s * 4.4, 7, z, 5, 7, 6)
  box('cream', s * 4.4, 3.5, z, 4, 4, 5)
  box('cream+toes:1', s * 4.4, 1.5, z - .8, 5, 3, 7)
 }
 bone('tail', 0, 15, 13)
 box('orange', 0, 16.5, 15, 5, 5, 4, {pitch: -20})
 box('cream', 0, 18, 17, 4, 4, 3, {pitch: -20})
}

const corgi = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, step: .05}, {key: 'run', length: .6, loop: true, travel: true},
  {key: 'play', length: 2.4, gesture: true, step: .05}, hit(), death(1.8)
 ],
 ears(p, pitch, roll) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, -s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 4))
  for (const {bone} of quad) p.move(bone, 0, -.25 * wave(u, 0, 4))
  p.turn('head', 1.5 * wave(u, .1), 5 * wave(u, .2), 4 * wave(u, .3))
  p.turn('jaw', -4 - 3 * wave(u, 0, 4))
  p.turn('tongue', 4 * wave(u, .1, 4))
  corgi.ears(p, 4 * strike(u, .3, .06) - 5 * strike(u, .72, .06), 5 * strike(u, .7, .06))
  p.turn('tail', 0, 26 * wave(u, 0, 6))
  p.turn('scarf', 3 * wave(u, .2))
 },
 run(p, u) {
  p.move('heart', 0, 1 + .8 * lift(u, .25))
  p.turn('heart', 3 * wave(u, .1))
  for (const {bone, e} of quad) {
   const delay = e > 0 ? .05 : .5
   p.turn(bone, 26 * wave(u, delay))
   p.move(bone, 0, .2 + (e > 0 ? 1.1 : 2.4) * lift(u, delay))
  }
  p.turn('head', -5 * wave(u, .15))
  p.turn('jaw', -8)
  corgi.ears(p, -10 + 10 * wave(u, .3), 0)
  p.turn('tongue', 12 * wave(u, .3))
  p.turn('scarf', 10 + 8 * wave(u, .2))
  p.turn('tail', 0, 18 * wave(u))
 },
 play(p, u) {
  const k = hold(u, .04, .2, .72, .94), bark = strike(u, .34, .07) + strike(u, .52, .07)
  p.move('heart', 0, -.4 * k)
  p.turn('heart', -8 * k)
  for (const {bone, e} of quad) {
   p.turn(bone, 8 * k + (e > 0 ? 28 * k : 0))
   p.move(bone, 0, e > 0 ? 1.5 * k : -.8 * k, e > 0 ? -2.8 * k : 0)
  }
  p.turn('head', 16 * k + 7 * bark)
  p.turn('jaw', -5 * k - 16 * bark)
  corgi.ears(p, 7 * k * wave(u, 0, 5), 0)
  p.turn('tail', 0, 34 * k * wave(u, 0, 9))
  p.turn('scarf', 10 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 5 * k, -8 * k)
  corgi.ears(p, -24 * k, 10 * k)
  p.turn('heart', 0, 0, 3 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -4.4 * fall + .6 * strike(u, .56, .08))
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 4 * fall, 4.4 * fall, e > 0 ? -5 * fall : 3 * fall)
   p.turn(bone, 0, -s * 8 * fall)
  }
  p.move('head', 0, 0, -1.6 * rest)
  p.turn('head', -4 * rest, 0, 4 * rest)
  p.turn('jaw', -3 * rest)
  corgi.ears(p, -20 * rest, 16 * rest)
  p.turn('scarf', 46 * fall)
  p.turn('tongue', 10 * rest)
  p.turn('tail', -24 * rest)
 }
}

export default {
 id: 'copilot_corgi',
 story: 'A corgi keeps the second seat warm on every flight. It has logged nine hundred hours and slept through most of them.',
 role: 'Creature', health: 20, collision: {width: 1, height: 1.7}, yaw: .66, pitch: .2,
 egg: ['#e48a34', '#ece0cb'], build, motion: corgi
}
