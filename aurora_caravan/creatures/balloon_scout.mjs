import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {rotate} from '../rig.mjs'
import {wave, hold, ramp, bump, drop, hit, death, plume, quiet} from '../moves.mjs'
import {tone, noise, cluster, border, snowflake} from '../paint.mjs'

// Width, height and facet of every ring of the envelope, from the mouth to the crown.
const rings = [[12, 3, 5], [17, 3, 7], [22, 3, 9], [26, 3, 11], [30, 4, 12], [32, 7, 13], [30, 4, 12], [26, 3, 11], [21, 2, 9], [15, 2, 6]]
const band = 5, mouth = 44, vents = [['left', 1, 0], ['right', -1, 0], ['front', 0, -1]]
const ends = [['front', -1], ['rear', 1]]

export function model(creature) {
 const {bone, box, beam} = creature('balloon_scout', {
  story: 'A small survey machine hangs below a striped balloon. It counts crystals and never agrees with the map.',
  role: 'Creature', health: 30, collision: {width: 1.4, height: 4}, yaw: .5, pitch: .1, floats: true, paints
 })
 bone('heart', 0, 32, 0, 'root')
 box('scoutplate', 0, 23, 0, 16, 12, 11)
 box('scoutglass', 0, 23, -6, 12, 8, 1)
 for (const e of [-1, 1]) box('scoutbezel', 0, 23 + e * 5, -6.5, 16, 2, 2)
 for (const s of sides) {
  box('scoutbezel', s * 7, 23, -6.5, 2, 8, 2)
  box('scoutbezel', s * 8.5, 23.5, 0, 2, 7, 7)
 }
 box('brass', 0, 29.5, 0, 13, 2, 9)
 box('scoutiron', 0, 16.5, 0, 12, 2, 8)
 for (const s of sides) for (const e of sides) box('brass', s * 6.5, 30, e * 4, 3, 3, 3)
 for (const e of sides) box('livery', 0, 32, e * 5, 16, 2, 2)
 for (const s of sides) box('livery', s * 7, 32, 0, 2, 2, 8)
 box('scoutiron', 0, 31.5, 0, 6, 3, 6)
 box('scoutcoil', 0, 34.5, 0, 6, 3, 6)
 box('scoutdish', 0, 36.5, 0, 8, 1, 8)
 box('satchel', 1, 22.5, 7, 10, 8, 4)
 box('hem', 1, 26.5, 7.3, 11, 2, 5)
 box('ice', 5.5, 29.5, 7.5, 2, 8, 2, {roll: -14})
 box('ice', 3, 28.5, 8, 2, 5, 2, {roll: 8})
 box('ice', 7, 27.5, 7.5, 2, 5, 2, {roll: -38})

 for (const s of sides) {
  bone('eye_' + side(s), s * 3, 22.5, -6.6)
  box('scouteye', s * 3, 22.5, -6.6, 3, 4, 1)
 }
 bone('flame', 0, 37, 0)
 box('scoutflame', 0, 38.5, 0, 4, 3, 4)
 box('scoutflame', 0, 40.5, 0, 2, 3, 2)
 bone('valve', 5.5, 34.5, 0)
 box('scoutiron', 4, 34.5, 0, 3, 1, 1)
 box('buckle', 5.5, 34.5, 0, 1, 4, 4)

 for (const s of sides) {
  bone('arm_' + side(s), s * 10, 25, 0)
  box('scoutiron', s * 10.8, 25, 0, 4, 4, 4)
  box('scoutiron', s * 12, 22, 0, 3, 5, 3)
  bone('forearm_' + side(s), s * 12, 20, 0, 'arm_' + side(s))
  box('scoutcuff', s * 12.5, 17, 0, 6, 5, 6)
  box('ice', s * 14.6, 12.6, 0, 2, 5, 3, {roll: -s * 10})
  box('ice', s * 14.4, 10, 0, 2, 3, 2, {roll: s * 16})
  box('ice', s * 10.8, 12.6, 0, 2, 4, 2, {roll: s * 12})
  bone('leg_' + side(s), s * 3.8, 16, 0)
  box('tooth', s * 3.8, 14, 0, 5, 4, 5)
  bone('foot_' + side(s), s * 3.8, 12, .5, 'leg_' + side(s))
  box('brass', s * 3.8, 11, -.5, 5, 3, 6)
  box('scoutiron', s * 3.8, 9.5, -.5, 6, 1, 7)
 }

 for (const [name, e] of ends) for (const s of sides) {
  bone('line_' + name + '_' + side(s), s * 7, 33, e * 5)
  beam('strap', [s * 7, 33, e * 5], [s * 10.6, 60, e * 10.6], 1, 1)
  box('brass', s * 7, 33.5, e * 5, 2, 2, 2)
 }
 for (const [name, x, z] of vents) for (const [i, size] of [3, 2, 1].entries()) {
  bone('steam_' + name + '_' + i, x * 5, 36, z * 5)
  box('steam', x * 5, 36, z * 5, size, size, size)
 }

 bone('balloon', 0, 32, 0)
 for (const s of sides) {
  box('hem', s * 3.5, 42.5, 0, 1, 3, 8)
  box('hem', 0, 42.5, s * 3.5, 6, 3, 1)
 }
 let y = mouth
 rings.forEach(([w, h, facet], i) => {
  for (let turn = 0; turn < 180; turn += 45) box(i === band ? 'scoutband' : 'scoutgore:' + i, 0, y + h / 2, 0, w, h, facet, {yaw: turn})
  y += h
 })
 for (const s of sides) for (const e of sides) box('brass', s * 10.6, 59.5, e * 10.6, 2, 2, 2, {yaw: 45})
 box('brass', 0, y + .5, 0, 11, 1, 7)
 box('brass', 0, y + .5, 0, 7, 1, 11)
 box('scoutiron', 0, y + 1.5, 0, 6, 1, 6)
 box('brass', 0, y + 2.5, 0, 8, 1, 8)
}

