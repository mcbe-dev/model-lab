import {sides} from '../kit.mjs'
import {wave, breath, smooth, unit, hold, bounce, hit, death, four} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob} from '../gait.mjs'
import {ramps, grain, pelt, jag, rim, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const rear = sides.map(s => 'leg_rear_' + side(s))
const stripe = f => ramps.gold[hash(f.x, f.y, f.W) > .75 ? 0 : 1]
const toes = f => f.side === 1 ? ramps.pink[f.x % 2 ? 2 : 4] : ramps.pink[f.side === 5 ? 2 : (f.x + f.y) % 3 ? 3 : 4]
const blush = ['f8dccb', 'f2bdb2']
// Deep-fried dough, darker and redder than the coat of the hamster. `ends` names the box ends that form the surface of
// the ball and how much light each of them gets. Seeds lie in the inner texels of an end, so they never touch.
const dough = ['7c3c16', '9a5220', 'b6682a', 'cc7e34', 'de9846', 'eeb666', 'f8d08c']
const crust = (ends, seed, skin = 1) => f => {
 const {x, y, W, H, side} = f, light = ends[side], n = hash(side, seed), m = hash(seed, side, 3), r = hash(x, y, seed + side)
 if (light === undefined) return dough[r > .6 ? skin + 1 : skin]
 const at = [1 + (n > .5), 1 + (m > .5)]
 if (x === at[0] && y === at[1] || n + m > .9 && x === (at[0] + 2) % 4 && y === (at[1] + 2) % 4) return ramps.dough[r > .5 ? 5 : 4]
 if (side === 4) return dough[rim(f) && (x + y) % 2 === 0 ? 6 : 5]
 return dough[light + (y === 0 && r > .3 ? 1 : y === H - 1 && x < W - 1 && r > .3 ? -1 : 0)]
}
const crusts = {
 crust_0: crust({4: 5, 5: 1}, 1), crust_1: crust({0: 3, 2: 3}, 2), crust_2: crust({1: 3, 3: 3}, 3),
 crust_3_up: crust({1: 4, 3: 2}, 4), crust_3_down: crust({1: 2, 3: 4}, 5), crust_4: crust({1: 3, 3: 3}, 6),
 crust_5_up: crust({0: 2, 2: 4}, 7), crust_5_down: crust({0: 4, 2: 2}, 8),
 crust_6_up: crust({1: 4, 3: 2}, 9, 3), crust_6_down: crust({1: 2, 3: 4}, 10, 3)
}

export default {
 id: 'sesame_hamster',
 story: 'A hamster who stole one sesame ball and has been carrying it ever since. It stuffs its cheeks whenever anyone looks at the ball.',
 role: 'Juvenile', health: 8, collision: {width: .7, height: 1.1}, yaw: .62, pitch: .2,
 build({bone, box}) {
  // An egg in stepped volumes: chest, barrel, wide flanks and a rump that slopes into a small cap.
  bone('heart', 0, 5.5, 2, null)
  box('coat', 0, 6.35, 2.2, 10, 9, 8)
  box('coat', 0, 6.3, -2.9, 9, 8, 4)
  box('nape', 0, 10.2, -3.2, 7, 2, 4)
  box('rump', 0, 6, 6.7, 8, 7, 3)
  box('slope', 0, 8.7, 6.2, 6, 3, 4, {pitch: 38})
  box('rump', 0, 5.6, 8.3, 6, 5, 1)
  box('belly', 0, 1.7, 1, 8, 1, 8)
  // The carrying cloth runs from the bundle over both shoulders and meets in a knot on the chest.
  for (const s of sides) {
   box('strap', s * 5.25, 8.6, -2.4, 1, 9, 2, {pitch: 32})
   box('sash', s * 2.3, 4.75, -5.1, 4, 2, 1, {roll: s * 28})
  }
  bone('flanks', 0, 5.7, 2.7)
  box('coat', 0, 5.7, 2.7, 12, 7, 6)
  bone('tail', 0, 5.2, 8.3)
  box('stub', 0, 5.6, 9.2, 2, 2, 2, {pitch: 25})
  bone('knot', 0, 4.4, -5.2)
  box('knot', 0, 4, -5.9, 3, 2, 2)
  for (const s of sides) {
   bone('end_' + side(s), s * .8, 3.5, -6, 'knot')
   box('end', s * 1.8, 2.5, -6.1, 2, 3, 1, {roll: -s * 26})
  }

  // Bundle: the ball sits in a cup of eight cloth folds; the four corners of the cloth stand up longer.
  const [ballY, ballZ] = [15, 3]
  bone('bundle', 0, 10.4, ballZ)
  box('cloth', 0, 10.9, ballZ, 7, 1, 7)
  for (let i = 0; i < 8; i++) {
   const angle = i * 45, r = 3.9, x = -r * Math.sin(angle * Math.PI / 180), z = ballZ - r * Math.cos(angle * Math.PI / 180), h = i % 2 ? 6 : 5
   box('fold', x, 10.5 + h / 2, z, 5, h, 1, {pitch: i % 2 ? -33 : -27, yaw: angle, pivot: [x, 10.5, z]})
  }
  // Three crossed octagons and the four diagonals make a ball that is round from every side.
  bone('ball', 0, 10.8, ballZ, 'bundle')
  box('crust_0', 0, ballY, ballZ, 4, 10, 4)
  box('crust_1', 0, ballY, ballZ, 10, 4, 4)
  box('crust_2', 0, ballY, ballZ, 4, 4, 10)
  for (const turn of [-45, 45]) {
   const high = turn > 0 ? '_up' : '_down'
   box('crust_3' + high, 0, ballY, ballZ, 4, 4, 10, {pitch: turn})
   box('crust_4', 0, ballY, ballZ, 4, 4, 10, {yaw: turn})
   box('crust_5' + high, 0, ballY, ballZ, 10, 4, 4, {roll: turn})
   for (const yaw of [-45, 45]) box('crust_6' + high, 0, ballY, ballZ, 3, 3, 10, {pitch: turn * .784, yaw})
  }

  // The skull reaches deep into the chest, so there is no neck and no gap opens when the head turns.
  bone('head', 0, 8.4, -5.4)
  box('face', 0, 9.3, -6.4, 8, 7, 6)
  box('temple', 0, 9.7, -6.3, 10, 5, 5)
  box('crown', 0, 12.9, -6.9, 6, 1, 4)
  for (const s of sides) box('bead', s * 3.3, 10.4, -9.2, 2, 2, 1)
  bone('snout', 0, 7.8, -9, 'head')
  box('muzzle', 0, 7.6, -10.2, 4, 3, 2)
  box('nose', 0, 9, -11, 2, 1, 1)
  box('teeth', 0, 5.8, -10.3, 2, 1, 1)
  bone('lids', 0, 10.2, -9.2, 'head')
  for (const s of sides) box('lid', s * 3.05, 10.3, -7.4, 3, 3, 2)
  bone('jaw', 0, 6.4, -7.2, 'head')
  box('chin', 0, 5.5, -8.6, 3, 1, 3)
  for (const s of sides) {
   bone('cheek_' + side(s), s * 3, 9.2, -6.2, 'head')
   box('pouch', s * 4.4, 7.4, -6.6, 4, 5, 5)
   box('puff', s * 6.1, 7.2, -6.8, 2, 3, 3)
   box('puff', s * 4.2, 6.9, -9.5, 3, 3, 1)
   bone('ear_' + side(s), s * 3.4, 12, -5, 'head')
   box('ear', s * 4.1, 13.7, -5, 4, 3, 1, {roll: -s * 22})
   box('earside', s * 4.2, 13.95, -4.7, 2, 4, 1, {roll: -s * 22})
  }

  // The crumbs that it eats are hidden in the chest until the hands take them.
  for (const s of sides) {
   bone('crumb_' + side(s), s * 1.5, 6.2, -2.8)
   box('crumb', s * 1.5, 6.2, -2.8, 2, 2, 2)
  }

  for (const s of sides) {
   // Arms stand beside the chest. The elbow sits far behind the line from shoulder to hand, long enough to reach the mouth.
   const right = side(s)
   bone('leg_front_' + right, s * 4.2, 5.4, -3.2)
   box('sleeve', s * 5.6, 4.7, -2.6, 3, 3, 4)
   bone('shin_front_' + right, s * 4.6, 3.4, -1, 'leg_front_' + right)
   box('cuff', s * 4.6, 2.4, -2.1, 2, 3, 2, {pitch: 42})
   bone('paw_front_' + right, s * 4.6, 1, -3.3, 'shin_front_' + right)
   box('hand', s * 4.6, .5, -4, 3, 1, 3)
   // Round thighs over a short shin; the knee points forward and the long foot lies flat.
   bone('leg_rear_' + right, s * 5, 5.2, 4.2)
   box('thigh', s * 5.6, 5.1, 4.2, 3, 5, 5)
   box('thigh', s * 5.75, 4.9, 4.3, 2, 3, 7)
   bone('shin_rear_' + right, s * 5.5, 3.4, 2.1, 'leg_rear_' + right)
   box('cuff', s * 5.5, 2.2, 4.2, 2, 3, 2)
   bone('paw_rear_' + right, s * 5.5, 1, 4.8, 'shin_rear_' + right)
   box('foot', s * 5.5, .5, 3.4, 3, 1, 5)
  }
 },
 coats: {
  // Golden back with a dark stripe, cream belly with an uneven border.
  coat(f) {
   const {x, y, H, side} = f
   if (side === 5 || side < 4 && y >= H - 2 - jag(x, 1, side)) return pelt('dough', 4, f, {edges: false})
   return side === 4 && center(f) < 1 ? stripe(f) : pelt('gold', 3, f)
  },
  rump(f) {
   const {x, y, H, side} = f
   if (side === 5 || side < 4 && y >= H - 2 - jag(x, 1, side)) return pelt('dough', 4, f, {edges: false, strokes: .24, seed: 3})
   return pelt('gold', 3, f)
  },
  slope: f => f.side > 3 && center(f) < 1 || f.side === 3 && center(f) < 1 ? stripe(f) : pelt('gold', 3, f),
  nape: f => center(f) < 1 && f.side !== 5 ? stripe(f) : pelt('gold', 3, f),
  belly: f => pelt('dough', 4, f),
  stub: f => f.side === 3 ? ramps.pink[f.y ? 2 : 3] : pelt('gold', 3, f),
  thigh(f) {
   const {x, y, H, side} = f
   if (side === 5 || side < 4 && H > 4 && y >= H - 1 - jag(x, 1, side)) return pelt('dough', 4, f, {edges: false})
   return pelt('gold', 3, f)
  },
  sleeve: f => pelt('gold', 3, f),
  cuff: f => pelt('dough', 4, f),
  hand: f => toes(f),
  foot: f => toes(f),
  // Face: gold down to the eyes, cream around the muzzle.
  face(f) {
   const {y, H, side} = f
   if (side === 5 || side === 1 && (y >= H - 3 || center(f) < 1 && y > 2)) return pelt('dough', 4, f, {edges: false})
   return side === 4 && center(f) < 1 ? stripe(f) : pelt('gold', 3, f)
  },
  temple: f => pelt('gold', 3, f, {edges: false}),
  crown: f => center(f) < 1 && f.side !== 5 ? stripe(f) : pelt('gold', 3, f),
  lid: f => f.side === 1 && f.y === 2 ? ramps.gold[1] : pelt('gold', 3, f, {edges: false}),
  muzzle: f => pelt('dough', 5, f, {strokes: .1}),
  nose: f => ramps.pink[f.side === 4 ? 4 : 2],
  teeth: f => ramps.linen[f.x % 2 ? 4 : 5],
  chin: f => ramps.dough[f.x % 2 ? 3 : 4],
  bead: f => f.side === 1 ? ramps.ink[f.y === 0 && f.x === 0 ? 5 : f.y === 0 ? 1 : 0] : ramps.ink[0],
  // Pouches: cream with the dark flash that golden hamsters wear behind the cheek.
  pouch(f) {
   const {x, y, W, side} = f, back = side === 0 ? x : side === 2 ? W - 1 - x : 9
   if (side === 4 || side < 4 && y === 0) return pelt('gold', 3, f, {edges: false})
   if (back < 1 + jag(y, 1, side)) return ramps.gold[1]
   return pelt('dough', 4, f, {edges: false})
  },
  // The front puff carries a soft blush.
  puff: f => f.side === 1 && f.W === 3 && f.y === 1 ? blush[f.x % 2] : pelt('dough', 4, f, {strokes: .1}),
  ear: f => f.side === 1 && f.y > 0 && rim({...f, H: f.H + 1}) ? ramps.pink[f.y > 1 ? 2 : 3] : pelt('gold', 1, f),
  earside: f => pelt('gold', 1, f),
  crumb: f => (f.x + f.y + f.side) % 3 ? dough[f.side === 4 ? 5 : f.side === 5 ? 2 : 3 + (f.y === 0)] : ramps.dough[5],
  // Red cloth: darker toward its edges, a thin gold hem on the folds.
  strap: f => (f.side === 0 || f.side === 2) && f.x === 0 ? ramps.scarlet[2] : grain('scarlet', 3, f, .22),
  sash: f => f.y === f.H - 1 && f.side < 4 ? ramps.scarlet[2] : grain('scarlet', 3, f, .22),
  knot: f => f.side === 1 && f.x === 1 && f.y ? ramps.scarlet[2] : grain('scarlet', f.side === 4 ? 5 : 4, f, .24),
  end: f => f.side < 4 && f.y === f.H - 1 ? ramps.gold[3] : ramps.scarlet[f.side === 1 && f.x === (f.y + 1) % 2 ? 4 : 3],
  cloth: f => grain('scarlet', f.side === 4 ? 2 : 3, f, .22),
  fold(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return ramps.gold[x % 2 ? 4 : 3]
   if (side > 3) return ramps.scarlet[2]
   if (y === H - 1 || side !== 1 && side !== 3) return ramps.scarlet[2]
   return ramps.scarlet[x === 0 || x === W - 1 ? 2 : center(f) < 1 && y < H - 2 ? 4 : 3]
  },
  ...crusts
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .4, loop: true, pace: true},
   {key: 'stuff', length: 5, gesture: true}, hit(.5), death(2.2)
  ],
  dangles: {
   ball: {hz: 1.8, fade: .16, limit: 7, death: {gain: 0}}, knot: {hz: 3, fade: .3, limit: 8},
   end_left: {hz: 2.6, fade: .2, limit: 20}, end_right: {hz: 2.6, fade: .2, limit: 20},
   ear_left: {hz: 5, fade: .35, limit: 18}, ear_right: {hz: 5, fade: .35, limit: 18},
   tail: {hz: 4, fade: .3, limit: 20}
  },
  // Sniffs at the air, looks back at its loot and heaves the bundle into place.
  idle(p, u, t) {
   const sniff = hold(u, .03, .07, .24, .3) + hold(u, .86, .89, .95, .99), back = hold(u, .36, .42, .58, .65)
   const heave = bounce(u, .68, .045) - .8 * bounce(u, .735, .035), puff = 1 + .025 * breath(3 * u)
   p.move('heart', .3 * wave(u, .1), -.2 * breath(3 * u) - .7 * heave)
   p.turn('heart', 1.5 * heave, 6 * back, 1.2 * wave(u, .1) + 1.5 * back)
   p.grow('flanks', puff, puff, 1)
   p.move('head', 0, .3 * back, -.9 * back)
   p.turn('head', 5 * sniff + 1.2 * sniff * wave(u, 0, 18) - 3 * heave, 21 * back + 3 * wave(u, .2), 6 * back)
   p.move('snout', 0, .22 * sniff * wave(u, .1, 18), -.1 * sniff)
   p.turn('ear_left', 0, 0, 12 * bounce(u, .33, .03))
   p.turn('ear_right', 0, 0, -14 * bounce(u, .8, .03) + 6 * back)
   p.blink(t, .2, 1.42, 2.72)
   stand(p)
  },
  // A scurry: the feet blur under a body that sways like a full sack.
  walk(p, u) {
   p.move('heart', .25 * wave(u, .25), bob(u, .3) - .3)
   p.turn('heart', 1.6 * wave(u, .1, 2), 3 * wave(u, .2), 2.4 * wave(u, .25))
   p.turn('head', -1.4 * wave(u, .18, 2) + 2, -3 * wave(u, .25), -1.6 * wave(u, .3))
   p.turn('tail', 0, 14 * wave(u, .1))
   gait(p, u, {travel: 4, rise: .9, duty: .5, peel: 12, toe: 6})
  },
  // Up on its haunches, a guilty look to both sides, then hand after hand of crumbs goes in until it freezes and swallows.
  stuff(p, u, t) {
   const at = (rise, peak, fall, end) => hold(t, rise, peak, fall, end), dip = bounce(t, .14, .14), up = at(.2, .55, 4.35, 4.7) + .07 * bounce(t, .68, .14)
   const land = bounce(t, 4.76, .12), left = at(.85, .97, 1.15, 1.27), right = at(1.15, 1.27, 1.5, 1.62), freeze = at(3.15, 3.2, 3.7, 3.8)
   const gulp = bounce(t, 3.98, .2), bites = [1.95, 2.45, 2.95].map(v => [v, v + .25]), empty = smooth((t - 3.9) / .22)
   // The head dips to meet each bite, turned a little toward the hand that brings it.
   const eat = at(1.65, 1.8, 3.1, 3.2), nods = sides.map((_, i) => bites.reduce((sum, pair) => sum + bounce(t, pair[i], .12), 0))
   const nod = nods[0] + nods[1], aside = -4 * (sides[0] * nods[0] + sides[1] * nods[1])
   p.turn('heart', 43 * up - 3 * dip - 2 * land, 3 * left - 3 * right)
   p.move('heart', 0, 1.1 * up - .7 * dip - .6 * land, 1.6 * up)
   p.move('head', 0, 1.6 * up, -1.4 * up - .8 * (left + right))
   p.turn('head', -39 * up - 4 * freeze + 9 * gulp - 4 * nod, 21 * left - 21 * right + aside, 4 * left - 4 * right)
   for (const [i, s] of sides.entries()) {
    const n = side(s), full = bites.reduce((sum, pair) => sum + smooth((t - pair[i]) / .08), 0) / 3 * (1 - empty) + .25 * gulp
    p.grow('cheek_' + n, 1 + .5 * full, 1 + .24 * full, 1 + .14 * full)
    p.turn('ear_' + n, -10 * (left + right) + 6 * freeze)
   }
   stand(p, rear)
   for (const [i, s] of sides.entries()) {
    // One hand dips to the cloth for the next crumb while the other one feeds.
    const n = side(s), rest = [s * 4.6, 1, -3.3], work = at(1.6, 1.75, 3, 3.1), mine = bites.map(pair => pair[i])
    const low = work * Math.max(...mine.map(v => bounce(t, v - .22, .2)))
    const mouth = p.world('head', [s * 4.2, 4.4, -8.4]), pick = p.world('heart', [s * 4.4, 3, -7.4])
    const goal = rest.map((v, c) => v + (mouth[c] + (pick[c] - mouth[c]) * low - v) * up)
    p.reach('leg_front_' + n, 'shin_front_' + n, rest, goal, {bend: -1, yaw: true})
    p.level('paw_front_' + n, 28 * up, s * 48 * up)
    const held = mine.some(v => t > v - .2 && t < v + .02)
    if (held) {
     const spot = p.local('heart', p.world('paw_front_' + n, [s * 4.6, 1.7, -4.6]))
     p.move('crumb_' + n, spot[0] - s * 1.5, spot[1] - 6.2, spot[2] + 2.8)
    }
   }
   p.move('snout', 0, .2 * eat * wave(t, 0, 6))
   p.turn('jaw', -10 * eat * breath(4 * t))
   p.shut(at(3.82, 3.9, 4.08, 4.16))
   p.blink(t, .3, 4.72)
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.2, drop: .7, turn: 9, nod: 9})
   for (const s of sides) p.turn('ear_' + side(s), -20 * k)
   p.turn('tail', 20 * k)
  },
  // Falls onto its left side, and the stolen ball rolls out of the cloth at last.
  death(p, u) {
   const {shock, rest} = collapse(p, u, {height: 6, roll: 88, sag: 1})
   for (const leg of four) {
    const front = leg.includes('front'), slack = smooth((u - (leg.endsWith('right') ? .22 : .14)) / .12)
    p.ease(leg, slack, front ? 12 : -14, 0, leg.endsWith('right') ? 12 : 0)
    p.ease(leg.replace('leg', 'shin'), slack, front ? -8 : 8)
    p.ease(leg.replace('leg', 'paw'), slack, front ? -14 : -10)
   }
   for (const s of sides) p.turn('ear_' + side(s), -18 * shock - 8 * rest)
   // The ball turns about its own center, 4.2 above the pivot, by as much as it travels.
   const out = 1 - (1 - unit((u - .43) / .42)) ** 3, turn = 105 * out, angle = turn * Math.PI / 180
   p.turn('ball', 0, 0, -turn)
   p.move('ball', 2.1 * smooth((out - .5) / .3) - 4.2 * Math.sin(angle), 9.2 * out + 4.2 - 4.2 * Math.cos(angle))
  }
 }
}
