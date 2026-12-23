import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob} from '../gait.mjs'
import {ramps, grain, pelt, jag, rim, center, hash, clamp} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

// Two coats of its own: a grizzled fawn for the body and a warm black for legs, shoulders and mask.
const tones = {
 fawn: ['4e3a2c', '694f3a', '86684a', 'a2825c', 'bd9d74', 'd4b890'],
 soot: ['17120f', '231b18', '312622', '41332c', '544238', '6a5446']
}
function hair(name, base, f, {strokes = .14, long = 3, edges = true} = {}) {
 const {x, y, W, H, side} = f, key = side * 17 + W
 const n = hash(x, Math.floor((y + Math.floor(hash(x, 1, key) * long)) / long), key)
 let tone = base + (n > 1 - strokes ? 1 : n < strokes ? -1 : 0)
 if (edges && side < 4) {
  if (y === 0 && H > 2) tone = base + 1
  else if (y === H - 1 && H > 3) tone = base - (n < .7 ? 1 : 0)
 }
 return tones[name][clamp(side === 5 ? tone - 1 : tone, 5)]
}

// Seven rods, 2.3 units apart. `low` lower beads travel with the upper bead, the others stay at the bottom.
// A column that rests up slides down when it is counted, and the other way around.
const rods = [
 {low: 2, up: false}, {low: 1, up: true}, {low: 3, up: false}, {low: 2, up: false}, {low: 2, up: true}, {low: 1, up: false}, {low: 3, up: true}
].map((rod, i) => ({...rod, name: 'beads_' + i, x: 2.3 * (i - 3)}))
const slide = 1.45

