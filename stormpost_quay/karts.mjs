// Race karts: three cars and one motorbike built as post office machinery in the
// mold of the night machines. They are vehicles, not creatures. A rider sits in
// the open seat, the wheels turn from a speed-driven layer, steering, throttle and
// drift play as layers over the driving state, and a hidden exhaust unit deploys
// for the boost and unfolds a second stage for nitro.
import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {separateFaces} from '../_build/depth.mjs'

const {sin, cos, PI, max, min, abs} = Math
const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
const ramp = (u, from, to) => smooth((u - from) / (to - from))
const hold = (u, rise, peak, fall, end) => ramp(u, rise, peak) * (1 - ramp(u, fall, end))
const strike = (u, at, width) => max(0, 1 - abs(u - at) / width) ** 2
const frac = x => x - Math.floor(x)
// 0 -> -1 -> 1 -> 0 over a four-second scrub clip; the middle two seconds are linear,
// so the game can scrub with anim_time_update = 2 + value.
const sweep = t => t < 1 ? -smooth(t) : t < 3 ? t - 2 : 1 - smooth(t - 3)

export const kartIds = []
const specs = {}
let products = []

// A tyre made from two crossed blocks and one turned block, with striped spokes and
// a brass cap on the outer side so the spin reads at a distance.
function wheel(box, x, y, z, D, W, s) {
 box('ink', x, y, z, W, D, D - 5)
 box('ink', x, y, z, W, D - 5, D)
 box('ink', x, y, z, W, Math.round(D * .7), Math.round(D * .7), {pitch: 45})
 box('stripes', x + s * (W / 2 + .5), y, z, 1, D - 4, 2)
 box('stripes', x + s * (W / 2 + .5), y, z, 1, 2, D - 4)
 box('gold', x + s * (W / 2 + 1.5), y, z, 1, 2, 2)
}

// The hidden exhaust: a brass nozzle on a rail stowed in a housing that ends at
// zBack, behind a hinged shutter. Two folded side nozzles ride on the rail and
// swing out for nitro. Flames hang behind each nozzle.
function exhaust(bone, box, {y, zBack, width, height, wing = 3.5, n = 4}) {
 bone('shutter', 0, y + height / 2 - .5, zBack + .5, 'body')
 box('plate', 0, y, zBack + .5, width - 2, height - 1, 1)
 box('ink', 0, y - height / 2 + 1.5, zBack + 1, 2, 1, 1)
 bone('booster', 0, y, zBack - 2, 'body')
 box('slate', 0, y, zBack - 6.5, 2, 2, 6)
 box('gold', 0, y, zBack - 2, n, n, 3)
 box('ink', 0, y, zBack - .8, n - 2, n - 2, 1)
 bone('flame_boost', 0, y, zBack, 'booster')
 box('bolt', 0, y, zBack + 1.5, n - 1, n - 1, 3)
 box('glow', 0, y, zBack + 4, 2, 2, 4)
 for (const s of sides) {
  const name = side(s)
  bone('wing_' + name, s * wing, y, zBack - 5.5, 'booster')
  box('plate', s * wing, y, zBack - 3.5, 1, 2, 4)
  box('gold', s * wing, y, zBack - 1, 1, 2, 1)
  bone('flame_nitro_' + name, s * wing, y, zBack - .5, 'wing_' + name)
  box('lens', s * wing, y, zBack + 1, 2, 2, 2)
  box('glow', s * wing, y, zBack + 3.5, 1, 1, 3)
 }
}

// Drift smoke and the two spark stages. They hang from the root at the rear tyres
// and only show while the matching drift stage runs.
function trails(bone, box, wheels) {
 for (const [x, z, r, name] of wheels) {
  for (const k of [0, 1]) {
   bone('smoke_' + name + '_' + k, x, 1.5, z + r + 1.5)
   box(k ? 'fur' : 'wool', x, 2, z + r + 2, 3, 3, 3)
   box('fur', x, 3.5, z + r + 3, 2, 2, 2)
  }
  bone('spark_blue_' + name, x, 1, z + r)
  for (const s of sides) box('lens', x + s * 1.5, 1, z + r + 1, 1, 1, 2, {yaw: s * 30})
  box('lens', x, 2, z + r + 1.5, 1, 1, 1)
  bone('spark_gold_' + name, x, 1, z + r)
  for (const s of sides) box('bolt', x + s * 1.5, 1, z + r + 1, 1, 1, 2, {yaw: s * 30})
  box('glow', x, 2, z + r + 1.5, 1, 1, 1)
 }
}

