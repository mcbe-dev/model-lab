import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, smooth} from '../curves.mjs'

// Shared four-legged gaits for the newer court animals.
export const quadLegs = sides.flatMap(s => ['front', 'rear'].map(name => 'leg_' + name + '_' + side(s)))
export function trot(p, u, swingAngle, raise, offset = 0) {
 for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
  const delay = (s * e > 0 ? 0 : .5) + offset
  p.turn('leg_' + name + '_' + side(s), swingAngle * wave(u, delay))
  p.move('leg_' + name + '_' + side(s), 0, raise * lift(u, delay))
 }
}
// Lie down: the body drops by `drop`, front paws reach forward, hind legs fold back.
// The legs fold ahead of the drop so the paws never sweep through the floor.
export function lie(p, u, drop, fold = 80, splay = 0, out = 0) {
 const bend = smooth(u / .35), k = smooth((u - .1) / .45)
 p.move('heart', 0, -drop * k)
 for (const s of sides) {
  p.turn('leg_front_' + side(s), fold * bend, 0, s * splay * bend)
  p.turn('leg_rear_' + side(s), -fold * bend, 0, s * splay * bend)
  for (const name of ['front', 'rear']) p.move('leg_' + name + '_' + side(s), s * out * bend)
 }
}
export function chain(p, names, u, yaw, pitch = 0, step = .12) {
 names.forEach((name, i) => p.turn(name, pitch * wave(u, i * step + .1), yaw * (1 + i * .3) * wave(u, i * step)))
}
// Shared bird legs: hip, shin and a foot that stays level with the ground.
export function birdStep(p, u, thighAngle, raise) {
 for (const s of sides) {
  const delay = s > 0 ? 0 : .5
  const thigh = thighAngle * wave(u, delay) + thighAngle * .5 * lift(u, delay), shin = -thighAngle * 1.5 * lift(u, delay)
  p.turn('leg_' + side(s), thigh)
  p.turn('shin_' + side(s), shin)
  p.turn('foot_' + side(s), -thigh - shin)
  p.move('leg_' + side(s), 0, raise * lift(u, delay))
 }
}
