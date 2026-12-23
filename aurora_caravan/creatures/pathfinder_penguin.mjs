import {sides} from '../kit.mjs'
import {rotate} from '../rig.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, ramp, hold, bump, drop, plume, quiet, hit, death} from '../moves.mjs'
import {step} from '../gait.mjs'
import {tone, cluster, border, skin, tufts, styles} from '../paint.mjs'

const {hypot, sin, cos, atan2, asin, abs, min, max, PI} = Math
const radians = PI / 180
const grip = [-17, 16, -9.5], elbow = [-12.4, 17.8, .6], impact = [-11.6, .8, -25]

// One flank of the head from the bill to the nape: a pale ear patch with a gold rim that
// runs from behind the eye down to the throat, as an emperor wears it.
const flank = `
#############
#############
######++*####
#####-..+*###
#####-...+###
#####-...+###
####-...-+###
###-....+*###
##-....-+####
#-....-+#####
`.trim().split('\n')
// The left half of the face, mirrored: all hood, with a black socket and the tip of the patch.
const mask = `
########
########
oooooo##
oooooo##
oooooo##
oooooo##
oooooo##
oooooo##
..-oo###
.....-##
`.trim().split('\n')

const hood = skin('black', 1, 3), night = f => f.side === 5 ? tone('black', cluster(f, 2) > .5 ? 1 : 0) : hood(f), down = tufts('fur', 5, 4)
const plumage = (mark, f) => mark === '#' ? night(f) : mark === 'o' ? tone('black', 0) : mark === '.' ? down({...f, y: max(1, f.y)}) : tone('ruff', {'-': 4, '+': 3, '*': 2}[mark])
const paints = {
 // One stick from the head of the pick to its steel foot, so the hand can slide along it.
 penguinhaft(f) {
  const {x, y, H, side} = f, foot = H - 1 - y
  if (side === 5 || side < 4 && foot < 3) return tone('strap', side === 5 ? 2 : 5 - foot + (x === 0 ? 0 : -1))
  if (side < 4 && foot < 5) return tone('brass', foot === 4 ? 4 : 2)
  return styles.shaft(f)
 },
 penguinhood: night,
 penguinface(f) {
  const {x, y, W, side} = f
  if (side > 2) return night(f)
  return plumage(side === 1 ? mask[y][min(x, W - 1 - x)] : flank[y][0], f)
 },
 penguinhead(f) {
  const {x, y, W, side} = f
  if (side === 1) return plumage(flank[y][0], f)
  return side > 2 ? night(f) : plumage(flank[y][side === 2 ? x : W - 1 - x], f)
 },
 // Aurora eyes, bright above and deep below, with one square glint.
 penguineye(f) {
  const {x, y, H, side} = f
  if (side !== 1) return tone('black', side === 4 ? 2 : x > 1 ? 1 : 0)
  if (x < 2 && y < 2) return tone('glow', 4)
  return tone('glow', y === H - 1 ? 0 : y > 2 ? 1 : y > 0 ? 2 : 3)
 },
 // Orange bill with a lit ridge, a darker gape and a dark hook at the tip.
 penguinbill(f, part) {
  const {x, y, H, side} = f, n = cluster(f, 3)
  if (part === 'tip') return tone('black', side === 4 ? 3 + (n > .5 ? 1 : 0) : side === 5 ? 1 : 3 - (y === H - 1 ? 1 : 0))
  if (part === 'low') return tone('cloth', (side === 5 ? 1 : 2) + (n > .5 ? 1 : 0))
  if (side === 4) return tone('cloth', 4 + (n > .5 ? 1 : 0))
  if (side === 5) return tone('cloth', 1 + (x > 1 ? 1 : 0))
  return tone('cloth', y === 0 ? 5 : y === H - 1 ? 3 : 4)
 },
 penguinbib(f) {
  return f.y < 3 - (cluster(f, 2) > .5 ? 1 : 0) ? tone('ruff', f.y < 1 ? 3 : 4) : down(f)
 },
 // Waxed parka cloth in calm panels. The part after the colon stitches a hem or a yoke.
 parka(f, part = '') {
  const {x, y, W, H, side} = f, n = cluster(f, 7 + part.length)
  const patch = n > .86 ? 1 : n < .13 ? -1 : 0
  if (side === 4) return tone('cloth', 4 + patch)
  if (side === 5) return tone('cloth', 1 + (n > .7 ? 1 : 0))
  const seam = part === 'hem' ? H - 3 : part === 'yoke' ? 3 : part === 'cuff' ? H - 2 : -1
  if (y === seam && x % 3) return tone('cloth', 2)
  return tone('cloth', 3 + (y === 0 ? 1 : patch) - (H > 2 && y === H - 1 ? 1 : 0))
 },
 penguinpocket(f) {
  const {x, y, W, H, side} = f, n = cluster(f, 4)
  if (side > 3) return tone('cloth', side === 4 ? 3 + (n > .7 ? 1 : 0) : 0)
  if (y === 0) return tone('cloth', 0)
  return tone('cloth', y === H - 1 || x === W - 1 && side === 1 ? 1 : 2 + (x === 0 || n > .78 ? 1 : 0))
 },
 penguinflap(f) {
  const {x, y, W, H, side} = f
  if (side === 1 && y === H - 1 && Math.abs(x + .5 - W / 2) < 1) return tone('brass', 3)
  return tone('cloth', side === 4 ? 5 - (cluster(f) > .7 ? 1 : 0) : side === 5 ? x < W / 2 ? 1 : 2 : 4 - (y === H - 1 ? 1 : 0) + (cluster(f) > .8 ? 1 : 0))
 },
 // Charcoal canvas with brass corners, so the pack stands off the orange coat.
 penguinpack(f) {
  const {x, y, W, H, side} = f, n = cluster(f, 5)
  if (side > 3) return tone('strap', side === 4 ? 3 + (n > .74 ? 1 : 0) : 1 + (n > .6 ? 1 : 0))
  if (min(W, H) > 4 && y > H - 3 && (x < 2 || x > W - 3) && (y === H - 1 || x === 0 || x === W - 1)) return tone('brass', y === H - 1 ? 2 : 3)
  if (y === 0 || y === H - 1) return tone('strap', 1)
  return tone('strap', 2 + (x === 0 || n > .8 ? 1 : 0) - (n < .16 ? 1 : 0))
 },
 penguinboot(f) {
  const {y, H, side} = f, n = cluster(f, 9), patch = n > .85 ? 1 : n < .18 ? -1 : 0
  return tone('cloth', side === 4 ? 4 + patch : side === 5 ? 1 + (n > .5 ? 1 : 0) : 3 + (y === 0 ? 1 : patch) - (y === H - 1 ? 1 : 0))
 },
 // Dark lugged sole with steel points along its lower edge.
 penguinsole(f) {
  const {x, y, H, side} = f
  if (side > 3) return tone('strap', (side === 4 ? 3 : 1) + (cluster(f) > .7 ? 1 : 0))
  if (y === H - 1) return x % 4 === 1 ? tone('snow', 3) : tone('strap', 0)
  return tone('strap', 2 + (x % 4 === 1 ? 1 : 0))
 }
}

