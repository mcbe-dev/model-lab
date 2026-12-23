import {sides} from '../kit.mjs'
import {ramps, metal, noise, pick, rim, molten, stripe} from '../brushes.mjs'
import {wave, breath, smooth, drop, hold, bounce, ring, hit, death, embers} from '../curves.mjs'
import {biped, walk, stand, place, level, paced} from '../gait.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, acos, atan2, hypot, PI, max, min} = Math
const {iron, slate, steel, red, ivory, lava} = ramps
const deg = v => v * 180 / PI, rad = v => v * PI / 180

// The joints of the neck from the chest to the nape, as [y, z]. The S is part of the rest pose.
const neck = [[27.5, -4], [31.7, -9.2], [38, -5.8], [41.8, -10]]
const span = neck.slice(1).map(([y, z], i) => hypot(y - neck[i][0], z - neck[i][1]))
const lean = neck.slice(1).map(([y, z], i) => atan2(z - neck[i][1], y - neck[i][0]) * 180 / PI)

// How many texels a point lies behind the front end and before the rear end of a part.
const ends = ({side, x, y, W, H}) => {
 const front = [W - 1 - x, 0, x, 99, H - 1 - y, y][side], long = side === 1 || side === 3 ? 1 : side > 3 ? H : W
 return {front, rear: side === 3 ? 0 : side === 1 ? 99 : long - 1 - front}
}

export const styles = {
 // The red shoulder turns on one big bolt. Its rear and lower edges are dark, so the layers under it stay apart.
 heronShield(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || W < 5) return metal(red, 3, f)
  const u = ends(f).front - 1, v = y - 2
  if (u >= 0 && u < 2 && v >= 0 && v < 2) return steel[5 - u - v]
  if (u >= 0 && u < 3 && v >= 0 && v < 3) return red[0]
  if (u === W - 3 && (y === 1 || y === H - 2)) return steel[4]
  return u === W - 2 || y === H - 1 ? red[noise(x, y, f) > .6 ? 1 : 0] : metal(red, 3, f)
 },
 heronBib: f => f.side < 4 && f.y === f.H - 1 ? red[0] : metal(red, 1.6, f),
 // A covert feather of darker enamel over a worn steel tip.
 heronCovert(f) {
  const {x, y, W, H, side} = f, {rear} = ends(f)
  if (side > 3 || W < 5) return metal(rear < 2 ? steel : red, 2, f)
  if (rear < 2) return y === H - 1 ? slate[1] : steel[rear + y < 1 ? 2 : 4 - y]
  return y === H - 1 ? red[noise(x, y, f) > .7 ? 1 : 0] : metal(red, 2, f)
 },
 // A flight feather of forged plate: a bright spine over a dark edge. The longest one carries the warning stripes.
 heronQuill(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side), {rear} = ends(f)
  if (max(W, H) > 14 && rear < 5 && side !== 5) return stripe(rear, side > 3 ? 0 : y, f)
  if (side > 3 || W < 5) return metal(steel, side === 4 ? 2 : 1, f)
  return y < H - 1 ? steel[n > .7 ? 4 : n < .2 ? 2 : 3] : slate[n > .6 ? 2 : 1]
 },
 heronTail(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return x === 0 ? steel[4] : y === H - 1 || x === W - 1 ? slate[1] : metal(steel, 2, f)
  return metal(steel, side === 5 ? 1 : 2, f)
 },
 heronPlume: f => ends(f).rear < 1 ? ivory[4] : metal(red, 3, f),
 heronThigh(f) {
  const {x, y, H, side} = f
  return side < 4 && y === H - 1 ? red[1] : metal(red, 3, f)
 },
 heronToe: f => ends(f).front < 1 ? ivory[3] : metal(slate, f.side === 4 ? 2 : 3, f),
 // Heat soaks up from the striking face, so the corners and the upper rim stay dark steel.
 heronFace(f) {
  const {x, y, W, H, side} = f, off = Math.abs(x + .5 - W / 2)
  if (side === 4) return metal(slate, 2, f)
  if (side === 5) return rim(f) === 0 ? pick(lava, 1 + noise(x, y, f, 3)) : molten(f, 5.6 - hypot(x + .5 - W / 2, y + .5 - H / 2) * .8)
  const heat = (y + 1) * 1.9 - off * 1.1 - 1.6 + noise(x, y, f, side) * .9
  return heat < 0 ? metal(slate, y ? 1 : 3, f) : pick(lava, heat)
 },
 heronMask(f) {
  const {x, y, W, side} = f
  const out = side === 1 ? min(x, W - 1 - x) : side === 0 ? W - 1 - x : side === 2 ? x : 9
  if (out > 1 || y > 1) return metal(iron, noise(x, y, f, side) > .5 ? 2 : 1, f)
  return lava[y ? out ? 3 : 4 : out ? 5 : 6]
 }
}

