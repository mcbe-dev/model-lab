import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, drop, recoil, puffs, embers, hit, death} from '../curves.mjs'
import {ramps, noise, metal, pick, stripe} from '../brushes.mjs'
import {band} from './parts.mjs'

const {sin, cos, asin, atan2, min, max, PI} = Math
const {iron, slate, steel, red, ivory} = ramps
const rad = PI / 180

// Air bags around the hull: an octagon with long flanks. Each entry is one bag on its own bone, with
// the middle of the hull edge it hangs from, the outward direction, and the bag and cuff lengths.
const corner = Math.SQRT1_2
const bags = [
 ...[['front', -1], ['rear', 1]].map(([name, e]) => ({name: 'bag_' + name, x: 0, z: 11 * e, nx: 0, nz: e, bag: 9, cuff: 9})),
 ...sides.map(s => ({name: 'bag_' + side(s), x: 8 * s, z: 0, nx: s, nz: 0, bag: 15, cuff: 15})),
 ...[['front', -1], ['rear', 1]].flatMap(([name, e]) => sides.map(s => (
  {name: 'bag_' + name + '_' + side(s), x: 6 * s, z: 9 * e, nx: corner * s, nz: corner * e, bag: 7, cuff: 6}
 )))
]
const lip = 6, axle = 8, hub = 20, post = 10.75

export function model(creature) {
 const {bone, box} = creature('fan_skiff', {
  story: 'A furnace raft that rides a cushion of its own hot air. The big fan at the stern pushes it across the slag pools faster than anything with feet.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.2}, yaw: .78, pitch: .26
 })
 // A block along one hull edge, `out` units from the edge to its outer face.
 const edge = (paint, {x, z, nx, nz}, out, y, length, h, thick) => {
  const at = out - thick / 2, across = nz === 0
  box(paint, x + nx * at, y, z + nz * at, across ? thick : length, h, across ? length : thick, nx && nz ? {yaw: 45 * Math.sign(nx * nz)} : {})
 }
 bone('heart', 0, axle, 0, null)
 box('red', 0, 8, 0, 16, 4, 14)
 box('red', 0, 7.75, 0, 8, 4, 22)
 box('slate', 0, 5.75, 0, 10, 1, 18)
 box('grate', 0, 5.25, 0, 6, 1, 8)
 for (const b of bags) {
  if (b.nx && b.nz) edge('rib', b, .75, 7.75, 7, 3, 3)
  else edge('skiff_rail', b, 1, 7.75, b.bag, 3, 1)
 }
 // Furnace cabin with the blower pipes that feed the skirt
 box('iron', 0, 14.25, -3.75, 10, 9, 8)
 box('window', 0, 14.25, -8.5, 10, 9, 2)
 box('guard', 0, 19, -4.75, 11, 1, 11)
 box('slate', 0, 12.25, 1.75, 8, 5, 4)
 for (const s of sides) {
  box('copper', s * 5.75, 15.75, -2.5, 3, 3, 3)
  box('copper', s * 6.25, 12.5, -2.5, 2, 5, 2)
  box('steel', s * 6.25, 10.25, -2.5, 3, 1, 3)
 }
 // Fan mount and duct
 box('plate', 0, 15.5, 4, 3, 12, 2)
 band(box, 'skiff_duct', 0, hub, 8, 17, 2, 5)
 box('steel', 0, 10.75, 8, 6, 2, 3)
 for (const s of sides) {
  box('steel', s * 7.25, 13.25, 8, 2, 7, 3)
  box('steel', s * 3, hub, post, 1, 15, 1)
 }
 bone('fan', 0, hub, 8)
 box('steel', 0, hub, 5.75, 2, 2, 2)
 box('slate', 0, hub, 8, 3, 3, 3)
 box('copper', 0, hub, 10, 2, 2, 1)
 const reach = 3.5, pitch = 28
 box('skiff_blade:0', 0, hub + reach, 8, 3, 4, 1, {yaw: pitch})
 box('skiff_blade:1', reach, hub, 8, 4, 3, 1, {pitch})
 box('skiff_blade:2', 0, hub - reach, 8, 3, 4, 1, {yaw: -pitch})
 box('skiff_blade:3', -reach, hub, 8, 4, 3, 1, {pitch: -pitch})
 // Two vanes hinged on the posts behind the duct, coupled by a tie rod
 for (const s of sides) {
  bone('vane_' + side(s), s * 3, hub, post)
  box('skiff_vane', s * 3, hub, 13.25, 1, 9, 4)
  for (const e of sides) box('steel', s * 3, hub + e * 3, 11, 2, 1, 2)
 }
 bone('rudder', 3, 24.75, 14.5, 'vane_left')
 box('steel', 0, 24.75, 14.5, 7, 1, 1)
 for (const b of bags) {
  bone(b.name, 0, lip, 0)
  edge(b.name === 'bag_front_left' ? 'skiff_bag:1' : 'skiff_bag', b, 1.5, 4, b.bag, 4, 4)
  edge('skiff_cuff', b, .5, 1.5, b.cuff, 3, 3)
 }
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 3, 8)
  box('lava', 0, 3, 8, 4 - i, 1, 4 - i)
 }
}

