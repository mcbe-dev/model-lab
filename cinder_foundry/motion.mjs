import {sides} from './kit.mjs'
import {vertices, bounds, effect} from './rig.mjs'
import {side} from '../_build/sides.mjs'
import {products} from './models.mjs'
import {kartMotion} from './kart-motion.mjs'
import * as creatures from './creatures/index.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, hit, death, puffs, smoke, embers, flap, kneel, pairs, trot} from './curves.mjs'

const {sin, PI, max, min} = Math

function poser(bones) {
 const pose = {}
 const channel = (name, key) => (pose[name] ??= {position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1]})[key]
 return {
  bones, pose,
  turn(name, pitch = 0, yaw = 0, roll = 0) {
   [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
  },
  move(name, x = 0, y = 0, z = 0) {
   [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
  },
  grow(name, x, y = x, z = x) {
   [x, y, z].forEach((v, i) => { channel(name, 'scale')[i] = v })
  },
  land(weight = 1, pattern = /./) {
   const {low} = bounds(vertices(bones, pose, ({name}) => !effect(name) && pattern.test(name)))
   channel('heart', 'position')[1] -= low[1] * weight
  }
 }
}

const rotor = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'flare', length: 2.4, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 5 * wave(u, .1), 2 * wave(u, .35))
  p.turn('rotor', 0, 1080 * u)
  puffs(p, embers, u, {cycles: 2, strength: 1, travel: [0, -11, 1]})
 },
 fly(p, u) {
  p.move('heart', 0, .7 * wave(u, 0, 2))
  p.turn('heart', -14, 0, 3 * wave(u))
  p.turn('rotor', 0, 720 * u)
  for (const s of sides) p.turn('engine_' + side(s), 12)
  puffs(p, embers, u, {cycles: 2, strength: 1, travel: [0, -8, 9]})
 },
 flare(p, u) {
  const dip = hold(u, 0, .18, .26, .4), burn = hold(u, .28, .42, .72, 1)
  p.move('heart', .4 * burn * wave(u, 0, 16), -3 * dip + 7 * burn)
  p.turn('heart', 0, 360 * smooth((u - .28) / .6))
  p.turn('rotor', 0, 1440 * u)
  for (const s of sides) p.turn('engine_' + side(s), 90 * burn)
  puffs(p, embers, u, {cycles: 4, strength: 1 + 1.1 * burn, travel: [0, -11 - 4 * burn, 0]})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 12 * k, 0, 16 * k)
  p.turn('rotor', 0, 360 * u)
  puffs(p, embers, u, {cycles: 1, strength: 1, travel: [0, -11, 1]})
 },
 death(p, u) {
  const fall = drop(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * bounce(u, .68, .16)
  p.turn('heart', 10 * hold(u, 0, .15, .25, .42), 40 * fall, -56 * tip + 4 * rock)
  p.turn('rotor', 0, 720 * (1 - (1 - min(1, u / .42)) ** 2))
  puffs(p, embers, u, {cycles: 4, strength: 1 - smooth(u / .4), travel: [0, -9 * (1 - fall), 0]})
  p.land(fall)
 }
}

function dogEars(p, swing, spread = 0) {
 for (const s of sides) p.turn('ear_' + side(s), swing, 0, s * spread)
}
const hound = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'shake', length: 2.2, gesture: true}, hit, death(2)
 ],
 tail(p, pitch, wag) {
  p.turn('tail_0', pitch, wag)
  p.turn('tail_1', pitch * .6, wag * 1.3)
 },
 idle(p, u) {
  p.move('heart', 0, -.3 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .3 * breath(u))
  p.turn('head', 2 * wave(u, .1), 14 * hold(u, .1, .2, .4, .5) - 10 * hold(u, .55, .65, .8, .9))
  dogEars(p, 2 * wave(u, .15), 3 * breath(u - .1))
  hound.tail(p, 2 * wave(u), 22 * hold(u, .6, .64, .76, .82) * wave(u, 0, 10))
 },
 walk(p, u) {
  trot(p, u, 22, 1.4)
  p.turn('heart', 1.5 * wave(u, .2, 2))
  p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
  dogEars(p, -6 + 8 * wave(u, .3, 2), 4 * breath(2 * u - .3))
  hound.tail(p, 6, 14 * wave(u, .1))
  p.land(1, /leg_/)
 },
 shake(p, u) {
  const k = hold(u, .06, .2, .78, .94), shiver = k * wave(u, 0, 9)
  p.turn('heart', 0, 0, 7 * shiver)
  for (const {bone} of pairs) p.turn(bone, 0, 0, -7 * shiver)
  p.turn('head', -3 * k, 0, 14 * k * wave(u, .08, 9))
  dogEars(p, -4 * k, 11 * k * (1 + wave(u, .18, 9)))
  hound.tail(p, 10 * k, 18 * k * wave(u, .25, 9))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', 8 * k, 10 * k)
  p.move('heart', 0, 0, 1.6 * k)
  dogEars(p, 18 * k, 12 * k)
  hound.tail(p, -18 * k, 0)
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .18) / .34), rest = smooth((u - .48) / .3)
  p.turn('heart', -5 * sag, 0, 8 * sag - 84 * fall + 5 * bounce(u, .59, .07))
  p.move('heart', -6 * fall)
  p.turn('head', -8 * sag + 6 * rest, 6 * rest)
  dogEars(p, 6 * rest, 10 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 12 * rest * (s > 0 ? 1 : .5))
  hound.tail(p, -12 * rest, 10 * rest)
  p.land()
 }
}

const pup = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .5, loop: true},
  {key: 'pounce', length: 2.2, gesture: true}, hit, death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(2 * u))
  for (const {bone} of pairs) p.move(bone, 0, .2 * breath(2 * u))
  p.turn('head', 3 * wave(u, .1), 0, 12 * hold(u, .3, .38, .56, .64))
  dogEars(p, 3 * wave(u, .2), 4 * breath(2 * u))
  p.turn('tail', 0, 24 * wave(u, 0, 4))
 },
 walk(p, u) {
  trot(p, u, 26, 1)
  p.turn('heart', 2 * wave(u, .2, 2))
  p.turn('head', 3 * wave(u, .1, 2))
  dogEars(p, -8 + 10 * wave(u, .3, 2), 6 * breath(2 * u))
  p.turn('tail', 10, 20 * wave(u, 0, 2))
  p.land(1, /leg_/)
 },
 pounce(p, u) {
  const crouch = hold(u, .04, .22, .44, .5), wiggle = crouch * wave(u, 0, 10)
  const leap = hold(u, .46, .56, .64, .76), splat = hold(u, .7, .76, .86, .98)
  p.turn('heart', 10 * crouch - 12 * leap + 4 * splat, 0, 3 * wiggle)
  for (const {bone, e} of pairs) p.turn(bone, -10 * crouch + 12 * leap - 4 * splat + e * 30 * leap)
  p.move('heart', 0, 7 * sin(PI * smooth((u - .48) / .26)), -6 * smooth((u - .48) / .26) * (1 - smooth((u - .82) / .16)))
  p.turn('head', -6 * crouch + 14 * splat)
  dogEars(p, -12 * leap + 10 * splat, 8 * crouch)
  p.turn('tail', 20 * crouch, 30 * wiggle)
  p.land(1 - leap, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', 10 * k, 12 * k)
  p.move('heart', 0, 0, 1.4 * k)
  dogEars(p, 22 * k, 14 * k)
  p.turn('tail', -16 * k)
 },
 death(p, u) {
  const hop = hold(u, 0, .12, .16, .3), fall = drop((u - .14) / .32), rest = smooth((u - .45) / .3)
  p.turn('heart', 4 * hop, 0, 86 * fall - 6 * bounce(u, .55, .08))
  p.turn('head', 0, 0, -10 * rest)
  dogEars(p, 0, 16 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, e * (s > 0 ? 18 : 8) * rest)
  p.turn('tail', 0, -14 * rest)
  p.land()
 }
}

