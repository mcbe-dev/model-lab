import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'
import {products} from './models.mjs'
import {vertices, bounds} from './rig.mjs'
import {separateFaces} from '../_build/depth.mjs'
import {kartIds, kartClips, kartTriggers} from './karts.mjs'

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
// Eases between [u, value] knots, e.g. a root height that keeps a falling body on the floor.
const knots = (u, list) => {
 const next = list.findIndex(([at]) => at > u)
 if (next < 0) return list.at(-1)[1]
 if (!next) return list[0][1]
 const [[u0, a], [u1, b]] = [list[next - 1], list[next]]
 return a + (b - a) * smooth((u - u0) / (u1 - u0))
}

// Bones as exported, with the face separation inflation that lowers boxes slightly.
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
 const channel = (name, key) => ((pose[name] ??= {})[key] ??= [0, 0, 0])
 return {
  pose,
  // Lowers or raises the root so the lowest matching box touches the floor.
  land(weight = 1, pattern = /./) {
   const bones = solid(id)
   const full = Object.fromEntries(bones.map(({name}) => [name, {position: [...(pose[name]?.position ?? [0, 0, 0])], rotation: [...(pose[name]?.rotation ?? [0, 0, 0])], scale: [1, 1, 1]}]))
   const {low} = bounds(vertices(bones, full, ({name}) => pattern.test(name)))
   channel('heart', 'position')[1] -= low[1] * weight
  },
  turn(name, pitch = 0, yaw = 0, roll = 0) {
   [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
  },
  move(name, x = 0, y = 0, z = 0) {
   [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
  }
 }
}
const hit = (length = .4) => ({key: 'hit', length})
const death = length => ({key: 'death', length})
const quad = sides.flatMap(s => [['front', 1], ['rear', -1]].map(([name, e]) => ({bone: 'leg_' + name + '_' + side(s), s, e, delay: s * e > 0 ? 0 : .5})))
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
  for (const s of sides) p.turn('prop_' + side(s), 0, 0, s * 360 * turns)
 },
 tail(p, u, pitch, yaw = 0) {
  tailBones.forEach((name, i) => {
   const k = [.35, .7, 1, 1.5][i]
   p.turn(name, pitch * k * wave(u, .1 + i * .11), yaw * k * wave(u, i * .1))
  })
 },
 lamps(p, angle) {
  for (const s of sides) lampRows.forEach((name, i) => p.turn('lamp_' + name + '_' + side(s), ...angle(i)))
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
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * 8 * wave(u, .15))
 },
 fly(p, u) {
  p.move('heart', 0, 2 * wave(u, .1))
  p.turn('heart', 2 * wave(u, .3))
  p.turn('head', -2 * wave(u, .35))
  whale.props(p, 3 * u)
  whale.tail(p, u, 8)
  whale.hang(p, u, 2, .6)
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * (3 + 13 * wave(u, .15)))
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
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * 18 * k)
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
  for (const s of sides) p.turn('fin_' + side(s), 0, -s * 8 * rush, s * 16 * wind)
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
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * (14 * raise - 6 * slam))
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
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, -s * 14 * rest)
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
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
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
   p.turn('leg_' + side(s), thigh)
   p.turn('shin_' + side(s), shin)
   p.turn('foot_' + side(s), -thigh - shin)
   p.move('leg_' + side(s), 0, .6 + 1.2 * lift(u, delay))
   p.turn('wing_' + side(s), 0, 0, s * 3 * breath(2 * u))
  }
  stork.scarf(p, u, 9, 8)
 },
 clatter(p, u) {
  const k = hold(u, .04, .28, .72, .96), clap = hold(u, .24, .3, .68, .74)
  p.turn('neck', 16 * k)
  p.turn('head', 34 * k)
  p.turn('bill', -9 * clap * (1 - cos(2 * PI * 14 * u)))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (34 * k + 5 * clap * wave(u, 0, 7)))
  stork.scarf(p, u, 7, 24 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 10 * k)
  p.turn('head', -9 * k)
  p.turn('bill', -14 * k)
  p.turn('scarf_0', -20 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 24 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -4.55 * fold + 4.5 * fold * (1 - fold))
  for (const s of sides) {
   p.turn('leg_' + side(s), -44 * fold)
   p.turn('shin_' + side(s), 76 * fold)
   p.turn('foot_' + side(s), -32 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 18 * rest)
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
  const floor = [[0, 0], [.12, .2], [.22, 1.2], [.31, 2.9], [.37, 2.2], [.43, -1.2], [.49, -3.2], [.55, -1.7], [.62, -1.2], [1, -1]]
  p.move('heart', 16 * tip, knots(u, floor) + strike(u, .64, .07))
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
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, -s * roll)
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
  p.move('heart', 0, 1 + .8 * lift(u, .25))
  p.turn('heart', 3 * wave(u, .1))
  for (const {bone, e} of quad) {
   const delay = e > 0 ? .05 : .5
   p.turn(bone, 26 * wave(u, delay))
   p.move(bone, 0, .2 + (e > 0 ? 1.1 : 2.4) * lift(u, delay))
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
  for (const s of sides) p.turn('ear_' + side(s), 0, s * yaw)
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
   p.turn('wing_' + side(s), 0, 0, s * (rest + amount * wave(u, 0, cycles)))
   p.turn('tip_' + side(s), 0, 0, s * amount * .8 * wave(u, .18, cycles))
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
   p.turn('wing_' + side(s), 0, 0, s * (12 * wave(u, 0, 4) * (1 - sink) - 28 * sink))
   p.turn('tip_' + side(s), 0, 0, -s * 12 * sink)
  }
 }
}

const ray = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'glide', length: 1.6, loop: true, travel: true},
  {key: 'roll', length: 2.6, gesture: true, step: .05}, {key: 'dive', length: 2, trigger: true}, hit(), death(2.4)
 ],
 flap(p, u, amount, cycles = 1) {
  for (const s of sides) ['wing_', 'mid_', 'tip_'].forEach((name, i) =>
   p.turn(name + side(s), 0, 0, s * amount * [.7, .9, 1.2][i] * wave(u, i * .13, cycles)))
 },
 tail(p, u, pitch, yaw, cycles = 1) {
  for (const i of range(4)) p.turn('tail_' + i, pitch * wave(u, .2 + i * .1, cycles), yaw * wave(u, i * .12, cycles))
  p.turn('lamp', -2.4 * pitch * wave(u, .4, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, 1.8 * wave(u, .3))
  p.turn('heart', 1.5 * wave(u, .4))
  p.turn('head', 2 * wave(u, .1))
  ray.flap(p, u, 14)
  ray.tail(p, u, 5, 6)
  for (const s of sides) p.turn('horn_' + side(s), 8 * wave(u, .2), s * 5 * wave(u, .1))
 },
 glide(p, u) {
  p.move('heart', 0, 2 * wave(u, .3))
  p.turn('heart', -4 + 2 * wave(u, .4))
  p.turn('head', 4)
  ray.flap(p, u, 22)
  ray.tail(p, u, 8, 0)
 },
 roll(p, u) {
  const turn = smooth((u - .24) / .5), tuck = hold(u, .06, .3, .7, .94)
  p.move('heart', 0, 30 * tuck)
  p.turn('heart', 0, 0, 360 * turn)
  for (const s of sides) ['wing_', 'mid_', 'tip_'].forEach((name, i) => p.turn(name + side(s), 0, 0, s * [12, 22, 28][i] * tuck))
  for (const i of range(4)) p.turn('tail_' + i, 0, 9 * tuck * wave(u, i * .1, 2))
 },
 dive(p, u) {
  const wind = hold(u, 0, .34, .42, .56), rush = hold(u, .44, .58, .66, 1)
  p.move('heart', 0, 8 * wind - 5 * rush, 10 * wind - 22 * rush)
  p.turn('heart', 16 * wind - 12 * rush)
  p.turn('head', -6 * wind + 6 * rush)
  for (const s of sides) {
   ['wing_', 'mid_', 'tip_'].forEach((name, i) => p.turn(name + side(s), 0, 0, s * ([16, 14, 14][i] * wind - [4, 5, 6][i] * rush)))
   p.turn('horn_' + side(s), 14 * wind - 10 * rush)
  }
  for (const i of range(4)) p.turn('tail_' + i, 6 * rush - 5 * wind)
  p.turn('lamp', 18 * rush - 10 * wind)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 5 * k, 0, 10 * k)
  p.turn('head', 5 * k, 6 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 12 * k)
  ray.tail(p, u, 4, 6)
 },
 death(p, u) {
  const sink = smooth(u / .6), rest = smooth((u - .35) / .45), flail = wave(u, 0, 4) * (1 - sink)
  p.move('heart', 0, -17.4 * sink + .6 * strike(u, .64, .07))
  p.turn('heart', 0, 0, 8 * hold(u, .05, .25, .35, .6))
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (10 * flail - 8 * rest))
   p.turn('mid_' + side(s), 0, 0, s * (12 * flail - 14 * rest))
   p.turn('tip_' + side(s), 0, 0, s * (14 * flail - 14 * rest))
   p.turn('horn_' + side(s), -8 * rest)
  }
  p.turn('tail_0', 6 * sink, 4 * rest)
  p.turn('tail_1', 4 * sink, 8 * rest)
  p.turn('tail_2', -4 * sink, 10 * rest)
  p.turn('tail_3', -6 * sink, 10 * rest)
  p.turn('lamp', 0, 0, 84 * smooth(u / .4))
 }
}

