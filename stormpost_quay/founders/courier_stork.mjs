import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, surface} from '../tones.mjs'
import {hold, smooth, hit, death} from '../curves.mjs'
import {rotate} from '../rig.mjs'
import {biped, walk, stand, place, level, paced} from '../gait.mjs'

const {sin, cos, atan2, asin, acos, hypot, round, floor, min, max, abs, PI} = Math
const rad = PI / 180
const clamp = (v, low = 0, high = 1) => max(low, min(high, v))
const mod = (v, n) => (v % n + n) % n
const hash = (a, b, c = 0) => mod(sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453, 1)
// Coordinates along a folded wing, from its own frame.
const WINGS = {}
function fold(at) {
 const s = at[0] < 0 ? -1 : 1, axes = WINGS[s] ??= [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => rotate(axis, [0, -s * 4 * rad, s * 4 * rad]))
 const v = lean(at).map((c, i) => c - [s * 8, 1, 1][i])
 return axes.map(axis => axis[0] * v[0] + axis[1] * v[1] + axis[2] * v[2])
}
const swing = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
const swell = (u, cycles = 1) => (1 - cos(2 * PI * cycles * u)) / 2

// The body leans back by TILT around BODY. Plumage is painted in these leaned coordinates, so its rows run on
// from box to box: v is up from the spine, w is back along it.
const BODY = [0, 35, 3], TILT = 20
const lean = ([x, y, z]) => {
 const dy = y - BODY[1], dz = z - BODY[2], c = cos(TILT * rad), s = sin(TILT * rad)
 return [x, dy * c + dz * s, dz * c - dy * s]
}

// The neck as a chain of short pieces: pitch, length, width, depth. A bone starts at every piece named in JOINTS.
const NECK = [[-54, 4, 8, 8], [-34, 3.5, 7, 7], [-12, 4, 6, 6], [9, 3.5, 5, 6], [21, 3, 5, 5], [10, 3, 4, 5]]
const JOINTS = {0: 'neck_0', 2: 'neck_1', 3: 'neck_2', 5: 'neck_3'}
const NODES = NECK.reduce((list, [pitch, length]) => {
 const [y, z] = list.at(-1)
 return [...list, [y + length * cos(pitch * rad), z + length * sin(pitch * rad)]]
}, [[41.5, -4.5]])
const HEAD = NODES.at(-1)

// ---------------------------------------------------------------- paint
// A color of a ramp by lightness, 0 the darkest and 1 the lightest. The ramps run from dark to light.
const tone = (name, k) => ramps[name][round(clamp(k) * (ramps[name].length - 1))]
const cream = level => ramps.cream[max(0, min(5, round(level)))]
const world = paint => Object.assign(paint, {world: true})
const flank = f => f.side === 0 || f.side === 2
const lit = f => [0, 0, 0, -.06, .08, -.2][f.side]
const grain = ([x, y, z], size = .1) => (hash(round(x * 2), round(y * 2), round(z * 2)) - .5) * size
// Staggered rows of rounded feathers that point down `across`: 1 on the rim of a feather, 0 inside it. `row` is the
// height of its middle, so a whole feather takes one shade.
function feather(along, across, long = 5, high = 4) {
 const line = floor(across + 90.25), n = floor(line / high), b = line - n * high
 const place = floor(along + 90.25) + (n % 2) * (long >> 1), a = mod(place, long)
 const rim = b === 0 ? a !== 0 : b === 1 ? a === 0 : false
 return {rim: rim ? 1 : 0, row: n * high + high / 2 - 90, seed: hash(n, floor(place / long))}
}
const BOLT = ['...BB', '..BB.', '.BBB.', '..B..', '.B...']
const bolt = (x, y) => BOLT[y]?.[x] === 'B'

// The head, front texel first, from the crown down. K is the dark almond patch, k its soft end.
const PATCH = ['........', 'KKKKK...', 'KKKKKK..', 'KKKKKKKk', 'KKKKKKk.', '.KKKk...', '........']
// The eye stands out of the patch as a box of its own: Y iris, O its shaded rim, P pupil, W glint.
const EYE = ['YYY', 'WPY', 'OPO']

