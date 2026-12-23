import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, hold, bounce, ring, embers, hit, death, smoke} from '../curves.mjs'
import {biped, walk, stand, place, level, paced} from '../gait.mjs'
import {ramps, noise, pick, rim, metal, rivet, molten} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {abs, max, min, round, hypot, sin, cos, acos, atan2, PI} = Math
const {iron, slate, steel, red, ivory, copper, wood, lava} = ramps

export const styles = {
 // Boiler plate: the big iron faces are bolted together from courses with a dark seam between them.
 titanHull(f) {
  const {x, y, W, H, side} = f
  const count = round(W / 13)
  if (side === 5 || count < 2 || H < 8) return metal(iron, 2, f)
  for (let i = 1; i < count; i++) {
   const seam = round(i * W / count)
   if (x === seam) return iron[0]
   if (x === seam - 1 && y > 0) return iron[3]
   if (abs(x - seam + .5) === 2.5 && (y === 2 || y === H - 3)) return steel[1]
  }
  return metal(iron, 2, f)
 },
 // The bed of the furnace: white low in the middle, dull red and soot toward the top.
 titanFire(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return metal(iron, 1, f)
  const across = 1 - abs(x + .5 - W / 2) / (W / 2), low = (y + .5) / H
  const heat = 6.6 * low * (.5 + .5 * across) - .4 + (noise(x, y, f, 3) - .5) * 2.2
  return heat < .1 ? pick(iron, 1 + noise(x, y, f, 9)) : pick(lava, heat)
 },
 titanFlame: f => f.side > 3 ? molten(f, 2) : pick(lava, 1.2 + 4.4 * (f.y + .5) / f.H + (noise(f.x, f.y, f, f.side) - .5) * 1.6),
 // Chimney lip. The option names the face that looks into the flue: soot at the edge, heat further down.
 titanLip(f, inner) {
  if (f.side === inner) return f.y === 0 ? iron[1] : molten(f, .2 + 1.1 * f.y)
  return metal(iron, 2, f)
 },
 titanFlue: f => f.side !== 4 ? metal(iron, 1, f) : rim(f) === 0 ? lava[0] : molten(f, 1.4 + 1.3 * rim(f)),
 titanEye(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return iron[(x + y) % 2]
  return pick(lava, 6.7 - .5 * abs(x + .5 - W / 2) - .9 * abs(y + .5 - H * .6))
 },
 // The recess behind the eyes: black, with a dull red shine right under them.
 titanVisor: f => f.side !== 1 ? metal(iron, 1, f) : iron[noise(f.x, f.y, f, 7) > .7 ? 1 : 0],
 // Folded neck: slate rings with dark gaps, running from the chest to the head.
 titanNeck(f) {
  const along = f.side === 0 || f.side === 2 ? f.x : f.side > 3 ? f.y : 1
  return along % 3 === 2 ? iron[0] : metal(slate, along % 3 ? 2 : 3, {...f, y: max(1, f.y)})
 },
 // Secondary castings stay slate, so that the hammer and the furnace frame are the brightest parts.
 titanCast: f => rivet(f, steel[3], iron[0]) ?? metal(slate, 2, f),
 // Corner castings carry one large bolt per face. Four small rivets would turn into a checker pattern here.
 titanBolt(f) {
  const dx = f.x - (f.W - 3) / 2, dy = f.y - (f.H - 3) / 2
  return f.side === 5 || min(dx, dy) < 0 || max(dx, dy) > 2 ? metal(steel, 3, f) : steel[[4, 4, 2, 4, 5, 1, 2, 1, 0][3 * dy + dx]]
 },
 // Toes and thumbs: slate with a worn steel cap over the last three units. The option names the face of the tip.
 titanToe(f, tip = 1) {
  const {x, y, W, H, side} = f, depth = side === tip ? 0 : tip === 5 ? side === 4 ? 9 : H - 1 - y : [W - 1 - x, 0, x, 9, H - 1 - y, y][side]
  return depth < 3 ? metal(steel, side === tip ? 3 : 2, f) : depth === 3 ? iron[0] : metal(slate, 2, f)
 },
 // Fingers run along the longer side of the face, with a steel knuckle at the start and a dark joint in the middle.
 titanFinger(f) {
  const {x, y, W, H, side} = f, [at, length] = W > H ? [x, W] : [y, H]
  if (side === 4 && W < H) return steel[y === H - 1 ? 4 : 3]
  if (side > 3 || side === 0 || side === 2) return metal(slate, 2, f)
  return at < 2 ? steel[(W > H ? y : x) === 0 ? 4 : 2] : at === round(length * .55) ? iron[0] : metal(slate, 3, f)
 },
 titanSnout(f) {
  const {x, y, W, H, side} = f
  const column = abs(x + .5 - W / 2)
  if (side === 1 && column > 1 && column < 5 && y > 1 && y < H - 2) return y === H - 3 && column > 2 && column < 4 ? lava[1] : iron[0]
  return metal(steel, 2, f)
 },
 // Hammer face: worn bright in the middle, dark on the lower and right bevel.
 titanFace(f) {
  const {x, y, W, H, side} = f
  if (side !== 1 && side !== 3) return metal(steel, 3, f)
  const edge = rim(f)
  if (edge === 0) return steel[x === 0 || y === 0 ? 4 : 1]
  const worn = 4.4 - hypot(x + .5 - W / 2, y + .5 - H / 2) * .22
  return pick(steel, worn + (noise(x, y, f, 5) - .5) * 1.4)
 },
 titanCore(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3 || side === 5) return metal(iron, 2, f)
  const dx = min(x, W - 1 - x), dy = min(y, H - 1 - y)
  if (dx < 2 || dy < 2) return rivet(f, steel[4], iron[0]) ?? metal(slate, 2, f)
  if (dx === 2 || dy === 2) return iron[(x + y) % 2]
  return molten(f, 5.4 - hypot(x + .5 - W / 2, y + .5 - H / 2) * .7)
 },
 // Sliding rod under a chimney: bright bands that show when the stack pumps.
 titanPiston: f => f.side > 3 ? metal(slate, 2, f) : steel[f.y % 2 ? 1 : f.x % 4 === 1 ? 5 : 3],
 titanHaft: f => f.side > 3 ? metal(iron, 2, f) : f.x === 0 ? iron[1] : f.x === f.W - 1 ? iron[2] : metal(iron, 3, f),
 titanWrap: f => f.side < 4 && (f.x + f.y) % 4 === 0 ? wood[0] : f.side < 4 && (f.x + f.y) % 4 === 1 ? wood[4] : pick(wood, 2 + (noise(f.x, f.y, f, f.side) > .6 ? 1 : 0)),
 titanDoor(f) {
  const {x, y, W, H, side} = f
  if (side !== 3) return metal(steel, 2, f)
  const dx = min(x, W - 1 - x), dy = min(y, H - 1 - y)
  if (dx < 3 || dy < 3) return rivet(f, steel[5], steel[0]) ?? metal(steel, 2, f)
  if (dx === 3 || dy === 3) return iron[(x + y) % 2]
  return (y - 3) % 3 === 0 ? iron[1] : molten(f, 3.4 - abs(x + .5 - W / 2) * .35)
 },
 titanGauge(f) {
  const {x, y, side} = f
  if (side !== 3) return metal(steel, 3, f)
  if (rim(f) === 0) return steel[x === 0 || y === 0 ? 5 : 2]
  return x === 2 && y < 3 || x === 3 && y === 1 ? red[2] : ivory[y === f.H - 2 ? 3 : 4]
 }
}

