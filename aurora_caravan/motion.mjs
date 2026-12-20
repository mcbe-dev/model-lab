import {sides} from './kit.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {side} from '../_build/sides.mjs'
import {kartMotion} from './kart-motion.mjs'

const {sin, cos, PI, max, min, abs} = Math
const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
const lift = (u, delay = 0, cycles = 1) => max(0, cos(2 * PI * (cycles * u - delay)))
const breath = u => (1 - cos(2 * PI * u)) / 2
const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
const ramp = (u, from, to) => smooth((u - from) / (to - from))
const hold = (u, rise, peak, fall, end) => ramp(u, rise, peak) * (1 - ramp(u, fall, end))
const bump = (u, at, width) => max(0, 1 - ((u - at) / width) ** 2)
const drop = t => max(0, min(1, t)) ** 2

function poser() {
 const pose = {}
 const channel = (name, key) => ((pose[name] ??= {})[key] ??= [0, 0, 0])
 return {
  pose,
  turn(name, pitch = 0, yaw = 0, roll = 0) {
   [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
  },
  move(name, x = 0, y = 0, z = 0) {
   [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
  },
  grow(name, x, y = x, z = x) {
   (pose[name] ??= {}).scale = [x, y, z]
  }
 }
}
const hit = (length = .4) => ({key: 'hit', length})
const death = length => ({key: 'death', length})

function legs({height, toe, heel, top, half, belly}) {
 const settle = angle => {
  const a = abs(angle) * PI / 180
  return height * cos(a) + (angle < 0 ? toe : heel) * sin(a) - height
 }
 const reach = angle => height + settle(angle) + top * cos(angle * PI / 180) + half * sin(abs(angle) * PI / 180)
 const plant = (p, name, angle, rise = 0) => {
  p.turn(name, angle)
  p.move(name, 0, settle(angle) + rise)
 }
 return {
  plant,
  trot(p, u, swing, rise) {
   for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
    const delay = s * e > 0 ? 0 : .5
    plant(p, 'leg_' + name + '_' + side(s), swing * wave(u, delay), rise * lift(u, delay))
   }
  },
  fold(p, front, rear) {
   for (const s of sides) {
    plant(p, 'leg_front_' + side(s), front)
    plant(p, 'leg_rear_' + side(s), -rear)
   }
   const touch = max(reach(front), reach(-rear)) - belly, start = height + top - belly
   p.move('heart', 0, touch - start * (1 - min(front, rear) / 82))
  }
 }
}

const mammothLegs = legs({height: 16, toe: 9, heel: 7, top: 6, half: 6.5, belly: 26})
function mammothRest(p, u, sway = 1) {
 for (let i = 0; i < 4; i++) p.turn('flag_' + i, 0, (5 + i * 3) * wave(u, i * .16, 2))
 for (const s of sides) p.turn('lantern_' + side(s), 5 * sway * wave(u, .1), 0, s * 1.5 * sway * (1 + wave(u, .3)))
 p.turn('tail', 0, 0, 5 * sway * wave(u, .1))
 p.turn('tail_tip', 0, 0, 7 * sway * wave(u, .25))
}
const mammoth = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.8, loop: true},
  {key: 'stomp', length: 2.2, trigger: true}, {key: 'gore', length: 2, trigger: true},
  {key: 'trumpet', length: 3.2, gesture: true}, hit(), death(3)
 ],
 idle(p, u) {
  p.move('heart', 0, .5 * wave(u))
  p.turn('head', 1.5 * wave(u, .1), 2 * wave(u, .25))
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, (1 + i * .5) * wave(u, i * .08), (1 + i * .5) * wave(u, .2 + i * .08))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 4 * breath(2 * u))
  mammothRest(p, u)
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .6 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 1.5 * wave(u, .2, 2), 2 * wave(u))
  mammothLegs.trot(p, u, 13, 3)
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, 1.5 * wave(u, i * .1, 2), (1 + i * .6) * wave(u, .15 + i * .08))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 5 * breath(2 * u))
  mammothRest(p, u, 1.4)
 },
 stomp(p, u) {
  const rear = ramp(u, .04, .4) * (1 - drop((u - .5) / .1)), slam = hold(u, .58, .62, .68, .9)
  p.turn('heart', 15 * rear - 1.5 * slam)
  p.turn('head', 6 * rear - 5 * slam)
  for (const s of sides) {
   const a = 15 * PI / 180 * rear
   p.turn('leg_front_' + side(s), -14 * rear * (s > 0 ? 1 : .6))
   p.move('leg_front_' + side(s), 0, 32 * sin(a), 32 * (1 - cos(a)))
   p.turn('ear_' + side(s), 0, 0, s * (16 * rear + 8 * slam))
   p.turn('lantern_' + side(s), -15 * rear + 14 * slam * wave(u, .1, 6))
  }
  for (let i = 0; i < 6; i++) {
   p.turn('trunk_' + i, 9 * rear + 2 * slam)
   if (i < 4) p.turn('flag_' + i, 0, (6 + i * 3) * wave(u, i * .16, 2))
  }
  p.turn('tail', -12 * rear)
 },
 gore(p, u) {
  const wind = hold(u, 0, .34, .4, .52), heave = hold(u, .44, .58, .7, 1)
  p.move('heart', 0, -1.5 * wind, 1.5 * wind - 4 * heave)
  for (const s of sides) {
   mammothLegs.plant(p, 'leg_front_' + side(s), 4 * wind)
   p.turn('ear_' + side(s), 0, 0, s * 12 * (wind + heave))
   p.turn('lantern_' + side(s), -6 * wind + 12 * heave)
  }
  for (const name of ['front', 'rear']) for (const s of sides) p.move('leg_' + name + '_' + side(s), 0, 0, 1 * wind - 3.5 * heave)
  p.move('head', 0, 0, -3 * (wind + heave))
  p.turn('head', -10 * wind + 12 * heave, 6 * wind - 6 * heave)
  for (let i = 0; i < 6; i++) {
   p.turn('trunk_' + i, 5 * wind + 5 * heave)
   if (i < 4) p.turn('flag_' + i, 0, (6 + i * 3) * wave(u, i * .16, 2))
  }
 },
 trumpet(p, u) {
  const k = hold(u, .06, .34, .72, .97), shake = k * wave(u, 0, 8)
  p.turn('head', 5 * k + .8 * shake)
  p.turn('jaw', -16 * k)
  p.move('trunk_0', 0, -2 * k, -3 * k)
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, [20, 18, 18, 18, 17, 12][i] * k, 1.2 * shake)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * (14 * k + 6 * k * wave(u, 0, 4)))
  mammothRest(p, u)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.move('head', 0, 0, -1.2 * k)
  p.turn('head', 5 * k, 4 * k)
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * 12 * k)
   p.turn('lantern_' + side(s), 9 * k)
  }
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, 4 * k)
 },
 death(p, u) {
  const kneel = ramp(u, .08, .46), sink = ramp(u, .14, .52), droop = ramp(u, .45, .85)
  mammothLegs.fold(p, 82 * kneel, 82 * sink)
  p.move('root', 0, .3 * sink)
  p.move('heart', 0, .9 * bump(u, .56, .05))
  p.move('head', 0, 0, -2 * droop)
  p.turn('head', 5 * hold(u, 0, .12, .2, .45) - 4 * droop, 5 * droop)
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, [8, 7, 8, 12, 14, 8][i] * droop, 3 * droop)
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * 5 * droop)
   p.turn('lantern_' + side(s), 12 * (1 - u) * wave(u, 0, 4))
  }
  for (let i = 0; i < 4; i++) p.turn('flag_' + i, 0, (5 + i * 3) * wave(u, i * .16, 2) * (1 - droop))
  p.turn('tail', 10 * sink)
 }
}

const calfLegs = legs({height: 6.5, toe: 5, heel: 3.5, top: 3.5, half: 3.5, belly: 12})
const calf = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'spray', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 5 * wave(u, .2))
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 3 * wave(u, i * .1, 2), 4 * wave(u, i * .1))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 9 * breath(2 * u))
  p.turn('tail', 0, 0, 12 * wave(u, .1, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .6 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  calfLegs.trot(p, u, 20, 1.6)
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 2 + 3 * wave(u, i * .1, 2), 4 * wave(u, i * .1))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 12 * breath(2 * u))
  p.turn('tail', 0, 0, 14 * wave(u, .1))
 },
 spray(p, u) {
  const dip = hold(u, .02, .18, .26, .4), k = hold(u, .3, .46, .76, .97)
  p.turn('head', -6 * dip + 9 * k, 3 * k * wave(u, 0, 5))
  p.move('trunk_0', 0, -k, -2 * k)
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 4 * dip + [26, 26, 24, 20][i] * k, 2 * k * wave(u, i * .1, 5))
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * (20 * k + 8 * k * wave(u, 0, 5)))
   calfLegs.plant(p, 'leg_front_' + side(s), 0, s > 0 ? 2.4 * k * lift(u, 0, 5) : 0)
  }
  p.turn('tail', 0, 0, 16 * wave(u, 0, 4) * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, 6 * k)
  p.turn('heart', 0, 0, 3 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 20 * k)
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 8 * k)
 },
 death(p, u) {
  const tip = drop((u - .12) / .38), settle = ramp(u, .5, .8)
  p.move('root', 13 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 88 * tip - 6 * bump(u, .58, .07))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 10 * tip)
   p.turn('leg_rear_' + side(s), -10 * tip)
   p.turn('ear_' + side(s), 0, 0, s < 0 ? 0 : 10 * settle)
  }
  p.turn('head', -4 * settle)
  for (let i = 0; i < 4; i++) p.turn('trunk_' + i, 6 * settle, -5 * settle)
  return 1
 }
}

const owl = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'scout', length: 3.2, gesture: true}, {key: 'dive', length: 2, trigger: true}, hit(), death(2)
 ],
 beat(p, u, cycles, amount, {tilt = 52, raise = 16} = {}) {
  for (const s of sides) {
   p.turn('wing_' + side(s), tilt)
   p.turn('arm_' + side(s), 0, 0, s * (raise + amount * wave(u, 0, cycles)))
   p.turn('mid_' + side(s), 0, 0, s * (6 + amount * .6 * wave(u, .16, cycles)))
   p.turn('tip_' + side(s), 0, 0, s * (6 + amount * .5 * wave(u, .28, cycles)))
  }
 },
 trail(p, u, pitch, cycles = 1) {
  p.turn('scarf_0', pitch + 5 * wave(u, 0, cycles))
  p.turn('scarf_1', pitch * .5 + 9 * wave(u, .2, cycles))
 },
 tuck(p, angle) {
  for (const s of sides) p.turn('leg_' + side(s), -angle)
 },
 idle(p, u) {
  p.move('root', 0, 8 + 1.4 * wave(u, .3, 3))
  owl.beat(p, u, 3, 24)
  p.turn('head', 0, 8 * wave(u))
  p.turn('fan', 5 * wave(u, .2, 3))
  owl.tuck(p, 12)
  owl.trail(p, u, 12, 2)
 },
 fly(p, u) {
  p.move('root', 0, 10 + 1.2 * wave(u, .3))
  p.turn('heart', -28)
  p.move('head', 0, 1.2, 0)
  p.turn('head', 18)
  owl.beat(p, u, 1, 30, {tilt: 40, raise: 12})
  p.turn('fan', -18 + 5 * wave(u, .2))
  owl.tuck(p, 34)
  owl.trail(p, u, 34, 1)
 },
 scout(p, u) {
  const look = hold(u, .08, .24, .38, .5) - hold(u, .46, .62, .78, .94)
  p.move('root', 0, 8 + 1.4 * wave(u, .3, 4))
  owl.beat(p, u, 4, 24)
  p.move('head', 0, .8 * abs(look))
  p.turn('head', 0, 82 * look, 5 * look)
  p.turn('fan', 5 * wave(u, .2, 4))
  owl.tuck(p, 12)
  owl.trail(p, u, 12, 2)
 },
 dive(p, u) {
  const climb = hold(u, 0, .28, .34, .48), swoop = hold(u, .36, .52, .62, .84)
  p.move('root', 0, 8 + 9 * climb - 3 * swoop, 5 * climb - 12 * swoop)
  p.turn('heart', 16 * climb - 46 * swoop)
  p.move('head', 0, 1.6 * swoop)
  p.turn('head', -8 * climb + 20 * swoop)
  for (const s of sides) {
   p.turn('wing_' + side(s), 52 - 36 * swoop)
   p.turn('arm_' + side(s), 0, 0, s * ((16 + 22 * wave(u, 0, 4)) * (1 - swoop) + 14 * climb + 26 * swoop))
   p.turn('mid_' + side(s), 0, 0, s * ((6 + 13 * wave(u, .16, 4)) * (1 - swoop) + 10 * swoop))
   p.turn('tip_' + side(s), 0, 0, s * ((6 + 11 * wave(u, .28, 4)) * (1 - swoop) + 10 * swoop))
  }
  p.turn('fan', -16 * swoop)
  owl.tuck(p, 12 + 20 * swoop)
  owl.trail(p, u, 12 + 34 * swoop, 2)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 8, 2 * k)
  p.turn('heart', 12 * k)
  owl.beat(p, u, 1, 24)
  p.turn('head', -8 * k)
  owl.tuck(p, 12)
  owl.trail(p, u, 12)
 },
 death(p, u) {
  const fall = drop(u / .5), back = ramp(u, .12, .58), settle = ramp(u, .5, .8)
  p.move('root', 0, 8)
  p.turn('heart', 84 * back)
  for (const s of sides) {
   p.turn('wing_' + side(s), 52 + 44 * back)
   p.turn('arm_' + side(s), 0, 0, s * (16 * (1 - back) + 34 * hold(u, .06, .24, .34, .62)))
   p.turn('mid_' + side(s), 0, 0, s * (6 * (1 - back) + 20 * hold(u, .1, .3, .4, .66)))
   p.turn('tip_' + side(s), 0, 0, s * (6 * (1 - back) + 16 * hold(u, .14, .36, .46, .7)))
   p.turn('leg_' + side(s), -12 * (1 - back) + 12 * settle)
  }
  p.turn('fan', 50 * back)
  p.turn('head', 0, 14 * settle)
  owl.trail(p, 0, 12 * (1 - back))
  return fall
 }
}