const pelican = {
 clips: [
  {key: 'idle', length: 3.4, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'pour', length: 2.6, gesture: true}, hit, death(2)
 ],
 wings(p, roll, pitch = 0) {
  for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
 },
 stance(p, pitch) {
  p.turn('heart', pitch)
  for (const s of sides) p.turn('leg_' + side(s), -pitch)
 },
 idle(p, u) {
  p.move('heart', 0, -.25 * breath(u))
  for (const s of sides) p.move('leg_' + side(s), 0, .25 * breath(u))
  p.turn('neck', 2 * wave(u, .1), 8 * hold(u, .1, .2, .42, .5) - 8 * hold(u, .56, .66, .84, .92))
  p.turn('head', -2 * wave(u, .15))
  p.turn('pouch', -3 * lift(u, .3, 2) ** 3)
  pelican.wings(p, 2 * breath(u) + 16 * hold(u, .7, .74, .78, .84))
 },
 walk(p, u) {
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 4 * lift(u, delay))
   p.turn('shin_' + side(s), -26 * lift(u, delay + .1))
   p.turn('foot_' + side(s), 22 * lift(u, delay + .15) - 6 * wave(u, delay))
  }
  p.turn('heart', 2 * wave(u, .1, 2), 5 * wave(u), 5 * wave(u, .25))
  p.move('neck', 0, 0, -1.2 * wave(u, .1, 2))
  p.turn('neck', -4 + 5 * wave(u, .1, 2))
  p.turn('head', 4 - 5 * wave(u, .1, 2))
  pelican.wings(p, 6 + 4 * wave(u, .2, 2))
  p.land(1, /foot_|shin_/)
 },
 pour(p, u) {
  const k = hold(u, .06, .26, .74, .94), tip = k * hold(u, .3, .4, .62, .7)
  pelican.stance(p, -14 * k)
  p.turn('neck', -16 * k)
  p.turn('head', -10 * k - 26 * tip, 0, 4 * tip * wave(u, 0, 6))
  p.turn('pouch', -8 * tip)
  pelican.wings(p, 10 * k + 6 * tip)
  p.land(1, /foot_/)
 },
 hit(p, u) {
  const k = recoil(u)
  pelican.stance(p, 10 * k)
  p.turn('neck', 16 * k, 10 * k)
  p.turn('head', -8 * k)
  p.turn('pouch', -10 * k)
  pelican.wings(p, 40 * k)
  p.land(1, /foot_/)
 },
 death(p, u) {
  const sway = hold(u, 0, .12, .2, .34), knees = drop((u - .14) / .26), fall = drop((u - .32) / .3), rest = smooth((u - .58) / .3)
  p.turn('heart', 6 * sway - 8 * knees, 0, 80 * fall - 4 * bounce(u, .64, .07))
  for (const s of sides) {
   p.turn('leg_' + side(s), 8 * sway + 30 * knees - (s > 0 ? 18 : 8) * rest)
   p.turn('shin_' + side(s), -60 * knees + 26 * rest)
  }
  p.turn('neck', 10 * sway - 8 * knees + 6 * rest, 0, -6 * rest)
  p.turn('head', -8 * sway + 10 * rest, -10 * rest)
  p.turn('pouch', -12 * rest)
  pelican.wings(p, 30 * hold(u, .1, .25, .4, .6) + 10 * rest)
  p.land()
 }
}

const beetleLegs = sides.flatMap(s => [0, 1, 2].map(i => ({bone: 'leg_' + i + '_' + side(s), s, i})))
const beetle = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'scuttle', length: .7, loop: true, travel: true},
  {key: 'vent', length: 2.6, gesture: true}, hit, death(2)
 ],
 cases(p, open, flap = 0) {
  for (const s of sides) p.turn('case_' + side(s), 0, 0, s * (open + flap))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * breath(u))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u))
  p.turn('horn', 3 * lift(u, .4, 1) ** 6)
  beetle.cases(p, 3 * hold(u, .6, .64, .7, .76))
  for (const {bone, s, i} of beetleLegs) p.turn(bone, 0, 0, s * 2 * wave(u, i * .2))
 },
 scuttle(p, u) {
  for (const {bone, s, i} of beetleLegs) {
   const delay = (i + (s > 0 ? 0 : 1)) % 2 ? .5 : 0
   p.turn(bone, 0, 14 * wave(u, delay), -s * 12 * lift(u, delay))
  }
  p.turn('heart', 0, 2 * wave(u, .25, 2), 2 * wave(u, .25, 2))
  p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
  p.land(1, /leg_/)
 },
 vent(p, u) {
  const k = hold(u, .06, .24, .76, .94), buzz = k * wave(u, 0, 16)
  beetle.cases(p, 46 * k, 4 * buzz)
  p.turn('heart', -5 * k)
  for (const {bone, s} of beetleLegs) p.turn(bone, 0, 0, s * 4 * k)
  p.turn('head', 6 * k)
  p.turn('horn', 6 * k)
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 8 * k, 0, 5 * k)
  p.move('heart', 0, 0, 1.4 * k)
  p.turn('head', 10 * k)
  beetle.cases(p, 14 * k)
  for (const {bone, s} of beetleLegs) p.turn(bone, 0, 0, -s * 10 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const rear = hold(u, 0, .14, .2, .32), flip = smooth((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', 10 * rear, 0, 92 * flip - 5 * bounce(u, .58, .07))
  for (const {bone, s, i} of beetleLegs) p.turn(bone, 0, (i - 1) * 10 * rest, s * (10 * rear + 24 * rest * (1 + .2 * wave(u, i * .3, 3) * (1 - rest))))
  beetle.cases(p, 12 * rear)
  p.turn('head', -14 * rest)
  p.land()
 }
}

const wheels = sides.flatMap(s => ['front', 'rear'].map(name => 'wheel_' + name + '_' + side(s)))
const cart = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'tip', length: 2.8, gesture: true}, hit, death(2)
 ],
 spin(p, angle) {
  for (const name of wheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('bucket', -1.2 * breath(u))
  cart.spin(p, 4 * wave(u))
  p.turn('heart', 0, 0, .8 * wave(u, .2))
 },
 roll(p, u) {
  cart.spin(p, -360 * u)
  p.turn('bucket', .8 * wave(u, 0, 4))
 },
 tip(p, u) {
  const k = hold(u, .08, .34, .66, .9), jolt = bounce(u, .36, .05)
  p.turn('bucket', 52 * k + 3 * jolt)
  p.turn('heart', -1.5 * k)
  cart.spin(p, -12 * hold(u, 0, .08, .1, .2) + 12 * hold(u, .88, .94, .96, 1))
  p.land(1, /wheel_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  p.turn('bucket', 10 * k)
  cart.spin(p, 30 * k)
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), fall = drop((u - .2) / .32), rest = smooth((u - .5) / .3)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * fall - 4 * bounce(u, .6, .07))
  p.turn('bucket', 12 * rest)
  cart.spin(p, -40 * smooth(u / .6) - 20 * rest)
  p.land()
 }
}

const lizardLegs = pairs
const salamander = {
 clips: [
  {key: 'idle', length: 3.4, loop: true}, {key: 'crawl', length: .9, loop: true, travel: true},
  {key: 'bask', length: 2.8, gesture: true}, hit, death(2)
 ],
 tail(p, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw)
  p.turn('tail_1', pitch * .5, yaw * 1.2)
  p.turn('tail_2', 0, yaw * 1.5)
 },
 flick(p, k) {
  p.move('tongue', 0, 0, -3.5 * k)
 },
 idle(p, u) {
  p.move('heart', 0, .15 * breath(u))
  p.turn('head', 2 * wave(u, .1), 10 * hold(u, .1, .2, .36, .46) - 6 * hold(u, .6, .68, .8, .9))
  salamander.flick(p, hold(u, .5, .53, .56, .6))
  salamander.tail(p, 6 * wave(u, .2))
 },
 crawl(p, u) {
  for (const {bone, s, e} of lizardLegs) {
   const delay = s * e > 0 ? 0 : .5
   p.turn(bone, 0, -s * 26 * wave(u, delay), -s * 12 * lift(u, delay))
  }
  p.turn('heart', 0, 8 * wave(u, .25))
  p.turn('head', 0, -8 * wave(u, .25))
  salamander.tail(p, -10 * wave(u, .4))
  p.land(1, /leg_/)
 },
 bask(p, u) {
  const k = hold(u, .06, .26, .74, .94)
  p.turn('heart', 12 * k)
  for (const {bone, e, s} of lizardLegs) p.turn(bone, e > 0 ? -12 * k : -12 * k, 0, e > 0 ? -s * 10 * k : 0)
  p.turn('head', 8 * k, 6 * k * wave(u, .1))
  salamander.flick(p, k * hold(u, .4, .44, .48, .52) + k * hold(u, .58, .62, .66, .7))
  salamander.tail(p, 18 * k * wave(u, 0, 2), -10 * k)
  p.land(1, /leg_rear|tail_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 0, 10 * k)
  p.turn('head', 10 * k, -12 * k)
  salamander.tail(p, 20 * k, 6 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const rise = hold(u, 0, .14, .2, .34), fall = drop((u - .2) / .32), rest = smooth((u - .5) / .3)
  p.turn('heart', 8 * rise, 0, 84 * fall - 5 * bounce(u, .6, .07))
  p.turn('head', -6 * rest, 10 * rest)
  for (const {bone, e, s} of lizardLegs) p.turn(bone, 0, e * 14 * rest, -s * 10 * rest)
  salamander.tail(p, -24 * rest)
  p.land()
 }
}

