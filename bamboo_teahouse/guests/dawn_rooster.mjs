import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, hold, bounce, hit, death, two, waddle, flinch, topple} from '../beats.mjs'
import {ramps, grain, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

function strut(p, u, amount = 1) {
 waddle(p, u, {swing: 24 * amount, rise: 1.3 * amount, roll: 5 * amount})
 // The head holds still in space while the body passes under it, then snaps forward: a bird's walk.
 const snapAt = v => smooth(((v % .5) + .5) % .5 / .14)
 p.move('head', 0, .2 * lift(u, .1, 2), 1.4 * amount * (snapAt(u) - .5) * -1)
}

export default {
 id: 'dawn_rooster',
 story: 'A rooster who wakes the kitchen before the first bun goes into the steamer. It crows from the roof ridge and then struts the tables looking for crumbs.',
 role: 'Creature', health: 10, collision: {width: .6, height: 1.4}, yaw: .74, pitch: .22,
 build({bone, box, sideGaze}) {
  bone('heart', 0, 7, 1, null)
  box('rooster', 0, 11, 1, 7, 7, 10)
  box('roosterchest', 0, 10.5, -4.3, 5, 5, 1)
  bone('head', 0, 14, -3)
  box('roosterhead', 0, 15.5, -3.5, 4, 3, 4)
  box('roosterhead', 0, 18.5, -4, 4, 4, 4)
  box('roosterbeak', 0, 18, -6.5, 2, 1, 1)
  box('comb', 0, 21.5, -4, 1, 2, 4)
  box('comb', 0, 16.5, -6.4, 1, 2, 1)
  sideGaze('head', 2, 19, -4.5, {eye: 'bead', lid: 'roosterhead', h: 1, d: 1})
  for (const s of sides) {
   bone('wing_' + side(s), s * 3.5, 13, -2)
   box('roosterwing', s * 4, 11, 1.5, 1, 5, 8, {pitch: 8})
  }
  bone('tail', 0, 13, 5.5)
  ;[[-1, -20, 8], [0, -38, 9], [1, -56, 8]].forEach(([x, pitch, d]) => {
   box('roostertail', x, 13 + Math.sin(-pitch * Math.PI / 180) * d / 2, 5.5 + Math.cos(pitch * Math.PI / 180) * d / 2, 1, 2, d, {pitch, pivot: [x, 13, 5.5]})
  })
  for (const s of sides) {
   bone('leg_' + side(s), s * 2, 7.5, 1)
   box('roosterleg', s * 2, 4.5, 1, 1, 6, 1)
   box('roosterleg', s * 2, .5, 0, 3, 1, 4)
  }
 },
 coats: {
  rooster(f) {
   if (f.side === 5) return grain('dough', 3, f, .2)
   if (f.side < 4 && f.y < 2) return grain('gold', 3, f, .25)
   return shade('bay', 4, f, {grain: .25})
  },
  roosterchest: f => grain('bay', f.y < 2 ? 3 : 2, f, .3),
  // Hackles: gold feathers that darken toward the shoulders.
  roosterhead: f => f.side === 5 ? grain('gold', 2, f, .3) : grain('gold', f.y < 2 ? 4 : 3, f, .3),
  roosterwing(f) {
   if (f.side !== 0 && f.side !== 2) return grain('bay', 3, f, .2)
   if (f.y >= f.H - 2) return ramps.jade[(f.x % 2) + 1]
   return (f.x + f.y) % 4 === 0 ? ramps.bay[2] : grain('bay', f.y < 2 ? 5 : 4, f, .2)
  },
  // Sickle feathers: dark ink with a jade sheen every few texels.
  roostertail: f => f.y % 4 === 1 && f.side < 4 ? ramps.jade[3] : grain('ink', 2, f, .3),
  comb: solid('scarlet', 4, {grain: .25}),
  roosterleg: f => grain('gold', 2, f, .15)
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true, settle: ['heart']},
   {key: 'crow', length: 3, gesture: true, settle: ['heart']}, hit(), death(2.2)
  ],
  idle(p, u, t) {
   p.squat(two, .3 * breath(u))
   const peck = bounce(u, .5, .03) + bounce(u, .58, .03)
   p.turn('heart', -8 * peck)
   p.turn('head', 3 * wave(u, .1) - 22 * peck, 12 * hold(u, .1, .13, .28, .31) - 12 * hold(u, .74, .77, .9, .93))
   p.turn('tail', 2 * wave(u, .2), 0, 3 * wave(u, .35))
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
   p.blink(t, .8, 2.3)
  },
  walk(p, u) {
   strut(p, u)
   p.turn('tail', 4 * wave(u, .2, 2), 6 * wave(u, .15))
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (3 + 2 * wave(u, .1, 2)))
  },
  crow(p, u, t) {
   const puff = hold(u, .06, .2, .7, .84), call = hold(u, .26, .32, .6, .68), flap = hold(u, .1, .16, .28, .36)
   p.turn('heart', 12 * puff)
   for (const leg of two) p.turn(leg, -12 * puff)
   p.turn('head', 26 * call - 6 * flap, 0, 3 * call * wave(u, 0, 8))
   p.move('head', 0, 1.2 * call, .6 * call)
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (40 * flap * (1 + wave(u, 0, 10)) / 2 + 6 * puff))
   p.turn('tail', 14 * puff)
   p.blink(t, 1.9)
  },
  hit(p, u) {
   const k = flinch(p, u, {legs: two})
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 26 * k)
   p.turn('tail', 12 * k)
  },
  death(p, u) {
   const {limp} = topple(p, u, {legs: two})
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (30 * hold(u, 0, .15, .35, .55) + 8 * limp))
   p.turn('tail', -10 * limp)
  }
 }
}
