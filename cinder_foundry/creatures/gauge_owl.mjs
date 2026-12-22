import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death, flap} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {round} = Math

export function model(creature) {
 const {bone, box} = creature('gauge_owl', {
  story: 'Its eyes are a pair of pressure gauges and it reads the boilers all night from the top of the stack. When a needle climbs it turns its head right round to find the leak.',
  role: 'Creature', health: 16, collision: {width: .7, height: 1.6}, yaw: .55, pitch: .16
 })
 bone('heart', 0, 10, 2, null)
 box('iron', 0, 11, 2, 9, 10, 9)
 box('bib', 0, 11, -2.6, 7, 8, 1)
 box('steel', 0, 9, 7, 5, 4, 2, {pitch: 20})
 for (const s of sides) {
  bone('wing_' + side(s), s * 4.6, 15, 2)
  box('red', s * 5, 11.5, 2.5, 1, 8, 7)
  box('stripes', s * 5.2, 9, 4, 1, 3, 4)
 }
 bone('head', 0, 16, 1)
 box('iron', 0, 20, 1, 10, 8, 9)
 box('red', 0, 24.5, 1, 8, 1, 7)
 for (const s of sides) {
  box('plate', s * 2.5, 20.5, -3.8, 4, 4, 1)
  box('eye', s * 2.5, 20.5, -4.6, 2, 2, 1)
  box('red', s * 4, 25.5, 2, 2, 3, 2)
 }
 box('ivory', 0, 18, -4, 1, 2, 1)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 7, 1)
  box('slate', s * 2, 4.5, 1, 2, 5, 2)
  bone('foot_' + side(s), s * 2, 2, 1, 'leg_' + side(s))
  box('ivory', s * 2, 1, -.5, 3, 2, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'swivel', length: 3, gesture: true}, hit, death(2)
 ],
 wings(p, roll, pitch = 0) {
  for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, -.25 * breath(u))
  for (const s of sides) p.move('leg_' + side(s), 0, .25 * breath(u))
  p.turn('head', 2 * wave(u, .1), 26 * hold(u, .12, .18, .34, .4) - 22 * hold(u, .56, .62, .78, .84), 6 * hold(u, .44, .48, .52, .56))
  motion.wings(p, 1.5 * breath(u))
 },
 walk(p, u) {
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 18 * wave(u, delay) + 6 * lift(u, delay))
   p.turn('foot_' + side(s), 26 * lift(u, delay + .1) ** 2 - 8 * wave(u, delay))
  }
  p.turn('heart', 0, 6 * wave(u), 7 * wave(u))
  p.turn('head', 0, -5 * wave(u), -6 * wave(u))
  motion.wings(p, 6 + 6 * lift(u, .25, 2))
  p.land(1, /foot_/)
 },
 swivel(p, u) {
  const turn = hold(u, .08, .3, .44, .6) - hold(u, .5, .66, .8, .94)
  p.turn('head', 0, 150 * turn, 8 * hold(u, .3, .34, .4, .44))
  motion.wings(p, 4 * hold(u, .1, .2, .8, .9))
  p.move('heart', 0, .4 * hold(u, .3, .34, .38, .44))
  p.land(1, /foot_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', -10 * k)
  p.turn('head', -10 * k, 18 * k)
  motion.wings(p, 50 * k)
  p.land(1, /foot_/)
 },
 death(p, u) {
  const flap = hold(u, 0, .1, .2, .34), fall = drop((u - .2) / .32), rest = smooth((u - .5) / .3)
  p.turn('heart', -6 * flap, 0, 84 * fall - 5 * bounce(u, .6, .07))
  p.turn('head', 8 * rest, 14 * rest)
  motion.wings(p, 54 * flap + 12 * rest)
  for (const s of sides) p.turn('leg_' + side(s), (s > 0 ? 24 : 8) * rest)
  p.land()
 }
}
