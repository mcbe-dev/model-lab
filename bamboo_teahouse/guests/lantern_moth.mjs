import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, unit, hit, death} from '../beats.mjs'
import {ramps, grain, pelt, jag, rim, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, hypot, abs, PI} = Math

// Wing plan seen from above: distance from the middle of the body, distance behind its center, width, depth and sweep.
// Every panel names the bone that carries it: the wing itself, the tip that bends behind it or the streamer that trails.
const wings = {
 fore: {root: [2.6, 1.2], tip: [11.2, .4], eye: [10.2, .6], panels: [['wing', 5.2, 1.8, 6, 6, -10], ['wing', 9.6, .5, 6, 9, -6], ['tip', 13.2, -.2, 5, 10, 8], ['tip', 15.9, .3, 3, 6, 22]]},
 hind: {root: [2.6, 4.8], tip: [9.6, 9], eye: [8.5, 8.6], panels: [['wing', 5.2, 6.4, 6, 6, 10], ['wing', 8.5, 8.4, 5, 8, 20], ['tip', 11.3, 9.2, 4, 6, 34]]}
}
const turned = degrees => [cos(degrees * PI / 180), sin(degrees * PI / 180)]
// Where a texel of a panel lies on the wing, and whether a point of the wing is covered by any panel.
function spot([, x, z, w, d, sweep], u, v) {
 const [c, s] = turned(sweep), a = u + .5 - w / 2, b = v + .5 - d / 2
 return [x + a * c - b * s, z + a * s + b * c]
}
const covered = (panels, x, z) => panels.some(([, px, pz, w, d, sweep]) => {
 const [c, s] = turned(sweep), a = x - px, b = z - pz
 return abs(a * c + b * s) <= w / 2 + .1 && abs(b * c - a * s) <= d / 2 + .1
})
// Steps from a point to the open air around the wing: 0 on the border, 1 beside it, 2 further in.
const margin = (panels, x, z) => [1, 2].findIndex(r => [0, 1, 2, 3, 4, 5, 6, 7].some(k => !covered(panels, x + r * cos(k * PI / 4), z + r * sin(k * PI / 4)))) + 1 || 3
// Ribs run from the shoulder to the margin like the ribs of a paper lantern.
const ribbed = ([x0, z0], x, z, angles) => angles.some(a => abs((z - z0) * cos(a) - (x - x0) * sin(a)) < .5 && x > x0)

// Forewings are parchment with a scarlet hem, hindwings scarlet silk with a gold hem. The underside is one tone deeper.
const cloth = {
 fore: {hem: ['scarlet', 3], field: ['gold', 5], rib: ['scarlet', 4], ring: ['jade', 'gold'], angles: [-.4, .05, .5]},
 hind: {hem: ['gold', 3], field: ['scarlet', 4], rib: ['scarlet', 2], ring: ['gold', 'jade'], angles: [.35, .8, 1.25]}
}
function paper(kind, index, s) {
 const {root, eye, panels} = wings[kind], {hem, field, rib, ring, angles} = cloth[kind]
 return f => {
  if (f.side < 4) return ramps[hem[0]][hem[1] - 1 - (f.x + index) % 2]
  const under = f.side === 5 ? 1 : 0, u = s > 0 ? f.x : f.W - 1 - f.x, v = f.H - 1 - f.y
  const [x, z] = spot(panels[index], u, v), far = hypot(x - root[0], z - root[1]), out = hypot(x - eye[0], z - eye[1])
  if (margin(panels, x, z) === 1) return ramps[hem[0]][hem[1] - under]
  if (out < .8) return ramps.ink[0]
  if (out < 1.7) return ramps[ring[0]][4 - under]
  if (out < 2.4) return ramps[ring[1]][2]
  if (far > 3.5 && ribbed(root, x, z, angles)) return ramps[rib[0]][rib[1] - under]
  return ramps[field[0]][field[1] - under - (far > 8 + 2 * hash(u, v, index) ? 1 : 0)]
 }
}

