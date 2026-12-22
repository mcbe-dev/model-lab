import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death, quad, trot} from '../curves.mjs'

function build({bone, box, hull, hoop, within}) {
 bone('heart', 0, 16, 0, null)
 box('red+bolt:023', 0, 20, 2, 20, 13, 20)
 hull({z: 2, d: 18, y: 27, W: 9, H: 11, c: 4, split: 2, upper: 'cream', lower: null})
 hull({z: -9, d: 5, y: 27, W: 11, H: 12, c: 5, split: 2, lower: null})
 hull({z: 11, d: 4, y: 27, W: 10, H: 11, c: 4, split: 2, lower: null})
 box('red', 0, 20, -9, 22, 13, 5)
 box('navy', 0, 13.5, 1, 16, 2, 18)
 box('ink', 0, 30, -10.8, 17, 10, 3)
 for (const s of sides) box('glow', s * 4, 30, -12.2, 3, 6, 1)
 box('cream', 0, 24.6, -12, 22, 3, 4)
 hoop({z: 3, d: 4, y: 27, W: 10, H: 12, c: 4, drop: 2}, 'leather')
 box('navy', 0, 39, -4, 8, 2, 6)
 box('gold', 0, 40, -4, 4, 2, 4)
 for (const s of sides) box('gold', s * 10.5, 26, 3, 2, 4, 6)

 box('ink', 0, 18.5, -11.2, 15, 8, 1)

 bone('door', 0, 14.5, -11.5)
 box('red', 0, 18.5, -12.5, 18, 9, 2)
 box('cream+envelope:1', 0, 18.5, -13.6, 11, 7, 1)
 bone('letter', 0, 18, -8)
 box('cream+envelope:13', 0, 18, -8.5, 11, 7, 1)

 bone('flag', 12, 29, -5)
 box('navy', 12.4, 29, -5, 4, 5, 5)
 box('gold', 14.4, 29, -5, 1, 2, 2)
 box('red', 12.8, 37, -5, 2, 13, 2)
 box('red', 12.8, 41, -.5, 2, 7, 9)

 for (const s of sides) for (const e of sides) {
  const name = (e < 0 ? 'front_' : 'rear_') + side(s)
  bone('leg_' + name, s * 7, 14, 1 + e * 7)
  within([s * 7, 14, 1 + e * 7], {roll: s * 9, pitch: e * 8}, () => {
   box('navy', 0, -2.5, 0, 5, 7, 5)
   box('navy', 0, -6, 0, 4, 4, 4)
  })
  const x = s * 8.4, z = 1 + e * 8.2
  box('cream', x, 4.6, z, 6, 6, 6)
  box('ink+toes:1', x, 1.5, z - .6, 7, 3, 8)
 }
}

const strider = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'deliver', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .5 * wave(u))
  p.turn('heart', 0, 3 * wave(u, .2))
  for (const {bone} of quad) {
   p.move(bone, 0, -.5 * wave(u))
   p.turn(bone, 0, -3 * wave(u, .2))
  }
  p.turn('flag', 5 * strike(u, .3, .05) - 5 * strike(u, .36, .05))
 },
 walk(p, u) {
  p.move('heart', 0, .9 + .7 * breath(2 * u))
  p.turn('heart', 0, 0, 3 * wave(u, .2))
  trot(p, u, 20, 1.6)
  p.turn('door', -3 * breath(2 * u))
  p.turn('flag', 6 * wave(u, .1, 2))
 },
 deliver(p, u) {
  const open = hold(u, .08, .24, .78, .92), show = hold(u, .28, .46, .62, .76)
  p.turn('flag', 88 * hold(u, .02, .14, .84, .97))
  p.turn('door', -94 * open)
  p.move('letter', 0, 2.5 * show, -13 * show)
  p.turn('letter', 12 * show + 5 * show * wave(u, 0, 5))
  p.turn('heart', -3 * open)
  for (const {bone} of quad) p.turn(bone, 3 * open)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 3 * k, 0, 3 * k)
  for (const {bone} of quad) p.turn(bone, -3 * k, 0, -3 * k)
  p.turn('door', -18 * k)
  p.turn('flag', 22 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), spread = smooth(u / .3), rest = smooth((u - .35) / .4), bump = strike(u, .52, .08)
  p.move('heart', 0, bump - 12 * fall)
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 6 * spread, 12 * fall - bump, -e * 2 * spread)
   p.turn(bone, 0, -s * e * 22 * fall)
  }
  p.turn('door', -82 * rest)
  p.turn('flag', 38 * rest)
 }
}

export default {
 id: 'postbox_strider',
 story: 'A postbox grew tired of waiting for letters. It now walks the quay on four legs and opens its door to anyone with a stamp.',
 role: 'Creature', health: 34, collision: {width: 1.4, height: 2.3}, yaw: .6, pitch: .18,
 egg: ['#b82e2e', '#1f475e'], build, motion: strider
}
