import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, hit, death} from '../curves.mjs'

export const id = 'glaze_peacock'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A peacock painted in a single breath of cobalt. Its train carries the eyes of every lantern in the court, and it opens them all at once to stare down the moon.',
  role: 'Creature', health: 18, collision: {width: .8, height: 2}, yaw: .5, pitch: .18
 })
 bone('heart', 0, 16, 1, null)
 box('glaze', 0, 17, 1, 9, 9, 13)
 box('marble', 0, 15, -1, 7, 5, 8)
 box('glaze', 0, 21, -4, 7, 4, 5, {pitch: 20})
 box('glaze', 0, 17, 10, 6, 5, 6, {pitch: -16})
 for (const s of sides) {
  bone('wing_' + side(s), s * 4.5, 20, -2)
  box('crest', s * 5, 17, 2, 2, 8, 12, {pitch: 10})
  box('marble', s * 5, 15, 9, 1, 4, 6, {pitch: 20})
 }

 bone('neck', 0, 21, -5)
 box('glaze', 0, 25, -6, 4, 9, 4, {pitch: 10})
 bone('head', 0, 29, -7, 'neck')
 box('glaze', 0, 31, -8, 6, 5, 6)
 box('ivory', 0, 30.5, -12, 2, 2, 3)
 for (const s of sides) box('eye', s * 3.1, 31.5, -9, 1, 3, 3)
 for (const [x, roll] of [[-1.5, 16], [0, 0], [1.5, -16]]) {
  box('ivory', x, 36, -8, 1, 4, 1, {roll, pivot: [x, 34, -8]})
  box('pearl', x - Math.sin(roll * Math.PI / 180) * 3, 38.5, -8, 2, 2, 1, {roll, pivot: [x, 34, -8]})
 }

 bone('fan', 0, 20, 10)
 for (let i = -3; i <= 3; i++) {
  box('plume', 0, 30, 11 + Math.abs(i) * .3, 6, 22, 0, {roll: i * 22, pitch: 16, pivot: [0, 20, 11]})
 }

 for (const s of sides) {
  bone('leg_' + side(s), s * 2.5, 14, 2)
  box('marble', s * 2.5, 12.5, 2, 4, 5, 5)
  bone('shin_' + side(s), s * 2.5, 10, 2, 'leg_' + side(s))
  box('banded', s * 2.5, 5.5, 2, 2, 9, 2)
  bone('foot_' + side(s), s * 2.5, 1, 2, 'shin_' + side(s))
  box('ivory', s * 2.5, .5, 1, 2, 1, 4)
  for (const a of [-30, 30]) box('ivory', s * 2.5 - Math.sin(a * Math.PI / 180) * 2.5, .5, -.2, 1, 1, 4, {yaw: a})
  box('ivory', s * 2.5, .5, 4.5, 1, 1, 3)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'display', length: 3.2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.turn('neck', 2 * wave(u))
  p.turn('head', 3 * wave(u, .2), 10 * wave(u, .1) * hold(u, .15, .3, .55, .7))
  p.turn('fan', 2 * wave(u, .3))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
 },
 walk(p, u) {
  p.move('heart', 0, .6 * breath(2 * u) - .3)
  // Birds hold the head still, then thrust it forward with each step.
  const bob = u * 2 % 1
  p.move('neck', 0, 0, -1.6 * smooth(bob / .4) + 1.6 * smooth((bob - .5) / .5))
  p.turn('neck', 6 * smooth(bob / .4) - 6 * smooth((bob - .5) / .5))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   const thigh = 20 * wave(u, delay) + 10 * lift(u, delay), shin = -30 * lift(u, delay)
   p.turn('leg_' + side(s), thigh)
   p.turn('shin_' + side(s), shin)
   p.turn('foot_' + side(s), -thigh - shin)
   p.move('leg_' + side(s), 0, .4 + 1 * lift(u, delay))
   p.turn('wing_' + side(s), 0, 0, s * 2 * breath(2 * u))
  }
  p.turn('fan', 0, 4 * wave(u), 3 * wave(u, .25))
 },
 display(p, u) {
  const open = hold(u, .05, .25, .8, .95), rattle = hold(u, .3, .36, .62, .7)
  p.turn('fan', -14 * open + 2 * rattle * wave(u, 0, 24))
  p.move('fan', 0, 1.5 * open)
  p.turn('heart', 0, 24 * wave(u, .25) * hold(u, .25, .35, .65, .8))
  p.turn('neck', -8 * open)
  p.turn('head', 6 * open)
  for (const s of sides) p.turn('wing_' + side(s), -10 * open, 0, s * 10 * open)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 12 * k)
  p.turn('head', -10 * k)
  p.turn('fan', 8 * k, 0, 6 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 18 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -3 * fold + 1.5 * fold * (1 - fold))
  for (const s of sides) {
   p.turn('leg_' + side(s), -40 * fold)
   p.turn('shin_' + side(s), 80 * fold)
   p.turn('foot_' + side(s), -40 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 14 * rest)
  }
  p.turn('fan', 50 * rest, 0, 10 * rest)
  p.turn('neck', -50 * rest)
  p.turn('head', 30 * rest, 18 * rest)
 }
}