const balloon = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 2, loop: true, travel: true},
  {key: 'survey', length: 3.6, gesture: true}, {key: 'ascend', length: 2.4, trigger: true}, hit(), death(2.8)
 ],
 hang(p, u, cycles, amount) {
  for (const s of sides) {
   p.turn('arm_' + side(s), amount * wave(u, .2, cycles), 0, s * (4 + 3 * wave(u, .3, cycles)))
   p.turn('leg_' + side(s), amount * wave(u, s > 0 ? .25 : .4, cycles))
  }
 },
 idle(p, u) {
  p.move('root', 0, 6 + 1.6 * wave(u))
  p.turn('heart', 0, 6 * wave(u, .1), 1.5 * wave(u, .2))
  p.turn('balloon', 1.2 * wave(u, .3), 0, -2 * wave(u, .25))
  balloon.hang(p, u, 1, 7)
 },
 fly(p, u) {
  p.move('root', 0, 7 + wave(u))
  p.turn('heart', 8 + 1.5 * wave(u, .1))
  p.turn('balloon', -4 + 1.5 * wave(u, .3), 0, 1.5 * wave(u))
  balloon.hang(p, u, 1, 6)
  for (const s of sides) p.turn('leg_' + side(s), -14)
 },
 survey(p, u) {
  const k = hold(u, .04, .2, .82, .98), scan = wave(u, 0, 2) * k
  p.move('root', 0, 6 + 1.2 * k + .6 * wave(u, 0, 2))
  p.turn('heart', 0, 26 * scan)
  p.turn('balloon', 0, -14 * scan)
  for (const s of sides) {
   p.turn('arm_' + side(s), 58 * k + 6 * k * wave(u, s * .1, 4), 0, s * 6 * k)
   p.turn('leg_' + side(s), 5 * wave(u, .2, 2))
  }
 },
 ascend(p, u) {
  const dip = hold(u, 0, .16, .2, .34), rise = hold(u, .22, .5, .64, .98)
  p.move('root', 0, 6 - 4 * dip + 20 * rise)
  p.turn('heart', 0, 0, 2 * rise * wave(u, 0, 3))
  p.turn('balloon', 0, 0, -2 * rise * wave(u, .1, 3))
  for (const s of sides) {
   p.turn('arm_' + side(s), 0, 0, s * (4 + 10 * dip + 34 * rise))
   p.turn('leg_' + side(s), 12 * rise * wave(u, s * .2, 3))
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 6 - 1.5 * k)
  p.turn('heart', 10 * k, 0, 6 * k)
  p.turn('balloon', -5 * k, 0, -4 * k)
  for (const s of sides) p.turn('arm_' + side(s), 0, 0, s * (4 + 22 * k))
 },
 death(p, u) {
  const land = drop(u / .36), tip = drop((u - .4) / .34)
  p.move('root', 28 * tip, 6 - .6 * wave(u, 0, 6) * (1 - land))
  p.turn('root', 0, 0, -4 * hold(u, .3, .38, .4, .5) + 91 * tip - 5 * bump(u, .82, .06))
  p.turn('heart', 0, 0, 4 * wave(u, 0, 4) * (1 - land))
  p.turn('balloon', 0, 0, -3 * wave(u, .1, 4) * (1 - land))
  for (const s of sides) {
   p.turn('arm_' + side(s), 14 * tip, 0, s < 0 ? 0 : 18 * tip)
   p.turn('leg_' + side(s), 9 * s * tip)
  }
  return land
 }
}

const puffs = [[-14, 25], [14, 25], [14, 14.5], [-14, 14.5]]
const wisp = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'drift', length: 1.6, loop: true, travel: true},
  {key: 'kindle', length: 3.2, gesture: true}, {key: 'volley', length: 2.2, trigger: true}, hit(), death(2.4)
 ],
 orbit(p, k, angle, radius = 18) {
  puffs.forEach(([x, y], i) => {
   const a = (angle + [225, 135, 45, 315][i]) * PI / 180
   p.move('puff_' + i, (radius * sin(a) - x) * k, (21 - y) * k, radius * cos(a) * k)
  })
 },
 bob(p, u, height, amount) {
  puffs.forEach((_, i) => p.move('puff_' + i, 0, height + amount * wave(u, i * .25)))
 },
 idle(p, u) {
  p.move('heart', 0, 8 + 1.4 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 5 * wave(u, .1), 2 * wave(u, .3))
  p.turn('wick', 7 * wave(u, .25), 0, 5 * wave(u, .4))
  p.turn('lantern', 8 * wave(u, .3), 0, 5 * wave(u, .15))
  wisp.bob(p, u, 8, 1.8)
 },
 drift(p, u) {
  p.move('heart', 0, 9 + wave(u))
  p.turn('heart', -12, 0, 3 * wave(u, .2))
  p.turn('wick', -18 + 8 * wave(u, .25))
  p.turn('arm', 10)
  p.turn('lantern', -10 + 9 * wave(u, .3))
  wisp.bob(p, u, 9, 1.6)
  puffs.forEach((_, i) => p.move('puff_' + i, 0, 0, 3 + 1.5 * wave(u, .1 + i * .2)))
 },
 kindle(p, u) {
  const k = hold(u, .04, .26, .74, .97)
  p.move('heart', 0, 8 + 3 * k + wave(u))
  p.turn('heart', 6 * k)
  p.turn('wick', 6 * wave(u, .2, 2))
  p.turn('arm', 24 * k)
  p.turn('lantern', -30 * k + 6 * k * wave(u, 0, 3))
  wisp.bob(p, u, 8 + 4 * k, 1)
  wisp.orbit(p, k, 360 * ramp(u, .1, .9), 20)
 },
 volley(p, u) {
  const gather = hold(u, 0, .24, .42, .5), throwAt = i => hold(u, .4 + i * .05, .52 + i * .05, .6 + i * .05, .92)
  p.move('heart', 0, 8 + 2 * gather, 2 * gather)
  p.turn('heart', 10 * gather - 10 * hold(u, .42, .54, .66, .92))
  p.turn('wick', -8 * gather)
  p.turn('lantern', 10 * wave(u, 0, 3) * (1 - u))
  puffs.forEach(([x], i) => {
   const t = throwAt(i)
   p.move('puff_' + i, Math.sign(x) * (4 * gather - 3 * t), 8 + 2 * gather, 6 * gather - 34 * t)
  })
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 8, 2 * k)
  p.turn('heart', 10 * k, 0, 8 * k)
  p.turn('lantern', 14 * k)
  puffs.forEach(([x, y], i) => p.move('puff_' + i, Math.sign(x) * 5 * k, 8 + (y > 20 ? 3 : -3) * k, 2 * k))
 },
 death(p, u) {
  const sink = ramp(u, .1, .62), set = ramp(u, .2, .56)
  p.move('heart', 0, 8 - 9.4 * sink)
  p.turn('heart', -5 * hold(u, .5, .7, .9, 2))
  p.turn('wick', 4 * wave(u, 0, 3) * (1 - sink))
  p.move('lantern', 1.5 * set, 8.56 * sink, -8 * set)
  p.turn('lantern', 5 * hold(u, .5, .7, .9, 2))
  puffs.forEach(([x, y], i) => {
   const start = .06 + (3 - i) * .08, t = (u - start) / .3, floor = 2.5 - y - 8
   p.move('puff_' + i, Math.sign(x) * (y > 20 ? 9 : 3) * ramp(u, start, start + .5), 8 + floor * drop(t) + (t > 1 ? 4 * bump(t, 1.35, .35) : 0), (y > 20 ? 6 : -3) * ramp(u, start, start + .5))
  })
 }
}

const penguin = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'chip', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u))
  p.turn('arm_left', 3 * wave(u, .1), 0, 4 * breath(u))
  p.turn('arm_right', 0, 0, -1.5 * breath(u))
 },
 walk(p, u) {
  p.move('heart', 0, .8)
  p.turn('heart', 0, 3 * wave(u), 5 * wave(u, .25))
  p.turn('head', 0, -3 * wave(u), -4 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.move('leg_' + side(s), 0, 1.6 * lift(u, delay), -3 * wave(u, delay))
   p.turn('leg_' + side(s), 8 * lift(u, delay))
  }
  p.turn('arm_left', 14 * wave(u, .5), 0, 8)
  p.turn('arm_right', 5 * wave(u), 0, -3)
  p.turn('pick', -5 * wave(u))
  p.move('pick', 0, 1.6)
 },
 chip(p, u) {
  const wind = t => hold(t, 0, .6, .64, .8), hits = t => hold(t, .66, .8, .86, 1.04)
  const beat = u < .5 ? u * 2 : u * 2 - 1
  const raise = u < .5 ? wind(beat) : wind(beat), swing = hits(beat)
  p.turn('heart', 4 * raise - 8 * swing)
  p.turn('head', -2 * raise + 4 * swing)
  p.move('arm_right', -1.5 * (raise + swing))
  p.turn('arm_right', 100 * raise + 52 * swing)
  p.turn('pick', -10 * raise - 146 * swing)
  p.turn('arm_left', -14 * raise + 18 * swing, 0, 14 * (raise + swing))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 7 * k)
  p.turn('head', -5 * k, 6 * k)
  p.turn('arm_left', 0, 0, 24 * k)
  p.turn('arm_right', 0, 0, -8 * k)
 },
 death(p, u) {
  const tip = drop((u - .1) / .42), settle = ramp(u, .5, .8)
  p.move('root', 0, 0, -14 * tip)
  p.turn('root', -5 * hold(u, 0, .07, .1, .2) + 90 * tip - 6 * bump(u, .6, .07))
  for (const s of sides) {
   p.turn('arm_' + side(s), 0, 0, s * 26 * tip)
   p.turn('leg_' + side(s), 10 * tip * (s > 0 ? 1 : .4))
  }
  p.turn('pick', 0, 0, 34 * tip)
  p.turn('head', 0, 10 * settle)
  return 1
 }
}

