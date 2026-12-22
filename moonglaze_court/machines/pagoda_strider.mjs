import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, hold, strike, hit, death} from '../curves.mjs'
import {swing} from '../limbs.mjs'
import {fall, easeOut, pairTassels} from './parts.mjs'

export const id = 'pagoda_strider'

export function model(creature) {
 const {bone, box, tassel} = creature(id, {
  story: 'A pagoda lantern that walks the court on two porcelain legs. The pinwheel on its roof spins faster the closer it gets to the moon pool.',
  role: 'Creature', health: 30, collision: {width: 1, height: 2.9}, yaw: .6, pitch: .2
 })
 bone('heart', 0, 24, 0, null)
 box('brass', 0, 22.5, 0, 10, 3, 9)
 box('marble', 0, 28.5, 0, 10, 9, 10)
 box('window', 0, 28.5, -5.5, 8, 7, 2)
 box('louver', 0, 28.5, 5.3, 7, 7, 1)
 box('step', 0, 34, 0, 16, 2, 16)
 box('marble', 0, 37, 0, 7, 4, 7)
 box('step', 0, 40, 0, 12, 2, 12)
 box('brass', 0, 42.5, 0, 2, 3, 2)
 for (const s of sides) tassel('tassel_' + side(s), s * 7, 33, -7)
 bone('vane', 0, 44, 0)
 box('glaze', 0, 44.5, 0, 3, 1, 3)
 box('pearl', 0, 46, 0, 2, 2, 2)
 for (const s of sides) {
  box('blade', s * 6, 44.5, 0, 9, 1, 3)
  box('blade', 0, 44.5, s * 6, 3, 1, 9)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 3.5, 21, 0)
  box('brass', s * 3.5, 17.5, 0, 3, 7, 3)
  box('glaze', s * 3.5, 14, 0, 4, 2, 4)
  bone('shin_' + side(s), s * 3.5, 13.5, 0, 'leg_' + side(s))
  box('marble', s * 3.5, 8, 0, 2, 10, 2)
  box('cloison', s * 3.5, 1.5, -1, 4, 3, 6)
  box('ivory', s * 3.5, 1, -4.5, 4, 2, 1)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
  {key: 'chime', length: 2.6, gesture: true}, hit(), death(2.2)
 ],
 knees(p, bend) {
  for (const s of sides) {
   p.turn('leg_' + side(s), bend)
   p.turn('shin_' + side(s), -2 * bend)
  }
 },
 idle(p, u) {
  motion.knees(p, 4 * breath(u))
  p.turn('heart', wave(u, .3), 4 * wave(u, .1), wave(u, .45))
  p.turn('vane', 0, 720 * u)
  swing(p, pairTassels, u, 5, 4)
  p.land(1, /shin_/)
 },
 walk(p, u) {
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 14 * up)
   p.turn('shin_' + side(s), -30 * up)
  }
  p.turn('vane', 0, 720 * u)
  pairTassels.forEach((name, i) => p.turn(name, -10 + 5 * wave(u, .2 + i * .5, 2)))
  p.land(1, /shin_/)
 },
 chime(p, u) {
  const k = hold(u, .06, .22, .7, .88)
  motion.knees(p, 10 * k)
  p.turn('heart', -12 * k, 0, 1.2 * k * wave(u, 0, 8))
  p.turn('vane', 0, 360 * (2 * u + 4 * smooth(u)))
  for (const s of sides) p.turn('tassel_' + side(s), 12 * k + 6 * k * wave(u, s * .1, 4), 0, s * 6 * k)
  p.land(1, /shin_/)
 },
 hit(p, u) {
  const k = breath(u)
  motion.knees(p, 9 * k)
  p.turn('heart', 7 * k, -5 * k)
  p.turn('vane', 0, 180 * u)
  for (const s of sides) p.turn('tassel_' + side(s), 12 * k)
  p.land(1, /shin_/)
 },
 death(p, u) {
  const buckle = smooth(u / .3), over = fall(u, .25, .32)
  motion.knees(p, 22 * buckle - 12 * over)
  p.turn('heart', -6 * hold(u, 0, .1, .18, .3) - 82 * over + 3 * strike(u, .6, .07), 25 * over)
  for (const s of sides) p.turn('leg_' + side(s), 14 * over)
  p.turn('vane', 0, 360 * easeOut(u, .6))
  p.land()
 }
}
