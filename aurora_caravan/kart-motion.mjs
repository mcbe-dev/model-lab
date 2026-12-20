import {kartSpecs} from './karts.mjs'
import {rotate, poseAt} from './rig.mjs'

// Race kart clips. Karts are machines: the frame never rears or breathes. All
// motion comes from wheels, springs, the steering column and hidden parts.
//
// Base clips (idle, drive, reverse) own the wheels and the exhaust. Layers
// (steer, drift, sparks, surge, brake) are added on top with weights, and
// `over` actions (boost, nitro, item) play on top of drive. Layers and over
// clips never touch a bone that a base clip animates with scale, because
// Bedrock multiplies scales from blended clips.
const {sin, cos, PI, max, min, abs} = Math
const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
const ramp = (t, from, to) => smooth((t - from) / (to - from))
const window = (t, a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d))
const bump = (t, at, width) => max(0, 1 - ((t - at) / width) ** 2)
const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
const sides = [['left', 1], ['right', -1]]

export const kartClips = [
 {key: 'idle', length: 2, loop: true, spins: true},
 {key: 'drive', length: 1, loop: true, travel: true, spins: true, rate: true},
 {key: 'reverse', length: 1, loop: true, spins: true, rate: true},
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
 {key: 'item', length: 1.2, trigger: true, over: true},
 {key: 'spin', length: 1.4, trigger: true, speed: .04},
 {key: 'launch', length: 1.8, trigger: true, speed: 0},
 {key: 'slip', length: 1.2, trigger: true, speed: .12},
 {key: 'bump', length: .8, trigger: true, speed: 0},
 {key: 'ramp_jump', length: 1.4, trigger: true},
 {key: 'respawn', length: 2, trigger: true, speed: 0},
 {key: 'show_off', length: 2.6, trigger: true, gesture: true, speed: 0},
 {key: 'finish', length: 2.4, trigger: true},
 {key: 'hit', length: .5},
 {key: 'death', length: 2.4}
]

