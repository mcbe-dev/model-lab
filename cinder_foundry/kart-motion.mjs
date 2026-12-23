import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'
import {poseAt, rotate, vertices, bounds, transforms, cubeSpace, effect} from './rig.mjs'
import {wave, smooth, drop, hold} from './curves.mjs'

// Kart motion. Base states (idle, drive, reverse) and one-shot actions run in the main
// controller. Steering, drift, acceleration and wheel spin are layers that the game adds on
// top with their own weights, so every layer clip holds a pure offset from the rest pose.

const {sin, cos, PI, min, max, abs} = Math
// One push: up in `rise`, back in `fall`, and one soft counter swing of `back` while it settles.
const push = (t, rise, fall, back = .25) => t <= 0 ? 0
 : smooth(t / rise) * (1 - smooth((t - rise) / fall)) - back * hold(t, rise + fall * .7, rise + fall * 1.15, rise + fall * 1.2, rise + fall * 1.9)
// Half a sine from `at` on: one hop, or a knock that swings out and back.
const arc = (t, at, width) => t > at && t < at + width ? sin(PI * (t - at) / width) : 0
const bell = phase => smooth((phase - .06) / .2) * (1 - smooth((phase - .55) / .39))

// Turns of the wheels per second in the previews. The game drives the same layer from the
// ground speed, so the previews only pick a plausible pace for each clip.
const pace = {
 idle: 0, drive: 2, reverse: -1, airborne: 1.5, land: 1.5, start: 0, boost: 3, nitro: 4, item: 2,
 spin: 1, slip: 2, bump: 1, launch: 1, respawn: 0, finish: 1.5, showoff: 0, hit: 0, death: 0
}
// Seconds of the engine layer per second of preview. Looping clips need whole engine cycles.
const revs = {idle: 1, engine: 1, start: 2.5, boost: 3, nitro: 4, showoff: 1.5, respawn: 1, hit: 1}
const engineTime = (key, time) => key === 'death' ? .4 * (1 - Math.exp(-time / .4)) : (revs[key] ?? 2) * time

export const kartClips = [
 {key: 'idle', length: 2, loop: true},
 {key: 'drive', length: 1, loop: true, travel: true},
 {key: 'reverse', length: 1, loop: true},
 {key: 'wheels', length: 1, loop: true, layer: true, extra: {anim_time_update: 'math.mod(q.anim_time + q.delta_time * v.rate + 1.0, 1.0)'}},
 {key: 'engine', length: 2, loop: true, layer: true, extra: {anim_time_update: 'math.mod(q.anim_time + q.delta_time * v.rev + 2.0, 2.0)'}},
 {key: 'steer_left', length: 2, loop: true, layer: true},
 {key: 'steer_right', length: 2, loop: true, layer: true},
 {key: 'drift_left', length: 3, loop: true, layer: true},
 {key: 'drift_right', length: 3, loop: true, layer: true},
 {key: 'drift_charge', length: 3, layer: true},
 {key: 'accelerate', length: 2, loop: true, layer: true},
 {key: 'brake', length: 2, loop: true, layer: true},
 {key: 'airborne', length: 1},
 {key: 'land', length: .6},
 {key: 'start', length: 3, trigger: true},
 {key: 'boost', length: 1.6, trigger: true},
 {key: 'nitro', length: 3, trigger: true},
 {key: 'item', length: .8, trigger: true},
 {key: 'showoff', length: 2.4, gesture: true},
 {key: 'spin', length: 1.4, trigger: true},
 {key: 'slip', length: 1.2, trigger: true},
 {key: 'bump', length: .8, trigger: true},
 {key: 'launch', length: 1.8, trigger: true},
 {key: 'respawn', length: 1.6, trigger: true},
 {key: 'finish', length: 2.4, trigger: true},
 {key: 'hit', length: .4},
 {key: 'death', length: 2.2}
]
// Actions during which steering and drift layers stay on. The rest take the kart out of
// the rider's hands, so the layers fade out while they play.
export const steadyActions = ['start', 'boost', 'nitro', 'item']

