import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'
import {birdStep} from './gaits.mjs'

export const id = 'cobalt_magpie'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A magpie dipped tail first in cobalt glaze. It collects every shard that falls from the broken columns and chatters at anyone who walks too close to its hoard.',
  role: 'Creature', health: 8, collision: {width: .5, height: .8}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 8, 1, null)
 box('glaze', 0, 9, 1, 6, 6, 9)
 box('ivory', 0, 7.5, -.5, 5, 3, 6)
 box('marble', 0, 8, 4.5, 4, 3, 3)
 for (const s of sides) {
  bone('wing_' + side(s), s * 3.2, 11, -1)
  box('crest', s * 3.4, 9.5, 1.5, 1, 5, 8, {pitch: 8})
  box('ivory', s * 3.5, 9.5, -.5, 1, 2, 3, {pitch: 8})
 }

 bone('head', 0, 11, -3)
 box('glaze', 0, 13, -4.5, 5, 5, 5)
 box('ivory', 0, 12.5, -8, 1, 1, 3)
 for (const s of sides) box('eye', s * 2.6, 13.5, -5.5, 1, 3, 3)

 bone('tail', 0, 9, 5)
 box('glaze', 0, 9.6, 9.5, 3, 1, 9, {pitch: 14, pivot: [0, 9, 5]})
 box('petal:2:0:100', 0, 11.1, 15.5, 4, 1, 5, {pitch: 14, pivot: [0, 9, 5]})

 for (const s of sides) {
  bone('leg_' + side(s), s * 1.6, 6.5, 1)
  box('marble', s * 1.6, 6, 1, 2, 2, 2)
  bone('shin_' + side(s), s * 1.6, 5, 1, 'leg_' + side(s))
  box('banded', s * 1.6, 3, 1, 1, 4, 1)
  bone('foot_' + side(s), s * 1.6, 1, 1, 'shin_' + side(s))
  box('ivory', s * 1.6, .5, .3, 1, 1, 3)
  for (const a of [-30, 30]) box('ivory', s * 1.6 - Math.sin(a * Math.PI / 180) * 1.5, .5, -.4, 1, 1, 2, {yaw: a})
  box('ivory', s * 1.6, .5, 2.5, 1, 1, 2)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .6, loop: true},
  {key: 'peck', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .1 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .2), 18 * (hold(u, .1, .14, .3, .34) - hold(u, .5, .54, .7, .74)))
  p.turn('tail', 10 * hold(u, .8, .83, .86, .9) + 2 * wave(u))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
 },
 walk(p, u) {
  // Walk with the head held still, then thrust forward on each step, tail bobbing.
  p.move('heart', 0, .4 * breath(2 * u) - .2)
  const bob = u * 2 % 1
  p.move('head', 0, 0, -1 * smooth(bob / .4) + 1 * smooth((bob - .5) / .5))
  birdStep(p, u, 22, .8)
  p.turn('tail', 6 * wave(u, .2, 2))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(2 * u))
 },
 peck(p, u) {
  // Three quick pecks at a glaze shard, then a proud tail flick.
  const dip = hold(u, .05, .16, .62, .74)
  const taps = [.24, .36, .48].reduce((sum, at) => sum + strike(u, at, .06), 0)
  p.turn('heart', -26 * dip - 8 * taps)
  p.move('heart', 0, -.6 * dip)
  for (const s of sides) {
   p.turn('leg_' + side(s), 26 * dip + 8 * taps)
   p.move('leg_' + side(s), 0, .4 * dip)
  }
  p.turn('head', -20 * dip - 14 * taps)
  p.turn('tail', 18 * dip + 24 * hold(u, .78, .82, .86, .94))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 10 * hold(u, .78, .82, .86, .94))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 6 * k, 0, 6 * k)
  p.turn('head', -10 * k)
  p.turn('tail', 16 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 26 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -1.3 * fold)
  for (const s of sides) {
   p.turn('leg_' + side(s), -40 * fold)
   p.turn('shin_' + side(s), 80 * fold)
   p.turn('foot_' + side(s), -40 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 14 * rest)
  }
  p.turn('head', 20 * rest, 22 * rest)
  p.move('head', 0, -1.6 * rest)
  p.turn('tail', -6 * rest, 10 * rest)
 }
}
