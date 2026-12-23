// Race karts: three cars and one motorbike built as post office machinery in the
// mold of the night machines. They are vehicles, not creatures. A rider sits in
// the open seat, the wheels turn from a speed-driven layer, steering, throttle and
// drift play as layers over the driving state, and a hidden exhaust unit deploys
// for the boost and unfolds a second stage for nitro. Each kart keeps its bodywork
// in its own module under karts/; this file holds the running gear and the clips.
import * as stable from './karts/index.mjs'
import {kartPaints, kartMarks} from './karts/paints.mjs'
import {wheel, wing, about, rake} from './karts/parts.mjs'
import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {separateFaces} from '../_build/depth.mjs'
import {wave, smooth, strike, ring} from './curves.mjs'
import {trail} from './trail.mjs'

const {sin, cos, PI, max, min, abs, exp, tanh} = Math
const ramp = (u, from, to) => smooth((u - from) / (to - from))
const hold = (u, rise, peak, fall, end) => ramp(u, rise, peak) * (1 - ramp(u, fall, end))
// 0 -> -1 -> 1 -> 0 over a four-second scrub clip; the middle two seconds are linear,
// so the game can scrub with anim_time_update = 2 + value.
const sweep = t => t < 1 ? -smooth(t) : t < 3 ? t - 2 : 1 - smooth(t - 3)

export const kartIds = []
const specs = {}
let products = []

// Builds one kart: the sprung body first, then the axles, wheels and wings that stay on the road.
function assemble(creature, id, {options, spec, build, coats, marks}) {
 const bike = spec.kind === 'bike'
 const parts = creature(id, {role: 'Vehicle', ...options, kart: bike ? 'bike' : 'car', coats: {...kartPaints, ...coats}, marks: {...kartMarks, ...marks}})
 const {bone, box} = parts
 kartIds.push(id)
 specs[id] = {kind: 'car', hz: 2.4, ...spec}
 bone('heart', 0, 0, 0, null)
 // The motorbike leans as a whole about its tyres, so its frame sits on a lean bone.
 if (bike) bone('lean', 0, 0, 0)
 bone('body', 0, bike ? 8 : 6, 0, bike ? 'lean' : 'heart')
 if (bike) return build(parts)
 const {front, rear} = spec
 // Damper rods hang from the body and slide in the tubes on the axle beams.
 for (const {x, D, W, z, damper = 1.3} of [front, rear]) for (const s of sides) box('coil', s * (x - W / 2 - damper), D / 2 + 3, z, 1, 4, 1)
 build(parts)
 for (const [name, end] of [['front', front], ['rear', rear]]) {
  const {x, D, W, z, damper = 1.3} = end, tube = x - W / 2 - damper
  bone('beam_' + name, 0, D / 2, z)
  box('slate', 0, D / 2, z, Math.round(2 * (x - W / 2)) + 1, 1, 1)
  for (const s of sides) box('slate', s * tube, D / 2 + .5, z, 2, 2, 2)
 }
 for (const s of sides) {
  const name = side(s), f = [s * front.x, front.D / 2, front.z], r = [s * rear.x, rear.D / 2, rear.z]
  bone('knuckle_' + name, ...f)
  if (front.wing) wing(box, f, front, front.wing)
  bone('wheel_front_' + name, ...f, 'knuckle_' + name)
  wheel(box, f, front, [s])
  if (rear.wing) {
   bone('guard_' + name, ...r)
   wing(box, r, rear, rear.wing)
  }
  bone('wheel_rear_' + name, ...r)
  wheel(box, r, rear, [s])
 }
}

