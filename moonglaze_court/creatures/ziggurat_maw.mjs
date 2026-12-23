import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, hang, blink} from '../limbs.mjs'
import {transforms, cubeSpace} from '../rig.mjs'

export const id = 'ziggurat_maw'

const {sin, cos, atan2, hypot, PI, max, min, abs, floor, round} = Math
const turned = v => v * 180 / PI

// The court's own porcelain: hide that was dipped spine first, painted terraces, tiled roofs.
export const paints = ({ramps, styles, clamp, hash, flow, shade, edgeOf, motif, porcelain, stone, glaze, gilt, drawing}) => {
 const {marble, cobalt, gold, glow, petal, maw} = ramps
 const fret = ['###.', '#.#.', '#.##'], arches = ['.##.', '#..#', '#..#'], waves = ['..##', '.#..', '#..#']
 const friezes = {fret, arches, waves}
 const fringe = (x, y, H) => {
  if (y === 0) return gold[x % 2 ? 4 : 5]
  const c = x % 3
  return c === 2 ? cobalt[y === H - 1 ? 0 : 1] : gold[clamp((c ? 3 : 4) - (y === H - 1 ? 1 : 0) - (hash(x, y) > .7 ? 1 : 0), 5)]
 }
 return {
  // Scales under poured glaze: cobalt along the spine, outlined where it thins, bare below.
  maw_hide(f, dip = 45) {
   const {H, side} = f, [along, across] = flow(f)
   if (side === 5) return styles.plates(f)
   const row = floor(along / 4), r = along % 4, at = across + row % 2 * 2, c = at % 4, cell = floor(at / 4)
   const level = side === 4 ? -1 : (side % 2 ? row * 4 + 2 : cell * 4 - row % 2 * 2 + 2) / H
   const line = dip / 100 + (hash(row, cell, side) - .5) * .12, blue = level < line
   if (r === 3 ? c === 1 || c === 2 : r === 2 && (c === 0 || c === 3)) {
    return blue ? shade('cobalt', -1) : level < line + .09 ? cobalt[4] : shade('marble', r === 3 ? -1 : 0)
   }
   const n = hash(row, cell, side + 3), step = (r === 0 || r === 3 ? 1 : 2) + (n > .9 ? 1 : n < .1 ? -1 : 0)
   return shade(blue ? 'cobalt' : 'marble', step - (side === 3 && !blue ? 1 : 0))
  },
  // Smooth skull porcelain: glaze runs from the top, a row of sense pits follows the painted lip.
  maw_snout(f, pour = 30, lip = 1) {
   const {x, y, W, H, side} = f, run = Number(pour)
   if (side === 5) return stone(f)
   if (run && (side === 4 || y < H * (run + 30) / 100 && styles.drip(f, run) !== stone(f))) return styles.drip(f, run)
   if (Number(lip) && H > 4) {
    if (y === H - 1) return cobalt[1]
    if (y === H - 2) return x % 4 === 1 || x % 4 === 2 ? marble[6] : cobalt[3]
    if (y === H - 4 && x % 4 === 1) return marble[3]
   }
   const n = hash(x >> 1, y >> 1, side + W)
   return marble[clamp((y === 0 ? 7 : y < H * .45 ? 6 : 5) + (n > .8 ? 1 : n < .2 ? -1 : 0) - (side === 3 ? 1 : 0), 7)]
  },
  // Lower jaw: a dark glazed gum that the upper teeth bite over, then pale porcelain.
  maw_jaw(f) {
   const {x, y, H, side} = f
   if (side > 3) return side === 4 ? cobalt[(x + y) % 5 ? 1 : 2] : styles.plates(f)
   if (y < 2) return cobalt[y ? 2 : 1]
   if (y === 2 && H > 4 && x % 4 !== 1 && x % 4 !== 2) return cobalt[4]
   const n = hash(x >> 1, y >> 1, side)
   return marble[clamp((y === H - 1 ? 4 : 6) + (n > .8 ? 1 : n < .2 ? -1 : 0) - (side === 3 ? 1 : 0), 7)]
  },
  // A tall band of enamel in a broad beaded gilt rim, with a row of gold studs.
  maw_collar(f) {
   const {x, y, W, H, side} = f, edge = edgeOf(f)
   if (side > 3 && min(W, H) < 5 || edge === 0) return gilt(f, 3)
   if (W < 6) return y % 5 === 2 ? gold[4] : glaze({...f, y: 2, side: 1})
   if (H > 9 && edge === 1) return gold[(x + y) % 3 ? 2 : 5]
   if (edge === (H > 9 ? 2 : 1)) return cobalt[0]
   return (x + y) % 6 === 0 && edge === (H > 9 ? 3 : 2) ? gold[4] : glaze({...f, y: max(1, min(H - 2, y)), side: 1})
  },
  // Terrace walls: a gilt line under the cornice, one painted border, a pale foot.
  maw_wall(f, frieze = 'fret') {
   const {x, y, W, H, side} = f, art = friezes[frieze]
   if (side > 3) return stone(f)
   if (y === 0) return gilt(f, 3)
   if (y > art.length) return stone({...f, y: 0}, 0)
   const middle = floor(W / 2), at = ((x < middle ? middle - 1 - x : x - middle) + 40) % art[0].length
   if (x === 0 || x === W - 1) return marble[y === 1 ? 7 : 6]
   if (art[y - 1][at] === '#') return cobalt[y === 1 ? 3 : 2]
   return marble[hash(x, y, side) > .75 ? 7 : 6]
  },
  // Cornice slabs: pale edge, paved on top.
  maw_slab(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return stone(f)
   if (side < 4) return y ? gilt(f, 3) : marble[hash(x >> 1, side, W) > .7 ? 6 : 7]
   const edge = edgeOf(f)
   if (edge === 0) return marble[7]
   if (edge === 1) return gold[(x + y) % 3 ? 3 : 4]
   return x % 5 === 0 || y % 5 === 0 ? marble[4] : marble[hash(floor(x / 5), floor(y / 5)) > .5 ? 6 : 5]
  },
  // Hipped roof: glazed tile ribs run down to round ends over a gilt eave.
  maw_roof(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return (x + y) % 4 === 0 ? gold[2] : cobalt[(x + y) % 2]
   if (side < 4) return y === H - 1 && H > 1 ? gilt(f, 3) : cobalt[x % 2 ? 1 : 5]
   const X = abs(x + .5 - W / 2) / W, Y = abs(y + .5 - H / 2) / H
   if (abs(X - Y) < .6 / max(W, H)) return marble[6]
   const rib = X > Y ? y : x
   return cobalt[rib % 2 ? 1 : edgeOf(f) === 0 ? 5 : 3]
  },
  // Steps climb the front face under a glazed runner with gilt edges.
  maw_stair(f) {
   const {x, y, W, side} = f
   if (side !== 1) return stone(f)
   const edge = min(x, W - 1 - x), tread = y % 2 === 0
   if (edge < 2) return marble[tread ? 7 : 4]
   if (edge === 2) return gold[tread ? 4 : 2]
   return cobalt[tread ? 4 : 1]
  },
  maw_shrine(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return stone(f)
   const edge = min(x, W - 1 - x)
   if (y === 0 || y === H - 1) return gilt(f, 3)
   if (edge < 2) return marble[edge ? 4 : 7]
   return stone({...f, y: 2}, 0)
  },
  // Saddle cloth: ivory hem, one large lotus and a gold fringe.
  maw_cloth(f, trim = 3) {
   const {x, y, W, H, side} = f, t = Number(trim)
   if (side === 1 || side === 3 || side === 5) return y >= H - t ? fringe(x, y - H + t, t) : y % 4 ? glaze({...f, y: 2}) : marble[6]
   if (side === 4) return edgeOf(f) === 0 ? marble[(x + y) % 5 ? 6 : 7] : (x + y) % 6 === 0 || (x - y + 60) % 6 === 0 ? cobalt[4] : glaze(f)
   if (y >= H - t) return fringe(x, y - H + t, t)
   const edge = min(x, W - 1 - x, y, H - t - 1 - y)
   if (edge === 0) return marble[(x + y) % 5 ? 6 : 7]
   if (edge === 1) return cobalt[0]
   if (H < 12) return (x + y) % 4 === 0 ? marble[6] : (x + y) % 4 === 2 && y % 2 ? cobalt[5] : glaze({...f, y: 2, side: 1})
   const height = motif(x, y, W, H - t, 2)
   if (height) return porcelain(height)
   if (motif(x - 1, y - 1, W, H - t, 2)) return cobalt[0]
   return glaze({...f, y: max(1, min(H - 2, y)), side: 1})
  },
  maw_tooth(f, root = 'up') {
   const {x, y, H, side} = f
   if (side > 3) return marble[side === 4 ? 7 : 5]
   const t = root === 'up' ? y / H : 1 - (y + 1) / H
   return marble[clamp((t < .2 ? 4 : t < .5 ? 6 : 7) - (x && side % 2 === 0 ? 1 : 0), 7)]
  },
  maw_eye: drawing({base: 'maw', faces: {front: 'kkkkk\nHJkLI\nHIkJI\nmGkHm'}}),
  // The mouth floor glows deep in the throat and darkens towards the teeth.
  maw_gullet(f) {
   const {x, y, W, H, side} = f
   if (side !== 4) return styles.maw(f)
   const depth = 1 - (y + .5) / H, off = abs(x + .5 - W / 2) / W * 2, light = depth * 7.5 - 2.6 - off * 2.2 + (hash(x, y) - .5)
   return light > 1 ? glow[clamp(light - 1, 5)] : light > -1.4 ? petal[clamp(light + 2.2, 3)] : maw[clamp(hash(x >> 1, y >> 1) * 2, 2)]
  }
 }
}