const arms = range(8).map(i => {
 const a = (22.5 + 45 * i) * PI / 180
 return {i, x: -sin(a), z: -cos(a)}
})
const octopus = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'float', length: 1.6, loop: true, travel: true},
  {key: 'sort', length: 3.2, gesture: true}, {key: 'whirl', length: 2, trigger: true, step: .05}, hit(), death(2.4)
 ],
 spread(p, part, {i, x, z}, angle) {
  p.turn(part + '_' + i, -z * angle, 0, x * angle)
 },
 ripple(p, u, base, amount) {
  for (const arm of arms) ['arm', 'bend', 'curl'].forEach((part, k) =>
   octopus.spread(p, part, arm, base[k] + amount[k] * wave(u, arm.i * .25 + k * .14)))
 },
 idle(p, u) {
  p.move('heart', 0, 3 + 1.8 * wave(u))
  p.turn('heart', 0, 0, 1.5 * wave(u, .2))
  p.turn('balloon', 1.2 * wave(u, .3), 0, 1.6 * wave(u, .4))
  octopus.ripple(p, u, [4, 4, 0], [5, 8, 10])
 },
 float(p, u) {
  const push = breath(u)
  p.move('heart', 0, 3 + 3 * wave(u, .35))
  p.turn('heart', -8)
  p.turn('balloon', -2 + 2 * wave(u, .3))
  for (const arm of arms) {
   octopus.spread(p, 'arm', arm, 24 * push)
   octopus.spread(p, 'bend', arm, 16 * breath(u - .12))
   octopus.spread(p, 'curl', arm, -12 + 24 * breath(u - .2))
  }
 },
 sort(p, u) {
  const k = hold(u, .04, .2, .8, .96)
  p.move('heart', 0, 3 + 2 * k)
  p.turn('heart', 0, 10 * k * wave(u, 0, 2))
  p.turn('balloon', 0, 0, 2 * k * wave(u, .1, 2))
  for (const arm of arms) {
   const held = [0, 2, 5, 6].includes(arm.i), reach = arm.i ? 44 : 26
   octopus.spread(p, 'arm', arm, 4 + k * (held ? reach + 12 * wave(u, arm.i * .25, 4) : 14 + 5 * wave(u, arm.i * .25, 2)))
   octopus.spread(p, 'bend', arm, 4 + k * (held ? 34 + 14 * wave(u, arm.i * .25 + .15, 4) : 8))
   octopus.spread(p, 'curl', arm, k * (held ? -30 : 10))
  }
 },
 whirl(p, u) {
  const k = hold(u, .1, .36, .66, .94), wind = hold(u, 0, .14, .18, .34)
  p.move('heart', 0, 3 - 2 * wind + 5 * k)
  p.turn('heart', 0, 1080 * smooth((u - .14) / .76) - 24 * wind)
  for (const arm of arms) {
   octopus.spread(p, 'arm', arm, 4 + 40 * k)
   octopus.spread(p, 'bend', arm, 4 + 16 * k)
   octopus.spread(p, 'curl', arm, 8 * k)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 3)
  p.turn('heart', 6 * k, 0, 7 * k)
  p.turn('balloon', 5 * k, 0, -4 * k)
  octopus.ripple(p, u, [4, 4, 0], [6, 9, 9])
 },
 death(p, u) {
  const sink = smooth(u / .65), rest = smooth((u - .4) / .4)
  p.move('heart', 0, 3 * (1 - sink) - 13.25 * sink)
  p.turn('heart', -3 * rest, 0, 4 * wave(u, 0, 2) * (1 - sink))
  p.turn('balloon', 3 * rest, 0, -5 * rest)
  for (const arm of arms) {
   octopus.spread(p, 'arm', arm, 4 + 34 * sink)
   octopus.spread(p, 'bend', arm, 4 + 22 * sink)
   octopus.spread(p, 'curl', arm, 6 * rest)
  }
 }
}

const tortoise = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 2, loop: true},
  {key: 'beacon', length: 3.2, gesture: true, step: .05}, {key: 'stomp', length: 2.2, trigger: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .4 * wave(u))
  for (const {bone} of quad) p.move(bone, 0, -.4 * wave(u))
  p.turn('lamp', 0, 360 * u)
  p.turn('neck', 2 * wave(u, .1))
  p.turn('head', 2 * wave(u, .2), 10 * wave(u, .1))
  p.turn('bell', 5 * wave(u, .3, 2))
  p.turn('tail', 0, 14 * wave(u, 0, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .5 * lift(u, .25, 2))
  p.turn('heart', 0, 0, 1.6 * wave(u, .1))
  p.turn('tower', 0, 0, -1 * wave(u, .2))
  p.turn('lamp', 0, 360 * u)
  trot(p, u, 9, 1.4)
  p.turn('neck', 3 * wave(u, .1, 2))
  p.turn('head', -3 * wave(u, .15, 2))
  p.turn('bell', 12 * wave(u, .3, 2))
  p.turn('tail', 0, 12 * wave(u))
 },
 beacon(p, u) {
  const k = hold(u, .06, .28, .76, .96)
  p.turn('lamp', 0, 1080 * smooth(u))
  p.move('heart', 0, 1.2 * k)
  for (const {bone} of quad) p.move(bone, 0, -1.2 * k)
  p.turn('neck', 12 * k)
  p.turn('head', 8 * k, 12 * k * wave(u, 0, 2))
  p.turn('bell', 16 * k * wave(u, 0, 6))
  p.turn('tail', 14 * k)
 },
 stomp(p, u) {
  const rear = hold(u, .04, .38, .46, .56), slam = strike(u, .58, .12)
  p.move('heart', 0, 4.4 * rear - .8 * slam)
  p.turn('heart', 15 * rear)
  p.turn('tower', -5 * rear - 3 * slam)
  p.turn('lamp', 0, 360 * smooth(u))
  for (const {bone, e} of quad) {
   p.turn(bone, e > 0 ? 8 * rear : -15 * rear)
   p.move(bone, 0, e > 0 ? .8 * slam : -.8 * rear + .8 * slam)
  }
  p.turn('neck', -4 * rear - 5 * slam)
  p.turn('head', 6 * rear - 5 * slam)
  p.turn('bell', -10 * rear + 22 * slam)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('neck', 0, -.4 * k, k)
  p.turn('head', -6 * k, 6 * k)
  p.turn('tower', 2 * k, 0, 3 * k)
  p.turn('lamp', 0, 360 * u)
  p.turn('bell', 14 * wave(u))
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -3 * fall + 1.4 * sin(PI * fall) + .5 * strike(u, .55, .07))
  for (const {bone, s} of quad) {
   p.move(bone, s * 3 * fall, -1.4 * fall)
   p.turn(bone, 0, 0, s * 74 * fall)
  }
  p.turn('tower', 3 * rest, 0, 5 * rest)
  p.turn('lamp', 0, 300 * (1 - (1 - min(1, u / .8)) ** 2))
  p.turn('neck', -7 * rest)
  p.turn('head', 3 * rest, 6 * rest, 4 * rest)
  p.turn('bell', 60 * smooth(u / .45))
  p.turn('tail', -14 * rest)
 }
}

const legs = sides.flatMap(s => range(3).map(i => ({bone: 'leg_' + i + '_' + side(s), s, i, delay: (i + (s > 0)) % 2 ? .5 : 0})))
const beetle = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'scuttle', length: .8, loop: true, travel: true},
  {key: 'overcharge', length: 3, gesture: true, step: .05}, {key: 'gore', length: 1.8, trigger: true}, hit(), death(2.4)
 ],
 feelers(p, pitch, yaw = 0) {
  for (const s of sides) p.turn('feeler_' + side(s), pitch, s * yaw)
 },
 open(p, k) {
  for (const s of sides) {
   p.move('shell_' + side(s), 0, 0, 2.4 * min(1, 2 * k))
   p.turn('shell_' + side(s), -19 * k, s * 32 * k, s * 22 * k)
  }
 },
 plant(p, y) {
  p.move('heart', 0, y)
  for (const {bone} of legs) p.move(bone, 0, -y)
 },
 idle(p, u) {
  beetle.plant(p, .5 * wave(u))
  p.turn('key', 0, 0, 360 * u)
  p.turn('head', 2 * wave(u, .1), 4 * wave(u, .2))
  beetle.feelers(p, 8 * wave(u, .1, 2), 8 * wave(u))
  for (const s of sides) p.turn('jaw_' + side(s), 0, s * 6 * wave(u, .3, 2))
 },
 scuttle(p, u) {
  p.move('heart', 0, .6 + .5 * wave(u, 0, 2))
  p.turn('heart', 0, 0, 1.5 * wave(u))
  p.turn('key', 0, 0, 360 * u)
  for (const {bone, s, delay} of legs) {
   p.turn(bone, 0, s * 15 * wave(u, delay), s * 12 * lift(u, delay))
   p.move(bone, 0, -.5 + .6 * lift(u, delay))
  }
  p.turn('head', 2 * wave(u, .1, 2))
  beetle.feelers(p, 8 * wave(u, .2, 2))
 },
 overcharge(p, u) {
  const k = hold(u, .06, .26, .76, .94), buzz = hold(u, .24, .32, .7, .78)
  beetle.plant(p, 1.6 * k + .25 * buzz * wave(u, 0, 15))
  beetle.open(p, k)
  p.turn('key', 0, 0, 1440 * smooth(u))
  for (const s of sides) {
   const spread = hold(u, .14, .32, .66, .84)
   p.turn('wing_' + side(s), -9 * spread, s * 26 * spread, s * (9 * spread + 9 * buzz * wave(u, 0, 15)))
   p.turn('jaw_' + side(s), 0, -s * 14 * k)
  }
  p.turn('head', 7 * k)
  beetle.feelers(p, 12 * k + 4 * buzz * wave(u, 0, 10), -14 * k)
 },
 gore(p, u) {
  const wind = hold(u, 0, .32, .4, .52), toss = hold(u, .44, .58, .68, 1)
  p.move('heart', 0, -.6 * wind + 1.6 * toss, 4 * wind - 6 * toss)
  p.turn('heart', -2 * wind + 5 * toss)
  p.turn('head', -8 * wind + 9 * toss)
  p.turn('key', 0, 0, 720 * smooth(u))
  for (const {bone, s, i} of legs) {
   p.move(bone, s * 1.6 * toss, .6 * wind - 1.6 * toss - [.6, 0, -.8][i] * toss, -4 * wind + 6 * toss)
   p.turn(bone, 2 * wind - 4 * toss, 0, s * 4 * toss)
  }
  beetle.feelers(p, -10 * wind + 14 * toss)
  for (const s of sides) p.turn('jaw_' + side(s), 0, -s * 16 * wind)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, .6 * k, 1.4 * k)
  for (const {bone} of legs) p.move(bone, 0, -.6 * k, -1.4 * k)
  p.turn('head', -6 * k, 7 * k)
  beetle.open(p, .24 * k)
  beetle.feelers(p, 18 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -3.97 * fall + .4 * strike(u, .5, .07))
  for (const {bone, s} of legs) {
   p.move(bone, s * 3.4 * fall, 3 * fall)
   p.turn(bone, 0, 0, s * 4 * fall)
  }
  beetle.open(p, .34 * rest)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, s * 12 * rest)
   p.turn('jaw_' + side(s), 0, -s * 10 * rest)
  }
  p.turn('key', 0, 0, 540 * (1 - (1 - min(1, u / .8)) ** 2))
  p.turn('head', 0, 5 * rest, 3 * rest)
  beetle.feelers(p, -16 * rest, 10 * rest)
 }
}

