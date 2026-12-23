import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, grain, hash, clamp} from '../pigments.mjs'
import {wave, smooth, hold, arc, bounce, hit} from '../beats.mjs'
import {ring} from '../limbs.mjs'
import {ring as hoop, steam} from './parts.mjs'
import {puffs, drop, shutdown} from './moves.mjs'

const {min, max, abs, hypot, sin, cos, asin, atan2, PI} = Math
const degrees = 180 / PI
// Lying down, the kettle rests on two legs and the widest plate of the belly at this roll.
const FLANK = 66.2

// The bail is drawn upright in the X-Y plane and folded back over its hinge line. A slanted piece needs both turns
// in one, so the fold is worked into its three angles.
function bail(box, paint, [x, y, z], fold, across, up, w, h, d, slant = 0) {
 const f = fold / degrees, r = slant / degrees
 box(paint, x + across, y + up * cos(f), z + up * sin(f), w, h, d, {
  pitch: degrees * atan2(sin(f) * cos(r), cos(f)), yaw: -degrees * asin(sin(f) * sin(r)), roll: degrees * atan2(cos(f) * sin(r), cos(r))
 })
}

// Blades bend up into a shallow cone under load and sag below level without it.
function cone(p, up) {
 for (const s of sides) p.turn('blade_' + side(s), 0, 0, s * up)
}
// A tilted lid stands on its rim, so its middle rises with the angle and the low edge never cuts into the shoulder.
function tiltLid(p, up, pitch, roll) {
 p.move('lid', 0, up + 6.2 * sin(hypot(pitch, roll) / degrees))
 p.turn('lid', pitch, 0, roll)
}
// Steam lifts the lid from below: it hops and lands on alternating edges.
function chatter(p, u, amount, cycles) {
 tiltLid(p, .9 * amount * abs(wave(u, 0, cycles)), 1.6 * amount * wave(u, .25, cycles), 2.6 * amount * wave(u, 0, cycles))
}

