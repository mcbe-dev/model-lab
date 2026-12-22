import {sides} from '../kit.mjs'
import {wave, smooth, drop, hold, bounce, recoil, puffs, embers, hit, death} from '../curves.mjs'
import {ring} from './parts.mjs'

const {min} = Math

export function model(creature) {
 const {bone, box, hoop} = creature('gyro_lantern', {
  story: 'A lantern stove hung inside two spinning rings. It drifts above the night shift and the rings keep the flame level whatever it bumps into.',
  role: 'Creature', health: 18, collision: {width: 1.4, height: 2.2}, yaw: .55, pitch: .24
 })
 bone('heart', 0, 24, 0, null)
 box('iron', 0, 24, 0, 9, 9, 9)
 box('window', 0, 24, -5, 9, 9, 2)
 box('guard', 0, 24, 4.8, 7, 7, 1)
 box('red', 0, 29.5, 0, 8, 2, 8)
 box('lava', 0, 31, 0, 3, 1, 3)
 box('plate', 0, 18.5, 0, 6, 2, 6)
 box('steel', 0, 16.5, 0, 2, 2, 2)
 bone('ring_outer', 0, 24, 0)
 ring(box, 'blade', 0, 24, 0, 13, 10, 2, 3)
 for (const s of sides) box('slate', s * 11, 24, 0, 3, 2, 2)
 bone('ring_inner', 0, 24, 0, 'ring_outer')
 hoop('guard', 0, 24, 0, 9.5, 8, 2, 2)
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 7.5, 0)
  box('lava', 0, 7.5, 0, 3 - i, 3 - i, 3 - i)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'drift', length: 2, loop: true, travel: true},
  {key: 'level', length: 3, gesture: true}, hit, death(2)
 ],
 rings(p, outer, inner) {
  p.turn('ring_outer', 0, outer)
  p.turn('ring_inner', inner)
 },
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2), 0, 2 * wave(u, .45))
  motion.rings(p, 360 * u, 720 * u)
  puffs(p, embers, u, {cycles: 4, strength: .9, travel: [0, -10, 0]})
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -12, 0, 3 * wave(u))
  motion.rings(p, 720 * u, 1080 * u)
  puffs(p, embers, u, {cycles: 2, strength: 1, travel: [0, -8, 8]})
 },
 level(p, u) {
  const spin = smooth(u / .45), stop = hold(u, .45, .55, .8, 1), glow = bounce(u, .55, .1)
  p.move('heart', 0, 3 * hold(u, .1, .45, .75, 1) + 1.2 * glow)
  p.turn('heart', 0, 0, 3 * glow * wave(u, 0, 12))
  motion.rings(p, 720 * spin, 1080 * spin)
  puffs(p, embers, u, {cycles: 3, strength: 1 + 1.2 * stop, travel: [0, -10 - 5 * stop, 0]})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 14 * k, 0, 10 * k)
  motion.rings(p, 360 * u, 360 * u + 25 * k)
  puffs(p, embers, u, {cycles: 1, strength: 1, travel: [0, -10, 0]})
 },
 death(p, u) {
  const fall = drop(u / .5), tip = smooth((u - .45) / .2), rock = bounce(u, .72, .12) * wave(u, 0, 4)
  const ease = 1 - (1 - min(1, u / .5)) ** 2
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45), 20 * fall, 4 * rock)
  motion.rings(p, 360 * ease, 540 * ease)
  p.turn('ring_outer', 0, 0, -78 * tip)
  p.turn('ring_inner', -10 * tip)
  puffs(p, embers, u, {cycles: 4, strength: 1 - smooth(u / .4), travel: [0, -9 * (1 - fall), 0]})
  p.land(fall)
 }
}