export function model(creature) {
 const {bone, box, beam} = creature('pathfinder_penguin', {
  story: 'A penguin in an orange parka cuts steps for everyone behind it. It has never been lost, only early.',
  role: 'Creature', health: 24, collision: {width: 1, height: 2.6}, yaw: -.36, pitch: .16, paints
 })
 // Boxes laid out in a frame that stands at x, z and is turned about its own upright axis.
 const turned = (x, z, yaw) => (paint, dx, y, dz, w, h, d, pitch = 0) => {
  const [a, , c] = rotate([dx, 0, dz], [0, yaw * radians, 0])
  box(paint, x + a, y, z + c, w, h, d, {yaw, pitch})
 }
 bone('heart', 0, 9, 0, 'root')
 box('tuft:fur5', 0, 10, -.5, 24, 4, 18)
 box('tuft:fur51', 0, 10, -.5, 19, 4, 22)
 box('parka:hem', 0, 15, -.5, 22, 8, 16)
 box('parka:hem', 0, 15, -.5, 18, 8, 20)
 box('tuft:fur52', 0, 15, -10.6, 4, 8, 2)
 for (const s of sides) {
  box('penguinpocket', s * 6, 14, -10.6, 6, 5, 2)
  box('penguinflap', s * 6, 16.6, -11, 7, 2, 3)
 }
 box('wood', 0, 14.5, -11.6, 4, 1, 1)

 bone('tail', 0, 9, 9)
 box('sleek:black2', 0, 7.8, 12.2, 7, 2, 6, {pitch: 22})

 bone('chest', 0, 17, 0)
 box('parka:yoke', 0, 21, -.5, 20, 8, 14)
 box('parka:yoke', 0, 21, -.5, 16, 8, 18)
 box('parka', 0, 25.5, -.5, 17, 4, 13)
 box('tuft:fur52', 0, 21, -9.7, 4, 8, 2)
 for (const y of [18.5, 22.5]) box('wood', 0, y, -10.7, 4, 1, 1)
 box('penguinbib', 0, 26, -7.4, 8, 5, 2)
 for (const s of sides) {
  beam('tuft:fur53', [s * .5, 23.8, -9.6], [s * 8.8, 28.4, -4], 4, 4)
  box('tuft:fur53', s * 8.8, 28.8, 1, 4, 4, 11)
  box('strap', s * 6.8, 21, -9.6, 2, 9, 1, {roll: -s * 6})
  box('brass', s * 6.9, 20.5, -10, 3, 3, 1, {roll: -s * 6})
 }
 box('tuft:fur53', 0, 28.8, 6.5, 17, 4, 4)
 box('parka', 0, 27.4, 9, 14, 6, 5, {pitch: -14})

 bone('pack', 0, 26, 8.5, 'chest')
 box('penguinpack', 0, 18, 12.5, 15, 12, 8)
 box('livery', 0, 25, 12.5, 16, 3, 9)
 box('penguinpack', 0, 16, 17, 9, 6, 2)
 for (const s of sides) box('girth', s * 5.5, 21.5, 16.8, 3, 8, 1)
 box('clasp', 0, 21.5, 16.8, 4, 4, 1)
 box('roll:x', 0, 29.5, 14.5, 22, 6, 6)
 for (const s of sides) box('girth', s * 6, 29.5, 14.5, 3, 7, 7)

 bone('head', 0, 28, 0, 'chest')
 box('penguinhood', 0, 28.5, 0, 12, 6, 11)
 box('penguinhood', 0, 31, .5, 16, 3, 13)
 box('penguinhead', 0, 36, .5, 18, 10, 13)
 box('penguinface', 0, 36, -7, 16, 10, 2)
 box('penguinhood', 0, 35.5, 7.6, 14, 8, 2)
 box('penguinhood', 0, 42, .5, 16, 3, 13)
 box('penguinhood', 0, 44.4, .5, 13, 2, 10)
 box('penguinhood', 0, 45.8, .5, 8, 1, 6)
 box('penguinbill', 0, 33.6, -9.4, 5, 4, 3)
 box('penguinbill', 0, 33.3, -11.6, 3, 3, 3, {pitch: -8})
 box('penguinbill:tip', 0, 31.9, -13, 2, 1, 1, {pitch: -20})
 bone('jaw', 0, 32, -8, 'head')
 box('penguinbill:low', 0, 31.3, -9.8, 3, 1, 4, {pitch: -4})
 bone('eyes', 0, 36, -8, 'head')
 for (const s of sides) box('penguineye', s * 5, 35.5, -8.4, 4, 5, 1)
 bone('goggles', 0, 42, 0, 'head')
 box('girth', 0, 42, .5, 17, 3, 14)
 for (const s of sides) box('goggle', s * 3.9, 42.4, -7.9, 8, 5, 3, {pitch: 22})
 box('brass', 0, 42.6, -8.8, 2, 3, 2, {pitch: 22})

 for (const s of sides) {
  const shoulder = [s * 9, 25, 0]
  bone('arm_' + side(s), ...shoulder, 'chest')
  box('parka:cuff', s * 9.6, 21.1, 0, 7, 9, 9, {roll: s * 20, pivot: shoulder})
 }
 const droop = (y, z = 0) => rotate([.6, y, z], [0, 0, 20 * radians]).map((v, i) => v + [9, 25, 0][i])
 bone('fore_left', ...droop(-7.5), 'arm_left')
 box('tuft:fur54', ...droop(-9.4), 8, 3, 9, {roll: 20})
 box('sleek:black2', ...droop(-13.4), 4, 7, 7, {roll: 20})
 box('sleek:black2', ...droop(-17.4, .5), 3, 4, 5, {roll: 24})
 const reach = grip.map((v, i) => v - elbow[i]), length = hypot(...reach)
 const along = n => elbow.map((v, i) => v + reach[i] / length * n)
 const aim = {yaw: atan2(-reach[0], -reach[2]) / radians, pitch: asin(reach[1] / length) / radians}
 bone('fore_right', ...elbow, 'arm_right')
 box('parka:cuff', ...along(2.4), 6, 6, 7, aim)
 box('tuft:fur54', ...along(6.6), 7, 7, 3, aim)
 box('sleek:black2', ...along(length - .2), 5, 5, 6, aim)

 // The pick stands upright with its spike turned outward and a little back.
 bone('grip', ...grip, 'fore_right')
 bone('pick', ...grip, 'grip')
 const haft = turned(grip[0], grip[2], 108)
 haft('penguinhaft', 0, 13, 0, 2, 26, 2)
 haft('webbing', 0, 16, 0, 3, 8, 3)
 haft('brass', 0, 26.8, 0, 4, 3, 4)
 haft('ice', 0, 29.6, 0, 3, 4, 5)
 haft('ice', 0, 29.4, -4, 3, 3, 5, -10)
 haft('ice', 0, 28.4, -7.3, 2, 3, 4, -26)
 haft('crystal', 0, 26.9, -9.6, 1, 2, 4, -46)
 haft('ice', 0, 29, 4.4, 5, 2, 5, 18)

 for (const s of sides) {
  const boot = turned(s * 5.5, 0, -s * 8)
  bone('leg_' + side(s), s * 5.5, 9, 0, 'root')
  boot('tuft:fur54', 0, 8, .5, 9, 3, 9)
  boot('penguinboot', 0, 5.6, .5, 8, 4, 8)
  boot('penguinboot', 0, 3.2, -3, 8, 3, 13)
  boot('strap', 0, 4.6, -5.4, 9, 1, 3)
  boot('penguinsole', 0, 1, -2.5, 9, 2, 15)
  for (const e of sides) boot('steel', e * 2.5, .8, -10.8, 2, 1, 3, -8)
 }
 for (const [name, dx] of [['a', -3], ['b', 0], ['c', 3]]) for (let i = 0; i < 3; i++) {
  bone(`spray_${name}_${i}`, impact[0] + dx, impact[1], impact[2], 'root')
  box('snow', impact[0] + dx, impact[1], impact[2], 2, 2, 2)
 }
}

