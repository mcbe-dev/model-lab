import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {rotate} from '../rig.mjs'
import {wave, ramp, stops, accent, wobble, hit, death} from '../curves.mjs'

const {sin, cos, PI, max, min, hypot, atan2, asin, floor, round} = Math

export const id = 'ribbon_koi'

// Cobalt patches as ellipsoids in model space: centre, then radii. They wrap from the back onto
// one flank or the other, so the two sides of the fish never match.
const patches = [
 [.8, 28, -15.5, 3.4, 4, 3.6], [-3, 30, -3, 6.6, 6, 6.6], [-7, 21.5, -2, 5, 6.6, 7.4], [6.5, 27.5, 5.5, 5.4, 5, 4.6],
 [5, 17.5, 9, 3, 3.4, 3.4], [-3.4, 26, 12, 3.2, 3.6, 3], [0, 23.5, 17, 4.4, 5, 2.6], [5.6, 24, -13, 2.4, 2.2, 1.6]
]
const dyed = (x, y, z) => patches.some(([a, b, c, r, s, t]) => ((x - a) / r) ** 2 + ((y - b) / s) ** 2 + ((z - c) / t) ** 2 < 1)
// A fin is a fan of rays: how far the point where they meet lies behind and beside the root, the
// angles of the first and last ray, the number of rays and their lengths at both ends and the middle.
const fans = {
 dorsal: [16, -4, 16, 58, 7, 13.5, 15, 10], pectoral: [6, 2, -14, 58, 5, 14.5, 13, 7],
 pelvic: [5, 1.5, -10, 54, 4, 10, 9, 5], anal: [5, 0, 4, 56, 4, 9, 8, 5], tail: [4, -1.5, 4, 60, 6, 9, 15, 21]
}

