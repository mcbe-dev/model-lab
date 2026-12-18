import {sides} from './kit.mjs'

const {sin, cos, PI, max, min} = Math
const wave = (u, delay = 0, cycles = 1) => sin(2 * PI * (cycles * u - delay))
const lift = (u, delay = 0, cycles = 1) => max(0, cos(2 * PI * (cycles * u - delay)))
const breath = u => (1 - cos(2 * PI * u)) / 2
const smooth = t => {
 const v = max(0, min(1, t))
 return v * v * (3 - 2 * v)
}
const hold = (u, rise, peak, fall, end) => smooth((u - rise) / (peak - rise)) * (1 - smooth((u - fall) / (end - fall)))
const strike = (u, at, width) => max(0, 1 - Math.abs(u - at) / width) ** 2
const range = n => Array.from({length: n}, (_, i) => i)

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
  }
 }
}
const hit = (length = .4) => ({key: 'hit', length, loop: false})
const death = length => ({key: 'death', length, loop: 'hold_on_last_frame'})
const quad = sides.flatMap(s => [['front', 1], ['rear', -1]].map(([name, e]) => ({bone: 'leg_' + name + '_' + s, s, e, delay: s * e > 0 ? 0 : .5})))
function trot(p, u, swing, rise) {
 for (const {bone, delay} of quad) {
  p.turn(bone, swing * wave(u, delay))
  p.move(bone, 0, rise * lift(u, delay))
 }
}

