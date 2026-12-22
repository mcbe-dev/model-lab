import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'
import {hoop, fall, easeOut} from './parts.mjs'

export const id = 'moon_gimbal'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A moon lamp hung inside two gilt rings. It drifts along the colonnade and the rings keep its light level however hard the wind blows.',
  role: 'Creature', health: 18, collision: {width: 1.4, height: 2.2}, yaw: .55, pitch: .24
 })
 bone('heart', 0, 24, 0, null)
 box('marble', 0, 24, 0, 10, 10, 10)
 box('window', 0, 24, -5.5, 8, 8, 2)
 box('cloison', 0, 24, 5.3, 8, 8, 1)
 box('brass', 0, 29.5, 0, 9, 1, 9)
 box('glaze', 0, 30.5, 0, 5, 1, 5)
 box('pearl', 0, 31.5, 0, 2, 1, 2)
 box('brass', 0, 18.5, 0, 6, 1, 6)
 box('glaze', 0, 17.5, 0, 3, 1, 3)
 for (const s of sides) box('brass', s * 11.5, 24, 0, 3, 2, 2)
 bone('ring_outer', 0, 24, 0)
 hoop(box, 'blade', 0, 24, 0, 13, 10, 2, 3)
 bone('ring_inner', 0, 24, 0)
 hoop(box, 'cloison', 0, 24, 0, 8.5, 7, 2, 2, 'xz')
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'drift', length: 2, loop: true, travel: true},
  {key: 'level', length: 3, gesture: true}, hit(), death(2)
 ],
 rings(p, outer, inner) {
  p.turn('ring_outer', outer)
  p.turn('ring_inner', 0, inner)
 },
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2), 3 * wave(u), 2 * wave(u, .45))
  motion.rings(p, 360 * u, -720 * u)
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 3 * wave(u))
  motion.rings(p, 720 * u, -1080 * u)
 },
 level(p, u) {
  const spin = smooth(u / .45), flare = strike(u, .55, .1)
  p.move('heart', 0, 3 * hold(u, .1, .45, .75, 1) + 1.2 * flare)
  p.turn('heart', 0, 0, 3 * flare * wave(u, 0, 12))
  motion.rings(p, 720 * spin, -1080 * spin)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 14 * k, 0, 10 * k)
  motion.rings(p, 360 * u, -360 * u)
 },
 death(p, u) {
  const drop = fall(u, 0, .5), lean = smooth((u - .5) / .25)
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45), 20 * drop, 45 * lean - 3 * strike(u, .78, .08))
  motion.rings(p, 360 * easeOut(u, .5), -540 * easeOut(u, .5))
  p.land(drop)
 }
}