const moth = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: .6, loop: true, travel: true},
  {key: 'dust', length: 2.4, gesture: true}, hit, death(2)
 ],
 wings(p, u, cycles, reach, base) {
  for (const s of sides) {
   p.turn('forewing_' + side(s), 0, 0, s * (base + reach * wave(u, 0, cycles)))
   p.turn('hindwing_' + side(s), 0, 0, s * (base * .8 + reach * .8 * wave(u, .1, cycles)))
  }
 },
 antennae(p, pitch, spread) {
  for (const s of sides) p.turn('antenna_' + side(s), pitch, 0, -s * spread)
 },
 sparks(p, u, cycles, strength) {
  puffs(p, embers, u, {cycles, strength, travel: [0, -14, 6]})
 },
 idle(p, u) {
  p.move('heart', 0, 1 - 1.4 * wave(u, .12, 2))
  moth.wings(p, u, 4, 16, 14)
  p.turn('heart', 2 * wave(u, .3))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u))
  moth.antennae(p, 4 * wave(u, .2, 2), 4 * wave(u, .1))
  moth.sparks(p, u, 1, .8)
 },
 fly(p, u) {
  p.turn('heart', -10)
  p.move('heart', 0, 1 - 1.6 * wave(u, .1, 1))
  moth.wings(p, u, 2, 26, 12)
  moth.antennae(p, -12, 6)
  moth.sparks(p, u, 1, 1)
 },
 dust(p, u) {
  const k = hold(u, .04, .2, .8, .96), clap = k * lift(u, 0, 3) ** 4
  p.turn('heart', 10 * k)
  p.move('heart', 0, 2 * k)
  moth.wings(p, u, 6, 8 * (1 - k), 14 + 50 * clap - 6 * k)
  moth.antennae(p, 10 * k, 12 * clap)
  moth.sparks(p, u, 3, 1.2 * k)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 14 * k, 0, 12 * k)
  p.move('heart', 0, 0, 2 * k)
  moth.wings(p, u, 1, 10 * (1 - k), 14 + 30 * k)
  moth.antennae(p, 20 * k, 14 * k)
 },
 death(p, u) {
  const fall = drop(u / .55), rest = smooth((u - .5) / .3), flutter = (1 - rest) * wave(u, 0, 6)
  p.turn('heart', 10 * hold(u, 0, .2, .35, .5), 30 * fall, 6 * flutter)
  for (const s of sides) {
   p.turn('forewing_' + side(s), 0, 0, s * (14 + 26 * flutter * (1 - fall) - 18 * rest))
   p.turn('hindwing_' + side(s), 0, 0, s * (11 + 20 * flutter * (1 - fall) - 14 * rest))
  }
  moth.antennae(p, 20 * rest, 10 * rest)
  p.land(fall)
 }
}

const tortoise = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.6, loop: true},
  {key: 'spin', length: 2.4, gesture: true}, hit, death(2.4)
 ],
 tuck(p, k) {
  p.move('head', 0, -.3 * k, 2.2 * k)
  p.turn('head', -6 * k)
 },
 idle(p, u) {
  p.turn('wheel', -360 * u)
  p.turn('head', 3 * wave(u, .1), 12 * hold(u, .1, .2, .4, .5) - 10 * hold(u, .56, .66, .84, .94))
  p.move('heart', 0, .2 * breath(u))
  p.turn('tail', 0, 6 * wave(u, .3))
 },
 walk(p, u) {
  trot(p, u, 14, 1.2)
  p.turn('wheel', -360 * u)
  p.turn('heart', 0, 2 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
  p.turn('tail', 0, 8 * wave(u, .2))
  p.land(1, /leg_/)
 },
 spin(p, u) {
  const k = hold(u, .06, .2, .8, .94)
  p.turn('wheel', -360 * (3 * smooth(u)))
  tortoise.tuck(p, k)
  p.turn('heart', 0, 0, 1.5 * k * wave(u, 0, 12))
  for (const {bone} of pairs) p.turn(bone, 0, 0, -1.5 * k * wave(u, 0, 12))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  tortoise.tuck(p, k)
  p.turn('wheel', 24 * k)
  p.turn('heart', 3 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const slow = 1 - (1 - min(1, u / .7)) ** 2, rest = smooth((u - .3) / .4)
  p.turn('wheel', -200 * slow)
  tortoise.tuck(p, hold(u, 0, .12, .2, .35))
  p.turn('head', -12 * rest, 14 * rest)
  p.move('head', 0, -1.2 * rest, -1 * rest)
  for (const {bone, s} of pairs) p.turn(bone, 0, 0, s * 34 * rest)
  p.turn('heart', 0, 0, 3 * bounce(u, .6, .1))
  p.land()
 }
}

const toad = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'hop', length: .9, loop: true, travel: true},
  {key: 'croak', length: 2.6, gesture: true}, hit, death(1.8)
 ],
 throat(p, k) {
  p.grow('throat', 1 + .45 * k, 1 + .6 * k, 1 + .4 * k)
  p.move('throat', 0, -.4 * k)
 },
 legs(p, front, rear, foot) {
  for (const s of sides) {
   p.turn('leg_front_' + side(s), front)
   p.turn('leg_rear_' + side(s), rear)
   p.turn('foot_rear_' + side(s), foot)
  }
 },
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(2 * u))
  toad.throat(p, .3 * breath(2 * u))
  p.turn('head', 1.5 * wave(u, .1), 6 * hold(u, .2, .3, .5, .6))
  p.turn('jaw', -2 * hold(u, .75, .78, .82, .86))
 },
 hop(p, u) {
  const air = sin(PI * smooth(u / .7)), push = hold(u, 0, .12, .3, .5), reach = hold(u, .2, .4, .6, .8)
  p.turn('heart', 14 * push - 12 * reach)
  p.move('heart', 0, 6 * air)
  toad.legs(p, 30 * reach - 6 * push, -40 * push + 20 * reach, 50 * push - 10 * reach)
  p.turn('head', -6 * push + 6 * reach)
  p.land(1 - air, /leg_|foot_/)
 },
 croak(p, u) {
  const k = hold(u, .04, .14, .86, .96), call = k * lift(u, .1, 3) ** 2
  p.turn('heart', -6 * k)
  p.turn('head', -8 * k)
  toad.throat(p, call)
  p.turn('jaw', -3 * call)
  toad.legs(p, 8 * k, 0, 0)
  p.land(1, /leg_|foot_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 8 * k, 0, 6 * k)
  p.turn('jaw', -8 * k)
  toad.throat(p, .5 * k)
  toad.legs(p, 10 * k, -10 * k, 10 * k)
  p.land(1, /leg_|foot_/)
 },
 death(p, u) {
  const hop = hold(u, 0, .12, .16, .3), fall = drop((u - .16) / .3), rest = smooth((u - .4) / .3)
  p.turn('heart', 10 * hop, 0, 160 * fall - 6 * bounce(u, .5, .08))
  p.turn('head', -8 * rest)
  p.turn('jaw', -10 * rest)
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 20 * rest, 0, -s * 30 * rest)
   p.turn('leg_rear_' + side(s), -10 * rest, 0, -s * 24 * rest)
   p.turn('foot_rear_' + side(s), 30 * rest)
  }
  toad.throat(p, .3 * hop)
  p.land()
 }
}