const tailBones = ['tail_0', 'tail_1', 'tail_2', 'fluke'], lampRows = ['bow', 'stern']
const whale = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 2, loop: true, travel: true},
  {key: 'bellow', length: 3.2, gesture: true}, {key: 'ram', length: 2.2, trigger: true}, {key: 'slap', length: 2.2, trigger: true},
  hit(), death(3.2)
 ],
 props(p, turns) {
  for (const s of sides) p.turn('prop_' + s, 0, 0, s * 360 * turns)
 },
 tail(p, u, pitch, yaw = 0) {
  tailBones.forEach((name, i) => {
   const k = [.35, .7, 1, 1.5][i]
   p.turn(name, pitch * k * wave(u, .1 + i * .11), yaw * k * wave(u, i * .1))
  })
 },
 lamps(p, angle) {
  for (const s of sides) lampRows.forEach((name, i) => p.turn('lamp_' + name + '_' + s, ...angle(i)))
 },
 hang(p, u, pitch, roll) {
  p.turn('gondola', pitch * wave(u, .22), 0, roll * wave(u, .3))
  whale.lamps(p, i => [2 * pitch * wave(u, .3 + i * .1), 0, 2 * roll * wave(u, .36 + i * .1)])
 },
 idle(p, u) {
  p.move('heart', 0, 2 * wave(u))
  p.turn('heart', wave(u, .2), 0, 1.2 * wave(u, .1))
  p.turn('head', 1.5 * wave(u, .12))
  whale.props(p, 2 * u)
  whale.tail(p, u, 4, 2)
  whale.hang(p, u, 1.5, 1.2)
  for (const s of sides) p.turn('fin_' + s, 0, 0, s * 8 * wave(u, .15))
 },
 fly(p, u) {
  p.move('heart', 0, 2 * wave(u, .1))
  p.turn('heart', 2 * wave(u, .3))
  p.turn('head', -2 * wave(u, .35))
  whale.props(p, 3 * u)
  whale.tail(p, u, 8)
  whale.hang(p, u, 2, .6)
  for (const s of sides) p.turn('fin_' + s, 0, 0, s * (3 + 13 * wave(u, .15)))
 },
 bellow(p, u) {
  const k = hold(u, .06, .34, .7, .97), song = hold(u, .26, .4, .66, .82)
  p.move('heart', 0, 3 * k)
  p.turn('heart', 5 * k)
  p.turn('head', 4 * k)
  p.turn('jaw', -17 * song + .8 * song * wave(u, 0, 12))
  p.turn('gondola', -5 * k)
  whale.props(p, 2 * u)
  whale.lamps(p, () => [-7 * k])
  for (const name of tailBones) p.turn(name, -4 * k)
  for (const s of sides) p.turn('fin_' + s, 0, 0, s * 18 * k)
 },
 ram(p, u) {
  const wind = hold(u, 0, .34, .42, .54), rush = hold(u, .44, .58, .68, 1)
  p.move('heart', 0, 5 * wind - 3 * rush, 14 * wind - 34 * rush)
  p.turn('heart', 7 * wind - 6 * rush)
  p.turn('head', -3 * wind)
  p.turn('gondola', -4 * wind + 5 * rush)
  whale.props(p, 8 * smooth(u))
  whale.lamps(p, () => [-12 * wind + 18 * rush])
  tailBones.forEach((name, i) => p.turn(name, (2 + i) * (wind - rush)))
  for (const s of sides) p.turn('fin_' + s, 0, -s * 8 * rush, s * 16 * wind)
 },
 slap(p, u) {
  const raise = hold(u, 0, .4, .48, .6), slam = hold(u, .5, .6, .68, 1)
  p.move('heart', 0, 2 * raise + 3 * slam)
  p.turn('heart', -7 * raise + 5 * slam)
  p.turn('head', 3 * raise - 2 * slam)
  p.turn('gondola', 4 * raise - 3 * slam)
  whale.props(p, 2 * u)
  whale.lamps(p, () => [8 * raise - 6 * slam])
  tailBones.forEach((name, i) => p.turn(name, [-4, -8, -10, -14][i] * raise + [4, 8, 10, 16][i] * slam))
  for (const s of sides) p.turn('fin_' + s, 0, 0, s * (14 * raise - 6 * slam))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 2 * k, 0, 3 * k)
  p.turn('head', 3 * k, 3 * k)
  p.turn('gondola', -2 * k, 0, -5 * k)
  whale.props(p, u)
  whale.tail(p, u, 4)
 },
 death(p, u) {
  const sink = smooth(u / .62), rest = smooth((u - .4) / .4), lurch = hold(u, .05, .3, .4, .62)
  p.move('heart', 0, -6 * sink + .7 * strike(u, .68, .07))
  p.turn('heart', -3 * lurch)
  p.turn('gondola', 3 * lurch)
  p.turn('head', -3 * rest, 2 * rest)
  whale.props(p, 2.2 * (1 - (1 - min(1, u / .75)) ** 2))
  whale.lamps(p, i => [(6 - 3 * i) * wave(u, 0, 2) * (1 - u)])
  tailBones.forEach((name, i) => p.turn(name, [5, 8, 10, 12][i] * rest))
  for (const s of sides) p.turn('fin_' + s, 0, 0, -s * 14 * rest)
 }
}

