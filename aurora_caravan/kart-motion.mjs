import {kartSpecs} from './karts.mjs'
import {stable} from './karts/index.mjs'
import {rotate, poseAt} from './rig.mjs'
import {ease, slide, stay, spring} from './machines/parts.mjs'

// Race kart clips. Karts are machines: the frame never rears or breathes. All
// motion comes from wheels, springs, the steering column and hidden parts.
//
// Base clips (idle, drive, reverse) own the wheels and the exhaust. Layers
// (steer, drift, sparks, surge, brake) are added on top with weights, and
// `over` actions (boost, nitro, item) play on top of drive. Layers and over
// clips never touch a bone that a base clip animates with scale, because
// Bedrock multiplies scales from blended clips.
//
// A kart module may export `clips(tools)` and return its own version of any
// clip below. Everything it leaves out keeps the shared motion.
const {sin, cos, PI, max, min, abs, round} = Math
const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
const bump = (t, at, width) => max(0, 1 - ((t - at) / width) ** 2) ** 2
const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
const sides = [['left', 1], ['right', -1]]

export const kartClips = [
 {key: 'idle', length: 2, loop: true, spins: true},
 {key: 'drive', length: 1, loop: true, travel: true, spins: true, rate: true},
 {key: 'reverse', length: 2, loop: true, spins: true, rate: true},
 {key: 'steer_left', length: 2, loop: true, layer: 'steer'},
 {key: 'steer_right', length: 2, loop: true, layer: 'steer'},
 {key: 'drift_left', length: 2, loop: true, layer: 'drift'},
 {key: 'drift_right', length: 2, loop: true, layer: 'drift'},
 {key: 'spark_1', length: 2, loop: true, layer: 'spark'},
 {key: 'spark_2', length: 2, loop: true, layer: 'spark'},
 {key: 'spark_3', length: 2, loop: true, layer: 'spark'},
 {key: 'surge', length: 2, loop: true, layer: 'pitch'},
 {key: 'brake', length: 2, loop: true, layer: 'pitch'},
 {key: 'start', length: 3, trigger: true, speed: 0},
 {key: 'boost', length: 1.6, trigger: true, over: true, speed: .5},
 {key: 'nitro', length: 3, trigger: true, over: true, speed: .7},
 {key: 'item', length: 1.4, trigger: true, over: true},
 {key: 'spin', length: 1.4, trigger: true, speed: .04},
 {key: 'launch', length: 1.8, trigger: true, speed: 0},
 {key: 'slip', length: 1.2, trigger: true, speed: .12},
 {key: 'bump', length: .8, trigger: true, speed: 0},
 {key: 'ramp_jump', length: 1.4, trigger: true},
 {key: 'respawn', length: 2, trigger: true, speed: 0},
 {key: 'show_off', length: 2.6, trigger: true, gesture: true, speed: 0},
 {key: 'finish', length: 3, trigger: true},
 {key: 'hit', length: .5},
 {key: 'death', length: 2.4}
]
const lengthOf = key => kartClips.find(c => c.key === key).length

