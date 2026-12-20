// Kart racers move as machines: springs, wheels, linkages and sliding units, never as animals.
// Base states (idle, drive, reverse, airborne) blend into each other. Layer clips play on top at
// all times with MoLang weights or MoLang-driven time, so steering and drifting fade in and out:
//   wheels   time = distance rolled (one turn per second of clip), so wheel speed follows the kart
//   steer    time 0 = full left, 1 = straight, 2 = full right
//   lean     time 0 = braking, 1 = coasting, 2 = accelerating
//   drift_*  looping slide with weight v.drift_left / v.drift_right
//   sparks   time = seconds in the drift; stage one at 0.6 s, stage two at 1.6 s, flicker from 2 s
import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'

const {sin, cos, PI, max, min, abs} = Math
const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
const hold = (u, rise, peak, fall, end) => smooth((u - rise) / (peak - rise)) * (1 - smooth((u - fall) / (end - fall)))
const strike = (u, at, width) => max(0, 1 - abs(u - at) / width) ** 2
const pop = t => min(1, 5 * t) * (1 - t) * 1.2
const bounce = (u, at, depth) => depth * (strike(u, at, .12) - .35 * strike(u, at + .16, .1))
const span = (u, from, to) => min(1, max(0, (u - from) / (to - from)))

// Layer and action metadata shared with build.mjs, check.mjs and render.mjs.
export const layers = {
 wheels: {time: 'v.kart_roll'},
 steer: {time: '1 + v.kart_steer'},
 lean: {time: '1 + v.kart_lean'},
 drift_left: {weight: 'v.drift_left'},
 drift_right: {weight: 'v.drift_right'},
 sparks: {weight: 'v.drift_left + v.drift_right', time: 'v.drift_time < 2 ? v.drift_time : 2 + math.mod(v.drift_time - 2, 1)'}
}
// Event actions with the movement value they set while they run (null keeps the driving speed).
// Locked actions take the wheel from the driver, so steering and drifting fade out.
export const actions = {
 boost: {length: 1.6, speed: .45}, nitro: {length: 3.2, speed: .6},
 spin: {length: 1.6, speed: .05, locked: true}, launch: {length: 1.8, speed: .05, locked: true},
 slip: {length: 1.4, speed: .12, locked: true}, bump: {length: .9, speed: 0, locked: true},
 respawn: {length: 1.8, speed: 0, locked: true}, rev: {length: 2, speed: 0},
 finish: {length: 2.4, speed: null}, item: {length: 1.2, speed: null}
}
export const driveSpeed = .3

// A tyre's radius is the height of its pivot, since every tyre rests on the floor.
const tireRadius = ({bones}, name) => bones.find(b => b.name === name).pivot[1]
// Blocks rolled by the largest tyre during one wheels cycle; the client divides distance by this.
export function rollDistance(product) {
 const tires = product.bones.filter(b => b.name.startsWith('tire_')).map(b => tireRadius(product, b.name))
 const big = Math.max(...tires)
 const cycle = [1, 2, 3, 4, 5, 6, 7, 8].find(k => tires.every(r => Math.abs(k * big / r - Math.round(k * big / r)) < 1e-6))
 return +(cycle * 2 * Math.PI * big / 16).toFixed(4)
}