const stork = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'clatter', length: 2.8, gesture: true, step: .05}, hit(), death(2.2)
 ],
 scarf(p, u, amount, raise = 0) {
  p.turn('scarf_0', -raise + amount * .4 * wave(u, .1), amount * wave(u))
  p.turn('scarf_1', -raise * .4, amount * 1.8 * wave(u, .2))
 },
 idle(p, u) {
  p.turn('neck', 1.5 * wave(u))
  p.turn('head', 2 * wave(u, .15), 12 * wave(u, .2))
  p.turn('bag', 2 * wave(u, .2))
  for (const s of sides) p.turn('wing_' + s, 0, 0, s * 2 * breath(u))
  stork.scarf(p, u, 6)
 },
 walk(p, u) {
  p.move('heart', 0, .7 * breath(2 * u) - .35)
  p.turn('neck', -4 * wave(u, .1, 2))
  p.turn('head', 5 * wave(u, .1, 2))
  p.turn('bag', 6 * wave(u, .1))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   const thigh = 22 * wave(u, delay) + 12 * lift(u, delay), shin = -34 * lift(u, delay)
   p.turn('leg_' + s, thigh)
   p.turn('shin_' + s, shin)
   p.turn('foot_' + s, -thigh - shin)
   p.move('leg_' + s, 0, .6 + 1.2 * lift(u, delay))
   p.turn('wing_' + s, 0, 0, s * 3 * breath(2 * u))
  }
  stork.scarf(p, u, 9, 8)
 },
 clatter(p, u) {
  const k = hold(u, .04, .28, .72, .96), clap = hold(u, .24, .3, .68, .74)
  p.turn('neck', 16 * k)
  p.turn('head', 34 * k)
  p.turn('bill', -9 * clap * (1 - cos(2 * PI * 14 * u)))
  for (const s of sides) p.turn('wing_' + s, 0, 0, s * (34 * k + 5 * clap * wave(u, 0, 7)))
  stork.scarf(p, u, 7, 24 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 10 * k)
  p.turn('head', -9 * k)
  p.turn('bill', -14 * k)
  p.turn('scarf_0', -20 * k)
  for (const s of sides) p.turn('wing_' + s, 0, 0, s * 24 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -5 * fold + 4.5 * fold * (1 - fold))
  for (const s of sides) {
   p.turn('leg_' + s, -44 * fold)
   p.turn('shin_' + s, 76 * fold)
   p.turn('foot_' + s, -32 * fold)
   p.turn('wing_' + s, 0, 0, s * 18 * rest)
  }
  p.move('neck', 0, .5 * rest, -3 * rest)
  p.turn('neck', -44 * rest)
  p.turn('head', 14 * rest, 10 * rest)
  p.turn('bill', -8 * rest)
  p.turn('scarf_0', 2 * rest)
  p.turn('scarf_1', 24 * rest)
 }
}

const ram = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'crackle', length: 2.4, gesture: true, step: .05}, {key: 'charge', length: 1.8, trigger: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('fleece', 0, .5 * wave(u))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2))
  p.turn('tail', 0, 14 * wave(u, 0, 3))
 },
 walk(p, u) {
  p.move('heart', 0, .8 + .5 * breath(2 * u))
  trot(p, u, 14, 1)
  p.move('fleece', 0, .6 * wave(u, .2, 2))
  p.turn('head', 2.5 * wave(u, .1, 2))
  p.turn('tail', 0, 12 * wave(u))
 },
 crackle(p, u) {
  const k = hold(u, .05, .25, .72, .96), shake = hold(u, .22, .34, .6, .76)
  p.turn('heart', 0, 0, 2 * shake * wave(u, 0, 12))
  for (const {bone} of quad) p.turn(bone, 0, 0, -2 * shake * wave(u, 0, 12))
  p.turn('fleece', 0, 0, 4 * shake * wave(u, .1, 12))
  p.move('fleece', 0, 1.2 * k)
  p.turn('head', 8 * k, 0, 4 * shake * wave(u, .2, 12))
  p.turn('tail', 0, 20 * shake * wave(u, 0, 12))
 },
 charge(p, u) {
  const wind = hold(u, 0, .32, .42, .52), rush = hold(u, .44, .56, .66, 1)
  p.move('heart', 0, 1.2 * (wind + rush), 5 * wind - 16 * rush)
  p.move('head', 0, 0, -1.5 * (wind + rush))
  p.turn('head', -13 * wind - 10 * rush)
  for (const {bone, e} of quad) p.turn(bone, -10 * wind + e * 14 * rush)
  p.turn('tail', -12 * rush)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('fleece', 0, k)
  p.move('head', 0, 0, -1.5 * k)
  p.turn('head', 3 * k, 5 * k)
  p.turn('heart', 0, 0, 2 * k)
 },
 death(p, u) {
  const tip = smooth((u - .08) / .5) ** 1.5, rest = smooth((u - .45) / .4)
  p.move('heart', 16 * tip, 8 * sin(PI * tip) - 2 * tip + strike(u, .64, .07))
  p.turn('heart', 0, 0, -82 * tip)
  p.move('head', 0, 0, -1.5 * rest)
  p.turn('head', -7 * rest, 0, 8 * tip)
  for (const {bone, e} of quad) p.turn(bone, e * (14 * hold(u, .05, .2, .3, .5) + 8 * rest))
  p.turn('tail', -12 * rest)
 }
}

