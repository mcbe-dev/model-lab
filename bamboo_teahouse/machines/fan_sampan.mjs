import {sides} from '../kit.mjs'
import {wave, smooth, hold, bounce, hit} from '../beats.mjs'
import {ring, steam} from './parts.mjs'
import {puffs, recoil, shutdown} from './moves.mjs'

const {min} = Math

export default {
 id: 'fan_sampan',
 story: 'A river sampan that left the water for the courtyard. The stove in its cabin heats a cushion of steam under the hull, and the bamboo fan at the stern pushes it between the tables.',
 role: 'Creature', health: 26, collision: {width: 1.2, height: 1.2}, yaw: .78, pitch: .26,
 build({bone, box}) {
  bone('heart', 0, 8, 0, null)
  box('iron', 0, 5, 0, 13, 2, 19)
  box('plank', 0, 8, 0, 15, 4, 21)
  box('enamel', 0, 8, -11, 13, 4, 1)
  box('arare', 0, 14.5, -3, 10, 9, 9)
  box('firebox', 0, 14.5, -8, 10, 9, 2)
  box('rooftile', 0, 19.5, -3, 12, 1, 11)
  for (const s of sides) box('vane', s * 7.8, 8, 0, 1, 2, 19)
  box('rod', 0, 11, 7, 3, 2, 6)
  box('rod', 0, 13.5, 9.5, 3, 7, 2)
  ring(box, 'enamel', 0, 18, 12, 7, 6, 2, 3)
  bone('fan', 0, 18, 12)
  box('brassplate', 0, 18, 12, 3, 3, 2)
  box('vane', 0, 18, 12, 11, 2, 1)
  box('vane', 0, 18, 12, 2, 11, 1)
  bone('rudder', 0, 18, 14.5)
  box('enamel', 0, 18, 16, 1, 8, 3)
  box('iron', 0, 18, 14.5, 2, 2, 1)
  steam(bone, box, 0, 3, 2, 'heart', 4, true)
 },
 motion: {
  clips: [
   {key: 'idle', length: 2, loop: true}, {key: 'glide', length: 1, loop: true, travel: true},
   {key: 'swerve', length: 2.4, gesture: true}, hit(), shutdown(2)
  ],
  spins: {fan: {axis: 'roll', rate: {idle: 540, glide: 1440, swerve: 900, hit: 400}}},
  cushion(p, u, cycles, strength = 1) {
   puffs(p, u, {cycles, strength, travel: [0, -2, 7]})
  },
  idle(p, u) {
   p.move('heart', 0, 2 + .8 * wave(u))
   p.turn('heart', 1.2 * wave(u, .25), 0, 1.5 * wave(u, .4))
   p.turn('rudder', 0, 6 * wave(u, .1))
   this.cushion(p, u, 2)
  },
  glide(p, u) {
   p.move('heart', 0, 2 + .5 * wave(u, 0, 2))
   p.turn('heart', -3, 0, 2 * wave(u))
   p.turn('rudder', 0, 10 * wave(u))
   this.cushion(p, u, 2, 1.1)
  },
  swerve(p, u) {
   const k = smooth((u - .1) / .7), bank = hold(u, .08, .25, .65, .9)
   p.move('heart', 0, 2 + 1.5 * bank + .6 * wave(u, 0, 2))
   p.turn('heart', 0, 360 * k, 14 * bank)
   p.turn('rudder', 0, -26 * bank)
   this.cushion(p, u, 3, 1 + .5 * bank)
  },
  hit(p, u) {
   const k = recoil(u)
   p.move('heart', 0, 2, 2 * k)
   p.turn('heart', 8 * k, 0, 10 * k)
   this.cushion(p, u, 1)
  },
  death(p, u) {
   const sink = smooth(u / .5), tip = bounce(u, .5, .1), rest = smooth((u - .5) / .3)
   p.move('heart', 0, 2 * (1 - sink))
   p.turn('heart', -3 * tip + 2 * rest, 30 * sink, 7 * tip + 5 * rest)
   p.turn('fan', 0, 0, 720 * (1 - (1 - min(1, u / .6)) ** 2))
   p.turn('rudder', 0, 12 * rest)
   this.cushion(p, u, 2, 1 - smooth(u / .4))
   p.land(sink)
  }
 }
}