export default {
 id: 'abacus_tanuki',
 story: 'A tanuki who keeps the teahouse accounts on an abacus strapped to its back. The beads click by themselves whenever someone forgets to pay.',
 role: 'Creature', health: 18, collision: {width: .9, height: 1.3}, yaw: .58, pitch: .2,
 build({bone, box}) {
  bone('heart', 0, 9, 1, null)
  box('coat', 0, 10, 1.9, 11, 9, 8)
  box('mantle', 0, 9.8, -3, 10, 8, 5)
  box('coat', 0, 9.7, 7.2, 10, 8, 5, {pitch: 8})
  // Harness: a girth, two shoulder straps that cross on the chest under an old coin, and a red saddle cloth.
  box('strap', 0, 10, 1.9, 12, 10, 2)
  for (const s of sides) box('strap', s * 3.4, 13.6, -3.1, 2, 1, 5)
  box('strap', 0, 9, -5.4, 2, 9, 1, {roll: 36})
  box('strap', 0, 9, -5.7, 2, 9, 1, {roll: -36})
  box('coin', 0, 7.7, -6.3, 3, 3, 1)
  box('cloth', 0, 15.1, 2.4, 13, 1, 7)
  for (const s of sides) box('iron', s * 4.7, 16.2, 2.4, 2, 2, 5)
  // The pot belly hangs between the legs and rolls on its own.
  bone('belly', 0, 8.5, 1)
  box('belly', 0, 5.2, -.4, 8, 4, 11)
  box('belly', 0, 3.1, -.2, 6, 1, 8)

  // Abacus: dark frame, gold corners, bamboo rods and a dividing bar with counting dots.
  bone('abacus', 0, 16.6, 2.4)
  for (const y of [17.8, 29.6]) box('frame', 0, y, 2.4, 19, 2, 3)
  for (const s of sides) {
   box('frame', s * 8.7, 23.7, 2.4, 2, 10, 3)
   for (const y of [17.8, 29.6]) box('gold', s * 8.8, y, 2.4, 3, 3, 4)
  }
  box('bar', 0, 25, 2.4, 16, 1, 2)
  for (const {x} of rods) box('rod', x, 23.7, 2.4, 1, 10, 1)
  for (const {x, low} of rods) for (let k = 0; k < 3 - low; k++) box('ruby', x, 19.5 + 1.3 * k, 2.4, 2, 1, 2)
  for (const {name, x, low, up} of rods) {
   bone(name, x, 23.7, 2.4, 'abacus')
   const y = up ? slide : 0
   box('emerald', x, 26.3 + y, 2.4, 2, 1, 2)
   for (let k = 3 - low; k < 3; k++) box('ruby', x, 19.5 + 1.3 * k + y, 2.4, 2, 1, 2)
  }
  bone('coins_0', 7.9, 17, 2.4, 'abacus')
  box('iron', 7.9, 16, 2.4, 1, 2, 1)
  box('coin', 7.9, 13.9, 2.4, 1, 3, 3)
  bone('coins_1', 7.9, 12.6, 2.4, 'coins_0')
  box('coin', 7.9, 11.2, 2.4, 1, 3, 3)
  box('fringe', 7.9, 8.6, 2.4, 0, 3, 3)

  bone('neck', 0, 11, -4.4)
  box('nape', 0, 11.6, -6, 7, 7, 4)
  bone('head', 0, 12, -6.6, 'neck')
  box('face', 0, 13.4, -9.8, 10, 7, 6)
  box('crown', 0, 17.2, -9.6, 7, 1, 5)
  box('muzzle', 0, 11.6, -14.2, 4, 3, 4)
  box('bridge', 0, 13.7, -13.3, 2, 3, 2)
  box('nose', 0, 12.9, -16.2, 2, 1, 1)
  for (const s of sides) {
   box('patch', s * 3.2, 12.9, -12.9, 4, 4, 1, {roll: -s * 22})
   box('brow', s * 2.9, 15.7, -13.2, 4, 2, 1, {roll: -s * 10})
   box('bead', s * 2.3, 13.6, -13.5, 2, 2, 1)
   box('ruff', s * 5.8, 11.4, -9.4, 4, 5, 4, {roll: -s * 14})
   box('rufftip', s * 8, 10.2, -9, 2, 3, 2, {roll: -s * 14})
  }
  bone('lids', 0, 13.6, -13.5, 'head')
  for (const s of sides) box('patch', s * 2.3, 13.6, -12.2, 2, 2, 1)
  bone('jaw', 0, 10.8, -12, 'head')
  box('chin', 0, 9.8, -13.9, 3, 1, 3)
  for (const s of sides) {
   bone('ear_' + side(s), s * 3.8, 16.6, -8.4, 'head')
   box('ear', s * 4, 17.4, -8.4, 4, 2, 2, {roll: -s * 14})
   box('ear', s * 4.33, 18.75, -8.4, 2, 1, 2, {roll: -s * 14})
  }
  // The leaf of the old tanuki tales lies on the crown and droops over the forehead.
  bone('leaf_0', 0, 18, -7.8, 'head')
  box('stem', 0, 18.7, -7.2, 1, 1, 2, {pitch: -28})
  box('leaf', 0, 18.1, -8.8, 3, 1, 2)
  box('leaf', 0, 18.3, -10.7, 5, 1, 3)
  bone('leaf_1', 0, 18.3, -12, 'leaf_0')
  box('leaf', 0, 17.8, -12.9, 3, 1, 2, {pitch: -26})
  box('leaf', 0, 16.8, -14.3, 1, 1, 2, {pitch: -38})

  for (const s of sides) {
   // The legs stand beside the body and overlap it by less than one and a half units, so no swing can sink them deeper.
   const right = side(s)
   bone('leg_front_' + right, s * 5.2, 9.5, -3)
   box('mantle', s * 5.7, 7.6, -2.8, 3, 6, 4)
   bone('shin_front_' + right, s * 5.4, 5.4, -1.9, 'leg_front_' + right)
   box('sock', s * 5.4, 3.5, -2.6, 3, 5, 3)
   bone('paw_front_' + right, s * 5.4, 1.5, -3.2, 'shin_front_' + right)
   box('paw', s * 5.6, 1, -3.8, 4, 2, 4)
   bone('leg_rear_' + right, s * 5.2, 9.5, 6.6)
   box('haunch', s * 5.7, 8.6, 6.5, 3, 6, 6)
   bone('shin_rear_' + right, s * 5.4, 5.2, 8.8, 'leg_rear_' + right)
   box('sock', s * 5.4, 3.9, 7.7, 3, 6, 3)
   bone('paw_rear_' + right, s * 5.4, 1.5, 7.2, 'shin_rear_' + right)
   box('paw', s * 5.6, 1, 6.6, 4, 2, 4)
  }

  bone('tail_0', 0, 11, 9)
  box('coat', 0, 10.4, 10.8, 5, 5, 4, {pitch: 24})
  bone('tail_1', 0, 9.8, 12.2, 'tail_0')
  box('coat', 0, 8.7, 15, 7, 7, 7, {pitch: 18})
  bone('tail_2', 0, 7.6, 17.6, 'tail_1')
  box('tip', 0, 7.3, 19.4, 6, 6, 4, {pitch: 6})
  box('tip', 0, 7.3, 21.9, 4, 4, 2, {pitch: 2})
 },
 coats: {
  // Grizzled back, pale flanks below an uneven border.
  coat(f) {
   const {x, y, H, side} = f
   if (side === 5) return pelt('dough', 3, f)
   if (side < 4 && H > 7 && y >= H - 3 - jag(x, 2, side)) return pelt('dough', 3, f, {edges: false})
   return hair('fawn', side === 4 ? 2 : 3, f)
  },
  haunch(f) {
   const {x, y, H, side} = f
   if (side < 4 && y >= H - 2 - jag(x, 1, side)) return hair('soot', 2, f, {edges: false})
   return side === 5 ? hair('soot', 2, f) : hair('fawn', 3, f)
  },
  mantle: f => hair('soot', f.side === 4 ? 3 : 2, f),
  nape: f => hair('soot', 3, f),
  sock: f => hair('soot', 1, f),
  paw(f) {
   if (f.side === 1 && f.y === f.H - 1 && (f.x === 1 || f.x === 2)) return tones.soot[4]
   return f.side === 5 ? ramps.pink[f.x > 0 && f.x < 3 && f.y > 0 ? 1 : 0] : hair('soot', 2, f)
  },
  // The bottom of the belly faces forward when it sits up, so it carries the navel.
  belly(f) {
   if (f.side === 5) return center(f) < 1 && f.H === 8 && f.y === 4 ? ramps.dough[1] : pelt('dough', rim(f) ? 5 : 4, f, {strokes: .1})
   return pelt('dough', 4, f, {strokes: .16})
  },
  // The fawn fur runs out into the dark tip in uneven strands.
  tip(f) {
   const {x, y, W, H, side} = f, away = side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : 9
   if ((side === 4 ? W === 6 : W === 4) && away < 1 + jag(side === 4 ? x : y, 1, side)) return hair('fawn', 2, f, {edges: false})
   return hair('soot', side === 4 ? 3 : 2, f, {strokes: .2})
  },
  face(f) {
   const {x, y, H, side} = f
   if (side === 1 && y >= H - 2) return pelt('dough', 4, f, {edges: false})
   if ((side === 0 || side === 2) && y >= H - 3 - jag(x, 1, side)) return pelt('dough', 3, f, {edges: false})
   return hair('fawn', 3, f)
  },
  crown: f => hair('fawn', 3, f, {edges: false}),
  patch: f => hair('soot', 2, f, {edges: false}),
  brow: f => pelt('dough', f.y ? 4 : 5, f, {edges: false}),
  bridge: f => pelt('dough', f.y ? 3 : 2, f, {edges: false}),
  ruff(f) {
   if (f.side < 4 && f.y < 1 + jag(f.x, 1, f.side) || f.side === 4) return hair('fawn', 3, f, {edges: false})
   return pelt('dough', 4, f)
  },
  rufftip: f => pelt('dough', 4, f),
  muzzle(f) {
   if (f.side === 4) return hair('fawn', center(f) < 1 ? 2 : 4, f)
   if (f.side === 1 && f.y === f.H - 1) return ramps.dough[center(f) < 1 ? 1 : 4]
   return pelt('dough', f.y === f.H - 1 ? 4 : 5, f, {edges: false, strokes: .1})
  },
  chin: f => f.side === 4 ? ramps.pink[1] : ramps.dough[f.x % 2 ? 3 : 2],
  bead: f => f.side === 1 ? f.y === 0 && f.x === 0 ? ramps.dough[5] : ramps.ink[f.y ? 0 : 1] : ramps.ink[0],
  // Dark round ears with a pale rim along the front edge.
  ear(f) {
   const {side, x, W, H, y} = f
   if (side === 1) return H > 1 && x > 0 && x < W - 1 ? tones.soot[y ? 0 : 1] : ramps.dough[H > 1 && y ? 3 : 4]
   return hair('soot', 2, f)
  },
  leaf(f) {
   if (f.side < 4) return ramps.stalk[2]
   if (f.side === 4 && center(f) < 1) return ramps.stalk[5]
   return ramps.stalk[f.side === 5 ? 1 : f.x === 0 || f.x === f.W - 1 ? 3 : (f.x + f.y) % 2 ? 3 : 4]
  },
  stem: f => ramps.stalk[f.y % 2 ? 2 : 1],
  strap(f) {
   const {x, W, side} = f
   if (side < 5 && side !== 1 && side !== 3 && x === 0) return ramps.scarlet[4]
   return grain('scarlet', side === 5 ? 2 : 3, f, .2)
  },
  cloth: f => rim(f) === 0 || f.side < 4 ? ramps.gold[3 + (f.x % 3 === 0 ? 1 : 0)] : grain('scarlet', 3, f, .22),
  frame(f) {
   const {x, y, W, H, side} = f
   if (side < 4 && W > H && y === 0 || side < 4 && H > W && x === 0) return ramps.wood[3]
   return grain('wood', side === 5 ? 0 : 1, f, .24)
  },
  bar: f => f.side < 4 && f.W > 4 && f.x % 5 === 2 ? ramps.gold[5] : grain('gold', 2, f, .2),
  rod: f => f.side < 4 && f.y % 5 === 2 ? ramps.wood[2] : ramps.bamboo[f.side === 0 || f.side === 2 ? 4 : 5],
  ruby: f => ramps.scarlet[f.side === 4 ? 5 : f.side === 5 ? 1 : f.x ? 3 : 4],
  emerald: f => ramps.jade[f.side === 4 ? 5 : f.side === 5 ? 1 : f.x ? 3 : 4],
  iron: f => f.side < 4 && f.W > 4 && f.y === 0 && (f.x === 1 || f.x === 3) ? ramps.gold[4] : grain('ink', f.side === 4 ? 3 : 2, f, .2),
  coin(f) {
   if (f.W === 3 && f.H === 3 && f.x === 1 && f.y === 1) return ramps.wood[0]
   return ramps.gold[f.y === 0 ? 5 : f.y === 2 ? 2 : 3]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: .5, loop: true, pace: true},
   {key: 'tally', length: 4.6, gesture: true}, hit(.5), death(2.6)
  ],
  dangles: {
   belly: {hz: 3, fade: .2, limit: 8, gain: 1.6, death: {limit: 3, gain: 1}},
   coins_0: {hz: 1.7, fade: .14, hang: true, limit: 40, gain: 1.3, death: {limit: [20, 20, 4]}}, coins_1: {hz: 2.4, fade: .16, hang: true, limit: 30, death: {limit: [20, 20, 4]}},
   ear_right: {hz: 4.5, fade: .3, limit: 22, gain: 1.4}, ear_left: {hz: 4.5, fade: .3, limit: 22, gain: 1.4},
   leaf_0: {hz: 3.4, fade: .2, limit: [14, 4, 12], gain: 1.4}, leaf_1: {hz: 3, fade: .14, limit: [30, 10, 24], gain: 1.6},
   tail_1: {hz: 2.6, fade: .26, limit: 24}, tail_2: {hz: 2.8, fade: .24, limit: 20}
  },
  idle(p, u, t) {
   const shift = wave(u), look = hold(u, .1, .17, .34, .42), back = hold(u, .5, .57, .78, .87), n = Math.round
   p.move('heart', .5 * shift, -.3 * breath(2 * u) - .3)
   p.turn('heart', .5 * wave(u, .5), 1.1 * shift, .9 * shift)
   p.turn('belly', .6 * wave(u, .1, 2), 0, .5 * shift)
   p.turn('neck', 1.4 * wave(u, .05, 2) - 3 * look, 6 * look - 9 * back)
   p.turn('head', 5 * back, 13 * look - 17 * back, 5 * look - 6 * back)
   p.turn('abacus', .4 * wave(u, .35), 0, .7 * wave(u, .2))
   p.turn('tail_0', 1.5 * wave(u, 0, 3), 7 * wave(u, .5) + 4 * wave(u, 0, 2))
   p.turn('leaf_1', 4 * wave(u, .1, 3))
   // One bead clicks by itself. The tanuki looks around for whoever did not pay.
   const click = smooth((u - .47) / .012) * (1 - smooth((u - .93) / .012))
   p.move('beads_5', 0, slide * click)
   p.turn('ear_left', 0, 0, 14 * bounce(u, .49, .03))
   p.turn('ear_right', 0, 0, -14 * bounce(u, .24, .03))
   p.blink(t, .6, 2, 3.7)
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .5 * wave(u, .25), bob(u, .5) - .85)
   p.turn('heart', 1.2 * wave(u, .1, 2), 2.4 * wave(u, .2), 3 * wave(u, .25))
   p.turn('belly', 0, 0, 2 * wave(u, .3))
   p.turn('head', -1.6 * wave(u, .18, 2) + 2, -2.6 * wave(u, .25), -2.6 * wave(u, .3))
   p.turn('abacus', 1.2 * wave(u, .2, 2), 0, -1.6 * wave(u, .3))
   p.turn('tail_0', 3 * wave(u, .1, 2), 11 * wave(u, .05))
   for (const [i, {name, up}] of rods.entries()) p.move(name, 0, (up ? -1 : 1) * .25 * breath(2 * u + .13 * i))
   gait(p, u, {travel: 5, rise: 1.9, duty: .5})
  },
  // It sits up like the old statues, paws before the chest, and dips one paw after the other as the columns click over.
  tally(p, u, t) {
   const sit = hold(u, .05, .16, .84, .94), knocks = {left: 0, right: 0}
   for (const [i, {name, up}] of rods.entries()) {
    const at = .26 + .055 * i, click = smooth((u - at) / .012) * (1 - smooth((u - .93 - .004 * i) / .012))
    p.move(name, 0, (up ? -1 : 1) * slide * click)
    knocks[side(i % 2 ? 1 : -1)] += bounce(u, at + .008, .018)
   }
   const knock = knocks.left + knocks.right, tilt = knocks.left - knocks.right
   const follow = hold(u, .22, .28, .66, .72), sweep = smooth((u - .26) / .36), nod = bounce(u, .75, .045) + .6 * bounce(u, .82, .035)
   p.move('heart', 0, .5 * sit - .3 * knock)
   p.turn('heart', 52 * sit)
   p.turn('belly', -2 * knock)
   p.turn('abacus', -40 * sit, 0, 1.4 * tilt)
   p.turn('tail_0', -62 * sit, 8 * wave(u, 0, 3) * sit)
   p.move('head', 0, 1.2 * sit, -.6 * sit)
   p.turn('neck', -20 * sit)
   p.turn('head', -24 * sit + 8 * follow - 14 * nod, (22 - 44 * sweep) * follow, 5 * tilt)
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 12 * knocks[side(s)])
   p.blink(t, .4, 1.3, 2.3)
   p.shut(hold(u, .7, .73, .82, .85))
   for (const leg of ['leg_rear_right', 'leg_rear_left']) p.foot(leg)
   for (const s of sides) {
    const dip = knocks[side(s)]
    p.turn('leg_front_' + side(s), (-30 - 6 * dip) * sit)
    p.turn('shin_front_' + side(s), (56 - 26 * dip) * sit)
    p.turn('paw_front_' + side(s), (-44 + 10 * dip) * sit)
   }
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.4, drop: 1.2})
   for (const s of sides) p.turn('ear_' + side(s), -22 * k)
   p.turn('abacus', -5 * k, 0, 4 * k)
   p.turn('tail_0', -20 * k)
   for (const {name, up} of rods) p.move(name, 0, (up ? -1 : 1) * slide * hold(u, .04, .14, .5, .7))
  },
  death(p, u) {
   const {shock, fall, rest} = collapse(p, u, {height: 9, roll: 80, sag: 1.6})
   for (const leg of ['leg_front_left', 'leg_rear_left']) p.turn(leg, 0, 0, 6 * fall)
   p.turn('tail_0', 6 * rest, 14 * rest)
   p.turn('tail_1', 0, 8 * rest)
   for (const s of sides) p.turn('ear_' + side(s), -18 * shock - 8 * rest)
   p.turn('jaw', -10 * smooth((u - .46) / .1) + 4 * rest)
  }
 }
}
