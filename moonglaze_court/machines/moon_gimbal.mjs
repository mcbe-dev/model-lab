import {sides} from '../kit.mjs'
import {wave, stops, wobble, accent, hold, drop, hit, death} from '../curves.mjs'

export const id = 'moon_gimbal'

const Y = 24
// A sixteen-sided ring. The bars [paint, radius, width, height, depth] repeat clockwise from the top.
function ring(box, ...bars) {
 for (let i = 0; i < 16; i++) {
  const [paint, radius, w, h, d] = bars[i % bars.length], a = i * Math.PI / 8
  box(paint, radius * Math.sin(a), Y + radius * Math.cos(a), 0, w, h, d, {roll: -i * 22.5})
 }
}

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A moon lamp hung inside two gilt rings. It drifts along the colonnade and the rings keep its light level however hard the wind blows.',
  role: 'Creature', health: 18, collision: {width: 1.4, height: 2.2}, yaw: .55, pitch: .24
 })
 bone('heart', 0, Y, 0, null)

 // The lamp swings on two side pins, so it can stay level at any angle of the rings.
 bone('lamp', 0, Y, 0)
 box('gimbal_phase', 0, Y, 0, 8, 8, 8)
 for (const x of sides) for (const z of sides) box('brass', x * 4.5, Y, z * 4.5, 1, 8, 1)
 box('ivory', 0, Y + 4.5, 0, 10, 1, 10)
 box('glaze', 0, Y + 5.5, 0, 8, 1, 8)
 box('brass', 0, Y + 6.5, 0, 5, 1, 5)
 box('pearl', 0, Y + 7.5, 0, 2, 2, 2)
 box('ivory', 0, Y - 4.5, 0, 10, 1, 10)
 box('brass', 0, Y - 5.5, 0, 4, 1, 4)
 box('collar', 0, Y - 7, 0, 6, 2, 6)
 box('brass', 0, Y - 8, 0, 3, 1, 3)
 for (const s of sides) {
  box('brass', s * 7, Y, 0, 6, 2, 2)
  box('gimbal_enamel', s * 5.75, Y, 0, 1, 3, 3)
 }

 // The lit disc swells while the rings hold the lamp level.
 bone('moon', 0, Y, -4, 'lamp')
 box('gimbal_moon', 0, Y, -4.5, 6, 4, 1)
 box('gimbal_moon', 0, Y, -4.75, 4, 6, 1)

 // The inner ring turns on the lamp pins and carries the pins of the outer ring at its top and foot.
 bone('ring_inner', 0, Y, 0)
 ring(box, ['gimbal_orbit', 10, 4, 2, 3])
 for (const s of sides) {
  box('brass', s * 10, Y, 0, 3, 5, 4)
  box('brass', s * 9.75, Y, 0, 3, 4, 5)
  box('gimbal_enamel', s * 9.75, Y, 0, 4, 3, 3)
  box('brass', 0, Y + s * 11.5, 0, 2, 3, 2)
 }

 // Porcelain with cobalt sleeves. Gilt clasps hold the two bearings, the full moon and the new moon.
 bone('ring_outer', 0, Y, 0, 'ring_inner')
 ring(box, ['brass', 13.5, 6, 3, 4], ['ivory', 13.5, 6, 3, 3], ['gimbal_enamel', 13.5, 6, 3, 4], ['ivory', 13.5, 6, 3, 3])
 for (const s of sides) {
  box('gimbal_enamel', 0, Y + s * 13.5, 0, 3, 4, 5)
  box('brass', 0, Y + s * 15.25, 0, 2, 1, 2)
  box(s > 0 ? 'pearl' : 'gimbal_dark', s * 14, Y, 0, 3, 3, 5)
 }
}

