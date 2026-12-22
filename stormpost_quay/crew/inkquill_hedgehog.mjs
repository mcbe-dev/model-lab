import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad, trot, ears, slump} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 6, 2, null)
 box('deck', 0, 6.5, 2, 9, 7, 12)
 box('wood', 0, 8.5, 3, 11, 7, 12)
 box('wood', 0, 12.4, 3, 9, 1, 10)
 for (const z of [0, 4, 8]) for (const s of sides) box('wood', s * 3, 12.4, z, 2, 3, 2, {pitch: -30, roll: s * 22})
 bone('quills', 0, 12, 4)
 for (const [x, z, roll] of [[-2, 1, 18], [1.5, 3, -12], [-.5, 6.5, 6]]) {
  within([x, 12, z], {pitch: -30, roll}, () => {
   box('cream', 0, 3, 0, 1, 6, 1)
   box('cream', 0, 4.5, .6, 0, 4, 2)
   box('ink', 0, 6.5, 0, 1, 1, 1)
  })
 }
 box('cream+airmail', 3, 12.5, 6.5, 4, 3, 1, {pitch: -20, yaw: 10})
 bone('head', 0, 7, -4)
 box('deck', 0, 7.5, -6.5, 7, 6, 5)
 box('wood', 0, 10.5, -5.5, 8, 2, 4)
 box('deck', 0, 6.5, -10, 4, 3, 3)
 box('ink', 0, 7.4, -11.8, 2, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2, 9, -9.1, 2, 2, 1)
 box('pink', 0, 5.4, -10.2, 2, 1, 2)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 10, -6, 'head')
  box('deck', s * 3.4, 11, -6.5, 2, 2, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 3.5, z)
  box('deck', s * 3, 2, z, 2, 3, 2)
  box('ink', s * 3, .5, z - .5, 2, 1, 3)
 }
}

const hedgehog = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'trundle', length: .6, loop: true, travel: true},
  {key: 'curl', length: 3, gesture: true, step: .05}, hit(), death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  const sniff = strike(u, .2, .04) + strike(u, .28, .04)
  p.turn('head', 2 * wave(u, .1) + 5 * sniff, 10 * hold(u, .5, .56, .74, .8))
  ears(p, 6 * strike(u, .66, .05), 0)
  p.turn('quills', 0, 0, 1.5 * wave(u, .3))
 },
 trundle(p, u) {
  p.move('heart', 0, .2 * lift(u, .25, 2))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  trot(p, u, 30, .9)
  p.turn('head', -3 * wave(u, .1, 2), 4 * wave(u))
  p.turn('quills', 0, 0, -3 * wave(u, .2))
 },
 curl(p, u) {
  const k = hold(u, .08, .26, .7, .88), peek = hold(u, .4, .46, .54, .6)
  p.turn('head', -20 * k + 14 * peek)
  p.move('head', 0, -1.2 * k + .6 * peek, 1 * k - .6 * peek)
  p.move('heart', 0, -1.2 * k)
  for (const {bone, s, e} of quad) {
   p.move(bone, -s * .6 * k, 1.2 * k, e * 1.4 * k)
   p.turn(bone, -e * 30 * k)
  }
  p.turn('quills', 10 * k, 0, 4 * k * wave(u, .1, 3))
  ears(p, -14 * k, 0)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 10 * k, 8 * k)
  p.turn('quills', 8 * k)
  ears(p, -14 * k, 0)
  p.turn('heart', 0, 0, 3 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  slump(p, fall, 2.4, 2.4, 1)
  p.move('head', 0, -.6 * rest, 0)
  p.turn('head', -8 * rest, 10 * rest, 8 * rest)
  ears(p, -14 * rest, 0)
  p.turn('quills', 0, 0, 10 * rest)
 }
}

export default {
 id: 'inkquill_hedgehog',
 story: 'A hedgehog keeps the station quills in its spines and lends them out for signatures. It counts them back in every evening.',
 role: 'Creature', health: 10, collision: {width: .7, height: .9}, yaw: .66, pitch: .26,
 egg: ['#55331f', '#ece0cb'], build, motion: hedgehog
}
