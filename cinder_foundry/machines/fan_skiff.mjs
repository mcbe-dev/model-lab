import {sides} from '../kit.mjs'
import {wave, smooth, hold, bounce, recoil, puffs, embers, hit, death} from '../curves.mjs'
import {ring} from './parts.mjs'

const {min} = Math

export function model(creature) {
 const {bone, box} = creature('fan_skiff', {
  story: 'A furnace raft that rides a cushion of its own hot air. The big fan at the stern pushes it across the slag pools faster than anything with feet.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.2}, yaw: .78, pitch: .26
 })
 bone('heart', 0, 8, 0, null)
 box('slate', 0, 5, 0, 13, 2, 19)
 box('red', 0, 8, 0, 15, 4, 21)
 box('hazard', 0, 8, -11, 13, 4, 1)
 box('iron', 0, 14.5, -3, 10, 9, 9)
 box('window', 0, 14.5, -8, 10, 9, 2)
 box('guard', 0, 19.5, -3, 11, 1, 10)
 for (const s of sides) box('stripes', s * 7.8, 8, 0, 1, 2, 19)
 box('steel', 0, 11, 7, 3, 2, 6)
 box('steel', 0, 13.5, 9.5, 3, 7, 2)
 ring(box, 'plate', 0, 18, 12, 7, 6, 2, 3)
 bone('fan', 0, 18, 12)
 box('slate', 0, 18, 12, 3, 3, 2)
 box('blade', 0, 18, 12, 11, 2, 1)
 box('blade', 0, 18, 12, 2, 11, 1)
 bone('rudder', 0, 18, 14.5)
 box('guard', 0, 18, 16, 1, 8, 3)
 box('steel', 0, 18, 14.5, 2, 2, 1)
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 3, 2)
  box('lava', 0, 3, 2, 4 - i, 1, 4 - i)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'glide', length: 1, loop: true, travel: true},
  {key: 'swerve', length: 2.4, gesture: true}, hit, death(2)
 ],
 cushion(p, u, cycles, strength = 1) {
  puffs(p, embers, u, {cycles, strength, travel: [0, -2, 6]})
 },
 idle(p, u) {
  p.move('heart', 0, 2 + .8 * wave(u))
  p.turn('heart', 1.2 * wave(u, .25), 0, 1.5 * wave(u, .4))
  p.turn('fan', 0, 0, 1080 * u)
  p.turn('rudder', 0, 6 * wave(u, .1))
  motion.cushion(p, u, 2)
 },
 glide(p, u) {
  p.move('heart', 0, 2 + .5 * wave(u, 0, 2))
  p.turn('heart', -3, 0, 2 * wave(u))
  p.turn('fan', 0, 0, 1440 * u)
  p.turn('rudder', 0, 10 * wave(u))
  motion.cushion(p, u, 2, 1.1)
 },
 swerve(p, u) {
  const k = smooth((u - .1) / .7), bank = hold(u, .08, .25, .65, .9)
  p.move('heart', 0, 2 + 1.5 * bank + .6 * wave(u, 0, 2))
  p.turn('heart', 0, 360 * k, 14 * bank)
  p.turn('fan', 0, 0, 2160 * u)
  p.turn('rudder', 0, -26 * bank)
  motion.cushion(p, u, 3, 1 + .5 * bank)
 },
 hit(p, u) {
  const k = recoil(u)
  p.move('heart', 0, 2, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('fan', 0, 0, 360 * u)
  motion.cushion(p, u, 1)
 },
 death(p, u) {
  const sink = smooth(u / .5), tip = bounce(u, .5, .1), rest = smooth((u - .5) / .3)
  p.move('heart', 0, 2 * (1 - sink))
  p.turn('heart', -3 * tip + 2 * rest, 30 * sink, 7 * tip + 5 * rest)
  p.turn('fan', 0, 0, 720 * (1 - (1 - min(1, u / .6)) ** 2))
  p.turn('rudder', 0, 12 * rest)
  motion.cushion(p, u, 2, 1 - smooth(u / .4))
  p.land(sink)
 }
}
