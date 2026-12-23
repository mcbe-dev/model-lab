import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {smooth, drop, hold, wave, recoil, puffs, embers, hit, death} from '../curves.mjs'
import {ramps, noise, metal, rim, molten, pick} from '../brushes.mjs'
import {tire, wheelStyles} from '../wheels.mjs'
import {chimney, exhaust} from './parts.mjs'

const {min, max, sin, cos, PI} = Math
const {iron, steel, ivory, copper, red} = ramps

// Axles sit at y 4.75. The hull is one bone that leans on four coils above them.
const hub = 4.75, axles = [['front', -1.5], ['rear', 11.5]]
const seat = {x: 5.25, y: 5.75, z: 5, length: 3}

export const styles = {
 ...wheelStyles,
 // A flight of the auger: worn steel with ground ivory cutting tips at both ends.
 auger_flight(f) {
  const {x, y, W, side} = f
  if (side === 0 || side === 2) return pick(ivory, 4 - y % 2)
  const edge = min(x, W - 1 - x), n = noise(x, y, f, side + 2)
  if (edge === 0) return pick(ivory, 4 + (n > .5 ? 1 : 0))
  if (edge === 1 && W > 4) return pick(ivory, n > .5 ? 3 : 2)
  return metal(steel, side === 1 ? 3 : 2, f)
 },
 // Coils of a loaded spring with the dark rod between them.
 auger_coil(f) {
  if (f.side > 3) return steel[2]
  return f.y % 2 ? iron[1] : steel[f.x ? 3 : 5]
 },
 // Pressure gauge: copper rim, ivory face and a red sector at the end of the scale.
 auger_dial(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return metal(copper, 2, f)
  if (rim(f) === 0) return copper[(x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? 0 : y === 0 ? 4 : 2]
  const low = y === H - 2, front = side === 0 ? x === W - 2 : x === 1
  if (front && y > 1) return red[4]
  return ivory[low ? 3 : y === 1 ? 5 : 4]
 },
 // Filler neck under the roof hatch: an iron lip around the fire.
 auger_throat: f => f.side === 4 && rim(f) > 0 ? molten(f, 4) : metal(iron, 2, f)
}

export function model(creature) {
 const {bone, box} = creature('auger_buggy', {
  story: 'A boiler on four wheels with a drill on its nose. It bores ore out of the quarry wall and hauls the rubble home in its own exhaust.',
  role: 'Creature', health: 34, collision: {width: 1.1, height: 1.4}, yaw: .74, pitch: .22
 })
 bone('heart', 0, hub, 11.5, null)
 for (const [, z] of axles) box('steel', 0, hub, z, 12, 2, 2)
 box('slate', 0, hub, 11.5, 5, 3, 4)
 box('copper', 0, hub, 4.5, 2, 2, 11)
 for (const [name, z] of axles) for (const s of sides) {
  bone('spring_' + name + '_' + side(s), s * seat.x, seat.y, z)
  box('auger_coil', s * seat.x, seat.y + 1.5, z, 2, 3, 2)
 }

 bone('body', 0, 8, seat.z)
 box('iron', 0, 8.25, 6, 8, 3, 18)
 for (const [, z] of axles) box('slate', 0, 9.75, z, 13, 2, 3)
 // Boiler: iron shell, enamel flanks and roof between two steel straps, fire door in front.
 box('iron', 0, 14.5, 5.5, 11, 10, 13)
 box('guard', 0, 14.5, 5.5, 12, 7, 9)
 box('guard', 0, 20.5, 5.5, 10, 2, 9)
 for (const z of [.5, 10.5]) box('steel', 0, 15, z, 13, 11, 1)
 box('window', 0, 15, -2, 12, 10, 2)
 box('auger_dial', 6.5, 14.5, 5.5, 1, 6, 6)
 box('plate', -6.5, 14.5, 5.5, 1, 5, 6)
 box('auger_throat', 2.5, 22, 3.5, 4, 1, 4)
 // Drive housing with a warning plate, fed by two steam elbows from the firebox.
 box('bolted', 0, 8, -4.5, 8, 8, 3)
 box('stripes', 0, 8, -6.5, 10, 8, 1)
 for (const s of sides) {
  box('copper', s * 2.5, 12.5, -4, 2, 2, 2)
 }
 // Rubble bin over the rear axle.
 box('grate', 0, 16.5, 12.25, 9, 5, 1)
 box('iron', 0, 10, 14.5, 10, 4, 5)
 box('stripes', 0, 10.5, 17, 11, 4, 1)
 box('slate', -2.3, 12.4, 14.4, 4, 3, 4, {yaw: 24, roll: 12})
 box('iron', 2.4, 12.2, 15, 3, 3, 3, {yaw: -30, pitch: 14})
 box('gold', 1.1, 13.1, 13.6, 2, 2, 2, {yaw: 20, roll: -20})
 for (const s of sides) for (const [name, z] of axles) for (const e of [-1, 0, 1]) {
  const long = e * z > 0 || name === 'front' && e < 0 ? 5 : 4
  const a = e * PI / 4, reach = e ? (6 - long) / 2 : 0
  box('red', s * 8.25, hub + 6.5 * cos(a) + reach * sin(a) * e, z + 6.5 * sin(a) - reach * cos(a) * e, 4, 1, e ? long : 6, {pitch: e * 45})
 }
 box('slate', -2.5, 22, 7.5, 5, 1, 5)
 chimney(bone, box, -2.5, 24, 7.5, 'body')

 bone('lid', 2.5, 22.5, 6, 'body')
 box('steel', 2.5, 23, 3.5, 5, 1, 5)
 box('copper', 2.5, 24, 3.5, 2, 1, 2)
 bone('needle', 7.25, 13.5, 5.5, 'body')
 box('iron', 7.25, 14.5, 5.5, 1, 3, 1, {pitch: -50, pivot: [7.25, 13.5, 5.5]})

 // The auger: a bolted chuck, a stepped core and nine bars that turn 30 degrees per unit.
 bone('drill', 0, 8, -7, 'body')
 for (const roll of [0, 45]) box('plate', 0, 8, -8, 6, 6, 2, {roll})
 box('iron', 0, 8, -10, 4, 4, 2, {roll: 15})
 box('iron', 0, 8, -12.5, 3, 3, 3, {roll: 45})
 box('iron', 0, 8, -15, 2, 2, 2, {roll: 15})
 for (let i = 0; i < 9; i++) box('auger_flight', 0, 8, -9.5 - i, 9 - i, i < 3 ? 3 : i < 7 ? 2 : 1, 1, {roll: 30 * i})
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 8, -18)
  box('lava', 0, 8, -18, 3 - i, 3 - i, 3 - i)
 }
 for (const s of sides) for (const [name, z] of axles) {
  bone('wheel_' + name + '_' + side(s), s * 8, hub, z)
  tire(box, s * 8, hub, z, 3, 9, s)
 }
}

