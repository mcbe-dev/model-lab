import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, hold, bounce, hit} from '../beats.mjs'
import {side} from '../../_build/sides.mjs'
import {steam} from './parts.mjs'
import {puffs, recoil, drop, shutdown} from './moves.mjs'

const {min} = Math

export default {
 id: 'lantern_strider',
 story: 'A lantern stove on two bamboo stilts. It walks the courtyard at dusk with a pinwheel turning on its roof, and late guests follow its glow down to the night market.',
 role: 'Creature', health: 30, collision: {width: 1, height: 2.8}, yaw: .6, pitch: .2,
 build({bone, box}) {
  bone('heart', 0, 24, 0, null)
  box('iron', 0, 22, 0, 11, 3, 10)
  box('enamel', 0, 29, 0, 13, 11, 12)
  box('firebox', 0, 29, -6.5, 11, 10, 2)
  box('grille', 0, 29, 6.2, 7, 8, 1)
  for (const s of sides) box('jadeplate', s * 7, 29, 0, 1, 7, 7)
  box('rooftile', 0, 35.5, 0, 17, 2, 16)
  box('arare', 0, 37.5, 0, 9, 2, 9)
  box('brassplate', 0, 39.5, 0, 3, 2, 3)
  box('rod', 0, 44.5, 0, 1, 8, 1)
  box('iron', 8, 31, 4, 2, 2, 2)
  box('rod', 9.5, 33, 4, 2, 10, 2)
  bone('pinwheel', 0, 49, -1.5)
  box('brassplate', 0, 49, -1.5, 2, 2, 2)
  for (const s of sides) {
   box('vane', 0, 49 + s * 4.5, -1.5, 3, 7, 1)
   box('enamel', s * 4.5, 49, -1.5, 7, 3, 1)
  }
  for (const s of sides) {
   bone('leg_' + side(s), s * 4.5, 21, 0)
   box('iron', s * 4.5, 16.5, 0, 4, 7, 4)
   box('enamel', s * 4.5, 13.5, 0, 5, 2, 5)
   bone('shin_' + side(s), s * 4.5, 13, 0, 'leg_' + side(s))
   box('rod', s * 4.5, 7.5, 0, 3, 11, 3)
   box('iron', s * 4.5, 1.5, -1, 5, 3, 7)
   box('brassplate', s * 4.5, 1, -5, 5, 2, 1)
  }
  steam(bone, box, 9.5, 39.5, 4)
 },
 motion: {
  clips: [
   {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
   {key: 'whirl', length: 2.6, gesture: true}, hit(), shutdown(2.2)
  ],
  spins: {pinwheel: {axis: 'roll', rate: {idle: 240, walk: 600, whirl: 900, hit: 300}}},
  knees(p, bend) {
   for (const s of sides) {
    p.turn('leg_' + side(s), -bend)
    p.turn('shin_' + side(s), 2 * bend)
   }
  },
  idle(p, u) {
   this.knees(p, 4 * breath(u))
   p.turn('heart', wave(u, .3), 4 * wave(u, .1), wave(u, .45))
   puffs(p, u, {cycles: 2, strength: .8, travel: [2, 10, 3]})
   p.land(1, /shin_/)
  },
  walk(p, u) {
   p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
   for (const s of sides) {
    const delay = s > 0 ? 0 : .5, up = lift(u, delay)
    p.turn('leg_' + side(s), 24 * wave(u, delay) + 14 * up)
    p.move('leg_' + side(s), 0, up)
    p.turn('shin_' + side(s), -30 * up)
   }
   puffs(p, u, {cycles: 1, strength: 1, travel: [1, 9, 9]})
   p.land(1, /shin_/)
  },
  whirl(p, u) {
   const k = hold(u, .06, .22, .7, .88), blast = k * lift(u, 0, 6)
   this.knees(p, 10 * hold(u, 0, .12, .16, .3))
   p.turn('heart', -5 * k, 0, 1.2 * k * wave(u, 0, 10))
   puffs(p, u, {cycles: 5, strength: 1 + .8 * k, travel: [3, 12 + 10 * blast, 2]})
   p.land(1, /shin_/)
  },
  hit(p, u) {
   const k = recoil(u)
   this.knees(p, 9 * k)
   p.turn('heart', 7 * k, -5 * k)
   puffs(p, u, {cycles: 1, strength: k, travel: [2, 8, 0]})
   p.land(1, /shin_/)
  },
  death(p, u) {
   const buckle = smooth(u / .3), fall = drop((u - .25) / .32), rest = bounce(u, .6, .07)
   this.knees(p, 22 * buckle - 12 * fall)
   p.turn('heart', -6 * hold(u, 0, .1, .18, .3) - 82 * fall + 3 * rest, 25 * fall)
   for (const s of sides) p.turn('leg_' + side(s), 14 * fall)
   p.turn('pinwheel', 0, 0, 540 * (1 - (1 - min(1, u / .6)) ** 2))
   puffs(p, u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [2, 10, 3]})
   p.land()
  }
 }
}
