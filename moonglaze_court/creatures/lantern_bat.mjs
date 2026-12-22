import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'

const {sin, PI} = Math
export const id = 'lantern_bat'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A fruit bat that sleeps inside the paper lanterns and carries their glow out on its belly. Lantern keepers follow it to find the lamps that have gone dark.',
  role: 'Creature', health: 8, collision: {width: .8, height: .8}, yaw: .62, pitch: .4, floats: true
 })
 bone('heart', 0, 20, 0, null)
 box('marble', 0, 20.5, 0, 5, 6, 5)
 box('lamp', 0, 19.5, -1.2, 3, 4, 3)
 box('glaze', 0, 23.8, .5, 4, 1, 4)

 bone('head', 0, 23, -1)
 box('marble', 0, 25, -1.5, 5, 4, 4)
 box('ivory', 0, 24.2, -4.2, 3, 2, 2)
 for (const s of sides) {
  box('pearl', s * 1.4, 25.6, -3.6, 1, 1, 1)
  bone('ear_' + side(s), s * 1.8, 27, -1.5, 'head')
  box('glaze', s * 2.2, 28.5, -1.5, 2, 3, 1, {roll: -s * 14, pivot: [s * 1.8, 27, -1.5]})
 }

 for (const s of sides) {
  bone('wing_' + side(s), s * 2.5, 22, 0)
  box('marble', s * 5.5, 22.5, 0, 6, 1, 1)
  box('fin', s * 6.5, 20, .6, 8, 5, 0)
  bone('tip_' + side(s), s * 8.5, 22.5, 0, 'wing_' + side(s))
  box('marble', s * 11, 22, 0, 5, 1, 1, {roll: s * 10})
  box('fin', s * 11, 19.8, .6, 6, 4, 0, {roll: s * 10, pivot: [s * 8.5, 22.5, 0]})
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 1.5, 18, 1.5)
  box('ivory', s * 1.5, 16.5, 1.5, 1, 3, 1)
 }
}

function batWings(p, u, cycles, amount, rest = 0) {
 for (const s of sides) {
  p.turn('wing_' + side(s), 0, 0, s * (amount * wave(u, 0, cycles) + rest))
  p.turn('tip_' + side(s), 0, 0, s * (amount * .6 * wave(u, .1, cycles) + rest * .5))
 }
}
export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'loop', length: 2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', .4 * wave(u, .25), 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .1), 4 * wave(u, .3))
  batWings(p, u, 3, 18, -4)
  p.turn('head', 2 * wave(u, .1), 0)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 8 * hold(u, .5, .53, .57, .6))
  for (const s of sides) p.turn('leg_' + side(s), 6 * wave(u, .2))
 },
 fly(p, u) {
  p.turn('heart', -10 + 3 * wave(u, .25, 2))
  p.move('heart', 0, 1.2 * wave(u, .25, 2))
  batWings(p, u, 2, 30, -4)
  for (const s of sides) p.turn('ear_' + side(s), -14)
  for (const s of sides) p.turn('leg_' + side(s), -30)
 },
 loop(p, u) {
  // A tight backward loop around the lantern light.
  const k = smooth((u - .1) / .7)
  p.turn('heart', 360 * k)
  p.move('heart', 0, 4 * sin(PI * k), 2 * sin(2 * PI * k))
  batWings(p, u, 4, 24 * hold(u, .05, .15, .8, .95), -6)
  for (const s of sides) p.turn('ear_' + side(s), -20 * sin(PI * k))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 10 * k, 0, 16 * k)
  batWings(p, u, 2, 20)
 },
 death(p, u) {
  const sink = smooth(u / .75), flat = smooth((u - .5) / .4)
  p.move('heart', 0, -17 * sink)
  p.turn('heart', -6 * hold(u, 0, .25, .5, .8), 24 * sink)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, -s * (30 * hold(u, 0, .2, .3, .6) - 4 * flat))
   p.turn('tip_' + side(s), 0, 0, -s * 20 * hold(u, .05, .25, .35, .65))
   p.turn('ear_' + side(s), -20 * flat)
   p.turn('leg_' + side(s), -80 * sink)
  }
 }
}
