import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, ramp, hold, bump, drop, plume, quiet, hit, death} from '../moves.mjs'
import {tone, noise, cluster, border} from '../paint.mjs'

export function model(creature) {
 const {bone, box} = creature('drift_narwhal', {
  story: 'A narwhal swims through the aurora above the caravan with the spare bedrolls strapped to its back. Its ice tusk always points at the next camp.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.6}, yaw: .64, pitch: .2, floats: true, paints
 })
 // The hide paint gets the place of its box, so dapples and belly line run on from box to box.
 const hide = (x, y, z, w, h, d, {pitch = 0, yaw = 0} = {}) =>
  box('narhide:' + [x, y, z, pitch, yaw].map(n => +n.toFixed(2)).join('_'), x, y, z, w, h, d, {pitch, yaw})
 // Slabs that taper the body: a pair of flanks, a back or a belly whose outer face runs
 // from [z, distance] to [z, distance].
 const slope = ([z0, a], [z1, b]) => ({angle: Math.atan2(a - b, z1 - z0), length: Math.round(Math.hypot(z1 - z0, a - b)), at: (a + b) / 2, z: (z0 + z1) / 2})
 const flanks = (y, h, w, from, to) => {
  const {angle, length, at, z} = slope(from, to)
  for (const s of sides) hide(s * (at - w / 2 * Math.cos(angle)), y, z - w / 2 * Math.sin(angle), w, h, length, {yaw: -s * angle * 180 / Math.PI})
 }
 const cap = (s, w, h, from, to) => {
  const {angle, length, at, z} = slope(from, to)
  hide(0, 14.5 + s * (at - h / 2 * Math.cos(angle)), z - h / 2 * Math.sin(angle), w, h, length, {pitch: s * angle * 180 / Math.PI})
 }

 bone('heart', 0, 14, 0, 'root')
 hide(0, 14.5, -3.5, 14, 9, 11)
 hide(0, 14.5, -3, 10, 13, 14)
 flanks(14.5, 8, 5, [1, 7], [12, 5.6])
 cap(1, 8, 5, [2, 6.4], [12, 5.6])
 cap(-1, 9, 5, [2, 6.4], [12, 5.1])
 box('blanket', 0, 20.7, 2.5, 11, 2, 14)
 box('girth', 0, 14.5, -1.5, 15, 10, 3)
 box('girth', 0, 14.5, -1.5, 11, 14, 3)
 box('girth', 0, 14.5, 10, 13, 9, 3)
 box('girth', 0, 14.7, 10, 9, 13, 3)
 for (const s of sides) {
  box('hem', s * 6.6, 17.5, 1, 3, 5, 9)
  box('girth', s * 4, 22, 2.5, 3, 1, 14)
  box('clasp', s * 7.6, 12.5, -1.5, 1, 4, 4)
 }
 for (const s of sides) {
  bone('satchel_' + side(s), s * 7, 17, 5)
  box('satchel', s * 7.4, 13, 5, 3, 6, 7)
  box('hem', s * 7.6, 16.5, 5, 4, 2, 8)
  box('clasp', s * 9.2, 14, 5, 1, 3, 3)
 }
 bone('bedroll', 0, 22, 2.5)
 box('roll:x', 0, 24.6, 2.5, 14, 4, 6)
 box('roll:x', 0, 24.6, 2.5, 12, 6, 4)
 for (const s of sides) {
  box('girth', s * 4, 24.6, 2.5, 3, 7, 5)
  box('girth', s * 4, 24.6, 2.5, 3, 5, 7)
 }

 bone('head', 0, 14.5, -9.5)
 hide(0, 15.2, -12, 8, 11, 8)
 flanks(15, 7, 4, [-20.5, 3.9], [-9, 6.6])
 cap(1, 8, 4, [-19.5, 4], [-14, 6.4])
 cap(1, 7, 4, [-21.6, .5], [-18.6, 4.6])
 hide(0, 13.5, -18.5, 8, 4, 6)
 bone('jaw', 0, 10.5, -11, 'head')
 hide(0, 10, -16, 8, 3, 9, {pitch: 4})
 for (const s of sides) {
  bone('eye_' + side(s), s * 5.1, 14.4, -14, 'head')
  box('nareye', s * 5.1, 14.4, -14, 1, 4, 4, {yaw: s * 13})
 }
 bone('tusk', 0, 13, -21, 'head')
 box('nartusk:6', 0, 13, -25.5, 3, 3, 9)
 box('nartusk:4', 0, 13, -33.5, 2, 2, 8)
 box('nartusk:4', 0, 13, -39.5, 1, 1, 5)

 for (const s of sides) {
  bone('flipper_' + side(s), s * 6.2, 10.8, -6.5)
  box('narfin', s * 9, 10.8, -6, 6, 2, 5, {roll: -s * 25, yaw: -s * 25, pivot: [s * 6.2, 10.8, -6.5]})
  bone('flipper_tip_' + side(s), s * 10.8, 8.6, -4, 'flipper_' + side(s))
  box('narfin', s * 12.6, 8.8, -3.4, 5, 1, 4, {roll: s * 14, yaw: -s * 32, pivot: [s * 10.8, 8.6, -4]})
 }

 bone('tail_0', 0, 14.5, 10.5)
 flanks(14.8, 6, 4, [9, 5.7], [19, 3.9])
 cap(1, 6, 5, [9.5, 5.6], [19, 3.9])
 cap(-1, 7, 5, [9.5, 5.2], [19, 2.9])
 bone('tail_1', 0, 14.7, 18, 'tail_0')
 flanks(15, 5, 3, [17, 4.1], [26, 2.4])
 cap(1, 4, 4, [17.5, 4.1], [26.5, 2.4])
 cap(-1, 5, 4, [17.5, 3.1], [26.5, 1.3])
 bone('tail_2', 0, 15, 25, 'tail_1')
 hide(0, 15, 27, 4, 4, 6)
 bone('fluke', 0, 15, 28.5, 'tail_2')
 for (const s of sides) [[30, 8, 2], [55, 10, 1], [76, 12, 1]].forEach(([yaw, length, thick], i) =>
  box('narfin', s * .5, 15, 27.5 + length / 2, 5, thick, length, {yaw: s * yaw, pivot: [s * .5, 15, 27.5]}))

 // The blowhole breathes steam, the fluke and the tail stock throw snow.
 for (const [name, x, y, z, parent] of [['steam_blow', 0, 21, -12.5, 'head'], ['spray_left', 8, 16, 33, 'fluke'], ['spray_right', -8, 16, 33, 'fluke'], ['spray_stock', 0, 18, 21, 'tail_1']])
  for (let i = 0; i < 3; i++) {
   bone(name + '_' + i, x, y, z, parent)
   box(parent === 'head' ? 'steam' : 'snow', x, y, z, 2, 2, 2)
  }
}

