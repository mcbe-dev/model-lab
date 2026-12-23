import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, drop, recoil, hit, death} from '../curves.mjs'
import {ramps, noise, metal, pick} from '../brushes.mjs'
import {exhaust} from './parts.mjs'

const {sin, cos, asin, atan2, hypot, min, max, PI} = Math
const {iron, steel, red, ivory} = ramps

// Rest height of the hip pins and the ankle pins, and the distance of each leg from the middle.
const hip = 21, ankle = 3.5, lane = 5, sole = 3.5

export const styles = {
 // Ground piston rod: one bright line down the middle of every face, darker toward the edge.
 stilt_rod(f) {
  const {x, y, W, side} = f
  if (side > 3) return metal(steel, 2, f)
  const tone = x === 0 ? 3 : x === W - 1 ? 1 : 5
  return pick(steel, tone - (noise(x, y, f, side) < .2 ? 1 : 0))
 },
 // Pressure gauge: steel rim, ivory dial, dark ticks and a red end of the scale.
 stilt_gauge(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return metal(steel, 2, f)
  const dx = x - (W - 1) / 2, dy = y - (H - 1) / 2, r = hypot(dx, dy)
  if (r > 3.7) return iron[1]
  if (r > 2.7) return steel[dy < 0 ? 5 : 3]
  if (dy === 2 && dx === 0) return iron[2]
  if (r > 1.9 && dy <= 0) return dx < 0 ? red[4] : iron[3]
  return ivory[dy < 1 ? 5 : 4]
 }
}

export function model(creature) {
 const {bone, box} = creature('stilt_boiler', {
  story: 'A boiler that walks the gantry on two long pistons. It blows its whistle at the start of every shift and nobody has found the valve to stop it.',
  role: 'Creature', health: 30, collision: {width: 1, height: 2.9}, yaw: .6, pitch: .2
 })
 // A closed octagon: four crossed bars, each as thick as the side of the octagon.
 const octagon = (paint, y, size, h, k) => { for (const yaw of [0, 45, 90, 135]) box(paint, 0, y, 0, size, h, k, {yaw}) }

 bone('heart', 0, hip, 0, null)
 box('slate', 0, 25.5, 0, 18, 3, 8)
 box('stripes', 0, 25.5, -4.4, 14, 2, 1)
 box('iron', 0, 21.5, 0, 2, 5, 5)
 box('steel', 0, hip, 0, 20, 2, 2)
 for (const s of sides) {
  box('plate', s * 9, 22, 0, 1, 5, 6)
  box('steel', s * 10, hip, 0, 1, 4, 4)
 }
 octagon('guard', 33, 14, 12, 6)
 octagon('steel', 39.5, 16, 2, 7)
 box('window', 0, 33, -6.5, 11, 11, 4)
 box('guard', 0, 41.5, 1.5, 8, 2, 8)
 box('copper', 0, 44, 1.5, 4, 3, 4)
 box('flue', 0, 46, 1.5, 5, 2, 5)
 // Back: a hot grate under a hood, and two pipes that feed the hip pins from the steam dome.
 box('vent', 0, 32.5, 7.2, 7, 8, 1)
 box('steel', 0, 37, 7.5, 9, 1, 2)
 for (const s of sides) {
  const at = r => [s * r * Math.SQRT1_2, r * Math.SQRT1_2], yaw = s * 45
  const pipe = (paint, r, y, w, h, d) => box(paint, at(r)[0], y, at(r)[1], w, h, d, {yaw})
  pipe('copper', 9, 33.5, 2, 14, 2)
  pipe('copper', 7, 41.4, 2, 2, 6)
  pipe('copper', 7, 25.6, 2, 2, 6)
  pipe('iron', 8.5, 33.5, 3, 1, 3)
 }
 // Left side: the gauge. Right side: a ladder to the roof.
 box('stilt_gauge', 7.5, 34, 0, 1, 7, 7)
 for (const s of sides) box('steel', -7.5, 33, s * 2.5, 1, 11, 1)
 for (let i = 0; i < 4; i++) box('steel', -7.8, 29.5 + 2.5 * i, 0, 1, 1, 4)
 // Roof: safety valve on the right, steam whistle on the left.
 box('copper', -5, 41.5, -3.5, 2, 2, 2)
 box('red', -5, 43, -3.5, 3, 1, 3)
 box('copper', 5, 41.5, -3.5, 3, 2, 3)
 box('iron', 5, 43, -3.5, 2, 1, 2)
 box('copper', 5, 45, -3.5, 4, 3, 4)
 box('steel', 5, 47, -3.5, 2, 1, 2)
 bone('needle', 8, 34, 0)
 box('iron', 8, 35, 0, 1, 3, 1)
 bone('lever', 5, 42, -3.5)
 box('iron', 9, 42, -3.5, 7, 1, 1)
 bone('cord', 12, 42, -3.5, 'lever')
 box('wrap', 12, 38.5, -3.5, 1, 8, 1)
 box('ivory', 12, 33, -3.5, 2, 3, 2)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 47.5, 1.5)
  box('smoke', 0, 47.5, 1.5, 4 - i, 4 - i, 4 - i)
 }
 for (let i = 0; i < 3; i++) {
  bone('steam_whistle_' + i, 5, 44.5, -3.5)
  box('steam', 5, 44.5, -3.5, 3 - i, 3 - i, 3 - i)
 }
 for (const s of sides) {
  const x = s * lane
  bone('leg_' + side(s), x, hip, 0)
  box('iron', x, 17, 0, 6, 12, 4)
  box('iron', x, 17, 0, 4, 12, 6)
  box('red', x, 11.5, 0, 7, 2, 7)
  box('copper', x, 16.5, -3.4, 1, 8, 1)
  bone('shin_' + side(s), x, ankle, 0, 'leg_' + side(s))
  box('stilt_rod', x, 9.5, 0, 3, 15, 3)
  bone('foot_' + side(s), x, ankle, 0, 'shin_' + side(s))
  box('plate', x, 1, -1, 7, 2, 9)
  box('stripes', x, 1.1, -6, 7, 2, 1)
  for (const e of sides) box('slate', x + e * 2.3, 3.6, 0, 1, 4, 4)
  box('steel', x, ankle, 0, 6, 1, 1)
 }
}