// Pitches the root about its pivot while a contact point [y, z] relative to the pivot stays put.
function rear(p, pitch, [y, z]) {
 const a = pitch * PI / 180, c = cos(a), s = sin(a)
 p.turn('heart', pitch)
 p.move('heart', 0, y - (y * c - z * s), z - (z * c + y * s))
}
function ears(p, pitch, roll) {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
}
// Drops a four-legged body onto the floor while the paws stay down and spread clear of it.
function slump(p, fall, drop, spread, reach = 2) {
 const wide = smooth(fall * 1.8)
 p.move('heart', 0, -drop * fall)
 for (const {bone, s, e} of quad) {
  p.move(bone, s * spread * wide, drop * fall, -e * reach * wide)
  p.turn(bone, 0, -s * e * 14 * wide)
 }
}

const basset = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'waddle', length: .8, loop: true, travel: true},
  {key: 'sniff', length: 3, gesture: true, step: .05}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1) - 4 * hold(u, .5, .56, .78, .86), 5 * wave(u, .2))
  ears(p, 2 * wave(u, .25), 2 + 2 * wave(u, .3))
  p.turn('tail', 0, 22 * hold(u, .1, .14, .3, .36) * wave(u, 0, 16))
  p.turn('bags', 0, 0, 1.5 * wave(u, .3, 2))
 },
 waddle(p, u) {
  p.move('heart', 0, .3 * lift(u, .25, 2))
  p.turn('heart', 0, 0, 2.5 * wave(u))
  trot(p, u, 22, 1.2)
  p.turn('head', -2 * wave(u, .1, 2), 4 * wave(u))
  ears(p, -4 + 3 * wave(u, .2, 2), 5 + 4 * wave(u, .3))
  p.turn('bags', 0, 0, -4 * wave(u, .15))
  p.turn('tail', 0, 14 * wave(u))
 },
 sniff(p, u) {
  const k = hold(u, .05, .22, .74, .92), puff = strike(u, .32, .04) + strike(u, .4, .04) + strike(u, .48, .04) + strike(u, .6, .04)
  p.turn('heart', -3 * k)
  p.turn('head', -26 * k + 3 * puff, 12 * k * wave(u, .15, 2))
  ears(p, 8 * k, 6 * k)
  p.turn('tail', 10 * k, 28 * k * wave(u, 0, 9))
  p.turn('bags', 0, 0, 3 * k * wave(u, .1, 3))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -7 * k)
  ears(p, -10 * k, 12 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('tail', -12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 5, 4.5)
  p.turn('bags', 0, 0, 6 * rest)
  p.move('head', 0, -.6 * rest, -.6 * rest)
  p.turn('head', -6 * rest, 8 * rest, 5 * rest)
  ears(p, 0, 26 * rest)
  p.turn('tail', -18 * rest)
 }
}

const samoyed = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'run', length: .6, loop: true, travel: true},
  {key: 'shake', length: 2.4, gesture: true, step: .05}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 4))
  for (const {bone} of quad) p.move(bone, 0, -.25 * wave(u, 0, 4))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2), 5 * hold(u, .55, .62, .78, .86))
  ears(p, 4 * strike(u, .3, .06), -3 * strike(u, .7, .05))
  p.turn('tail', 0, 10 * wave(u, 0, 2))
  p.turn('scarf', 2 * wave(u, .2), 0, 3 * wave(u, .3))
 },
 run(p, u) {
  p.move('heart', 0, 1 + .8 * lift(u, .25))
  p.turn('heart', 3 * wave(u, .1))
  for (const {bone, e} of quad) {
   const delay = e > 0 ? .05 : .5
   p.turn(bone, 26 * wave(u, delay))
   p.move(bone, 0, .2 + (e > 0 ? 1.2 : 1.4) * lift(u, delay))
  }
  p.turn('head', -5 * wave(u, .15))
  ears(p, -14 + 6 * wave(u, .3), 0)
  p.turn('scarf', 14 + 8 * wave(u, .2))
  p.turn('tail', 0, 14 * wave(u))
 },
 shake(p, u) {
  const k = hold(u, .12, .22, .66, .8), settle = strike(u, .86, .08)
  p.move('heart', 0, 1.2 * k)
  for (const {bone} of quad) p.move(bone, 0, -1.2 * k)
  p.turn('heart', 0, 0, 9 * k * wave(u, 0, 11))
  p.turn('head', 3 * settle, 0, -13 * k * wave(u, .06, 11))
  ears(p, 10 * k * wave(u, .1, 11), 6 * k)
  p.turn('tail', 0, 22 * k * wave(u, .12, 11))
  p.turn('scarf', 4 * k, 0, 7 * k * wave(u, .15, 11))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 6 * k, 8 * k)
  ears(p, -22 * k, 6 * k)
  p.turn('heart', 0, 0, -3 * k)
  p.turn('scarf', 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 7, 7, 1)
  p.move('head', 0, -1 * rest, -.8 * rest)
  p.turn('head', -8 * rest, -6 * rest, -6 * rest)
  ears(p, -18 * rest, 12 * rest)
  p.turn('scarf', 40 * fall)
  p.turn('tail', -20 * rest)
 }
}

const pigeon = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, step: .05}, {key: 'walk', length: .6, loop: true, travel: true},
  {key: 'coo', length: 2.4, gesture: true, step: .05}, hit(), death(1.6)
 ],
 wings(p, roll, pitch = 0) {
  for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const s of sides) p.move('leg_' + side(s), 0, -.15 * wave(u, 0, 2))
  const glance = smooth((u - .15) / .04) - smooth((u - .45) / .04), back = smooth((u - .55) / .04) - smooth((u - .8) / .04)
  p.turn('head', 3 * strike(u, .5, .05), 28 * glance - 22 * back)
  p.turn('tail', 3 * wave(u, .2))
  pigeon.wings(p, 1.5 * wave(u, .1))
 },
 walk(p, u) {
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 28 * wave(u, delay))
   p.move('leg_' + side(s), 0, 1.2 * lift(u, delay))
  }
  p.move('heart', 0, .3 * lift(u, .25, 2))
  p.turn('heart', 0, 3 * wave(u), 3 * wave(u, .25))
  p.move('head', 0, .3 * wave(u, .35, 2), -1.2 * wave(u, .1, 2))
  p.turn('tail', 4 * wave(u, .2, 2))
  pigeon.wings(p, 2 * wave(u, .3, 2))
 },
 coo(p, u) {
  const k = hold(u, .06, .2, .78, .94), bow = strike(u, .34, .06) + strike(u, .52, .06) + strike(u, .7, .06)
  p.turn('heart', 7 * k)
  p.move('heart', 0, .6 * k)
  for (const s of sides) p.turn('leg_' + side(s), -7 * k)
  p.turn('head', -10 * k - 16 * bow)
  p.move('head', 0, .4 * k, .8 * k)
  p.turn('tail', -14 * k)
  pigeon.wings(p, 10 * k, -4 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 6 * k)
  p.turn('head', 10 * k, -10 * k)
  pigeon.wings(p, 26 * k)
  p.turn('tail', -10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -5.6 * fall)
  for (const s of sides) {
   p.turn('leg_' + side(s), 0, 0, s * 80 * fall)
   p.move('leg_' + side(s), s * 2 * smooth(u / .3), 2.2 * fall)
  }
  p.turn('head', -30 * rest, 14 * rest)
  p.move('head', 0, -1.4 * rest, -.6 * rest)
  pigeon.wings(p, 22 * rest)
  p.turn('tail', -10 * rest)
 }
}

const frog = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'snap', length: 2, gesture: true, step: .05}, hit(), death(1.6)
 ],
 idle(p, u) {
  const gulp = strike(u, .2, .05) + strike(u, .4, .05) + strike(u, .6, .05)
  p.move('jaw', 0, -.5 * gulp)
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 6 * hold(u, .66, .7, .86, .9))
 },
 hop(p, u) {
  const air = lift(u)
  p.move('heart', 0, 3.4 * air)
  p.turn('heart', 7 * wave(u, .25))
  for (const {bone, e} of quad) {
   p.turn(bone, (e > 0 ? 14 : 16) * wave(u))
   if (e < 0) p.move(bone, 0, .6 * air, .8 * air)
  }
  p.turn('head', -4 * wave(u, .3))
 },
 snap(p, u) {
  const k = hold(u, .1, .3, .66, .82), out = hold(u, .42, .48, .54, .62)
  p.turn('head', 10 * k)
  p.turn('jaw', -20 * out - 4 * k)
  p.move('tongue', 0, 0, -7 * out)
  p.turn('tongue', 6 * out)
  p.move('heart', 0, .5 * k)
  for (const {bone, e} of quad) {
   p.move(bone, 0, -.5 * k)
   if (e > 0) p.turn(bone, -6 * k)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1.4 * k, .8 * k)
  p.turn('heart', 6 * k)
  p.turn('head', 6 * k, 0, 6 * k)
  p.turn('jaw', -10 * k)
  for (const {bone, e} of quad) p.turn(bone, (e > 0 ? -10 : 14) * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -2 * fall)
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 2.4 * fall, 2 * fall, -e * 1.5 * fall)
   p.turn(bone, 0, -s * e * 24 * fall)
  }
  p.turn('jaw', -12 * rest)
  p.move('tongue', 0, -.6 * rest, -2.4 * rest)
  p.turn('tongue', -10 * rest)
  p.turn('head', -4 * rest, 0, 6 * rest)
 }
}