export function kartMotion(product) {
 const {bones, kart} = product
 const names = new Set(bones.map(b => b.name))
 const bike = !!kart.bike
 const has = name => names.has(name)
 const tires = bones.filter(b => b.name.startsWith('tire_')).map(b => b.name)
 const front = bones.filter(b => /^wheel_front/.test(b.name)).map(b => b.name)
 const sideOf = s => side(s)
 const smoke = s => [0, 1, 2].map(i => 'smoke_' + sideOf(s) + '_' + i)
 const housing = bones.find(b => b.name === 'smoke_left_0').pivot
 const rear = bones.find(b => /^tire_rear/.test(b.name)).pivot
 const radius = kart.radius
 // Barrel rolls turn about the middle of the rest silhouette and rise just enough to clear its corners.
 const corners = bones.flatMap(b => b.cubes.flatMap(c => [0, 1].flatMap(i => [0, 1].map(j => [c.origin[0] + i * c.size[0], c.origin[1] + j * c.size[1]]))))
 const centre = (Math.min(...corners.map(c => c[1])) + Math.max(...corners.map(c => c[1]))) / 2
 const clear = Math.max(...corners.map(([x, y]) => Math.hypot(x, y - centre))) - centre + 1
 const lean = bike ? 'frame' : 'heart'
 // A leaning tyre rests on its edge, half a tread width from the middle, so lift the frame by that much.
 const tilt = (p, roll) => {
  p.turn(lean, 0, 0, roll)
  if (bike) p.move(lean, 0, 1.6 * abs(sin(roll * PI / 180)))
 }
 // One wheels cycle rolls a whole number of turns on every tyre, so the wrap from 1 to 0 is seamless.
 const radii = Object.fromEntries(tires.map(name => [name, tireRadius(product, name)]))
 const big = Math.max(...Object.values(radii))
 const cycle = [1, 2, 3, 4, 5, 6, 7, 8].find(k => Object.values(radii).every(r => Math.abs(k * big / r - Math.round(k * big / r)) < 1e-6))
 const turns = name => Math.round(cycle * big / radii[name])
 // Offsets from the hidden housing to the back of the rear tyre at the floor.
 const out = s => [bike ? s * 1.2 : s * (abs(rear[0]) - abs(housing[0]) + .5), 1 - housing[1], rear[2] - housing[2] + radius * .7]
 const puffs = (p, list, u, {cycles = 1, strength = 1, travel = [0, 0, 0], start = [0, 0, 0]} = {}) => list.forEach((name, i) => {
  if (!has(name)) return
  const t = ((cycles * u + i / list.length) % 1 + 1) % 1, k = max(0, strength * pop(t))
  p.grow(name, k)
  p.move(name, ...start.map((v, j) => (k > .01 ? v : 0) + travel[j] * t))
 })
 const exhaust = (p, u, o = {}) => puffs(p, ['puff_0', 'puff_1'], u, {travel: [0, 1.5, 6], start: [0, 0, 2.5], ...o})
 const smokes = (p, u, s, o = {}) => puffs(p, smoke(s), u, {travel: [s * 1.5, 3, 5], start: out(s), ...o})
 const body = (p, y = 0, pitch = 0, roll = 0, yaw = 0) => {
  p.move('body', 0, y)
  p.turn('body', pitch, yaw, roll)
 }
 const vibrate = (p, u, amount, cycles = 16) => body(p, amount * wave(u, 0, cycles), .25 * amount * wave(u, .3, cycles / 2), .3 * amount * wave(u, .1, cycles / 4))
 const stand = (p, down) => {
  if (!has('stand')) return
  p.turn('stand', 60 * down, 0, 20 * down)
  tilt(p, 7 * down)
  if (down > .01) p.land(1)
 }
 const deploy = (p, k) => {
  p.move('booster', 0, -.5 * k, 5.5 * k)
 }
 const pods = (p, k) => {
  for (const s of sides) {
   p.move('pod_' + sideOf(s), s * (bike ? 2.4 : 3.2) * k, 0, 1.5 * k)
   p.turn('pod_' + sideOf(s), 0, -s * 12 * k)
  }
 }
 const flames = (p, u, k, names, length, cycles = 10) => {
  for (const [i, name] of names.entries()) {
   const k2 = k * (1 + .18 * wave(u, i * .25, cycles))
   p.grow(name, k > .01 ? min(1.4, .6 + .6 * k) : 0, k > .01 ? min(1.4, .6 + .6 * k) : 0, k2 * length)
   p.move(name, 0, 0, k > .01 ? 2 + 1.2 * length * k : 0)
  }
 }
 const boostFlames = ['flame_left', 'flame_right'], nitroJets = ['jet_left', 'jet_right']
 const spinTrim = (p, angle) => has('trim') && p.turn('trim', 0, angle)

 const motion = {
  clips: [
   {key: 'idle', length: 2, loop: true}, {key: 'drive', length: 1, loop: true, travel: true},
   {key: 'reverse', length: 1, loop: true}, {key: 'airborne', length: 1, loop: true}, {key: 'land', length: .6},
   {key: 'wheels', length: 1, layer: true}, {key: 'steer', length: 2, layer: true}, {key: 'lean', length: 2, layer: true},
   {key: 'drift_left', length: 1, loop: true, layer: true}, {key: 'drift_right', length: 1, loop: true, layer: true},
   {key: 'sparks', length: 3, layer: true},
   ...Object.entries(actions).map(([key, {length}]) => ({key, length, trigger: true})),
   {key: 'showoff', length: 2.6, gesture: true}, {key: 'hit', length: .4}, {key: 'death', length: 2.4}
  ],
  idle(p, u) {
   vibrate(p, u, .14)
   stand(p, 1)
   exhaust(p, u, {cycles: 2, strength: .8})
  },
  drive(p, u) {
   body(p, .22 * wave(u, 0, 6) + .12 * wave(u, .2, 2), .35 * wave(u, .1, 2), .35 * wave(u, .4, 3))
   exhaust(p, u, {cycles: 3, travel: [0, 1, 8]})
  },
  reverse(p, u) {
   body(p, .14 * wave(u, 0, 4), -.6, .2 * wave(u, .3, 2))
   exhaust(p, u, {cycles: 2, strength: .8, travel: [0, 1.5, 3]})
  },
  airborne(p, u) {
   body(p, 1.1 + .1 * wave(u), .4 * wave(u, .25), .5 * wave(u, .1))
  },
  land(p, u) {
   body(p, 1.1 * (1 - smooth(u / .15)) - bounce(u, .2, 1.8) * (bike ? .7 : 1), -1.2 * strike(u, .22, .2))
   smokes(p, min(1, u * 1.6), 1, {strength: 1.1 * (1 - smooth((u - .5) / .5)), cycles: 1})
   smokes(p, min(1, u * 1.6), -1, {strength: 1.1 * (1 - smooth((u - .5) / .5)), cycles: 1})
  },
  wheels(p, u) {
   for (const name of tires) p.turn(name, -360 * turns(name) * u)
   // The trim spinner turns as the kart rolls, so state blends never unwind it.
   spinTrim(p, 360 * cycle * u)
  },
  steer(p, t) {
   const s = 2 * t - 1
   for (const name of front) p.turn(name, 0, (bike ? 14 : 26) * s)
   if (has('steering')) p.turn('steering', 0, 0, -80 * s)
   if (bike) tilt(p, 24 * s)
   else body(p, 0, 0, -2.5 * s)
  },
  lean(p, t) {
   const a = 2 * t - 1
   body(p, -.3 * abs(a), (bike ? 1.2 : 1.8) * a)
   if (has('stand')) p.move('body', 0, 0, .3 * a)
  },
  drift(p, u, s) {
   p.turn('heart', 0, (bike ? 18 : 24) * s)
   if (bike) tilt(p, 12 * s)
   for (const name of front) p.turn(name, 0, -(bike ? 14 : 38) * s)
   if (has('steering')) p.turn('steering', 0, 0, 120 * s)
   body(p, .12 * wave(u, 0, 8), 0, bike ? 0 : -2.5 * s + .3 * wave(u, .2, 4))
   for (const e of sides) smokes(p, u, e, {cycles: 2, strength: e === s ? 1.5 : 2})
  },
  drift_left(p, u) { motion.drift(p, u, -1) },
  drift_right(p, u) { motion.drift(p, u, 1) },
  sparks(p, t) {
   const time = 3 * t
   const one = smooth((time - .6) / .3) * (1 - .6 * smooth((time - 1.6) / .3)), two = smooth((time - 1.6) / .3)
   const flicker = time >= 2 ? .25 * wave(time - 2, 0, 5) : 0
   for (const s of sides) {
    const [x, y, z] = out(s)
    const name = i => 'spark_' + sideOf(s) + '_' + i
    p.grow(name(0), one > .01 ? max(.01, 1 + .6 * one + flicker) : 0)
    p.move(name(0), ...(one > .01 ? [x, y, z + 1] : [0, 0, 0]))
    p.grow(name(1), two > .01 ? max(.01, .5 + .8 * two + flicker) : 0)
    p.move(name(1), ...(two > .01 ? [x, y + .4, z + 1.5] : [0, 0, 0]))
   }
  },
  boost(p, u) {
   const k = hold(u, 0, .16, .74, .94), f = hold(u, .14, .22, .66, .76)
   body(p, .15 * wave(u, 0, 14), 1.4 * f, .2 * wave(u, .2, 6))
   p.move('body', 0, 0, .6 * f)
   deploy(p, k)
   flames(p, u, f, boostFlames, 1)
   exhaust(p, u, {cycles: 3, strength: 1.2, travel: [0, 1, 9]})
   spinTrim(p, 360 * 2 * smooth(u))
  },
  nitro(p, u) {
   const k = hold(u, 0, .08, .86, .96), k2 = hold(u, .1, .2, .74, .86)
   const f = hold(u, .07, .12, .8, .86), j = hold(u, .2, .26, .7, .78)
   body(p, .2 * wave(u, 0, 28), 2 * f + 1 * j, .3 * wave(u, .2, 12))
   p.move('body', 0, 0, .6 * f + .5 * j)
   deploy(p, k)
   pods(p, k2)
   flames(p, u, f, boostFlames, 1.2, 20)
   flames(p, u, j, nitroJets, 2.4, 20)
   exhaust(p, u, {cycles: 6, strength: 1.3, travel: [0, 1, 10]})
   spinTrim(p, 360 * 4 * smooth(u))
  },
  spin(p, u) {
   const turn = smooth(span(u, .02, .8))
   p.turn('heart', 0, 720 * turn)
   tilt(p, (bike ? 8 : 3) * sin(PI * turn) * wave(u, 0, 3))
   body(p, -.6 * sin(PI * turn) + bounce(u, .84, .8), 0, (bike ? 0 : 4) * sin(PI * turn))
   for (const s of sides) smokes(p, u, s, {cycles: 3, strength: 1.3 * (1 - smooth((u - .7) / .3))})
   spinTrim(p, 720 * turn)
  },
  launch(p, u) {
   const air = span(u, .05, .62), up = sin(PI * air), roll = 360 * smooth((air - .15) / .7), a = roll * PI / 180
   // Roll about the kart's middle instead of the floor pivot, lifted just clear of the floor.
   p.move('heart', centre * sin(a), clear * up + centre * (1 - cos(a)))
   p.turn('heart', 0, 0, roll)
   body(p, 1.1 * up - bounce(u, .67, 2), 0)
   spinTrim(p, 1080 * smooth(air))
   for (const s of sides) smokes(p, u, s, {cycles: 1, strength: u > .6 ? 1.2 * (1 - smooth((u - .6) / .4)) : 0})
  },
  slip(p, u) {
   const fade = (1 - smooth((u - .55) / .4))
   p.turn('heart', 0, 34 * wave(u, 0, 2) * fade)
   if (bike) tilt(p, 10 * wave(u, .1, 2) * fade)
   body(p, .2 * wave(u, 0, 10), 0, (bike ? 0 : -3) * wave(u, 0, 2) * fade)
   for (const name of front) p.turn(name, 0, -20 * wave(u, .1, 2) * fade)
   for (const s of sides) smokes(p, u, s, {cycles: 3, strength: 1 * fade})
  },
  bump(p, u) {
   const hitK = strike(u, .12, .14), back = hold(u, .1, .3, .5, .9)
   p.move('heart', 0, 0, 2.5 * back)
   body(p, -.4 * hitK, -4 * hitK + 1.2 * strike(u, .32, .14), (bike ? 0 : 2) * strike(u, .3, .2))
   p.move('body', 0, 0, 1.4 * hitK)
   if (bike) tilt(p, 5 * strike(u, .35, .3))
   exhaust(p, u, {cycles: 2, strength: 1.2, travel: [0, 2, 5]})
  },
  respawn(p, u) {
   const drop = span(u, 0, .42)
   p.move('heart', 0, 8 * (1 - drop * drop))
   body(p, 1.1 * (1 - smooth((u - .4) / .08)) - bounce(u, .46, 2) - bounce(u, .7, .6), 0)
   spinTrim(p, 720 * smooth(u))
   for (const s of sides) smokes(p, u, s, {cycles: 1, strength: u > .42 ? 1.2 * (1 - smooth((u - .42) / .5)) : 0})
  },
  rev(p, u) {
   const pulses = [.15, .45, .75].reduce((sum, at) => sum + strike(u, at, .14), 0)
   body(p, -.4 * pulses + .1 * wave(u, 0, 24), 1.4 * pulses, .6 * pulses * wave(u, 0, 12))
   exhaust(p, u, {cycles: 6, strength: .8 + .8 * pulses, travel: [0, 2, 6]})
   stand(p, 1 - smooth(u / .3) + smooth((u - .7) / .3))
   spinTrim(p, 360 * 3 * u)
  },
  finish(p, u) {
   const up = hold(u, .04, .2, .82, .98), hop = strike(u, .3, .1) + strike(u, .5, .1)
   p.move('mast', 0, 7 * up)
   p.turn('pennant', 0, (25 + 12 * wave(u, 0, 6)) * up)
   body(p, 1.6 * hop - .5 * (strike(u, .38, .06) + strike(u, .58, .06)), 0)
   spinTrim(p, 360 * 3 * smooth(u))
   exhaust(p, u, {cycles: 3, strength: 1})
  },
  item(p, u) {
   const lid = hold(u, .02, .2, .7, .9), rise = hold(u, .14, .3, .62, .8), kick = strike(u, .42, .08)
   p.turn('hatch', -100 * lid)
   p.move('launcher', 0, 3.6 * rise, 1.2 * kick)
   p.turn('launcher', 6 * rise - 4 * kick)
   body(p, -.4 * kick, -1 * kick)
  },
  showoff(p, u) {
   const pump = [.12, .32, .52].reduce((sum, at) => sum + strike(u, at, .09), 0)
   const tilt = hold(u, .62, .72, .82, .92)
   body(p, 2.2 * pump - .4 * strike(u, .7, .05) + .1 * wave(u, 0, 20), 0, (bike ? 0 : 5) * tilt * wave(u, .1, 2))
   if (bike) body(p, 0, 0, 0, 0)
   spinTrim(p, 360 * 4 * smooth(u))
   exhaust(p, u, {cycles: 5, strength: .6 + .9 * pump})
   stand(p, 1)
  },
  hit(p, u) {
   const k = sin(PI * u)
   body(p, -.4 * k, -2 * k, 5 * k, 3 * k)
  },
  death(p, u) {
   const cough = [.08, .22, .36].reduce((sum, at) => sum + strike(u, at, .06), 0)
   const sag = smooth(span(u, .4, .7))
   exhaust(p, u, {cycles: 4, strength: 1.4 * (1 - smooth((u - .3) / .2)), travel: [0, 2, 4]})
   if (bike) {
    stand(p, 1 - sag)
    tilt(p, 82 * smooth(span(u, .45, .75)) - 3 * strike(u, .8, .06))
    body(p, .3 * cough, 0)
    for (const name of front) p.turn(name, 0, 20 * sag)
    p.land(smooth(span(u, .45, .75)))
   } else {
    body(p, .3 * cough - 1.4 * sag, -2 * sag, 3 * sag)
    const knock = has('wheel_front_left') ? 'wheel_front_left' : front[0]
    p.turn(knock, 0, 12 * sag, -14 * sag)
    p.turn('heart', 0, 0, 2 * strike(u, .72, .06))
   }
   spinTrim(p, 360 * smooth(u / .6))
  }
 }
 return motion
}

