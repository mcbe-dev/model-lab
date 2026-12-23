import {sides} from '../kit.mjs'
import {rotate} from '../rig.mjs'
import {ramps, metal, molten, rim} from '../brushes.mjs'
import {wave, smooth, drop, hold, recoil, ring, puffs, hit, death} from '../curves.mjs'

const {min, max, sin, cos, asin, atan2, hypot, PI} = Math
const {iron, slate, steel, red, copper} = ramps

// Fixed points of the hoist at rest: the hull's own pivot, the drum axle, the lifting beam and the
// rim of the crate where the chains hold.
const heart = [0, 25, 0], drum = [0, 17, 1], beam = [0, 11, 1], crate = [0, 7.5, 1], cable = 5.5, heel = [0, 14, 11]
const gap = 2.5
const rotors = [['front', 35, -8.5, 90], ['rear', 39, 11, 270]]
const fumes = [0, 1, 2, 3].map(i => 'smoke_' + i)

export function model(creature) {
 const {bone, box, ingot} = creature('tandem_hauler', {
  story: 'Two rotors and a boiler between them. It lifts crates of hot ingots from the casting floor to the racks and never sets one down crooked.',
  role: 'Creature', health: 30, collision: {width: 1.4, height: 2.2}, yaw: .7, pitch: .24
 })
 bone('heart', ...heart, null)
 box('hauler_hull', 0, 25, 1, 13, 10, 24)
 box('window', 0, 25, -12, 14, 12, 3)
 box('red', 0, 31, 1, 11, 2, 20)
 box('stripes', 0, 19.5, 1, 14, 2, 20)
 // Forward gearbox, the shaft that ties both rotors together and the tall tail pylon.
 box('red', 0, 33, -8.5, 7, 2, 7)
 box('copper', 0, 32.5, 0, 2, 1, 10)
 box('red', 0, 33.5, 9.5, 7, 3, 9)
 box('guard', 0, 36, 10.5, 5, 3, 7)
 box('stripes', 0, 37.5, 10.5, 6, 1, 8)
 // Rear hatch with its bar.
 box('guard', 0, 25, 13.5, 11, 8, 2)
 box('steel', 0, 25, 14.8, 7, 1, 1)
 box('slate', 0, 25, 14.6, 1, 6, 1)
 for (const s of sides) {
  box('hauler_door', s * 7, 25, -6.5, 1, 8, 6)
  box('vent', s * 7, 25, 3, 1, 7, 12)
  box('plate', s * 5.5, 33, 9, 4, 4, 8)
  box('hauler_duct', s * 5.5, 33, 4.5, 3, 3, 1)
  box('hauler_duct:1', s * 5.5, 33, 13.5, 3, 3, 2)
  // Skids.
  box('steel', s * 7, 14.5, 1, 1, 1, 20)
  box('steel', s * 7, 15.3, -10, 1, 1, 3, {pitch: 35})
  for (const z of [-5.5, 7.5]) box('slate', s * 7, 17, z, 1, 4, 1)
  box('steel', s * 4.5, 17, 1, 1, 3, 4)
 }
 // Cross tubes that carry the skids, and the bed plate of the hoist.
 for (const z of [-5.5, 7.5]) box('slate', 0, 18.2, z, 13, 1, 1)
 box('slate', 0, 18, 1, 11, 1, 4)
 for (const [name, y, z, first] of rotors) {
  bone('rotor_' + name, 0, y, z)
  box('slate', 0, y, z, 6, 2, 6)
  box('guard', 0, y + 1.5, z, 4, 1, 4)
  for (let i = 0; i < 3; i++) {
   const yaw = first + 120 * i, pivot = [0, y + .5, z]
   bone('blade_' + name + '_' + i, ...pivot, 'rotor_' + name)
   box('red', 4.5, y + .5, z, 5, 1, 3, {yaw, pivot})
   box('blade', 10, y + .5, z, 8, 1, 4, {yaw, pivot})
  }
 }
 bone('drum', ...drum)
 for (const pitch of [0, 45]) box('hauler_coil', ...drum, 8, 3, 3, {pitch})
 bone('winch', ...drum)
 for (const s of sides) box('hauler_rope', s * 2.5, 14.25, 1, 1, 6, 1)
 bone('hook', ...beam)
 box('stripes', 0, 11, 1, 12, 2, 2)
 for (const s of sides) for (const e of sides) box('hauler_rope', s * 4.75, 9, 1 + e * 1.8, 1, 4, 1, {pitch: -45 * e})
 bone('cargo', ...crate)
 box('hauler_crate', 0, 5, 1, 11, 5, 9)
 box('hazard', 0, 5, -4, 9, 5, 1)
 for (const s of sides) ingot(s * 2.2, 7.5, 1, 4, 7)
 fumes.forEach((name, i) => {
  const s = i % 2 ? 1 : -1
  bone(name, s * 5.5, 33, 14.5)
  box('smoke', s * 5.5, 33, 14.5, 3, 3, 3)
 })
}

