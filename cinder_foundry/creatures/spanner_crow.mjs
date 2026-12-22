import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death, flap} from '../curves.mjs'
import {strut} from '../poses.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('spanner_crow', {
  story: 'A crow that steals wrenches from the tool rack and hides them in the stack. It struts back with one in its beak and taps it on every bolt it passes.',
  role: 'Creature', health: 12, collision: {width: .6, height: 1.2}, yaw: .7, pitch: .2
 })
 bone('heart', 0, 11, 2, null)
 box('iron', 0, 12, 2, 6, 6, 10)
 box('slate', 0, 10.5, -3.2, 4, 3, 1)
 box('steel', 0, 13, 9.5, 4, 1, 6, {pitch: -15})
 for (const s of sides) {
  bone('wing_' + side(s), s * 3, 14, 0)
  box('red', s * 3.4, 12.5, 3.5, 1, 5, 9)
  box('stripes', s * 3.6, 12, 7, 1, 3, 3)
 }
 bone('head', 0, 15, -2)
 box('iron', 0, 16.5, -3.5, 5, 5, 5)
 box('red', 0, 19.5, -3, 3, 1, 3)
 for (const s of sides) box('eye', s * 1.5, 17.5, -6.2, 2, 2, 1)
 box('steel', 0, 15.5, -7.5, 2, 2, 3)
 bone('spanner', 0, 15.5, -8, 'head')
 box('steel', 0, 15.5, -9, 5, 1, 1)
 box('plate', 3.5, 15.5, -9, 3, 1, 3)
 box('plate', -3, 15.5, -9, 2, 1, 2)
 for (const s of sides) {
  bone('leg_' + side(s), s * 1.8, 9.5, 3)
  box('slate', s * 1.8, 8, 3, 1, 4, 1)
  bone('shin_' + side(s), s * 1.8, 6, 3, 'leg_' + side(s))
  box('steel', s * 1.8, 3.5, 3, 1, 5, 1)
  bone('foot_' + side(s), s * 1.8, 1, 3, 'shin_' + side(s))
  box('slate', s * 1.8, .5, 1.5, 3, 1, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'tap', length: 2.4, gesture: true}, hit, death(1.8)
 ],
 wings(p, roll, pitch = 0) {
  for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
 },
 stance(p, pitch) {
  p.turn('heart', pitch)
  for (const s of sides) p.turn('leg_' + side(s), -pitch)
 },
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(u))
  for (const s of sides) p.move('leg_' + side(s), 0, .2 * breath(u))
  p.turn('head', 3 * wave(u, .1), 16 * hold(u, .1, .14, .3, .34) - 16 * hold(u, .5, .54, .7, .74), 10 * hold(u, .8, .84, .9, .94))
  p.turn('spanner', 0, 6 * wave(u, .2))
  motion.wings(p, 2 * breath(u) + 14 * hold(u, .6, .63, .66, .7))
 },
 walk(p, u) {
  strut(p, u, 26, 30)
  p.turn('heart', 2 * wave(u, .1, 2), 6 * wave(u), 4 * wave(u, .25))
  const bob = (2 * u + .3) % 1
  p.move('head', 0, 0, bob < .3 ? -1.6 * smooth(bob / .3) : -1.6 * (1 - (bob - .3) / .7))
  p.turn('spanner', 0, 5 * wave(u, .3))
  motion.wings(p, 4 + 3 * wave(u, .2, 2))
  p.land(1, /foot_|shin_/)
 },
 tap(p, u) {
  const k = hold(u, .06, .2, .8, .94), taps = k * lift(u, .05, 4) ** 4
  motion.stance(p, -24 * k - 10 * taps)
  p.turn('head', -20 * k - 16 * taps)
  p.turn('spanner', -6 * taps)
  motion.wings(p, 6 * k)
  for (const s of sides) p.turn('shin_' + side(s), 10 * k)
  p.land(1, /foot_/)
 },
 hit(p, u) {
  const k = recoil(u)
  motion.stance(p, -12 * k)
  p.turn('head', -14 * k, 14 * k)
  p.turn('spanner', 0, 20 * k)
  motion.wings(p, 46 * k)
  p.land(1, /foot_/)
 },
 death(p, u) {
  const flap = hold(u, 0, .1, .2, .34), knees = drop((u - .14) / .26), fall = drop((u - .32) / .3), rest = smooth((u - .58) / .3)
  p.turn('heart', -6 * flap - 8 * knees, 0, -80 * fall + 4 * bounce(u, .64, .07))
  for (const s of sides) {
   p.turn('leg_' + side(s), -30 * knees + (s < 0 ? 18 : 8) * rest)
   p.turn('shin_' + side(s), 60 * knees - 26 * rest)
  }
  p.turn('head', 10 * flap - 10 * rest, -8 * rest)
  p.turn('spanner', 0, 30 * rest)
  motion.wings(p, 50 * flap + 14 * rest)
  p.land()
 }
}
