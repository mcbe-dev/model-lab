import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad, trot, ears, slump} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 9, 2, null)
 box('orange', 0, 10, 3, 11, 9, 24)
 box('leather', 0, 15, 4, 9, 1, 16)
 box('cream', 0, 8.5, -8.5, 9, 6, 4)
 box('cream', 0, 5.5, 3, 7, 1, 18)
 box('navy', 0, 15.5, 2, 12, 1, 6)
 bone('bags', 0, 15, 2)
 for (const s of sides) {
  box('red+bolt:02', s * 7, 11, 2, 3, 7, 9)
  box('red', s * 7.2, 14, 2, 4, 2, 10)
  box('gold', s * 8.8, 13, 2, 1, 2, 2)
 }
 bone('head', 0, 14, -9)
 box('orange', 0, 17, -14, 9, 8, 9)
 box('cream+blaze:1', 0, 17.5, -18.6, 7, 6, 1)
 box('cream', 0, 14.5, -20.5, 6, 5, 6)
 box('ink', 0, 16.5, -23.8, 3, 2, 1)
 box('pink', 0, 12.4, -21, 3, 1, 3)
 for (const s of sides) box('ink+glint:1', s * 2.6, 18.5, -19.2, 2, 2, 1)
 box('navy', 0, 22, -14, 8, 2, 7)
 box('navy', 0, 21.5, -18.5, 8, 1, 3)
 box('gold', 0, 22.2, -17.8, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 19.5, -13, 'head')
  box('leather', s * 5.5, 14.5, -13, 1, 10, 5)
  box('leather', s * 5.5, 9.5, -13, 1, 1, 3)
 }
 for (const s of sides) for (const [name, z] of [['front', -6], ['rear', 11]]) {
  bone('leg_' + name + '_' + side(s), s * 3.8, 6, z)
  box('orange', s * 3.8, 4, z, 4, 4, 4)
  box('cream+toes:1', s * 3.8, 1, z - .6, 5, 2, 5)
 }
 bone('tail', 0, 13, 15)
 within([0, 13, 15], {pitch: 35}, () => {
  box('orange', 0, 0, 3, 2, 2, 6)
  box('cream', 0, 0, 7, 2, 2, 2)
 })
}

const basset = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'waddle', length: .8, loop: true, travel: true},
  {key: 'sniff', length: 3, gesture: true, step: .05}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1) - 4 * hold(u, .5, .56, .78, .86), 5 * wave(u, .2))
  ears(p, 2 * wave(u, .25), 2 + 2 * wave(u, .3))
  p.turn('tail', 0, 22 * hold(u, .1, .14, .3, .36) * wave(u, 0, 16))
  p.turn('bags', 0, 0, 1.5 * wave(u, .3, 2))
 },
 waddle(p, u) {
  p.move('heart', 0, .3 * lift(u, .25, 2))
  p.turn('heart', 0, 0, 2.5 * wave(u))
  trot(p, u, 22, 1.2)
  p.turn('head', -2 * wave(u, .1, 2), 4 * wave(u))
  ears(p, -4 + 3 * wave(u, .2, 2), 5 + 4 * wave(u, .3))
  p.turn('bags', 0, 0, -4 * wave(u, .15))
  p.turn('tail', 0, 14 * wave(u))
 },
 sniff(p, u) {
  const k = hold(u, .05, .22, .74, .92), puff = strike(u, .32, .04) + strike(u, .4, .04) + strike(u, .48, .04) + strike(u, .6, .04)
  p.turn('heart', -3 * k)
  p.turn('head', -26 * k + 3 * puff, 12 * k * wave(u, .15, 2))
  ears(p, 8 * k, 6 * k)
  p.turn('tail', 10 * k, 28 * k * wave(u, 0, 9))
  p.turn('bags', 0, 0, 3 * k * wave(u, .1, 3))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -7 * k)
  ears(p, -10 * k, 12 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('tail', -12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 5, 4.5)
  p.turn('bags', 0, 0, 6 * rest)
  p.move('head', 0, -.6 * rest, -.6 * rest)
  p.turn('head', -6 * rest, 8 * rest, 5 * rest)
  ears(p, 0, 26 * rest)
  p.turn('tail', -18 * rest)
 }
}

export default {
 id: 'mailbag_basset',
 story: 'A basset hound carries the heavy second-class bags. It walks slowly and has never lost a letter, because it can smell every address.',
 role: 'Creature', health: 22, collision: {width: .9, height: 1.4}, yaw: .7, pitch: .2,
 egg: ['#e48a34', '#b82e2e'], build, motion: basset
}
