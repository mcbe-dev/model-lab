import {sides} from '../kit.mjs'
import {wave, breath, hold, hit, death, four, trot, flinch, topple, bow, hipsAt, wag} from '../beats.mjs'
import {ramps, grain, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

const dachsHips = hipsAt(-5, 9)

export default {
 id: 'noodle_dachshund',
 story: 'A dachshund long enough to carry a full bowl of noodles on its back without tipping it. The chopsticks stay in the bowl in case anyone is hungry on the way.',
 role: 'Creature', health: 14, collision: {width: .7, height: 1}, yaw: .72, pitch: .24,
 build({bone, box, drum, wall, gaze}) {
  bone('heart', 0, 6, 1, null)
  box('dachs', 0, 8, 2, 7, 5, 20)
  box('dachscream', 0, 7, -8.3, 5, 3, 1)
  bone('bowl', 0, 10.5, 2)
  drum('cupbase', 0, 11, 2, 5, 1)
  wall('cupside', 0, 10.5, 2, 3.4, 3, 1, 30)
  drum('noodles', 0, 13, 2, 7, 1)
  box('chopstick', 1.2, 16, 2.6, 1, 7, 1, {pitch: 14, roll: -12})
  box('chopstick', 2.2, 16, 2.2, 1, 7, 1, {pitch: 10, roll: -20})
  bone('head', 0, 10, -7)
  box('dachshead', 0, 11.5, -10, 6, 5, 5)
  box('dachs', 0, 10.5, -14, 4, 3, 4)
  box('nose', 0, 11.5, -16.3, 2, 1, 1)
  gaze('head', 2, 12.5, -12.5, {eye: 'bead', lid: 'dachshead', w: 1, h: 2})
  for (const s of sides) {
   bone('ear_' + side(s), s * 3, 13, -9.5, 'head')
   box('dachsear', s * 3.5, 10.5, -9.5, 1, 5, 3)
  }
  for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 9]]) {
   bone('leg_' + name + '_' + side(s), s * 2.2, 6, z)
   box('dachsleg', s * 2.2, 3, z, 2, 6, 2)
  }
  bone('tail', 0, 9.5, 11.5)
  box('dachs', 0, 11, 13.2, 1, 1, 4, {pitch: 30, pivot: [0, 9.5, 11.5]})
 },
 coats: {
  dachs: solid('bay', 3, {grain: .22}),
  dachscream: solid('bay', 5, {grain: .2}),
  dachshead: f => f.side === 1 && f.y >= f.H - 2 ? grain('bay', 4, f, .2) : shade('bay', 3, f, {grain: .22}),
  dachsear: f => f.side < 4 && f.y >= f.H - 1 ? ramps.bay[1] : shade('bay', 2, f, {grain: .25}),
  dachsleg: f => f.y >= f.H - 1 || f.side === 5 ? ramps.bay[1] : grain('bay', 2, f, .25),
  // Noodles: wavy gold strands with scallion flecks.
  noodles(f) {
   const {x, y, side} = f
   if (side !== 4) return grain('linen', 4, f, .2)
   if ((x * 5 + y * 3) % 11 === 0) return ramps.stalk[4]
   return ramps.gold[(x + (y >> 1)) % 3 === 0 ? 2 : y % 2 ? 3 : 4]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .6, loop: true, settle: ['heart']},
   {key: 'sniff', length: 3, gesture: true, settle: ['heart']}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   p.squat(four, .25 * breath(u))
   p.turn('head', 2 * wave(u, .1), 9 * wave(u, .2), 2 * wave(u, .35))
   p.turn('bowl', 0, 0, wave(u, .3))
   for (const s of sides) p.turn('ear_' + side(s), 4 * wave(u, s > 0 ? .1 : .3))
   wag(p, u, 22 * hold(u, .6, .64, .78, .82), 12)
   p.blink(t, 1.1, 2.9)
  },
  walk(p, u) {
   trot(p, u, {swing: 34, rise: .8})
   p.turn('heart', 1.2 * wave(u, .25, 2), 2 * wave(u), 1.5 * wave(u))
   p.turn('bowl', 0, 0, -1.5 * wave(u))
   p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
   for (const s of sides) p.turn('ear_' + side(s), 10 * wave(u, .2, 2), 0, s * 6 * wave(u, .25))
   wag(p, u, 18, 2)
  },
  sniff(p, u, t) {
   const down = hold(u, .08, .22, .7, .86), sniff = down * max(0, wave(u, 0, 12))
   bow(p, -7 * down, dachsHips)
   p.turn('bowl', 7 * down)
   p.turn('head', -20 * down + 3 * sniff, 14 * down * wave(u, .2, 2))
   for (const s of sides) p.turn('ear_' + side(s), -14 * down)
   wag(p, u, 26 * hold(u, .74, .78, .9, .96), 14)
   p.blink(t, 2.4)
  },
  hit(p, u) {
   const k = flinch(p, u)
   p.turn('bowl', 0, 0, 5 * k * wave(u, 0, 2))
   for (const s of sides) p.turn('ear_' + side(s), 18 * k)
   p.turn('tail', -12 * k)
  },
  death(p, u) {
   const {fall, limp} = topple(p, u)
   p.turn('bowl', 0, 0, 8 * fall)
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 18 * limp)
   p.turn('tail', -16 * limp)
  }
 }
}