const corgi = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, step: .05}, {key: 'run', length: .6, loop: true, travel: true},
  {key: 'play', length: 2.4, gesture: true, step: .05}, hit(), death(1.8)
 ],
 ears(p, pitch, roll) {
  for (const s of sides) p.turn('ear_' + s, pitch, 0, -s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 4))
  for (const {bone} of quad) p.move(bone, 0, -.25 * wave(u, 0, 4))
  p.turn('head', 1.5 * wave(u, .1), 5 * wave(u, .2), 4 * wave(u, .3))
  p.turn('jaw', -4 - 3 * wave(u, 0, 4))
  p.turn('tongue', 4 * wave(u, .1, 4))
  corgi.ears(p, 4 * strike(u, .3, .06) - 5 * strike(u, .72, .06), 5 * strike(u, .7, .06))
  p.turn('tail', 0, 26 * wave(u, 0, 6))
  p.turn('scarf', 3 * wave(u, .2))
 },
 run(p, u) {
  p.move('heart', 0, 1 + 2 * lift(u, .25))
  p.turn('heart', 5 * wave(u, .1))
  for (const {bone, e} of quad) {
   p.turn(bone, 26 * wave(u, e > 0 ? .05 : .5))
   p.move(bone, 0, .6)
  }
  p.turn('head', -5 * wave(u, .15))
  p.turn('jaw', -8)
  corgi.ears(p, -10 + 10 * wave(u, .3), 0)
  p.turn('tongue', 12 * wave(u, .3))
  p.turn('scarf', 10 + 8 * wave(u, .2))
  p.turn('tail', 0, 18 * wave(u))
 },
 play(p, u) {
  const k = hold(u, .04, .2, .72, .94), bark = strike(u, .34, .07) + strike(u, .52, .07)
  p.move('heart', 0, -.4 * k)
  p.turn('heart', -8 * k)
  for (const {bone, e} of quad) {
   p.turn(bone, 8 * k + (e > 0 ? 28 * k : 0))
   p.move(bone, 0, e > 0 ? 1.5 * k : -.8 * k, e > 0 ? -2.8 * k : 0)
  }
  p.turn('head', 16 * k + 7 * bark)
  p.turn('jaw', -5 * k - 16 * bark)
  corgi.ears(p, 7 * k * wave(u, 0, 5), 0)
  p.turn('tail', 0, 34 * k * wave(u, 0, 9))
  p.turn('scarf', 10 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 5 * k, -8 * k)
  corgi.ears(p, -24 * k, 10 * k)
  p.turn('heart', 0, 0, 3 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -4.4 * fall + .6 * strike(u, .56, .08))
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 4 * fall, 4.4 * fall, e > 0 ? -5 * fall : 3 * fall)
   p.turn(bone, 0, -s * 8 * fall)
  }
  p.move('head', 0, 0, -1.6 * rest)
  p.turn('head', -4 * rest, 0, 4 * rest)
  p.turn('jaw', -3 * rest)
  corgi.ears(p, -20 * rest, 16 * rest)
  p.turn('scarf', 46 * fall)
  p.turn('tongue', 10 * rest)
  p.turn('tail', -24 * rest)
 }
}