export function model(creature) {
 const {bone, box, drum} = creature('furnace_titan', {
  story: 'The foundry built a furnace that could carry its own hammer. It still works the night shift and shakes the coal loose with every step.',
  role: 'Boss', health: 500, collision: {width: 3.6, height: 5}, yaw: .5, pitch: .2
 })
 bone('heart', 0, 31, 3, null)
 box('iron', 0, 30.5, 3, 24, 9, 15)
 box('guard', 0, 29, -6.5, 14, 8, 3)
 box('titanHull', 0, 43.5, 1, 38, 18, 18)
 box('titanHull', 0, 43.5, 1, 30, 18, 26)
 box('titanFire', 0, 43, -12.5, 20, 11, 1)
 box('steel', 0, 50.5, -14.5, 20, 4, 5)
 box('steel', 0, 36, -15, 20, 3, 6)
 for (const s of sides) {
  box('steel', s * 12, 43, -14.5, 4, 11, 5)
  for (const y of [50, 36.5]) box('titanBolt', s * 13, y, -15, 7, 7, 7)
  box('guard', s * 19.5, 43.5, 1, 2, 13, 14)
 }
 for (const x of [-5, 0, 5]) box('iron', x, 43, -15, 2, 11, 2)
 for (const y of [39, 47]) box('slate', -9.5, y, 15, 5, 3, 4)
 bone('fire', 0, 37.5, -13.5)
 for (const [x, h] of [[-6, 5], [1, 7], [7, 4]]) box('titanFlame', x, 37.5 + h / 2, -13.5, 6, h, 1)
 bone('door', -9, 43, 14.5)
 box('titanDoor', 0, 43, 15, 18, 14, 2)
 box('slate', 7.5, 43, 17, 2, 7, 2)

 bone('chest', 0, 53, 3)
 box('iron', 0, 52.5, 2, 28, 8, 18)
 box('titanHull', 0, 61.5, 2, 44, 14, 20)
 box('iron', 0, 70, 5, 36, 4, 15)
 for (const s of sides) box('guard', s * 16.5, 62, -9.5, 11, 11, 4)
 for (const [h, d] of [[10, 7], [7, 10]]) box('copper', 0, 61.5, 16, 28, h, d)
 for (const s of sides) {
  box('steel', s * 9, 61.5, 16, 3, 11, 11)
  box('titanPiston', s * 14, 73, 7, 9, 8, 9)
 }
 box('titanGauge', 0, 61.5, 21.5, 5, 5, 1)

 for (const s of sides) {
  const x = s * 14, z = 7
  bone('stack_' + side(s), x, 70, z, 'chest')
  drum('iron', x, 73, z, 15, 4, 3)
  box('vent', x, 80, z, 12, 11, 12)
  box('copper', x, 84.5, z, 14, 2, 14)
  for (const e of sides) {
   box('titanLip:' + (e > 0 ? 1 : 3), x, 88.5, z + e * 6, 15, 6, 3)
   box('titanLip:' + (e > 0 ? 0 : 2), x + e * 6, 88.5, z, 3, 6, 9)
  }
  box('titanFlue', x, 86, z, 9, 1, 9)
  for (let i = 0; i < 3; i++) {
   bone('smoke_' + side(s) + '_' + i, x, 94, z, 'stack_' + side(s))
   box('smoke', x, 94, z, 7 - i, 6 - i, 7 - i)
  }
 }

 bone('head', 0, 63, -9, 'chest')
 box('titanNeck', 0, 63.5, -10, 13, 9, 11)
 box('iron', 0, 63, -22, 20, 15, 13)
 box('titanVisor', 0, 64.5, -28.5, 19, 8, 2)
 box('red', 0, 72, -21.5, 22, 4, 16)
 box('red', 0, 75, -20.5, 16, 3, 12)
 box('slate', 0, 75, -21, 4, 5, 15)
 box('slate', 0, 63, -30.5, 4, 5, 8)
 box('slate', 0, 58, -31.5, 12, 8, 9)
 box('titanSnout', 0, 58.5, -37, 14, 9, 3)
 for (const s of sides) {
  box('titanEye', s * 5.8, 64, -29.5, 7, 5, 2)
  box('red', s * 6, 70, -29, 13, 4, 7, {roll: s * 12})
  box('iron', s * 6, 67.8, -31.6, 13, 2, 3, {roll: s * 12})
  box('slate', s * 11, 62.5, -21.5, 3, 11, 9)
 }
 bone('jaw', 0, 55, -20, 'head')
 box('slate', 0, 51.5, -28, 13, 4, 14)
 box('titanCast', 0, 51, -35, 10, 4, 2)
 for (const s of sides) {
  box('ivory', s * 8.5, 53, -32, 4, 4, 4)
  box('ivory', s * 10.2, 57, -32.6, 3, 6, 3, {roll: -s * 16})
  box('ivory', s * 11.3, 61, -33, 2, 4, 2, {roll: s * 6})
 }

 for (const s of sides) {
  bone('arm_' + side(s), s * 24, 62, 1, 'chest')
  box('slate', s * 27.5, 61.5, 1, 9, 10, 10)
  box('iron', s * 30, 53.5, 1, 11, 12, 12)
  box('slate', s * 31, 42, 1, 11, 9, 8)
  box('titanCast', s * 31, 42, 1, 14, 5, 5)
  bone('pad_' + side(s), s * 24, 62, 1, 'arm_' + side(s))
  box('guard', s * 31.5, 68, 1, 19, 9, 20, {roll: -s * 14})
  box('red', s * 30, 73, 1, 13, 2, 14, {roll: -s * 14, pivot: [s * 31, 68, 1]})
  box('slate', s * 31.6, 63.4, 1, 20, 2, 21, {roll: -s * 14})
  box('red', s * 38.5, 59, 1, 5, 9, 17, {roll: -s * 8})
 }

 bone('forearm_left', 31, 42, 1, 'arm_left')
 box('iron', 32.5, 35, 0, 12, 12, 11)
 box('hazard', 34.5, 27, -1, 18, 12, 18)
 box('red', 34.5, 33, -1, 20, 2, 20)
 box('iron', 34.5, 20.5, -1, 10, 3, 10)
 bone('hand_left', 34.5, 20, -1, 'forearm_left')
 box('slate', 34.5, 19, -.5, 7, 6, 7)
 box('slate', 34.5, 14, 0, 17, 8, 13)
 for (let i = 0; i < 4; i++) box('titanFinger', 35 + (i - 1.5) * 4.3, 9.5, -7.5, 4, 10, 6)
 box('slate', 35, 6.5, 0, 15, 5, 9)
 box('titanToe:5', 24.5, 9.5, -5.5, 5, 9, 5, {roll: 12, pitch: 10})

 bone('forearm_right', -31, 42, 1, 'arm_right')
 box('iron', -31, 42, -6.5, 12, 10, 13)
 box('hazard', -31, 42, -15.5, 17, 16, 11)
 box('red', -31, 42, -10.5, 19, 18, 2)
 box('iron', -31, 42, -21.5, 9, 8, 2)
 bone('hand_right', -31, 42, -26, 'forearm_right')
 box('slate', -31, 42, -26, 5, 4, 6)
 box('slate', -32, 42, -30.5, 13, 11, 4)
 box('slate', -37.5, 42, -34, 4, 12, 7)
 for (let i = 0; i < 4; i++) box('titanFinger', -31, 42 + (i - 1.5) * 3.6, -38, 13, 3, 4)
 box('titanToe', -25.5, 46, -33.5, 4, 5, 10, {pitch: -14})
 bone('hammer', -31, 42, -33.5, 'hand_right')
 box('titanHaft', -31, 44, -33.5, 5, 62, 5)
 box('titanWrap', -31, 40, -33.5, 6, 26, 6)
 box('titanBolt', -31, 14.5, -33.5, 9, 5, 9)
 box('steel', -31, 61, -33.5, 8, 3, 8)
 box('titanCore', -31, 71, -33.5, 14, 14, 12)
 for (const e of sides) {
  box('plate', -31, 71, -33.5 + e * 7.5, 17, 17, 3)
  box('slate', -31, 71, -33.5 + e * 11, 15, 15, 5)
  box('titanFace', -31, 71, -33.5 + e * 15, 18, 18, 4)
  box('titanFace', -31, 71, -33.5 + e * 17.5, 14, 14, 1)
 }
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, -31, 71, -51, 'hammer')
  box(i % 2 ? 'gold' : 'lava', -31, 71, -51, 4 - i, 4 - i, 4 - i)
 }

 for (const s of sides) {
  bone('leg_' + side(s), s * 14, 31, 3)
  box('slate', s * 15.5, 29, 3, 11, 6, 8)
  box('iron', s * 15.5, 25, 1, 13, 8, 13, {pitch: 8})
  // The kneecap follows the thigh, so a deep bend opens under it.
  box('titanCast', s * 15.5, 19, -8, 11, 7, 4)
  bone('shin_' + side(s), s * 15.5, 17, -2, 'leg_' + side(s))
  box('slate', s * 15.5, 17, -2, 9, 7, 7)
  box('slate', s * 15.5, 13, -1.5, 11, 6, 9)
  box('guard', s * 15.5, 13.5, -5.5, 15, 4, 4)
  box('slate', s * 16, 7, 0, 6, 9, 5)
  bone('foot_' + side(s), s * 16, 6, 0, 'shin_' + side(s))
  box('iron', s * 16, 5.5, 0, 9, 4, 7)
  box('slate', s * 16, 3.5, -1.5, 13, 3, 16)
  box('iron', s * 16, 1, -1.5, 16, 2, 18)
  for (let i = -1; i < 2; i++) box('titanToe', s * 16 + i * 5, 2.5, -11.5, 4, 5, 7)
 }
}

