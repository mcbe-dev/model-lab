import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death, two} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob, pair} from '../gait.mjs'
import {ramps, grain, pelt, jag, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

// Plumage no shared ramp covers: the breast, the wing patch and the bronze crown.
const plum = ['2a0f29', '3e173a', '56214d', '702d62', '8c4079', 'ac5e95']
const teal = ['0c2831', '113e49', '185763', '22767f', '36989d', '68c4bf']
const bronze = ['14301f', '1d482e', '2c603a', '4d7a3e', '86883a', 'bc8c3a']

// Feathers in a ramp of our own: a quiet field, a lit upper edge, a darker hem and single short strokes in staggered rows.
const plume = (ramp, base, f, strokes = .4) => {
 const {x, y, H, side} = f, row = y >> 1
 const edge = side > 3 ? side === 4 ? 1 : -1 : y === 0 ? 1 : y === H - 1 ? -1 : 0
 const n = (x + 2 * row) % 3 ? .5 : hash(x, row, side + 11)
 return ramp[Math.max(0, Math.min(ramp.length - 1, base + edge + (n < strokes ? -1 : n > 1 - strokes / 2 ? 1 : 0)))]
}

// Paper fans: the height of the paper on each of the five pleats, front to back.
const pleats = [5, 6, 7, 7, 6]

// The wing unfolds around one slanted axis: from lying along the flank to reaching straight out, back side up.
const sin = degrees => Math.sin(degrees * Math.PI / 180), cos = degrees => Math.cos(degrees * Math.PI / 180)
const spread = (p, s, open, beat = 0, bend = 0) => {
 const angle = open * Math.PI * 2 / 3, c = Math.cos(angle), k = (1 - c) / 3, d = Math.sin(angle) / Math.sqrt(3)
 const tilt = Math.atan2(k + d, c + k) * 180 / Math.PI
 p.turn('wing_' + side(s), tilt, -s * Math.asin(k - d) * 180 / Math.PI, s * (tilt + beat))
 p.turn('wingtip_' + side(s), -14 * open, s * bend)
}
// Opens a sail like a folding fan: every pleat turns further than the one in front of it.
const unfold = (p, s, amount) => {
 for (const i of pleats.keys()) if (i !== 2) p.turn(`pleat_${side(s)}_${i}`, (i - 2) * 8 * amount)
}

// The wing shows its painted back on the flank and barred pale quills on the inside; `outer` is the face turned out.
const vane = outer => f => {
 const {x, y, W, H, side} = f
 if (side !== outer && side !== 2 - outer) return ramps.hide[2]
 const back = outer ? W - 1 - x : x
 if (side !== outer) return y === 0 ? ramps.hide[4] : (x + (y >> 1)) % 3 ? ramps.dough[y === H - 1 ? 3 : 4] : ramps.hide[5]
 if (y === H - 1) return back < 5 ? ramps.linen[5] : ramps.hide[3]
 if (back < 5 && y > 1) return teal[hash(x, y, 1) > .6 ? 4 : 3]
 return ramps.hide[y === 0 ? 4 : (x + 2 * (y >> 1)) % 4 ? 3 : 2]
}
const quill = outer => f => {
 const {x, y, H, side} = f
 if (side !== outer && side !== 2 - outer) return ramps.hide[1]
 if (side !== outer) return (x + y) % 3 ? ramps.dough[3] : ramps.hide[5]
 return y === H - 1 ? ramps.linen[3] : ramps.hide[y % 2 ? 1 : 2]
}

export default {
 id: 'mandarin_duck',
 story: 'A mandarin drake who waddles between the tables with his sails raised like two paper fans. He is only polite to the teapot.',
 role: 'Creature', health: 10, collision: {width: .7, height: 1.4}, yaw: .7, pitch: .2,
 build({bone, box, sideGaze}) {
  // Boat-shaped body: a deep breast in front, a keel that rises to a narrow stern.
  bone('heart', 0, 9, 1, null)
  box('breast', 0, 9.9, -3.8, 8, 7, 5)
  box('breast', 0, 9.9, -6.6, 6, 6, 2)
  box('breast', 0, 6, -4.3, 6, 1, 3)
  box('nape', 0, 13.7, -4, 6, 1, 4)
  box('bars', 0, 9.6, -.9, 9, 7, 3)
  box('flank', 0, 10, 3.9, 10, 6, 8, {pitch: -8})
  box('belly', 0, 6.5, 2, 5, 2, 10, {pitch: -8})
  box('back', 0, 13.2, 3, 6, 2, 9, {pitch: -4})
  box('rump', 0, 11.4, 8.6, 7, 4, 5, {pitch: -18})

  bone('neck', 0, 12.5, -4.6)
  box('nape', 0, 14.6, -4.9, 4, 7, 4, {pitch: -8})
  bone('head', 0, 17.2, -5.6, 'neck')
  box('skull', 0, 19.6, -6, 5, 4, 6)
  box('crown', 0, 22, -5.9, 4, 1, 7)
  box('brow', 0, 20.1, -9.5, 2, 3, 2)
  box('cheek', 0, 17.1, -6.1, 6, 3, 4)
  box('lore', 0, 17.4, -8.9, 4, 3, 2)
  box('bill', 0, 17.6, -11, 3, 2, 3)
  box('nail', 0, 17, -13.5, 3, 1, 2)
  // The eyes sit on the front corners of the skull, so they show from the front as well.
  sideGaze('head', 2.5, 19.6, -8.4, {eye: 'bead', lid: 'lid', h: 2, d: 2})
  bone('jaw', 0, 16.6, -9, 'head')
  box('under', 0, 16.2, -11, 2, 1, 4)
  // The crest sweeps from the bronze crown into an orange tip behind the nape.
  bone('crest', 0, 21, -3.6, 'head')
  box('crest', 0, 20.1, -1.2, 4, 3, 5, {pitch: 20})
  bone('crest_tip', 0, 19.2, .8, 'crest')
  box('tuft', 0, 18.2, 1.4, 3, 3, 3, {pitch: 54})
  // Whiskers: three long feathers a side fan down and back from the cheek and flare over the breast.
  for (const s of sides) {
   bone('whisker_' + side(s), s * 3, 17, -6, 'head')
   box('whisker', s * 3.2, 15.5, -6.6, 1, 4, 2, {pitch: -14, roll: s * 10})
   box('whisker', s * 3.6, 15.3, -4.9, 1, 5, 2, {pitch: -36, roll: s * 10})
   box('whisker', s * 2.8, 16, -3.4, 1, 5, 2, {pitch: -58, roll: s * 10})
  }

  for (const s of sides) {
   // Folded wings lean over the back; the quills run on past the stern.
   const at = side(s), lay = {pitch: -6, roll: s * 18}
   bone('wing_' + at, s * 4.6, 13, -1.5)
   box('vane_' + at, s * 4.7, 12.6, 2.6, 1, 5, 8, lay)
   box('covert', s * 5, 13.3, .8, 1, 3, 5, lay)
   bone('wingtip_' + at, s * 4.4, 13.2, 6, 'wing_' + at)
   box('quill_' + at, s * 4.1, 13.6, 9, 1, 3, 6, {pitch: -10, yaw: -s * 8, roll: s * 18})
   box('quill_' + at, s * 3.3, 14.5, 12.6, 1, 2, 4, {pitch: -10, yaw: -s * 8, roll: s * 18})

   // Paper fan sail: bare ribs below, pleated paper above, all on one gold rivet. The middle pleats reach highest.
   const x = s * 2.3, y = 14.2, z = 7
   bone('sail_' + at, x, y, z)
   box('gold', x, y, z, 2, 2, 2)
   for (const [i, tall] of pleats.entries()) {
    const pitch = 20 * i - 20, roll = -s * 8, aside = s * (.3 * i - .6)
    if (i !== 2) bone(`pleat_${at}_${i}`, x, y, z, 'sail_' + at)
    for (const [paint, reach, h, d] of [['rib', 2, 4, 1], [i === 4 ? 'paperend' : 'paper', 4 + tall / 2, tall, 4]]) {
     const up = reach * cos(pitch)
     box(paint, x + aside * cos(roll) - up * sin(roll), y + aside * sin(roll) + up * cos(roll), z + reach * sin(pitch), 1, h, d, {pitch, roll})
    }
   }
  }

  bone('tail', 0, 12.6, 10.4)
  box('tail', 0, 13.4, 12.2, 5, 1, 4, {pitch: -22})
  box('tail', 0, 14.65, 14.5, 3, 1, 3, {pitch: -22})
  box('vent', 0, 11.6, 11.2, 4, 2, 4, {pitch: -26})

  for (const s of sides) {
   const at = side(s), out = {yaw: -s * 9}
   bone('leg_' + at, s * 2.8, 8, 2.4)
   box('thigh', s * 2.7, 6.2, 2.4, 3, 4, 4)
   bone('shin_' + at, s * 2.8, 4.6, 3.2, 'leg_' + at)
   box('shank', s * 2.8, 2.9, 2.9, 2, 4, 2)
   bone('foot_' + at, s * 2.8, 1, 2.8, 'shin_' + at)
   box('heel', s * 2.8, .5, 2.6, 3, 1, 3, out)
   box('web', s * 3.27, .5, -.36, 5, 1, 3, out)
  }
 },
 coats: {
  breast: f => plume(plum, 3, f),
  nape: f => plume(plum, 2, f),
  // Two white bars with black between them close the breast.
  bars(f) {
   if (f.side === 0 || f.side === 2) return f.x === 1 ? ramps.ink[1] : ramps.linen[f.y ? 5 : 4]
   if (f.side > 3) return f.y === 1 ? ramps.ink[1] : ramps.linen[f.side === 4 ? 5 : 4]
   return ramps.ink[f.y % 3 ? 1 : 2]
  },
  // Golden flanks with fine wavy lines, a black and white edge at the back and a cream hem.
  flank(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return ramps.dough[hash(x, y >> 1, 3) > .75 ? 2 : 3]
   if (side === 1 || side === 3) return y ? pelt('dough', 4, f, {edges: false}) : ramps.gold[4]
   if (y >= H - jag(x, 1, side) && side < 4) return ramps.dough[4]
   const back = side === 0 ? x : side === 2 ? W - 1 - x : y
   if (back < 2) return back ? ramps.ink[1] : ramps.linen[5]
   return ramps.gold[y === 0 ? 4 : (y + (x % 6 < 3 ? 0 : 1)) % 3 === 1 ? 2 : 3]
  },
  belly: f => ramps.dough[(f.x + 2 * (f.y >> 1)) % 5 ? 4 : 3],
  back: f => plume(teal, 1, f, .5),
  rump: f => f.side === 5 || f.side < 4 && f.y >= f.H - 1 - jag(f.x, 1, f.side) ? pelt('dough', 4, f) : plume(teal, 1, f),
  // Head: bronze crown, a white stripe from the eye to the nape, orange cheeks.
  skull(f) {
   const {x, y, side} = f, dark = bronze[(x + 2 * y) % 5 ? 2 : 1]
   if (side === 0 || side === 2) return y === 0 ? bronze[3] : y < 3 ? ramps.linen[y === 1 ? 5 : 4] : ramps.orange[2]
   if (side === 1) return y < 1 ? bronze[3] : ramps.linen[y > 2 ? 4 : 5]
   if (side === 3) return y < 3 ? dark : ramps.orange[1]
   return side === 4 ? dark : ramps.orange[(x + y) % 3 ? 1 : 0]
  },
  lid: f => ramps.linen[f.y ? 2 : 3],
  // The crown warms from green over the forehead to copper where the crest begins.
  crown(f) {
   const {x, y, W, H, side} = f, along = side === 0 ? x : side === 2 ? W - 1 - x : side === 4 ? y : side === 3 ? 0 : 6
   if (side === 4 && center(f) < 1 && along < 5) return bronze[along < 2 ? 5 : 4]
   return bronze[(side === 4 ? 3 : 2) - (along > 4 && side < 5 || side === 5 && y % 2 ? 1 : 0)]
  },
  brow: f => bronze[f.side === 4 ? 3 : f.y === 0 ? 3 : f.y === f.H - 1 ? 1 : 2],
  cheek: f => f.side < 4 && f.y === 0 ? ramps.orange[3] : pelt('orange', 2, f, {strokes: .1}),
  lore: f => ramps.orange[f.side === 5 ? 1 : f.y === 0 || f.side === 4 ? 4 : f.y === 1 ? 3 : 2],
  crest(f) {
   const {x, y, W, H, side} = f
   if ((side === 0 || side === 2) && y === H - 1) return ramps.linen[5]
   const along = side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : 4
   return side === 1 ? bronze[2] : along < 2 ? bronze[2 + (hash(x, y, 2) > .6)] : along < 3 ? bronze[4] : ramps.orange[hash(x, y, 5) > .4 ? 1 : 0]
  },
  tuft: f => pelt('orange', f.side === 5 ? 0 : 1, f),
  // Long streaks from a pale root to a dark tip.
  whisker(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return ramps.orange[side === 4 ? 2 : 0]
   if (y >= H - 1) return ramps.orange[0]
   return ramps.orange[(y < 1 ? 2 : 1) - (x === (side === 0 ? 0 : W - 1) && y ? 1 : 0)]
  },
  // One glint wraps the front corner of the eye.
  bead: f => f.side < 3 && f.y === 0 && f.x === (f.side === 0 ? 1 : 0) ? ramps.ink[5] : ramps.ink[0],
  bill: f => ramps.scarlet[f.side === 4 ? f.y ? 5 : 4 : f.side === 5 ? 1 : f.y ? 3 : 4],
  nail(f) {
   if (center(f) < 1 && (f.side === 1 || f.side === 4 && f.y === f.H - 1)) return ramps.dough[f.side === 4 ? 5 : 3]
   return ramps.scarlet[f.side === 4 ? 5 : f.side === 5 ? 1 : 4]
  },
  under: f => ramps.scarlet[f.side === 4 ? 1 : 2],
  vane_left: vane(2), vane_right: vane(0), quill_left: quill(2), quill_right: quill(0),
  covert: f => ramps.hide[f.side === 4 ? 5 : f.y === 0 ? 4 : f.side < 4 && (f.x + f.y) % 3 === 0 ? 2 : 3],
  gold: f => grain('gold', f.side === 4 ? 4 : 3, f, .2),
  rib: f => grain('bamboo', 4, f, .2),
  paper(f) {
   const {x, y, side} = f
   if (side === 4) return ramps.gold[4]
   if (side === 5) return ramps.orange[0]
   if (side === 1 || side === 3) return ramps.orange[y ? 1 : 3]
   if (y === 0) return ramps.dough[5]
   return x === 1 ? ramps.gold[4] : ramps.orange[(x > 1 ? 2 : 1) + (y < 2 ? 1 : 0)]
  },
  paperend(f) {
   const {x, y, side} = f
   if (side > 3) return teal[2]
   if (side === 1 || side === 3) return teal[1]
   if (y === 0) return ramps.dough[5]
   return x === (side === 0 ? 0 : 3) ? teal[2] : x === 1 ? ramps.gold[4] : ramps.orange[(x > 1 ? 2 : 1) + (y < 2 ? 1 : 0)]
  },
  tail: f => f.side === 4 ? ramps.hide[f.x % 2 ? 1 : 2] : f.side === 5 ? ramps.dough[f.x % 2 ? 2 : 3] : ramps.hide[1],
  vent: f => pelt('dough', 5, f),
  thigh: f => f.side < 4 && f.y < 2 + jag(f.x, 1, f.side) ? ramps.gold[f.y ? 2 : 3] : pelt('dough', 4, f),
  shank: f => ramps.orange[f.side < 4 && f.y % 2 ? 1 : 2],
  heel: f => ramps.orange[f.side === 4 ? 2 : 1],
  // Three toes with darker web between them.
  web: f => ramps.orange[f.side === 5 ? 0 : f.side === 0 || f.side === 2 ? 2 : f.x % 2 ? f.side === 4 ? 1 : 0 : f.side === 4 ? 3 : 2]
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .6, loop: true, pace: true},
   {key: 'flap', length: 3, gesture: true}, hit(.5), death(2.4)
  ],
  dangles: {
   crest: {hz: 3.4, fade: .3, limit: 10}, crest_tip: {hz: 3, fade: .26, limit: 14},
   whisker_right: {hz: 3.6, fade: .3, limit: 8}, whisker_left: {hz: 3.6, fade: .3, limit: 8}
  },
  idle(p, u, t) {
   const shift = wave(u, .1), look = hold(u, .08, .14, .34, .4), nod = hold(u, .52, .58, .66, .73), shake = hold(u, .76, .79, .87, .92)
   p.move('heart', .5 * shift, -.3 * breath(2 * u) - .2)
   p.turn('heart', .6 * wave(u, .3), 1.5 * shift, 1.4 * shift)
   p.turn('neck', -5 * nod + 1.2 * wave(u, .05, 2))
   p.turn('head', -12 * nod, 18 * look - 6 * nod, -6 * look)
   p.turn('tail', 0, 16 * shake * wave(u, 0, 16))
   for (const s of sides) {
    unfold(p, s, .3 * look + .5 * nod - .2 * shake)
    p.turn('sail_' + side(s), 1.4 * wave(u, .1 + .1 * s, 2))
    p.turn('wing_' + side(s), 0, 0, s * 1.6 * breath(2 * u))
   }
   p.blink(t, .4, 1.7, 3.2)
   stand(p, two)
  },
  // Waddle: the body rolls over the standing foot, which lifts the other hip.
  walk(p, u) {
   const over = wave(u, .02)
   p.move('heart', .8 * over, bob(u, .3) - .3)
   p.turn('heart', 1.4 * wave(u, .1, 2), 4 * wave(u, .2), -7 * over)
   p.turn('neck', -5 + 6 * wave(u, .1, 2))
   p.turn('head', 5 - 6 * wave(u, .1, 2), -4 * wave(u, .2), 6 * over)
   p.turn('tail', 0, 12 * wave(u, .05))
   gait(p, u, {legs: two, order: pair, travel: 5, rise: 1.4, duty: .55})
  },
  flap(p, u, t) {
   const tall = hold(u, .08, .2, .62, .74), open = hold(u, .16, .24, .62, .72), beating = hold(u, .22, .26, .58, .64)
   const shake = hold(u, .74, .78, .88, .93), beat = wave(u, 0, 12)
   p.move('heart', 0, 1.2 * tall - 1.2 * bounce(u, .1, .06))
   p.turn('heart', 24 * tall)
   p.turn('neck', -10 * tall)
   p.turn('head', -14 * tall)
   p.turn('jaw', -12 * tall)
   p.turn('tail', -10 * tall, 20 * shake * wave(u, 0, 22))
   for (const s of sides) {
    spread(p, s, open, 34 * beating * beat, 22 * beating * wave(u, .02, 12))
    unfold(p, s, tall)
   }
   p.blink(t, 2.4)
   stand(p, two)
  },
  hit(p, u) {
   const k = jolt(p, u, {legs: two, back: 1.4, drop: 1})
   for (const s of sides) { spread(p, s, .28 * k); unfold(p, s, .8 * k) }
   p.turn('jaw', -16 * k)
   p.turn('tail', -12 * k)
  },
  death(p, u) {
   const {shock, rest} = collapse(p, u, {legs: two, height: 9, roll: 84})
   for (const s of sides) { spread(p, s, .3 * shock + (s > 0 ? .12 : .2) * rest); unfold(p, s, .6 * shock - .5 * rest) }
   p.turn('jaw', -12 * smooth((u - .46) / .1) + 4 * rest)
  }
 }
}
