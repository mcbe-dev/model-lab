import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'

const {sin, cos, PI} = Math

export const id = 'mortar_hare'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'The hare from the moon came down with its mortar. It grinds fallen moonlight into the glaze that keeps the court blue.',
  role: 'Creature', health: 14, collision: {width: .8, height: 1.4}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 10, 2, null)
 box('marble', 0, 10, 4, 11, 10, 14)
 box('glaze', 0, 15, 5, 9, 3, 11)
 box('marble', 0, 12, -3, 9, 9, 6)
 box('ivory', 0, 7, -2.5, 7, 4, 5)
 box('marble', 0, 17, 5, 6, 2, 6)
 lotus(0, 17.5, 5)

 bone('tail', 0, 11, 11)
 box('ivory', 0, 11, 12.5, 4, 4, 3)

 bone('head', 0, 16, -4)
 box('marble', 0, 19, -6, 9, 8, 8)
 box('glaze', 0, 23, -5.5, 8, 2, 6)
 box('ivory', 0, 16.5, -7.5, 10, 3, 5)
 box('ivory', 0, 17, -10.5, 5, 3, 3)
 box('glaze', 0, 18.6, -12.3, 2, 1, 1)
 for (const s of sides) box('eye', s * 4.3, 20, -8, 3, 3, 3)
 for (const s of sides) {
  const roll = -s * 12, base = [s * 2.6, 23, -4]
  const at = d => [base[0], base[1] + d]
  bone('ear_' + side(s), ...base, 'head')
  box('marble', ...at(6), -4, 3, 12, 2, {roll, pivot: base})
  box('petal:2:10:90', ...at(5.5), -5.2, 1, 8, 1, {roll, pivot: base})
  box('glaze', ...at(12.5), -4, 3, 3, 2, {roll, pivot: base})
 }

 for (const s of sides) {
  bone('arm_' + side(s), s * 3.8, 12, -5)
  box('marble', s * 4, 9, -7.5, 3, 6, 3)
  box('ivory', s * 4, 6.5, -9.8, 3, 3, 3)
  bone('leg_' + side(s), s * 5, 10, 6)
  box('marble', s * 5.8, 8.5, 6, 4, 9, 9)
  box('marble', s * 5.8, 3.5, 7.5, 3, 4, 4)
  box('ivory', s * 5.8, 1, 4, 4, 2, 10)
 }

 bone('mortar', 0, 8, -12)
 box('cuff', 0, 6.5, -12, 8, 5, 7)
 box('marble', 0, 9.5, -12, 10, 2, 9)
 box('pearl', 0, 10.4, -12, 6, 1, 5)
 box('marble', 0, 3, -12, 5, 2, 4)
 const tilt = 22, foot = [-.8, 9, -12.5]
 const reach = d => [foot[0], foot[1] + d, foot[2]]
 bone('pestle', ...foot, 'mortar')
 box('ivory', ...reach(6), 2, 12, 2, {roll: tilt, pivot: foot})
 box('glaze', ...reach(12.5), 3, 3, 3, {roll: tilt, pivot: foot})
}

const hareLegs = sides.map(s => 'leg_' + side(s))
function ears(p, pitch, roll) {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, -s * roll)
}
export const motion = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'hop', length: 1, loop: true, travel: true},
  {key: 'pound', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u), 6 * wave(u, .2))
  p.turn('ear_right', 4 * wave(u, .1), 0, 3 * wave(u, .25))
  p.turn('ear_left', 4 * wave(u, .35), 0, -3 * wave(u, .5))
  p.turn('pestle', 0, 0, 4 * wave(u, .1))
  p.turn('tail', 0, 8 * wave(u, 0, 2))
 },
 hop(p, u) {
  const air = u < .2 || u > .8 ? 0 : sin(PI * (u - .2) / .6)
  const tip = u < .2 || u > .8 ? 0 : cos(PI * (u - .2) / .6)
  const crouch = hold(u, 0, .12, .16, .26) + hold(u, .74, .84, .88, 1)
  p.move('heart', 0, 7 * air - .8 * crouch)
  p.turn('heart', 10 * air * tip)
  for (const name of hareLegs) {
   p.move(name, 0, .8 * crouch)
   p.turn(name, -40 * air)
  }
  for (const s of sides) p.turn('arm_' + side(s), 10 * air)
  p.turn('mortar', 6 * air)
  ears(p, -24 * air - 8 * crouch, 4 * air)
  p.turn('tail', 14 * air)
 },
 pound(p, u) {
  const stand = hold(u, .02, .16, .84, .98)
  const beats = [.32, .5, .68].reduce((sum, at) => sum + hold(u, at - .12, at - .05, at - .03, at), 0)
  const thud = [.32, .5, .68].reduce((sum, at) => sum + strike(u, at, .05), 0)
  p.move('heart', 0, 1.2 * stand)
  p.turn('heart', 6 * stand)
  p.turn('head', 10 * thud - 4 * stand)
  p.move('pestle', 0, 4.5 * beats)
  p.turn('pestle', 0, 0, -10 * beats)
  for (const s of sides) p.turn('arm_' + side(s), -4 * stand - 3 * thud)
  p.move('mortar', 0, -.4 * thud)
  ears(p, 10 * thud, 6 * thud)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', -6 * k, 0, 4 * k)
  ears(p, -26 * k, 10 * k)
  p.turn('pestle', 0, 0, 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -3.4 * fall)
  for (const name of hareLegs) {
   const s = name.endsWith('right') ? -1 : 1
   p.move(name, s * 1.6 * fall, 3.4 * fall, 1.5 * fall)
  }
  for (const s of sides) p.move('arm_' + side(s), 0, 2 * fall)
  p.move('mortar', 0, 2.4 * fall, -1 * fall)
  p.turn('pestle', 0, 0, 40 * rest)
  p.turn('head', 10 * rest, 8 * rest)
  ears(p, -50 * rest, 14 * rest)
 }
}