const bearSmoke = [0, 1, 2].map(i => 'smoke_' + i)
const bear = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true},
  {key: 'rear', length: 3.2, gesture: true}, hit, death(2.4)
 ],
 smoke(p, u, cycles, strength = 1, rise = 16) {
  puffs(p, bearSmoke, u, {cycles, strength, travel: [3, rise, 6]})
 },
 idle(p, u) {
  p.move('heart', 0, -.4 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 10 * hold(u, .12, .22, .42, .52) - 8 * hold(u, .6, .7, .86, .94))
  p.move('chimney', 0, .3 * breath(u - .1))
  bear.smoke(p, u, 2)
 },
 walk(p, u) {
  trot(p, u, 13, 2)
  p.turn('heart', 1.5 * wave(u, .2, 2), 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', 3 * wave(u, .1, 2), -4 * wave(u))
  p.turn('chimney', 0, 0, -3 * wave(u, .3))
  bear.smoke(p, u, 1, 1, 12)
  p.land(1, /leg_/)
 },
 rear(p, u) {
  const k = hold(u, .08, .32, .68, .92), roar = k * hold(u, .34, .42, .6, .66)
  p.turn('heart', 52 * k)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -44 * k)
   p.turn('leg_front_' + side(s), 16 * k + 12 * roar * wave(u, 0, 4), 0, s * 10 * k)
  }
  p.turn('head', -14 * k - 6 * roar, 0, 4 * roar * wave(u, 0, 6))
  p.turn('chimney', -20 * k)
  bear.smoke(p, u, 3, 1 + .6 * roar, 16 + 10 * roar)
  p.land(1, /leg_rear/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 4 * k, -4 * k)
  for (const {bone} of pairs) p.turn(bone, -4 * k)
  p.turn('head', 8 * k, 10 * k)
  p.turn('chimney', 0, 0, 8 * k)
  bear.smoke(p, u, 1)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', -6 * sag, 0, 6 * sag - 84 * fall + 4 * bounce(u, .6, .07))
  p.move('heart', -8 * fall)
  p.turn('head', -8 * sag + 6 * rest, 8 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 14 * rest * (s > 0 ? 1 : .5))
  bear.smoke(p, u, 2, 1 - smooth(u / .5))
  p.land()
 }
}

const bulldogSmoke = [0, 1, 2].map(i => 'smoke_' + i)
const bulldog = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'huff', length: 2.4, gesture: true}, hit, death(2)
 ],
 bellows(p, squeeze) {
  for (const s of sides) {
   p.grow('bellows_' + side(s), 1 - .45 * squeeze, 1, 1)
   p.move('bellows_' + side(s), -s * 1.2 * squeeze)
  }
 },
 idle(p, u) {
  p.move('heart', 0, -.3 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .3 * breath(u))
  bulldog.bellows(p, .25 * breath(u))
  p.turn('head', 2 * wave(u, .1), 10 * hold(u, .15, .25, .45, .55))
  dogEars(p, 0, 4 * breath(u - .2))
  p.turn('tail', 0, 26 * hold(u, .62, .66, .8, .86) * wave(u, 0, 12))
  puffs(p, bulldogSmoke, u, {cycles: 1, strength: .5 * hold(u, .1, .2, .3, .45), travel: [0, 2, -3]})
 },
 walk(p, u) {
  trot(p, u, 24, 1.2)
  p.turn('heart', 1.5 * wave(u, .2, 2), 0, 3 * wave(u))
  p.turn('head', 2 * wave(u, .1, 2), 0, -2 * wave(u))
  bulldog.bellows(p, .2 * breath(2 * u))
  dogEars(p, 4 * wave(u, .3, 2))
  p.turn('tail', 0, 18 * wave(u, 0, 2))
  p.land(1, /leg_/)
 },
 huff(p, u) {
  const k = hold(u, .06, .2, .8, .94), pump = k * lift(u, .3, 3) ** 2
  p.turn('heart', -4 * k)
  p.turn('head', 10 * k - 8 * pump)
  bulldog.bellows(p, .2 * k + .5 * pump)
  dogEars(p, -10 * pump, 6 * pump)
  puffs(p, bulldogSmoke, u, {cycles: 3, strength: 1.2 * k, travel: [0, 3, -9], offset: .15})
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', 8 * k, 10 * k)
  p.move('heart', 0, 0, 1.4 * k)
  bulldog.bellows(p, .5 * k)
  dogEars(p, 14 * k, 10 * k)
  p.turn('tail', -10 * k)
  puffs(p, bulldogSmoke, u, {cycles: 1, strength: k, travel: [0, 3, -5]})
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .18) / .34), rest = smooth((u - .48) / .3)
  p.turn('heart', -5 * sag, 0, 8 * sag - 84 * fall + 5 * bounce(u, .59, .07))
  p.turn('head', -8 * sag + 6 * rest, 6 * rest)
  bulldog.bellows(p, .6 * rest)
  dogEars(p, 6 * rest, 10 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 12 * rest * (s > 0 ? 1 : .5))
  puffs(p, bulldogSmoke, u, {cycles: 1, strength: 1 - smooth(u / .5), travel: [0, 4, -4]})
  p.land()
 }
}

const dachshund = {
 clips: [
  {key: 'idle', length: 3.4, loop: true}, {key: 'walk', length: .6, loop: true},
  {key: 'dig', length: 2.6, gesture: true}, hit, death(1.8)
 ],
 tail(p, pitch, wag) {
  p.turn('tail_0', pitch, wag)
  p.turn('tail_1', pitch * .6, wag * 1.3)
 },
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .2 * breath(u))
  p.turn('head', 3 * wave(u, .1) - 6 * hold(u, .2, .28, .4, .48), -12 * hold(u, .55, .63, .8, .88))
  dogEars(p, 2 * wave(u, .15), 2 * breath(u))
  dachshund.tail(p, 2 * wave(u), 20 * wave(u, 0, 3))
 },
 walk(p, u) {
  trot(p, u, 30, 1)
  p.turn('heart', 0, 3 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
  dogEars(p, -4 + 6 * wave(u, .3, 2), 3 * breath(2 * u))
  dachshund.tail(p, 6, 16 * wave(u, .1))
  p.land(1, /leg_/)
 },
 dig(p, u) {
  const k = hold(u, .06, .2, .8, .94), scrape = k * wave(u, 0, 8)
  p.turn('heart', 7 * k)
  p.turn('head', 14 * k, 6 * k * wave(u, .1, 2))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), -26 * k + 34 * k * max(0, s * scrape))
   p.turn('leg_rear_' + side(s), -7 * k)
  }
  dogEars(p, 10 * k, 4 * k)
  dachshund.tail(p, 10 * k, 26 * k * wave(u, .1, 6))
  p.land(1, /leg_rear/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', 10 * k, 12 * k)
  p.turn('heart', 0, 6 * k)
  p.move('heart', 0, 0, 1.4 * k)
  dogEars(p, 20 * k, 12 * k)
  dachshund.tail(p, -14 * k, 0)
 },
 death(p, u) {
  const hop = hold(u, 0, .12, .18, .32), fall = drop((u - .16) / .32), rest = smooth((u - .46) / .3)
  p.turn('heart', 4 * hop, 0, -86 * fall + 5 * bounce(u, .56, .08))
  p.turn('head', 0, -6 * rest, 8 * rest)
  dogEars(p, 0, -12 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, e * (s < 0 ? 16 : 6) * rest)
  dachshund.tail(p, 0, 14 * rest)
  p.land()
 }
}

