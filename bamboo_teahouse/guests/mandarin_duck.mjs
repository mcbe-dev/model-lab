import {sides} from '../kit.mjs'
import {wave, breath, hold, hit, death, two, waddle, flinch, topple} from '../beats.mjs'
import {ramps, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

export default {
 id: 'mandarin_duck',
 story: 'A mandarin drake who waddles between the tables with his sails raised. He is only polite to the teapot.',
 role: 'Creature', health: 10, collision: {width: .7, height: 1.2}, yaw: .7, pitch: .24,
 build({bone, box, sideGaze}) {
  bone('heart', 0, 6, 1, null)
  box('duckflank', 0, 9, 2, 9, 7, 14)
  box('duckchest', 0, 9, -5.5, 7, 6, 3)
  box('duckback', 0, 12.8, 3, 7, 1, 10)
  for (const s of sides) box('sail', s * 2.5, 15, 5, 1, 5, 5, {roll: -s * 12})
  bone('head', 0, 12, -4)
  box('duckchest', 0, 13, -6, 4, 4, 4)
  box('duckhead', 0, 17, -6.5, 6, 6, 6)
  box('duckcrest', 0, 19.5, -2.5, 4, 3, 4, {pitch: -20})
  box('bill', 0, 15.5, -10.5, 2, 2, 3)
  sideGaze('head', 3, 17.5, -7.5, {eye: 'bead', lid: 'duckhead', h: 2, d: 1})
  for (const s of sides) {
   bone('wing_' + side(s), s * 4.5, 12, -2)
   box('duckwing', s * 5, 10, 2.5, 1, 4, 9, {pitch: 8, roll: -s * 6})
  }
  bone('tail', 0, 10, 8.5)
  box('ducktail', 0, 11, 10.5, 5, 2, 4, {pitch: 20})
  for (const s of sides) {
   bone('leg_' + side(s), s * 2.5, 6, 2)
   box('duckleg', s * 2.5, 3.5, 2, 1, 5, 1)
   box('duckleg', s * 2.5, .5, .5, 3, 1, 4)
  }
 },
 coats: {
  duckflank(f) {
   return shade('gold', 2, f, {grain: .25})
  },
  duckchest: solid('scarlet', 1, {grain: .25}),
  duckback: solid('ink', 2),
  ducktail: solid('hide', 3),
  sail(f) {
   if (f.side < 4 && f.y === 0) return ramps.orange[4]
   if ((f.side === 1 || f.side === 3) && f.x === f.W - 1) return ramps.ink[2]
   return f.side === 0 || f.side === 2 ? ramps.orange[f.x % 2 ? 2 : 3] : ramps.orange[2]
  },
  // Mandarin head: jade crown, a long pale stripe from the eye backward and an orange ruff below.
  duckhead(f) {
   const {y, H, side} = f
   if (side === 4) return shade('jade', 3, f)
   if (side === 5) return ramps.orange[(f.x + y) % 3 ? 2 : 1]
   if (y < 2) return ramps.jade[y ? 3 : 4]
   if ((side === 0 || side === 2) && y === 2) return ramps.linen[5]
   if (y >= H - 2) return ramps.orange[y === H - 1 ? 2 : 3]
   return side === 1 ? ramps.linen[4] : ramps.linen[3]
  },
  duckcrest: f => f.side > 3 ? ramps.jade[(f.x + f.y) % 3 ? 4 : 3] : f.y === 0 ? ramps.jade[4] : f.y < 2 ? ramps.jade[3] : ramps.scarlet[3],
  bill: f => f.side === 4 && f.y === f.H - 1 ? ramps.linen[5] : shade('scarlet', 4, f),
  duckleg: solid('orange', 2, {grain: .1}),
  duckwing(f) {
   if (f.side === 0 || f.side === 2) {
    return (f.x + f.y) % 4 === 0 ? ramps.hide[3] : ramps.hide[f.y < 2 ? 5 : 4]
   }
   return ramps.hide[3]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: .9, loop: true, settle: ['heart']},
   {key: 'flap', length: 2.4, gesture: true, settle: ['heart']}, hit(), death(2)
  ],
  idle(p, u, t) {
   p.squat(two, .3 * breath(u))
   p.turn('head', 3 * wave(u, .1) - 6 * hold(u, .55, .6, .7, .76), 10 * wave(u, .2))
   p.turn('tail', 0, 16 * hold(u, .3, .33, .4, .44) * wave(u, 0, 14))
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 3 * breath(u))
   p.blink(t, .7, 2.1)
  },
  walk(p, u) {
   waddle(p, u, {swing: 26, rise: 1.2, roll: 8})
   p.turn('head', 5 * wave(u, .15, 2), 0, -7 * wave(u))
   p.move('head', 0, 0, -.6 * wave(u, .1, 2))
   p.turn('tail', 0, 12 * wave(u, .15))
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (4 + 3 * wave(u, .1, 2)))
  },
  flap(p, u, t) {
   const rise = hold(u, .12, .26, .6, .74), beat = hold(u, .2, .26, .56, .66), wiggle = hold(u, .74, .78, .88, .94)
   p.turn('heart', 18 * rise)
   for (const leg of two) p.turn(leg, -18 * rise)
   p.turn('head', -12 * rise, 0, 4 * beat * wave(u, 0, 6))
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (34 * beat + 26 * beat * wave(u, 0, 9)))
   p.turn('tail', 10 * rise, 20 * wiggle * wave(u, 0, 18))
   p.blink(t, 1.9)
  },
  hit(p, u) {
   const k = flinch(p, u, {legs: two})
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 22 * k)
   p.turn('tail', 14 * k)
  },
  death(p, u) {
   const {limp} = topple(p, u, {legs: two})
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (28 * hold(u, 0, .15, .35, .55) + 8 * limp))
  }
 }
}
