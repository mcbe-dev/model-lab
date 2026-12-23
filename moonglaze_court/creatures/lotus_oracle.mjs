import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {rotate, transforms} from '../rig.mjs'
import {wave, ramp, smooth, stops, drop, wobble, accent, hit, death} from '../curves.mjs'
import {hang, blink, bloom} from '../limbs.mjs'

export const id = 'lotus_oracle'
const {atan2, asin, sin, cos, hypot, PI, max, min} = Math
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const through = turns => v => turns.reduce((q, turn) => rotate(q, turn.map(n => n * PI / 180)), v)
const angles = turn => {
 const [x, y, z] = axes.map(axis => turn(axis))
 return [atan2(y[2], z[2]), asin(max(-1, min(1, -x[2]))), atan2(x[1], x[0])].map(v => v * 180 / PI)
}
// Several [pitch, yaw, roll] turns in a row, folded into one.
const merge = (...turns) => angles(through(turns))
const turned = (...turns) => {
 const [pitch, yaw, roll] = merge(...turns)
 return {pitch, yaw, roll}
}
const add = (a, b) => a.map((v, i) => v + b[i])

// Halo petals: [name, root, fan angle, lean of the base, lean of the tip].
const halo = sides.flatMap(s => [
 ['low_' + side(s), [s * 4.8, 38.5, 7.2], -s * 76, 8, -4],
 ['high_' + side(s), [s * 3.8, 42.5, 8.4], -s * 35, 13, 0]
])
// Skirt panels: [name, hinge, heading (0 is the front, 90 is the left), width, flare].
const skirt = [
 ...sides.map(s => ['front_' + side(s), [s * 5.6, 28.5, -4], s * 14, 6, 6]),
 ...sides.map(s => ['side_' + side(s), [s * 6.2, 28.5, .8], s * 96, 6, 9]),
 ['back', [0, 28.5, 4.6], 180, 8, 9]
]
const under = sides.flatMap(s => [
 ['under_front_' + side(s), [s * 5, 27.5, -2.6], s * 48, 5, 2],
 ['under_back_' + side(s), [s * 4.6, 27.5, 3.4], s * 140, 5, 3]
])
// The wisp: [pivot, boxes], each a turned slab narrower than the one above it.
const wisp = [
 [[0, 19, .4], [[0, 15.8, .5, 7, 7, 5, {yaw: 12}]]],
 [[0, 13, .7], [[0, 10.6, 1, 5, 6, 4, {yaw: 34, pitch: -8}], [3, 9.8, .4, 1, 6, 3, {yaw: 20, roll: 9}]]],
 [[0, 8.6, 1.5], [[0, 6.6, 1.9, 4, 5, 3, {yaw: 58, pitch: -14}], [-2.2, 5.2, 1.8, 1, 6, 2, {yaw: -20, roll: -10}]]],
 [[0, 4.8, 2.5], [[0, 3.4, 2.9, 3, 4, 2, {yaw: 80, pitch: -20}]]],
 [[0, 2, 3.6], [[0, .9, 4, 2, 3, 1, {yaw: 104, pitch: -30}]]]
]

