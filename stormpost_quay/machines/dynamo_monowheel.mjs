import {sides} from '../kit.mjs'
import {ramps, surface} from '../tones.mjs'
import {wave, smooth, hold, knots, range, ring, hit, death} from '../curves.mjs'

const {sin, cos, sqrt, PI, max, min, floor} = Math
const rad = PI / 180
// The ring is a twelve-sided hoop that stands on a flat. Every part of the cab turns about its centre,
// so the rollers keep touching the rail however far the cab swings.
const R = 13, hub = [0, R, 0], track = 8.9
// Roller places in degrees from the bottom of the ring, towards the back.
const rollers = {front: -35, rear: 35, top: 157}
const rods = {z: -2, low: 19, high: 23.2, foot: 1.7, lean: 20}
const reach = y => rods.foot + (y - rods.low) * Math.tan(rods.lean * rad)

function build({bone, box}) {
 bone('heart', ...hub, null)
 bone('wheel', ...hub)
 for (let i = 0; i < 12; i++) {
  const a = i * PI / 6, y = R - (R - 1) * cos(a), z = (R - 1) * sin(a)
  // Every other segment is a unit wider: the lugs that carry the cross treads.
  for (const s of sides) box(i % 2 ? 'rim' : 'rim:lug', s * 6, y, z, i % 2 ? 2 : 3, 2, 7, {pitch: 180 - i * 30})
  if (i % 2 === 0) box('slate', 0, R - (R - .8) * cos(a), (R - .8) * sin(a), 9, 1, 2, {pitch: 180 - i * 30})
 }
 bone('cab', ...hub)
 box('navy', 0, 12.5, 0, 8, 9, 10)
 box('window', 0, 12.5, -6, 8, 8, 2)
 box('guard', 0, 18, 0, 9, 2, 11)
 box('red+bolt:3', 0, 12.5, 5.7, 7, 9, 2)
 box('plate', 0, 7, 0, 6, 2, 6)
 for (const s of sides) {
  box('plate', s * 4.5, 7, 0, 1, 3, 13)
  box('plate', s * 3, 20.5, 3.5, 1, 4, 3)
  box('gold', s * reach(21), 21, rods.z, 1, 5, 1, {roll: -s * rods.lean})
  box('gold', s * reach(rods.high), rods.high, rods.z, 2, 2, 2)
 }
 for (const [name, angle] of Object.entries(rollers)) {
  const y = R - track * cos(angle * rad), z = track * sin(angle * rad)
  bone('roller_' + name, 0, y, z, 'cab')
  box('roller', 0, y, z, 14, 3, 3)
  box('roller:1', 0, y, z, 14, 3, 3, {pitch: 45})
 }
 // The armature shows its windings on both flanks: brass coils and leather gaps on one shaft.
 bone('dynamo', ...hub, 'cab')
 for (const s of sides) for (let i = 0; i < 4; i++) box(i % 2 ? 'coil:gap' : 'coil', s * (i % 2 ? 4.7 : 5), R, 0, 2, 7, 3, {pitch: 45 * i})
 box('gold', 0, R, 0, 13, 3, 3, {pitch: 22.5})
 // Effects rest inside the cab.
 for (const [name, s, tones] of [['fx_arc_a', 1, ['glow', 'bolt', 'glow']], ['fx_arc_b', -1, ['lens', 'glow', 'lens']]]) {
  bone(name, ...rest, 'cab')
  tones.forEach((tone, i) => box(tone, (i - 1) * 1.4, rest[1], rest[2], 2, 1, 1, {roll: s * (i % 2 ? -42 : 30)}))
 }
 bone('fx_flash', ...rest, 'cab')
 box('glow', ...rest, 2, 2, 2, {pitch: 45, roll: 45})
 for (const {name, tone, long} of sparks) {
  bone(name, ...rest, 'cab')
  box(tone, ...rest, long, 1, 1)
 }
}
const rest = [0, 12.5, 1]
// Where each spark flies: units per second to the side, up and to the front.
const sparks = [[-30, 17, 12], [31, 14, 16], [-13, 27, 24], [15, 28, -6], [-36, 4, 2], [34, 3, 20]]
 .map((speed, i) => ({name: 'fx_spark_' + i, speed, tone: ['glow', 'bolt', 'lens'][i % 3], long: i % 2 ? 1 : 2}))