// Pressed seams split a long bag into cells.
const seam = (x, W) => W > 9 ? x % 4 === 3 : W > 5 && x === W >> 1
export const styles = {
 skiff_bag(f, patch = 0) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side + 3)
  if (side === 5) return iron[n > .6 ? 1 : 0]
  if (side === 4) return iron[n > .6 ? 3 : 2]
  if (patch && side === 1 && x > 0 && x < 4 && y > 0 && y < 3) return x === 2 ? red[y === 1 ? 4 : 3] : (x + y) % 2 ? ivory[3] : red[2]
  if (seam(x, W)) return iron[y === 0 ? 1 : 0]
  return y === 0 ? slate[n > .5 ? 2 : 1] : y === 1 ? iron[n > .7 ? 5 : 4] : y === H - 1 ? iron[1] : iron[n > .7 ? 3 : 2]
 },
 skiff_cuff(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side + 9)
  if (side > 3) return iron[n > .6 ? 1 : 0]
  if (seam(x, W)) return iron[0]
  return y === H - 1 ? slate[n > .6 ? 1 : 0] : iron[n > .7 ? 3 : 2]
 },
 // Rub rail: a worn steel edge over the warning stripes.
 skiff_rail(f) {
  if (f.side > 3 || f.W < 3) return metal(steel, 3, f)
  return f.y === 0 ? steel[noise(f.x, 0, f, f.side) > .6 ? 5 : 4] : stripe(f.x, f.y, f)
 },
 // Duct segment: red enamel between two steel hoops outside, a scuffed blade path inside.
 skiff_duct(f) {
  const {x, y, W, H, side} = f
  if (side === 4) {
   if (y === 0 || y === H - 1) return metal(steel, 3, {...f, side: 1, y: 1})
   if (y === H >> 1 && (x === 1 || x === W - 2)) return steel[4]
   return metal(red, 3, {...f, side: 1, y: y === 1 ? 0 : 1})
  }
  if (side === 5) return y === H >> 1 ? steel[noise(x, y, f) > .6 ? 2 : 1] : iron[noise(x, y, f, 4) > .6 ? 2 : 1]
  if (x === W >> 1 && y === 0) return steel[5]
  if (x === W >> 1) return steel[0]
  return metal(steel, 3, f)
 },
 // `way` is the side the tip points to: up, +X, down, -X.
 skiff_blade(f, way) {
  const {x, y, W, H, side} = f
  if (W === 1 || H === 1) return ivory[2 + (x + y) % 2]
  const flip = side === 3
  const out = way === 0 ? H - 1 - y : way === 2 ? y : (way === 1) === flip ? x : W - 1 - x
  if (out === 0) return iron[(x + y) % 2 ? 2 : 3]
  if (out === 3) return red[(x + y) % 2 ? 4 : 5]
  return ivory[out === 2 ? 4 : 3]
 },
 skiff_vane(f) {
  const {x, y, W, H, side} = f
  if (W === 1) return y % 4 < 2 ? ivory[y > 5 ? 3 : 4] : iron[1]
  if (side > 3) return metal(red, 4, f)
  if (y > 5 && y < H - 1) return stripe(x, y, f)
  return x === 0 || x === W - 1 || y === H - 1 ? red[2] : metal(red, 3, f)
 }
}

// Value track: [time, value, ease into it]
function track(u, ...keys) {
 const i = keys.findIndex(key => key[0] > u)
 if (i < 1) return keys.at(i < 0 ? -1 : 0)[1]
 const [a, from] = keys[i - 1], [b, to, ease = smooth] = keys[i]
 return from + (to - from) * ease((u - a) / (b - a))
}
const squeeze = .25, stretch = 1.15

// Poses the hull and lets every bag reach down until `gap` units above the floor, so the skirt gives
// way on the low side and stretches on the high one. Pitch and roll follow the heading of the hull.
function ride(p, {x = 0, y, z = 0, pitch = 0, yaw = 0, roll = 0, gap = .9, puff = () => 0}) {
 const [a, b, c] = [pitch, yaw, roll].map(v => v * rad)
 const m20 = -sin(b) * cos(c), m21 = sin(b) * sin(c) * cos(a) + cos(b) * sin(a), m22 = -sin(b) * sin(c) * sin(a) + cos(b) * cos(a)
 const m10 = sin(c), m00 = cos(b) * cos(c)
 p.move('heart', x, y, z)
 p.turn('heart', atan2(m21, m22) / rad, asin(-m20) / rad, atan2(m10, m00) / rad)
 bags.forEach((bag, i) => {
  const height = (px, pz) => axle + y + sin(c) * px + cos(c) * ((lip - axle) * cos(a) - pz * sin(a))
  const low = min(...[[.5, 1], [.5, -1], [-2.5, 1], [-2.5, -1]].map(([out, e]) =>
   height(bag.x + bag.nx * out - bag.nz * e * bag.cuff / 2, bag.z + bag.nz * out + bag.nx * e * bag.cuff / 2)))
  const tall = max(squeeze, min(stretch, (low - gap + puff(i)) / lip / cos(a) / cos(c)))
  const wide = 1.01 + .12 * (1 - tall)
  p.grow(bag.name, wide, tall, wide)
 })
}
// The tie rod hangs on the left vane and turns back by the same angle, so it stays square to the hull.
function steer(p, angle) {
 for (const s of sides) p.turn('vane_' + side(s), 0, angle)
 p.turn('rudder', 0, -angle)
}

