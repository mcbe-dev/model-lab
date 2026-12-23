import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {addStyles, tone, noise, cluster, border, runs, ramps} from '../paint.mjs'
import {wave, hit, death} from '../moves.mjs'
import {slide, stay} from './parts.mjs'

const {sin, cos, asin, atan2, hypot, max, min, PI} = Math

// Saddle leather for the mail bags and the boot straps.
ramps.aero_hide = ['4a2a1c', '6b3d24', '8a5230', 'a86a40', 'c68a58']

// Pixel envelopes: w paper, s shaded paper, d fold, r wax seal.
const envelopes = {
 7: ['dwwwwwd', 'wdwwwdw', 'wwdrdww', 'wwwrwww', 'sssssss'],
 5: ['dwwwd', 'wdwdw', 'wwdww', 'sssss']
}
const ink = {w: ['fur', 6], s: ['fur', 4], d: ['fur', 0], r: ['cloth', 1]}
function letter(x, y, w) {
 const mark = envelopes[w][y]?.[x]
 return mark && tone(...ink[mark])
}
addStyles({
 // White ski with an orange stripe down the middle and an orange tip.
 aero_ski(f, part) {
  const {x, y, W, side} = f
  if (part === 'tip') return tone('cloth', (side === 4 || side === 1 ? 4 : 3) - (cluster(f) > .6 ? 1 : 0))
  if (side === 5) return tone('snow', x === 1 ? 3 : 1)
  if (side === 4 && W === 3 && x === 1) return tone('cloth', 3 + (noise(x, y >> 1, 3) > .7 ? 1 : 0))
  return tone('snow', (side === 4 ? 3 : 2) + (noise(x, y >> 1, W + side) > .66 ? 1 : 0))
 },
 // A steel rod with a dark spring wound around it.
 aero_coil(f) {
  const {x, y, side} = f
  if (side > 3) return tone('snow', 1 + runs(f))
  return y % 2 ? tone('strap', 1) : tone('snow', 3 - (x ? 1 : 0))
 },
 // Leather mail satchel: stitched edge, two buckled straps on the outer face.
 aero_satchel(f, part) {
  const {x, y, W, H, side} = f, n = cluster(f, 5), along = side === 0 || side === 2
  const base = 2 + (n > .7 ? 1 : 0) - (side === 5 ? 1 : 0)
  if (along && W > 5 && (x === 1 || x === W - 2)) return part === 'flap' ? tone('strap', 3) : y === 0 ? tone('brass', 4) : y === 1 ? tone('brass', 2) : tone('aero_hide', base)
  if (part === 'flap') return tone('aero_hide', side === 4 ? 3 + (n > .6 ? 1 : 0) : y === H - 1 ? 2 : 4 - (n > .7 ? 1 : 0))
  if (border(f) === 0 && H > 3) return tone('aero_hide', (x + y) % 2 ? 1 : 0)
  return tone('aero_hide', base)
 },
 // A leather strap around a ski, with a brass buckle on top.
 aero_boot: f => f.side === 4 && f.x > 0 && f.x < f.W - 1 ? tone('brass', 4 - f.x % 2) : tone('aero_hide', 2 + runs(f) - (f.side === 5 ? 1 : 0)),
 aero_letters: f => tone('fur', f.side === 4 ? 6 - f.x % 2 * 2 : 4 + runs(f)),
 // Brown paper parcel with string around it. The top carries an address label.
 aero_parcel(f) {
  const {x, y, W, H, side} = f, n = cluster(f, 8)
  if (x === W >> 1 || side > 3 && y === H >> 1) return tone('fur', 5 + (x + y) % 2)
  if (side < 4 && W > 5 && x > W >> 1 && y === 1) return tone('cloth', 3)
  return tone('ruff', (side === 4 ? 2 : 1) + (n > .72 ? 1 : 0) - (side === 5 || side < 4 && y === H - 1 ? 1 : 0))
 },
 // Orange field, white letter.
 aero_flag(f, part) {
  const {x, y, side} = f
  if (side !== 1 && side !== 3) return tone('cloth', 2 + runs(f))
  return part === 'top' && letter(x, y - 1, 5) || tone('cloth', 3 + (y === 0 ? 1 : 0) + (cluster(f) > .7 ? 1 : 0))
 },
 // The bumper: stripes at both ends and a framed letter in the middle.
 aero_bumper(f) {
  const {x, y, W, H, side} = f, at = x - (W - 7) / 2
  if (side === 3) return tone('cloth', 2 + runs(f))
  if (side > 3) return tone('cloth', side === 4 ? 4 - runs(f) : 1 + runs(f))
  if (side === 1 && (at === -1 || at === 7)) return tone('brass', y === 0 ? 4 : 2 + y % 2)
  const mail = side === 1 && letter(at, y, 7)
  return mail || ((x < W / 2 ? x + y : W - 1 - x + y) % 4 < 2 ? tone('cloth', 3 + (y === 0 ? 1 : 0)) : tone('fur', y === H - 1 ? 4 : 5))
 },
 // Boiler pressure gauge.
 aero_gauge(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('brass', 1 + runs(f))
  if (border(f) === 0) return tone('brass', y === 0 ? 4 : y === H - 1 ? 1 : 3)
  const px = side === 2 ? x : W - 1 - x
  if (px === W >> 1 && y === H >> 1) return tone('strap', 1)
  if (px === (W >> 1) + 1 && y === (H >> 1) - 1) return tone('cloth', 2)
  return tone('fur', 6 - (y === H - 2 ? 2 : 0))
 },
 // Rudder vane: white with black bands and orange ends.
 aero_rudder(f) {
  const {x, y, W, H, side} = f, edge = min(y, H - 1 - y)
  if (side > 3) return tone('cloth', side === 4 ? 4 : 2)
  if (edge < 2) return tone('cloth', (edge ? 3 : 4) - (y > H / 2 ? 1 : 0))
  if (edge === 2) return tone('black', 1 + x % 2)
  return tone('fur', 5 + (y === 3 ? 1 : 0) - (W > 1 && noise(x, y, 5) > .82 ? 1 : 0))
 },
 // Propeller blade: dark root, white field, black band, orange tip at the top.
 aero_blade(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return tone('cloth', 4)
  if (side === 5) return tone('strap', 2)
  if (y < 2) return tone('cloth', 3 + (y === 0 ? 1 : 0) - (x === W - 1 && W > 1 ? 1 : 0))
  if (y === 2) return tone('black', 2 + x % 2)
  if (y === H - 1) return tone('strap', 2)
  return tone('fur', 5 + (x === 0 ? 1 : 0) - (noise(x, y, side) > .8 ? 1 : 0))
 },
 // Fan guard: orange enamel with brass bolts at the joints.
 aero_ring(f) {
  const {x, y, W, H, side} = f, end = side === 0 || side === 2 ? 1 : min(x, W - 1 - x)
  if (end === 0 && (H < 2 || y === H >> 1)) return tone('brass', 3)
  return tone('cloth', (side === 4 ? 4 : side === 5 ? 2 : 3) + (noise(x >> 1, y, side) > .75 ? 1 : noise(x >> 1, y, side) < .2 ? -1 : 0))
 }
})

