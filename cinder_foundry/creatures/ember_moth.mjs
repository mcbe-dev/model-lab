import {sides} from '../kit.mjs'
import {wave, lift, smooth, drop, hold, recoil, hit, death, puffs, embers} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('ember_moth', {
  story: 'It found the foundry by its glow and never left. The eye spots on its wings are hot enough to read by, and every beat shakes loose a few sparks.',
  role: 'Creature', health: 12, collision: {width: 1, height: 1.8}, yaw: .5, pitch: .5
 })
 bone('heart', 0, 22, 2, null)
 box('ash', 0, 22, -.5, 5, 5, 6)
 box('stripes', 0, 21, 6.5, 4, 4, 8)
 box('lamp', 0, 21, 11.5, 2, 2, 2)
 for (const s of sides) for (const z of [-2, 1]) box('iron', s * 2, 18.5, z, 1, 3, 1)
 bone('head', 0, 22, -3)
 box('iron', 0, 22.5, -5, 4, 4, 4)
 for (const s of sides) box('eye', s * 1.5, 23, -7.2, 2, 3, 1)
 for (const s of sides) {
  bone('antenna_' + side(s), s * 1, 24.5, -5.5, 'head')
  box('ash', s * 2.2, 27.5, -7, 2, 6, 1, {roll: -s * 22, pivot: [s * 1, 24.5, -5.5]})
 }
 for (const s of sides) {
  bone('forewing_' + side(s), s * 2.5, 23.5, -1)
  box('moth', s * 10, 23.5, -1, 14, 1, 10)
  box('moth', s * 18, 23.5, -4, 4, 1, 6)
  bone('hindwing_' + side(s), s * 2.5, 22.5, 4)
  box('moth', s * 8, 22.5, 7, 10, 1, 8)
 }
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 18, 0)
  box('lava', 0, 18, 0, 2, 2, 2)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: .6, loop: true, travel: true},
  {key: 'dust', length: 2.4, gesture: true}, hit, death(2)
 ],
 wings(p, u, cycles, reach, base) {
  for (const s of sides) {
   p.turn('forewing_' + side(s), 0, 0, s * (base + reach * wave(u, 0, cycles)))
   p.turn('hindwing_' + side(s), 0, 0, s * (base * .8 + reach * .8 * wave(u, .1, cycles)))
  }
 },
 antennae(p, pitch, spread) {
  for (const s of sides) p.turn('antenna_' + side(s), pitch, 0, -s * spread)
 },
 sparks(p, u, cycles, strength) {
  puffs(p, embers, u, {cycles, strength, travel: [0, -14, 6]})
 },
 idle(p, u) {
  p.move('heart', 0, 1 - 1.4 * wave(u, .12, 2))
  motion.wings(p, u, 4, 16, 14)
  p.turn('heart', 2 * wave(u, .3))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u))
  motion.antennae(p, 4 * wave(u, .2, 2), 4 * wave(u, .1))
  motion.sparks(p, u, 1, .8)
 },
 fly(p, u) {
  p.turn('heart', -10)
  p.move('heart', 0, 1 - 1.6 * wave(u, .1, 1))
  motion.wings(p, u, 2, 26, 12)
  motion.antennae(p, -12, 6)
  motion.sparks(p, u, 1, 1)
 },
 dust(p, u) {
  const k = hold(u, .04, .2, .8, .96), clap = k * lift(u, 0, 3) ** 4
  p.turn('heart', 10 * k)
  p.move('heart', 0, 2 * k)
  motion.wings(p, u, 6, 8 * (1 - k), 14 + 50 * clap - 6 * k)
  motion.antennae(p, 10 * k, 12 * clap)
  motion.sparks(p, u, 3, 1.2 * k)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 14 * k, 0, 12 * k)
  p.move('heart', 0, 0, 2 * k)
  motion.wings(p, u, 1, 10 * (1 - k), 14 + 30 * k)
  motion.antennae(p, 20 * k, 14 * k)
 },
 death(p, u) {
  const fall = drop(u / .55), rest = smooth((u - .5) / .3), flutter = (1 - rest) * wave(u, 0, 6)
  p.turn('heart', 10 * hold(u, 0, .2, .35, .5), 30 * fall, 6 * flutter)
  for (const s of sides) {
   p.turn('forewing_' + side(s), 0, 0, s * (14 + 26 * flutter * (1 - fall) - 18 * rest))
   p.turn('hindwing_' + side(s), 0, 0, s * (11 + 20 * flutter * (1 - fall) - 14 * rest))
  }
  motion.antennae(p, 20 * rest, 10 * rest)
  p.land(fall)
 }
}
