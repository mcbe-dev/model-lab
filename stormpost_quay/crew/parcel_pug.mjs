import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad, trot, ears, slump} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 8, 2, null)
 box('deck', 0, 9, 2, 9, 8, 14)
 box('cream', 0, 5.4, 2, 7, 1, 10)
 box('navy', 0, 9.5, -2.5, 10, 7, 2)
 box('gold', 0, 9, -3.8, 2, 2, 1)
 box('leather', 0, 13.4, 3, 4, 1, 9)
 bone('parcel', 0, 13.5, 3)
 box('cream+string:01234', 0, 16, 3, 7, 5, 7)
 box('red', 0, 18.9, 3, 2, 1, 2)
 for (const s of sides) box('red', s * 1.8, 19.2, 3, 2, 1, 1, {roll: -s * 25})
 bone('head', 0, 12, -5)
 box('deck', 0, 14.5, -9, 10, 9, 8)
 box('ink', 0, 12, -13.6, 7, 4, 2)
 box('ink', 0, 13.6, -14.9, 3, 2, 1)
 box('pink', 0, 10.2, -14, 2, 1, 2)
 box('deck', 0, 17, -13.2, 6, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 3, 15.5, -13.2, 2, 2, 1)
 box('leather', 0, 19.5, -9, 9, 2, 7)
 box('leather', 0, 19, -13, 7, 1, 2)
 box('gold', 0, 19.6, -12.8, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 18, -8, 'head')
  box('ink', s * 5.4, 17, -8.5, 2, 3, 3, {roll: -s * 25})
 }
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 5.5, z)
  box('deck', s * 3, 3.5, z, 3, 4, 3)
  box('ink+toes:1', s * 3, 1, z - .5, 3, 2, 4)
 }
 bone('tail', 0, 12, 9)
 box('deck', 0, 13.5, 9.5, 3, 3, 2)
 box('deck', 0, 15.5, 8.5, 3, 2, 3)
}

const pug = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'trot', length: .6, loop: true, travel: true},
  {key: 'snort', length: 2.4, gesture: true, step: .05}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2), 7 * hold(u, .55, .6, .76, .82))
  ears(p, 0, 4 * strike(u, .3, .05))
  p.turn('parcel', 0, 0, 1.5 * wave(u, .3, 2))
  p.turn('tail', 0, 16 * hold(u, .1, .14, .3, .36) * wave(u, 0, 14))
 },
 trot(p, u) {
  p.move('heart', 0, .3 + .4 * lift(u, .25, 2))
  p.turn('heart', 0, 0, 2.5 * wave(u))
  trot(p, u, 26, 1.2)
  p.turn('head', -3 * wave(u, .15, 2), 3 * wave(u))
  ears(p, 0, 6 + 4 * wave(u, .2, 2))
  p.turn('parcel', 0, 0, -3 * wave(u, .15))
  p.move('parcel', 0, .3 * lift(u, .4, 2))
  p.turn('tail', 0, 12 * wave(u, 0, 2))
 },
 snort(p, u) {
  const k = hold(u, .05, .2, .78, .92), puff = strike(u, .34, .05) + strike(u, .5, .05) + strike(u, .66, .05)
  p.turn('head', 10 * k - 12 * puff, 0, 5 * k * wave(u, .1, 2))
  p.move('head', 0, 0, -.6 * puff)
  p.move('heart', 0, .4 * puff)
  for (const {bone} of quad) p.move(bone, 0, -.4 * puff)
  ears(p, 6 * puff, 10 * puff)
  p.turn('parcel', 3 * puff)
  p.turn('tail', 0, 20 * k * wave(u, 0, 10))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -8 * k)
  ears(p, 0, 16 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('parcel', 0, 0, -6 * k)
  p.turn('tail', -10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 4.2, 3.4, 1.5)
  p.move('head', 0, -.6 * rest, -.4 * rest)
  p.turn('head', -6 * rest, 10 * rest, 8 * rest)
  ears(p, 0, 20 * rest)
  p.turn('parcel', 0, 0, 8 * rest)
  p.turn('tail', 0, 0, 12 * rest)
 }
}

export default {
 id: 'parcel_pug',
 story: 'A pug delivers the small parcels within snorting distance of the quay. It snorts at every doorstep, so nobody can say it did not knock.',
 role: 'Creature', health: 14, collision: {width: .7, height: 1.1}, yaw: .66, pitch: .22,
 egg: ['#c0a075', '#15111b'], build, motion: pug
}