const huskyLegs = legs({height: 7, toe: 5.5, heel: 2.5, top: 1, half: 2.5, belly: 9.5})
const husky = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .8, loop: true}, {key: 'run', length: .5, loop: true},
  {key: 'howl', length: 2.8, gesture: true}, hit(), death(1.8)
 ],
 wag(p, u, cycles, amount) {
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 0, 0, amount * (i ? .4 : 1) * wave(u, i * .06, cycles))
 },
 pant(p, u, cycles) {
  p.turn('jaw', -5 - 4 * breath(cycles * u))
  p.turn('tongue', 4 * wave(u, .1, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 1.5 * wave(u, .1, 2), 8 * wave(u))
  husky.pant(p, u, 6)
  husky.wag(p, u, 4, 14)
 },
 walk(p, u) {
  p.move('heart', 0, 1 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2))
  huskyLegs.trot(p, u, 22, 1.2)
  husky.pant(p, u, 2)
  husky.wag(p, u, 2, 10)
 },
 run(p, u) {
  const bob = 2.4 + .9 * wave(u, .05), rock = 4 * wave(u, .25)
  p.move('heart', 0, bob)
  p.turn('heart', rock)
  p.turn('head', -1.3 * rock)
  for (const s of sides) {
   const skew = s > 0 ? 0 : .08
   p.turn('leg_front_' + side(s), 34 * wave(u, skew))
   p.move('leg_front_' + side(s), 0, bob + 16 * sin(rock * PI / 180))
   p.turn('leg_rear_' + side(s), 34 * wave(u, .5 + skew))
   p.move('leg_rear_' + side(s), 0, bob)
  }
  husky.pant(p, u, 1)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [26, -4, -6, -4, -4][i] + 4 * wave(u, i * .1))
 },
 howl(p, u) {
  const k = hold(u, .06, .28, .76, .96)
  p.turn('head', 40 * k + 1.5 * k * wave(u, 0, 8))
  p.move('head', 0, k, k)
  p.turn('jaw', -22 * k)
  p.turn('tongue', 10 * k)
  p.turn('tail_0', -10 * k)
  husky.wag(p, u, 2, 6 * (1 - k))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('head', 8 * k, 10 * k)
  p.turn('jaw', -12 * k)
  p.turn('tail_0', 14 * k)
 },
 death(p, u) {
  const front = ramp(u, .08, .48), rear = ramp(u, .1, .5), rest = ramp(u, .45, .85)
  huskyLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .24, .5) - 26 * rest, 8 * rest)
  p.move('head', 0, -rest, -2.4 * rest)
  p.turn('tongue', -8 * rest)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [26, 14, 12, 10, 8][i] * rest)
 }
}

const seal = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'scoot', length: 1.2, loop: true, travel: true},
  {key: 'applaud', length: 2.4, gesture: true}, hit(), death(2.2)
 ],
 scarf(p, u, pitch, cycles = 1) {
  p.turn('scarf_0', pitch + 4 * wave(u, .2, cycles))
 },
 idle(p, u) {
  p.move('head', 0, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 9 * wave(u), 3 * wave(u, .2))
  p.turn('rump', 0, 4 * wave(u, .2))
  p.turn('fluke', 6 * breath(2 * u), 5 * wave(u, .3))
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 3 * breath(u))
  seal.scarf(p, u, 4)
 },
 scoot(p, u) {
  const push = breath(u)
  p.turn('heart', 7 * push)
  p.move('heart', 0, 1.2 * push, -2.4 * wave(u, .1))
  p.turn('head', -5 * push)
  p.turn('rump', -8 * push)
  p.turn('fluke', 12 * breath(u + .15))
  for (const s of sides) p.turn('flipper_' + side(s), 0, -s * 22 * wave(u, .1), s * 12 * lift(u, .85) - s * 6 * push)
  seal.scarf(p, u, 8)
 },
 applaud(p, u) {
  const k = hold(u, .04, .2, .8, .97)
  p.turn('heart', 9 * k)
  p.move('heart', 0, 1.7 * k)
  p.turn('head', 4 * k, 4 * k * wave(u, 0, 2), 5 * k * wave(u, .1, 2))
  p.turn('rump', -9 * k)
  p.turn('fluke', 14 * k * breath(5 * u))
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * k * (36 * breath(5 * u) - 4))
  seal.scarf(p, u, 10 * k, 3)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('head', 0, 0, .8 * k)
  p.turn('head', 6 * k, 8 * k)
  p.turn('fluke', 18 * k)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 16 * k)
  seal.scarf(p, u, 10 * k)
 },
 death(p, u) {
  const roll = ramp(u, .16, .58), settle = ramp(u, .55, .85)
  const tuck = ramp(u, .1, .5)
  p.move('root', 8 * roll)
  p.turn('root', 0, 0, 84 * roll - 5 * bump(u, .64, .06))
  p.move('flipper_left', 2.4 * ramp(u, 0, .16))
  p.turn('flipper_left', 0, 48 * ramp(u, .04, .24), 6 * settle)
  p.move('flipper_right', -2 * tuck)
  p.turn('flipper_right', 0, 0, -84 * tuck)
  p.turn('head', 5 * hold(u, 0, .1, .2, .4), 0, -4 * settle)
  p.turn('rump', 0, 5 * settle)
  p.turn('fluke', 0, 6 * settle)
  return 1
 }
}

const hareFront = legs({height: 7, toe: 2.5, heel: 1.5, top: 0, half: 0, belly: 0})
const hare = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'hop', length: .7, loop: true, travel: true},
  {key: 'thump', length: 2.4, gesture: true}, hit(), death(2)
 ],
 ears(p, pitch, roll = 0, yaw = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, s * yaw, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1, 2), 7 * wave(u), 2 * wave(u, .3))
  for (const s of sides) p.turn('ear_' + side(s), 3 * wave(u, s > 0 ? .1 : .35), 0, s * 3 * breath(2 * u))
  p.turn('ear_right', 0, 10 * hold(u, .55, .62, .72, .8))
  p.turn('tail', 0, 0, 8 * wave(u, .2, 2))
  p.turn('pennant', 0, 10 * wave(u, .25, 2))
 },
 hop(p, u) {
  const air = max(0, wave(u))
  p.move('root', 0, 3.6 * air + 1.2 * lift(u, .1))
  p.turn('heart', 4 * wave(u, -.04))
  p.turn('head', -5 * wave(u, -.04))
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -18 * lift(u, .1))
   hareFront.plant(p, 'leg_front_' + side(s), 26 * lift(u, .32) - 12 * lift(u, .72))
  }
  hare.ears(p, 4 + 12 * air)
  p.turn('tail', 12 * wave(u, .1))
  p.turn('pennant', 0, 14 * wave(u, .2))
 },
 thump(p, u) {
  const k = hold(u, .04, .2, .82, .97), a = 13 * k * PI / 180
  const stamp = bump(u, .42, .07) + bump(u, .6, .07), shake = bump(u, .46, .04) + bump(u, .64, .04)
  p.turn('heart', 13 * k - 1.2 * shake)
  p.move('heart', 0, 1.2 * k)
  p.turn('head', -11 * k)
  for (const s of sides) {
   p.move('leg_front_' + side(s), 0, cos(a) + 9 * sin(a) - 1 + 1.2 * k, sin(a) - 9 * cos(a) + 9)
   p.turn('leg_front_' + side(s), 28 * k)
  }
  p.move('leg_rear_right', 0, 1.2 * stamp)
  p.turn('leg_rear_right', 14 * stamp)
  hare.ears(p, -4 * k, 8 * k, 14 * k * wave(u, 0, 2))
  p.turn('tail', 0, 0, 10 * k * wave(u, 0, 6))
  p.turn('pennant', 0, 12 * wave(u, .1, 3) * k + 8 * shake)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 4 * k)
  p.turn('head', 6 * k, 9 * k)
  hare.ears(p, 24 * k, 6 * k)
  p.turn('pennant', 0, 18 * k)
 },
 death(p, u) {
  const tip = drop((u - .12) / .38), settle = ramp(u, .5, .82)
  p.move('root', 10 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 86 * tip - 5 * bump(u, .58, .07))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 16 * settle)
   p.turn('leg_rear_' + side(s), -22 * settle)
  }
  hare.ears(p, 26 * settle, 0, 0)
  p.turn('head', -6 * settle)
  p.turn('pennant', 0, 10 * (1 - settle) * wave(u, 0, 3))
  return 1
 }
}

const narwhal = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'swim', length: 1.6, loop: true, travel: true},
  {key: 'breach', length: 3.2, gesture: true}, {key: 'lunge', length: 2, trigger: true}, hit(), death(2.4)
 ],
 stroke(p, u, cycles, amount) {
  p.turn('heart', -.25 * amount * wave(u, .4, cycles))
  p.turn('tail_0', amount * wave(u, 0, cycles))
  p.turn('tail_1', 1.3 * amount * wave(u, .12, cycles))
  p.turn('tail_2', 1.6 * amount * wave(u, .24, cycles))
 },
 fins(p, u, cycles, amount, rest = 0) {
  for (const s of sides) p.turn('flipper_' + side(s), 0, -s * rest, s * amount * wave(u, .2, cycles))
 },
 idle(p, u) {
  p.move('root', 0, 6 + 1.5 * wave(u))
  narwhal.stroke(p, u, 2, 8)
  narwhal.fins(p, u, 2, 10)
  p.turn('head', 1.5 * wave(u, .3), 4 * wave(u))
 },
 swim(p, u) {
  p.move('root', 0, 7 + wave(u, .1))
  p.turn('heart', 0, 3 * wave(u, .3))
  narwhal.stroke(p, u, 1, 16)
  narwhal.fins(p, u, 1, 8, 16)
  p.turn('head', 0, -2 * wave(u, .3))
 },
 breach(p, u) {
  const k = hold(u, .04, .2, .8, .97)
  const up = hold(u, .06, .28, .34, .5), down = hold(u, .44, .6, .68, .94)
  p.move('root', 0, 6 + 9 * bump(u, .44, .3), -4 * up + 4 * down)
  p.turn('heart', 26 * up - 22 * down)
  narwhal.stroke(p, u, 4, 14 * k)
  narwhal.fins(p, u, 4, 18 * k, 10 * k)
  p.turn('head', 6 * up)
 },
 lunge(p, u) {
  const wind = hold(u, 0, .3, .36, .46), thrust = hold(u, .42, .52, .66, .92)
  p.move('root', 0, 6 + 2 * wind - 1.5 * thrust, 5 * wind - 14 * thrust)
  p.turn('heart', 10 * wind - 6 * thrust)
  p.turn('head', -4 * wind + 6 * thrust)
  p.turn('tail_0', -12 * wind + 16 * thrust * wave(u, 0, 4))
  p.turn('tail_1', -14 * wind + 20 * thrust * wave(u, .12, 4))
  p.turn('tail_2', -16 * wind + 24 * thrust * wave(u, .24, 4))
  narwhal.fins(p, u, 3, 6, 24 * thrust)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 6 - .8 * k, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('head', -6 * k)
  p.turn('tail_0', 12 * k)
  p.turn('tail_1', 10 * k)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 20 * k)
 },
 death(p, u) {
  const fall = drop(u / .55), roll = ramp(u, .06, .5), settle = ramp(u, .5, .85)
  p.move('root', 0, 6)
  p.turn('heart', -4 * settle, 0, 168 * roll)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * (24 * hold(u, .04, .2, .3, .6) - 10 * settle))
  p.turn('tail_0', -6 * settle + 10 * (1 - settle) * wave(u, 0, 3))
  p.turn('tail_1', -8 * settle + 12 * (1 - settle) * wave(u, .12, 3))
  p.turn('tail_2', -10 * settle)
  p.turn('head', 4 * settle)
  return fall
 }
}

// A body bone pitched about its pivot carries the legs hung from root with it.
function carry(p, leg, legPivot, bodyPivot, pitch) {
 const a = pitch * PI / 180, dy = legPivot[1] - bodyPivot[1], dz = legPivot[2] - bodyPivot[2]
 p.move(leg, 0, dy * cos(a) - dz * sin(a) - dy, dy * sin(a) + dz * cos(a) - dz)
 p.turn(leg, pitch)
}