const strider = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'deliver', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .5 * wave(u))
  p.turn('heart', 0, 3 * wave(u, .2))
  for (const {bone} of quad) {
   p.move(bone, 0, -.5 * wave(u))
   p.turn(bone, 0, -3 * wave(u, .2))
  }
  p.turn('flag', 5 * strike(u, .3, .05) - 5 * strike(u, .36, .05))
 },
 walk(p, u) {
  p.move('heart', 0, .9 + .7 * breath(2 * u))
  p.turn('heart', 0, 0, 3 * wave(u, .2))
  trot(p, u, 20, 1.6)
  p.turn('door', -3 * breath(2 * u))
  p.turn('flag', 6 * wave(u, .1, 2))
 },
 deliver(p, u) {
  const open = hold(u, .08, .24, .78, .92), show = hold(u, .28, .46, .62, .76)
  p.turn('flag', 88 * hold(u, .02, .14, .84, .97))
  p.turn('door', -94 * open)
  p.move('letter', 0, 2.5 * show, -13 * show)
  p.turn('letter', 12 * show + 5 * show * wave(u, 0, 5))
  p.turn('heart', -3 * open)
  for (const {bone} of quad) p.turn(bone, 3 * open)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 3 * k, 0, 3 * k)
  for (const {bone} of quad) p.turn(bone, -3 * k, 0, -3 * k)
  p.turn('door', -18 * k)
  p.turn('flag', 22 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), spread = smooth(u / .3), rest = smooth((u - .35) / .4), bump = strike(u, .52, .08)
  p.move('heart', 0, bump - 12 * fall)
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 6 * spread, 12 * fall - bump, -e * 2 * spread)
   p.turn(bone, 0, -s * e * 22 * fall)
  }
  p.turn('door', -82 * rest)
  p.turn('flag', 38 * rest)
 }
}

const mouse = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, step: .05}, {key: 'scurry', length: .4, loop: true, travel: true},
  {key: 'present', length: 2.4, gesture: true, step: .05}, hit(), death(1.6)
 ],
 tail(p, u, yaw, pitch = 0) {
  for (const i of range(5)) p.turn('tail_' + i, pitch, yaw * wave(u, i * .12))
 },
 ears(p, yaw) {
  for (const s of sides) p.turn('ear_' + s, 0, s * yaw)
 },
 idle(p, u) {
  p.turn('head', 2 * wave(u, 0, 2) + 1.2 * hold(u, .5, .56, .74, .8) * wave(u, 0, 14), 7 * wave(u, .1))
  p.turn('letter', 3 * wave(u, .2, 2))
  mouse.ears(p, 12 * strike(u, .3, .06) + 12 * strike(u, .42, .06))
  mouse.tail(p, u, 9)
 },
 scurry(p, u) {
  p.move('heart', 0, .6 + .5 * breath(2 * u))
  p.turn('heart', 0, 4 * wave(u), 2 * wave(u, .25))
  p.turn('head', 3 * wave(u, .1), -5 * wave(u))
  for (const {bone, delay} of quad) {
   p.turn(bone, 26 * wave(u, delay))
   p.move(bone, 0, .5 + .5 * lift(u, delay))
  }
  mouse.ears(p, -14)
  mouse.tail(p, u, 10, 3)
 },
 present(p, u) {
  const k = hold(u, .05, .28, .72, .95)
  p.turn('heart', 30 * k)
  p.move('heart', 0, 1.4 * k, 2 * k)
  for (const {bone, e} of quad) {
   p.turn(bone, e > 0 ? 16 * k : -30 * k)
   if (e < 0) p.move(bone, 0, .6 * k, -.6 * k)
  }
  p.turn('head', -16 * k, 0, 5 * k * wave(u, 0, 3))
  p.turn('letter', 16 * k + 7 * k * wave(u, 0, 5))
  p.turn('tail_0', -26 * k)
  mouse.ears(p, 8 * k * wave(u, 0, 4))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1.5 * k, k)
  p.turn('head', 8 * k, 8 * k)
  mouse.ears(p, -20 * k)
  mouse.tail(p, u, 12)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -1.9 * fall)
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 2 * fall, 1.9 * fall, -e * 1.5 * fall)
   p.turn(bone, 0, -s * e * 24 * fall)
  }
  p.move('head', 0, -.6 * rest, -.8 * rest)
  p.turn('head', 0, 6 * rest, 4 * rest)
  p.turn('letter', 52 * rest)
  mouse.ears(p, -22 * rest)
  for (const i of [1, 2, 3]) p.turn('tail_' + i, [0, -4, -10, -12][i] * rest)
 }
}

