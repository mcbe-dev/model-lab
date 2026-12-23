import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, wobble, hit, death} from '../curves.mjs'
import {hang} from '../limbs.mjs'

const {sin, cos, atan2, hypot, abs, floor, PI, max, min} = Math
export const id = 'bell_hopper'
const coils = [0, 1, 2, 3], turn = 3, base = 3.5

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A temple bell that grew a spring where its clapper used to be. It hops along the gallery and rings itself whenever someone forgets to.',
  role: 'Creature', health: 24, collision: {width: 1, height: 2.5}, yaw: .62, pitch: .22
 })
 const eight = [0, 1, 2, 3, 4, 5, 6, 7]
 // One storey of the bell: slabs crossed at 45° make an octagon.
 const storey = (paint, y, w, h, across, slabs = 4) => {
  for (let i = 0; i < slabs; i++) box(paint, 0, y + h / 2, 0, w, h, across, {yaw: i * 45})
 }
 // Eight panels leaning out from an edge of the bell, `lean` degrees from upright. Their outer faces start at height `y`.
 const flare = (paint, y, radius, w, h, d, lean) => {
  const a = lean * PI / 180, r = radius + sin(a) * h / 2 - cos(a) * d / 2, middle = y - cos(a) * h / 2 - sin(a) * d / 2
  for (const i of eight) box(paint, -r * sin(i * PI / 4), middle, -r * cos(i * PI / 4), w, h, d, {pitch: lean, yaw: i * 45})
 }
 // One petal of the lotus on the crown.
 const petal = (angle, radius, open, w, h, tone) => {
  const a = angle * PI / 180, x = -radius * sin(a), z = -radius * cos(a)
  box('petal:' + tone + ':0:100', x, 36 + h / 2, z, w, h, 1, {pitch: -open, yaw: angle, pivot: [x, 36, z]})
 }
 bone('heart', 0, 14, 0, null)
 storey('bell_body', 16, 5, 10, 11)
 box('bell_mouth', 0, 15.5, 0, 9, 1, 9)
 flare('bell_petal', 18, 5.5, 6, 5, 2, 22.5)
 flare('bell_lip', 13.4, 7.4, 7, 3, 2, 45)
 storey('brass', 26, 6, 1, 13)
 flare('bell_dome', 30.4, 4.2, 5, 4, 2, 32)
 box('glaze', 0, 28, 0, 7, 3, 7)
 storey('brass', 30, 4, 1, 9)
 storey('glaze', 31, 6, 1, 6, 2)
 box('bell_window', 0, 22, -5.5, 8, 8, 3)
 box('louver', 0, 22, 5.5, 6, 6, 3)
 // Strike plate on the side of the beam, an inscription on the other.
 box('brass', 5, 22, 0, 3, 6, 4)
 box('brass', 5, 22, 0, 3, 4, 6)
 box('bell_plate', 7, 22, 0, 1, 4, 4)
 box('bell_tablet', -5.5, 22, 0, 2, 8, 5)
 // The gilt loop a temple bell hangs from, with a lotus on it.
 for (const s of sides) box('brass', s * 3, 33.5, 0, 2, 3, 2)
 box('brass', 0, 35.5, 0, 8, 1, 3)
 for (let i = 0; i < 6; i++) petal(i * 60, 1.8, 60, 4, 5, 0)
 for (let i = 0; i < 5; i++) petal(i * 72 + 30, 1.2, 26, 3, 5, 2)
 box('pearl', 0, 38.5, 0, 2, 5, 2, {yaw: 45})
 // A bracket with a striking beam on two hangers, level with the plate.
 box('brass', 9, 28.5, 0, 10, 1, 2)
 for (const [name, x] of [['hanger_in', 9.5], ['hanger_out', 13]]) {
  bone(name, x, 28, 0)
  box('ivory', x, 25.5, 0, 1, 6, 1)
 }
 bone('beam', 9.5, 22, 0, 'hanger_in')
 box('bell_beam', 11.5, 22, 0, 6, 3, 3)
 bone('stem', 0, 14, 0)
 coils.forEach(i => {
  bone('coil_' + i, 0, base + (i + .5) * turn, 0, 'stem')
  const slope = atan2(turn, 8 * PI) * 180 / PI
  for (const k of eight) box('bell_wire', -4 * sin(k * PI / 4), base + turn * (i + (k + .5) / 8), -4 * cos(k * PI / 4), 2, 1, 4, {pitch: slope, yaw: k * 45 + 90})
 })
 bone('rod', 0, 14, 0, 'stem')
 box('pearl', 0, 11, 0, 2, 13, 2)
 bone('foot', 0, 1.5, 0, 'stem')
 storey('bell_sole', 0, 8, 1, 8, 2)
 storey('bell_foot', 1, 5, 2, 12)
 box('bell_tube', 0, 6, 0, 3, 6, 3)
}