// ---- Legs. A piston leg has no knee: it swings on the hip pin, its rod slides in the cylinder and
// the ankle turns the foot back. Matrices are lists of rows, angles are [pitch, yaw, roll] in degrees.
const deg = 180 / PI
const mul = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]))
const spin = (A, v) => A.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2])
const flip = A => [0, 1, 2].map(i => A.map(r => r[i]))
const plus = (a, b, k = 1) => a.map((v, i) => v + k * b[i])
function matrix([pitch, yaw = 0, roll = 0]) {
 const [a, b, c] = [pitch / deg, yaw / deg, roll / deg]
 return mul([[cos(c), -sin(c), 0], [sin(c), cos(c), 0], [0, 0, 1]],
  mul([[cos(b), 0, sin(b)], [0, 1, 0], [-sin(b), 0, cos(b)]], [[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]))
}
const angles = M => [atan2(M[2][1], M[2][2]), asin(max(-1, min(1, -M[2][0]))), atan2(M[1][0], M[0][0])].map(v => v * deg)

const body = ({x = 0, y = 0, z = 0, pitch = 0, yaw = 0, roll = 0}) => ({at: [x, hip + y, z], turn: matrix([pitch, yaw, roll])})
const foot = (s, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0} = {}) => ({at: [s * lane + x, ankle + y, z], turn: matrix([pitch, yaw])})
// The leg that puts a foot exactly where it is wanted: hip angles, rod travel (+ is shorter) and ankle angles.
function reach(heart, s, {at, turn}) {
 const v = plus(spin(flip(heart.turn), plus(at, heart.at, -1)), [s * lane, 0, 0], -1), length = hypot(...v)
 const leg = [asin(-v[2] / length) * deg, 0, atan2(v[0], -v[1]) * deg]
 return [...leg, hip - ankle - length, ...angles(mul(flip(mul(heart.turn, matrix(leg))), turn))]
}
// The opposite: the body that a given leg carries when its foot is fixed.
function carried(s, leg, {at, turn}) {
 const [a, b, c, slide, ...toe] = leg, swing = matrix([a, b, c])
 const M = mul(turn, flip(mul(swing, matrix(toe))))
 return {turn: M, at: plus(at, spin(M, plus([s * lane, 0, 0], spin(swing, [0, slide - hip + ankle, 0]))), -1)}
}
function setBody(p, {at, turn}) {
 p.turn('heart', ...angles(turn))
 p.move('heart', at[0], at[1] - hip, at[2])
}
function setLeg(p, s, [a, b, c, slide, ...toe]) {
 p.turn('leg_' + side(s), a, b, c)
 p.move('shin_' + side(s), 0, slide)
 p.turn('foot_' + side(s), ...toe)
}
function stand(p, pose, left, right) {
 const heart = body(pose)
 setBody(p, heart)
 setLeg(p, 1, reach(heart, 1, foot(1, left)))
 setLeg(p, -1, reach(heart, -1, foot(-1, right)))
 return heart
}
// The pull cord hangs straight down from the lever tip whatever the body does, plus its own late swing.
// It stops where the handle meets the boiler.
function pull(p, heart, down, pitch = 0, roll = 0) {
 const lever = [0, 0, -21 * down]
 p.turn('lever', ...lever)
 const g = spin(flip(mul(heart.turn, matrix(lever))), [0, -1, 0])
 p.turn('cord', max(-60, min(60, asin(-g[2]) * deg + pitch)), 0, max(-20, min(60, atan2(g[0], -g[1]) * deg + roll)))
}
// Eased path through [time, value] pairs.
function path(t, ...keys) {
 const i = keys.findIndex(([at]) => at > t)
 if (i < 0) return keys.at(-1)[1]
 if (!i) return keys[0][1]
 const [[t0, a], [t1, b]] = [keys[i - 1], keys[i]]
 return a + (b - a) * smooth((t - t0) / (t1 - t0))
}
const steam = (p, strength) => [0, 1, 2].forEach(i => {
 p.grow('steam_whistle_' + i, strength * (1 - .15 * i))
 p.move('steam_whistle_' + i, 0, (3 + 3 * i) * strength)
})

