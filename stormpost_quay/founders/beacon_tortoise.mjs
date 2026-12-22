import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad, trot} from '../curves.mjs'

const {sin, PI, min} = Math

function build({bone, box, within, drum}) {
 const slab = (paint, y, W, h, D, cut) => {
  box(paint, 0, y, 2, W, h, D - cut)
  box(paint, 0, y, 2, W - cut, h, D)
 }
 bone('heart', 0, 15, 2, null)
 slab('pleat', 10.5, 28, 5, 34, 8)
 slab('gold', 14, 38, 3, 44, 10)
 slab('navy', 18, 36, 6, 42, 10)
 slab('navy', 23, 31, 5, 36, 10)
 slab('navy', 27, 25, 4, 29, 9)
 for (const s of sides) {
  box('red+bolt:02', s * 17.6, 18.6, 2, 3, 9, 13)
  for (const z of [-11, 15]) box('navy', s * 16.6, 19, z, 4, 6, 8)
  box('leather', s * 14.6, 23, -8, 4, 7, 3)
  box('leather', s * 14.6, 23, 12, 4, 7, 3)
 }
 box('navy', 0, 19, 22, 13, 7, 4)
 box('navy', 0, 23.5, 18.5, 11, 6, 4)

 bone('tower', 0, 28, 3)
 drum('gold', [0, 30, 3], 20, 3)
 for (const [i, W] of [18, 17, 16, 15].entries()) drum(i % 2 ? 'cream' : 'red', [0, 34 + i * 5, 3], W, 5)
 box('ink', 0, 34.5, -6.2, 6, 7, 1)
 box('timber', 0, 34, -6.6, 4, 6, 1)
 box('ink', 0, 44.5, -5.2, 4, 5, 1)
 box('glow', 0, 44.5, -5.6, 2, 3, 1)
 drum('navy', [0, 52.5, 3], 21, 2)
 for (let i = 0; i < 8; i++) within([0, 55, 3], {yaw: i * 45}, () => {
  box('gold', 0, 0, -9.4, 1, 4, 1)
  box('ink', 0, 1.5, -9.2, 7, 1, 1)
 })
 for (let i = 0; i < 4; i++) within([0, 59, 3], {yaw: 45 + i * 90}, () => box('ink', 0, 0, -7.2, 2, 11, 2))
 drum('red', [0, 65.5, 3], 19, 3)
 drum('red', [0, 68.5, 3], 14, 3)
 drum('red', [0, 71, 3], 8, 2)
 box('gold', 0, 73.5, 3, 3, 4, 3)
 bone('lamp', 0, 58, 3, 'tower')
 box('gold', 0, 54.5, 3, 8, 2, 8)
 box('glow', 0, 59, 3, 8, 8, 8)
 for (const s of sides) box('gold', s * 4.2, 59, 3, 1, 8, 7)

 bone('neck', 0, 15, -18)
 box('cream', 0, 15, -22, 10, 9, 10, {pitch: 14})
 box('knit', 0, 16.4, -23, 13, 5, 8, {pitch: 18})
 box('knit', 5, 12, -27.5, 4, 8, 2, {roll: 6})
 bone('head', 0, 19, -26, 'neck')
 box('cream', 0, 21, -31, 13, 11, 12)
 box('cream', 0, 19, -38, 11, 7, 4)
 box('leather', 0, 16.4, -39, 10, 1, 3)
 for (const s of sides) {
  box('ink+eyes:02:0,2,3,1', s * 6.4, 22.5, -33.5, 1, 5, 4)
  box('ink', s * 2.4, 21, -40, 1, 1, 1)
 }
 box('gold', 0, 26.5, -30, 19, 2, 20, {pitch: 6})
 box('gold', 0, 29.5, -29.5, 13, 5, 13)
 box('gold', 0, 32.4, -29.5, 9, 2, 9)
 box('red', 0, 27.9, -29.5, 14, 2, 14)
 box('navy+bolt:1:0', 0, 30.4, -36.2, 6, 7, 1)

 bone('bell', 0, 12, -28, 'neck')
 box('leather', 0, 11.6, -28, 2, 3, 2)
 box('gold', 0, 8.8, -28, 6, 5, 6)
 box('gold', 0, 6, -28, 8, 1, 8)

 for (const s of sides) for (const [name, z] of [['front', -11], ['rear', 15]]) {
  bone('leg_' + name + '_' + side(s), s * 13, 12, z)
  box('cream', s * 14, 7, z, 10, 8, 10)
  box('ink+toes:1', s * 14, 1.5, z - .6, 11, 3, 12)
 }
 bone('tail', 0, 12, 22)
 box('cream', 0, 11, 25, 5, 5, 7, {pitch: 18})
}

