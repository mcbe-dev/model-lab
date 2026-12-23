import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, stops, ramp, hold, accent, wobble, drop, hit, death} from '../curves.mjs'
import {rotate, transforms, vertices, bounds} from '../rig.mjs'

export const id = 'glaze_darter'

const {sin, cos, asin, atan2, hypot, round, floor, abs, min, max, PI} = Math
const rad = v => v * PI / 180, deg = v => v * 180 / PI
// Where a point of an upright part lands once the part is turned about its pivot.
const turned = (point, {pitch = 0, yaw = 0, roll = 0, pivot}) =>
 rotate(point.map((v, i) => v - pivot[i]), [pitch, yaw, roll].map(rad)).map((v, i) => v + pivot[i])

// Wings are built upright from the root and laid flat. `inner` and `outer` are the lengths
// before and after the nodus, the flexible joint halfway along the leading edge.
const wings = {
 fore: {root: [3.4, 27, -2.5], lift: 13, sweep: -11, tilt: 9, inner: 12, outer: 16, chord: [7, 7]},
 hind: {root: [3.4, 26, 3], lift: 5, sweep: 13, tilt: 7, inner: 12, outer: 15, chord: [10, 8]}
}
const wingNames = sides.flatMap(s => Object.keys(wings).map(kind => ({s, kind, name: 'wing_' + kind + '_' + side(s)})))
// Width, height, length and slope of each part of the abdomen, from the thorax to the tip.
const abdomen = [[6, 6, 3, 9], [5, 6, 4, 6], [4, 4, 4, 3], [3, 4, 4, 1], [3, 3, 5, -1], [4, 3, 5, -3], [5, 4, 5, -4], [4, 3, 3, -3]]
const tail = abdomen.map((_, i) => 'tail_' + i)
// Hip, knee, ankle and toe of each leg on the left side. The knees stand out beside the
// thorax and the toes nearly meet below it, so the six legs close into a basket.
const legs = [
 [[2.6, 15.6, -7.2], [5.2, 14, -10], [2.8, 11.8, -12.2], [1, 11, -11]],
 [[2.8, 15.2, -4.6], [6, 13, -6.8], [3, 10.2, -8.6], [1, 9.4, -7.2]],
 [[2.8, 15, -1.8], [6.4, 12.6, -3], [3.2, 9.4, -4.8], [1, 8.6, -3.4]]
]
const basketry = sides.flatMap(s => legs.map((joints, i) => ({s, i, name: side(s) + '_' + i, joints: joints.map(([x, y, z]) => [s * x, y, z])})))
// Width, height and depth of the crossed boxes that round off one compound eye.
const dome = {wide: [7, 7, 5], flat: [7, 5, 7], slim: [5, 7, 7], side: [9, 5, 5], top: [5, 9, 5], front: [5, 5, 9]}

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A dragonfly patrols the lantern row on four painted panes. It stops in midair to check each flame.',
  role: 'Creature', health: 10, collision: {width: .8, height: .9}, yaw: .72, pitch: .42, floats: true
 })
 // A thin rod between two points.
 function rod(paint, a, b, w = 1, d = 1) {
  const way = b.map((v, i) => v - a[i]), long = hypot(...way)
  box(paint, ...a.map((v, i) => (v + b[i]) / 2), w, round(long), d, {pitch: deg(asin(-way[2] / long)), roll: deg(atan2(way[0], -way[1]))})
 }
 // The heart carries place and heading, the core inside it pitch and roll.
 bone('heart', 0, 21, 0, null)
 bone('core', 0, 21, 0)
 box('darter_flank', 0, 21, -1.5, 9, 10, 10, {pitch: 18})
 box('darter_saddle', 0, 26.3, .2, 7, 3, 9, {pitch: 12})
 box('marble', 0, 20.8, 5.2, 7, 7, 5, {pitch: 10})
 box('plates', 0, 16.6, -3.6, 7, 4, 9, {pitch: 7})
 box('collar', 0, 21.6, -7.6, 6, 7, 2, {pitch: 12})
 for (const s of sides) for (const {root: [x, y, z]} of Object.values(wings)) box('brass', s * (x - .4), y - .6, z, 3, 2, 4, {pitch: 10})

 bone('head', 0, 21.6, -8.6, 'core')
 box('glaze', 0, 21.6, -9, 4, 4, 3)
 box('marble', 0, 22, -10.6, 9, 7, 3)
 for (const s of sides) {
  const at = [s * 4.1, 22.8, -13], turn = {yaw: -s * 16, roll: s * 12, pivot: at}
  for (const [part, size] of Object.entries(dome)) box('darter_eye:' + part + ':' + s, ...at, ...size, turn)
 }
 box('brass', 0, 24.6, -13.2, 1, 3, 6)
 box('darter_face', 0, 20, -16, 5, 4, 3, {pitch: 8})
 box('ivory', 0, 17.6, -15.2, 4, 2, 3)
 for (const s of sides) box('glaze', s * 1.4, 22.6, -17.6, 1, 3, 1, {pitch: -38, roll: -s * 22})
 bone('jaw', 0, 17, -13.2, 'head')
 box('glaze', 0, 16.2, -14.8, 3, 1, 3)

 for (const {s, kind, name} of wingNames) {
  const {root: [x, y, z], lift, sweep, tilt, inner, outer, chord} = wings[kind]
  const root = [s * x, y, z], turn = {pitch: sweep, yaw: s * tilt, roll: -s * (90 - lift), pivot: root}
  bone(name, ...root, 'core')
  box('glaze', root[0], y + 1, z - .3, 2, 3, 3, turn)
  box('darter_spar', root[0], y + 1 + inner / 2, z - 1, 1, inner, 1, turn)
  box('darter_wing:' + kind + ':0', root[0], y + 1 + inner / 2, z - .5 + chord[0] / 2, 0, inner, chord[0], turn)
  const bend = y + 1 + inner
  bone(name + '_tip', ...turned([root[0], bend, z - 1], turn), name)
  box('brass', root[0], bend, z - 1, 2, 2, 2, turn)
  box('darter_spar', root[0], bend + outer / 2, z - 1, 1, outer, 1, turn)
  box('darter_wing:' + kind + ':1', root[0], bend + outer / 2, z - .5 + chord[1] / 2, 0, outer, chord[1], turn)
  box('pearl', root[0], bend + outer - 3.5, z - .7, 2, 3, 2, turn)
 }

 for (const {s, name, joints: [hip, knee, ankle, toe]} of basketry) {
  bone('leg_' + name, ...hip, 'core')
  box('glaze', ...hip, 2, 2, 2, {roll: -s * 20})
  rod('glaze', hip, knee)
  bone('shin_' + name, ...knee, 'leg_' + name)
  rod('darter_shin', knee, ankle)
  rod('brass', knee, knee.map((v, i) => v + .28 * (ankle[i] - v)), 2, 2)
  bone('foot_' + name, ...ankle, 'shin_' + name)
  rod('glaze', ankle, toe)
 }

 let at = [0, 20.4, 7]
 abdomen.forEach(([w, h, d, slope], i) => {
  const turn = {pitch: slope, pivot: at}
  bone(tail[i], ...at, i ? tail[i - 1] : 'core')
  box(i % 2 ? 'glaze' : 'brass', 0, at[1], at[2] + .2, w + 1, h + 1, 1, turn)
  box('darter_segment', 0, at[1], at[2] + d / 2, w, h, d, turn)
  at = turned([0, at[1], at[2] + d], turn)
 })
 for (const s of sides) box('glaze', s * 1.6, at[1], at[2] + 1.4, 1, 1, 4, {yaw: s * 10})
 box('brass', 0, at[1], at[2] + .2, 3, 3, 1)
 box('pearl', 0, at[1], at[2] + 2, 2, 2, 3)
}

