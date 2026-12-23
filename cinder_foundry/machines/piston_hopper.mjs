import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, recoil, hit, death} from '../curves.mjs'
import {ramps, noise, metal, pick, rim, rivet, molten} from '../brushes.mjs'
import {fumes} from './parts.mjs'

const {sin, cos, asin, atan2, hypot, max, min, PI} = Math
const {iron, slate, steel, red, ivory, lava} = ramps

// Heights at rest: the heart pivot, the ball of the ankle, the gland where the rod enters the cylinder and
// the seat that carries the spring. `sole` is the radius of the round pad.
const deck = 23, ankle = 3, gland = 13.25, seat = 5.25, sole = 6

export const styles = {
 // Stove door: a steel frame, a soot line under the lintel and three flames between two bars.
 hopper_door(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return metal(steel, 2, f)
  if (rim(f) === 0) return (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? steel[5] : metal(steel, 3, f)
  if (y === 1 || x === 3 || x === W - 4) return iron[noise(x, y, f) > .5 ? 1 : 0]
  return molten(f, 5.6 - hypot((x + .5 - W / 2) * .8, y + .5 - H * .64) * .75)
 },
 // Hatch under the lid: a steel lip around the fire below.
 hopper_hatch(f) {
  const {x, y, W, H, side} = f
  if (side !== 4 || rim(f) === 0) return metal(steel, side === 4 ? 2 : 1, f)
  return molten(f, 5.4 - hypot(x + .5 - W / 2, y + .5 - H / 2) * .8)
 },
 // Cylinder wall: dark slate with one rivet and its shadow on every facet.
 hopper_tube(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || x !== W >> 1) return metal(slate, 2, f)
  return y === 1 ? steel[5] : y === 2 && H > 3 ? iron[0] : metal(slate, 2, f)
 },
 // Ground rod: one bright line down the middle of every face.
 hopper_rod(f) {
  const {x, y, W, side} = f
  if (side > 3) return metal(steel, 2, f)
  return pick(steel, (x === 0 ? 3 : x === W - 1 ? 1 : 5) - (noise(x, y, f, side) < .2 ? 1 : 0))
 },
 // Pressure bottle: red enamel with one ivory band.
 hopper_bottle(f) {
  const {x, y, side} = f
  if (side < 4 && (y === 2 || y === 3)) return ivory[(y === 2 ? 4 : 3) - (noise(x, y, f, side) < .3 ? 1 : 0)]
  return side < 4 && y === 4 ? red[1] : metal(red, 3, f)
 },
 // Round handle grip: ivory turns between two iron ferrules.
 hopper_grip(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3) return metal(slate, 3, f)
  const along = side > 3 ? y : x, length = side > 3 ? H : W
  if (along === 0 || along === length - 1) return iron[3]
  return pick(ivory, (side === 5 ? 2 : side === 4 ? 4 : 3) + (along % 3 === 2 ? -1 : 0) - (side < 4 && y > 0 ? 1 : 0))
 },
 // Foot pad: a steel plate on a cleated rubber sole, with raised studs on top.
 hopper_pad(f) {
  const {x, y, side} = f
  if (side < 4) return y === 0 ? steel[noise(x, y, f, side) > .5 ? 4 : 3] : iron[x % 2 ? 0 : 3]
  if (side === 5) return iron[x % 2 ? 0 : 2]
  return x % 3 === 1 && y % 2 === 0 ? steel[5] : metal(steel, 1, f)
 },
 // Hatch lid: riveted steel outside, soot and a dull glow on the inside.
 hopper_lid(f) {
  const {x, y, W, H, side} = f
  if (side !== 5) return rivet(f, steel[5], steel[0]) ?? metal(steel, 2, f)
  const r = hypot(x + .5 - W / 2, y + .5 - H / 2)
  return rim(f) === 0 ? steel[1] : r < 1.5 ? lava[1] : r < 2.6 ? lava[0] : iron[noise(x, y, f) > .5 ? 2 : 1]
 }
}