export function model(creature) {
 const {bone, box, petal, ring} = creature(id, {
  story: 'A spirit wakes inside the oldest lotus. It folds four painted petals around anyone who tells the pool a secret.',
  role: 'Creature', health: 60, collision: {width: 1.1, height: 3}, yaw: .42, pitch: .16, floats: true
 })
 bone('heart', 0, 30, 0, null)
 box('collar', 0, 30, 0, 12, 3, 8)
 box('oracle_buckle', 0, 30, -4.8, 5, 5, 1)
 bone('chest', 0, 31, 0)
 box('oracle_silk', 0, 36.5, 0, 11, 9, 7)
 box('oracle_stole:3', 0, 36, -4, 7, 9, 1)
 box('oracle_silk', 0, 41.5, 0, 9, 2, 7)
 for (const s of sides) {
  box('oracle_mantle', s * 7.2, 40.2, 0, 7, 2, 9, {roll: -s * 24})
  box('brass', s * 7.6, 38.9, 0, 7, 1, 10, {roll: -s * 24})
  box('oracle_lobe', s * 5, 38.5, -4.7, 5, 5, 1, {roll: s * 16})
  box('oracle_neck', s * 7, 44, .8, 1, 5, 7, {roll: -s * 16})
 }
 box('oracle_neck', 0, 44, 5.2, 11, 5, 1, {pitch: 14})
 box('oracle_seal', 0, 38.5, 4.5, 9, 9, 2)

 bone('head', 0, 43, 0, 'chest')
 box('oracle_face', 0, 49.5, -2.5, 8, 9, 1)
 for (const s of sides) {
  box('oracle_hood', s * 5, 49.5, -1.5, 2, 11, 10)
  box('oracle_arch', s * 3, 53.5, -4.5, 2, 3, 4)
  box('oracle_cowl', s * 6.4, 47, .3, 1, 8, 8)
 }
 box('oracle_cowl', 0, 49.5, 3, 8, 11, 3)
 box('oracle_cowl', 0, 51.4, 5.1, 8, 10, 1, {pitch: -7})
 box('oracle_cowl', 0, 44, -4.4, 10, 3, 3)
 box('oracle_hood', 0, 56, -1.4, 12, 2, 11)
 box('brass', 0, 57.5, -1.4, 13, 1, 12)
 box('brass', 0, 56.6, -7.4, 3, 3, 1, {roll: 45})
 box('pearl', 0, 56.6, -8, 2, 2, 1, {roll: 45})
 box('glaze', 0, 58.5, -1, 9, 1, 9)
 for (const s of sides) {
  box('collar', s * 4, 60.2, -1, 1, 3, 7, {roll: -s * 20})
  box('collar', 0, 60.2, -1 + s * 4, 7, 3, 1, {pitch: s * 20})
 }
 bone('lotus', 0, 59, -1, 'head')
 ring(0, 60, -1, 1.8, 5, 30, 24, 4, 7, 2)
 box('pearl', 0, 63.5, -1, 2, 7, 2, {yaw: 45})
 for (let i = 0; i < 6; i++) {
  const [x, , z] = rotate([0, 0, -2.4], [0, i * PI / 3, 0])
  bone('petal_' + i, x, 60, z - 1, 'lotus')
  petal(0, 60, -1, 2.4, i * 60, 56, 5, 6, 0)
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 2, 50, -3, 'head')
  box('oracle_eye:' + (s < 0 ? 'r' : 'l'), s * 2, 50, -3.1, 2, 3, 1)
  // Pleats hang from under the diadem and fan out, each one tucked behind the next.
  bone('veil_' + side(s), s * 6, 56.5, 0, 'head')
  for (const [i, z, h, pitch] of [[0, -3.6, 8, 9], [1, -.2, 9, 0], [2, 3.2, 10, -9]]) {
   const turn = [[0, -s * 11, 0], [pitch, 0, s * 8]]
   box('oracle_pleat:' + i, ...add([s * 6.1, 56.5, z], through([turn[1]])([0, -h / 2, 0])), 1, h, 4, turned(...turn))
  }
  box('brass', s * 6.9, 54.2, -5.6, 1, 3, 3, {pitch: 45})
  box('pearl', s * 7.4, 54.2, -5.6, 1, 2, 2, {pitch: 45})
  box('pearl', s * 7.2, 47.5, -6, 1, 2, 1)
 }

 for (const [name, root, fan, lean, curl] of halo) {
  const low = [lean, 0, 0], high = [curl, 0, 0], roll = [0, 0, fan]
  const place = (from, tilt, u, v, n = 0) => add(from, through([tilt, roll])([u, v, n]))
  const blade = (from, tilt, start, w, v0, v1, d) => box('oracle_petal:' + [v0, v1].join('-'), ...place(from, tilt, 0, (v0 + v1) / 2 - start), w, v1 - v0, d, turned(tilt, roll))
  const wing = (from, tilt, start, v0, v1) => {
   for (const e of sides) {
    const cup = [0, e * 26, 0], hinge = place(from, tilt, e * 3, (v0 + v1) / 2 - start)
    box(`oracle_wing:${v0}-${v1}:${e}`, ...add(hinge, through([cup, tilt, roll])([e * 2, 0, 0])), 0, v1 - v0, 4, turned([0, 90, 0], cup, tilt, roll))
   }
  }
  bone('petal_' + name, ...root, 'chest')
  blade(root, low, 0, 4, 0, 4, 2)
  blade(root, low, 0, 6, 4, 13, 1)
  wing(root, low, 0, 4, 13)
  const joint = place(root, low, 0, 13)
  bone('tip_' + name, ...joint, 'petal_' + name)
  blade(joint, high, 13, 6, 13, 23, 1)
  wing(joint, high, 13, 13, 22)
  blade(joint, high, 13, 4, 23, 25, 1)
  blade(joint, high, 13, 2, 25, 27, 1)
 }

 for (const s of sides) {
  const shoulder = [s * 7.5, 39.5, 0], elbow = [s * 13, 33.5, 1], wrist = [s * 18, 31.6, -3.6]
  bone('arm_' + side(s), ...shoulder, 'chest')
  box('oracle_silk', s * 10.4, 36.4, .5, 5, 9, 5, {roll: s * 42, pitch: -6})
  const aim = [[-15, 0, 0], [0, -s * 48, 0]], along = (t, x, y) => add(elbow, through(aim)([x, y, -t]))
  bone('fore_' + side(s), ...elbow, 'arm_' + side(s))
  box('oracle_silk', ...along(1.5, 0, 0), 5, 5, 5, turned(...aim))
  box('oracle_sleeve', ...along(3.8, 0, -1.2), 6, 8, 4, turned(...aim))
  box('oracle_cuff', ...along(6, 0, -2.6), 7, 11, 3, turned(...aim))
  bone('hand_' + side(s), ...wrist, 'fore_' + side(s))
  box('oracle_hand', ...along(8.6, 0, .6), 4, 4, 4, turned(...aim))
  const [x, y, z] = along(9.6, 0, -1.2)
  bone('tassel_' + side(s), x, y, z, 'hand_' + side(s))
  box('brass', x, y - 1.5, z, 1, 3, 1)
  box('oracle_cap', x, y - 3.5, z, 4, 2, 4)
  box('lamp', x, y - 6.5, z, 3, 5, 3)
  box('brass', x, y - 9.5, z, 2, 1, 2)
 }

 bone('robe', 0, 29, 0)
 bone('core', 0, 29, 0, 'robe')
 box('oracle_under_high', 0, 23.5, .3, 9, 10, 5)
 bone('stole', 0, 28.5, -5, 'robe')
 box('oracle_stole:2', 0, 23.5, -5.2, 7, 10, 1, {pitch: 3, pivot: [0, 28.5, -5]})
 bone('stole_end', 0, 18.5, -5.4, 'stole')
 box('oracle_stole:4', 0, 14, -5.7, 7, 9, 1, {pitch: 5, pivot: [0, 18.5, -5.4]})
 const panel = (name, hinge, heading, w, flare, paint, lengths) => {
  let from = hinge
  const spin = [0, -heading, 0]
  lengths.forEach(([h, ...steps], i) => {
   const tilt = [flare * (1 + i * .6), 0, 0], spot = v => add(from, through([tilt, spin])([0, -v, 0]))
   bone(i ? 'hem_' + name : 'flap_' + name, ...from, i ? 'flap_' + name : 'robe')
   box(paint + (i ? '_low' : '_high'), ...spot(h / 2), w, h, 1, turned(tilt, spin))
   let at = h
   for (const [width, height] of steps) {
    box(paint + '_tip', ...spot(at + height / 2), width, height, 1, turned(tilt, spin))
    at += height
   }
   from = spot(h)
  })
 }
 for (const [name, hinge, heading, w, flare] of skirt) panel(name, hinge, heading, w, flare, 'oracle_lappet', [[8], [7, [w - 2, 1], [w - 4, 2]]])
 for (const [name, hinge, heading, w, flare] of under) panel(name, hinge, heading, w, flare, 'oracle_under', [[9], [8, [w - 2, 2]]])
 // What holds the robe up: a twist of cloth that thins out and drifts back to nothing.
 let up = 'robe'
 wisp.forEach(([pivot, cloth], i) => {
  bone('wisp_' + i, ...pivot, up)
  for (const [x, y, z, w, h, d, turn] of cloth) box('oracle_wisp:' + i + ':' + (x > .5 ? 1 : x < -.5 ? -1 : 0), x, y, z, w, h, d, turn)
  up = 'wisp_' + i
 })
}

