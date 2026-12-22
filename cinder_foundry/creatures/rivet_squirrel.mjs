import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, PI, min} = Math

export function model(creature) {
 const {bone, box} = creature('rivet_squirrel', {
  story: 'It hoards dropped rivets in the rafters and sits up on the beam to polish the best one. The tip of its tail glows like a rivet fresh from the forge.',
  role: 'Creature', health: 8, collision: {width: .5, height: .9}, yaw: .55, pitch: .2
 })
 bone('heart', 0, 5, 2, null)
 box('iron', 0, 6, 2, 5, 6, 7)
 box('ivory', 0, 6, -1.6, 3, 4, 1)
 bone('head', 0, 9, -.5)
 box('iron', 0, 11, -1, 5, 5, 5)
 box('muzzle', 0, 10, -4, 3, 2, 1)
 for (const s of sides) {
  box('eye', s * 1.5, 11.5, -3.7, 2, 2, 1)
  box('red', s * 1.8, 14, -.5, 1, 2, 1)
 }
 bone('paws', 0, 8, -1.5)
 for (const s of sides) box('iron', s * 1.5, 6, -2.5, 1, 4, 1)
 box('steel', 0, 5, -3.5, 2, 2, 1)
 box('plate', 0, 6.5, -3.5, 1, 1, 1)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 4.5, 3.5)
  box('iron', s * 2.5, 2.5, 3.5, 2, 4, 4)
  box('slate', s * 2.5, .5, 1.5, 2, 1, 4)
 }
 bone('tail_0', 0, 5, 5)
 box('red', 0, 8.5, 7, 4, 7, 3)
 bone('tail_1', 0, 12, 7.5, 'tail_0')
 box('red', 0, 14, 6.5, 4, 4, 4)
 box('lamp', 0, 15.5, 4, 2, 2, 2)
}

export const motion = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'hop', length: .6, loop: true, travel: true},
  {key: 'polish', length: 2.6, gesture: true}, hit, death(1.6)
 ],
 tail(p, pitch, yaw = 0) {
  p.turn('tail_0', pitch, yaw)
  p.turn('tail_1', pitch * 1.4, yaw * .6)
 },
 idle(p, u) {
  p.move('heart', 0, .15 * breath(2 * u))
  p.turn('head', 3 * wave(u, .1), 14 * hold(u, .08, .14, .3, .36) - 12 * hold(u, .5, .56, .66, .72), 8 * hold(u, .8, .84, .9, .96))
  p.turn('paws', 4 * breath(2 * u))
  motion.tail(p, 3 * wave(u), 6 * wave(u, .2))
 },
 hop(p, u) {
  const air = sin(PI * min(1, u / .6)) * (u < .6 ? 1 : 0), tuck = lift(u, .15)
  p.turn('heart', -10 * wave(u, .05))
  for (const s of sides) p.turn('leg_' + side(s), 30 * wave(u, .1) + 10 * tuck)
  p.turn('paws', 40 * hold(u, .4, .55, .85, 1) + 12 * air)
  motion.tail(p, 5 + 8 * wave(u, .2), 0)
  p.turn('head', 6 * wave(u, .1))
  p.land(1, /leg_|paws/)
  p.move('heart', 0, 3.5 * air, 0)
 },
 polish(p, u) {
  const k = hold(u, .06, .2, .8, .94), rub = k * wave(u, 0, 10)
  p.turn('paws', 34 * k, 14 * rub)
  p.turn('head', 16 * k, 0, 4 * rub)
  p.turn('heart', -4 * k)
  motion.tail(p, 8 * k, 8 * k * wave(u, .1, 4))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', -8 * k)
  p.move('heart', 0, 1 * k, 1.2 * k)
  p.turn('head', 10 * k, 12 * k)
  p.turn('paws', 20 * k)
  motion.tail(p, 16 * k, 10 * k)
 },
 death(p, u) {
  const jump = hold(u, 0, .12, .16, .3), fall = drop((u - .14) / .32), rest = smooth((u - .45) / .3)
  p.turn('heart', -6 * jump, 0, 86 * fall - 6 * bounce(u, .55, .08))
  p.turn('head', 0, 0, -10 * rest)
  p.turn('paws', 30 * rest)
  for (const s of sides) p.turn('leg_' + side(s), (s > 0 ? 20 : 6) * rest)
  motion.tail(p, 10 * rest, 20 * rest)
  p.land()
 }
}