// Porcelain, enamel and gilt laid out for the eight faces of the bell, so bands run on round the corners.
export function paints({ramps, clamp, cluster, edgeOf, stone, glaze, gilt}) {
 const {marble, cobalt, gold, glow, maw} = ramps
 const field = f => glaze({...f, side: 1, y: max(1, min(f.H - 2, f.y)), H: max(4, f.H)})
 // Distance from the axis of the bell on a top or bottom face.
 const out = ({x, y, W, H}) => hypot(x + .5 - W / 2, y + .5 - H / 2)
 const petal = ['.####.', '######', '######', '.####.', '..##..']
 const lotus = ['.....', '..#..', '#.#.#', '#####', '.###.', '..#..', '#.#.#', '.###.', '.....', '.....']
 const words = ['###', '#.#', '###', '#.#', '...', '###', '.##', '.#.']
 return {
  bell_lip(f) {
   const {y, side} = f
   if (side === 3) return maw[y]
   if (side !== 1) return gilt(f, 3)
   return gold[[2, 4, 3][y]]
  },
  // Lotus petals hanging over the flare. Inside is the dark mouth of the bell.
  bell_petal(f) {
   const {x, y, side} = f
   if (side === 3) return maw[y > 2 ? 1 : 0]
   if (side !== 1) return field(f)
   return petal[y][x] === '#' ? marble[y === 0 ? 7 : x === 0 || x === 5 ? 5 : 6] : cobalt[1]
  },
  // Porcelain with one brushed lotus to a face.
  bell_body(f) {
   const {x, y, side} = f
   if (side > 3 || lotus[y]?.[x] !== '#') return stone(f, 1)
   return cobalt[y < 5 ? 3 : 2]
  },
  // The ceiling of the mouth, lit round the piston.
  bell_mouth(f) {
   const far = out(f)
   if (f.side !== 5) return maw[far < 3 ? 0 : 1]
   return far < 2 ? glow[4] : far < 3 ? glow[2] : far < 4 ? glow[0] : maw[2]
  },
  // The shoulder in deep enamel, with a grid of gilt studs.
  bell_dome(f) {
   const {x, y, side} = f
   if (side !== 1) return field(f)
   if (x % 2 && y % 2) return gold[y > 1 ? 4 : 5]
   return cobalt[y === 0 ? 4 : cluster(x, y, 5, 4) > .7 ? 3 : 2]
  },
  // The face of the machine: a temple window in a gilt frame.
  bell_window(f) {
   const {x, y, W, H, side} = f, edge = min(x, y, W - 1 - x, H - 1 - y), off = abs(x + .5 - W / 2)
   if (side !== 1) return gilt(f, 2)
   if (!edge) return gilt(f, 3)
   if (y < 3 && off > y) return cobalt[2]
   const far = hypot(off / 3, (y - 4) / 4)
   return glow[clamp(5.2 - far * 3.4, 5)]
  },
  bell_plate(f) {
   const {x, y, W, H, side} = f
   if (side !== 0 && side !== 2) return gilt(f)
   return out(f) < 1 ? marble[7] : edgeOf(f) || (x + y) % 3 ? cobalt[2] : marble[6]
  },
  // Two characters, "under the moon", between gilt rails.
  bell_tablet(f) {
   const {x, y, W, H, side} = f
   if (side !== 0 && side !== 2) return gilt(f)
   if (!x || x === W - 1) return gilt(f)
   return words[y][x - 1] === '#' ? cobalt[2] : marble[7]
  },
  bell_beam(f) {
   const {x, y, W, H, side} = f
   if (side === 0 || side === 2) return x === 1 && y === 1 ? marble[3] : marble[6]
   return x === 1 || x === W - 2 ? gold[y ? 3 : 4] : x === 2 || x === 3 ? cobalt[y ? 2 : 4] : stone(f, 1)
  },
  bell_tube: f => f.side > 3 || !f.y || f.y === 5 ? gilt(f, 4) : cobalt[f.x ? 1 : 2],
  bell_wire: ({y, side}) => gold[side === 5 ? 1 : side === 4 ? 4 : y ? 2 : 4],
  bell_sole: f => cobalt[f.side > 3 ? floor(out(f)) % 2 : 0],
  // Enamel dish with a gilt rim.
  bell_foot(f) {
   const {x, y, H, side} = f
   if (side === 5) return gilt(f, 2)
   if (side === 4) return abs(y + .5 - H / 2) > 5 ? gold[4] : field(f)
   return y === 0 ? gold[4] : gold[2]
  }
 }
}

