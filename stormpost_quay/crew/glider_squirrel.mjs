import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death, quad, ears, slump} from '../curves.mjs'

function build({bone, box, within}) {
 bone('heart', 0, 7, 2, null)
 box('slate', 0, 8, 2, 7, 6, 11)
 box('cream', 0, 5.4, 2, 5, 1, 9)
 box('red', 0, 9.5, -3.5, 8, 4, 2)
 for (const s of sides) {
  bone('cape_' + side(s), s * 3.5, 7, 2)
  box('slate', s * 5, 6.5, 2, 3, 1, 9)
  box('cream', s * 6.2, 6.5, 2, 1, 1, 7)
 }
 bone('head', 0, 10, -3)
 box('slate', 0, 12, -6, 7, 6, 6)
 box('cream', 0, 10.5, -8.6, 5, 2, 2)
 box('pink', 0, 11.6, -9.4, 1, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2, 13, -9.2, 2, 2, 1)
 box('leather', 0, 15.4, -5.5, 8, 1, 2)
 for (const s of sides) box('lens', s * 1.8, 15.8, -8, 2, 2, 1, {pitch: 20})
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.5, 15, -4.5, 'head')
  box('slate', s * 2.5, 16, -4.5, 2, 3, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -1], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 2.5, 5, z)
  box('slate', s * 2.5, 3, z, 2, 4, 2)
  box('ink', s * 2.5, .5, z - .5, 2, 1, 3)
 }
 bone('tail_0', 0, 10, 7.5)
 within([0, 10, 7.5], {pitch: -30}, () => {
  box('slate', 0, 0, 2.5, 6, 2, 5)
  bone('tail_1', 0, 0, 4.5, 'tail_0')
  within([0, 0, 4.5], {pitch: -45}, () => {
   box('slate', 0, 0, 3, 7, 2, 6)
   box('cream', 0, 0, 6.5, 6, 2, 1)
  })
 })
}

const squirrel = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, step: .05}, {key: 'scamper', length: .5, loop: true, travel: true},
  {key: 'glide', length: 2.4, gesture: true, step: .05}, hit(), death(1.6)
 ],
 capes(p, roll, pitch = 0) {
  for (const s of sides) {
   p.turn('cape_' + side(s), pitch, 0, s * roll)
   p.move('cape_' + side(s), s * roll / 30, roll / 60)
  }
 },
 tail(p, u, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw * wave(u))
  p.turn('tail_1', pitch * .6, yaw * 1.3 * wave(u, .15))
 },
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  const nibble = strike(u, .3, .03) + strike(u, .36, .03) + strike(u, .42, .03)
  p.turn('head', 2 * wave(u, .1) + 4 * nibble, 12 * hold(u, .6, .64, .8, .84))
  ears(p, 6 * strike(u, .7, .05), 0)
  squirrel.tail(p, u, 6, 4 * wave(u, .2, 2))
 },
 scamper(p, u) {
  p.move('heart', 0, .6 * lift(u, .25))
  p.turn('heart', 4 * wave(u, .1))
  for (const {bone, e} of quad) {
   const delay = e > 0 ? 0 : .45
   p.turn(bone, 34 * wave(u, delay))
   p.move(bone, 0, .9 * lift(u, delay))
  }
  p.turn('head', -4 * wave(u, .2))
  ears(p, -10, 0)
  squirrel.tail(p, u, 4, -12 + 8 * wave(u, .3))
 },
 glide(p, u) {
  const air = hold(u, .2, .4, .6, .78), crouch = strike(u, .16, .08) + strike(u, .82, .08)
  p.move('heart', 0, 7 * air - .8 * crouch)
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 1.2 * air, .8 * crouch + .6 * air, -e * 1 * air)
   p.turn(bone, e * 30 * air, 0, -s * 20 * air)
  }
  squirrel.capes(p, 50 * air)
  p.turn('heart', -6 * air)
  p.turn('head', 8 * air)
  ears(p, -14 * air, 0)
  squirrel.tail(p, u, 4 * air, -20 * air)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, .6 * k, .8 * k)
  p.turn('head', 8 * k, 10 * k)
  ears(p, -16 * k, 0)
  squirrel.capes(p, 12 * k)
  squirrel.tail(p, u, 10, 10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  slump(p, fall, 4.2, 2.6, 1.2)
  squirrel.capes(p, 20 * rest)
  p.move('head', 0, -.4 * rest, -.4 * rest)
  p.turn('head', -6 * rest, 10 * rest, 8 * rest)
  ears(p, -14 * rest, 0)
  p.turn('tail_0', -26 * rest, 10 * rest)
  p.turn('tail_1', -20 * rest, 8 * rest)
 }
}

export default {
 id: 'glider_squirrel',
 story: 'A flying squirrel glides the urgent notes from the mooring masts to the counter. It wears goggles for the landings, which are frequent and sudden.',
 role: 'Creature', health: 8, collision: {width: .6, height: .9}, yaw: .68, pitch: .24,
 egg: ['#6e7789', '#ece0cb'], build, motion: squirrel
}
