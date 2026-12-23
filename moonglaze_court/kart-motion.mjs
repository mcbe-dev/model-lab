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
import {vertices, bounds} from './rig.mjs'
import {wave, smooth, hold, strike, ramp, stops, accent, wobble, drop} from './curves.mjs'
import {karts} from './karts/index.mjs'

const {sin, cos, exp, PI, max, min, abs} = Math
// The shell rides on damped springs. `sprung` gives their travel at time t under a changing load, so
// every push overshoots once and settles; `thump` is the answer to a single blow, with a first peak of 1.
const period = .46, damping = .32
function sprung(t, load) {
 const w = 2 * PI / period, step = .01
 let x = 0, v = 0
 for (let s = 0; s < t - 1e-6; s += step) {
  v += step * (w * w * (load(s) - x) - 2 * damping * w * v)
  x += step * v
 }
 return x
}
const thump = (t, at) => 1.5 * wobble(t, at, 1 / period, damping * 2 * PI / period)
// A blow on the springs, in seconds: up to 1 within `rise`, then a swing back and forth that dies out.
const jolt = (t, at, rise, period, fade) => t < at ? ramp(t, at - rise, at) : exp(-fade * (t - at)) * cos(2 * PI * (t - at) / period)
// Turns done by a spinner that speeds up from t0 to t1, holds, and runs down from t2 to t3: 0 to 1.
const whirl = (t, t0, t1, t2, t3) => {
 const up = min(max(t - t0, 0), t1 - t0), even = min(max(t - t1, 0), t2 - t1), down = min(max(t - t2, 0), t3 - t2)
 return (up * up / (2 * (t1 - t0)) + even + down - down * down / (2 * (t3 - t2))) / ((t1 - t0 + t3 - t2) / 2 + t2 - t1)
}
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
 spin: {length: 1.8, speed: .05, locked: true}, launch: {length: 1.8, speed: .05, locked: true},
 slip: {length: 1.4, speed: .12, locked: true}, bump: {length: .9, speed: 0, locked: true},
 respawn: {length: 1.8, speed: 0, locked: true}, rev: {length: 2, speed: 0},
 finish: {length: 3, speed: null}, item: {length: 1.4, speed: null}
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
 const body = (p, y = 0, pitch = 0, roll = 0, yaw = 0) => {
  p.move('body', 0, y)
  p.turn('body', pitch, yaw, roll)
 }
 const stand = (p, down) => {
  if (!has('stand')) return
  p.turn('stand', 60 * down, 0, 20 * down)
  tilt(p, 7 * down)
  if (down > .01) p.land(1)
 }
 const deploy = (p, k) => {
  p.move('booster', 0, -.5 * k, 5.5 * k)
 }
 // `open` tells how far a pod is out; the right one follows the left a beat later.
 const pods = (p, open) => {
  for (const s of sides) {
   const k = open(s < 0 ? 0 : .05)
   p.move('pod_' + sideOf(s), s * (bike ? 2.4 : 3.2) * k, 0, 1.5 * k)
   p.turn('pod_' + sideOf(s), 0, -s * 12 * k)
  }
 }
 const spinTrim = (p, angle) => has('trim') && p.turn('trim', 0, angle)
 // The chassis may tilt, but the tyres stay on the floor: shift every knuckle until its tyre touches.
 const ground = p => {
  for (const name of tires) {
   const {low} = bounds(vertices(bones, p.pose, bone => bone.name === name))
   p.move(name.replace('tire', 'wheel'), 0, -low[1])
  }
 }

 // A broken front left corner: the chassis tips onto it, then the shell sags over the axles.
 // The fall stops early on a kart whose nose reaches the floor first.
 const slump = (p, snap, sag, reach = floor) => {
  p.move('heart', 0, -.2 * snap * reach)
  p.turn('heart', -4.8 * snap * reach, 0, -5.4 * snap * reach)
  body(p, -(.4 * snap + sag) * reach, -1.4 * sag * reach, -1.6 * sag * reach)
 }
 const slumped = reach => {
  const p = {pose: {}, turn: (name, ...v) => add(name, 'rotation', [-v[0], v[1], -v[2]]), move: (name, x = 0, y = 0, z = 0) => add(name, 'position', [x, y, z])}
  const add = (name, channel, v) => {
   const at = (p.pose[name] ??= {})[channel] ??= [0, 0, 0]
   v.forEach((n, i) => at[i] += n)
  }
  slump(p, 1, 1, reach)
  return bounds(vertices(bones, p.pose, bone => !/^(wheel|tire)/.test(bone.name))).low[1]
 }
 let floor = 1
 while (!bike && floor > .3 && slumped(floor) < .1) floor -= .05
 // Every clip function gets the progress u in 0..1 and the time t in seconds.
 const motion = {
  fine: true,
  clips: [
   {key: 'idle', length: 2, loop: true}, {key: 'drive', length: 1, loop: true, travel: true},
   {key: 'reverse', length: 1, loop: true}, {key: 'airborne', length: 1, loop: true}, {key: 'land', length: .6},
   {key: 'wheels', length: 1, layer: true}, {key: 'steer', length: 2, layer: true}, {key: 'lean', length: 2, layer: true},
   {key: 'drift_left', length: 1, loop: true, layer: true}, {key: 'drift_right', length: 1, loop: true, layer: true},
   {key: 'sparks', length: 3, layer: true},
   ...Object.entries(actions).map(([key, {length}]) => ({key, length, trigger: true})),
   {key: 'showoff', length: 3, gesture: true}, {key: 'hit', length: .4}, {key: 'death', length: 2.6}
  ],
  idle(p, u) {
   stand(p, 1)
  },
  drive(p, u) {
  },
  reverse(p, u) {
  },
  airborne(p, u) {
   body(p, 1.1 + .1 * wave(u), .4 * wave(u, .25), .5 * wave(u, .1))
  },
  // The shell arrives high on its springs, dives through them and swings out twice.
  land(p, u, t) {
   const y = stops(t, [[0, 1.1], [.11, -2.1], [.27, 1], [.4, -.5], [.5, .2], [.6, 0]])
   body(p, y * (bike ? .75 : 1), stops(t, [[.02, 0], [.13, -2.4], [.3, 1.5], [.44, -.6], [.58, 0]]))
  },
  wheels(p, u) {
   for (const name of tires) p.turn(name, -360 * turns(name) * u)
   // The trim spinner turns as the kart rolls, so state blends never unwind it.
   spinTrim(p, 360 * cycle * u)
  },
  // The inner front wheel turns further. A car body rolls out of the turn and dips on its nose, the
  // cycle leans into it; both press down on their springs.
  steer(p, t) {
   const s = 2 * t - 1, load = s * s
   for (const name of front) p.turn(name, 0, (bike ? 12 : 26 * (name.endsWith(side(-Math.sign(s))) ? 1.12 : .86)) * s)
   if (has('steering')) p.turn('steering', 0, 0, -80 * s)
   if (bike) tilt(p, 24 * s)
   body(p, -.25 * load, -.5 * load, bike ? 0 : -2.7 * s)
  },
  // Braking throws the shell forward and dips the nose, accelerating squats it on the tail.
  lean(p, t) {
   const a = 2 * t - 1
   body(p, -.15 * abs(a), (bike ? 1.5 : a < 0 ? 2.6 : 2.2) * a)
   p.move('body', 0, 0, (bike ? .2 : .4) * a)
  },
  // The tail hangs out while the front wheels steer against the slide. Once a second the tail steps
  // out a little further, the driver corrects, and the loaded shell follows late on its springs.
  drift(p, u, s) {
   const slide = wave(u, .1), catchUp = wave(u, .22), sway = wave(u, .34)
   p.turn('heart', 0, ((bike ? 18 : 23) + 2 * slide) * s)
   if (bike) tilt(p, (10.8 + 1.2 * sway) * s)
   for (const name of front) p.turn(name, 0, -(bike ? 19 + catchUp : (name.endsWith(side(Math.sign(s))) ? 45 : 43) + 3 * catchUp) * s)
   if (has('steering')) p.turn('steering', 0, 0, (150 + 10 * catchUp) * s)
   body(p, -.3 - .2 * sway, .4 * sway, bike ? 0 : (-1.9 - .4 * sway) * s)
  },
  drift_left(p, u) { motion.drift(p, u, -1) },
  drift_right(p, u) { motion.drift(p, u, 1) },
  sparks() {},
  // The deck takes the weight of the ram, the unit runs out and latches, and only then it fires: the kick
  // squats the shell on its tail. Cut off, the shell rocks forward and the unit runs home.
  boost(p, u, t) {
   body(p, stops(t, [[0, 0], [.08, -.5], [.18, .2], [.32, -.4], [.5, -.15], [1.1, -.15], [1.22, .3], [1.4, 0]]),
    stops(t, [[0, 0], [.08, -.7], [.24, .3], [.33, 2.6], [.5, 1.3], [1.1, 1.3], [1.23, -1], [1.38, .3], [1.5, 0]]))
   p.move('body', 0, 0, stops(t, [[.24, 0], [.32, 1.1], [.5, .6], [1.1, .6], [1.24, -.3], [1.42, 0]]))
   deploy(p, stops(t, [[.06, 0], [.19, 1.07], [.27, 1], [1.14, 1], [1.42, 0]]))
   spinTrim(p, 720 * ramp(t, .1, 1.45))
  },
  // The same start, then the pods swing out one after the other and light the second, harder stage.
  // They fold before the unit runs home.
  nitro(p, u, t) {
   body(p, stops(t, [[0, 0], [.1, -.5], [.24, .2], [.42, -.4], [.6, -.15], [.8, -.7], [1.05, -.3], [2.38, -.3], [2.6, .3], [2.84, -.1], [3.1, 0]]),
    stops(t, [[0, 0], [.1, -.7], [.32, .3], [.43, 2.4], [.62, 1.1], [.79, 3.6], [1.05, 1.9], [2.36, 1.9], [2.6, -1.2], [2.82, .4], [3.02, -.3], [3.18, 0]]))
   p.move('body', 0, 0, stops(t, [[.34, 0], [.43, .9], [.62, .5], [.79, 1.4], [1.05, .9], [2.36, .9], [2.6, -.4], [2.84, 0]]))
   deploy(p, stops(t, [[.08, 0], [.24, 1.07], [.33, 1], [2.72, 1], [3.04, 0]]))
   pods(p, late => stops(t, [[.46 + late, 0], [.58 + late, 1.1], [.66 + late, 1], [2.4 + late, 1], [2.64 + late, 0]]))
   spinTrim(p, 1440 * ramp(t, .1, 3.1))
  },
  // A flick the wrong way, two turns that lose speed, and a stop that rocks the shell on its springs.
  // While it slides the shell keeps leaning the way the kart was going, whatever way the nose points.
  spin(p, u, t) {
   const angle = stops(t, [[0, 0], [.16, -9]]) + 737 * whirl(t, .14, .44, .86, 1.52) - 8 * ramp(t, 1.52, 1.72)
   const slide = t < 1.42 ? ramp(t, .16, .4) : jolt(t, 1.42, .1, .42, 6) * (1 - ramp(t, 1.7, 1.8)), a = angle * PI / 180
   p.turn('heart', 0, angle)
   for (const name of front) p.turn(name, 0, (bike ? .5 : 1) * stops(t, [[0, 0], [.16, -12], [.4, 28], [1, 28], [1.38, -18], [1.7, 0]]))
   if (has('steering')) p.turn('steering', 0, 0, stops(t, [[0, 0], [.16, 40], [.4, -90], [1, -90], [1.38, 60], [1.7, 0]]))
   body(p, -.5 * abs(slide), -3 * slide * cos(a), bike ? 0 : -3.6 * slide * sin(a))
   if (bike) tilt(p, stops(t, [[0, 0], [.16, -5], [.5, 17], [1.1, 14], [1.48, -4], [1.66, 1.5], [1.8, 0]]))
   spinTrim(p, 720 * ramp(t, .1, 1.7))
  },
  // Pressed onto its springs, thrown up, one roll about its own middle, then a slam that lands on the
  // left wheels first and rebounds twice. The middle flies a free arc; only the last tyre touch lifts it.
  launch(p, u, t) {
   const off = .18, down = 1.12, air = span(t, off, down)
   const roll = 354 * ramp(air, .06, .94) + 6 * drop(t, down - .02, down + .08), a = roll * PI / 180
   const arc = 4 * clear * air * (1 - air) + centre * (1 - cos(a)), low = min(...corners.map(([x, y]) => y * cos(a) - x * sin(a)))
   p.move('heart', centre * sin(a), max(arc, -low + min(...corners.map(([, y]) => y))))
   p.turn('heart', stops(t, [[.34, 0], [.62, 5], [.95, -2], [down, 0]]), 0, roll)
   for (const name of front) p.turn(name, 0, (bike ? .5 : 1) * stops(t, [[off, 0], [.5, 20], [.9, -14], [1.1, -6], [1.3, 0]]))
   body(p, stops(t, [[0, 0], [.15, -2], [.3, 1.7], [1.05, 1.5], [1.23, -2.2], [1.4, 1.6], [1.56, -.7], [1.68, .25], [1.8, 0]]),
    stops(t, [[1.1, 0], [1.24, -2.2], [1.42, 1.4], [1.58, -.5], [1.7, 0]]), (bike ? 0 : 1) * stops(t, [[1.08, 0], [1.2, 3.4], [1.38, -2], [1.54, .8], [1.68, 0]]))
   if (bike) tilt(p, stops(t, [[1.16, 0], [1.3, 6], [1.48, -3.5], [1.64, 1.2], [1.78, 0]]))
   spinTrim(p, 720 * ramp(t, .2, 1.7))
  },
  // The tail lets go, swings across and back with less each time, and the front wheels chase it.
  slip(p, u, t) {
   const swing = s => stops(s, [[0, 0], [.24, 32], [.58, -25], [.88, 13], [1.12, -4], [1.32, 0]])
   const chase = -.95 * swing(t - .05), load = sprung(t, s => swing(s) / 32) * (1 - ramp(t, 1.2, 1.4))
   p.turn('heart', 0, swing(t))
   p.move('heart', -3 * swing(t - .08) / 32)
   for (const name of front) p.turn(name, 0, (bike ? .5 : 1) * chase)
   if (has('steering')) p.turn('steering', 0, 0, -3 * chase)
   if (bike) tilt(p, 10 * load)
   body(p, -.4 * abs(load), -.8 * abs(load), bike ? 0 : -3.4 * load)
  },
  // The nose meets a wall: the shell runs on over the stopped axles, then throws the kart back on its
  // rolling tyres, and it creeps up to its place again.
  bump(p, u, t) {
   const back = stops(t, [[0, 0], [.07, -.5], [.3, 3], [.42, 3], [.84, 0]])
   p.move('heart', 0, 0, back)
   for (const name of tires) p.turn(name, back / radii[name] * 180 / PI)
   p.turn('heart', 0, stops(t, [[.04, 0], [.2, 5], [.42, 4], [.8, 0]]))
   for (const name of front) p.turn(name, 0, (bike ? .6 : 1) * stops(t, [[.04, 0], [.14, -20], [.5, -13], [.84, 0]]))
   body(p, stops(t, [[0, 0], [.1, -1.2], [.27, 1.3], [.44, -.7], [.6, .3], [.76, 0]]),
    stops(t, [[0, 0], [.1, -4], [.3, 3.2], [.48, -1.5], [.66, .6], [.82, 0]]), (bike ? 0 : 1) * stops(t, [[.03, 0], [.14, 3], [.34, -2], [.54, .8], [.72, 0]]))
   p.move('body', 0, 0, stops(t, [[0, 0], [.09, -1.4], [.3, 1], [.5, -.3], [.66, 0]]))
   if (bike) tilt(p, stops(t, [[.04, 0], [.2, 7], [.42, -4], [.62, 1.5], [.8, 0]]))
  },
  // Drawn up off the track with the wheels hanging, held still for a moment, dropped, and caught by the springs.
  respawn(p, u, t) {
   const fall = drop(t, .58, .84)
   p.move('heart', 0, 8 * ramp(t, .1, .42) * (1 - fall))
   p.turn('heart', stops(t, [[.12, 0], [.4, 3], [.58, -1], [.8, 0]]), 0, stops(t, [[.12, 0], [.36, -3], [.58, 2], [.8, 0]]))
   body(p, stops(t, [[0, 0], [.12, -1.2], [.3, 1.7], [.8, 1.5], [.94, -2.2], [1.12, 1.5], [1.29, -.7], [1.42, .25], [1.56, 0]]),
    stops(t, [[.82, 0], [.95, -2.4], [1.14, 1.6], [1.32, -.6], [1.46, 0]]))
   if (bike) tilt(p, stops(t, [[.84, 0], [1, 5], [1.2, -2.5], [1.38, 1], [1.54, 0]]))
   spinTrim(p, 720 * ramp(t, .2, 1.8))
  },
  // Three blips of the throttle, the last one held: the tail squats against the brakes, the engine
  // torque leans the shell, and each release rocks it back.
  rev(p, u, t) {
   const throttle = s => .6 * hold(s, .12, .22, .34, .44) + .75 * hold(s, .58, .68, .8, .9) + hold(s, 1.02, 1.14, 1.44, 1.54)
   const k = sprung(t, throttle) * (1 - ramp(t, 1.85, 2))
   body(p, -.35 * k, 2.7 * k, (bike ? 1 : 2.4) * k)
   p.move('body', 0, 0, .8 * k)
   if (bike) {
    tilt(p, 3.5 * k)
    p.turn('wheel_front', 0, 6 * k)
   }
   spinTrim(p, 180 * ramp(t, .1, .7) + 180 * ramp(t, .55, 1.2) + 360 * ramp(t, 1, 2))
  },
  // The flag shoots up and unfolds, waves slowly over two hops on the springs, then folds and drops.
  finish(p, u, t) {
   p.move('mast', 0, stops(t, [[.04, 0], [.32, 7], [.46, 6.4], [2.4, 6.4], [2.7, 0]]))
   p.turn('pennant', 0, hold(t, .28, .42, 2.1, 2.36) * (6 + 32 * wave(t, .3 / .9, 1 / .9)))
   const hop = at => stops(t - at, [[-.26, 0], [-.12, -1.3], [.08, 2.3], [.28, -1.2], [.44, .5], [.6, 0]])
   const [a, b] = [hop(.62), hop(1.36)], roll = bike ? 1 : 1.7
   body(p, a + b, bike ? 1.2 * (a - b) : 0, roll * (max(0, a) - max(0, b)))
   if (bike) tilt(p, 2 * (max(0, a) - max(0, b)))
   body(p, -.4 * thump(t, 2.68))
   spinTrim(p, 360 * 3 * smooth(u))
  },
  // Lid up, launcher up, a short aim, the shot with its recoil through the springs, launcher down, lid shut.
  item(p, u, t) {
   const lid = stops(t, [[0, 0], [.16, 100], [.26, 92], [.98, 92], [1.14, 0], [1.21, 8], [1.28, 0]])
   const kick = accent(t, .58, .05, .2)
   p.turn('hatch', -lid)
   p.move('launcher', 0, stops(t, [[.12, 0], [.32, 4], [.42, 3.6], [.78, 3.6], [.98, 0]]), 1.4 * kick)
   p.turn('launcher', 5 * kick)
   const recoil = thump(t, .53), clap = .5 * thump(t, .3) - thump(t, 1.14)
   body(p, -.9 * recoil + .5 * clap, 3.2 * recoil)
   p.move('body', 0, 0, 1.3 * recoil)
  },
  showoff(p, u, t) {
   const rock = stops(t, [[1.1, 0], [1.35, 1], [1.7, -1], [1.95, 0]])
   const y = stops(t, [[0, 0], [.2, -1.7], [.4, 2.2], [.65, -1.5], [.85, 2], [1.1, -.8], [1.35, .5], [1.52, -.3], [1.7, .5], [1.95, -.3], [2.2, -1.1], [2.45, -1.1]])
   const pitch = stops(t, [[0, 0], [.2, -1.5], [.4, 3.4], [.65, -2], [.85, -3.2], [1.1, 0], [1.95, 0], [2.2, 3.6], [2.45, 3]])
   const settle = t < 2.45 ? 1 : jolt(t, 2.45, .1, .5, 6) * (1 - ramp(t, 2.85, 3))
   body(p, y * settle, pitch * settle, (bike ? 2 : 5) * rock)
   p.move('body', 0, 0, .7 * ramp(t, 1.95, 2.2) * settle)
   spinTrim(p, 360 * 4 * smooth(u))
   stand(p, 1)
  },
  // Shoved back and knocked askew in two frames, then the springs swing through once.
  hit(p, u, t) {
   const k = jolt(t, .075, .075, .3, 7) * (1 - ramp(t, .32, .4))
   p.move('heart', 0, 0, 1.6 * k)
   p.turn('heart', 0, 6 * k)
   body(p, 1.6 * k, -3.6 * k, (bike ? 3 : 6.4) * k)
   p.move('body', 0, 0, 1.4 * k)
   if (bike) tilt(p, 9 * k)
   for (const name of front) p.turn(name, 0, (bike ? 12 : 18) * k)
  },
  death(p, u, t) {
   // Three misfires, each weaker on the springs and further off balance.
   const cough = [.15, .45, .75].map((at, i) => jolt(t, at, .1, .3, 9) * (1 + .25 * i))
   const [a, b, c] = cough, shake = a + b + c
   if (bike) {
    // The stand gives way and the cycle tips over it, bounces once and lies still.
    const fall = drop(t, 1, 1.5), bounce = accent(t, 1.62, .12, .16)
    stand(p, 1 - ramp(t, .95, 1.2))
    tilt(p, 78 * fall - 5 * bounce + 1.5 * (a - b + c))
    body(p, -.9 * shake, 1.5 * shake)
    for (const name of front) p.turn(name, 0, stops(t, [[1, 0], [1.45, -12], [1.6, 15], [1.8, 13]]))
    p.land(1)
   } else {
    // The front left hub breaks: the wheel splays, the chassis drops on that corner and the shell follows.
    const snap = drop(t, 1, 1.16) + .14 * wobble(t, 1.16, 3.4, 7), sag = drop(t, 1.22, 1.4) + .08 * wobble(t, 1.4, 3, 8)
    p.turn('wheel_front_left', 0, -16 * snap, -52 * snap)
    p.move('wheel_front_left', 1.2 * snap)
    slump(p, snap, sag)
    ground(p)
    body(p, -.8 * shake, 1.2 * (a - b + c), 1.6 * (b - a - c))
   }
   // The lid jumps out of its catch and drops ajar; the spinner runs down and keels over.
   const lid = stops(t, [[1.04, 0], [1.24, 64], [1.44, 14], [1.54, 30], [1.68, 18]])
   p.turn('hatch', -lid)
   if (has('trim')) p.turn('trim', 0, 540 * ramp(t, 0, 1.5), (bike ? 1 : -1) * 18 * drop(t, 1.3, 1.6))
  }
 }
 // A kart module can add motion to the parts only that kart has.
 const {moves = {}} = karts.find(({id}) => id === product.id)
 for (const {key, length} of motion.clips) {
  const shared = motion[key]
  motion[key] = (p, u) => {
   shared(p, u, u * length)
   moves[key]?.(p, u)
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
