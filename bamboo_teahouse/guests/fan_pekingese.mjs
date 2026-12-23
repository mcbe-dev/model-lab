import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, unit, hit, death, four} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob, lateral} from '../gait.mjs'
import {ramps, grain, pelt, jag, rim, center, clamp, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, PI, abs, min, hypot, atan2} = Math

// The coat of this dog: gold on the back, almost cream where the light falls on it.
const fleece = ['8f5f30', 'b98243', 'd8a860', 'ebc482', 'f6dba6', 'fdeecb']
// Fur strokes like pelt() lays them, for the ramp above.
function fur(base, f, {strokes = .14, long = 3, seed = 0} = {}) {
 const {x, y, W, H, side} = f, key = side * 17 + W + seed
 const n = hash(x, Math.floor((y + Math.floor(hash(x, 1, key) * long)) / long), key)
 let tone = base + (n > 1 - strokes ? 1 : n < strokes ? -1 : 0)
 if (side < 4 && y === 0 && H > 2) tone = base + 1
 return fleece[clamp(side === 5 ? tone - 1 : tone, 5)]
}
// Long hair ends in pointed locks, four texels wide: 0 in the middle of a lock, 2 in the gap to the next one.
const lock = (at, shift = 0) => abs((at + shift) % 4 - 2)

// The fan: seven leaves around one rivet, each a little behind the one before.
const step = 22, hub = 13.5, back = 8.9, layer = .65
const leaves = [0, 1, 2, 3, 4, 5, 6], slant = i => step * (i - 3), turned = i => slant(i) * PI / 180
// A place on leaf `i`, `out` units away from the rivet.
const along = (i, out) => [-out * sin(turned(i)), hub + out * cos(turned(i)), back + layer * i]
// Every other leaf sits a little farther out, so that the gold edges of the closed fan step instead of lying in one plane.
const jut = i => i % 2 * .3

// `open` 1 is the full fan and 0 the closed stick. The last leaf leads and drops the others off at their places.
// A closed leaf keeps one degree to the next one, so that their edges never lie in one plane.
function spread(p, open) {
 const lead = 6 * step * open
 for (const i of leaves) p.turn('fan_' + i, 0, 0, open > 1 ? step * i * (open - 1) : min(0, lead - step * i) * (1 - 1 / step))
 p.turn('fan', 0, 0, 3 * step * (1 - unit(open)))
}

// One blossom is painted across the whole open fan, so every texel asks where it lies on the spread paper.
// Column 0 of a leaf stays in sight on both faces, and the next leaf throws its shadow on the last column that shows.
function paper(f, i) {
 const {x, y, side} = f, out = 11 - y, across = side === 1 ? x - 2 : 2 - x, a = turned(i)
 if (side > 3) return ramps.gold[side === 4 ? 4 : 1]
 if (y === 0) return ramps.gold[side % 2 ? x % 3 ? 3 : 4 : 2]
 if (side === 0 || side === 2) return ramps.scarlet[2]
 if (abs(i - 3) === 3 && x === ((i === 0) === (side === 1) ? 4 : 0)) return y % 4 === 3 ? ramps.wood[2] : ramps.bamboo[4]
 const right = across * cos(a) - out * sin(a), up = out * cos(a) + across * sin(a) - 7
 const far = hypot(right, up), petal = abs(cos(2.5 * atan2(right, up)))
 if (far < 1.2) return ramps.gold[2]
 if (far < (petal < .35 ? 2 : 2.3 + 1.6 * petal)) return ramps.dough[far < 2 ? 3 : far > 3 ? 5 : 4]
 if (y === 1) return ramps.scarlet[2]
 return ramps.scarlet[x === 0 ? 4 : x > .4 * out - 1.6 ? 2 : 3]
}

