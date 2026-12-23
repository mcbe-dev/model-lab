import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps} from '../tones.mjs'
import {splayed, walk, stand, paced} from '../gait.mjs'
import {wave, smooth, hold, strike, range, knots, hit, death} from '../curves.mjs'

const {abs, min, max, sin, cos, atan2, hypot, floor, round, sqrt, PI} = Math
const radians = degrees => degrees * PI / 180
// WORKAROUND: `turnTo` in the shared gait.mjs calls `cos`, which that file never takes from Math. Splayed legs need it.
// Delete this line once gait.mjs line 8 lists cos.

// ---- Tones: every ramp sorted from dark to light. `fine` blends it into nine even steps.
const channels = hex => [0, 2, 4].map(i => parseInt(String(hex).replace('#', '').slice(i, i + 2), 16))
const light = hex => channels(hex).reduce((sum, v, i) => sum + v * [.3, .59, .11][i], 0)
const sorted = ramp => [...Object.values(ramp)].sort((a, b) => light(a) - light(b))
const mark = String(sorted(ramps.red)[0]).startsWith('#') ? '#' : ''
const hex = rgb => mark + rgb.map(v => round(v).toString(16).padStart(2, '0')).join('')
const fine = ramp => range(9).map(i => {
 const at = i / 8 * (ramp.length - 1), low = floor(at), high = min(ramp.length - 1, low + 1)
 const a = channels(ramp[low]), b = channels(ramp[high])
 return hex(a.map((v, j) => v + (b[j] - v) * (at - low)))
})
const red = fine(sorted(ramps.red)), navy = fine(sorted(ramps.navy)), gold = fine(sorted(ramps.gold))
const ink = fine(sorted(ramps.ink)), leather = fine(sorted(ramps.leather))
const iron = fine(['#1b1a24', '#2b2b38', '#414452', '#5f6474', '#858b9a', '#b4bac4'])
const copper = fine(['#3f1a12', '#6f2f1d', '#a24a2a', '#cc6c3c', '#ea9760', '#ffc99c'])
const amber = fine(['#7a390c', '#b05e12', '#dc8a1c', '#f4b035', '#ffd567', '#fff0b0'])
const shine = name => sorted(ramps[name])
const pick = (ramp, v) => ramp[max(0, min(ramp.length - 1, round(v * (ramp.length - 1))))]
const grain = (a, b, c = 0) => {
 const n = sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453
 return n - floor(n)
}

// ---- Materials
function brassy(f) {
 const {side: face, x, y, W, H} = f, n = (grain(x, y, face) - .5) * .12
 if (face === 5) return pick(gold, .16 + n)
 if (face === 4) return pick(gold, (x === 0 || y === 0 || x === W - 1 || y === H - 1 ? .92 : .72) + n)
 if (y === 0) return pick(gold, .95)
 if (y === H - 1 && H > 2) return pick(gold, .22)
 return pick(gold, .66 - .26 * y / H + n + (x === 0 ? .1 : x === W - 1 ? -.14 : 0))
}
const bolt = [
 '...ooooo.',
 '..oyyyyo.',
 '..oyyyo..',
 '.oyyyo...',
 '.oyyyoooo',
 'oyyyyyyyo',
 'ooooyyyo.',
 '...oyyo..',
 '..oyyo...',
 '..oyo....',
 '.oyo.....',
 '.oo......'
]
// The height of a point of the middle shell section, measured along its unrolled surface.
const unrolled = (ax, y) => ax > 14.1 ? y : y < 26.9 ? 22.05 + hypot(14.38 - ax, y - 22.05) : 28.05 + hypot(10.94 - ax, y - 26.96)
const grooves = [14, 31, 48, 66], studs = [22.5, 39.5, 57]