const tailPath = [[22.5, 24], [19.8, 34.5], [16.2, 44.5], [12.4, 54], [9.2, 63], [7, 71.5], [6.2, 79], [7.4, 86]]
const tailSize = [[24, 15], [20, 13], [17, 11], [13, 9], [10, 8], [7, 6], [5, 4]]

export function model(creature) {
 const {bone, box, petal, ring, tassel, use} = creature(id, {
  story: 'A crocodile carries the court temple on its back. The great lotus opens above four lantern towers whenever the moon reaches the pool.',
  role: 'Boss', health: 400, collision: {width: 3.2, height: 3.4}, yaw: .78, pitch: .26
 })
 bone('heart', 0, 20, 3, null)
 box('maw_hide:48', 0, 22, -13, 30, 17, 16)
 box('maw_hide:46', 0, 21, 4, 33, 18, 20)
 box('maw_hide:48', 0, 22.5, 19.5, 28, 16, 13)
 box('maw_hide:48', 0, 23, -23.5, 22, 13, 7)
 box('plates', 0, 11.5, -8, 22, 5, 16)
 box('plates', 0, 11, 8, 24, 5, 16)
 box('maw_collar', 0, 23, -24, 32, 13, 4)
 box('maw_collar', 0, 24.5, -24, 25, 20, 3)
 box('maw_cloth:2', 0, 31.5, 4, 36, 2, 24)
 for (const s of sides) {
  box('maw_cloth:2', s * 18.2, 28, 4, 2, 7, 24, {roll: s * 4})
  box('maw_cloth', s * 18.6, 24, 2.6, 2, 14, 11, {roll: s * 3})
 }
 bone('bell', 0, 14, -24)
 box('brass', 0, 13.5, -24, 3, 3, 3)
 box('brass', 0, 9.5, -24, 7, 5, 7)
 box('maw_collar', 0, 7, -24, 9, 2, 9)
 box('pearl', 0, 5.4, -24, 3, 2, 3)
 for (const s of sides) for (const [i, z] of [-1.2, 5.2].entries()) {
  bone('tassel_' + side(s) + '_' + i, s * 18.6, 15.6, z)
  box('glaze', s * 18.6, 14.6, z, 3, 2, 3)
  box('lamp', s * 18.6, 12, z, 3, 4, 3)
 }

 // The temple: three terraces, a stair to the moonlit door, a hipped roof and the great lotus.
 bone('temple', 0, 33, 4)
 box('maw_slab', 0, 33.5, 4, 31, 2, 31)
 box('maw_wall:fret', 0, 37, 4, 28, 5, 28)
 box('maw_slab', 0, 40, 4, 30, 1, 30)
 box('maw_wall:arches', 0, 42.5, 4, 22, 4, 22)
 box('maw_slab', 0, 45, 4, 24, 1, 24)
 box('maw_wall:waves', 0, 47.5, 4, 16, 4, 16)
 box('maw_slab', 0, 50, 4, 18, 1, 18)
 box('maw_stair', 0, 41, -10.2, 8, 22, 3, {pitch: 31})
 for (const s of sides) box('blade', s * 5, 41, -10.2, 2, 23, 5, {pitch: 31})
 box('maw_shrine', 0, 54.5, 4, 12, 8, 12)
 box('window', 0, 54, -2.6, 6, 7, 1)
 box('window', 0, 54.5, 10.6, 6, 6, 1, {yaw: 180})
 for (const s of sides) box('window', s * 6.6, 54.5, 4, 6, 6, 1, {yaw: -s * 90})
 box('maw_roof', 0, 59.5, 4, 19, 2, 19)
 box('maw_roof', 0, 61.3, 4, 13, 2, 13)
 box('brass', 0, 62.8, 4, 9, 1, 9)
 for (const s of sides) for (const e of sides) {
  box('brass', s * 9.4, 61, 4 + e * 9.4, 3, 1, 3, {pitch: e * 20, roll: s * 20})
  const x = s * 12.8, z = 4 + e * 12.8
  box('brass', x, 41, z, 5, 1, 5)
  box('banded', x, 44, z, 3, 5, 3)
  box('lantern', x, 48.8, z, 4, 5, 4)
  box('maw_roof', x, 51.8, z, 7, 1, 7)
  box('glaze', x, 52.8, z, 4, 1, 4)
  box('brass', x, 54, z, 2, 2, 2)
 }
 ring(0, 63.5, 4, 2.2, 5, 36, 14, 5, 13, 3)
 bone('pistil', 0, 63.5, 4, 'temple')
 box('pearl', 0, 69, 4, 3, 12, 3, {yaw: 45})
 for (let i = 0; i < 5; i++) {
  bone('mote_' + i, 0, 66 + i, 4, 'temple')
  box('pearl', 0, 66 + i, 4, 2, 2, 2)
 }
 for (let i = 0; i < 8; i++) {
  const a = i * PI / 4, b = a + PI / 8
  bone('petal_' + i, -4.4 * sin(a), 63.5, 4 - 4.4 * cos(a), 'temple')
  petal(0, 63.5, 4, 4.8, i * 45, 64, 8, 11, 0)
  bone('inner_' + i, -3.2 * sin(b), 63.5, 4 - 3.2 * cos(b), 'temple')
  petal(0, 63.5, 4, 3.6, i * 45 + 22.5, 38, 5, 13, 1)
 }

 // A long skull in tapering steps. The eyes sit under heavy brows and look ahead.
 bone('head', 0, 24, -25)
 box('maw_hide:48', 0, 23.5, -27, 17, 12, 10)
 box('maw_snout:38', 0, 26, -36, 22, 10, 12)
 box('maw_hide:99', 0, 31.4, -34.5, 17, 2, 11)
 box('maw_snout:34', 0, 24.8, -45.5, 15, 7, 9)
 box('maw_snout:34', 0, 24.6, -53, 12, 6, 9)
 box('maw_snout:30', 0, 24.75, -60.5, 15, 7, 8)
 box('glaze', 0, 27.7, -53.6, 5, 2, 8)
 box('inlay', 0, 29.8, -43.4, 9, 2, 9, {pitch: -28})
 box('maw', 0, 21.2, -48, 11, 2, 28)
 for (const s of sides) {
  box('ivory', s * 8.6, 32.6, -39.4, 7, 3, 11, {pitch: 5, yaw: s * 9, roll: s * 14})
  box('ivory', s * 9.2, 34.2, -36.8, 4, 2, 7, {pitch: 8, yaw: s * 9, roll: s * 14})
  box('glaze', s * 9.7, 28.8, -41.2, 6, 6, 3, {yaw: -s * 30})
  box('maw_snout:0:0', s * 11.4, 22, -35, 4, 9, 11)
  box('ivory', s * 13.4, 25.6, -31, 2, 4, 6, {yaw: -s * 14})
  box('ivory', s * 13.4, 20.6, -30.5, 2, 4, 5, {yaw: -s * 14})
  box('maw_hide:99', s * 4.2, 28.4, -60.6, 5, 2, 5, {roll: s * 8})
  box('maw', s * 4.4, 28.5, -63, 3, 1, 1)
  for (const [x, z, h] of [[2.6, -64.6, 3], [6.6, -64.4, 4], [7.6, -60, 3], [6.9, -53, 3], [7.7, -46.6, 5], [7.8, -43.2, 4]]) box('maw_tooth', s * x, 22 - h / 2, z, 2, h, 2)
  bone('eye_' + side(s), s * 10.6, 27.2, -42.8, 'head')
  box('maw_eye', s * 10.6, 29, -42.7, 5, 4, 1, {yaw: -s * 30})
  use('head')
 }
 bone('jaw', 0, 20.5, -31.5, 'head')
 box('maw_jaw', 0, 17, -37, 20, 6, 13)
 box('maw_jaw', 0, 17.4, -49, 13, 5, 14)
 box('maw_jaw', 0, 17, -59.2, 13, 6, 8)
 box('maw_gullet', 0, 19.6, -45, 11, 2, 26)
 box('blush', 0, 20.6, -48, 6, 1, 14)
 for (const s of sides) {
  box('brass', s * 13.4, 20.4, -34.5, 2, 4, 4)
  for (const [x, z, h] of [[6.9, -55.7, 6], [6.9, -50.2, 5]]) box('maw_tooth:down', s * x, 18.6 + h / 2, z, 2, h, 2)
 }

 for (const s of sides) {
  bone('shoulder_' + side(s), s * 16, 29, -13)
  box('maw_hide:70', s * 19, 28.5, -12.5, 11, 5, 14)
  box('inlay', s * 24.8, 23.5, -12.5, 2, 15, 15, {roll: s * 6})
  box('ivory', s * 23.6, 31, -12.5, 3, 2, 13, {roll: s * 6})

  bone('leg_front_' + side(s), s * 15, 23, -13)
  box('maw_hide:30', s * 18.8, 20.2, -11.2, 9, 12, 11, {pitch: -24})
  bone('shin_front_' + side(s), s * 19, 13, -8, 'leg_front_' + side(s))
  box('marble', s * 19.6, 10.8, -9.3, 6, 9, 6, {pitch: 28})
  bone('foot_front_' + side(s), s * 20, 5, -12.5, 'shin_front_' + side(s))
  box('marble', s * 20, 5.2, -12.5, 5, 5, 5)
  box('collar', s * 20, 6, -12, 8, 2, 8, {pitch: 10})
  box('coat', s * 20.5, 2.2, -14, 11, 4, 12)
  for (let i = 0; i < 3; i++) box('ivory', s * 20.5 + (i - 1) * 3.8, 1.6, -21, 3, 3, 5)

  bone('leg_rear_' + side(s), s * 14, 23, 19)
  box('maw_hide:30', s * 17.6, 21.8, 17.8, 11, 13, 13, {pitch: 18})
  bone('shin_rear_' + side(s), s * 19.5, 14, 13.5, 'leg_rear_' + side(s))
  box('marble', s * 20, 11.1, 15.4, 6, 10, 6, {pitch: -30})
  bone('foot_rear_' + side(s), s * 20.5, 5, 19.5, 'shin_rear_' + side(s))
  box('marble', s * 20.5, 5.2, 19.5, 5, 5, 5)
  box('collar', s * 20.5, 6, 19.2, 8, 2, 8, {pitch: -10})
  box('coat', s * 20.8, 2.2, 17.4, 11, 4, 13)
  for (let i = 0; i < 3; i++) box('ivory', s * 20.8 + (i - 1) * 3.8, 1.6, 9.8, 3, 3, 5)
 }

 // Seven tail joints. Paired scutes shrink and meet in one row before the lotus bud at the tip.
 tailSize.forEach(([w, h], i) => {
  const [[y0, z0], [y1, z1]] = [tailPath[i], tailPath[i + 1]], pitch = turned(atan2(y0 - y1, z1 - z0))
  const y = (y0 + y1) / 2, z = (z0 + z1) / 2, d = round(hypot(y1 - y0, z1 - z0)) + 2
  bone('tail_' + i, 0, y0, z0, i ? 'tail_' + (i - 1) : 'heart')
  box('maw_hide:42', 0, y, z, w, h, d, {pitch})
  if (i < 6) box('maw_hide:99', 0, y + h / 2 + .4, z, w - (i < 4 ? 6 : 3), 2, d - 2, {pitch})
  if (i < 4) for (const s of sides) box('ivory', s * (w / 2 - 4), y + h / 2 + 2.4, z + 1, 2, 4 - floor(i / 2), 6, {pitch: pitch + 8})
  else if (i < 6) box('ivory', 0, y + h / 2 + 2, z + 1, 2, 3, 5, {pitch: pitch + 8})
 })
 box('brass', 0, 7.4, 86, 6, 5, 2)
 box('pearl', 0, 7.6, 89, 3, 3, 5)
}

