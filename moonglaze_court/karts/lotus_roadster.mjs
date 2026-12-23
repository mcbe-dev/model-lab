import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {kartParts} from './parts.mjs'
import {wave, hold, ramp, stops, strike} from '../curves.mjs'

export const id = 'lotus_roadster'
const {sin, cos, asin, atan2, PI, SQRT2, abs, hypot, min, max, round} = Math
const rad = PI / 180

export function paints({ramps, clamp, cluster, edgeOf, stone, glaze, gilt}) {
 // Every petal is one clean gradient from a cobalt root to a pale tip, so a tip always stands out
 // against the root behind it. The outside is a step deeper, the rim and the cut edges a step lighter.
 const enamel = (f, tone, reach, rim) => ramps.petal[clamp(+tone + reach * 5.4 + (rim ? 1 : 0) + (f.side === 3 ? -.9 : f.side % 2 ? 0 : 1), 7)]
 return {
  // One plate of a petal, which covers `from` to `to` percent of its length. The first starts with a gilt hinge.
  roadster_petal(f, tone, from, to) {
   const {side, x, y, W, H} = f
   if (!+from && (side === 5 || side < 4 && y === H - 1)) return gilt({...f, side: 1, y: 1}, side === 3 ? 2 : 3)
   const along = side === 4 ? 1 : side === 5 ? 0 : 1 - (y + .5) / H
   return enamel(f, tone, (+from + (to - from) * along) / 100, side % 2 && (x === 0 || x === W - 1))
  },
  // The point of a petal: a square plate turned on its corner.
  roadster_tip(f, tone, from) {
   const {side, x, y, W, H} = f, across = side === 3 ? W - 1 - x : x
   const along = side === 0 || side === 4 ? .8 : side === 2 || side === 5 ? .2 : 1 - (across + y + .5) / (W + H - 1)
   return enamel(f, tone, (+from + (100 - from) * along) / 100, side % 2 && (across === W - 1 || y === 0))
  },
  // A round moon lens on a square face: gilt corners, a dark ring, then moonlight.
  roadster_lens(f) {
   const {side, x, y, W, H} = f
   if (side !== 1) return gilt(f, 3)
   const X = abs(x + .5 - W / 2), Y = abs(y + .5 - H / 2), far = hypot(X, Y)
   if (far > W / 2 + .2) return gilt(f, y < H / 2 ? 4 : 2)
   if (far > W / 2 - .9) return ramps.cobalt[0]
   return ramps.glow[clamp(5.4 - far * 1.3 + (cluster(x, y, W, H, 4) > .7 ? .7 : 0), 5)]
  },
  // A slice of a lily pad. `dx` and `dz` place the middle of the box on a pad of radius `R`,
  // so the veins run on from slice to slice.
  roadster_pad(f, dx, dz, R) {
   const {side, x, y, W, H} = f
   if (side < 4) return ramps.leaf[cluster(x + (side * 7), y, W, H) > .6 ? 3 : 4]
   const X = +dx + W / 2 - x - .5, Z = +dz + (side === 4 ? y + .5 - H / 2 : H / 2 - y - .5), far = hypot(X, Z)
   if (side === 5) return ramps.leaf[far > R - 1.2 ? 3 : cluster(x, y, W, H) > .6 ? 1 : 0]
   const vein = abs(X) < .6 || abs(Z) < .6 || abs(abs(X) - abs(Z)) < .6
   if (far > R - 1.1) return ramps.leaf[4]
   return ramps.leaf[clamp((far < 1.6 ? 5 : vein ? 4 : 2.6) + (cluster(x, y, W, H) > .7 ? .6 : 0), 5)]
  },
  // Engine deck: porcelain with lit cooling slats on the flanks and a cobalt booster door behind.
  roadster_deck(f) {
   const {side, x, y, W, H} = f
   if (side > 3 || side === 1) return stone(f, 1)
   if (side === 3) {
    const X = min(x, W - 1 - x), Y = min(y - 1, H - 2 - y)
    if (X < 1 || Y < 0) return stone(f, 1)
    return X === 1 || Y === 0 ? gilt(f, 3) : glaze({...f, side: 1, y: 3})
   }
   if (x < 2 || x > W - 3 || y < 1 || y > H - 2) return stone(f, 1)
   return y % 2 ? ramps.cobalt[y > 3 ? 0 : 1] : ramps.glow[1 + (x + y) % 2]
  },
  // Side pod: slats that glow through once the petals lift.
  roadster_pod(f) {
   const {side, x, y, W, H} = f
   if (side > 3 || side % 2) return gilt(f, 3)
   if (edgeOf(f) === 0) return gilt(f, 3)
   return x % 2 ? ramps.cobalt[0] : ramps.glow[clamp(3 - y * .7, 5)]
  }
 }
}

