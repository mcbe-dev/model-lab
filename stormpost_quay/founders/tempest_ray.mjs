import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, range, hit, death} from '../curves.mjs'

function build({bone, box, within, hull, hoop, goggle}) {
 const back = {upper: 'navy', split: 1}
 bone('heart', 0, 28, 0, null)
 hull({z: -5, d: 20, y: 28, W: 13, H: 9, c: 3, ...back})
 hull({z: 11, d: 14, y: 28, W: 11, H: 8, c: 3, ...back})
 hull({z: 21, d: 8, y: 28, W: 8, H: 6, c: 2, ...back})
 hoop({z: 6, d: 3, y: 28, W: 14, H: 10, c: 3}, 'leather')
 box('gold', 0, 38, 6, 5, 2, 5)
 box('cream+airmail+string:4+bolt:02', 0, 40, -5, 14, 7, 13)
 box('red', 0, 45, -4, 10, 4, 8)
 box('leather', 0, 41, -5, 15, 8, 2)
 within([0, 35, 16], {pitch: 34}, () => {
  box('red', 0, 4, 0, 3, 8, 9)
  box('cream', 0, 9, 1, 3, 4, 6)
 })

 bone('head', 0, 28, -14)
 hull({z: -19, d: 11, y: 28, W: 12, H: 8, c: 3, ...back})
 hull({z: -26, d: 5, y: 28, W: 10, H: 6, c: 2, ...back})
 box('ink', 0, 26.5, -28.4, 15, 3, 1)
 for (const s of sides) {
  box('ink+eyes:02:0,1,4,2', s * 12, 29, -20, 2, 8, 9)
  goggle([s * 5.6, 37, -22], {pitch: 34, yaw: -s * 8}, 7, 2)
 }
 box('leather', 0, 36, -20, 24, 2, 4)
 for (const s of sides) {
  bone('horn_' + side(s), s * 9, 27, -27, 'head')
  within([s * 9, 27, -27], {yaw: s * 8, pitch: -8}, () => {
   box('navy', 0, 0, -4, 5, 4, 9)
   box('red', 0, 0, -10.5, 4, 3, 5)
   box('gold', 0, 0, -14, 4, 4, 3)
  })
 }

 for (const s of sides) {
  bone('wing_' + side(s), s * 11, 28, 0)
  within([s * 11, 28, 0], {roll: s * 6, yaw: -s * 6}, () => {
   box('navy+bolt:4', s * 10, 0, 0, 20, 4, 28)
   box('cream', s * 10, -2, 1, 18, 2, 24)
   box('gold', s * 10, 0, -15, 20, 5, 3)
  })
  const a = [s * (11 + 19 * .989), 30, 2]
  bone('mid_' + side(s), ...a, 'wing_' + side(s))
  within(a, {roll: s * 12, yaw: -s * 16}, () => {
   box('red', s * 1, 0, -1, 4, 5, 26)
   box('fin', s * 9, 0, 0, 14, 3, 22)
   box('gold', s * 9, 0, -11.5, 14, 4, 3)
  })
  const b = [s * (30 + 15), 33, 6]
  bone('tip_' + side(s), ...b, 'mid_' + side(s))
  within(b, {roll: s * 18, yaw: -s * 28}, () => {
   box('navy', s * 5, 0, 1, 11, 3, 15)
   box('navy', s * 13, 0, 3, 7, 2, 10)
   box('gold', s * 17.5, 0, 4, 4, 3, 6)
  })
 }

 const links = [[25, 'navy', 6], [34, 'red', 5], [43, 'cream', 4], [52, 'red', 4]]
 links.forEach(([z, paint, n], i) => {
  bone('tail_' + i, 0, 28, z, i ? 'tail_' + (i - 1) : 'heart')
  box(paint, 0, 28, z + 4.5, n, n, 10)
  box('gold', 0, 28, z + .5, n + 1, n + 1, 2)
 })
 bone('lamp', 0, 27, 60, 'tail_3')
 box('gold', 0, 28, 61, 5, 5, 3)
 box('ink', 0, 24, 61, 2, 5, 2)
 box('ink', 0, 21, 61, 8, 2, 8)
 box('glow', 0, 17, 61, 6, 6, 6)
 for (const x of sides) for (const z of sides) box('ink', x * 3.1, 17, 61 + z * 3.1, 1, 6, 1)
 box('ink', 0, 13, 61, 8, 2, 8)
}

