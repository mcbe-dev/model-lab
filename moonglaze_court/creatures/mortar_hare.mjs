import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {rotate, transforms, vertices} from '../rig.mjs'
import {wave, breath, smooth, hold, stops, ramp, accent, wobble, drop, hit, death} from '../curves.mjs'
import {plant, blink} from '../limbs.mjs'

const {sin, cos, asin, atan2, hypot, abs, PI} = Math
const deg = v => v * 180 / PI, rad = v => v * PI / 180
const between = (a, b) => a.map((v, i) => (v + b[i]) / 2)
const span = (a, b) => hypot(...b.map((v, i) => v - a[i]))

export const id = 'mortar_hare'

// Turns that lay a box from one joint to the next: along its height or along its depth.
const hung = (a, b) => ({pitch: deg(asin((a[2] - b[2]) / span(a, b))), roll: deg(atan2(b[0] - a[0], a[1] - b[1]))})
const aimed = (a, b) => ({pitch: deg(asin((b[1] - a[1]) / span(a, b))), yaw: deg(atan2(a[0] - b[0], a[2] - b[2]))})
// Turn finished boxes about a point, to lean the flower with the back and to fold one ear.
function lean(cubes, point, pitch, yaw = 0, roll = 0) {
 const tip = v => rotate(v, [pitch, yaw, roll].map(rad))
 for (const cube of cubes) {
  const pivot = cube.pivot ?? cube.origin.map((v, i) => v + cube.size[i] / 2), [a = 0, b = 0, c = 0] = cube.rotation ?? []
  const moved = tip(pivot.map((v, i) => v - point[i])).map((v, i) => v + point[i])
  const [x, y, z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => tip(rotate(axis, [-a, b, -c].map(rad))))
  cube.origin = cube.origin.map((v, i) => v + moved[i] - pivot[i])
  cube.pivot = moved
  cube.rotation = [-atan2(y[2], z[2]), asin(-x[2]), -atan2(x[1], x[0])].map(v => +deg(v).toFixed(3))
 }
}
// Four crossed slabs make a round course with eight sides.
function course(box, paint, x, y, z, wide, facet, h) {
 for (let i = 0; i < 4; i++) box(paint, x, y, z, facet, h, wide, {yaw: i * 45})
}