// `own` holds the clips of one kart's own parts. Each function runs after the shared clip of
// the same key and adds to it.
export function kartMotion(product, own = {}) {
 const {bones, kart} = product
 const names = bones.map(b => b.name)
 const bike = kart.kind === 'bike'
 const wheels = names.filter(n => n.startsWith('wheel_'))
 const knuckles = names.filter(n => n.startsWith('knuckle_'))
 const stacks = Object.values(Object.groupBy(names.filter(n => /^smoke_(?!tire_)/.test(n)), n => n.replace(/_\d+$/, '')))
 const bone = name => bones.find(b => b.name === name)
 const rear = bone(wheels.find(n => n.startsWith('wheel_rear')))
 const front = bone(wheels.find(n => n.startsWith('wheel_front')))
 const radius = bone => max(...bone.cubes.map(c => c.size[1])) / 2
 const ratio = Math.max(1, Math.round(radius(rear) / radius(front)))
 const axle = rear.pivot[1], reach = radius(rear)
 const [dx, dy] = kart.nitro
 const root = bike ? 'lean' : 'heart'
 const hung = bike ? wheels : [...knuckles, ...wheels.filter(n => n.startsWith('wheel_rear'))]
 const contact = [max(...wheels.map(n => abs(bone(n).pivot[0]) + bone(n).cubes[0].size[0] / 2)), 0, 0]
 // Shift a turned bone so that one point of it stays where it was at rest.
 function pin(p, name, point) {
  const {pivot} = bone(name), arm = point.map((v, i) => v - pivot[i])
  const angles = (p.pose[name]?.rotation ?? [0, 0, 0]).map((v, i) => v * (i === 1 ? 1 : -1) * PI / 180)
  p.move(name, ...rotate(arm, angles).map((v, i) => arm[i] - v))
 }
 const shell = b => !effect(b.name)
 // The tail or its wheelie bar meets the floor at this pitch.
 const frame = vertices(bones, undefined, b => shell(b) && !b.name.startsWith('wheel_')).map(v => v.map((n, i) => n - (i ? rear.pivot[i] : 0)))
 const limit = [...Array(60).keys()].map(i => i / 4).findLast(a => frame.every(v => axle + rotate(v, [a * PI / 180, 0, 0])[1] > 0)) ?? 0
 const slump = max(0, min(1, bounds(frame).low[1] + axle - .3))
 const middle = bounds(vertices(bones, undefined, shell)).high[1] / 2
 // Lift the nose of the whole kart about the rear axle, so the rear tires keep their grip.
 function wheelie(p, pitch) {
  pitch = min(pitch, limit)
  p.turn(root, pitch)
  pin(p, root, [0, ...rear.pivot.slice(1)])
  for (const name of knuckles) p.move(name, 0, -.12 * pitch)
 }
 // The reverse: the tail comes up about the front axle.
 function stoppie(p, pitch) {
  p.turn(root, -pitch)
  pin(p, root, [0, ...front.pivot.slice(1)])
 }
 // A long wheelbase on small front wheels (the dragster) and the bike lift their nose the most.
 const nose = min(limit, bike ? 8 : ratio > 1 ? 6 : 3)
 const lid = bone('hatch')?.pivot[2] < 0 ? -1 : 1

 function exhaust(p, u, cycles, strength = 1, travel = [0, 7, 3]) {
  stacks.forEach((group, k) => group.forEach((name, i) => {
   const phase = ((u * cycles + i / 3 + k * .5) % 1 + 1) % 1
   p.move(name, ...travel.map(v => v * phase))
   p.grow(name, strength * bell(phase))
  }))
 }
 // Tire smoke leaves the contact patch of each rear tire and rolls back and out.
 function tireSmoke(p, u, cycles, strength) {
  for (const s of sides) for (let i = 0; i < 3; i++) {
   const name = 'smoke_tire_' + side(s) + '_' + i
   const phase = ((u * cycles + i / 3 + (s > 0 ? 0 : .17)) % 1 + 1) % 1
   p.move(name, s * (bike ? 1.5 : 1) + s * 3 * phase, -(axle - 1.5) + 5 * phase, reach + 1 + 9 * phase)
   p.grow(name, strength * (.6 + 1.4 * phase) * bell(phase))
  }
 }
 const steering = (p, k) => {
  if (bike) {
   p.turn('lean', 0, 0, -10 * k)
   p.move('lean', 0, .5 * abs(k))
   p.turn('fork', 0, -10 * k)
   return
  }
  for (const name of knuckles) p.turn(name, 0, -22 * k)
  p.turn('steering', 0, 0, -60 * k)
  p.turn('body', 0, 0, 3 * k)
 }
 // Front wheels alone, with the hand wheel at the same gearing as in a steered turn.
 const turnIn = (p, yaw) => {
  for (const name of bike ? ['fork'] : knuckles) p.turn(name, 0, yaw)
  if (!bike) p.turn('steering', 0, 0, yaw * 60 / 22)
 }
 // The outer rear spring carries the drift. One slow correction per loop keeps it alive.
 const drifting = (p, u, k) => {
  const hang = wave(u)
  if (bike) {
   p.turn('heart', 0, (-18.8 + 1.2 * hang) * k)
   p.turn('lean', 0, 0, (-5.4 + .6 * hang) * k)
   p.move('lean', 0, .35 * abs(k))
   p.turn('fork', 0, -15 * k)
  } else {
   p.turn('heart', 0, (-22.8 + 1.2 * hang) * k)
   for (const name of knuckles) p.turn(name, 0, -31 * k)
   p.turn('steering', 0, 0, -72 * k)
   p.turn('body', .8, 0, (2.5 - .5 * hang) * k)
  }
  tireSmoke(p, u, 3, 1.1)
  for (const s of sides) for (let i = 1; i <= 3; i++) p.grow('ember_spark_' + side(s) + '_' + i, 1 + .45 * wave(u, i * .3 + (s > 0 ? 0 : .5), 30))
 }
 // One push of the booster at `on` seconds, a steady lean until `off`, then the nose comes down.
 // The springs answer a few frames later and the lid pops once. Where the tail already stands on
 // the floor, the springs take the rest of the pitch.
 function kick(p, t, on, off, pitch) {
  const push = smooth((t - on) / .16) * (1 - .6 * smooth((t - on - .2) / .35)) * (1 - smooth((t - off) / .22))
  const dip = hold(t, off + .05, off + .2, off + .22, off + .42)
  p.turn('body', -.8 * hold(t, 0, on * .7, on * .8, on + .06) + (.8 + .6 * max(0, pitch - limit)) * push - 1.3 * dip)
  wheelie(p, pitch * push)
  p.turn('hatch', 7 * hold(t, on + .06, on + .16, on + .18, on + .36))
 }
 const deploy = (p, d) => p.move('booster', 0, 0, (bike ? 5 : 6) * d)

 // Where the bike comes to rest: the roll and pitch, near its left side, at which its center of
 // mass lies lowest above the floor. That is the pose with the most even support.
 const flop = {fork: 22, hatch: 70}
 let rested
 function lying() {
  if (rested) return rested
  const turned = (...rotation) => ({position: [0, 0, 0], rotation, scale: [1, 1, 1]})
  const pose = {fork: turned(0, flop.fork, 0), hatch: turned(-flop.hatch, 0, 0)}
  const space = transforms(bones, pose), points = vertices(bones, pose, shell)
  let mass = 0, heart = [0, 0, 0]
  for (const {name, cubes} of bones.filter(shell)) for (const cube of cubes) {
   const weight = cube.size[0] * cube.size[1] * cube.size[2]
   mass += weight
   heart = space[name](cubeSpace(cube)([0, 0, 0])).map((v, i) => heart[i] + weight * v)
  }
  const arms = points.map(v => v.map((n, i) => heart[i] / mass - n))
  const height = (pitch, roll) => {
   const [a, c] = [pitch, roll].map(v => v * PI / 180)
   return max(...arms.map(([x, y, z]) => (x * sin(c) + y * cos(c)) * cos(a) - z * sin(a)))
  }
  const lowest = (f, from, to) => {
   for (let step = (to - from) / 24; step > .002; step /= 6) {
    const tries = [...Array(25).keys()].map(i => from + i * step), best = tries.reduce((m, v) => f(v) < f(m) ? v : m)
    from = best - 2 * step
    to = best + 2 * step
   }
   return (from + to) / 2
  }
  const side = pitch => lowest(roll => height(pitch, roll), -125, -55)
  const pitch = lowest(v => height(v, side(v)), -12, 12)
  return rested = {pitch, roll: side(pitch)}
 }

 const motion = {
  clips: kartClips, kart: true,
  idle(p, u) {
   exhaust(p, u, 2, .9)
  },
  drive(p, u) {
   exhaust(p, u, 2, 1, [0, 5, 10])
  },
  reverse(p, u) {
   exhaust(p, u, 2, .9, [0, 8, -3])
  },
  // The engine turns at its own speed while the kart runs: belts, fans and flywheels only.
  engine() {},
  wheels(p, u) {
   for (const name of wheels) p.turn(name, -360 * u * (name.startsWith('wheel_front') ? ratio : 1))
  },
  steer_left: p => steering(p, 1),
  steer_right: p => steering(p, -1),
  drift_left: (p, u) => drifting(p, u, 1),
  drift_right: (p, u) => drifting(p, u, -1),
  // Spark stages pass from the hot lava ramp to gold and then a white-hot glow.
  drift_charge(p, u) {
   const stages = [hold(u, .12, .17, .42, .47), hold(u, .42, .47, .77, .82), smooth((u - .77) / .05)]
   for (const s of sides) stages.forEach((a, i) => {
    const name = 'ember_spark_' + side(s) + '_' + (i + 1)
    p.move(name, s * (bike ? 1 : .5) * a, -(axle - 1) * a, (reach + 1.5) * a)
    p.grow(name, 1 + .6 * i)
   })
  },
  // Weight transfer: the drive squats the tail and lifts the nose, the brakes do the reverse.
  // The bike has little room between its frame and tires, so half of its pitch goes to the wheels.
  accelerate(p) {
   p.turn('body', bike ? 1.8 : 3.5)
   p.move('body', 0, .1, .15)
   if (bike) wheelie(p, 1.7)
  },
  brake(p) {
   p.turn('body', bike ? -1.4 : -4.5)
   p.move('body', 0, bike ? .2 : .1, -.15)
   if (bike) stoppie(p, 2.8)
  },
  // The springs push the unloaded wheels down, front first, and the nose tips over the crest.
  airborne(p, u) {
   const k = smooth(u / .25)
   p.move('heart', 0, 2 * k)
   p.turn('heart', 2.5 * hold(u, 0, .25, .3, .75) - 2 * smooth((u - .45) / .5))
   for (const name of hung) p.move(name, 0, -1.2 * smooth((u - (name.includes('rear') ? .12 : 0)) / .3))
   p.turn('body', 1.2 * hold(u, .05, .3, .4, .8))
   exhaust(p, u, 1, .8, [0, 5, 8])
  },
  land(p, u) {
   const k = 1 - smooth(u / .17)
   p.move('heart', 0, 2 * k)
   p.turn('heart', -2 * k)
   for (const name of hung) p.move(name, 0, -1.2 * (1 - smooth(u / .2)))
   p.move('body', 0, -hold(u, .08, .25, .28, .5) + .5 * hold(u, .42, .58, .6, .85))
   p.turn('body', -1.6 * hold(u, .08, .25, .28, .5) + .9 * hold(u, .42, .58, .6, .92))
   exhaust(p, u, 1, 1, [0, 5, 8])
  },
  // Three revs, each a little harder: the torque of the engine twists the body on its springs.
  // Then the brakes hold the nose down against the drive and the launch throws it up.
  start(p, u) {
   const t = 3 * u, revs = [[.35, .7], [1, .85], [1.65, 1]]
   const twist = revs.reduce((sum, [at, k]) => sum + k * push(t - at, .15, .3), 0)
   const rev = max(0, twist), load = hold(t, 2.05, 2.4, 2.5, 2.6), go = push(t - 2.5, .15, .32, 0)
   p.turn('body', (bike ? -.4 : -1.2) * load + .8 * go, 0, (bike ? 2 : 3.4) * twist)
   p.move('body', 0, 0, -.2 * load)
   wheelie(p, nose * .7 * go)
   exhaust(p, u, 6, .9 + .8 * max(rev, load), [0, 8, 6])
  },
  // The booster fires: one kick lifts the nose, a steady lean while it burns, then the nose drops
  // and the springs settle.
  boost(p, u) {
   const d = smooth(u / .16) * (1 - smooth((u - .78) / .22)), f = hold(u, .14, .2, .68, .78)
   deploy(p, d)
   kick(p, 1.6 * u, .22, 1.14, nose)
   exhaust(p, u, 3, 1 + .4 * f, [0, 4, 12])
  },
  // Nitro starts with the same deploy as boost and adds a second stage: the sleeve
  // telescopes out and the striped canisters lift and swing clear of the engine.
  nitro(p, u) {
   const d = smooth(u / .08) * (1 - smooth((u - .93) / .07))
   const d2 = smooth((u - .1) / .08) * (1 - smooth((u - .84) / .08))
   const f = hold(u, .18, .24, .78, .86)
   deploy(p, d)
   p.move('booster_ext', 0, 0, (bike ? 2 : 3) * d2)
   for (const s of sides) {
    const name = 'nitro_' + side(s)
    p.move(name, s * dx * smooth((d2 - .35) / .65), dy * smooth(d2 / .4), 0)
    p.turn(name, -20 * smooth((d2 - .5) / .5))
   }
   kick(p, 3 * u, .54, 2.4, nose * 1.35)
   exhaust(p, u, 5, 1 + .6 * f, [0, 4, 14])
  },
  // The hatch flies open and rebounds off its stop, the shot presses the body down on that side,
  // and the lid falls shut with a last small nod.
  item(p, u) {
   const t = .8 * u, open = hold(t, .05, .17, .46, .66), shot = push(t - .1, .1, .24, .3), shut = push(t - .62, .05, .11, 0)
   p.turn('hatch', 105 * open - 12 * hold(t, .17, .23, .24, .33))
   p.turn('body', lid * ((bike ? .6 : 1) * shot + .6 * shut))
   if (lid > 0) wheelie(p, nose * .5 * max(0, shot))
   exhaust(p, u, 1, 1 + .5 * max(0, shot))
  },
  // Three pumps of the springs: nose, tail, then the whole body. A slow roll to both sides follows.
  showoff(p, u) {
   const t = 2.4 * u, [a, b, c] = [.1, .52, .94].map(at => push(t - at, .13, .22, 0))
   const k = hold(t, 1.4, 1.6, 2.1, 2.35), sway = sin(2 * PI * smooth((t - 1.4) / .95)) * k
   if (bike) {
    wheelie(p, 5 * a + 6.5 * b + 9 * c)
    p.turn('lean', 0, 0, 7 * sway)
    p.move('lean', 0, .35 * abs(sway))
    p.turn('fork', 0, 9 * sway)
   } else {
    const hop = arc(t, 1, .3)
    p.turn('body', 2.4 * a - 2.4 * b, 0, 4 * sway)
    p.move('body', 0, .6 * (a + b) - .4 * hold(t, .9, .96, .98, 1.04) + .6 * hop - .45 * hold(t, 1.27, 1.33, 1.35, 1.48) + .6 * abs(sway))
    if (b) stoppie(p, 2.6 * b)
    else wheelie(p, 2.6 * a)
    p.move('heart', 0, 2 * hop)
    for (const name of hung) p.move(name, 0, -.7 * hop)
   }
   exhaust(p, u, 4, 1 + .6 * (a + b + c), [0, 9, 3])
  },
  // Two turns that start at once and run out slowly. The body leans outward a few frames later and
  // swings back when the tires bite. The front wheels point against the turn.
  spin(p, u) {
   const run = 1 - (1 - smooth(u * 1.25) * .3 - .7 * smooth(u / .88)) ** 1.5, over = hold(u, .72, .84, .85, 1)
   const lean = hold(u, .06, .26, .46, .78), back = hold(u, .72, .87, .88, 1)
   p.turn('heart', 0, 720 * run + 7 * over)
   if (bike) p.turn('lean', 0, 0, 9 * lean - 4 * back)
   else p.turn('body', 0, 0, -4 * lean + 2.4 * back)
   if (bike) p.move('lean', 0, .3 * lean)
   turnIn(p, (bike ? -10 : -16) * hold(u, .02, .16, .5, .8))
   tireSmoke(p, u, 3, 1.1 * hold(u, .03, .12, .6, .85))
   exhaust(p, u, 2, 1, [0, 6, 0])
  },
  // The tail steps out, is caught, and swings once more. Body and front wheels answer late.
  slip(p, u) {
   const swing = v => v <= 0 ? 0 : sin(4 * PI * v) * (1 - v) ** 1.5, k = swing(u), late = swing(u - .06) * (1 - smooth((u - .9) / .1))
   p.turn('heart', 0, 32 * k)
   if (bike) p.turn('lean', 0, 0, 8 * late)
   else p.turn('body', 0, 0, -4 * late)
   if (bike) p.move('lean', 0, .3 * abs(late))
   turnIn(p, (bike ? -12 : -22) * late)
   tireSmoke(p, u, 3, 1.1 * hold(u, .03, .12, .45, .75))
   exhaust(p, u, 2)
  },
  // The front stops, the tail lifts and the body runs on into its springs, then drops back.
  bump(p, u) {
   const t = .8 * u, k = push(t, .12, .4, 0), dive = push(t - .03, .13, .3, .35)
   stoppie(p, (bike ? 6 : 3) * max(0, dive))
   p.move('heart', 0, 0, 2.4 * k)
   p.turn('body', (bike ? -1.5 : -3.2) * dive)
   for (const name of bike ? ['fork'] : knuckles) p.turn(name, 0, 9 * k)
   exhaust(p, u, 1, 1 + k)
  },
  // Crouch, throw, one clean turn about the middle of the kart, a heavy landing and one hop.
  launch(p, u) {
   const t = 1.8 * u, air = max(0, min(1, (t - .25) / .9)), v = max(0, min(1, (air - .08) / .82)), hop = arc(t, 1.2, .25)
   const turn = 360 * (.4 * v + .6 * smooth(v)), crouch = hold(t, 0, .16, .2, .28)
   if (bike) p.turn('heart', turn)
   else p.turn('heart', 0, 0, turn)
   pin(p, 'heart', [0, middle, 0])
   p.move('heart', 0, 60 * air * (1 - air) + 1.8 * hop)
   for (const name of hung) p.move(name, 0, -hold(t, .25, .4, .98, 1.15) - .4 * hop)
   p.move('body', 0, -.8 * crouch - hold(t, 1.1, 1.18, 1.21, 1.32) + .4 * hold(t, 1.24, 1.32, 1.36, 1.46) - .5 * hold(t, 1.42, 1.5, 1.52, 1.68))
   p.turn('body', 0, 0, (bike ? 0 : -2.5) * crouch)
   exhaust(p, u, 2, 1, [0, 6, 0])
  },
  // The kart hangs for a moment, drops, squashes its springs, rebounds once and fires the engine up.
  respawn(p, u) {
   const t = 1.6 * u, fall = 12 * (1 - drop((t - .1) / .35)), hop = arc(t, .5, .28), rev = push(t - 1, .13, .3)
   const hang = 1 - smooth((t - .36) / .1)
   p.move('heart', 0, fall + 2 * hop)
   p.turn(root, 0, 0, 5 * (1 - smooth(t / .42)))
   for (const name of hung) p.move(name, 0, -hang - .4 * hop)
   p.move('body', 0, -hold(t, .4, .48, .51, .62) + .4 * hold(t, .54, .62, .66, .78) - .5 * hold(t, .74, .82, .84, .98))
   p.turn('body', 0, 0, (bike ? 1.5 : 2.6) * rev)
   exhaust(p, u, 2, smooth((t - .5) / .15) + .7 * max(0, rev))
  },
  // A victory donut around the front wheels: full lock, one turn, a ring of tire smoke, then the
  // body rocks back and the nose jumps for the crowd.
  finish(p, u) {
   const lock = hold(u, 0, .1, .68, .8), bow = push(2.4 * (u - .76), .15, .3, 0)
   p.turn('heart', 0, -360 * smooth((u - .04) / .7))
   pin(p, 'heart', [0, 0, -5])
   steering(p, lock)
   if (!bike) p.turn('body', 0, 0, -2 * hold(u, .68, .78, .8, .92))
   wheelie(p, nose * bow)
   tireSmoke(p, u, 4, 1.2 * lock)
   exhaust(p, u, 4, 1 + .5 * max(lock, bow), [0, 8, 4])
  },
  // One shove from the side: the near wheels leave the ground and the body leans after them.
  hit(p, u) {
   const t = .4 * u, k = push(t, .08, .22, 0), late = push(t - .03, .09, .18, .3)
   p.turn(root, 0, 0, (bike ? 10 : 4.5) * k)
   if (!bike) pin(p, root, [-contact[0], 0, 0])
   else p.move('lean', 0, .3 * k)
   p.move('heart', -1.8 * k)
   p.turn('body', 0, 0, (bike ? 2 : 3.5) * late)
   exhaust(p, u, 1)
  },
  // Bike: the engine coughs, the bars flop, it tips over, bounces once and lies on its side.
  // Car: two coughs, then one spring after another gives way. The wheels splay with their corner,
  // the hatch drops open and everything stands still.
  death(p, u) {
   const t = 2.2 * u, cough = arc(t, .1, .2) + .8 * arc(t, .42, .2)
   if (bike) {
    const {pitch, roll} = lying(), tip = drop((t - .5) / .5), knock = arc(t, 1, .28)
    p.turn('body', 1.5 * cough)
    p.turn('fork', 0, flop.fork * smooth((t - .35) / .5))
    p.turn('hatch', flop.hatch * drop((t - .95) / .25))
    p.turn('heart', pitch * tip)
    p.turn('lean', 0, 0, roll * tip - Math.sign(roll) * (3 * hold(t, .15, .4, .42, .6) + 9 * knock))
    exhaust(p, u, 2, (1 - smooth(t / .9)) + .8 * cough)
    p.land(smooth(t / .3))
    return
   }
   const sag = (at, depth) => depth * (smooth((t - at) / .15) - .35 * hold(t, at + .15, at + .23, at + .24, at + .36))
   const corners = {front_left: sag(.75, 1.3), rear_right: sag(1, .5), front_right: sag(1.25, .9), rear_left: sag(1.45, .9)}
   const {front_left: a, rear_right: b, front_right: c, rear_left: d} = corners
   p.move('body', 0, -(a + b + c + d) / 4)
   p.turn('body', -2.6 * (a + c - b - d) / 2, 0, -4 * (a + d - b - c) / 2 + 2.4 * cough)
   for (const [corner, k] of Object.entries(corners)) {
    const s = corner.endsWith('left') ? 1 : -1
    if (corner.startsWith('front')) p.turn('knuckle_' + corner, 0, -14 * s * k, 5 * s * k)
    else p.turn('wheel_' + corner, 0, 0, 7 * s * k)
   }
   // The bent axles let the chassis down between the wheels.
   const down = slump * smooth((a + b + c + d) / 3.6)
   p.move('heart', 0, -down)
   for (const name of hung) p.move(name, 0, down)
   p.turn('steering', 0, 0, 40 * smooth((t - .8) / .6))
   p.turn('hatch', 8 * arc(t, .12, .22) + 105 * drop((t - 1.3) / .28) - 14 * arc(t, 1.58, .22))
   p.land(smooth((t - .7) / .5))
   exhaust(p, u, 2, (1 - smooth(t / .9)) + cough + .5 * hold(t, 1.5, 1.6, 1.65, 1.9))
  }
 }
 // Coil springs stand on the axles and hold the body. They follow the height of the body above
 // them in every clip, so weight transfer shows as one spring closing while another opens.
 const springs = bones.filter(b => b.name.startsWith('spring_')).map(({name, pivot, cubes}) => ({
  name, pivot, height: max(...cubes.map(c => c.origin[1] + c.size[1])) - pivot[1]
 }))
 const seat = bone('body').pivot
 for (const {key} of kartClips) {
  const shared = motion[key]
  motion[key] = (p, u) => {
   shared(p, u)
   own[key]?.(p, u)
   const {position: [, rise] = [0, 0, 0], rotation = [0, 0, 0]} = p.pose.body ?? {}
   const [a, b, c] = rotation.map((v, i) => v * (i === 1 ? 1 : -1) * PI / 180)
   for (const {name, pivot, height} of springs) {
    const mount = [pivot[0] - seat[0], pivot[1] + height - seat[1], pivot[2] - seat[2]]
    p.grow(name, 1, max(.35, 1 + (rotate(mount, [a, b, c])[1] - mount[1] + rise) / height), 1)
   }
  }
 }
 return motion
}