// Walk: a foot is down for 14 of the 24 frames and moves back at one constant speed. In the air it
// leaves and meets the floor at that same speed.
const down = 14 / 24, stride = 7
function step(u) {
 const w = (u % 1 + 1) % 1
 if (w <= down) return {z: stride * (2 * w / down - 1)}
 const t = (w - down) / (1 - down), slope = 2 * stride * (1 - down) / down
 return {
  z: stride * (4 * t ** 3 - 6 * t ** 2 + 1) + slope * (2 * t ** 3 - 3 * t ** 2 + t),
  y: 4.6 * smooth(t / .4) * (1 - smooth((t - .5) / .5)),
  pitch: path(t, [0, 0], [.12, 0], [.4, -10], [.72, 9], [1, 0])
 }
}

// Death. Until `tip` both legs are steered from the body. Then the right foot is the only support: it
// tips over its outer edge and carries the body down with it, so nothing slides.
const tip = .8, crash = 1.25, twist = -12
const limp = [0, 4.8, -18.8, 3.4, 0, 0, 10.7], loose = [24, 0, -8, -1, -18, 0, 6]
const blend = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k)
const stagger = t => ({
 body: body({
  x: path(t, [0, 0], [.25, -1.4], [.34, -1.5], [.62, 4], [.8, 3.2]),
  y: path(t, [0, 0], [.22, -2.2], [.34, -2], [.6, -.4], [.8, -3]),
  pitch: path(t, [0, 0], [.22, -4], [.6, 3], [.8, 0]),
  yaw: path(t, [0, 0], [.25, 5], [.8, twist]),
  roll: path(t, [0, 0], [.22, 14], [.34, 13], [.62, -7], [.85, 8])
 }),
 right: foot(-1, {
  x: path(t, [.36, 0], [.6, 3], [.8, 2.3]), y: path(t, [.36, 0], [.56, 3.2], [.64, 3.2], [.8, 0]),
  yaw: path(t, [.36, 0], [.7, twist])
 })
})