const enamel = Object.assign((f, [middle = 0] = []) => {
 const [x, y, z] = f.at, ax = abs(x), face = f.side, end = face === 1 || face === 3
 const speck = grain(round(z * 2), round(y * 2), round(ax * 2)), patch = grain(floor(z / 3), floor((ax + 30 - y) / 3))
 if (face === 5 || (+middle && !end && ax < +middle && face !== 4)) {
  const rib = floor(z + 40) % 4 === 0
  return pick(leather, (rib ? .5 : .24) + .1 * (speck - .5))
 }
 if (+middle && y < 16.7) return pick(gold, y < 15.8 ? .3 : .78 + .14 * (speck - .5))
 const angle = atan2(ax, y - 14) * 180 / PI, r = hypot(ax, y - 14), off = to => radians(angle - to) * r
 if (!end && z > 3 && z < 12) {
  const cell = bolt[floor(31.4 - unrolled(ax, y))]?.[floor(z - 3)]
  if (cell === 'o') return pick(ink, .08)
  if (cell === 'y') return pick(shine('bolt'), .62 + .3 * speck)
 }
 const rim = face === 4 ? f.y === 0 || f.y === f.H - 1 : f.x === 0 || f.x === f.W - 1
 if (!end) for (const at of [-1.5, 20]) if (abs(z - at) <= .5) for (const to of studs) {
  if (abs(off(to)) < .5) return pick(gold, .9)
  if (abs(off(to) - 1) < .5) return pick(red, .12)
 }
 let v = .62 - .34 * angle / 90 + .1 * (patch - .5) + .07 * (speck - .5)
 if (end) return pick(red, v - .1 + (f.y === 0 ? .2 : f.y === 1 ? -.16 : 0) + .1 * (patch - .5))
 for (const to of grooves) {
  if (abs(off(to)) < .5) return pick(red, .12 + .06 * speck)
  if (abs(off(to) - 1) < .5) v += .1
 }
 if (angle > 17.5 && angle < 26 && grain(floor(z / 2), 7) > .14) v = .92 - .1 * patch
 if (rim) {
  if (speck > .955) return pick(iron, .72)
  v += .14
 }
 return pick(red, v)
}, {world: true})

const armor = Object.assign(f => {
 const [x, y, z] = f.at, ax = abs(x), face = f.side
 const speck = grain(round(z * 2), round(y * 2), round(ax * 2)), patch = grain(floor(z / 3), floor((ax + 30 - y) / 3), 3)
 const angle = atan2(ax, y - 12) * 180 / PI, r = hypot(ax, y - 12), off = to => radians(angle - to) * r
 let v = .6 - .36 * angle / 90 + .12 * (patch - .5) + .08 * (speck - .5)
 if (face === 5) return pick(navy, .1 + .1 * speck)
 if (face === 1 || face === 3) return pick(navy, v - .12 + (f.y === 0 ? .2 : 0))
 for (const at of [-8.5, -13.5]) if (abs(z - at) <= .5) for (const to of [35, 58, 80]) {
  if (abs(off(to)) < .5) return pick(gold, .88)
  if (abs(off(to) - 1) < .5) return pick(navy, .05)
 }
 if (angle > 20 && angle < 27) v += .22
 if (abs(off(48)) < .5) return pick(navy, .08)
 const rim = face === 4 ? f.y === 0 || f.y === f.H - 1 : f.x === 0 || f.x === f.W - 1
 if (rim) v += speck > .8 ? .4 : .18
 return pick(navy, v)
}, {world: true})

const belly = Object.assign(f => {
 const [x, y, z] = f.at, speck = grain(round(z), round(y * 2), round(x)), seam = f.side === 1 || f.side === 3 ? floor(y + 60) % 4 : (z + 60) % 5
 if (seam < 1) return pick(ink, .04)
 return pick(ink, (f.side === 5 ? .3 : .42) + (seam < 2 ? .24 : 0) + .14 * (speck - .5) - .012 * abs(x))
}, {world: true})

const winding = Object.assign(f => {
 const [x, y, z] = f.at, r = hypot(x, y - 18), up = (y - 18) / 7, n = .1 * (grain(round(x * 2), round(y * 2), round(z)) - .5)
 if (f.side === 1 || f.side === 3) {
  if (r < 3.6) return pick(iron, .6 - .1 * r / 3 + n)
  return pick(copper, (floor(r) % 2 ? .62 : .3) + .14 * up + n)
 }
 const strand = floor(z + 40) % 2
 return pick(copper, (strand ? .7 : .34) + .24 * up + n)
}, {world: true})

const pole = Object.assign(f => {
 const r = hypot(f.at[0], f.at[1] - 18)
 return r > 3.8 ? pick(shine('bolt'), .6 + .4 * grain(f.x, f.y)) : pick(iron, .75 - .1 * (f.y % 2))
}, {world: true})