const coats = {
 down: world(f => {
  const [x, v, w] = lean(f.at), upright = f.side < 4
  const {rim, row, seed} = feather(flank(f) ? w : x, upright ? v : -w, 5, 4)
  const shade = f.side === 5 ? 2 : upright ? (row < -7 ? 1.6 : row < -3 ? .8 : 0) : 0
  return cream(5 - shade - rim - (seed > .86 && !rim && upright ? .6 : 0))
 }),
 // Neck and nape: fine strokes that run down the neck.
 silk: world(f => {
  const [x, y, z] = f.at, across = floor((flank(f) ? z : x) + 90.25), line = floor((y + (across % 2) * 2 + 90.25) / 4)
  return cream(5 - (f.side === 5 ? 2 : 0) - (y < 47 ? .6 : 0) - (hash(across, line) > .72 ? 1 : 0))
 }),
 face: world(f => {
  const [x, y, z] = f.at, row = 66 - round(y), column = floor(z + 16)
  let mark = '.'
  if (flank(f)) mark = z < -16 ? (row === 3 ? 'K' : row === 4 && z > -17.6 ? 'k' : '.') : PATCH[row]?.[column] ?? '.'
  else if (f.side === 1 && abs(x) > 2.4) mark = '.KKKK..'[row] ?? '.'
  if (mark === 'K') return tone('ink', .2)
  if (mark === 'k') return tone('ink', .7)
  return cream(5 - (f.side === 5 ? 2 : 0) - (y < 60.6 ? 1 : 0) - (f.side === 5 && floor(z + .25) % 3 === 0 ? 1 : 0) - (hash(round(z + x), round(y)) > .8 ? 1 : 0))
 }),
 eye: world(f => {
  const [, y, z] = f.at, mark = flank(f) ? EYE[64 - round(y)]?.[floor(z + 15)] : f.side === 1 ? 'YYO'[64 - round(y)] : 'K'
  return {Y: 'ffc928', O: 'e8980c', P: '15111b', W: 'fffbe9'}[mark] ?? tone('ink', .1)
 }),
 // Small scales on the shoulder, longer ones behind them.
 covert: world(f => {
  const [, v, w] = fold(f.at), [x] = f.at
  if (!flank(f)) return cream(5 - (f.side === 5 ? 2 : 0) - feather(f.side > 3 ? x : v, f.side > 3 ? -w : x, 3, 3).rim)
  const {rim, seed} = w < -3 ? feather(w, v, 4, 3) : feather(w, v, 5, 4)
  return cream(5 - rim * 2 - (seed > .8 && !rim ? 1 : 0))
 }),
 // Long white feathers that lie back along the wing with a shaded lower edge and rounded ends.
 second: world(f => {
  const [, v, w] = fold(f.at), line = floor(v + 90.25), n = floor(line / 3), b = line - 3 * n
  if (!flank(f)) return cream(4.6 - (f.side === 5 ? 2 : 0) - (floor(f.at[0] + w + 90.25) % 4 === 0 ? 1 : 0))
  const end = mod(floor(w + 90.25) + n * 4, 11)
  if (b === 0) return cream(end === 0 ? 5 : 3)
  return cream(end === 0 && b === 1 ? 3 : end === 1 ? 4 : 5)
 }),
 // Navy-black flight feathers with a fine lit edge.
 flight: world(f => {
  const [, v, w] = fold(f.at), line = floor(v + 90.25), n = floor(line / 3), b = line - 3 * n
  if (!flank(f)) return floor(w + 90.25) % 5 === 0 ? ramps.navy[1] : ramps.ink[f.side === 4 ? 1 : 0]
  const end = mod(floor(w + 90.25) + n * 5, 13)
  if (b === 2) return ramps.navy[end < 5 ? 3 : 2]
  return end === 0 ? ramps.navy[2] : b ? ramps.navy[0] : ramps.ink[0]
 }),
 beak: world(f => {
  const [x, y, z] = f.at, far = clamp((-18 - z) / 18), streak = hash(floor(z / 3), round(y * 2), round(x)) > .66 ? -.2 : 0
  const k = .62 + lit(f) * 1.4 + streak
  return far > .55 + (hash(round(y * 2), round(x), 3) - .5) * .3 ? tone('bill', k + .1) : tone('orange', k)
 }),
 scute: world(f => {
  const [x, y, z] = f.at
  const ring = mod(round(y), 3) === 0 ? -.24 : mod(round(y), 3) === 1 ? .12 : 0
  return tone('orange', .56 + lit(f) + ring + (f.side === 1 ? .08 : 0) + (hash(round(x), round(y), round(z)) - .5) * .12)
 }),
 toe: f => tone('orange', .6 + lit(f) + (f.side === 4 && f.y % 2 ? -.18 : .06)),
 felt: f => {
  const edge = f.side < 4 && f.y === 0 ? .2 : f.side < 4 && f.y === f.H - 1 ? -.12 : 0
  const rim = f.side === 4 && (f.x === 0 || f.y === 0 || f.x === f.W - 1 || f.y === f.H - 1) ? .2 : 0
  return tone('navy', .46 + lit(f) + edge + rim + (hash(f.x >> 1, f.y, f.side) - .5) * .24)
 },
 brass: f => tone('gold', (f.side === 4 ? .9 : f.side === 5 ? .2 : f.y === 0 ? .85 : f.y === f.H - 1 ? .4 : .62) + (hash(f.x, f.y, 5) - .5) * .24),
 visor: f => tone('ink', f.side === 4 ? (f.x === 1 || f.x === 2 ? 1 : .4) - (f.y === f.H - 1 ? .3 : 0) : f.side === 5 ? (f.x % 3 ? 0 : .2) : .7),
 // The cap band: post red between two brass cords.
 band: f => f.side > 3 ? tone('red', .3 + (f.x % 3 ? 0 : .2)) : f.y === f.H - 1 ? tone('gold', f.x % 2 ? .8 : .55) : tone('red', f.x % 4 ? .7 : .5),
 emblem: f => {
  if (f.side !== 1) return tone('gold', .5 + lit(f) - (f.y % 2 ? .2 : 0))
  const edge = f.x === 0 || f.y === 0 || f.x === f.W - 1 || f.y === f.H - 1
  if (edge) return tone('gold', f.y === 0 || f.x === 0 ? .6 : .3)
  return ['..B', '.BB', 'BB.', 'B..'][f.y - 1]?.[f.x - 1] === 'B' ? tone('bolt', .85) : tone('navy', 0)
 },
 strap: f => {
  const stitch = f.H < 4 && f.x % 3 === 1 && f.y === 0
  return tone('leather', stitch ? .95 : .52 + lit(f) + (f.y ? -.14 : .1) + (hash(f.x, f.y, f.side) - .5) * .16)
 },
 pouch: f => {
  const x = min(f.x, f.W - 1 - f.x), y = min(f.y, f.H - 1 - f.y)
  if (f.side < 4 && f.W > 5 && ((x === 1 && y > 0) || (y === 1 && x > 0)) && (f.x + f.y) % 2) return tone('cream', .6)
  return tone('red', .56 + lit(f) + (f.side < 4 ? .2 * (.5 - f.y / f.H) : 0) + (hash(f.x >> 1, f.y, f.side) - .5) * .24)
 },
 flap: f => {
  if (!flank(f)) return tone('red', .66 + lit(f) + (f.y % 3 ? .1 : -.14))
  if (bolt(f.x - ((f.W - 5) >> 1), f.y)) return tone('bolt', .85)
  if (f.y === f.H - 1 || f.x === 0 || f.x === f.W - 1) return tone('leather', f.y === f.H - 1 ? .35 : .6)
  return tone('red', .7 + (f.y === 0 ? .16 : 0) + (hash(f.x, f.y, 9) - .5) * .22)
 },
 buckle: f => flank(f) && f.x === 1 && f.y === 1 ? tone('ink', .2) : tone('gold', f.y === 0 || f.side === 4 ? .95 : .6 - .12 * f.y),
 letter: f => {
  if (!flank(f)) return tone('cream', .9)
  if (f.y === 0) return f.x % 3 === 0 ? tone('red', .6) : f.x % 3 === 1 ? tone('cream', 1) : tone('navy', .55)
  return tone('cream', f.y === 1 || abs(f.x - f.W / 2 + .5) + 1 > f.y ? 1 : .74)
 },
 // Red knit with cream bands near the ends of the tails.
 scarf: (f, args = []) => {
  const long = f.side > 3 ? f.y : f.x
  if (args[0] === 'band' && (f.side > 3 || flank(f)) && (long === 2 || long === 4)) return tone('cream', .85)
  if (args[0] === 'hem' && f.side < 4 && (f.y === f.H - 2 || f.y === f.H - 4)) return tone('cream', .85)
  const rib = f.x % 2 ? .1 : -.08, course = (f.y + (f.x % 2)) % 3 === 0 ? -.16 : 0
  return tone('red', .64 + lit(f) + rib + course + (hash(f.x, f.y, f.side) - .5) * .1)
 },
 fringe: f => (f.side === 0 || f.side === 2) && f.y % 2 === 0 ? tone('red', f.x % 2 ? .5 : .7) : undefined
}