// Each telescopic strut runs from a bracket on the hull to a foot on its ski.
const struts = sides.flatMap(s => [['front', -1], ['rear', 1]].map(([end, e]) => ({
 name: end + '_' + side(s), ski: 'ski_' + side(s), top: [s * 5, 8, e * 6], foot: [s * 8.5, 3, e * 8]
})))
const hub = [0, 22, 14.7]

export function model(creature) {
 const {bone, box, beam} = creature('aero_sled', {
  story: 'A stove on two long skis with a propeller on its tail. It tows the mail across the frozen lakes and leaves a plume of steam and powder behind it.',
  role: 'Creature', health: 28, collision: {width: 1.3, height: 1.9}, yaw: .7, pitch: .24
 })
 // An upright box along the line between two joints, from `start` units on.
 const post = (paint, from, to, w, h, d, start = 0) => {
  const [x, y, z] = to.map((v, i) => v - from[i]), length = hypot(x, y, z), at = (start + h / 2) / length
  box(paint, from[0] + x * at, from[1] + y * at, from[2] + z * at, w, h, d, {pitch: asin(z / length) * 180 / PI, roll: atan2(-x, y) * 180 / PI})
 }
 bone('heart', 0, 9, 0, 'root')
 // Deck between two enamel rails, with the letter badge on the bumper.
 for (const s of sides) box('livery', s * 5, 9, 1, 2, 3, 26)
 box('plank', 0, 9, 1, 8, 2, 25)
 box('aero_bumper', 0, 8.25, -12.8, 13, 5, 2)
 box('chevron', 0, 9, 14.4, 11, 2, 1)
 for (const z of [-6, 6]) box('iron', 0, 7.2, z, 10, 1, 3)
 // Stove
 box('stove', 0, 14.5, -5.5, 11, 9, 10)
 box('porthole', 0, 14.5, -11, 10, 9, 2)
 box('livery', 0, 19.5, -5.5, 12, 1, 11)
 box('snow', 0, 20.5, -5, 10, 1, 9)
 box('snow', -1, 21.3, -3.5, 6, 1, 5)
 box('louvre', 0, 14.5, 0, 8, 6, 1)
 box('aero_gauge', 6, 15, -5.5, 1, 5, 5)
 box('livery', -6, 14.5, -5.5, 1, 6, 6)
 box('brass', -6.8, 14.5, -5.5, 1, 1, 4)
 // Chimney
 box('iron', -3, 23, -8, 2, 5, 2)
 box('brass', -3, 25.5, -8, 4, 1, 4)
 box('iron', -3, 26.5, -8, 2, 1, 2)
 // Steam line to the gear housing
 box('brass', 3.4, 18, 3, 2, 2, 7)
 box('brass', 3.7, 20.8, 7.4, 2, 5, 2)
 bone('steam_0', -3, 28, -8)
 box('steam', -3, 28, -8, 3, 3, 3)
 bone('steam_vent_0', 4, 24, 7.4)
 box('steam', 4, 24.5, 7.4, 3, 3, 3)
 // Powder that the fan blows off the ice
 for (const [name, y, z] of [['near', 5, 26], ['far', 8, 32]]) for (const s of sides) {
  bone(`spray_${name}_${side(s)}_0`, s * 4, y, z, 'root')
  box('snow', s * 4, y, z, 2, 2, 2)
 }
 for (const s of sides) {
  const x = s * 8.5
  bone('ski_' + side(s), x, 2, 0, 'root')
  box('brass', x, .5, 4, 1, 1, 24)
  box('aero_ski', x, 1.5, 4, 3, 1, 26)
  const curl = [[1.5, -8.6], [2.3, -12], [4, -14.9], [6.4, -16.8], [8.9, -17.2]]
  curl.slice(1).forEach(([y, z], i) => {
   const at = i % 2 ? x : x + s * .25
   beam(i > 1 ? 'aero_ski:tip' : 'aero_ski', [at, curl[i][0], curl[i][1]], [at, y, z], 3, 1, .6)
  })
  for (const z of [-8, 8]) {
   box('iron', x, 2.6, z, 2, 1, 5)
   for (const e of sides) box('aero_boot', x, 1.7, z + e * 2.4, 4, 2, 1)
  }
  bone('spray_' + side(s) + '_0', x, 3, 18, 'ski_' + side(s))
  box('snow', x, 3, 18, 2, 2, 2)
 }
 for (const {name, ski, top, foot} of struts) {
  bone('rod_' + name, ...foot, ski)
  post('aero_coil', foot, top, 2, 5, 2)
  bone('sleeve_' + name, ...top)
  post('iron', top, foot, 3, 4, 3, -.5)
 }
 // Mail
 for (const s of sides) {
  bone('satchel_' + side(s), s * 6, 11, 1)
  box('aero_satchel', s * 7.7, 7.8, 1, 3, 6, 7)
  box('aero_letters', s * 7.5, 11, 1, 2, 2, 5)
  box('aero_satchel:flap', s * 7.7, 10.6, 1, 4, 2, 8)
 }
 bone('parcels', 0, 10, 4.5)
 box('aero_parcel', -.4, 12.4, 4.4, 8, 5, 6)
 bone('parcel_top', 0, 15, 4.5, 'parcels')
 box('aero_parcel', -1.2, 16.4, 4.2, 5, 3, 4, {yaw: 12})
 // Mail flag on the front corner
 bone('mast', -7.25, 9, -10.6)
 box('brass', -7, 9, -10.6, 2, 2, 3)
 box('pole', -7.25, 15.5, -10.6, 1, 13, 1)
 box('brass', -7.25, 22.3, -10.6, 2, 1, 2)
 box('pole', -10.2, 21, -10.3, 6, 1, 1)
 bone('flag_0', -10.4, 21, -10.7, 'mast')
 box('aero_flag:top', -10.4, 18.2, -10.7, 5, 5, 1)
 bone('flag_1', -10.4, 15.8, -10.7, 'flag_0')
 box('aero_flag', -10.4, 14.2, -10.7, 5, 3, 1)
 // A box at a distance from the hub, turned to stand on its radius.
 const around = (paint, radius, a, z, w, h, d, extra) =>
  box(paint, -radius * sin(a * PI / 180), hub[1] + radius * cos(a * PI / 180), z, w, h, d, {roll: a, ...extra})
 // Fan: two pylons carry the gear housing and the guard ring
 const [, hy, hz] = hub
 bone('fan', 0, 10, 10.5)
 for (const s of sides) {
  box('livery', s * 5.3, 12.6, 10.5, 2, 5, 3)
  post('livery', [s * 5, 14.5, 10.5], [s * 2.2, hy - 1, 10.5], 2, 7, 2)
  beam('iron', [s * 5.5, 14.3, 10.8], [s * 6.4, hy - 6.6, hz - .4], 1, 1, 1)
 }
 box('stove', 0, hy, 10.3, 6, 5, 4)
 box('brass', 0, hy, 8, 4, 3, 1)
 box('brass', 0, hy, 12.85, 4, 4, 1)
 for (let i = 0; i < 8; i++) around('aero_ring', 9, i * 45, hz + (i % 2 ? -.13 : .13), 8, 1, 3)
 for (const a of [45, 135, 225, 315]) around('iron', 5.6, a, 12.7, 1, 7, 1)
 for (const e of sides) {
  box('iron', 0, hy + e * 6.2, 19.4, 13, 1, 1)
  for (const s of sides) box('iron', s * 6.3, hy + e * 6.5, 17.4, 1, 1, 4)
 }
 for (const s of sides) {
  bone('rudder_' + side(s), s * 3.5, hy, 19.4, 'fan')
  box('aero_rudder', s * 3.5, hy, 22.7, 1, 11, 5)
  box('iron', s * 3.5, hy, 19.7, 1, 14, 1)
  box('brass', s * 3.5, hy - 5.9, 22, 2, 1, 2)
 }
 bone('tie', 0, hy - 6.6, 22, 'fan')
 box('brass', 0, hy - 6.6, 22, 8, 1, 1)
 bone('propeller', ...hub, 'fan')
 box('brass', 0, hy, hz, 3, 3, 3)
 box('livery', 0, hy, hz + 2, 4, 4, 1)
 box('brass', 0, hy, hz + 3, 2, 2, 1)
 const blade = turn => {
  around('brass', 2, turn, hz, 2, 2, 2)
  around('aero_blade', 5, turn, hz, 4, 6, 1, {yaw: -28})
 }
 blade(120)
 blade(240)
 // This blade has a worn hinge at its cuff. It droops at the end.
 bone('blade', 0, hy + 2, hz, 'propeller')
 blade(0)
}

