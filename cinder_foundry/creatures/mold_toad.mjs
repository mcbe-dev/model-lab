import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, PI, floor} = Math

export function model(creature) {
 const {bone, box} = creature('mold_toad', {
  story: 'A broad toad that sat in an ingot mold until it fit. The mold still rides on its back, and its throat glows when it calls across the casting floor.',
  role: 'Creature', health: 18, collision: {width: .9, height: .9}, yaw: .62, pitch: .28
 })
 bone('heart', 0, 6, 2, null)
 box('iron', 0, 6.5, 2, 12, 7, 12)
 box('slate', 0, 10.5, 3, 10, 2, 8)
 box('pour', 0, 11.6, 3, 6, 1, 4)
 bone('head', 0, 8, -4)
 box('iron', 0, 9, -7.5, 13, 5, 7)
 for (const s of sides) {
  box('red', s * 4, 12.5, -7, 4, 3, 4)
  box('eye', s * 4, 12.5, -9.2, 3, 2, 1)
 }
 bone('jaw', 0, 6.5, -4.5, 'head')
 box('slate', 0, 6, -8, 12, 2, 7)
 bone('throat', 0, 5, -6, 'head')
 box('lava', 0, 4.5, -8, 6, 2, 4)
 for (const s of sides) {
  bone('leg_front_' + side(s), s * 5, 5, -2)
  box('iron', s * 6, 3, -3, 3, 5, 3)
  box('slate', s * 6.5, .5, -4.5, 4, 1, 4)
  bone('leg_rear_' + side(s), s * 5, 6, 6)
  box('red', s * 7, 5, 5.5, 4, 5, 7)
  bone('foot_rear_' + side(s), s * 7, 2.5, 3, 'leg_rear_' + side(s))
  box('iron', s * 7, 2, 5, 3, 3, 5)
  box('slate', s * 7.5, .5, 1.5, 4, 1, 5)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'hop', length: .9, loop: true, travel: true},
  {key: 'croak', length: 2.6, gesture: true}, hit, death(1.8)
 ],
 throat(p, k) {
  p.grow('throat', 1 + .45 * k, 1 + .6 * k, 1 + .4 * k)
  p.move('throat', 0, -.4 * k)
 },
 legs(p, front, rear, foot) {
  for (const s of sides) {
   p.turn('leg_front_' + side(s), front)
   p.turn('leg_rear_' + side(s), rear)
   p.turn('foot_rear_' + side(s), foot)
  }
 },
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(2 * u))
  motion.throat(p, .3 * breath(2 * u))
  p.turn('head', 1.5 * wave(u, .1), 6 * hold(u, .2, .3, .5, .6))
  p.turn('jaw', -2 * hold(u, .75, .78, .82, .86))
 },
 hop(p, u) {
  const air = sin(PI * smooth(u / .7)), push = hold(u, 0, .12, .3, .5), reach = hold(u, .2, .4, .6, .8)
  p.turn('heart', 14 * push - 12 * reach)
  p.move('heart', 0, 6 * air)
  motion.legs(p, 30 * reach - 6 * push, -40 * push + 20 * reach, 50 * push - 10 * reach)
  p.turn('head', -6 * push + 6 * reach)
  p.land(1 - air, /leg_|foot_/)
 },
 croak(p, u) {
  const k = hold(u, .04, .14, .86, .96), call = k * lift(u, .1, 3) ** 2
  p.turn('heart', -6 * k)
  p.turn('head', -8 * k)
  motion.throat(p, call)
  p.turn('jaw', -3 * call)
  motion.legs(p, 8 * k, 0, 0)
  p.land(1, /leg_|foot_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 8 * k, 0, 6 * k)
  p.turn('jaw', -8 * k)
  motion.throat(p, .5 * k)
  motion.legs(p, 10 * k, -10 * k, 10 * k)
  p.land(1, /leg_|foot_/)
 },
 death(p, u) {
  const hop = hold(u, 0, .12, .16, .3), fall = drop((u - .16) / .3), rest = smooth((u - .4) / .3)
  p.turn('heart', 10 * hop, 0, 160 * fall - 6 * bounce(u, .5, .08))
  p.turn('head', -8 * rest)
  p.turn('jaw', -10 * rest)
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 20 * rest, 0, -s * 30 * rest)
   p.turn('leg_rear_' + side(s), -10 * rest, 0, -s * 24 * rest)
   p.turn('foot_rear_' + side(s), 30 * rest)
  }
  motion.throat(p, .3 * hop)
  p.land()
 }
}