const legs = sides.flatMap(s => [['front', -1], ['rear', 1]].map(([name, knee]) => ({
 bones: ['leg_', 'shin_', 'foot_'].map(part => part + name + '_' + side(s)), knee, s, front: name === 'front'
})))
const eyes = sides.map(s => 'eye_' + side(s)), tail = tailSize.map((_, i) => 'tail_' + i)
const tassels = sides.flatMap(s => [0, 1].map(i => 'tassel_' + side(s) + '_' + i))
// Feet stay where they stand, whatever the body does. `set` moves single feet: {front_right: {x, y, z}}.
const stand = (p, set = {}) => {
 for (const {bones, knee, s, front} of legs) plant(p, bones, {knee, ...set[(front ? 'front_' : 'rear_') + side(s)]})
}
// The bell and the lamps under the saddle hang from the body and answer it late.
const dangle = (p, swing, roll = 0) => {
 hang(p, 'bell', swing, roll)
 tassels.forEach((name, i) => hang(p, name, swing * (1 - i % 2 * .25), roll * .8))
}
// Tail joints take a yaw and a pitch from functions of the joint, base first.
const whip = (p, yaw, pitch = () => 0) => tail.forEach((name, i) => p.turn(name, pitch(i), yaw(i)))
// Lay the tail along a line of joint heights over the floor, `amount` of the way per joint.
function trail(p, heights, amount, tilt = 0) {
 let before = 0
 tail.forEach((name, i) => {
  const [[y0, z0], [y1, z1]] = [tailPath[i], tailPath[i + 1]], run = z1 - z0
  const change = turned(atan2(heights[i] - heights[i + 1], run) - atan2(y0 - y1, run)) * amount(i) - tilt
  p.turn(name, change - before)
  before = change
 })
}
// Lift every tail joint that would dip into the floor, base first, so the tail drapes over it.
function skim(p, floor = -.4) {
 tail.forEach((name, i) => {
  const space = transforms(p.bones, p.pose), bone = p.bones.find(b => b.name === name)
  let low = Infinity
  for (const cube of bone.cubes) {
   const local = cubeSpace(cube)
   for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) low = min(low, space[name](local([a, b, c]))[1])
  }
  if (low < floor) p.turn(name, -turned((floor - low) / (tailPath[i + 1][1] - tailPath[i][1])))
 })
}
// Lotus rings: 0 is the open rest shape, 1 a closed bud, below 0 thrown wide.
function lotus(p, outer, inner, core = 0) {
 for (let i = 0; i < 8; i++) {
  const a = i * PI / 4, b = a + PI / 8
  p.turn('petal_' + i, 50 * outer * cos(a), 0, -50 * outer * sin(a))
  p.turn('inner_' + i, 27 * inner * cos(b), 0, -27 * inner * sin(b))
 }
 p.move('pistil', 0, core)
}