export function kartMotion(id) {
 const k = kartSpecs[id], bike = !!k.bike
 const front = bike ? ['wheel_front'] : ['wheel_front_left', 'wheel_front_right']
 const rear = bike ? ['wheel_rear'] : ['wheel_rear_left', 'wheel_rear_right']
 const r = k.wheels.rear.d / 2
 // Whole turns per second at racing speed, so each wheel rolls with the road.
 const turnsOf = w => w.turns ?? round(77 / (PI * w.d))
 const turns = [turnsOf(k.wheels.front), turnsOf(k.wheels.rear)]
 // Turn every wheel by the distance one turn of the rear wheel covers.
 const roll = (p, angle, names = [...front, ...rear]) => { for (const name of names) p.turn(name, angle) }
 const cruise = (p, count) => {
  roll(p, -360 * round(turns[0] * count[0]) * count[1], front)
  roll(p, -360 * round(turns[1] * count[0]) * count[1], rear)
 }
 // The wheels keep the drive speed through a clip of the given length.
 const travel = (p, u, key) => cruise(p, [lengthOf(key), u])
 const spinTrim = (p, angle) => {
  if (k.trim.axis === 'yaw') p.turn('trim', 0, angle)
  else if (k.trim.axis === 'pitch') p.turn('trim', angle)
  else p.turn('trim', 0, 0, angle)
 }
 // Three puffs rise one after another from the exhaust and shrink away.
 const exhaust = (p, u, cycles, strength) => {
  const [x, y, z] = k.exhaustTravel
  for (let i = 0; i < 3; i++) {
   const phase = ((u * cycles + i / 3) % 1 + 1) % 1
   p.move('puff_' + i, x * phase, y * phase, z * phase)
   p.grow('puff_' + i, max(0, strength * smooth((phase - .06) / .2) * (1 - smooth((phase - .55) / .39))))
  }
 }
 const quiet = p => exhaust(p, 0, 1, 0)
 // Tire smoke leaves the rear contact patch and drifts back and up.
 const smoke = (p, u, cycles, strength, kind = 'skid') => {
  for (const [name, s] of sides) for (let i = 0; i < 3; i++) {
   const phase = ((u * cycles + i / 3 + (s > 0 ? 0 : .17)) % 1 + 1) % 1
   const grow = strength * smooth((phase - .02) / .18) * (1 - smooth((phase - .5) / .45))
   p.move(kind + '_' + name + '_' + i, 0, -r + 1.5 + 5 * phase, r + 1 + 9 * phase)
   p.grow(kind + '_' + name + '_' + i, max(0, 1.6 * grow))
  }
 }
 // Sparks spit from the contact patch in short flickering bursts.
 const sparks = (p, u, tier, strength) => {
  for (const [name, s] of sides) {
   const bone = 'spark' + tier + '_' + name, phase = (u * 8 + (s > 0 ? 0 : .5)) % 1
   p.move(bone, 0, -r + (bike ? 2 : 1) + 1.5 * phase + .6 * wave(u, s * .2, 6), r + 1.5 + 3 * phase)
   const flicker = .65 + .35 * wave(u, s * .3, 10)
   p.grow(bone, strength * flicker * (1 + .2 * tier), strength * flicker * (1 + .2 * tier), strength * flicker * (1.2 + .35 * tier))
  }
 }
 // Turn a bone about a point instead of its pivot, by adding the offset the
 // turn would give that point. Only Y and Z are moved.
 const about = (p, name, center, pitch) => {
  const [, y, z] = rotate(center, [pitch * PI / 180, 0, 0])
  p.turn(name, pitch)
  p.move(name, 0, center[1] - y, center[2] - z)
 }
 // Chassis squat under thrust; a bike's frame barely pitches on its springs.
 const squat = (p, pitch, drop, back) => {
  p.turn('body', bike ? pitch * .25 : pitch)
  p.move('body', 0, bike ? 0 : drop, bike ? back * .5 : back)
 }
 const steerWheels = (p, angle) => {
  if (bike) p.turn('fork', 0, angle * .5)
  else {
   p.turn('wheel_front_left', 0, angle)
   p.turn('wheel_front_right', 0, angle)
   p.turn('steering', 0, 0, angle * 2.4)
  }
 }
 // The hatch swings clear before the booster passes it, and the booster is
 // home before the hatch comes down. `spec.doors` can replace the hinge.
 const doors = (p, open) => k.doors ? k.doors(p, open) : p.turn('hatch', -100 * open)
 const reach = k.boost.reach ?? (k.boost.small ? 5 : 6)
 const deploy = (p, {open, out}) => {
  doors(p, open)
  p.move('booster', 0, 0, reach * out)
 }
 // The mast telescopes up in two stages, then the banner swings back into the
 // wind and its outer leaf opens. `u` runs from 0 to 1 while it is out.
 const flag = (p, t, {up, open, flutter = 0}) => {
  const {pole} = k.mast, side = k.mast.lean ?? 1
  p.move('mast_0', 0, (pole - 1) * ease(up / .55), 0)
  p.move('mast_1', 0, (pole - 1) * ease((up - .45) / .55), 0)
  p.turn('banner', 0, side * -90 * open + 13 * flutter * wave(t, 0, 2.2))
  p.turn('banner_tip', 0, side * 180 * open + 22 * flutter * wave(t, .2, 2.2))
 }
 const clips = {
  idle(p, u) {
   spinTrim(p, 360 * u)
   exhaust(p, u, 2, .8)
  },
  drive(p, u) {
   travel(p, u, 'drive')
   spinTrim(p, 720 * u)
   exhaust(p, u, 3, 1)
  },
  // Half the drive speed, backwards.
  reverse(p, u) {
   cruise(p, [1, -u])
   spinTrim(p, -720 * u)
   exhaust(p, u, 4, .9)
  },
  steer(p, u, d) {
   steerWheels(p, -26 * d)
   if (bike) p.turn('lean', 0, 0, -12 * d)
   else p.turn('body', 0, 0, 3 * d)
  },
  drift(p, u, d) {
   const sway = wave(u, 0, 2)
   p.turn('heart', 0, -22 * d - 1.5 * d * sway)
   if (bike) p.turn('lean', 0, 0, -16 * d)
   steerWheels(p, -30 * d)
   if (!bike) p.turn('body', 0, 0, 4 * d + .6 * d * sway)
   smoke(p, u, 4, 1, 'smoke')
  },
  spark(p, u, tier) {
   sparks(p, u, tier, 1)
  },
  surge(p) {
   squat(p, 1.2, -.2, .4)
  },
  brake(p) {
   squat(p, -2, -.3, -.5)
  },
  // Three revs on the lights, then the clutch: the chassis loads its springs
  // once, the rear wheels break loose and the tires smoke.
  start(p, u) {
   const t = u * 3, rev = bump(t, .4, .3) + bump(t, 1.2, .3) + bump(t, 2, .3) + stay(t, 2.25, 2.5, 2.85, 3)
   const load = stay(t, 2.2, 2.55, 2.7, 3)
   squat(p, 1.2 * load, -.25 * load, .4 * load)
   spinTrim(p, 1080 * slide(t, 0, 3))
   exhaust(p, u, 9, .8 + .7 * rev)
   roll(p, -720 * max(0, (t - 2.3) / .7) ** 2, rear)
   smoke(p, u, 6, stay(t, 2.4, 2.6, 2.85, 3))
  },
  boost(p, u) {
   const t = u * 1.6
   deploy(p, {open: stay(t, 0, .22, 1.34, 1.58), out: stay(t, .1, .38, 1.12, 1.42)})
   const fire = stay(t, .3, .5, 1, 1.3)
   squat(p, 1.4 * fire, -.2 * fire, .4 * fire)
  },
  nitro(p, u) {
   const t = u * 3
   deploy(p, {open: stay(t, 0, .22, 2.74, 2.98), out: stay(t, .1, .38, 2.54, 2.82)})
   const stage = stay(t, .5, .8, 2.36, 2.64), fins = stay(t, .66, 1.04, 2.02, 2.4)
   p.move('nitro', 0, 0, 4 * stage)
   p.turn('fin_left', 0, 0, -152 * fins)
   p.turn('fin_right', 0, 0, 152 * fins)
   const lit = stay(t, .3, .5, 2.3, 2.6), blast = stay(t, .8, 1, 2.1, 2.4)
   squat(p, 1.2 * lit + 1.4 * blast, -.2 * lit - .2 * blast, .4 * lit + .4 * blast)
  },
  item(p, u) {
   const t = u * 1.4, {rise, toss, open = 75} = k.tray
   p.turn('lid', open * stay(t, 0, .24, 1.1, 1.38))
   const up = stay(t, .14, .38, .94, 1.2)
   p.move('tray', 0, rise * up)
   // The item flies out and shrinks away, then reappears in the closed tray.
   const fly = max(0, min(1, (t - .38) / .42)), gone = t > .8
   p.move('item', 0, gone ? 0 : toss[1] * 4 * fly * (1 - fly) + 2 * fly, gone ? 0 : toss[2] * (.35 * fly + .65 * fly * fly))
   p.turn('item', gone ? 0 : -360 * fly)
   p.grow('item', !gone ? 1 - .9 * slide(t, .58, .8) : t < 1.2 ? 0 : slide(t, 1.2, 1.35))
  },
  // Two flat spins. The body leans out while the tires slide and settles once.
  spin(p, u) {
   const t = u * 1.4, turn = smooth(t / 1.25), load = stay(t, 0, .3, .8, 1.35)
   p.turn('heart', 0, -720 * turn)
   if (bike) p.turn('lean', 0, 0, -7 * load)
   else p.turn('body', 0, 0, 4.5 * load)
   steerWheels(p, 22 * load)
   roll(p, -360 * slide(t, 0, 1.3), front)
   smoke(p, u, 5, 1.1 * stay(t, 0, .15, .9, 1.3))
   quiet(p)
  },
  // Thrown over once in the air, down on the springs, one low rebound.
  launch(p, u) {
   const t = u * 1.8, fly = t / .78, air = t < .78 ? 4 * fly * (1 - fly) : 0
   const back = (t - .78) / .34, hop = back > 0 && back < 1 ? 4 * back * (1 - back) : 0
   about(p, 'heart', [0, k.center, 0], -360 * smooth((t - .04) / .68))
   p.move('heart', 0, 20 * air + 2 * hop)
   p.move('body', 0, .5 * air + spring(t, .78, {depth: 1.1, rate: 2.4}) + spring(t, 1.12, {depth: .7, rate: 2.4}))
   roll(p, -360 * slide(t, 0, 1.6))
   steerWheels(p, 14 * stay(t, .05, .3, .5, .75))
   exhaust(p, u, 6, 1.3 * stay(t, 0, .1, 1.2, 1.7))
   smoke(p, u, 5, 1.1 * stay(t, .78, .84, 1, 1.35))
  },
  // The tail steps out twice and each swing is smaller than the last.
  slip(p, u) {
   const t = u * 1.2, fade = (1 - ease(t / 1.2)), sway = 26 * sin(2 * PI * t * 1.45) * fade * slide(t, 0, .12)
   p.turn('heart', 0, sway)
   if (bike) p.turn('lean', 0, 0, sway * .25)
   else p.turn('body', 0, 0, -sway * .16)
   steerWheels(p, -sway * .9)
   roll(p, -360 * slide(t, 0, 1.2))
   smoke(p, u, 4, fade)
   quiet(p)
  },
  // A nose hit: the kart is shoved back and the chassis dives once on its springs.
  bump(p, u) {
   const t = u * .8, push = t < .18 ? sin(PI / 2 * t / .18) : 1 - slide(t, .2, .66)
   p.move('heart', 0, 0, 2.6 * push)
   const dive = stay(t, 0, .1, .14, .46) - .35 * stay(t, .3, .5, .52, .8)
   p.turn('body', (bike ? -2 : -4) * dive)
   p.move('body', 0, -.6 * dive, -.7 * dive)
   roll(p, 60 * push)
   steerWheels(p, 12 * stay(t, 0, .12, .2, .6))
   exhaust(p, u, 2, 1.2 * (1 - slide(t, .3, .7)))
  },
  // Nose up off the lip, level at the top and rear wheels first on the ground.
  ramp_jump(p, u) {
   const t = u * 1.4, fly = (t - .14) / .84, air = fly > 0 && fly < 1 ? 4 * fly * (1 - fly) : 0
   const nose = 9 * stay(t, .06, .34, .42, .86) + 3 * stay(t, .7, .92, .98, 1.12)
   const tail = k.wheels.rear.z * sin(nose * PI / 180)
   p.turn('heart', nose)
   p.move('heart', 0, 10 * air + max(0, tail))
   p.move('body', 0, -.9 * stay(t, 0, .07, .1, .22) + .8 * air + spring(t, .98, {depth: 1.2, rate: 2.4}))
   travel(p, u, 'ramp_jump')
   smoke(p, u, 5, 1.1 * stay(t, .96, 1, 1.1, 1.35))
   exhaust(p, u, 4, 1)
  },
  // Set down from above on all four wheels.
  respawn(p, u) {
   const t = u * 2, fall = t < .56 ? 18 * (1 - (t / .56) ** 2) : 0
   const back = (t - .56) / .3, hop = back > 0 && back < 1 ? 4 * back * (1 - back) : 0
   p.move('heart', 0, fall + 1.8 * hop)
   p.move('body', 0, .6 * (1 - slide(t, .3, .56)) + spring(t, .56, {depth: 1.3, rate: 2.4}) + spring(t, .86, {depth: .6, rate: 2.4}))
   roll(p, -360 * slide(t, .5, 1.7))
   spinTrim(p, 720 * slide(t, 0, 1.9))
   smoke(p, u, 4, 1.2 * stay(t, .54, .6, .75, 1.1))
   exhaust(p, u, 4, .9)
  },
  // Parked: the hatch opens, the booster slides half out for a look and folds
  // away again while the engine revs.
  show_off(p, u) {
   const t = u * 2.6
   doors(p, stay(t, .1, .4, 2.15, 2.5))
   p.move('booster', 0, 0, reach * .7 * stay(t, .42, .85, 1.7, 2.12))
   const load = stay(t, .85, 1.15, 1.35, 1.7)
   squat(p, .9 * load, -.2 * load, .3 * load)
   spinTrim(p, 1440 * slide(t, .1, 2.5))
   exhaust(p, u, 9, .8 + .8 * load)
  },
  finish(p, u) {
   const t = u * 3
   flag(p, t, {up: stay(t, .05, .85, 2.15, 2.95), open: stay(t, .7, 1.15, 1.82, 2.27), flutter: stay(t, .95, 1.3, 1.6, 2)})
   travel(p, u, 'finish')
   spinTrim(p, 2160 * u)
   exhaust(p, u, 9, 1.2)
  },
  hit(p, u) {
   const k1 = recoil(u)
   p.turn('body', -2 * k1, 0, 4 * k1)
   p.move('heart', 0, 0, k1)
   if (bike) p.turn('lean', 0, 0, 6 * k1)
   quiet(p)
  },
  death(p, u) {
   const t = u * 2.4, sag = slide(t, 0, .7)
   if (bike) {
    const tip = smooth((t - .3) / .8) ** 1.6
    p.turn('lean', 0, 0, 78 * tip)
    p.move('heart', 0, 4.8 * sin(PI / 2 * tip) - .9 * bump(t, 1.1, .1))
   } else {
    p.move('body', 0, -1.4 * sag)
    p.turn('body', -1.5 * sag, 0, 3 * sag)
    for (const [name, s] of sides) p.turn('wheel_front_' + name, 0, 0, s * 10 * sag)
   }
   doors(p, .38 * slide(t, .3, .6))
   exhaust(p, u, 3, 1.4 * (1 - slide(t, 1.4, 2.3)))
  }
 }
 const tools = {
  k, bike, r, front, rear, sides, turns, reach, wave, smooth, bump, recoil, ease, slide, stay, spring, roll, cruise, travel, spinTrim,
  exhaust, quiet, smoke, sparks, about, squat, steerWheels, doors, deploy, flag, lengthOf, base: {...clips}
 }
 Object.assign(clips, stable[id].clips?.(tools))
 const sampler = {}
 for (const {key, layer} of kartClips) {
  const d = /left/.test(key) ? 1 : -1
  sampler[key] = layer === 'steer' ? (p, u) => clips.steer(p, u, d)
   : layer === 'drift' ? (p, u) => clips.drift(p, u, d)
   : layer === 'spark' ? (p, u) => clips.spark(p, u, Number(key.at(-1)))
   : clips[key]
 }
 return {clips: kartClips, ...sampler}
}