export const paints = ({ramps, cutouts, clamp, cluster, hash, flow, motif, porcelain, stone, glaze, gilt}) => {
 cutouts.add('darter_wing')
 const {marble, cobalt, petal, glow, gold, maw} = ramps
 // Compound eye. Tone follows the direction each texel faces, so the crossed boxes shade as one
 // dome: moonlit above, deep below. Staggered facets catch light on one corner.
 const lens = [maw[0], cobalt[0], cobalt[1], cobalt[2], cobalt[4], petal[3], petal[4], petal[5], petal[6]]
 const unit = v => v.map(n => n / hypot(...v)), gaze = unit([0, -.04, 1]), moon = unit([1, 1, 4.5])
 function darter_eye({side, x, y, W, H}, part, way) {
  const [w, h, d] = dome[part], out = (x - (W - 1) / 2) * (side === 3 ? -way : way), up = (H - 1) / 2 - y, along = (W - 1) / 2 - x
  // Outward, up and forward, measured from the middle of the dome.
  const at = side === 0 || side === 2 ? [(side === 2) === way > 0 ? w / 2 : -w / 2, up, side === 2 ? along : -along]
   : side === 1 || side === 3 ? [out, up, side === 1 ? d / 2 : -d / 2] : [out, side === 4 ? h / 2 : -h / 2, -up]
  const way3 = unit(at), near = to => way3.reduce((sum, v, i) => sum + v * to[i], 0)
  const [column, row] = side > 3 ? [round(at[0]), round(at[2])] : [round(side % 2 ? at[0] : at[2]), round(at[1])]
  const u = (((column + floor(row / 2)) % 2) + 2) % 2, v = ((row % 2) + 2) % 2, bead = u && v, seam = !u && !v
  if (near(moon) > .97 && (way3[0] > .15 && way3[1] > .15)) return near(moon) > .995 ? glow[5] : near(moon) > .97 && way3[0] + way3[1] > .5 ? glow[2] : lens[6]
  if (near(gaze) > .935) return near(gaze) > .96 ? maw[0] : cobalt[0]
  const rim = way3[1] < -.45 && way3[1] > -.8 ? .8 : 0
  return lens[clamp(3.2 + 3.3 * way3[1] + .5 * way3[2] + rim + (bead ? 1.15 : seam ? -.8 : 0), 8)]
 }
 // Two broad glaze stripes slant across the marble flanks. Only the first has a gilt seam.
 function darter_flank(f) {
  const {side, x, y, W} = f, [along] = flow(f)
  if (side === 0 || side === 2) {
   const k = along + .4 * y - 3.4
   if (k >= 0 && k < 1) return gilt(f, 3)
   if (k >= 1 && k < 3 || k >= 6 && k < 8) return glaze({...f, y: max(1, y), H: f.H + 4})
   return stone(f, 1)
  }
  if (side === 1) return abs(x + .5 - W / 2) < 1.6 ? glaze({...f, y: max(1, y)}) : stone(f, 1)
  return stone(f)
 }
 function darter_saddle(f) {
  const {side, x, y, W, H} = f
  if (side !== 4) return glaze(f)
  if (min(x, W - 1 - x) === 0) return gilt(f, 3)
  const height = motif(x, y, W, H, 1)
  return height ? porcelain(height) : glaze({...f, side: 1, y: max(1, min(H - 2, y))})
 }
 // Each part of the abdomen wears a glaze saddle that widens towards the next ring.
 function darter_segment(f) {
  const {side, x, y, W, H} = f, [along] = flow(f)
  if (side === 5) return stone(f)
  if (side === 1 || side === 3) return glaze(f)
  const far = along / (side === 4 ? H : W), deep = side === 4 ? abs(x + .5 - W / 2) / W : .5 + (y + .5) / H * .7
  return deep < .2 + far * .75 ? glaze({...f, side: 1, y: 2, H: 9}) : stone(f, 1)
 }
 const darter_spar = f => f.side > 3 ? glaze(f) : cobalt[clamp(1 + (f.y % 5 === 1 ? 2 : 0) + (cluster(f.x, f.y, f.W, f.H, f.side) > .7 ? 1 : 0), 5)]
 const darter_shin = f => f.y === 0 && f.side < 4 ? gold[4] : f.y === f.H - 1 && f.side < 4 ? cobalt[1] : stone(f, 1)
 function darter_face(f) {
  const {side, x, y, W} = f
  if (side === 1) {
   const X = abs(x + .5 - W / 2)
   if (y === 0 || y === 1 && X < 1) return cobalt[y ? 2 : X < 2 ? 4 : 1]
   if (y === 3 && X > 1) return marble[3]
  }
  return stone(f, 1)
 }
 const glass = Object.fromEntries(Object.entries(plans).map(([kind, plan]) => [kind, glaziery(plan, hash)]))
 function darter_wing({side, x, y, W, H}, kind, part) {
  if (side !== 0 && side !== 2) return
  const across = side === 2 ? x : W - 1 - x, along = H - 1 - y + (Number(part) ? wings[kind].inner : 0)
  const [ramp, step] = glass[kind][across]?.[along] ?? []
  return ramp && ramps[ramp][step]
 }
 return {darter_eye, darter_flank, darter_saddle, darter_segment, darter_spar, darter_shin, darter_face, darter_wing}
}

