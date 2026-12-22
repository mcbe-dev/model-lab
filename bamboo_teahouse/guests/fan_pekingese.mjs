import {sides} from '../kit.mjs'
import {wave, breath, hold, bounce, hit, death, four, trot, flinch, topple} from '../beats.mjs'
import {ramps, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const leaves = [-63, -42, -21, 0, 21, 42, 63]
function fold(p, amount) {
 leaves.forEach((angle, i) => p.turn('fan_' + i, 0, 0, -angle * amount))
}

export default {
 id: 'fan_pekingese',
 story: 'A pekingese who carries a red folding fan where its tail should be. It opens the fan with a snap whenever a guest admires it, and sometimes when nobody does.',
 role: 'Creature', health: 16, collision: {width: .8, height: 1.2}, yaw: .6, pitch: .24,
 build({bone, box, gaze}) {
  bone('heart', 0, 6, 1, null)
  box('peke', 0, 8.5, 2, 9, 6, 14)
  box('pekeskirt', 0, 5.5, 2, 10, 2, 14)
  box('pekemane', 0, 10, -4, 12, 9, 5)
  bone('head', 0, 10, -5)
  box('pekehead', 0, 11.5, -8.5, 9, 7, 4)
  box('pekemask', 0, 10.5, -10.8, 4, 2, 1)
  box('nose', 0, 11, -11.5, 2, 1, 1)
  box('scarlet', 0, 15.5, -8, 3, 1, 2)
  gaze('head', 3, 13, -10.5, {eye: 'bead', lid: 'pekehead', w: 1, h: 2})
  for (const s of sides) {
   bone('ear_' + side(s), s * 4.2, 14, -8, 'head')
   box('pekeear', s * 5.5, 11, -8, 2, 7, 4)
  }
  bone('fan', 0, 11, 8)
  ;[-63, -42, -21, 0, 21, 42, 63].forEach((roll, i) => {
   bone('fan_' + i, 0, 11, 8, 'fan')
   box('fanleaf', 0, 16, 8 + i * .3, 4, 10, 1, {roll, pivot: [0, 11, 8 + i * .3]})
  })
  for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 6]]) {
   bone('leg_' + name + '_' + side(s), s * 3, 5.5, z)
   box('pekeleg', s * 3, 2.5, z, 3, 5, 3)
  }
 },
 coats: {
  peke: solid('gold', 4, {grain: .3}),
  pekeskirt: f => f.side < 4 ? ramps.gold[f.x % 2 ? 2 : 3] : ramps.gold[(f.x + f.y) % 3 ? 3 : 2],
  pekemane(f) {
   if (f.side < 4 && f.y === f.H - 1 && f.x % 2) return ramps.gold[2]
   return shade('gold', 4, f, {grain: .38})
  },
  pekehead: solid('gold', 4, {grain: .2}),
  pekemask: solid('ink', 2, {grain: .2}),
  pekeear: f => f.side < 4 && f.y >= f.H - 2 && f.x % 2 ? ramps.bamboo[3] : shade('bamboo', 4, f, {grain: .3}),
  pekeleg: solid('gold', 3, {grain: .2}),
  // Folding fan leaf: gold rib on one edge, scarlet paper that lightens toward the outer rim.
  fanleaf(f) {
   const {x, y, H, side} = f
   if (side !== 1 && side !== 3) return ramps.gold[2]
   if (x === 0) return ramps.gold[3]
   if (y === 0) return ramps.gold[4]
   if (y === 2 && x === 2) return ramps.gold[4]
   return ramps.scarlet[y < 4 ? 4 : y > H - 3 ? 2 : 3]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.4, loop: true}, {key: 'walk', length: .6, loop: true, settle: ['heart']},
   {key: 'flourish', length: 3, gesture: true, settle: ['heart']}, hit(), death(2.2)
  ],
  idle(p, u, t) {
   p.squat(four, .3 * breath(u))
   p.turn('head', 2 * wave(u, .1), 7 * wave(u, .25), 3 * wave(u, .4))
   p.turn('fan', 3 * wave(u, .3), 0, 3 * wave(u, .15))
   leaves.forEach((_, i) => p.turn('fan_' + i, 0, 0, 1.5 * wave(u, .2 + i * .06, 2)))
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 4 * wave(u, .3 + (s > 0 ? .1 : 0)))
   p.blink(t, 1, 2.8)
  },
  walk(p, u) {
   trot(p, u, {swing: 28, rise: .9})
   p.turn('heart', 1.5 * wave(u, .25, 2), 2 * wave(u), 2 * wave(u, .25))
   p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
   p.turn('fan', 4 * wave(u, .2, 2), 0, 5 * wave(u, .3))
   for (const s of sides) p.turn('ear_' + side(s), 6 * wave(u, .2, 2), 0, s * 8 * wave(u, .25 + (s > 0 ? .1 : 0)))
  },
  flourish(p, u, t) {
   const shut = hold(u, .06, .2, .38, .44), snap = hold(u, .44, .48, .74, .9), proud = hold(u, .4, .5, .8, .94)
   fold(p, .92 * shut - .12 * snap * (1 + wave(u, 0, 6)) / 2)
   p.turn('fan', -8 * shut + 6 * snap, 0, 4 * snap * wave(u, .1, 5))
   p.turn('head', 10 * proud, -10 * hold(u, .04, .2, .4, .5), 6 * proud)
   for (const s of sides) p.turn('ear_' + side(s), -6 * proud, 0, s * 10 * bounce(u, .47, .05))
   p.squat(four, .5 * shut)
   p.shut(hold(u, .52, .56, .76, .8))
  },
  hit(p, u) {
   const k = flinch(p, u)
   fold(p, .4 * k)
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 16 * k)
  },
  death(p, u) {
   const {limp} = topple(p, u)
   fold(p, .7 * limp)
   p.turn('fan', 0, 0, -8 * limp)
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 12 * limp)
  }
 }
}
