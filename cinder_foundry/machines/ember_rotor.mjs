import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, recoil, bounce, hold, puffs, embers, hit, death} from '../curves.mjs'
import {ramps, noise, rim, metal} from '../brushes.mjs'

const {sin, cos, asin, atan2, min, max, PI} = Math
const {iron, slate} = ramps
const rad = PI / 180

// Rotor blades in the order front, left, rear, right: outward direction and the azimuth each one
// reaches after a positive rotor turn. `hinge` is the flapping pin, just outside the hub edge.
const blades = [
 {name: 'blade_0', x: 0, z: -1, at: 0}, {name: 'blade_1', x: 1, z: 0, at: 270},
 {name: 'blade_2', x: 0, z: 1, at: 180}, {name: 'blade_3', x: -1, z: 0, at: 90}
]
const hinge = 6.25, plane = 36.9, reach = 26
// Corners that can touch the floor: the feet, the pipe clamps on the back and the engine nozzles.
const heel = [0, 8, 7.25]
const corners = [
 ...sides.flatMap(s => sides.map(e => [s * 7.25, 8, e * 7.25])),
 ...[-8.5, -5.5].flatMap(x => [15, 25].map(y => [x, y, 9.74])),
 ...sides.flatMap(s => [17, 23].map(y => [s * 14, y, 8.25]))
]

export function model(creature) {
 const {bone, box} = creature('ember_rotor', {
  story: 'A flying stove inspects the chimneys. It hums when a flue is clear and drops sparks when one is blocked.',
  role: 'Creature', health: 20, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 20, 0, null)
 box('iron', 0, 20, 0, 15, 13, 14)
 box('window', 0, 20, -8, 16, 15, 3)
 box('guard', 0, 20, 7.8, 12, 10, 2)
 box('iron', 0, 12.5, 0, 10, 3, 10)
 box('plate', 0, 10.5, 0, 6, 2, 6)
 box('grate', 0, 9.25, 0, 5, 1, 5)
 box('iron', 0, 27.5, 0, 10, 3, 10)
 box('lava', 0, 29.25, 0, 4, 3, 4)
 box('steel', 0, 32.5, 0, 3, 5, 3)
 for (const s of sides) {
  box('steel', s * 8, 20, 1, 2, 5, 5)
  for (const e of sides) {
   box('slate', s * 5.5, 11.25, e * 5.5, 2, 5, 2)
   box('steel', s * 5.75, 8.5, e * 5.75, 3, 1, 3)
  }
 }
 // Feed pipe from the belly tank up the rear corner to the burner under the mast
 box('copper', -7, 20, 8, 2, 17, 2)
 for (const y of [12.5, 27.5]) {
  box('copper', -7, y, 5, 2, 2, 5)
  box('copper', -5.75, y, 3, 4, 2, 2)
 }
 for (const y of [15.5, 24.5]) box('steel', -7, y, 8, 3, 1, 3)
 for (const s of sides) {
  bone('engine_' + side(s), s * 7.5, 20, 1)
  box('guard', s * 11.5, 20, 1, 6, 9, 10)
  box('iron', s * 15.1, 20, 1, 2, 6, 7)
  box('plate', s * 16.9, 20, 1, 2, 4, 5)
  box('copper', s * 17.5, 20, 1, 2, 2, 2)
  box('ivory', s * 11.5, 25, 1, 3, 2, 6)
  box('rotor_intake', s * 11.5, 20, -4.25, 4, 7, 2)
  box('grate', s * 11.5, 20, 6.75, 5, 6, 3)
 }
 bone('swash', 0, 31.5, 0)
 box('plate', 0, 31.5, 0, 8, 1, 8)
 bone('rotor', 0, 36, 0)
 box('slate', 0, 35.5, 0, 9, 2, 9)
 box('steel', 0, 36.25, 0, 12, 2, 4)
 box('steel', 0, 36.25, 0, 4, 2, 12)
 box('guard', 0, 38.5, 0, 6, 3, 6)
 for (const s of sides) for (const e of sides) box('copper', s * 2.75, 33.25, e * 2.75, 1, 4, 1)
 for (const {name, x, z} of blades) {
  const bar = (paint, r, y, long, h, wide) => box(paint, x * r, y, z * r, x ? long : wide, h, x ? wide : long)
  bone(name, x * hinge, plane, z * hinge, 'rotor')
  bar('copper', hinge, plane, 2, 2, 6)
  bar('red', 10, plane, 8, 1, 5)
  bar('blade', 20, plane, 12, 1, 5)
 }
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 8, 0)
  box('lava', 0, 8, 0, 4 - i, 4 - i, 4 - i)
 }
}