const wingskin = Object.assign(f => {
 const [x, y, z] = f.at, across = (abs(x) - 5.1) / .766 - 4, t = (z - 1) / 20
 const half = 4.2 * sqrt(max(0, 1 - ((t - .45) / .57) ** 2))
 if (abs(across) > half) return undefined
 if (abs(across) > half - 1 || across < -3) return pick(amber, .1)
 const vein = abs(across - 4 * t + 1) < .5 || abs(across + 3 * t - 1) < .5 || floor(z) % 6 === 0
 return pick(amber, vein ? .3 : .68 + .22 * grain(floor(z / 2), floor(across / 2)))
}, {world: true})

// Inner to outer column: a slanted brow and, clear of it, a round pupil with one glint.
const lids = ['kkkkko', 'kggggg', 'ggwkkg', 'ggkkkg', 'ggkkkg', 'oggggo']
const housing = Object.assign(f => {
 if (f.side !== 1) return brassy(f)
 const column = round((abs(f.at[0]) - 7.6) / .9135 + 3.5), cell = lids[f.y - 1]?.[column - 1]
 if (!cell) return (column <= 0 || column >= 7) && (f.y === 0 || f.y === 7) ? pick(gold, .1) : pick(gold, f.y === 0 ? .96 : f.y === 7 ? .26 : column <= 0 ? .4 : .62)
 return cell === 'k' ? pick(ink, .02) : pick(shine('glow'), {o: 0, g: .5, w: 1, h: .8}[cell])
}, {world: true})