// Preview and test compositions. Each one samples a base clip, adds weighted layers the
// way the game does and turns the wheels at the clip's pace.
function mixPose(pose, layer, weight) {
 for (const [name, {position, rotation, scale}] of Object.entries(layer)) {
  const target = pose[name]
  position.forEach((v, i) => { target.position[i] += v * weight })
  rotation.forEach((v, i) => { target.rotation[i] += v * weight })
  scale.forEach((v, i) => { target.scale[i] *= 1 + (v - 1) * weight })
 }
 return pose
}
const frac = v => v - Math.floor(v)
export function layered(bones, clips, base, time, layers = [], turns = 0, engine = time) {
 const pose = poseAt(bones, clips[base], time)
 mixPose(pose, poseAt(bones, clips.engine, 2 * frac(engine / 2)), 1)
 for (const [key, weight, at = time] of layers) mixPose(pose, poseAt(bones, clips[key], at), weight)
 return mixPose(pose, poseAt(bones, clips.wheels, frac(turns)), 1)
}
// How each clip appears in its preview GIF.
export function preview(bones, clips, key, time) {
 const {animation_length: length} = clips[key], u = time / length
 const fade = hold(u, .05, .2, .8, .95)
 const engine = engineTime(key, time)
 const drive = (layers, rate = 2) => layered(bones, clips, 'drive', time % 1, layers, rate * time, engine)
 switch (key) {
  case 'wheels': return layered(bones, clips, 'idle', time, [], time, engine)
  case 'engine': return layered(bones, clips, 'idle', time, [], 0, engine)
  case 'steer_left': case 'steer_right': case 'accelerate': case 'brake': return drive([[key, fade]])
  case 'drift_left': case 'drift_right': {
   return drive([[key, fade], ['drift_charge', fade]])
  }
  case 'drift_charge': return drive([['drift_left', 1, time], [key, 1]])
  default: return layered(bones, clips, key, time, [], (pace[key] ?? 0) * time, engine)
 }
}
// Layer stacks that can meet in game. The tests sample every base and steady action with
// each stack, with the wheels turning, for cut-in parts and ground contact.
export function combinations(clips) {
 const bases = ['idle', 'drive', 'reverse', 'showoff', ...steadyActions]
 const stacks = [
  [], [['steer_left', 1]], [['steer_right', 1]], [['accelerate', 1]], [['brake', 1]],
  [['steer_left', 1], ['brake', 1]], [['steer_right', 1], ['accelerate', 1]],
  [['drift_left', 1], ['drift_charge', 1, 3]],
  [['drift_right', 1], ['drift_charge', 1, 3]]
 ]
 return bases.flatMap(base => stacks.map(stack => ({
  label: [base, ...stack.map(([k]) => k)].join(' + '), base, stack, length: clips[base].animation_length
 })))
}
