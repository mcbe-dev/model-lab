import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, drop, hit, death, plume} from '../moves.mjs'
import {puffs, recoil, bounce} from './parts.mjs'

const {sin, PI, max, min} = Math

export function model(creature) {
 const {bone, box} = creature('kettle_hopper', {
  story: 'A camp kettle that grew a spring and a snowshoe. It hops from tent to tent with hot water and whistles through its spout when the cocoa is ready.',
  role: 'Creature', health: 18, collision: {width: .9, height: 1.8}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 14, 0, 'root')
 box('stove', 0, 17, 0, 12, 10, 12)
 box('porthole', 0, 17.5, -6.5, 8, 7, 2)
 box('livery', 0, 12.5, 0, 13, 3, 13)
 box('livery', 0, 23, 0, 10, 2, 10)
 box('brass', 0, 25, 0, 3, 2, 3)
 for (const s of sides) box('brass', s * 6.5, 19, 2, 2, 6, 2)
 box('brass', 7.5, 16, 0, 4, 3, 3)
 box('iron', 10, 18.5, 0, 2, 3, 2)
 puffs(bone, box, 'steam', 10, 21.5, 0, 'steam', [3, 2, 1])
 bone('vane', 0, 26, 0)
 box('iron', 0, 26.5, 0, 1, 3, 1)
 box('vane', 0, 28, 0, 9, 1, 2)
 box('vane', 0, 28, 0, 2, 1, 9)
 bone('foot', 0, 11, 0)
 for (let i = 0; i < 5; i++) box(i % 2 ? 'iron' : 'brass', 0, 9.5 - i, 0, 6 - 2 * (i % 2), 1, 6 - 2 * (i % 2))
 box('steel', 0, 3.5, 0, 2, 3, 2)
 box('plank', 0, 1.5, 0, 8, 2, 12)
 box('webbing', 0, 2.5, 0, 6, 1, 3)
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, spins: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'whistle', length: 2.8, gesture: true}, hit(), death(2)
 ],
 spring(p, squash) {
  p.move('heart', 0, -squash)
  p.move('foot', 0, squash)
 },
 idle(p, u) {
  motion.spring(p, 1.2 * breath(u))
  p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
  p.turn('vane', 0, 720 * u)
  plume(p, 'steam', u, {cycles: 2, strength: .8, travel: [3, 10, 0]})
  return 1
 },
 hop(p, u) {
  const crouch = bounce(u, 0, .16) + bounce(u, 1, .16), air = sin(PI * min(1, max(0, (u - .12) / .76)))
  motion.spring(p, 1.8 * crouch)
  p.move('foot', 0, -2.5 * air)
  p.turn('heart', -6 * air + 3 * crouch)
  p.turn('vane', 0, 90 * air)
  p.move('root', 0, 8 * air)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [3, 8, 8]})
 },
 whistle(p, u) {
  const k = hold(u, .06, .2, .72, .9), shake = k * wave(u, 0, 14)
  motion.spring(p, 1.4 * k)
  p.turn('heart', -2 * k, 0, 1.6 * shake)
  p.turn('vane', 0, 360 * u + 1440 * smooth((u - .05) / .8))
  plume(p, 'steam', u, {cycles: 4, strength: 1 + .8 * k, travel: [6 + 4 * k, 12 + 6 * k, 0]})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  motion.spring(p, 1.3 * k)
  p.turn('heart', 9 * k, 0, 8 * k)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [3, 10, 0]})
  return 1
 },
 death(p, u) {
  const sag = smooth(u / .3), tip = drop((u - .3) / .3), rest = bounce(u, .64, .07)
  motion.spring(p, 1.5 * sag)
  p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * tip - 3 * rest)
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [3, 10, 0]})
  return 1
 }
}
