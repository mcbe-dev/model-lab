import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {rotate} from '../rig.mjs'
import {wave, ramp, stops, accent, wobble, hit, death} from '../curves.mjs'

const {sin, cos, PI, max, min, hypot, atan2, asin, abs, floor, round} = Math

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

// How high each painted ribbon runs along its panes. It narrows towards the knot of its tassel.
const sashes = {
 1: [[0, 4], [14, 14], [30, 9], [44, 14.5], [56, 15]],
 '-1': [[0, 16], [14, 8], [30, 4], [44, 9.5], [56, 9]]
}
function course(curve, at) {
 const next = max(1, curve.findIndex(([x]) => x >= at)), [[x0, y0], [x1, y1]] = [curve[next - 1], curve[next]]
 return y0 + (y1 - y0) * (1 - cos(PI * (at - x0) / (x1 - x0))) / 2
}
// `koi_skin` and `koi_head` carry the centre and size of their box, so scales and patches run on
// across every seam of the body.
export const paints = ({ramps, cutouts, clamp, cluster, hash, motif, gilt, glaze}) => {
 const {marble, cobalt, petal, gold, maw} = ramps
 for (const name of ['koi_fan', 'koi_sash', 'koi_tassel']) cutouts.add(name)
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
  return (n > .8 ? 1 : n < .2 ? -1 : 0) + (f.side < 4 && f.y === 0 ? 1 : 0) - (f.side === 3 ? 1 : f.side === 1 ? 2 : 0)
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
  if (rim) return marble[Y > 25 ? 3 : 4]
  return marble[clamp((r === 0 ? 5 : 6) + (n > .8 ? 1 : n < .16 ? -1 : 0) + max(0, grain), 7)]
 }
 // The head is bare porcelain with a painted crown.
 function head(f, spec) {
  const [X, Y, Z] = place(f, spec), {side, y, H} = f, grain = light(f, Y) + (side === 1 ? 2 : 0), rough = (hash(round(X), round(Z), 3) - .5) * .9
  if (dyed(X + rough, Y, Z + rough)) return cobalt[clamp(2 + grain + (side === 4 ? 1 : 0), 5)]
  if (side === 5) return marble[clamp(5 + grain, 6)]
  return marble[clamp((Y < 19 ? 5 : 6) + grain - (side < 4 && y === H - 1 && H > 3 ? 1 : 0), 7)]
 }
 // A fin membrane between its rays, dark at the root and pale at the rim, split near the end.
 function fan(f, name, from = 0, flip) {
  const {side, x, y, W, H} = f
  if (side !== 0 && side !== 2) return
  const back = (side === 2 ? x : W - 1 - x) + .5, [behind, beside, first, last, rays, ...lengths] = fans[name]
  const [out, over] = name === 'tail' ? [back, flip ? y + .5 : H - y - .5] : name === 'dorsal' ? [H - y - .5, back + Number(flip ?? 0)] : [y + .5, back]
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
  // A silk band with a lit edge, a dark hem and slanted bars, like brushwork.
  koi_sash({side, x, y, W, H}, s, segment) {
   if (side !== 0 && side !== 2) return
   const along = Number(segment) * W + (side === 2 ? x : W - 1 - x) + .5, curve = sashes[s]
   const slope = course(curve, along + .5) - course(curve, along - .5)
   const half = (3.1 - along / 40 - max(0, along - 34) * .04) * hypot(1, slope), level = (H - y - .5 - course(curve, along)) / half
   if (abs(level) > 1) return
   if (level > .5) return petal[along > 34 ? 5 : 6]
   if (level < -.5) return cobalt[1]
   return floor((along + level) / 4) % 2 ? petal[4] : cobalt[4]
  },
  // The skirt of a tassel: strands that spread from the knot and end at different lengths.
  koi_tassel({side, x, y, W, H}, turn) {
   if (side !== 0 && side !== 2) return
   const along = side === 2 ? x : W - 1 - x, row = y, middle = (H - 1) / 2, off = abs(row - middle)
   if (off > 1 + along * .5 || along >= W - [0, 2, 1][floor(hash(row, turn, 5) * 3)] - (off > 1.5 ? 1 : 0)) return
   return along === 0 ? gold[3] : row % 2 ? petal[clamp(3 + floor(along / 2), 6)] : cobalt[clamp(3 + floor(along / 3), 5)]
  },
  // A gill plate: smooth, with a shaded groove in front of its gilt edge.
  koi_gill(f) {
   const {x, y, W, H, side} = f, along = side === 0 ? W - 1 - x : x, n = cluster(x, y, W, H, side)
   if (side !== 0 && side !== 2) return marble[5 + (n > .6 ? 1 : 0)]
   if (along === W - 1) return marble[3]
   const mark = ['.cc.', 'c..c', 'c.cc', '.c..', '..c.'][y - 2]?.[along]
   if (mark === 'c') return cobalt[y < 4 ? 4 : 3]
   return marble[clamp((y < H / 2 ? 7 : 6) - (n > .75 ? 1 : 0), 7)]
  },
  // A round bead of an eye that wraps the corner of its socket: gilt ring, deep pupil, one sparkle.
  koi_eye(f, flank) {
   const {x, y, W, side} = f, n = cluster(x, y, W, f.H, side) > .6 ? 1 : 0
   const c = side === 0 || side === 2 ? ['EE...', 'LkE..', 'kkE..', 'kID..', 'DD...'][y][side === 0 ? W - 1 - x : x]
    : side === 1 ? ['.EEE', 'EkkL', 'Ekkk', 'DIkk', '.DDD'][y][flank === 'right' ? W - 1 - x : x] : '.'
   if (c === '.') return marble[side === 4 ? 7 - n : side === 5 ? 4 + (x + y * 2) % 3 % 2 : 6 - n]
   return {E: gold[y ? 3 : 4], D: gold[2], L: 'ffffff', k: maw[0], I: ramps.glow[2]}[c]
  },
  // A full cheek with a soft blue blush.
  koi_cheek(f, flank) {
   const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side), along = side === 0 || side === 1 && flank === 'right' ? W - 1 - x : x
   const mark = side === 1 ? ['....', '..bb', '.bbc', '..bb'][y]?.[along] : side === 0 || side === 2 ? ['.....', 'bb...', 'cbb..', 'bb...'][y]?.[along] : '.'
   if (mark === 'b') return n > .5 ? 'c9c6e4' : 'bbb9e0'
   if (mark === 'c') return '9fa3dc'
   return marble[clamp((side === 5 ? 4 : side === 4 || y === 0 ? 7 : 6) - (n > .7 ? 1 : 0) - (side === 5 ? (x + y * 2) % 3 >> 1 : 0), 7)]
  },
  koi_ray(f, tone) {
   const {x, y, W, H, side} = f, k = side < 4 ? 1 - y / H : side === 4 ? 1 : 0
   return y < 1 && side < 4 ? marble[7] : (tone === 'gold' ? gold : petal)[clamp(2 + k * 3 + (cluster(x, y, W, H, side) > .7 ? 1 : 0), tone === 'gold' ? 4 : 6)]
  },
  // Soft lips: lit on top, shaded where they curl into the mouth.
  koi_lip(f, lower) {
   const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side)
   if (side === (lower ? 4 : 5)) return maw[(x + y) % 2]
   return marble[clamp((side === 4 || y === 0 ? 7 : side === 5 ? 4 : 6) - (n > .6 ? 1 : 0) - (lower && y ? 1 : 0), 7)]
  },
  koi_mouth: f => maw[(f.x + f.y) % 3 ? 0 : 1],
  koi_snout(f) {
   const {x, y, W, H, side} = f
   if (side === 4 && y === H - 2 && (x === 1 || x === W - 2)) return cobalt[1]
   return marble[clamp((side === 4 || y === 0 ? 7 : 6) - (cluster(x, y, W, H, side) > .7 ? 1 : 0), 7)]
  },
  // A cobalt whisker that deepens from the lip outwards and ends in a gilt drop.
  koi_barbel: (f, tip) => tip ? f.side === 5 || f.side < 4 && f.y > f.H - 3 ? gold[4 - f.y % 2] : cobalt[f.side < 4 && f.y < 2 ? 3 : 4] : cobalt[f.side < 4 ? 5 - floor(f.y / 2) : 4]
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
 bone('loin', 0, 22, 1)
 skin(0, 21.5, 4, 11, 8, 7)
 skin(0, 22, 4.5, 9, 12, 8)
 skin(0, 22.6, 5, 5, 14, 9, {pitch: 5})

 bone('waist', 0, 22, 8, 'loin')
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

 // The back fin is cut where the body bends, so each half stays on its own stretch of the back.
 for (const [name, parent, z, d, from] of [['dorsal', 'heart', -2, 10, 0], ['sail', 'loin', 9, 12, 10]]) {
  bone(name, 0, 29, -4, parent)
  box('koi_fan:dorsal:0:' + from, 0, 33.5, z, 0, 8, d)
  bone(name + '_tip', 0, 37.5, 2, name)
  box('koi_fan:dorsal:8:' + from, 0, 41, z, 0, 7, d)
 }
 use('dorsal')
 box('koi_ray', 0, 34.5, -4.2, 1, 12, 2, {pitch: 18})
 box('koi_ray', 0, 32.5, .5, 1, 7, 1, {pitch: 26})
 box('brass', 0, 29.8, -6.4, 2, 3, 4, {pitch: 18})

 for (const s of sides) {
  fin('fin_' + side(s), 'pectoral', [s * 5.5, 18.5, -6], {yaw: s * 16, roll: s * 62}, -s * 22, 7, 8, 14, 'heart')
  fin('pelvic_' + side(s), 'pelvic', [s * 3.5, 15.5, 5], {yaw: s * 8, roll: s * 38}, -s * 14, 5, 5, 10, 'loin')
  use('fin_' + side(s))
  box('brass', s * 6, 18.5, -5, 2, 3, 3, {roll: s * 40})
 }
 bone('anal', 0, 17, 11, 'waist')
 box('koi_fan:anal', 0, 12.5, 14, 0, 9, 9)

 bone('head', 0, 22, -10)
 face(0, 21.5, -13.5, 11, 8, 7)
 face(0, 21.5, -13.5, 9, 11, 7)
 face(0, 26.4, -14, 7, 4, 9, {pitch: -17})
 // A narrow nose runs down between the eyes to a broad mouth with full cheeks.
 face(0, 22.8, -18.5, 5, 6, 6)
 box('koi_snout', 0, 25, -18.8, 5, 3, 6, {pitch: -20})
 face(0, 19.6, -18.2, 8, 4, 5)
 box('koi_mouth', 0, 19.6, -21.2, 5, 2, 3)
 box('koi_lip', 0, 21, -21.6, 6, 2, 3)
 for (const s of sides) {
  use('head')
  box('koi_lip:corner', s * 3.3, 19.7, -21.1, 2, 2, 3, {roll: s * 26})
  box('koi_cheek:' + side(s), s * 4.5, 20, -17.7, 4, 4, 5, {yaw: s * 16})
  box('koi_eye:' + side(s), s * 4.5, 24, -16.9, 4, 5, 5, {yaw: s * 14})
  bone('gill_' + side(s), s * 5.5, 21.5, -13, 'head')
  box('koi_gill', s * 6.2, 21, -11.5, 1, 8, 5, {yaw: s * 6})
  box('brass', s * 6.8, 21, -8.6, 1, 6, 1)
  box('brass', s * 6.7, 24.5, -9.4, 1, 2, 1)
  box('brass', s * 6.7, 17.5, -9.4, 1, 2, 1)
  const lip = [s * 3.9, 20.1, -21.3], out = {pitch: -8, roll: s * 60}, [a, b, c] = rotate([0, -4, 0], radians(out)), end = [lip[0] + a, lip[1] + b, lip[2] + c]
  bone('barbel_' + side(s), ...lip, 'head')
  box('koi_barbel', lip[0], lip[1] - 2, lip[2], 1, 5, 1, {...out, pivot: lip})
  bone('barbel_' + side(s) + '_tip', ...end, 'barbel_' + side(s))
  box('koi_barbel:tip', end[0], end[1] - 2, end[2], 1, 5, 1, {pitch: 6, roll: s * 14, pivot: end})
 }
 bone('jaw', 0, 19, -17, 'head')
 face(0, 17.9, -18.3, 6, 2, 5)
 box('koi_lip:low', 0, 18.1, -21.2, 5, 2, 3)

 // The ribbons lie aslant, so they show from above as well as from the side. Each pane hinges
 // where the silk crosses its edge, so the band stays whole however it bends.
 for (const s of sides) {
  const turn = {yaw: s * 11, roll: slant}, name = 'ribbon_' + side(s), root = [s * 4.5, 22, 21]
  const at = (d, y = 0) => rotate([0, y, d], radians(turn)).map((v, i) => v + root[i]), level = d => s * 8 - 10 + course(sashes[s], d)
  for (let i = 0; i < 5; i++) {
   bone(name + '_' + i, ...at(i * 11, level(i * 11)), i ? name + '_' + (i - 1) : 'tail')
   box('koi_sash:' + s + ':' + i, ...at(i * 11 + 5.5, s * 8), 0, 20, 11, turn)
  }
  bone(name + '_tassel', ...at(54, level(54)), name + '_4')
  box('brass', ...at(54.5, level(54)), 2, 3, 2, turn)
  box('koi_tassel:0', ...at(59.5, level(54)), 0, 7, 8, turn)
  bone(name + '_fringe', ...at(55.5, level(54)), name + '_tassel')
  box('koi_tassel:1', ...at(59.5, level(54)), 0, 7, 8, fold(turn, 90))
 }

 // A fan in two panes. The outer one hangs from a hinge along the edge of the inner one.
 function fin(name, art, [x, y, z], turn, droop, inner, outer, depth, parent) {
  const lead = depth / 2 - 1
  bone(name, x, y, z, parent)
  box('koi_fan:' + art, x, y - inner / 2, z + lead, 0, inner, depth, {...turn, pivot: [x, y, z]})
  const [a, b, c] = rotate([0, -inner, 0], radians(turn)), edge = [x + a, y + b, z + c]
  bone(name + '_tip', ...edge, name)
  box('koi_fan:' + art + ':' + inner, edge[0], edge[1] - outer / 2, edge[2] + lead, 0, outer, depth, {...fold(turn, droop), pivot: edge})
 }
}
const slant = -14
const radians = ({pitch = 0, yaw = 0, roll = 0}) => [pitch, yaw, roll].map(v => v * PI / 180)
// The turn of a pane that is bent about the lengthwise edge of a pane turned by `turn`.
function fold(turn, bend) {
 const [x, y, z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => rotate(rotate(axis, [0, 0, bend * PI / 180]), radians(turn)))
 const [pitch, yaw, roll] = [atan2(y[2], z[2]), asin(-x[2]), atan2(x[1], x[0])].map(v => v * 180 / PI)
 return {pitch, yaw, roll}
}

