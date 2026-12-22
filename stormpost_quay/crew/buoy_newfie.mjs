import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad, trot, ears, slump} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 14, 2, null)
 box('fur', 0, 15, 3, 13, 12, 26)
 box('ink', 0, 16, 8, 14, 10, 12)
 box('fur', 0, 9.4, 3, 11, 1, 22)
 box('fur+blaze:1', 0, 14, -10.6, 9, 9, 2)
 box('red', 0, 16, -4, 14, 11, 3)
 box('gold', 0, 12, -5.8, 2, 2, 1)
 bone('buoy', 0, 21, 7)
 for (let i = 0; i < 8; i++) {
  const a = i * 45, r = a * Math.PI / 180
  box(i % 2 ? 'cream' : 'red', +(5.5 * Math.sin(r)).toFixed(3), 22.5, 7 + +(5.5 * Math.cos(r)).toFixed(3), 5, 3, 3, {yaw: a})
 }
 box('leather', 0, 21.6, 7, 15, 1, 2)
 bone('head', 0, 21, -10)
 box('ink', 0, 24, -15, 11, 10, 10)
 box('fur+blaze:1', 0, 24.5, -20.4, 5, 8, 1)
 box('fur', 0, 21.5, -21.5, 7, 5, 5)
 box('ink', 0, 23.4, -24.3, 3, 2, 1)
 box('pink', 0, 19.4, -22, 3, 1, 3)
 for (const s of sides) box('ink+glint:1', s * 3.2, 25.5, -20.3, 2, 2, 1)
 box('navy', 0, 29.4, -15, 9, 1, 8)
 box('navy', 0, 29, -19.8, 8, 1, 2)
 box('gold', 0, 29.6, -19.4, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 5.5, 27, -14, 'head')
  box('ink', s * 6.2, 23.5, -14, 2, 7, 5)
 }
 for (const s of sides) for (const [name, z] of [['front', -6], ['rear', 12]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 10, z)
  box('fur', s * 4, 6, z, 5, 8, 5)
  box('fur+toes:1', s * 4, 1.5, z - .5, 6, 3, 6)
 }
 bone('tail', 0, 18, 16)
 within([0, 18, 16], {pitch: 40}, () => {
  box('ink', 0, 0, 4, 4, 4, 8)
  box('fur', 0, 0, 9, 3, 3, 3)
 })
}

const newfie = {
 clips: [
  {key: 'idle', length: 3.6, loop: true, step: .05}, {key: 'walk', length: 1, loop: true, travel: true},
  {key: 'bark', length: 2.8, gesture: true, step: .05}, hit(.5), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  for (const {bone} of quad) p.move(bone, 0, -.25 * wave(u))
  p.turn('head', 2 * wave(u, .1), 8 * hold(u, .4, .48, .66, .74), 3 * wave(u, .2))
  ears(p, 2 * wave(u, .25), 3 * wave(u, .3))
  p.turn('buoy', 0, 0, 1 * wave(u, .3))
  p.turn('tail', 0, 10 * wave(u, .1))
 },
 walk(p, u) {
  p.move('heart', 0, .4 * lift(u, .25, 2))
  p.turn('heart', 0, 2 * wave(u), 2 * wave(u, .25))
  trot(p, u, 20, 1.6)
  p.turn('head', -2 * wave(u, .1, 2), 4 * wave(u))
  ears(p, 3 * wave(u, .2, 2), 4 + 3 * wave(u, .3))
  p.turn('buoy', 0, 0, -2 * wave(u, .2))
  p.turn('tail', 0, 12 * wave(u, .1))
 },
 bark(p, u) {
  const k = hold(u, .05, .2, .8, .95), bark = strike(u, .32, .05) + strike(u, .48, .05) + strike(u, .64, .05)
  p.turn('head', 14 * k + 8 * bark)
  p.move('head', 0, 0, -.6 * bark)
  p.turn('heart', 3 * k)
  for (const {bone, e} of quad) if (e > 0) p.turn(bone, -3 * k)
  ears(p, -6 * bark, 8 * bark)
  p.turn('tail', 6 * k, 26 * k * wave(u, 0, 9))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -6 * k)
  ears(p, -8 * k, 10 * k)
  p.turn('heart', 0, 0, 2 * k)
  p.turn('buoy', 0, 0, 5 * k)
  p.turn('tail', -10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .4) / .5)
  slump(p, fall, 8.2, 6, 2)
  p.move('head', 0, -.6 * rest, -1 * rest)
  p.turn('head', -4 * rest, 10 * rest, 6 * rest)
  ears(p, 0, 22 * rest)
  p.turn('buoy', 0, 0, 6 * rest)
  p.turn('tail', -20 * rest)
 }
}

export default {
 id: 'buoy_newfie',
 story: 'A Newfoundland keeps a lifebuoy on its back in case a letter falls off the quay. It has jumped after eleven letters and one very surprised pigeon.',
 role: 'Creature', health: 30, collision: {width: 1.1, height: 1.9}, yaw: .7, pitch: .2,
 egg: ['#eae5e0', '#15111b'], build, motion: newfie
}