export function addKarts(creature, list) {
 products = list
 for (const [id, member] of Object.entries(stable)) assemble(creature, id, member)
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
   const {low} = bounds(vertices(bones, full, ({name}) => pattern.test(name) && !name.startsWith('fx_')))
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

const legacyEffect = /^(flame|smoke|spark)_/
const isBike = id => specs[id].kind === 'bike'
const wheelBones = id => isBike(id) ? ['wheel_front', 'wheel_rear'] : sides.flatMap(s => ['wheel_front_' + side(s), 'wheel_rear_' + side(s)])

// Exhaust stages: slide 0 is stowed, 5 is the boost and 8 is the nitro reach.
function exhaustPose(p, id, {open = 0, slide = 0, spread = 0}) {
 if (stable[id].doors) stable[id].doors(p, open)
 else p.turn('shutter', -112 * open)
 p.move('booster', 0, 0, slide)
 for (const s of sides) p.turn('wing_' + side(s), 0, s * 42 * spread)
}

// The bike leans about the middle of its tyres; lift it by the tyre's half width
// so the edge stays on the road.
function bikeLean(p, id, angle) {
 p.turn('lean', 0, 0, angle)
 p.move('heart', 0, (specs[id].rear.W / 2 + .3) * abs(sin(angle * PI / 180)))
}
// Bars and steering wheels turn about their own raked columns.
function steerWheel(p, id, angle) {
 p.turn('steering', ...about(rake, {roll: angle}))
}
function steerFork(p, id, angle) {
 p.turn('fork', ...about(specs[id].rake ?? 0, {yaw: angle}))
}
function steerPose(p, id, s) {
 if (isBike(id)) {
  bikeLean(p, id, 22 * s)
  steerFork(p, id, 18 * s)
  return
 }
 for (const name of sides.map(side)) p.turn('knuckle_' + name, 0, 26 * s)
 steerWheel(p, id, -90 * s)
 p.turn('body', 0, 0, -2.5 * s)
}
function surgePose(p, id, a) {
 p.turn('body', 1.2 * a)
 p.move('body', 0, -.2 * abs(a), .5 * a)
}

// The body points into the slide while front wheels and controls countersteer together.
function driftPose(p, id, u, d) {
 const sway = wave(u, 0, 3)
 if (isBike(id)) {
  p.turn('heart', 0, -(12 + 2 * sway) * d)
  bikeLean(p, id, (30 + 2 * wave(u, .2, 3)) * d)
  steerFork(p, id, (23 + 2 * sway) * d)
 } else {
  p.turn('heart', 0, -(15 + 2 * sway) * d)
  for (const name of sides.map(side)) p.turn('knuckle_' + name, 0, (25 + sway) * d)
  steerWheel(p, id, -(65 + 10 * sway) * d)
  p.turn('body', 0, 0, (-4 - wave(u, .2, 3)) * d)
 }
}

function vibrate(p, u, amount, cycles) {
 p.move('body', 0, amount * wave(u, 0, cycles))
 p.turn('body', .4 * amount * wave(u, .25, cycles / 2), 0, .8 * amount * wave(u, .1, cycles / 4))
}

// Each clip names its preview wheel travel in turns (whole turns on loops) and,
// for layers, the clip it is shown over. `sprung` clips pass the body pose through
// the suspension. Clips in the order a race uses them; the reel plays them in this order.
const clipList = id => [
 {key: 'idle', length: 2, loop: true, step: .05, state: true},
 {key: 'start', length: 2.4, trigger: true, step: .05, sprung: true},
 {key: 'wheels', length: 2, loop: true, layer: 'wheels', turns: u => 3 * u * u},
 {key: 'drive', length: 1, loop: true, step: .05, state: true, turns: u => 2 * u, speed: true},
 {key: 'throttle', length: 4, loop: true, layer: 'throttle', over: 'drive'},
 {key: 'steer', length: 4, loop: true, layer: 'steer', over: 'drive'},
 {key: 'drift_left', length: 3, loop: true, layer: 'drift', over: 'drive', step: .05},
 {key: 'drift_right', length: 3, loop: true, layer: 'drift', over: 'drive', step: .05},
 {key: 'boost', length: 1.6, trigger: true, step: .05, sprung: true, turns: u => 4 * u, move: .45},
 {key: 'nitro', length: 2.6, trigger: true, step: .05, sprung: true, turns: u => 8 * u, move: .6},
 {key: 'item', length: 1, trigger: true, step: .05, sprung: true, turns: u => 2 * u, move: null},
 {key: 'air', length: .6, loop: true, step: .05, state: true, turns: u => u},
 {key: 'land', length: .6, step: .05, state: true, turns: u => u},
 {key: 'bump', length: .8, trigger: true, step: .05, sprung: true},
 {key: 'spin', length: 1.6, trigger: true, step: .05, sprung: true, turns: u => smooth(u)},
 {key: 'launch', length: 1.8, trigger: true, step: .05, sprung: true, turns: u => 2 * smooth(u)},
 {key: 'respawn', length: 1.6, trigger: true, step: .05, sprung: true},
 {key: 'reverse', length: 1.2, loop: true, step: .05, state: true, turns: u => -u},
 {key: 'finish', length: 2.4, trigger: true, step: .05, sprung: true, turns: u => smooth(u)},
 {key: 'showoff', length: 2.4, trigger: true, step: .05, sprung: true},
 {key: 'hit', length: .4, step: .05, state: true},
 {key: 'death', length: 2.2, step: .05, state: true, turns: u => smooth(u / .5)}
]

// A thrown arc: 0 at the ends, `height` in the middle.
const arc = (u, from, to, height) => u <= from || u >= to ? 0 : 4 * height * (u - from) * (to - u) / (to - from) ** 2

function clipPose(p, id, key, u, length) {
 const bike = isBike(id), member = stable[id], t = u * length
 switch (key) {
  case 'idle': {
   if (bike) {
    p.turn('lean', 0, 0, -5)
    p.turn('kickstand', 84)
   }
   break
  }
  case 'drive': case 'reverse': break
  case 'air': {
   p.move('body', 0, 1.2 + .15 * wave(u))
   p.turn('body', .4 * wave(u, .2))
   break
  }
  case 'land': {
   // The springs were hanging long; they take the weight, bottom out and ring twice.
   const y = (1.2 * cos(2 * PI * 2.6 * t) - 2.4 * sin(2 * PI * 2.6 * t)) * exp(-5.5 * t) * (1 - ramp(u, .75, 1))
   p.move('body', 0, y)
   p.turn('body', .5 * y)
   break
  }
  case 'hit': {
   const k = ring(t, 0, 2.6, 7) * (1 - ramp(u, .7, 1))
   p.move('body', 0, 0, 1.2 * k)
   p.turn('body', -2 * k, 0, 2.5 * k)
   break
  }
  case 'death': {
   // The engine sputters, the springs give way one end after the other and the shutter drops open.
   const sputter = (1 - ramp(u, .3, .45)) * (.5 + .5 * wave(u, 0, 7)) * .4
   vibrate(p, u, sputter, 22)
   const nose = smooth((u - .38) / .1) , tail = smooth((u - .5) / .1)
   const thud = .7 * ring(t, .48 * length, 4, 8) + .7 * ring(t, .6 * length, 4, 8)
   p.move('body', 0, -.9 * nose - .8 * tail + .5 * thud)
   p.turn('body', -2.2 * nose + 2.6 * tail + thud, 0, 1.8 * tail)
   exhaustPose(p, id, {open: .45 * ramp(u, .52, .64) + .06 * ring(t, .64 * length, 4, 5)})
   p.turn('hatch', -24 * ramp(u, .6, .66) - 5 * ring(t, .66 * length, 4, 6))
   if (bike) {
    const tip = ramp(u, .42, .76) ** 2
    p.turn('lean', 0, 0, -78 * tip + 5 * ring(t, .76 * length, 3.4, 7))
    steerFork(p, id, 22 * tip)
   } else for (const s of sides) {
    p.turn('knuckle_' + side(s), 0, 0, -s * (11 * nose + 2 * ring(t, .48 * length, 4, 7)))
    for (const part of ['wheel_rear_', 'guard_']) if (part === 'wheel_rear_' || specs[id].rear.wing) p.turn(part + side(s), 0, 0, -s * (8 * tail + 2 * ring(t, .6 * length, 4, 7)))
   }
   p.land()
   break
  }
  case 'start': {
   // Three revs on the line, each one harder; the last holds until the lights.
   const revs = [.12, .34, .56].map((at, i) => hold(u, at, at + .05, at + .09, at + .17) * (.6 + .25 * i)).reduce((a, b) => a + b)
   const last = hold(u, .76, .8, .88, .95)
   p.turn('body', .8 * revs + last, 0, 2.6 * revs + 1.6 * last)
   p.move('body', 0, -.4 * revs - .8 * last)
   if (!bike) steerWheel(p, id, 8 * wave(u, 0, 3) * hold(u, .02, .12, .6, .72))
   break
  }
  case 'boost': {
   const thrust = hold(u, .2, .26, .7, .8)
   exhaustPose(p, id, {open: hold(u, 0, .1, .84, .95) + .05 * ring(t, .1 * length, 6, 9) * (u < .8), slide: 5 * hold(u, .07, .2, .72, .86)})
   p.move('body', 0, -.6 * thrust, .5 * thrust)
   p.turn('body', 1.1 * thrust)
   break
  }
  case 'nitro': {
   // Boost first, then the rail runs out further and the side nozzles unfold.
   const thrust = hold(u, .12, .16, .82, .88), second = hold(u, .3, .34, .78, .82)
   const slide = 5 * hold(u, .035, .12, .85, .93) + 3 * hold(u, .16, .24, .79, .86)
   exhaustPose(p, id, {open: hold(u, 0, .06, .91, .97) + .05 * ring(t, .06 * length, 6, 9) * (u < .8), slide, spread: hold(u, .23, .31, .74, .8)})
   p.move('body', 0, -.6 * thrust - .4 * second, .5 * thrust + .3 * second)
   p.turn('body', 1.1 * thrust + .6 * second)
   break
  }
  case 'spin': {
   // Two whole turns that slow to a stop, with the body thrown outward and rocking on its springs.
   const v = max(0, min(1, u / .86)), turn = v < .1 ? 5.263 * v * v : 1 - .9474 * ((1 - v) / .9) ** 2.0
   p.turn('heart', 0, 720 * turn)
   const lean = hold(u, 0, .12, .5, .86)
   if (bike) bikeLean(p, id, 12 * lean + 5 * ring(t, .78 * length, 2.4, 6) * (1 - ramp(u, .9, 1)))
   else {
    p.turn('body', 0, 0, 3 * lean)
    for (const name of sides.map(side)) p.turn('knuckle_' + name, 0, -20 * lean)
    steerWheel(p, id, 70 * lean)
   }
   p.move('body', 0, -.6 * lean)
   break
  }
  case 'launch': {
   // An item hit throws the machine up through one barrel roll before it lands on its springs.
   const height = arc(u, 0, .62, 13) + arc(u, .62, .76, 1.6)
   // Roll about the middle of the machine rather than the ground point under it.
   const roll = 360 * ramp(u, .05, .56), a = roll * PI / 180, c = specs[id].center ?? 7
   p.base = height
   p.move('heart', c * sin(a), height + c * (1 - cos(a)))
   p.turn('heart', 0, 0, roll)
   break
  }
  case 'bump': {
   // A wall stops the front; the machine is thrown back and rolls up to it again.
   const back = 3.4 * ramp(u, .02, .2) * (1 - ramp(u, .38, .95))
   p.thrust = -back
   p.move('heart', 0, 0, back)
   if (!bike) steerWheel(p, id, 14 * ring(t, .02, 4, 6) * (1 - ramp(u, .8, 1)))
   break
  }
  case 'respawn': {
   // Lowered back onto the track: a drop, a short hop, then the springs settle.
   const y = u < .36 ? 14 * (1 - (u / .36) ** 2) : arc(u, .36, .52, 1.8) + arc(u, .52, .6, .4)
   p.base = y
   p.move('heart', 0, y)
   break
  }
  case 'item': {
   const lid = hold(u, .04, .2, .62, .82)
   p.turn('hatch', -70 * lid - 6 * ring(t, .2, 5, 7) * (u < .6))
   p.move('body', 0, -.9 * hold(u, .2, .26, .3, .42))
   p.turn('body', -.8 * hold(u, .2, .26, .3, .42))
   // The spring tray throws the parcel over the tail. It is loaded again behind the closed lid.
   const f = max(0, min(1, (u - .2) / .36))
   if (u < .9) {
    p.move('fx_parcel', 0, 15 * f - 9 * f * f, 17 * f * f + 3 * f)
    p.turn('fx_parcel', -200 * f)
    p.grow('fx_parcel', f < .8 ? 1 : max(.01, (1 - f) * 5))
   } else {
    p.move('fx_parcel')
    p.turn('fx_parcel')
    p.grow('fx_parcel', max(.01, (u - .9) * 10))
   }
   break
  }
  case 'showoff': {
   if (bike) {
    // A burnout: the front brake holds, the rear tyre smokes and the springs pump.
    const k = hold(u, .05, .15, .8, .92)
    p.shake = [.35 * k, 20]
    p.move('body', 0, -.8 * k * (.6 + .4 * wave(u, 0, 5)))
    p.turn('body', 1.2 * k)
    // The stationary rear tyre spins in place: six whole turns, so it blends out cleanly.
    p.turn('wheel_rear', -360 * 6 * ramp(u, .05, .9))
   } else {
    // Hydraulic rams lift the body off its axles, tip it to each side and let it drop.
    const [up, left, right, last] = [[.06, .1, .2, .22], [.27, .31, .4, .42], [.45, .49, .58, .6], [.65, .69, .76, .78]].map(k => hold(u, ...k))
    p.move('body', 0, 2.2 * up + 1.2 * left + 1.2 * right + 2.2 * last)
    p.turn('body', 0, 0, 4.5 * left - 4.5 * right)
    steerWheel(p, id, 24 * wave(u, 0, 2) * hold(u, .72, .78, .9, .98))
   }
   break
  }
  case 'finish': {
   // A victory donut, then two hops on the springs.
   const turn = ramp(u, .04, .62)
   p.turn('heart', 0, 360 * turn)
   const lean = hold(u, .04, .18, .46, .62)
   if (bike) {
    bikeLean(p, id, 24 * lean)
    steerFork(p, id, 14 * lean)
   } else {
    p.turn('body', 0, 0, -4 * lean)
    for (const name of sides.map(side)) p.turn('knuckle_' + name, 0, 24 * lean)
    steerWheel(p, id, -80 * lean)
   }
   p.move('body', 0, 2.2 * (hold(u, .68, .71, .73, .755) + hold(u, .8, .83, .85, .875)))
   break
  }
  case 'steer': steerPose(p, id, sweep(4 * u)); break
  case 'throttle': surgePose(p, id, sweep(4 * u)); break
  case 'drift_left': driftPose(p, id, u, -1); break
  case 'drift_right': driftPose(p, id, u, 1); break
 }
 member.pose?.(p, key, u, t)
}

// The suspension. The body chases the pose a clip asks for on damped springs and answers every
// jolt of the wheels: `base` is the height the wheels were thrown to, `thrust` how far they were pushed.
function suspend(id, key, frames, length, step) {
 const parts = 10, dt = step / parts, w = 2 * PI * specs[id].hz, z = .32
 const at = t => {
  const p = poser(id)
  clipPose(p, id, key, min(1, t / length), length)
  const {position = [0, 0, 0], rotation = [0, 0, 0]} = p.pose.body ?? {}
  return {goal: [position[1], position[2], rotation[0], rotation[2]], base: p.base ?? 0, thrust: p.thrust ?? 0}
 }
 const state = at(0).goal.slice(), speed = [0, 0, 0, 0], limits = [2.3, 1.2, 3, 6]
 let now = at(0), next = at(dt), kick = [0, 0]
 for (let i = 0; i < frames.length; i++) {
  const t = i * step, calm = 1 - ramp(t / length, .86, .99)
  const {goal} = now, pose = frames[i].body ??= {}
  const [y, zed, pitch, roll] = state.map((v, k) => limits[k] * tanh((goal[k] + (v - goal[k]) * calm) / limits[k]))
  pose.position = [pose.position?.[0] ?? 0, y, zed]
  pose.rotation = [pitch, pose.rotation?.[1] ?? 0, roll]
  for (let n = 0; n < parts; n++) {
   const later = at(t + (n + 1) * dt), rise = (later.base - now.base) / dt, push = (later.thrust - now.thrust) / dt
   // A change of the wheels' speed throws the body the other way; a push also dips or lifts the nose.
   const jolt = [-.75 * (rise - kick[0]), .5 * (push - kick[1])]
   kick = [rise, push]
   if (i || n) { speed[0] += jolt[0]; speed[1] += jolt[1]; speed[2] += 1.6 * jolt[1] }
   state.forEach((v, k) => {
    speed[k] += (w * w * (later.goal[k] - v) - 2 * z * w * speed[k]) * dt
    state[k] += speed[k] * dt
   })
   now = later
  }
 }
}

function track(id, {key, length, step, sprung, loop, layer}) {
 const count = Math.round(length / step), bones = {}, spec = specs[id], shakes = []
 const frames = Array.from({length: count + 1}, (_, i) => {
  const p = poser(id)
  clipPose(p, id, key, i / count, length)
  shakes.push(p.shake)
  return p.pose
 })
 if (sprung) suspend(id, key, frames, length, step)
 frames.forEach((pose, i) => {
  const p = {...poser(id)}
  if (shakes[i]) pose.body.position[1] += shakes[i][0] * wave(i / count, 0, shakes[i][1])
  // The telescopic fork: its upper half follows the steering head, the wheel stays on the road.
  if (isBike(id) && pose.body) {
   const {position = [0, 0, 0], rotation = [0, 0, 0]} = pose.body
   const drop = position[1] - spec.head * sin(-rotation[0] * PI / 180)
   for (const [name, way] of [['fork', 1], ['legs', -1], ['wheel_front', -1]]) {
    const channels = pose[name] ??= {}
    channels.position = [0, (channels.position?.[1] ?? 0) + way * drop, 0]
   }
  }
 })
 if (stable[id].loose && layer !== 'steer' && layer !== 'throttle' && !['idle', 'drive', 'reverse'].includes(key)) trail(solid(id), frames, stable[id].loose, {key, step, loop: loop === true})
 frames.forEach((pose, i) => {
  for (const [bone, channels] of Object.entries(pose)) for (const [channel, value] of Object.entries(channels)) {
   ((bones[bone] ??= {})[channel] ??= {})[(i * step).toFixed(2)] = value.map(n => +n.toFixed(3) || 0)
  }
 })
 for (const [bone, channels] of Object.entries(bones)) {
  for (const [channel, values] of Object.entries(channels)) {
   const base = channel === 'scale' ? 1 : 0
   if (Object.values(values).every(v => v.every(n => n === base))) delete channels[channel]
  }
  if (!Object.keys(channels).length) delete bones[bone]
 }
 return bones
}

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
  const entry = {animation_length: length, loop, bones: track(id, {...clip, loop, step})}
  if (key === 'steer') entry.anim_time_update = '2 + v.steer * (1 - math.clamp(v.drift_l + v.drift_r, 0, 1))'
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
  const visible = name => !legacyEffect.test(name)
  return {pose, visible}
 }
}
export const kartWheelSizes = id => Object.fromEntries(wheelBones(id).map(name => [name, specs[id][name.includes('front') ? 'front' : 'rear'].D]))
export {wheelBones, specs as kartSpecs, isBike}