export const styles = {
 // Engine intake: a slate lip around dark louvres, kept quiet beside the window.
 rotor_intake(f) {
  const {x, y, side} = f
  if (side !== 1) return metal(slate, 3, f)
  if (rim(f) === 0) return metal(slate, 4, f)
  return iron[y % 2 ? 0 : noise(x, y, f) > .5 ? 3 : 2]
 }
}

// Pose curve through [u, value, ease] keys. Every key is reached at rest unless its ease says otherwise:
// 'in' arrives at full speed, 'out' starts at full speed.
const eases = {in: t => t * t, out: t => 1 - (1 - t) ** 2, line: t => t}
function track(u, keys) {
 if (u <= keys[0][0]) return keys[0][1]
 for (let i = 1; i < keys.length; i++) {
  const [a, from] = keys[i - 1], [b, to, ease] = keys[i]
  if (u <= b) return from + (to - from) * (eases[ease] ?? smooth)((u - a) / (b - a))
 }
 return keys.at(-1)[1]
}

// Spin the rotor and flap the blades. All blades cone up by `cone` degrees; `front` and `left` tilt the
// whole disc, so each blade rises and dips once per turn the way a hinged rotor does.
function disc(p, spin, cone, front = 0, left = 0) {
 p.turn('rotor', 0, spin)
 p.move('swash', 0, max(-.5, min(.5, (cone - 5) * .05)))
 p.turn('swash', front * .8, 0, left * .8)
 for (const {name, at} of blades) {
  const a = (spin + at) * rad
  flap(p, name, cone + front * cos(a) - left * sin(a))
 }
}
function flap(p, name, angle) {
 const {x, z} = blades.find(b => b.name === name)
 p.turn(name, -z * angle, 0, x * angle)
}