// `koi_skin` and `koi_head` carry the centre and size of their box, so scales and patches run on
// across every seam of the body.
export const paints = ({ramps, cutouts, clamp, cluster, hash, motif, gilt, glaze}) => {
 const {marble, cobalt, petal, gold, maw} = ramps
 cutouts.add('koi_fan')
 function place(f, spec) {
  const [a, b, c, w, h, d] = spec.split(',').map(Number), {x, y, W, H, side} = f
  const across = side === 3 ? W - x : x, along = side === 0 ? W - x : side === 2 ? x + 1 : side === 4 ? H - y : y + 1
  return [
   side === 0 ? a - w / 2 : side === 2 ? a + w / 2 : a - w / 2 + (side === 3 ? across - .5 : across + .5),
   side === 4 ? b + h / 2 : side === 5 ? b - h / 2 : b + h / 2 - y - .5,
   side === 1 ? c - d / 2 : side === 3 ? c + d / 2 : c - d / 2 + along - .5
  ]
 }
 function light(f, Y) {
  const n = cluster(f.x, f.y, f.W, f.H, f.side + 2)
  return (n > .8 ? 1 : n < .2 ? -1 : 0) + (f.side < 4 && f.y === 0 ? 1 : 0) - (f.side === 3 ? 1 : 0)
 }
 function skin(f, spec) {
  const [X, Y, Z] = place(f, spec), {side} = f, grain = light(f, Y)
  if (side === 0 || side === 2) {
   const u = floor(Z + 7.5), v = floor(27.5 - Y), art = motif(u, v, 11, 9, 0)
   if (art) return side === 2 ? cobalt[art > .6 ? 4 : art > .3 ? 3 : 2] : marble[art > .6 ? 7 : art > .3 ? 6 : 5]
   if (side === 0 && motif(u - 1, v - 1, 11, 9, 0)) return cobalt[0]
   if (side === 2 && hypot(Z + 2, (Y - 22) * 1.15) < 6.4) return marble[clamp(6 + grain, 7)]
  }
  // Scales three texels long and four wide in staggered rows, each wholly dyed or wholly bare.
  const girth = side > 3 ? X + 40 : 60 - Y, row = floor((Z + 40) / 3), r = floor(Z + 40) % 3
  const at = floor(girth) + row % 2 * 2, c = at % 4, rim = r === 2 ? c === 1 || c === 2 : r === 1 && (c === 0 || c === 3)
  const mid = floor(at / 4) * 4 + 2 - row % 2 * 2, cz = row * 3 - 38.5
  const [sx, sy] = side > 3 ? [mid - 40, Y] : [X, 60 - mid], n = hash(row, floor(at / 4), side)
  if (dyed(sx, sy, cz)) return cobalt[clamp((rim ? 4 : r === 0 ? 1 : 2) + (side === 4 ? 1 : 0) + (n > .75 ? 1 : 0) + min(0, grain), 5)]
  const belly = side === 5 || Y < 18
  if (belly) return marble[clamp((side === 5 ? 5 : 6) + (floor(Z + 40) % 3 === 2 ? -1 : 0) + grain, 7)]
  if (rim) return marble[Y > 25 ? 2 : Y > 21 ? 3 : 4]
  return marble[clamp((r === 0 ? 5 : 6) + (n > .8 ? 1 : n < .16 ? -1 : 0) + max(0, grain), 7)]
 }
 // The head is bare porcelain with a painted crown.
 function head(f, spec) {
  const [X, Y, Z] = place(f, spec), {side, y, H} = f, grain = light(f, Y), rough = (hash(round(X), round(Z), 3) - .5) * .9
  if (dyed(X + rough, Y, Z + rough)) return cobalt[clamp(2 + grain + (side === 4 ? 1 : 0), 5)]
  if (side === 5) return marble[clamp(5 + grain, 6)]
  return marble[clamp((Y < 19 ? 5 : 6) + grain - (side < 4 && y === H - 1 && H > 3 ? 1 : 0), 7)]
 }
 // A fin membrane between its rays, dark at the root and pale at the rim, split near the end.
 function fan(f, name, from = 0, flip) {
  const {side, x, y, W, H} = f
  if (side !== 0 && side !== 2) return
  const back = (side === 2 ? x : W - 1 - x) + .5, [behind, beside, first, last, rays, ...lengths] = fans[name]
  const [out, over] = name === 'tail' ? [back, flip ? y + .5 : H - y - .5] : name === 'dorsal' ? [H - y - .5, back] : [y + .5, back]
  const o = out + Number(from) + behind, t = over - beside, at = (atan2(t, o) * 180 / PI - first) / (last - first) * rays
  if (at < 0 || at >= rays) return
  const ray = floor(at), c = at - ray, k = (ray + .5) / rays, [a, b, d] = lengths
  const full = (k < .5 ? a + (b - a) * k * 2 : b + (d - b) * (k * 2 - 1)) + (hash(ray, rays) - .5) * 1.6
  const r = hypot(o, t) - behind, gap = c > .66, end = gap ? full * .62 : full
  if (r > end) return
  const reach = r / full
  if (gap) return petal[clamp(reach * 4, 3)]
  return petal[clamp(1.2 + reach * 5.4, 7)]
 }
 return {
  koi_skin: skin, koi_head: head, koi_fan: fan,
  // A gill plate: smooth, with a shaded groove in front of its gilt edge.
  koi_gill(f) {
   const {x, y, W, H, side} = f, along = side === 0 ? W - 1 - x : x, n = cluster(x, y, W, H, side)
   if (side !== 0 && side !== 2) return marble[5 + (n > .6 ? 1 : 0)]
   if (along === W - 1) return marble[3]
   const mark = ['.cc.', 'c..c', 'c.cc', '.c..', '..c.'][y - 2]?.[along]
   if (mark === 'c') return cobalt[y < 4 ? 4 : 3]
   return marble[clamp((y < H / 2 ? 7 : 6) - (n > .75 ? 1 : 0), 7)]
  },
  // A side eye with a golden ring, a deep pupil and one sparkle.
  koi_eye(f) {
   const {x, y, W, side} = f
   if (side !== 0 && side !== 2) return side === 1 && (x === 0 || x === W - 1) ? [cobalt[1], gold[3], maw[0], ramps.glow[2]][y] : side === 1 && y ? marble[7 - y % 2] : cobalt[side === 4 ? 3 : 1]
   const c = ['.EE.', 'ELkE', 'EkkI', '.II.'][y][side === 0 ? W - 1 - x : x]
   return {'.': cobalt[1], E: gold[y ? 3 : 4], L: 'ffffff', k: maw[0], I: ramps.glow[2]}[c]
  },
  koi_ray(f, tone) {
   const {x, y, W, H, side} = f, k = side < 4 ? 1 - y / H : side === 4 ? 1 : 0
   return y < 1 && side < 4 ? marble[7] : (tone === 'gold' ? gold : petal)[clamp(2 + k * 3 + (cluster(x, y, W, H, side) > .7 ? 1 : 0), tone === 'gold' ? 4 : 6)]
  },
  // Soft lips around a dark mouth line.
  koi_lip(f, lower) {
   const {x, y, W, H, side} = f
   if (side === (lower ? 4 : 5)) return maw[(x + y) % 2]
   if (side === 1 && !lower && y === H - 1 && x > 0 && x < W - 1) return cobalt[x === 1 || x === W - 2 ? 1 : 0]
   const n = cluster(x, y, W, H, side)
   return lower ? marble[side === 1 && y ? 4 : n > .5 ? 6 : 5] : marble[side === 4 || y === 0 ? (n > .3 ? 7 : 6) : n > .5 ? 5 : 4]
  },
  koi_snout(f) {
   const {x, y, W, H, side} = f
   if (side === 4 && y === H - 2 && (x === 1 || x === W - 2)) return cobalt[1]
   return marble[clamp((side === 4 || y === 0 ? 7 : 6) - (cluster(x, y, W, H, side) > .7 ? 1 : 0), 7)]
  },
  koi_barbel: f => f.side < 4 && f.y > f.H - 3 ? gold[4 - f.y % 2] : marble[6 - (f.y % 3 === 2 ? 1 : 0)]
 }
}

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A koi swims through moonlight as if it were water. Its two ribbons write the names of visitors above the pool.',
  role: 'Creature', health: 18, collision: {width: 1.1, height: 1.4}, yaw: .98, pitch: .2, floats: true
 })
 const skin = (x, y, z, w, h, d, turn, style = 'koi_skin') => box(style + ':' + [x, y, z, w, h, d], x, y, z, w, h, d, turn)
 const face = (x, y, z, w, h, d, turn) => skin(x, y, z, w, h, d, turn, 'koi_head')
 // Three crossed boxes round off each stretch of the body.
 bone('heart', 0, 22, 0, null)
 skin(0, 21.5, -4.5, 13, 9, 12)
 skin(0, 22, -5, 11, 13, 13)
 skin(0, 22.5, -4, 7, 16, 12)
 skin(0, 28.4, -9, 6, 3, 6, {pitch: -20})
 skin(0, 21.5, 4, 11, 8, 7)
 skin(0, 22, 4.5, 9, 12, 8)
 skin(0, 22.6, 5, 5, 14, 9, {pitch: 5})

 bone('waist', 0, 22, 8)
 skin(0, 21.8, 10.5, 9, 7, 8)
 skin(0, 22, 10.5, 7, 10, 8)
 skin(0, 22.4, 10.5, 4, 12, 8, {pitch: 7})
 bone('stem', 0, 22, 14, 'waist')
 skin(0, 22, 16, 6, 4, 7)
 skin(0, 22, 16, 5, 6, 7)
 skin(0, 22.2, 15.5, 3, 8, 7, {pitch: 6})
 bone('tail', 0, 22, 19.5, 'stem')
 box('collar', 0, 22, 20, 7, 8, 3)
 box('glaze', 0, 22, 22, 4, 5, 3)
 // The clasp ties both ribbons to the tail stem.
 for (const s of sides) {
  box('glaze', s * 3.8, 22, 21, 2, 4, 4, {yaw: s * 8})
  box('brass', s * 4.4, 22, 20, 2, 2, 2)
 }
 for (const [name, s] of [['up', 1], ['low', -1]]) {
  const flip = s < 0 ? ':low' : '', yaw = s * 3, a = yaw * PI / 180
  bone('lobe_' + name, 0, 22, 22, 'tail')
  box('koi_fan:tail:0' + flip, 4 * sin(a), 22 + s * 9, 22 + 4 * cos(a), 0, 18, 8, {yaw})
  bone('lobe_' + name + '_tip', 8 * sin(a), 22, 22 + 8 * cos(a), 'lobe_' + name)
  box('koi_fan:tail:8' + flip, 13 * sin(a), 22 + s * 10, 22 + 13 * cos(a), 0, 20, 10, {yaw})
 }

 bone('dorsal', 0, 29, -4)
 box('koi_fan:dorsal', 0, 33.5, 4, 0, 8, 22)
 box('koi_ray', 0, 34.5, -4.2, 1, 12, 2, {pitch: 18})
 box('koi_ray', 0, 32.5, .5, 1, 7, 1, {pitch: 26})
 box('brass', 0, 29.8, -6.4, 2, 3, 4, {pitch: 18})
 bone('dorsal_tip', 0, 37.5, 2, 'dorsal')
 box('koi_fan:dorsal:8', 0, 41, 4, 0, 7, 22)

 for (const s of sides) {
  fin('fin_' + side(s), 'pectoral', [s * 5.5, 18.5, -6], {yaw: s * 16, roll: s * 62}, -s * 22, 7, 8, 14)
  fin('pelvic_' + side(s), 'pelvic', [s * 3.5, 15.5, 5], {yaw: s * 8, roll: s * 38}, -s * 14, 5, 5, 10)
  use('fin_' + side(s))
  box('brass', s * 6, 18.5, -5, 2, 3, 3, {roll: s * 40})
 }
 bone('anal', 0, 17, 11, 'waist')
 box('koi_fan:anal', 0, 12.5, 14, 0, 9, 9)

 bone('head', 0, 22, -10)
 face(0, 21.5, -13.5, 11, 8, 7)
 face(0, 21.5, -13.5, 9, 11, 7)
 face(0, 26.4, -14, 7, 4, 9, {pitch: -17})
 face(0, 21.5, -18, 8, 7, 5)
 box('koi_snout', 0, 24, -18.5, 6, 3, 6, {pitch: -24})
 box('koi_lip', 0, 21, -21.5, 5, 2, 4, {pitch: -6})
 for (const s of sides) {
  box('ivory', s * 2.8, 19.8, -20.7, 2, 2, 3, {roll: s * 24})
  box('koi_eye', s * 4.6, 23.5, -16.5, 3, 4, 4, {yaw: s * 10})
  bone('gill_' + side(s), s * 5.5, 21.5, -13, 'head')
  box('koi_gill', s * 6.5, 21, -11.5, 1, 8, 5, {yaw: s * 6})
  box('brass', s * 6.8, 21, -8.6, 1, 6, 1)
  box('brass', s * 6.7, 24.5, -9.4, 1, 2, 1)
  box('brass', s * 6.7, 17.5, -9.4, 1, 2, 1)
  bone('barbel_' + side(s), s * 3.4, 19.5, -21, 'head')
  box('koi_barbel', s * 4.4, 17.3, -20.6, 1, 5, 1, {roll: s * 24, pitch: -12})
 }
 bone('jaw', 0, 19, -17, 'head')
 face(0, 18, -18.5, 6, 2, 5)
 box('koi_lip:low', 0, 19.1, -21, 4, 2, 3)

 for (const s of sides) {
  const yaw = s * 8, a = yaw * PI / 180, y = s > 0 ? 32 : 16
  for (let i = 0; i < 5; i++) {
   const at = d => [s * 4.5 + sin(a) * d, y, 21 + cos(a) * d]
   bone('ribbon_' + side(s) + '_' + i, ...at(i * 11), i ? 'ribbon_' + side(s) + '_' + (i - 1) : 'tail')
   box('sash:' + s + ':' + i, ...at(i * 11 + 5.5), 0, 24, 11, {yaw})
  }
 }

 // A fan in two panes. The outer one hangs from a hinge along the edge of the inner one.
 function fin(name, art, [x, y, z], turn, droop, inner, outer, depth) {
  const lead = depth / 2 - 1
  bone(name, x, y, z)
  box('koi_fan:' + art, x, y - inner / 2, z + lead, 0, inner, depth, {...turn, pivot: [x, y, z]})
  const [a, b, c] = rotate([0, -inner, 0], radians(turn)), edge = [x + a, y + b, z + c]
  bone(name + '_tip', ...edge, name)
  box('koi_fan:' + art + ':' + inner, edge[0], edge[1] - outer / 2, edge[2] + lead, 0, outer, depth, {...fold(turn, droop), pivot: edge})
 }
}
const radians = ({pitch = 0, yaw = 0, roll = 0}) => [pitch, yaw, roll].map(v => v * PI / 180)
// The turn of a pane that is bent about the lengthwise edge of a pane turned by `turn`.
function fold(turn, bend) {
 const [x, y, z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => rotate(rotate(axis, [0, 0, bend * PI / 180]), radians(turn)))
 const [pitch, yaw, roll] = [atan2(y[2], z[2]), asin(-x[2]), atan2(x[1], x[0])].map(v => v * 180 / PI)
 return {pitch, yaw, roll}
}