export function model(creature) {
 const {bone, box, drum} = creature('hammer_heron', {
  story: 'A wading bird that stands in the quench trough and strikes with a beak shaped like a set hammer. The face stays red from the last blow.',
  role: 'Creature', health: 22, collision: {width: .9, height: 2.6}, yaw: .72, pitch: .16
 })
 // A plate that starts at [y, z] and runs back and down at an angle.
 const plate = (paint, x, y, z, w, h, d, pitch, more) =>
  box(paint, x, y - sin(rad(pitch)) * d / 2, z + cos(rad(pitch)) * d / 2, w, h, d, {pitch, ...more})
 const tilt = {pitch: 17, pivot: [0, 23, 3]}
 bone('heart', 0, 20, 3, null)
 box('iron', 0, 24, -6, 5, 7, 3, tilt)
 box('iron', 0, 23.5, -1.5, 8, 8, 7, tilt)
 box('iron', 0, 23.5, -1.5, 6, 10, 6, tilt)
 box('iron', 0, 24.5, 4.5, 7, 7, 6, tilt)
 box('iron', 0, 25, 9, 5, 5, 5, tilt)
 bone('bib', 0, 27, -7)
 box('heronBib', 0, 24.6, -7.6, 4, 5, 1, {pitch: 6})
 box('red', 0, 22.6, -8, 2, 8, 1, {pitch: 9})
 bone('tail', 0, 23, 10)
 for (const i of [-1, 0, 1]) plate('heronTail', i * 1.3, i ? 22.4 : 23, 9.5, 2, 1, i ? 12 : 14, 20, {yaw: -12 * i, pivot: [i * 1.3, 23, 9.5]})


 // A folded wing hangs from its shoulder. Every feather starts `back` along the wing and `down` across it.
 for (const s of sides) {
  const feather = (paint, x, back, down, w, h, d, pitch = 19) => {
   const a = rad(19)
   plate(paint, s * x, 30.4 - back * sin(a) - down * cos(a), -4.6 + back * cos(a) - down * sin(a), w, h, d, pitch)
  }
  bone('wing_' + side(s), s * 4.8, 28.5, -3)
  feather('heronShield', 5.7, 0, 4, 2, 8, 9)
  bone('covert_' + side(s), s * 4.8, 27, 0, 'wing_' + side(s))
  feather('heronCovert', 5.4, 5, 1.7, 1, 3, 11, 20)
  feather('heronCovert', 5.4, 5, 4.9, 1, 3, 9, 20)
  feather('heronCovert', 5.4, 5, 7.6, 1, 2, 7, 20)
  bone('fan_' + side(s), s * 4.8, 26, 2, 'wing_' + side(s))
  feather('heronQuill', 4.9, 8, 1.8, 1, 2, 15, 22)
  feather('heronQuill', 4.9, 8, 4.5, 1, 2, 11, 22)
  feather('heronQuill', 4.9, 7, 7, 1, 2, 9, 22)
 }

 bone('neck', 0, ...neck[0])
 const limb = (i, paint, w, d, gap = 0) => {
  const [y0, z0] = neck[i], [y1, z1] = neck[i + 1]
  box(paint, 0, (y0 + y1) / 2, (z0 + z1) / 2, w, Math.round(span[i]) - gap, d, {pitch: lean[i]})
 }
 limb(0, 'iron', 4, 4)
 bone('neck_1', 0, ...neck[1], 'neck')
 box('steel', 0, ...neck[1], 4, 2, 4, {pitch: -10})
 limb(1, 'iron', 3, 3)
 bone('neck_2', 0, ...neck[2], 'neck_1')
 box('steel', 0, ...neck[2], 4, 2, 4, {pitch: -10})
 limb(2, 'iron', 3, 3)

 bone('head', 0, ...neck[3], 'neck_2')
 box('iron', 0, 42.5, -11, 4, 4, 6)
 box('heronMask', 0, 42.8, -13.2, 6, 3, 3)
 for (const s of sides) box('red', s * 1.6, 44.8, -12, 3, 1, 7, {pitch: -8, roll: 10 * s})
 bone('crest', 0, 44, -9, 'head')
 for (const i of [-1, 0, 1]) plate('heronPlume', i * .8, i ? 44.2 : 45, -9, 1, 1, i ? 8 : 10, i ? -6 : -16, {yaw: -11 * i, pivot: [i, 44.5, -9]})

 bone('beak', 0, 41.5, -14, 'head')
 plate('slate', 0, 40.4, -17, 3, 3, 4, -18)
 plate('steel', 0, 38.3, -24, 2, 2, 8, -18)
 drum('slate', 0, 38, -26.5, 5, 4, 1)
 box('steel', 0, 40.5, -26.5, 3, 1, 3)
 box('iron', 0, 35.6, -26.5, 3, 2, 3)
 box('heronFace', 0, 33.5, -26.5, 5, 3, 5)

 for (const s of sides) {
  bone('leg_' + side(s), s * 2.8, 20, 3)
  box('heronThigh', s * 2.8, 19.5, 3, 3, 5, 4)
  box('heronThigh', s * 2.8, 16, 3, 3, 3, 3)
  box('steel', s * 2.8, 13.5, 3, 2, 5, 2)
  // The hinge sits before the middle of the leg, so the two halves fold beside each other.
  bone('shin_' + side(s), s * 2.8, 10, 2.6, 'leg_' + side(s))
  box('copper', s * 2.8, 10, 3, 3, 3, 3)
  box('steel', s * 2.8, 5.5, 3, 2, 7, 2)
  bone('foot_' + side(s), s * 2.8, 2, 3, 'shin_' + side(s))
  box('slate', s * 2.8, 1.9, 3, 3, 2, 3)
  box('heronToe', s * 2.8, .5, .5, 1, 1, 11)
  for (const i of sides) box('heronToe', s * 2.8 + i, .5, .2, 1, 1, 6, {yaw: -24 * i, pivot: [s * 2.8, .5, 3]})
 }
 for (const name of embers) {
  bone(name, 0, 33, -26.5, 'beak')
  box('lava', 0, 33, -26.5, 1, 1, 1)
 }
}