// ---------------------------------------------------------------- model
const unit = v => v.map(c => c / hypot(...v))
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
// Lays a strap along a list of points. Each stretch gets the outward normal of the surface it lies on.
function lay(box, paint, start, stretches) {
 let from = start
 for (const [to, normal] of stretches) {
  const run = to.map((v, i) => v - from[i]), x = unit(run), dot = normal.reduce((sum, v, i) => sum + v * x[i], 0)
  const z = unit(normal.map((v, i) => dot * x[i] - v)), y = cross(z, x)
  box(paint, ...to.map((v, i) => (v + from[i]) / 2), max(2, round(hypot(...run) + .7)), 2, 1,
   {pitch: atan2(y[2], z[2]) / rad, yaw: asin(clamp(-x[2], -1, 1)) / rad, roll: atan2(x[1], x[0]) / rad})
  from = to
 }
}

function build({bone, box, within}) {
 bone('heart', ...BODY, null)
 within(BODY, {pitch: TILT}, () => {
  box('down', 0, 0, -2, 13, 13, 13)
  box('down', 0, -.5, -10, 11, 11, 4)
  box('down', 0, 0, -13, 8, 8, 3)
  box('down', 0, 1, 7, 12, 10, 7)
  box('down', 0, 1, 12.5, 9, 8, 6)
  box('down', 0, -7, -2, 10, 3, 12)
  box('down', 0, 7, -1, 9, 2, 14)
  // The strap runs from the bag across the breast, over the right shoulder and the back, and under the left wing.
  lay(box, 'strap', [8, -7.6, -11.3], [
   [[5.9, -5.2, -12.4], [.8, -.2, -.6]], [[3.6, -3.7, -14.7], [.6, 0, -.8]], [[-3.6, -.8, -14.7], [0, 0, -1]],
   [[-5.8, 2.6, -12], [-.7, 0, -.7]], [[-5.5, 6.4, -9], [-.8, .3, -.5]], [[-3.6, 8.1, -5.5], [-.3, 1, 0]],
   [[4, 8.1, 1.5], [0, 1, 0]], [[6.8, 5.6, 2.5], [.7, .7, 0]], [[7, -3, -3.4], [1, 0, 0]], [[8.2, -5.9, -4.9], [1, 0, 0]]
  ])
  bone('tail', 0, 2, 15)
  box('down', 0, 2, 17, 7, 3, 6)
  for (const a of [-13, 0, 13]) within([0, 2, 17], {yaw: a, pitch: -2}, () => box('second', 0, a ? -.4 : .4, 5, 3, 1, a ? 7 : 9))
 })

 for (const s of sides) within(BODY, {pitch: TILT}, () => within([s * 8, 1, 1], {yaw: -s * 4, roll: s * 4}, () => {
  bone('wing_' + side(s), 0, 3, -8)
  box('down', -s * 1.6, 2.6, -6.5, 3, 5, 5)
  box('covert', s * .7, .5, -1, 2, 10, 14)
  box('covert', s * .35, .8, -9, 2, 7, 3)
  bone('quill_' + side(s), 0, 2, -3, 'wing_' + side(s))
  box('second', 0, 1.1, 9.5, 2, 7, 12)
  box('second', -s * .35, 1.7, 17, 2, 5, 5)
  bone('tip_' + side(s), 0, -1, 1, 'quill_' + side(s))
  box('flight', -s * .3, -4.4, 8.5, 2, 5, 15)
  box('flight', -s * .6, -3.6, 20, 2, 4, 12)
  box('flight', -s * .9, -2.8, 28.5, 2, 3, 8)
  box('flight', -s * .9, -2, 34, 1, 2, 5)
 }))

 bone('bag', 8.6, 31.5, -7)
 box('pouch', 9.4, 26.5, -7, 4, 8, 10)
 box('leather', 9.3, 22.6, -7, 5, 1, 11)
 box('flap', 9.6, 30.7, -7, 5, 1, 11)
 box('flap', 11.95, 28.2, -7, 1, 6, 9)
 box('buckle', 12.5, 24.9, -7, 1, 3, 3)
 box('letter', 8.1, 30.4, -8.7, 1, 5, 6, {pitch: 9})
 for (const z of [-11, -3.4]) box('brass', 8.6, 31.8, z, 2, 2, 1)

 let parent = 'heart'
 NECK.forEach(([pitch, length, w, d], i) => {
  const [y, z] = NODES[i], [y1, z1] = NODES[i + 1]
  if (JOINTS[i]) {
   bone(JOINTS[i], 0, y, z, parent)
   parent = JOINTS[i]
  }
  box('silk', 0, (y + y1) / 2, (z + z1) / 2, w, round(length + 2.6), d, {pitch})
  if (i !== 1) return
  // The scarf sits on the second piece, so the neck above it is free to bend.
  within([0, y + 1.2, z - .8], {pitch: -30}, () => {
   box('scarf', 0, -.3, 0, 10, 3, 11)
   box('scarf', 0, 2.1, .2, 9, 2, 9)
   box('scarf', -3, -.6, -5.8, 4, 4, 2)
  })
  // Both tails hang from the knot down the breast.
  bone('scarf_a', -3.2, 42, -14, 'neck_0')
  box('scarf', -3.2, 39.4, -14.2, 4, 6, 1, {roll: -4})
  bone('scarf_b', -3.4, 36.8, -14.2, 'scarf_a')
  box('scarf:hem', -3.6, 33.6, -14.5, 5, 7, 1, {roll: -4})
  for (const x of [-5.6, -3.9, -2.2]) box('scarf', x, 29.7, -14.2, 1, 1, 1, {roll: -4})
  bone('scarf_c', -1.4, 41.6, -14.2, 'neck_0')
  within([-1.4, 41.6, -14.2], {roll: 13}, () => box('scarf:hem', .6, -3.8, .5, 4, 7, 1))
 })

 bone('head', 0, ...HEAD, parent)
 box('face', 0, 63, -12, 7, 7, 8)
 box('silk', 0, 62.6, -7.4, 5, 5, 3)
 box('face', 0, 62, -17, 5, 5, 3)
 for (const s of sides) box('eye', s * 3.5, 63, -13.5, 1, 3, 3)
 within([0, 62, -18], {pitch: -4}, () => {
  box('beak', 0, 1, -2.5, 4, 2, 7)
  box('beak', 0, .7, -8.5, 3, 2, 7)
  box('beak', 0, .9, -14.5, 2, 1, 6)
  box('beak', 0, .6, -19, 1, 1, 4)
  bone('bill', 0, -.4, .5, 'head')
  box('beak', 0, -.5, -2, 3, 1, 5)
  box('beak', 0, -.2, -7.9, 2, 1, 7)
  box('beak', 0, -.05, -13.95, 1, 1, 5)
 })
 bone('cap', 0, 65.5, -12, 'head')
 within([.4, 65.4, -11.9], {roll: -9, pitch: 5}, () => {
  box('band', 0, 1, 0, 8, 2, 9)
  box('felt', 0, 2.9, .2, 10, 2, 11)
  box('felt', 0, 4.2, .9, 8, 1, 8)
  box('emblem', 0, 3, -5.6, 5, 6, 1)
  box('visor', 0, .2, -6.2, 8, 1, 4, {pitch: -16})
 })

 for (const s of sides) {
  const x = s * 4
  bone('leg_' + side(s), x, 29, 4)
  within([x, 29, 4], {pitch: -12.5}, () => {
   box('down', 0, -2, 0, 5, 8, 6)
   box('down', 0, -6.8, 0, 4, 3, 4)
   box('scute', 0, -10.8, 0, 2, 7, 2)
  })
  bone('shin_' + side(s), x, 15.5, 7, 'leg_' + side(s))
  within([x, 15.5, 7], {pitch: 14}, () => {
   box('scute', 0, 0, .2, 3, 3, 3)
   box('scute', 0, -7.5, 0, 2, 13, 2)
   if (s < 0) box('brass', 0, -5, 0, 3, 2, 3)
  })
  bone('foot_' + side(s), x, 1.5, 3.5, 'shin_' + side(s))
  box('scute', x, 1.2, 3.2, 3, 2, 3)
  box('toe', x, .5, 6, 1, 1, 4)
  bone('toes_' + side(s), x, 1, 1.8, 'foot_' + side(s))
  for (const a of [-30, -4, 20]) within([x, .5, 2.6], {yaw: a * s}, () => {
   box('toe', 0, 0, -3, 2, 1, 6)
   box('ink', 0, 0, -6.6, 1, 1, 2)
  })
 }
}