// Offline previews: the game adds these layers on top of the state clips, so the reels do too.
// Each base clip gets a preview wheel speed in turns per second; one-shot clips integrate it.
const wheelSpeed = {
 idle: 0, drive: 2, reverse: -1, airborne: 1, land: 1, wheels: 0, steer: 1, lean: 1, drift_left: 2, drift_right: 2, sparks: 2,
 boost: 3, nitro: 4, spin: 1, launch: .5, slip: 1.5, bump: 0, respawn: 0, rev: 0, finish: 1, item: 1, showoff: 0, hit: 0, death: 0
}
export function previewLayers(key, time, length) {
 const list = []
 const turns = (wheelSpeed[key] ?? 0) * time
 if (key !== 'wheels') list.push(['wheels', ((turns % 1) + 1) % 1])
 const loop = t => ['drive', (t % 1)]
 if (key === 'steer') list.push(loop(time))
 if (key === 'lean') list.push(loop(time))
 if (key.startsWith('drift_')) list.push(loop(time), ['steer', key === 'drift_left' ? 0 : 2], ['sparks', min(2.95, time * 1.5)])
 if (key === 'sparks') list.push(loop(time), ['steer', 2], ['drift_right', time % 1])
 return list
}

// Bedrock adds the rotation and position of every playing animation and multiplies scale.
export function compose(poses) {
 const out = {}
 for (const pose of poses) for (const [name, {position, rotation, scale}] of Object.entries(pose)) {
  const into = out[name] ??= {position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1]}
  for (let i = 0; i < 3; i++) {
   into.position[i] += position[i]
   into.rotation[i] += rotation[i]
   into.scale[i] *= scale[i]
  }
 }
 return out
}
// Layer combinations a driver can reach: every base state under full steering lock, braking and
// accelerating, both drifts with sparks, and every unlocked action under steering and drifting.
export function layerCombos(clips) {
 const combos = []
 const bases = [['idle', 0], ['idle', 1], ['drive', 0], ['drive', .5], ['reverse', .5], ['airborne', .5]]
 const drifts = [[['drift_left', .25], ['steer', 0], ['sparks', 2.5]], [['drift_right', .75], ['steer', 2], ['sparks', 2.5]]]
 for (const base of bases) for (const steer of [0, 1, 2]) for (const lean of [0, 1, 2]) {
  combos.push([base, ['wheels', .3], ['steer', steer], ['lean', lean]])
 }
 for (const t of [0, .25, .5, .75]) for (const drift of drifts) for (const lean of [0, 2]) combos.push([['drive', t], ['wheels', t], ['lean', lean], ...drift])
 for (const [key, {length, locked}] of Object.entries(actions)) {
  if (locked) continue
  for (let i = 0; i <= 8; i++) {
   const t = length * i / 8
   for (const steer of [0, 2]) combos.push([[key, t], ['wheels', .6], ['steer', steer], ['lean', 2]])
   for (const drift of drifts) combos.push([[key, t], ['wheels', .6], ...drift])
  }
 }
 return combos.filter(list => list.every(([key]) => clips[key]))
}