const crab = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'scuttle', length: .6, loop: true, travel: true},
  {key: 'heave', length: 2.8, gesture: true, step: .05}, hit(), death(1.8)
 ],
 claws(p, big, small) {
  p.turn('claw_left', ...big)
  p.turn('claw_right', ...small)
 },
 plant(p, y) {
  p.move('heart', 0, y)
  for (const {bone} of legs) p.move(bone, 0, -y)
 },
 idle(p, u) {
  crab.plant(p, .3 * wave(u))
  p.turn('eyes', 3 * wave(u, .2, 2), 8 * wave(u, .1))
  crab.claws(p, [4 * wave(u, .1), 0, 0], [0, -6 * strike(u, .4, .06) - 6 * strike(u, .5, .06), 0])
 },
 scuttle(p, u) {
  p.move('heart', 0, .5)
  for (const {bone, s, delay} of legs) {
   p.turn(bone, 18 * wave(u, delay), 0, s * 10 * lift(u, delay))
   p.move(bone, 0, -.5 + .7 * lift(u, delay))
  }
  p.turn('eyes', 4 * wave(u, .2, 2))
  crab.claws(p, [6 * wave(u, .25), 0, 0], [-6 * wave(u, .25), 0, 0])
 },
 heave(p, u) {
  const k = hold(u, .08, .3, .62, .86), slam = strike(u, .64, .05)
  crab.plant(p, 1.2 * k - .6 * slam)
  crab.claws(p, [32 * k - 34 * slam, 0, -10 * k], [10 * k, 0, 8 * k * wave(u, 0, 3)])
  p.turn('eyes', -8 * k + 10 * slam, 0, 6 * k * wave(u, .1, 2))
  p.turn('heart', -3 * slam)
 },
 hit(p, u) {
  const k = breath(u)
  crab.plant(p, .6 * k)
  p.move('heart', 0, 0, 1.2 * k)
  for (const {bone} of legs) p.move(bone, 0, 0, -1.2 * k)
  p.turn('eyes', -16 * k)
  crab.claws(p, [16 * k, 0, -8 * k], [16 * k, 0, 8 * k])
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -5.4 * fall)
  for (const {bone, s} of legs) {
   p.move(bone, s * 3 * fall, 6 * fall)
   p.turn(bone, 0, 0, -s * 6 * fall)
  }
  p.turn('eyes', -30 * rest, 0, 10 * rest)
  crab.claws(p, [-6 * rest, 10 * rest, 0], [-4 * rest, -10 * rest, 0])
 }
}

const tentacles = range(6).map(i => {
 const a = (i + .5) * PI / 3
 return {i, x: sin(a), z: cos(a), delay: i / 6}
})
const jelly = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'drift', length: 1.6, loop: true, travel: true},
  {key: 'pulse', length: 2.4, gesture: true, step: .05}, hit(), death(2.2)
 ],
 flare(p, root, tip, sway = 0, u = 0) {
  for (const {i, x, z, delay} of tentacles) {
   const r = root + sway * wave(u, delay), t = tip + sway * .8 * wave(u, delay + .12)
   p.turn('tentacle_' + i, -z * r, 0, x * r)
   p.turn('tip_' + i, -z * t, 0, x * t)
  }
 },
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 0, 6 * wave(u, .2), 2 * wave(u, .4))
  jelly.flare(p, 3, 2, 5, u)
  p.turn('basket', 3 * wave(u, .3), 0, 3 * wave(u, .1))
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -6)
  jelly.flare(p, 2, 2, 4, 2 * u)
  for (const {i} of tentacles) {
   p.turn('tentacle_' + i, -10 - 4 * wave(u, i / 6))
   p.turn('tip_' + i, -8 - 4 * wave(u, i / 6 + .15))
  }
  p.turn('basket', -5 + 2 * wave(u, .2, 2))
 },
 pulse(p, u) {
  const squeeze = hold(u, .05, .22, .3, .42), rise = hold(u, .22, .42, .6, .94)
  p.move('heart', 0, 4 * rise - 1 * squeeze)
  jelly.flare(p, 22 * squeeze - 6 * rise, 10 * squeeze - 8 * rise)
  p.turn('basket', 6 * rise * wave(u, 0, 2))
  p.turn('heart', 0, 360 * smooth((u - .2) / .7))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1.4 * k, 1 * k)
  p.turn('heart', 10 * k, 0, 6 * k)
  jelly.flare(p, -8 * k, 12 * k)
 },
 death(p, u) {
  const fall = smooth((u - .1) / .6), spread = smooth(u / .4), rest = smooth((u - .55) / .4)
  p.move('heart', 0, -14 * fall + .5 * strike(u, .72, .07))
  p.turn('heart', 0, 40 * fall, 4 * rest)
  jelly.flare(p, 62 * spread, 26 * spread + 8 * rest)
  p.turn('basket', 0, 0, -3 * rest)
 }
}

const otter = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'lope', length: .7, loop: true, travel: true},
  {key: 'lookout', length: 3.2, gesture: true, step: .05}, hit(), death(1.8)
 ],
 tail(p, u, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw * wave(u))
  p.turn('tail_1', pitch * .5, yaw * 1.3 * wave(u, .12))
 },
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .1), 10 * hold(u, .3, .36, .5, .56) - 10 * hold(u, .6, .66, .8, .86), 2 * wave(u, .2))
  p.turn('coil', 0, 0, 1.5 * wave(u, .3))
  otter.tail(p, u, 8)
 },
 lope(p, u) {
  p.move('heart', 0, .5 + .5 * lift(u, .25))
  p.turn('heart', 1.5 * wave(u, .25))
  for (const {bone, e} of quad) {
   const delay = e > 0 ? 0 : .5
   p.turn(bone, 32 * wave(u, delay))
   p.move(bone, 0, 1 * lift(u, delay))
  }
  p.turn('head', -5 * wave(u, .25))
  p.turn('coil', -3 * wave(u, .4))
  otter.tail(p, u, 6, -6 * wave(u, .4))
 },
 lookout(p, u) {
  const k = hold(u, .06, .24, .76, .94), look = hold(u, .3, .38, .46, .54) - hold(u, .52, .6, .66, .74)
  rear(p, 34 * k, [-6.5, 8])
  for (const {bone, e} of quad) {
   p.turn(bone, e > 0 ? -6 * k : -34 * k)
   if (e > 0) p.move(bone, 0, 1.4 * k, -1 * k)
  }
  p.turn('head', -10 * k, 18 * look)
  p.turn('tail_0', -30 * k)
  p.turn('tail_1', 4 * k)
  p.turn('coil', -4 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, .8 * k, 1 * k)
  p.turn('head', 10 * k, 8 * k)
  otter.tail(p, u, 10, 10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 3.4, 3.6, 1.5)
  p.move('head', 0, -.4 * rest, -.6 * rest)
  p.turn('head', -6 * rest, -10 * rest, -6 * rest)
  p.turn('coil', 0, 0, 10 * rest)
  p.turn('tail_0', 0, 10 * rest)
  p.turn('tail_1', 0, 14 * rest)
 }
}

const raccoon = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'walk', length: .8, loop: true, travel: true},
  {key: 'tally', length: 3.2, gesture: true, step: .05}, hit(), death(1.8)
 ],
 tail(p, u, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw * wave(u))
  p.turn('tail_1', pitch * .6, yaw * 1.3 * wave(u, .15))
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u, .2))
  ears(p, 6 * strike(u, .4, .05), 0)
  raccoon.tail(p, u, 7)
 },
 walk(p, u) {
  p.move('heart', 0, .3 * lift(u, .25, 2))
  p.turn('heart', 0, 2 * wave(u), 1.5 * wave(u, .25))
  trot(p, u, 24, 1.2)
  p.turn('head', -2 * wave(u, .1, 2), 3 * wave(u))
  raccoon.tail(p, u, 10, 3 * wave(u, .2, 2))
 },
 tally(p, u) {
  const k = hold(u, .06, .22, .78, .94), rub = hold(u, .26, .32, .7, .76)
  rear(p, 38 * k, [-7.5, 6])
  for (const {bone, s, e} of quad) {
   if (e > 0) {
    p.turn(bone, -2 * k + 14 * rub * wave(u, s > 0 ? 0 : .5, 6), s * -10 * k)
    p.move(bone, 0, 0, -1.2 * k)
   } else p.turn(bone, -38 * k)
  }
  p.turn('head', -30 * k + 8 * rub * strike(u, .5, .1))
  ears(p, 8 * k, 0)
  p.turn('tail_0', -30 * k)
  p.turn('tail_1', -8 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -8 * k)
  ears(p, -18 * k, 0)
  p.turn('heart', 0, 0, 3 * k)
  raccoon.tail(p, u, 10, 14 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 4.4, 5.5, 2)
  p.move('head', 0, -.4 * rest, -.6 * rest)
  p.turn('head', -6 * rest, 10 * rest, 6 * rest)
  ears(p, -14 * rest, 0)
  p.turn('tail_0', -18 * rest, 14 * rest)
  p.turn('tail_1', -20 * rest, 10 * rest)
 }
}