function car(creature, id, options, spec, build) {
 const parts = creature(id, {kart: 'car', role: 'Vehicle', ...options})
 const {bone, box} = parts
 kartIds.push(id)
 specs[id] = {kind: 'car', ...spec}
 const {front, rear, exhaust: ex} = spec
 bone('heart', 0, 0, 0, null)
 bone('body', 0, 6, 0)
 build(parts)
 exhaust(bone, box, ex)
 for (const s of sides) {
  const name = side(s)
  bone('knuckle_' + name, s * front.x, front.D / 2, front.z)
  bone('wheel_front_' + name, s * front.x, front.D / 2, front.z, 'knuckle_' + name)
  wheel(box, s * front.x, front.D / 2, front.z, front.D, front.W, s)
  bone('wheel_rear_' + name, s * rear.x, rear.D / 2, rear.z)
  wheel(box, s * rear.x, rear.D / 2, rear.z, rear.D, rear.W, s)
 }
 trails(bone, box, sides.map(s => [s * rear.x, rear.z, rear.D / 2, side(s)]))
}

// A vertical steering wheel behind the lamp cowl. It turns about Z.
function steeringWheel(bone, box, y, z, size = 6) {
 box('gold', 0, y, z - 1.5, 1, 1, 2)
 bone('steering', 0, y, z, 'body')
 for (const s of [-1, 1]) {
  box('navy', 0, y + s * (size / 2 - .5), z, size, 1, 1)
  box('navy', s * (size / 2 - .5), y, z, 1, size - 2, 1)
 }
 box('gold', 0, y, z, 2, 2, 1)
 box('red', 0, y + size / 2 - .5, z - .1, 1, 1, 1)
}

function seat(box, {y, z, w = 8, back = 8}) {
 box('leather', 0, y + 1, z, w, 2, 7)
 box('leather', 0, y + 2 + back / 2, z + 4, w, back, 2)
 box('navy', 0, y + 3 + back, z + 4, w - 2, 2, 2)
}

