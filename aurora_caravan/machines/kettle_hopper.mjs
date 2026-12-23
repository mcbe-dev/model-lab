import {sides} from '../kit.mjs'
import {addStyles, tone, noise, border} from '../paint.mjs'
import {hit, death} from '../moves.mjs'
import {puffs, slide, stay} from './parts.mjs'

const {sin, cos, atan2, hypot, abs, PI, max, min} = Math

addStyles({
 // Rawhide lacing, open between the cords.
 hopper_net({side, x, y}) {
  if (side < 4 || (x + y) % 4 && (x - y + 64) % 4) return
  return tone('ruff', (side === 4 ? 2 : 0) + (noise(x, y, 3) > .6 ? 1 : 0))
 },
 // Bent ash with a rawhide lashing on every fifth texel.
 hopper_ash({side, x, y, W, H}) {
  const along = W > H ? x : y
  if (along % 5 === 2 && max(W, H) > 4) return tone('ruff', side === 5 ? 0 : 2 + (noise(x, y, side) > .6 ? 1 : 0))
  return tone('deer', (side === 4 ? 4 : side === 5 ? 1 : 3) - (noise(x >> 1, y >> 1, side) > .7 ? 1 : 0))
 },
 // A brass lip around the dark throat of the spout.
 hopper_mouth(f) {
  const {side, x, y} = f
  if (side === 4 && border(f)) return tone('black', x + y & 1)
  return tone('brass', (side === 4 ? 4 : side === 5 ? 1 : 3 - y) - (noise(x, y, side) > .72 ? 1 : 0))
 },
 // The turned grip on the bail: long grain between two dark burns.
 hopper_grip({side, x, y, W, H}) {
  const along = W > H ? x : y, end = max(W, H) - 1
  if (along === 1 || along === end - 1) return tone('wood', 1)
  return tone('ruff', (side === 4 ? 2 : side === 5 ? 0 : 1) - (noise(along >> 1, W > H ? y : x, side) > .7 ? 1 : 0))
 },
 // Hot water below the lid. Its rim lights the gap when the lid lifts.
 hopper_brew(f) {
  const {side, x, y} = f
  if (side === 5) return tone('strap', 1 + (x + y) % 2)
  if (side < 4) return tone('glow', 3 - y + (noise(x, y, side) > .7 ? 1 : 0))
  if (border(f) === 0) return tone('brass', 2 + (x + y) % 2)
  return tone('glow', noise(x, y, 4) > .8 ? 4 : 1 + (noise(x >> 1, y >> 1, 2) > .5 ? 1 : 0))
 }
})

// The spring stands between the plate on the ankle and the seat of the kettle.
const plate = 4, seat = 13, turns = 5, rise = (seat - plate) / turns
const middle = i => plate + rise * (i + .5)

const jet = ['jet', 'far', 'end', 'rush', 'climb', 'plume'].map(name => 'steam_' + name)