const dragonfly = {
 step: .05,
 clips: [
  {key: 'idle', length: 1.6, loop: true}, {key: 'cruise', length: .8, loop: true, travel: true},
  {key: 'dart', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 wings(p, u, cycles, amount, rest = 0) {
  for (const s of sides) for (const [name, delay] of [['front', 0], ['rear', .25]]) {
   p.turn('wing_' + name + '_' + side(s), 0, 0, s * (rest + amount * wave(u, delay, cycles)))
  }
 },
 idle(p, u) {
  p.move('heart', 0, 1 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2))
  p.turn('tail', 4 * wave(u, .3), 3 * wave(u, .1))
  p.turn('bag', 3 * wave(u, .4, 2))
  p.turn('prop', 0, 0, 360 * 4 * u)
  dragonfly.wings(p, u, 8, 22)
 },
 cruise(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -8)
  p.turn('head', 5)
  p.turn('tail', 6 + 3 * wave(u, .3, 2))
  p.turn('bag', -6)
  p.turn('prop', 0, 0, 360 * 4 * u)
  dragonfly.wings(p, u, 6, 26)
 },
 dart(p, u) {
  const left = hold(u, .1, .2, .32, .42), right = hold(u, .4, .5, .62, .72)
  p.move('heart', 6 * left - 6 * right, 1.5 * (left + right))
  p.turn('heart', 0, 10 * left - 10 * right, -16 * left + 16 * right)
  p.turn('tail', 0, -14 * left + 14 * right)
  p.turn('prop', 0, 0, 360 * 10 * u)
  dragonfly.wings(p, u, 20, 24)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1 * k, 1.4 * k)
  p.turn('heart', 12 * k, 0, 20 * k)
  p.turn('tail', -10 * k)
  p.turn('prop', 0, 0, 360 * u)
  dragonfly.wings(p, u, 4, 14, 10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .7), rest = smooth((u - .55) / .4)
  p.move('heart', 0, -15.4 * fall + .4 * strike(u, .76, .06))
  p.turn('heart', 0, 120 * fall, 0)
  p.turn('tail', -6 * rest)
  p.turn('bag', 0, 0, 0)
  p.turn('prop', 0, 0, 540 * (1 - (1 - min(1, u / .8)) ** 2))
  for (const s of sides) for (const name of ['front', 'rear']) {
   p.turn('wing_' + name + '_' + side(s), 0, 0, s * (16 * wave(u, 0, 6) * (1 - fall) - 18 * rest))
  }
 }
}

const fox = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'trot', length: .6, loop: true, travel: true},
  {key: 'signal', length: 3.6, gesture: true, step: .05}, hit(), death(1.8)
 ],
 flags(p, left, right) {
  p.turn('flag_left', 0, 0, -left)
  p.turn('flag_right', 0, 0, right)
 },
 tail(p, u, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw * wave(u))
  p.turn('tail_1', pitch * .5, yaw * 1.4 * wave(u, .15))
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2), 8 * hold(u, .5, .56, .7, .76))
  ears(p, 8 * strike(u, .2, .05), 0)
  fox.flags(p, 3 + 2 * wave(u, .3), 3 + 2 * wave(u, .45))
  fox.tail(p, u, 12)
 },
 trot(p, u) {
  p.move('heart', 0, .5 + .4 * lift(u, .25, 2))
  p.turn('heart', 2 * wave(u, .1, 2))
  trot(p, u, 26, 1.4)
  p.turn('head', -3 * wave(u, .15, 2))
  ears(p, -8, 0)
  fox.flags(p, 6 + 4 * wave(u, .3, 2), 6 + 4 * wave(u, .3, 2))
  fox.tail(p, u, 10, -6)
 },
 signal(p, u) {
  const k = hold(u, .04, .14, .86, .96)
  const steps = [0, .14, .24, .38, .46, .6, .68, .84, .96, 1]
  const left = knots(u, steps.map((t, i) => [t, [0, 10, 60, 60, 10, 10, 45, 45, 0, 0][i]]))
  const right = knots(u, steps.map((t, i) => [t, [0, 10, 10, 10, 60, 60, 45, 45, 0, 0][i]]))
  fox.flags(p, left + 4 * k * wave(u, 0, 9), right + 4 * k * wave(u, .2, 9))
  p.turn('head', 8 * k, 0, 6 * k * wave(u, .1, 2))
  ears(p, 8 * k, 0)
  fox.tail(p, u, 16 * k)
  p.move('heart', 0, .3 * k)
  for (const {bone} of quad) p.move(bone, 0, -.3 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -8 * k)
  ears(p, -20 * k, 0)
  p.turn('heart', 0, 0, 3 * k)
  fox.flags(p, 14 * k, 14 * k)
  fox.tail(p, u, 10, 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 6.5, 3.6, 2)
  p.move('head', 0, -.6 * rest, -.6 * rest)
  p.turn('head', -8 * rest, 10 * rest, 6 * rest)
  ears(p, -18 * rest, 0)
  fox.flags(p, 30 * rest, 18 * rest)
  p.turn('tail_0', -16 * rest, 12 * rest)
  p.turn('tail_1', -8 * rest, 12 * rest)
 }
}

const pug = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'trot', length: .6, loop: true, travel: true},
  {key: 'snort', length: 2.4, gesture: true, step: .05}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2), 7 * hold(u, .55, .6, .76, .82))
  ears(p, 0, 4 * strike(u, .3, .05))
  p.turn('parcel', 0, 0, 1.5 * wave(u, .3, 2))
  p.turn('tail', 0, 16 * hold(u, .1, .14, .3, .36) * wave(u, 0, 14))
 },
 trot(p, u) {
  p.move('heart', 0, .3 + .4 * lift(u, .25, 2))
  p.turn('heart', 0, 0, 2.5 * wave(u))
  trot(p, u, 26, 1.2)
  p.turn('head', -3 * wave(u, .15, 2), 3 * wave(u))
  ears(p, 0, 6 + 4 * wave(u, .2, 2))
  p.turn('parcel', 0, 0, -3 * wave(u, .15))
  p.move('parcel', 0, .3 * lift(u, .4, 2))
  p.turn('tail', 0, 12 * wave(u, 0, 2))
 },
 snort(p, u) {
  const k = hold(u, .05, .2, .78, .92), puff = strike(u, .34, .05) + strike(u, .5, .05) + strike(u, .66, .05)
  p.turn('head', 10 * k - 12 * puff, 0, 5 * k * wave(u, .1, 2))
  p.move('head', 0, 0, -.6 * puff)
  p.move('heart', 0, .4 * puff)
  for (const {bone} of quad) p.move(bone, 0, -.4 * puff)
  ears(p, 6 * puff, 10 * puff)
  p.turn('parcel', 3 * puff)
  p.turn('tail', 0, 20 * k * wave(u, 0, 10))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -8 * k)
  ears(p, 0, 16 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('parcel', 0, 0, -6 * k)
  p.turn('tail', -10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  slump(p, fall, 4.2, 3.4, 1.5)
  p.move('head', 0, -.6 * rest, -.4 * rest)
  p.turn('head', -6 * rest, 10 * rest, 8 * rest)
  ears(p, 0, 20 * rest)
  p.turn('parcel', 0, 0, 8 * rest)
  p.turn('tail', 0, 0, 12 * rest)
 }
}

const newfie = {
 clips: [
  {key: 'idle', length: 3.6, loop: true, step: .05}, {key: 'walk', length: 1, loop: true, travel: true},
  {key: 'bark', length: 2.8, gesture: true, step: .05}, hit(.5), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  for (const {bone} of quad) p.move(bone, 0, -.25 * wave(u))
  p.turn('head', 2 * wave(u, .1), 8 * hold(u, .4, .48, .66, .74), 3 * wave(u, .2))
  ears(p, 2 * wave(u, .25), 3 * wave(u, .3))
  p.turn('buoy', 0, 0, 1 * wave(u, .3))
  p.turn('tail', 0, 10 * wave(u, .1))
 },
 walk(p, u) {
  p.move('heart', 0, .4 * lift(u, .25, 2))
  p.turn('heart', 0, 2 * wave(u), 2 * wave(u, .25))
  trot(p, u, 20, 1.6)
  p.turn('head', -2 * wave(u, .1, 2), 4 * wave(u))
  ears(p, 3 * wave(u, .2, 2), 4 + 3 * wave(u, .3))
  p.turn('buoy', 0, 0, -2 * wave(u, .2))
  p.turn('tail', 0, 12 * wave(u, .1))
 },
 bark(p, u) {
  const k = hold(u, .05, .2, .8, .95), bark = strike(u, .32, .05) + strike(u, .48, .05) + strike(u, .64, .05)
  p.turn('head', 14 * k + 8 * bark)
  p.move('head', 0, 0, -.6 * bark)
  p.turn('heart', 3 * k)
  for (const {bone, e} of quad) if (e > 0) p.turn(bone, -3 * k)
  ears(p, -6 * bark, 8 * bark)
  p.turn('tail', 6 * k, 26 * k * wave(u, 0, 9))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, -6 * k)
  ears(p, -8 * k, 10 * k)
  p.turn('heart', 0, 0, 2 * k)
  p.turn('buoy', 0, 0, 5 * k)
  p.turn('tail', -10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .4) / .5)
  slump(p, fall, 8.2, 6, 2)
  p.move('head', 0, -.6 * rest, -1 * rest)
  p.turn('head', -4 * rest, 10 * rest, 6 * rest)
  ears(p, 0, 22 * rest)
  p.turn('buoy', 0, 0, 6 * rest)
  p.turn('tail', -20 * rest)
 }
}

function birdWings(p, roll, pitch = 0) {
 for (const s of sides) p.turn('wing_' + side(s), pitch, 0, s * roll)
}
function birdWalk(p, u, swing, rise) {
 for (const s of sides) {
  const delay = s > 0 ? 0 : .5
  p.turn('leg_' + side(s), swing * wave(u, delay))
  p.move('leg_' + side(s), 0, rise * lift(u, delay))
 }
}
function birdDeath(p, u, drop, lift = drop * .4) {
 const fall = smooth(u / .55)
 p.move('heart', 0, -drop * fall)
 for (const s of sides) {
  p.turn('leg_' + side(s), 0, 0, s * 80 * fall)
  p.move('leg_' + side(s), s * 2 * smooth(u / .3), lift * fall)
 }
}