// Where a texel sits around the axis, in degrees. Slabs repeat every 45 degrees, and so do the gores.
const around = ({side, x, y, W, H, size: [w, , d]}) => {
 const u = x + .5 - W / 2, v = y + .5 - H / 2
 const [X, Z] = [[-w / 2, -u], [u, -d / 2], [w / 2, u], [-u, d / 2], [u, -v], [u, v]][side]
 return [Math.atan2(X, -Z) * 180 / Math.PI, Math.hypot(X, Z)]
}
const paints = {
 scoutiron(f) {
  const {side, y, H} = f, n = cluster(f, 4)
  if (side > 3) return tone('strap', (side === 4 ? 2 : 0) + (n > .5 ? 1 : 0))
  return tone('strap', 1 + (n > .66 ? 1 : 0) + (y === 0 && H > 1 ? 1 : 0) - (y === H - 1 && H > 2 ? 1 : 0))
 },
 scoutgore(f, index) {
  const {side, y, H} = f, [angle, reach] = around(f), i = Number(index)
  const at = (angle + 371.25) / 22.5, gore = Math.floor(at), within = at - gore
  const row = rings.slice(0, i).reduce((sum, [, h]) => sum + h, 0) + (side < 4 ? H - 1 - y : side === 4 ? H : 0)
  const n = noise(Math.floor(within * reach * .39 / 2), Math.floor((row + gore * 3) / 3), gore + i)
  let level = [-1, -.8, -.6, -.3, 0, 0, .2, .4, .6, .8][i] + (n > .74 ? 1 : n < .24 ? -1 : 0) * .7
  if (side < 4) level += y === 0 ? (i > band ? .8 : -.6) : 0
  if (side === 4) level += .7
  if (side === 5) level -= 1
  return gore % 2 ? tone('cloth', 3 + level) : tone('fur', 5 + level)
 },
 scoutband(f) {
  const {side, x, y, W, H} = f
  if (side > 3) return tone('strap', (side === 4 ? 3 : 0) + (cluster(f, 6) > .5 ? 1 : 0))
  if (y === 0 || y === H - 1) return tone('brass', y ? 1 : 3)
  if (snowflake(W, H, 1)(x, y)) return tone('fur', 6)
  return tone('strap', 1 + (noise(x >> 1, y >> 1, side) > .7 ? 1 : 0))
 },
 // Two brass plates with a dark seam between them and a rivet in every corner.
 scoutplate(f) {
  const {side, x, y, W, H} = f, n = cluster(f, 3), half = H >> 1
  if (side > 3) return tone('brass', (side === 4 ? 3 : 1) + (n > .72 ? 1 : n < .24 ? -1 : 0))
  if (y === half) return tone('strap', 0)
  const top = y < half ? 0 : half + 1, last = y < half ? half - 1 : H - 1
  if ((x === 1 || x === W - 2) && (y === top + 1 || y === last - 1)) return tone('brass', 4)
  if (y === top) return tone('brass', 4 - (x > W / 2 ? 1 : 0))
  if (y === last || x === W - 1) return tone('brass', 1)
  return tone('brass', 2 + (n > .66 ? 1 : 0))
 },
 scoutbezel(f) {
  const {side, x, y, W, H} = f, n = cluster(f, 5)
  if (side === 5) return tone('brass', n > .6 ? 1 : 0)
  if (side === 4) return tone('brass', 3 + (n > .5 ? 1 : 0))
  if (W > 5 && H > 5) {
   if (border(f) === 0) return tone('brass', y === 0 || x === 0 ? 4 : 1)
   return border(f) === 1 ? tone('strap', 0) : tone('brass', 2 + (n > .6 ? 1 : 0))
  }
  if (y === 0) return tone('brass', 4)
  if (y === H - 1) return tone('brass', 1 + (n > .7 ? 1 : 0))
  return tone('brass', 2 + (x === 0 ? 1 : 0) + (n > .7 ? 1 : 0))
 },
 scoutglass(f) {
  const {side, x, y} = f
  if (side !== 1) return tone('black', 1 + (cluster(f) > .5 ? 1 : 0))
  if (border(f) === 0) return tone('black', y === 0 ? 1 : 2)
  return tone('black', x + y === 4 || x + y === 5 ? 2 : x + y === 7 ? 1 : 0)
 },
 scouteye(f) {
  const {side, x, y, H} = f
  if (side !== 1) return tone('glow', side === 4 ? 2 : 1)
  if (x < 2 && y === 0 || x === 0 && y === 1) return tone('glow', 4)
  return tone('glow', y === 0 ? 3 : y === H - 1 ? 1 : 2)
 },
 scoutcoil(f) {
  const {side, x, y, W} = f
  if (side > 3) return tone('strap', 1 + (cluster(f) > .6 ? 1 : 0))
  return y % 2 ? tone('strap', x === 0 ? 2 : 0) : tone('brass', 3 + (x < 2 && y === 0 ? 1 : 0) - (x === W - 1 ? 2 : y ? 1 : 0))
 },
 scoutdish(f) {
  const {side, x} = f, edge = border(f)
  if (side === 4) return edge ? tone('cloth', edge > 1 ? 4 : 1) : tone('brass', x === 0 ? 4 : 3)
  return tone('brass', side === 5 ? 1 - (cluster(f) > .5 ? 1 : 0) : 2 + (x % 5 < 2 ? 1 : 0))
 },
 scoutflame(f) {
  const {side, x, y, W, H} = f
  if (side > 3) return tone('lamp', (side === 4 ? 1 : 3) + (border(f) ? 1 : 0))
  const out = Math.abs(x + .5 - W / 2) / W * 3 + (1 - y / H) * 2
  return tone('lamp', 4.6 - out + (noise(x, y, side) - .5))
 },
 scoutcuff(f) {
  const {side, x, y, W, H} = f, n = cluster(f, 2)
  if (side > 3) return tone('brass', (side === 4 ? 3 : 1) + (n > .6 ? 1 : 0))
  if (y === 1) return tone('strap', 0)
  if (y === 0 || y === 2) return tone('brass', 4 - (x > W / 2 ? 1 : 0))
  return tone('brass', 2 + (n > .64 ? 1 : 0) - (y === H - 1 || x === W - 1 ? 1 : 0))
 }
}