export const paints = ({ramps, styles, cutouts, clamp, cluster, hash, flow, edgeOf, glaze, gilt, stone, drawing}) => {
 cutouts.add('oracle_wing')
 const {marble, cobalt, petal, glow, gold, maw} = ramps
 const span = text => text.split('-').map(Number)
 // Soft vertical folds that wander a little on their way down.
 const folds = (f, tones, wide = tones.length) => {
  const {x, y, W, side} = f, sway = hash((y + side * 3) >> 2, W, side) > .55 ? 1 : 0
  return tones[(x + sway + side * 2 + W) % wide]
 }
 function silk(f, lift = 0) {
  const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side + 31)
  if (side === 4) return marble[n > .6 ? 7 : 6]
  if (side === 5) return marble[n > .5 ? 3 : 2]
  let tone = folds(f, [6, 7, 6, 5, 4]) + lift + (n > .86 ? 1 : n < .1 ? -1 : 0)
  if (y === 0) tone += 1
  if (y === H - 1 && H > 4) tone -= 1
  if (side === 3) tone -= 1
  return marble[clamp(tone, 7)]
 }
 function velvet(f) {
  const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side + 37)
  if (side === 4) return cobalt[n > .5 ? 4 : 3]
  if (side === 5) return cobalt[n > .5 ? 1 : 0]
  return cobalt[clamp(folds(f, [3, 4, 3, 2, 1]) + (n > .84 ? 1 : n < .12 ? -1 : 0) - (side === 3 ? 1 : 0), 5)]
 }
 const petalTone = (v, u, half, back) => {
  const t = v / 27, vein = Math.abs(Math.abs(u) / Math.max(1, half) - .55) < .1
  return (back ? .6 : 1.2) + t * (back ? 4.2 : 5.2) + (hash(Math.floor(u), v >> 1, back ? 1 : 0) > .82 ? .7 : 0) - (vein ? 1 : 0)
 }
 const reach = v => [2, 2, 2, 2, 4, 4, 5, 5, 6, 6, 7, 7, 7, 7, 7, 7, 7, 6, 6, 5, 5, 4, 3, 2, 2, 1, 1][v] ?? 1
 const seal = ['..##..', '#.##.#', '##..##', '.####.']
 return {
  oracle_silk: f => silk(f),
  oracle_petal(f, range) {
   const [v0, v1] = span(range), {x, y, W, H, side} = f
   if (side > 3) return petal[clamp(1.2 + (side === 4 ? v1 : v0) / 27 * 5.4, 8)]
   const v = v1 - 1 - y, u = x + .5 - W / 2, back = side === 3
   if (side === 0 || side === 2) return petal[clamp(petalTone(v, 3, 3, true), 8)]
   if (v0 === 0) return gilt(f, 3)
   if (v0 === 13 && !back && seal[v - 14] && seal[3 - (v - 14)][x] === '#') return marble[v > 15 ? 7 : 6]
   if (Math.abs(u) < 1 && v < (back ? 20 : 13)) return back ? petal[clamp(petalTone(v, u, 9, true) + 1.5, 6)] : gold[v % 4 === 1 ? 5 : u < 0 ? 4 : 3]
   if (Math.abs(u) > reach(v) - 1) return petal[back ? 5 : 7]
   return petal[clamp(petalTone(v, u, reach(v), back), 8)]
  },
  oracle_wing(f, range, e) {
   const [v0, v1] = span(range), {x, y, W, side} = f
   if (side !== 0 && side !== 2) return
   const from = side === 2 ? x : W - 1 - x, out = Number(e) > 0 ? from : W - 1 - from, v = v1 - 1 - y, u = 3.5 + out
   if (u > reach(v)) return
   if (u > reach(v) - 1) return petal[side === 2 ? 7 : 5]
   return petal[clamp(petalTone(v, u, reach(v), side === 0), 8)]
  },
  oracle_face(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) return maw[(x + y) % 2]
   const edge = edgeOf(f), n = hash(x, y, 3)
   if (edge === 0) return maw[2]
   return maw[n > .75 ? 2 : n > .4 ? 1 : 0]
  },
  oracle_eye(f, hand) {
   const {y, W, side} = f, x = hand === 'r' ? W - 1 - f.x : f.x
   if (side !== 1) return glow[side === 4 ? 2 : 1]
   return glow[[[3, 2], [5, 4], [3, 1]][y][x]]
  },
  oracle_hood(f) {
   const {x, y, W, H, side} = f
   const inner = side === 1 && W === 2
   if (inner) return gilt({...f, W: 9, x: 4, y: y ? 2 : 0}, 3)
   if (W === 12 && side === 1 && y === H - 1) return gilt(f, 4)
   const [along] = flow(f)
   if (side < 4 && W > 6 && side !== 1 && along === 1 && H > 4) return cobalt[2 + (y % 3 === 0 ? 1 : 0)]
   return stone(f, 1)
  },
  oracle_arch: f => f.side === 1 ? gilt({...f, W: 9, H: 9, x: 4, y: 3}, 3) : f.side === 5 ? cobalt[f.x % 2] : cobalt[(f.x + f.y) % 2],
  oracle_cowl(f) {
   const {x, y, W, H, side} = f
   if (side !== 3 || W !== 8) return silk(f)
   if (y === 1 || y === H - 2) return gilt({...f, W: 9, H: 9, y: 0}, 3)
   const art = ['...##...', '.#.##.#.', '.##..##.', '#.####.#', '##.##.##', '.######.'][y - 3]
   return art?.[x] === '#' ? cobalt[y < 6 ? 3 : 2] : silk(f, 1)
  },
  oracle_neck(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return gilt(f, 3)
   if (y === 0 && side < 4) return gilt(f, 3)
   return glaze({...f, y: y + 1, H: H + 1})
  },
  oracle_mantle(f) {
   const {x, y, W, H, side} = f
   if (side !== 4) return glaze(f)
   const n = cluster(x, y, W, H, 41)
   if (x === 0 || x === W - 1 || y === 0 || y === H - 1) return cobalt[n > .5 ? 5 : 4]
   const cx = Math.abs(x - 3), cy = Math.abs(y - 4)
   if (cx + cy === 2) return marble[7]
   if (cx + cy === 0) return gold[4]
   return cobalt[n > .7 ? 3 : 2]
  },
  oracle_lobe(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) return gilt(f, 3)
   if (edgeOf(f) === 0) return gilt(f, 3)
   return glaze({...f, y: 2, H: 9})
  },
  oracle_stole(f, part) {
   const {x, y, W, H, side} = f
   if (side !== 1) return side === 3 ? velvet(f) : gilt(f, 3)
   const edge = Math.min(x, W - 1 - x)
   if (edge === 0) return gilt({...f, W: 1, y: 2 + y % 3, H: 9}, 3)
   const end = part === '4'
   if (end && y === H - 1) return x % 2 ? gold[3] : marble[6]
   if (end && y === H - 2) return gold[4]
   const top = end ? 1 : part === '3' ? 4 : 3
   const art = ['..#..', '#.#.#', '##.##', '.###.'][y - top]
   if (art?.[x - 1] === '#') return marble[y - top < 2 ? 7 : 6]
   if (edge === 3 && (y === top - 2 || y === top + 5)) return gold[4]
   return cobalt[clamp(2 + (cluster(x, y, W, H, 43) > .7 ? 1 : 0) - (edge === 1 ? 1 : 0), 5)]
  },
  oracle_buckle: drawing({base: 'brass', faces: {front: `
   .EFE.
   EfbfE
   DbHbD
   DfbfD
   .DCD.`}}),
  oracle_lappet_high(f) {
   const {x, W, side} = f
   if (side === 1 && (x === 0 || x === W - 1)) return cobalt[3]
   return silk(f)
  },
  oracle_lappet_low(f) {
   const {x, y, W, H, side} = f
   if (side === 1) {
    if (x === 0 || x === W - 1) return cobalt[3]
    const art = ['..##..', '.####.', '#.##.#', '##..##', '.####.'], left = (W - 6) / 2, top = 1
    if (art[y - top]?.[x - left] === '#') return cobalt[y - top < 2 ? 3 : 2]
    if (y === H - 1) return cobalt[2]
   }
   return silk(f)
  },
  oracle_lappet_tip(f) {
   const {x, W, side} = f
   if (side === 5 || W < 3) return gilt(f, 3)
   return x === 0 || x === W - 1 ? gilt(f, 3) : glaze({...f, y: 2, H: 9})
  },
  oracle_under_high: f => velvet(f),
  oracle_under_low(f) {
   const {x, y, W, H, side} = f
   if (side < 4 && y === H - 1) return side === 1 || side === 3 ? cobalt[5] : cobalt[4]
   if (side === 1 && (x + (y >> 2) * 2) % 4 === 1 && y % 4 === 1) return petal[4]
   return velvet(f)
  },
  oracle_under_tip: f => gilt(f, 3),
  // Cloth that runs from the velvet of the underskirt into light, with folds that wind around it.
  oracle_wisp(f, link, edge) {
   const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side + 47)
   const t = (Number(link) + (side === 4 ? 0 : side === 5 ? 1 : y / H)) * 1.5 + (Number(edge) ? 1.6 : 0)
   if (side < 4 && (x + (y >> 1) + side) % 5 === 0) return petal[clamp(t + 2.4, 8)]
   if (side < 4 && (x + (y >> 1) + side) % 5 === 1) return t < 1.6 ? cobalt[1] : petal[clamp(t - 1, 8)]
   return t < 1.2 ? cobalt[n > .6 ? 3 : 2] : petal[clamp(t + (n > .75 ? .8 : n < .2 ? -.8 : 0), 8)]
  },
  // The clasp the four petals gather around: an enamel lotus in a gilt frame.
  oracle_seal: drawing({base: 'brass', faces: {back: `
   .EEFFFEE.
   EbbbcbbbE
   Ebbb7bbbE
   Fb7b7b7bF
   F7b777b7F
   Fb77J77bF
   Ebb666bbE
   EbbbEbbbE
   .DDCCCDD.`}}),
  oracle_sleeve: f => silk(f),
  oracle_cuff(f) {
   const {x, y, W, H, side} = f
   if (side === 1) {
    const edge = edgeOf(f)
    if (edge === 0) return gilt(f, 3)
    if (edge === 1) return cobalt[(x + y) % 2 ? 2 : 3]
    return maw[(x + y) % 3 ? 0 : 1]
   }
   const [along] = flow(f)
   if (along === 0) return gilt(f, 3)
   if (along === 1) return glaze({...f, y: 2, H: 9})
   return silk(f)
  },
  oracle_hand(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return x > 0 && x < 3 && y > 0 && y < 3 ? glow[(x + y) % 2 ? 4 : 5] : marble[6]
   return stone(f, 1)
  },
  oracle_cap(f) {
   return f.side > 3 ? gilt(f, 3) : f.y === 0 ? gilt(f, 3) : glaze({...f, y: 1, H: 9})
  },
  // One pleat of the hood: bright along the fold, dark where it tucks under, and a painted hem.
  oracle_pleat(f, i) {
   const {x, y, W, H, side} = f, up = H - 1 - y
   if (side === 5) return gilt(f, 3)
   if (side !== 0 && side !== 2) return up === 0 ? gold[4] : up < 4 ? cobalt[2] : marble[side === 1 ? 7 : 5]
   const along = side === 2 ? x : W - 1 - x, n = cluster(x, y, W, H, side + 53 + Number(i))
   if (up === 0) return gold[[5, 4, 3, 2][along]]
   if (up === 1 || (up < 4 && along % 3 === 0)) return cobalt[[4, 3, 2, 1][along]]
   if (up < 4) return marble[along === 1 ? 7 : 6]
   return marble[clamp([7, 6, 5, 3][along] + (n > .8 ? 1 : n < .14 ? -1 : 0), 7)]
  }
 }
}

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = v => v.map(n => n / hypot(...v))
const inverse = turn => v => axes.map(axis => dot(turn(axis), v))
// The shortest turn that takes one direction to another.
function swing(from, to) {
 const [a, b] = [unit(from), unit(to)], c = dot(a, b), k = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
 return v => {
  const across = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]], along = dot(k, v) / (1 + c)
  return v.map((n, i) => n * c + across[i] + k[i] * along)
 }
}
// Mix two poses, or any numbers and lists inside them.
const mix = (a, b, k) => typeof a === 'number' ? a + (b - a) * k
 : Array.isArray(a) ? a.map((v, i) => mix(v, b[i], k))
 : Object.fromEntries(Object.keys(a).map(key => [key, mix(a[key], b[key] ?? a[key], k)]))