export default {
 id: 'kettle_copter',
 story: 'A cast-iron kettle that learned to fly from the bamboo dragonfly toys sold at the gate. It brings hot water to any table that waves, and its charcoal window glows brighter when the water is close to the boil.',
 role: 'Creature', health: 20, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26,
 coats: {
  // Tetsubin skin: rows of cast hobnails, staggered and centered on every plate, on a field that darkens downward.
  hobnail(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return grain('iron', side === 4 ? 3 : 1, f, .12)
   if (y === 0) return ramps.iron[4]
   if (y === H - 1) return ramps.iron[0]
   const row = Math.floor((y - 1) / 2), nail = (x - (W >> 1) + 16 + 2 * row) % 4 === 0
   if (nail) return y % 2 ? ramps.ink[5] : ramps.iron[1]
   return ramps.iron[y > H * .6 ? 1 : 2]
  },
  // Smooth cast iron of the spout and the bail: a lit ridge and a dark underside, so they stand off the belly.
  cast(f) {
   const {x, W, side} = f
   if (side > 3) return grain('iron', side === 4 ? 3 : 1, f, .3)
   if (x === 0 && W > 1) return ramps.ink[5]
   return grain('iron', x === W - 1 ? 2 : 3, f, .15)
  },
  // The fire behind the round window burns from low in the grate.
  hearth(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) return ramps.iron[(x + y) % 2]
   const d = hypot(x + .5 - W / 2, (y + .5 - H * .62) * 1.1) + hash(x, y, 3) * .8 - .4
   return d < 1 ? ramps.ember[3] : d < 1.9 ? ramps.ember[1] : ramps.lamp[clamp(7.2 - d * 1.05, 6)]
  },
  // Embers in the tray glow through the gap below the belly, darker toward the ash.
  embers(f) {
   const n = hash(f.x, f.y, f.side)
   return ramps.lamp[n > .8 ? 5 : n > .45 ? 3 : n > .2 ? 1 : 0]
  },
  // Lacquered tray with one gold line that runs unbroken around its rim.
  tray(f) {
   if (f.side < 4 && f.y === 0) return ramps.gold[f.x % 5 === 2 ? 5 : 4]
   return grain('scarlet', f.side === 5 ? 1 : f.side === 4 ? 3 : 2, f, .15)
  },
  // One bamboo strip per blade, with its grain along the blade, a dark node and a lacquered tip.
  blade(f, end) {
   const {x, y, W, H, side} = f, out = end === 'left' ? x : W - 1 - x
   if (side === 0 || side === 2) return ramps.bamboo[4]
   if (end && out > W - 4) return out === W - 3 ? ramps.gold[4] : grain('scarlet', side === 5 ? 2 : 3, f, .2, 1)
   if (x === 0) return ramps.bamboo[1]
   const n = hash(Math.floor(x / 3), y, side)
   return ramps.bamboo[side === 5 ? 3 : y === 0 ? 6 : n > .7 ? 5 : n < .2 ? 3 : 4]
  },
  // Lacquered cord wound around the grip of the bail.
  winding(f) {
   const along = f.W > f.H ? f.x : f.y
   return along % 3 === 2 ? ramps.scarlet[1] : ramps.scarlet[f.side === 4 ? 5 : f.side === 5 ? 2 : along % 3 ? 3 : 4]
  }
 },
 build({bone, box, drum}) {
  // The body hangs from the rotor head, so it can trail and swing below it.
  bone('heart', 0, 38, 0, null)
  box('brassplate', 0, 38, 0, 2, 2, 2)
  bone('hull', 0, 38, 0)
  // The mast runs through the lid deep into the belly, so the lid can ride up and down on it.
  box('rod', 0, 30.5, 0, 2, 15, 2)
  drum('hobnail', 0, 15.5, 0, 18, 3)
  // The front plate of the belly is left out: the fire sits in the gap and a brass ring frames it.
  for (let i = 1; i < 8; i++) {
   const a = i * PI / 4
   box('hobnail', -10 * sin(a), 20.5, -10 * cos(a), 9, 7, 2, {yaw: i * 45})
  }
  box('hearth', 0, 20.5, -9, 7, 7, 2)
  hoop(box, 'brassplate', 0, 20.5, -10.6, 4.5, 4, 1, 2)
  drum('hobnail', 0, 25, 0, 19, 2)
  drum('iron', 0, 26.5, 0, 14, 2)
  for (const s of sides) box('brassplate', s * 9.5, 25.5, 0, 3, 3, 3)
  box('cast', 11.6, 18.4, 0, 5, 6, 5, {roll: -68})
  box('cast', 15, 20.7, 0, 4, 5, 4, {roll: -38})
  box('cast', 16.6, 24.2, 0, 3, 5, 3, {roll: -14})
  box('cast', 18, 27, 0, 3, 3, 3, {roll: -44})
  box('brassplate', 19.2, 28.2, 0, 4, 2, 4, {roll: -44})
  bone('lid', 0, 27.5, 0, 'hull')
  drum('brassplate', 0, 27.5, 0, 12, 2)
  drum('hobnail', 0, 29.5, 0, 10, 2)
  for (const yaw of [0, 45]) box('brassplate', 0, 31.5, 0, 4, 2, 4, {yaw})
  bone('handle', 0, 25.5, 0, 'hull')
  const hinge = [0, 25.5, 0], fold = 42
  for (const s of sides) {
   bail(box, 'cast', hinge, fold, s * 10, 3, 1, 6, 2)
   bail(box, 'cast', hinge, fold, s * 8, 8, 1, 6, 2, s * 45)
  }
  bail(box, 'winding', hinge, fold, 0, 10, 12, 2, 2)
  bone('burner', 0, 14, 0, 'hull')
  for (const yaw of [0, 45]) box('embers', 0, 13, 0, 11, 2, 11, {yaw})
  drum('tray', 0, 11, 0, 14, 2)
  for (const s of sides) for (const e of sides) box('cast', s * 5, 8.8, e * 5, 2, 4, 2, {pitch: -e * 18, roll: s * 18})
  bone('rotor', 0, 38, 0)
  for (const yaw of [0, 45]) box('brassplate', 0, 39, 0, 4, 3, 4, {yaw})
  for (const s of sides) {
   bone('blade_' + side(s), s * 1.5, 38.5, 0, 'rotor')
   for (const [i, twist] of [32, 20, 8].entries()) {
    box(i === 2 ? 'blade:' + side(s) : 'blade', s * (5 + 6.5 * i), 38.5, 0, 7, 1, 5 - (i === 2), {pitch: s * twist})
   }
  }
  steam(bone, box, 19, 28, 0, 'hull', 3)
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 2, loop: true, travel: true},
   {key: 'pour', length: 3.4, gesture: true}, hit(.5), shutdown(2.6)
  ],
  spins: {rotor: {axis: 'yaw', rate: {idle: 540, fly: 1440, pour: 720, hit: 300}}},
  // The bail leans on its lugs and only swings along its hinge, short of the mast in front and the shoulder behind.
  dangles: {handle: {hz: 2.2, fade: .16, limit: [12, 12, 2]}},
  // The pressure builds twice per loop until the lid chatters and the spout blows off.
  idle(p, u) {
   const boil = hold(u, .2, .3, .4, .5) + .7 * hold(u, .7, .78, .84, .94)
   p.move('heart', .6 * wave(u), 1.1 * wave(u, 0, 2), 0)
   p.turn('heart', 1.2 * wave(u, 0, 2), 5 * wave(u), -2 * wave(u))
   p.turn('hull', 1.4 * wave(u, .1, 2), 0, -2.2 * wave(u, .12))
   cone(p, 1 + .8 * wave(u, .1, 2))
   chatter(p, u, boil, 20)
   puffs(p, u, {cycles: 4, strength: .6 + .55 * boil, travel: [3, 9, -1]})
  },
  // The rotor pulls ahead and strains upward, the heavy kettle trails below it and surges a beat late.
  fly(p, u) {
   p.move('heart', 1.2 * wave(u), .7 * wave(u, 0, 4), 0)
   p.turn('heart', -13 + 1.5 * wave(u, 0, 2), 0, -3.5 * wave(u, .05))
   p.turn('hull', -5 + 2.5 * wave(u, .2, 2), 2.5 * wave(u, .2), -3 * wave(u, .2))
   cone(p, 5 + 1.2 * wave(u, .1, 4))
   chatter(p, u, .55 + .25 * wave(u, .3, 2), 12)
   puffs(p, u, {cycles: 4, strength: .9, travel: [2, 5, 12]})
  },
  // It rocks back to gather the water, then tips spout first toward the table in front and pours in gulps.
  pour(p, u, t) {
   const back = hold(u, 0, .13, .15, .27), tip = hold(u, .16, .33, .66, .78), glug = tip * wave(u, 0, 10)
   const swing = ring(t, .78 * 3.4, 1.6, 3.2) * (1 - smooth((u - .9) / .1)), over = ring(t, .31 * 3.4, 2, 5) * tip
   p.move('heart', 4 * tip - 1.5 * back, 3 * tip - 1.6 * back + .5 * glug + .8 * swing, 0)
   p.turn('heart', -3 * tip, 26 * hold(u, .04, .3, .72, .95), 5 * back - 18 * tip + 3 * swing)
   p.turn('hull', 2 * swing, 0, 6 * back - 15 * tip - 5 * over + 1.6 * glug + 8 * swing)
   cone(p, 1 + 4 * tip - 2 * back)
   tiltLid(p, .4 * max(0, glug), 0, -1.5 * glug)
   puffs(p, u, {cycles: 6, strength: .6 + tip, travel: [3 + 7 * tip, 9 - 6 * tip, -1]})
  },
  // A knock from the side: the hull swings out under the rotor, the lid jumps and rattles itself quiet.
  hit(p, u, t) {
   const calm = 1 - smooth((u - .7) / .3), knock = ring(t, 0, 3.6, 6) * calm, late = ring(t, .05, 3.6, 5) * calm
   p.move('heart', -4 * knock, -.8 * knock, 0)
   p.turn('heart', 5 * knock, 6 * late, 17 * knock)
   p.turn('hull', 3 * late, 0, 13 * late)
   cone(p, 1 - 7 * ring(t, 0, 5, 6) * calm)
   tiltLid(p, 1.2 * bounce(u, .22, .18) + .4 * bounce(u, .56, .12), 2 * late, -4 * ring(t, .05, 6, 6) * calm)
   puffs(p, u, {cycles: 1, strength: 1.3 * hold(u, 0, .2, .4, .9), travel: [4, 7, 0]})
  },
  // The rotor chokes, the kettle spins down once around itself, lands on its legs, topples onto its flank and rocks still.
  death(p, u, t) {
   const choke = hold(u, 0, .05, .14, .24), fall = drop((u - .1) / .34), tip = drop((u - .46) / .19), thud = ring(t, .65 * 2.6, 2.4, 4.5)
   p.turn('heart', 6 * choke * wave(u, 0, 12) + 5 * hold(u, .12, .3, .36, .46), 360 * smooth((u - .08) / .42), FLANK * tip - 7 * hold(u, .1, .3, .38, .47) - 9 * abs(thud))
   p.turn('rotor', 0, 450 * (1 - (1 - min(1, u / .52)) ** 2))
   const dent = ring(t, .44 * 2.6, 4, 5) + .8 * ring(t, .65 * 2.6, 4, 5)
   cone(p, 1 + 6 * hold(u, .1, .3, .4, .46) - 4 * smooth((u - .44) / .1) - 7 * dent)
   chatter(p, u, choke, 13)
   const ajar = smooth((u - .63) / .06)
   tiltLid(p, 1.3 * bounce(u, .48, .05) + .6 * ajar, 0, 4 * ajar + 2 * thud)
   puffs(p, u, {cycles: 3, strength: 1.2 * (1 - smooth(u / .3)) + 1.4 * hold(u, .43, .48, .56, .72), travel: [4, 8, -1]})
   p.land(fall)
   p.move('heart', 0, 1.2 * hold(u, 0, .05, .08, .16) + 2.6 * arc((u - .44) / .1) + .9 * arc((u - .65) / .07))
  }
 }
}