// World place of a texel on a box that may be pitched and yawed.
const place = ({side, x, y, size: [w, h, d]}, [X, Y, Z, pitch, yaw]) => {
 const u = x + .5, v = y + .5, a = pitch * Math.PI / 180, b = yaw * Math.PI / 180
 const [dx, dy, dz] = [
  [-w / 2, h / 2 - v, d / 2 - u], [u - w / 2, h / 2 - v, -d / 2], [w / 2, h / 2 - v, u - d / 2],
  [w / 2 - u, h / 2 - v, d / 2], [u - w / 2, h / 2, d / 2 - v], [u - w / 2, -h / 2, v - d / 2]
 ][side]
 const back = dz * Math.cos(a) + dy * Math.sin(a)
 return [X + dx * Math.cos(b) + back * Math.sin(b), Y + dy * Math.cos(a) - dz * Math.sin(a), Z + back * Math.cos(b) - dx * Math.sin(b)]
}
const line = z => 11.5 + Math.max(0, z + 4) * .07 + (z > -10 ? .35 * Math.sin(z * .4) : 0)
// One soft patch per cell on staggered rows: dark, light or none.
const dapple = (z, v, size) => {
 const row = Math.floor(v / 4.5), along = z + 60 + (row & 1) * 3, cell = Math.floor(along / 6)
 const [a, b, c, d] = [1, 2, 3, 4].map(k => noise(cell, row, k * 7))
 const long = (1.5 + 1.2 * a) * size, tall = (1 + .9 * b) * size
 const dz = along - cell * 6 - 3 - (c - .5) * (6 - 2 * long), dv = v - row * 4.5 - 2.25 - (d - .5) * (4.5 - 2 * tall)
 return (dz / long) ** 2 + (dv / tall) ** 2 > 1 ? 0 : a + b > .7 ? -1 : 1
}
const paints = {
 narhide(f, at) {
  const [x, y, z] = place(f, at.split('_').map(Number)), rise = y - line(z), flank = f.side === 0 || f.side === 2
  // The smile, the blowhole, then the closed lid that shows when the eye sinks in.
  if (z < -16 && f.side < 4 && (z < -18 ? rise < 0 && rise > -1 : rise > 0 && rise < 1)) return tone('hide', 0)
  if (f.side === 4 && Math.abs(x) < 1.1 && z > -13.1 && z < -11.9) return tone('black', 0)
  if (flank && Math.abs(x) > 4 && Math.abs(y - 14) < .5 && z > -16 && z < -12) return tone('black', 0)
  if (rise < -1) return tone('fur', 4 + (cluster(f, 6) > .7 ? 1 : 0) - (f.side === 5 ? 1 : 0))
  const blot = f.side === 5 && cluster(f, 6) > .55 ? 1 : 0
  if (rise < 0) return tone('fur', 2 + blot)
  if (rise < 1) return tone('hide', 4 - blot)
  const v = (x < 0 ? -1 : 1) * (Math.abs(x) + 21 - y)
  return tone('hide', 2 + dapple(z, v, Math.min(1, .45 + rise / 8)) + (flank && f.y === 0 && f.H > 4 ? 1 : 0))
 },
 // Flippers and fluke: a lit leading edge, dapples at the root and a dark trailing edge.
 narfin(f) {
  const {side, x, y, W, H} = f
  if (side === 5) return tone('fur', y > H - 3 ? 1 : 3 + (cluster(f, 6) > .6 ? 1 : 0))
  if (side < 4) return tone('hide', side === 1 ? 4 : side === 3 ? 0 : 2 + (x % 3 === 0 ? 1 : 0))
  return tone('hide', y === 0 ? 0 : y === 1 ? 1 : y === H - 1 ? 4 : 2 + (cluster(f, 3) > .7 ? 1 : 0))
 },
 nareye(f) {
  if (f.side !== 0 && f.side !== 2) return tone('hide', 1)
  const x = f.side ? f.x : f.W - 1 - f.x
  const art = ['skks', 'kWak', 'kabk', 'skks'][f.y][x]
  return {s: tone('hide', 2), k: tone('black', 0), W: tone('glow', 4), a: tone('glow', 2), b: tone('glow', 1)}[art]
 },
 // Light and dark bands wind once around the tusk without a seam.
 nartusk(f, period) {
  const {side, x, y, W, H} = f, n = Number(period)
  if (side === 1 || side === 3) return tone('ice', border(f) ? 5 : 4)
  const [along, around] = [[x, 3 * H - 1 - y], 0, [W - 1 - x, y], 0, [y, 3 * W + x], [H - 1 - y, 2 * W - 1 - x]][side]
  const turn = (along + around) % n
  return tone('ice', turn === 0 ? 5 : turn < n / 2 ? 4 : turn === n - 1 ? 1 : 2)
 }
}