const unit = v => v.map(n => n / hypot(...v))
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const mix = (a, m, b, n) => a.map((v, i) => v * m + b[i] * n)
// Pitch, yaw and roll that turn the axes x, y and z onto three given directions.
const angles = (x, y, z) => [atan2(y[2], z[2]), asin(max(-1, min(1, -x[2]))), atan2(x[1], x[0])].map(v => v / rad)
// The hinge line of every petal, by bone. A positive turn about it opens the petal.
const hinges = {}
// Turn about any axis: carry the three unit axes along and read the angles back.
function hinge(p, name, degrees) {
 const k = hinges[name], c = cos(degrees * rad), s = sin(degrees * rad)
 const spin = v => mix(mix(v, c, cross(k, v), s), 1, k, dot(k, v) * (1 - c))
 p.turn(name, ...angles(...[[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(spin)))
}
// Each petal answers a little later than the one before it, and never by the same amount.
// The lowest pair on the nose has the front tyres behind it and opens less.
const each = open => Object.keys(hinges).forEach((name, i) => open(name, i % 7 / 7, /^bloom_[34]/.test(name) ? .4 : i % 2 ? 1 : .82))
const late = (delay, by) => (u, ...at) => hold(u, ...at.map(t => t + delay * by))
export const moves = {
 // The second stage of the pole lifts the flag clear over the petals and the wing.
 finish: (p, u) => p.move('pennant', 0, stops(u, [[.03, 0], [.13, 5.4], [.18, 5], [.79, 5], [.88, 0]])),
 idle: (p, u) => each((name, d, k) => hinge(p, name, 2.4 * k * wave(u, d))),
 drive: (p, u) => each((name, d, k) => hinge(p, name, 1.2 * k * wave(u, d))),
 lean: (p, u) => each((name, d, k) => hinge(p, name, u < .5 ? 36 * k * (u - .5) : 12 * k * (u - .5))),
 boost: (p, u) => each((name, d, k) => hinge(p, name, 16 * k * late(d, .08)(u, .02, .2, .62, .88))),
 nitro: (p, u) => each((name, d, k) => hinge(p, name, 24 * k * late(d, .06)(u, .02, .14, .74, .92))),
 showoff: (p, u) => each((name, d, k) => hinge(p, name, 24 * k * late(d, .16)(u, .04, .2, .56, .8))),
 hit: (p, u) => each((name, d, k) => hinge(p, name, -14 * k * strike(u, .25 + .1 * d, .3))),
 death: (p, u) => each((name, d, k) => hinge(p, name, 18 * k * ramp(u, .4 + .2 * d, .62 + .2 * d)))
}

export function model(creature) {
 const kit = creature(id, {
  story: 'An open-wheel racer built as one long lotus. Its nose is a blossom around a moonlit pearl, and the petals are shutters: they fold when it brakes and open when it runs. The lily pad on its tail holds it to the road.',
  role: 'Kart', health: 40, collision: {width: 1.5, height: 1}, yaw: .7, pitch: .3,
  kart: {radius: 5, pivot: 'roadster', seat: [0, 6, 5]}
 })
 const {bone, box, use} = kit, {tyre, booster, exhaust, launcher, wheelRing} = kartParts(kit)
 // A petal grows `along` one direction from its hinge `at` and shows its inside to `face`. Each plate
 // [width, length] bends `curl` degrees further inwards than the last, and a small square turned on
 // its corner makes the point.
 function petal(name, tone, at, along, face, plates, {curl = 10, tip = 2, flip = 1} = {}) {
  const L = unit(along), N = unit(mix(face, 1, L, -dot(face, L))), X = cross(N, L)
  if (name) {
   bone(name, ...at, 'body')
   hinges[name] = X.map(v => v * flip)
  }
  const point = tip / SQRT2, last = plates.at(-1)[0], beyond = max(0, point - last / 2) + point
  const total = plates.reduce((sum, [, h]) => sum + h, beyond), percent = v => round(100 * v / total)
  let from = 0
  const lean = i => {
   const c = cos(i * curl * rad), s = sin(i * curl * rad)
   return [mix(L, c, N, s), mix(L, s, N, -c)]
  }
  plates.forEach(([w, h], i) => {
   const [way, back] = lean(i), [pitch, yaw, roll] = angles(X, way, back)
   box(['roadster_petal', tone, percent(from), percent(from + h)].join(':'), ...mix(at, 1, way, h / 2), w, h, 1, {pitch, yaw, roll})
   at = mix(at, 1, way, h)
   from += h
  })
  const [way, back] = lean(plates.length), half = 1 / SQRT2
  const [pitch, yaw, roll] = angles(mix(X, half, way, half), mix(way, half, X, -half), back)
  box(['roadster_tip', tone, percent(from)].join(':'), ...mix(at, 1, way, beyond - point), tip, tip, 1, {pitch, yaw, roll})
 }
 // A lily pad of slices [z, depth, width], flat or pitched as one.
 function pad(x, y, z, R, slices, pitch = 0) {
  for (const [dz, d, w, dx = 0] of slices) box(['roadster_pad', dx, dz, R].join(':'), x + dx, y, z + dz, w, 1, d, {pitch, pivot: [x, y, z]})
 }
 bone('heart', 0, 0, 0, null)
 box('brass', 0, 4, -11, 13, 2, 2)
 box('cloison', 0, 5, 13, 15, 3, 3)
 for (const s of sides) for (const z of [-1, 1]) box('brass', s * 5.4, 4, -11 + z * 1.9, 5, 1, 1, {yaw: s * z * 32})
 bone('body', 0, 4, 0)
 // Tub and cushion.
 box('glaze', 0, 3.5, 1, 9, 2, 21)
 box('cloison', 0, 5, 5, 8, 2, 7)
 // Cowl over the launcher.
 box('drip', 0, 7, -9.5, 8, 6, 6)
 // The blossom looks up a little: everything on the nose shares this frame.
 const tilt = 12, C = [0, 7.6, -14], F = [0, sin(tilt * rad), -cos(tilt * rad)], U = [0, cos(tilt * rad), sin(tilt * rad)]
 const nose = {pitch: tilt, pivot: C}
 box('collar', 0, 7.6, -13.5, 9, 7, 1, nose)
 box('ivory', 0, 7.6, -15, 5, 5, 4, nose)
 for (let i = 0; i < 4; i++) box('brass', 0, 7.6, -17, 10, 4, 1 + i, {...nose, roll: i * 45})
 box('roadster_lens', 0, 7.6, -17.5, 7, 7, 5, nose)
 // Side pods.
 for (const s of sides) {
  box('roadster_pod', s * 6.5, 6, .75, 3, 5, 11)
  box('blade', s * 6.5, 9, .75, 4, 1, 12)
  box('collar', s * 6.5, 3.5, .75, 4, 2, 12)
 }
 // Engine deck.
 box('roadster_deck', 0, 8.5, 14.5, 10, 7, 9)
 box('cloison', 0, 12.5, 14, 9, 1, 7)
 for (const s of sides) box('pearl', s * 4, 11, 19, 2, 1, 1)
 // Front pad and bumper.
 pad(0, 3.5, -17.5, 8, [[-4, 2, 4, 4], [-4, 2, 4, -4], [-2, 2, 6, 4], [-2, 2, 6, -4], [.5, 3, 16]])
 box('brass', 0, 2.5, -18, 11, 1, 5)
 exhaust(sides.map(s => [s * 4, 5, 19.5]))
 // The flag pole telescopes out of the seat back, because the petal fan and the wing would hide a short one.
 box('cloison', 0, 10, 9, 8, 8, 2)
 bone('mast', 0, 7, 9, 'body')
 box('brass', 0, 10, 9, 1, 6, 1)
 bone('pennant', 0, 7, 9, 'mast')
 box('brass', 0, 10, 9, 1, 6, 1)
 box('pane', 2, 11.5, 9, 3, 2, 1)
 use('body')
 box('cloison', 0, 15, 9, 5, 2, 1)
 booster(8.5, 14)
 launcher(7.5, -9.5, 10)
 wheelRing(13.5, -5, 6, {rim: 'brass', cap: 'blade', spoke: 'cloison'})
 // Lily-pad wing on gilt stems with a lotus turbine on top.
 for (const s of sides) box('brass', s * 4, 14, 18, 1, 4, 1)
 pad(0, 16, 18.5, 9.5, [[-3.5, 2, 11], [-1.5, 2, 17], [.5, 2, 19], [2.5, 2, 7, 6], [2.5, 2, 7, -6], [4, 1, 5, 5.5], [4, 1, 5, -5.5]], -8)
 bone('trim', 0, 16.5, 18, 'body')
 for (let i = 0; i < 4; i++) {
  const a = (45 + i * 90) * rad
  petal('', 1.6, [sin(a), 16.8, 18 + cos(a)], [sin(a), .6, cos(a)], [0, 1, 0], [[3, 2]], {curl: 20})
 }
 box('pearl', 0, 17.5, 18, 2, 2, 2)
 const bloom = (name, tone, roll, radius, ahead, lean, plates, more) => {
  const out = mix([-sin(roll * rad), 0, 0], 1, U, cos(roll * rad))
  petal(name, tone, mix(mix(C, 1, out, radius), 1, F, ahead), mix(out, cos(lean * rad), F, sin(lean * rad)), F, plates, more)
 }
 // Outer row, then a paler inner row in its gaps.
 ;[0, 50, -50, 100, -100].forEach((roll, i) => bloom('bloom_' + i, 0, roll, 4, 1.3, 26, [[5, 4]], {curl: 14, tip: 4}))
 ;[25, -25, 75, -75].forEach((roll, i) => bloom('bud_' + i, 1.6, roll, 4.4, 2.6, 48, [[4, 2]], {curl: 14, tip: 3}))
 for (const s of sides) {
  // A lotus throne: petals stand along the pod, the middle one in front of its neighbours.
  for (const [i, z] of [-3.9, .1, 4.1].entries()) {
   petal('flank_' + i + '_' + side(s), i % 2 ? 1 : 0, [s * (i % 2 ? 10.1 : 9.2), 3, z], [s * .3, 1, .15], [-s, 0, 0], [[4, 4]], {curl: 10, tip: 4})
  }
  // The fan behind the seat.
  petal('crown_' + side(s), .8, [s * 3.2, 13, 11.8], [s * .46, 1, .1], [0, 0, -1], [[5, 5]], {curl: 8, tip: 4})
  petal('guard_' + side(s), 0, [s * 5, 11.8, 10.6], [s * .95, .7, .05], [0, 0, -1], [[5, 4]], {curl: 8, tip: 4})
 }
 for (const s of sides) {
  tyre('front_' + side(s), s * 9, 4, -11, 3)
  tyre('rear_' + side(s), s * 10, 5, 13, 4)
 }
}