export function model(creature) {
 const {bone, box, drum} = creature('piston_hopper', {
  story: 'A stove that lost its legs and grew one piston. It gets about by hopping and lets off a puff of smoke whenever it lands well.',
  role: 'Creature', health: 24, collision: {width: 1, height: 1.9}, yaw: .62, pitch: .22
 })
 // A closed octagon: four crossed bars, each as thick as the side of the octagon.
 const octagon = (paint, y, size, h, k) => { for (const yaw of [0, 45, 90, 135]) box(paint, 0, y, 0, size, h, k, {yaw}) }

 bone('heart', 0, deck, 0, null)
 box('iron', 0, 23, 0, 13, 11, 12)
 box('hopper_door', 0, 23.5, -6.75, 11, 9, 2)
 box('stripes', 0, 18, -6.4, 13, 2, 1)
 for (const y of [21, 25.5]) box('steel', 6, y, -6.5, 1, 2, 1)
 box('copper', -6, 23, -6.7, 1, 3, 1)
 box('guard', 0, 29, 0, 15, 2, 14)
 for (const s of sides) {
  box('plate', s * 6.9, 23, 0, 1, 9, 9)
  for (const e of sides) box('steel', s * 8.3, 24, e * 2.5, 2, 2, 1)
  box('hopper_grip', s * 9.8, 24, 0, 2, 2, 8)
 }
 // Back: the draught slot between two pressure bottles that feed the cylinder.
 box('vent', 0, 23, 6.3, 5, 8, 1)
 for (const s of sides) {
  drum('hopper_bottle', s * 4.4, 23, 8.2, 4, 8, 1)
  box('copper', s * 4.4, 27.5, 8.2, 2, 1, 2)
  box('copper', s * 4.4, 17.2, 8.2, 2, 4, 2)
  box('copper', s * 3, 15.6, 5.4, 2, 2, 7, {yaw: s * 24})
 }
 box('steel', 0, 21, 8.2, 14, 1, 3)
 // Roof: the hatch on the right, the chimney beside it.
 box('hopper_hatch', -2.75, 30.5, -.5, 7, 1, 7)
 box('iron', -2.75, 30.6, 4.3, 5, 2, 1)
 box('copper', 4.4, 31.5, 2.5, 4, 3, 4)
 box('iron', 4.4, 32.8, 2.5, 5, 1, 5)
 box('flue', 4.4, 34, 2.5, 4, 2, 4)
 // Cylinder under the stove, closed by the gland.
 box('slate', 0, 17, 0, 10, 1, 10)
 octagon('hopper_tube', 15.4, 8, 3, 3)
 drum('copper', 0, gland + .5, 0, 8, 1, 1)
 bone('lid', -2.75, 31.25, 3.5)
 box('hopper_lid', -2.75, 31.6, -.5, 8, 1, 8)
 box('red', -2.75, 32.5, -.5, 5, 1, 5)
 box('ivory', -2.75, 32.7, -3.6, 3, 1, 1)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 4.4, 36.5, 2.5)
  box('smoke', 4.4, 36.5, 2.5, 4 - i, 4 - i, 4 - i)
 }
 // Three separate bursts out of the open hatch: steam, more steam higher up, and a few sparks.
 for (const [name, paint, y] of [['steam_hatch_0', 'steam', 32.5], ['puff_hatch_0', 'steam', 36], ['ember_0', 'lava', 31.5]]) {
  bone(name, -2.75, y, -.5)
  box(paint, -2.75, y, -.5, 3, 3, 3)
 }
 // Three open turns between the gland and the seat, eight bars to a turn, each a little higher than the
 // last. The bone hangs from the gland and only changes its length.
 bone('spring', 0, gland, 0)
 const bars = 24, climb = (gland - seat - 1) / bars
 for (let i = 0; i < bars; i++) {
  const a = i * PI / 4
  box('red', -3 * sin(a), seat + .5 + (i + .5) * climb, -3 * cos(a), 3, 1, 1, {yaw: i % 8 * 45})
 }
 // Rod: it runs up through the cylinder into the stove and ends in the ball of the ankle.
 bone('rod', 0, gland, 0)
 box('hopper_rod', 0, 13.95, 0, 3, 21, 3)
 drum('slate', 0, seat - .5, 0, 7, 1, 1)
 drum('steel', 0, ankle + .25, 0, 4, 2, 1)
 // The round pad is laid in rows, so its top and its sole stay flat.
 bone('foot', 0, ankle, 0, 'rod')
 box('hopper_pad', 0, 1, 0, 12, 2, 6)
 for (const e of sides) {
  box('hopper_pad', 0, 1, e * 4, 10, 2, 2)
  box('hopper_pad', 0, 1, e * 5.5, 6, 2, 1)
 }
 drum('red', 0, 2.5, 0, 6, 1, 1)
}