const rad = PI / 180
const arc = (t, at, length) => sin(PI * max(0, min(1, (t - at) / length)))
// Turns made by a shaft that speeds up from `a` to `b`, runs, and slows down from `c` to `d`.
const run = (t, a, b, c, d) => {
 const up = max(0, min(t, b) - a), down = max(0, min(t, d) - c)
 const made = up * up / (2 * (b - a)) + max(0, min(t, c) - b) + down - down * down / (2 * (d - c))
 return made / ((b - a + d - c) / 2 + c - b)
}
// Moves the buggy along its nose axis with the wheels rolling on the floor.
function drive(p, z) {
 p.move('heart', 0, 0, z)
 motion.wheels(p, z / (hub * rad))
}
// Leans the hull on its coils. Every coil follows the corner above it.
function ride(p, y, pitch = 0, roll = 0) {
 p.move('body', 0, y)
 p.turn('body', pitch, 0, roll)
 for (const [name, z] of axles) for (const s of sides) {
  const rise = y + (seat.z - z) * sin(pitch * rad) + s * seat.x * sin(roll * rad)
  p.grow('spring_' + name + '_' + side(s), 1, 1 + rise / seat.length, 1)
 }
}
const cold = (p, u) => puffs(p, embers, u, {cycles: 1, strength: 0, travel: [0, 0, 0]})

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'bore', length: 3, gesture: true}, hit, death(2)
 ],
 wheels(p, angle) {
  for (const [name] of axles) for (const s of sides) p.turn('wheel_' + name + '_' + side(s), angle)
 },
 idle(p, u) {
  p.turn('needle', 7 * wave(u))
  exhaust(p, u, 2, .9)
  cold(p, u)
 },
 roll(p, u) {
  motion.wheels(p, -360 * u)
  ride(p, -.1 + .3 * wave(u), .7 * wave(u, .2))
  p.turn('needle', -25)
  exhaust(p, u, 1, 1.1, 10, [0, 12])
  cold(p, u)
 },
 bore(p, u) {
  const t = 3 * u, back = 1 - smooth((t - 2.05) / .7)
  const brace = hold(t, .05, .45, .85, 1.15), push = smooth((t - .85) / .35) * back
  const creep = smooth((t - 1.1) / 1) * back, power = hold(t, .3, 1, 2.05, 2.8)
  drive(p, 1.2 * brace - 2.6 * push - 1.2 * creep)
  ride(p, -.35 * brace - .25 * push, 4.2 * brace - 2.4 * push + 1.2 * arc(t, 2.6, .36))
  p.turn('drill', 0, 0, 1440 * run(t, .2, .95, 2.05, 2.85))
  p.turn('needle', -105 * power)
  p.turn('lid', 16 * arc(t, 1.35, .35) + 9 * arc(t, 1.85, .3))
  exhaust(p, u, 3, 1 + .6 * power, 14 + 6 * power)
  puffs(p, embers, u, {cycles: 6, strength: 1.2 * hold(t, 1.05, 1.2, 2, 2.15), travel: [3, 6, -5], spread: .37})
 },
 hit(p, u) {
  const k = recoil(u), after = arc(u, .6, .4)
  drive(p, 2.4 * k)
  ride(p, -.2 * k, 6 * k - 1.4 * after, -4 * k + after)
  p.turn('lid', 26 * arc(u, .08, .6))
  p.turn('needle', -50 * k)
  exhaust(p, u, 1)
  cold(p, u)
 },
 // The hatch bursts, the front axle snaps, the nose drops on the drill and both front wheels
 // fall flat beside it.
 death(p, u) {
  const t = 2 * u, jolt = hold(t, 0, .14, .22, .45), land = smooth((t - .66) / .1)
  const snap = drop((t - .3) / .42), nose = 6 * snap - 2.2 * arc(t, .72, .26) - .6 * arc(t, .98, .18)
  p.turn('heart', -nose)
  p.move('heart', 0, -.25 * snap)
  ride(p, -.3 * jolt - .4 * land, 4.5 * jolt - 2 * land - 1.6 * arc(t, .7, .3), -2.5 * smooth((t - .3) / .5))
  for (const s of sides) {
   p.turn('wheel_rear_' + side(s), nose)
   const at = s > 0 ? .28 : .36, out = smooth((t - at) / .4)
   const lean = 90 * drop((t - at) / .52) - 9 * arc(t, at + .52, .2), c = lean * rad, n = nose * rad
   const y = 4.5 * cos(c) + 1.5 * sin(c) + .25 * (1 - out) - hub + .25 * snap, z = -13 + (s > 0 ? -2 : .6) * out
   const name = 'wheel_front_' + side(s)
   p.move(name, s * 5 * out, y * cos(n) - z * sin(n), y * sin(n) + z * cos(n) + 13)
   p.turn(name, nose * cos(c) + 20 * s * out, -nose * sin(s * c), s * lean)
  }
  p.turn('drill', 0, 0, 180 * (1 - (1 - min(1, t / .95)) ** 2))
  p.turn('lid', 118 * smooth((t - .08) / .16) - 22 * arc(t, .24, .3) - 14 * arc(t, .72, .24))
  p.turn('needle', -120 * hold(t, 0, .12, .25, .9) + 20 * smooth((t - .3) / .7))
  exhaust(p, u, 2, 1 - smooth(u / .5))
  cold(p, u)
 }
}