const ray = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'glide', length: 1.6, loop: true, travel: true},
  {key: 'roll', length: 2.6, gesture: true, step: .05}, {key: 'dive', length: 2, trigger: true}, hit(), death(2.4)
 ],
 flap(p, u, amount, cycles = 1) {
  for (const s of sides) ['wing_', 'mid_', 'tip_'].forEach((name, i) =>
   p.turn(name + side(s), 0, 0, s * amount * [.7, .9, 1.2][i] * wave(u, i * .13, cycles)))
 },
 tail(p, u, pitch, yaw, cycles = 1) {
  for (const i of range(4)) p.turn('tail_' + i, pitch * wave(u, .2 + i * .1, cycles), yaw * wave(u, i * .12, cycles))
  p.turn('lamp', -2.4 * pitch * wave(u, .4, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, 1.8 * wave(u, .3))
  p.turn('heart', 1.5 * wave(u, .4))
  p.turn('head', 2 * wave(u, .1))
  ray.flap(p, u, 14)
  ray.tail(p, u, 5, 6)
  for (const s of sides) p.turn('horn_' + side(s), 8 * wave(u, .2), s * 5 * wave(u, .1))
 },
 glide(p, u) {
  p.move('heart', 0, 2 * wave(u, .3))
  p.turn('heart', -4 + 2 * wave(u, .4))
  p.turn('head', 4)
  ray.flap(p, u, 22)
  ray.tail(p, u, 8, 0)
 },
 roll(p, u) {
  const turn = smooth((u - .24) / .5), tuck = hold(u, .06, .3, .7, .94)
  p.move('heart', 0, 30 * tuck)
  p.turn('heart', 0, 0, 360 * turn)
  for (const s of sides) ['wing_', 'mid_', 'tip_'].forEach((name, i) => p.turn(name + side(s), 0, 0, s * [12, 22, 28][i] * tuck))
  for (const i of range(4)) p.turn('tail_' + i, 0, 9 * tuck * wave(u, i * .1, 2))
 },
 dive(p, u) {
  const wind = hold(u, 0, .34, .42, .56), rush = hold(u, .44, .58, .66, 1)
  p.move('heart', 0, 8 * wind - 5 * rush, 10 * wind - 22 * rush)
  p.turn('heart', 16 * wind - 12 * rush)
  p.turn('head', -6 * wind + 6 * rush)
  for (const s of sides) {
   ['wing_', 'mid_', 'tip_'].forEach((name, i) => p.turn(name + side(s), 0, 0, s * ([16, 14, 14][i] * wind - [4, 5, 6][i] * rush)))
   p.turn('horn_' + side(s), 14 * wind - 10 * rush)
  }
  for (const i of range(4)) p.turn('tail_' + i, 6 * rush - 5 * wind)
  p.turn('lamp', 18 * rush - 10 * wind)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 5 * k, 0, 10 * k)
  p.turn('head', 5 * k, 6 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 12 * k)
  ray.tail(p, u, 4, 6)
 },
 death(p, u) {
  const sink = smooth(u / .6), rest = smooth((u - .35) / .45), flail = wave(u, 0, 4) * (1 - sink)
  p.move('heart', 0, -17.4 * sink + .6 * strike(u, .64, .07))
  p.turn('heart', 0, 0, 8 * hold(u, .05, .25, .35, .6))
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (10 * flail - 8 * rest))
   p.turn('mid_' + side(s), 0, 0, s * (12 * flail - 14 * rest))
   p.turn('tip_' + side(s), 0, 0, s * (14 * flail - 14 * rest))
   p.turn('horn_' + side(s), -8 * rest)
  }
  p.turn('tail_0', 6 * sink, 4 * rest)
  p.turn('tail_1', 4 * sink, 8 * rest)
  p.turn('tail_2', -4 * sink, 10 * rest)
  p.turn('tail_3', -6 * sink, 10 * rest)
  p.turn('lamp', 0, 0, 84 * smooth(u / .4))
 }
}

export default {
 id: 'tempest_ray',
 story: 'A ray rides the front edge of every storm with the overnight mail on its back. The lamp on its tail warns whoever flies behind.',
 role: 'Creature', health: 48, collision: {width: 2, height: 1.6}, yaw: .62, pitch: .5, floats: true,
 egg: ['#29596f', '#eeb02e'], build, motion: ray
}