const legs = biped()
const gait = {reach: 17.4, duty: .64, lift: 5, peel: 15, curl: 8, toe: 7}

// Rows of [time, ...values]: a curve through every row without overshoot, at rest wherever a value turns around.
const slope = (a, b, c, i) => {
 const h = b[0] - a[0], k = c[0] - b[0], d = (b[i] - a[i]) / h, e = (c[i] - b[i]) / k
 return d * e > 0 ? 3 * (h + k) / ((2 * k + h) / d + (k + 2 * h) / e) : 0
}
function keyed(t, rows) {
 const k = max(0, min(rows.length - 2, rows.findLastIndex(row => row[0] <= t)))
 const [a, b] = [rows[k], rows[k + 1]], h = b[0] - a[0], x = max(0, min(1, (t - a[0]) / h)), y = 1 - x
 return a.slice(1).map((v, i) => {
  const from = k ? slope(rows[k - 1], a, b, i + 1) : 0, to = rows[k + 2] ? slope(a, b, rows[k + 2], i + 1) : 0
  return y * y * (1 + 2 * x) * v + x * y * y * h * from + x * x * (3 - 2 * x) * b[i + 1] - x * x * y * h * to
 })
}
// Two-link arms. The hand goes to a height and a depth in the world and keeps its own angles there, so the hammer can
// rest on the floor while the body moves. Unlike the leg solver this one also reaches overhead.
const add = (a, b, k = 1) => a.map((v, i) => v + k * b[i]), rad = PI / 180
const turned = (y, z, angle) => [y * cos(angle * rad) - z * sin(angle * rad), y * sin(angle * rad) + z * cos(angle * rad)]
function spin([x, y, z], [a, b, c]) {
 [y, z] = turned(y, z, -a);
 [x, z] = [x * cos(b * rad) + z * sin(b * rad), z * cos(b * rad) - x * sin(b * rad)];
 [x, y] = turned(x, y, -c)
 return [x, y, z]
}
function unspin([x, y, z], [a, b, c]) {
 [x, y] = turned(x, y, c);
 [x, z] = [x * cos(b * rad) - z * sin(b * rad), z * cos(b * rad) + x * sin(b * rad)];
 [y, z] = turned(y, z, a)
 return [x, y, z]
}
const still = {position: [0, 0, 0], rotation: [0, 0, 0]}
const chainOf = (p, name) => name ? [p.bones.find(b => b.name === name)].flatMap(b => [b, ...chainOf(p, b.parent)]) : []
const outward = (p, name, v) => chainOf(p, name).reduce((at, {name: n, pivot}) => {
 const {position, rotation} = p.pose[n] ?? still
 return add(add(spin(add(at, pivot, -1), rotation), pivot), position)
}, v)
const inward = (p, name, v) => chainOf(p, name).reverse().reduce((at, {name: n, pivot}) => {
 const {position, rotation} = p.pose[n] ?? still
 return add(unspin(add(add(at, pivot, -1), position, -1), rotation), pivot)
}, v)
// Corners that can touch the floor, relative to the wrist: hammer butt and faces, knuckles and palm.
const grips = {
 right: [[-30, -12], [-30, -3], [20, -25.5], [38, -25.5], [20, 10.5], [38, 10.5]],
 left: [[-16.8, -4], [-16.8, 5.5], [-16.3, -9.5], [-6.3, -9.5], [-10.8, 7.5]]
}
// Height of the wrist over the floor when the hand or its hammer rests there at this pitch.
const resting = (name, pitch) => -min(...grips[name].map(([y, z]) => turned(y, z, pitch)[0]))
const heading = ([, y, z]) => {
 const v = atan2(-z, -y)
 return v < -PI / 2 ? v + 2 * PI : v
}
function reach(p, name, [y, z, pitch], {roll = 0, yaw = 0, tilt = 0} = {}) {
 const [arm, forearm, hand] = ['arm_', 'forearm_', 'hand_'].map(part => part + name)
 const [a, b, c] = [arm, forearm, hand].map(n => p.bones.find(bone => bone.name === n).pivot)
 const upper = add(b, a, -1), lower = add(c, b, -1), m = hypot(upper[1], upper[2]), n = hypot(lower[1], lower[2])
 const goal = [c[0], max(y, resting(name, pitch)), z]
 let aim = goal
 p.turn(arm)
 p.turn(forearm)
 for (let i = 0; i < 4; i++) {
  const local = unspin(add(inward(p, 'chest', aim), a, -1), [0, 0, -roll])
  const far = min(m + n - .3, hypot(local[1], local[2])), fold = acos(max(-1, min(1, (far * far - m * m - n * n) / (2 * m * n))))
  const lift = heading(local) - atan2(n * sin(fold), m + n * cos(fold))
  p.pose[arm].rotation = [-(lift - heading(upper)) / rad, 0, -roll]
  p.pose[forearm].rotation = [-(fold - heading(lower) + heading(upper)) / rad, 0, 0]
  const miss = add(goal, outward(p, hand, c), -1)
  aim = [aim[0] - miss[0], aim[1] + miss[1], aim[2] + miss[2]]
 }
 level(p, hand, pitch, yaw, tilt)
}
// Folds a planted leg toward fixed joint angles, for knees that give way.
function fold(p, name, k, angles) {
 ['leg_', 'shin_', 'foot_'].forEach((part, i) => {
  const joint = p.pose[part + name]
  joint.rotation = joint.rotation.map((v, axis) => v + k * ((axis ? 0 : -angles[i]) - v))
  joint.position = joint.position.map(v => v * (1 - k))
 })
}
// The pose every clip starts from: knees bent, weight forward, the left fist low and wide.
function stance(p) {
 p.move('heart', 0, -2.5)
 p.turn('heart', -3)
 p.turn('chest', -4)
 p.turn('head', 5)
 p.turn('arm_left', -7, 0, 6)
 p.turn('forearm_left', 27)
 p.turn('hand_left', -6)
 p.turn('arm_right', -4, 0, -3)
 p.turn('forearm_right', 5)
 p.turn('hand_right', 4, 0, 3)
}
// The shoulder plates hang on the arms but follow only half of a small swing, so they clear the chest and the stacks.
function plates(p, swing) {
 for (const s of sides) {
  const [pitch, , roll] = p.pose['arm_' + side(s)].rotation
  p.turn('pad_' + side(s), .5 * max(-30, min(40, pitch)), 0, .5 * roll + s * swing)
  p.move('pad_' + side(s), s * .1 * abs(roll), .06 * abs(roll))
 }
}
// Flames lick up from the grate and swell with the draught.
function burn(p, u, cycles, draught = 1) {
 p.grow('fire', 1, max(.72, draught * (1 + .13 * wave(u, 0, cycles) + .07 * wave(u, .3, 2 * cycles + 1))), 1)
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 2, loop: true, extra: paced(2, gait)},
  {key: 'slam', length: 2.6, trigger: true}, {key: 'roar', length: 2.4, trigger: true},
  {key: 'stoke', length: 2.4, gesture: true}, hit, death(3.4)
 ],
 idle(p, u) {
  const air = breath(u), late = breath(u - .06), sway = wave(u, .02)
  const [look, dip] = keyed(u, [[0, 0, 0], [.05, 0, 0], [.18, 17, 1], [.4, 17, 0], [.56, -13, -3], [.8, -13, -1], [.95, 0, 0], [1, 0, 0]])
  const snort = hold(u, .6, .64, .67, .74)
  stance(p)
  p.move('heart', 1.5 * sway, .5 * air - .5)
  p.turn('heart', 0, 1.5 * sway, -.7 * sway)
  p.turn('chest', 2.4 * air - 1, .1 * look, .5 * sway)
  p.move('chest', 0, .7 * air)
  p.turn('head', dip - 1.6 * air - 5 * snort, look)
  p.turn('jaw', -3 * late - 7 * snort)
  p.turn('arm_left', -2 * late, 0, 1.6 * late)
  p.turn('forearm_left', 3 * late)
  p.turn('hand_left', 5 * breath(u - .2))
  p.turn('arm_right', -1.6 * late, 0, -1.2 * late)
  p.turn('forearm_right', 2 * breath(u - .1))
  p.turn('hand_right', -2.4 * breath(u - .16), 0, .8 * sway)
  for (const s of sides) {
   p.move('stack_' + side(s), 0, .9 * breath(u - (s > 0 ? .05 : .12)))
  }
  plates(p, -2 * late)
  burn(p, u, 7, .9 + .3 * air)
  smoke(p, u, 2)
  stand(p, legs)
 },
 walk(p, u) {
  // Each half of the clip is one step. `v` runs from the landing of one foot to the landing of the other.
  const t = 2 * u, beat = u * 2 % 1, jolt = (at, hz, fade) => ring(beat, at, hz, fade) + ring(beat + 1, at, hz, fade)
  const over = wave(u, .08), swing = wave(u, -.25), thud = jolt(0, 1.7, 5)
  stance(p)
  p.move('heart', 2.6 * over, .5 - .9 * wave(2 * u, .1) - 2.2 * thud)
  p.turn('heart', -1 - .8 * thud, 5 * swing, -2.4 * over)
  p.turn('chest', -2.2 * jolt(.03, 1.7, 5), -9 * swing, 1.2 * over)
  p.turn('head', 2.4 * jolt(.05, 1.8, 4), 3.6 * swing, 1 * over)
  p.turn('jaw', -3 * max(0, jolt(.06, 2, 5)))
  p.turn('arm_left', -13 * wave(u, -.22), 0, 1.5 - 1.5 * over)
  p.turn('forearm_left', 6 - 8 * wave(u, -.16))
  p.turn('hand_left', 5 * wave(u, -.1))
  p.turn('arm_right', 6 * wave(u, -.2), 0, -1.5 * over)
  p.turn('forearm_right', 3 + 3 * wave(u, -.13) - 3 * jolt(.03, 1.8, 5))
  p.turn('hand_right', -3 - 4 * jolt(.05, 1.8, 4), 0, 1.5 * over)
  for (const s of sides) {
   p.move('stack_' + side(s), 0, .5 + 1.3 * jolt(s > 0 ? .02 : .05, 3, 6))
   p.turn('stack_' + side(s), 1.6 * jolt(.04, 2.4, 5), 0, 1.2 * over)
  }
  plates(p, 3 * jolt(.04, 2.4, 5))
  p.turn('door', 0, -2.5 * max(0, jolt(.03, 3, 6)))
  burn(p, u, 5, 1.05)
  smoke(p, u, 1, 1, 14)
  walk(p, u, legs, gait)
 },
 slam(p, u) {
  const t = 2.6 * u, struck = t - 1.35, shock = (at, hz, fade) => ring(struck, at, hz, fade)
  const [dy, dz, pitch, yaw, bend, twist, gaze] = keyed(t, [
   [0, 0, 0, 0, 0, 0, 0, -2], [.32, -2, -1, -3, -3, -4, -3, -8], [.95, 1.2, 3, 6, 8, 9, 9, 3], [1.12, 1.4, 3.4, 7, 9, 10, 10, 4],
   [1.35, -2.4, -2.6, -17, -5, -6, -7, -10], [1.45, -3.4, -3, -20, -6, -7, -8, -20], [1.6, -2.2, -2.6, -16, -5, -5, -7, -9],
   [1.76, -2.8, -2.6, -17, -5, -6, -7, -10], [2, -2.6, -2.2, -13, -4, -5, -5, -7], [2.6, 0, 0, 0, 0, 0, 0, -2]
  ])
  const wind = hold(t, .3, .95, 1.12, 1.35), blow = hold(t, 1.12, 1.36, 1.7, 2.5)
  stance(p)
  p.move('heart', 0, dy, dz)
  p.turn('heart', pitch, yaw)
  p.turn('chest', bend, twist)
  level(p, 'head', gaze + 5 * shock(0, 3, 6), .3 * (yaw + twist))
  p.turn('jaw', -16 * hold(t, 1.08, 1.3, 1.5, 1.9) - 4 * wind)
  p.turn('arm_left', 26 * wind - 34 * blow, 0, 6 * wind + 14 * blow)
  p.turn('forearm_left', 22 * wind + 14 * blow)
  p.turn('hand_left', 6 * wind - 8 * blow)
  reach(p, 'right', keyed(t, [
   [0, 37.2, -24.3, -1.7], [.32, 33, -28, -12], [.7, 63, -33, 30], [.98, 90, -13, 84], [1.12, 92, -9, 91], [1.2, 87, -26, 50],
   [1.28, 60, -52, -25], [1.35, 25.5, -57, -82], [1.45, 25.5, -57, -83], [1.56, 31, -54, -77], [1.68, 25.5, -55, -85],
   [1.86, 26, -54, -84], [2.2, 34, -41, -46], [2.6, 37.2, -24.3, -1.7]
  ]), {roll: -3 - 4 * wind})
  for (const s of sides) {
   p.move('stack_' + side(s), 0, .4 + 2.6 * max(-.3, shock(.03, 2.6, 5)))
   p.turn('stack_' + side(s), 3 * shock(.02, 2.4, 5))
  }
  plates(p, 4 * shock(.03, 2.6, 6))
  p.turn('door', 0, -9 * max(0, shock(.03, 2.6, 5)))
  burn(p, u, 6, 1 + .35 * blow)
  smoke(p, u, 2, 1 + .5 * blow, 16 + 8 * blow)
  embers.forEach((name, i) => {
   const age = (struck + .05) / (.3 + .08 * i)
   p.move(name, 9 * (i - 1) * max(0, age), 0, 12 * max(0, age))
   p.grow(name, age > 0 && age < 1 ? 1.5 * (1 - age) : 0)
  })
  stand(p, legs)
 },
 roar(p, u) {
  const t = 2.4 * u
  const [dy, dz, pitch, bend, gaze] = keyed(t, [
   [0, 0, 0, 0, 0, -2], [.55, 1.4, 2.5, 4, 8, -13], [.7, 1.5, 2.8, 4.5, 9, -14], [.95, -3, -4, -7, -9, 13], [1.1, -2.4, -3.6, -6, -8, 11],
   [1.7, -2.6, -3.6, -6, -8, 9], [2.4, 0, 0, 0, 0, -2]
  ])
  const air = hold(t, 0, .55, .7, .92), call = hold(t, .7, .95, 1.65, 2.2), shake = call * wave(u, 0, 12)
  stance(p)
  p.move('heart', 0, dy, dz)
  p.turn('heart', pitch, .5 * shake)
  p.turn('chest', bend, -.8 * shake)
  level(p, 'head', gaze + 1.2 * call * wave(u, .3, 12), 1.8 * shake)
  p.turn('jaw', -26 * call - 2 * call * wave(u, .1, 12))
  p.turn('arm_left', -8 * air - 16 * call, 0, 2 * air + 13 * call)
  p.turn('forearm_left', 10 * air + 20 * call)
  p.turn('hand_left', -8 * call)
  p.turn('arm_right', -4 * air + 4 * call, 0, -2 * air - 12 * call)
  p.turn('forearm_right', 4 * air + 6 * call)
  p.turn('hand_right', -3 * call, 0, 7 * call)
  for (const s of sides) {
   p.move('stack_' + side(s), 0, 1.2 * air + call * (1.6 + 1.1 * wave(u, s * .25, 12)))
   p.turn('stack_' + side(s), 0, 0, s * (1 + wave(u, .4, 12)) * call)
  }
  plates(p, -3 * call + 1.5 * shake)
  p.turn('door', 0, -5 * call * lift(u, 0, 12))
  burn(p, u, 9, 1 - .3 * air + .55 * call)
  smoke(p, u, 4, 1 - .4 * air + .7 * call, 16 + 14 * call)
  stand(p, legs)
 },
 stoke(p, u) {
  // The left fist beats the floor four times. One stack rises with each beat, the other between the beats.
  const t = 2.4 * u, beats = [.5, 1, 1.5, 2], k = hold(t, .05, .45, 2, 2.4), pulse = 2 * t
  const thud = beats.reduce((sum, at) => sum + ring(t, at - .04, 1.9, 7), 0)
  const up = k * lift(pulse)
  const fist = [[0, 20.1, -3.5, 7], [.28, 30, -16, 42], ...beats.flatMap((at, i) => [
   [at, 17, -15, 10], [at + .05, 17, -15, 10], i < 3 ? [at + .3, 28, -17, 42] : [2.4, 20.1, -3.5, 7]
  ])]
  stance(p)
  p.move('heart', 1.4 * k, -1.2 * k - 1.6 * thud, -.8 * k)
  p.turn('heart', -2 * k - 1.2 * thud, -3 * k, -1.6 * k)
  p.turn('chest', -5 * k + 2.4 * k * lift(pulse, .55) - 2.6 * thud, -4 * k, -2.5 * k)
  p.turn('head', 5 * k - 3.4 * thud, 7 * k, 2 * k)
  p.turn('jaw', -10 * k * lift(pulse, .1))
  p.turn('arm_right', -3 * k, 0, -2 * k)
  p.turn('forearm_right', 5 * k - 3 * thud)
  p.turn('hand_right', -2 * thud, 0, 3 * k)
  reach(p, 'left', keyed(t, fist), {roll: 6, tilt: 5.7})
  for (const s of sides) {
   p.move('stack_' + side(s), 0, 4.6 * k * lift(pulse, s > 0 ? 0 : .5) ** 1.4)
  }
  plates(p, 3 * thud)
  p.turn('door', 0, -4 * k * lift(pulse, .1))
  burn(p, u, 5, 1 + .45 * up)
  smoke(p, u, 4, 1 + .4 * k, 18 + 6 * k)
  stand(p, legs)
 },
 hit(p, u) {
  const t = .4 * u
  const [k] = keyed(t, [[0, 0], [.05, .75], [.1, 1], [.23, .12], [.31, -.12], [.4, 0]])
  const [late] = keyed(t, [[0, 0], [.05, .3], [.13, 1], [.27, .1], [.34, -.14], [.4, 0]])
  stance(p)
  p.move('heart', 0, -.8 * k, 1.6 * k)
  p.turn('heart', 2.4 * k, -2.5 * k)
  p.turn('chest', 3 * k, -3 * k)
  p.turn('head', 3 * late, 8 * late, -3 * late)
  p.turn('jaw', -9 * late)
  p.turn('arm_left', 7 * late, 0, 5 * late)
  p.turn('forearm_left', 6 * late)
  p.turn('arm_right', 3 * late, 0, -3 * late)
  p.turn('forearm_right', -3 * late)
  for (const s of sides) {
   p.move('stack_' + side(s), 0, 1.4 * late)
   p.turn('stack_' + side(s), 2.5 * late)
  }
  plates(p, -4 * late)
  p.turn('door', 0, -6 * late)
  burn(p, u, 1, 1 + .3 * k)
  smoke(p, u, 1)
  stand(p, legs)
 },
 death(p, u) {
  // It staggers back, the left knee gives way, the hammer catches the weight, then both knees fold and the mass sinks forward.
  const t = 3.4 * u, caught = ring(t, 1.02, 2.4, 5), crash = ring(t, 2.36, 2.6, 5), dead = smooth((t - 1.6) / .9)
  const [dx, dz, pitch, yaw, roll, bend, gaze, look] = keyed(t, [
   [0, 0, 0, 0, 0, 0, 0, -2, 0], [.24, -1, 3, 5, -3, 3, 4, 6, -6], [.55, 0, 3, 2, 0, 0, 0, -4, 3], [1.02, 1.5, 5, -5, 3, -4, -9, -14, 7],
   [1.2, 1.5, 5, -3.5, 3, -3.5, -7.5, -9, 6], [1.7, 1.2, 4, -6, 2, -3.5, -9, -13, 1], [2.36, 0, 2, -54, 3, 0, 4, -33, -6],
   [2.52, 0, 2, -51.5, 3, 0, 4, -30, -7], [2.7, 0, 2, -54, 3, 0, 4, -33, -8], [3.4, 0, 2, -54, 3, 0, 4, -33, -8]
  ])
  const tremble = hold(t, 1.15, 1.3, 1.55, 1.85) * wave(t, 0, 5)
  const [kneel, sink] = keyed(t, [[0, 0, 0], [.5, 0, 0], [.8, .55, 0], [1.02, 1, 0], [1.62, 1, 0], [2.05, 1, .6], [2.34, 1, 1], [3.4, 1, 1]])
  stance(p)
  p.move('heart', dx, -1.5 * hold(t, 0, .24, .3, .6) - .5 * kneel, dz)
  p.turn('heart', pitch, yaw + .5 * tremble, roll)
  p.turn('chest', bend + .5 * tremble)
  level(p, 'head', gaze + 5 * caught + 1.5 * tremble, look)
  p.turn('jaw', -9 * hold(t, .05, .2, .6, 1) - 6 * smooth((t - 1.2) / .5))
  stand(p, legs)
  // The left foot slips back onto its toes while the knee sinks to the floor.
  for (const leg of legs) if (leg.s > 0) place(p, leg.chain, {bend: leg.bend, z: 39 * (1 - max(0, 1 - kneel) ** 2), pitch: -108 * (1 - max(0, 1 - kneel) ** 1.2)})
  fold(p, 'left', sink, [10, -56, -32])
  fold(p, 'right', sink, [10, -56, -32])
  p.land(1, /heart|chest|head|jaw|leg|shin|foot/)
  const [gap, depth, lean] = keyed(t, [
   [0, 6.8, -24.3, -1.7], [.3, 12, -25, 4], [.75, 8, -31, -2], [1.02, 0, -33, -7], [1.7, 0, -34, -10], [2.05, 0, -48, -40],
   [2.36, 0, -63.5, -73], [3.4, 0, -63.5, -73]
  ])
  reach(p, 'right', [gap + resting('right', lean), depth, lean], {roll: -4, yaw: 8 * smooth((t - 1.8) / .5)})
  reach(p, 'left', keyed(t, [
   [0, 20.1, -3.5, 7], [.28, 25, -14, 24], [.65, 27, -18, 30], [1.02, 17, -13, 12], [1.2, 18, -13, 14], [1.7, 17, -14, 12], [2.05, 14, -34, 42],
   [2.36, 10, -47, 65], [2.5, 12, -48, 69], [2.65, 10, -48, 65], [3.4, 10, -48, 65]
  ]), {roll: 8, tilt: 5})
  for (const s of sides) {
   p.move('stack_' + side(s), 0, 1.4 * max(0, caught) + 2 * max(0, crash))
   p.turn('stack_' + side(s), 2 * caught + 3 * crash - 2 * dead, 0, -s * 2 * dead)
  }
  plates(p, 4 * caught + 5 * crash)
  p.turn('door', 0, -7 * max(0, crash))
  burn(p, u, 9, max(.12, 1 - .55 * smooth(t / 1.5) - .5 * dead))
  smoke(p, u, 3, 1 - smooth((t - .6) / 1.4))
 }
}