export const styles = {
 // Boiler plates in two courses with rivets along the seams.
 hauler_hull(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return metal(iron, 2, f)
  const row = y < H / 2 ? 0 : 1, at = (x + row * 3) % 6
  if (at === 0 && x > 0 && x < W - 1) return iron[0]
  if (y === H / 2) return iron[1]
  if ((y === 1 || y === H / 2 + 1) && at === 2) return steel[2]
  return metal(iron, 2, f)
 },
 // Side door with a lit porthole and a handle.
 hauler_door(f) {
  const {x, y, side} = f
  if (side !== 0 && side !== 2) return metal(red, 3, f)
  if (x > 0 && x < 5 && y > 0 && y < 5) {
   const corner = (x === 1 || x === 4) && (y === 1 || y === 4)
   if (corner) return red[1]
   if (x === 1 || x === 4 || y === 1 || y === 4) return steel[y === 1 ? 5 : y === 4 ? 2 : 3]
   return molten(f, y === 2 ? 3.4 : 4.6)
  }
  if (y === 6 && (x === 3 || x === 4)) return steel[x === 3 ? 5 : 3]
  return metal(red, 3, f)
 },
 // Copper mouth of an engine: a dark intake in front, a glowing outlet behind.
 hauler_duct(f, glow = 0) {
  if (f.side !== 1 && f.side !== 3 || rim(f) === 0) return metal(copper, 3, f)
  return glow ? molten(f, 2.6) : iron[0]
 },
 // Cable wound on the drum.
 hauler_coil(f) {
  if (f.side === 0 || f.side === 2) return metal(red, 3, f)
  return f.x % 2 ? iron[1] : metal(steel, 2, f)
 },
 hauler_rope: f => f.side < 4 ? steel[f.y % 2 ? 1 : 3] : steel[2],
 // Slatted steel crate with a dark inside under the ingots.
 hauler_crate(f) {
  const {x, y, W, H, side} = f, edge = rim(f)
  if (side === 4) return edge === 0 ? metal(steel, 3, f) : iron[(x + y) % 2]
  if (side === 5) return metal(steel, 1, f)
  if ((x === 0 || x === W - 1) && y % 2) return steel[1]
  if (edge === 0 || x === 1 || x === W - 2) return metal(steel, 3, f)
  return y % 2 ? slate[1] : metal(slate, 4, f)
 }
}

const rad = PI / 180, axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0)
const turned = (v, angles) => rotate(v, angles.map(a => a * rad))

// The turn, in degrees, that brings a part's own axes onto x, y and z.
const attitude = (x, y, z) => [atan2(y[2], z[2]), asin(max(-1, min(1, -x[2]))), atan2(x[1], x[0])].map(v => v / rad)

