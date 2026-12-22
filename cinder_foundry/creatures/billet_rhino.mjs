import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, hit, death, puffs, pairs, trot} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {floor} = Math

export function model(creature) {
 const {bone, box, ingot} = creature('billet_rhino', {
  story: 'A rhinoceros that wears a hot steel billet for a horn. It paws the floor plates and snorts soot before it charges the scrap pile.',
  role: 'Creature', health: 80, collision: {width: 1.5, height: 1.8}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 16, 3, null)
 box('iron', 0, 17, 3, 14, 12, 22)
 box('guard', 0, 23.5, 0, 13, 2, 9)
 box('guard', 0, 23.5, 9, 13, 2, 8)
 box('slate', 0, 10.5, 3, 11, 1, 18)
 for (const s of sides) box('plate', s * 7.3, 17, -2, 1, 8, 8)
 bone('tail', 0, 20, 14)
 box('iron', 0, 18, 14.5, 1, 5, 1)
 box('red', 0, 15, 14.5, 2, 2, 2)
 bone('head', 0, 13, -9)
 box('iron', 0, 16, -12.5, 9, 9, 9)
 box('slate', 0, 13.5, -19, 7, 6, 4)
 box('red', 0, 21, -11, 7, 1, 6)
 for (const s of sides) {
  box('eye', s * 2.8, 18, -17.2, 2, 2, 1)
  box('red', s * 3.5, 22, -8.5, 2, 3, 1)
  box('slate', s * 2, 15, -21.2, 1, 1, 1)
 }
 bone('horn', 0, 16.5, -19, 'head')
 box('gold', 0, 19.5, -19, 3, 6, 3, {pitch: 20, pivot: [0, 16.5, -19]})
 box('lava', 0, 23, -19, 2, 2, 2, {pitch: 20, pivot: [0, 16.5, -19]})
 box('gold', 0, 19, -15.5, 2, 3, 2)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 13, -21, 'head')
  box('smoke', 0, 13, -21, 4 - i, 4 - i, 4 - i)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 5, 12, z)
  box('slate', s * 5, 6.5, z, 5, 11, 5)
  box('red', s * 5, 9, z, 6, 2, 6)
  box('iron', s * 5, 1, z - .5, 6, 2, 6)
 }
}

const rhinoSmoke = [0, 1, 2].map(i => 'smoke_' + i)

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'paw', length: 3, gesture: true}, hit, death(2.4)
 ],
 snort(p, u, cycles, strength, reach = -6) {
  puffs(p, rhinoSmoke, u, {cycles, strength, travel: [0, 3, reach]})
 },
 idle(p, u) {
  p.move('heart', 0, -.4 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 8 * hold(u, .12, .22, .42, .52) - 8 * hold(u, .6, .7, .86, .94))
  p.turn('tail', 0, 0, 20 * hold(u, .3, .34, .46, .5) * wave(u, 0, 8))
  motion.snort(p, u, 1, .5 * hold(u, .5, .56, .62, .7))
 },
 walk(p, u) {
  trot(p, u, 16, 1.8)
  p.turn('heart', 1.5 * wave(u, .2, 2), 2 * wave(u), 2 * wave(u, .25))
  p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
  p.turn('tail', 0, 0, 10 * wave(u, .2))
  p.land(1, /leg_/)
 },
 paw(p, u) {
  const k = hold(u, .06, .2, .82, .94), scrape = k * hold(u, .2, .24, .64, .7)
  p.turn('heart', -4 * k)
  p.turn('head', -14 * k, 0, 4 * scrape * wave(u, .1, 3))
  p.turn('leg_front_right', 6 * scrape + 16 * scrape * wave(u, 0, 3))
  motion.snort(p, u, 3, 1.3 * k, -9)
  p.land(1, /leg_rear|leg_front_left/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 4 * k, -4 * k)
  for (const {bone} of pairs) p.turn(bone, -4 * k)
  p.turn('head', -10 * k, 12 * k)
  motion.snort(p, u, 1, k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', -6 * sag, 0, 6 * sag + 84 * fall - 4 * bounce(u, .6, .07))
  p.turn('head', -8 * sag - 4 * rest, -8 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 14 * rest * (s < 0 ? 1 : .5))
  motion.snort(p, u, 1, 1 - smooth(u / .5))
  p.land()
 }
}