// Suspension. The hull and the skis move freely; every strut aims its rod and its
// sleeve at each other, so the joints stay closed in any pose.
const spin = ([a, b, c]) => {
 const [sa, ca, sb, cb, sc, cc] = [a, b, c].flatMap(v => [sin(v), cos(v)])
 return [[cc * cb, cc * sb * sa - sc * ca, cc * sb * ca + sc * sa], [sc * cb, sc * sb * sa + cc * ca, sc * sb * ca - cc * sa], [-sb, cb * sa, cb * ca]]
}
const apply = (m, v) => m.map(row => row[0] * v[0] + row[1] * v[1] + row[2] * v[2])
const back = (m, v) => [0, 1, 2].map(i => m[0][i] * v[0] + m[1][i] * v[1] + m[2][i] * v[2])
const minus = (a, b) => a.map((v, i) => v - b[i])
const unit = v => v.map(n => n / hypot(...v))
const pivots = {heart: [0, 9, 0], ski_left: [8.5, 2, 0], ski_right: [-8.5, 2, 0]}
function place(p, name) {
 const {rotation = [0, 0, 0], position = [0, 0, 0]} = p.pose[name] ?? {}, pivot = pivots[name]
 const m = spin(rotation.map((v, i) => (i === 1 ? v : -v) * PI / 180))
 return {m, at: v => apply(m, minus(v, pivot)).map((n, i) => n + pivot[i] + position[i])}
}
// Turns a bone from its resting direction to a new one by the shortest arc.
function aim(p, name, from, to) {
 const [a, b] = [unit(from), unit(to)], [x, y, z] = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
 const c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2], k = 1 / (1 + c)
 const m = [[x * x * k + c, x * y * k - z, x * z * k + y], [x * y * k + z, y * y * k + c, y * z * k - x], [x * z * k - y, y * z * k + x, z * z * k + c]]
 p.turn(name, atan2(m[2][1], m[2][2]) * 180 / PI, asin(max(-1, min(1, -m[2][0]))) * 180 / PI, atan2(m[1][0], m[0][0]) * 180 / PI)
}
function suspend(p) {
 const hull = place(p, 'heart')
 for (const {name, ski, top, foot} of struts) {
  const base = place(p, ski), line = minus(hull.at(top), base.at(foot)), rest = minus(top, foot)
  aim(p, 'rod_' + name, rest, back(base.m, line))
  aim(p, 'sleeve_' + name, rest, back(hull.m, line))
 }
}