export function model(creature) {
 const {bone, box, beam} = creature('kettle_hopper', {
  story: 'A camp kettle that grew a spring and a snowshoe. It hops from tent to tent with hot water and whistles through its spout when the cocoa is ready.',
  role: 'Creature', health: 18, collision: {width: 1, height: 2.1}, yaw: .62, pitch: .22
 })
 bone('heart', 0, seat, 0, 'root')
 box('iron', 0, 11.5, 0, 4, 3, 4)
 box('rim', 0, 13.5, 0, 9, 1, 9)
 for (const [w, d] of [[14, 10], [10, 14], [12, 12]]) box('livery', 0, 15, 0, w, 2, d)
 box('stove', 0, 19.5, 0, 15, 7, 11)
 box('stove', 0, 19.5, 0, 11, 7, 15)
 box('stove', 0, 19.5, 0, 13, 7, 13)
 box('porthole', 0, 19.5, -7.5, 10, 8, 2)
 box('livery', 0, 23.5, 0, 13, 1, 11)
 box('livery', 0, 23.5, 0, 11, 1, 13)
 box('stove', 0, 24.5, 0, 11, 1, 9)
 box('stove', 0, 24.5, 0, 9, 1, 11)
 box('hopper_brew', 0, 25.5, 0, 8, 2, 8)
 box('tin', -7.5, 19.5, 0, 1, 7, 7)
 for (const s of sides) box('brass', s * 6.5, 23.5, 0, 2, 3, 3)
 // Spout: three tiers from the belly to a brass mouth above the shoulder.
 box('brass', 8, 18, 0, 1, 6, 6)
 box('livery', 9.8, 18.9, 0, 5, 6, 5, {roll: -56})
 box('livery', 12.9, 22.4, 0, 4, 6, 4, {roll: -36})
 box('livery', 15, 26.5, 0, 3, 5, 3, {roll: -20})
 box('hopper_mouth', 16, 29.2, 0, 4, 2, 4, {roll: -20})
 puffs(bone, box, 'steam', 16.5, 31.5, 0, 'steam', [3, 2, 1])
 puffs(bone, box, 'steam_lid', 0, 27.5, -5, 'steam', [3, 2, 1])
 // The jet: six emitters along the axis of the spout that fire one after another.
 jet.forEach((name, i) => puffs(bone, box, name, 16.9 + 1.5 * (i % 3), 32.2 + 4.2 * (i % 3), 0, 'steam', [3, 2, 1]))
 bone('flap', 14.3, 31, 0)
 box('enamel:arm', 16.5, 30.6, 0, 4, 1, 4, {roll: -20})
 box('brass', 14.4, 30.9, 0, 1, 1, 5, {roll: -20})
 bone('lid', 0, 25, 0)
 box('livery', 0, 26, 0, 10, 2, 8)
 box('livery', 0, 26, 0, 8, 2, 10)
 box('livery', 0, 27.5, 0, 7, 1, 7)
 box('brass', 0, 28.5, 0, 3, 1, 3)
 bone('vane', 0, 29, 0, 'lid')
 box('iron', 0, 30, 0, 1, 2, 1)
 box('vane', 0, 30, 0, 8, 1, 2)
 box('vane', 0, 30, 0, 2, 1, 8)
 bone('handle', 0, 23.5, 0)
 for (const s of sides) {
  box('iron', s * 7.5, 27, 0, 1, 8, 2)
  box('brass', s * 7.9, 23.5, 0, 1, 2, 3)
  beam('iron', [s * 7.5, 31, 0], [s * 4.5, 34.5, 0], 2, 1, 1)
  box('brass', s * 4.5, 34.5, 0, 1, 3, 3)
 }
 box('hopper_grip', 0, 34.5, 0, 8, 2, 2)
 bone('mug', 0, 21.5, 8)
 box('enamel', 0, 18.5, 10, 4, 4, 4)
 box('iron', 0, 21, 8.5, 1, 2, 3)
 for (let i = 0; i < turns; i++) {
  const y = middle(i), slope = atan2(rise / 4, 7) * 180 / PI
  bone('coil_' + i, 0, y, 0, 'root')
  for (const s of sides) {
   box('brass', 0, y + s * rise / 8 - rise / 4, s * 3.5, 8, 1, 1, {roll: -s * slope})
   box('brass', s * 3.5, y - s * rise / 8 + rise / 4 - (s > 0 ? rise / 4 : 0), 0, 1, 1, 6, {pitch: -s * slope})
  }
  if (i === 2) box('steel', 0, y, 0, 3, 6, 3)
 }
 bone('ankle', 0, plate, 0, 'root')
 box('rim', 0, 3.5, 0, 9, 1, 9)
 box('iron', 0, 6, 0, 2, 4, 2)
 for (const s of sides) box('iron', s * 1.5, 2, 0, 1, 2, 3)
 // A snowshoe: bent ash, rawhide lacing, a turned-up toe and a bound tail.
 bone('foot', 0, 2, 0, 'ankle')
 for (const s of sides) {
  box('hopper_ash', s * 6.5, 1, -.5, 1, 2, 11)
  beam('hopper_ash', [s * 6.5, 1, -5.6], [s * 3.6, 2.6, -11.6], 1, 2, 1)
  beam('hopper_ash', [s * 6.5, 1, 4.6], [s * 1, 1, 12.4], 1, 2, 1)
  box('hopper_ash', 0, .9, s * 4.5, 12, 1, 1)
  box('livery', s * 3.4, 2, -1, 1, 3, 4)
 }
 box('hopper_ash', 0, 3, -12, 8, 2, 1, {pitch: 25})
 box('hopper_ash', 0, 1, 14, 2, 2, 4)
 box('hopper_net', 0, .7, 0, 12, 0, 9)
 box('hopper_net', 0, 1.5, -8, 8, 0, 6, {pitch: 14})
 box('hopper_net', 0, .8, 7.4, 6, 0, 5)
 box('strap', 0, 1.5, 0, 5, 1, 8)
}