export const motion = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
  {key: 'whistle', length: 2.6, gesture: true}, hit, death(2.2)
 ],
 idle(p, u) {
  const heart = stand(p, {x: 1.5 * wave(u), y: -.5 * breath(2 * u), roll: -3.2 * wave(u, .02), yaw: 2.5 * wave(u, .1)})
  pull(p, heart, 0, 0, 3 * wave(u, .22))
  p.turn('needle', 12 * wave(u, .15) + 5 * wave(u, 0, 3))
  exhaust(p, u, 2, .8)
 },
 walk(p, u) {
  const over = cos(2 * PI * (u - down / 2)), late = u - down / 2 - .12
  const heart = stand(p, {
   x: 2.2 * over, y: .8 * cos(4 * PI * (u - down / 2)) - .7,
   pitch: -3 - 1.5 * cos(4 * PI * (u - .1)), yaw: 5 * cos(2 * PI * u), roll: -5 * over
  }, step(u), step(u + .5))
  pull(p, heart, 0, 5 * cos(4 * PI * late), 7 * cos(2 * PI * late))
  p.turn('needle', 14 * cos(4 * PI * late))
  exhaust(p, u, 1, 1, 12, [0, 9])
 },
 whistle(p, u) {
  const t = 2.6 * u
  const valve = path(t, [.4, 0], [.52, 1], [1.32, 1], [1.44, 0], [1.5, 0], [1.6, 1], [1.72, 1], [1.82, 0], [1.95, 0], [2.05, 1], [2.17, 1], [2.3, 0])
  const heart = stand(p, {
   y: path(t, [0, 0], [.28, -3.6], [.36, -3.8], [.56, 3.4], [.72, 2.8], [1.32, 2.3], [1.5, -.8], [1.62, 1.8], [1.74, 1.5], [1.93, -.8], [2.07, 1.6], [2.19, 1.3], [2.42, -.5], [2.6, 0]),
   pitch: path(t, [0, 0], [.28, -8], [.36, -8], [.58, 8], [1.32, 6], [1.5, -3], [1.63, 3], [1.74, 3], [1.93, -2], [2.08, 3], [2.19, 2], [2.42, -1], [2.6, 0])
  })
  pull(p, heart, valve, path(t, [0, 0], [.3, 7], [.6, -9], [.85, 4], [1.1, 0], [1.5, 6], [1.75, -4], [2, 4], [2.25, -3], [2.6, 0]))
  p.turn('needle', path(t, [0, 0], [.4, 75], [1.4, -55], [1.55, -40], [1.75, -60], [2, -50], [2.2, -70], [2.6, 0]))
  steam(p, valve)
  exhaust(p, u, 3, .7)
 },
 hit(p, u) {
  const k = recoil(u) - .18 * sin(PI * max(0, u - .6) / .4)
  const heart = stand(p, {z: 2.4 * k, y: -2.6 * k, pitch: 12 * k, yaw: -6 * k, roll: 5 * k})
  pull(p, heart, 0, -16 * sin(2 * PI * u) * (1 - u), 0)
  p.turn('needle', 50 * k)
  exhaust(p, u, 1)
 },
 death(p, u) {
  const t = 2.2 * u, held = stagger(min(t, tip))
  let heart = held.body, right = reach(heart, -1, held.right)
  const left = reach(heart, 1, foot(1))
  if (t > tip) {
   const over = 90 * drop((t - tip) / (crash - tip)) - 6.5 * max(0, 1 - ((t - crash - .15) / .15) ** 2)
   const turn = matrix([0, twist]), edge = plus(held.right.at, spin(turn, [-sole, -ankle, 0]))
   const rolled = mul(turn, matrix([0, 0, over]))
   const s = min(1, (t - tip) / .32)
   right = blend(right, limp, 1 - (1 - s) ** 2)
   heart = carried(-1, right, {turn: rolled, at: plus(edge, spin(rolled, [sole, ankle, 0]))})
  }
  setBody(p, heart)
  setLeg(p, -1, right)
  setLeg(p, 1, t > tip ? blend(left, loose, path(t, [tip, 0], [1.2, .5], [1.5, 1.2], [1.8, 1])) : left)
  pull(p, heart, 0, 0, 14 * path(t, [tip, 0], [crash, 1]))
  p.turn('needle', path(t, [0, 0], [.3, 40], [1.2, -95]))
  exhaust(p, u, 2, 1 - smooth(u / .5))
 }
}
