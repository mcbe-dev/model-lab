import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'

const {min} = Math

function build({bone, box, within, goggle}) {
 bone('heart', 0, 22, 0, null)
 box('navy', 0, 22, 0, 5, 5, 7)
 box('gold', 0, 24.8, 0, 3, 1, 5)
 for (const s of sides) for (const z of [-2, 1, 3]) box('ink', s * 2, 18.6, z, 1, 3, 1)
 bone('bag', 0, 19.5, 0)
 box('red+bolt:02', 0, 17, 0, 4, 4, 4)
 box('leather', 0, 19.4, 0, 2, 1, 5)
 bone('tail', 0, 22, 3.5)
 box('navy', 0, 22, 7, 3, 3, 6)
 box('gold', 0, 22, 10.5, 3, 3, 1)
 box('navy', 0, 22, 14, 2, 2, 6)
 box('gold', 0, 22, 17.5, 2, 2, 1)
 box('red', 0, 22, 19.5, 2, 2, 3)
 bone('head', 0, 22.5, -3.5)
 box('navy', 0, 22.5, -5.5, 5, 4, 4)
 for (const s of sides) goggle([s * 2.2, 23.6, -6.4], {yaw: -s * 34}, 3, 1)
 box('ink', 0, 21.2, -7.8, 3, 1, 1)
 bone('prop', 0, 22.5, -8.5, 'head')
 box('gold', 0, 22.5, -8.5, 2, 2, 2)
 for (const r of [0, 180]) within([0, 22.5, -9], {roll: r}, () => box('cream', 0, 3.5, 0, 2, 5, 1, {yaw: 18}))
 for (const s of sides) for (const [name, z, sweep] of [['front', -2, 14], ['rear', 2, -16]]) {
  bone('wing_' + name + '_' + side(s), s * 2.5, 24.5, z)
  within([s * 2.5, 24.5, z], {yaw: s * sweep}, () => {
   box('lens', s * 8, 0, 0, 14, 1, 3)
  })
 }
}

const dragonfly = {
 step: .05,
 clips: [
  {key: 'idle', length: 1.6, loop: true}, {key: 'cruise', length: .8, loop: true, travel: true},
  {key: 'dart', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 wings(p, u, cycles, amount, rest = 0) {
  for (const s of sides) for (const [name, delay] of [['front', 0], ['rear', .25]]) {
   p.turn('wing_' + name + '_' + side(s), 0, 0, s * (rest + amount * wave(u, delay, cycles)))
  }
 },
 idle(p, u) {
  p.move('heart', 0, 1 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2))
  p.turn('tail', 4 * wave(u, .3), 3 * wave(u, .1))
  p.turn('bag', 3 * wave(u, .4, 2))
  p.turn('prop', 0, 0, 360 * 4 * u)
  dragonfly.wings(p, u, 8, 22)
 },
 cruise(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -8)
  p.turn('head', 5)
  p.turn('tail', 6 + 3 * wave(u, .3, 2))
  p.turn('bag', -6)
  p.turn('prop', 0, 0, 360 * 4 * u)
  dragonfly.wings(p, u, 6, 26)
 },
 dart(p, u) {
  const left = hold(u, .1, .2, .32, .42), right = hold(u, .4, .5, .62, .72)
  p.move('heart', 6 * left - 6 * right, 1.5 * (left + right))
  p.turn('heart', 0, 10 * left - 10 * right, -16 * left + 16 * right)
  p.turn('tail', 0, -14 * left + 14 * right)
  p.turn('prop', 0, 0, 360 * 10 * u)
  dragonfly.wings(p, u, 20, 24)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1 * k, 1.4 * k)
  p.turn('heart', 12 * k, 0, 20 * k)
  p.turn('tail', -10 * k)
  p.turn('prop', 0, 0, 360 * u)
  dragonfly.wings(p, u, 4, 14, 10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .7), rest = smooth((u - .55) / .4)
  p.move('heart', 0, -15.4 * fall + .4 * strike(u, .76, .06))
  p.turn('heart', 0, 120 * fall, 0)
  p.turn('tail', -6 * rest)
  p.turn('bag', 0, 0, 0)
  p.turn('prop', 0, 0, 540 * (1 - (1 - min(1, u / .8)) ** 2))
  for (const s of sides) for (const name of ['front', 'rear']) {
   p.turn('wing_' + name + '_' + side(s), 0, 0, s * (16 * wave(u, 0, 6) * (1 - fall) - 18 * rest))
  }
 }
}

export default {
 id: 'rotor_dragonfly',
 story: 'A dragonfly fitted itself with a nose propeller and now outruns the express. It carries urgent telegrams only.',
 role: 'Creature', health: 8, collision: {width: .8, height: .8}, yaw: .7, pitch: .4, floats: true,
 egg: ['#1f475e', '#acd0f6'], build, motion: dragonfly
}