const zigzag = ['....yy.', '...yy..', '..yy...', '..yyyy.', '....yy.', '...yy..', '..yyyy.', '....yy.', '...yy..', '...y...']
const coats = {
 enamel, armor, belly, winding, pole, wingskin, housing,
 brass: brassy,
 // Knee caps carry a dark bolt on both flanks and a bright ridge on top.
 knee(f) {
  const {side: face, x, y, W, H} = f, cx = abs(x - (W - 1) / 2), cy = abs(y - (H - 1) / 2)
  if (face === 5) return brassy(f)
  if (cx < 1.1 && cy < 1.1) return pick(face === 4 ? gold : iron, face === 4 ? 1 : cx + cy < 1 ? .8 : .2)
  if (x === 0 || y === 0) return pick(gold, .94)
  if (x === W - 1 || y === H - 1) return pick(gold, .26)
  return brassy(f)
 },
 // Light of the dynamo behind dark slats.
 vent(f) {
  const slat = (f.side === 0 || f.side === 2 ? f.x : f.side > 3 ? f.y : 0) % 4 === 0
  if (f.side === 4 || f.side === 5 || slat) return pick(iron, slat ? .12 : .3 + .2 * grain(f.x, f.y))
  return pick(shine('glow'), f.y === 0 ? .9 : f.y === f.H - 1 ? .2 : .6 + .3 * grain(f.x, f.y))
 },
 lamp(f) {
  if (f.side !== 3) return brassy(f)
  const edge = f.x === 0 || f.x === f.W - 1 || f.y === 0 || f.y === f.H - 1
  return edge ? pick(gold, f.y === 0 ? .96 : f.y === f.H - 1 ? .24 : .6) : pick(shine('glow'), f.y === 1 && f.x < f.W / 2 ? 1 : .35 + .4 * grain(f.x, f.y))
 },
 horn(f) {
  const {side: face, x, y, W, H} = f, n = .1 * (grain(x, y, face) - .5)
  if (face === 5) return pick(gold, y % 3 === 0 ? .06 : y % 3 === 1 ? .46 : .3)
  if (face === 4) return pick(gold, (x === 0 || x === W - 1 ? 1 : .8) + n)
  if (face === 1 || face === 3) return pick(gold, .6 + n + (y === 0 ? .3 : 0))
  if (y === 0) return pick(gold, 1)
  if (y >= H - 2) return pick(gold, x % 3 === 0 ? .06 : .34 - .1 * (y === H - 1))
  return pick(gold, .74 - .3 * y / H + n)
 },
 iron(f) {
  const edge = f.x === 0 || f.y === 0 ? .24 : f.x === f.W - 1 || f.y === f.H - 1 ? -.16 : 0
  return pick(iron, (f.side === 4 ? .5 : f.side === 5 ? .15 : .38) + edge + .14 * (grain(f.x, f.y, f.side) - .5))
 },
 chitin(f) {
  const {side: face, x, y, H} = f, n = .12 * (grain(x, y, face) - .5)
  if (face === 5) return pick(navy, .1 + n)
  if (face === 4) return pick(navy, (y === floor(H / 2) ? .82 : .58) + n)
  if (y === 0) return pick(navy, .76)
  if (y === H - 1) return pick(navy, x % 3 === 0 ? .4 : .06)
  return pick(navy, .52 - .3 * y / H + n)
 },
 shin(f) {
  const {side: face, x, y, W, H} = f, n = .12 * (grain(x, y, face) - .5)
  if (face === 4 || face === 5) return pick(navy, (face === 4 ? .6 : .16) + 1.6 * n)
  if (x === 0) return pick(navy, y % 3 === 2 ? .3 : .78)
  if (x === W - 1) return pick(navy, y % 3 === 2 ? .02 : .2)
  return pick(navy, .52 - .22 * y / H + n)
 },
 claw(f) {
  return pick(ink, (f.side === 4 ? .5 : f.side === 5 ? .1 : f.y === 0 ? .56 : .16) + .14 * (grain(f.x, f.y, f.side) - .5))
 },
 helmet(f) {
  const {side: face, x, y, W, H} = f, n = .12 * (grain(floor(x / 2), floor(y / 2), face) - .5) + .06 * (grain(x, y, face) - .5)
  const corner = (x === 1 || x === W - 2) && (y === 1 || y === H - 2)
  if (face === 5) return pick(navy, .08 + n)
  if (corner && H > 4) return pick(gold, .85)
  if (x === 0 || x === W - 1 || y === 0) return pick(navy, face === 4 ? .84 : .7)
  if (y === H - 1) return pick(navy, .08)
  return pick(navy, (face === 4 ? .6 : .5 - .24 * y / H) + n)
 },
 club(f) {
  const along = f.side === 4 || f.side === 5 ? f.y : f.x
  return pick(copper, f.side === 1 ? .85 : along % 2 ? .3 : (f.side === 5 ? .4 : .78))
 },
 keywing(f) {
  const {side: face, x, y, W, H} = f
  if (face !== 1 && face !== 3) return brassy(f)
  if (x > 1 && x < W - 2 && y > 1 && y < H - 2) return pick(ink, y === 2 ? 0 : .1)
  return pick(gold, x === 0 || y === 0 ? .96 : x === W - 1 || y === H - 1 ? .3 : .66)
 },
 gauge(f) {
  const {side: face, x, y, W, H} = f
  if (face !== 4) return brassy(f)
  if (x > 0 && x < W - 1 && y > 0 && y < H - 1) return pick(shine('glow'), x === y ? 1 : .45 + .2 * grain(x, y))
  return pick(gold, (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? .3 : .94)
 },
 spark(f) {
  return zigzag[f.y]?.[f.x] === 'y' ? pick(shine('bolt'), .6 + .4 * grain(f.x, f.y)) : undefined
 }
}

// ---- Model
function build({bone, box, within}) {
 // A plate whose outer face starts at a point and runs down a slope. Neighbours meet edge to edge.
 function slope(paint, s, [x, y], angle, length, z, d, t) {
  const c = cos(radians(angle)), n = sin(radians(angle))
  box(paint, s * (x + c * length / 2 - n * t / 2), y - n * length / 2 - c * t / 2, z, length, t, d, {roll: -s * angle})
  return [x + c * length, y - n * length]
 }

 bone('heart', 0, 13, 4, null)
 box('belly', 0, 10.5, 9.5, 22, 5, 27)
 box('belly', 0, 7.5, 8, 16, 3, 22)
 box('belly', 0, 9.5, -9, 20, 7, 12)
 box('belly', 0, 11.5, 23.5, 14, 4, 4)
 box('brass', 0, 17.5, 25.5, 4, 8, 4)
 // The dynamo: a cradle, two copper windings and the gap where the rotor turns.
 for (const z of [3, 17]) box('iron', 0, 13.8, z, 18, 4, 8)
 box('iron', 0, 18.4, -2.6, 18, 10, 2)
 for (const s of sides) box('brass', s * 8.8, 24.6, -2.4, 3, 4, 3)
 for (const z of [4.5, 15.5]) for (const i of range(4)) box('winding', 0, 18, z, 14, 6, 6, {roll: 45 * i})
 box('iron', 0, 18.4, 19.6, 12, 9, 2)
 bone('rotor', 0, 18, 10)
 box('glow', 0, 18, 10, 6, 6, 5)
 box('pole', 0, 18, 10, 10, 3, 3)
 box('pole', 0, 18, 10, 3, 10, 3)
 bone('pulse', 0, 22, 10)
 box('glow', 0, 24.8, 4.5, 2, 2, 5)
 box('glow', 0, 24.8, 15.5, 2, 2, 5)
 bone('vents', 0, 14.2, 11)
 for (const s of sides) box('vent', s * 10.8, 14.2, 11, 2, 2, 19)
 bone('lamp', 0, 11.5, 25)
 box('lamp', 0, 11.6, 26, 8, 5, 3)
 for (const i of range(4)) {
  bone('fx_spark_' + i, [-3, 3][i % 2], 17, [5, 5, 15, 15][i])
  box('spark', [-3, 3][i % 2], 17, [5, 5, 15, 15][i], 0, 10, 7)
 }

 for (const s of sides) {
  bone('wing_' + side(s), s * 5.5, 23, 1.5)
  box('wingskin', s * 8.2, 21.2, 11, 0, 8, 20, {roll: s * 50})
  box('brass', s * 5.5, 22.3, 1.5, 3, 3, 3)
  bone('shell_' + side(s), s * 9, 26, -2.5)
  for (const [y, top, upper, lower, drop, z, d, seam, long] of [[28, 5, 5, 5, 6, 0, 6, -.5, 5], [29.5, 5, 6, 6, 7, 8.5, 13, 8.5, 13], [27.5, 5, 5, 5, 6, 17.5, 8, 18, 6], [25, 4, 5, 4, 5, 23, 5, 23.5, 5]]) {
   box('enamel', s * (.5 + top / 2), y - 1.5, z, top, 3, d)
   const edge = slope('enamel', s, slope('enamel', s, [.5 + top, y], 25, upper, z, d, 3), 55, lower, z, d, 3)
   box('enamel:' + (edge[0] - 1.5).toFixed(1), s * (edge[0] - 1.5), edge[1] - drop / 2, z, 3, drop, d)
   box('brass', s * .5, y - .9, seam, 1, 3, long)
  }
  box('enamel', s * 5.8, 18.6, 25.4, 7, 7, 3)
 }

 bone('key', 0, 17.5, 27.5)
 box('brass', 0, 17.5, 29, 3, 3, 4)
 box('brass', 0, 17.5, 31, 4, 4, 3)
 for (const s of sides) box('keywing', s * 5, 17.5, 31, 7, 8, 2)

 bone('thorax', 0, 15, -4)
 box('armor', 0, 25, -7.5, 10, 4, 6)
 box('armor', 0, 17.3, -7.5, 25, 7, 6)
 box('armor', 0, 23, -12.5, 10, 3, 6)
 box('armor', 0, 16, -12.5, 20, 7, 6)
 box('brass', 0, 26.8, -4.5, 11, 2, 2)
 box('brass', 0, 17, -4.5, 26, 9, 2)
 box('gauge', 0, 27.4, -8, 6, 2, 5)
 for (const s of sides) {
  slope('armor', s, slope('armor', s, [5, 27], 25, 5, -7.5, 6, 4), 55, 5, -7.5, 6, 4)
  slope('armor', s, [5, 24.5], 45, 7, -12.5, 6, 3)
  slope('brass', s, slope('brass', s, [5.5, 27.8], 25, 5, -4.5, 2, 2), 55, 5, -4.5, 2, 2)
 }

 bone('head', 0, 15.5, -14, 'thorax')
 box('leather', 0, 15, -15.5, 11, 8, 4)
 box('helmet', 0, 15, -19.5, 14, 9, 8)
 box('helmet', 0, 20.2, -19.3, 10, 2, 7)
 box('leather', 0, 15.5, -19, 15, 3, 5)
 box('ink', 0, 11, -24, 7, 3, 3)
 box('brass', 0, 16, -23.8, 7, 9, 3)
 for (const s of sides) within([s * 6.8, 16, -23], {yaw: -s * 24}, () => box('housing', 0, 0, 0, 8, 8, 4))
 // The horn follows its lower edge, so the segments close without gaps.
 let y = 12.5, z = -23
 for (const [pitch, length, w, h] of [[12, 9, 6, 7], [30, 8, 5, 6], [50, 7, 4, 5], [68, 6, 3, 4]]) {
  within([0, y, z], {pitch}, () => box('horn', 0, h / 2, -length / 2, w, h, length))
  y += length * sin(radians(pitch))
  z -= length * cos(radians(pitch))
 }
 within([0, y, z], {pitch: 70}, () => {
  for (const s of sides) within([s * .6, 2, 1], {yaw: -s * 36}, () => {
   box('horn', 0, 0, -3, 3, 3, 7)
   within([0, 0, -6], {yaw: s * 24, pitch: 12}, () => box('horn', 0, 0, -2, 2, 2, 5))
  })
 })
 for (const s of sides) {
  bone('jaw_' + side(s), s * 4.5, 10.5, -22, 'head')
  box('chitin', s * 4.5, 10.3, -24.5, 3, 3, 5)
  within([s * 4.3, 10.3, -26.5], {yaw: s * 26}, () => box('claw', 0, 0, -1.5, 2, 2, 4))
  within([s * 5.6, 20, -18], {yaw: -s * 58, pitch: 58}, () => {
   bone('feeler_' + side(s), 0, 0, 0, 'head')
   box('chitin', 0, 0, -4, 2, 2, 9)
   within([0, 0, -8], {pitch: -46, yaw: s * 22}, () => {
    bone('paddle_' + side(s), 0, 0, 0, 'feeler_' + side(s))
    box('chitin', 0, 0, -3, 2, 2, 7)
    box('club', 0, 0, -8, 4, 2, 5)
   })
  })
 }

 for (const s of sides) for (const [i, [at, yaw]] of [[-9, 28], [4.5, -3], [17, -32]].entries()) within([s * 9, 8, at], {yaw: s * yaw}, () => {
  bone('leg_' + i + '_' + side(s), 0, 0, 0)
  within([0, 0, 0], {roll: s * 17}, () => box('chitin', s * 5.5, 0, 0, 12, 5, 5))
  box('knee', s * 10.8, 3.3, 0, 5, 5, 6, {roll: -s * 12})
  bone('shin_' + i + '_' + side(s), s * 10.5, 3.4, 0, 'leg_' + i + '_' + side(s))
  within([s * 10.5, 3.6, 0], {roll: s * 22}, () => {
   box('shin', 0, -4.5, 0, 4, 7, 4)
   box('shin', 0, -9, 0, 3, 4, 3)
   box('brass', 0, -7.6, 0, 5, 2, 5)
  })
  box('claw', s * 15.8, -6.5, 0, 5, 2, 3, {roll: -s * 12})
 })
}

// ---- Motion
const legs = splayed(3, {parts: ['leg', 'shin'], duty: .5625})
// Nine of sixteen frames on the floor: every landing and take-off falls on a key, so no foot skids between two.
const gait = {reach: 9, duty: .5625, lift: 3.4}
const ajar = .04
const strokes = [[.36, .52, .66], [.4, .5, .7], [.44, .58, .68], [.38, .56, .73]]
const beetle = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'scuttle', length: .8, loop: true, travel: true, step: .05, ...paced(.8, gait)},
  {key: 'overcharge', length: 3.4, gesture: true, step: .05}, {key: 'gore', length: 1.8, trigger: true, step: .05}, hit(), {...death(2.8), step: .05}
 ],
 // k 0 closes the wing cases, 1 spreads them wide. They slide back and apart first, so they clear the collar and each other.
 open(p, k) {
  for (const s of sides) {
   p.move('shell_' + side(s), s * 1.2 * min(1, 3 * k), 0, 2.2 * min(1, 2.5 * k))
   p.turn('shell_' + side(s), -36 * k, s * 54 * k, s * 4 * k)
  }
 },
 dark(p) {
  for (const i of range(4)) p.grow('fx_spark_' + i, 0)
 },
 feel(p, pitch, yaw = 0, tip = 0) {
  for (const s of sides) {
   p.turn('feeler_' + side(s), pitch, -s * yaw)
   p.turn('paddle_' + side(s), tip)
  }
 },
 jaws(p, k) {
  for (const s of sides) p.turn('jaw_' + side(s), 0, -s * k)
 },
 // The living rest pose. Every one-shot starts from its first frame.
 breathe(p, u, k = ajar + .03 * wave(u)) {
  beetle.open(p, k)
  p.grow('pulse', 1 + .12 * wave(u))
  p.grow('vents', 1 + .035 * wave(u, 0, 2), 1 + .22 * wave(u, 0, 2), 1)
  p.grow('lamp', 1 + .14 * wave(u, .08, 2))
  p.move('heart', 0, .4 * wave(u), 0)
  p.turn('thorax', .8 * (wave(u, .1) - wave(0, .1)))
  for (const s of sides) {
   p.turn('feeler_' + side(s), 7 * (wave(u, .1 + .1 * s, 2) - wave(0, .1 + .1 * s, 2)), 9 * wave(u) + s * 5 * (wave(u, .3, 2) - wave(0, .3, 2)))
   p.turn('paddle_' + side(s), 14 * (wave(u, .22 + .1 * s, 2) - wave(0, .22 + .1 * s, 2)))
  }
 },
 idle(p, u) {
  const look = hold(u, .26, .36, .56, .68), nod = hold(u, .74, .82, .86, .95)
  beetle.breathe(p, u)
  beetle.dark(p)
  p.turn('head', 2 * look - 4 * nod, 10 * look, 3 * look)
  beetle.jaws(p, 9 * (strike(u, .8, .04) + strike(u, .87, .04)))
  p.turn('rotor', 0, 0, 360 * u)
  p.turn('key', 0, 0, 360 * u)
  stand(p, legs)
 },
 scuttle(p, u) {
  beetle.open(p, ajar + .015 * wave(u, .1, 2))
  beetle.dark(p)
  p.move('heart', .5 * wave(u, .05), -.2 + .35 * wave(u, .1, 2), 0)
  p.turn('heart', .5 * wave(u, .2, 2), 1.6 * wave(u), 1.2 * wave(u, .05))
  p.turn('thorax', 0, -.8 * wave(u, .05))
  p.turn('head', 1.5 * wave(u, .3, 2), -2 * wave(u, .08), -1.2 * wave(u, .1))
  for (const s of sides) {
   p.turn('feeler_' + side(s), 6 + 5 * wave(u, .2 + .06 * s, 2), s * 8)
   p.turn('paddle_' + side(s), -6 + 9 * wave(u, .34 + .06 * s, 2))
  }
  p.turn('rotor', 0, 0, 720 * u)
  p.turn('key', 0, 0, 360 * u)
  walk(p, u, legs, gait)
 },
 overcharge(p, u) {
  const k = knots(u, [[0, ajar], [.07, 0], [.2, 1.08], [.27, .97], [.34, 1], [.75, 1], [.81, 1.06], [.88, 0], [.915, .07], [.95, .02], [1, ajar]])
  const spread = knots(u, [[0, 0], [.21, 0], [.35, 1], [.7, 1], [.8, 0], [1, 0]])
  const buzz = hold(u, .3, .4, .7, .78), rise = hold(u, .1, .24, .76, .88), thump = strike(u, .895, .055)
  beetle.breathe(p, 0, k)
  p.move('heart', 0, -1.3 * hold(u, 0, .07, .09, .18) + 1.6 * rise - 2 * thump + .2 * buzz * wave(u, 0, 17), 0)
  p.turn('heart', 1.5 * rise - 1.5 * thump, 0, .5 * buzz * wave(u, .3, 13))
  p.turn('head', 7 * rise - 9 * thump - 4 * hold(u, 0, .07, .09, .18))
  p.turn('rotor', 0, 0, 2160 * smooth((u - .1) / .84))
  p.turn('key', 0, 0, 720 * smooth(u))
  beetle.jaws(p, 14 * rise + 3 * buzz * wave(u, 0, 14))
  beetle.feel(p, 12 * rise - 16 * thump, 10 * rise, 16 * rise + 6 * buzz * wave(u, 0, 15) - 22 * thump)
  for (const s of sides) {
   p.turn('wing_' + side(s), -10 * spread, s * 28 * spread, s * (61 * spread + 6 * buzz * wave(u, 0, 16)))
   p.move('wing_' + side(s), s * -2 * spread, 2 * spread, 5 * spread)
   p.grow('wing_' + side(s), 1 + 0.1 * spread)
  }
  for (const [i, times] of strokes.entries()) {
   const s = [-1, 1][i % 2], near = times.reduce((a, b) => abs(b - u) < abs(a - u) ? b : a), turn = times.indexOf(near)
   p.grow('fx_spark_' + i, 1.8 * sqrt(strike(u, near, .05)))
   p.move('fx_spark_' + i, s * [4, 1, 9][turn], [12, 15, 9][turn], [0, i < 2 ? 5 : -5, 3][turn])
   p.turn('fx_spark_' + i, 0, [70, 20, 110][turn] * s, [30, -15, 55][turn] * -s)
  }
  stand(p, legs)
 },
 gore(p, u) {
  const wind = hold(u, 0, .26, .36, .48), drive = hold(u, .36, .48, .58, .92), toss = hold(u, .46, .57, .66, .94)
  const over = strike(u, .6, .07)
  beetle.breathe(p, 0, ajar + .05 * wind + .1 * strike(u, .56, .1))
  beetle.dark(p)
  p.move('heart', 0, -1.4 * wind - .6 * drive + 1 * toss + .15 * wind * wave(u, 0, 14), 2.6 * wind - 3.6 * drive)
  p.turn('heart', -3 * wind + 5 * toss + 1.5 * over)
  p.turn('thorax', -2 * wind + 1.5 * toss)
  p.turn('head', -17 * wind - 9 * hold(u, .34, .44, .46, .54) + 20 * toss + 7 * over)
  beetle.jaws(p, 14 * wind - 4 * toss)
  beetle.feel(p, -10 * wind + 9 * hold(u, .44, .54, .62, .95), -12 * wind, -10 * wind + 26 * hold(u, .48, .6, .66, 1))
  p.turn('rotor', 0, 0, 1080 * smooth(u))
  p.turn('key', 0, 0, 720 * smooth(u))
  stand(p, legs)
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  beetle.breathe(p, 0, ajar + .16 * k)
  beetle.dark(p)
  p.move('heart', 0, -.7 * k, 2 * k)
  p.turn('heart', 3 * k, 0, -2.5 * k)
  p.turn('head', 8 * k, 7 * k, -4 * k)
  beetle.feel(p, 20 * k, 0, 24 * k)
  beetle.jaws(p, 12 * k)
  stand(p, legs)
 },
 // It sways, the knees give way, it tips over its right side and rocks to rest on the slope of its back.
 death(p, u) {
  const sway = knots(u, [[0, 0], [.08, -5], [.18, 6], [.28, -3], [.36, 0], [1, 0]])
  const sink = knots(u, [[0, 0], [.1, -1.4], [.18, -1], [.32, -3.6], [.5, 0], [1, 0]])
  const roll = knots(u, [[0, 0], [.28, 0], [.38, 22], [.48, 84], [.58, 148], [.65, 167], [.73, 148], [.81, 159], [.89, 153.5], [.95, 155], [1, 155]])
  const limp = smooth((u - .3) / .3)
  beetle.breathe(p, 0, ajar * (1 - smooth(u / .25)))
  beetle.dark(p)
  p.move('heart', 0, sink, .8 * sway / 5)
  p.turn('heart', .3 * sink, .6 * sway, sway)
  p.turn('head', -15 * limp - 8 * strike(u, .7, .08) + 5 * strike(u, .1, .08), sway, 6 * limp)
  p.turn('rotor', 0, 0, 720 * (1 - (1 - min(1, u / .85)) ** 2))
  p.turn('key', 0, 0, 360 * (1 - (1 - min(1, u / .85)) ** 2))
  beetle.feel(p, -34 * limp, 0, -20 * limp + 12 * strike(u, .72, .1))
  beetle.jaws(p, 8 * limp)
  stand(p, legs)
  for (const {s, i} of legs) {
   const fold = smooth((u - .25 - .025 * i) / .2), twitch = strike(u, .8 + .03 * i, .035)
   p.turn('leg_' + i + '_' + side(s), 0, 0, -s * (56 * fold - 7 * twitch))
   p.turn('shin_' + i + '_' + side(s), 0, 0, -s * (42 * fold - 12 * twitch))
  }
  p.turn('heart', 0, 0, roll)
  p.move('heart', -8 * smooth((u - .32) / .3), 0, 0)
  p.land(1, /^(?!fx)/)
  p.move('heart', 0, 1.1 * strike(u, .7, .05), 0)
 }
}

export default {
 id: 'dynamo_beetle',
 story: 'A beetle swallowed the quay generator and never needed lunch again. Wind the key before long flights.',
 role: 'Creature', health: 44, collision: {width: 1.9, height: 1.9}, yaw: .9, pitch: .44,
 egg: ['#b82e2e', '#352b3f'], build, coats, motion: beetle
}