// ---------------------------------------------------------------- motion
const legs = biped({bend: -1})
const gait = {reach: 18, duty: .6, lift: 9, peel: 24, curl: 34, toe: 12}
const STRIDE = 1.8
const NAPE = ['neck_0', 'neck_1', 'neck_2', 'neck_3', 'head']

// Moves the head by dy and dz while it keeps its angle: the lower and the upper half of the neck share the way.
const LOW = [NODES[3][0] - NODES[0][0], NODES[3][1] - NODES[0][1]], HIGH = [HEAD[0] - NODES[3][0], HEAD[1] - NODES[3][1]]
const [LOW_LENGTH, HIGH_LENGTH] = [LOW, HIGH].map(v => hypot(...v))
function crane(p, dy, dz, pitch = 0, yaw = 0, roll = 0) {
 let y = LOW[0] + HIGH[0] + dy, z = LOW[1] + HIGH[1] + dz
 const far = min(1, .998 * (LOW_LENGTH + HIGH_LENGTH) / hypot(y, z))
 y *= far
 z *= far
 const span = hypot(y, z), fold = acos(clamp((LOW_LENGTH ** 2 + span ** 2 - HIGH_LENGTH ** 2) / (2 * LOW_LENGTH * span), -1, 1))
 const low = atan2(z, y) - fold, high = atan2(z - LOW_LENGTH * sin(low), y - LOW_LENGTH * cos(low))
 const a = (low - atan2(LOW[1], LOW[0])) / rad, b = (high - atan2(HIGH[1], HIGH[0])) / rad
 p.turn('neck_0', a)
 p.turn('neck_2', b - a, yaw * .3)
 p.turn('head', pitch - b, yaw * .7, roll)
}
// Opens the wings: they swing out and up from the shoulder while the feathers fan.
function open(p, k, shake = 0) {
 for (const s of sides) {
  p.turn('wing_' + side(s), -10 * k, s * (58 * k + shake * 3), s * (40 * k + shake * 6))
  p.turn('quill_' + side(s), 12 * k)
  p.turn('tip_' + side(s), 10 * k)
 }
}