// Offline previews show layers over drive with a weight that eases in and out,
// sparks over a held drift, and over actions on top of drive.
export function previewStack(key, time, length) {
 const clip = kartClips.find(c => c.key === key)
 if (!clip) return [[key, time, 1]]
 if (clip.over) return [['drive', time, 1], [key, time, 1]]
 if (!clip.layer) return [[key, time, 1]]
 const w = stay(time / length, 0, .25, .75, 1)
 if (clip.layer === 'spark') return [['drive', time, 1], ['drift_left', time, 1], [key, time, w]]
 return [['drive', time, 1], [key, time, w]]
}

// Adds weighted clips the way the game blends them: positions and rotations
// sum, scales multiply. Looping clips wrap their own time.
export function composePose(bones, clips, parts) {
 const pose = poseAt(bones)
 for (const [name, t, w] of parts) {
  const clip = clips[name], layer = poseAt(bones, clip, clip.loop === true ? t % clip.animation_length : t)
  for (const [bone, {position, rotation, scale}] of Object.entries(layer)) {
   const into = pose[bone]
   for (let i = 0; i < 3; i++) {
    into.position[i] += w * position[i]
    into.rotation[i] += w * rotation[i]
    into.scale[i] *= 1 + w * (scale[i] - 1)
   }
  }
 }
 return pose
}
// Layer stacks that can play together in game, for the overlap tests.
export function kartStacks() {
 const stacks = []
 const layers = ['steer_left', 'steer_right', 'drift_left', 'drift_right', 'spark_1', 'spark_2', 'spark_3', 'surge', 'brake']
 for (const layer of layers) stacks.push(['drive', layer])
 for (const d of ['left', 'right']) {
  const turn = ['drift_' + d, 'spark_3']
  stacks.push(['drive', ...turn, 'surge'], ['drive', ...turn, 'brake'], ['idle', 'steer_' + d], ['reverse', 'steer_' + d])
  // A wrecked kart stops turning, so its layers fade before the death clip.
  for (const clip of kartClips.filter(c => c.trigger || c.key === 'hit')) {
   stacks.push(clip.over ? ['drive', clip.key, ...turn, 'surge'] : [clip.key, ...turn])
  }
 }
 return stacks
}