const legs = biped({bend: -1})
const wrap = a => ((a + 180) % 360 + 360) % 360 - 180
const arc = v => deg(acos(max(-1, min(1, v))))

// Bends the neck. The three parts point along angles in the world, 0 up and -90 forward, and the head keeps its own.
function bend(p, angles, pitch = 0, yaw = 0, roll = 0) {
 const {rotation: [turn] = [0]} = p.pose.heart ?? {}, bends = angles.map((v, i) => wrap(v + turn - lean[i]))
 p.turn('neck', bends[0])
 p.turn('neck_1', wrap(bends[1] - bends[0]))
 p.turn('neck_2', wrap(bends[2] - bends[1]))
 level(p, 'head', pitch, yaw, roll)
}
// Reaches the nape to a point in the world. The lowest part of the neck keeps the angle `lead` as long as the point
// stays in range, and the upper two fold with their joint to the back.
function crane(p, {y = 0, z = 0, lead = lean[0], pitch, yaw, roll} = {}) {
 const {position: [, up, back] = [0, 0, 0], rotation: [turn] = [0]} = p.pose.heart ?? {}
 const toward = ([y0, z0], [y1, z1]) => [hypot(y1 - y0, z1 - z0), deg(atan2(z1 - z0, y1 - y0))]
 const from = ([y0, z0], angle, r) => [y0 + r * cos(rad(angle)), z0 + r * sin(rad(angle))]
 const [far, straight] = toward([20, 3], neck[0]), root = from([20 + up, 3 + back], straight - turn, far)
 const goal = [neck[3][0] + y, neck[3][1] + z], full = span[1] + span[2] - .02, [reach, line] = toward(root, goal)
 const slack = arc((span[0] ** 2 + reach ** 2 - full ** 2) / (2 * span[0] * reach))
 const first = line + max(-slack, min(slack, wrap(lead - line))), base = from(root, first, span[0])
 const [d, rest] = toward(base, goal), second = rest + arc((span[1] ** 2 + d ** 2 - span[2] ** 2) / (2 * span[1] * d))
 bend(p, [first, second, toward(from(base, second, span[1]), goal)[1]], pitch, yaw, roll)
}