const samoyedLegs = legs({height: 9, toe: 5, heel: 3, top: 2, half: 2.5, belly: 9.5})
const samoyed = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: .8, loop: true}, {key: 'run', length: .5, loop: true},
  {key: 'shake', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 wag(p, u, cycles, amount, lift = 0) {
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, lift * (i ? .3 : 1), 0, amount * (i ? .35 : 1) * wave(u, i * .07, cycles))
 },
 pant(p, u, cycles, open = 1) {
  p.turn('jaw', open * (-6 - 4 * breath(cycles * u)))
  p.turn('tongue', open * 5 * wave(u, .1, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u, 0, 2))
  p.turn('head', 1.5 * wave(u, .1, 2), 6 * wave(u), 4 * hold(u, .55, .62, .78, .86))
  samoyed.pant(p, u, 6)
  samoyed.wag(p, u, 4, 8)
  p.turn('bell', 4 * wave(u, .2, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .9 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2))
  samoyedLegs.trot(p, u, 22, 1.4)
  samoyed.pant(p, u, 2)
  samoyed.wag(p, u, 2, 10)
  p.turn('bell', 10 * wave(u, .25, 2))
 },
 run(p, u) {
  const bob = 2.2 + .9 * wave(u, .05), rock = 4 * wave(u, .25)
  p.move('heart', 0, bob)
  p.turn('heart', rock)
  p.turn('head', -1.3 * rock)
  for (const s of sides) {
   const skew = s > 0 ? 0 : .08
   p.turn('leg_front_' + side(s), 32 * wave(u, skew))
   p.move('leg_front_' + side(s), 0, bob + 17 * sin(rock * PI / 180))
   p.turn('leg_rear_' + side(s), 32 * wave(u, .5 + skew))
   p.move('leg_rear_' + side(s), 0, bob)
  }
  samoyed.pant(p, u, 1, 1.4)
  p.turn('bell', 18 + 8 * wave(u, .2))
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [-14, -2, -2, 0, 0][i] + 4 * wave(u, i * .1))
 },
 shake(p, u) {
  const k = hold(u, .08, .2, .66, .8), shiver = k * wave(u, 0, 9)
  p.move('heart', 0, -.6 * hold(u, 0, .08, .7, .85))
  p.turn('heart', 0, 0, 7 * shiver)
  p.turn('head', -3 * k, 16 * k * wave(u, .04, 9), 10 * k * wave(u, .06, 9))
  p.turn('jaw', -4 * k)
  p.turn('bell', 0, 0, -14 * k * wave(u, .1, 9))
  samoyed.wag(p, u, 9, 12 * k)
  const settle = hold(u, .8, .86, .9, 1)
  p.turn('head', 4 * settle)
  samoyed.pant(p, u, 4, settle)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 3 * k)
  p.turn('head', 8 * k, 10 * k)
  p.turn('jaw', -10 * k)
  p.turn('bell', -18 * k)
  p.turn('tail_0', 16 * k)
 },
 death(p, u) {
  const front = ramp(u, .08, .48), rear = ramp(u, .1, .5), rest = ramp(u, .45, .85)
  samoyedLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .24, .5) - 22 * rest, 10 * rest)
  p.move('head', 0, -rest, -2 * rest)
  p.turn('tongue', -8 * rest)
  p.turn('bell', 20 * rest)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [20, 12, 10, 8, 6][i] * rest)
  return rest
 }
}

const foxLegs = legs({height: 7, toe: 2.5, heel: 1.5, top: 1.5, half: 1.5, belly: 6.5})
const fox = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'pounce', length: 2.6, gesture: true}, hit(), death(2)
 ],
 brush(p, u, cycles, amount, lift = 0) {
  p.turn('tail_0', lift + amount * .3 * wave(u, .1, cycles), amount * wave(u, 0, cycles))
  p.turn('tail_1', -lift * .4, amount * 1.2 * wave(u, .12, cycles))
  p.turn('tail_2', -lift * .3, amount * 1.4 * wave(u, .24, cycles))
 },
 ears(p, pitch, roll = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1, 2), 10 * wave(u), 3 * wave(u, .25))
  fox.ears(p, 0, 4 * breath(2 * u))
  p.turn('ear_left', 0, 0, 14 * hold(u, .3, .34, .4, .46))
  fox.brush(p, u, 1, 8)
  p.turn('scarf_0', 4 * wave(u, .2, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  foxLegs.trot(p, u, 24, 1.2)
  fox.brush(p, u, 1, 10, 4)
  p.turn('scarf_0', 10 + 6 * wave(u, .2, 2))
 },
 pounce(p, u) {
  const crouch = hold(u, .04, .24, .38, .44), listen = hold(u, .04, .14, .38, .44)
  const leap = hold(u, .42, .52, .58, .66), dive = hold(u, .56, .64, .82, .92)
  const air = bump(u, .55, .12)
  p.move('root', 0, 9 * air, -8 * ramp(u, .44, .66) * (1 - ramp(u, .8, .98)))
  p.move('heart', 0, -1.6 * crouch - 1.2 * dive)
  p.turn('heart', -4 * crouch + 26 * leap - 38 * dive)
  p.turn('head', 4 * crouch - 10 * listen * wave(u, 0, 3) - 10 * leap + 24 * dive, 0, 14 * listen)
  p.move('head', 0, -1.2 * dive)
  fox.ears(p, -10 * listen, 8 * listen)
  for (const s of sides) {
   foxLegs.plant(p, 'leg_front_' + side(s), -12 * crouch + 20 * leap - 30 * dive)
   foxLegs.plant(p, 'leg_rear_' + side(s), 12 * crouch - 30 * leap + 14 * dive)
  }
  fox.brush(p, u, 2, 6 * (1 - dive), 16 * leap + 22 * dive)
  p.turn('scarf_0', 20 * leap - 10 * dive)
  return dive
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('head', 8 * k, 10 * k)
  fox.ears(p, 20 * k, 10 * k)
  p.turn('tail_0', 14 * k)
  p.turn('scarf_0', 12 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  foxLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 16 * rest, 12 * rest, 6 * rest)
  p.move('head', 0, -rest)
  fox.ears(p, 24 * rest, 10 * rest)
  p.turn('tail_0', 6 * rest, -40 * rest)
  p.turn('tail_1', 0, -40 * rest)
  p.turn('tail_2', 0, -30 * rest)
  return rest
 }
}

const oxLegs = legs({height: 12, toe: 3.5, heel: 2.5, top: 0, half: 3, belly: 12})
const musk = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true},
  {key: 'snort', length: 2.8, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .4 * wave(u))
  p.turn('heart', .8 * wave(u, .1))
  p.turn('head', 2 * wave(u, .15), 5 * wave(u, .3), 2 * hold(u, .6, .66, .74, .82))
  p.turn('head', 6 * hold(u, .6, .66, .74, .82))
 },
 walk(p, u) {
  p.move('heart', 0, .6 + .5 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.4 * wave(u, .2))
  p.turn('head', 2.5 * wave(u, .2, 2), 3 * wave(u))
  oxLegs.trot(p, u, 15, 1.2)
 },
 snort(p, u) {
  const paw = hold(u, .04, .14, .44, .52), toss = hold(u, .5, .6, .7, .86), dip = hold(u, .04, .2, .44, .5)
  const scrape = paw * wave(u, 0, 5)
  p.turn('heart', -2 * dip + 3 * toss)
  p.move('heart', 0, -.6 * dip)
  p.turn('head', -8 * dip + 16 * toss, 8 * toss * wave(u, .1, 4), -6 * toss)
  p.move('head', 0, -.8 * dip, -1.5 * dip)
  oxLegs.plant(p, 'leg_front_left', 9 * scrape)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.4 * k)
  p.turn('heart', 2 * k, 0, 2 * k)
  p.turn('head', 10 * k, 8 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .5), rear = ramp(u, .16, .56), rest = ramp(u, .5, .88)
  oxLegs.fold(p, 80 * front, 80 * rear)
  p.turn('heart', 0, 0, 3 * rest)
  p.turn('head', 6 * hold(u, 0, .14, .22, .45) - 4 * rest, 10 * rest, 6 * rest)
  p.move('head', 0, -2 * rest, -2 * rest)
  return rest
 }
}

const ptarmigan = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'flutter', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 step(p, u, stride, rise) {
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.move('leg_' + side(s), 0, rise * up, -stride * wave(u, delay + .25))
   p.turn('leg_' + side(s), 10 * up)
  }
 },
 wings(p, roll, flap = 0, u = 0, cycles = 1) {
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (roll + flap * wave(u, 0, cycles)))
 },
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u, 0, 2))
  const peck = hold(u, .5, .55, .58, .64)
  p.turn('heart', -10 * peck)
  p.turn('head', -26 * peck + 2 * wave(u, .1, 2), 18 * wave(u), 6 * hold(u, .1, .16, .3, .36))
  p.turn('tail', 5 * wave(u, .2, 2) + 14 * hold(u, .82, .85, .88, .92))
  ptarmigan.wings(p, 0)
 },
 walk(p, u) {
  const thrust = (u * 2) % 1
  p.move('heart', 0, .5 + .4 * lift(u, .25, 2))
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  p.move('head', 0, 0, thrust < .3 ? -1.6 * smooth(thrust / .3) : -1.6 * (1 - smooth((thrust - .3) / .7)))
  p.turn('head', 3 * wave(u, .1, 2))
  ptarmigan.step(p, u, 2.4, 1.6)
  p.turn('tail', 6 * wave(u, .2, 2))
  ptarmigan.wings(p, 3)
 },
 flutter(p, u) {
  const k = hold(u, .1, .22, .62, .78), crouch = hold(u, 0, .08, .12, .2) + hold(u, .72, .8, .86, .96)
  p.move('root', 0, 6 * bump(u, .42, .22) * k)
  p.move('heart', 0, -.8 * crouch)
  p.turn('heart', 6 * k)
  p.turn('head', -8 * k)
  ptarmigan.wings(p, 60 * k, 26 * k, u, 6)
  p.turn('tail', -10 * k)
  for (const s of sides) p.turn('leg_' + side(s), -20 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 6 * k)
  p.turn('head', -8 * k, 12 * k)
  ptarmigan.wings(p, 24 * k)
  p.turn('tail', 18 * k)
 },
 death(p, u) {
  const tip = drop((u - .12) / .4), settle = ramp(u, .5, .82)
  p.move('root', 9 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 84 * tip - 5 * bump(u, .6, .07))
  ptarmigan.wings(p, 30 * hold(u, .04, .2, .3, .55))
  for (const s of sides) p.turn('leg_' + side(s), -24 * settle)
  p.turn('head', -8 * settle, 0, -6 * settle)
  p.turn('tail', 10 * settle)
  return 1
 }
}

const walrus = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'scoot', length: 1.4, loop: true, travel: true},
  {key: 'brew', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 hat(p, u, amount, cycles = 1) {
  p.turn('pompom', amount * wave(u, .2, cycles), 0, amount * .6 * wave(u, .35, cycles))
 },
 idle(p, u) {
  p.move('head', 0, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 7 * wave(u), 2 * wave(u, .2))
  p.turn('heart', .8 * wave(u, .05))
  p.turn('rump', 0, 3 * wave(u, .2))
  p.turn('fluke', -6 * breath(2 * u), 4 * wave(u, .3))
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 3 * breath(u))
  p.turn('kettle', 0, 0, 1.5 * wave(u, .15))
  walrus.hat(p, u, 6, 2)
 },
 scoot(p, u) {
  const push = breath(u)
  p.turn('heart', 6 * push)
  p.move('heart', 0, 1.4 * push, -2.4 * wave(u, .1))
  p.turn('head', -5 * push)
  p.turn('rump', -7 * push)
  p.turn('fluke', -12 * breath(u + .15))
  for (const s of sides) p.turn('flipper_' + side(s), 0, -s * 20 * wave(u, .1), s * 10 * lift(u, .85) - s * 6 * push)
  p.turn('kettle', -4 * push + 3 * wave(u, .25), 0, 2 * wave(u, .3))
  p.move('lid', 0, .5 * lift(u, .3, 2))
  walrus.hat(p, u, 14)
 },
 brew(p, u) {
  const k = hold(u, .04, .18, .82, .96), boil = hold(u, .3, .4, .66, .76)
  p.turn('heart', 5 * k)
  p.move('heart', 0, .8 * k)
  p.turn('head', 8 * k, -12 * hold(u, .22, .32, .5, .6), -4 * hold(u, .22, .32, .5, .6))
  p.move('head', 0, .6 * k, -1 * k)
  p.move('lid', 0, boil * (1 + lift(u, 0, 12)), 0)
  p.turn('lid', 6 * boil * wave(u, .1, 12), 0, 5 * boil * wave(u, .3, 12))
  p.turn('kettle', 0, 0, 1.5 * boil * wave(u, 0, 12))
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * k * (18 * breath(3 * u)))
  p.turn('fluke', -14 * k * breath(4 * u))
  walrus.hat(p, u, 10 * k, 3)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('head', 0, .4 * k, .4 * k)
  p.turn('head', 5 * k, 8 * k)
  p.turn('fluke', -16 * k)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 14 * k)
  p.move('lid', 0, 1.5 * k)
  p.turn('kettle', -4 * k)
  walrus.hat(p, u, 16 * k)
 },
 death(p, u) {
  const slump = ramp(u, .1, .5), settle = ramp(u, .5, .86)
  p.turn('heart', 4 * hold(u, 0, .1, .16, .3) - 3 * slump)
  p.move('heart', 0, -1.2 * slump)
  p.move('head', 0, -3.6 * slump, -2.4 * slump)
  p.turn('head', 6 * slump, 14 * settle, 8 * settle)
  for (const s of sides) p.turn('flipper_' + side(s), 0, -s * 14 * slump, s * 8 * slump)
  p.turn('fluke', -6 * settle)
  p.turn('kettle', 0, 0, -8 * settle)
  p.move('lid', 0, 0, 0)
  p.turn('lid', 0, 0, 10 * settle)
  walrus.hat(p, u, 10 * (1 - settle), 3)
  p.turn('pompom', 0, 0, 30 * settle)
  return slump
 }
}