const effects = ['fx_arc_a', 'fx_arc_b', 'fx_flash', ...sparks.map(({name}) => name)]

const coats = {
 // The ring: enamel outside, a brass rail inside and bold bands on the flanks, two segments to a band.
 rim(f, [lug]) {
  if (f.side === 5) return f.x % 3 === 1 && f.y % 2 ? ramps.gold[1] : surface(ramps.gold, {...f, side: 0, y: 1})
  if (f.side === 4) return surface(ramps.red, f, lug ? 0 : -1)
  if (f.side === 1 || f.side === 3) return surface(ramps.red, f, -1)
  return lug ? ramps.cream[f.y ? 4 : 5] : ramps.navy[f.x === 3 && !f.y ? 3 : f.y ? 1 : 2]
 },
 // Brass tyres on both ends of a slate roller.
 roller(f, [dark]) {
  if (f.side === 0 || f.side === 2) return ramps.gold[f.x === 1 && f.y === 1 ? 0 : dark ? 1 : 4]
  return f.x < 3 || f.x >= f.W - 3 ? surface(ramps.gold, f, dark ? -1 : 0) : surface(ramps.navy, f, dark ? -2 : -1)
 },
 coil(f, [gap]) {
  if (gap) return surface(ramps.leather, f, f.side === 0 || f.side === 2 ? 0 : -1)
  return surface(ramps.gold, f, f.side === 0 || f.side === 2 ? (f.y % 2 ? -1 : 1) : 0)
 }
}

// Turns the ring and the cab, and everything geared between them. `free` is extra spin of the dynamo.
function drive(p, ringTurn, cab, free = 0) {
 p.turn('wheel', ringTurn)
 p.turn('cab', cab)
 for (const name of Object.keys(rollers)) p.turn('roller_' + name, 7 * (ringTurn - cab))
 p.turn('dynamo', 2 * (ringTurn - cab) + free)
}
// Rolls `way` units towards the front without slipping.
function rolling(p, way, cab, free) {
 p.move('heart', 0, 0, -way)
 drive(p, -way / R / rad, cab, free)
}
// Puts an effect at a place on the cab, or keeps it out of sight.
function show(p, name, [x, y, z], size, wide = size) {
 p.move(name, x - rest[0], y - rest[1], z - rest[2])
 p.grow(name, wide, size, size)
}