const float = 1.5
export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'glide', length: 1, loop: true, travel: true},
  {key: 'swerve', length: 2.4, gesture: true}, hit, death(2)
 ],
 cushion(p, u, cycles, strength = 1) {
  puffs(p, embers, u, {cycles, strength, travel: [0, -2, 6]})
 },
 // Hovers low. The skirt ripples around the hull and a touch of rudder corrects the heading.
 idle(p, u) {
  ride(p, {
   y: float + .5 * wave(u), pitch: .8 * wave(u, .2), roll: 1.2 * wave(u, .4),
   yaw: 1.5 * wave(u, .3), puff: i => .3 * wave(u, i / 8)
  })
  p.turn('fan', 0, 0, 1080 * u)
  steer(p, track(u, [0, 0], [.18, -8], [.36, -8], [.55, 6], [.72, 6], [.9, 0], [1, 0]))
  motion.cushion(p, u, 2)
 },
 // Nose down, weaving: the rudder leads, then the hull leans and slides.
 glide(p, u) {
  ride(p, {
   x: .7 * wave(u, .35), y: float + .4 + .3 * wave(u, .1), pitch: -4,
   roll: -3 * wave(u, .15), yaw: -2.5 * wave(u, .2), puff: i => .3 * wave(u, i / 8)
  })
  p.turn('fan', 0, 0, 1080 * u)
  steer(p, 11 * wave(u))
  motion.cushion(p, u, 2, 1.1)
 },
 swerve(p, u) {
  ride(p, {
   x: track(u, [0, 0], [.1, -.4], [.5, 7], [.6, 7], [.9, -.8], [1, 0]),
   y: track(u, [0, float], [.1, 1.1], [.34, 2.7], [.5, 2.7], [.72, 1.9], [.86, 1.2], [1, float]),
   z: track(u, [0, 0], [.42, -4], [.55, -4], [.92, 0]),
   pitch: track(u, [0, 0], [.1, 2], [.34, -3], [.5, -3], [.74, 2.5], [.9, -.6], [1, 0]),
   yaw: track(u, [.07, 0], [.5, 60], [.56, 60], [.86, -5], [1, 0]),
   roll: track(u, [0, 0], [.1, -4], [.32, 13], [.5, 13], [.72, -7], [.87, 2], [1, 0])
  })
  p.turn('fan', 0, 0, track(u, [0, 0, v => v], [1, 2160, v => v + .06 * sin(2 * PI * v - PI) ]))
  steer(p, track(u, [0, 0], [.09, -30], [.3, -30], [.48, 28], [.66, 28], [.82, -9], [.93, 3], [1, 0]))
  motion.cushion(p, u, 3, 1 + .5 * smooth((u - .1) / .2) * (1 - smooth((u - .6) / .3)))
 },
 // Knocked back on the stern bags, which push it upright again.
 hit(p, u) {
  const k = recoil(u) - .22 * sin(PI * max(0, (u - .625) / .375)), late = recoil(max(0, u - .12) / .88)
  ride(p, {y: float + .9 * k, z: 3 * k, pitch: 10 * k, roll: 6 * k, yaw: -4 * k})
  p.turn('fan', 0, 0, 180 * u)
  steer(p, 20 * late)
  motion.cushion(p, u, 1)
 },
 // The patched front bag bursts, the hull drops on that corner, then the rest of the skirt sighs flat.
 death(p, u) {
  ride(p, {
   x: track(u, [.1, 0], [.34, 1.5], [.9, 2]), z: track(u, [.1, 0], [.34, -1.5], [.9, -2]),
   y: track(u, [0, float], [.1, float + .5], [.33, -2, drop], [.41, -1.5], [.5, -2], [.56, -2], [.78, -4.5, drop], [.84, -4.15], [.92, -4.38]),
   pitch: track(u, [0, 0], [.1, 1], [.33, -7, drop], [.41, -5.6], [.5, -7], [.56, -7], [.78, 0, drop]),
   roll: track(u, [0, 0], [.1, 1], [.33, -9, drop], [.41, -7.4], [.5, -9], [.56, -9], [.78, 0, drop]),
   yaw: track(u, [.12, 0], [.36, -7], [.92, -10]),
   gap: .9 * (1 - smooth(u / .3))
  })
  p.turn('fan', 0, 0, 450 * (1 - (1 - min(1, u / .86)) ** 2))
  steer(p, track(u, [0, 0], [.2, 0], [.38, 20], [.5, 10], [.62, 14], [.76, 14], [.85, 24], [.95, 19]))
  motion.cushion(p, u, 2, 1 - smooth(u / .4))
 }
}