const wren = {
 step: .05,
 clips: [
  {key: 'idle', length: 1.6, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'loop', length: 2, gesture: true}, hit(), death(1.8)
 ],
 beat(p, u, cycles, amount, rest = 0) {
  for (const s of sides) {
   p.turn('wing_' + s, 0, 0, s * (rest + amount * wave(u, 0, cycles)))
   p.turn('tip_' + s, 0, 0, s * amount * .8 * wave(u, .18, cycles))
  }
 },
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, .5, 4))
  p.turn('heart', 10)
  p.turn('head', -10, 8 * wave(u))
  p.turn('tail', -8 + 5 * wave(u, .1, 4))
  wren.beat(p, u, 4, 30)
 },
 fly(p, u) {
  p.move('heart', 0, 1.2 * wave(u, .5, 2))
  p.turn('heart', -5)
  p.turn('head', 5)
  p.turn('tail', 5 * wave(u, .1, 2))
  wren.beat(p, u, 2, 34)
 },
 loop(p, u) {
  const turn = smooth((u - .18) / .64), arc = sin(PI * turn)
  p.move('heart', 0, 20 * arc ** 2, -11 * sin(2 * PI * turn))
  p.turn('heart', 360 * turn)
  p.turn('tail', -12 * arc)
  wren.beat(p, u, 5, 26 * (1 - arc), 10 * arc)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 12 * k, 0, 22 * k)
  p.turn('head', -8 * k)
  wren.beat(p, u, 2, 24)
 },
 death(p, u) {
  const sink = smooth(u / .7)
  p.move('heart', 0, -14 * sink)
  p.turn('heart', 0, 300 * sink)
  p.turn('head', -8 * sink, 12 * sink)
  p.turn('tail', 6 * sink)
  for (const s of sides) {
   p.turn('wing_' + s, 0, 0, s * (12 * wave(u, 0, 4) * (1 - sink) - 28 * sink))
   p.turn('tip_' + s, 0, 0, -s * 12 * sink)
  }
 }
}