export const paints = ({ramps, styles, clamp, hash, flow, gilt, glaze, drawing}) => ({
 // Cobalt coat with white plum blossoms, like the ground of an old ginger jar.
 mortar_hare_plum(f, density = 60) {
  const [along, across] = flow(f), {side, W, H} = f, [L, C] = side === 0 || side === 2 ? [W, H] : [H, W]
  const row = Math.floor((across - 1) / 4), shift = row % 2 * 2 + side % 2, col = Math.floor((along - 1 + shift) / 5)
  const u = (along - 1 + shift) % 5, v = (across - 1) % 4, start = col * 5 - shift + 1
  if (side !== 5 && across > 0 && start >= 0 && start + 3 <= L && row * 4 + 4 <= C && hash(col, row, W + side) * 100 < density) {
   if (u === 1 && v === 1) return ramps.gold[4]
   if (u < 3 && v < 3 && (u === 1 || v === 1)) return ramps.marble[u + v > 2 ? 5 : 7]
  }
  if (hash((along + across) >> 1, (along - across) >> 1, W) > .86) return ramps.cobalt[4]
  return styles.coat(f, 'cobalt')
 },
 // One round dark eye on the outer face, set in a pale lid. Its only sparkle sits high on the lit side.
 mortar_hare_eye(f) {
  const {x, y, side} = f
  if (side !== 1) return ramps.marble[side === 4 ? 7 : side === 5 ? 3 : 5 + (y + x) % 2]
  const c = ['6kk5', 'kLkk', 'kknn', '5ba4'][y][x]
  return {k: ramps.maw[0], n: ramps.maw[1], a: ramps.cobalt[1], b: ramps.cobalt[3], L: ramps.marble[7]}[c] ?? ramps.marble[c]
 },
 // A pale head under a cobalt hood. The hem falls in one clean line from the brow to the nape.
 mortar_hare_hood(f) {
  const {x, y, W, side} = f, back = side === 0 ? W - 1 - x : x
  const hem = side === 1 ? 1 : side === 3 ? 6 : side > 3 ? 9 * (5 - side) : 1.6 + back * .75
  return y >= hem ? styles.coat(f) : side < 3 && y + 1 >= hem ? ramps.cobalt[4] : styles.coat(f, 'cobalt')
 },
 mortar_hare_nose: ({x, side}) => side === 4 ? ramps.cobalt[x === 1 ? 4 : 2] : side === 1 ? ramps.maw[x === 1 ? 1 : 0] : ramps.cobalt[1],
 // Whisker pads with a split lip.
 mortar_hare_lip(f) {
  const {x, y, W, side} = f, far = abs(x - (W - 1) / 2)
  if (side !== 1) return styles.ivory(f)
  return y === 1 && !far ? ramps.cobalt[2] : ramps.marble[y === 2 ? far < 2 ? 4 : 5 : far === 2 ? 6 : 7]
 },
 // A gilt crescent and one blossom on the haunch.
 mortar_hare_moon: drawing({base: 'coat:cobalt', faces: {
  sides: `
   ..DEEa.
   .DEaa..
   DEa..7.
   DEa.7E6
   DEEa.6.
   .DEEDEa
   ..CDCa.`
 }}),
 // Pale skin inside the ear, lit near the tip.
 mortar_hare_lining: ({x, y, W, H, side}) => ramps.petal[side > 3 ? 6 : clamp(7.4 - 3 * y / H - (hash(x, y >> 1, side) > .7 ? 1 : 0), 8)],
 // Shoulder lobe of a cloud collar: enamel with a gilt hem and a row of pearls.
 mortar_hare_lobe(f) {
  const {x, y, W, H, side} = f, edge = Math.min(x, y, W - 1 - x, H - 1 - y)
  if (side !== 4 || !edge) return gilt(f, side === 4 ? 2 : 3)
  return y % 2 && (x === 1 || x === W - 2) ? ramps.marble[6] : ramps.cobalt[y % 2 ? 2 : 3]
 },
 // One lotus petal on each facet of the bowl.
 mortar_hare_bowl(f) {
  const {x, y, W, H, side} = f, edge = Math.min(x, W - 1 - x)
  if (side !== 1 && side !== 3) return styles.ivory(f)
  if (y === H - 1) return edge ? ramps.cobalt[2] : ramps.marble[5]
  if (!edge) return ramps.cobalt[y ? 3 : 4]
  return ramps.marble[y ? 6 : 7]
 },
 // Moonlit dough: cool folds at the side, a soft swirl of light on top.
 mortar_hare_dough({x, y, W, H, side}) {
  if (side !== 4) return ramps.petal[clamp(7 - y + (hash(x >> 1, y, side) > .6 ? 1 : 0), 8)]
  const dx = x + .5 - W / 2, dy = y + .5 - H / 2, far = hypot(dx, dy), turn = sin(atan2(dy, dx) * 2 + far * 1.7)
  return far < 1.6 ? ramps.glow[4] : turn > .25 ? ramps.glow[3] : turn > -.4 ? ramps.petal[8] : ramps.petal[6]
 }
})

const stand = [0, 0, -13.5]
const arm = s => ({shoulder: [s * 4, 14.5, -2], elbow: [s * 6.6, 10.3, -4.2], wrist: [s * 2.2, 13.2, -11.6]})
const palm = s => [s * 1.9, 14, -13.3]
const leg = s => ({hip: [s * 4, 7.5, 5], knee: [s * 5.5, 4.6, -2.6], ankle: [s * 5.5, 1.9, 5.6]})