// Reads a list of keys [seconds, ease, ...values]. The ease shapes the way into its key.
const rise = t => 1 - (1 - t) ** 2, fall = t => t ** 1.7
function track(t, keys) {
 const i = keys.findIndex(([at]) => at > t)
 if (i < 1) return keys.at(i).slice(2)
 const [t0, , ...from] = keys[i - 1], [t1, ease, ...to] = keys[i], k = ease((t - t0) / (t1 - t0))
 return from.map((v, j) => v + (to[j] - v) * k)
}
const pose = (p, [pitch, sink, a, b, c, ...head]) => {
 p.turn('heart', pitch)
 p.move('heart', 0, -sink)
 bend(p, [a, b, c], ...head)
}
const spread = (p, s, roll, fan = 0) => {
 p.turn('wing_' + side(s), 0, 0, s * roll)
 p.turn('covert_' + side(s), fan)
 p.turn('fan_' + side(s), fan)
}

const rest = [0, .5, ...lean]
// The hammer blows, in seconds, and the poses between them: body pitch, sink, the three neck angles and the head.
const blows = [1.35, 1.95, 2.6], blow = [-30, 7, -98, -150, -80, 0, 0, 0]
const strike = [
 [0, smooth, ...rest, 0, 0, 0], [.5, smooth, -8, 1.5, -62, 18, -62, -14, 0, 0], [.7, smooth, -8, 1.6, -62, 18, -62, -15, 0, 0],
 [1.05, smooth, -17, 4.4, -22, 58, -84, 28, 0, 0], [1.35, fall, ...blow], [1.4, smooth, ...blow],
 [1.65, smooth, -21, 4.8, -40, 26, -86, 18, 0, 0], [1.95, fall, ...blow], [2, smooth, ...blow],
 [2.3, smooth, -15, 4, -22, 57, -84, 32, 0, 0], [2.6, fall, ...blow], [2.7, smooth, ...blow],
 [3.1, smooth, -22, 4, -70, -20, -88, -12, 8, 16], [3.5, smooth, -22, 4, -70, -22, -88, -12, 10, 18], [4.2, smooth, ...rest, 0, 0, 0]
]
const flinch = [
 [0, smooth, ...rest, 0, 0, 0], [.1, smooth, 9, 2.2, -26, 50, -70, 20, 8, 9], [.15, smooth, 8, 2.2, -26, 50, -68, 18, 8, 9],
 [.4, smooth, ...rest, 0, 0, 0]
]
const down = [-17, 15.2, -101, -135, -105, 28, 36, 0]
const fallen = [
 [0, smooth, ...rest, 0, 0, 0], [.18, smooth, 6, 1.4, -34, 38, -52, 14, 0, 0], [.6, smooth, -4, 3, -56, 24, -60, -16, 0, -8],
 [1.2, drop, -17, 15.2, -44, 30, -40, 8, 0, 6], [1.32, rise, -15, 14.2, -50, 22, -52, -4, 0, 4], [1.45, drop, -17, 15.2, -54, 14, -56, -8, 0, 0],
 [2.1, drop, ...down], [2.2, rise, -17, 15.2, -98, -132, -104, 33, 38, 0], [2.32, drop, ...down], [3.2, smooth, ...down]
]
const gait = {reach: 15, duty: .62, lift: 6.5, peel: 28, curl: 26, toe: 12}
// The head stays behind while the body moves on, then glides forward, twice in a stride. `at` runs from 0 to 1.
const glide = (at, way, held = .5) => {
 if (at < held) return way * (at / held - .5)
 const t = (at - held) / (1 - held), slope = way * (1 - held) / held
 return way * (.5 - t * t * (3 - 2 * t)) + slope * t * (1 - t) * (1 - 2 * t)
}

