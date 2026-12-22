import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'
import {poseAt, rotate} from './rig.mjs'
import {wave, smooth, drop, hold, bounce, recoil} from './curves.mjs'

// Kart motion. Base states (idle, drive, reverse) and one-shot actions run in the main
// controller. Steering, drift, acceleration and wheel spin are layers that the game adds on
// top with their own weights, so every layer clip holds a pure offset from the rest pose.

const {sin, PI, max, abs} = Math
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
 const drifting = (p, u, k) => {
  if (bike) {
   p.turn('heart', 0, -20 * k)
   p.turn('lean', 0, 0, -6 * k)
   p.move('lean', 0, .35 * abs(k))
   p.turn('fork', 0, -15 * k)
  } else {
   p.turn('heart', 0, -24 * k)
   for (const name of knuckles) p.turn(name, 0, -31 * k)
   p.turn('steering', 0, 0, -72 * k)
   p.turn('body', 0, 0, 2 * k)
  }
  tireSmoke(p, u, 3, 1.1)
  for (const s of sides) for (let i = 1; i <= 3; i++) p.grow('ember_spark_' + side(s) + '_' + i, 1 + .45 * wave(u, i * .3 + (s > 0 ? 0 : .5), 30))
 }
 const deploy = (p, d) => p.move('booster', 0, 0, (bike ? 5 : 6) * d)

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
  accelerate(p) {
   p.move('body', 0, -.3, bike ? .2 : .4)
  },
  brake(p) {
   p.move('body', 0, -.2, bike ? -.2 : -.4)
   if (!bike) p.turn('body', -2)
  },
  airborne(p, u) {
   const k = smooth(u / .25)
   p.move('heart', 0, 1.2 * k)
   for (const name of bike ? wheels : [...knuckles, ...wheels.filter(n => n.startsWith('wheel_rear'))]) p.move(name, 0, -k)
   exhaust(p, u, 1, .8, [0, 5, 8])
  },
  land(p, u) {
   const k = 1 - smooth(u / .15)
   p.move('heart', 0, 1.2 * k)
   for (const name of bike ? wheels : [...knuckles, ...wheels.filter(n => n.startsWith('wheel_rear'))]) p.move(name, 0, -k)
   p.move('body', 0, -1.1 * bounce(u, .2, .2) + .35 * bounce(u, .5, .15))
   exhaust(p, u, 1, 1, [0, 5, 8])
  },
  start(p, u) {
   const rev = bounce(u, .2, .1) + bounce(u, .45, .1) + bounce(u, .7, .12)
   const load = hold(u, .68, .78, .86, 1)
   p.move('body', 0, -.29 * load, .35 * load)
   exhaust(p, u, 6, .9 + .8 * rev, [0, 8, 6])
  },
  boost(p, u) {
   const d = smooth(u / .16) * (1 - smooth((u - .78) / .22)), f = hold(u, .14, .2, .68, .78)
   deploy(p, d)
   p.move('body', 0, -.3 * f, .4 * f)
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
   p.move('body', 0, -.4 * f, .6 * f)
   exhaust(p, u, 5, 1 + .6 * f, [0, 4, 14])
  },
  item(p, u) {
   const open = hold(u, .04, .2, .55, .8), kick = bounce(u, .24, .12)
   p.turn('hatch', 105 * open)
   p.move('body', 0, -.3 * kick, .6 * kick)
   exhaust(p, u, 1, 1 + .5 * kick)
  },
  showoff(p, u) {
   const pump = [.12, .3, .48].reduce((sum, at) => sum + bounce(u, at, .09), 0)
   const sway = 4 * sin(2 * PI * smooth((u - .58) / .34)) * hold(u, .58, .62, .88, .92)
   p.move('body', 0, 1.4 * pump)
   p.turn('body', 0, 0, sway)
   if (bike) p.turn('fork', 0, 8 * wave(u, 0, 2) * hold(u, .6, .66, .86, .92))
   exhaust(p, u, 4, 1 + .6 * pump, [0, 9, 3])
  },
  spin(p, u) {
   const turn = smooth(u)
   p.turn('heart', 0, 720 * turn)
   if (bike) p.turn('lean', 0, 0, -8 * sin(PI * u))
   p.turn('body', 0, 0, (bike ? 0 : 5) * sin(PI * u))
   exhaust(p, u, 2, 1, [0, 6, 0])
  },
  slip(p, u) {
   const k = sin(2 * PI * 2 * u) * (1 - u) ** 1.5
   p.turn('heart', 0, 32 * k)
   if (bike) p.turn('lean', 0, 0, 6 * k)
   p.turn('body', 0, 0, (bike ? 0 : -3) * k)
   exhaust(p, u, 2)
  },
  bump(p, u) {
   const k = recoil(u)
   p.move('heart', 0, 0, 3 * k)
   p.move('body', 0, 0, -1 * k)
   if (!bike) p.turn('body', -3 * k)
   for (const name of bike ? ['fork'] : knuckles) p.turn(name, 0, 8 * k * wave(u, 0, 3))
   exhaust(p, u, 1, 1 + k)
  },
  launch(p, u) {
   const air = u < .6 ? sin(PI * u / .6) : 0, hop = u > .6 && u < .78 ? sin(PI * (u - .6) / .18) : 0
   // Give the fixed tall spoiler clearance at the inverted apex.
   const wingClearance = names.includes('rear_wing') ? 2.1 * hold(u, .23, .30, .36, .46) : 0
   p.move('heart', 0, 12 * air + 2 * hop + wingClearance)
   if (bike) {
    p.turn('heart', 0, 360 * smooth((u - .08) / .46))
    p.turn('lean', 0, 0, 10 * sin(PI * smooth((u - .08) / .46)))
   }
   else p.turn('heart', 0, 0, 360 * smooth((u - .1) / .42))
   p.move('body', 0, -1.1 * bounce(u, .62, .06) - .5 * bounce(u, .8, .06))
   exhaust(p, u, 2, 1, [0, 6, 0])
  },
  respawn(p, u) {
   const fall = 18 * (1 - drop(u / .4)), hop = u > .4 && u < .55 ? 3 * sin(PI * (u - .4) / .15) : 0
   const droop = 1 - smooth((u - .3) / .1)
   p.move('heart', 0, fall + hop)
   for (const name of bike ? wheels : [...knuckles, ...wheels.filter(n => n.startsWith('wheel_rear'))]) p.move(name, 0, -droop)
   p.move('body', 0, -1.1 * bounce(u, .42, .06) - .5 * bounce(u, .57, .05))
   exhaust(p, u, 2, smooth((u - .4) / .1))
  },
  // A victory donut: full lock, one turn on the spot and a ring of tire smoke.
  finish(p, u) {
   const lock = hold(u, 0, .1, .82, .95)
   p.turn('heart', 0, -360 * smooth((u - .05) / .8))
   steering(p, lock)
   tireSmoke(p, u, 4, 1.2 * lock)
   exhaust(p, u, 4, 1 + .5 * lock, [0, 8, 4])
  },
  hit(p, u) {
   const k = recoil(u)
   p.turn('body', 0, 0, 4 * k)
   p.move('body', 0, 0, .8 * k)
   if (bike) p.turn('lean', 0, 0, 4 * k)
   exhaust(p, u, 1)
  },
  death(p, u) {
   if (bike) {
    const fall = drop((u - .15) / .35)
    p.turn('lean', 0, 0, -80 * fall - 4 * bounce(u, .55, .06))
    p.turn('fork', 0, 25 * smooth((u - .3) / .3))
    exhaust(p, u, 2, 1 - smooth(u / .5))
    p.land(1, /./)
    return
   }
   const sag = smooth((u - .1) / .4), cough = bounce(u, .62, .06)
   p.move('body', 0, -.9 * sag + .4 * cough)
   p.turn('body', 0, 0, 3 * sag)
   p.turn('steering', 0, 0, 25 * sag)
   for (const name of knuckles) p.turn(name, 0, (name.endsWith('left') ? -12 : 12) * sag)
   p.turn('hatch', 35 * sag)
   exhaust(p, u, 2, (1 - smooth(u / .6)) + .8 * cough)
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
   if (!rise && rotation.every(v => !v)) return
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