export function model(creature) {
 const {bone, box, ring, bones} = creature(id, {
  story: 'The hare from the moon came down with its mortar. It grinds fallen moonlight into the glaze that keeps the court blue.',
  role: 'Creature', health: 14, collision: {width: .8, height: 1.4}, yaw: .74, pitch: .22
 })
 // The root carries the hare and its mortar side by side, so the mortar stays put while the hare moves.
 bone('heart', 0, 7, 4, null)
 bone('body', 0, 7, 4)
 box('mortar_hare_plum:70', 0, 6.5, 5, 10, 8, 9)
 box('mortar_hare_plum:70', 0, 6.5, 5, 8, 10, 7)
 box('mortar_hare_plum:50', 0, 6, 6.5, 8, 6, 9)
 box('coat', 0, 6.7, -.5, 9, 8, 5)
 box('coat', 0, 7, -2.2, 7, 7, 4)

 bone('chest', 0, 10, 2, 'body')
 box('coat', 0, 11.5, 1, 9, 7, 8, {pitch: -14})
 box('coat', 0, 14.2, -1, 8, 6, 7, {pitch: -8})
 box('locks:marble:cobalt:30', 0, 12.6, -5, 6, 6, 2, {pitch: 12})
 for (const s of sides) box('locks:marble:cobalt:30', s * 3.3, 13.4, -4.4, 3, 5, 2, {pitch: 8, yaw: -s * 28})
 box('collar', 0, 16.8, -2, 7, 3, 6, {pitch: -6})
 for (const s of sides) {
  box('mortar_hare_lobe', s * 4.7, 16.2, -1, 5, 1, 6, {roll: -s * 38, pitch: -6})
  box('pearl', s * 6.7, 14.2, -1.8, 1, 2, 2, {roll: -s * 38})
 }
 box('brass', 0, 15.8, -5.9, 3, 2, 1, {pitch: 6})
 box('lamp', 0, 14, -6.6, 2, 3, 2, {pitch: 6})

 bone('tail', 0, 6, 10.5, 'body')
 box('ivory', 0, 6.5, 12.2, 5, 4, 4, {pitch: 14})
 box('ivory', 0, 6.7, 12, 4, 5, 3, {pitch: 14})

 bone('bloom', 0, 12, 5.5, 'chest')
 box('glaze', 0, 12, 5.5, 5, 2, 5)
 box('brass', 0, 13.3, 5.5, 6, 1, 6)
 ring(0, 13.8, 5.5, 2, 6, 0, 54, 4, 5, 0)
 ring(0, 13.8, 5.5, 1.4, 5, 30, 24, 3, 6, 2)
 box('pearl', 0, 16.5, 5.5, 2, 5, 2, {yaw: 45})
 lean(bones.at(-1).cubes, [0, 11, 4], 28)

 bone('head', 0, 17.5, -2, 'chest')
 box('mortar_hare_hood', 0, 21.5, -1.6, 8, 7, 6)
 box('coat:cobalt', 0, 25, -2.2, 6, 2, 5, {pitch: -6})
 box('coat:cobalt', 0, 21.8, 1.8, 6, 5, 2, {pitch: -6})
 box('coat', 0, 21.8, -5.7, 4, 5, 5, {pitch: -22})
 for (const s of sides) box('ivory', s * 2.9, 19.2, -5, 3, 4, 4, {yaw: s * 16})
 bone('nose', 0, 19.5, -8, 'head')
 box('mortar_hare_lip', 0, 19.4, -8.4, 5, 3, 3)
 box('mortar_hare_nose', 0, 20.7, -9.7, 3, 1, 1)
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.6, 22.7, -5.4, 'head')
  box('mortar_hare_eye', s * 2.7, 22.7, -5.6, 4, 4, 2, {yaw: -s * 50})
 }
 for (const s of sides) {
  const root = [s * 2, 25.3, -1.5]
  const up = d => rotate([0, d, 0], [0, 0, rad(-s * 10)]).map((v, i) => v + root[i])
  const lay = (paint, d, z, w, h, t) => box(paint, ...up(d).with(2, z), w, h, t, {roll: -s * 10})
  bone('ear_' + side(s), ...root, 'head')
  lay('coat:cobalt', 1.5, -1.3, 3, 5, 2)
  if (s > 0) lay('gold', 1.4, -1.3, 4, 1, 3)
  bone('mid_' + side(s), ...up(3), 'ear_' + side(s))
  lay('coat:cobalt', 5, -1.6, 4, 6, 2)
  lay('coat:cobalt', 5.8, -1.9, 5, 5, 2)
  lay('mortar_hare_lining', 5, -2.8, 3, 5, 1)
  const mid = bones.at(-1)
  bone('tip_' + side(s), ...up(7.9), 'mid_' + side(s))
  lay('coat:cobalt', 10, -1.3, 4, 4, 2)
  lay('coat:cobalt', 12.8, -1, 3, 3, 2)
  lay('ivory', 14.6, -1, 2, 2, 1)
  lay('mortar_hare_lining', 10.8, -2.1, 2, 5, 1)
  // The right ear sweeps back a little. The left one folds forward and out.
  const tip = bones.at(-1), fold = up(7.7), sweep = s > 0 ? [-6, 0, -8] : [7, 0, 0]
  lean(tip.cubes, fold, ...(s > 0 ? [-52, 0, -18] : [7, 0, 2]))
  lean([...mid.cubes, ...tip.cubes], mid.pivot, ...sweep)
  tip.pivot = rotate(fold.map((v, i) => v - mid.pivot[i]), sweep.map(rad)).map((v, i) => v + mid.pivot[i])
 }

 for (const s of sides) {
  const {shoulder, elbow, wrist} = arm(s)
  bone('arm_' + side(s), ...shoulder, 'chest')
  box('coat', ...between(shoulder, elbow), 3, 6, 3, hung(shoulder, elbow))
  bone('fore_' + side(s), ...elbow, 'arm_' + side(s))
  box('coat', ...between(elbow, wrist), 3, 3, 8, aimed(elbow, wrist))
  const cuff = elbow.map((v, i) => v + (wrist[i] - v) * .82)
  box('collar', ...cuff, 4, 4, 2, aimed(elbow, wrist))
  bone('hand_' + side(s), ...wrist, 'fore_' + side(s))
  box('paw', ...palm(s), 3, 3, 3)
 }
 for (const s of sides) {
  const {hip, knee, ankle} = leg(s)
  bone('leg_' + side(s), ...hip, 'body')
  box('mortar_hare_plum:80', s * 5.2, 7.2, 3.2, 4, 7, 10, {pitch: -10})
  box('mortar_hare_plum:45', s * 5.2, 8, 3.2, 4, 8, 7, {pitch: -10})
  box('coat:cobalt', s * 5.3, 6.2, -1.6, 3, 4, 4, {pitch: -20})
  box('mortar_hare_moon', s * 6.7, 7.2, 3, 2, 7, 7, {pitch: -10})
  bone('shin_' + side(s), ...knee, 'leg_' + side(s))
  box('coat', ...between(knee, ankle), 3, 3, 8, aimed(ankle, knee))
  bone('foot_' + side(s), ...ankle, 'shin_' + side(s))
  box('collar', s * 5.5, 2, 5, 4, 3, 3)
  box('ivory', s * 5.5, 1, 1.5, 3, 2, 10)
  box('paw', s * 5.5, 1, -3, 4, 2, 5)
 }

 const [x, , z] = stand
 bone('mortar', x, 0, z)
 course(box, 'brass', x, .5, z, 8, 3, 1)
 for (const yaw of [0, 45]) box('glaze', x, 2, z, 5, 2, 5, {yaw})
 course(box, 'glaze', x, 4, z, 8, 3, 2)
 course(box, 'mortar_hare_bowl', x, 6.5, z, 10, 4, 3)
 for (let i = 0; i < 8; i++) box('brass', x - 4.8 * sin(i * PI / 4), 8.5, z - 4.8 * cos(i * PI / 4), 5, 1, 2, {yaw: i * 45})
 bone('dough', x, 7.8, z, 'mortar')
 for (const yaw of [0, 45]) box('mortar_hare_dough', x, 8.7, z, 7, 2, 7, {yaw})
 box('mortar_hare_dough', x, 9.8, z, 5, 1, 5, {yaw: 20})
 bone('pestle', x, 8.4, z)
 // The foot of the pestle reaches deep into the bowl, so a high lift never draws it out of the dough.
 box('ivory', x, 8.4, z, 3, 8, 3)
 box('ivory', x, 14, z, 2, 5, 2)
 for (const y of [12.2, 16]) box('brass', x, y, z, 3, 1, 3)
 box('glaze', x, 17.4, z, 4, 2, 4)
 box('brass', x, 18.8, z, 2, 1, 2)
}