export function addKarts(creature, list) {
 products = list
 car(creature, 'mail_kart', {
  story: 'A pillar box rebuilt as a race kart. The lamp in front of its steering wheel lights the track, the mail flap on its tail throws parcels backwards, and a brass booster waits behind the rear shutter.',
  health: 40, collision: {width: 1.4, height: 1.2}, yaw: 1.1, pitch: .26, seat: [0, .55, .1]
 }, {
  front: {x: 7.5, z: -9, D: 8, W: 3}, rear: {x: 8, z: 8, D: 9, W: 4},
  exhaust: {y: 7.5, zBack: 16.5, width: 10, height: 6}
 }, ({bone, box}) => {
  box('navy', 0, 3.5, -1, 10, 2, 24)
  box('red+bolt:4', 0, 6, -10, 8, 4, 8)
  box('gold', 0, 5, -15, 8, 2, 2)
  box('guard', 0, 12, -5.5, 10, 8, 3)
  box('window', 0, 12, -7.5, 10, 8, 1)
  box('gold', 0, 16.5, -5.5, 4, 1, 3)
  for (const s of sides) {
   box('guard', s * 5, 6.5, 1, 2, 4, 10)
   box('red+bolt:02', s * 7, 5.5, -1, 3, 4, 6)
   box('cream+airmail:4', s * 7, 8, -1, 3, 1, 6)
  }
  seat(box, {y: 4.5, z: 2})
  steeringWheel(bone, box, 12, -2)
  bone('body_tail', 0, 7.5, 12, 'body')
  box('guard+bolt:02', 0, 7.5, 12, 10, 6, 9)
  box('navy', 0, 4, 12, 8, 1, 9)
  bone('hatch', 0, 11, 8.5, 'body')
  box('cream+airmail:4', 0, 11, 12, 8, 1, 7)
  box('gold', 0, 11.5, 15, 2, 1, 1)
 })

 car(creature, 'parcel_hauler', {
  story: 'A parcel van cut down to a race kart. It is the heaviest machine on the grid, carries a crate on its roll cage and shrugs off a bump that would spin the others.',
  health: 60, collision: {width: 1.5, height: 1.5}, yaw: 1.1, pitch: .26, seat: [0, .6, .1]
 }, {
  front: {x: 8, z: -10, D: 9, W: 4}, rear: {x: 8.5, z: 9, D: 10, W: 5}, center: 10,
  exhaust: {y: 8, zBack: 17.5, width: 12, height: 7}
 }, ({bone, box}) => {
  box('slate', 0, 4, -1, 9, 2, 26)
  box('navy+bolt:02', 0, 7, -11.5, 7, 6, 7)
  box('plate', 0, 6, -16, 9, 3, 2)
  box('guard', 0, 13.5, -6, 12, 9, 3)
  box('window', 0, 13.5, -8, 11, 9, 1)
  for (const s of sides) {
   box('navy', s * 5.5, 7, 1.5, 2, 4, 11)
   box('stripes', s * 7.5, 6, 0, 3, 4, 7)
   box('gold', s * 5.5, 17, 4, 1, 16, 1)
   box('gold', s * 5.5, 25.5, 9, 1, 1, 11)
  }
  box('gold', 0, 25.5, 3.5, 12, 1, 1)
  seat(box, {y: 5, z: 2.5, w: 9})
  steeringWheel(bone, box, 13.5, -2.5)
  bone('body_tail', 0, 8, 13, 'body')
  box('navy+bolt:02', 0, 8, 13, 12, 7, 9)
  box('slate', 0, 4.5, 13, 10, 1, 9)
  box('timber', 0, 12, 13, 10, 1, 8)
  box('cream+airmail:0123', 0, 15.5, 12.5, 8, 6, 6)
  box('red', 0, 19, 12.5, 2, 1, 6)
  bone('hatch', 0, 18, 15.5, 'body')
  box('red', 0, 15.5, 16, 6, 5, 1)
  box('gold', 0, 14, 16.6, 2, 1, 1)
 })

 car(creature, 'telegraph_roadster', {
  story: 'A long brass roadster that carries the race results by telegraph. Its antenna whips in the wind, and its narrow nose makes it the fastest machine on a straight.',
  health: 34, collision: {width: 1.3, height: 1.1}, yaw: 1.1, pitch: .26, seat: [0, .5, .2]
 }, {
  front: {x: 7, z: -12, D: 8, W: 3}, rear: {x: 8, z: 8, D: 10, W: 4},
  exhaust: {y: 7.5, zBack: 16.5, width: 10, height: 6}, antenna: true
 }, ({bone, box}) => {
  box('navy', 0, 3.5, -3, 7, 2, 28)
  box('cream+bolt:02', 0, 6, -11, 7, 4, 12)
  box('stripes', 0, 8.5, -11, 3, 1, 12)
  box('gold', 0, 5, -18, 7, 2, 2)
  box('guard', 0, 11, -4.5, 10, 7, 3)
  box('window', 0, 11, -6.5, 9, 7, 1)
  for (const s of sides) {
   box('cream', s * 5, 6.5, 1.5, 2, 4, 9)
   box('red+bolt:02', s * 6.5, 5.5, -2, 3, 4, 7)
  }
  seat(box, {y: 4.5, z: 2.5, back: 7})
  steeringWheel(bone, box, 11, -1.5, 5)
  bone('body_tail', 0, 7.5, 12, 'body')
  box('cream+bolt:02', 0, 7.5, 12, 10, 6, 9)
  box('navy', 0, 4, 12, 8, 1, 9)
  box('red', 0, 13, 15, 1, 5, 3)
  bone('hatch', 0, 11, 8.5, 'body')
  box('cream+airmail:4', 0, 11, 11.5, 8, 1, 6)
  bone('antenna', 4, 11.5, 7.5, 'body')
  box('gold', 4, 16.5, 7.5, 1, 10, 1)
  box('red', 4, 22, 7.5, 2, 2, 2)
 })

 // The motorbike leans as a whole about its tyres, so its frame sits on a lean bone.
 const parts = creature('dispatch_bike', {
  story: 'A dispatch rider\'s motorbike with a mailbag on each side. It leans hard into the bends, parks on a side stand, and its tail opens on a booster when the rider needs the road clear.',
  kart: 'bike', role: 'Vehicle', health: 32, collision: {width: 1, height: 1.3}, yaw: 1.2, pitch: .24, seat: [0, .75, -.1]
 })
 kartIds.push('dispatch_bike')
 specs.dispatch_bike = {kind: 'bike', center: 9, front: {z: -12, D: 10}, rear: {z: 11, D: 10}, stand: {x: 3.5}}
 const {bone, box} = parts
 bone('heart', 0, 0, 0, null)
 bone('lean', 0, 0, 0)
 bone('body', 0, 8, 0, 'lean')
 box('navy', 0, 9, -1, 2, 2, 14)
 box('red+bolt:02', 0, 12.5, -5, 6, 5, 7)
 box('gold', 0, 15.5, -5, 2, 1, 3)
 box('plate', 0, 6.5, .5, 5, 6, 8)
 box('gold', 0, 9.5, -1.5, 7, 2, 3)
 box('navy', 0, 9.5, -6.5, 2, 6, 2, {pitch: -35})
 for (const s of sides) box('slate', s * 3, 4, 3, 1, 2, 7)
 box('leather', 0, 11.5, 3, 5, 2, 9)
 box('guard', 0, 13.5, 12, 8, 5, 10)
 for (const s of sides) {
  box('cream+airmail:0123', s * 5, 12, 12, 2, 6, 7)
  box('leather', s * 4.5, 15.5, 12, 1, 1, 5)
  box('gold', s * 3.5, 5, 9, 1, 1, 6)
 }
 bone('hatch', 0, 16, 8, 'body')
 box('red', 0, 16.5, 12, 6, 1, 7)
 exhaust(bone, box, {y: 13.5, zBack: 17, width: 8, height: 5, wing: 3})
 bone('fork', 0, 15, -12, 'lean')
 for (const s of sides) box('gold', s * 3.5, 10.5, -12, 1, 9, 1)
 box('gold', 0, 15.5, -12, 8, 1, 2)
 box('guard', 0, 15.5, -13.5, 8, 8, 2)
 box('window', 0, 15.5, -15, 8, 8, 1)
 box('ink', 0, 20, -11, 12, 1, 1)
 for (const s of sides) box('leather', s * 5.5, 20, -11, 2, 2, 2)
 bone('wheel_front', 0, 5, -12, 'fork')
 wheel(box, 0, 5, -12, 10, 2, 1)
 bone('wheel_rear', 0, 5, 11, 'lean')
 wheel(box, 0, 5, 11, 10, 2, 1)
 // The side stand is built folded up along the frame; the idle clip swings it down.
 bone('kickstand', 2, 6, 1, 'body')
 parts.within([2, 6, 1], {pitch: -84}, () => {
  box('slate', .8, -2.7, 0, 1, 6, 1, {roll: 15})
  box('gold', 1.6, -5.2, 0, 2, 1, 2)
 })
 trails(bone, box, [[0, 11, 5, 'rear']])
}