const cubLegs = legs({height: 7.5, toe: 3, heel: 2, top: 0, half: 2, belly: 6})
const cubHip = [0, 4, 9]
const cub = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .9, loop: true},
  {key: 'stand', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('heart', .8 * wave(u, .1))
  p.turn('head', 2 * wave(u, .1, 2), 12 * wave(u), 5 * wave(u, .3))
  p.turn('head', -6 * hold(u, .6, .66, .72, .8) * (1 + wave(u, 0, 16)) / 2)
 },
 walk(p, u) {
  p.move('heart', 0, .6 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 3 * wave(u), 2.5 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -4 * wave(u), -3 * wave(u, .2))
  cubLegs.trot(p, u, 22, 1.4)
 },
 stand(p, u) {
  const up = hold(u, .06, .3, .7, .9), sniff = hold(u, .3, .36, .6, .66)
  const pitch = 58 * up
  carry(p, 'heart', [0, 7, 3], cubHip, pitch)
  for (const s of sides) {
   carry(p, 'leg_front_' + side(s), [s * 3.6, 7.5, -2], cubHip, pitch)
   p.turn('leg_front_' + side(s), -40 * up + 10 * sniff * wave(u, s * .25, 4), 0, s * 8 * up)
   cubLegs.plant(p, 'leg_rear_' + side(s), -10 * up)
  }
  p.turn('head', -40 * up + 6 * sniff * wave(u, 0, 10), 14 * sniff * wave(u, .1, 2))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 4 * k)
  p.turn('head', 10 * k, 10 * k)
 },
 death(p, u) {
  const tip = drop((u - .12) / .4), settle = ramp(u, .5, .82)
  p.move('root', 11 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 86 * tip - 5 * bump(u, .6, .07))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 14 * settle)
   p.turn('leg_rear_' + side(s), -16 * settle)
  }
  p.turn('head', -6 * settle, 6 * settle)
  return 1
 }
}

const deerLegs = legs({height: 18, toe: 3, heel: 2, top: 0, half: 2, belly: 16.5})
const reindeer = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1.1, loop: true},
  {key: 'jingle', length: 2.6, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2.5 * wave(u, .1), 8 * wave(u), 2 * wave(u, .3))
  const graze = hold(u, .55, .65, .8, .9)
  p.turn('head', -20 * graze * (1 + .15 * wave(u, 0, 20)))
  p.move('head', 0, -2 * graze, -1 * graze)
 },
 walk(p, u) {
  p.move('heart', 0, .6 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 3 * wave(u, .2, 2), -2 * wave(u))
  deerLegs.trot(p, u, 20, 1.4)
 },
 jingle(p, u) {
  const k = hold(u, .06, .2, .7, .88), shake = k * wave(u, 0, 6)
  p.turn('head', 10 * k, 20 * shake, 12 * k * wave(u, .05, 6))
  p.turn('heart', 0, 0, 2 * shake)
  for (const s of sides) p.turn('antler_' + side(s), 0, 0, -s * 3 * k * wave(u, .15, 6))
  deerLegs.plant(p, 'leg_front_right', 10 * hold(u, .12, .2, .26, .34), .8 * bump(u, .23, .06))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 3 * k)
  p.turn('head', 10 * k, 10 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .5), rear = ramp(u, .14, .54), rest = ramp(u, .5, .88)
  deerLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .22, .45) - 4 * rest, 12 * rest, 6 * rest)
  p.move('head', 0, -2 * rest, -2 * rest)
  return rest
 }
}

const ermineLegs = legs({height: 5, toe: 2, heel: 1, top: 0, half: 1, belly: 4})
const ermineHip = [0, 5, 6]
const ermine = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'bound', length: .6, loop: true, travel: true},
  {key: 'periscope', length: 3.2, gesture: true}, hit(), death(1.8)
 ],
 tail(p, u, cycles, amount, lift = 0) {
  p.turn('tail_0', lift + amount * .4 * wave(u, .1, cycles), amount * wave(u, 0, cycles))
  p.turn('tail_1', lift * .5, amount * 1.3 * wave(u, .15, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .1, 2), 14 * wave(u) + 20 * hold(u, .4, .44, .5, .54), 3 * wave(u, .3))
  p.turn('lantern', 6 * wave(u, .2, 2), 0, 5 * wave(u, .35))
  ermine.tail(p, u, 2, 10)
 },
 bound(p, u) {
  const arch = wave(u)
  p.move('root', 0, 1.8 * max(0, wave(u, .05)))
  p.turn('heart', 8 * arch)
  p.move('heart', 0, .6 * abs(arch))
  p.turn('head', -6 * arch)
  for (const s of sides) {
   ermineLegs.plant(p, 'leg_front_' + side(s), -26 * wave(u, s > 0 ? .02 : .06))
   ermineLegs.plant(p, 'leg_rear_' + side(s), -26 * wave(u, s > 0 ? .5 : .54))
  }
  p.turn('lantern', 14 * wave(u, .25))
  ermine.tail(p, u, 1, 6, -10 * wave(u, .15))
 },
 periscope(p, u) {
  const up = hold(u, .06, .24, .74, .9), look = hold(u, .26, .36, .44, .54) - hold(u, .48, .58, .64, .72)
  const pitch = 64 * up
  carry(p, 'heart', [0, 5, 2], ermineHip, pitch)
  for (const s of sides) {
   carry(p, 'leg_front_' + side(s), [s * 2, 5, -5], ermineHip, pitch)
   p.turn('leg_front_' + side(s), -50 * up)
   ermineLegs.plant(p, 'leg_rear_' + side(s), -8 * up)
  }
  p.turn('head', -28 * up, 70 * look)
  p.move('head', 0, .6 * up, -1.2 * up)
  p.turn('lantern', -36 * up + 6 * wave(u, .1, 4) * up)
  ermine.tail(p, u, 3, 8 * up, -60 * up)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('head', 10 * k, 12 * k)
  p.turn('lantern', 20 * k)
  p.turn('tail_0', 18 * k)
 },
 death(p, u) {
  const tip = drop((u - .1) / .4), settle = ramp(u, .5, .82)
  p.move('root', 6 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 86 * tip - 5 * bump(u, .6, .07))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 16 * settle)
   p.turn('leg_rear_' + side(s), -16 * settle)
  }
  p.turn('head', -6 * settle, 10 * settle)
  p.turn('lantern', 30 * settle)
  p.turn('tail_0', 0, -20 * settle)
  p.turn('tail_1', 0, -20 * settle)
  return 1
 }
}

const tern = {
 clips: [
  {key: 'idle', length: 1.6, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'dive', length: 2.8, gesture: true}, hit(), death(2)
 ],
 beat(p, u, cycles, amount, raise = 8) {
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (raise + amount * wave(u, 0, cycles)))
   p.turn('tip_' + side(s), 0, 0, s * (4 + amount * .7 * wave(u, .14, cycles)))
  }
 },
 tuck(p, angle) {
  for (const s of sides) p.turn('leg_' + side(s), -angle)
 },
 idle(p, u) {
  p.move('root', 0, 12 + 1.2 * wave(u, .3, 2))
  p.turn('heart', 10 + 2 * wave(u, .1, 2))
  p.turn('head', -8, 10 * wave(u))
  tern.beat(p, u, 4, 30, 10)
  p.turn('tail', 6 * wave(u, .2, 2))
  p.turn('streamer', 0, 10 * wave(u, .3, 2))
  tern.tuck(p, 10)
 },
 fly(p, u) {
  p.move('root', 0, 14 + 1 * wave(u, .3))
  p.turn('heart', -6 + 2 * wave(u, .2))
  p.turn('head', 6)
  tern.beat(p, u, 1, 34, 6)
  p.turn('tail', 4 * wave(u, .2))
  p.turn('streamer', 0, 14 * wave(u, .25, 2))
  tern.tuck(p, 60)
 },
 dive(p, u) {
  const climb = hold(u, .02, .24, .3, .42), plunge = hold(u, .36, .5, .56, .7), pull = hold(u, .58, .7, .8, .96)
  p.move('root', 0, 12 + 8 * climb - 10 * plunge + 2 * pull, 2 * climb - 6 * plunge - 6 * pull)
  p.turn('heart', 10 + 16 * climb - 70 * plunge + 16 * pull)
  p.turn('head', -8 + 14 * plunge)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, -s * 30 * plunge, s * ((10 + 30 * wave(u, 0, 6)) * (1 - plunge) + 60 * plunge))
   p.turn('tip_' + side(s), 0, 0, s * ((4 + 20 * wave(u, .14, 6)) * (1 - plunge) + 20 * plunge))
  }
  p.turn('tail', -10 * plunge)
  p.turn('streamer', 0, 14 * wave(u, .2, 4))
  tern.tuck(p, 10 + 50 * plunge)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 12 - k, 2 * k)
  p.turn('heart', 10 + 14 * k, 0, 10 * k)
  tern.beat(p, u, 2, 30, 10 + 20 * k)
  p.turn('head', -8 - 8 * k)
  p.turn('streamer', 0, 24 * k)
  tern.tuck(p, 10)
 },
 death(p, u) {
  const fall = drop(u / .5), fold = ramp(u, .16, .56), settle = ramp(u, .5, .82)
  p.move('root', 0, 12)
  p.turn('heart', 10 * (1 - fold) - 6 * hold(u, .48, .56, .6, .72), 0, 18 * fold)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, -s * 78 * fold, s * ((10 + 34 * hold(u, .02, .14, .2, .4)) * (1 - fold) - 4 * settle))
   p.turn('tip_' + side(s), 0, -s * 24 * fold, s * 4 * (1 - fold))
  }
  p.turn('head', -8 + 10 * settle, 16 * settle, -8 * settle)
  p.turn('tail', 6 * settle)
  p.turn('streamer', 0, 20 * (1 - settle) * wave(u, 0, 3))
  tern.tuck(p, 10 + 50 * fold)
  return fall
 }
}

const striderLegs = legs({height: 16, toe: 4, heel: 2, top: 1.5, half: 1.5, belly: 13})
const strider = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'scan', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .4 * wave(u))
  p.turn('heart', 0, 3 * wave(u, .2), .8 * wave(u, .1))
  p.move('stack', 0, .6 * breath(2 * u))
  p.turn('stack', 0, 0, 3 * wave(u, .3))
 },
 walk(p, u) {
  p.move('heart', 0, .3 * wave(u, .1, 2))
  p.turn('heart', 0, 2 * wave(u), 1 * wave(u, .2))
  striderLegs.trot(p, u, 16, 2.4)
  p.turn('stack', 3 * wave(u, .2, 2), 0, 3 * wave(u, .3))
 },
 scan(p, u) {
  const k = hold(u, .06, .2, .8, .94), sweep = k * wave(u, 0, 1.5)
  p.move('heart', 0, -1 * k)
  p.turn('heart', 3 * k, 30 * sweep)
  p.move('stack', 0, 3 * k)
  p.turn('stack', 0, -20 * sweep)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, -.8 * k, 1.2 * k)
  p.turn('heart', 6 * k, 0, 4 * k)
  p.turn('stack', -10 * k, 0, 8 * k)
 },
 death(p, u) {
  const sag = drop((u - .12) / .4), splay = ramp(u, .1, .52), settle = ramp(u, .5, .82)
  for (const name of ['front', 'rear']) for (const s of sides) {
   p.turn('leg_' + name + '_' + side(s), (name === 'front' ? 1 : -1) * 12 * splay, 0, s * 76 * splay)
   p.move('leg_' + name + '_' + side(s), s * 2 * splay, -12.5 * sag)
  }
  p.turn('heart', -6 * hold(u, .3, .45, .5, .7), 0, 4 * settle)
  p.turn('stack', 14 * settle, 0, 20 * settle)
  p.move('stack', 0, -1.5 * settle)
  p.move('heart', 0, -13 * sag)
  return sag
 }
}