// One wave runs the whole length of the fish: how far each joint lies behind the snout, and how
// widely the piece behind it swings, as a heading in the world. A joint only turns by the
// difference to the piece ahead of it, so nothing can fall out of the wave.
const spine = [['loin', 21, 11], ['waist', 28, 18], ['stem', 34, 25], ['tail', 40, 31]]
const lobes = [['lobe_up', 45, 33], ['lobe_low', 47, 33], ['lobe_up_tip', 53, 35], ['lobe_low_tip', 55, 35]]
const long = 50
function current(p, u, gain, {cycles = 1, trail = 1, chest = 5} = {}) {
 const heading = (at, swing) => gain * swing * wave(u, at / long, cycles)
 let ahead = heading(12, chest)
 p.turn('heart', 0, ahead)
 for (const [name, at, swing] of spine) {
  const next = heading(at, swing)
  p.turn(name, 0, next - ahead)
  ahead = next
 }
 for (const [name, at, swing] of lobes) p.turn(name, 0, heading(at, swing) - (name.endsWith('tip') ? heading(at - 8, 33) : ahead))
 for (const s of sides) {
  let last = ahead
  for (let i = 0; i < 6; i++) {
   const next = trail * heading(50 + i * 10 + (s > 0 ? 0 : 5), 29 - i)
   bend(p, s, i, next - last)
   last = next
  }
 }
}
// Swing one stretch of ribbon about its slanted edge; the sixth is the tassel.
function bend(p, s, i, angle) {
 const r = slant * PI / 180
 p.turn('ribbon_' + side(s) + '_' + (i < 5 ? i : 'tassel'), -angle * sin(r), angle * cos(r))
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
  p.turn('barbel_' + side(s), 8 * open, 0, s * 9 * open)
 }
}

