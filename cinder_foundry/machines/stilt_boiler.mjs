import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death} from '../curves.mjs'
import {chimney, exhaust} from './parts.mjs'

export function model(creature) {
 const {bone, box, drum} = creature('stilt_boiler', {
  story: 'A boiler that walks the gantry on two long pistons. It blows its whistle at the start of every shift and nobody has found the valve to stop it.',
  role: 'Creature', health: 30, collision: {width: 1, height: 2.8}, yaw: .6, pitch: .2
 })
 bone('heart', 0, 24, 0, null)
 box('slate', 0, 22, 0, 11, 3, 10)
 drum('red', 0, 29, 0, 14, 11, 3)
 box('window', 0, 29, -7.5, 10, 10, 2)
 box('steel', 0, 35.5, 0, 12, 2, 12)
 box('guard', 0, 37.5, 0, 7, 2, 7)
 box('vent', 0, 29, 7.2, 7, 8, 1)
 for (const s of sides) {
  box('plate', s * 7.2, 29, 0, 1, 7, 7)
  box('copper', s * 6, 31, 5.5, 2, 11, 2)
 }
 chimney(bone, box, 0, 40.5, 0)
 for (const s of sides) {
  bone('leg_' + side(s), s * 4.5, 21, 0)
  box('iron', s * 4.5, 17, 0, 4, 8, 4)
  box('red', s * 4.5, 13.5, 0, 5, 2, 5)
  bone('shin_' + side(s), s * 4.5, 13, 0, 'leg_' + side(s))
  box('steel', s * 4.5, 7.5, 0, 3, 11, 3)
  box('plate', s * 4.5, 1.5, -1, 5, 3, 7)
  box('ivory', s * 4.5, 1, -5, 5, 2, 1)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
  {key: 'whistle', length: 2.6, gesture: true}, hit, death(2.2)
 ],
 knees(p, bend) {
  for (const s of sides) {
   p.turn('leg_' + side(s), bend)
   p.turn('shin_' + side(s), -2 * bend)
  }
 },
 idle(p, u) {
  motion.knees(p, 4 * breath(u))
  p.turn('heart', 1 * wave(u, .3), 4 * wave(u, .1), 1 * wave(u, .45))
  exhaust(p, u, 2, .8)
  p.land(1, /shin_/)
 },
 walk(p, u) {
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 14 * up)
   p.turn('shin_' + side(s), -30 * up)
  }
  exhaust(p, u, 1, 1, 12, [0, 9])
  p.land(1, /shin_/)
 },
 whistle(p, u) {
  const k = hold(u, .06, .22, .7, .88), blast = k * lift(u, 0, 6)
  motion.knees(p, 10 * hold(u, 0, .12, .16, .3))
  p.turn('heart', -5 * k, 0, 1.2 * k * wave(u, 0, 10))
  exhaust(p, u, 5, 1 + .9 * k, 16 + 14 * blast, [0, 1])
  p.land(1, /shin_/)
 },
 hit(p, u) {
  const k = recoil(u)
  motion.knees(p, 9 * k)
  p.turn('heart', 7 * k, -5 * k)
  exhaust(p, u, 1)
  p.land(1, /shin_/)
 },
 death(p, u) {
  const buckle = smooth(u / .3), fall = drop((u - .25) / .32), rest = bounce(u, .6, .07)
  motion.knees(p, 22 * buckle - 12 * fall)
  p.turn('heart', -6 * hold(u, 0, .1, .18, .3) - 82 * fall + 3 * rest, 25 * fall)
  for (const s of sides) p.turn('leg_' + side(s), 14 * fall)
  exhaust(p, u, 2, 1 - smooth(u / .5))
  p.land()
 }
}