// Passes points and attitudes between the hull and the yard, so the load can hang plumb below a
// hull that tilts. Attitudes are [pitch, yaw, roll] in degrees.
function frame(p) {
 const {position = [0, 0, 0], rotation: [x, y, z] = [0, 0, 0]} = p.pose.heart ?? {}
 const hull = axes.map(v => turned(v, [-x, y, -z]))
 return {
  out: point => heart.map((v, i) => v + position[i] + hull.reduce((sum, u, k) => sum + u[i] * (point[k] - heart[k]), 0)),
  into: point => hull.map((u, k) => heart[k] + dot(u, point.map((v, i) => v - heart[i] - position[i]))),
  within: lean => attitude(...axes.map(v => turned(v, lean)).map(v => hull.map(u => dot(u, v))))
 }
}
// Places the load in the yard: the crate at `offset` from its rest place with attitude `lean`. Loose
// chains let the beam sink by `slack` and tip over. The cables always run from the drum to the beam.
function carry(p, offset, {lean = [0, 0, 0], slack = 0, tip = 0} = {}) {
 const {into, within} = frame(p)
 const place = (name, rest, point, angles) => {
  p.move(name, ...into(point).map((v, i) => v - rest[i]))
  p.turn(name, ...within(angles))
 }
 const base = crate.map((v, i) => v + offset[i])
 place('cargo', crate, base, lean)
 const up = turned([0, beam[1] - crate[1] - slack, 0], lean), tilt = [lean[0], lean[1], lean[2] + tip]
 const hook = base.map((v, i) => v + up[i]), eye = turned([0, .5, 0], tilt)
 place('hook', beam, hook, tilt)
 const run = into(hook.map((v, i) => v + eye[i])).map((v, i) => v - drum[i]), length = hypot(...run)
 // The pair of cables stays square to the drum axle, whichever way it runs.
 const y = run.map(v => -v / length), flat = hypot(y[1], y[2]), x = [flat, -y[0] * y[1] / flat, -y[0] * y[2] / flat]
 p.turn('winch', ...attitude(x, y, [0, -y[2] / flat, y[1] / flat]))
 p.grow('winch', 1, length / cable, 1)
 // The drum pays out what the cables need.
 p.turn('drum', (length - cable) / 1.6 / rad)
}
// Offset of a crate on tight cables that lean by `lean`, `more` units longer than at rest.
function hang(p, lean, more = 0) {
 const down = turned([0, crate[1] - drum[1] - more, 0], lean)
 return frame(p).out(drum).map((v, i) => v + down[i] - crate[i])
}
// The lean of tight cables when the heavy crate keeps to `x` and `z` while the hull moves above it.
function lag(p, x, z, twist = 0) {
 const top = frame(p).out(drum), span = drum[1] - crate[1]
 const pitch = asin((top[2] - crate[2] - z) / span)
 return [pitch / rad, twist, asin((crate[0] + x - top[0]) / span / cos(pitch)) / rad]
}

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'winch', length: 3.2, gesture: true}, hit, death(2.2)
 ],
 rotors(p, front, rear = front, lift = 4, tail = lift) {
  p.turn('rotor_front', 0, 360 * front)
  p.turn('rotor_rear', 0, -360 * rear)
  for (const [name, , , first] of rotors) for (let i = 0; i < 3; i++) {
   const at = (first + 120 * i) * rad, up = name === 'front' ? lift : tail
   p.turn('blade_' + name + '_' + i, up * sin(at), 0, up * cos(at))
  }
 },
 exhaust(p, u, cycles, strength = 1, travel = [0, 5, 9]) {
  puffs(p, fumes, u, {cycles, strength: .75 * strength, travel, spread: .25})
 },
 idle(p, u) {
  p.move('heart', 0, 1.1 * wave(u))
  p.turn('heart', 1.6 * wave(u, .2), 3 * wave(u, .1), 1.8 * wave(u, .35))
  motion.rotors(p, 3 * u, 3 * u, 4 - wave(u, .25))
  const lean = lag(p, .45 * wave(u, .62), .4 * wave(u, .45), 3 * wave(u, .22))
  carry(p, hang(p, lean, .2 * wave(u, .4)), {lean})
  motion.exhaust(p, u, 1)
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u))
  p.turn('heart', -10 + .8 * wave(u, .2), 0, 2.2 * wave(u, .1))
  motion.rotors(p, 2 * u, 2 * u, 5 - .8 * wave(u, .25))
  const lean = [-14 + 1.8 * wave(u, .4), 0, 2 * wave(u, .4)]
  carry(p, hang(p, lean), {lean})
  motion.exhaust(p, u, 1, 1.1, [0, 3, 14])
 },
 // The hull climbs, holds and lowers the crate. The crate stands for a moment while the beam sinks onto
 // the ingots, then the drum takes up the cable, the hull dips into the load and the crate springs off
 // the floor.
 winch(p, u) {
  const t = 3.2 * u, free = hold(t, 1.22, 1.44, 1.74, 1.96), take = hold(t, 1.9, 2.1, 2.14, 2.42)
  const rise = 3 * hold(t, 0, .5, 2.45, 3.2) + .7 * free - 1.6 * take + .4 * hold(t, 2.34, 2.5, 2.5, 2.8)
  p.move('heart', 0, rise)
  p.turn('heart', 1.2 * free - 2.2 * take, 0, .6 * wave(u, 0, 2) * hold(u, 0, .1, .9, 1))
  motion.rotors(p, 6 * u, 6 * u, 4 + 3 * hold(t, 0, .25, .4, .8) - 2.5 * free + 5 * take + 2 * hold(t, 2.2, 2.45, 2.6, 3.1))
  const height = 3 * smooth((t - .03) / .5) - 5.5 * smooth((t - .4) / .85) + 3.4 * smooth((t - 2.1) / .75) - .9 * smooth((t - 2.7) / .5)
  const spring = .5 * ring(t, 2.12, 2.2, 4) * (1 - smooth((t - 2.8) / .3))
  carry(p, [0, height + spring, 0], {slack: .6 * free, tip: 6 * hold(t, 1.28, 1.48, 1.74, 1.94)})
  motion.exhaust(p, u, 2, 1 + .5 * hold(t, 1.8, 2, 2.4, 2.9))
 },
 hit(p, u) {
  const k = recoil(u), after = sin(PI * smooth((u - .15) / .85))
  p.move('heart', 0, -.3 * k, 1.5 * k)
  p.turn('heart', 8 * k, -5 * k, 9 * k)
  motion.rotors(p, u, u, 4 - 9 * k)
  const lean = lag(p, 1.6 * after, .6 * after)
  carry(p, hang(p, lean), {lean})
  motion.exhaust(p, u, 1)
 },
 // The rear rotor gives out first. The tail drops and drags the hull back while the crate still lands
 // straight. The skids hit with their heels, then the nose tips over them and comes to rest on the beam.
 death(p, u) {
  const t = 2.2 * u, hop = (at, length) => t > at && t < at + length ? sin(PI * (t - at) / length) : 0
  const yaw = 7 * smooth((t - .1) / .56), back = 10 + 5.3 * smooth((t - .04) / .62)
  const nose = 27 * smooth((t - .02) / .6) - 8 * drop((t - .68) / .26) + 2.2 * hop(.94, .22) + .6 * hop(1.16, .14)
  p.turn('heart', nose, yaw, -4 * hold(t, .1, .32, .4, .62))
  const from = frame(p).out(heel), [x, , z] = turned([0, 0, back], [0, yaw, 0])
  p.move('heart', x - from[0], heel[1] * (1 - drop((t - .08) / .6)) - from[1], z + 1 - from[2])
  // A rotor cones while it turns and sags as it stops. Both flap when the skids and the nose hit.
  const left = stop => max(0, 1 - t / stop), spin = stop => .75 * stop * (1 - left(stop) ** 2)
  const flap = 5 * ring(t, .68, 3, 6) + 4 * ring(t, .94, 3, 6)
  const cone = stop => 11 * left(stop) ** 2 - 7 - flap
  motion.rotors(p, spin(1.9), spin(.75), cone(1.9) + 4 * hold(t, .1, .4, .5, .68), cone(.75))
  const level = hang(p, [0, 0, 0])[1]
  carry(p, [0, max(-gap, level), 0], {slack: .5 * smooth((t - .4) / .2), tip: 5 * hold(t, .42, .62, .84, .94)})
  motion.exhaust(p, u, 3, 1 - smooth(t / .8))
 }
}