// The whiskers and the back fin trail behind the turn of the body.
function whiskers(p, sway, lift = 0) {
 for (const s of sides) {
  p.turn('barbel_' + side(s), 0, 0, sway + s * lift)
  p.turn('barbel_' + side(s) + '_tip', 0, 0, 1.6 * sway + s * 1.5 * lift)
 }
}
function sail(p, front, rear, front2, rear2, pitch = 0) {
 p.turn('dorsal', pitch, 0, front)
 p.turn('sail', pitch, 0, rear)
 p.turn('dorsal_tip', 0, 0, front2)
 p.turn('sail_tip', 0, 0, rear2)
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'swim', length: 1.6, loop: true, travel: true},
  {key: 'leap', length: 2.8, gesture: true}, hit(), death(2.6)
 ],
 idle(p, u) {
  // Two slow mouthfuls, then a look to one side.
  const sip = accent(u, .16, .08, .1) + .7 * accent(u, .42, .08, .1), puff = accent(u, .27, .08, .12) + .7 * accent(u, .53, .08, .12)
  const look = ramp(u, .56, .68) * (1 - ramp(u, .82, .96))
  p.move('heart', 0, 1.3 * wave(u, .1))
  p.turn('heart', 1.6 * wave(u, .3), 4 * look, 1.6 * wave(u, .4))
  p.turn('head', 2.5 * sip - 2 * look, 7 * look)
  gulp(p, sip, puff)
  current(p, u, .42, {chest: 4})
  whiskers(p, 5 * wave(u, .2), 4 * wave(u, .45))
  sail(p, 2.5 * wave(u, .15), 2.5 * wave(u, .2), 6 * wave(u, .26), 7 * wave(u, .34))
  p.turn('anal', 0, 5 * wave(u, .5))
  for (const s of sides) {
   const late = s > 0 ? 0 : .32
   paddle(p, 'fin_', s, 13 * wave(u, late, 2), 7 * wave(u, late + .25, 2), 12 * wave(u, late + .2, 2), 12 * wave(u, late + .18, 2))
   paddle(p, 'pelvic_', s, 8 * wave(u, late + .3), 0, 0, 8 * wave(u, late + .45))
  }
 },
 swim(p, u) {
  // The snout holds its course while the wave widens towards the tail.
  p.move('heart', 1.1 * wave(u, .02), 2.5 + .5 * wave(u, .2, 2))
  p.turn('heart', 0, 0, 5 * wave(u, .3))
  p.turn('head', 0, -7 * wave(u, .1), -3 * wave(u, .3))
  gulp(p, .3 + .3 * wave(u, .1), .3 + .3 * wave(u, .35))
  current(p, u, 1, {chest: 7})
  whiskers(p, 7 * wave(u, .3), 14)
  sail(p, -3 * wave(u, .3), -3 * wave(u, .36), 9 * wave(u, .44), 11 * wave(u, .52), -5)
  p.turn('anal', 0, 9 * wave(u, .62))
  for (const s of sides) {
   const tilt = s * wave(u, .12)
   paddle(p, 'fin_', s, -14 + 10 * tilt, 22 + 5 * wave(u, .3), 6 * tilt, 12 * s * wave(u, .3))
   paddle(p, 'pelvic_', s, -8 + 6 * tilt, 16, 0, 9 * s * wave(u, .42))
  }
 },
 leap(p, u) {
  // Coil, burst, turn a flank to the moon at the top, dive in, sink with the weight and glide out.
  // `path` is the heading of the snout. Every joint behind it takes the same heading a little later,
  // so the body and the ribbons draw the arc of the jump. A rolled fish bends that arc sideways.
  const path = t => stops(t, [[0, 0], [.13, -9], [.2, -9], [.32, 50], [.4, 44], [.5, 2], [.62, -50], [.69, -46], [.78, 6], [.88, -2], [1, 0]])
  const high = stops(u, [[0, 0], [.14, -3], [.2, -2.6], [.34, 15], [.47, 26], [.52, 26], [.68, 3], [.75, -2.6], [.87, .8], [1, 0]])
  const roll = stops(u, [[0, 0], [.24, 0], [.46, 62], [.53, 64], [.68, 0], [1, 0]]), r = roll * PI / 180
  const coil = stops(u, [[0, 0], [.15, 1], [.2, 1], [.28, -1.1], [.37, .8], [.46, 0]])
  const flare = stops(u, [[0, 0], [.15, .6], [.28, -1], [.44, 1], [.54, 1], [.66, -1], [.75, 1.2], [.84, .9], [1, 0]])
  const kick = ramp(u, .7, .76) * (1 - ramp(u, .8, 1)), near = 1 - ramp(u, .72, .97)
  const heading = at => path(u - at * near)
  const arch = (name, angle, sway = 0) => p.turn(name, angle * cos(r), sway - angle * sin(r))
  p.move('heart', 0, high, stops(u, [[0, 0], [.17, 3.5], [.22, 2.5], [.5, -7], [.72, -10], [1, 0]]))
  p.turn('heart', heading(.015), 8 * coil, roll)
  const nod = heading(0) - heading(.015)
  p.turn('head', nod * cos(r) - .1 * heading(.015) - 7 * accent(u, .77, .06, .14), 11 * coil + nod * sin(r))
  gulp(p, max(0, flare) * .7, max(0, flare))
  whiskers(p, 0, -34 * stops(u, [[.2, 0], [.3, 1], [.46, -.3], [.63, 1], [.78, -.6], [.92, 0]]))
  let ahead = heading(.015)
  for (const [i, [name, at]] of spine.entries()) {
   const next = heading(.02 + (i + 1) * .02)
   arch(name, next - ahead, -13 * (.25 + i * .3) * stops(u - i * .014, [[0, 0], [.15, 1], [.2, 1], [.28, -1.1], [.37, .8], [.46, 0]]) + 10 * (.5 + i * .25) * kick * wave(u, i * .1, 5))
   ahead = next
  }
  for (const [name, at] of lobes) p.turn(name, 0, (at - 40) * (-.6 * coil + .7 * kick * wave(u, .4 + at / 200, 5)))
  for (const s of sides) for (let i = 0, last = ahead; i < 6; i++) {
   const way = heading(.12 + i * .03), next = way * (way > 0 ? s > 0 ? .34 : .08 : .55)
   arch('ribbon_' + side(s) + '_' + (i < 5 ? i : 'tassel'), next - last)
   bend(p, s, i, 8 * wave(u, .2 + i * .16 + (s > 0 ? 0 : .1), 2) * ramp(u, .06, .3) * (1 - ramp(u, .8, 1)))
   last = next
  }
  sail(p, 0, 0, 12 * coil, 14 * coil, -7 * flare)
  for (const s of sides) {
   paddle(p, 'fin_', s, 26 * flare, -18 * min(0, flare), 0, 16 * stops(u - .04, [[0, 0], [.15, .5], [.28, -1], [.44, 1], [.54, .8], [.66, -.9], [.75, 1.1], [.84, .8], [.96, 0]]))
   paddle(p, 'pelvic_', s, 16 * flare, -12 * min(0, flare), 0, 8 * flare)
  }
 },
 hit(p, u) {
  const k = accent(u, .2, .2, .8), late = accent(u, .4, .3, .6)
  p.move('heart', 1.5 * k, 2.4 * k, 3 * k)
  p.turn('heart', 1.5 * k, 15 * k, 11 * k)
  p.turn('head', 5 * k, 10 * k)
  gulp(p, 1.2 * k, k)
  for (const [i, [name]] of spine.entries()) p.turn(name, 0, -7 * k - (i > 1 ? 9 * late : 0))
  for (const [name] of lobes) p.turn(name, 0, -9 * late)
  whiskers(p, 14 * k, 10 * late)
  sail(p, 0, 0, -14 * late, -18 * late)
  for (const s of sides) {
   paddle(p, 'fin_', s, 20 * k, 0, 0, -14 * late)
   paddle(p, 'pelvic_', s, 14 * k)
   for (let i = 0; i < 5; i++) bend(p, s, i, [9 * k, 6 * late, 3 * late, -8 * late, -10 * late][i])
  }
 },
 death(p, u) {
  // The beat falters, the fish rolls onto its side and swings down like a leaf. `m` picks the side.
  const m = -1, life = 1 - ramp(u, .12, .34), roll = ramp(u, .1, .38), calm = 1 - ramp(u, .62, .82), down = ramp(u, .24, .8)
  const swing = sin(2 * PI * 1.5 * (u - .3) / .52) * ramp(u, .28, .4) * calm
  const lag = sin(2 * PI * 1.5 * (u - .37) / .52) * ramp(u, .32, .45) * (1 - ramp(u, .56, .76))
  const rest = ramp(u, .62, .84), trail = ramp(u, .16, .4)
  p.move('heart', 6 * m * swing, 0)
  p.turn('heart', 5 * lag, 5.4 * m * swing, m * (88 * roll + 15 * swing))
  p.turn('head', 0, m * (-2 * rest - 3 * lag))
  gulp(p, .5 * accent(u, .14, .1, .14) + .45 * accent(u, .5, .1, .16) + .25 * rest, .4 * accent(u, .22, .1, .14))
  current(p, u, .8 * life, {cycles: 2.4})
  // On its side the fish bends up and down with its yaw joints. The tail sags to the floor and
  // its lobes level out again.
  for (const [i, [name]] of spine.entries()) p.turn(name, 0, m * ((2.5 + i * 1.5) * lag - [2, 4, 5, 3][i] * rest))
  for (const [name] of lobes) p.turn(name, 0, m * (name.endsWith('tip') ? 5 * lag : 4 * lag + 13 * rest))
  sail(p, 0, 0, m * (10 * lag + 5 * rest), m * (12 * lag + 5 * rest))
  for (const s of sides) {
   const under = s === -m
   // The fin below folds flat under the belly, the one above droops over the flank.
   paddle(p, 'fin_', s, (under ? -62 : -64) * rest + (under ? -40 : -20) * roll * (1 - rest) + 9 * lag, 0, under ? -16 * rest : 0, (under ? 20 : -10) * roll + 10 * lag * (under ? 1 - rest : 1))
   paddle(p, 'pelvic_', s, (under ? -38 : -34) * roll + 6 * lag * (1 - rest), 0, under ? -8 * roll : 0, (under ? 13 : 8) * roll)
   p.turn('barbel_' + side(s), 0, 0, s * (under ? -34 : -50) * rest)
   p.turn('barbel_' + side(s) + '_tip', 0, 0, s * (under ? 20 : 30) * rest)
   // The ribbons stream upward while the fish sinks and come to rest after it, root first.
   // `tilt` is how steeply a stretch rises in the world. The lower ribbon first clears the tail fin.
   let last = 14 * lag - 14 * rest + (under ? -11 : 11)
   for (let i = 0; i < 6; i++) {
    const down = ramp(u, .64 + i * .02, .9 + i * .02), lay = (under ? [-1, 0, 0, 0, 0, 0] : [-27, -14, -1, 0, 0, 0])[i]
    const rise = under && i < 2 ? 18 * max(lag, -.3) - 3 + 2 * i : (under ? 5 : 12) + 7 * i + 6 * wave(u, .1 + i * .13 + (under ? 0 : .12), 1.6)
    const tilt = rise * (1 - down) + lay * down
    bend(p, s, i, m * (tilt - last) * trail)
    last = tilt
   }
   p.turn('ribbon_' + side(s) + '_0', 0, 0, -slant * ramp(u, .64, .9))
   p.turn('ribbon_' + side(s) + '_fringe', 0, 0, 78 * ramp(u, .8, .98))
  }
  p.land(down, /^(?!ribbon)/)
 }
}