export function kartMotion(id) {
 const k = kartSpecs[id], bike = !!k.bike
 const wheels = bike ? ['wheel_front', 'wheel_rear'] : ['front', 'rear'].flatMap(n => ['wheel_' + n + '_left', 'wheel_' + n + '_right'])
 const rearWheels = bike ? ['wheel_rear'] : ['wheel_rear_left', 'wheel_rear_right']
 const r = k.wheels.rear.d / 2
 const spinTrim = (p, angle) => {
  if (k.trim.axis === 'yaw') p.turn('trim', 0, angle)
  else p.turn('trim', 0, 0, angle)
 }
 const roll = (p, angle, names = wheels) => { for (const name of names) p.turn(name, angle) }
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
 // Flames trail from a nozzle in three tongues of different length.
 const flames = (p, prefix, t, fire, size) => {
  for (let i = 0; i < 3; i++) {
   const flick = 1 + .18 * sin(2 * PI * (t * 9 + i * .37)) + .1 * sin(2 * PI * (t * 23 + i * .21))
   const s = fire * flick * (1 - .2 * i) * size
   p.move(prefix + '_' + i, 0, 0, fire * (1.5 + i * 2.6 * size))
   p.grow(prefix + '_' + i, s, s, s * (1.4 + .5 * i))
  }
 }
 const flamesOff = (p, prefix) => { for (let i = 0; i < 3; i++) p.grow(prefix + '_' + i, 0) }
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
 const deploy = (p, t, {open, out}) => {
  p.turn('hatch', -100 * open)
  p.move('booster', 0, 0, (k.boost.small ? 5 : 6) * out)
 }
 const clips = {
  idle(p, u) {
   p.move('body', 0, .15 * wave(u, 0, 16))
   p.turn('body', 0, 0, .3 * wave(u, .2, 8))
   spinTrim(p, 360 * u)
   exhaust(p, u, 2, .8)
  },
  drive(p, u) {
   roll(p, -720 * u)
   p.move('body', 0, .22 * wave(u, 0, 4) + .1 * wave(u, .3, 10))
   p.turn('body', .35 * wave(u, .1, 2), 0, .25 * wave(u, .4, 3))
   spinTrim(p, 720 * u)
   exhaust(p, u, 3, 1)
  },
  reverse(p, u) {
   roll(p, 360 * u)
   p.move('body', 0, .15 * wave(u, 0, 4))
   p.turn('body', 0, 0, .2 * wave(u, .3, 2))
   spinTrim(p, -360 * u)
   exhaust(p, u, 2, .9)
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
   steerWheels(p, 14 * d)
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
  start(p, u) {
   const t = u * 3, rev = bump(t, .4, .3) + bump(t, 1.2, .3) + bump(t, 2, .3) + window(t, 2.3, 2.5, 2.85, 3)
   p.move('body', 0, (.12 + .35 * rev) * wave(u, 0, 60))
   p.turn('body', .9 * rev, 0, .4 * rev * wave(u, .2, 45))
   spinTrim(p, 1080 * ramp(t, 0, 3))
   exhaust(p, u, 9, .8 + .7 * rev)
   roll(p, -720 * max(0, (t - 2.3) / .7) ** 2, rearWheels)
   smoke(p, u, 6, window(t, 2.4, 2.6, 2.85, 3))
  },
  boost(p, u) {
   const t = u * 1.6
   deploy(p, t, {open: window(t, 0, .18, 1.38, 1.58), out: window(t, .12, .32, 1.18, 1.42)})
   const fire = window(t, .3, .42, 1, 1.2)
   flames(p, 'flame', t, fire, 1.7)
   flamesOff(p, 'blast')
   squat(p, 1.4 * fire, -.2 * fire, .4 * fire)
  },
  nitro(p, u) {
   const t = u * 3
   deploy(p, t, {open: window(t, 0, .18, 2.78, 2.98), out: window(t, .12, .32, 2.6, 2.82)})
   const stage = window(t, .5, .75, 2.38, 2.62), fins = window(t, .7, .9, 2.22, 2.42)
   p.move('nitro', 0, 0, (k.boost.small ? 4 : 5) * stage)
   p.turn('fin_left', 0, 0, -90 * fins)
   p.turn('fin_right', 0, 0, 90 * fins)
   const lit = window(t, .32, .45, 2.3, 2.5), blast = window(t, .8, .95, 2.2, 2.4)
   flames(p, 'flame', t, lit * (1 + .3 * blast), 1.4)
   flames(p, 'blast', t + .13, blast, 2.4)
   squat(p, 1.2 * lit + 1.4 * blast, -.2 * lit - .2 * blast, .4 * lit + .4 * blast)
   p.turn('body', 0, 0, .5 * blast * wave(t, 0, 30))
  },
  item(p, u) {
   const t = u * 1.2, {rise, toss} = k.tray
   p.turn('lid', 75 * window(t, 0, .15, .9, 1.15))
   p.move('tray', 0, rise * window(t, .1, .28, .78, 1))
   const fly = ramp(t, .3, .7)
   // The item flies out and shrinks away, then reappears in the closed tray.
   const flying = t < .72
   p.move('item', 0, flying ? toss[1] * sin(PI * min(1, fly * 1.2)) : 0, flying ? toss[2] * fly : 0)
   p.turn('item', flying ? -360 * fly : 0)
   p.grow('item', flying ? 1 - .9 * ramp(t, .5, .72) : t < 1.02 ? 0 : 1)
  },
  spin(p, u) {
   const t = u * 1.4, turn = smooth(t / 1.3)
   p.turn('heart', 0, -720 * turn)
   if (bike) p.turn('lean', 0, 0, -5 * sin(PI * turn))
   if (!bike) p.turn('body', 0, 0, 4 * sin(PI * turn) * wave(t, 0, 2))
   steerWheels(p, 20 * wave(t, 0, 2.5) * (1 - turn))
   smoke(p, u, 5, sin(PI * turn) * 1.1)
   quiet(p)
  },
  launch(p, u) {
   const t = u * 1.8, air = t < .7 ? sin(PI * t / .7) : 0
   const center = [0, k.center, 0]
   about(p, 'heart', center, -360 * smooth((t - .05) / .6))
   p.move('heart', 0, 17 * air + 2.2 * bump(t, .9, .12) + .6 * bump(t, 1.18, .08))
   p.move('body', 0, -1.2 * bump(t, .72, .1) - .6 * bump(t, 1.02, .08))
   roll(p, -360 * smooth(t / 1.5))
   steerWheels(p, 12 * wave(t, 0, 3) * (1 - ramp(t, .6, 1.2)))
   exhaust(p, u, 6, 1.3 * window(t, 0, .1, 1.2, 1.7))
  },
  slip(p, u) {
   const t = u * 1.2, fade = (1 - t / 1.2) ** 1.5, sway = 28 * sin(2 * PI * t * 1.6) * fade
   p.turn('heart', 0, sway)
   if (bike) p.turn('lean', 0, 0, sway * .2)
   if (!bike) p.turn('body', 0, 0, -sway * .12)
   steerWheels(p, -sway * .6)
   roll(p, -360 * smooth(t / 1.2))
   smoke(p, u, 4, .8 * fade)
   quiet(p)
  },
  bump(p, u) {
   const k1 = recoil(u), t = u * .8, shake = wave(t, 0, 10) * (1 - ramp(t, 0, .7))
   p.move('heart', 0, 0, 2.5 * k1)
   p.turn('body', -3 * k1, 0, .8 * shake)
   p.move('body', 0, -.5 * k1)
   roll(p, 40 * k1)
   steerWheels(p, 10 * shake)
   exhaust(p, u, 1, 1.2)
  },
  ramp_jump(p, u) {
   const t = u * 1.4, air = t > .15 && t < .95 ? sin(PI * (t - .15) / .8) : 0
   p.move('heart', 0, 9 * air)
   p.turn('heart', -3 * air)
   p.move('body', 0, -1 * bump(t, .08, .08) - 1.5 * bump(t, 1, .1) + .6 * air)
   roll(p, -720 * u)
   exhaust(p, u, 4, 1)
  },
  respawn(p, u) {
   const t = u * 2
   const fall = t < .6 ? 16 * (1 - (t / .6) ** 2) : 0
   p.move('heart', 0, fall + 3 * bump(t, .78, .16) + 1 * bump(t, 1.05, .08))
   p.move('body', 0, -1.4 * bump(t, .62, .08) - .7 * bump(t, .95, .07) - .3 * bump(t, 1.15, .05))
   roll(p, -360 * smooth(t / 1.6))
   smoke(p, u, 2, 1.2 * window(t, .58, .64, .85, 1.15))
   exhaust(p, u, 4, .9)
  },
  show_off(p, u) {
   const t = u * 2.6, pump = window(t, .1, .3, 2.2, 2.5)
   p.move('body', 0, 1.6 * pump * (1 - cos(2 * PI * 3 * ramp(t, .2, 2.3))) / 2)
   p.move('body', 0, .2 * pump * wave(u, 0, 40))
   spinTrim(p, 1440 * ramp(t, .1, 2.5))
   exhaust(p, u, 10, .8 + .8 * pump)
  },
  finish(p, u) {
   const t = u * 2.4, {rise} = k.flag, up = window(t, .1, .45, 2, 2.35)
   p.move('flag_pole', 0, rise * up)
   // The pennant is stowed sideways; it swings back to fly once the pole is up.
   const out = window(t, .35, .55, 1.85, 2.05)
   p.turn('flag', 0, -90 * out + 18 * out * wave(t, 0, 2.5))
   p.move('body', 0, .8 * bump(t, .5, .15) + .5 * bump(t, .9, .12))
   spinTrim(p, 720 * ramp(t, 0, 2.4))
   exhaust(p, u, 6, 1)
  },
  hit(p, u) {
   const k1 = recoil(u)
   p.turn('body', -2 * k1, 0, 4 * k1)
   p.move('heart', 0, 0, k1)
   if (bike) p.turn('lean', 0, 0, 6 * k1)
   quiet(p)
  },
  death(p, u) {
   const t = u * 2.4, sag = smooth(t / .7)
   if (bike) {
    const tip = smooth((t - .3) / .8) ** 1.6
    p.turn('lean', 0, 0, 78 * tip)
    p.move('heart', 0, 4.8 * sin(PI / 2 * tip) - .9 * bump(t, 1.1, .1))
   } else {
    p.move('body', 0, -1.4 * sag)
    p.turn('body', -1.5 * sag, 0, 3 * sag)
    for (const [name, s] of sides) p.turn('wheel_front_' + name, 0, 0, s * 10 * sag)
   }
   p.turn('hatch', -38 * ramp(t, .3, .45) + 6 * bump(t, .5, .12))
   exhaust(p, u, 3, 1.4 * (1 - ramp(t, 1.4, 2.3)))
  }
 }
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
 const w = window(time / length, 0, .25, .75, 1)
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
  const turn = ['steer_' + d, 'drift_' + d, 'spark_3']
  stacks.push(['drive', ...turn, 'surge'], ['drive', ...turn, 'brake'], ['idle', 'steer_' + d], ['reverse', 'steer_' + d])
  // A wrecked kart stops turning, so its layers fade before the death clip.
  for (const clip of kartClips.filter(c => c.trigger || c.key === 'hit')) {
   stacks.push(clip.over ? ['drive', clip.key, ...turn, 'surge'] : [clip.key, ...turn])
  }
 }
 return stacks
}