// ---- The leg. Matrices are lists of rows, angles are [pitch, yaw, roll] in degrees.
const deg = 180 / PI
const mul = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]))
const flip = A => [0, 1, 2].map(i => A.map(r => r[i]))
function matrix([pitch = 0, yaw = 0, roll = 0]) {
 const [a, b, c] = [pitch / deg, yaw / deg, roll / deg]
 return mul([[cos(c), -sin(c), 0], [sin(c), cos(c), 0], [0, 0, 1]],
  mul([[cos(b), 0, sin(b)], [0, 1, 0], [-sin(b), 0, cos(b)]], [[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]))
}
const angles = M => [atan2(M[2][1], M[2][2]), asin(max(-1, min(1, -M[2][0]))), atan2(M[1][0], M[0][0])].map(v => v * deg)

// One number drives the whole leg: `squeeze` pushes the rod into the cylinder and shortens the spring by
// the same amount. Zero is the rest pose, a negative value stretches the leg.
function compress(p, squeeze) {
 p.move('rod', 0, squeeze)
 p.grow('spring', 1, (gland - seat - squeeze) / (gland - seat), 1)
}
// The body turned by `turn` [pitch, yaw, roll] on a leg whose ankle sits at `at`. The foot keeps its own
// angle `toe` in the world, so it stays flat on the floor while the stove leans above it. `around` swings
// the whole machine about the vertical line through the ankle.
function stand(p, {squeeze, turn = [], around = 0, toe = [], at = [0, ankle, 0]}) {
 const R = mul(matrix([0, around]), matrix(turn)), length = deck - ankle - squeeze
 p.turn('heart', ...angles(R))
 p.move('heart', at[0] + R[0][1] * length, at[1] + R[1][1] * length - deck, at[2] + R[2][1] * length)
 p.turn('foot', ...angles(mul(flip(R), matrix(toe))))
 compress(p, squeeze)
}
// Eased path through [time, value] pairs.
function path(t, ...keys) {
 const i = keys.findIndex(([at]) => at > t)
 if (i < 0) return keys.at(-1)[1]
 if (!i) return keys[0][1]
 const [[t0, a], [t1, b]] = [keys[i - 1], keys[i]]
 return a + (b - a) * smooth((t - t0) / (t1 - t0))
}
const load = .9
// Smoke and steam. `t` is in seconds and every burst is a [driver, start, end]; the chimney has three.
const spouts = {hatch: ['steam_hatch_0'], late: ['puff_hatch_0'], sparks: ['ember_0'], stack: fumes}
function blow(p, t, ...bursts) {
 for (const [spout, names] of Object.entries(spouts)) {
  const k = max(0, ...bursts.filter(b => b[0] === spout).map(([, from, to]) => hold(t, from - .05, from, to - .05, to)))
  names.forEach((name, i) => {
   p.grow(name, k * (1 - .15 * i))
   p.move(name, 0, (4 + 4 * i) * k, 2 * i * k)
  })
 }
}

// Hop. The pad is down from `touch` over the loop seam to `leave`. In between the stove flies on a
// parabola, and both spring strokes meet it at its own speed.
const leave = .17, touch = .77, deep = 4.2, thrust = -3, reach = -1.8, height = 9
const swing = [8, -9]
function stride(u) {
 const c = u < leave ? u : u - 1, span = leave + 1 - touch
 const rate = (swing[1] - swing[0]) / span
 if (u <= leave || u >= touch) {
  const squeeze = u <= leave ? deep + (thrust - deep) * (u / leave) ** 1.6 : deep + (reach - deep) * ((1 - u) / (1 - touch)) ** 2.4
  return {w: 0, squeeze, pitch: swing[0] + rate * (c + 1 - touch), y: null}
 }
 const w = (u - leave) / (touch - leave), m = rate * (touch - leave)
 return {
  w,
  squeeze: path(w, [0, thrust], [.38, 1.2], [.6, 1], [1, reach]),
  pitch: swing[1] * (2 * w ** 3 - 3 * w ** 2 + 1) + m * (2 * w ** 3 - 3 * w ** 2 + w) + swing[0] * (3 * w ** 2 - 2 * w ** 3),
  y: deck - thrust + (thrust - reach) * w + 4 * height * w * (1 - w)
 }
}

// Death: where the ankle is while the pad stands on its right edge, `over` degrees from the floor.
const tipped = over => {
 const a = over / deg
 return [-sole + sole * cos(a) - ankle * sin(a), sole * sin(a) + ankle * cos(a), 0]
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'vent', length: 2.6, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  stand(p, {
   squeeze: load + .9 * wave(u),
   turn: [-1.8 * breath(u) + .8 * wave(u, 0, 2), 2.4 * wave(u, 0), 2.4 * wave(u) + 1.1 * wave(u, 0, 2)]
  })
  p.turn('lid', 7 * hold(u, .22, .3, .34, .46))
  blow(p, 2.4 * u, ['stack', .65, 1.2], ['stack', 1.75, 1.9])
 },
 hop(p, u) {
  const {w, squeeze, pitch, y} = stride(u), a = pitch / deg, length = deck - ankle - squeeze
  stand(p, {
   squeeze, turn: [pitch], toe: [path(w, [0, 0], [.28, -18], [.62, 9], [.8, 7], [1, 0])],
   at: [0, y === null ? ankle : y - length * cos(a), -length * sin(a)]
  })
  p.turn('lid', path(u, [.1, 0], [.3, 7], [.52, 24], [.7, 18], [.84, 0], [.9, 6], [.98, 0]))
  blow(p, .8 * u, ['stack', .65, .79])
 },
 vent(p, u) {
  const t = 2.6 * u
  stand(p, {
   squeeze: path(t, [0, load], [.8, 3.2], [.95, 3.4], [1.05, 3.8], [1.28, -2.4], [1.5, -.6], [1.64, 1.7], [1.82, .1], [1.98, 1.5], [2.25, .6], [2.6, load]),
   turn: [
    path(t, [0, 0], [.8, -5], [.96, -6], [1.2, 7], [1.48, 3], [1.62, -3], [1.82, 1.5], [2, -1], [2.3, 0]), 0,
    path(t, [0, 0], [.42, 2.5], [.9, -2], [1.25, 0])
   ]
  })
  p.turn('lid', path(t, [.5, 0], [.6, 7], [.72, 0], [.98, 0], [1.1, 99], [1.22, 90], [1.36, 93], [1.54, 0], [1.67, 34], [1.82, 0], [1.9, 9], [1.98, 0]))
  blow(p, t, ['stack', .15, .3], ['sparks', 1, 1.2], ['hatch', 1, 1.42], ['late', 1.15, 1.65], ['sparks', 1.65, 1.8], ['stack', 1.6, 2.5])
 },
 hit(p, u) {
  const k = recoil(u) - .2 * sin(PI * max(0, u - .6) / .4)
  stand(p, {squeeze: load + 2.6 * k, turn: [15 * k, -7 * k, 7 * k]})
  p.turn('lid', 30 * hold(u, .1, .35, .4, .8))
  blow(p, .4 * u, ['stack', .15, .3])
 },
 death(p, u) {
  const t = 2 * u, fall = .74, crash = 1.2
  const roll = t < fall ? path(t, [0, 0], [.3, -10], [.4, -10], [fall, 10])
   : 10 + 68 * drop((t - fall) / (crash - fall)) - 6 * max(0, 1 - ((t - crash - .12) / .12) ** 2) - 2.6 * smooth((t - 1.3) / .25)
  // The pad tips over its right rim behind the falling stove and comes to rest flat on that rim.
  const over = t < crash ? max(0, roll - 14) * smooth((t - fall) / .3) : path(t, [crash, 64], [1.38, 95], [1.55, 87], [1.7, 90])
  // The stove lands flat on its handle, rolls over the end of it onto the bottles and rocks once. Its head
  // wanders sideways by as much as it turns. In the last pose the handle, the bottle strap and the rim of
  // the pad all touch the floor.
  const rolled = path(t, [crash + .06, 0], [1.56, -31.3], [1.67, -26.5], [1.8, -31.3])
  stand(p, {
   squeeze: path(t, [0, load], [.26, 2.8], [.38, 2.2], [.62, 3.6], [1.1, 3.6], [1.3, -1.8], [1.48, -.4], [1.68, -1]),
   turn: [path(t, [0, 0], [.35, 3], [.7, -3], [1.1, 0]), rolled, roll], around: -.5 * rolled,
   toe: [0, 0, over], at: tipped(over)
  })
  p.turn('lid', path(t, [crash - .05, 0], [1.34, 40], [1.46, 28], [1.68, 74], [1.88, 62]))
  blow(p, t, ['stack', .15, .3], ['stack', .6, .75], ['stack', crash, crash + .15])
  p.land()
 }
}