const tortoise = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 2, loop: true},
  {key: 'beacon', length: 3.2, gesture: true, step: .05}, {key: 'stomp', length: 2.2, trigger: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .4 * wave(u))
  for (const {bone} of quad) p.move(bone, 0, -.4 * wave(u))
  p.turn('lamp', 0, 360 * u)
  p.turn('neck', 2 * wave(u, .1))
  p.turn('head', 2 * wave(u, .2), 10 * wave(u, .1))
  p.turn('bell', 5 * wave(u, .3, 2))
  p.turn('tail', 0, 14 * wave(u, 0, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .5 * lift(u, .25, 2))
  p.turn('heart', 0, 0, 1.6 * wave(u, .1))
  p.turn('tower', 0, 0, -1 * wave(u, .2))
  p.turn('lamp', 0, 360 * u)
  trot(p, u, 9, 1.4)
  p.turn('neck', 3 * wave(u, .1, 2))
  p.turn('head', -3 * wave(u, .15, 2))
  p.turn('bell', 12 * wave(u, .3, 2))
  p.turn('tail', 0, 12 * wave(u))
 },
 beacon(p, u) {
  const k = hold(u, .06, .28, .76, .96)
  p.turn('lamp', 0, 1080 * smooth(u))
  p.move('heart', 0, 1.2 * k)
  for (const {bone} of quad) p.move(bone, 0, -1.2 * k)
  p.turn('neck', 12 * k)
  p.turn('head', 8 * k, 12 * k * wave(u, 0, 2))
  p.turn('bell', 16 * k * wave(u, 0, 6))
  p.turn('tail', 14 * k)
 },
 stomp(p, u) {
  const rear = hold(u, .04, .38, .46, .56), slam = strike(u, .58, .12)
  p.move('heart', 0, 4.4 * rear - .8 * slam)
  p.turn('heart', 15 * rear)
  p.turn('tower', -5 * rear - 3 * slam)
  p.turn('lamp', 0, 360 * smooth(u))
  for (const {bone, e} of quad) {
   p.turn(bone, e > 0 ? 8 * rear : -15 * rear)
   p.move(bone, 0, e > 0 ? .8 * slam : -.8 * rear + .8 * slam)
  }
  p.turn('neck', -4 * rear - 5 * slam)
  p.turn('head', 6 * rear - 5 * slam)
  p.turn('bell', -10 * rear + 22 * slam)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('neck', 0, -.4 * k, k)
  p.turn('head', -6 * k, 6 * k)
  p.turn('tower', 2 * k, 0, 3 * k)
  p.turn('lamp', 0, 360 * u)
  p.turn('bell', 14 * wave(u))
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -3 * fall + 1.4 * sin(PI * fall) + .5 * strike(u, .55, .07))
  for (const {bone, s} of quad) {
   p.move(bone, s * 3 * fall, -1.4 * fall)
   p.turn(bone, 0, 0, s * 74 * fall)
  }
  p.turn('tower', 3 * rest, 0, 5 * rest)
  p.turn('lamp', 0, 300 * (1 - (1 - min(1, u / .8)) ** 2))
  p.turn('neck', -7 * rest)
  p.turn('head', 3 * rest, 6 * rest, 4 * rest)
  p.turn('bell', 60 * smooth(u / .45))
  p.turn('tail', -14 * rest)
 }
}

export default {
 id: 'beacon_tortoise',
 story: 'The quay lighthouse is a hundred years old and walks to wherever the fog is. Its keeper lives underneath and wears a rain hat.',
 role: 'Creature', health: 80, collision: {width: 2.2, height: 4.2}, yaw: .62, pitch: .18,
 egg: ['#34697f', '#ffdc44'], build, motion: tortoise
}
