import {sides} from './kit.mjs'
import {vertices, bounds, poseAt} from './rig.mjs'
import {side} from '../_build/sides.mjs'
import {kartMotion} from './kart-motion.mjs'
import {crew} from './creatures/index.mjs'
import {wave, lift, breath, smooth, ramp, hold, bump, drop, poser, hit, death, legs, plume, quiet} from './moves.mjs'

const {sin, cos, PI, max, min, abs} = Math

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


// Caravan machines in the Ember Rotor mold.
const recoil = u => sin(PI * min(1, u * 1.6) ** .7) * (u < .625 ? 1 : 0)
const bounce = (u, at, width) => max(0, 1 - abs(u - at) / width) ** 2
const windDown = (u, end) => 1 - (1 - min(1, u / end)) ** 2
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
  plume(p, 'steam', u, {cycles: 2, strength: .8, travel: [0, 9, 4]})
  return 1
 },
 glide(p, u) {
  p.turn('propeller', 0, 0, 2160 * u)
  p.turn('heart', 1.2)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [0, 7, 14]})
  return 1
 },
 rev(p, u) {
  const k = hold(u, .06, .3, .7, .92)
  p.turn('propeller', 0, 0, 360 * u + 1800 * smooth((u - .05) / .85))
  p.turn('heart', 2 * k)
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
  plume(p, 'steam', u, {cycles: 2, strength: .9, travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 },
 crawl(p, u) {
  crawler.wheels(p, -720 * u)
  p.turn('plough', 4)
  plume(p, 'steam', u, {cycles: 1, strength: 1.1, travel: [0, 10, 10]})
  plume(p, 'spray', u, {cycles: 3, strength: .8, travel: [0, 5, -6]})
  return 1
 },
 plow(p, u) {
  const lower = hold(u, .06, .22, .66, .8), push = hold(u, .25, .4, .6, .75), dump = hold(u, .7, .8, .86, .96)
  p.move('plough', 0, -1.5 * lower + 2.5 * dump)
  p.turn('plough', -3 * lower + 10 * dump)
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
 ...Object.fromEntries(Object.entries(crew).map(([id, {motion}]) => [id, motion])),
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
