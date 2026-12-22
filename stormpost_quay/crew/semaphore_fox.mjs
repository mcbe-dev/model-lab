import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, knots, hit, death, quad, trot, ears, slump} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 10, 2, null)
 box('orange', 0, 11, 2, 9, 8, 18)
 box('cream', 0, 10, -7.5, 7, 6, 3)
 box('cream', 0, 6.6, 1, 6, 1, 14)
 box('navy', 0, 12, -2, 10, 7, 3)
 box('leather', 0, 15.5, 3, 6, 1, 7)
 box('gold', 0, 15.5, -2, 2, 2, 3)
 for (const s of sides) {
  bone('flag_' + side(s), s * 2, 16, 4)
  box('ink', s * 2, 21, 4, 1, 10, 1)
  box('gold', s * 2, 26.4, 4, 2, 1, 2)
  box('red', s * 4.5, 23.5, 4, 4, 4, 0)
  box('gold', s * 5.5, 24.5, 4.1, 2, 2, 0)
 }
 bone('head', 0, 14, -7)
 box('orange', 0, 16, -10, 9, 7, 7)
 box('cream', 0, 14, -12, 10, 3, 4)
 for (const s of sides) box('cream', s * 5.6, 13.5, -10, 2, 2, 3)
 box('orange', 0, 15, -15.5, 4, 3, 4)
 box('cream', 0, 13.4, -15.5, 4, 1, 4)
 box('ink', 0, 15.6, -17.8, 2, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2.3, 17, -13.8, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 19, -9, 'head')
  box('orange', s * 3, 21, -9, 3, 4, 2)
  box('ink', s * 3, 23.5, -9, 3, 1, 2)
  box('cream', s * 3, 20.5, -10.2, 1, 2, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 3.2, 7.5, z)
  box('orange', s * 3.2, 5, z, 3, 5, 3)
  box('ink', s * 3.2, 1.5, z - .5, 3, 3, 4)
 }
 bone('tail_0', 0, 13, 11)
 within([0, 13, 11], {pitch: 15}, () => box('orange', 0, 0, 3.5, 5, 5, 7))
 bone('tail_1', 0, 14.8, 17.8, 'tail_0')
 within([0, 14.8, 17.8], {pitch: 10}, () => {
  box('orange', 0, 0, 2.5, 6, 6, 5)
  box('cream', 0, 0, 6.5, 5, 5, 3)
 })
}

const fox = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'trot', length: .6, loop: true, travel: true},
  {key: 'signal', length: 3.6, gesture: true, step: .05}, hit(), death(1.8)
 ],
 flags(p, left, right) {
  p.turn('flag_left', 0, 0, -left)
  p.turn('flag_right', 0, 0, right)
 },
 tail(p, u, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw * wave(u))
  p.turn('tail_1', pitch * .5, yaw * 1.4 * wave(u, .15))
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2), 8 * hold(u, .5, .56, .7, .76))
  ears(p, 8 * strike(u, .2, .05), 0)
  fox.flags(p, 3 + 2 * wave(u, .3), 3 + 2 * wave(u, .45))
  fox.tail(p, u, 12)
 },
 trot(p, u) {
  p.move('heart', 0, .5 + .4 * lift(u, .25, 2))
  p.turn('heart', 2 * wave(u, .1, 2))
  trot(p, u, 26, 1.4)
  p.turn('head', -3 * wave(u, .15, 2))
  ears(p, -8, 0)
  fox.flags(p, 6 + 4 * wave(u, .3, 2), 6 + 4 * wave(u, .3, 2))
  fox.tail(p, u, 10, -6)
 },
 signal(p, u) {
  const k = hold(u, .04, .14, .86, .96)
  const steps = [0, .14, .24, .38, .46, .6, .68, .84, .96, 1]
  const left = knots(u, steps.map((t, i) => [t, [0, 10, 60, 60, 10, 10, 45, 45, 0, 0][i]]))
  const right = knots(u, steps.map((t, i) => [t, [0, 10, 10, 10, 60, 60, 45, 45, 0, 0][i]]))
  fox.flags(p, left + 4 * k * wave(u, 0, 9), right + 4 * k * wave(u, .2, 9))
  p.turn('head', 8 * k, 0, 6 * k * wave(u, .1, 2))
  ears(p, 8 * k, 0)
  fox.tail(p, u, 16 * k)
  p.move('heart', 0, .3 * k)
  for (const {bone} of quad) p.move(bone, 0, -.3 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -8 * k)
  ears(p, -20 * k, 0)
  p.turn('heart', 0, 0, 3 * k)
  fox.flags(p, 14 * k, 14 * k)
  fox.tail(p, u, 10, 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 6.5, 3.6, 2)
  p.move('head', 0, -.6 * rest, -.6 * rest)
  p.turn('head', -8 * rest, 10 * rest, 6 * rest)
  ears(p, -18 * rest, 0)
  fox.flags(p, 30 * rest, 18 * rest)
  p.turn('tail_0', -16 * rest, 12 * rest)
  p.turn('tail_1', -8 * rest, 12 * rest)
 }
}

export default {
 id: 'semaphore_fox',
 story: 'A fox signals the incoming airships with two flags on its harness. It also signals the cook when lunch is late.',
 role: 'Creature', health: 16, collision: {width: .8, height: 1.4}, yaw: .64, pitch: .22,
 egg: ['#e48a34', '#fcc01c'], build, motion: fox
}
