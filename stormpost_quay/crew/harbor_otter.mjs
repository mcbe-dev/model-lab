import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death, quad, rear, slump} from '../curves.mjs'

function build({bone, box, within, drum}) {
 bone('heart', 0, 7, 3, null)
 box('wood', 0, 8, 3, 9, 8, 22)
 box('cream', 0, 4, 1, 7, 1, 16)
 box('navy', 0, 9, -6.5, 11, 7, 3)
 box('cream', 0, 12.6, -6.5, 11, 1, 3)
 box('red', 0, 6.6, -8.2, 3, 3, 1)
 bone('coil', 0, 12, 5)
 drum('rope', [0, 13.5, 5], 8, 3)
 box('ink', 0, 15.1, 5, 4, 1, 4)
 bone('head', 0, 10, -8)
 box('wood', 0, 12, -12, 8, 7, 8)
 box('cream', 0, 10.5, -16.5, 6, 4, 3)
 box('ink', 0, 12.2, -18.4, 3, 2, 1)
 for (const s of sides) {
  box('ink+glint:1', s * 2.4, 13.4, -16.4, 2, 2, 1)
  box('wood', s * 3.5, 16, -10, 2, 2, 2)
  for (const e of sides) box('cream', s * 4, 10.4 + e * .6, -17.2, 4, 0, 1, {roll: s * e * 10})
 }
 box('navy', 0, 16.4, -11.5, 7, 2, 6)
 box('ink', 0, 16.4, -8, 7, 2, 1)
 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 11]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 4.5, z)
  box('wood', s * 3.5, 2.5, z, 3, 4, 4)
  box('leather', s * 3.5, .5, z - .5, 4, 1, 5)
 }
 bone('tail_0', 0, 8, 14)
 box('wood', 0, 8, 17, 5, 3, 7)
 bone('tail_1', 0, 8, 20, 'tail_0')
 within([0, 8, 20], {pitch: -4}, () => {
  box('wood', 0, -.5, 3.5, 4, 2, 7)
  box('leather', 0, -.5, 7.5, 3, 2, 2)
 })
}

const otter = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'lope', length: .7, loop: true, travel: true},
  {key: 'lookout', length: 3.2, gesture: true, step: .05}, hit(), death(1.8)
 ],
 tail(p, u, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw * wave(u))
  p.turn('tail_1', pitch * .5, yaw * 1.3 * wave(u, .12))
 },
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .1), 10 * hold(u, .3, .36, .5, .56) - 10 * hold(u, .6, .66, .8, .86), 2 * wave(u, .2))
  p.turn('coil', 0, 0, 1.5 * wave(u, .3))
  otter.tail(p, u, 8)
 },
 lope(p, u) {
  p.move('heart', 0, .5 + .5 * lift(u, .25))
  p.turn('heart', 1.5 * wave(u, .25))
  for (const {bone, e} of quad) {
   const delay = e > 0 ? 0 : .5
   p.turn(bone, 32 * wave(u, delay))
   p.move(bone, 0, 1 * lift(u, delay))
  }
  p.turn('head', -5 * wave(u, .25))
  p.turn('coil', -3 * wave(u, .4))
  otter.tail(p, u, 6, -6 * wave(u, .4))
 },
 lookout(p, u) {
  const k = hold(u, .06, .24, .76, .94), look = hold(u, .3, .38, .46, .54) - hold(u, .52, .6, .66, .74)
  rear(p, 34 * k, [-6.5, 8])
  for (const {bone, e} of quad) {
   p.turn(bone, e > 0 ? -6 * k : -34 * k)
   if (e > 0) p.move(bone, 0, 1.4 * k, -1 * k)
  }
  p.turn('head', -10 * k, 18 * look)
  p.turn('tail_0', -30 * k)
  p.turn('tail_1', 4 * k)
  p.turn('coil', -4 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, .8 * k, 1 * k)
  p.turn('head', 10 * k, 8 * k)
  otter.tail(p, u, 10, 10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 3.4, 3.6, 1.5)
  p.move('head', 0, -.4 * rest, -.6 * rest)
  p.turn('head', -6 * rest, -10 * rest, -6 * rest)
  p.turn('coil', 0, 0, 10 * rest)
  p.turn('tail_0', 0, 10 * rest)
  p.turn('tail_1', 0, 14 * rest)
 }
}

export default {
 id: 'harbor_otter',
 story: 'An otter ties every airship to the quay with a knot from its grandmother. Nobody else can untie it, including the otter.',
 role: 'Creature', health: 14, collision: {width: .8, height: .9}, yaw: .66, pitch: .26,
 egg: ['#6d4428', '#1f475e'], build, motion: otter
}