const {hypot, atan2, asin, sqrt, sin, cos, min, max, PI} = Math
const rad = PI / 180
const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0)
const unit = v => v.map(n => n / hypot(...v))
const turned = (v, [pitch, yaw, roll]) => rotate(v, [pitch * rad, yaw * rad, roll * rad])
const unturned = (v, [pitch, yaw, roll]) =>
 [[0, 0, -roll], [0, -yaw, 0], [-pitch, 0, 0]].reduce((at, turn) => turned(at, turn), v)
// Pitch, yaw and roll of a rotation given as a function.
const angles = map => {
 const [X, Y, Z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(map)
 return [atan2(Y[2], Z[2]), asin(max(-1, min(1, -X[2]))), atan2(X[1], X[0])].map(v => v / rad)
}

// Body and envelope each get their own pitch, yaw and roll in world space. The load ring swings under
// the envelope by the share `swing`, and every line is turned and stretched to reach from ring to cloth.
// `slip` slides the rear pair to the edges of the cloth once it lies flat.
function hang(p, {ring = [0, 0, 0], body = [0, 0, 0], lean = [0, 0, 0], gap = [0, 0, 0], puff = [1, 1, 1], swing = .75, slip = 0}) {
 p.move('heart', ring[0] + 30 * swing * sin(lean[2] * rad), ring[1], ring[2] - 30 * swing * sin(lean[0] * rad))
 p.turn('heart', ...body)
 const own = angles(v => unturned(turned(v, lean), body)), away = unturned(gap, body)
 p.turn('balloon', ...own)
 p.move('balloon', ...away)
 p.grow('balloon', ...puff)
 for (const [name, e] of ends) for (const s of sides) {
  const bone = 'line_' + name + '_' + side(s), round = PI / 4 * (e > 0 ? 1 - slip : 1), out = 15 + (e > 0 ? sin(PI * slip) : 0)
  const tie = turned([s * out * cos(round), 28, e * out * sin(round)].map((v, i) => v * puff[i]), own)
  const to = [s * 7, 1, e * 5].map((v, i) => tie[i] + away[i] - v), stretch = sqrt(max(1, dot(to, to) - 3.6 ** 2 - 5.6 ** 2)) / 27
  const a = unit([s * 3.6, 27 * stretch, e * 5.6]), b = unit(to), sum = a.map((v, i) => v + b[i])
  p.turn(bone, ...angles(v => v.map((n, i) => n - dot(sum, v) / (1 + dot(a, b)) * sum[i] + 2 * dot(a, v) * b[i])))
  p.grow(bone, 1, stretch, 1)
 }
}
// Arms and legs hang loose, every joint later than the one above it.
function dangle(p, u, {cycles = 1, arms = 7, legs = 9, spread = 5, trail = 0}) {
 for (const s of sides) {
  const late = s > 0 ? .07 : 0
  p.turn('arm_' + side(s), trail + arms * wave(u, .24 + late, cycles), 0, s * (spread + arms * .5 * wave(u, .2 + late, cycles)))
  p.turn('forearm_' + side(s), trail * .4 + arms * 1.3 * wave(u, .38 + late, cycles), 0, -s * spread * .6)
  p.turn('leg_' + side(s), trail * .8 + legs * wave(u, .3 + late * 4, cycles))
  p.turn('foot_' + side(s), trail * .5 + legs * wave(u, .46 + late * 4, cycles))
 }
}
const flicker = (p, u, n, wide = 1, tall = wide) => {
 const w = max(.02, wide * (1 + .1 * wave(u, 0, n) + .05 * wave(u, .5, 2 * n - 1)))
 p.grow('flame', w, max(.02, tall * (1 + .18 * wave(u, .5, n + 2) + .08 * wave(u, 0, 2 * n - 1))), w)
}
const squint = (p, amount) => { for (const s of sides) p.grow('eye_' + side(s), 1, max(.12, 1 - amount), 1) }
const calm = p => { for (const [name] of vents) quiet(p, 'steam_' + name) }
const jolt = (u, delay = 0) => u < delay ? 0 : 1.36 * wave(u, delay) * (1 - u) ** 1.2

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 2, loop: true, travel: true},
  {key: 'survey', length: 3.6, gesture: true}, {key: 'ascend', length: 2.4, trigger: true}, hit(), death(2.8)
 ],
 idle(p, u) {
  p.move('root', 0, 1.3 * wave(u, .1))
  hang(p, {
   lean: [1.8 * wave(u, .3), 4 * wave(u, .12), 3.4 * wave(u)],
   body: [2.6 * wave(u, .44), 10 * wave(u, .24), 6 * wave(u, .15)],
   puff: [1 + .012 * wave(u, .2), 1 - .01 * wave(u, .2), 1 + .012 * wave(u, .2)]
  })
  dangle(p, u, {})
  flicker(p, u, 9)
  squint(p, bump(u, .3, .022) + bump(u, .345, .022) + bump(u, .8, .025))
  calm(p)
 },
 fly(p, u) {
  p.move('root', 0, 1.4 * wave(u, .1))
  hang(p, {
   lean: [-10 + 2.4 * wave(u), 0, 2.4 * wave(u, .15)],
   body: [-13 + 4 * wave(u, .22), 4 * wave(u, .4), 4.5 * wave(u, .33)],
   puff: [1 + .012 * wave(u, .2), 1 - .012 * wave(u, .2), .98 - .012 * wave(u, .2)]
  })
  dangle(p, u, {arms: 7, legs: 8, spread: 9, trail: -17})
  flicker(p, u, 5, 1.05, 1.2)
  squint(p, 0)
  calm(p)
 },
 // It points at the crystals one by one, three on each side, and is pleased with the sum.
 survey(p, u) {
  const ready = hold(u, 0, .06, .08, .17), raise = hold(u, .07, .18, .7, .79)
  const look = at => hold(at, .17, .25, .42, .51) - hold(at, .42, .51, .69, .77)
  const nod = [.27, .335, .4, .54, .605, .67].reduce((sum, at) => sum + bump(u, at, .032), 0)
  const dip = hold(u, .73, .79, .8, .85) + .4 * bump(u, .95, .05), hop = bump(u, .87, .08), cheer = hold(u, .79, .85, .9, .99)
  p.move('root', 0, -1.2 * ready + 1.2 * raise - .7 * nod - 2.4 * dip + 5.5 * hop)
  hang(p, {
   lean: [1.5 * ready - 2 * raise, -9 * look(u - .03), 3 * look(u - .05)],
   body: [5 * ready + 3 * raise - 6 * nod + 5 * cheer, 27 * look(u), -4 * look(u - .02) + 4 * raise],
   gap: [0, .8 * nod + 1.2 * dip - 1.2 * hop, 0],
   puff: [1 - .03 * hop + .03 * dip, 1 + .04 * hop - .04 * dip, 1 - .03 * hop + .03 * dip]
  })
  p.turn('arm_right', 114 * raise - 24 * ready - 12 * nod, -6 * raise, -5 * raise - 74 * cheer)
  p.turn('forearm_right', 8 * raise + 26 * ready - 13 * nod, 0, -22 * cheer)
  p.turn('arm_left', 12 * raise - 10 * look(u - .04) - 8 * ready, 0, 12 * raise + 74 * cheer)
  p.turn('forearm_left', 34 * raise + 5 * nod, 0, 22 * cheer)
  for (const s of sides) {
   p.turn('leg_' + side(s), 9 * s * look(u - .06) + 7 * nod - 12 * dip + 16 * hop, 0, s * 16 * cheer)
   p.turn('foot_' + side(s), 10 * nod * (s > 0 ? 1 : 0) - 10 * dip + 14 * hop)
  }
  flicker(p, u, 9, 1 + .35 * cheer, 1 + .4 * cheer)
  squint(p, bump(u, .46, .025) + .5 * cheer)
  calm(p)
 },
 ascend(p, u) {
  const dip = hold(u, 0, .11, .14, .25), blast = hold(u, .15, .21, .58, .7), rise = hold(u, .19, .5, .64, 1)
  const tug = hold(u, .18, .27, .29, .44), full = hold(u, .16, .36, .6, .97) + .25 * bump(u, .38, .08)
  p.move('root', 0, -2.6 * dip + 19 * rise)
  p.grow('heart', 1 - .05 * tug + .03 * dip, 1 + .09 * tug - .05 * dip, 1 - .05 * tug + .03 * dip)
  hang(p, {
   lean: [-2 * dip, 0, 2.4 * rise * wave(u, .1, 3)],
   body: [7 * dip - 5 * tug, 5 * rise * wave(u, .1, 2), 5 * rise * wave(u, .2, 3)],
   gap: [0, -.8 * dip + 2.6 * tug + .8 * blast, 0],
   puff: [1 + .1 * full - .02 * dip, 1 + .05 * full - .03 * dip, 1 + .1 * full - .02 * dip]
  })
  p.turn('valve', 170 * (hold(u, .03, .2, .56, .8)))
  for (const s of sides) {
   const kick = wave(u, s > 0 ? 0 : .12, 4)
   p.turn('arm_' + side(s), 16 * dip - 8 * tug + 7 * rise * kick, 0, s * (12 * dip - 4 * tug + 30 * hold(u, .3, .5, .66, .97)))
   p.turn('forearm_' + side(s), 24 * dip + 8 * rise * wave(u, .1, 4), 0, s * 14 * hold(u, .36, .54, .7, .99))
   p.turn('leg_' + side(s), 18 * dip - 14 * tug + 13 * s * rise * wave(u, .05, 3))
   p.turn('foot_' + side(s), 10 * dip - 22 * tug + 12 * s * rise * wave(u, .15, 3))
  }
  flicker(p, u, 7, 1 - .3 * dip + .5 * blast, 1 - .4 * dip + .5 * blast)
  squint(p, .55 * tug + .4 * dip)
  for (const [i, [name, x, z]] of vents.entries())
   plume(p, 'steam_' + name, u + i * .05, {cycles: 5, strength: hold(u, .15, .2, .52, .66), travel: [x * 12, 5, z * 12]})
 },
 hit(p, u) {
  const k = jolt(u), late = jolt(u, .125)
  hang(p, {
   ring: [1.4 * k, -1.2 * k, 3.4 * k], swing: 0,
   body: [15 * k, -7 * k, 8 * k], lean: [-7 * late, 0, -6 * late],
   puff: [1 + .06 * late, 1 - .07 * late, 1 + .06 * late]
  })
  for (const s of sides) {
   p.turn('arm_' + side(s), 14 * k, 0, s * 26 * max(0, k))
   p.turn('forearm_' + side(s), 22 * late, 0, s * 8 * k)
   p.turn('leg_' + side(s), 18 * late, 0, s * 6 * max(0, k))
   p.turn('foot_' + side(s), 14 * late)
  }
  p.grow('flame', 1 - .25 * k, 1 - .5 * k, 1 - .25 * k)
  squint(p, .7 * k)
  calm(p)
 },
 // The burner goes out, the machine drops onto its feet and sits down against its bag, the empty cloth falls behind it.
 death(p, u) {
  const fall = drop((u - .05) / .27), sit = drop((u - .32) / .12), tip = drop((u - .3) / .33), flat = ramp(u, .46, .7)
  const thin = ramp(u, .04, .34), bounce = bump(u, .485, .04) + .3 * bump(u, .56, .035), billow = bump(u, .71, .07)
  const loose = ramp(u, .4, .6), limp = hold(u, .08, .28, .32, .42), sway = (1 - tip) * wave(u, 0, 4)
  const taut = 5 * sin(PI * tip), slope = 96 * tip * rad
  p.turn('root', 0, 26 * ramp(u, .3, .62))
  hang(p, {
   swing: 0, slip: ramp(u, .46, .62),
   body: [30 * sit - 5 * bounce + 6 * bump(u, .06, .05), 0, 3 * sway],
   lean: [96 * tip, 0, 3 * (1 - tip) * wave(u, .1, 4)],
   gap: [0, 1.5 * limp - 7.2 * tip + 1.7 * billow + taut * cos(slope), 2 * tip + taut * sin(slope)],
   puff: [1 - .1 * thin + .26 * flat, 1 - .06 * thin - .02 * flat, 1 - .1 * thin - .54 * flat + .1 * billow]
  })
  for (const s of sides) {
   const own = s > 0 ? 0 : .03, rest = ramp(u, .36 + own, .54 + own)
   p.turn('arm_' + side(s), -20 * rest + 10 * bounce, 0, s * (42 * limp + 10 * rest))
   p.turn('forearm_' + side(s), 66 * rest - 12 * bounce, 0, s * (16 * limp - 4 * rest))
   p.move('leg_' + side(s), 0, -.8 * sit, -1.6 * sit)
   p.turn('leg_' + side(s), 72 * sit - 10 * limp + 5 * bounce, 0, s * 12 * sit)
   p.turn('foot_' + side(s), -14 * loose + 12 * bump(u, .8 + own, .04))
  }
  const fire = 1 - ramp(u, .06, .2)
  flicker(p, u, 7, fire, fire)
  squint(p, bump(u, .1, .025) + bump(u, .17, .025) + .72 * loose)
  quiet(p, 'steam_left')
  quiet(p, 'steam_right')
  plume(p, 'steam_front', u, {cycles: 5, strength: hold(u, .12, .18, .3, .4), travel: [0, 9, -4]})
  return fall
 }
}
