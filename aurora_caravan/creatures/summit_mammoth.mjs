import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, ramp, hold, bump, drop, hit, death, plume, quiet} from '../moves.mjs'
import {limbs, step, gaits} from '../gait.mjs'
import {tone, noise, cluster, border, runs, tufts, snowflake, styles} from '../paint.mjs'

const {sin, cos, PI, min, max, abs, floor, exp} = Math

const paints = {
 // Wrinkled hide: a lit fold, two calm rows and a crease, broken here and there. The underside stays smooth.
 mammoth_trunk(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3) return tone('hide', 1 + (cluster(f) > .6 ? 1 : 0))
  const down = side === 4 ? H - 1 - y : side === 5 ? y : side === 0 ? W - 1 - x : x
  const across = side > 3 ? x : y, span = side > 3 ? W : H, chunk = noise(floor(across / 3), floor(down / 4), side + W + H)
  if (side === 5) return tone('hide', 1 + (cluster(f, 4) > .7 ? 1 : 0))
  if (side < 4 && across > span * .7) return tone('hide', down % 4 === 0 && chunk > .5 ? 0 : 1)
  const row = down % 4, base = side === 4 ? 3 : 2
  if (row === 0) return tone('hide', chunk > .84 ? base - 1 : base - 2)
  if (row === 3) return tone('hide', chunk > .3 ? base + 1 : base)
  return tone('hide', base - (chunk < .22 ? 1 : 0))
 },
 mammoth_snout(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return paints.mammoth_trunk(f)
  if (border(f) === 0) return tone('hide', y === 0 ? 4 : 3)
  return abs(x + .5 - W / 2) > .6 && y > 1 && y < H - 2 ? tone('black', 0) : tone('hide', 2)
 },
 // Soft hide inside, a ragged fur edge outside. The lobe continues the ear, so only its free sides carry fur.
 mammoth_ear(f, part) {
  const {x, y, W, H, side} = f
  if (side !== 1) return tufts('fur', side === 3 ? 4 : 5, 3)(f)
  const free = part.startsWith('left') ? W - 1 - x : x, lobe = part.endsWith('lobe')
  const rim = min(free, lobe ? min(H - 1 - y, W - 1 - free + 1) : y + 1) - (noise(floor((x + y) / 2), free, 6) > .55 ? 1 : 0)
  if (rim < 1) return tone('fur', 5 - (cluster(f, 3) > .66 ? 1 : 0))
  if (rim < 2) return tone('hide', 1)
  const n = cluster(f, 5)
  return tone('hide', (W - 1 - free < 3 ? 2 : 3) + (n > .74 ? 1 : n < .24 ? -1 : 0))
 },
 // The lit part wraps around the outer corner, so the eye reads as one from any side.
 mammoth_eye(f, outer) {
  const {x, y, W, H, side} = f
  if (side > 2) return tone('black', 1 + runs(f))
  const left = outer === 'left', face = side === 1, near = face ? (left ? W - 1 - x : x) : side === 0 ? W - 1 - x : x
  if (!face && side !== (left ? 2 : 0)) return tone('black', 1 + runs(f))
  if (y === 0 || y === H - 1 || (face ? near === W - 1 : near > W - 2)) return tone('black', y === 0 ? 2 : 1)
  if (face && (y === 2 || y === 3) && near === W - 3 || face && y === 2 && near === W - 4) return tone('glow', 4)
  return tone('glow', (y < H * .4 ? 3 : y < H * .7 ? 2 : 1) - (face ? 0 : 1) + (!face && y < 3 ? 1 : 0))
 },
 // Ice with long facets that follow the tusk and a lit ridge.
 mammoth_tusk(f, part) {
  const {x, y, W, H, side} = f, along = side > 3 ? y : x, across = side > 3 ? x : y, span = side > 3 ? W : H
  const base = 2 + (part === 'root' ? 0 : part === 'tip' ? 2 : 1)
  const facet = noise(floor((along + across * 2) / 5), floor(across / 2), side + span)
  if (side === 1 || side === 3) return tone('ice', base + 1 - border(f) % 2)
  return tone('ice', base + (side === 4 ? 1 : side === 5 ? -2 : 0) + (across === 0 ? 1 : across === span - 1 ? -1 : 0) + (facet > .72 ? 1 : facet < .24 ? -1 : 0))
 },
 mammoth_foot: f => f.side === 5 ? tone('hide', cluster(f, 3) > .6 ? 1 : 0) : styles.sleek(f, 'hide1'),
 mammoth_nail(f) {
  const {x, y, W, H, side} = f
  if (side === 5) return tone('antler', 0)
  if (side === 4) return tone('antler', 2)
  return tone('antler', y === 0 ? 1 : y === H - 1 ? 2 : 3 + (x < W / 2 ? 1 : 0))
 },
 // A dark doorway with a small lamp deep inside.
 mammoth_door(f) {
  const {x, y, W, H, side} = f, X = abs(x + .5 - W / 2), half = 1 + (y + 1) * (W / 2 - 1) / H
  if (side !== 1 && side !== 3 || X > half) return
  const lamp = Math.hypot(X, (y - H * .66) * .8)
  if (lamp < 1) return tone('lamp', 2)
  if (lamp < 2.4) return tone('cloth', 1)
  if (lamp < 3.6 && y > H * .5) return tone('cloth', 0)
  return tone('black', half - X < 1 ? 2 : y < H * .3 ? 0 : 1)
 },
 // Canvas in seamed widths with snow sliding from the ridge and one mint patch.
 mammoth_roof(f, hand) {
  const {x, y, W, H, side} = f
  if (side !== 4) return tone('cloth', side === 5 ? 1 + (cluster(f, 6) > .62 ? 1 : 0) : 2 + runs(f))
  const down = hand === 'left' ? x : W - 1 - x, drift = 3 + floor(noise(floor(y / 3), 2, hand.length) * 4) - (noise(y, 4) > .7 ? 1 : 0)
  if (down < drift) return tone('snow', down === drift - 1 ? 1 : 3 + (cluster(f) > .6 ? 1 : 0))
  if (down === drift) return tone('cloth', 1)
  if (hand === 'left' ? y > 15 && y < 22 && down > 9 && down < 17 : y > 4 && y < 11 && down > 10 && down < 18) {
   const edge = hand === 'left' ? min(y - 16, 21 - y, down - 10, 16 - down) : min(y - 5, 10 - y, down - 11, 17 - down)
   return edge === 0 ? tone('mint', (x + y) % 3 ? 1 : 4) : tone('mint', 2 + (cluster(f, 8) > .5 ? 1 : 0))
  }
  if (y % 7 === 5) return tone('cloth', 2)
  if (y % 7 === 6) return tone('cloth', 4)
  const n = cluster(f, 3)
  return tone('cloth', 3 + (n > .74 ? 1 : n < .2 ? -1 : 0) - (down > W - 3 ? 1 : 0))
 },
 mammoth_crate(f) {
  const {x, y, W, H, side} = f, a = min(x, W - 1 - x), b = min(y, H - 1 - y)
  if (a < 3 && b < 3 && a + b < 4) return tone('brass', side === 5 ? 0 : a + b === 0 ? 4 : a === 2 || b === 2 ? 1 : 2 + (y < H / 2 ? 1 : 0))
  return styles.crate(f)
 },
 // Saddle blanket: a cream band above the hem and the caravan snowflake between the straps.
 mammoth_blanket(f, part) {
  const {x, y, W, H, side} = f, n = cluster(f, 4)
  if (side > 3 || H < 5) return tone('cloth', (side === 5 ? 1 : 3) + (n > .7 ? 1 : 0) - (side < 4 && y === H - 1 ? 1 : 0))
  if (side === 1 || side === 3) return tone('cloth', 2 + runs(f))
  const along = side === 2 ? x : W - 1 - x
  if (part && y < 9 && snowflake(9, 9, 0)(along - 2, y)) return tone('fur', y < 5 ? 6 : 5)
  if (y === H - 1) return tone('cloth', along % 4 < 2 ? 4 : 1)
  if (y === H - 3) return tone('fur', along % 7 < 5 ? 5 : 4)
  return tone('cloth', y === 0 ? 1 : 3 + (n > .74 ? 1 : n < .2 ? -1 : 0) - (y > H - 3 ? 1 : 0))
 },
 // Tent walls in the shade of the roof, with long folds and one stitched seam.
 mammoth_canvas(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return tone('cloth', (side === 4 ? 3 : 1) + (cluster(f, 6) > .64 ? 1 : 0))
  if (y === H - 2 && H > 4 && x % 3) return tone('cloth', 1)
  const fold = noise(floor((x + (y > H / 2 ? 1 : 0)) / 2), side, 5)
  return tone('cloth', 2 + (fold > .7 ? 1 : fold < .22 ? -1 : 0) - (y === 0 ? 1 : 0))
 }
}