export default {
 id: 'fan_pekingese',
 story: 'A pekingese who carries a red folding fan where its tail should be. It opens the fan with a snap whenever a guest admires it, and sometimes when nobody does.',
 role: 'Creature', health: 16, collision: {width: .9, height: 1.3}, yaw: .6, pitch: .22,
 build({bone, box}) {
  // The body is a pear: a deep chest between the front legs and a narrow rump.
  bone('heart', 0, 7, 1, null)
  box('coat', 0, 8.4, -2.5, 7, 8, 8)
  box('coat', 0, 9.9, 5, 6, 4, 8)
  box('coat', 0, 6.7, 4.1, 4, 4, 8)
  box('bib', 0, 5.9, -7.2, 8, 5, 1)
  box('hem', 0, 4.4, -7, 11, 3, 0)

  // The mane: three rings of fur, wider than the body, with tufts at the upper corners and a cape that slopes to the back.
  bone('mane', 0, 11, -3)
  box('mane', 0, 11.6, -1.3, 13, 11, 3)
  box('mane', 0, 11.7, -4.8, 18, 9, 4)
  box('mane', 0, 12.9, -5.1, 14, 13, 4)
  box('cape', 0, 13, 1.4, 10, 4, 6, {pitch: 30})
  box('ruff', 0, 12.5, -7.2, 12, 11, 2)
  for (const s of sides) box('tuft', s * 7.2, 16.6, -5, 3, 3, 3, {roll: s * 45})

  // The face is flat and wide: a skull, two jowls, a short dark muzzle and the wrinkle that sits on the nose.
  bone('head', 0, 12, -6, 'mane')
  box('face', 0, 13, -8, 10, 8, 4)
  box('crown', 0, 17.5, -7.5, 8, 2, 4)
  box('jowl', 0, 10, -8.3, 11, 3, 4)
  box('mask', 0, 10.9, -10.2, 6, 3, 2)
  box('chin', 0, 8.7, -9.9, 4, 1, 2)
  box('tongue', 0, 9.3, -11.1, 2, 1, 1)
  box('nose', 0, 12.7, -11.2, 2, 1, 1)
  box('wrinkle', 0, 13.8, -10.4, 4, 1, 1)
  for (const s of sides) box('bead', s * 3.6, 13, -10.2, 2, 3, 1)
  bone('lids', 0, 13, -10.2, 'head')
  for (const s of sides) box('lid', s * 3.6, 13, -8.9, 2, 3, 1)
  // Long ears hang in front of the mane and end in dark feathered tips.
  for (const s of sides) {
   bone('ear_' + side(s), s * 5, 16.4, -8, 'head')
   box('ear', s * 6, 14, -8.2, 3, 6, 3, {roll: -s * 12})
   bone('tip_' + side(s), s * 6.6, 11.4, -8.4, 'ear_' + side(s))
   box('eartip', s * 6.9, 9.4, -9.1, 4, 5, 3, {roll: -s * 5})
   box('feather', s * 7.1, 6.4, -9.1, 4, 3, 0, {roll: -s * 5})
  }
  bone('topknot', 0, 18, -7.6, 'head')
  box('sprout', 0, 19.4, -7.4, 3, 3, 3)
  for (const s of sides) box('sprout', s * 1.6, 21.2, -7.4, 2, 3, 2, {roll: -s * 28})
  box('knot', 0, 19, -9.5, 2, 2, 2)
  for (const s of sides) {
   box('fold', s * 1.8, 19.3, -9.3, 2, 2, 1, {roll: s * 14})
   box('loop', s * 3.7, 19.8, -9.6, 3, 4, 1, {roll: s * 14})
  }

  // The coat hangs in two layers: drapes over shoulder and haunch, a cream lace under them and the long hem behind it.
  // The paws stand inside the hem, so they never step through it.
  for (const s of sides) {
   const right = side(s)
   bone('skirt_front_' + right, s * 4.2, 11, -2)
   box('drape', s * 5.25, 8.6, -2, 3, 7, 8)
   box('lace', s * 6.5, 4.4, -2, 0, 3, 8)
   box('hem', s * 6.2, 3.9, -2.4, 0, 5, 8)
   bone('skirt_rear_' + right, s * 3.2, 10.6, 5.2)
   box('drape', s * 4.25, 8.5, 5.2, 3, 6, 7)
   box('lace', s * 5.5, 4.7, 5.2, 0, 3, 7)
   box('hem', s * 5.2, 4, 5.2, 0, 5, 7)
  }
  bone('skirt_back', 0, 10.4, 8)
  box('drape', 0, 8.5, 8.9, 7, 5, 2)
  box('lace', 0, 4.9, 9.6, 7, 3, 0)
  box('hem', 0, 4.1, 8.4, 9, 4, 0)

  for (const s of sides) for (const [name, x, z] of [['front', 3.4, -3.7], ['rear', 2.8, 5.7]]) {
   bone('leg_' + name + '_' + side(s), s * x, 5.2, z)
   box('sock', s * x, 3.4, z, 3, 4, 3)
   bone('paw_' + name + '_' + side(s), s * x, 1.8, z, 'leg_' + name + '_' + side(s))
   box('paw', s * (x + .1), 1, z - .9, 4, 2, 4)
  }

  // The fan sits in a gold clip on the rump. Each leaf is a bamboo rib and a sheet of red paper with a gold edge.
  bone('clip', 0, 11.5, 8)
  box('gold', 0, 11.7, 10.85, 3, 1, 7)
  box('plate', 0, hub, 7.6, 4, 4, 1)
  box('plate', 0, hub, 14.1, 4, 4, 1)
  bone('tassel', 0, 11.4, 12.7, 'clip')
  box('fringe', 0, 9.8, 12.7, 3, 3, 0)
  box('fringe', 0, 9.8, 12.7, 0, 3, 3)
  bone('fan', 0, hub, back, 'clip')
  box('rivet', 0, hub, 10.85, 2, 2, 8)
  for (const i of leaves) {
   bone('fan_' + i, ...along(i, 0), 'fan')
   box('rib', ...along(i, 1.5 + jut(i)), 1, 4, 1, {roll: slant(i)})
   box('leaf_' + i, ...along(i, 7.5 + jut(i)), 5, 8, 1, {roll: slant(i)})
  }
 },
 cutouts: ['hem', 'lace', 'feather'],
 coats: {
  // The hair parts along the spine.
  coat: f => f.side === 4 && center(f) < 1 ? fleece[f.y % 3 ? 1 : 2] : fur(3, f),
  // Every ring of the mane is light at the root and dark at its tips. The hair lies outward in front and falls down the sides.
  mane(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return ramps.gold[side === 5 ? x % 3 ? 1 : 0 : 3 + (lock(x, 1) > 1 ? -1 : hash(x, y >> 1, W) > .75 ? 1 : 0)]
   if (side % 2 === 0) {
    const fallen = (y + lock(x, H)) / H
    return ramps.gold[y === 0 ? 4 : fallen > 1 ? 0 : (fallen > .7 ? 1 : fallen > .3 ? 2 : 3) - (lock(x, H) > 1 && y > 2 && fallen < .9 ? 1 : 0)]
   }
   const flank = min(x, W - 1 - x) < min(y, H - 1 - y), left = rim(f) - lock(flank ? y : x, 1) / 2
   return ramps.gold[side === 3 ? left < 1 ? 0 : 1 : left < 0 ? 0 : left < 1 ? 1 : left < 3 ? 2 : 3]
  },
  cape: f => ramps.gold[f.side === 4 ? f.y > f.H - 2 - lock(f.x) / 2 ? 1 : lock(f.x) > 1 ? 2 : f.y < 2 ? 4 : 3 : f.side === 3 ? f.y ? 0 : 1 : f.y + lock(f.x) / 2 > 2 ? 1 : 2],
  tuft: f => ramps.gold[f.side % 2 ? 1 + rim(f) : 1],
  ruff(f) {
   const {x, y, W, H, side} = f, flank = min(x, W - 1 - x) < min(y, H - 1 - y)
   if (side !== 1) return ramps.gold[(side === 5 ? 2 : 3) - (lock(side % 2 || side > 3 ? x : y) > 1 ? 1 : 0)]
   return rim(f) < lock(flank ? y : x, 1) ? ramps.gold[3] : fleece[rim(f) > 3 ? 3 : 4]
  },
  bib: f => f.side < 4 && f.y >= f.H - 1 - jag(f.x, 1, f.side) ? ramps.dough[3] : pelt('dough', 4, f, {strokes: .2}),
  face(f) {
   const {y, side} = f, c = center(f)
   if (side === 1) {
    if (y < 3) return fleece[c < 1 ? 5 : y === 2 && c > 1.6 && c < 4.6 ? 2 : 4]
    if (y < 7) return c < 1.6 ? ramps.hide[2] : ramps.hide[y === 3 || c > 4 ? 3 : 1]
   }
   return fur(4, f)
  },
  crown: f => center(f) < 1 && f.side !== 3 ? fleece[5] : fur(4, f),
  jowl: f => f.side === 1 && center(f) < 3.6 ? ramps.hide[1] : fur(4, f),
  mask: f => f.side === 1 && f.y === f.H - 1 && center(f) > 1 ? ramps.hide[2] : ramps.hide[f.side === 4 ? 2 : hash(f.x, f.y, 4) > .7 ? 1 : 0],
  wrinkle: f => fleece[f.side === 5 ? 1 : f.side === 4 ? 5 : 4],
  nose: f => ramps.ink[f.side === 4 ? 4 : f.side === 1 && f.x === 0 ? 2 : 0],
  lid: f => ramps.hide[f.y === f.H - 1 ? 1 : 3],
  chin: f => ramps.hide[f.side === 1 ? 1 + f.x % 2 : 1],
  tongue: f => ramps.pink[f.side === 4 ? 3 : 2],
  bead: f => f.side === 1 ? ramps.ink[f.y === 0 && f.x === 0 ? 5 : f.y === 0 ? 1 : 0] : ramps.ink[0],
  ear: f => ramps.gold[f.side === 4 ? 3 : f.y - lock(f.x, 1) < 1 ? 2 : 1],
  eartip(f) {
   const down = f.y - lock(f.x, 1)
   if (f.side > 3) return f.side === 5 ? ramps.bay[1] : ramps.gold[1]
   return down < 0 ? ramps.gold[1] : ramps.bay[down < 1 ? 4 : down < 2 ? 3 : 2]
  },
  feather: f => f.y > f.H - 1 - lock(f.x, 1) ? undefined : ramps.bay[f.y ? 1 : 2],
  sprout: f => ramps.gold[f.side === 4 ? 4 : f.side < 4 && f.y === f.H - 1 ? 2 : 3 - f.x % 2],
  fold: f => ramps.scarlet[f.side === 4 ? 3 : f.y ? 1 : 2],
  loop: f => ramps.scarlet[f.side > 3 ? 4 : f.side % 2 ? [4, 3, 3, 2][f.y] - (f.x === 1 && f.y ? 1 : 0) : 3],
  knot: f => ramps.scarlet[f.side === 4 ? 5 : f.y ? 3 : 4],
  // Long strands with a shadow between the locks and cream points at the end.
  drape(f) {
   const {x, y, H, side} = f, gap = lock(x)
   if (side > 3) return side === 4 ? fur(3, f) : fleece[x % 3 ? 1 : 2]
   if (y > H - 3 + gap) return ramps.dough[gap ? 3 : 4]
   return fleece[y === 0 ? 4 : gap > 1 && y > 1 ? y < H / 2 ? 2 : 1 : y > H - 5 + gap ? 2 : gap ? 3 : hash(x, y >> 1, H) > .7 ? 4 : 3]
  },
  lace: f => f.y > f.H - 1 - lock(f.x) ? undefined : ramps.dough[5 - lock(f.x)],
  hem: f => f.y > f.H - 1 - lock(f.x, 2) ? undefined : ramps.dough[f.y < 2 ? 1 : 3 - (lock(f.x, 2) > 1 ? 1 : 0)],
  sock: f => pelt('dough', 2, f),
  paw(f) {
   if (f.side === 1 && f.y === f.H - 1 && (f.x === 1 || f.x === 2)) return ramps.dough[1]
   // Four toes in an arc before one pad.
   if (f.side === 5) return (f.x % 3 ? f.y !== 1 : f.y === 1) ? ramps.hide[4] : ramps.dough[2]
   return pelt('dough', 4, f, {strokes: .1})
  },
  plate: f => ramps.gold[f.side === 4 ? 4 : f.side % 2 && rim(f) === 0 ? (f.x + f.y) % 3 ? 3 : 4 : 1],
  gold: f => grain('gold', f.side === 4 ? 4 : 3, f, .22),
  rivet: f => ramps.jade[f.side === 1 || f.side === 3 ? 4 - f.y - f.x : (f.side > 3 ? f.y : f.x) % 7 ? 2 : 3],
  rib: f => f.y === 1 ? ramps.wood[2] : grain('bamboo', 4, f, .24),
  ...Object.fromEntries(leaves.map(i => ['leaf_' + i, f => paper(f, i)]))
 },
 motion: {
  clips: [
   {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: .7, loop: true, pace: true},
   {key: 'flourish', length: 3.4, gesture: true}, hit(.5), death(2.6)
  ],
  dangles: {
   tassel: {hz: 2.4, fade: .16, hang: true, limit: 40},
   topknot: {hz: 5, fade: .25, limit: 12},
   ...Object.fromEntries(sides.flatMap(s => [
    ['ear_' + side(s), {hz: 3.5, fade: .3, limit: [12, 6, 8]}], ['tip_' + side(s), {hz: 3, fade: .25, limit: [18, 3, 8]}],
    ...['front', 'rear'].map(name => ['skirt_' + name + '_' + side(s), {hz: 2.6, fade: .22, limit: [12, 12, 4]}])
   ])),
   skirt_back: {hz: 2.6, fade: .22, limit: [4, 12, 8]}
  },
  idle(p, u, t) {
   const shift = wave(u, .1), look = hold(u, .1, .17, .4, .47), other = hold(u, .56, .62, .84, .92)
   p.move('heart', .4 * shift, -.3 * breath(2 * u) - .1)
   p.turn('heart', .4 * wave(u, .3), .8 * shift, .8 * shift)
   p.turn('mane', 1 * wave(u, .05, 2), 6 * look - 5 * other)
   p.turn('head', 1.2 * wave(u, .1, 2) + 2 * look, 8 * look - 7 * other, 4 * hold(u, .2, .26, .36, .43) - 3 * other)
   spread(p, 1 - .55 * hold(u, .3, .46, .54, .74))
   p.blink(t, .6, 2.3, 3.7)
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .6 * wave(u, .1), bob(u, .3) - .3)
   p.turn('heart', .8 * wave(u, .1, 2), 3 * wave(u, .35), 4 * wave(u, .1))
   p.turn('mane', 0, -1.5 * wave(u, .35), -1.5 * wave(u, .12))
   p.turn('head', -1.2 * wave(u, .18, 2) + 2, -1.5 * wave(u, .4), -2 * wave(u, .12))
   spread(p, .97 + .03 * wave(u, .1, 2))
   p.turn('fan', 2 * wave(u, .2, 2), 0, 4 * wave(u, .25))
   gait(p, u, {travel: 5, rise: 1.2, duty: .6, order: lateral, peel: 14, toe: 6})
  },
  // It tucks its chin while the fan folds, waits, throws the fan open and then parades it to the left and to the right.
  flourish(p, u, t) {
   const shut = hold(u, .05, .22, .4, .48), proud = hold(u, .42, .52, .8, .95), parade = proud * sin(2 * PI * (u - .5) / .36)
   const quiver = hold(u, .24, .3, .37, .41) * sin(2 * PI * 9 * t)
   spread(p, u < .42 ? 1 - smooth((u - .05) / .17) : smooth((u - .42) / .09) + .14 * bounce(u, .54, .045) - .06 * bounce(u, .63, .05))
   p.turn('fan', 2 * proud - 5 * shut, 0, -5 * parade)
   p.move('heart', .5 * parade, -.6 * shut + .35 * proud - .12 * breath(4 * u), .5 * shut - .3 * bounce(u, .47, .07))
   p.turn('heart', -2 * shut + 3 * proud, 2 * parade, 1.5 * parade)
   p.turn('mane', 4 * proud - 2.5 * shut + .8 * wave(u, 0, 3), -7 * shut + 5 * parade, .8 * quiver)
   p.turn('head', 7 * proud - 5 * shut, -6 * shut + 6 * parade, 3 * proud - 3 * parade)
   p.shut(hold(u, .55, .59, .74, .78))
   p.blink(t, .45)
   stand(p)
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.2, drop: .9, nod: 7, turn: 8})
   spread(p, 1 - .35 * unit(k))
  },
  // The legs go slack as soon as the body tips, so they fall with it instead of folding under it.
  death(p, u) {
   const {rest} = collapse(p, u, {height: 8, roll: 84, sag: 1.6})
   for (const [i, leg] of four.entries()) {
    const slack = smooth((u - .2 - .01 * i) / .08), front = leg.includes('front')
    p.ease(leg, slack, front ? 8 : -8)
    p.ease(leg.replace('leg', 'paw'), slack, front ? 12 : -16)
   }
   spread(p, 1 - smooth((u - .2) / .4))
   p.turn('fan', 0, 0, -40 * rest)
  }
 }
}