// One bend travels down the spine: every joint follows the one ahead of it and swings wider.
const spine = [['waist', 0, .5], ['stem', .11, .8], ['tail', .22, 1], ['lobe_up', .32, .7], ['lobe_low', .35, .7], ['lobe_up_tip', .43, .8], ['lobe_low_tip', .46, .8]]
function swish(p, u, amount, delay = 0, cycles = 1) {
 for (const [name, late, share] of spine) p.turn(name, 0, amount * share * wave(u, delay + late, cycles))
}
function ribbons(p, u, amount, delay = 0, cycles = 1) {
 for (const s of sides) for (let i = 0; i < 5; i++) {
  p.turn('ribbon_' + side(s) + '_' + i, 0, amount * (.7 + i * .12) * wave(u, delay + i * .15 + (s > 0 ? 0 : .1), cycles))
 }
}
// Raise (+) or fold (-) a fin on side `s`, sweep it back and twist it about its own length.
function paddle(p, name, s, lift, sweep = 0, twist = 0, tip = 0) {
 p.turn(name + side(s), -sweep, s * twist, s * lift)
 p.turn(name + side(s) + '_tip', 0, 0, s * tip)
}
function gulp(p, open, flare = 0) {
 p.turn('jaw', -16 * open)
 for (const s of sides) {
  p.turn('gill_' + side(s), 0, s * 9 * flare)
  p.turn('barbel_' + side(s), 8 * open, 0, s * 10 * open)
 }
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'swim', length: 1.6, loop: true, travel: true},
  {key: 'leap', length: 2.4, gesture: true}, hit(), death(2.6)
 ],
 idle(p, u) {
  // Two slow mouthfuls, then a look to one side.
  const sip = accent(u, .16, .08, .1) + .7 * accent(u, .42, .08, .1), puff = accent(u, .27, .08, .12) + .7 * accent(u, .53, .08, .12)
  const look = ramp(u, .56, .68) * (1 - ramp(u, .82, .96))
  p.move('heart', 0, 1.3 * wave(u, .1))
  p.turn('heart', 1.6 * wave(u, .3), 2.2 * wave(u, .9) + 4 * look, 1.6 * wave(u, .4))
  p.turn('head', 2.5 * sip - 2 * look, 7 * look)
  gulp(p, sip, puff)
  swish(p, u, 8)
  p.turn('dorsal', 0, 0, 2.5 * wave(u, .15))
  p.turn('dorsal_tip', 0, 0, 7 * wave(u, .28))
  p.turn('anal', 0, 5 * wave(u, .3))
  for (const s of sides) {
   const late = s > 0 ? 0 : .32
   paddle(p, 'fin_', s, 13 * wave(u, late, 2), 7 * wave(u, late + .25, 2), 12 * wave(u, late + .2, 2), 12 * wave(u, late + .18, 2))
   paddle(p, 'pelvic_', s, 8 * wave(u, late + .3), 0, 0, 8 * wave(u, late + .45))
  }
  ribbons(p, u, 7, .38)
 },
 swim(p, u) {
  p.move('heart', 1.1 * wave(u, .02), 1.5 + .5 * wave(u, .2, 2))
  p.turn('heart', 0, 5 * wave(u, .86), 4 * wave(u, .1))
  p.turn('head', 0, -5 * wave(u, .98))
  gulp(p, .3 + .3 * wave(u, .1), .3 + .3 * wave(u, .35))
  swish(p, u, 17, .04)
  p.turn('dorsal', -5, 0, -3 * wave(u, .12))
  p.turn('dorsal_tip', 0, 0, 10 * wave(u, .3))
  p.turn('anal', 0, 9 * wave(u, .22))
  for (const s of sides) {
   const tilt = s * wave(u, .12)
   paddle(p, 'fin_', s, -14 + 10 * tilt, 22 + 5 * wave(u, .3), 6 * tilt, 12 * s * wave(u, .3))
   paddle(p, 'pelvic_', s, -8 + 6 * tilt, 16, 0, 9 * s * wave(u, .42))
  }
  ribbons(p, u, 11, .4)
 },
 leap(p, u) {
  // Coil, burst, hang, dive and glide out.
  const coil = stops(u, [[0, 0], [.17, 1], [.21, 1], [.31, -.75], [.44, .25], [.6, 0]])
  const high = stops(u, [[0, 0], [.17, -2.5], [.21, -1], [.31, 14], [.43, 25], [.54, 25], [.76, 2.5], [.85, -.5], [1, 0]])
  const rise = t => stops(t, [[0, 0], [.17, -7], [.21, -7], [.33, 40], [.47, 6], [.53, -4], [.65, -40], [.78, 4], [.9, -2], [1, 0]]), nose = rise(u)
  const spin = stops(u, [[.22, 0], [.46, 150], [.53, 158], [.74, 0]])
  const flare = stops(u, [[0, 0], [.16, .5], [.28, -1], [.42, 1], [.55, 1], [.66, -.9], [.82, .8], [1, 0]])
  const beat = ramp(u, .55, .66) * (1 - ramp(u, .84, 1))
  p.move('heart', 0, high, stops(u, [[0, 0], [.18, 3], [.5, -8], [.74, -10], [1, 0]]))
  p.turn('heart', nose, 10 * coil, spin)
  p.turn('head', -.12 * nose, 12 * coil)
  gulp(p, max(0, flare) * .8, max(0, flare))
  for (const [name, late, share] of spine) p.turn(name, 0, -16 * share * stops(u - late * .16, [[0, 0], [.17, 1], [.21, 1], [.31, -.9], [.44, .5], [.6, 0]]) + 13 * share * beat * wave(u, .1 + late, 3))
  // The spine arches with the climb, and each stretch of ribbon follows the path of the one ahead.
  for (const name of ['waist', 'stem', 'tail']) p.turn(name, -.16 * nose)
  for (const s of sides) for (let i = 0, last = .52 * nose; i < 5; i++) {
   const next = .5 * rise(u - .03 * (i + 1))
   p.turn('ribbon_' + side(s) + '_' + i, next - last)
   last = next
  }
  p.turn('dorsal', -7 * flare)
  p.turn('dorsal_tip', 0, 0, 14 * coil)
  for (const s of sides) {
   paddle(p, 'fin_', s, 24 * flare, -18 * min(0, flare), 0, 16 * stops(u - .05, [[0, 0], [.16, .5], [.28, -1], [.42, 1], [.55, .8], [.66, -.8], [.82, .8], [.94, 0]]))
   paddle(p, 'pelvic_', s, 16 * flare, -12 * min(0, flare), 0, 8 * flare)
  }
  ribbons(p, u, 11 * ramp(u, .06, .3) * (1 - ramp(u, .8, 1)), .2, 2)
 },
 hit(p, u) {
  const k = accent(u, .2, .2, .8), late = accent(u, .4, .3, .6)
  p.move('heart', 1.5 * k, 2.4 * k, 3 * k)
  p.turn('heart', 5 * k, 15 * k, 11 * k)
  p.turn('head', 5 * k, 10 * k)
  gulp(p, 1.2 * k, k)
  for (const [name, , share] of spine) p.turn(name, 0, -20 * share * (share < .7 || name === 'stem' ? k : late))
  p.turn('dorsal_tip', 0, 0, -16 * late)
  for (const s of sides) {
   paddle(p, 'fin_', s, 20 * k, 0, 0, -14 * late)
   paddle(p, 'pelvic_', s, 14 * k)
   for (let i = 0; i < 3; i++) p.turn('ribbon_' + side(s) + '_' + i, i ? 3 * late : -10 * k, (i ? 9 : -9) * late)
  }
 },
 death(p, u) {
  // The beat falters, the fish rolls onto its side and swings down like a leaf. `m` picks the side.
  const m = -1, life = 1 - ramp(u, .12, .34), roll = ramp(u, .1, .38), calm = 1 - ramp(u, .62, .82), down = ramp(u, .24, .8)
  const swing = sin(2 * PI * 1.5 * (u - .3) / .52) * ramp(u, .28, .4) * calm
  const lag = sin(2 * PI * 1.5 * (u - .37) / .52) * ramp(u, .32, .45) * (1 - ramp(u, .7, .88))
  const rest = ramp(u, .62, .86), last = ramp(u, .7, .97), trail = ramp(u, .16, .4) * (1 - last)
  p.move('heart', 6 * m * swing, 0)
  p.turn('heart', 5 * lag, 5.4 * m * swing, m * (88 * roll + 15 * swing))
  p.turn('head', 0, m * (-4 * rest - 3 * lag))
  gulp(p, .5 * accent(u, .14, .1, .14) + .45 * accent(u, .5, .1, .16) + .3 * rest, .4 * accent(u, .22, .1, .14))
  swish(p, u, 16 * life, 0, 2.4)
  for (const [name, , share] of spine) p.turn(name, 0, m * (7 * share * lag - 2 * share * rest))
  p.turn('dorsal_tip', 0, 0, m * (12 * lag + 6 * rest))
  for (const s of sides) {
   const under = s === -m
   paddle(p, 'fin_', s, (under ? -56 : -64) * rest + (under ? -40 : -20) * roll * (1 - rest) + 9 * lag, 0, 0, (under ? 14 : -10) * roll + 10 * lag)
   paddle(p, 'pelvic_', s, -34 * roll + 6 * lag, 0, 0, 8 * roll)
   // The ribbons stream upward while the fish sinks and come to rest after it.
   const lay = under ? [6, 6, 1, 0, 0] : [-14, -2, 4, 3, 1], drag = under ? [20, 6, 5, 4, 3] : [2, 5, 4, 4, 3]
   for (let i = 0; i < 5; i++) {
    const flow = wave(u, .1 + i * .13 + (under ? 0 : .12), 1.6)
    p.turn('ribbon_' + side(s) + '_' + i, 0, m * (lay[i] * last + (drag[i] + 5 * flow) * trail) + 8 * flow * ramp(u, .03, .16) * (1 - ramp(u, .16, .4)))
   }
  }
  p.land(down, /^(?!ribbon)/)
 }
}