// The arm follows the pick: a clip says where the grip goes and how the pick leans, and the
// shoulder and elbow turn until the mitten is there.
const joints = {heart: [0, 9, 0], chest: [0, 17, 0], arm_right: [-9, 25, 0], fore_right: elbow}
const chain = Object.keys(joints).reverse()
const freedoms = [['arm_right', 0, 1], ['arm_right', 1, .4], ['arm_right', 2, 1], ['fore_right', 0, 1], ['fore_right', 1, .5]]
const minus = (a, b) => a.map((v, i) => v - b[i])
const plus = (a, b) => a.map((v, i) => v + b[i])
const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0)
const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d]
function carried(p, point, names = chain, free = false) {
 return names.reduce((at, name) => {
  const {position = [0, 0, 0], rotation: [a, b, c] = [0, 0, 0]} = p.pose[name] ?? {}
  const turn = [-a * radians, b * radians, -c * radians]
  return free ? rotate(at, turn) : plus(plus(rotate(minus(at, joints[name]), turn), joints[name]), position)
 }, point)
}
function reach(p, goal) {
 const nudge = ([name, axis], angle) => p.turn(name, ...[0, 1, 2].map(i => i === axis ? angle : 0))
 for (let round = 0; round < 12; round++) {
  const now = carried(p, grip), miss = minus(goal, now)
  if (hypot(...miss) < .01) break
  const columns = freedoms.map(freedom => {
   nudge(freedom, 1)
   const column = minus(carried(p, grip), now).map(v => v * freedom[2])
   nudge(freedom, -1)
   return column
  })
  const [a, b, c] = [0, 1, 2].map(i => [0, 1, 2].map(j => columns.reduce((sum, v) => sum + v[i] * v[j], i === j ? .002 : 0)))
  const scale = dot(a, cross(b, c)), weights = [cross(b, c), cross(c, a), cross(a, b)]
  const pull = [0, 1, 2].map(i => weights.reduce((sum, w, j) => sum + w[i] * miss[j], 0) / scale)
  freedoms.forEach((freedom, i) => nudge(freedom, max(-18, min(18, dot(columns[i], pull) * freedom[2]))))
 }
}
function lean(p, pitch = 0, yaw = 0, roll = 0, spin = 0) {
 const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
 const arm = axes.map(axis => carried(p, axis, chain, true)), pick = axes.map(axis => rotate(axis, [pitch, yaw, roll].map(v => v * radians)))
 const m = (row, column) => dot(arm[row], pick[column])
 p.turn('grip', atan2(m(2, 1), m(2, 2)) / radians, asin(max(-1, min(1, -m(2, 0)))) / radians, atan2(m(1, 0), m(0, 0)) / radians)
 p.turn('pick', 0, spin)
}
const wield = (p, goal, ...angles) => {
 reach(p, goal)
 lean(p, ...angles)
}
const calm = p => ['a', 'b', 'c'].forEach(name => quiet(p, 'spray_' + name))
// Poses listed as [second, values, easing], blended one into the next.
function between(t, poses) {
 const i = max(1, poses.findIndex(([at]) => at >= t)), [from, a] = poses[i - 1], [to, b, ease = smooth] = poses[i]
 const k = ease(max(0, min(1, (t - from) / (to - from))))
 return a.map((v, n) => v + (b[n] - v) * k)
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .9, loop: true, rate: .74},
  {key: 'chip', length: 2.4, gesture: true}, hit(), death(2)
 ],
 // It leans from boot to boot, looks left and right, blinks and tries the ice with its spike.
 idle(p, u) {
  const air = breath(2 * u), sway = wave(u), look = 24 * hold(u, .06, .15, .32, .42) - 20 * hold(u, .74, .83, .9, .99)
  const tap = hold(u, .44, .52, .53, .57) + .7 * hold(u, .58, .63, .64, .68), nod = hold(u, .42, .52, .66, .76)
  const shut = max(bump(u, .11, .025), bump(u, .72, .025), bump(u, .77, .02))
  p.move('heart', .7 * sway, -.35 * air)
  p.turn('heart', .6 * air, .06 * look, -1.6 * sway)
  p.turn('chest', 1.6 * air - 2.4 * nod, .14 * look, -1 * wave(u, .06))
  p.turn('head', -1.6 * air - 7 * nod, .8 * look + 9 * nod, 2.4 * wave(u, .05) + .12 * look)
  p.turn('pack', -1.4 * breath(2 * u - .16), 0, 1.4 * wave(u, .12))
  p.turn('tail', 3 * wave(2 * u, .2), 5 * wave(u, .15) + 9 * wave(5 * u) * hold(u, .82, .87, .92, .98))
  p.turn('arm_left', -3 * wave(u, .12), 0, 5 + 4 * breath(2 * u - .1))
  p.turn('fore_left', 4 * wave(u, .2), 0, -3 * breath(2 * u - .2))
  p.grow('eyes', 1, 1 - .9 * shut, 1)
  wield(p, plus(grip, [0, 3 * tap, -1.2 * tap]), -3 * tap, 0, .8 * sway * (1 - tap))
  calm(p)
 },
 // A waddle: the weight rolls over the planted boot while the other hip swings round.
 walk(p, u) {
  const over = (delay = 0) => wave(u - .31 + .25, delay), swing = (delay = 0) => wave(u + .25, delay)
  p.move('heart', 1.5 * over(), .9 + .55 * wave(2 * u - .62 + .25), .4 * wave(2 * u, .1))
  p.turn('heart', 5, 8 * swing(), -8.5 * over())
  p.turn('chest', 1.5 * wave(2 * u, .3), -6 * swing(.04), 2.5 * over(.06))
  p.turn('head', -6 - 1.5 * wave(2 * u, .36), -2 * swing(.06), 6 * over(.03))
  p.turn('pack', 2.4 * wave(2 * u, .34), 3 * swing(.2), -4.5 * over(.18))
  p.turn('tail', 4 * wave(2 * u, .2), -12 * swing(.16), 0)
  for (const s of sides) {
   const {y, z, tilt} = step(u - (s > 0 ? 0 : .5), {length: 6.4, rise: 2.4, duty: .6, toe: 15})
   p.move('leg_' + side(s), .5 * over(), y, z)
   p.turn('leg_' + side(s), tilt, -s * 4)
  }
  p.turn('arm_left', -12 * swing(.08), 0, 24 + 6 * over(.1))
  p.turn('fore_left', -6 * swing(.2), 0, 9 + 7 * over(.22))
  p.turn('arm_right', 10 + 5 * swing(.1), 0, -15 + 4 * over(.1))
  lean(p, -7 + 6 * wave(2 * u, .22), 4 * swing(.2), -4 - 5 * over(.16))
  calm(p)
 },
 // Two blows: up over the shoulder, a held breath, down through the ice.
 chip(p, u) {
  const t = 2.4 * u, fast = v => .75 * v + .25 * v * v, out = v => 1 - (1 - v) ** 2
  // body, hips back, hand angle round the shoulder, its reach, hand x, pick pitch, yaw, spin, slide of the hand, head, left arm
  const rest = [0, 0, 46.5, 13.09, -17, 0, 0, 0, 0, 0, 0], home = [-10, 1.2, 74, 12.4, -19, -40, -4, -84, 10.8, 3, -.3]
  const high = [12, -1, 172, 11.5, -21, 42, 0, -108, 13.5, -8, 1], hang = [14, -1.2, 177, 11.5, -21, 50, 0, -108, 13.5, -9, 1.1]
  const down = [-28, 3, 83, 12.4, -14.5, -122, -14, -108, 13.5, 4, -1], back = [-24, 2.6, 88, 12.4, -14.5, -114, -14, -108, 13.5, 2, -.8]
  const [bend, hips, angle, length, x, pitch, yaw, spin, slide, nod, wing] = between(t, [
   [0, rest], [.5, high], [.66, hang], [.9, down, fast], [1, back, out], [1.08, down], [1.44, high], [1.56, hang],
   [1.8, down, fast], [1.9, back, out], [1.98, down], [2.17, home], [2.4, rest]
  ])
  p.move('heart', .6 * wing, .02 * max(0, bend), hips)
  p.turn('heart', .55 * bend, -5 * wing)
  p.turn('chest', .45 * bend, -7 * wing)
  p.turn('head', nod - .35 * bend, 10 * wing)
  p.turn('pack', -.22 * bend * wave(t / .9, .1))
  p.turn('tail', -.5 * bend)
  p.turn('arm_left', 26 * wing, 0, 15 * abs(wing))
  p.turn('fore_left', 16 * wing)
  const [, y, z] = carried(p, joints.arm_right, ['chest', 'heart']), a = angle * radians
  const lift = max(0, (angle - 74) / 98)
  p.move('arm_right', -1.8 * ramp(angle, 46.5, 74) - 2.4 * lift, .6 * lift)
  p.turn('arm_right', angle - 46.5 - bend, 0, -8 * wing)
  wield(p, [x, y - length * cos(a), z - length * sin(a)], pitch, yaw, 0, spin)
  p.move('pick', 0, slide)
  for (const [i, name] of ['a', 'b', 'c'].entries()) {
   const burst = max(hold(t, .86, .9, 1, 1.24), hold(t, 1.76, 1.8, 1.9, 2.14))
   plume(p, 'spray_' + name, t / .36, {cycles: 1, strength: 1.2 * burst, travel: [(i - 1) * 7, 9 - abs(i - 1) * 2, -4 + i], spread: .33})
  }
 },
 // Rocked back on its heels, flippers out.
 hit(p, u) {
  const k = ramp(u, 0, .25) * (1 - ramp(u, .3, .82)) - .16 * bump(u, .84, .15), late = ramp(u, .06, .34) * (1 - ramp(u, .42, .96))
  p.turn('root', 11 * k)
  p.turn('heart', 5 * k, 3 * k)
  p.turn('chest', 6 * k)
  p.turn('head', 9 * k - 12 * late, -6 * k)
  p.turn('pack', 4 * late)
  p.turn('tail', -10 * late)
  p.move('arm_left', 1.8 * max(0, k))
  p.turn('arm_left', 20 * k, 0, 38 * k)
  p.turn('fore_left', 0, 0, 20 * late)
  p.turn('arm_right', 12 * k, 0, -24 * k)
  p.turn('grip', -8 * k, 0, 20 * k)
  p.grow('eyes', 1, 1 - .7 * max(0, k), 1)
  calm(p)
  return 1
 },
 // Tips on its heels, then falls flat on its belly like a felled tree and slides to rest.
 death(p, u) {
  const t = 2 * u, rock = hold(t, 0, .26, .3, .52), fall = drop((t - .34) / .56), bounce = bump(t, 1.03, .13) + .3 * bump(t, 1.25, .09)
  const flail = hold(t, .04, .3, .62, .9), land = ramp(t, .86, 1.12), limp = ramp(t, 1, 1.5)
  p.move('root', 0, 0, 15 * fall)
  p.turn('root', 10 * rock - 90 * fall + 6 * bounce)
  p.turn('chest', 5 * flail - 2 * bounce)
  p.move('head', 0, 2.6 * fall, .8 * fall)
  p.turn('head', 10 * rock + 24 * fall - 10 * bump(t, .96, .1) - 9 * limp, 7 * limp, 8 * limp)
  p.turn('pack', 4 * bump(t, .5, .2) - 8 * bump(t, 1.02, .14) + 3 * bump(t, 1.24, .1))
  p.turn('tail', 14 * flail + 12 * bump(t, 1.05, .16) - 10 * limp)
  p.move('arm_left', 2.2 * flail + 1.2 * land)
  p.turn('arm_left', 30 * flail * (1 - land) + 22 * land, 0, 42 * flail * (1 - land) + 34 * land)
  p.turn('fore_left', 12 * flail, 0, 14 * land)
  // The pick swings out and drops flat beside the body.
  p.move('arm_right', -1.5 * land)
  wield(p, plus(grip, [-3 * flail * (1 - land) - 5 * land, 4 * flail * (1 - land) - 3 * land, 1.2 * land]), 10 * flail * (1 - land), -18 * land, -12 * flail * (1 - land) - 8 * land)
  for (const s of sides) p.turn('leg_' + side(s), 0, -s * 8 * limp)
  p.grow('eyes', 1, 1 - .9 * max(.6 * bump(t, .94, .12), limp), 1)
  calm(p)
  return 1
 }
}
