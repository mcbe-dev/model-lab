import {sides} from '../kit.mjs'
import {wave, breath, hold, hit, death, four, trot, flinch, topple, bow, hipsAt} from '../beats.mjs'
import {ramps, grain, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const buffaloHips = hipsAt(-6.5, 8)

export default {
 id: 'paddy_buffalo',
 story: 'A water buffalo who brings the rice harvest up from the paddies in two tied sheaves. It is slow, patient and certain that the teahouse door is wide enough.',
 role: 'Creature', health: 60, collision: {width: 1.4, height: 2}, yaw: .64, pitch: .2,
 build({bone, box, sideGaze}) {
  bone('heart', 0, 14, 1, null)
  box('buffalo', 0, 19, 1, 12, 11, 22)
  box('buffalo', 0, 21.5, -7, 13, 10, 7)
  bone('load', 0, 24.5, 2)
  box('blanket', 0, 25, 2, 13, 1, 10)
  for (const s of sides) box('ricesheaf', s * 3.5, 28, 2, 5, 5, 9, {roll: -s * 10})
  bone('head', 0, 22, -10.5)
  box('buffalohead', 0, 21, -15, 8, 8, 8)
  box('buffalonose', 0, 19, -20, 6, 4, 2)
  sideGaze('head', 4, 22.5, -16, {eye: 'bead', lid: 'buffalohead', h: 2, d: 2})
  for (const s of sides) {
   bone('horn_' + side(s), s * 4, 24, -14, 'head')
   box('horn', s * 7, 25, -14, 6, 2, 2, {roll: s * 10})
   box('horn', s * 10.5, 27.5, -13.5, 2, 4, 2, {roll: -s * 20})
   box('buffalo', s * 5, 22, -12, 2, 1, 2)
  }
  for (const s of sides) for (const [name, z] of [['front', -6.5], ['rear', 8]]) {
   bone('leg_' + name + '_' + side(s), s * 4, 14, z)
   box('buffaloleg', s * 4, 8, z, 4, 12, 4)
   box('hoof', s * 4, 1, z, 5, 2, 5)
  }
  bone('tail', 0, 22, 12)
  box('buffalo', 0, 17.5, 12.5, 1, 9, 1, {pitch: -5})
  box('hoof', 0, 12.5, 12.9, 2, 2, 2)
 },
 coats: {
  buffalo: solid('ink', 4, {grain: .26}),
  buffalohead: f => f.side === 1 && f.y >= f.H - 3 ? grain('ink', 5, f, .25) : shade('ink', 4, f, {grain: .24}),
  buffalonose: f => f.side === 1 && f.y === 1 && (f.x === 1 || f.x === f.W - 2) ? ramps.ink[0] : shade('ink', 2, f, {grain: .22}),
  buffaloleg: f => f.y >= f.H - 3 ? grain('ink', 2, f, .25) : shade('ink', 4, f, {grain: .24}),
  // Rice sheaf: straw stalks, a scarlet tie at the waist and heavy gold heads on top.
  ricesheaf(f) {
   const {x, y, H, side} = f
   if (side === 4) return grain('gold', 3, f, .35)
   if (side === 5) return grain('bamboo', 3, f, .2)
   if (y < 2) return ramps.gold[(x + y) % 2 ? 4 : 3]
   if (Math.abs(y + .5 - H / 2) < 1) return ramps.scarlet[3]
   return ramps.bamboo[x % 2 ? 5 : 4]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: 1.4, loop: true, settle: ['heart']},
   {key: 'graze', length: 3.6, gesture: true, settle: ['heart']}, hit(), death(2.8)
  ],
  idle(p, u, t) {
   p.squat(four, .4 * breath(u))
   p.turn('head', 2 * wave(u, .1), 6 * wave(u, .25), 2 * wave(u, .4))
   p.turn('load', 0, 0, wave(u, .3))
   p.turn('tail', 0, 0, 18 * hold(u, .3, .34, .44, .48) * wave(u, 0, 10))
   p.blink(t, 1.4, 3.6)
  },
  walk(p, u) {
   trot(p, u, {swing: 16, rise: 1.2})
   p.turn('heart', wave(u, .25, 2), 1.5 * wave(u), 1.5 * wave(u, .25))
   p.turn('load', 0, 0, 2.5 * wave(u, .3))
   p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
   p.turn('tail', 0, 0, 8 * wave(u, .2))
  },
  graze(p, u, t) {
   const down = hold(u, .08, .26, .7, .88), chew = down * wave(u, 0, 9)
   bow(p, -5 * down, buffaloHips)
   p.turn('head', -16 * down + 2 * chew, 6 * down * wave(u, .2, 2))
   p.move('head', 0, -1.2 * down, -.8 * down)
   p.turn('load', 0, 0, 2 * down * wave(u, .1, 2))
   p.turn('tail', 0, 0, 20 * hold(u, .74, .78, .86, .9) * wave(u, 0, 12))
   p.blink(t, .6, 3.1)
  },
  hit(p, u) {
   const k = flinch(p, u, {depth: 1})
   p.turn('load', 0, 0, 4 * k)
   p.turn('tail', 0, 0, 14 * k)
  },
  death(p, u) {
   const kneel = hold(u, 0, .16, .22, .4)
   bow(p, -8 * kneel, buffaloHips)
   const {limp} = topple(p, u)
   p.turn('load', 0, 0, 6 * limp)
   p.turn('tail', 0, 0, 12 * limp)
  }
 }
}