export default {
 id: 'lantern_moth',
 story: 'A moth that sleeps folded inside the paper lanterns and wakes when they are lit. It hums around the eaves until the last guest leaves.',
 role: 'Creature', health: 8, collision: {width: 1, height: 1.7}, yaw: .5, pitch: .3, floats: true,
 cutouts: ['barbs', 'barbtip'],
 build({bone, box, drum}) {
  // In the hover the body stands up at a slant, so the thorax lies along Z here and the lantern hangs from its rear end.
  bone('heart', 0, 18, 0, null)
  box('fluff', 0, 18, 1.6, 7, 6, 7)
  box('fluff', 0, 18.3, 1.3, 5, 8, 6)
  // The ruff: a shaded ring that leans far back and a bright ring in front of it, like two rows of petals.
  bone('ruff', 0, 18, -1.6)
  box('ruff', 0, 18, -2.3, 7, 7, 4)
  for (let i = 0; i < 8; i++) {
   box('mane', 0, 22, -1.9 - .3 * (i % 2), 5, 4, 2, {pitch: 34, roll: i * 45, pivot: [0, 18, -1.9]})
   box('tuft', 0, 21.2, -3.9 - .3 * (i % 2), 3, 4, 2, {pitch: 20, roll: i * 45 + 22.5, pivot: [0, 18, -3.9]})
  }

  bone('head', 0, 18.6, -4)
  box('face', 0, 19, -6.6, 6, 5, 5)
  box('cheek', 0, 17.6, -7, 8, 3, 3)
  box('crest', 0, 21.4, -7.4, 3, 2, 4)
  box('palp', 0, 17.3, -9.4, 3, 2, 1)
  box('coil', 0, 16.4, -9.9, 1, 2, 2)
  for (const s of sides) box('bead', s * 2.8, 18.9, -8.7, 3, 4, 2)
  bone('lids', 0, 18.9, -8.7, 'head')
  for (const s of sides) box('face', s * 3.1, 19.15, -7.2, 3, 4, 2)
  // Antennae like two feathers: a bent stem with barbs on both sides that grow shorter toward the tip.
  for (const s of sides) {
   const z = -7.4 - .15 * s, base = [s * 1.9, 21, z], tip = [s * 4.9, 24.6, z]
   bone('antenna_' + side(s), ...base, 'head')
   box('stem', s * 1.9, 23, z, 1, 5, 1, {roll: -s * 40, pivot: base})
   box('barbs', s * 1.9, 24.4, z, 5, 4, 0, {roll: -s * 40, pivot: base})
   bone('feeler_' + side(s), ...tip, 'antenna_' + side(s))
   box('stem', s * 4.9, 26, z + .25, 1, 4, 1, {roll: -s * 66, pivot: tip})
   box('barbtip', s * 4.9, 26.6, z + .25, 5, 5, 0, {roll: -s * 66, pivot: tip})
  }

  // Six small legs tucked under the chest: the front pair reaches ahead, the rear pair trails.
  for (const s of sides) for (const [name, z, reach] of [['front', -2.8, 28], ['mid', -1.2, 12], ['rear', .4, -4]]) {
   bone('leg_' + name + '_' + side(s), s * 1.8, 15.4, z)
   box('thigh', s * 2.2, 14.4, z, 2, 3, 2, {pitch: reach, roll: s * 14, pivot: [s * 1.8, 15.4, z]})
   box('shin', s * 2.4, 12, z, 1, 3, 1, {pitch: reach, roll: -s * 6, pivot: [s * 1.8, 15.4, z]})
  }

  // Each wing is a stack of paper panels, the forewings under a bamboo spar.
  for (const s of sides) for (const [kind, y] of [['fore', 20.2], ['hind', 18.9]]) {
   const {root, tip, panels} = wings[kind]
   const carry = part => panels.forEach(([owner, x, z, w, d, sweep], i) => {
    if (owner === part) box(kind + i + '_' + side(s), s * x, y - .3 * (i % 2), z, w, 1, d, {yaw: -s * sweep})
   })
   bone(kind + 'wing_' + side(s), s * root[0], y, root[1])
   carry('wing')
   if (kind === 'fore') box('cane', s * 7.6, y + .6, -2, 10, 1, 1, {yaw: s * 14})
   if (kind === 'hind') {
    bone('streamer_' + side(s), s * 8.4, y, 12, 'hindwing_' + side(s))
    box('ribbontail', s * 8.6, y - .6, 13.4, 3, 1, 5, {yaw: -s * 6})
    box('ribbontip', s * 9, y - .3, 16.8, 2, 1, 4, {yaw: s * 14})
   }
   bone(kind + 'tip_' + side(s), s * tip[0], y, tip[1], kind + 'wing_' + side(s))
   carry('tip')
  }

  // The abdomen: a round silk lantern in three tiers that hangs from the furry waist.
  bone('lantern', 0, 16.6, 4.7)
  box('fluff', 0, 16, 4.7, 4, 3, 4)
  box('cap', 0, 14.2, 4.7, 5, 1, 5)
  drum('shoulder', 0, 13.3, 4.7, 7, 1)
  drum('silk', 0, 10.4, 4.7, 9, 5)
  drum('shoulder', 0, 7.5, 4.7, 7, 1)
  box('cap', 0, 6.6, 4.7, 5, 1, 5)
  bone('tassel', 0, 6.3, 4.7, 'lantern')
  box('knot', 0, 5.8, 4.7, 2, 1, 2)
  box('skein', 0, 4.2, 4.7, 2, 3, 2)
  box('fringe', 0, 2.9, 4.7, 3, 3, 0)
  box('fringe', 0, 2.9, 4.7, 0, 3, 3)
 },
 coats: {
  fluff: f => pelt('dough', 3, f),
  ruff: f => pelt('dough', 3, f),
  // Tufts are bright at their free end and sink into shade at the root.
  mane: f => f.side < 4 && f.y > 2 ? ramps.dough[1] : pelt('dough', f.side === 4 ? 4 : 3 - (f.y > 1 ? 1 : 0), f, {strokes: .16, edges: false}),
  tuft: f => f.side < 4 && f.y > 2 ? ramps.dough[3] : pelt('dough', f.side < 4 && f.y > 1 ? 4 : 5, f, {strokes: .14, edges: false}),
  face: f => pelt('bay', 4, f),
  cheek: f => f.side < 4 && f.y >= f.H - 1 - jag(f.x, 1, f.side) ? pelt('dough', 3, f, {edges: false}) : pelt('bay', 4, f, {seed: 2}),
  crest: f => pelt('dough', 4, f, {strokes: .2}),
  palp: f => pelt('dough', 4, f, {strokes: .1}),
  coil: f => ramps.hide[f.side === 1 ? 2 - f.y : (f.x + f.y) % 2 ? 3 : 1],
  bead: f => f.side === 1 && f.y === 1 && f.x === 0 ? ramps.ink[5] : ramps.ink[f.side < 4 && f.y < 2 ? 1 : 0],
  stem: f => ramps.gold[f.y % 2 ? 1 : 2],
  // Barbs close up beside the stem and stand apart at their ends, so the antenna reads as a feather.
  barbs: f => center(f) < (f.y % 2 ? 1.5 : 2.5) ? ramps.gold[center(f) > 1.5 ? 5 : f.y % 2 ? 3 : 4] : undefined,
  barbtip: f => center(f) < [.5, 1.5, 1.5, 2.5, 1.5][f.y] ? ramps.gold[center(f) > 1.5 ? 5 : f.y % 2 ? 4 : 3] : undefined,
  thigh: f => pelt('dough', 3, f),
  shin: f => ramps.hide[f.y === f.H - 1 ? 1 : f.y % 2 ? 2 : 3],
  ribbontail: f => f.side < 4 ? ramps.gold[1 + f.x % 2] : f.x === 1 ? ramps.scarlet[f.side === 5 ? 3 : 4] : ramps.gold[f.side === 5 ? 2 : 3],
  ribbontip: f => f.side < 4 ? ramps.gold[1 + f.x % 2] : ramps[f.y === (f.side === 4 ? 0 : f.H - 1) ? 'jade' : 'gold'][f.side === 5 ? 2 : 3],
  cane: f => (f.side === 0 || f.side === 2 ? 0 : f.x) % 4 === 3 ? ramps.wood[2] : grain('bamboo', f.side === 4 ? 5 : 4, f, .24),
  cap: f => f.side === 4 && rim(f) > 0 ? ramps.gold[2] : grain('gold', f.side === 4 ? 4 : 3, f, .2),
  knot: f => grain('gold', 3, f, .2),
  skein: f => f.side < 4 && f.y === 1 ? ramps.gold[3] : ramps.scarlet[f.side < 4 && (f.x + f.side) % 2 ? 2 : 4],
  // Paper lantern: the flame shows through the middle, hoops cross it every second row.
  shoulder: f => f.side > 3 ? ramps.lamp[(f.x + f.y) % 3 ? 1 : 0] : ramps.lamp[f.side % 2 ? 2 : 0],
  silk(f) {
   const {x, y, H, side} = f
   if (side > 3) return ramps.lamp[(x + y) % 3 ? 1 : 0]
   if (side === 0 || side === 2) return ramps.lamp[y % 2]
   const d = abs(y + .5 - H / 2)
   if (d < 1 && center(f) < 1) return ramps.ember[hash(x, y, 3) > .5 ? 3 : 2]
   if (d < 1) return ramps.lamp[5]
   return ramps.lamp[d < 2 ? 4 : y === 0 ? 1 : 2]
  },
  ...Object.fromEntries(Object.keys(wings).flatMap(kind => wings[kind].panels.flatMap((_, i) => sides.map(s => [kind + i + '_' + side(s), paper(kind, i, s)]))))
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'fly', length: .7, loop: true, travel: true},
   {key: 'twirl', length: 3.2, gesture: true}, hit(.6), {...death(2.8), settle: undefined, land: true}
  ],
  dangles: {
   lantern: {hz: 1.1, fade: .16, hang: true, limit: [8, 60, 14], gain: 1.3, twirl: {limit: [2, 60, 24]}, death: {fade: .4}}, tassel: {hz: 2.3, fade: .18, hang: true, limit: 40, gain: 1.3},
   streamer_right: {hz: 3.4, fade: .34, limit: 26}, streamer_left: {hz: 3.4, fade: .34, limit: 26},
   feeler_right: {hz: 3.6, fade: .26, limit: 20, gain: 1.4}, feeler_left: {hz: 3.6, fade: .26, limit: 20, gain: 1.4}
  },
  // A hover with small drifts, one short glide and a stronger beat that catches it.
  idle(p, u, t) {
   const glide = hold(u, .5, .56, .66, .72), catching = hold(u, .67, .73, .79, .92), look = hold(u, .1, .16, .34, .42), peek = hold(u, .74, .8, .9, .97)
   beat(p, 10 * u, {power: 1 - .88 * glide + .25 * catching})
   p.move('heart', 1.2 * wave(u), -1.8 * glide + .8 * catching, .7 * wave(u, 0, 2))
   p.turn('heart', -11 * glide + 4 * catching, 5 * wave(u), 3 * wave(u, 0, 2))
   p.turn('head', 9 * glide - 3 * catching - 4 * look, 12 * look - 10 * peek, 9 * hold(u, .14, .2, .3, .38) - 5 * peek)
   p.turn('antenna_left', 0, 0, 9 * bounce(u, .24, .03))
   p.turn('antenna_right', 0, 0, -9 * bounce(u, .83, .03))
   tuck(p, u)
   p.blink(t, .9, 2.6)
  },
  fly(p, u) {
   beat(p, 2 * u, {power: 1.25})
   p.turn('heart', -44 + 2 * wave(u, .1, 2), 0, 2 * wave(u))
   p.turn('head', 38 - 2 * wave(u, .15, 2), 0, -2 * wave(u))
   p.turn('lantern', -18)
   for (const s of sides) p.turn('streamer_' + side(s), 14)
   tuck(p, u, 1)
  },
  // One spinning climb, a short float at the top, then back down into the hover.
  twirl(p, u, t) {
   const crouch = hold(u, .02, .09, .11, .2), climb = hold(u, .12, .46, .6, .94), turn = smooth((u - .12) / .58), swing = 2 * PI * turn, bank = hold(u, .14, .28, .5, .7), float = hold(u, .58, .65, .72, .82)
   beat(p, 8 * u, {power: 1 + .35 * bank - .7 * float})
   p.move('heart', 5 * sin(swing), 9 * climb - 2 * crouch, 3.5 * (1 - cos(swing)))
   p.turn('heart', -10 * crouch - 6 * bank - 6 * float, 360 * turn, 15 * bank)
   p.turn('head', 8 * crouch + 4 * float, 10 * bank, -8 * bank)
   p.turn('lantern', 0, 0, -16 * bank)
   tuck(p, u, .7 * bank)
   p.blink(t, 2.3)
  },
  hit(p, u) {
   const k = smooth(u / .16) * (1 - smooth((u - .24) / .5)) - .2 * bounce(u, .82, .16)
   beat(p, 2 * u, {power: 1 - .8 * hold(u, 0, .12, .4, .7)})
   p.move('heart', 0, 1.5 * k, 4.5 * k)
   p.turn('heart', 18 * k, 0, 7 * k)
   for (const s of sides) {
    p.turn('forewing_' + side(s), 0, -s * 8 * k, s * (s > 0 ? 34 : 28) * k)
    p.turn('hindwing_' + side(s), 0, 0, s * 24 * k)
    p.turn('antenna_' + side(s), 26 * k)
   }
   p.turn('head', -12 * k, 6 * k)
   tuck(p, u, -k)
   p.shut(hold(u, 0, .12, .5, .8))
  },
  // The beat falters, the moth flutters down in a loose curve, lands on its belly and folds its wings over the lantern.
  death(p, u) {
   const fail = smooth(u / .4), down = smooth((u - .5) / .22), fold = smooth((u - .64) / .24), sway = (1 - down) * fail
   beat(p, 7 * u - 2 * u * u, {power: (1 - .45 * fail - .3 * bounce(u, .24, .08)) * (1 - down), height: 1 - down})
   p.move('heart', 4 * wave(u, 0, 1.5) * (1 - down), 0)
   p.turn('heart', (-hover - 6) * down, 34 * smooth(u / .62), 13 * wave(u, .1, 2) * sway + 5 * down)
   for (const s of sides) {
    p.turn('forewing_' + side(s), 0, -s * (s > 0 ? 62 : 56) * fold, -s * 24 * fold)
    p.turn('hindwing_' + side(s), 0, -s * 14 * fold, -s * 22 * fold)
    p.turn('antenna_' + side(s), -24 * fold, 0, -s * 8 * fold)
   }
   p.turn('lantern', -70 * smooth((u - .4) / .18))
   p.turn('head', (hover - 16) * down, 8 * fold, 6 * fold)
   tuck(p, 0, -.5 * down)
   p.shut(smooth((u - .5) / .12))
  }
 }
}