const names = (...parts) => s => parts.map(part => part + '_' + side(s))
const legBones = names('leg', 'shin', 'foot'), armBones = names('arm', 'fore', 'hand')
const eyes = sides.map(s => 'eye_' + side(s)), ears = sides.map(names('ear', 'mid', 'tip'))
const minus = (a, b) => a.map((v, i) => v - b[i]), plus = (a, b, k = 1) => a.map((v, i) => v + b[i] * k)
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = v => v.map(n => n / hypot(...v))
// Matrices are lists of columns.
const times = (m, v) => [0, 1, 2].map(i => m[0][i] * v[0] + m[1][i] * v[1] + m[2][i] * v[2])
const mul = (a, b) => b.map(v => times(a, v)), flip = m => [0, 1, 2].map(i => m.map(c => c[i]))
const frame = (along, normal) => [unit(along), unit(normal), cross(unit(along), unit(normal))]
function set(p, name, [x, y, z]) {
 (p.pose[name] ??= {}).rotation = [0, 0, 0]
 p.turn(name, deg(atan2(y[2], z[2])), deg(asin(Math.max(-1, Math.min(1, -x[2])))), deg(atan2(x[1], x[0])))
}
// Put a palm on a point that rides on another bone, or part of the way between two such points.
// The elbow hinges in the plane it has at rest, seen from the chest, and the hand stays level.
function touch(p, s, from, to = from, amount = 0) {
 const space = transforms(p.bones, p.pose), [armName, foreName, handName] = armBones(s), {shoulder, elbow, wrist} = arm(s)
 const [a, b] = [from, to].map(([bone, point]) => space[bone](point))
 const chest = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(v => space.chest(v, true)), local = v => times(flip(chest), v)
 const target = minus(plus(a, minus(b, a), amount), minus(palm(s), wrist))
 const away = local(minus(target, space.chest(shoulder))), [u, w] = [minus(elbow, shoulder), minus(wrist, elbow)]
 const [A, B] = [hypot(...u), hypot(...w)], far = Math.max(abs(A - B) + .1, Math.min(A + B - .05, hypot(...away)))
 const line = unit(away), whole = unit(minus(wrist, shoulder)), pole = minus(u, whole.map(v => v * dot(u, whole)))
 const out = unit(minus(pole, line.map(v => v * dot(pole, line)))), along = (A * A + far * far - B * B) / (2 * far)
 const joint = plus(line.map(v => v * along), out, Math.sqrt(Math.max(0, A * A - along * along))), rest = minus(line.map(v => v * far), joint)
 const [n0, n1] = [cross(u, w), cross(joint, rest)]
 const upper = mul(frame(joint, n1), flip(frame(u, n0))), lower = mul(frame(rest, n1), flip(frame(w, n0)))
 set(p, armName, upper)
 set(p, foreName, mul(flip(upper), lower))
 set(p, handName, flip(mul(chest, lower)))
}
const grip = s => ['pestle', palm(s)], side_of_bowl = s => ['mortar', [s * 5.9, 7, stand[2] + 2.2]]
const feet = p => { for (const s of sides) plant(p, legBones(s)) }
// Bend an ear joint by joint; each joint follows the last a beat later.
function flop(p, i, at, u, lag, roll = 0) {
 ears[i].forEach((name, k) => p.turn(name, at(u - k * lag) * [.5, .35, .3][k], 0, -sides[i] * roll * [.6, .3, .3][k]))
}
// Ease limbs from the pose written so far into another one.
function relax(p, pose, amount) {
 for (const [name, turn] of Object.entries(pose)) {
  const now = p.pose[name]?.rotation ?? [0, 0, 0]
  ;(p.pose[name] ??= {}).rotation = [0, 0, 0]
  p.turn(name, ...turn.map((v, i) => v * amount))
  p.pose[name].rotation = p.pose[name].rotation.map((v, i) => v + now[i] * (1 - amount))
 }
}
// Set the hare down on whatever part of it is lowest, and leave the mortar where it stands.
function settle(p) {
 const low = Math.min(...vertices(p.bones, p.pose, bone => !/^(mortar|dough|pestle|ear|mid|tip)/.test(bone.name)).map(v => v[1]))
 p.move('body', 0, -low)
}
const twitch = (u, times, length) => times.reduce((sum, at) => {
 const t = (u - at) * length / .5
 return sum + (t > 0 && t < 1 ? sin(2 * PI * t) ** 2 : 0)
}, 0)