// Going round the lamp: the lit full moon in front, a half moon on each flank and the new moon behind.
export function paints({ramps, clamp, cluster, stone, gilt}) {
 const far = ({x, y, W, H}) => Math.hypot(x + .5 - W / 2, y + .5 - H / 2)
 const corner = ({x, y, W, H}) => (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
 return {
  gimbal_phase(f) {
   const {x, y, W, H, side} = f, r = far(f)
   if (side > 3) return stone(f, 1)
   if (corner(f)) return ramps.gold[y ? 2 : 4]
   if (side === 1) return ramps.cobalt[r > 4.3 ? 1 : 0]
   if (r > 4.2) return ramps.cobalt[y < H / 2 ? 3 : 2]
   if (side === 3) return r > 3 ? ramps.marble[y < H / 2 ? 7 : 5] : ramps.cobalt[y < 3 ? 1 : 0]
   // The lit half faces the window, and the dark half keeps a faint rim.
   if (side === 0 ? x >= W / 2 : x < W / 2) return ramps.marble[clamp(7.4 - y * .3 - (cluster(x, y, W, H, side) > .7 ? 1 : 0), 7)]
   return ramps.cobalt[r > 3.2 ? 4 : cluster(x, y, W, H, side) > .6 ? 1 : 0]
  },
  gimbal_moon(f) {
   if (f.side !== 1) return ramps.glow[f.side === 3 ? f.x % 2 : 1]
   const n = cluster(f.x, f.y, f.W, f.H, 4)
   return ramps.glow[clamp(5.4 - far(f) * 1.1 + (n > .75 ? .7 : 0), 5)]
  },
  // A gilt channel, bright along both rims, with a graduation mark on every bar.
  gimbal_orbit(f) {
   const {x, y, W, side} = f, mark = x === W / 2
   if (side === 4) return ramps.gold[y === 1 ? mark ? 1 : 3 : 4]
   if (side === 5) return ramps.gold[y === 1 ? 1 : 2]
   if (side === 1 || side === 3) return ramps.gold[y ? 2 : mark ? 1 : 4]
   return gilt(f)
  },
  // Polished cobalt: a bright upper edge, a dark lower edge and one glint.
  gimbal_enamel(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return ramps.cobalt[x === 0 || y === 0 ? 1 : 0]
   if (side === 4) return ramps.cobalt[x === 1 && y === 1 ? 5 : x === 0 || y === H - 1 ? 4 : 3]
   if (y === 0) return ramps.cobalt[4]
   if (x === 1 && y === 1 && W > 3) return ramps.cobalt[5]
   return ramps.cobalt[y === H - 1 ? 1 : 2]
  },
  gimbal_dark: f => ramps.cobalt[f.side === 4 || f.y === 0 ? 2 : (f.x + f.y) % 3 ? 0 : 1]
 }
}

// The pose every clip starts from: the inner ring dips below the window and the outer ring frames it.
const INNER = 62, OUTER = -45, rad = Math.PI / 180

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 10, loop: true}, {key: 'drift', length: 2.4, loop: true, travel: true},
  {key: 'level', length: 3.4, gesture: true}, hit(), death(2.8)
 ],
 rings(p, inner, outer) {
  p.turn('ring_inner', inner)
  p.turn('ring_outer', 0, outer)
 },
 // The inner ring lingers while it stands clear of the window and hurries across it.
 idle(p, u) {
  const inner = 71.6 - 360 * u
  p.move('heart', 0, 1.1 * wave(u, 0, 2))
  motion.rings(p, inner - 16 * Math.sin(2 * inner * rad), OUTER + 720 * u)
 },
 drift(p, u) {
  p.move('heart', 0, .7 * wave(u, .1))
  motion.rings(p, INNER - 6 + 6 * wave(u, .25), OUTER + 720 * u)
 },
 // Each ring whirls half a turn, catches in the plane of the window, holds and swings on to its start.
 level(p, u) {
  const s = u * 3.4
  const outer = stops(s, [[0, 0], [.35, -28], [1.05, 240], [1.25, 217], [1.43, 227.5], [1.6, 225], [2.35, 225], [3.08, 368], [3.4, 360]])
  const inner = stops(s, [[.1, 0], [.55, 15], [1.35, -256], [1.57, -234], [1.75, -244.5], [1.92, -242], [2.45, -242], [3.18, -367], [3.4, -360]])
  p.move('heart', 0, stops(s, [[0, 0], [.45, -1.4], [1.3, 1.8], [2.4, 1.8], [3.4, 0]]))
  p.grow('moon', 1 + stops(s, [[1.5, 0], [1.85, .22], [2.05, .16], [2.4, .16], [2.8, 0]]))
  motion.rings(p, INNER + inner, OUTER + outer)
 },
 hit(p, u) {
  const jolt = accent(u, .25, .25, .7)
  p.move('heart', 0, 1.5 * jolt, 3 * jolt)
  p.turn('heart', 9 * jolt, 0, -8 * jolt)
  p.turn('lamp', stops(u, [[0, 0], [.25, -24], [.55, 14], [.8, -5], [1, 0]]))
  motion.rings(p, INNER + stops(u, [[0, 0], [.25, 24], [.62, -13], [1, 0]]), OUTER + stops(u, [[0, 0], [.3, -34], [.7, 12], [1, 0]]))
 },
 // The hover fails, the rings run down and fold together, the rim strikes and the lamp leans on its weight.
 death(p, u) {
  const s = u * 2.8, rattle = wobble(s, 1.16, 3.2, 4.5)
  const inner = stops(s, [[0, 62], [.55, 38], [.8, 44], [1.12, 54], [1.42, 66.8]]) + 5 * rattle
  p.move('heart', 0, stops(s, [[0, 0], [.18, .8], [.5, -2.6], [.72, -1.2]]))
  p.turn('heart', 0, stops(s, [[.7, 0], [1.4, 14]]))
  p.turn('lamp', stops(s, [[.3, 0], [.55, 7], [.85, -5], [1.15, 8], [1.5, -36], [1.72, -27], [1.9, -30]]))
  motion.rings(p, inner, stops(s, [[0, OUTER], [1.1, 180]]) - 7 * rattle)
  p.land(drop(s, .74, 1.12))
 }
}