const giraffe = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true},
  {key: 'lower', length: 3.2, gesture: true}, hit, death(2.4)
 ],
 swing(p, k) {
  p.turn('hook', k)
 },
 idle(p, u) {
  p.move('heart', 0, -.3 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .3 * breath(u))
  p.turn('neck', 2 * wave(u, .1), 6 * hold(u, .1, .22, .4, .5) - 6 * hold(u, .58, .7, .84, .94))
  p.turn('head', -2 * wave(u, .1), 4 * wave(u, .2))
  giraffe.swing(p, 5 * wave(u, .25, 2))
  p.turn('tail', 0, 0, 14 * wave(u, 0, 2))
 },
 walk(p, u) {
  for (const {bone, s} of pairs) {
   const delay = s > 0 ? 0 : .5
   p.turn(bone, 16 * wave(u, delay))
   p.move(bone, 0, 1.6 * lift(u, delay) - 1.6)
  }
  p.turn('heart', 0, 2 * wave(u), 2.5 * wave(u))
  p.turn('neck', -3 + 4 * wave(u, .15, 2), -2 * wave(u))
  p.turn('head', 3 - 4 * wave(u, .15, 2))
  giraffe.swing(p, 10 * wave(u, .35, 2))
  p.turn('tail', 0, 0, 16 * wave(u, .2))
  p.land(1, /leg_/)
 },
 lower(p, u) {
  const k = hold(u, .08, .32, .7, .92), sway = k * hold(u, .3, .38, .62, .7)
  p.turn('neck', -34 * k)
  p.turn('head', 26 * k)
  giraffe.swing(p, 8 * k + 14 * sway * wave(u, 0, 4))
  for (const s of sides) p.turn('leg_front_' + side(s), 7 * k, 0, s * 8 * k)
  for (const s of sides) p.turn('leg_rear_' + side(s), 7 * k)
  p.turn('heart', -7 * k)
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('neck', -10 * k, 12 * k)
  p.turn('head', 10 * k)
  p.move('heart', 0, 0, 1.4 * k)
  giraffe.swing(p, 26 * k)
 },
 death(p, u) {
  const sway = hold(u, 0, .14, .2, .34), kneel = drop((u - .12) / .3), fall = drop((u - .34) / .3), rest = smooth((u - .6) / .3)
  p.turn('heart', 4 * sway - 8 * kneel, 0, -84 * fall + 4 * bounce(u, .66, .07))
  for (const {bone, e, s} of pairs) p.turn(bone, e * 30 * kneel - (s < 0 ? 10 : 4) * rest)
  p.turn('neck', -10 * sway + 30 * kneel - 20 * rest, 0, 10 * rest)
  p.turn('head', 8 * sway - 20 * kneel + 26 * rest)
  giraffe.swing(p, 30 * hold(u, .3, .45, .55, .7) + 60 * rest)
  p.land()
 }
}

const ram = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .9, loop: true},
  {key: 'butt', length: 2.4, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, -.3 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .3 * breath(u))
  p.turn('head', 4 * hold(u, .1, .18, .3, .38) * (1 + wave(u, 0, 6)) / 2 - 3 * breath(u), 8 * hold(u, .5, .6, .78, .88))
  p.turn('tail', 0, 20 * hold(u, .4, .44, .52, .56) * wave(u, 0, 10))
 },
 walk(p, u) {
  trot(p, u, 20, 1.4)
  p.turn('heart', 1.5 * wave(u, .2, 2), 0, 2 * wave(u))
  p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
  p.turn('tail', 0, 12 * wave(u, .2, 2))
  p.land(1, /leg_/)
 },
 butt(p, u) {
  const rear = hold(u, .06, .3, .4, .46), lunge = hold(u, .42, .5, .6, .86), shake = hold(u, .6, .64, .74, .84)
  p.turn('heart', 14 * rear - 8 * lunge)
  p.move('heart', 0, 0, 3 * rear - 5 * lunge)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -14 * rear + 10 * lunge)
   p.turn('leg_front_' + side(s), -10 * rear + 14 * lunge)
  }
  p.turn('head', 8 * rear - 26 * lunge, 0, 10 * shake * wave(u, 0, 8))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 6 * k)
  p.move('heart', 0, 0, 1.6 * k)
  p.turn('head', -12 * k, 10 * k)
  p.turn('tail', 20 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .18) / .34), rest = smooth((u - .48) / .3)
  p.turn('heart', -6 * sag, 0, 6 * sag + 84 * fall - 5 * bounce(u, .59, .07))
  p.turn('head', 10 * sag - 6 * rest, -8 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 14 * rest * (s < 0 ? 1 : .5))
  p.land()
 }
}

const squirrel = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'hop', length: .6, loop: true, travel: true},
  {key: 'polish', length: 2.6, gesture: true}, hit, death(1.6)
 ],
 tail(p, pitch, yaw = 0) {
  p.turn('tail_0', pitch, yaw)
  p.turn('tail_1', pitch * 1.4, yaw * .6)
 },
 idle(p, u) {
  p.move('heart', 0, .15 * breath(2 * u))
  p.turn('head', 3 * wave(u, .1), 14 * hold(u, .08, .14, .3, .36) - 12 * hold(u, .5, .56, .66, .72), 8 * hold(u, .8, .84, .9, .96))
  p.turn('paws', 4 * breath(2 * u))
  squirrel.tail(p, 3 * wave(u), 6 * wave(u, .2))
 },
 hop(p, u) {
  const air = sin(PI * min(1, u / .6)) * (u < .6 ? 1 : 0), tuck = lift(u, .15)
  p.turn('heart', -10 * wave(u, .05))
  for (const s of sides) p.turn('leg_' + side(s), 30 * wave(u, .1) + 10 * tuck)
  p.turn('paws', 40 * hold(u, .4, .55, .85, 1) + 12 * air)
  squirrel.tail(p, 5 + 8 * wave(u, .2), 0)
  p.turn('head', 6 * wave(u, .1))
  p.land(1, /leg_|paws/)
  p.move('heart', 0, 3.5 * air, 0)
 },
 polish(p, u) {
  const k = hold(u, .06, .2, .8, .94), rub = k * wave(u, 0, 10)
  p.turn('paws', 34 * k, 14 * rub)
  p.turn('head', 16 * k, 0, 4 * rub)
  p.turn('heart', -4 * k)
  squirrel.tail(p, 8 * k, 8 * k * wave(u, .1, 4))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', -8 * k)
  p.move('heart', 0, 1 * k, 1.2 * k)
  p.turn('head', 10 * k, 12 * k)
  p.turn('paws', 20 * k)
  squirrel.tail(p, 16 * k, 10 * k)
 },
 death(p, u) {
  const jump = hold(u, 0, .12, .16, .3), fall = drop((u - .14) / .32), rest = smooth((u - .45) / .3)
  p.turn('heart', -6 * jump, 0, 86 * fall - 6 * bounce(u, .55, .08))
  p.turn('head', 0, 0, -10 * rest)
  p.turn('paws', 30 * rest)
  for (const s of sides) p.turn('leg_' + side(s), (s > 0 ? 20 : 6) * rest)
  squirrel.tail(p, 10 * rest, 20 * rest)
  p.land()
 }
}

// Shared bird walk for legs built as leg, shin and foot: the thigh swings,
// the shin folds as the foot lifts and the toes curl before they plant.
function strut(p, u, swing, fold) {
 for (const s of sides) {
  const delay = s > 0 ? 0 : .5
  p.turn('leg_' + side(s), swing * wave(u, delay) + 4 * lift(u, delay))
  p.turn('shin_' + side(s), -fold * lift(u, delay + .1))
  p.turn('foot_' + side(s), .8 * fold * lift(u, delay + .15) - 6 * wave(u, delay))
 }
}
const crow = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'tap', length: 2.4, gesture: true}, hit, death(1.8)
 ],
 wings(p, roll, pitch = 0) {
  for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
 },
 stance(p, pitch) {
  p.turn('heart', pitch)
  for (const s of sides) p.turn('leg_' + side(s), -pitch)
 },
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(u))
  for (const s of sides) p.move('leg_' + side(s), 0, .2 * breath(u))
  p.turn('head', 3 * wave(u, .1), 16 * hold(u, .1, .14, .3, .34) - 16 * hold(u, .5, .54, .7, .74), 10 * hold(u, .8, .84, .9, .94))
  p.turn('spanner', 0, 6 * wave(u, .2))
  crow.wings(p, 2 * breath(u) + 14 * hold(u, .6, .63, .66, .7))
 },
 walk(p, u) {
  strut(p, u, 26, 30)
  p.turn('heart', 2 * wave(u, .1, 2), 6 * wave(u), 4 * wave(u, .25))
  const bob = (2 * u + .3) % 1
  p.move('head', 0, 0, bob < .3 ? -1.6 * smooth(bob / .3) : -1.6 * (1 - (bob - .3) / .7))
  p.turn('spanner', 0, 5 * wave(u, .3))
  crow.wings(p, 4 + 3 * wave(u, .2, 2))
  p.land(1, /foot_|shin_/)
 },
 tap(p, u) {
  const k = hold(u, .06, .2, .8, .94), taps = k * lift(u, .05, 4) ** 4
  crow.stance(p, -24 * k - 10 * taps)
  p.turn('head', -20 * k - 16 * taps)
  p.turn('spanner', -6 * taps)
  crow.wings(p, 6 * k)
  for (const s of sides) p.turn('shin_' + side(s), 10 * k)
  p.land(1, /foot_/)
 },
 hit(p, u) {
  const k = recoil(u)
  crow.stance(p, -12 * k)
  p.turn('head', -14 * k, 14 * k)
  p.turn('spanner', 0, 20 * k)
  crow.wings(p, 46 * k)
  p.land(1, /foot_/)
 },
 death(p, u) {
  const flap = hold(u, 0, .1, .2, .34), knees = drop((u - .14) / .26), fall = drop((u - .32) / .3), rest = smooth((u - .58) / .3)
  p.turn('heart', -6 * flap - 8 * knees, 0, -80 * fall + 4 * bounce(u, .64, .07))
  for (const s of sides) {
   p.turn('leg_' + side(s), -30 * knees + (s < 0 ? 18 : 8) * rest)
   p.turn('shin_' + side(s), 60 * knees - 26 * rest)
  }
  p.turn('head', 10 * flap - 10 * rest, -8 * rest)
  p.turn('spanner', 0, 30 * rest)
  crow.wings(p, 50 * flap + 14 * rest)
  p.land()
 }
}