// Ease through [time, pose, easing] stops. Each part may run a little behind the others.
const play = (u, list, late = {}) => Object.fromEntries(Object.keys(list[0][1]).map(part => {
 const t = u - (late[part] ?? 0), next = list.findIndex(([at]) => at > t), at = i => list[i][1][part]
 if (next < 0) return [part, at(list.length - 1)]
 if (!next) return [part, at(0)]
 const from = list[next - 1][0], [to, , ease = smooth] = list[next]
 return [part, mix(at(next - 1), at(next), ease((t - from) / (to - from)))]
}))

// Petals in the order they wake: low right, high right, high left, low left.
const petals = [halo[0], halo[1], halo[3], halo[2]]
// Arms are written for the left side, with x pointing away from the body: the upper arm, the
// forearm, the lift of the palm and the roll of the sleeve.
const upper = [5.5, -6, 1], fore = [5, -1.9, -4.6]
const relaxed = {upper: unit(upper), fore: unit(fore), palm: 0, twist: 0}
const aimed = (up, along, palm = 0, twist = 0) => ({upper: unit(up), fore: unit(along), palm, twist})

function floats(u) {
 const slow = i => ({fold: -3 * wave(u, .12 * i), fan: 2.5 * wave(u, .12 * i + .05), curl: 7 * wave(u, .12 * i + .12)})
 const drift = d => ({...relaxed, upper: unit([5.5, -6 + .7 * wave(u, d), 1 - .5 * wave(u, d)]), palm: 6 * wave(u, d + .1)})
 return {
  y: 4 + 1.6 * wave(u), x: 0, z: 0, lean: [0, 0, 0], chest: [1.2 * wave(u, .1), 0, 0], head: [0, 0, 0],
  p0: slow(0), p1: slow(1), p2: slow(2), p3: slow(3), crown: 4 * wave(u, .2),
  right: drift(.14), left: drift(.2), lamps: [[3 * wave(u, .3), 2 * wave(u, .4)], [3 * wave(u, .38), 2 * wave(u, .1)]],
  flap: 2.5 * wave(u, .28), hem: 5 * wave(u, .4), wind: [1.5 * wave(u, .33), 1.5 * wave(u, .1)],
  stole: [1.5 * wave(u, .3), 2.5 * wave(u, .42)], tail: [5 * wave(u, .36), 5 * wave(u, .15)], veil: [2 * wave(u, .25), 0]
 }
}
const rest = floats(0)
const fold = (fan, tilt, spread) => merge([0, 0, -fan], [tilt, 0, 0], [0, 0, fan + spread])

