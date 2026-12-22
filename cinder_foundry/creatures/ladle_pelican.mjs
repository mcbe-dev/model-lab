import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('ladle_pelican', {
  story: 'Its bill is a casting ladle and the pouch below it never cools. It waddles to the molds at the end of every pour and tips in what is left.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.7}, yaw: .7, pitch: .18
 })
 bone('heart', 0, 11, 2, null)
 box('iron', 0, 13.5, 3, 9, 9, 13)
 box('ivory', 0, 14, -3.8, 7, 5, 1)
 box('ivory', 0, 10.5, -3.8, 5, 2, 1)
 box('steel', 0, 15, 11, 7, 4, 5, {pitch: 15})
 for (const s of sides) {
  bone('wing_' + side(s), s * 4.5, 17, -1)
  box('red', s * 5.2, 14, 4, 2, 7, 11)
  box('stripes', s * 5.4, 13, 10.5, 2, 4, 4)
 }
 bone('neck', 0, 17, -2)
 box('iron', 0, 20.5, -3.5, 4, 8, 4)
 bone('head', 0, 24, -4, 'neck')
 box('iron', 0, 26, -5, 6, 6, 7)
 box('red', 0, 29.5, -4, 4, 1, 5)
 for (const s of sides) box('eye', s * 2, 27.5, -8.7, 2, 2, 1)
 box('steel', 0, 25, -13.5, 3, 2, 10)
 box('ivory', 0, 24.5, -19, 3, 3, 2)
 bone('pouch', 0, 24, -8, 'head')
 box('steel', 0, 22, -13, 5, 3, 9)
 box('lava', 0, 23.6, -13, 3, 1, 7)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2.5, 9, 3)
  box('bill', s * 2.5, 7.5, 3, 2, 5, 2)
  bone('shin_' + side(s), s * 2.5, 5.5, 3, 'leg_' + side(s))
  box('bill', s * 2.5, 3.5, 3, 2, 5, 2)
  bone('foot_' + side(s), s * 2.5, 1, 3, 'shin_' + side(s))
  box('bill', s * 2.5, .5, 2, 3, 1, 3)
  for (const t of [-1.5, 0, 1.5]) box('bill', s * 2.5 + t, .5, -.5 - (t ? 0 : .5), 1, 1, 2 + (t ? 0 : 1))
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.4, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'pour', length: 2.6, gesture: true}, hit, death(2)
 ],
 wings(p, roll, pitch = 0) {
  for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
 },
 stance(p, pitch) {
  p.turn('heart', pitch)
  for (const s of sides) p.turn('leg_' + side(s), -pitch)
 },
 idle(p, u) {
  p.move('heart', 0, -.25 * breath(u))
  for (const s of sides) p.move('leg_' + side(s), 0, .25 * breath(u))
  p.turn('neck', 2 * wave(u, .1), 8 * hold(u, .1, .2, .42, .5) - 8 * hold(u, .56, .66, .84, .92))
  p.turn('head', -2 * wave(u, .15))
  p.turn('pouch', -3 * lift(u, .3, 2) ** 3)
  motion.wings(p, 2 * breath(u) + 16 * hold(u, .7, .74, .78, .84))
 },
 walk(p, u) {
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 4 * lift(u, delay))
   p.turn('shin_' + side(s), -26 * lift(u, delay + .1))
   p.turn('foot_' + side(s), 22 * lift(u, delay + .15) - 6 * wave(u, delay))
  }
  p.turn('heart', 2 * wave(u, .1, 2), 5 * wave(u), 5 * wave(u, .25))
  p.move('neck', 0, 0, -1.2 * wave(u, .1, 2))
  p.turn('neck', -4 + 5 * wave(u, .1, 2))
  p.turn('head', 4 - 5 * wave(u, .1, 2))
  motion.wings(p, 6 + 4 * wave(u, .2, 2))
  p.land(1, /foot_|shin_/)
 },
 pour(p, u) {
  const k = hold(u, .06, .26, .74, .94), tip = k * hold(u, .3, .4, .62, .7)
  motion.stance(p, -14 * k)
  p.turn('neck', -16 * k)
  p.turn('head', -10 * k - 26 * tip, 0, 4 * tip * wave(u, 0, 6))
  p.turn('pouch', -8 * tip)
  motion.wings(p, 10 * k + 6 * tip)
  p.land(1, /foot_/)
 },
 hit(p, u) {
  const k = recoil(u)
  motion.stance(p, 10 * k)
  p.turn('neck', 16 * k, 10 * k)
  p.turn('head', -8 * k)
  p.turn('pouch', -10 * k)
  motion.wings(p, 40 * k)
  p.land(1, /foot_/)
 },
 death(p, u) {
  const sway = hold(u, 0, .12, .2, .34), knees = drop((u - .14) / .26), fall = drop((u - .32) / .3), rest = smooth((u - .58) / .3)
  p.turn('heart', 6 * sway - 8 * knees, 0, 80 * fall - 4 * bounce(u, .64, .07))
  for (const s of sides) {
   p.turn('leg_' + side(s), 8 * sway + 30 * knees - (s > 0 ? 18 : 8) * rest)
   p.turn('shin_' + side(s), -60 * knees + 26 * rest)
  }
  p.turn('neck', 10 * sway - 8 * knees + 6 * rest, 0, -6 * rest)
  p.turn('head', -8 * sway + 10 * rest, -10 * rest)
  p.turn('pouch', -12 * rest)
  motion.wings(p, 30 * hold(u, .1, .25, .4, .6) + 10 * rest)
  p.land()
 }
}