const puffin = {
 clips: [
  {key: 'idle', length: 2.6, loop: true, step: .05}, {key: 'waddle', length: .6, loop: true, travel: true},
  {key: 'forecast', length: 3, gesture: true, step: .05}, hit(), death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const s of sides) p.move('leg_' + side(s), 0, -.15 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .1), 14 * hold(u, .2, .26, .44, .5) - 10 * hold(u, .6, .66, .8, .86))
  p.turn('vane', 0, 30 * wave(u, .2))
  p.turn('tail', 4 * wave(u, .2))
  birdWings(p, 2 * wave(u, .1))
 },
 waddle(p, u) {
  birdWalk(p, u, 26, 1)
  p.move('heart', 0, .3 * lift(u, .25, 2))
  p.turn('heart', 0, 4 * wave(u), 6 * wave(u, .25))
  p.turn('head', 0, -3 * wave(u), -4 * wave(u, .25))
  p.turn('vane', 0, 40 * wave(u, .3))
  birdWings(p, 6 + 4 * wave(u, .3, 2))
  p.turn('tail', 0, 8 * wave(u, .1))
 },
 forecast(p, u) {
  const k = hold(u, .05, .2, .8, .95), flap = hold(u, .55, .6, .74, .8)
  p.turn('head', 24 * k, 0, 6 * k * wave(u, .2, 2))
  p.turn('vane', 0, 720 * smooth((u - .15) / .55))
  p.turn('heart', 4 * k)
  birdWings(p, 6 * k + 30 * flap * (.5 + .5 * wave(u, 0, 8)))
  p.turn('tail', 8 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 6 * k)
  p.turn('head', 10 * k, -10 * k)
  p.turn('vane', 0, 90 * k)
  birdWings(p, 26 * k)
  p.turn('tail', -10 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  birdDeath(p, u, 4.4)
  p.turn('head', -24 * rest, 14 * rest)
  p.move('head', 0, -1 * rest, -.4 * rest)
  p.turn('vane', 0, 200 * smooth(u / .8))
  birdWings(p, 22 * rest)
  p.turn('tail', -8 * rest)
 }
}

const kangaroo = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'hop', length: .7, loop: true, travel: true},
  {key: 'deliver', length: 3.2, gesture: true, step: .05}, hit(), death(1.8)
 ],
 arms(p, pitch, roll = 0) {
  for (const s of sides) p.turn('arm_' + side(s), pitch, 0, s * roll)
 },
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  for (const s of sides) p.move('leg_' + side(s), 0, -.2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * hold(u, .3, .36, .52, .58), 3 * wave(u, .2))
  ears(p, 0, 6 * strike(u, .7, .05))
  kangaroo.arms(p, 4 * wave(u, .2))
  p.turn('tail', 2 * wave(u, .3))
 },
 hop(p, u) {
  const air = lift(u, .5)
  p.move('heart', 0, 4 * air)
  p.turn('heart', -6 * air)
  for (const s of sides) {
   p.turn('leg_' + side(s), 26 * air)
   p.move('leg_' + side(s), 0, .8 * air, 1.5 * wave(u))
  }
  p.turn('head', -8 * wave(u, .3))
  ears(p, -10 - 8 * wave(u, .35), 0)
  kangaroo.arms(p, -14 + 10 * wave(u, .3))
  p.turn('tail', -16 * wave(u, .35))
 },
 deliver(p, u) {
  const k = hold(u, .05, .18, .82, .95), reach = hold(u, .2, .32, .7, .82), out = hold(u, .3, .42, .62, .74)
  p.turn('head', -16 * reach + 10 * out, 0, 6 * out)
  p.turn('arm_right', 30 * reach + 50 * out)
  p.turn('arm_left', 8 * k)
  p.move('letter', 0, 4 * out, -4 * out)
  p.turn('letter', 20 * out)
  p.turn('heart', -4 * k)
  ears(p, 8 * out, 0)
  p.turn('tail', 4 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1 * k)
  p.turn('heart', -5 * k)
  p.turn('head', 10 * k, 8 * k)
  ears(p, -18 * k, 0)
  kangaroo.arms(p, 20 * k, 10 * k)
  p.turn('tail', 6 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .4) / .5)
  p.turn('heart', 0, 0, 84 * fall)
  // Heights measured on the exported model keep the lowest point on the floor as the body tips over.
  p.move('heart', 7 * fall, knots(u, [[0, 0], [.1, .7], [.2, 1.3], [.25, 1.6], [.3, .9], [.35, -.3], [.4, -1.8], [.45, -3.2], [.5, -4.3], [.55, -4.7], [1, -4.5]]))
  p.turn('head', 0, 0, -10 * rest)
  ears(p, 0, 14 * rest)
  kangaroo.arms(p, 20 * rest, 10 * rest)
  for (const s of sides) p.turn('leg_' + side(s), -14 * rest)
  p.turn('tail', 0, 14 * rest)
 }
}

const mole = {
 clips: [
  {key: 'idle', length: 3, loop: true, step: .05}, {key: 'scurry', length: .5, loop: true, travel: true},
  {key: 'telegraph', length: 3.2, gesture: true, step: .05}, hit(), death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  const sniff = strike(u, .3, .04) + strike(u, .38, .04) + strike(u, .46, .04)
  p.turn('head', 2 * wave(u, .1) + 4 * sniff, 8 * hold(u, .6, .66, .8, .86))
  p.turn('key', 6 * strike(u, .72, .03) + 6 * strike(u, .8, .03))
  p.turn('tail', 0, 8 * wave(u, .1))
 },
 scurry(p, u) {
  p.move('heart', 0, .2 * lift(u, .25, 2))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  trot(p, u, 30, .9)
  p.turn('head', -3 * wave(u, .1, 2), 4 * wave(u))
  p.turn('key', 3 * wave(u, .2, 2))
  p.turn('tail', 0, 14 * wave(u))
 },
 telegraph(p, u) {
  const k = hold(u, .05, .18, .82, .95)
  const taps = [.26, .3, .34, .44, .52, .56, .66, .7, .74].reduce((sum, t) => sum + strike(u, t, .025), 0)
  p.turn('key', 12 * taps)
  p.turn('head', 8 * k, 0, 12 * k)
  p.turn('leg_front_right', 18 * k, 0, 0)
  p.move('leg_front_right', 0, .8 * k)
  p.turn('heart', 0, 0, -2 * k)
  p.turn('tail', 0, 10 * k * wave(u, 0, 6))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, .6 * k, 1 * k)
  p.turn('head', 10 * k, -8 * k)
  p.turn('key', 10 * k)
  p.turn('tail', 0, 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  slump(p, fall, 3, 3, 1)
  p.move('head', 0, -.4 * rest, -.4 * rest)
  p.turn('head', -6 * rest, 10 * rest, 8 * rest)
  p.turn('key', 14 * rest)
  p.turn('tail', 0, 10 * rest)
 }
}

const seal = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05}, {key: 'scoot', length: 1, loop: true, travel: true},
  {key: 'balance', length: 3.2, gesture: true, step: .05}, hit(), death(1.8)
 ],
 flippers(p, yaw, roll = 0) {
  for (const s of sides) p.turn('flipper_' + side(s), 0, s * yaw, s * roll)
 },
 idle(p, u) {
  p.turn('heart', .8 * wave(u))
  p.turn('head', 2 * wave(u, .1), 8 * hold(u, .3, .36, .5, .56) - 8 * hold(u, .66, .72, .84, .9))
  p.turn('buoy', 0, 0, 2 * wave(u, .2))
  seal.flippers(p, 4 * wave(u, .3))
  p.turn('tail', 4 * wave(u, .25))
 },
 scoot(p, u) {
  const surge = lift(u, .25)
  p.move('heart', 0, .6 * surge, -.8 * wave(u))
  p.turn('heart', -4 * surge)
  p.turn('head', 6 * surge, 0, 3 * wave(u, .25))
  p.turn('buoy', 0, 0, -4 * wave(u, .3))
  seal.flippers(p, 22 * wave(u, .1), -10 * surge)
  p.turn('tail', -10 * surge, 6 * wave(u, .2))
 },
 balance(p, u) {
  const k = hold(u, .05, .2, .8, .95), bob = strike(u, .36, .06) + strike(u, .56, .06)
  p.turn('head', 20 * k, 0, 4 * k * wave(u, .1, 2))
  p.move('buoy', 0, 3 * bob)
  p.turn('buoy', 0, 360 * smooth((u - .3) / .4), 6 * k * wave(u, .2, 3))
  seal.flippers(p, 30 * k * (.5 + .5 * wave(u, 0, 6)), -14 * k)
  p.turn('tail', -10 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 10 * k, 10 * k)
  p.turn('buoy', 0, 20 * k, 10 * k)
  p.turn('heart', 0, 0, 3 * k)
  seal.flippers(p, 0, -8 * k)
  p.turn('tail', 8 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.turn('head', 14 * fall, 12 * rest, 10 * rest)
  p.move('head', 0, 0, -.6 * fall)
  const roll = smooth((u - .1) / .35)
  p.move('buoy', -8.5 * roll, knots(u, [[0, 0], [.2, 1.2], [.42, .4], [.62, -11.5], [.7, -10.7], [.78, -11.5], [1, -11.5]]), -1 * roll)
  p.turn('buoy', 0, 0, 90 * smooth((u - .15) / .45))
  seal.flippers(p, 14 * rest, -6 * rest)
  p.turn('tail', -6 * rest)
 }
}

const goose = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'walk', length: .7, loop: true, travel: true},
  {key: 'honk', length: 2.6, gesture: true, step: .05}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  for (const s of sides) p.move('leg_' + side(s), 0, -.2 * wave(u, 0, 2))
  p.turn('neck', 3 * wave(u, .1), 6 * wave(u, .2))
  p.turn('head', -3 * wave(u, .15), 10 * hold(u, .4, .45, .6, .66))
  p.turn('satchel', 0, 0, 1.5 * wave(u, .3, 2))
  birdWings(p, 1.5 * wave(u, .1))
 },
 walk(p, u) {
  birdWalk(p, u, 26, 1.4)
  p.move('heart', 0, .4 * lift(u, .25, 2))
  p.turn('heart', 0, 4 * wave(u), 4 * wave(u, .25))
  p.turn('neck', 4 * wave(u, .1, 2))
  p.move('neck', 0, 0, -.8 * wave(u, .1, 2))
  p.turn('head', -4 * wave(u, .1, 2))
  p.turn('satchel', 0, 0, -4 * wave(u, .2))
  birdWings(p, 3 * wave(u, .3, 2))
 },
 honk(p, u) {
  const k = hold(u, .05, .22, .78, .94), honk = strike(u, .36, .05) + strike(u, .52, .05) + strike(u, .68, .05)
  p.turn('neck', 28 * k)
  p.move('neck', 0, -.6 * k, -1.4 * k)
  p.turn('head', -24 * k - 8 * honk)
  p.turn('heart', 6 * k)
  birdWings(p, 34 * k + 10 * honk, -6 * k)
  p.turn('satchel', 0, 0, 3 * honk)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 5 * k)
  p.turn('neck', -14 * k, -10 * k)
  p.turn('head', 10 * k)
  birdWings(p, 24 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  birdDeath(p, u, 0, 3.2)
  p.move('heart', 0, knots(u, [[0, 0], [.1, -.2], [.15, -.6], [.25, -1.2], [.3, -2.5], [.35, -4.1], [.4, -5.8], [.45, -7.2], [.5, -8], [1, -8]]))
  p.move('satchel', 0, 3 * smooth(u / .55))
  p.turn('neck', -50 * rest, 20 * rest)
  p.move('neck', 0, -2 * rest, -1 * rest)
  p.turn('head', 20 * rest, 0, 10 * rest)
  birdWings(p, 20 * rest)
  p.turn('satchel', 0, 0, 6 * rest)
 }
}