// Leaded glass. `edge` holds the last row of glass behind the leading edge at a few columns,
// `long` the veins that run outwards and `short` the bars between them.
const plans = {
 fore: {
  length: 28, rows: 7, edge: [[0, 2], [4, 4], [10, 5], [16, 6], [22, 6], [25, 5], [27, 2]],
  long: [[[0, 1], [5, 2], [11, 3], [26, 3]]],
  short: [[5, 0, 2], [11, 0, 3], [17, 0, 3], [23, 0, 3], [8, 3, 5], [14, 3, 6], [20, 3, 6]]
 },
 hind: {
  length: 27, rows: 10, edge: [[0, 5], [2, 8], [6, 9], [11, 9], [16, 7], [22, 6], [24, 5], [26, 2]],
  long: [[[0, 1], [5, 2], [11, 3], [25, 3]], [[0, 3], [5, 5], [11, 6], [20, 6]]],
  short: [[5, 0, 2], [11, 0, 3], [17, 0, 3], [22, 0, 3], [8, 3, 6], [14, 3, 6], [19, 3, 6], [5, 6, 9], [11, 6, 9]]
 }
}
function between(points, at) {
 const next = points.findIndex(([x]) => x >= at)
 if (next <= 0) return points.at(next)[1]
 const [[x0, y0], [x1, y1]] = [points[next - 1], points[next]]
 return y0 + (y1 - y0) * (at - x0) / (x1 - x0)
}
const clampTone = v => max(3, min(8, round(v)))
function glaziery({length, rows, edge, long, short}, hash) {
 const grid = Array.from({length: rows}, () => Array(length)), last = c => round(between(edge, c))
 const inside = (c, r) => c >= 0 && c < length && r >= 0 && r <= last(c), vein = Array.from({length: rows}, () => Array(length).fill(0))
 for (let c = 0; c < length; c++) {
  vein[last(c)][c] = 1
  for (let r = min(last(c), last(min(length - 1, c + 1))); r < last(c); r++) vein[r + 1][c] = 1
  for (const line of long) if (c >= line[0][0] && c <= line.at(-1)[0]) { const r = round(between(line, c)); if (inside(c, r)) vein[r][c] = 2 }
 }
 for (const [c, a, b] of short) for (let r = a; r <= b; r++) { const k = c + floor((r - a) / 3); if (inside(k, r) && !vein[r][k]) vein[r][k] = 1 }
 // Flood each pane and give it one tint: deep at the root, clear in the middle, pale outside.
 const seen = Array.from({length: rows}, () => Array(length)); let pane = 0
 for (let r = 0; r < rows; r++) for (let c = 0; c < length; c++) if (inside(c, r) && !vein[r][c] && seen[r][c] === undefined) {
  const queue = [[c, r]]; seen[r][c] = pane
  while (queue.length) {
   const [a, b] = queue.pop()
   for (const [i, j] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) if (inside(i, j) && !vein[j][i] && seen[j][i] === undefined) { seen[j][i] = pane; queue.push([i, j]) }
  }
  pane++
 }
 for (let r = 0; r < rows; r++) for (let c = 0; c < length; c++) {
  if (!inside(c, r)) continue
  const out = c / length
  if (vein[r][c] === 2) grid[r][c] = ['cobalt', 1 + (c % 6 === 0 ? 1 : 0)]
  else if (vein[r][c]) grid[r][c] = ['cobalt', r === last(c) ? 3 : 2]
  else {
   const corner = !inside(c - 1, r) || vein[r][c - 1] || r && vein[r - 1][c], clear = seen[r][c] % 4 === 2 && out > .2
   grid[r][c] = clear ? undefined : ['petal', clampTone(4 + out * 3 + (corner ? 1 : 0))]
  }
 }
 return grid
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 2.6, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'dart', length: 2, gesture: true}, hit(), death(2.4)
 ],
 // `at` counts wing beats. The hind pair works half a beat behind the fore pair.
 beat(p, at, amount, {twist = 10, flex = 7, lift = 0, sweep = 0} = {}) {
  for (const {s, kind, name} of wingNames) {
   const t = at + (kind === 'hind' ? .5 : 0)
   p.turn(name, twist * cos(2 * PI * t), s * sweep, s * (amount * sin(2 * PI * t) + lift))
   p.turn(name + '_tip', 0, 0, s * flex * sin(2 * PI * (t - .2)))
  }
 },
 // Bend the abdomen as one curve. Positive `pitch` lowers the tip, positive `yaw` swings it to the left.
 curl(p, pitch, yaw = 0) {
  tail.forEach((name, i) => {
   const share = i < 2 ? .6 : 1.1
   p.turn(name, (typeof pitch === 'function' ? pitch(i) : pitch) * share, (typeof yaw === 'function' ? yaw(i) : yaw) * share)
  })
 },
 // The six legs together: `fold` swings them forward, `tuck` lifts the knees and draws the
 // toes to the belly, and a negative `tuck` lets the legs dangle open.
 basket(p, fold, tuck = 0) {
  for (const {s, i, name} of basketry) {
   p.turn('leg_' + name, fold * (1 - i * .15), 0, s * tuck * .8)
   p.turn('shin_' + name, -fold * .5, 0, -s * tuck * 1.7)
   p.turn('foot_' + name, fold * .3, 0, -s * tuck * .8)
  }
 },
 // Dead still, a quick slide to the left, a look back, and a slide home.
 idle(p, u) {
  motion.beat(p, u * 13, 17)
  const at = v => stops(v, [[.12, 0], [.24, 1], [.6, 1], [.72, 0]])
  const sway = v => stops(v, [[.1, 0], [.15, 1], [.22, -.8], [.3, 0], [.58, 0], [.63, -1], [.7, .8], [.78, 0]])
  p.move('heart', 6 * at(u), 1.2 * at(u) + .25 * wave(u, 0, 13), 0)
  p.turn('core', 0, 0, -11 * sway(u))
  p.turn('heart', 0, -4 * hold(u, .3, .36, .52, .6))
  p.turn('head', 5 * hold(u, .84, .88, .93, .98), stops(u, [[.02, 0], [.07, -20], [.2, -16], [.3, 0], [.34, 0], [.4, 24], [.66, 18], [.76, 0]]), stops(u, [[.36, 0], [.42, -10], [.5, -10], [.56, 8], [.64, 8], [.74, 0]]))
  p.turn('jaw', -12 * (hold(u, .42, .45, .46, .5) + hold(u, .5, .53, .54, .58)))
  motion.curl(p, i => .5 * wave(u, i * .04, 2), i => -3.4 * sway(u - .015 - i * .008))
  motion.basket(p, 2 * wave(u), 3 * wave(u))
  const reach = hold(u, .82, .87, .94, .99), rub = hold(u, .86, .885, .89, .91) + hold(u, .905, .93, .935, .955)
  for (const s of sides) {
   p.turn('leg_' + side(s) + '_0', 14 * reach, 0, s * 6 * reach)
   p.turn('shin_' + side(s) + '_0', 16 * reach + 12 * rub)
  }
 },
 // Nose down behind long strokes, legs tucked, with a slow bank from side to side.
 fly(p, u) {
  motion.beat(p, u * 5, 27, {twist: 16, flex: 9, sweep: -4})
  p.move('heart', 1.4 * wave(u, .25), .5 * wave(u, 0, 5) + .6 * wave(u, .1))
  p.turn('heart', 0, -3 * wave(u, .1))
  p.turn('core', -11, 0, 7 * wave(u))
  p.turn('head', 7, 2 * wave(u, .05), -5 * wave(u))
  motion.curl(p, i => -.4 + .5 * wave(u, i * .05), i => 1.1 * wave(u, .1 + i * .05))
  motion.basket(p, -8 + 2 * wave(u, .2), 16 + 2 * wave(u, .3))
 },
 // Draw back and hang, streak forward with the legs shut, stop dead with the basket thrown
 // open, rebound a little, close the legs on the catch and drift home.
 dart(p, u) {
  const pull = hold(u, .04, .22, .31, .36), rush = hold(u, .3, .35, .4, .45), brake = hold(u, .4, .47, .53, .7), grab = hold(u, .39, .45, .48, .55)
  motion.beat(p, u * 10, 17 + 5 * pull + 8 * rush + 12 * brake, {twist: 10 + 8 * rush, lift: 12 * pull + 7 * brake, sweep: 12 * pull - 13 * rush + 13 * brake})
  p.move('heart', 0,
   stops(u, [[.04, 0], [.24, 2.5], [.31, 2.8], [.4, -.6], [.48, 6], [.56, 5], [.66, 5], [.92, 0]]),
   stops(u, [[.04, 0], [.24, 7], [.31, 7.8], [.44, -19], [.53, -13.5], [.61, -15], [.67, -15], [.95, 0]]))
  p.turn('core', 13 * pull - 21 * rush + 17 * brake - 5 * hold(u, .62, .72, .84, .95))
  p.turn('head', -10 * pull + 15 * rush - 14 * brake + 4 * hold(u, .56, .62, .7, .8), 0, 8 * hold(u, .56, .62, .68, .76))
  p.turn('jaw', -26 * grab)
  motion.curl(p, i => 2.6 * hold(u - i * .006, .06, .24, .31, .36) - rush + 4.4 * hold(u - i * .008, .4, .49, .54, .72) - 3 * wobble(u, .7, 5, 9))
  motion.basket(p, -6 * pull - 14 * rush + 26 * grab, 10 * pull + 22 * rush - 24 * grab + 20 * hold(u, .5, .57, .74, .9))
 },
 hit(p, u) {
  const k = accent(u, .2, .2, .75), late = accent(u, .32, .24, .66)
  motion.beat(p, u * 2, 17, {lift: 26 * k})
  p.move('heart', 2.5 * k, 3 * k, 3.5 * k)
  p.turn('heart', 0, 12 * k)
  p.turn('core', 16 * k, 0, 20 * k)
  p.turn('head', -20 * late, -16 * k, -14 * late)
  p.turn('jaw', -20 * k)
  motion.curl(p, i => 3 * accent(u, .22 + i * .02, .2, .6), i => -3 * accent(u, .24 + i * .02, .2, .55))
  motion.basket(p, -14 * k, -20 * k)
 },
 // The beat stumbles, a last climb stalls, and the darter rolls over and drops onto its back.
 // The wings trail above the fall and slap down, two of them sag last, and the legs close.
 death(p, u) {
  const climb = 7 * ramp(u, .06, .27), fall = drop(u, .29, .56), bounce = hold(u, .57, .61, .62, .67)
  const alive = 1 - ramp(u, .22, .4), phase = u < .1 ? u * 12 : 1.2 + (u - .1) * 9
  for (const {s, kind, name} of wingNames) {
   const t = phase + (kind === 'hind' ? .5 : 0) + (s < 0 ? .3 * ramp(u, .05, .2) : 0), late = kind === 'hind' ? .015 : 0
   const sag = {wing_fore_left: 16, wing_hind_right: 9}[name] ?? 0
   const trail = stops(u - late, [[.08, 0], [.24, s < 0 ? 44 : 14], [.29, s < 0 ? 44 : 14], [.4, -34], [.54, -40], [.6, -wings[kind].lift - sag], [.72, -wings[kind].lift - sag], [.84, -wings[kind].lift]])
   p.turn(name, 8 * alive * cos(2 * PI * t), 0, s * ((s < 0 ? 24 : 18) * alive * sin(2 * PI * t) + trail - 8 * bounce))
   p.turn(name + '_tip', 0, 0, s * (8 * alive * sin(2 * PI * (t - .2)) - 9 * hold(u, .34, .44, .54, .59) - 6 * bounce - ramp(u, .6, .7)))
  }
  p.turn('heart', 0, stops(u, [[.08, 0], [.2, 40], [.56, 330], [.64, 345]]))
  p.move('heart', 3 * sin(2 * PI * ramp(u, .12, .56)), 0, 3 * (cos(2 * PI * ramp(u, .12, .56)) - 1))
  p.turn('core', stops(u, [[0, 0], [.06, 10], [.2, 16], [.36, -8], [.56, 0]]), 0, stops(u, [[0, 0], [.07, 11], [.15, -12], [.24, 16], [.46, 180]]))
  p.turn('head', stops(u, [[0, 0], [.08, -12], [.2, 8], [.5, -8], [.57, 6], [.62, -8], [.7, 4]]), 0, 10 * hold(u, .1, .2, .4, .56))
  motion.curl(p, i => stops(u - i * .006, [[0, 0], [.1, 4], [.2, 3], [.4, 5], [.54, 4], [.62, -5], [.72, -3.4]]), i => 3 * hold(u, .1, .3, .44, .58))
  const twitch = hold(u, .8, .83, .84, .9)
  motion.basket(p, stops(u, [[0, 0], [.1, -14], [.5, -10], [.66, 2], [.78, 10]]), stops(u, [[0, 0], [.1, -18], [.54, -20], [.6, -26], [.78, 30]]) - 16 * twitch)
  // Fall towards the floor, but let no hanging wing reach through it on the way.
  const low = bounds(vertices(p.bones, p.pose)).low[1]
  p.move('heart', 0, max(-low, climb * (1 - fall) - low * fall) + 2.4 * bounce + 1.2 * hold(u, .29, .34, .5, .56))
 }
}