const {max, sin, cos, PI} = Math
const effects = ['steam_blow', 'spray_left', 'spray_right', 'spray_stock']
const tail = ['tail_0', 'tail_1', 'tail_2', 'fluke']

// A smooth curve through rows of [time, ...values] that never swings past a key.
function through(rows, column, u) {
 const slope = k => {
  const [a, b, c] = [rows[k - 1], rows[k], rows[k + 1]]
  if (!a || !c) return 0
  const d = (b[column] - a[column]) / (b[0] - a[0]), e = (c[column] - b[column]) / (c[0] - b[0])
  return d * e > 0 ? 2 * d * e / (d + e) : 0
 }
 const next = rows.findIndex(([t]) => t >= u)
 if (next < 1) return rows.at(next)[column]
 const [a, b] = [rows[next - 1], rows[next]], h = b[0] - a[0], t = (u - a[0]) / h, v = 1 - t
 return a[column] * (1 + 2 * t) * v * v + b[column] * (3 - 2 * t) * t * t + h * (slope(next - 1) * t * v * v - slope(next) * t * t * v)
}

// Poses the spine from the head back to the fluke. Angles are measured in the world, so equal
// numbers make a straight body: a positive pitch lifts the front end of a link.
function spine(p, [head, heart, ...links], turn = angle => [angle]) {
 p.turn('heart', ...turn(heart))
 p.turn('head', ...turn(head - heart))
 links.forEach((angle, i) => p.turn(tail[i], ...turn(angle - (links[i - 1] ?? heart))))
}
// Flippers rise and sweep back. The tips follow with their own amount.
function fins(p, s, {rise = 0, sweep = 0, twist = 0, tip = 0}) {
 p.turn('flipper_' + side(s), twist, -s * sweep, s * rise)
 p.turn('flipper_tip_' + side(s), 0, -s * sweep * .4, s * tip)
}
const blink = (p, amount) => sides.forEach(s => p.grow('eye_' + side(s), 1 - .6 * amount, 1 - .7 * amount, 1))
// Bags swing outward only, so they never press into the body.
function cargo(p, bags, roll = 0) {
 for (const s of sides) p.turn('satchel_' + side(s), 0, 0, s * max(0, bags))
 p.turn('bedroll', roll)
}
const silence = (p, ...loud) => effects.filter(name => !loud.includes(name)).forEach(name => quiet(p, name))