// Third wave
const malamuteLegs = legs({height: 8, toe: 4.5, heel: 2.5, top: 1, half: 2.5, belly: 10})
const malamute = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .9, loop: true},
  {key: 'dig', length: 2.8, gesture: true}, hit(), death(2)
 ],
 wag(p, u, cycles, amount, lift = 0) {
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, lift * (i ? .3 : 1), 0, amount * (i ? .35 : 1) * wave(u, i * .07, cycles))
 },
 pant(p, u, cycles, open = 1) {
  p.turn('jaw', open * (-5 - 4 * breath(cycles * u)))
  p.turn('tongue', open * 4 * wave(u, .1, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .35 * wave(u))
  p.turn('head', 1.5 * wave(u, .1, 2), 7 * wave(u), 4 * hold(u, .6, .66, .8, .88))
  malamute.pant(p, u, 5)
  malamute.wag(p, u, 2, 7)
  p.turn('cairn', 0, 0, 1.2 * wave(u, .2))
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.4 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  malamuteLegs.trot(p, u, 20, 1.4)
  malamute.pant(p, u, 2)
  malamute.wag(p, u, 1, 10)
  p.turn('cairn', 2.5 * wave(u, .25, 2), 0, 2 * wave(u, .3))
 },
 dig(p, u) {
  const k = hold(u, .06, .18, .74, .88), scrape = k * wave(u, 0, 7)
  p.turn('heart', -3 * k)
  p.move('heart', 0, -.5 * k)
  p.turn('head', -18 * k + 3 * scrape, 10 * k * wave(u, .1, 2))
  p.move('head', 0, -1 * k)
  for (const s of sides) {
   const swing = k * wave(u, s > 0 ? 0 : .5, 7)
   malamuteLegs.plant(p, 'leg_front_' + side(s), -10 * k + 14 * swing, 1.2 * k * max(0, swing))
   malamuteLegs.plant(p, 'leg_rear_' + side(s), -6 * k)
  }
  malamute.wag(p, u, 7, 12 * k, 10 * k)
  p.turn('cairn', 0, 0, 3 * scrape)
  const shake = hold(u, .86, .9, .94, 1)
  p.turn('head', 0, 10 * shake * wave(u, 0, 16))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 3 * k)
  p.turn('head', 8 * k, 10 * k)
  p.turn('jaw', -8 * k)
  p.turn('cairn', -8 * k, 0, 5 * k)
  p.turn('tail_0', 16 * k)
 },
 death(p, u) {
  const front = ramp(u, .08, .48), rear = ramp(u, .12, .52), rest = ramp(u, .45, .85)
  malamuteLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .24, .5) - 20 * rest, 12 * rest)
  p.move('head', 0, -rest, -2 * rest)
  p.turn('tongue', -8 * rest)
  p.turn('cairn', 0, 0, -10 * rest)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [20, 12, 10, 8, 6][i] * rest)
  return rest
 }
}

const corgiLegs = legs({height: 5, toe: 2.5, heel: 1.5, top: 0, half: 1.5, belly: 6})
const corgi = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .6, loop: true},
  {key: 'wiggle', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 ears(p, pitch, roll = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1, 2), 9 * wave(u), 8 * hold(u, .3, .36, .5, .58))
  corgi.ears(p, 0, 3 * breath(2 * u))
  p.turn('tail', 0, 20 * wave(u, 0, 4))
 },
 walk(p, u) {
  p.move('heart', 0, .4 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  corgiLegs.trot(p, u, 28, 1.1)
  corgi.ears(p, -4 * wave(u, .2, 2))
  p.turn('tail', 0, 24 * wave(u, 0, 2))
 },
 wiggle(p, u) {
  const k = hold(u, .06, .16, .76, .9), hop = bump(u, .5, .08) + bump(u, .66, .08)
  p.move('root', 0, 2.4 * hop)
  p.turn('heart', -4 * k, 14 * k * wave(u, 0, 6), 3 * k * wave(u, .1, 6))
  p.turn('head', 6 * k, -16 * k * wave(u, 0, 6), 8 * k)
  corgi.ears(p, -6 * k, 8 * k * breath(6 * u))
  p.turn('tail', 0, 30 * k * wave(u, 0, 12))
  for (const s of sides) corgiLegs.plant(p, 'leg_front_' + side(s), -12 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('head', 8 * k, 10 * k)
  corgi.ears(p, 16 * k, 10 * k)
  p.turn('tail', 14 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  corgiLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 12 * rest, 14 * rest, 6 * rest)
  corgi.ears(p, 18 * rest, 12 * rest)
  p.turn('tail', 0, -20 * rest)
  return rest
 }
}

const wolfLegs = legs({height: 10, toe: 3, heel: 2, top: 0, half: 1.5, belly: 10})
const wolf = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .9, loop: true},
  {key: 'howl', length: 3.4, gesture: true}, hit(), death(2.2)
 ],
 tail(p, u, cycles, amount, lift = 0) {
  p.turn('tail_0', lift, amount * wave(u, 0, cycles))
  p.turn('tail_1', lift * .4, amount * 1.2 * wave(u, .1, cycles))
  p.turn('tail_2', lift * .3, amount * 1.4 * wave(u, .2, cycles))
 },
 ears(p, pitch, roll = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u) + 22 * hold(u, .5, .56, .66, .72), 2 * wave(u, .3))
  wolf.ears(p, 0, 3 * breath(u))
  p.turn('ear_right', -10 * hold(u, .52, .56, .62, .68))
  wolf.tail(p, u, 1, 5)
  p.turn('scarf_0', 4 * wave(u, .2, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', -3 + 2 * wave(u, .2, 2), -3 * wave(u))
  wolfLegs.trot(p, u, 22, 1.4)
  wolf.tail(p, u, 1, 8, 6)
  p.turn('scarf_0', 10 + 6 * wave(u, .2, 2))
 },
 howl(p, u) {
  const k = hold(u, .06, .24, .76, .92), cry = hold(u, .24, .3, .7, .78)
  p.turn('heart', 10 * k)
  p.move('heart', 0, -.8 * k)
  for (const s of sides) wolfLegs.plant(p, 'leg_rear_' + side(s), 8 * k)
  p.turn('head', 46 * k + 3 * cry * wave(u, 0, 10), 0, 4 * cry * wave(u, .2, 3))
  p.turn('jaw', -26 * cry * (.8 + .2 * wave(u, 0, 5)))
  wolf.ears(p, -16 * k, 8 * k)
  wolf.tail(p, u, 2, 4 * k, -10 * k)
  p.turn('scarf_0', 16 * k + 6 * cry * wave(u, .1, 6))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 3 * k)
  p.turn('head', 10 * k, 10 * k)
  wolf.ears(p, 20 * k, 10 * k)
  p.turn('jaw', -10 * k)
  p.turn('tail_0', 14 * k)
  p.turn('scarf_0', 14 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .5), rear = ramp(u, .14, .54), rest = ramp(u, .5, .88)
  wolfLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .22, .45) - 16 * rest, 14 * rest, 6 * rest)
  p.move('head', 0, -1.5 * rest)
  wolf.ears(p, 24 * rest, 10 * rest)
  wolf.tail(p, u, 0, 0, -8 * rest)
  p.turn('tail_0', 0, -34 * rest)
  p.turn('tail_1', 0, -24 * rest)
  p.turn('scarf_0', 20 * rest)
  return rest
 }
}

const lynxLegs = legs({height: 10, toe: 3, heel: 2, top: 0, half: 1.5, belly: 10.5})
const lynx = {
 clips: [
  {key: 'idle', length: 3.4, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'groom', length: 3.2, gesture: true}, hit(), death(2)
 ],
 ears(p, pitch, roll = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  p.turn('head', 2 * wave(u, .1), 12 * wave(u), 3 * wave(u, .3))
  lynx.ears(p, 0, 3 * breath(u))
  p.turn('ear_left', -12 * hold(u, .34, .38, .42, .48))
  p.turn('tail', 10 * hold(u, .7, .74, .8, .86) * (1 + wave(u, 0, 12)) / 2)
 },
 walk(p, u) {
  p.move('heart', 0, .3 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1 * wave(u, .2))
  p.turn('head', -2 + 1.5 * wave(u, .2, 2), -2 * wave(u))
  lynxLegs.trot(p, u, 20, 1.3)
  p.turn('tail', 6 + 4 * wave(u, .2, 2))
 },
 groom(p, u) {
  const k = hold(u, .06, .2, .78, .92), lick = hold(u, .2, .28, .7, .78) * wave(u, 0, 6)
  p.turn('heart', 8 * k)
  p.move('heart', 0, -.6 * k)
  for (const s of sides) lynxLegs.plant(p, 'leg_rear_' + side(s), 6 * k)
  p.turn('leg_front_right', 46 * k + 6 * lick)
  p.move('leg_front_right', 0, 1.5 * k, -3 * k)
  lynxLegs.plant(p, 'leg_front_left', -6 * k)
  p.turn('head', -18 * k + 6 * lick, -20 * k, -10 * k)
  lynx.ears(p, -6 * k, 6 * k)
  p.turn('tail', 0, 14 * k * wave(u, .2, 3))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 3 * k)
  p.turn('head', 8 * k, 12 * k)
  lynx.ears(p, 24 * k, 12 * k)
  p.turn('tail', 20 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .48), rear = ramp(u, .12, .52), rest = ramp(u, .45, .86)
  lynxLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 8 * rest, 14 * rest, 6 * rest)
  p.move('head', 0, 0, -.8 * rest)
  p.move('head', 0, -1.2 * rest)
  lynx.ears(p, 20 * rest, 14 * rest)
  p.turn('tail', -10 * rest, -20 * rest)
  return rest
 }
}

const wolverineLegs = legs({height: 6, toe: 2.5, heel: 1.5, top: 0, half: 1.5, belly: 6})
const wolverine = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'lope', length: .7, loop: true, travel: true},
  {key: 'snack', length: 3.4, gesture: true}, hit(), death(1.8)
 ],
 tail(p, u, cycles, amount, lift = 0) {
  p.turn('tail_0', lift, amount * wave(u, 0, cycles))
  p.turn('tail_1', lift * .4, amount * 1.3 * wave(u, .12, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  p.turn('head', 3 * wave(u, .1, 2), 12 * wave(u), 3 * wave(u, .3))
  p.turn('head', -6 * hold(u, .6, .66, .72, .8) * (1 + wave(u, 0, 14)) / 2)
  wolverine.tail(p, u, 1, 6)
  p.turn('tin', 0, 0, 1 * wave(u, .2))
 },
 lope(p, u) {
  const arch = wave(u)
  p.move('root', 0, 1.2 * max(0, wave(u, .05)))
  p.turn('heart', 5 * arch)
  p.move('heart', 0, .4 * abs(arch))
  p.turn('head', -4 * arch)
  for (const s of sides) {
   wolverineLegs.plant(p, 'leg_front_' + side(s), -24 * wave(u, s > 0 ? .02 : .08))
   wolverineLegs.plant(p, 'leg_rear_' + side(s), -24 * wave(u, s > 0 ? .5 : .56))
  }
  p.turn('tin', -3 * arch, 0, 2 * wave(u, .25))
  p.turn('lid', 4 * lift(u, .2))
  wolverine.tail(p, u, 1, 6, -6 * wave(u, .15))
 },
 snack(p, u) {
  const look = hold(u, .06, .2, .8, .92), open = hold(u, .2, .3, .62, .72), chew = hold(u, .4, .46, .86, .92)
  p.turn('heart', 0, -8 * look)
  p.turn('head', 14 * look - 4 * chew * breath(6 * u), 40 * look * (1 - chew) + 10 * chew, 8 * look * (1 - chew))
  p.move('head', 0, 1.5 * look, -1.2 * look)
  p.turn('lid', 70 * open)
  p.turn('tin', 0, 6 * look)
  wolverine.tail(p, u, 3, 10 * look)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 4 * k)
  p.turn('head', 10 * k, 12 * k)
  p.turn('lid', 24 * k)
  p.turn('tail_0', 16 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  wolverineLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 10 * rest, 16 * rest, 6 * rest)
  p.turn('lid', 40 * hold(u, .1, .2, .5, .7))
  p.turn('tail_0', 0, -30 * rest)
  p.turn('tail_1', 0, -30 * rest)
  return rest
 }
}

const lemmingLegs = legs({height: 3, toe: 1, heel: 1, top: 0, half: 1, belly: 2.5})
const lemmingHip = [0, 3, 3.5]
const lemming = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'scurry', length: .4, loop: true, travel: true},
  {key: 'read', length: 3.2, gesture: true}, hit(), death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  p.turn('head', 6 * wave(u, 0, 8) * hold(u, .1, .14, .3, .34), 16 * wave(u), 4 * wave(u, .3))
  p.turn('map', 0, 0, 2 * wave(u, .2))
 },
 scurry(p, u) {
  p.move('heart', 0, .3 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 4 * wave(u), 2 * wave(u, .2))
  p.turn('head', 3 * wave(u, .2, 2))
  lemmingLegs.trot(p, u, 30, .8)
  p.turn('map', 4 * wave(u, .25, 2), 0, 3 * wave(u, .3))
 },
 read(p, u) {
  const up = hold(u, .06, .22, .76, .92), tilt = hold(u, .3, .38, .52, .6) - hold(u, .54, .62, .7, .76)
  const pitch = 56 * up
  carry(p, 'heart', [0, 3, 1], lemmingHip, pitch)
  for (const s of sides) {
   carry(p, 'leg_front_' + side(s), [s * 2, 3, -2], lemmingHip, pitch)
   p.turn('leg_front_' + side(s), -44 * up)
   lemmingLegs.plant(p, 'leg_rear_' + side(s), -8 * up)
  }
  p.turn('head', -36 * up, 0, 18 * tilt)
  p.turn('map', -20 * up)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, .8 * k)
  p.turn('head', 10 * k, 14 * k)
  p.turn('map', 12 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  lemmingLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 8 * rest, 14 * rest, 8 * rest)
  p.turn('map', 0, 0, -14 * rest)
  return rest
 }
}

