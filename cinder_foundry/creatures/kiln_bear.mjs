import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, hit, death, puffs, smoke, pairs, trot} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box, drum} = creature('kiln_bear', {
  story: 'A bear that carries a kiln on its back and keeps it lit with the fat of the winter. The night crew warms their hands on the firebox and the bear lets them.',
  role: 'Creature', health: 60, collision: {width: 1.4, height: 1.9}, yaw: .66, pitch: .2
 })
 bone('heart', 0, 16, 3, null)
 box('iron', 0, 17, 4, 16, 13, 24)
 box('iron', 0, 23.5, -3, 14, 3, 10)
 box('guard', 0, 24, 9, 15, 2, 14)
 box('vent', 0, 28, 8, 10, 6, 10)
 box('red', 0, 31.5, 8, 12, 1, 12)
 box('slate', 0, 10, 4, 12, 1, 20)
 box('iron', 0, 18, 16.5, 4, 4, 2)
 bone('chimney', 0, 32, 10)
 drum('copper', 0, 35, 10, 6, 6, 1)
 box('lava', 0, 38.5, 10, 4, 1, 4)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 41, 10, 'chimney')
  box('smoke', 0, 41, 10, 5 - i, 5 - i, 5 - i)
 }
 bone('head', 0, 20, -8)
 box('iron', 0, 21, -14, 13, 11, 10)
 box('muzzle', 0, 18.5, -20.5, 7, 5, 4)
 box('slate', 0, 20.5, -22.7, 3, 2, 1)
 box('red', 0, 26.5, -13, 9, 1, 7)
 for (const s of sides) {
  box('red', s * 5, 27.5, -12, 3, 3, 2)
  box('eye', s * 3.2, 23, -19.2, 2, 2, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 12]]) {
  bone('leg_' + name + '_' + side(s), s * 5.5, 13, z)
  box('iron', s * 5.5, 8, z, 6, 12, 6)
  box('red', s * 5.5, 7.5, z, 7, 3, 7)
  box('slate', s * 5.5, 1, z - 1, 7, 2, 8)
  for (const e of [-1, 0, 1]) box('ivory', s * 5.5 + e * 2.2, .5, z - 5.5, 1, 1, 1)
 }
}

const bearSmoke = [0, 1, 2].map(i => 'smoke_' + i)

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true},
  {key: 'rear', length: 3.2, gesture: true}, hit, death(2.4)
 ],
 smoke(p, u, cycles, strength = 1, rise = 16) {
  puffs(p, bearSmoke, u, {cycles, strength, travel: [3, rise, 6]})
 },
 idle(p, u) {
  p.move('heart', 0, -.4 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 10 * hold(u, .12, .22, .42, .52) - 8 * hold(u, .6, .7, .86, .94))
  p.move('chimney', 0, .3 * breath(u - .1))
  motion.smoke(p, u, 2)
 },
 walk(p, u) {
  trot(p, u, 13, 2)
  p.turn('heart', 1.5 * wave(u, .2, 2), 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', 3 * wave(u, .1, 2), -4 * wave(u))
  p.turn('chimney', 0, 0, -3 * wave(u, .3))
  motion.smoke(p, u, 1, 1, 12)
  p.land(1, /leg_/)
 },
 rear(p, u) {
  const k = hold(u, .08, .32, .68, .92), roar = k * hold(u, .34, .42, .6, .66)
  p.turn('heart', 52 * k)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -44 * k)
   p.turn('leg_front_' + side(s), 16 * k + 12 * roar * wave(u, 0, 4), 0, s * 10 * k)
  }
  p.turn('head', -14 * k - 6 * roar, 0, 4 * roar * wave(u, 0, 6))
  p.turn('chimney', -20 * k)
  motion.smoke(p, u, 3, 1 + .6 * roar, 16 + 10 * roar)
  p.land(1, /leg_rear/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 4 * k, -4 * k)
  for (const {bone} of pairs) p.turn(bone, -4 * k)
  p.turn('head', 8 * k, 10 * k)
  p.turn('chimney', 0, 0, 8 * k)
  motion.smoke(p, u, 1)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', -6 * sag, 0, 6 * sag - 84 * fall + 4 * bounce(u, .6, .07))
  p.move('heart', -8 * fall)
  p.turn('head', -8 * sag + 6 * rest, 8 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 14 * rest * (s > 0 ? 1 : .5))
  motion.smoke(p, u, 2, 1 - smooth(u / .5))
  p.land()
 }
}