const owl = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'swivel', length: 3, gesture: true}, hit, death(2)
 ],
 wings(p, roll, pitch = 0) {
  for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, -.25 * breath(u))
  for (const s of sides) p.move('leg_' + side(s), 0, .25 * breath(u))
  p.turn('head', 2 * wave(u, .1), 26 * hold(u, .12, .18, .34, .4) - 22 * hold(u, .56, .62, .78, .84), 6 * hold(u, .44, .48, .52, .56))
  owl.wings(p, 1.5 * breath(u))
 },
 walk(p, u) {
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 18 * wave(u, delay) + 6 * lift(u, delay))
   p.turn('foot_' + side(s), 26 * lift(u, delay + .1) ** 2 - 8 * wave(u, delay))
  }
  p.turn('heart', 0, 6 * wave(u), 7 * wave(u))
  p.turn('head', 0, -5 * wave(u), -6 * wave(u))
  owl.wings(p, 6 + 6 * lift(u, .25, 2))
  p.land(1, /foot_/)
 },
 swivel(p, u) {
  const turn = hold(u, .08, .3, .44, .6) - hold(u, .5, .66, .8, .94)
  p.turn('head', 0, 150 * turn, 8 * hold(u, .3, .34, .4, .44))
  owl.wings(p, 4 * hold(u, .1, .2, .8, .9))
  p.move('heart', 0, .4 * hold(u, .3, .34, .38, .44))
  p.land(1, /foot_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', -10 * k)
  p.turn('head', -10 * k, 18 * k)
  owl.wings(p, 50 * k)
  p.land(1, /foot_/)
 },
 death(p, u) {
  const flap = hold(u, 0, .1, .2, .34), fall = drop((u - .2) / .32), rest = smooth((u - .5) / .3)
  p.turn('heart', -6 * flap, 0, 84 * fall - 5 * bounce(u, .6, .07))
  p.turn('head', 8 * rest, 14 * rest)
  owl.wings(p, 54 * flap + 12 * rest)
  for (const s of sides) p.turn('leg_' + side(s), (s > 0 ? 24 : 8) * rest)
  p.land()
 }
}

const mole = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'bore', length: 2.4, gesture: true}, hit, death(1.8)
 ],
 // Whole turns only, so the bit lines up again at every loop.
 spin(p, turns) {
  p.turn('drill', 0, 0, 360 * turns)
 },
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .2 * breath(u))
  p.turn('head', 4 * hold(u, .1, .16, .28, .34) - 2 * wave(u, .2), 10 * hold(u, .5, .58, .74, .82))
  mole.spin(p, smooth((u - .14) / .2))
 },
 walk(p, u) {
  for (const {bone, s, e} of pairs) {
   const delay = s * e > 0 ? 0 : .5
   p.turn(bone, 28 * wave(u, delay), 0, -s * 6 * lift(u, delay))
  }
  p.turn('heart', 0, 5 * wave(u), 3 * wave(u, .25))
  p.turn('head', 0, -4 * wave(u))
  mole.spin(p, u)
  p.land(1, /leg_/)
 },
 bore(p, u) {
  const k = hold(u, .06, .2, .8, .94)
  p.turn('heart', 10 * k)
  p.turn('head', 14 * k, 0, 0)
  p.move('head', 0, 0, -1.2 * k * (1 + wave(u, 0, 8)) / 2)
  for (const s of sides) p.turn('leg_front_' + side(s), -24 * k + 18 * k * wave(u, s > 0 ? 0 : .5, 6))
  mole.spin(p, 4 * smooth(u))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', -8 * k)
  p.move('heart', 0, 0, 1.4 * k)
  p.turn('head', -12 * k, 10 * k)
  for (const s of sides) p.turn('leg_front_' + side(s), 20 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const rear = hold(u, 0, .14, .2, .32), flip = smooth((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', -10 * rear, 0, -92 * flip + 5 * bounce(u, .58, .07))
  for (const {bone, s, e} of pairs) p.turn(bone, e * 10 * rest, 0, s * 20 * rest)
  p.turn('head', -10 * rest)
  mole.spin(p, smooth(u / .5))
  p.land()
 }
}

const segs = [0, 1, 2, 3, 4].map(i => 'seg_' + i)
const serpentSteam = [0, 1, 2].map(i => 'smoke_' + i)
const serpent = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'slither', length: 1.2, loop: true, travel: true},
  {key: 'hiss', length: 2.6, gesture: true}, hit, death(2)
 ],
 // A travelling wave: each joint turns against the one before it.
 wave(p, u, amount, cycles = 1) {
  p.turn('head', 0, -amount * .6 * wave(u, 0, cycles))
  segs.forEach((name, i) => p.turn(name, 0, amount * (wave(u, (i + 1) * .16, cycles) - wave(u, i * .16, cycles))))
 },
 idle(p, u) {
  p.move('heart', 0, .1 * breath(u))
  serpent.wave(p, u, 6)
  p.turn('head', 4 * hold(u, .2, .26, .4, .46), 10 * hold(u, .55, .62, .78, .85))
  puffs(p, serpentSteam, u, {cycles: 1, strength: .6 * hold(u, .2, .28, .4, .5), travel: [0, 6, 2]})
 },
 slither(p, u) {
  serpent.wave(p, u, 16)
  p.turn('heart', 0, 8 * wave(u, .9))
  p.move('heart', -.6 * wave(u, .9))
 },
 hiss(p, u) {
  const k = hold(u, .06, .24, .76, .94)
  p.turn('heart', 22 * k)
  p.turn('head', -14 * k, 0, 5 * k * wave(u, 0, 7))
  p.turn('seg_0', -14 * k)
  p.turn('seg_1', -8 * k)
  puffs(p, serpentSteam, u, {cycles: 4, strength: 1.2 * hold(u, .28, .36, .66, .74), travel: [0, 10, 3]})
  p.land(1, /seg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 0, 12 * k)
  p.turn('head', 10 * k, -14 * k)
  p.turn('seg_0', 0, -10 * k)
  p.turn('seg_1', 0, 10 * k)
  puffs(p, serpentSteam, u, {cycles: 1, strength: k, travel: [0, 6, 2]})
 },
 death(p, u) {
  const rise = hold(u, 0, .14, .2, .34), roll = smooth((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', 10 * rise, 0, 170 * roll - 5 * bounce(u, .6, .07))
  p.turn('head', -10 * rise, 10 * rest)
  segs.forEach((name, i) => p.turn(name, 0, (i % 2 ? -1 : 1) * 10 * rest))
  p.land()
 }
}

const rhinoSmoke = [0, 1, 2].map(i => 'smoke_' + i)
const rhino = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'paw', length: 3, gesture: true}, hit, death(2.4)
 ],
 snort(p, u, cycles, strength, reach = -6) {
  puffs(p, rhinoSmoke, u, {cycles, strength, travel: [0, 3, reach]})
 },
 idle(p, u) {
  p.move('heart', 0, -.4 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 8 * hold(u, .12, .22, .42, .52) - 8 * hold(u, .6, .7, .86, .94))
  p.turn('tail', 0, 0, 20 * hold(u, .3, .34, .46, .5) * wave(u, 0, 8))
  rhino.snort(p, u, 1, .5 * hold(u, .5, .56, .62, .7))
 },
 walk(p, u) {
  trot(p, u, 16, 1.8)
  p.turn('heart', 1.5 * wave(u, .2, 2), 2 * wave(u), 2 * wave(u, .25))
  p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
  p.turn('tail', 0, 0, 10 * wave(u, .2))
  p.land(1, /leg_/)
 },
 paw(p, u) {
  const k = hold(u, .06, .2, .82, .94), scrape = k * hold(u, .2, .24, .64, .7)
  p.turn('heart', -4 * k)
  p.turn('head', -14 * k, 0, 4 * scrape * wave(u, .1, 3))
  p.turn('leg_front_right', 6 * scrape + 16 * scrape * wave(u, 0, 3))
  rhino.snort(p, u, 3, 1.3 * k, -9)
  p.land(1, /leg_rear|leg_front_left/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 4 * k, -4 * k)
  for (const {bone} of pairs) p.turn(bone, -4 * k)
  p.turn('head', -10 * k, 12 * k)
  rhino.snort(p, u, 1, k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .2) / .34), rest = smooth((u - .5) / .3)
  p.turn('heart', -6 * sag, 0, 6 * sag + 84 * fall - 4 * bounce(u, .6, .07))
  p.turn('head', -8 * sag - 4 * rest, -8 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 14 * rest * (s < 0 ? 1 : .5))
  rhino.snort(p, u, 1, 1 - smooth(u / .5))
  p.land()
 }
}