const birdStep = (p, u, stride, rise, legs = ['leg_left', 'leg_right']) => {
 legs.forEach((name, i) => {
  const delay = i ? .5 : 0, up = lift(u, delay)
  p.move(name, 0, rise * up, -stride * wave(u, delay + .25))
  p.turn(name, 10 * up)
 })
}
const birdRest = (p, u, drop, legs = ['leg_left', 'leg_right']) => {
 const sit = ramp(u, .12, .55)
 p.move('heart', 0, -drop * sit)
 for (const name of legs) {
  p.turn(name, -84 * sit)
  p.move(name, 0, -drop * .8 * sit)
 }
 return sit
}
const puffin = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'bow', length: 2.8, gesture: true}, hit(), death(1.8)
 ],
 wings(p, roll, flap = 0, u = 0, cycles = 1) {
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (roll + flap * wave(u, 0, cycles)))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1, 2), 20 * wave(u), 8 * hold(u, .2, .26, .4, .46))
  p.turn('lantern', 6 * wave(u, .2, 2), 0, 4 * wave(u, .35))
  p.turn('tail', 6 * wave(u, .2, 2))
  puffin.wings(p, 2 + 2 * breath(u))
 },
 walk(p, u) {
  p.move('heart', 0, .4 + .3 * lift(u, .25, 2))
  p.turn('heart', 0, 6 * wave(u), 6 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
  birdStep(p, u, 1.6, 1.2)
  puffin.wings(p, 10 + 4 * wave(u, .25, 2))
  p.turn('lantern', 10 * wave(u, .3, 2), 0, 8 * wave(u, .35))
  p.turn('tail', 8 * wave(u, .2, 2))
 },
 bow(p, u) {
  const dip = hold(u, .1, .26, .36, .5) + hold(u, .5, .62, .7, .84), flap = hold(u, .26, .32, .44, .52)
  p.turn('heart', -26 * dip)
  p.move('heart', 0, -.6 * dip)
  p.turn('head', 10 * dip)
  p.turn('lantern', 22 * dip)
  puffin.wings(p, 30 * flap, 24 * flap, u, 8)
  p.turn('tail', 18 * dip)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, .8 * k)
  p.turn('heart', 8 * k)
  p.turn('head', -8 * k, 14 * k)
  p.turn('lantern', -20 * k)
  puffin.wings(p, 30 * k)
 },
 death(p, u) {
  const sit = birdRest(p, u, 5), rest = ramp(u, .45, .85)
  puffin.wings(p, 24 * hold(u, .04, .16, .26, .5) + 6 * rest)
  p.turn('heart', 8 * hold(u, 0, .1, .16, .32))
  p.turn('head', -26 * rest, 20 * rest, -10 * rest)
  p.turn('lantern', 14 * sit)
  p.turn('tail', 10 * rest)
  return 1
 }
}

const goose = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'honk', length: 2.4, gesture: true}, hit(), death(2)
 ],
 wings(p, roll, flap = 0, u = 0, cycles = 1) {
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (roll + flap * wave(u, 0, cycles)))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  const preen = hold(u, .55, .62, .72, .78)
  p.turn('neck', 3 * wave(u, .1), 8 * wave(u) + 40 * preen, 0)
  p.turn('head', 2 * wave(u, .2, 2) - 20 * preen, 6 * wave(u, .3) + 50 * preen)
  p.turn('tail', 4 * wave(u, .2, 2), 0, 10 * hold(u, .3, .33, .36, .4) * wave(u, 0, 20))
  goose.wings(p, 0)
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .3 * lift(u, .25, 2))
  p.turn('heart', 0, 6 * wave(u), 4 * wave(u, .25))
  p.turn('neck', 4 * wave(u, .1, 2), -5 * wave(u))
  p.turn('head', -3 * wave(u, .1, 2))
  birdStep(p, u, 2.4, 1.6)
  goose.wings(p, 2)
  p.turn('tail', 0, 8 * wave(u, .2))
 },
 honk(p, u) {
  const k = hold(u, .06, .2, .7, .86), call = hold(u, .22, .26, .3, .34) + hold(u, .4, .44, .48, .52)
  p.turn('heart', -6 * k)
  p.turn('neck', -42 * k)
  p.move('neck', 0, -1 * k, -1 * k)
  p.turn('head', 36 * k + 10 * call)
  goose.wings(p, 30 * k, 8 * k, u, 6)
  p.turn('tail', 10 * k, 0, 6 * k * wave(u, 0, 6))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 6 * k)
  p.turn('neck', 14 * k, 12 * k)
  p.turn('head', -10 * k)
  goose.wings(p, 24 * k)
 },
 death(p, u) {
  const sit = birdRest(p, u, 7), rest = ramp(u, .45, .85)
  goose.wings(p, 28 * hold(u, .04, .16, .26, .5) + 6 * rest)
  p.turn('neck', -40 * rest, 30 * rest)
  p.turn('head', -30 * rest, 10 * rest)
  p.turn('tail', 8 * sit)
  return 1
 }
}

const beluga = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'swim', length: 1.8, loop: true, travel: true},
  {key: 'sing', length: 3.6, gesture: true}, hit(), death(2.4)
 ],
 stroke(p, u, cycles, amount) {
  p.turn('heart', -.25 * amount * wave(u, .4, cycles))
  p.turn('tail_0', amount * wave(u, 0, cycles))
  p.turn('tail_1', 1.3 * amount * wave(u, .12, cycles))
  p.turn('tail_2', 1.6 * amount * wave(u, .24, cycles))
 },
 fins(p, u, cycles, amount, rest = 0) {
  for (const s of sides) p.turn('flipper_' + side(s), 0, -s * rest, s * amount * wave(u, .2, cycles))
 },
 idle(p, u) {
  p.move('root', 0, 6 + 1.4 * wave(u))
  beluga.stroke(p, u, 2, 7)
  beluga.fins(p, u, 2, 10)
  p.turn('head', 2 * wave(u, .3), 5 * wave(u))
  p.turn('lantern', 8 * wave(u, .35, 2), 0, 6 * wave(u, .1))
 },
 swim(p, u) {
  p.move('root', 0, 7 + wave(u, .1))
  p.turn('heart', 0, 3 * wave(u, .3))
  beluga.stroke(p, u, 1, 15)
  beluga.fins(p, u, 1, 8, 14)
  p.turn('head', 0, -3 * wave(u, .3))
  p.turn('lantern', -14 + 6 * wave(u, .3, 2), 0, 5 * wave(u, .4))
 },
 sing(p, u) {
  const k = hold(u, .06, .2, .8, .94), note = k * wave(u, 0, 5)
  p.move('root', 0, 6 + 1.6 * k + .6 * note)
  p.turn('heart', 10 * k)
  p.turn('head', 8 * k + 5 * note, 0, 4 * k * wave(u, .2, 2.5))
  beluga.stroke(p, u, 2.5, 8 * k)
  beluga.fins(p, u, 5, 16 * k, 8 * k)
  p.turn('lantern', -10 * k, 0, 20 * k * wave(u, .1, 2.5))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 6 - .8 * k, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('head', -6 * k)
  p.turn('tail_0', 12 * k)
  p.turn('lantern', 24 * k)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 20 * k)
 },
 death(p, u) {
  const fall = drop(u / .55), roll = ramp(u, .06, .5), settle = ramp(u, .5, .85)
  p.move('root', 0, 6)
  p.turn('heart', -4 * settle, 0, -150 * roll)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * (24 * hold(u, .04, .2, .3, .6) - 10 * settle))
  p.turn('tail_0', -6 * settle + 10 * (1 - settle) * wave(u, 0, 3))
  p.turn('tail_1', -8 * settle)
  p.turn('lantern', 0, 0, 120 * roll)
  p.turn('head', 4 * settle)
  return fall
 }
}

const marmotLegs = legs({height: 6, toe: 2.5, heel: 1.5, top: 0, half: 1.5, belly: 5.5})
const marmotHip = [0, 5, 8]
const marmot = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'whistle', length: 3.4, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  p.turn('head', 2 * wave(u, .1, 2), 12 * wave(u), 3 * wave(u, .3))
  p.turn('head', 5 * hold(u, .4, .44, .52, .56) * (1 + wave(u, 0, 18)) / 2)
  p.turn('tail', 4 * wave(u, .2), 6 * wave(u, .4))
 },
 walk(p, u) {
  p.move('heart', 0, .4 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 4 * wave(u), 2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  marmotLegs.trot(p, u, 24, 1)
  p.turn('tail', 6 * wave(u, .2, 2))
 },
 whistle(p, u) {
  const up = hold(u, .06, .24, .78, .92), call = hold(u, .36, .4, .44, .48) + hold(u, .54, .58, .62, .66)
  const pitch = 62 * up
  carry(p, 'heart', [0, 6, 3], marmotHip, pitch)
  for (const s of sides) {
   carry(p, 'leg_front_' + side(s), [s * 3.6, 6, -3], marmotHip, pitch)
   p.turn('leg_front_' + side(s), -48 * up, 0, s * 6 * up)
   marmotLegs.plant(p, 'leg_rear_' + side(s), -8 * up)
  }
  p.turn('head', -44 * up + 10 * call, 16 * hold(u, .7, .74, .8, .84))
  p.move('head', 0, .6 * call)
  p.turn('tail', -40 * up + 16 * call)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 4 * k)
  p.turn('head', 10 * k, 12 * k)
  p.turn('tail', 18 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  marmotLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 12 * rest, 14 * rest, 8 * rest)
  p.turn('tail', 0, -24 * rest)
  return rest
 }
}


// Caravan machines in the Ember Rotor mold.
const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
const bounce = (u, at, width) => max(0, 1 - abs(u - at) / width) ** 2
const windDown = (u, end) => 1 - (1 - min(1, u / end)) ** 2
// Three puffs rise one after another along a path and shrink away at its end.
function plume(p, name, u, {cycles, strength, travel: [x, y, z], spread = .33}) {
 for (let i = 0; i < 3; i++) {
  const phase = ((u * cycles + i * spread) % 1 + 1) % 1
  p.move(name + '_' + i, x * phase, y * phase, z * phase)
  p.grow(name + '_' + i, max(0, strength * smooth((phase - .06) / .2) * (1 - smooth((phase - .55) / .39))))
 }
}
const quiet = (p, name) => plume(p, name, 0, {cycles: 1, strength: 0, travel: [0, 0, 0]})

const copter = {
 clips: [
  {key: 'idle', length: 2, loop: true, spins: true}, {key: 'fly', length: 1, loop: true, travel: true, spins: true},
  {key: 'signal', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 1.5 * wave(u, .2), 4 * wave(u, .1), 1.5 * wave(u, .35))
  p.turn('rotor', 0, 1080 * u)
  p.turn('lantern', 5 * wave(u, .4), 0, 4 * wave(u, .6))
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 2.5 * wave(u))
  p.turn('rotor', 0, 720 * u)
  p.turn('lantern', -6 + 3 * wave(u, .3, 2), 0, -3 * wave(u, .2))
 },
 signal(p, u) {
  const k = hold(u, .06, .2, .8, .95), a = 4 * PI * ramp(u, .1, .9)
  p.move('heart', 0, 2.5 * k + .6 * wave(u, 0, 2))
  p.turn('heart', -4 * k, 14 * k * wave(u, .1))
  p.turn('rotor', 0, 2160 * u)
  p.turn('lantern', 32 * k * cos(a), 0, 32 * k * sin(a))
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 10 * k, 0, 12 * k)
  p.turn('rotor', 0, 360 * u)
  p.turn('lantern', -16 * k, 0, -10 * k)
 },
 death(p, u) {
  const fall = drop(u / .5), slip = smooth((u - .3) / .3), rock = wave(u, 0, 5) * bounce(u, .7, .14)
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45) + 2 * rock, 24 * fall, -8 * slip)
  p.turn('rotor', 0, 720 * windDown(u, .5))
  p.move('lantern', 15 * slip, 3.5 * slip)
  p.turn('lantern', 0, 0, 90 * slip)
  return fall
 }
}

