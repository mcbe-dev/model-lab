import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death, puffs, pairs, trot} from '../curves.mjs'
import {dogEars} from '../poses.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('bellows_bulldog', {
  story: 'A squat guard dog with a pair of forge bellows strapped to its ribs. When it huffs, the bellows fold and a blast of soot rolls out of its jowls.',
  role: 'Creature', health: 36, collision: {width: 1, height: 1.2}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 10, 2, null)
 box('iron', 0, 10.5, 2, 11, 8, 14)
 box('guard', 0, 15, 3, 10, 2, 10)
 box('grate', 0, 10, -5.5, 7, 5, 1)
 box('slate', 0, 6, 2, 9, 1, 11)
 for (const s of sides) {
  bone('bellows_' + side(s), s * 5.5, 10.5, 3)
  box('plank', s * 6.5, 10.5, 3, 2, 6, 9)
  box('red', s * 7.5, 10.5, 3, 1, 4, 7)
  box('steel', s * 7.5, 10.5, -2, 1, 2, 2)
 }
 bone('tail', 0, 13, 9)
 box('red', 0, 14, 9.5, 2, 2, 2, {pitch: 30})
 bone('head', 0, 13, -5)
 box('iron', 0, 13.5, -8.5, 11, 8, 7)
 box('red', 0, 18, -8.5, 9, 1, 6)
 box('muzzle', 0, 11, -13.5, 9, 6, 3)
 box('slate', 0, 13.5, -15.2, 3, 1, 1)
 for (const s of sides) {
  box('eye', s * 3, 15, -12.2, 2, 2, 1)
  box('red', s * 4.2, 10, -13, 2, 4, 4)
  box('ivory', s * 2, 13.5, -15.3, 1, 1, 1)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 17, -8, 'head')
  box('red', s * 5.5, 17, -8, 3, 2, 4, {roll: -s * 20, pivot: [s * 4.5, 17, -8]})
 }
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 11, -16, 'head')
  box('smoke', 0, 11, -16, 4 - i, 4 - i, 4 - i)
 }
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 8, z)
  box('iron', s * 4, 4.5, z, 3, 7, 3)
  box('red', s * 4, 6, z, 4, 2, 4)
  box('slate', s * 4, 1, z - .5, 4, 2, 4)
 }
}

const bulldogSmoke = [0, 1, 2].map(i => 'smoke_' + i)

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'huff', length: 2.4, gesture: true}, hit, death(2)
 ],
 bellows(p, squeeze) {
  for (const s of sides) {
   p.grow('bellows_' + side(s), 1 - .45 * squeeze, 1, 1)
   p.move('bellows_' + side(s), -s * 1.2 * squeeze)
  }
 },
 idle(p, u) {
  p.move('heart', 0, -.3 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .3 * breath(u))
  motion.bellows(p, .25 * breath(u))
  p.turn('head', 2 * wave(u, .1), 10 * hold(u, .15, .25, .45, .55))
  dogEars(p, 0, 4 * breath(u - .2))
  p.turn('tail', 0, 26 * hold(u, .62, .66, .8, .86) * wave(u, 0, 12))
  puffs(p, bulldogSmoke, u, {cycles: 1, strength: .5 * hold(u, .1, .2, .3, .45), travel: [0, 2, -3]})
 },
 walk(p, u) {
  trot(p, u, 24, 1.2)
  p.turn('heart', 1.5 * wave(u, .2, 2), 0, 3 * wave(u))
  p.turn('head', 2 * wave(u, .1, 2), 0, -2 * wave(u))
  motion.bellows(p, .2 * breath(2 * u))
  dogEars(p, 4 * wave(u, .3, 2))
  p.turn('tail', 0, 18 * wave(u, 0, 2))
  p.land(1, /leg_/)
 },
 huff(p, u) {
  const k = hold(u, .06, .2, .8, .94), pump = k * lift(u, .3, 3) ** 2
  p.turn('heart', -4 * k)
  p.turn('head', 10 * k - 8 * pump)
  motion.bellows(p, .2 * k + .5 * pump)
  dogEars(p, -10 * pump, 6 * pump)
  puffs(p, bulldogSmoke, u, {cycles: 3, strength: 1.2 * k, travel: [0, 3, -9], offset: .15})
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', 8 * k, 10 * k)
  p.move('heart', 0, 0, 1.4 * k)
  motion.bellows(p, .5 * k)
  dogEars(p, 14 * k, 10 * k)
  p.turn('tail', -10 * k)
  puffs(p, bulldogSmoke, u, {cycles: 1, strength: k, travel: [0, 3, -5]})
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .18) / .34), rest = smooth((u - .48) / .3)
  p.turn('heart', -5 * sag, 0, 8 * sag - 84 * fall + 5 * bounce(u, .59, .07))
  p.turn('head', -8 * sag + 6 * rest, 6 * rest)
  motion.bellows(p, .6 * rest)
  dogEars(p, 6 * rest, 10 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 12 * rest * (s > 0 ? 1 : .5))
  puffs(p, bulldogSmoke, u, {cycles: 1, strength: 1 - smooth(u / .5), travel: [0, 4, -4]})
  p.land()
 }
}
