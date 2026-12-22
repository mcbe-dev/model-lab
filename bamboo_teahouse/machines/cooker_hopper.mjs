import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, hold, bounce, hit} from '../beats.mjs'
import {steam} from './parts.mjs'
import {puffs, recoil, drop, shutdown} from './moves.mjs'

const {sin, PI, max, min} = Math

export default {
 id: 'cooker_hopper',
 story: 'A rice cooker that sits on its own little stove and gets about on one bamboo spring. The lid rattles and lets off a puff of steam every time it lands.',
 role: 'Creature', health: 24, collision: {width: 1, height: 1.9}, yaw: .62, pitch: .22,
 build({bone, box, drum}) {
  bone('heart', 0, 21, 0, null)
  box('arare', 0, 20, 0, 13, 10, 12)
  box('firebox', 0, 20, -6.5, 11, 9, 2)
  for (const s of sides) box('brassplate', s * 7, 20, 0, 1, 6, 6)
  box('enamel', 0, 25.5, 0, 14, 1, 13)
  drum('enamel', 0, 29.5, 0, 12, 7)
  box('brassplate', 0, 29.5, -6.2, 4, 3, 1)
  box('iron', 0, 14.5, 0, 9, 1, 9)
  bone('lid', 0, 33, 0)
  drum('iron', 0, 34, 0, 13, 2)
  box('arare', 0, 35.5, 0, 6, 1, 6)
  box('brassplate', 0, 36.5, 0, 3, 1, 3)
  steam(bone, box, 2.5, 38, 2.5, 'lid')
  bone('foot', 0, 13.5, 0)
  box('rod', 0, 8.5, 0, 3, 9, 3)
  for (let k = 0; k < 3; k++) box('brassplate', 0, 6 + k * 3, 0, 6, 1, 6)
  box('enamel', 0, 2.5, 0, 6, 1, 6)
  box('iron', 0, 1, 0, 10, 2, 10)
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
   {key: 'boil', length: 2.6, gesture: true}, hit(), shutdown(2)
  ],
  idle(p, u) {
   const squat = breath(u)
   p.move('foot', 0, -1 + 1.4 * squat)
   p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
   p.move('lid', 0, .4 * lift(u, .1, 4))
   puffs(p, u, {cycles: 2, strength: .8, travel: [1, 9, 1]})
   p.land(1, /foot/)
  },
  hop(p, u) {
   const crouch = bounce(u, 0, .16) + bounce(u, 1, .16), push = hold(u, .08, .22, .5, .8)
   const air = sin(PI * min(1, max(0, (u - .12) / .76)))
   p.move('foot', 0, -1 + 1.3 * crouch - 3 * push)
   p.turn('heart', -6 * air + 4 * crouch)
   p.turn('foot', 6 * air)
   p.move('lid', 0, 1.2 * crouch)
   puffs(p, u, {cycles: 1, strength: 1.1, travel: [0, 8, 8]})
   p.land(1, /foot/)
   p.move('heart', 0, 7 * air)
  },
  boil(p, u) {
   const k = hold(u, .06, .2, .7, .9), shake = k * wave(u, 0, 14)
   p.move('foot', 0, -1 + 1.4 * k)
   p.turn('heart', -3 * k, 0, 1.6 * shake)
   p.move('lid', 0, 1.6 * k * lift(u, 0, 7))
   p.turn('lid', 4 * k * wave(u, .2, 7), 0, 4 * k * wave(u, 0, 7))
   puffs(p, u, {cycles: 3, strength: 1 + .9 * k, travel: [0, 12 + 8 * k, 0]})
   p.land(1, /foot/)
  },
  hit(p, u) {
   const k = recoil(u)
   p.move('foot', 0, 1.3 * k - 1)
   p.turn('heart', 9 * k, 0, 8 * k)
   p.move('lid', 0, 2 * k)
   puffs(p, u, {cycles: 1, strength: k, travel: [0, 7, 0]})
   p.land(1, /foot/)
  },
  death(p, u) {
   const sag = smooth(u / .3), tip = drop((u - .3) / .3), rest = bounce(u, .64, .07)
   p.move('foot', 0, 1.2 * sag - 1)
   p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * tip - 3 * rest)
   p.turn('lid', 0, 0, 12 * tip)
   puffs(p, u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [1, 9, 1]})
   p.land()
  }
 }
}