export const motion = {
 clips: [
  {key: 'idle', length: 8, loop: true}, {key: 'walk', length: 1.6, loop: true, extra: paced(1.6, gait)},
  {key: 'strike', length: 4.2, gesture: true}, hit, death(3.2)
 ],
 // Watches one side, then the other, draws up a leg and lets the neck sink onto the shoulders.
 idle(p, u) {
  const t = u * 8, doze = hold(t, 3.4, 4.6, 6, 7.2), up = hold(t, 3.8, 4.8, 6.1, 7.1)
  const [look, tilt] = track(t, [[0, smooth, 0, 0], [.7, smooth, 0, 0], [1.2, smooth, 34, 4], [2.1, smooth, 34, 4],
   [2.7, smooth, -26, -3], [3.5, smooth, -26, -3], [4.3, smooth, 0, 0], [8, smooth, 0, 0]])
  p.move('heart', 2.4 * hold(t, 3.1, 3.9, 6.8, 7.7), -.5 - .25 * breath(u * 3) - .5 * doze)
  p.turn('heart', 1.5 * doze, 0, -3 * hold(t, 3.1, 3.9, 6.8, 7.7))
  crane(p, {y: -.2 * breath(u * 3) - 3 * doze, z: 2.4 * doze, pitch: -4 * doze, yaw: look, roll: tilt})
  p.turn('crest', -16 * bounce(t, 5.3, .22) - 9 * bounce(t, 5.65, .2) - 8 * bounce(t, 1.1, .3))
  p.turn('tail', 2 * wave(u, .1, 3), 3 * wave(u, .3))
  for (const s of sides) spread(p, s, .8 * breath(u * 3 - .1))
  stand(p, legs)
  const right = legs.find(({s}) => s < 0)
  place(p, right.chain, {bend: -1, y: 7 * up, z: 1 * up, x: .8 * up, pitch: -20 * up})
 },
 walk(p, u) {
  p.move('heart', .9 * wave(u, .06), -1.7 - .45 * wave(u, -.16, 2))
  p.turn('heart', .8 * wave(u, .05, 2), 0, -1.4 * wave(u, .06))
  crane(p, {y: -.8, z: glide((2 * u + .2) % 1, 6)})
  p.turn('crest', 3.5 * wave(u, .1, 2))
  p.turn('tail', 2.2 * wave(u, .2, 2), 3 * wave(u, .15))
  for (const s of sides) spread(p, s, 1 + wave(u, .12, 2), .8 * wave(u, .2, 2))
  walk(p, u, legs, gait)
 },
 // Fixes a spot, folds the neck and hammers it three times, then tilts the head to judge the work.
 strike(p, u) {
  const t = u * 4.2, shock = blows.reduce((sum, at) => sum + ring(t, at, 4, 7), 0)
  const ready = hold(t, .6, 1.05, 2.6, 3.4)
  pose(p, track(t, strike))
  p.turn('crest', -34 * ready + 11 * shock)
  p.turn('tail', 9 * ready - 9 * shock)
  for (const s of sides) spread(p, s, 7 * ready + 6 * shock, 2 * shock)
  const k = min(1, ...blows.map(at => t < at - .01 ? 1 : (t - at) / .3))
  embers.forEach((name, i) => {
   p.move(name, 7 * k * sin(i * 2.1), 1 + 9 * k * (1 - k), 7 * k * cos(i * 2.1))
   p.grow(name, 1 - k)
  })
  stand(p, legs)
 },
 hit(p, u) {
  const t = u * .4, [open] = track(t, [[0, smooth, 0], [.1, smooth, 1], [.17, smooth, .9], [.4, smooth, 0]])
  p.move('heart', 0, 0, 1.6 * open)
  pose(p, track(t, flinch))
  p.turn('crest', -22 * open)
  p.turn('tail', -8 * open)
  for (const s of sides) spread(p, s, 48 * open, 6 * open)
  stand(p, legs)
 },
 // The legs fold, the body settles between them, and the neck sways before it comes down with the hammer.
 death(p, u) {
  const t = u * 3.2, sunk = drop((t - .6) / .6), open = smooth((t - .9) / .6)
  p.move('heart', 0, 0, -1.7 * sunk)
  pose(p, track(t, fallen))
  p.turn('crest', -18 * hold(t, 0, .18, .5, 1) - 62 * smooth((t - 1.4) / .5) - 5 * ring(t, 2.1, 3, 5))
  p.turn('tail', -6 * hold(t, 0, .18, .5, 1) + 12 * sunk + 6 * ring(t, 1.2, 3, 5))
  spread(p, 1, 16 * hold(t, 0, .2, .5, .9) + 26 * open, -3 * open)
  p.move('wing_left', .8 * open, -4.6 * open)
  spread(p, -1, 16 * hold(t, 0, .2, .5, .9) + 6 * open, 2 * open)
  stand(p, legs)
 }
}