function put(p, s, {ripple = () => 0} = {}) {
 p.move('heart', s.x, s.y, s.z)
 p.turn('heart', ...s.lean)
 p.turn('chest', ...s.chest)
 p.turn('head', ...s.head)
 petals.forEach(([name, , fan], i) => {
  p.turn('petal_' + name, ...fold(fan, s['p' + i].fold, Math.sign(fan) * s['p' + i].fan))
  p.turn('tip_' + name, ...fold(fan, s['p' + i].curl, 0))
 })
 bloom(p, 6, s.crown)
 sides.forEach((k, i) => {
  const {upper: up, fore: along, palm, twist} = s[side(k)], out = ([x, y, z]) => [k * x, y, z]
  const raise = swing(out(upper), out(up)), reach = swing(out(fore), out(along)), axis = unit(out(along))
  const rolled = v => {
   const a = k * twist * PI / 180, d = dot(axis, v), c = [axis[1] * v[2] - axis[2] * v[1], axis[2] * v[0] - axis[0] * v[2], axis[0] * v[1] - axis[1] * v[0]]
   return v.map((n, j) => n * cos(a) + c[j] * sin(a) + axis[j] * d * (1 - cos(a)))
  }
  p.turn('arm_' + side(k), ...angles(raise))
  p.turn('fore_' + side(k), ...angles(v => inverse(raise)(rolled(reach(v)))))
  p.turn('hand_' + side(k), ...merge([0, k * 48, 0], [palm, 0, 0], [0, -k * 48, 0]))
  p.turn('veil_' + side(k), s.veil[0], 0, k * max(0, s.veil[1]))
 })
 p.turn('stole', ...[s.stole[0] + s.wind[0], 0, s.wind[1]])
 p.turn('stole_end', s.stole[1])
 for (const [name, , heading, , flare] of [...skirt, ...under]) {
  const out = a => merge([0, heading, 0], [a, 0, 0], [0, -heading, 0], [s.wind[0], 0, s.wind[1]])
  p.turn('flap_' + name, ...out(max(1 - flare, s.flap + ripple(heading, 0))))
  p.turn('hem_' + name, ...merge([0, heading, 0], [s.hem + ripple(heading, 1), 0, 0], [0, -heading, 0]))
 }
 wisp.forEach((_, i) => p.turn('wisp_' + i, s.tail[0] * (.4 + .3 * i) + ripple(180, i + 1) * .8, 0, s.tail[1] * (.4 + .3 * i)))
 sides.forEach((k, i) => hang(p, 'tassel_' + side(k), ...s.lamps[i]))
}
const eyes = ['eye_right', 'eye_left']
// Off at full speed, then a soft stop.
const snap = t => 1 - (1 - t) ** 1.3
// Falling cloth: it speeds up, then the air it catches slows it down.
const sink = t => t <= 0 ? 0 : t >= 1 ? 1 : t < .6 ? t * t / .6 : 1 - (1 - t) ** 2 / .4