// A curve through [time, value, speed] keys. A fourth number gives the key a new
// speed on its way out, which is how an impact looks.
function path(t, keys) {
 const i = keys.findIndex(k => k[0] > t)
 if (i < 0) return keys.at(-1)[1]
 if (!i) return keys[0][1]
 const [a, from, v, out = v] = keys[i - 1], [b, to, w] = keys[i], span = b - a, s = (t - a) / span
 return (1 + 2 * s) * (1 - s) ** 2 * from + s * (1 - s) ** 2 * span * out + s * s * (3 - 2 * s) * to - s * s * (1 - s) * span * w
}
const rad = angle => angle * PI / 180, deg = angle => angle * 180 / PI
const upright = ({pitch = 0, roll = 0}) => [-sin(rad(roll)) * cos(rad(pitch)), cos(rad(roll)) * cos(rad(pitch)), sin(rad(pitch))]
const closed = .64

// Puts the foot and the kettle where a clip wants them and spans the spring
// between the two. The coils share the load evenly, or close one after another
// from the bottom when the spring is limp. `top` lets the kettle leave the spring.
function pose(p, pot = {}, foot = {}, {top = pot, limp = 0} = {}) {
 const from = [foot.x ?? 0, plate + (foot.y ?? 0), foot.z ?? 0], to = [top.x ?? 0, seat + (top.y ?? 0), top.z ?? 0]
 const span = hypot(...to.map((v, i) => v - from[i])), a = upright(foot).map(v => v * span), b = upright(top).map(v => v * span)
 const squash = rise * turns - span
 const gaps = Array.from({length: turns}, (_, i) => rise - squash / turns * (1 - limp) - limp * max(0, min(closed, squash - i * closed)))
 const total = gaps.reduce((sum, gap) => sum + gap)
 let done = 0
 gaps.forEach((gap, i) => {
  const s = (done + gap / 2) / total, q = 1 - s
  done += gap
  const [x, y, z] = from.map((v, k) => (1 + 2 * s) * q * q * v + s * q * q * a[k] + s * s * (3 - 2 * s) * to[k] - s * s * q * b[k])
  const [dx, dy, dz] = from.map((v, k) => 6 * s * q * (to[k] - v) + q * (1 - 3 * s) * a[k] + s * (3 * s - 2) * b[k])
  p.move('coil_' + i, x, y - middle(i), z)
  p.turn('coil_' + i, deg(atan2(dz, hypot(dx, dy))), 0, deg(atan2(-dx, dy)))
 })
 p.move('heart', pot.x, pot.y, pot.z)
 p.turn('heart', pot.pitch, pot.yaw, pot.roll)
 p.move('ankle', foot.x, foot.y, foot.z)
 p.turn('ankle', foot.pitch, 0, foot.roll)
 p.turn('foot', foot.toe)
}
// The lid jumps off its rim and tips on one side of it.
function pop(p, height, tip = 0) {
 p.move('lid', 0, height)
 p.turn('lid', 0, 0, tip)
}
const flap = (p, open) => p.turn('flap', 0, 0, 78 * open)
const puff = (p, name, on) => { for (let i = 0; i < 3; i++) p.grow(name + '_' + i, on > .5 ? 1 : .01) }
const calm = (p, ...busy) => { for (const name of ['steam', 'steam_lid', ...jet]) if (!busy.includes(name)) puff(p, name, 0) }
// One clap of the lid between two moments: thrown up, falls shut.
const clap = (t, from, to) => {
 const s = max(0, min(1, (t - from) / (to - from)))
 return 4 * s * (1 - s)
}
// A swing that starts with a knock and dies away.
const sway = (t, at, rate, fade) => t < at ? 0 : Math.exp(-fade * (t - at)) * sin(2 * PI * rate * (t - at))

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, spins: true}, {key: 'hop', length: 1.2, loop: true, travel: true, spins: true},
  {key: 'whistle', length: 2.8, gesture: true}, hit(.5), death(2.6)
 ],
 idle(p, u) {
  const crack = stay(u, .5, .62, .68, .82)
  pose(p, {y: -1.1 * (1 - cos(2 * PI * u)) / 2})
  p.turn('handle', 4 * sin(2 * PI * (u - .2)))
  p.turn('vane', 0, 720 * u)
  pop(p, .8 * crack, 5 * crack)
  flap(p, .35 * stay(u, .54, .66, .72, .86))
  puff(p, 'steam', u > .6 && u < .78)
  puff(p, 'steam_lid', u > .56 && u < .7)
  calm(p, 'steam', 'steam_lid')
  return 1
 },
 // The loop starts at the deepest crouch, where the spring turns around softly.
 // The foot stands for the first and the last `touch` seconds.
 hop(p, u, t) {
  const whole = 1.2, touch = .26, air = whole - 2 * touch, launch = 50, f = max(0, min(air, t - touch)), h = f / air
  const arch = launch * f * (1 - h)
  const y = path(t, [[0, -3.2, 0], [touch, 2.3, launch], [whole - touch, 2.3, -launch], [whole, -3.2, 0]])
  const tuck = 3.4 * sin(PI * h) ** 2, late = launch * f * Math.exp(-f / .045)
  const ground = 17, z = path(t, [[0, 0, ground], [touch, ground * touch, ground], [whole - touch, -ground * touch, ground], [whole, 0, ground]])
  const toe = path(t, [[touch, 0, 0], [.47, -24, 0], [.8, 6, 0], [.9, 6, 0], [1.04, 0, 0]])
  // The heel touches first and carries the foot until it lies flat.
  const heel = toe > 0 ? 16 * sin(rad(toe)) : 0
  const lean = path(t, [[0, 0, -36], [.25, -8, 0], [.6, 0, 48], [.95, 8, 0], [whole, 0, -36]])
  pose(p, {y, pitch: lean}, {y: max(arch - late + tuck, heel), z, pitch: .4 * toe, toe: .6 * toe})
  p.turn('handle', path(t, [[0, 10, 105], [.25, 23, 0], [.62, -8, -80], [.97, -23, 0], [whole, 10, 105]]))
  // The lid floats up while the kettle falls, slams at the landing and claps once more.
  const open = path(t, [[.5, 0, 0], [.92, 1.5, 0], [1, 0, -34, 20], [1.13, 0, -18]])
  pop(p, open, 3 * open)
  flap(p, path(t, [[.5, 0, 0], [.88, .5, 0], [1.1, 0, 0]]))
  p.turn('vane', 0, 360 * u)
  puff(p, 'steam', t > .2 && t < .4)
  puff(p, 'steam_lid', t > .74 && t < 1)
  calm(p, 'steam', 'steam_lid')
 },
 // Four claps of the lid count the pressure up. Then the spout opens.
 whistle(p, u, t) {
  const claps = [[.35, .6], [.8, 1.02], [1.16, 1.35], [1.44, 1.6]]
  const push = stay(t, 1.56, 1.8, 2.15, 2.6)
  pose(p, {
   y: path(t, [[.05, 0, 0], [1.5, 1.2, 0], [1.82, -2.6, 0], [2.2, -1.2, 0], [2.7, 0, 0]]),
   x: -1.4 * push, roll: 9 * push
  })
  p.turn('handle', path(t, [[.1, 0, 0], [1.5, 3, 0], [1.75, -9, 0], [2.05, 6, 0], [2.35, -3, 0], [2.7, 0, 0]]))
  claps.forEach(([from, to], i) => pop(p, (.8 + .2 * i) * clap(t, from, to), (i % 2 ? -1 : 1) * (5 + i) * clap(t, from, to)))
  flap(p, path(t, [[1.52, 0, 0], [1.66, 1.1, 0], [1.8, 1, 0], [2.2, 1, 0], [2.42, 0, 0]]))
  p.turn('vane', 0, 720 * u + 1080 * slide(t, .3, 2.7))
  puff(p, 'steam_lid', claps.some(([from, to]) => t > from + .03 && t < to))
  jet.forEach((name, i) => {
   const from = 1.59 + .05 * (i % 3) + (i > 2 ? .2 : 0)
   puff(p, name, t > from && t < from + .6)
  })
  puff(p, 'steam', t > 2.4 && t < 2.6)
  calm(p, 'steam', 'steam_lid', ...jet)
  return 1
 },
 hit(p, u, t) {
  const knock = path(t, [[0, 0, 0], [.12, 1, 0], [.3, -.25, 0], [.46, 0, 0]])
  pose(p, {y: path(t, [[0, 0, 0], [.13, -2.4, 0], [.32, .5, 0], [.47, 0, 0]]), z: 1.6 * knock, pitch: 9 * knock, roll: 4 * knock})
  p.turn('handle', path(t, [[.03, 0, 0], [.17, -20, 0], [.34, 9, 0], [.48, 0, 0]]))
  pop(p, 1.2 * clap(t, .1, .3), 6 * clap(t, .1, .3))
  puff(p, 'steam_lid', t > .1 && t < .3)
  calm(p, 'steam_lid')
  return 1
 },
 // The spring goes soft and closes coil by coil. The kettle leans, slides off it
 // and lands on its side. The lid rolls away and falls flat.
 death(p, u, t) {
  const sunk = sink(t), roll = tilt(t), S = seated(t)
  const pot = {x: S[0], y: S[1], roll}
  if (t > shed) {
   // The lid keeps its own path through the world: thrown off, down on its rim,
   // half a roll forward, then over onto its flat side.
   const flown = 1.44, lie = path(t, [[shed, tilt(shed), 60], [flown, 90, 0], [1.8, 90, 0], [2.12, 0, -560, 110], [2.2, 4, 0], [2.29, 0, -70]])
   const spin = path(t, [[flown, 0, 330], [1.9, 90, 0]]), c = abs(cos(rad(spin))), s = abs(sin(rad(spin)))
   const rim = max(5 * c + 4 * s, 4 * c + 5 * s), f = min(1, (t - shed) / (flown - shed))
   const x = path(t, [[shed, thrown[0], -40], [flown, -30.5, 0]]) + (t > flown ? rim * cos(rad(lie)) : 0)
   const y = t > flown ? rim * sin(rad(lie)) : thrown[1] + (5 - thrown[1]) * f * f + 5 * f * (1 - f)
   const z = path(t, [[shed, 0, 0], [flown, -3.4, -22], [1.9, -12, 0]])
   const a = rad(roll), dx = x - S[0], dy = y - seat - S[1]
   p.move('lid', dx * cos(a) + dy * sin(a), dy * cos(a) - dx * sin(a) - 12, z)
   p.turn('lid', 0, spin, lie - roll)
  } else pop(p, 0)
  // The neck drags the closed spring along, then the spring jumps up behind it.
  const back = t - free, ring = Math.exp(-3.2 * max(0, back))
  const top = back < 0 ? {y: -sunk, x: -.03 * min(roll, 32), roll: .35 * min(roll, 32)} : {}
  if (back >= 0) {
   const lean = -9 + 20.2 * ring * cos(2 * PI * 1.5 * back)
   Object.assign(top, {roll: lean, y: -.4 - 2.8 * ring * cos(2 * PI * 2.2 * back), x: -.09 * lean})
  }
  pose(p, pot, {}, {top, limp: back < 0 ? 1 : 0})
  p.turn('handle', path(t, [[.1, 0, 0], [.52, 86, 160, -90], [.64, 80, 0], [.78, 86, 40]]))
  p.turn('vane', 0, 150 * (1 - (1 - min(1, t / 1.1)) ** 2))
  flap(p, path(t, [[.2, 0, 0], [.5, .6, 0], [1.2, .5, 0], [1.34, 1.2, 0], [1.6, .9, 0]]))
  puff(p, 'steam', t < .6 || t > 1.5 && t < 2.1)
  puff(p, 'steam_lid', t > .15 && t < .5)
  calm(p, 'steam', 'steam_lid')
  return 1
 }
}

// The fall of the kettle: the spring gives in, the seat tips over the left edge
// of the closed coils until it slides off at `loose`, and the side lands.
const loose = .95, free = 1.1, land = 1.28, shed = 1.12
const sink = t => path(t, [[.05, 0, 0], [.55, 3.2, 0]])
const tilt = t => path(t, [[.4, 0, 0], [loose, 32, 130], [land, 90, 200, -50], [1.38, 86.5, 0], [1.47, 90, 50]])
const edge = t => [-4.5 + 4.5 * cos(rad(tilt(t))), -sink(t) + 4.5 * sin(rad(tilt(t)))]
const seated = t => t < loose ? edge(t) : [
 path(t, [[loose, edge(loose)[0], -9], [1.12, -5.4, -24], [land, -8.2, -9], [1.6, -9, 0]]),
 path(t, [[loose, edge(loose)[1], 6], [1.08, -.6, -6], [land, -4.6, -42, 6], [1.38, -4.2, 0], [1.47, -4.6, -6]])
]
// Where the lid leaves the kettle.
const thrown = [seated(shed)[0] - 12 * sin(rad(tilt(shed))), seat + seated(shed)[1] + 12 * cos(rad(tilt(shed)))]