// Stand the heart at yaw, then roll and pitch it in its own frame. The rear feet stay at `at` on the floor
// plan while the lowest corner is held `air` over the floor. Returns the height of any point of the hull.
function perch(p, yaw, roll, pitch, air, at) {
 const [a, b, c] = [pitch * rad, yaw * rad, roll * rad]
 const [sa, ca, sb, cb, sc, cc] = [sin(a), cos(a), sin(b), cos(b), sin(c), cos(c)]
 const m = [
  [cb * cc, -cb * sc * ca + sb * sa, cb * sc * sa + sb * ca],
  [sc, cc * ca, -cc * sa],
  [-sb * cc, sb * sc * ca + cb * sa, -sb * sc * sa + cb * ca]
 ]
 const from = (i, [x, y, z]) => m[i][0] * x + m[i][1] * (y - 20) + m[i][2] * z
 const rise = air - min(...corners.map(v => from(1, v)))
 p.turn('heart', atan2(m[2][1], m[2][2]) / rad, -asin(m[2][0]) / rad, atan2(m[1][0], m[0][0]) / rad)
 p.move('heart', sb * (heel[2] + at) - from(0, heel), rise - 20, cb * (heel[2] + at) - from(2, heel))
 return v => from(1, v) + rise
}
// Lowest point of a blade tip, to let the floor push the blade up about its pin.
function tip(over, name, spin, angle) {
 const {x, z} = blades.find(b => b.name === name)
 const [s, c] = [sin(spin * rad), cos(spin * rad)], [dx, dz] = [x * c + z * s, z * c - x * s]
 const [up, out] = [sin(angle * rad), cos(angle * rad)]
 return min(...sides.flatMap(e => sides.map(t => {
  const r = hinge + (reach - hinge) * out - t * .5 * up
  return over([dx * r - dz * e * 2.5, plane + (reach - hinge) * up + t * .5 * out, dz * r + dx * e * 2.5])
 })))
}

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'flare', length: 2.4, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 4 * wave(u, .1), 2 * wave(u, .35))
  // The engines hold their line and correct a moment after the hull has leaned.
  for (const s of sides) p.turn('engine_' + side(s), -4 * wave(u, .32) + s * 3 * wave(u, .47))
  disc(p, 1080 * u, 5 - 1.5 * wave(u, .06))
  puffs(p, embers, u, {cycles: 2, strength: 1, travel: [0, -11, 1]})
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u))
  p.turn('heart', -16 + wave(u, .2), 0, 3 * wave(u))
  for (const s of sides) p.turn('engine_' + side(s), 12 + s * 3 * wave(u, .15))
  disc(p, 720 * u, 10 - wave(u, .06), -4)
  puffs(p, embers, u, {cycles: 2, strength: 1, travel: [0, -8, 9]})
 },
 flare(p, u) {
  const burn = hold(u, .16, .3, .66, .84)
  p.move('heart', 0, track(u, [[0, 0], [.13, -3.2], [.17, -3.2], [.4, 7.6], [.64, 8], [.85, -1.4], [.93, .5], [1, 0]]))
  p.turn('heart',
   track(u, [[0, 0], [.13, -6], [.28, 5], [.42, 0], [.7, 0], [.8, 5], [.91, -2], [1, 0]]),
   360 * smooth((u - .2) / .64), -5 * hold(u, .24, .42, .6, .82))
  for (const s of sides) {
   const late = u - (s > 0 ? 0 : .012)
   p.turn('engine_' + side(s), track(late, [[0, 0], [.11, -18], [.25, 97], [.3, 90], [.68, 90], [.86, -7], [.94, 3], [.985, 0]]))
  }
  disc(p, 1296 * u + 144 * smooth((u - .1) / .7),
   track(u, [[0, 5], [.12, -1], [.18, 0], [.31, 17], [.46, 12], [.64, 11], [.73, 5], [.86, 15], [.94, 3], [1, 5]]))
  puffs(p, embers, u, {cycles: 4, strength: 1 + 1.1 * burn, travel: [0, -11 - 4 * burn, 0]})
 },
 hit(p, u) {
  const k = recoil(u) - .18 * bounce(u, .78, .2), late = recoil(max(0, u - .13)) - .2 * bounce(u, .86, .13)
  p.move('heart', 0, -1.6 * k, 3 * k)
  p.turn('heart', 13 * k, 0, 17 * k)
  for (const s of sides) p.turn('engine_' + side(s), -24 * late)
  // The spinning disc stays level while the hull is knocked away under it.
  disc(p, 180 * u, 5, -8 * recoil(u), -10 * recoil(u))
  puffs(p, embers, u, {cycles: 1, strength: 1, travel: [0, -11, 1]})
 },
 death(p, u) {
  const t = min(2 * u, 1.5), spin = 540 * (t - t * t / 3)
  const air = track(u, [[0, 8], [.08, 8.9], [.36, 0, 'in'], [.43, 2, 'out'], [.5, 0, 'in']])
  // The bounce throws the hull onto its rear feet. It hangs at the balance point, then falls on its back.
  const pitch = track(u, [[0, 0], [.09, 5], [.22, -7], [.33, 6], [.36, 4], [.5, 15, 'line'], [.6, 29, 'out'],
   [.76, 90, 'in'], [.81, 84, 'out'], [.86, 90, 'in'], [.89, 88.6, 'out'], [.92, 90, 'in']])
  const roll = track(u, [[0, 0], [.1, 4], [.24, -3], [.36, 0], [.6, 0], [.76, -4.4]])
  const over = perch(p, 48 * smooth(u / .5), roll, pitch, air, -12 * smooth(u / .56))
  for (const s of sides) p.turn('engine_' + side(s), track(u - (s > 0 ? 0 : .015), [[0, 0], [.12, 22], [.2, 15], [.36, 15], [.4, 30], [.5, 12], [.74, 0], [.78, 8], [.84, 0]]))
  // Rotor drag eats the speed evenly. The blades lag behind the falling mast: the lower pair swings up until
  // the floor folds it along the mast, the upper pair drops over the dead window.
  const cone = track(u, [[0, 5], [.07, -3], [.2, 11], [.3, 13], [.35, 17], [.41, -16], [.47, -6], [.54, -12]])
  p.turn('rotor', 0, spin)
  for (const {name, at} of blades) {
   const upper = at === 0 || at === 270
   let angle = cone
   if (upper) angle -= 44.5 * track(u - (at ? .015 : 0), [[.63, 0], [.83, 1, 'in'], [.87, .84, 'out'], [.91, 1, 'in']])
   else angle += 60 * track(u, [[.62, 0], [.76, 1, 'in'], [.84, .8]])
   while (tip(over, name, spin, angle) < 0 && angle < 120) angle += .5
   flap(p, name, angle)
  }
  puffs(p, embers, u, {cycles: 4, strength: 1 - smooth(u / .3), travel: [0, -9, 0]})
 }
}