// Hair hangs in rows of locks, along a flank (z) or across the body (x). Each lock turns a little on its own.
function row(box, paint, axis, at, from, to, top, lengths, {flare = 8, thick = 4, lean = 3, extra = 1} = {}) {
 const gap = (to - from) / lengths.length, width = Math.round(gap) + extra
 lengths.forEach((length, i) => {
  const seed = (floor(length / 3) + 4) % 10, along = from + gap * (i + .5), out = Math.sign(at) * (flare + (i % 2 ? -2 : 1)), sway = lean * ((i * 2 + 1) % 3 - 1)
  if (axis === 'z') box(paint + seed, at, top - length / 2, along, thick, length, width, {roll: out, pitch: sway, pivot: [at, top, along]})
  else box(paint + seed, along, top - length / 2, at, width, length, thick, {pitch: -out, roll: sway, pivot: [along, top, at]})
 })
}

const legs = {
 front: {x: 12, hip: [28, -12], knee: [14.5, -17], ankle: [5, -12], bend: 1},
 rear: {x: 12, hip: [28, 17], knee: [15, 12], ankle: [5, 18], bend: 1}
}
const trunk = {angles: [60, 68, 75, 77, 60, 34, 6], lengths: [8, 8, 7, 6, 6, 6, 5], girth: [13, 12, 11, 10, 9, 8, 7]}

