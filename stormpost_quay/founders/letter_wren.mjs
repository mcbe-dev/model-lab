import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hit, death} from '../curves.mjs'

const {sin, PI} = Math

function build({bone, box, within}) {
 bone('heart', 0, 20, 0, null)
 box('leather', 0, 20, 1, 8, 7, 11)
 box('red', 0, 17.2, 1, 6, 2, 9)
 box('leather', 0, 20, 7.5, 6, 5, 4)
 box('cream+envelope:4', 0, 23.5, 1.5, 5, 1, 6)
 box('knit', 0, 20.5, -5, 9, 6, 3)
 for (const s of sides) {
  box('bill', s * 2, 15.6, 3, 1, 2, 1)
  box('bill', s * 2, 14.6, 2.2, 2, 1, 3)
 }
 bone('head', 0, 21, -6)
 box('ink+eyes:02:0,1,3,2+eyes:1:3,1,3,2', 0, 22, -9, 8, 7, 7)
 box('leather', 0, 26, -8.6, 9, 2, 8)
 box('leather', 0, 27.4, -8, 6, 1, 5)
 for (const s of sides) box('gold', s * 4.3, 23.2, -5.6, 1, 6, 2)
 box('bill', 0, 21, -14, 4, 3, 4)
 box('bill', 0, 20.4, -16.5, 2, 2, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 3.5, 23, 0)
  within([s * 3.5, 23, 0], {roll: s * 12}, () => {
   box('cream+airmail:45:2', s * 7, 0, 1, 13, 1, 12)
   box('cream', s * 1.5, -.6, 0, 4, 2, 8)
  })
  const reach = Math.cos(Math.PI / 15) * 13, rise = Math.sin(Math.PI / 15) * 13
  bone('tip_' + side(s), s * (3.5 + reach), 23 + rise, 0, 'wing_' + side(s))
  within([s * (3.5 + reach), 23 + rise, 0], {roll: s * 24, yaw: -s * 16}, () => {
   box('cream+airmail:45:2', s * 5.5, 0, 1, 12, 1, 10)
   box('cream+airmail:45:1', s * 13.5, 0, 2.2, 5, 1, 6)
  })
 }
 bone('tail', 0, 20.5, 9)
 for (const i of [-1, 0, 1]) within([0, 20.5, 9], {yaw: i * 20, pitch: -6}, () => {
  box(i ? 'cream' : 'red', 0, i ? 0 : .6, 5, 3, 1, 10)
  box('red', 0, i ? 0 : .6, 10.5, 3, 1, 3)
 })
}

const wren = {
 step: .05,
 clips: [
  {key: 'idle', length: 1.6, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'loop', length: 2, gesture: true}, hit(), death(1.8)
 ],
 beat(p, u, cycles, amount, rest = 0) {
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (rest + amount * wave(u, 0, cycles)))
   p.turn('tip_' + side(s), 0, 0, s * amount * .8 * wave(u, .18, cycles))
  }
 },
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, .5, 4))
  p.turn('heart', 10)
  p.turn('head', -10, 8 * wave(u))
  p.turn('tail', -8 + 5 * wave(u, .1, 4))
  wren.beat(p, u, 4, 30)
 },
 fly(p, u) {
  p.move('heart', 0, 1.2 * wave(u, .5, 2))
  p.turn('heart', -5)
  p.turn('head', 5)
  p.turn('tail', 5 * wave(u, .1, 2))
  wren.beat(p, u, 2, 34)
 },
 loop(p, u) {
  const turn = smooth((u - .18) / .64), arc = sin(PI * turn)
  p.move('heart', 0, 20 * arc ** 2, -11 * sin(2 * PI * turn))
  p.turn('heart', 360 * turn)
  p.turn('tail', -12 * arc)
  wren.beat(p, u, 5, 26 * (1 - arc), 10 * arc)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 12 * k, 0, 22 * k)
  p.turn('head', -8 * k)
  wren.beat(p, u, 2, 24)
 },
 death(p, u) {
  const sink = smooth(u / .7)
  p.move('heart', 0, -14 * sink)
  p.turn('heart', 0, 300 * sink)
  p.turn('head', -8 * sink, 12 * sink)
  p.turn('tail', 6 * sink)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (12 * wave(u, 0, 4) * (1 - sink) - 28 * sink))
   p.turn('tip_' + side(s), 0, 0, -s * 12 * sink)
  }
 }
}

export default {
 id: 'letter_wren',
 story: 'An express letter folded itself into wings. It reaches the far islands before the ink is dry.',
 role: 'Creature', health: 6, collision: {width: .8, height: .9}, yaw: .74, pitch: .5, floats: true,
 egg: ['#5c3927', '#c93a35'], build, motion: wren
}