// The two rudders turn together. The tie rod between them follows their tails.
function steer(p, angle) {
 for (const s of sides) p.turn('rudder_' + side(s), 0, angle)
 p.move('tie', 2.6 * sin(angle * PI / 180), 0, 2.6 * (cos(angle * PI / 180) - 1))
}
// Angle that a speed curve in degrees per second has covered at time t.
function spun(t, speed) {
 const n = max(1, Math.ceil(t / .01))
 let sum = 0
 for (let i = 0; i < n; i++) sum += speed((i + .5) / n * t)
 return sum * t / n
}
// What hangs on the hull trails a push and swings past the middle when it ends.
const trail = (push, t, lag = .13) => [1, -.5, .22, -.08].reduce((sum, k, i) => sum + k * (push(t - i * lag) - push(t - (i + 1) * lag)), 0)
// A runner climbs one bump: tip up, then tail up, always with one end on the ice.
function bump(p, s, x) {
 const a = x <= 0 || x >= 1 ? 0 : 2.6 * sin(2 * PI * x) * sin(PI * x) ** 2, v = sin(a * PI / 180)
 p.turn('ski_' + side(s), a)
 p.move('ski_' + side(s), 0, v > 0 ? 16 * v : -8 * v)
}
// A track that rests at full size is dropped, so an open emitter stays just below it.
const burst = (p, name, on) => p.grow(name, on ? .9 : 0)
const fall = (t, at, time) => max(0, min(1, (t - at) / time)) ** 2
const ringing = (t, at, rate, fade) => t < at ? 0 : Math.exp(-fade * (t - at)) * sin(2 * PI * rate * (t - at))

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true, spins: true}, {key: 'glide', length: 2, loop: true, travel: true, spins: true},
  {key: 'rev', length: 3, gesture: true}, hit(.6), death(3.2)
 ],
 idle(p, u, t) {
  p.turn('propeller', 0, 0, 1080 * u)
  steer(p, 20 * slide(t, .5, .95) - 40 * slide(t, 1.5, 2.1) + 20 * slide(t, 2.8, 3.3))
  p.turn('flag_0', 3 * wave(u, .1))
  p.turn('flag_1', 4 * wave(u, .25))
  burst(p, 'steam_0', t % 1 < .5)
  suspend(p)
 },
 glide(p, u, t) {
  p.turn('propeller', 0, 0, 1800 * u)
  steer(p, 6 * wave(u, .1))
  bump(p, 1, u / .55)
  bump(p, -1, (u - .42) / .55)
  p.turn('mast', 2)
  p.turn('flag_0', -56 + 5 * wave(u, 0, 2))
  p.turn('flag_1', -10 + 9 * wave(u, .18, 2))
  for (const s of sides) p.turn('satchel_' + side(s), -2 + 1.5 * wave(u, s > 0 ? .2 : .62))
  burst(p, 'steam_0', true)
  for (const s of sides) for (const name of ['spray_', 'spray_near_']) burst(p, name + side(s) + '_0', true)
  suspend(p)
 },
 rev(p, u, t) {
  // The fan pulls the hull forward against its front springs, then lets it go.
  const push = t => stay(t, .5, 1, 1.95, 2.35) - .16 * stay(t, 2.12, 2.4, 2.4, 2.72)
  const rest = 1 - slide(t, 2.75, 3), lag = trail(push, t) * rest
  p.turn('propeller', 0, 0, spun(t, v => 270 + 710.53 * stay(v, .1, 1, 2, 2.9)))
  steer(p, 16 * stay(t, .06, .3, .4, .56))
  p.move('heart', 0, -.7 * push(t), -2.5 * push(t))
  p.turn('heart', -3.6 * push(t))
  for (const s of sides) p.turn('satchel_' + side(s), -20 * lag)
  p.move('parcel_top', 0, 0, 1.2 * lag)
  p.turn('parcel_top', 5 * max(0, lag), 8 * lag)
  p.turn('mast', 6 * lag)
  const wind = stay(t, .55, 1.15, 2.05, 2.75)
  p.turn('flag_0', -44 * wind + 5 * wind * sin(2 * PI * 1.4 * t))
  p.turn('flag_1', -12 * wind - 14 * lag + 9 * wind * sin(2 * PI * 1.4 * t - 1.1))
  burst(p, 'steam_0', true)
  burst(p, 'steam_vent_0', t > 1.95 && t < 2.5)
  for (const s of sides) {
   burst(p, 'spray_' + side(s) + '_0', t > .55 && t < 2.1)
   burst(p, `spray_near_${side(s)}_0`, t > .65 && t < 2.15)
   burst(p, `spray_far_${side(s)}_0`, t > .8 && t < 2.3)
  }
  suspend(p)
 },
 hit(p, u, t) {
  const shove = t => t < 0 ? 0 : Math.exp(-6.5 * t) * sin(2 * PI * 2.1 * t) * 1.7, rest = 1 - slide(t, .36, .6)
  const k = shove(t) * rest, lag = trail(shove, t, .07) * rest
  p.turn('propeller', 0, 0, 120 * u)
  p.move('heart', 1.2 * k, -.5 * Math.abs(k), 1.8 * k)
  p.turn('heart', 3 * k, 0, -5 * k)
  steer(p, 14 * lag)
  for (const s of sides) p.turn('satchel_' + side(s), 12 * lag, 0, s > 0 ? -max(0, 9 * lag) : max(0, -9 * lag))
  p.turn('mast', -4 * lag, 0, 4 * lag)
  p.turn('flag_0', 16 * lag)
  p.turn('flag_1', 14 * trail(shove, t - .05, .07) * rest)
  p.move('parcel_top', .5 * lag, 0, .7 * lag)
  suspend(p)
 },
 death(p, u, t) {
  // Three weaker and weaker coughs of the engine. They leave the worn blade level,
  // on the left side of the hub, where it can fold down.
  const coughs = v => 980 * stay(v, -.3, 0, .15, .45) + 880 * stay(v, .55, .7, .75, .95) + 613 * stay(v, 1.1, 1.2, 1.25, 1.5)
  const knock = 1.6 * ringing(t, .6, 3, 9) + ringing(t, 1.12, 3, 9)
  // The front struts fold and the nose lands between the splayed skis.
  const land = .84, nose = fall(t, .52, land - .52) - .1 * Math.max(0, sin(PI * (t - land) / .2)) * (t > land && t < land + .2 ? 1 : 0)
  const splay = 1 - (1 - max(0, min(1, (t - land + .14) / .45))) ** 3
  const shock = ringing(t, land, 2.4, 5)
  p.move('heart', 0, -2.9 * nose, -.8 * nose)
  p.turn('heart', -11 * nose, 0, 2 * nose)
  for (const s of sides) {
   p.turn('ski_' + side(s), 0, -s * 9 * splay)
   p.move('ski_' + side(s), s * 1.2 * splay)
  }
  // The guard ring breaks loose at its foot and leans back.
  const sag = fall(t, 1.36, .4), jolt = ringing(t, 1.76, 2.6, 7)
  p.turn('fan', 26 * sag - 5 * Math.abs(jolt) + .8 * knock)
  p.turn('propeller', 0, 0, spun(t, coughs) + 5 * ringing(t, 1.45, 1.6, 4) * (1 - slide(t, 2.4, 3)))
  const hang = fall(t, 1.8, .3)
  p.turn('blade', 0, 0, -78 * hang + 20 * Math.abs(ringing(t, 2.1, 1.3, 4.5)) * (1 - slide(t, 2.6, 3)))
  steer(p, -20 * slide(t, 1.5, 2.1) + 8 * ringing(t, 1.76, 1.5, 4) * (1 - slide(t, 2.4, 3)))
  // Cargo and flag
  // The bags hang plumb and come to rest on the skis.
  for (const s of sides) {
   p.turn('satchel_' + side(s), 11 * nose + 6 * shock)
   p.move('satchel_' + side(s), 0, .1 * nose + .4 * Math.abs(shock))
  }
  p.move('parcel_top', 0, 0, -1.4 * slide(t, .7, 1.05))
  p.turn('parcel_top', 0, -16 * slide(t, .7, 1.1))
  p.turn('mast', -5 * nose - 4 * shock)
  p.turn('flag_0', 16 * slide(t, .6, 1.3) + 22 * shock)
  p.turn('flag_1', 16 * ringing(t, land + .1, 2.2, 4.5))
  burst(p, 'steam_0', t < .5 || t > .9 && t < 1.3)
  burst(p, 'steam_vent_0', t > .6 && t < 1 || t > 1.7 && t < 2.1)
  for (const s of sides) burst(p, 'spray_' + side(s) + '_0', t > land && t < land + .3)
  suspend(p)
 }
}