// Rows hold the time, six spine pitches, then height, depth and roll.
const breach = [
 [0, 0, 0, 0, 0, 0, 0, 6, 0, 0],
 [.11, -20, -14, -12, -12, -10, -8, 4, 2, 0],
 [.2, 20, 0, -22, -38, -48, -44, 2.5, 4, -3],
 [.33, 60, 46, 22, 4, -8, -20, 13, 1, 0],
 [.44, 26, 32, 36, 42, 46, 46, 22, -4, 12],
 [.53, -22, 2, 26, 44, 55, 62, 25, -7, 20],
 [.65, -42, -38, -16, 6, 20, 32, 16, -9, 12],
 [.75, -10, -20, -30, -34, -36, -34, 5, -7, 3],
 [.85, 9, 6, -2, -9, -15, -21, 7, -3, -2],
 [.94, 0, 0, 0, 0, 0, 0, 6, 0, 0]
]
const lunge = [
 [0, 0, 0, 0, 0, 0, 0, 6, 0, 0],
 [.14, 4, 0, -10, -18, -26, -34, 6, 3, 0],
 [.3, -3, -15, -34, -52, -64, -44, 5, 8, 0],
 [.36, -3, -17, -37, -57, -70, -58, 5, 9, 0],
 [.46, 0, 0, 2, 5, 6, -8, 6.5, -15, 0],
 [.52, 1, 1, 7, 14, 18, 26, 6.6, -16, 0],
 [.6, 0, 0, 0, 0, 0, 0, 6.5, -15.5, 0],
 [.66, 0, 0, 0, 0, 0, 0, 6.5, -15, 0],
 [.8, 2, 3, -4, -9, -13, -17, 6.8, -6, 0],
 [.96, 0, 0, 0, 0, 0, 0, 6, 0, 0]
]
// Lying on its right side: delay, drag in the air, then the pitch, yaw and twist that lay each part on the floor.
const lying = [
 ['head', 0, 12, 1, 16.5, -12],
 ['tail_0', .01, -7, 24, -8, -30],
 ['tail_1', .04, -10, 12, -10, -37],
 ['tail_2', .07, -10, 0, -3, -19],
 ['fluke', .09, -14, -17, 1, -18]
]
const strike = [[0, 0], [.25, 1], [.5, -.12], [.625, -.34], [.8, .08], [.88, 0]]

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'swim', length: 1.6, loop: true, travel: true},
  {key: 'breach', length: 3.2, gesture: true}, {key: 'lunge', length: 2, trigger: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  const puff = hold(u, .56, .62, .72, .8)
  p.move('root', 0, 6 + 1.4 * wave(u, .37) - .5 * puff, .8 * wave(u, .1))
  spine(p, [[2.5, 0], [3, .12], [7, .24], [12, .34], [17, .44], [24, .58]].map(([amount, delay]) => amount * wave(u, delay)))
  p.turn('heart', 0, 1.5 * wave(u, .2), 2.5 * wave(u, .1))
  // The tusk draws a figure eight.
  p.turn('head', 2.2 * wave(u, 0, 2) + 3 * puff, 4.5 * wave(u))
  p.turn('jaw', -4 * puff)
  for (const s of sides) {
   const late = s > 0 ? 0 : .07
   fins(p, s, {rise: 5 + 14 * wave(u, .1 + late, 2), sweep: 4 + 7 * wave(u, .3 + late, 2), twist: 12 * wave(u, .36 + late, 2), tip: 13 * wave(u, .27 + late, 2)})
  }
  cargo(p, 2.5 + 2 * wave(u, .45), -1.2 * wave(u, .35))
  blink(p, max(bump(u, .3, .045), bump(u, .4, .045)))
  silence(p, 'steam_blow')
  plume(p, 'steam_blow', u, {cycles: 4, strength: .8 * puff, travel: [0, 8, 2]})
 },
 swim(p, u) {
  p.move('root', 0, 7 + 1.7 * wave(u, .3), .7 * wave(u, .1, 2))
  spine(p, [[2.5, -.06], [6.5, 0], [16, .2], [29, .34], [40, .44], [51, .58]].map(([amount, delay]) => amount * wave(u, delay)))
  p.turn('heart', 0, 1.5 * wave(u, .15), 2 * wave(u, .3))
  for (const s of sides) fins(p, s, {rise: 3 + 8 * wave(u, .3), sweep: 24 + 5 * wave(u, .45), twist: 7 * wave(u, .1), tip: 10 * wave(u, .45)})
  cargo(p, 3 + 3 * wave(u, .4), -1.6 * wave(u, .15))
  silence(p)
 },
 breach(p, u) {
  const at = (column, late = 0) => through(breach, column, u - late), top = bump(u, .53, .2)
  p.move('root', 0, at(7), at(8))
  spine(p, [1, 2, 3, 4, 5, 6].map((column, i) => at(column, max(0, i - 1) * .012)))
  p.turn('heart', 0, 0, at(9))
  p.turn('tail_1', 0, 0, .4 * (at(9, .05) - at(9)))
  const surge = hold(u, .2, .3, .36, .48)
  for (const s of sides) fins(p, s, {rise: 26 * hold(u, .04, .18, .22, .31) + 34 * top - 8 * surge, sweep: 34 * surge + 22 * hold(u, .56, .66, .74, .9), tip: 18 * hold(u, .1, .22, .26, .36) + 22 * bump(u, .58, .2) - 12 * hold(u, .66, .74, .8, .94)})
  cargo(p, 14 * bump(u, .56, .2) + 6 * bump(u, .24, .12) + 5 * bump(u, .84, .1), 3 * bump(u, .3, .12) - 3 * bump(u, .64, .12))
  p.turn('jaw', -9 * hold(u, .3, .4, .5, .62))
  silence(p, 'spray_left', 'spray_right', 'spray_stock')
  for (const [name, from, x] of [['spray_left', .4, 5], ['spray_right', .43, -5], ['spray_stock', .36, 0]])
   plume(p, name, u, {cycles: 5, strength: hold(u, from, from + .04, from + .22, from + .28), travel: [x, 5, 3]})
 },
 lunge(p, u) {
  const at = (column, late = 0) => through(lunge, column, u - late), coil = hold(u, .04, .28, .36, .45), dart = hold(u, .37, .46, .66, .94)
  p.move('root', 0, at(7), at(8))
  spine(p, [1, 2, 3, 4, 5, 6].map((column, i) => at(column, max(0, i - 3) * .01)))
  // The tusk rings for a moment when it stops.
  p.turn('head', 1.8 * sin(20 * PI * (u - .46)) * (u > .46 ? (1 - ramp(u, .46, .68)) : 0))
  for (const s of sides) fins(p, s, {rise: 26 * coil - 4 * dart, sweep: 36 * dart - 14 * coil, twist: 14 * coil, tip: 16 * coil + 8 * bump(u, .5, .08)})
  cargo(p, 5 * coil + 9 * bump(u, .5, .09) + 3 * bump(u, .82, .12), 3 * bump(u, .5, .08))
  silence(p)
 },
 hit(p, u) {
  const k = late => through(strike, 1, u - late)
  p.move('root', -3.5 * k(0), 6 - 1.2 * k(0), 2.5 * k(0))
  spine(p, [-17 * k(0), 6 * k(0), 15 * k(.03), 23 * k(.06), 30 * k(.09), 38 * k(.12)], angle => [0, angle])
  p.turn('heart', 5 * k(0), 0, 13 * k(0))
  p.turn('head', 7 * k(0))
  p.turn('tail_0', 6 * k(.03))
  p.turn('tail_1', 9 * k(.06))
  for (const s of sides) fins(p, s, {rise: 26 * k(0), sweep: -6 * k(.03), tip: 20 * k(.1)})
  cargo(p, 12 * k(.08))
  blink(p, max(0, k(0)))
  silence(p)
 },