const hover = 30
// The hover pose with one wing beat per unit of `phase`, from the middle of the upstroke. The hindwings follow the forewings,
// the tips follow both, and the body rises while the wings press down.
function beat(p, phase, {power = 1, height = 1} = {}) {
 for (const s of sides) {
  p.turn('forewing_' + side(s), -8 - 12 * power * wave(phase, .25), 0, s * (14 + 30 * power * wave(phase)))
  p.turn('foretip_' + side(s), 0, 0, s * (4 + 18 * power * wave(phase, .2)))
  p.turn('hindwing_' + side(s), -6 - 8 * power * wave(phase, .35), 0, s * (6 + 25 * power * wave(phase, .12)))
  p.turn('hindtip_' + side(s), 0, 0, s * (2 + 16 * power * wave(phase, .33)))
  p.turn('antenna_' + side(s), 3 * power * wave(phase, .45) - 14)
  p.turn('feeler_' + side(s), -16)
 }
 p.move('heart', 0, 5 * height - 1.1 * power * wave(phase, .05))
 p.turn('heart', hover)
 p.turn('head', 2 - hover)
}
// The legs paddle a little out of step; `back` lets them trail behind the body.
function tuck(p, u, back = 0) {
 ;['front', 'mid', 'rear'].forEach((name, i) => {
  for (const s of sides) p.turn('leg_' + name + '_' + side(s), 5 * wave(u, .2 * i + (s > 0 ? .1 : 0), 2) - 16 * back, 0, s * 3 * wave(u, .3 * i))
 })
}