// --- Motion -------------------------------------------------------------------

const exported = {}
function solid(id) {
 if (exported[id]) return exported[id]
 const {bones} = products.find(p => p.id === id)
 const inflated = bones.some(b => b.cubes.some(c => 'inflate' in c))
 const copy = inflated ? bones : structuredClone(bones)
 if (!inflated) separateFaces(id, copy)
 return exported[id] = copy
}
function poser(id) {
 const pose = {}
 const channel = (name, key, base = 0) => ((pose[name] ??= {})[key] ??= [base, base, base])
 return {
  pose,
  land(weight = 1, pattern = /./) {
   const bones = solid(id)
   const full = Object.fromEntries(bones.map(({name}) => [name, {position: [...(pose[name]?.position ?? [0, 0, 0])], rotation: [...(pose[name]?.rotation ?? [0, 0, 0])], scale: [1, 1, 1]}]))
   const {low} = bounds(vertices(bones, full, ({name}) => pattern.test(name)))
   channel('heart', 'position')[1] -= low[1] * weight
  },
  turn(name, pitch = 0, yaw = 0, roll = 0) {
   [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
  },
  move(name, x = 0, y = 0, z = 0) {
   [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
  },
  grow(name, x, y = x, z = x) {
   [x, y, z].forEach((v, i) => { channel(name, 'scale', 1)[i] *= v })
  }
 }
}

const flames = /^flame_/, smokes = /^smoke_/, blues = /^spark_blue_/, golds = /^spark_gold_/
const isBike = id => specs[id].kind === 'bike'
const wheelBones = id => isBike(id) ? ['wheel_front', 'wheel_rear'] : sides.flatMap(s => ['wheel_front_' + side(s), 'wheel_rear_' + side(s)])
const suffixes = id => isBike(id) ? ['rear'] : sides.map(side)

// Exhaust stages: slide 0 is stowed, 4 is the boost and 7 is the nitro reach.
function exhaustPose(p, id, {open = 0, slide = 0, spread = 0, boost = 0, nitro = 0, flicker = 0}) {
 p.turn('shutter', -100 * open)
 p.move('booster', 0, 0, slide)
 for (const s of sides) p.turn('wing_' + side(s), 0, s * 42 * spread)
 const f = boost * (1 + .12 * flicker)
 p.grow('flame_boost', max(.01, f * (1 + .25 * nitro)), max(.01, f * (1 + .25 * nitro)), max(.01, f * (1 + 1.2 * nitro)))
 for (const s of sides) p.grow('flame_nitro_' + side(s), max(.01, nitro * (1 - .12 * flicker)), max(.01, nitro), max(.01, nitro * (1.4 + .3 * flicker)))
}

// The bike leans about the middle of its tyres; lift it by the tyre's half width
// so the edge stays on the road.
function bikeLean(p, angle) {
 p.turn('lean', 0, 0, angle)
 p.move('heart', 0, 1.3 * abs(sin(angle * PI / 180)))
}
function steerPose(p, id, s) {
 if (isBike(id)) {
  bikeLean(p, 22 * s)
  p.turn('fork', 0, 10 * s)
  return
 }
 for (const name of sides.map(side)) p.turn('knuckle_' + name, 0, 26 * s)
 p.turn('steering', 0, 0, 90 * s)
 p.turn('body', 0, 0, -2.5 * s)
}
function surgePose(p, id, a) {
 p.turn('body', 1.2 * a)
 p.move('body', 0, -.2 * abs(a), .5 * a)
}

// Smoke puffs rise and drift back on a half-second cycle; two puffs per tyre run half
// a cycle apart. Sparks flicker in place.
function smokePose(p, id, u, cycles, amount = 1) {
 for (const name of suffixes(id)) {
  const s = name === 'left' ? 1 : name === 'right' ? -1 : 0
  for (const k of [0, 1]) {
   const q = frac(cycles * u + k / 2), b = 'smoke_' + name + '_' + k
   p.move(b, s * 2 * q, 2.5 * q, 6 * q)
   p.grow(b, max(.01, 1.4 * sin(PI * q) * amount))
  }
 }
}
function sparkPose(p, id, u) {
 for (const name of suffixes(id)) for (const [b, phase] of [['spark_blue_' + name, 0], ['spark_gold_' + name, .25]]) {
  p.turn(b, 0, 25 * wave(u, phase, 15), 12 * wave(u, phase + .1, 10))
  p.grow(b, .75 + .35 * abs(wave(u, phase, 9)))
 }
}

function driftPose(p, id, u, d) {
 const sway = wave(u, 0, 3)
 if (isBike(id)) {
  p.turn('heart', 0, (16 + 2 * sway) * d)
  bikeLean(p, (30 + 2 * wave(u, .2, 3)) * d)
  p.turn('fork', 0, -10 * d)
 } else {
  p.turn('heart', 0, (22 + 3 * sway) * d)
  for (const name of sides.map(side)) p.turn('knuckle_' + name, 0, -14 * d - 3 * sway * d)
  p.turn('steering', 0, 0, -45 * d - 10 * sway * d)
  p.turn('body', 0, 0, (-5 - wave(u, .2, 3)) * d)
 }
 smokePose(p, id, u, 6)
 sparkPose(p, id, u)
}

function vibrate(p, u, amount, cycles) {
 p.move('body', 0, amount * wave(u, 0, cycles))
 p.turn('body', .4 * amount * wave(u, .25, cycles / 2), 0, .8 * amount * wave(u, .1, cycles / 4))
}

// Each clip names its preview wheel travel in turns (whole turns on loops) and,
// for layers, the clip it is shown over.
// Clips in the order a race uses them; the reel plays them in this order.
const clipList = id => [
 {key: 'idle', length: 2, loop: true, step: .05, state: true},
 {key: 'start', length: 2.4, trigger: true},
 {key: 'wheels', length: 2, loop: true, layer: 'wheels', turns: u => 3 * u * u},
 {key: 'drive', length: 1, loop: true, step: .05, state: true, turns: u => 2 * u, speed: true},
 {key: 'throttle', length: 4, loop: true, layer: 'throttle', over: 'drive'},
 {key: 'steer', length: 4, loop: true, layer: 'steer', over: 'drive'},
 {key: 'drift_left', length: 3, loop: true, layer: 'drift', over: 'drive', step: .05},
 {key: 'drift_right', length: 3, loop: true, layer: 'drift', over: 'drive', step: .05},
 {key: 'boost', length: 1.6, trigger: true, step: .05, turns: u => 4 * u, move: .45},
 {key: 'nitro', length: 2.6, trigger: true, step: .05, turns: u => 8 * u, move: .6},
 {key: 'item', length: 1, trigger: true, step: .05, turns: u => 2 * u, move: null},
 {key: 'air', length: .6, loop: true, step: .05, state: true, turns: u => u},
 {key: 'land', length: .6, step: .05, state: true, turns: u => u},
 {key: 'bump', length: .8, trigger: true, step: .05},
 {key: 'spin', length: 1.6, trigger: true, step: .05, turns: u => smooth(u)},
 {key: 'launch', length: 1.8, trigger: true, step: .05, turns: u => 2 * smooth(u)},
 {key: 'respawn', length: 1.6, trigger: true, step: .05},
 {key: 'reverse', length: 1.2, loop: true, step: .05, state: true, turns: u => -u},
 {key: 'finish', length: 2.4, trigger: true, step: .05, turns: u => smooth(u)},
 {key: 'showoff', length: 2.4, trigger: true, step: .05},
 {key: 'hit', length: .4, step: .05, state: true},
 {key: 'death', length: 2.2, state: true, turns: u => smooth(u / .5)}
]

function clipPose(p, id, key, u, length) {
 const bike = isBike(id)
 switch (key) {
  case 'idle': {
   vibrate(p, u, .22, 12)
   if (bike) {
    p.turn('lean', 0, 0, -5)
    p.turn('kickstand', 84)
   }
   break
  }
  case 'drive': vibrate(p, u, .18, 8); break
  case 'reverse': {
   vibrate(p, u, .12, 8)
   p.turn('body', -1)
   break
  }
  case 'air': {
   p.move('body', 0, 1.2 + .2 * wave(u))
   p.turn('body', .5 * wave(u, .2))
   break
  }
  case 'land': {
   const k = strike(u, .2, .2), back = strike(u, .5, .22)
   p.move('body', 0, 1.2 * (1 - ramp(u, 0, .15)) - 2 * k + .6 * back)
   p.turn('body', -1.5 * k)
   break
  }
  case 'hit': {
   const k = sin(PI * u)
   p.move('body', 0, 0, .8 * k)
   p.turn('body', -1.5 * k, 0, 3 * k)
   break
  }
  case 'death': {
   // The engine sputters, the suspension gives way and the shutter drops open.
   const sputter = (1 - ramp(u, .3, .45)) * (.5 + .5 * wave(u, 0, 7)) * .45
   vibrate(p, u, sputter, 22)
   const sag = ramp(u, .4, .62), slump = ramp(u, .45, .7)
   p.move('body', 0, -1.6 * sag + .3 * strike(u, .68, .08))
   p.turn('body', 1.2 * slump, 0, 2 * slump)
   p.turn('shutter', -38 * ramp(u, .5, .66) + 6 * strike(u, .7, .08))
   p.turn('hatch', -28 * ramp(u, .55, .7))
   if (bike) {
    const tip = ramp(u, .48, .8) ** 1.6
    p.turn('lean', 0, 0, -78 * tip + 3 * strike(u, .86, .06))
    p.turn('fork', 0, 22 * tip)
    p.land()
   } else {
    for (const s of sides) {
     p.turn('knuckle_' + side(s), 0, 0, -s * 9 * slump)
     p.turn('wheel_rear_' + side(s), 0, 0, -s * 6 * slump)
    }
    p.land()
   }
   break
  }
  case 'start': {
   // Three revs on the line, each one harder; the last holds until the lights.
   const revs = [.18, .42, .66].map((at, i) => strike(u, at, .1) * (.6 + .3 * i)).reduce((a, b) => a + b)
   const holdRev = hold(u, .72, .8, .9, .98)
   vibrate(p, u, .2 + .5 * revs + .35 * holdRev, 24)
   p.turn('body', 1.2 * revs + .8 * holdRev)
   p.move('body', 0, -.6 * holdRev)
   if (!bike) p.turn('steering', 0, 0, 6 * wave(u, 0, 3) * hold(u, .05, .15, .6, .7))
   break
  }
  case 'boost': {
   const thrust = hold(u, .2, .28, .7, .8)
   exhaustPose(p, id, {open: hold(u, 0, .1, .84, .96), slide: 4 * hold(u, .06, .2, .74, .88), boost: thrust, flicker: wave(u, 0, 16)})
   vibrate(p, u, .1 + .3 * thrust, 16)
   p.move('body', 0, -.4 * thrust, .35 * thrust)
   p.turn('body', .8 * thrust)
   break
  }
  case 'nitro': {
   // Boost first, then the rail runs out further and the side nozzles unfold.
   const thrust = hold(u, .12, .18, .82, .88), second = hold(u, .3, .36, .78, .82)
   const slide = 4 * hold(u, .03, .12, .86, .94) + 3 * hold(u, .15, .24, .8, .88)
   exhaustPose(p, id, {open: hold(u, 0, .06, .9, .98), slide, spread: hold(u, .22, .32, .76, .84), boost: thrust, nitro: second, flicker: wave(u, 0, 26)})
   vibrate(p, u, .1 + .25 * thrust + .3 * second, 26)
   p.move('body', 0, -.4 * thrust - .3 * second, .35 * thrust + .2 * second)
   p.turn('body', .8 * thrust + .6 * second)
   break
  }
  case 'spin': {
   // Two whole turns that slow to a stop, with the body rocking on its springs.
   const turn = 1 - (1 - u) ** 2.2
   p.turn('heart', 0, 720 * turn)
   const rock = (1 - u) * wave(u, 0, 4)
   if (bike) bikeLean(p, 10 * rock)
   else p.turn('body', 0, 0, 4 * rock)
   p.move('body', 0, -.6 * hold(u, 0, .1, .7, 1))
   break
  }
  case 'launch': {
   // An item hit throws the machine up through one barrel roll before it lands.
   const air = u < .62 ? u / .62 : 1, height = 13 * 4 * air * (1 - air)
   const bounce = 2.5 * max(0, sin(PI * (u - .62) / .16)) * (u > .62 && u < .78)
   // Roll about the middle of the machine rather than the ground point under it.
   const roll = 360 * ramp(u, .06, .56), a = roll * PI / 180, c = specs[id].center ?? 7
   p.move('heart', c * sin(a), height + bounce + c * (1 - cos(a)))
   p.turn('heart', 0, 0, roll)
   const squash = strike(u, .63, .07) + .5 * strike(u, .8, .06)
   p.move('body', 0, 1 * hold(u, .05, .15, .5, .6) - 1.8 * squash)
   p.turn('body', 2 * strike(u, .66, .1))
   break
  }
  case 'bump': {
   // A wall stops the front; the machine jolts back and the body shakes off the hit.
   const jolt = strike(u, .12, .14), shake = (1 - ramp(u, .1, .8)) * wave(u, 0, 6)
   p.move('heart', 0, 0, 3 * ramp(u, .02, .16) * (1 - ramp(u, .3, .9)))
   p.turn('body', -3 * jolt + 1.2 * shake, 0, 1.5 * shake)
   p.move('body', 0, 0, -1 * jolt)
   break
  }
  case 'respawn': {
   // Lowered back onto the track: a drop, two bounces, then the springs settle.
   const dropping = u < .4
   const y = dropping ? 14 * (1 - (u / .4) ** 2) : 3 * max(0, sin(PI * (u - .4) / .18)) * (u < .58) + 1 * max(0, sin(PI * (u - .58) / .12)) * (u >= .58 && u < .7)
   p.move('heart', 0, y)
   const squash = strike(u, .41, .06) + .6 * strike(u, .59, .05) + .3 * strike(u, .71, .05)
   p.move('body', 0, .8 * (1 - ramp(u, .3, .4)) - 1.8 * squash)
   break
  }
  case 'item': {
   const lid = hold(u, .05, .25, .6, .85)
   p.turn('hatch', -70 * lid)
   p.move('body', 0, -.6 * strike(u, .32, .1))
   p.turn('body', -1 * strike(u, .32, .1))
   break
  }
  case 'showoff': {
   if (bike) {
    // A burnout: the front brake holds, the rear tyre smokes and the springs pump.
    const k = hold(u, .05, .15, .8, .95)
    vibrate(p, u, .2 + .35 * k, 24)
    p.move('body', 0, -1 * k * (.5 + .5 * wave(u, 0, 6)))
    p.turn('body', 1.5 * k)
    smokePose(p, id, u, 5, k)
    // The stationary rear tyre spins in place: six whole turns, so it blends out cleanly.
    p.turn('wheel_rear', -360 * 6 * ramp(u, .05, .9))
   } else {
    // Hydraulic hops, front then rear then side to side, and an engine rev.
    const hops = [.12, .3, .48, .66].map(at => strike(u, at, .08))
    p.move('body', 0, 2.6 * hops.reduce((a, b) => a + b))
    p.turn('body', 2 * hops[0] - 2 * hops[1], 0, 4 * hops[2] - 4 * hops[3])
    vibrate(p, u, .15 + .3 * hold(u, .74, .8, .88, .96), 20)
    p.turn('steering', 0, 0, 20 * wave(u, 0, 2) * hold(u, .7, .75, .92, 1))
   }
   break
  }
  case 'finish': {
   // A victory donut, then two hops on the springs.
   const turn = ramp(u, .05, .62)
   p.turn('heart', 0, 360 * turn)
   const lean = hold(u, .05, .2, .5, .62)
   if (bike) bikeLean(p, 24 * lean)
   else {
    p.turn('body', 0, 0, -5 * lean)
    for (const name of sides.map(side)) p.turn('knuckle_' + name, 0, 24 * lean)
   }
   const hops = strike(u, .75, .07) + strike(u, .88, .07)
   p.move('body', 0, 2.2 * hops)
   smokePose(p, id, u, 6, hold(u, .04, .12, .56, .66))
   break
  }
  case 'steer': steerPose(p, id, sweep(4 * u)); break
  case 'throttle': surgePose(p, id, sweep(4 * u)); break
  case 'drift_left': driftPose(p, id, u, -1); break
  case 'drift_right': driftPose(p, id, u, 1); break
 }
 // The roadster's antenna trails back with the airflow and whips on any jolt.
 if (specs[id].antenna) {
  const lean = {drive: 8, boost: 14, nitro: 20, air: 6, item: 8}[key] ?? 0
  const jolt = {bump: 16, land: 10, hit: 8, launch: 6, respawn: 8, spin: 6}[key] ?? 0
  const whip = key === 'boost' || key === 'nitro' ? hold(u, .15, .3, .7, .9) : 1
  p.turn('antenna', lean * whip - jolt * (1 - u) * wave(u, 0, 4) + (key === 'drive' ? 2 * wave(u, 0, 4) : 0), 0, key === 'idle' ? 1.5 * wave(u, 0, 2) : 0)
 }
 // Effects that this clip does not show stay folded away in its own keys.
 for (const name of solid(id).map(b => b.name)) {
  if (flames.test(name) && key !== 'boost' && key !== 'nitro') p.grow(name, .01)
 }
}

function track(id, key, length, step) {
 const count = Math.round(length / step), bones = {}
 for (let i = 0; i <= count; i++) {
  const p = poser(id)
  clipPose(p, id, key, i / count, length)
  for (const [bone, channels] of Object.entries(p.pose)) for (const [channel, value] of Object.entries(channels)) {
   ((bones[bone] ??= {})[channel] ??= {})[(i * step).toFixed(2)] = value.map(n => +n.toFixed(3) || 0)
  }
 }
 for (const [bone, channels] of Object.entries(bones)) {
  for (const [channel, values] of Object.entries(channels)) {
   const base = channel === 'scale' ? 1 : 0
   if (Object.values(values).every(v => v.every(n => n === base))) delete channels[channel]
  }
  if (!Object.keys(channels).length) delete bones[bone]
 }
 return bones
}

const circumference = D => PI * D / 16
export function kartClips(id) {
 const out = {}
 for (const clip of clipList(id)) {
  const {key, length, loop = 'hold_on_last_frame', step = length <= 1 ? .05 : .1} = clip
  const name = 'animation.modelling.' + id + '.' + key
  if (key === 'wheels') {
   // Each tyre turns by distance travelled: v.wheel_<n> accumulates in pre_animation.
   out[name] = {animation_length: length, loop: true, bones: Object.fromEntries(wheelBones(id).map(b => [b, {rotation: {'0.00': ['v.' + b, 0, 0], [length.toFixed(2)]: ['v.' + b, 0, 0]}}]))}
   continue
  }
  const entry = {animation_length: length, loop, bones: track(id, key, length, step)}
  if (key === 'steer') entry.anim_time_update = '2 + v.steer'
  if (key === 'throttle') entry.anim_time_update = '2 + v.throttle'
  if (key === 'drive') entry.anim_time_update = 'q.anim_time + q.delta_time * math.clamp(q.ground_speed / 4, 0.4, 2.5)'
  out[name] = entry
 }
 return out
}
export const kartTriggers = id => clipList(id).filter(c => c.trigger).map(c => c.key)
export const kartStates = id => clipList(id).filter(c => c.state).map(c => c.key)
export const kartLayers = id => clipList(id).filter(c => c.layer).map(c => c.key)

// --- Previews -----------------------------------------------------------------
// The previews compose what the game plays at once: the clip, the wheel layer at a
// demonstration speed and, for a layer, the driving state beneath it. Effects that
// the render controller hides stay out of the picture.
const wrap = a => ((a + 180) % 360 + 360) % 360 - 180
export function kartSampler(id, bones, clips) {
 const list = clipList(id), wheels = wheelBones(id)
 return (key, time) => {
  const clip = list.find(c => c.key === key), length = clip.animation_length ?? clip.length, u = time / length
  const pose = poseAt(bones, key === 'wheels' ? undefined : clips[key], time)
  if (clip.over) {
   const base = clips[clip.over]
   const under = poseAt(bones, base, time % base.animation_length)
   for (const [name, channels] of Object.entries(under)) for (const c of ['position', 'rotation']) channels[c].forEach((v, i) => { pose[name][c][i] += v })
  }
  let turns = clip.turns?.(u) ?? 0
  if (clip.over) turns = 2 * time / clips[clip.over].animation_length
  for (const name of wheels) pose[name].rotation[0] += wrap(360 * turns)
  const stage = clip.layer === 'drift' ? Math.min(3, 1 + Math.floor(3 * u)) : 0
  const smoke = clip.layer === 'drift' || (key === 'showoff' && isBike(id)) || key === 'finish'
  const visible = name => flames.test(name) ? key === 'boost' || key === 'nitro'
   : smokes.test(name) ? smoke
   : blues.test(name) ? stage === 2 : golds.test(name) ? stage === 3 : true
  return {pose, visible}
 }
}
export const kartWheelSizes = id => Object.fromEntries(wheelBones(id).map(name => [name, specs[id][name.includes('front') ? 'front' : 'rear'].D]))
export {wheelBones, specs as kartSpecs, isBike}