const HOP = {off: .2, on: .76}
const wrapped = u => (u % 1 + 1) % 1

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'hop', length: 1, loop: true, travel: true},
  {key: 'pound', length: 3, gesture: true}, hit(), death(2.6)
 ],
 // Two slow turns of the pestle, then a rest with a look up at the moon.
 idle(p, u) {
  const turn = 4 * PI * ramp(u, .02, .56), stir = hold(u, 0, .1, .48, .58), look = hold(u, .62, .7, .84, .94)
  p.move('body', 0, -.3 * breath(2 * u))
  p.move('body', .6 * stir * sin(turn), 0, .5 * stir * cos(turn))
  p.turn('chest', 1.4 * wave(u, .1, 2) + 2 * look, -2 * stir * sin(turn - .5), -2.5 * stir * sin(turn))
  p.turn('head', -4 * stir + 1.5 * stir * cos(turn - .8) + 11 * look, -4 * stir * sin(turn - .8) + 15 * look, 2 * stir * sin(turn) + 3 * look)
  p.turn('pestle', 10 * stir * cos(turn) - 4 * stir, 0, -11 * stir * sin(turn))
  p.turn('dough', 0, 5 * stir * sin(turn - 1))
  const right = v => 14 * accent(v, .34, .02, .1) - 6 * look, left = v => 5 * wave(v, .2) + 16 * accent(v, .72, .02, .1)
  flop(p, 0, right, u, .015, 6 * look)
  flop(p, 1, left, u, .015, 8 * accent(u, .16, .03, .12))
  p.move('nose', 0, .35 * twitch(u, [.13, .5, .76], 3.6))
  p.turn('tail', 0, 12 * wave(ramp(u, .4, .54), 0, 2) * hold(u, .38, .42, .5, .56))
  blink(p, eyes, u, [.3, .64, .9])
  for (const s of sides) touch(p, s, grip(s))
  feet(p)
 },
 // The hare hugs the mortar to its belly and pushes off with both hind legs.
 hop(p, u) {
  const k = (u - HOP.off) / (HOP.on - HOP.off), air = k > 0 && k < 1
  const y = u <= HOP.off ? -.8 + 3.3 * (u / HOP.off) ** 2 : air ? 2.5 - k + 22 * k * (1 - k) : 1.5 - 2.3 * (1 - (1 - (u - HOP.on) / (1 - HOP.on)) ** 2)
  p.move('heart', 0, y)
  p.turn('heart', stops(u, [[0, -3], [.2, 9], [.46, 1], [.76, -8], [.9, -5], [1, -3]]))
  p.turn('chest', stops(u, [[0, -3], [.2, 7], [.5, 5], [.76, 5], [.9, -6], [1, -3]]))
  p.turn('head', stops(u, [[0, 7], [.2, -9], [.5, -2], [.76, 6], [.9, 12], [1, 7]]))
  // The mortar is heavy: it hangs back at the push, floats at the top and sinks into the arms on landing.
  const load = stops(u, [[0, -.5], [.08, -.2], [.24, -1], [.5, .7], [.72, .2], [.88, -1.3], [1, -.5]]), tilt = stops(u, [[0, -1], [.24, -6], [.54, 4], [.74, 3], [.9, -6], [1, -1]])
  p.move('mortar', 0, 3.9 + load, 2.4)
  p.turn('mortar', tilt)
  p.move('pestle', 0, 3.9 + load, 2.4 + 8.4 * sin(rad(tilt)))
  p.turn('pestle', tilt - 4, 0, 22 + stops(u, [[0, -4], [.2, 3], [.55, -5], [.78, -2], [.92, 6], [1, -4]]))
  const stream = v => stops(wrapped(v), [[0, -14], [.1, 8], [.28, 46], [.5, 26], [.72, -6], [.88, -34], [1, -14]])
  for (const i of [0, 1]) flop(p, i, stream, u, .05, 6 * wave(u, .1))
  p.turn('tail', 16 * wave(u, .2))
  for (const s of sides) {
   touch(p, s, side_of_bowl(s))
   const z = u < HOP.off ? .9 + 4.1 * u / HOP.off : u >= HOP.on ? -4 + 4.9 * (u - HOP.on) / (1 - HOP.on)
    : stops(u, [[.2, 5], [.32, 8.5], [.62, -5], [.76, -4]])
   plant(p, legBones(s), {
    x: s * .8, z, y: stops(u, [[.2, 0], [.3, 1.2], [.52, 4.6], [.6, 4.1], [.76, 0]]),
    toe: stops(u, [[.07, 0], [.2, -34], [.34, -52], [.62, 10], [.72, 8], [.8, 0]])
   })
  }
 },
 // Two taps, a long reach for the moon and one heavy strike, then a paw across the brow.
 pound(p, u) {
  const t = 3 * u, squash = accent(t, .58, .05, .2) * .5 + accent(t, .94, .05, .2) * .5 + accent(t, 1.76, .06, .34)
  const lift = stops(t, [[.2, 0], [.44, 2.8], [.5, 2.8], [.58, -.4], [.7, .3], [.8, 3], [.86, 3], [.94, -.4], [1.08, 0], [1.4, 5.3], [1.64, 5.6], [1.74, -1.1], [1.84, -1.1], [1.94, .5], [2.06, -.2], [2.16, 0]])
  const rise = stops(t, [[0, 0], [.2, -.8], [.44, 1], [.58, -.3], [.8, 1.1], [.94, -.3], [1.12, -1.6], [1.42, 4.4], [1.64, 4.7], [1.75, -1.6], [1.98, -1.4], [2.3, .3], [2.8, 0]])
  const high = hold(t, 1.12, 1.42, 1.64, 1.74), low = hold(t, 1.66, 1.75, 1.95, 2.2), moon = hold(t, 2.05, 2.25, 2.62, 2.94)
  p.move('body', 0, rise, .8 * high - .6 * low)
  p.turn('body', 3 * high - 4 * low)
  p.turn('chest', 11 * high - 9 * low - 3 * squash * (1 - low) + 5 * moon)
  p.turn('head', 13 * high - 4 * low - 4 * squash * (1 - low) + 9 * moon, 8 * moon, -5 * moon)
  p.move('pestle', 0, lift, -1.2 * high)
  p.turn('pestle', -9 * high - 3 * moon)
  const spring = wobble(t, 1.8, 2.4, 3.4), pull = hold(t, 1.14, 1.26, 1.28, 1.36)
  p.grow('dough', 1 + .1 * squash - .05 * spring - .08 * pull, 1 - .45 * squash + .3 * spring + .5 * pull)
  p.move('mortar', 0, .5 * accent(t, 1.8, .05, .12))
  const swing = v => 20 * (accent(v, .44, .22, .1) + accent(v, .8, .16, .1)) * .4 - 14 * accent(v, .62, .06, .2) - 14 * accent(v, .98, .06, .2)
   + 34 * hold(v, 1.12, 1.32, 1.36, 1.6) - 46 * accent(v, 1.84, .1, .34) - 16 * wobble(v, 2.1, 1.6, 3) + 6 * hold(v, 2.2, 2.4, 2.6, 2.9)
  for (const i of [0, 1]) flop(p, i, swing, t, .05 + .02 * i, 10 * accent(t, 1.84, .1, .4))
  p.turn('tail', 14 * accent(t, 1.8, .08, .3))
  p.move('nose', 0, .35 * twitch(t, [2.36], 1))
  blink(p, eyes, t, [1.78], .12)
  for (const name of eyes) if (t > 2) p.grow(name, 1, 1 - .9 * hold(t, 2.12, 2.22, 2.52, 2.62), 1)
  const wipe = hold(t, 1.98, 2.2, 2.56, 2.86), across = ramp(t, 2.2, 2.5)
  touch(p, 1, grip(1))
  touch(p, -1, grip(-1), ['head', [-5.6 + 3 * across, 23.9 - 3 * (across - .5) ** 2, -9.2 - .5 * across]], wipe)
  feet(p)
 },
 hit(p, u) {
  const k = accent(u, .2, .2, .8), late = accent(u, .38, .24, .6)
  p.move('body', .8 * k, -.6 * k, 1.4 * k)
  p.turn('body', 6 * k, 0, -5 * k)
  p.turn('chest', 5 * k, 9 * k, -3 * k)
  p.turn('head', -13 * k + 5 * late, 10 * k, 9 * k)
  p.turn('pestle', 5 * k, 0, -7 * k)
  flop(p, 0, v => -34 * accent(v, .24, .22, .3) + 20 * accent(v, .6, .2, .4), u, .06, 10 * k)
  flop(p, 1, v => -30 * accent(v, .3, .22, .3) + 16 * accent(v, .66, .2, .34), u, .06, 14 * k)
  blink(p, eyes, u, [.24], .22)
  for (const s of sides) touch(p, s, grip(s))
  feet(p)
 },
 // The pestle slips away, the hare sways after it and curls up on its side around the mortar.
 death(p, u) {
  const t = 2.6 * u, sway = stops(t, [[0, 0], [.14, -5], [.55, -9], [.95, 7]]), fall = drop(t, .95, 1.5), bump = accent(t, 1.6, .1, .16)
  const curl = ramp(t, 1.3, 1.95)
  p.move('body', stops(t, [[0, 0], [.55, 1.2], [.95, 0]]) - 1.5 * fall, stops(t, [[0, 0], [.14, -.8], [.55, -.4], [.95, -.7]]) * (1 - fall) , 2 * ramp(t, .5, 1.3))
  p.turn('body', stops(t, [[0, 0], [.14, 5], [.6, -4], [.95, -2]]) * (1 - fall), 0, sway * (1 - fall) + 84 * fall - 4 * bump)
  p.turn('chest', -16 * curl, 0, 5 * ramp(t, .9, 1.2) + 5 * fall)
  p.turn('head', stops(t, [[0, 0], [.14, -12], [.55, 6], [1, -8]]) * (1 - curl) - 24 * curl, 0, stops(t, [[0, 0], [.55, -8], [.95, 10], [1.5, 2]]))
  // The jolt throws the pestle up out of the bowl. It turns over the rim, drops and rolls to a stop.
  p.turn('pestle', 0, 0, -stops(t, [[.18, 0], [.46, 40]]) - 50 * drop(t, .46, .8))
  p.move('pestle', 4 * ramp(t, .16, .46) + 7.4 * ramp(t, .4, .9), 6 * ramp(t, .06, .32) - 12.4 * drop(t, .44, .8) + accent(t, .9, .1, .12))
  for (const [i, s] of sides.entries()) {
   touch(p, s, grip(s), ['chest', [s * 5.5, 16, -12.2]], ramp(t, .12, .3))
   relax(p, {['arm_' + side(s)]: [30, 0, 0], ['fore_' + side(s)]: [-20, 0, 0], ['hand_' + side(s)]: [-30, 0, 0]}, ramp(t, .9, 1.5))
   plant(p, legBones(s), {x: s * .8 * ramp(t, .1, .5)})
   relax(p, {['leg_' + side(s)]: [14, 0, s * -4], ['shin_' + side(s)]: [-12, 0, 0], ['foot_' + side(s)]: [-24, 0, 0]}, ramp(t, .9, 1.4))
   flop(p, i, v => stops(v, [[0, 0], [.2, -26], [.6, 8], [1, -10], [1.5, 26], [1.8 + .16 * i, 40], [2.2 + .16 * i, 52]]), t, .07, 0)
   p.turn('ear_' + side(s), 0, 0, (s < 0 ? -9 : 14) * ramp(t, 1.62 + .16 * i, 2.1 + .16 * i))
  }
  settle(p)
  p.move('body', 0, .7 * bump)
  const shut = Math.max(accent(t, .16, .1, .24), ramp(t, 1.45, 1.7))
  for (const name of eyes) p.grow(name, 1, 1 - .9 * shut, 1)
 }
}