const step = .68, reach = 7.3
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.5, loop: true, stride: strideLength(reach, step)},
  {key: 'bite', length: 1.6, trigger: true}, {key: 'sweep', length: 2.2, trigger: true},
  {key: 'bloom', length: 3.6, gesture: true}, hit(), death(2.9)
 ],
 idle(p, u) {
  const air = breath(u), lean = wave(u), look = hold(u, .3, .38, .56, .68)
  p.move('heart', .7 * lean, -.7 * air, 0)
  p.turn('heart', .5 * air, 0, -.9 * lean)
  p.turn('temple', -.4 * air, 0, .7 * (wave(u, .06) + .37))
  for (const s of sides) p.turn('shoulder_' + side(s), 0, 0, s * 2 * air)
  p.turn('head', 1.5 * breath(u - .08) - 2 * look, 9 * look, -3 * look)
  p.turn('jaw', -2 - 7 * hold(u, .4, .5, .54, .64))
  whip(p, i => 1.4 * wave(u, i * .06) + (i > 3 ? 5 * hold(u, .7, .78, .84, .96) : 0),
   i => i > 3 ? 2 * breath(u - (i - 3) * .05) : 0)
  lotus(p, .05 * air, .06 * breath(u - .1))
  blink(p, eyes, u, [.27, .72], .03)
  dangle(p, 2.5 * wave(u), 3 * wave(u, 0, 2))
  stand(p)
 },
 walk(p, u) {
  // Rear, front, rear, front: each side steps together, so the weight rolls over to the other one.
  const over = cos(2 * PI * (u - .46)), late = cos(2 * PI * (u - .56)), beat = wave(u, .02, 2)
  p.move('heart', 1.4 * over, -1.85 + .75 * beat, 0)
  p.turn('heart', .7 * wave(u, .1, 2), 2.6 * wave(u, .1), -2.4 * over)
  p.turn('temple', 1.1 * wave(u, .24, 2), 0, 2.4 * late)
  p.turn('head', 1 - .9 * wave(u, .1, 2), -3.4 * wave(u, .1), 2 * over)
  p.turn('jaw', -2.5 - 1.5 * wave(u, .3, 2))
  for (const s of sides) p.turn('shoulder_' + side(s), 5 * cos(2 * PI * (u - (s < 0 ? .84 : .34))), 0, s * 2 * max(0, -s * over))
  whip(p, i => 4.4 * wave(u, .28 + i * .09), i => .8 * wave(u, .3 + i * .05, 2) - (i > 3 ? 1 : 0))
  lotus(p, .05 * wave(u, .3, 2), .05 * wave(u, .4, 2))
  dangle(p, 5 * wave(u, .3, 2), 6 * late)
  skim(p)
  pace(p, u, legs.map(({bones, knee, s, front}) => ({bones, knee, delay: (s < 0 ? .5 : 0) - (front ? .25 : 0)})),
   {duty: step, reach, raise: 2.8, roll: 17})
 },
 bite(p, u) {
  // Sink back and gape, hold, lunge; the jaws meet on one frame, then two slow chews.
  const back = hold(u, 0, .24, .42, .5), snap = .5, out = hold(u, .42, .5, .66, .96), gape = hold(u, .06, .26, .455, .5)
  const chew = accent(u, .68, .06, .07) + .7 * accent(u, .82, .06, .07), jolt = wobble(u, snap, 5, 9)
  p.move('heart', 0, -3 * back - 1.6 * out + .5 * jolt, 4.4 * back - 7.5 * out)
  p.turn('heart', 2 * back - 3 * out - .8 * jolt)
  p.turn('temple', -2 * back + 2.4 * out + 3 * wobble(u, snap, 3, 6))
  p.move('head', 0, 0, .6 * back - 3 * out)
  p.turn('head', 13 * back + 1 * out + 3 * jolt + 3 * chew, 0, 7 * hold(u, .54, .64, .84, .96) - 3 * chew)
  p.turn('jaw', -2 * (1 - ramp(u, .4, .5)) * (1 - gape) - 33 * gape - 10 * chew - 2 * ramp(u, .9, 1))
  for (const s of sides) p.turn('shoulder_' + side(s), 6 * back - 8 * out, 0, s * 3 * back)
  whip(p, i => 0, i => -3.4 * hold(u, .04 + i * .015, .26 + i * .015, .44 + i * .015, .54 + i * .015) + 2 * wobble(u, snap + i * .02, 2.5, 6))
  blink(p, eyes, u, [snap + .02], .06)
  lotus(p, .3 * back - .12 * wobble(u, snap, 3, 6), .3 * back)
  dangle(p, -14 * wobble(u, .44, 2.6, 4))
  stand(p)
 },
 sweep(p, u) {
  // The body winds to one side, then the lash travels from the hips to the tip.
  const lash = t => stops(t, [[0, 0], [.3, -1], [.38, -1.04], [.56, 1.12], [.64, 1.15], [.87, -.08], [.97, 0]])
  const body = lash(u + .02), low = hold(u, .04, .3, .7, .96), at = i => lash(u - i * .025 * (1 - ramp(u, .62, .9)))
  p.move('heart', -1.2 * body, -2.6 * low, 1.5 * low)
  p.turn('heart', 1.5 * low, 7.5 * body, 2 * lash(u - .02))
  p.turn('temple', 0, 0, -4 * lash(u - .05) - 2 * wobble(u, .58, 3, 5))
  p.turn('head', 1.5 * low, 14 * lash(u - .04) - 6 * body, -5 * body)
  p.turn('jaw', -2 - 17 * hold(u, .36, .44, .6, .76))
  for (const s of sides) p.turn('shoulder_' + side(s), 0, 0, s * 4 * low)
  whip(p, i => [4, 9, 13, 16, 17, 17, 15][i] * at(i), i => [-2.5, -1, -.5, 0, 0, -1, -2][i] * low)
  lotus(p, .16 * low + .1 * wobble(u, .56, 3, 5), .2 * low)
  dangle(p, 0, -13 * lash(u - .06))
  skim(p)
  stand(p)
 },
 bloom(p, u) {
  // Gather, rear up on straight forelegs, close the lotus, then open it ring by ring over one long bellow.
  const sink = hold(u, .02, .14, .18, .28), rise = hold(u, .18, .34, .78, .94), bellow = hold(u, .33, .42, .74, .86)
  const outer = stops(u, [[.04, 0], [.26, .95], [.36, 1], [.46, -.34], [.52, -.26], [.8, -.26], [.96, 0]])
  const inner = stops(u, [[.02, 0], [.22, .8], [.46, .9], [.56, -.5], [.62, -.4], [.8, -.4], [.95, 0]])
  const core = stops(u, [[.04, 0], [.24, -1.5], [.54, -1.5], [.64, 6], [.7, 5], [.8, 5], [.96, 0]])
  p.move('heart', 0, -2.6 * sink - 2.4 * rise, 2 * rise)
  p.turn('heart', -2.5 * sink + 9.5 * rise)
  p.turn('temple', 1.5 * sink - 5.5 * hold(u, .2, .38, .78, .95))
  p.turn('head', -9 * sink + 14 * hold(u, .22, .36, .76, .92))
  p.turn('jaw', -2 - 27 * bellow)
  for (const s of sides) p.turn('shoulder_' + side(s), 4 * sink - 5 * rise, 0, s * 5 * rise)
  whip(p, i => 5 * hold(u, .3 + i * .02, .44 + i * .02, .74, .9) * (i > 2))
  trail(p, [16.6, 12.4, 9, 6.8, 5.6, 5.6, 7.4, 11], i => rise, 9.5 * rise)
  lotus(p, outer, inner, core)
  for (let i = 0; i < 5; i++) {
   const t = max(0, min(1, (u - .56 - i * .035) / .3)), a = i * 2.4 + 3 * t, wide = 9 * smooth(t * 1.6)
   p.move('mote_' + i, wide * sin(a), 15 * t, wide * cos(a))
   p.grow('mote_' + i, t < 1 ? 1 - t ** 3 : .05)
  }
  blink(p, eyes, u, [.17, .9], .04)
  dangle(p, -5 * wobble(u, .28, 2, 3))
  skim(p)
  stand(p)
 },
 hit(p, u) {
  const a = accent(u, .2, .2, .8), late = accent(u, .35, .3, .65)
  p.move('heart', -1.6 * a, -1.8 * a, 2.4 * a)
  p.turn('heart', 2.5 * a, -3 * a, 4 * a)
  p.turn('temple', -3 * late, 0, -5 * late)
  p.turn('head', 7 * a, -11 * a, 7 * a)
  p.turn('jaw', -2 - 15 * a)
  whip(p, i => 4 * accent(u, .22 + i * .03, .2, .6), i => -1.5 * a)
  lotus(p, .3 * late, .3 * late)
  blink(p, eyes, u, [.2], .2)
  dangle(p, -9 * late, 7 * late)
  stand(p)
 },
 death(p, u) {
  // A foreleg gives way and the shoulder crashes. One heave lifts it halfway, then the whole
  // body drops flat and the chin comes last.
  const reel = hold(u, 0, .1, .12, .24), buckle = drop(u, .15, .28), fall = drop(u, .49, .61), chin = drop(u, .73, .85)
  const strain = hold(u, .31, .43, .47, .6), kneel = buckle * (1 - fall) * (1 - .5 * strain)
  const first = wobble(u, .28, 4, 15) * (1 - strain), second = wobble(u, .61, 4, 14)
  p.move('heart', 2 * reel - 2.2 * buckle, -1.5 * reel - 3.4 * kneel - 7.6 * fall + 1.2 * first + 1.1 * second, 2.5 * reel - 1.5 * buckle)
  p.turn('heart', 4 * reel - 8 * kneel + 1.2 * second, 5 * buckle, -5 * reel + 7.5 * kneel + 1.5 * fall - 2 * first)
  p.turn('temple', -3 * reel - 3 * fall + 4 * first - 3 * second, 0, 5 * reel + 4 * kneel + 3 * fall + 6 * first + 5 * second)
  p.move('head', 0, -3 * chin, 0)
  p.turn('head', 12 * reel + 6 * kneel + 13 * strain + 7 * fall * (1 - chin) - 5 * chin + 1.6 * wobble(u, .85, 4, 20), -6 * strain - 4 * fall, -8 * kneel + 7 * strain * fall - 1.5 * fall)
  p.turn('jaw', -2 * (1 - chin) - 20 * reel - 16 * strain - 10 * hold(u, .61, .65, .72, .85))
  p.turn('shoulder_right', 0, 0, -20 * buckle)
  p.move('shoulder_right', -1.5 * buckle, 2 * buckle, 0)
  p.move('shoulder_left', 1.5 * fall, 2 * fall, 0)
  p.turn('shoulder_left', 0, 0, 6 * buckle + 16 * fall)
  whip(p, i => 5 * hold(u, .1 + i * .02, .2 + i * .02, .5, .62) + 3.4 * ramp(u, .56 + i * .02, .7 + i * .02))
  trail(p, [15.9, 11, 7.6, 5.6, 4.5, 3.6, 2.8, 2.6], i => drop(u, .5 + i * .012, .61 + i * .022), -8 * kneel)
  const fold = ramp(u, .52, .84)
  lotus(p, .3 * reel - .2 * first + fold, -.2 * first + .95 * ramp(u, .5, .76), -1.5 * fold)
  for (const name of eyes) p.grow(name, 1, 1 - .88 * ramp(u, .86, .95), 1)
  hang(p, 'bell', -8 * reel + 5 * first, 60 * buckle + 23 * fall + 5 * second)
  p.move('bell', 3.5 * fall, 1.3 * kneel - 1.5 * fall, -3.2 * buckle + 1.3 * chin)
  skim(p)
  tassels.forEach((name, i) => hang(p, name, 6 * first, (i < 2 ? -1 : 1) * 64 * drop(u, .42, .6)))
  for (const {bones, s} of legs) p.move(bones[0], s * 1.3 * fall, .5 * fall, 0)
  stand(p, {
   front_right: {x: -4 * buckle - 1.5 * fall, z: 1 * buckle, turn: 24 * buckle}, front_left: {x: 6 * fall, z: -6 * fall, turn: -14 * fall},
   rear_right: {x: -4.5 * fall, z: 1.5 * fall, turn: 12 * fall}, rear_left: {x: 4 * fall, z: 1.5 * fall, turn: -12 * fall}
  })
 }
}
