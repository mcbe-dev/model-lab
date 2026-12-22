import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad, ears, slump} from '../curves.mjs'

function build({bone, box, within, goggle}) {
 bone('heart', 0, 12, 2, null)
 box('fur', 0, 13, 3, 13, 11, 20)
 box('fur', 0, 15, -7, 15, 12, 5)
 box('cream', 0, 7.5, 3, 9, 1, 16)
 box('red+bolt:02', 0, 13.5, 1, 14, 9, 5)
 box('leather', 0, 18.6, 1, 6, 1, 7)
 box('gold', 0, 18.6, 1, 2, 2, 2)
 bone('scarf', 0, 16, -10)
 box('knit', 0, 16.5, -10, 12, 3, 2)
 box('knit', 3, 12, -10.6, 4, 7, 2)

 bone('head', 0, 19, -8)
 box('fur', 0, 23, -12, 12, 10, 10)
 box('fur', 0, 20.5, -19, 6, 4, 5)
 box('ink', 0, 22, -21.6, 2, 2, 1)
 box('ink', 0, 19.6, -21.6, 3, 1, 1)
 for (const s of sides) {
  box('ink+glint:1', s * 3, 24, -17.4, 2, 2, 1)
  box('fur', s * 6.5, 21.5, -12, 2, 6, 8)
 }
 box('leather', 0, 28.6, -11.5, 11, 2, 9)
 box('leather', 0, 27.6, -16.6, 12, 2, 1)
 for (const s of sides) goggle([s * 3.2, 28.6, -17.6], {pitch: 20, yaw: -s * 8}, 5, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4, 29, -10, 'head')
  box('fur', s * 4.5, 31.5, -10, 4, 5, 3)
  box('pink', s * 4.5, 31.5, -11.6, 2, 3, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 4.3, 9, z)
  box('fur', s * 4.3, 6, z, 5, 7, 5)
  box('cream+toes:1', s * 4.3, 1.5, z - .5, 5, 3, 6)
 }
 bone('tail', 0, 17, 12)
 within([0, 17, 12], {pitch: 40}, () => {
  box('fur', 0, 1, 3, 6, 5, 6)
  box('fur', 0, 3, 7, 5, 4, 4)
 })
}

const samoyed = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'run', length: .6, loop: true, travel: true},
  {key: 'shake', length: 2.4, gesture: true, step: .05}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 4))
  for (const {bone} of quad) p.move(bone, 0, -.25 * wave(u, 0, 4))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2), 5 * hold(u, .55, .62, .78, .86))
  ears(p, 4 * strike(u, .3, .06), -3 * strike(u, .7, .05))
  p.turn('tail', 0, 10 * wave(u, 0, 2))
  p.turn('scarf', 2 * wave(u, .2), 0, 3 * wave(u, .3))
 },
 run(p, u) {
  p.move('heart', 0, 1 + .8 * lift(u, .25))
  p.turn('heart', 3 * wave(u, .1))
  for (const {bone, e} of quad) {
   const delay = e > 0 ? .05 : .5
   p.turn(bone, 26 * wave(u, delay))
   p.move(bone, 0, .2 + (e > 0 ? 1.2 : 1.4) * lift(u, delay))
  }
  p.turn('head', -5 * wave(u, .15))
  ears(p, -14 + 6 * wave(u, .3), 0)
  p.turn('scarf', 14 + 8 * wave(u, .2))
  p.turn('tail', 0, 14 * wave(u))
 },
 shake(p, u) {
  const k = hold(u, .12, .22, .66, .8), settle = strike(u, .86, .08)
  p.move('heart', 0, 1.2 * k)
  for (const {bone} of quad) p.move(bone, 0, -1.2 * k)
  p.turn('heart', 0, 0, 9 * k * wave(u, 0, 11))
  p.turn('head', 3 * settle, 0, -13 * k * wave(u, .06, 11))
  ears(p, 10 * k * wave(u, .1, 11), 6 * k)
  p.turn('tail', 0, 22 * k * wave(u, .12, 11))
  p.turn('scarf', 4 * k, 0, 7 * k * wave(u, .15, 11))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 6 * k, 8 * k)
  ears(p, -22 * k, 6 * k)
  p.turn('heart', 0, 0, -3 * k)
  p.turn('scarf', 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 7, 7, 1)
  p.move('head', 0, -1 * rest, -.8 * rest)
  p.turn('head', -8 * rest, -6 * rest, -6 * rest)
  ears(p, -18 * rest, 12 * rest)
  p.turn('scarf', 40 * fall)
  p.turn('tail', -20 * rest)
 }
}

export default {
 id: 'cloud_samoyed',
 story: 'A samoyed flies weather reconnaissance in a leather cap. Pilots trust its reports because it only smiles at good ones.',
 role: 'Creature', health: 22, collision: {width: 1, height: 1.9}, yaw: .66, pitch: .2,
 egg: ['#eae5e0', '#c93a35'], build, motion: samoyed
}