const blowerWheels = ['front', 'rear'].flatMap(n => sides.map(s => 'wheel_' + n + '_' + side(s)))
const blower = {
 clips: [
  {key: 'idle', length: 2, loop: true, spins: true}, {key: 'roll', length: .8, loop: true, travel: true, spins: true},
  {key: 'blow', length: 3, gesture: true}, hit(), death(2)
 ],
 wheels(p, angle) {
  for (const name of blowerWheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('auger', -360 * u)
  p.turn('heart', 0, 0, .6 * wave(u, 0, 2))
  plume(p, 'steam', u, {cycles: 2, strength: .9, travel: [1, 12, 4]})
  quiet(p, 'spray')
  return 1
 },
 roll(p, u) {
  blower.wheels(p, -360 * u)
  p.turn('auger', -720 * u)
  p.turn('heart', .6 * wave(u, 0, 4))
  plume(p, 'steam', u, {cycles: 1, strength: 1.1, travel: [0, 10, 12]})
  plume(p, 'spray', u, {cycles: 2, strength: .7, travel: [9, 9, 2]})
  return 1
 },
 blow(p, u) {
  const k = hold(u, .08, .25, .75, .92), buzz = k * wave(u, 0, 24)
  p.turn('auger', -360 * u - 1080 * smooth((u - .08) / .84))
  p.move('heart', .2 * buzz, 0, -1.5 * k)
  p.turn('heart', -1.5 * k, 0, .6 * buzz)
  blower.wheels(p, -19 * k)
  plume(p, 'steam', u, {cycles: 3, strength: 1 + .5 * k, travel: [1, 14, 4]})
  plume(p, 'spray', u, {cycles: 6, strength: 1.3 * k, travel: [12, 14, 2]})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  p.turn('auger', -90 * u)
  blower.wheels(p, 25 * k)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [1, 12, 4]})
  quiet(p, 'spray')
  return 1
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), fall = drop((u - .2) / .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * fall - 4 * bounce(u, .6, .07))
  p.turn('auger', -360 * windDown(u, .5))
  blower.wheels(p, -40 * smooth(u / .6))
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [1, 12, 4]})
  quiet(p, 'spray')
  return 1
 }
}

const aerosled = {
 clips: [
  {key: 'idle', length: 2, loop: true, spins: true}, {key: 'glide', length: 1, loop: true, travel: true, spins: true},
  {key: 'rev', length: 2.8, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.turn('propeller', 0, 0, 720 * u)
  p.turn('heart', 0, 0, .5 * wave(u, 0, 2))
  plume(p, 'steam', u, {cycles: 2, strength: .8, travel: [0, 9, 4]})
  return 1
 },
 glide(p, u) {
  p.turn('propeller', 0, 0, 2160 * u)
  p.turn('heart', 1.5 + .4 * wave(u, 0, 2), 0, wave(u))
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [0, 7, 14]})
  return 1
 },
 rev(p, u) {
  const k = hold(u, .06, .3, .7, .92), shake = k * wave(u, 0, 16)
  p.turn('propeller', 0, 0, 360 * u + 1800 * smooth((u - .05) / .85))
  p.turn('heart', 3 * k, 0, shake)
  plume(p, 'steam', u, {cycles: 4, strength: 1 + .6 * k, travel: [0, 12, 6 + 8 * k]})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', -4 * k, 0, 8 * k)
  p.move('heart', 0, 0, 1.5 * k)
  p.turn('propeller', 0, 0, 180 * u)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [0, 9, 4]})
  return 1
 },
 death(p, u) {
  const tip = drop((u - .25) / .35), rock = hold(u, 0, .1, .16, .3)
  p.turn('heart', -3 * rock, 0, -5 * rock + 84 * tip - 4 * bounce(u, .64, .07))
  p.turn('propeller', 0, 0, 540 * windDown(u, .6))
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [0, 9, 4]})
  return 1
 }
}

const crawlerWheels = sides.flatMap(s => [0, 1, 2].map(i => 'wheel_' + i + '_' + side(s)))
const crawler = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'crawl', length: 1.2, loop: true, travel: true, spins: true},
  {key: 'plow', length: 3.2, gesture: true}, hit(), death(2.2)
 ],
 wheels(p, angle) {
  for (const name of crawlerWheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('heart', 0, 0, .5 * wave(u, 0, 2))
  p.turn('plough', 1.5 * wave(u, .2))
  plume(p, 'steam', u, {cycles: 2, strength: .9, travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 },
 crawl(p, u) {
  crawler.wheels(p, -720 * u)
  p.turn('heart', .5 * wave(u, 0, 4))
  p.turn('plough', 4)
  plume(p, 'steam', u, {cycles: 1, strength: 1.1, travel: [0, 10, 10]})
  plume(p, 'spray', u, {cycles: 3, strength: .8, travel: [0, 5, -6]})
  return 1
 },
 plow(p, u) {
  const lower = hold(u, .06, .22, .66, .8), push = hold(u, .25, .4, .6, .75), dump = hold(u, .7, .8, .86, .96)
  p.move('plough', 0, -1.5 * lower + 2.5 * dump)
  p.turn('plough', 10 * dump)
  p.move('heart', 0, 0, -3 * push)
  crawler.wheels(p, -69 * push)
  plume(p, 'steam', u, {cycles: 3, strength: 1 + .6 * push, travel: [1, 14, 4]})
  plume(p, 'spray', u, {cycles: 5, strength: 1.2 * push, travel: [0, 7, -5], spread: .31})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  p.move('heart', 0, 0, 1.5 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('plough', 6 * k)
  crawler.wheels(p, 30 * k)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 },
 death(p, u) {
  const slump = smooth((u - .1) / .35), rest = bounce(u, .5, .08)
  p.move('plough', 0, -1.8 * slump)
  p.turn('heart', -5 * slump + rest, 0, 7 * slump)
  crawler.wheels(p, -30 * smooth(u / .4))
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 }
}

const kettle = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, spins: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'whistle', length: 2.8, gesture: true}, hit(), death(2)
 ],
 spring(p, squash) {
  p.move('heart', 0, -squash)
  p.move('foot', 0, squash)
 },
 idle(p, u) {
  kettle.spring(p, 1.2 * breath(u))
  p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
  p.turn('vane', 0, 720 * u)
  plume(p, 'steam', u, {cycles: 2, strength: .8, travel: [3, 10, 0]})
  return 1
 },
 hop(p, u) {
  const crouch = bounce(u, 0, .16) + bounce(u, 1, .16), air = sin(PI * min(1, max(0, (u - .12) / .76)))
  kettle.spring(p, 1.8 * crouch)
  p.move('foot', 0, -2.5 * air)
  p.turn('heart', -6 * air + 3 * crouch)
  p.turn('vane', 0, 90 * air)
  p.move('root', 0, 8 * air)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [3, 8, 8]})
 },
 whistle(p, u) {
  const k = hold(u, .06, .2, .72, .9), shake = k * wave(u, 0, 14)
  kettle.spring(p, 1.4 * k)
  p.turn('heart', -2 * k, 0, 1.6 * shake)
  p.turn('vane', 0, 360 * u + 1440 * smooth((u - .05) / .8))
  plume(p, 'steam', u, {cycles: 4, strength: 1 + .8 * k, travel: [6 + 4 * k, 12 + 6 * k, 0]})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  kettle.spring(p, 1.3 * k)
  p.turn('heart', 9 * k, 0, 8 * k)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [3, 10, 0]})
  return 1
 },
 death(p, u) {
  const sag = smooth(u / .3), tip = drop((u - .3) / .3), rest = bounce(u, .64, .07)
  kettle.spring(p, 1.5 * sag)
  p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * tip - 3 * rest)
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [3, 10, 0]})
  return 1
 }
}

const vaneLamp = {
 clips: [
  {key: 'idle', length: 4, loop: true, spins: true}, {key: 'drift', length: 2, loop: true, travel: true, spins: true},
  {key: 'gather', length: 3.2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2), 0, 2 * wave(u, .45))
  p.turn('cups', 0, 720 * u)
  plume(p, 'spark', u, {cycles: 4, strength: .9, travel: [0, -7, 0]})
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 3 * wave(u))
  p.turn('cups', 0, 1080 * u)
  plume(p, 'spark', u, {cycles: 2, strength: 1, travel: [0, -7, 8]})
 },
 gather(p, u) {
  const k = hold(u, .08, .3, .7, .92), glow = bounce(u, .5, .12)
  p.move('heart', 0, 3 * k + glow)
  p.turn('heart', 0, 20 * k * wave(u, .1), 2 * glow * wave(u, 0, 10))
  p.turn('cups', 0, 360 * u + 1800 * smooth((u - .05) / .8))
  plume(p, 'spark', u, {cycles: 4, strength: 1 + .8 * k, travel: [0, -7 - 2 * k, 0]})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 14 * k, 0, 10 * k)
  p.turn('cups', 0, 360 * u)
  plume(p, 'spark', u, {cycles: 1, strength: 1, travel: [0, -7, 0]})
 },
 death(p, u) {
  const fall = drop(u / .5), tip = smooth((u - .45) / .2), rock = bounce(u, .72, .12) * wave(u, 0, 4)
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45), 20 * fall, 38 * tip + 3 * rock)
  p.turn('cups', 0, 540 * windDown(u, .5))
  plume(p, 'spark', u, {cycles: 4, strength: 1 - smooth(u / .4), travel: [0, -7 * (1 - fall), 0]})
  return fall
 }
}

export const motions = {
 summit_mammoth: mammoth, trail_calf: calf, courier_owl: owl, balloon_scout: balloon,
 antler_wisp: wisp, pathfinder_penguin: penguin, pack_husky: husky, scarf_seal: seal,
 marker_hare: hare, drift_narwhal: narwhal,
 sled_samoyed: samoyed, frost_fox: fox, musk_ox: musk, trail_ptarmigan: ptarmigan, kettle_walrus: walrus,
 polar_cub: cub, bell_reindeer: reindeer, lamp_ermine: ermine, signal_tern: tern, sledge_strider: strider,
 cairn_malamute: malamute, parka_corgi: corgi, tundra_wolf: wolf, goggle_lynx: lynx, ration_wolverine: wolverine,
 map_lemming: lemming, beacon_puffin: puffin, snow_goose: goose, lantern_beluga: beluga, whistle_marmot: marmot,
 beacon_copter: copter, snow_blower: blower, aero_sled: aerosled, snow_crawler: crawler, kettle_hopper: kettle,
 vane_lantern: vaneLamp,
 ...Object.fromEntries(['sled_racer', 'kettle_rod', 'lantern_buggy', 'aurora_moto'].map(id => [id, kartMotion(id)]))
}
const keyOf = (id, find) => motions[id].clips.find(find)?.key
export const travel = id => keyOf(id, c => c.travel || c.key === 'walk')
export const gesture = id => keyOf(id, c => c.gesture)
export const triggers = id => motions[id].clips.filter(c => c.trigger).map(c => c.key)

// Steam, thrown snow and sparks never hold a body off the floor.
const effect = name => /^(steam|spray|spark)_/.test(name)
function land(p, bones, weight) {
 const pose = poseAt(bones)
 for (const [name, channels] of Object.entries(p.pose)) Object.assign(pose[name], channels)
 p.move('root', 0, -weight * bounds(vertices(bones, pose, ({name}) => !effect(name))).low[1])
}
const step = .05
const tidy = values => values.map(n => +n.toFixed(3) || 0)
export function animate(id, rig) {
 const motion = motions[id]
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', spins, rate}) => {
  const count = Math.round(length / step), bones = {}
  for (let i = 0; i <= count; i++) {
   const p = poser()
   // A spinning loop keeps its last key a whole number of turns past the first.
   const weight = motion[key](p, loop === true && !spins ? i % count / count : i / count)
   if (weight) land(p, rig, weight)
   for (const [bone, channels] of Object.entries(p.pose)) for (const [channel, value] of Object.entries(channels)) {
    ((bones[bone] ??= {})[channel] ??= {})[(i * step).toFixed(2)] = tidy(value)
   }
  }
  for (const [bone, channels] of Object.entries(bones)) {
   for (const [channel, track] of Object.entries(channels)) {
    const rest = channel === 'scale' ? 1 : 0
    if (Object.values(track).every(v => v.every(n => n === rest))) delete channels[channel]
   }
   if (!Object.keys(channels).length) delete bones[bone]
  }
  // Kart wheels turn faster with ground speed.
  const time = rate ? {anim_time_update: 'q.anim_time + q.delta_time * math.clamp(q.ground_speed / 5.0, 0.4, 2.5)'} : {}
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...time, bones}]
 }))
}