const squirrel = {
 clips: [
  {key: 'idle', length: 2.4, loop: true, step: .05}, {key: 'scamper', length: .5, loop: true, travel: true},
  {key: 'glide', length: 2.4, gesture: true, step: .05}, hit(), death(1.6)
 ],
 capes(p, roll, pitch = 0) {
  for (const s of sides) {
   p.turn('cape_' + side(s), pitch, 0, s * roll)
   p.move('cape_' + side(s), s * roll / 30, roll / 60)
  }
 },
 tail(p, u, yaw, pitch = 0) {
  p.turn('tail_0', pitch, yaw * wave(u))
  p.turn('tail_1', pitch * .6, yaw * 1.3 * wave(u, .15))
 },
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  const nibble = strike(u, .3, .03) + strike(u, .36, .03) + strike(u, .42, .03)
  p.turn('head', 2 * wave(u, .1) + 4 * nibble, 12 * hold(u, .6, .64, .8, .84))
  ears(p, 6 * strike(u, .7, .05), 0)
  squirrel.tail(p, u, 6, 4 * wave(u, .2, 2))
 },
 scamper(p, u) {
  p.move('heart', 0, .6 * lift(u, .25))
  p.turn('heart', 4 * wave(u, .1))
  for (const {bone, e} of quad) {
   const delay = e > 0 ? 0 : .45
   p.turn(bone, 34 * wave(u, delay))
   p.move(bone, 0, .9 * lift(u, delay))
  }
  p.turn('head', -4 * wave(u, .2))
  ears(p, -10, 0)
  squirrel.tail(p, u, 4, -12 + 8 * wave(u, .3))
 },
 glide(p, u) {
  const air = hold(u, .2, .4, .6, .78), crouch = strike(u, .16, .08) + strike(u, .82, .08)
  p.move('heart', 0, 7 * air - .8 * crouch)
  for (const {bone, s, e} of quad) {
   p.move(bone, s * 1.2 * air, .8 * crouch + .6 * air, -e * 1 * air)
   p.turn(bone, e * 30 * air, 0, -s * 20 * air)
  }
  squirrel.capes(p, 50 * air)
  p.turn('heart', -6 * air)
  p.turn('head', 8 * air)
  ears(p, -14 * air, 0)
  squirrel.tail(p, u, 4 * air, -20 * air)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, .6 * k, .8 * k)
  p.turn('head', 8 * k, 10 * k)
  ears(p, -16 * k, 0)
  squirrel.capes(p, 12 * k)
  squirrel.tail(p, u, 10, 10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  slump(p, fall, 4.2, 2.6, 1.2)
  squirrel.capes(p, 20 * rest)
  p.move('head', 0, -.4 * rest, -.4 * rest)
  p.turn('head', -6 * rest, 10 * rest, 8 * rest)
  ears(p, -14 * rest, 0)
  p.turn('tail_0', -26 * rest, 10 * rest)
  p.turn('tail_1', -20 * rest, 8 * rest)
 }
}

const puffer = {
 step: .05,
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'cruise', length: 1.2, loop: true, travel: true},
  {key: 'puff', length: 2.4, gesture: true}, hit(), death(2)
 ],
 spikes(p, out) {
  p.move('spikes_top', 0, out)
  p.move('spikes_left', -out)
  p.move('spikes_right', out)
 },
 fins(p, u, cycles, amount) {
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * amount * wave(u, s > 0 ? 0 : .25, cycles))
 },
 idle(p, u) {
  p.move('heart', 0, 1 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 0, 1.5 * wave(u, .4))
  p.turn('basket', -1.5 * wave(u, .3), 0, 2 * wave(u, .45))
  p.turn('tail', 0, 8 * wave(u, .1, 2))
  p.turn('prop', 0, 0, 360 * 2 * u)
  puffer.fins(p, u, 4, 18)
 },
 cruise(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -5)
  p.turn('basket', 5 - 2 * wave(u, .3, 2))
  p.turn('tail', 0, 12 * wave(u, .1, 2))
  p.turn('prop', 0, 0, 360 * 4 * u)
  puffer.fins(p, u, 6, 24)
 },
 puff(p, u) {
  const k = hold(u, .15, .26, .62, .8), shake = strike(u, .2, .06)
  p.move('heart', 0, 1.5 * k)
  p.turn('heart', 0, 0, 4 * shake * wave(u, 0, 10))
  puffer.spikes(p, 2 * k)
  p.turn('basket', 0, 0, 8 * k * wave(u, .1, 4))
  p.turn('tail', 0, 20 * k * wave(u, 0, 8))
  p.turn('prop', 0, 0, 360 * 3 * u)
  puffer.fins(p, u, 12, 10 + 20 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1 * k, 1.4 * k)
  p.turn('heart', 10 * k, 0, 12 * k)
  puffer.spikes(p, 1.2 * k)
  p.turn('basket', -10 * k)
  p.turn('prop', 0, 0, 360 * u)
  puffer.fins(p, u, 4, 14)
 },
 death(p, u) {
  const fall = smooth(u / .7), rest = smooth((u - .55) / .4)
  p.move('heart', 0, -9.9 * fall + .4 * strike(u, .76, .06))
  p.turn('heart', 0, 30 * fall, 8 * rest)
  p.turn('basket', 0, 0, -8 * rest)
  p.move('basket', 0, 0, 0)
  p.turn('tail', 0, 10 * rest)
  p.turn('prop', 0, 0, 540 * (1 - (1 - min(1, u / .8)) ** 2))
  puffer.fins(p, u, 6, 16 * (1 - fall))
 }
}

const hedgehog = {
 clips: [
  {key: 'idle', length: 2.8, loop: true, step: .05}, {key: 'trundle', length: .6, loop: true, travel: true},
  {key: 'curl', length: 3, gesture: true, step: .05}, hit(), death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  for (const {bone} of quad) p.move(bone, 0, -.15 * wave(u, 0, 2))
  const sniff = strike(u, .2, .04) + strike(u, .28, .04)
  p.turn('head', 2 * wave(u, .1) + 5 * sniff, 10 * hold(u, .5, .56, .74, .8))
  ears(p, 6 * strike(u, .66, .05), 0)
  p.turn('quills', 0, 0, 1.5 * wave(u, .3))
 },
 trundle(p, u) {
  p.move('heart', 0, .2 * lift(u, .25, 2))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  trot(p, u, 30, .9)
  p.turn('head', -3 * wave(u, .1, 2), 4 * wave(u))
  p.turn('quills', 0, 0, -3 * wave(u, .2))
 },
 curl(p, u) {
  const k = hold(u, .08, .26, .7, .88), peek = hold(u, .4, .46, .54, .6)
  p.turn('head', -20 * k + 14 * peek)
  p.move('head', 0, -1.2 * k + .6 * peek, 1 * k - .6 * peek)
  p.move('heart', 0, -1.2 * k)
  for (const {bone, s, e} of quad) {
   p.move(bone, -s * .6 * k, 1.2 * k, e * 1.4 * k)
   p.turn(bone, -e * 30 * k)
  }
  p.turn('quills', 10 * k, 0, 4 * k * wave(u, .1, 3))
  ears(p, -14 * k, 0)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 10 * k, 8 * k)
  p.turn('quills', 8 * k)
  ears(p, -14 * k, 0)
  p.turn('heart', 0, 0, 3 * k)
 },
 death(p, u) {
  const fall = smooth(u / .45), rest = smooth((u - .3) / .5)
  slump(p, fall, 2.4, 2.4, 1)
  p.move('head', 0, -.6 * rest, 0)
  p.turn('head', -8 * rest, 10 * rest, 8 * rest)
  ears(p, -14 * rest, 0)
  p.turn('quills', 0, 0, 10 * rest)
 }
}

// Night machines: one spinning part each, driven in whole turns so loops close.
const fall = t => max(0, min(1, t)) ** 2
const spun = (u, turns, until) => turns * (1 - (1 - min(1, u / until)) ** 2)
const copter = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'collect', length: 2.4, gesture: true}, hit(), death(2)
 ],
 rotor: (p, turns) => p.turn('rotor', 0, 360 * turns),
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 5 * wave(u, .1), 2 * wave(u, .35))
  copter.rotor(p, 3 * u)
  p.turn('tag', 6 * wave(u, .3), 0, 5 * wave(u, .45))
 },
 fly(p, u) {
  p.move('heart', 0, .7 * wave(u, 0, 2))
  p.turn('heart', -14, 0, 3 * wave(u))
  copter.rotor(p, 2 * u)
  for (const s of sides) p.turn('pod_' + side(s), 12)
  p.turn('tag', 22 + 4 * wave(u, .3, 2), 0, -3 * wave(u, .2))
 },
 collect(p, u) {
  const dip = hold(u, 0, .18, .26, .4), rise = hold(u, .28, .42, .72, 1)
  p.move('heart', .4 * rise * wave(u, 0, 16), -3 * dip + 6 * rise)
  p.turn('heart', 0, 360 * smooth((u - .28) / .6))
  copter.rotor(p, 4 * u)
  for (const s of sides) p.turn('pod_' + side(s), 80 * rise)
  p.turn('tag', -10 * dip + 18 * rise * wave(u, .1, 4))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 12 * k, 0, 16 * k)
  copter.rotor(p, u)
  p.turn('tag', -20 * k, 0, 14 * k)
 },
 death(p, u) {
  const drop = fall(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * strike(u, .68, .16)
  p.turn('heart', 10 * hold(u, 0, .15, .25, .42), 40 * drop, -56 * tip + 4 * rock)
  copter.rotor(p, spun(u, 2, .42))
  p.turn('tag', 0, 0, 40 * tip)
  p.land(drop)
 }
}