// Poses that the clips move between.
const all = (fold, fan, curl) => ({fold, fan, curl})
const gather = {
 ...rest, y: 2.6, lean: [3, 0, 0], chest: [-7, 0, 0], head: [-14, 0, 0],
 p0: all(-6, -14, -12), p1: all(-8, -8, -10), p2: all(-8, -8, -10), p3: all(-6, -14, -12), crown: -8,
 right: aimed([4.6, -6.4, -2.4], [-1.2, .2, -7]), left: aimed([4.6, -6.4, -2.4], [-1.2, .2, -7]),
 lamps: [[4, 0], [4, 0]], flap: 4, hem: 5, wind: [3, 0], stole: [2, 3], tail: [6, 0], veil: [3, 0]
}
const offer = {
 ...rest, y: 8.4, lean: [2, 0, 0], chest: [6, 0, 0], head: [9, 0, 0],
 p0: all(6, 20, 14), p1: all(6, 13, 16), p2: all(6, 13, 16), p3: all(6, 20, 14), crown: 16,
 right: aimed([7.4, .6, -3], [3.4, .4, -6.4], 28), left: aimed([7.4, .6, -3], [3.4, .4, -6.4], 28),
 lamps: [[12, 0], [12, 0]], flap: -2, hem: -6, wind: [-2, 0], stole: [-1, -3], tail: [-8, 0], veil: [-3, 4]
}
const bud = {
 ...rest, y: 2.8, z: 1, lean: [5, 9, 0], chest: [-6, 8, 0], head: [-12, -10, 0],
 p0: all(-12, -30, -16), p1: all(-10, -14, -14), p2: all(-10, -14, -14), p3: all(-12, -30, -16), crown: -14,
 right: aimed([5, -5.6, -3.6], [-3, 0, -6.4]), left: aimed([5.4, -5.8, -2], [-2.6, -1.6, -6]),
 lamps: [[10, 0], [8, 0]], flap: -3, hem: -5, wind: [3, 0], stole: [1, 2], tail: [8, 0], veil: [4, 0]
}
const thrust = {
 ...rest, y: 5, z: -3.4, lean: [-9, -16, 0], chest: [-4, -14, 0], head: [6, 24, 0],
 p0: all(10, 24, 20), p1: all(9, 17, 22), p2: all(9, 17, 22), p3: all(10, 24, 20), crown: 20,
 right: aimed([6.4, -3.6, 3.6], [5.6, -2, -2.6]), left: aimed([2.6, -1, -7.2], [.2, -.4, -7], 66),
 lamps: [[-14, 0], [46, 0]], flap: 5, hem: 10, wind: [-12, 0], stole: [-2, -4], tail: [-16, 0], veil: [-10, 8]
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'glide', length: 2, loop: true, travel: true},
  {key: 'bless', length: 3.4, gesture: true}, {key: 'banish', length: 2, trigger: true}, hit(), death(2.9)
 ],
 // It hangs in the air, listens to one lantern, then to the other.
 idle(p, u) {
  const s = floats(u)
  s.head = [
   stops(u, [[.08, 0], [.2, -4], [.4, -4], [.52, 2], [.6, 2], [.7, -2], [.84, -2], [.96, 0]]),
   stops(u, [[.08, 0], [.2, 16], [.4, 16], [.56, 0], [.6, 0], [.7, -12], [.84, -12], [.96, 0]]),
   stops(u, [[.1, 0], [.23, 9], [.4, 9], [.56, 0], [.62, 0], [.72, -6], [.84, -6], [.98, 0]])
  ]
  put(p, s)
  blink(p, eyes, u, [.52, .93], .025)
 },
 glide(p, u) {
  const flow = i => all(20 + 2.5 * wave(u, .1 * i), -9 + 2 * wave(u, .1 * i), 12 + 7 * wave(u, .1 * i + .15))
  put(p, {
   ...rest, y: 4.6 + .9 * wave(u), lean: [-13 + 1.2 * wave(u, .1), 0, 2 * wave(u, .2)], chest: [-3, 0, 0], head: [12 - wave(u, .2), 0, -1.5 * wave(u, .25)],
   p0: flow(0), p1: flow(1), p2: flow(1.5), p3: flow(.5), crown: -4 + 3 * wave(u, .3),
   right: aimed([5.6, -4.4 + .3 * wave(u, .15), -3.4], [2.2, .2, -7], 4 * wave(u, .2)), left: aimed([5, -6, 3 + .4 * wave(u, .3)], [4.6, -4.6, -2.4], -8),
   lamps: [[-16 + 5 * wave(u, .3), 3 * wave(u, .1)], [-18 + 6 * wave(u, .4), 3 * wave(u, .2)]],
   flap: 0, hem: 0, wind: [-9 + 1.5 * wave(u, .2), 2 * wave(u, .3)], stole: [0, -3 + 4 * wave(u, .45)],
   tail: [-13 + 4 * wave(u, .4), 6 * wave(u, .35)], veil: [-9 + 4 * wave(u, .35), 3]
  }, {ripple: (heading, level) => (level ? 7 : 3) * wave(u, .25 + .16 * level + heading / 720) - (level ? 6 * cos(heading * PI / 180) : 0)})
  blink(p, eyes, u, [.6], .04)
 },
 // Both lanterns rise and the petals open one after another. It holds still, then bows.
 bless(p, u) {
  const calm = wave(u, .42, 3) * ramp(u, .42, .5) * (1 - ramp(u, .6, .7)), lifted = {...offer, y: offer.y + .5}
  const bow = {...mix(rest, gather, .35), y: 3.4, head: [-16, 0, 0], flap: 5, hem: 9}
  const s = play(u, [[0, rest], [.13, gather], [.19, gather], [.38, offer], [.6, lifted], [.8, bow], [.93, rest]],
   {p0: 0, p1: .035, p2: .07, p3: .105, crown: .06, head: .02, flap: .03, hem: .06, stole: .05, tail: .06, lamps: .04, veil: .04})
  s.y += .4 * calm
  for (const i of [0, 1]) s.lamps = s.lamps.map((v, k) => k === i ? [v[0] + 9 * wobble(u, .36, 5, 7) + 7 * wobble(u, .8, 6, 12), v[1]] : v)
  put(p, s)
  blink(p, eyes, u, [.17, .82], .045)
 },
 // The petals shut and the hands draw in. One palm drives out and everything snaps open.
 banish(p, u) {
  const held = {...bud, y: 2.4, z: 1.8, lean: [7, 11, 0]}, past = {...thrust, y: 5.4, z: -2.4, lean: [-5, -13, 0], hem: -4, tail: [4, 0], wind: [-4, 0], lamps: [[4, 0], [12, 0]], veil: [2, 5],
   p0: all(6, 16, 9), p1: all(6, 11, 10), p2: all(6, 11, 10), p3: all(6, 16, 9)}
  const s = play(u, [[0, rest], [.23, bud], [.36, held], [.47, thrust, snap], [.63, past], [.95, rest]],
   {p1: .012, p2: .012, hem: .03, tail: .04, stole: .025, veil: .02, crown: .02, lamps: .03})
  const shake = wobble(u, .48, 6, 9)
  s.lamps = s.lamps.map(([a, b], i) => [a + (i ? 9 : 7) * wobble(u, .66, 5, 8), b])
  for (const i of [0, 1, 2, 3]) s['p' + i] = {...s['p' + i], curl: s['p' + i].curl + 8 * shake}
  put(p, s)
  for (const name of eyes) p.grow(name, 1, 1 - .55 * ramp(u, .1, .24) * (1 - ramp(u, .37, .42)), 1)
 },
 hit(p, u) {
  const k = accent(u, .2, .2, .75), slow = accent(u, .36, .3, .62)
  const flinch = {
   ...rest, y: 4.8, z: 2.6, lean: [9, -5, 5], chest: [6, -6, 0], head: [-13, 12, -7],
   p0: all(-9, -16, -12), p1: all(-10, -8, -10), p2: all(-10, -8, -12), p3: all(-9, -20, -14), crown: -12,
   right: aimed([4.8, -5.8, -3], [1, -.8, -7]), left: aimed([6.6, -4, 1.6], [5.6, -.8, -4]),
  }
  const loose = {...rest, lamps: [[22, 0], [26, 0]], flap: 3, hem: 8, wind: [8, 0], stole: [2, 5], tail: [14, 5], veil: [8, 4]}
  const s = mix(rest, flinch, k), t = mix(rest, loose, slow)
  for (const part of ['lamps', 'flap', 'hem', 'wind', 'stole', 'tail', 'veil']) s[part] = t[part]
  put(p, s)
  for (const name of eyes) p.grow(name, 1, 1 - .6 * k, 1)
 },
 // The light that held it up goes out: petals fall, the wisp gutters, the robe pools on the floor.
 death(p, u) {
  const jolt = {...rest, y: 5.4, z: 1.6, lean: [5, 0, 3], chest: [9, 0, 0], head: [14, 0, 5],
   p0: all(8, 14, 16), p1: all(8, 9, 16), p2: all(8, 9, 16), p3: all(8, 14, 16), crown: 14,
   right: aimed([6.8, -3.4, 1], [5.6, .4, -4]), left: aimed([6.8, -3.4, 1], [5.6, .4, -4]), lamps: [[8, 0], [8, 0]], hem: 8, tail: [-10, 0]}
  const limp = {...rest, y: 4, chest: [-5, 0, 0], head: [-26, 0, 6], crown: -10,
   right: aimed([4.6, -6.8, -.6], [2.6, -6, -3], -20), left: aimed([4.6, -6.8, -.6], [2.6, -6, -3], -20), flap: 0, hem: 0, tail: [0, 0], veil: [6, 0]}
  const pooled = {...limp, y: -26.4, chest: [-10, 0, 3], head: [-34, 0, 7],
   right: aimed([7, -.8, -2], [5.4, -1.2, -4], -10, 24), left: aimed([7, -.8, -2], [5.4, -1.2, -4], -10, 24), lamps: [[78, 0], [78, 0]], stole: [82, 6], wind: [0, 0]}
  const fallen = {...pooled, chest: [-38, 0, 4], head: [-51, 0, 2], crown: -16,
   right: aimed([7, 1.5, -4.5], [7.4, 2.8, -4], -10, 66), left: aimed([7, .3, -4.6], [7.4, 2, -4], -10, 66), lamps: [[88, 0], [88, 0]], veil: [26, 0]}
  const s = play(u, [[0, rest], [.07, jolt], [.2, limp], [.36, limp], [.58, pooled], [.84, fallen]], {head: .02, lamps: .03, veil: .05})
  s.y = u < .3 ? s.y : 4 - 30.4 * sink((u - .3) / .37)
  put(p, s)
  // The skirt opens as it nears the floor, then the flaps and the hems fold out flat.
  const lean = (room, length) => 90 * smooth(1 - max(0, room) / (1.6 * length)), ease = ramp(u, .3, .42)
  const spread = (name, end, high, top, low, flare, about) => {
   const first = max(flare, lean(high, top)), second = max(flare * 1.6, lean(high - top * cos(first * PI / 180), low))
   delete p.pose[name]; delete p.pose[end]
   p.turn(name, ...about((first - flare) * ease))
   p.turn(end, ...about((second - first - flare * .6) * ease))
  }
  for (const [name, hinge, heading, , flare] of [...skirt, ...under]) {
   const [top, low] = name.startsWith('under') ? [9, 9] : [8, 9]
   spread('flap_' + name, 'hem_' + name, hinge[1] + s.y - 1, top, low, flare, a => merge([0, heading, 0], [a, 0, 0], [0, -heading, 0]))
  }
  spread('stole', 'stole_end', 28.5 + s.y - .6, 10, 9, 3, a => [a, 0, 0])
  // The body of the robe tips back as it meets the floor and flattens under its own weight.
  const sat = lean(27.2 + s.y, 8) / 90
  p.turn('core', -90 * sat)
  p.move('core', 0, -2.4 * sat, 3.6 * sat)
  p.grow('core', 1, 1 - .28 * ramp(u, .4, .5), 1 - .65 * sat)
  // The wisp gutters like a flame and goes out from the tip up. Once gone, it moves out of the way.
  wisp.forEach((_, i) => {
   const from = .08 + .03 * (4 - i), left = 1 - .999 * ramp(u, from, from + .1)
   p.grow('wisp_' + i, left, 1, left)
   p.turn('wisp_' + i, 6 * wobble(u, .06 + .02 * i, 9, 6), 0, 6 * wobble(u, .08 + .02 * i, 8, 6))
  })
  p.move('wisp_2', 0, -.3 * ramp(u, .2, .26))
  const slip = ramp(u, .27, .4), level = 19 + s.y
  p.move('wisp_0', 0, (3.4 - level) * slip, 26 * ramp(u, .3, .46))
  p.turn('wisp_0', -90 * slip)
  petals.forEach(([name, root, fan, base], i) => {
   const from = .1 + .08 * i, k = drop(u, from, from + .33), glide = ramp(u, from, from + .33), away = Math.sign(fan)
   const landed = i % 3 ? [away * 11, 3, 13] : [away * 17, 3, 3], heading = i % 3 ? away * 34 : away * 78
   const space = transforms(p.bones, p.pose), carried = space.chest
   const start = carried(root), own = s['p' + i], sway = sin(glide * 2 * PI) * (1 - glide)
   const place = start.map((v, n) => v + (landed[n] - v) * (n === 1 ? k : glide))
   place[0] += away * 5 * sway
   const world = through([[0, 0, -fan * glide], [-base * glide, 0, 0], [90 * glide + 26 * sway, 0, 0], [0, heading * glide, 14 * sway]])
   const held = through([fold(fan, own.fold * (1 - glide), away * own.fan * (1 - glide)), s.chest.map(v => v * (1 - glide)), s.lean.map(v => v * (1 - glide))])
   const turn = v => world(held(v)), back = inverse(v => carried(v, true))
   const pivot = [0, 31, 0], base0 = carried(pivot)
   const local = back(place.map((v, n) => v - base0[n])).map((v, n) => v + pivot[n] - root[n])
   delete p.pose['petal_' + name]
   p.move('petal_' + name, ...local)
   const [pitch, yaw, roll] = angles(v => back(turn(v)))
   // It rolls past half a turn on the way down, so count the angle on instead of wrapping it.
   p.turn('petal_' + name, pitch, yaw, roll * away > 90 ? roll - 360 * away : roll)
   delete p.pose['tip_' + name]
   p.turn('tip_' + name, ...fold(fan, own.curl * (1 - glide) - 36 * glide, 0))
  })
  for (const name of eyes) p.grow(name, 1, max(.05, 1 - .5 * accent(u, .07, .05, .1) - .95 * ramp(u, .3, .4)), 1)
 }
}