// Fourth shift machines.
const fumes = [0, 1, 2].map(i => 'smoke_' + i)
const exhaust = (p, u, cycles, strength = 1, rise = 14, drift = [2, 5]) =>
 puffs(p, fumes, u, {cycles, strength, travel: [drift[0], rise, drift[1]]})

const hauler = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'winch', length: 3.2, gesture: true}, hit, death(2.2)
 ],
 rotors(p, turns) {
  p.turn('rotor_front', 0, 360 * turns)
  p.turn('rotor_rear', 0, -360 * turns)
 },
 idle(p, u) {
  p.move('heart', 0, 1.1 * wave(u))
  p.turn('heart', 1.5 * wave(u, .2), 4 * wave(u, .1), 1.5 * wave(u, .35))
  hauler.rotors(p, 3 * u)
  p.turn('cargo', -3 * wave(u, .45), 0, 3 * wave(u, .6))
  p.turn('winch', -3 * wave(u, .45), 0, 3 * wave(u, .6))
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 2.5 * wave(u))
  hauler.rotors(p, 2 * u)
  p.turn('cargo', 13 + 2 * wave(u, .3, 2), 0, -2 * wave(u, .2))
  p.turn('winch', 13 + 2 * wave(u, .3, 2), 0, -2 * wave(u, .2))
 },
 winch(p, u) {
  const lower = hold(u, .08, .4, .6, .92), jolt = bounce(u, .42, .05) + bounce(u, .93, .05)
  const reach = 6 * lower
  p.move('heart', 0, 1.5 * lower + .6 * wave(u, 0, 2))
  p.turn('heart', 2 * jolt, 0, 0)
  hauler.rotors(p, 6 * u)
  p.grow('winch', 1, 1 + reach / 5, 1)
  p.move('cargo', 0, -reach - .6 * jolt)
  p.turn('cargo', 0, 18 * hold(u, .3, .45, .5, .65) * wave(u, 0, 3), 0)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 10 * k, 0, 12 * k)
  hauler.rotors(p, u)
  p.turn('cargo', -14 * k, 0, -10 * k)
  p.turn('winch', -14 * k, 0, -10 * k)
 },
 death(p, u) {
  const fall = drop(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * bounce(u, .68, .16)
  p.turn('heart', 8 * hold(u, 0, .15, .25, .42), 30 * fall, 34 * tip + 3 * rock)
  hauler.rotors(p, 2 * (1 - (1 - min(1, u / .42)) ** 2))
  p.land(fall)
 }
}

const gyro = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'drift', length: 2, loop: true, travel: true},
  {key: 'level', length: 3, gesture: true}, hit, death(2)
 ],
 rings(p, outer, inner) {
  p.turn('ring_outer', 0, outer)
  p.turn('ring_inner', inner)
 },
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2), 0, 2 * wave(u, .45))
  gyro.rings(p, 360 * u, 720 * u)
  puffs(p, embers, u, {cycles: 4, strength: .9, travel: [0, -10, 0]})
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -12, 0, 3 * wave(u))
  gyro.rings(p, 720 * u, 1080 * u)
  puffs(p, embers, u, {cycles: 2, strength: 1, travel: [0, -8, 8]})
 },
 level(p, u) {
  const spin = smooth(u / .45), stop = hold(u, .45, .55, .8, 1), glow = bounce(u, .55, .1)
  p.move('heart', 0, 3 * hold(u, .1, .45, .75, 1) + 1.2 * glow)
  p.turn('heart', 0, 0, 3 * glow * wave(u, 0, 12))
  gyro.rings(p, 720 * spin, 1080 * spin)
  puffs(p, embers, u, {cycles: 3, strength: 1 + 1.2 * stop, travel: [0, -10 - 5 * stop, 0]})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 14 * k, 0, 10 * k)
  gyro.rings(p, 360 * u, 360 * u + 25 * k)
  puffs(p, embers, u, {cycles: 1, strength: 1, travel: [0, -10, 0]})
 },
 death(p, u) {
  const fall = drop(u / .5), tip = smooth((u - .45) / .2), rock = bounce(u, .72, .12) * wave(u, 0, 4)
  const ease = 1 - (1 - min(1, u / .5)) ** 2
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45), 20 * fall, 4 * rock)
  gyro.rings(p, 360 * ease, 540 * ease)
  p.turn('ring_outer', 0, 0, -78 * tip)
  p.turn('ring_inner', -10 * tip)
  puffs(p, embers, u, {cycles: 4, strength: 1 - smooth(u / .4), travel: [0, -9 * (1 - fall), 0]})
  p.land(fall)
 }
}

const hopper = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'vent', length: 2.6, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  const squat = breath(u)
  p.move('foot', 0, -1 + 1.4 * squat)
  p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
  exhaust(p, u, 2, .8)
  p.land(1, /foot/)
 },
 hop(p, u) {
  const crouch = bounce(u, 0, .16) + bounce(u, 1, .16), push = hold(u, .08, .22, .5, .8)
  const air = sin(PI * min(1, max(0, (u - .12) / .76)))
  p.move('foot', 0, -1 + 1.3 * crouch - 3 * push)
  p.turn('heart', -6 * air + 4 * crouch)
  p.turn('foot', 6 * air)
  exhaust(p, u, 1, 1.1, 10, [0, 10])
  p.land(1, /foot/)
  p.move('heart', 0, 7 * air)
 },
 vent(p, u) {
  const k = hold(u, .06, .2, .7, .9), shake = k * wave(u, 0, 14)
  p.move('foot', 0, -1 + 1.4 * k)
  p.turn('heart', -3 * k, 0, 1.6 * shake)
  exhaust(p, u, 3, 1 + .9 * k, 14 + 10 * k)
  p.land(1, /foot/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.move('foot', 0, 1.3 * k - 1)
  p.turn('heart', 9 * k, 0, 8 * k)
  exhaust(p, u, 1)
  p.land(1, /foot/)
 },
 death(p, u) {
  const sag = smooth(u / .3), tip = drop((u - .3) / .3), rest = bounce(u, .64, .07)
  p.move('foot', 0, 1.2 * sag - 1)
  p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * tip - 3 * rest)
  exhaust(p, u, 2, 1 - smooth(u / .5))
  p.land()
 }
}