const sprite = {
 step: .05,
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'drift', length: 1.2, loop: true, travel: true},
  {key: 'flare', length: 2, gesture: true}, {key: 'zap', length: 1.4, trigger: true}, hit(), death(1.8)
 ],
 motes(p, turn, rise = () => 0) {
  for (const i of range(4)) {
   p.turn('mote_' + i, 0, turn)
   p.move('mote_' + i, 0, rise(i))
  }
 },
 jitter: (u, cycles, i) => wave(u, i * .37, cycles) * wave(u, i * .21, cycles + 3),
 idle(p, u) {
  p.move('heart', 0, 2 + 1.6 * wave(u))
  p.turn('heart', 0, 6 * wave(u, .2), 3 * wave(u, .1))
  for (const s of sides) p.turn('arm_' + s, 0, 0, s * (10 * wave(u, .1) + 4 * sprite.jitter(u, 9, s)))
  p.turn('crest', 0, 0, 6 * wave(u, .2) + 4 * sprite.jitter(u, 11, 2))
  p.turn('foot', 0, 0, -7 * wave(u, .2))
  sprite.motes(p, 360 * u, i => 1.5 * wave(u, i * .25))
 },
 drift(p, u) {
  p.move('heart', 0, 2 + wave(u))
  p.turn('heart', -10, 0, 3 * wave(u))
  for (const s of sides) p.turn('arm_' + s, 0, s * 24, s * 10 * wave(u, .1, 2))
  p.turn('crest', 14 + 4 * wave(u, 0, 2))
  p.turn('foot', -22 + 6 * wave(u, .2, 2))
  sprite.motes(p, 360 * u)
 },
 flare(p, u) {
  const k = hold(u, .08, .36, .64, .94)
  p.move('heart', 0, 2 + 5 * k)
  p.turn('heart', 0, 360 * smooth((u - .2) / .6))
  for (const s of sides) p.turn('arm_' + s, 0, 0, s * (36 * k + 6 * k * sprite.jitter(u, 10, s)))
  p.turn('crest', 0, 0, 9 * k * wave(u, 0, 6))
  p.turn('foot', 0, 0, 9 * k * wave(u, .3, 6))
  sprite.motes(p, 360 * smooth(u), i => 5 * k * (i % 2 ? 1 : -.4))
 },
 zap(p, u) {
  const wind = hold(u, 0, .4, .48, .58), push = hold(u, .5, .6, .7, 1)
  p.move('heart', 0, 2 + 3 * wind, 5 * wind - 9 * push)
  p.turn('heart', 14 * wind - 12 * push)
  for (const s of sides) p.turn('arm_' + s, 0, -s * 22 * wind + s * 58 * push, s * 20 * wind)
  p.turn('crest', 12 * wind - 16 * push)
  p.turn('foot', -14 * wind - 12 * push)
  sprite.motes(p, 360 * smooth(u))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 2)
  p.turn('heart', 10 * k, 0, 10 * k)
  for (const s of sides) p.turn('arm_' + s, 0, 0, -s * 18 * k)
  p.turn('crest', 10 * k)
 },
 death(p, u) {
  const sink = smooth(u / .7), rest = smooth((u - .2) / .6)
  p.move('heart', 0, 2 - 14.5 * sink)
  p.turn('heart', -8 * rest, 0, 6 * rest)
  p.turn('foot', -84 * smooth(u / .6))
  p.turn('crest', 0, 0, -38 * rest)
  for (const s of sides) p.turn('arm_' + s, 0, 0, -s * 24 * rest)
  for (const i of range(4)) p.move('mote_' + i, 0, [-13, 3, 2, -16][i] * rest)
 }
}

export const motions = {
 dirigible_whale: whale, courier_stork: stork, thunder_ram: ram, copilot_corgi: corgi,
 postbox_strider: strider, parcel_mouse: mouse, letter_wren: wren, spark_sprite: sprite
}
const alias = (id, find) => motions[id].clips.find(find)?.key
export const travel = id => alias(id, c => c.travel || c.key === 'walk')
export const gesture = id => alias(id, c => c.gesture)
export const triggers = id => motions[id].clips.filter(c => c.trigger).map(c => c.key)

const tidy = values => values.map(n => +n.toFixed(3) || 0)
export function animate(id) {
 const motion = motions[id]
 return Object.fromEntries(motion.clips.map(({key, length, loop = false, step = motion.step ?? (length <= 1 ? .05 : .1)}) => {
  const count = Math.round(length / step)
  const bones = {}
  for (let i = 0; i <= count; i++) {
   const p = poser()
   motion[key](p, i / count)
   for (const [bone, channels] of Object.entries(p.pose)) for (const [channel, value] of Object.entries(channels)) {
    ((bones[bone] ??= {})[channel] ??= {})[(i * step).toFixed(2)] = tidy(value)
   }
  }
  for (const [bone, channels] of Object.entries(bones)) {
   for (const [channel, track] of Object.entries(channels)) {
    if (Object.values(track).every(v => v.every(n => n === 0))) delete channels[channel]
   }
   if (!Object.keys(channels).length) delete bones[bone]
  }
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, bones}]
 }))
}