const monowheel = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, step: .05}, {key: 'roll', length: 1.2, loop: true, travel: true, step: .05},
  {key: 'spark', length: 3, gesture: true, step: .05}, hit(), {...death(2.2), step: .05}
 ],
 idle(p, u) {
  // Drifts off its balance, and a tap of drive at each end catches it. The cab rings after every tap.
  const t = 2.4 * u, tap = at => range(4).reduce((sum, lap) => sum + ring(t + 2.4 * lap, at, 1.7, 2.4), 0)
  const catches = tap(.5) - tap(1.7)
  rolling(p, 1.5 * wave(u) - .3 * catches, -2.2 * wave(u, .04) - 4 * catches)
  p.turn('heart', 0, 1.2 * wave(u, .2))
  p.land(1, /wheel/)
 },
 roll(p, u) {
  // Two surges a turn push the cab up the ring, and it sinks back level.
  drive(p, -360 * u, 2.5 + 3.5 * wave(u, .1) + 2 * wave(u, .05, 2))
  p.turn('heart', 0, 1.4 * wave(u, .3), 0)
  p.move('heart', 0, .2)
 },
 spark(p, u) {
  const t = 3 * u
  // Charge: the dynamo winds up, its drag lifts the nose. Each discharge kicks the cab, and the swing rings out.
  const charge = hold(t, .15, 1.35, 1.5, 1.8), hum = hold(t, .5, 1.5, 2, 2.4), out = 1 - smooth((t - 2.5) / .45)
  const kicks = bursts.reduce((sum, at, i) => sum + [.8, .8, 1.4][i] * ring(t, at, 1.8, 2.6), 0) * out
  const buzz = hum * sin(2 * PI * 6.7 * t)
  rolling(p, -1.6 * charge + 1.1 * kicks, -3 * hold(t, 0, .15, .2, .4) + 15 * charge - 9 * kicks + 1.6 * buzz, -1440 * smooth((t - .15) / 2.6))
  p.turn('heart', 0, .5 * hum * wave(t, .2, 5), .7 * hum * wave(t, 0, 6.7))
  p.land(1, /wheel/)
  // The effects leave the cab and return to it only while they are too small to see.
  for (const name of effects) {
   p.move(name)
   p.turn(name)
   p.grow(name, 1)
  }
  if (t < .08 || t > 2.92) return
  // An arc climbs the spread rods, snaps at the tips and throws sparks.
  const climb = bursts.map((at, i) => (t - at) / [.35, .35, .45][i] + 1).find(k => k > .02 && k <= 1.12) ?? 0
  const y = rods.low + 1 + 3.2 * min(1, climb), flip = floor(t / .1 + .01) % 2, lit = climb ? 1 : 0
  for (const [name, on] of [['fx_arc_a', !flip], ['fx_arc_b', flip]]) show(p, name, [0, y, rods.z], lit && on ? 1.1 : 0, lit && on ? (reach(y) - .3) / 2.1 : 0)
  const age = min(...bursts.map(at => t - at).filter(v => v >= -.01), 9)
  show(p, 'fx_flash', [0, rods.high, rods.z], age < .15 ? 1.6 * (1 - age / .15) : 0)
  sparks.forEach(({name, speed: [x, up, front]}, i) => {
   const life = .34 + .03 * i, k = age / life
   if (k >= 1) return show(p, name, [0, 23, rods.z], 0)
   const turn = bursts.findIndex(at => t - at <= age + .01) % 2 ? -1 : 1
   show(p, name, [turn * x * age, 23 + up * age - 60 * age * age, rods.z - front * age], 1.7 * sqrt(1 - k))
   p.turn(name, 0, 0, 900 * age)
  })
 },
 hit(p, u) {
  // Knocked back on its ring. The cab swings against the push and dies down.
  const t = .4 * u, calm = 1 - smooth((u - .55) / .45)
  rolling(p, -2.4 * ring(t, 0, 1.6, 3) * calm, 20 * ring(t, 0, 3.4, 5) * calm)
  p.turn('heart', 0, 0, 3 * ring(t, 0, 4, 6) * calm)
  p.land(1, /wheel/)
 },
 death(p, u) {
  // The drive cuts out and the ring coasts into a curve. It falls like a dropped coin: the rim circles
  // faster and lower until it lies flat.
  const t = 2.2 * u, coast = 7 * (1 - (1 - min(1, t / .8)) ** 2)
  // The lean is measured from flat, and its direction circles faster as it closes.
  const lean = knots(t, [[.15, 90], [.5, 80], [1.02, 22], [1.3, 13], [1.6, 6], [1.95, 0]])
  const way = 360 * 2.1 * max(0, t - .62) ** 1.5 * rad
  const drag = 1 - (1 - min(1, t / 1.6)) ** 2
  rolling(p, coast, 16 * ring(t, .05, 1.3, 1.4) * (1 - smooth((t - 1.3) / .6)) + 14 * smooth((t - .3) / .9), -300 * drag)
  p.turn('heart', 0, 18 * smooth(t / .6) * (1 - smooth((t - .6) / .5)) + lean * sin(way), 90 - lean * cos(way))
  p.move('heart', -5 * smooth((t - .4) / .8), 0, 0)
  p.land()
 }
}
// Seconds at which an arc snaps.
const bursts = [1.15, 1.55, 2.05]

export default {
 id: 'dynamo_monowheel',
 story: 'A dynamo that rides inside its own wheel. It charges the quay lamps as it rolls, and on stormy nights it spins on the spot until its antenna sparks.',
 role: 'Creature', health: 28, collision: {width: 1, height: 1.6}, yaw: .36, pitch: .2,
 egg: ['#18334a', '#fcc01c'], build, coats, motion: monowheel
}
