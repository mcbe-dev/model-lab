import {sides} from '../kit.mjs'
import {wave, smooth, hold, bounce, hit} from '../beats.mjs'
import {steam} from './parts.mjs'
import {puffs, recoil, drop, shutdown} from './moves.mjs'

const {min} = Math

export default {
 id: 'kettle_copter',
 story: 'A cast-iron kettle that learned to fly from the bamboo dragonfly toys sold at the gate. It brings hot water to any table that waves, and its charcoal window glows brighter when the water is close to the boil.',
 role: 'Creature', health: 20, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26,
 build({bone, box}) {
  bone('heart', 0, 20, 0, null)
  box('arare', 0, 20, 0, 14, 12, 14)
  box('firebox', 0, 20, -8, 15, 13, 3)
  box('jadeplate', 0, 20, 7.8, 10, 8, 2)
  box('iron', 0, 26.5, 0, 11, 1, 11)
  box('arare', 0, 28, 0, 8, 2, 8)
  box('brassplate', 0, 30, 0, 4, 2, 4)
  box('rod', 0, 32.5, 0, 2, 3, 2)
  box('iron', 0, 13, 0, 10, 2, 10)
  box('enamel', 0, 11, 0, 6, 2, 6)
  for (const s of sides) {
   box('enamel', s * 9.5, 20, 2, 5, 8, 8)
   box('iron', s * 12.5, 20, 2, 1, 5, 5)
   box('ivory', s * 9.5, 24.5, 2, 3, 1, 6)
  }
  box('arare', 8.5, 22.5, -4.5, 3, 3, 3)
  box('iron', 10.5, 24.5, -4.5, 2, 3, 2, {roll: -30})
  bone('rotor', 0, 34, 0)
  box('brassplate', 0, 35, 0, 4, 2, 4)
  for (const s of sides) {
   box('enamel', s * 5.5, 35, 0, 7, 1, 4)
   box('vane', s * 16, 35, 0, 14, 1, 4, {pitch: s * 8})
  }
  steam(bone, box, 11.5, 27, -4.5)
 },
 motion: {
  clips: [
   {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
   {key: 'pour', length: 3, gesture: true}, hit(), shutdown(2.2)
  ],
  spins: {rotor: {axis: 'yaw', rate: {idle: 540, fly: 1440, pour: 720, hit: 300}}},
  idle(p, u) {
   p.move('heart', 0, 1.2 * wave(u))
   p.turn('heart', 1.5 * wave(u, .2), 4 * wave(u, .1), 1.5 * wave(u, .35))
   puffs(p, u, {cycles: 2, strength: .7, travel: [3, 9, -1]})
  },
  fly(p, u) {
   p.move('heart', 0, .6 * wave(u, 0, 2))
   p.turn('heart', -10, 0, 2.5 * wave(u))
   puffs(p, u, {cycles: 2, strength: .8, travel: [2, 6, 9]})
  },
  pour(p, u) {
   const tip = hold(u, .12, .32, .7, .88), glug = tip * wave(u, 0, 9)
   p.move('heart', 0, 2 * tip + .5 * wave(u, 0, 2))
   p.turn('heart', -4 * tip, -14 * tip, -18 * tip + 1.5 * glug)
   puffs(p, u, {cycles: 4, strength: .7 + .9 * tip, travel: [7 * tip + 2, 10 - 4 * tip, -1]})
  },
  hit(p, u) {
   const k = recoil(u)
   p.turn('heart', 12 * k, 0, 14 * k)
   puffs(p, u, {cycles: 1, strength: 1.2 * k, travel: [3, 7, 0]})
  },
  death(p, u) {
   const fall = drop(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * bounce(u, .68, .16)
   p.turn('heart', 8 * hold(u, 0, .15, .25, .42), 30 * fall, 34 * tip + 3 * rock)
   p.turn('rotor', 0, 720 * (1 - (1 - min(1, u / .5)) ** 2))
   puffs(p, u, {cycles: 2, strength: 1 - smooth(u / .4), travel: [3, 9, -1]})
   p.land(fall)
  }
 }
}