// A curve through [time, value] points that only comes to rest at its peaks and ends, for springs and throws.
function glide(u, list) {
 const end = list.length - 1, next = list.findIndex(([t]) => t > u)
 if (next < 0) return list[end][1]
 if (!next) return list[0][1]
 const slope = k => (list[k][1] - list[k - 1][1]) / (list[k][0] - list[k - 1][0])
 const speed = k => {
  const [a, b] = !k || k === end ? [0, 0] : [slope(k), slope(k + 1)]
  return a * b > 0 ? 2 * a * b / (a + b) : 0
 }
 const [[t0, a], [t1, b]] = [list[next - 1], list[next]], span = t1 - t0, t = (u - t0) / span
 return a + (b - a) * smooth(t) + span * t * (1 - t) * (speed(next - 1) * (1 - t) - speed(next) * t)
}
// Shorten the spring by `by`. The foot comes up, the rod slides half as far and the
// coil stays one unbroken wire, because every ring closes by the same share.
function press(p, by) {
 p.move('foot', 0, by)
 p.move('rod', 0, by / 2)
 for (const i of coils) {
  p.move('coil_' + i, 0, by * (3.5 - i) / 4)
  p.grow('coil_' + i, 1, 1 - by / (4 * turn), 1)
 }
}
// Tilt the bell on its spring. The foot stays flat where it stands, and the coil bends ring by ring between the two.
function flex(p, by, pitch, roll) {
 const reach = 12.5 - by, half = PI / 360
 press(p, by)
 p.turn('heart', pitch, 0, roll)
 p.move('heart', -reach * sin(roll * half), 0, reach * sin(pitch * half))
 for (const name of ['stem', 'foot']) p.turn(name, -pitch / 2, 0, -roll / 2)
 for (const i of coils) p.turn('coil_' + i, pitch * (i - 1.5) / 4, 0, roll * (i - 1.5) / 4)
}
// Swing the beam on both hangers, so it stays level with its bracket. It meets the strike plate at `contact`.
const contact = -9.5
function swing(p, pitch, roll) {
 const out = max(contact, roll)
 for (const name of ['hanger_in', 'hanger_out']) p.turn(name, pitch, 0, out)
 p.turn('beam', 0, 0, -out)
}
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: 1, loop: true, travel: true},
  {key: 'ring', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  flex(p, 1.4 * breath(u), 0, 1.6 * wave(u))
  swing(p, 4 * wave(u, .04), 3 * breath(u - .1))
  p.land(1, /foot/)
 },
 // `bell` is the height of the bell and `foot` that of the foot, so the spring is always what lies between.
 hop(p, u) {
  const bell = glide(u, [[0, 0], [.16, -4.2], [.3, 1.6], [.46, 7.5], [.62, 1.4], [.72, -3.8], [.85, .6], [1, 0]])
  const foot = 8 * hold(u, .3, .46, .48, .63)
  const tilt = glide(u, [[0, 0], [.13, 4], [.3, -9], [.46, -6], [.64, 3], [.76, -5], [.88, 1], [1, 0]])
  press(p, foot - bell)
  p.turn('heart', tilt)
  hang(p, 'stem', glide(u, [[.3, 0], [.4, -8], [.54, 7], [.63, 0]]))
  swing(p, glide(u, [[0, 0], [.2, -8], [.38, 16], [.6, -14], [.8, 9], [1, 0]]) - tilt, glide(u, [[0, 0], [.3, 8], [.46, 2], [.62, 12], [.8, 0], [1, 0]]))
  p.land(1, /foot/, foot)
 },
 // The beam draws back and strikes. The bell heels over from the blow and rings out in a few slow swings.
 ring(p, u) {
  const sway = 21 * wobble(u, .28, 2.6, 3.4) * (1 - smooth((u - .78) / .22))
  flex(p, glide(u, [[0, 0], [.18, 1.2], [.28, 0], [.34, 1.8], [.46, -.6], [.6, .5], [.75, 0], [1, 0]]), 0, glide(u, [[0, 0], [.18, -5], [.28, 0], [1, 0]]) + sway)
  swing(p, 0, glide(u, [[0, 0], [.17, 46], [.2, 46], [.28, contact], [.4, 26], [.55, 0], [.68, 9], [.82, -1], [1, 0]]))
  p.land(1, /foot/)
 },
 hit(p, u) {
  flex(p, glide(u, [[0, 0], [.2, 3.6], [.52, -1.6], [.78, .5], [1, 0]]), glide(u, [[0, 0], [.2, 19], [.55, -8], [.8, 2], [1, 0]]), glide(u, [[0, 0], [.2, 10], [.55, -5], [.8, 1], [1, 0]]))
  swing(p, glide(u, [[0, 0], [.36, -24], [.7, 9], [1, 0]]), glide(u, [[0, 0], [.36, 24], [.75, -3], [1, 0]]))
  p.land(1, /foot/)
 },
 // The spring gives out: lower and lower bounces, then the bell tips off its foot and rolls onto its flared side.
 death(p, u) {
  press(p, glide(u, [[0, 0], [.09, 3.4], [.17, .4], [.27, 4.2], [.35, 2.6], [.44, 4.6], [.6, 3], [.72, 1], [1, 1]]))
  p.turn('heart', 0, 0, glide(u, [[0, 0], [.1, -4], [.24, 5], [.36, -3], [.46, 8], [.68, 100], [.77, 92], [.86, 97], [1, 97]]))
  p.turn('stem', 0, 0, -glide(u, [[0, 0], [.1, -4], [.24, 5], [.36, -3], [.46, 8], [.56, 14], [.7, 6], [.8, 12], [1, 11]]))
  swing(p, 0, glide(u, [[0, 0], [.1, 8], [.24, -5], [.36, 9], [.5, 20], [.68, contact], [.76, 3], [.84, contact], [1, contact]]))
  p.land()
 }
}