const trikeRear = sides.map(s => 'wheel_rear_' + side(s))
const trike = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'frank', length: 2.4, gesture: true}, hit(), death(2)
 ],
 wheels(p, turns) {
  p.turn('wheel_front', -360 * turns)
  for (const name of trikeRear) p.turn(name, -360 * turns)
 },
 idle(p, u) {
  p.turn('heart', 0, 0, .6 * wave(u, 0, 2))
  p.turn('wheel_front', -8 * wave(u))
 },
 roll(p, u) {
  trike.wheels(p, u)
  p.turn('heart', .5 * wave(u, 0, 4))
 },
 frank(p, u) {
  // Rears up on the rear wheels, then slams the inked drum down twice.
  const raise = hold(u, .06, .24, .3, .38) + hold(u, .44, .56, .62, .7)
  const slam = strike(u, .36, .05) + strike(u, .68, .05)
  p.turn('heart', 14 * raise - 2 * slam)
  p.turn('wheel_front', -360 * smooth((u - .1) / .7))
  p.land(1, /wheel_/)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 5 * k, 0, 4 * k)
  p.move('heart', 0, 0, 2 * k)
  trike.wheels(p, .08 * k)
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), tip = fall((u - .2) / .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * tip - 4 * strike(u, .6, .07))
  trike.wheels(p, -.12 * smooth(u / .6))
  p.land()
 }
}

const buoy = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'drift', length: 1.5, loop: true, travel: true},
  {key: 'toll', length: 3, gesture: true}, hit(), death(2.2)
 ],
 cups: (p, turns) => p.turn('cups', 0, -360 * turns),
 idle(p, u) {
  p.move('heart', 0, 2 + 1 * wave(u))
  p.turn('heart', 3 * wave(u, .2), 0, 4 * wave(u, .45))
  buoy.cups(p, 2 * u)
  p.turn('bell', -5 * wave(u, .35), 0, -6 * wave(u, .6))
 },
 drift(p, u) {
  p.move('heart', 0, 2 + .6 * wave(u, 0, 2))
  p.turn('heart', -8, 0, 4 * wave(u))
  buoy.cups(p, 2 * u)
  p.turn('bell', 14 + 3 * wave(u, .3, 2), 0, -6 * wave(u, .25))
 },
 toll(p, u) {
  const k = hold(u, .06, .2, .78, .94), swing = k * wave(u, 0, 5)
  p.move('heart', 0, 2 + 2 * k)
  p.turn('heart', 0, 0, 7 * swing)
  buoy.cups(p, 2 * u + 3 * smooth((u - .1) / .7))
  p.turn('bell', 0, 0, -26 * swing)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 2, 1.5 * k)
  p.turn('heart', 12 * k, 0, 10 * k)
  buoy.cups(p, u)
  p.turn('bell', -18 * k)
 },
 death(p, u) {
  const sink = smooth(u / .4), tip = fall((u - .35) / .3), rest = strike(u, .7, .08)
  p.move('heart', 0, 2 * (1 - sink))
  p.turn('heart', 0, 0, 84 * tip - 3 * rest)
  buoy.cups(p, spun(u, 1, .6))
  p.turn('bell', 0, 0, -40 * tip)
  p.land(max(sink, tip))
 }
}

const stilts = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
  {key: 'tap', length: 2.6, gesture: true}, hit(), death(2.2)
 ],
 knees(p, bend) {
  for (const s of sides) {
   p.turn('leg_' + side(s), bend)
   p.turn('shin_' + side(s), -2 * bend)
  }
 },
 idle(p, u) {
  stilts.knees(p, 4 * breath(u))
  p.turn('heart', wave(u, .3), 4 * wave(u, .1), wave(u, .45))
  p.turn('reel', 360 * u)
  p.land(1, /shin_/)
 },
 walk(p, u) {
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 14 * up)
   p.turn('shin_' + side(s), -30 * up)
  }
  p.turn('reel', 360 * u)
  p.land(1, /shin_/)
 },
 tap(p, u) {
  const k = hold(u, .06, .2, .72, .88), taps = k * lift(u, 0, 12)
  stilts.knees(p, 8 * hold(u, 0, .12, .16, .3))
  p.turn('heart', -4 * k, 0, 1.2 * k * wave(u, 0, 8))
  p.turn('key', -16 * taps)
  p.turn('reel', 360 * u + 720 * smooth((u - .1) / .7))
  p.land(1, /shin_/)
 },
 hit(p, u) {
  const k = breath(u)
  stilts.knees(p, 9 * k)
  p.turn('heart', 7 * k, -5 * k)
  p.turn('key', -10 * k)
  p.land(1, /shin_/)
 },
 death(p, u) {
  const buckle = smooth(u / .3), drop = fall((u - .25) / .32), rest = strike(u, .6, .07)
  stilts.knees(p, 22 * buckle - 12 * drop)
  p.turn('heart', -6 * hold(u, 0, .1, .18, .3) - 82 * drop + 3 * rest, 25 * drop)
  for (const s of sides) p.turn('leg_' + side(s), 14 * drop)
  p.turn('key', 20 * drop)
  p.land()
 }
}

const glider = {
 step: .05,
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'loop', length: 2.4, gesture: true}, hit(), death(2)
 ],
 prop: (p, turns) => p.turn('prop', 0, 0, 360 * turns),
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 3 * wave(u, .1), 5 * wave(u, .35))
  glider.prop(p, 4 * u)
 },
 fly(p, u) {
  p.move('heart', 0, .7 * wave(u, 0, 2))
  p.turn('heart', -6 + 1.5 * wave(u, .2), 0, 8 * wave(u))
  glider.prop(p, 5 * u)
 },
 loop(p, u) {
  // A barrel roll over the quay: climb, roll once, settle.
  const climb = hold(u, .05, .25, .75, .95), roll = smooth((u - .25) / .5)
  p.move('heart', 0, 7 * climb)
  p.turn('heart', -10 * climb, 0, 360 * roll)
  glider.prop(p, 8 * u)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 10 * k, 0, 18 * k)
  p.move('heart', 0, 0, 1.5 * k)
  glider.prop(p, 2 * u)
 },
 death(p, u) {
  const dive = fall(u / .45), tip = smooth((u - .42) / .2), rock = wave(u, 0, 4) * strike(u, .7, .14)
  p.turn('heart', -24 * dive + 24 * tip, 20 * dive, 22 * tip + 3 * rock)
  glider.prop(p, spun(u, 3, .5))
  p.land(dive)
 }
}

const monowheel = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: 1.2, loop: true, travel: true},
  {key: 'spark', length: 3, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.turn('cab', 3 * wave(u))
  p.turn('heart', 0, 0, .8 * wave(u, .25))
  p.turn('wheel', -6 * wave(u, .1))
 },
 roll(p, u) {
  p.turn('wheel', -360 * u)
  p.turn('cab', -12 + 2 * wave(u, 0, 2))
  p.turn('heart', 0, 0, 2 * wave(u))
 },
 spark(p, u) {
  // Spins on the spot with the cab swinging up inside, then rocks to rest.
  const k = hold(u, .08, .3, .62, .86), turn = smooth((u - .08) / .78)
  p.turn('wheel', -720 * turn)
  p.turn('cab', -40 * k + 6 * k * wave(u, 0, 10) + 10 * strike(u, .9, .08))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('cab', 20 * k)
  p.turn('wheel', 25 * k)
  p.turn('heart', 0, 0, 5 * k)
 },
 death(p, u) {
  const wobble = hold(u, 0, .12, .2, .32), tip = fall((u - .25) / .3), rest = strike(u, .62, .07)
  p.turn('heart', 0, 0, -8 * wobble + 86 * tip - 3 * rest)
  p.turn('wheel', -60 * smooth(u / .4))
  p.turn('cab', 30 * smooth(u / .5))
  p.land()
 }
}

export const motions = {
 dirigible_whale: whale, courier_stork: stork, thunder_ram: ram, copilot_corgi: corgi,
 postbox_strider: strider, parcel_mouse: mouse, letter_wren: wren,
 tempest_ray: ray, balloon_octopus: octopus, beacon_tortoise: tortoise, dynamo_beetle: beetle,
 mailbag_basset: basset, cloud_samoyed: samoyed, homing_pigeon: pigeon, stamp_frog: frog, anchor_crab: crab,
 zeppelin_jelly: jelly, harbor_otter: otter, tally_raccoon: raccoon, rotor_dragonfly: dragonfly, semaphore_fox: fox,
 parcel_pug: pug, buoy_newfie: newfie, weather_puffin: puffin, pouch_kangaroo: kangaroo, telegraph_mole: mole,
 buoy_seal: seal, courier_goose: goose, glider_squirrel: squirrel, blimp_puffer: puffer, inkquill_hedgehog: hedgehog,
 pillar_copter: copter, franking_trike: trike, gauge_buoy: buoy, telegraph_stilts: stilts, airmail_glider: glider, dynamo_monowheel: monowheel
}
const alias = (id, find) => motions[id]?.clips.find(find)?.key
export const travel = id => kartIds.includes(id) ? 'drive' : alias(id, c => c.travel || c.key === 'walk')
export const gesture = id => alias(id, c => c.gesture)
export const triggers = id => kartIds.includes(id) ? kartTriggers(id) : motions[id].clips.filter(c => c.trigger).map(c => c.key)

const tidy = values => values.map(n => +n.toFixed(3) || 0)
export function animate(id) {
 if (kartIds.includes(id)) return kartClips(id)
 const motion = motions[id]
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame', step = motion.step ?? (length <= 1 ? .05 : .1)}) => {
  const count = Math.round(length / step)
  const bones = {}
  for (let i = 0; i <= count; i++) {
   const p = poser(id)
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