export function model(creature) {
 const {bone, box, beam, curve, lantern} = creature('summit_mammoth', {
  story: 'The oldest mammoth on the ice carries the whole camp on its back. Its tusks froze solid during the first winter and never thawed.',
  role: 'Boss', health: 450, collision: {width: 3.4, height: 4.6}, yaw: .72, pitch: .2, paints
 })
 // A strap or a rope along its own upright axis.
 const band = (paint, from, to, w, length, d) => {
  const [x, y, z] = to.map((v, i) => v - from[i])
  box(paint, ...from.map((v, i) => (v + to[i]) / 2), w, length, d, {pitch: Math.asin(z / Math.hypot(x, y, z)) * 180 / PI, roll: Math.atan2(-x, y) * 180 / PI})
 }
 bone('heart', 0, 26, 14, 'root')
 for (const e of sides) {
  box('tuft:fur4', 0, 43, 3 + e * 12.5, 36, 24, 25)
  box('tuft:fur2', 0, 26, 3 + e * 9, 9, 12, 18)
  box('tuft:fur5', 0, 55, 2 + e * 12.5, 39, 5, 25)
 }
 box('tuft:fur5', 0, 58, -20, 36, 8, 8)
 box('tuft:fur4', 0, 35, -25, 10, 15, 8)
 row(box, 'tuft:fur5', 'x', 26, -19, 19, 57, [17, 20, 14, 20, 17], {flare: 17})
 box('girth', 0, 30.4, 1, 38, 2, 5)
 for (const s of sides) {
  bone('flank_' + side(s), s * 18, 57, 3)
  row(box, 'tuft:fur5', 'z', s * 18.5, -22, 29, 58, [17, 14, 20, 14, 17, 14, 17], {flare: 13})
  row(box, 'tuft:fur4', 'z', s * 19, -22, 29, 47, [17, 20, 14, 17, 20, 17, 14], {flare: 9})
  band('girth', [s * 25, 42, -1], [s * 22.5, 58, -11], 2, 20, 5)
  band('girth', [s * 25, 42, 3], [s * 22.5, 58, 13], 2, 20, 5)
  band('girth', [s * 23.5, 30, 1], [s * 25, 40, 1], 2, 12, 5)
  box('girth', s * 20.5, 30, 1, 9, 2, 5, {roll: -s * 32})
  beam('girth', [s * 25, 40, 0], [s * 23, 38, -20], 2, 5, 1)
  beam('girth', [s * 23, 38, -19], [s * 17.5, 37, -27], 2, 5, 1)
  box('clasp', s * 25.5, 40.5, 1, 3, 7, 7)
  for (const [at, z] of [['front', -22], ['rear', 5]]) {
   bone('skirt_' + at + '_' + side(s), s * 18, 34, z + 10, 'flank_' + side(s))
   row(box, 'tuft:fur3', 'z', s * 18.5, z, z + (z > 0 ? 23 : 20), 34, z > 0 ? [17, 14, 19] : [17, 19, 14], {flare: 6, thick: 3})
  }
 }
 bone('skirt_back', 0, 45, 28)
 row(box, 'tuft:fur4', 'x', 28, -18, 18, 45, [17, 14, 20, 14, 17], {flare: 9})
 row(box, 'tuft:fur3', 'x', 27.5, -17, 17, 33, [17, 19, 14, 19], {flare: 14, thick: 3, extra: 0})

 bone('tail', 0, 53, 30)
 box('tuft:fur5', 0, 53, 31, 9, 6, 6, {pitch: -24})
 box('sleek:hide2', 0, 47, 34, 4, 14, 4, {pitch: -30})
 bone('tail_tip', 0, 41, 37.5, 'tail')
 box('hem', 0, 40.5, 37.5, 5, 3, 5, {pitch: -20})
 box('tuft:pelt2', 0, 36.5, 38.8, 6, 7, 6, {pitch: -16})
 box('tuft:pelt2', 0, 31, 39.8, 4, 7, 4, {pitch: -8})

 bone('camp', 0, 58, 5)
 for (const e of sides) box('mammoth_blanket', 0, 58.5, 5 + e * 11.5, 44, 3, 23)
 for (const s of sides) for (const [z, d] of [[-10.5, 11], [1, 12], [16.5, 19]]) box('mammoth_blanket' + (d === 12 ? ':flake' : ''), s * 22, 53.5, z, 2, 11, d, {roll: s * 12})
 for (const z of [-14, 5, 24]) box('plank', 0, 61.5, z, 47, 3, 5)
 for (const s of sides) {
  for (const e of sides) box('plank', s * 18, 63, 5 + e * 11.5, 5, 3, 23)
  box('plank', s * 28, 61.5, 14, 15, 3, 4)
  for (const z of [-14, 24]) box('rope', s * 18, 62.5, z, 6, 5, 6)
 }
 for (const e of sides) {
  box('mammoth_canvas', 0, 70, -2 + e * 6, 26, 12, 12)
  for (let i = 0; i < 4; i++) box('mammoth_canvas', 0, 77.5 + i * 3, -2 + e * 10, 23 - i * 6, 3, 4)
 }
 for (const s of sides) {
  box('mammoth_roof:' + side(s), s * 8.1, 80.5, -2, 22, 2, 29, {roll: -s * 43})
  box('hem', s * 8.6, 81.2, -16, 22, 2, 2, {roll: -s * 43})
  box('hem', s * 8.6, 81.2, 12, 22, 2, 2, {roll: -s * 43})
  box('strap', s * 8.8, 81.5, 4, 22, 1, 3, {roll: -s * 43})
  box('hem', s * 13.2, 70, -14, 3, 13, 3)
  box('clasp', s * 14, 70, 4, 2, 5, 5)
  box('hem', s * 4.6, 72, -14.8, 2, 18, 2, {roll: s * 17})
  band('rope', [s * 33.5, 63, 14], [0, 97, 8], 1, 48, 1)
 }
 for (const e of sides) box('hem', 0, 88.6, -2 + e * 8, 4, 3, 16)
 box('mammoth_door', 0, 72.5, -14.4, 13, 18, 0)
 box('mammoth_crate', -7, 71, 20, 18, 14, 14)
 box('snow', -7, 78.5, 20, 19, 2, 15)
 for (const x of [-12, -2]) box('webbing', x, 71, 20, 3, 15, 15)
 box('roll:z', 16.5, 70, 20.5, 10, 10, 15)
 for (const z of [16, 25]) box('girth', 16.5, 70, z, 11, 11, 3)
 box('satchel', 18.5, 68, -3, 8, 8, 11)
 box('livery', 18.5, 72, -3, 9, 2, 12)
 box('clasp', 22.8, 68, -3, 2, 4, 4)
 box('roll:z', -18.5, 69, -5, 8, 8, 16)
 for (const z of [-10, 0]) box('girth', -18.5, 69, z, 9, 9, 3)
 bone('pole', 0, 88, 8, 'camp')
 box('pole', 0, 96, 8, 3, 20, 3)
 box('brass', 0, 90.5, 8, 5, 2, 5)
 box('brass', 0, 97, 8, 4, 2, 4)
 box('brass', 0, 106, 8, 4, 2, 4)
 for (let i = 0; i < 4; i++) {
  bone('flag_' + i, 0, 101, 9.5 + i * 6, i ? 'flag_' + (i - 1) : 'pole')
  box('flag:' + i, 0, 101, 12.5 + i * 6, 0, 12, 6)
 }
 for (const s of sides) {
  lantern('lantern_' + side(s), s * 33, 60, 14, 'camp', 7)
  box('brass', s * 33, 59, 14, 3, 1, 3)
 }

 bone('neck', 0, 55, -20)
 box('tuft:fur4', 0, 47, -27, 28, 24, 16)
 box('tuft:fur5', 0, 60, -24, 31, 8, 9)
 for (const s of sides) {
  row(box, 'tuft:fur4', 'z', s * 15.5, -36, -19, 56, [25, 22], {flare: 14, thick: 5})
  row(box, 'tuft:fur5', 'z', s * 15.5, -32.5, -20.5, 63, [15, 17], {flare: 22, thick: 5})
 }
 row(box, 'tuft:fur4', 'x', -33, -15, 15, 40, [18, 22, 20, 18], {flare: 10})
 row(box, 'tuft:fur3', 'x', -32, -5, 5, 27, [8, 11], {flare: 8})

 bone('head', 0, 55, -31, 'neck')
 box('sleek:hide2', 0, 47, -41, 26, 24, 20)
 for (const e of sides) {
  box('tuft:fur5', 0, 60, -41 + e * 5.5, 30, 8, 12)
  box('tuft:fur5', 0, 66, -40.5 + e * 4.5, 25, 7, 10)
 }
 box('tuft:fur5', 0, 71.5, -40, 17, 6, 13)
 row(box, 'tuft:fur5', 'x', -45.5, -12.5, 12.5, 73.5, [12, 14, 12], {flare: 32})
 for (const s of sides) {
  row(box, 'tuft:fur5', 'z', s * 8, -48, -31, 73.5, [12, 13], {flare: 33})
  row(box, 'tuft:fur5', 'z', s * 14.5, -47, -31, 64, [23, 19], {flare: 11})
  box('tuft:fur51', s * 7.5, 59, -52.5, 8, 11, 4, {pitch: 9, roll: s * 5, pivot: [s * 7.5, 65, -52]})
  box('tuft:fur54', s * 13.5, 59, -51, 8, 12, 4, {pitch: 9, roll: s * 9, yaw: -s * 24, pivot: [s * 13.5, 65, -51]})
  box('sleek:hide3', s * 10, 52, -51.5, 9, 3, 4, {roll: s * 8})
  box('sleek:hide2', s * 10, 38, -48, 10, 11, 10)
 }
 box('tuft:fur50', 0, 57.5, -54, 9, 17, 4, {pitch: 14, pivot: [0, 65, -53]})
 box('tuft:fur5', 0, 75.5, -42, 10, 5, 9)
 box('tuft:fur5', 0, 79, -44.5, 7, 7, 6, {pitch: -24})
 box('tuft:fur4', 0, 80.5, -49, 5, 7, 4, {pitch: -68})
 for (const s of sides) {
  bone('eye_' + side(s), s * 10.5, 46, -50, 'head')
  box('mammoth_eye:' + side(s), s * 10.5, 47, -50, 7, 7, 5, {yaw: -s * 12})
  bone('ear_' + side(s), s * 16, 60, -36, 'head')
  const fold = {yaw: -s * 32, pivot: [s * 16, 60, -36]}
  box('mammoth_ear:' + side(s), s * 22.5, 55.5, -36, 14, 11, 3, {...fold, roll: s * 6})
  box('mammoth_ear:' + side(s) + '_lobe', s * 22.5, 47.5, -36, 10, 8, 3, {...fold, roll: -s * 2})
  box('tuft:fur5', s * 22, 61, -35.5, 14, 4, 5, {...fold, roll: s * 6})
  bone('tusk_' + side(s), s * 10.5, 38, -50, 'head')
  curve('mammoth_tusk:root', [[s * 10.5, 38, -49], [s * 15.5, 29, -55], [s * 20.5, 23, -64]], [8, 7], 2)
  curve('mammoth_tusk:mid', [[s * 20.5, 23, -64], [s * 22.5, 22.5, -74], [s * 20.5, 29, -82]], [7, 6], 2)
  curve('mammoth_tusk:tip', [[s * 20.5, 29, -82], [s * 18.5, 38, -87], [s * 16, 45, -88]], [5, 3], 1)
  box('brass', s * 12.2, 35, -51.5, 10, 10, 3, {pitch: -45, yaw: -s * 38})
 }
 bone('jaw', 0, 37, -37, 'head')
 box('mammoth_foot', 0, 33, -44, 14, 6, 12)
 row(box, 'tuft:fur4', 'x', -48, -6, 6, 32, [8, 11, 9], {flare: 8})

 let y = 47, z = -50
 trunk.angles.forEach((angle, i) => {
  const a = angle * PI / 180, d = trunk.lengths[i], w = trunk.girth[i], last = i === 6
  const along = (t, out) => [y - sin(a) * t + cos(a) * out, z - cos(a) * t - sin(a) * out]
  const put = (paint, t, out, W, H, D) => box(paint, 0, ...along(t, out), W, H, D, {pitch: -angle})
  bone('trunk_' + i, 0, y, z, i ? 'trunk_' + (i - 1) : 'head')
  put(last ? 'mammoth_snout' : 'mammoth_trunk', d / 2 - .5, 0, w, w - 1, d + 1)
  if (i === 0 || i === 2) put('girth', d / 2 + .5, 0, w + 1, w, 3)
  if (!i) put('clasp', d / 2 + .5, w / 2, 5, 2, 5)
  if (last) put('sleek:hide3', d + 1, 2.5, 5, 2, 3)
  ;[y, z] = along(d, 0)
 })
 for (let i = 0; i < 3; i++) {
  bone('steam_a_' + i, 0, y, z - 1, 'trunk_6')
  box('steam', 0, y, z - 1, 5 - i, 5 - i, 5 - i)
 }
 for (const [name, x, z] of [['a', 12, -23], ['b', -12, -23], ['c', 21, -14], ['d', -21, -14]]) for (let i = 0; i < 3; i++) {
  bone('spray_' + name + '_' + i, x, 2, z, 'root')
  box('snow', x, 2, z, 4 - i, 4 - i, 4 - i)
 }

 for (const s of sides) for (const at of ['front', 'rear']) {
  const {x, hip, knee, ankle} = legs[at], name = at + '_' + side(s), foot = ankle[1] - 1
  bone('leg_' + name, s * x, ...hip, 'root')
  box('sleek:hide2', s * x, 25.8, hip[1] - 1.5, 13, 27, 14, {pitch: 5})
  bone('shin_' + name, s * x, ...knee, 'leg_' + name)
  box('sleek:hide2', s * x, 12, foot + .5, 12, 21, 12)
  bone('paw_' + name, s * x, ...ankle, 'shin_' + name)
  box('sleek:hide2', s * x, 5, foot, 13, 4, 13)
  box('mammoth_foot', s * x, 2.5, foot, 15, 5, 12)
  box('mammoth_foot', s * x, 2, foot, 12, 4, 15)
  for (const turn of [-51, -17, 17, 51]) {
   const a = turn * PI / 180
   box('mammoth_nail', s * x + sin(a) * 7.4, 1.8, foot - cos(a) * 7.4, 3, 3, 2, {yaw: -turn})
  }
 }
}