const buggyWheels = ['front', 'rear'].flatMap(n => sides.map(s => 'wheel_' + n + '_' + side(s)))
const buggy = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'bore', length: 3, gesture: true}, hit, death(2)
 ],
 wheels(p, angle) {
  for (const name of buggyWheels) p.turn(name, angle)
 },
 idle(p, u) {
  exhaust(p, u, 2, .9)
  puffs(p, embers, u, {cycles: 1, strength: 0, travel: [0, 0, 0]})
 },
 roll(p, u) {
  buggy.wheels(p, -360 * u)
  exhaust(p, u, 1, 1.1, 10, [0, 12])
  puffs(p, embers, u, {cycles: 1, strength: 0, travel: [0, 0, 0]})
 },
 bore(p, u) {
  const spin = smooth(u / .3) * (1 - smooth((u - .82) / .18)), push = hold(u, .25, .38, .72, .86)
  p.turn('drill', 0, 0, 1440 * smooth((u - .05) / .88))
  p.move('heart', 0, 0, -3 * push)
  p.turn('heart', -2 * push)
  buggy.wheels(p, -90 * push)
  exhaust(p, u, 3, 1 + .6 * spin, 14 + 6 * spin)
  puffs(p, embers, u, {cycles: 6, strength: 1.2 * push, travel: [3, 6, -5], spread: .37})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  p.turn('drill', 0, 0, 90 * u)
  buggy.wheels(p, 30 * k)
  exhaust(p, u, 1)
  puffs(p, embers, u, {cycles: 1, strength: 0, travel: [0, 0, 0]})
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), fall = drop((u - .2) / .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * fall - 4 * bounce(u, .6, .07))
  p.turn('drill', 0, 0, 360 * (1 - (1 - min(1, u / .5)) ** 2))
  buggy.wheels(p, -40 * smooth(u / .6))
  exhaust(p, u, 2, 1 - smooth(u / .5))
  puffs(p, embers, u, {cycles: 1, strength: 0, travel: [0, 0, 0]})
  p.land()
 }
}

const skiff = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'glide', length: 1, loop: true, travel: true},
  {key: 'swerve', length: 2.4, gesture: true}, hit, death(2)
 ],
 cushion(p, u, cycles, strength = 1) {
  puffs(p, embers, u, {cycles, strength, travel: [0, -2, 6]})
 },
 idle(p, u) {
  p.move('heart', 0, 2 + .8 * wave(u))
  p.turn('heart', 1.2 * wave(u, .25), 0, 1.5 * wave(u, .4))
  p.turn('fan', 0, 0, 1080 * u)
  p.turn('rudder', 0, 6 * wave(u, .1))
  skiff.cushion(p, u, 2)
 },
 glide(p, u) {
  p.move('heart', 0, 2 + .5 * wave(u, 0, 2))
  p.turn('heart', -3, 0, 2 * wave(u))
  p.turn('fan', 0, 0, 1440 * u)
  p.turn('rudder', 0, 10 * wave(u))
  skiff.cushion(p, u, 2, 1.1)
 },
 swerve(p, u) {
  const k = smooth((u - .1) / .7), bank = hold(u, .08, .25, .65, .9)
  p.move('heart', 0, 2 + 1.5 * bank + .6 * wave(u, 0, 2))
  p.turn('heart', 0, 360 * k, 14 * bank)
  p.turn('fan', 0, 0, 2160 * u)
  p.turn('rudder', 0, -26 * bank)
  skiff.cushion(p, u, 3, 1 + .5 * bank)
 },
 hit(p, u) {
  const k = recoil(u)
  p.move('heart', 0, 2, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('fan', 0, 0, 360 * u)
  skiff.cushion(p, u, 1)
 },
 death(p, u) {
  const sink = smooth(u / .5), tip = bounce(u, .5, .1), rest = smooth((u - .5) / .3)
  p.move('heart', 0, 2 * (1 - sink))
  p.turn('heart', -3 * tip + 2 * rest, 30 * sink, 7 * tip + 5 * rest)
  p.turn('fan', 0, 0, 720 * (1 - (1 - min(1, u / .6)) ** 2))
  p.turn('rudder', 0, 12 * rest)
  skiff.cushion(p, u, 2, 1 - smooth(u / .4))
  p.land(sink)
 }
}

const stilt = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
  {key: 'whistle', length: 2.6, gesture: true}, hit, death(2.2)
 ],
 knees(p, bend) {
  for (const s of sides) {
   p.turn('leg_' + side(s), bend)
   p.turn('shin_' + side(s), -2 * bend)
  }
 },
 idle(p, u) {
  stilt.knees(p, 4 * breath(u))
  p.turn('heart', 1 * wave(u, .3), 4 * wave(u, .1), 1 * wave(u, .45))
  exhaust(p, u, 2, .8)
  p.land(1, /shin_/)
 },
 walk(p, u) {
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 14 * up)
   p.turn('shin_' + side(s), -30 * up)
  }
  exhaust(p, u, 1, 1, 12, [0, 9])
  p.land(1, /shin_/)
 },
 whistle(p, u) {
  const k = hold(u, .06, .22, .7, .88), blast = k * lift(u, 0, 6)
  stilt.knees(p, 10 * hold(u, 0, .12, .16, .3))
  p.turn('heart', -5 * k, 0, 1.2 * k * wave(u, 0, 10))
  exhaust(p, u, 5, 1 + .9 * k, 16 + 14 * blast, [0, 1])
  p.land(1, /shin_/)
 },
 hit(p, u) {
  const k = recoil(u)
  stilt.knees(p, 9 * k)
  p.turn('heart', 7 * k, -5 * k)
  exhaust(p, u, 1)
  p.land(1, /shin_/)
 },
 death(p, u) {
  const buckle = smooth(u / .3), fall = drop((u - .25) / .32), rest = bounce(u, .6, .07)
  stilt.knees(p, 22 * buckle - 12 * fall)
  p.turn('heart', -6 * hold(u, 0, .1, .18, .3) - 82 * fall + 3 * rest, 25 * fall)
  for (const s of sides) p.turn('leg_' + side(s), 14 * fall)
  exhaust(p, u, 2, 1 - smooth(u / .5))
  p.land()
 }
}

export const motions = {
 furnace_titan: creatures.furnace_titan.motion,
 bellows_bat: creatures.bellows_bat.motion,
 ember_rotor: rotor,
 tongs_smith: creatures.tongs_smith.motion,
 rivet_boar: creatures.rivet_boar.motion,
 ingot_armadillo: creatures.ingot_armadillo.motion,
 coal_chick: creatures.coal_chick.motion,
 slag_snail: creatures.slag_snail.motion,
 crucible_crab: creatures.crucible_crab.motion,
 hammer_heron: creatures.hammer_heron.motion,
 cinder_hound: hound, spark_pup: pup, ladle_pelican: pelican, bolt_beetle: beetle, tipper_cart: cart,
 sprue_salamander: salamander, ember_moth: moth, flywheel_tortoise: tortoise, mold_toad: toad, kiln_bear: bear,
 bellows_bulldog: bulldog, clinker_dachshund: dachshund, hoist_giraffe: giraffe, coke_ram: ram, rivet_squirrel: squirrel,
 spanner_crow: crow, gauge_owl: owl, smelter_mole: mole, pipe_serpent: serpent, billet_rhino: rhino,
 tandem_hauler: hauler, gyro_lantern: gyro, piston_hopper: hopper, auger_buggy: buggy, fan_skiff: skiff, stilt_boiler: stilt
}
for (const p of products) if (p.kart) motions[p.id] = kartMotion(p)
const alias = (id, find) => motions[id].clips.find(find)?.key
export const travel = id => alias(id, c => c.travel || c.key === 'walk')
export const gesture = id => alias(id, c => c.gesture)
export const triggers = id => motions[id].clips.filter(c => c.trigger).map(c => c.key)

const neutral = {position: 0, rotation: 0, scale: 1}
const tidy = values => values.map(n => +n.toFixed(3) || 0)
export function animate({id, bones}) {
 const motion = motions[id]
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', extra}) => {
  const count = Math.round(length / .05), tracks = {}
  for (let i = 0; i <= count; i++) {
   const p = poser(bones)
   motion[key](p, i / count)
   for (const [bone, channels] of Object.entries(p.pose)) for (const [channel, value] of Object.entries(channels)) {
    ((tracks[bone] ??= {})[channel] ??= {})[(i * .05).toFixed(2)] = tidy(value)
   }
  }
  for (const [bone, channels] of Object.entries(tracks)) {
   for (const [channel, track] of Object.entries(channels)) {
    if (Object.values(track).every(v => v.every(n => n === neutral[channel]))) delete channels[channel]
   }
   if (!Object.keys(channels).length) delete tracks[bone]
  }
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...extra, bones: tracks}]
 }))
}
