import {sides} from '../kit.mjs'
import {wave, smooth, hold, bounce, hit} from '../beats.mjs'
import {steam} from './parts.mjs'
import {puffs, recoil, drop, shutdown} from './moves.mjs'

const {min} = Math

export default {
 id: 'steamer_drone',
 story: 'Two bamboo rotors and a charcoal stove between them. It flies steamer baskets from the kitchen to the far tables and lowers them on a cord so the buns never cool on the way.',
 role: 'Creature', health: 30, collision: {width: 1.4, height: 2.2}, yaw: .7, pitch: .24,
 build({bone, box, drum}) {
  bone('heart', 0, 23, 0, null)
  box('arare', 0, 23, 1, 13, 11, 24)
  box('firebox', 0, 23, -12, 14, 13, 3)
  box('enamel', 0, 29.5, 1, 11, 2, 20)
  box('jadeplate', 0, 17, 1, 14, 2, 20)
  box('grille', 0, 23, 13.5, 11, 9, 2)
  for (const s of sides) {
   box('enamel', s * 7, 23, 3, 1, 7, 12)
   box('brassplate', s * 7.4, 23, -7.5, 2, 5, 4)
  }
  box('rod', 0, 31.25, -7, 3, 3, 3)
  box('rod', 0, 33.25, 9, 3, 6, 3)
  for (const [name, y, z, reach] of [['rotor_front', 34, -7, 0], ['rotor_rear', 37.5, 9, 1]]) {
   bone(name, 0, y, z)
   box('iron', 0, y, z, 7, 2, 7)
   box('brassplate', 0, y + 2, z, 4, 2, 4)
   for (const s of sides) {
    box('enamel', s * (5.5 + reach), y + .5, z, 5 + 2 * reach, 1, 4)
    box('vane', s * (11 + 3.5 * reach), y + .5, z, 6 + 3 * reach, 1, 4)
   }
  }
  bone('winch', 0, 17.5, 1)
  for (const s of sides) box('rod', s * 3.5, 15, 1, 1, 5, 1)
  bone('cargo', 0, 12.5, 1)
  drum('steamer', 0, 9, 1, 12, 6)
  box('enamel', 0, 6.5, 1, 9, 1, 9)
  bone('lid', 0, 12, 1, 'cargo')
  drum('weave', 0, 12.5, 1, 11, 1)
  box('brassplate', 0, 13.5, 1, 3, 1, 3)
  steam(bone, box, 0, 16, 1, 'cargo')
 },
 motion: {
  clips: [
   {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
   {key: 'deliver', length: 3.4, gesture: true}, hit(), shutdown(2.2)
  ],
  spins: {
   front: {bones: ['rotor_front'], axis: 'yaw', rate: {idle: 540, fly: 720, deliver: 720, hit: 400}},
   rear: {bones: ['rotor_rear'], axis: 'yaw', rate: {idle: -540, fly: -720, deliver: -720, hit: -400}}
  },
  swing(p, pitch, roll) {
   for (const name of ['cargo', 'winch']) p.turn(name, pitch, 0, roll)
  },
  idle(p, u) {
   p.move('heart', 0, 1.1 * wave(u))
   p.turn('heart', 1.5 * wave(u, .2), 4 * wave(u, .1), 1.5 * wave(u, .35))
   this.swing(p, -3 * wave(u, .45), 3 * wave(u, .6))
   puffs(p, u, {cycles: 1, strength: .5, travel: [1, 7, 2]})
  },
  fly(p, u) {
   p.move('heart', 0, .6 * wave(u, 0, 2))
   p.turn('heart', -10, 0, 2.5 * wave(u))
   this.swing(p, 13 + 2 * wave(u, .3, 2), -2 * wave(u, .2))
   puffs(p, u, {cycles: 2, strength: .6, travel: [0, 5, 9]})
  },
  deliver(p, u) {
   const lower = hold(u, .08, .36, .66, .92), open = hold(u, .36, .44, .58, .66), jolt = bounce(u, .38, .05) + bounce(u, .93, .05)
   const reach = 6 * lower
   p.move('heart', 0, 1.5 * lower + .6 * wave(u, 0, 2))
   p.turn('heart', 2 * jolt)
   p.grow('winch', 1, 1 + reach / 5, 1)
   p.move('cargo', 0, -reach - .6 * jolt)
   p.move('lid', 0, 2.5 * open)
   p.turn('lid', -14 * open)
   puffs(p, u, {cycles: 4, strength: .4 + 1.2 * open, travel: [0, 9, 0]})
  },
  hit(p, u) {
   const k = recoil(u)
   p.turn('heart', 10 * k, 0, 12 * k)
   this.swing(p, -14 * k, -10 * k)
   p.move('lid', 0, 1.5 * k)
   puffs(p, u, {cycles: 1, strength: k, travel: [0, 6, 0]})
  },
  death(p, u) {
   const fall = drop(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * bounce(u, .68, .16)
   p.turn('heart', 8 * hold(u, 0, .15, .25, .42), 30 * fall, 34 * tip + 3 * rock)
   const stop = 720 * (1 - (1 - min(1, u / .42)) ** 2)
   p.turn('rotor_front', 0, stop)
   p.turn('rotor_rear', 0, -stop)
   this.swing(p, 0, -20 * tip)
   puffs(p, u, {cycles: 2, strength: 1 - smooth(u / .4), travel: [0, 7, 0]})
   p.land(fall)
  }
 }
}
