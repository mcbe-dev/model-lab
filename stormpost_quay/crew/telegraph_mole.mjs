import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad, trot, slump} from '../curves.mjs'

function build({bone, box}) {
 bone('heart', 0, 7, 2, null)
 box('leather', 0, 7.5, 2, 11, 8, 16)
 box('leather', 0, 12, 2, 9, 2, 14)
 box('wood', 0, 13.5, 5, 6, 2, 6)
 box('gold', 0, 13, 1.5, 7, 1, 1)
 box('ink', 2, 17.5, 7, 1, 6, 1)
 box('glow', 2, 21, 7, 2, 2, 2)
 bone('key', 0, 15, 7)
 box('gold', 0, 15, 4.5, 1, 1, 5)
 box('ink', 0, 15.8, 2.2, 2, 1, 2)
 bone('head', 0, 8, -6)
 box('leather', 0, 8.5, -9, 9, 7, 6)
 box('leather', 0, 7.5, -13, 4, 3, 3)
 box('pink', 0, 8, -15, 4, 3, 1)
 for (const s of sides) box('pink', s * 2.5, 8, -15, 1, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2.5, 10.5, -12.2, 2, 1, 1)
 box('navy', 0, 12.5, -8.5, 10, 1, 2)
 for (const s of sides) {
  box('gold', s * 5, 10, -8.5, 1, 3, 3)
  box('navy', s * 5.6, 10, -8.5, 1, 2, 2)
 }
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 4.5, 5, z)
  box('leather', s * 4.5, 3, z, 3, 4, 3)
  box('pink+toes:1', s * (name === 'front' ? 5.5 : 4.5), 1, z - .5, name === 'front' ? 4 : 3, 2, 4)
 }
 bone('tail', 0, 6, 10)
 box('pink', 0, 6, 11.5, 1, 1, 3)
}

const mole = {
 clips: [
  {key: 'idle', length: 3, loop: true, step: .05}, {key: 'scurry', length: .5, loop: true, travel: true},
  {key: 'telegraph', length: 3.2, gesture: true, step: .05}, hit(), death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  const sniff = strike(u, .3, .04) + strike(u, .38, .04) + strike(u, .46, .04)
  p.turn('head', 2 * wave(u, .1) + 4 * sniff, 8 * hold(u, .6, .66, .8, .86))
  p.turn('key', 6 * strike(u, .72, .03) + 6 * strike(u, .8, .03))
  p.turn('tail', 0, 8 * wave(u, .1))
 },
 scurry(p, u) {
  p.move('heart', 0, .2 * lift(u, .25, 2))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  trot(p, u, 30, .9)
  p.turn('head', -3 * wave(u, .1, 2), 4 * wave(u))
  p.turn('key', 3 * wave(u, .2, 2))
  p.turn('tail', 0, 14 * wave(u))
 },
 telegraph(p, u) {
  const k = hold(u, .05, .18, .82, .95)
  const taps = [.26, .3, .34, .44, .52, .56, .66, .7, .74].reduce((sum, t) => sum + strike(u, t, .025), 0)
  p.turn('key', 12 * taps)
  p.turn('head', 8 * k, 0, 12 * k)
  p.turn('leg_front_right', 18 * k, 0, 0)
  p.move('leg_front_right', 0, .8 * k)
  p.turn('heart', 0, 0, -2 * k)
  p.turn('tail', 0, 10 * k * wave(u, 0, 6))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, .6 * k, 1 * k)
  p.turn('head', 10 * k, -8 * k)
  p.turn('key', 10 * k)
  p.turn('tail', 0, 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  slump(p, fall, 3, 3, 1)
  p.move('head', 0, -.4 * rest, -.4 * rest)
  p.turn('head', -6 * rest, 10 * rest, 8 * rest)
  p.turn('key', 14 * rest)
  p.turn('tail', 0, 10 * rest)
 }
}

export default {
 id: 'telegraph_mole',
 story: 'A mole listens to the telegraph wires through brass earphones and taps the replies on a key strapped to its back. It has never seen who it talks to.',
 role: 'Creature', health: 12, collision: {width: .8, height: .8}, yaw: .66, pitch: .26,
 egg: ['#5c3927', '#ee9ca3'], build, motion: mole
}