death(p, u) {
  const touch = .56, bounce = u > touch ? 7 * sin(PI * (u - touch) / .085) * (1 - ramp(u, touch, .8)) : 0
  const roll = 100 * ramp(u, .08, touch) + bounce, tilt = roll * PI / 180
  const jolt = bump(u, .08, .08), limp = ramp(u, .1, .36)
  p.move('root', 0, 6 + 2 * jolt)
  p.turn('root', 0, 10 * ramp(u, .06, .7))
  p.turn('heart', 10 * jolt - 9 * hold(u, .12, .34, .44, touch), 0, roll)
  // In the air both ends trail behind the sinking body, then they drop onto the floor one by one.
  lying.forEach(([name, late, drag, pitch, yaw, twist]) => {
   const down = ramp(u, touch + late, touch + .13 + late) - .16 * bump(u, touch + .17 + late, .04), air = drag * limp * (1 - ramp(u, touch + late, touch + .13 + late))
   p.turn(name, pitch * down + air * cos(tilt), yaw * down - air * sin(tilt), twist * ramp(u, .12, touch + late))
  })
  p.turn('jaw', -8 * hold(u, .02, .1, .2, .34) - 5 * ramp(u, touch, .7))
  const fold = ramp(u, .2, touch - .02), flop = ramp(u, .6, .76) - .1 * bump(u, .8, .05)
  fins(p, -1, {rise: 16 * jolt - 52 * fold, sweep: 14 * fold, tip: 6 * fold})
  fins(p, 1, {rise: 16 * jolt - 12 * limp - 72 * flop, sweep: 12 * limp - 4 * flop, tip: 12 * hold(u, .2, .4, .56, .68) - 52 * flop})
  p.turn('satchel_right', 0, 0, -5 * hold(u, .14, .3, .38, .52))
  p.turn('satchel_left', 0, 0, 7 * bump(u, .62, .06))
  p.turn('bedroll', 0, 0, 3 * ramp(u, touch, .68))
  blink(p, ramp(u, .42, .74))
  silence(p, 'steam_blow', 'spray_left', 'spray_right')
  plume(p, 'steam_blow', u, {cycles: 4, strength: .8 * hold(u, .06, .1, .22, .3), travel: [0, 8, 2]})
  for (const s of sides) plume(p, 'spray_' + side(s), u, {cycles: 5, strength: hold(u, .7, .72, .8, .86), travel: [s * 3, 3, 2]})
  return drop(u / touch)
 }
}