const stork = {
 clips: [
  {key: 'idle', length: 5.2, loop: true}, {key: 'walk', length: STRIDE, loop: true, ...paced(STRIDE, gait)},
  {key: 'clatter', length: 2.8, gesture: true, step: .05}, hit(), death(2.6)
 ],
 trail: {
  scarf_a: {hz: 1.3, fade: .45, limit: [24, 3, 12], death: {limit: [80, 4, 40]}}, scarf_b: {hz: 1.7, fade: .4, limit: [26, 4, 12], death: {limit: [80, 4, 40]}},
  scarf_c: {hz: 1.6, fade: .4, limit: [20, 3, 8], hit: {limit: [6, 2, 3]}, death: {limit: [80, 4, 40]}},
  bag: {hz: 1.4, fade: .4, limit: 12}, tail: {hz: 2.4, fade: .3, limit: 10}
 },
 // Breathes, looks to the right, checks the satchel, then shakes the wings back into place.
 idle(p, u) {
  const air = swell(u, 2), look = hold(u, .1, .15, .3, .36), check = hold(u, .38, .45, .56, .63)
  const ruffle = hold(u, .68, .72, .8, .88), shake = ruffle * swing(u, 0, 25)
  p.move('heart', 0, -.4 * air - .5 * ruffle)
  p.turn('heart', .8 * air + 2 * ruffle, 0, .8 * shake)
  crane(p, .3 * air - 1.6 * check - 1.4 * ruffle, .4 * air + 1.2 * ruffle, 3 * look - 16 * check - 3 * ruffle, 34 * look - 46 * check, -5 * look + 4 * check + 3 * shake)
  open(p, .02 * air + .16 * ruffle, shake * .6)
  p.turn('tail', -3 * air, 7 * shake)
  p.turn('bill', -3 * check)
  stand(p, legs)
 },
 // The feet carry the body over the ground at an even pace. The head stays behind on its spot in the world, then
 // darts ahead, once for each step.
 walk(p, u) {
  const bob = -1.2 - .5 * cos(4 * PI * (u - .07)), over = swing(u, .05), turn = 2.5 * cos(2 * PI * u)
  p.move('heart', .8 * over, bob)
  p.turn('heart', -1 + .8 * swing(u, .1, 2), turn, -1.4 * over)
  const beat = mod(2 * u + .32, 1), still = .54, pace = gait.reach / gait.duty / 2
  const front = -3.1, back = front + pace * still
  const dz = beat < still ? front + pace * beat : back + (front - back) * smooth((beat - still) / (1 - still))
  crane(p, -.5 - bob - .8, dz, 1, -turn, 1.4 * over)
  open(p, .02 + .015 * swing(u, .1, 2))
  p.turn('tail', 2 * swing(u, .2, 2), 4 * swing(u, .1))
  walk(p, u, legs, gait)
  // The toes fold as the foot swings and spread again before it lands.
  for (const {s, at} of legs) p.turn('toes_' + side(s), -46 * hold((mod(u - at) - gait.duty) / (1 - gait.duty), .04, .34, .52, .86))
 },
 // Bows, throws the head over the back and rattles the bill at the sky with half-open wings.
 clatter(p, u) {
  const bow = hold(u, 0, .1, .11, .22) + .5 * hold(u, .84, .92, .93, 1), k = hold(u, .1, .27, .72, .92), clap = hold(u, .24, .29, .68, .73)
  const beat = .5 - .5 * cos(2 * PI * 14 * u)
  p.move('heart', 0, -1.2 * bow - .4 * k)
  p.turn('heart', -4 * bow + 6 * k)
  crane(p, -2.2 * bow, -1.4 * bow, -10 * bow)
  const back = [8, 22, 25, 18, 30]
  NAPE.forEach((name, i) => p.turn(name, back[i] * k + (i === 4 ? 2.5 * clap * beat : 0)))
  p.turn('bill', -21 * clap * beat)
  open(p, .9 * k + .05 * clap * swing(u, 0, 7) + .05 * bow)
  p.turn('tail', -10 * k)
  stand(p, legs)
 },
 hit(p, u) {
  const k = sin(PI * clamp(u) ** .55)
  p.move('heart', 0, -.7 * k, 1.5 * k)
  p.turn('heart', 7 * k, 0, 2 * k)
  crane(p, -1.2 * k, 3.6 * k, 10 * k, 8 * k, -6 * k)
  p.turn('bill', -15 * k)
  open(p, .28 * k)
  stand(p, legs)
 },
 // The legs fold under it, the breast meets the floor, and the neck follows and lies down in front.
 death(p, u) {
  const gasp = hold(u, 0, .08, .12, .26), drop = clamp((u - .1) / .3) ** 2
  const bounce = .1 * sin(PI * clamp((u - .4) / .14)), slump = clamp((u - .26) / .32) ** 2
  const thud = 5 * sin(PI * clamp((u - .58) / .12)), rest = smooth((u - .4) / .4)
  p.turn('heart', 5 * gasp - 28 * drop)
  p.land(drop - bounce, /^heart$/)
  crane(p, .4 * gasp * (1 - slump), 1.5 * gasp * (1 - slump), 14 * gasp * (1 - slump))
  p.move('neck_0', 0, 1 * slump, -2.5 * slump)
  if (slump > 0) {
   const lie = [[-62, -6], [-108, -14], [-120, -22], [-106, -28], [-6, -36]]
   NAPE.forEach((name, i) => level(p, name, lie[i][0] * slump + (i < 4 ? thud : 0), lie[i][1] * slump, i === 4 ? 10 * slump : 0))
   level(p, 'scarf_a', 74 * slump, 52 * slump)
   level(p, 'scarf_c', 74 * slump, 78 * slump)
  }
  p.turn('bill', -12 * gasp - 5 * rest)
  open(p, .3 * hold(u, .1, .36, .42, .8))
  for (const s of sides) p.turn('wing_' + side(s), 8 * rest, s * 10 * rest, s * 16 * rest)
  p.turn('tail', 10 * rest)
  level(p, 'bag', 0, 0, 80 * smooth((u - .22) / .24))
  for (const leg of legs) place(p, leg.chain, {x: leg.s * 1.5 * drop, z: 2 * drop, bend: leg.bend})
 }
}

export default {
 id: 'courier_stork',
 story: 'A stork walks the morning route with a red satchel. It claps its bill at every door and never leaves before the answer.',
 role: 'Creature', health: 24, collision: {width: 1, height: 3.4}, yaw: .84, pitch: .16,
 egg: ['#ece0cb', '#29596f'], build, coats, motion: stork
}