const plant = limbs([['heart', [0, 26, 14]]], legs)
// A lifted foot hangs along its shin instead of folding hard at the ankle.
const put = (p, name, s, at = {}) => {
 plant(p, name, s, at)
 const {rotation} = p.pose['paw_' + name + '_' + side(s)], most = 11 + 60 * (1 - min(1, max(0, at.y ?? 0) / 3))
 rotation[0] = max(-most, min(most, rotation[0]))
}
const ends = ['front', 'rear'], bursts = ['spray_a', 'spray_b', 'spray_c', 'spray_d']
// Slow swings: a cosine that peaks at the given share of the cycle.
const sway = (u, peak, cycles = 1) => cos(2 * PI * cycles * (u - peak))
// A blow that rings out: it starts at the given second and has died down by the end.
const ring = (t, from, rate, end) => t < from ? 0 : exp(-3 * (t - from)) * cos(2 * PI * rate * (t - from)) * (1 - ramp(t, end - .3, end))
const stand = (p, at = {}) => { for (const s of sides) for (const name of ends) put(p, name, s, at[name + '_' + side(s)]) }
const calm = p => { for (const name of [...bursts, 'steam_a']) quiet(p, name) }
const curl = (p, bend, k = 1) => bend.forEach((v, i) => p.turn('trunk_' + i, v * k))
const ears = (p, open, raise = 0) => { for (const s of sides) p.turn('ear_' + side(s), 0, s * open, s * raise) }
const blink = (p, k) => { for (const s of sides) p.grow('eye_' + side(s), 1, 1 - .88 * k, 1) }
const banner = (p, u, cycles, size = 1) => { for (let i = 0; i < 4; i++) p.turn('flag_' + i, 0, size * (6 + i * 4) * wave(u, i * .14, cycles)) }
const tail = (p, lift, first, second) => {
 p.turn('tail', -lift, 0, first)
 p.turn('tail_tip', -lift * .6, 0, second)
}
const coat = (p, roll, spread = 0, swing = 0) => {
 for (const s of sides) {
  p.turn('flank_' + side(s), 0, 0, roll + s * spread)
  for (const at of ends) p.turn('skirt_' + at + '_' + side(s), swing, 0, roll * 1.6 + s * spread * 1.8)
 }
 p.turn('skirt_back', swing * .3 - spread * 1.4, 0, roll)
}
const lamps = (p, pitch, roll, out = 2) => { for (const s of sides) p.turn('lantern_' + side(s), pitch, 0, roll + s * out) }

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.8, loop: true, rate: .73},
  {key: 'stomp', length: 2.2, trigger: true}, {key: 'gore', length: 2, trigger: true},
  {key: 'trumpet', length: 3.2, gesture: true}, hit(), death(3)
 ],
 // The weight goes over to the left legs and back, one resting foot eases off the floor each time.
 idle(p, u) {
  const over = wave(u), air = sway(u, .12, 2), sniff = hold(u, .5, .62, .76, .92)
  const front = hold(u, .12, .22, .3, .41), rear = hold(u, .62, .72, .8, .91)
  p.move('heart', 2.4 * over, -1.8 + 1.4 * air)
  p.turn('heart', .9 * sway(u, .2, 2), 1.2 * wave(u, .1), -1.8 * over)
  stand(p, {front_right: {y: 2.6 * front, z: 1.5 * front, tilt: -16 * front}, rear_left: {y: 2.2 * rear, z: -1 * rear, tilt: -15 * rear}})
  p.turn('neck', 2.6 * sway(u, .2, 2), 3 * wave(u, .1), 1.2 * over)
  p.turn('head', 2.8 * sway(u, .27, 2) + 5 * sniff, 6 * wave(u, .17), 2 * wave(u, .12))
  for (let i = 0; i < 7; i++) {
   p.turn('trunk_' + i, (.5 + i * .4) * wave(u, .1 + i * .06) + sniff * [3, 6, 9, 11, 12, 10, 8][i] + (i > 3 ? 2.6 : 1) * sniff * wave(u, 0, 12), 0, [.6, 1.4, 3, 4, 5, 5, 5][i] * wave(u, .2 + i * .05))
  }
  const flap = hold(u, .06, .1, .11, .16) + .7 * hold(u, .16, .2, .21, .27)
  ears(p, 26 * flap + 3 * sway(u, .3, 2), 5 * flap)
  blink(p, hold(u, .42, .44, .4525, .48))
  tail(p, 3 + 3 * sway(u, .4, 2), 10 * wave(u, .1), 14 * wave(u, .22))
  coat(p, 1.4 * wave(u, .15), 1.6 + 1.8 * air, 2 * wave(u, .2))
  p.turn('camp', .7 * sway(u, .34, 2), 0, 1.2 * wave(u, .32))
  lamps(p, 5 * sway(u, .42, 2), 1.8 * over + 4 * wave(u, .22))
  banner(p, u, 3)
  calm(p)
 },
 walk(p, u) {
  const over = sway(u, .465), late = sway(u, .6) - over
  p.move('heart', 2.4 * over, -1.7 - 1.2 * sway(u, .3, 2))
  p.turn('heart', 1.4 * sway(u, .06, 2), 2 * sway(u, .2), -2.8 * over)
  for (const s of sides) for (const name of ends) {
   const at = step(u - gaits.walk[name + '_' + side(s)], {length: 13.5, rise: 5, duty: .64, toe: 14})
   put(p, name, s, {...at, z: at.z - (name === 'front' ? 2.2 : 0)})
  }
  p.turn('neck', 3 * sway(u, .42, 2), -1.6 * sway(u, .2), 1.4 * over)
  p.turn('head', 4 * sway(u, .49, 2), -2.4 * sway(u, .26), 1.8 * over)
  for (let i = 0; i < 7; i++) p.turn('trunk_' + i, (1 + i * .6) * sway(u, .02 + i * .04, 2), 0, [.6, 1.6, 3.6, 5, 6, 6, 6][i] * sway(u, .6 + i * .05))
  ears(p, 7 + 8 * sway(u, .05, 2), 3 * sway(u, .1, 2))
  tail(p, 6 + 4 * sway(u, .1, 2), 14 * sway(u, .6), 18 * sway(u, .72))
  coat(p, 2.6 * sway(u, .6), 1.8 + 1.2 * sway(u, .36, 2), 5 * sway(u, .12, 2))
  p.move('camp', 0, .5 * sway(u, .1, 2))
  p.turn('camp', 1.2 * sway(u, .42, 2), 0, -3 * late)
  lamps(p, 11 * sway(u, .06, 2), 2.8 * over + 7 * sway(u, .72), 4)
  banner(p, u, 3, 1.2)
  calm(p)
 },
 // Load the hind legs, throw the chest up, hang there, then drop the whole weight on both front feet.
 stomp(p, u) {
  const t = u * 2.2, load = hold(t, 0, .34, .4, .66), blow = ramp(t, 1.4, 1.5) * ring(t, 1.5, 1.7, 2.2) + (t < 1.5 ? ramp(t, 1.4, 1.5) : 0)
  const rear = ramp(t, .4, .94) * (1 - drop((t - 1.27) / .18)), hang = bump(t, 1.12, .24), rise = 28 * rear + 3 * hang
  p.move('heart', 0, -3.6 * load - 2.6 * rear - 2.4 * blow, 2.4 * load + 3.4 * rear - .4 * blow)
  p.turn('heart', -4 * load + rise - 3.4 * blow, 0, 2.4 * hang)
  put(p, 'rear', 1)
  put(p, 'rear', -1)
  put(p, 'front', 1, {y: 22 * rear + 2 * hang, z: -6 * rear, tilt: -42 * rear})
  put(p, 'front', -1, {y: 16 * rear - hang, z: -2 * rear, tilt: -52 * rear})
  p.turn('neck', -2 * load + 5 * rear - 3 * blow)
  p.turn('head', -3 * load + 5 * rear + 4 * hang - 4 * blow, 0, -3 * hang)
  curl(p, [3, 4, 5, 6, 8, 8, 6], load)
  curl(p, [14, 15, 15, 14, 8, -8, -14], rear)
  curl(p, [7, 9, 10, 10, 8, 6, 4], blow)
  p.turn('jaw', -12 * rear - 5 * abs(blow))
  ears(p, 28 * rear + 16 * blow, 8 * rear - 6 * blow)
  tail(p, 26 * rear - 5 * load - 5 * blow, 4 * hang, 6 * hang)
  coat(p, 0, 3 * load + 4 * rear + (blow > 0 ? 8 : -3) * blow, -7 * rear + 5 * blow)
  p.move('camp', 0, 2 * bump(t, 1.62, .12) - .8 * bump(t, 1.48, .08))
  p.turn('camp', 2 * load - 2.5 * rear + 3 * blow)
  const swing = ring(t, 1.55, 1.6, 2.2)
  lamps(p, 5 * load - 24 * rear + 26 * swing, 0, 3 + 8 * bump(t, 1.62, .14))
  p.turn('pole', -2 * rear + 5 * swing)
  banner(p, u, 4, 1.3)
  blink(p, .7 * hold(t, 1.4, 1.46, 1.6, 1.75))
  const dust = hold(t, 1.4, 1.46, 1.8, 2.1)
  bursts.forEach((name, i) => plume(p, name, u + i * .03, {cycles: 5, strength: 1.5 * dust, travel: [i % 2 ? -9 - 4 * (i > 1) : 9 + 4 * (i > 1), 11, i > 1 ? 2 : -12]}))
  quiet(p, 'steam_a')
 },
 // Sink back over the hind legs with the tusks low, then step in and rip them upward across the body.
 gore(p, u) {
  const t = u * 2, wind = hold(t, 0, .5, .58, .82), strike = ramp(t, .6, .84) * (1 - ramp(t, 1.15, 1.9)), over = bump(t, .92, .16)
  const stride = ramp(t, .52, .78) - ramp(t, 1.38, 1.74), carried = bump(t, .65, .13) + bump(t, 1.56, .18)
  p.move('heart', 1.6 * wind - 1.4 * strike, -2.4 * wind - 1 * strike, 5 * wind - 6 * strike)
  p.turn('heart', -2.5 * wind + 6 * strike + over, -5 * wind + 5 * strike, 3 * wind - 3 * strike)
  stand(p, {front_right: {y: 3.6 * carried, z: -6.4 * stride, tilt: -10 * carried}})
  p.turn('neck', -2 * wind + 6 * strike + over, -5 * wind + 6 * strike, 2 * wind - 3 * strike)
  p.move('head', 0, 0, -2 * strike)
  p.turn('head', -2 * wind + 13 * strike + 3 * over, -7 * wind + 10 * strike, 5 * wind - 8 * strike)
  curl(p, [6, 9, 11, 12, 12, 9, 6], wind)
  curl(p, [12, 13, 14, 13, 8, -4, -10], strike)
  p.turn('jaw', -10 * strike)
  ears(p, -1 * wind + 26 * strike, 6 * strike)
  tail(p, 18 * strike - 4 * wind, 10 * wind - 12 * strike, 14 * wind - 16 * strike)
  coat(p, 3 * wind - 3 * strike, 2 + 3 * over, -5 * wind + 7 * strike - 4 * bump(t, 1.3, .3))
  p.turn('camp', 1.5 * wind - 2.5 * strike, 0, 2 * wind - 2 * strike)
  lamps(p, 9 * wind - 16 * hold(t, .62, .84, .9, 1.2) + 9 * bump(t, 1.35, .3), 5 * wind - 5 * strike, 4)
  p.turn('pole', 2 * wind - 4 * over)
  banner(p, u, 4, 1.2)
  calm(p)
 },
 trumpet(p, u) {
  const t = u * 3.2, dip = hold(t, 0, .3, .4, .85), k = hold(t, .36, 1, 2.35, 3.1), call = hold(t, .85, 1.05, 2.15, 2.5), shake = call * wave(t, 0, 5)
  p.move('heart', 0, -2.8 * dip - 1.2 * k + .5 * shake, 1.4 * dip + 1.6 * k)
  p.turn('heart', -2 * dip + 4.5 * k + .5 * shake)
  stand(p)
  p.turn('neck', -2 * dip + 7 * k, 0, .8 * shake)
  p.move('head', 0, 0, -1.5 * k)
  p.turn('head', -3 * dip + 12 * k + 1.2 * shake, 3 * k * wave(t, 0, .6), 1.4 * shake)
  curl(p, [3, 4, 5, 6, 8, 8, 6], dip)
  curl(p, [23, 28, 27, 24, 7, -30, -44], k)
  for (let i = 0; i < 7; i++) p.turn('trunk_' + i, 1.6 * k * wave(t, i * .1, 1.2), 0, (.5 + i * .5) * k * wave(t, i * .08, 1.2) + .8 * shake)
  p.turn('jaw', -15 * k + 2 * shake)
  ears(p, -6 * dip + 32 * k + 7 * call * wave(t, 0, 2.5), 9 * k)
  tail(p, 26 * k, 5 * call * wave(t, 0, 2.5), 8 * call * wave(t, .12, 2.5))
  coat(p, .8 * shake, 2 * dip + 3 * k + 1.4 * call * wave(t, .1, 2.5), 4 * dip - 4 * k)
  p.turn('camp', 1.5 * dip - 2 * k, 0, .7 * shake)
  lamps(p, 5 * dip - 9 * k + 5 * call * wave(t, 0, 2.5), 0, 3)
  p.turn('pole', 1.2 * shake)
  banner(p, u, 5)
  blink(p, .55 * hold(t, .8, 1, 2.2, 2.5))
  for (const name of bursts) quiet(p, name)
  plume(p, 'steam_a', u, {cycles: 7, strength: 1.5 * call, travel: [0, -4, -18]})
 },
 hit(p, u) {
  const k = ramp(u, 0, .24) * (1 - ramp(u, .3, .74)) - .22 * bump(u, .82, .18), late = ramp(u, .08, .38) * (1 - ramp(u, .42, .86)) - .2 * bump(u, .88, .12)
  p.move('heart', -1.6 * k, -2.6 * k, 4.4 * k)
  p.turn('heart', 3.4 * k, 2 * k, 4 * k)
  stand(p)
  p.turn('neck', 3 * k, 6 * k, 3 * k)
  p.move('head', 0, 0, -1.5 * k)
  p.turn('head', 8 * k, 8 * late, 5 * k)
  curl(p, [7, 8, 9, 9, 8, 6, 4], late)
  ears(p, 28 * k, 6 * k)
  tail(p, 14 * k, 10 * late, 12 * late)
  coat(p, -3 * late, 5 * k, -6 * late)
  p.turn('camp', -2 * k, 0, -3.4 * late)
  lamps(p, 17 * late, -4 * late, 5 * abs(late))
  p.turn('pole', -4 * late)
  for (let i = 0; i < 4; i++) p.turn('flag_' + i, 0, 9 * late)
  blink(p, max(0, k))
  calm(p)
 },
 // A foreleg gives way, the load on the back sways past the feet and pulls the whole mammoth over on its right side.
 // Feet, tusk and camp deck carry it on the floor. The trunk comes down last.
 death(p, u) {
  const start = hold(u, 0, .06, .1, .2), buckle = hold(u, .07, .2, .26, .42), tip = drop((u - .26) / .3)
  const settle = ramp(u, .55, .72), rest = ramp(u, .68, .92), jolt = bump(u, .62, .06), reel = bump(u, .22, .14)
  p.move('root', 30 * tip)
  p.turn('root', 0, 0, -4 * reel + 73.5 * tip - 3 * jolt)
  p.move('heart', -1 * reel, .6 * start - 1 * buckle, 1.4 * start - 1 * buckle)
  p.turn('heart', 3 * start - 2.4 * buckle, 0, -1.5 * reel)
  stand(p, {
   front_left: {y: 1.5 * tip, z: -4 * tip, tilt: 8 * tip}, front_right: {y: 3 * bump(u, .16, .07), z: 3 * tip, tilt: -6 * tip},
   rear_left: {y: 1.5 * tip, z: 4 * tip, tilt: -8 * tip}, rear_right: {z: -2 * tip}
  })
  for (const name of ends) p.turn('leg_' + name + '_left', 0, 0, -7 * settle + 4 * jolt)
  p.turn('neck', 4 * start - 2 * buckle + 3 * tip, 0, -3 * reel + 6 * settle - 3 * jolt)
  p.move('head', 0, 0, -1.5 * start - 1.5 * tip)
  p.turn('head', 6 * start - 2 * buckle + 4 * tip - 3 * settle, 0, -4 * reel + 9 * settle - 5 * jolt)
  curl(p, [8, 9, 10, 10, 8, 2, -4], start)
  curl(p, [10, 11, 12, 10, 2, -8, -14], hold(u, .24, .4, .5, .74))
  curl(p, [2, 2, 0, -4, -8, -14, -18], rest)
  for (let i = 0; i < 7; i++) p.turn('trunk_' + i, 0, 0, -[3, 6, 10, 12, 11, 8, 5][i] * drop((u - .56 - i * .012) / .2))
  p.turn('jaw', -10 * start - 6 * tip + 4 * rest)
  p.turn('ear_left', 0, 14 * start + 24 * tip * (1 - rest), 14 * jolt - 6 * rest)
  p.turn('ear_right', 0, -10 * start, 0)
  tail(p, 6 * start, -8 * reel - 20 * settle, -10 * reel - 14 * settle)
  coat(p, -3 * reel, 2 * buckle + 3 * jolt)
  p.turn('camp', 0, 0, -2 * reel + 1.5 * jolt)
  p.turn('lantern_left', 0, 0, -6 * reel - 10 * tip - 4 * jolt)
  p.move('lantern_right', 2 * tip)
  p.turn('lantern_right', 0, 0, -8 * reel * (1 - tip) + 13 * tip)
  p.turn('pole', 0, 0, -3 * reel + 3 * jolt)
  for (let i = 0; i < 4; i++) p.turn('flag_' + i, 0, (7 + i * 4) * wave(u, i * .14, 4) * (1 - rest), -5 * reel - 14 * settle)
  for (const s of sides) p.grow('eye_' + side(s), 1, 1 - .9 * ramp(u, .6, .76), 1)
  calm(p)
  return 1
 }
}
