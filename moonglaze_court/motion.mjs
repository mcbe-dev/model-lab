import {sides} from './kit.mjs'
import {side} from '../_build/sides.mjs'
import {products} from './models.mjs'
import {vertices, bounds} from './rig.mjs'
import {kartMotion, layers} from './kart-motion.mjs'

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

function poser() {
 const pose = {}
 const channel = (name, key) => ((pose[name] ??= {})[key] ??= [0, 0, 0])
 const p = {
  pose,
  turn(name, pitch = 0, yaw = 0, roll = 0) {
   [-pitch, yaw, -roll].forEach((v, i) => { channel(name, 'rotation')[i] += v })
  },
  move(name, x = 0, y = 0, z = 0) {
   [x, y, z].forEach((v, i) => { channel(name, 'position')[i] += v })
  },
  // Scale a bone about its pivot. Used only to pop small puffs in and out.
  grow(name, x = 1, y = x, z = x) {
   (pose[name] ??= {}).scale = [x, y, z]
  },
  // After the pose is written, lift or lower the root so the lowest point of the
  // matching bones moves `amount` of the way to the floor.
  land(amount = 1, only) {
   p.landing = {amount, only}
  }
 }
 return p
}
function settle(id, p) {
 const {amount, only} = p.landing
 const {bones} = products.find(product => product.id === id)
 const low = bounds(vertices(bones, p.pose, bone => !only || only.test(bone.name))).low[1]
 p.move('heart', 0, -low * amount)
}
function bloom({turn}, total, amount) {
 for (let i = 0; i < total; i++) {
  const a = i * 2 * PI / total
  turn('petal_' + i, -amount * cos(a), 0, amount * sin(a))
 }
}
function swing({turn}, names, u, pitch, roll) {
 names.forEach((name, i) => turn(name, pitch * wave(u, .18 + i * .11), 0, roll * wave(u, .3 + i * .13)))
}
const hit = (length = .4) => ({key: 'hit', length})
const death = length => ({key: 'death', length})

const mawTassels = sides.flatMap(s => [0, 1, 2].map(i => 'tassel_' + side(s) + '_' + i))
function mawRest(p, u, sway = 5) {
 for (let i = 0; i < 6; i++) p.turn('tail_' + i, 0, sway * (.3 + i * .2) * wave(u, .1 + i * .12))
 swing(p, mawTassels, u, 5, 4)
}
const maw = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.6, loop: true},
  {key: 'bite', length: 1.4, trigger: true}, {key: 'sweep', length: 2, trigger: true},
  {key: 'bloom', length: 3.2, gesture: true}, hit(), death(2.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .5 * wave(u))
  p.turn('head', 1.6 * wave(u, .1), 3 * wave(u, .2))
  p.turn('jaw', -3 - 3 * breath(u))
  bloom(p, 8, 5 * wave(u))
  mawRest(p, u)
 },
 walk(p, u) {
  p.move('heart', 0, .8 * breath(2 * u) + 1.2, 0)
  p.turn('heart', 0, 2 * wave(u), 1.6 * wave(u, .25))
  p.turn('head', 1.5 * wave(u, .1, 2), -4 * wave(u))
  p.turn('jaw', -3)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   const delay = s * e > 0 ? 0 : .5
   p.turn('leg_' + name + '_' + side(s), 12 * wave(u, delay))
   p.move('leg_' + name + '_' + side(s), 0, 2.2 * lift(u, delay))
   if (e > 0) p.move('shoulder_' + side(s), 0, 1.8 * lift(u, delay + .04))
  }
  mawRest(p, u, 6)
 },
 bite(p, u) {
  const wind = hold(u, 0, .36, .44, .56), snap = hold(u, .46, .56, .68, 1)
  p.move('heart', 0, -wind, 1.2 * wind - 4 * snap)
  for (const s of sides) for (const name of ['front', 'rear']) {
   p.move('leg_' + name + '_' + side(s), 0, wind, -1.2 * wind + 4 * snap)
  }
  p.move('head', 0, 0, -2 * snap)
  p.turn('head', 14 * wind - 5 * snap)
  p.turn('jaw', -34 * wind)
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, -2 * wind, 0)
  swing(p, mawTassels, u, 8 * (wind + snap), 0)
 },
 sweep(p, u) {
  const wind = hold(u, 0, .34, .4, .56), lash = hold(u, .42, .62, .72, 1)
  p.turn('heart', 0, 9 * wind - 13 * lash)
  p.turn('head', 5 * wind, 7 * wind - 8 * lash)
  p.turn('jaw', -14 * (wind + lash))
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, 0, (5 + 2 * i) * wind - (6 + 3 * i) * lash)
  for (const s of sides) for (let i = 0; i < 3; i++) p.turn('tassel_' + side(s) + '_' + i, 0, 0, s * 14 * (wind + lash))
 },
 bloom(p, u) {
  const open = hold(u, .05, .42, .7, 1), roar = hold(u, .3, .45, .68, .85)
  p.turn('head', 12 * open + 2 * roar * wave(u, 0, 8))
  p.turn('jaw', -26 * roar)
  p.move('temple', 0, .4 * roar * (1 + wave(u, 0, 6)))
  bloom(p, 8, -10 * hold(u, 0, .16, .2, .4) + 16 * open)
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, -2 * open, 4 * wave(u, i * .1))
  swing(p, mawTassels, u, 6 * open, 0)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 6 * k, 5 * k)
  p.turn('jaw', -8 * k)
  p.turn('heart', 0, 0, k)
  bloom(p, 8, -8 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .3) / .5)
  const spread = smooth(u / .25)
  p.move('heart', 0, -9 * fall + strike(u, .6, .08))
  for (const s of sides) {
   for (const [name, e] of [['front', 1], ['rear', -1]]) p.move('leg_' + name + '_' + side(s), s * 5 * spread, 9 * fall, -e * 4 * spread)
   p.move('shoulder_' + side(s), s * 6.5 * spread, 0, -4 * spread)
  }
  p.turn('head', -3 * rest, 5 * rest)
  bloom(p, 8, 15 * rest)
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, [-6, 0, 1, 0, 0, 0][i] * fall, (2 + i) * rest)
 }
}

const crane = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'bow', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.turn('neck', 2 * wave(u))
  p.turn('throat', -2 * wave(u, .1), 5 * wave(u, .15))
  p.turn('head', 2 * wave(u, .2), 6 * wave(u, .2))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
  swing(p, ['tassel_right', 'tassel_left'], u, 8, 5)
 },
 walk(p, u) {
  p.move('heart', 0, .7 * breath(2 * u) - .35, 0)
  p.turn('neck', -5 * wave(u, .1, 2))
  p.turn('throat', 6 * wave(u, .1, 2))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   const thigh = 22 * wave(u, delay) + 12 * lift(u, delay), shin = -34 * lift(u, delay)
   p.turn('leg_' + side(s), thigh)
   p.turn('shin_' + side(s), shin)
   p.turn('foot_' + side(s), -thigh - shin)
   p.move('leg_' + side(s), 0, .5 + 1.2 * lift(u, delay))
   p.turn('wing_' + side(s), 0, 0, s * 3 * breath(2 * u))
  }
  swing(p, ['tassel_right', 'tassel_left'], u, 16, 5)
 },
 bow(p, u) {
  const k = hold(u, .06, .36, .62, .95)
  p.turn('neck', -44 * k)
  p.turn('throat', -22 * k)
  p.turn('head', 26 * k)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * 44 * k)
   p.turn('tassel_' + side(s), 30 * k + 14 * k * wave(u, 0, 3))
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 14 * k)
  p.turn('head', -12 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 24 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -4 * fold + 1.5 * fold * (1 - fold))
  for (const s of sides) {
   p.turn('leg_' + side(s), -42 * fold)
   p.turn('shin_' + side(s), 72 * fold)
   p.turn('foot_' + side(s), -30 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 16 * rest)
   p.turn('tassel_' + side(s), 30 * rest)
  }
  p.turn('neck', -52 * rest)
  p.turn('throat', -14 * rest)
  p.turn('head', 30 * rest, 12 * rest)
 }
}

function ribbons(p, u, amount) {
 for (const s of sides) for (let i = 0; i < 5; i++) {
  p.turn('ribbon_' + side(s) + '_' + i, 0, amount * wave(u, i * .16 + (s > 0 ? 0 : .12)))
 }
}
const koi = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'swim', length: 1.6, loop: true, travel: true},
  {key: 'leap', length: 2.4, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.6 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 3 * wave(u))
  p.turn('tail', 0, 8 * wave(u, .2))
  p.turn('dorsal', 0, 0, 4 * wave(u, .1))
  for (const s of sides) {
   p.turn('fin_' + side(s), 0, 0, s * 12 * wave(u, .1))
   p.turn('pelvic_' + side(s), 0, 0, s * 10 * wave(u, .3))
  }
  ribbons(p, u, 5)
 },
 swim(p, u) {
  p.move('heart', 0, 2 + .8 * wave(u, .1))
  p.turn('heart', 0, 7 * wave(u), 3 * wave(u, .25))
  p.turn('head', 0, -7 * wave(u, .05))
  p.turn('tail', 0, 20 * wave(u, .2))
  for (const s of sides) {
   p.turn('fin_' + side(s), 0, s * 18, s * 16 * wave(u, .1))
   p.turn('pelvic_' + side(s), 0, s * 14)
  }
  ribbons(p, u, 8)
 },
 leap(p, u) {
  const arc = sin(PI * smooth(u))
  p.move('heart', 0, 24 * arc)
  p.turn('heart', 12 * wave(smooth(u), -.25) * hold(u, .1, .35, .65, .9), 0, 360 * smooth((u - .2) / .6))
  p.turn('tail', 0, 14 * wave(u, 0, 2))
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, -s * 30 * arc)
  ribbons(p, u, 7 * arc)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 14 * k, 9 * k)
  p.turn('tail', 0, -22 * k)
 },
 death(p, u) {
  // The rolled body is 11 px shallower below the heart than the upright one, so the
  // sink trails the roll closely and a small dip covers the widest diagonal. The
  // lower fin folds first so it never sweeps through the floor.
  const roll = smooth((u - .05) / .5), sink = smooth((u - .15) / .47), fold = smooth((u - .05) / .2)
  p.move('heart', 0, -11 * sink - 1.8 * sin(PI * min(1, max(0, (u - .24) / .36))))
  p.turn('heart', 0, 0, 84 * roll)
  p.turn('tail', 0, -5 * roll)
  for (const s of sides) {
   p.turn('fin_' + side(s), 0, 0, s > 0 ? 34 * roll : 56 * fold)
   p.turn('ribbon_' + side(s) + '_0', 0, -s * 8 * roll)
  }
 }
}

const darter = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'dart', length: 1.6, gesture: true}, hit(), death(1.6)
 ],
 beat(p, u, cycles, amount) {
  for (const s of sides) {
   p.turn('wing_fore_' + side(s), 0, 0, s * amount * wave(u, 0, cycles))
   p.turn('wing_hind_' + side(s), 0, 0, s * amount * wave(u, .25, cycles))
  }
 },
 legs(p, pitch) {
  for (const s of sides) for (let i = 0; i < 3; i++) p.turn('leg_' + side(s) + '_' + i, pitch)
 },
 idle(p, u) {
  p.move('heart', .8 * wave(u, .25), 1.2 * wave(u))
  darter.beat(p, u, 8, 20)
  p.turn('head', 0, 9 * wave(u))
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 3 * wave(u, i * .1) + 2)
 },
 fly(p, u) {
  p.turn('heart', -10)
  p.move('heart', 0, .8 * wave(u))
  darter.beat(p, u, 4, 26)
  darter.legs(p, -30)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 2 + 2 * wave(u, i * .1), 3 * wave(u, i * .1))
 },
 dart(p, u) {
  const pull = hold(u, 0, .25, .3, .42), rush = hold(u, .32, .46, .55, .95)
  p.move('heart', 0, 2 * pull, 7 * pull - 14 * rush)
  p.turn('heart', 18 * pull - 14 * rush, 0, 10 * rush)
  darter.beat(p, u, 8, 28)
  darter.legs(p, -40 * rush)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 4 * pull - 4 * rush)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 12 * k, 0, 20 * k)
  darter.beat(p, u, 2, 30)
 },
 death(p, u) {
  const sink = smooth(u / .7)
  p.move('heart', 0, -13.2 * sink)
  p.turn('heart', -10 * hold(u, 0, .3, .5, .75), 200 * sink)
  for (const s of sides) {
   p.turn('wing_fore_' + side(s), 0, -s * 16 * sink, -s * 22 * sink)
   p.turn('wing_hind_' + side(s), 0, 0, -s * 10 * sink)
  }
  darter.legs(p, -58 * sink)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 0, 9 * sink)
 }
}

const oracle = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'glide', length: 2, loop: true, travel: true},
  {key: 'bless', length: 3, gesture: true}, {key: 'banish', length: 1.8, trigger: true}, hit(), death(2.6)
 ],
 petals(p, forward, rise) {
  for (const s of sides) {
   p.turn('petal_low_' + side(s), 0, s * forward, s * rise)
   p.turn('petal_high_' + side(s), 0, s * forward * .8, s * rise * .8)
  }
 },
 idle(p, u) {
  p.move('heart', 0, 4 + 1.6 * wave(u))
  p.turn('head', 2 * wave(u, .1), 5 * wave(u, .2))
  p.turn('robe', 3 * wave(u, .2), 0, 2 * wave(u, .35))
  oracle.petals(p, 4 * wave(u, .1), 6 * wave(u, .15))
  for (const s of sides) p.turn('arm_' + side(s), 4 * wave(u, .1), 0, s * 4 * wave(u, .25))
  swing(p, ['tassel_right', 'tassel_left'], u, 8, 6)
 },
 glide(p, u) {
  p.turn('heart', -12)
  p.move('heart', 0, 4 + wave(u))
  p.turn('head', 10)
  p.turn('robe', -12 + 5 * wave(u, .2))
  oracle.petals(p, -22, 8 * wave(u))
  for (const s of sides) p.turn('arm_' + side(s), -18 + 5 * wave(u, .2), 0, -s * 8)
  swing(p, ['tassel_right', 'tassel_left'], u, 9, 4)
  for (const s of sides) p.turn('tassel_' + side(s), -14)
 },
 bless(p, u) {
  const k = hold(u, .05, .38, .66, .97)
  p.move('heart', 0, 4 + 4 * k)
  p.turn('head', -14 * k)
  oracle.petals(p, -6 * k, 12 * k)
  for (const s of sides) {
   p.turn('arm_' + side(s), 26 * k, 0, s * 8 * k)
   p.turn('tassel_' + side(s), -26 * k + 8 * k * wave(u, 0, 3))
  }
 },
 banish(p, u) {
  const wind = hold(u, 0, .4, .46, .58), push = hold(u, .48, .58, .7, 1)
  p.move('heart', 0, 4 + 3 * wind, 4 * wind - 7 * push)
  p.turn('heart', 10 * wind - 12 * push)
  p.turn('robe', -8 * wind + 10 * push)
  oracle.petals(p, -10 * wind + 4 * push, 14 * wind + 8 * push)
  for (const s of sides) {
   p.turn('arm_' + side(s), 10 * wind + 48 * push, 0, s * 10 * (wind + push))
   p.turn('tassel_' + side(s), -10 * wind - 40 * push)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 4)
  p.turn('heart', 10 * k, 0, 5 * k)
  p.turn('head', -6 * k)
  oracle.petals(p, -10 * k, 6 * k)
 },
 death(p, u) {
  const sink = smooth(u / .75), close = smooth((u - .15) / .6)
  p.move('heart', 0, 4 - 3.4 * sink)
  p.turn('head', -11 * close)
  oracle.petals(p, -34 * close, 0)
  for (const s of sides) {
   p.turn('arm_' + side(s), 0, 0, -s * 10 * close)
   p.turn('tassel_' + side(s), 0, 0, s * 10 * close)
  }
 }
}

const toadLegs = ['leg_front_right', 'leg_front_left', 'leg_rear_right', 'leg_rear_left']
const toad = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: 1, loop: true, travel: true},
  {key: 'croak', length: 2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('throat', 0, 0, -.8 * breath(2 * u))
  p.turn('head', 1.5 * wave(u))
  p.turn('pad', 2 * wave(u, .15), 0, 3 * wave(u, .3))
 },
 hop(p, u) {
  const air = u < .2 || u > .8 ? 0 : sin(PI * (u - .2) / .6)
  const crouch = hold(u, 0, .12, .16, .26) + hold(u, .74, .84, .88, 1)
  p.move('heart', 0, 9 * air - crouch)
  p.turn('heart', 12 * air * cos(PI * (u - .2) / .6))
  for (const name of toadLegs) {
   const rear = name.includes('rear')
   p.move(name, 0, crouch)
   p.turn(name, (rear ? -44 : 26) * air)
  }
  p.turn('pad', -10 * air * cos(PI * (u - .2) / .6) + 8 * crouch)
 },
 croak(p, u) {
  const breath = hold(u, .05, .19, .22, .34) + .72 * hold(u, .46, .57, .61, .72)
  const note = hold(u, .19, .26, .31, .44) + .72 * hold(u, .57, .65, .72, .87)
  const pad = hold(u, .25, .32, .36, .51) - .65 * hold(u, .64, .73, .77, .94)
  p.move('throat', 0, -.6 * breath, -3.4 * breath)
  p.turn('head', 6 * note + 2 * breath)
  p.move('pad', 0, .8 * note)
  p.turn('pad', 0, 0, 5 * pad)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, -.8 * k)
  for (const name of toadLegs) p.move(name, 0, .8 * k)
  p.turn('pad', 16 * k)
 },
 death(p, u) {
  const flop = smooth(u / .5), rest = smooth((u - .4) / .4)
  p.move('heart', 0, -1.4 * flop)
  for (const name of toadLegs) {
   const s = name.endsWith('right') ? -1 : 1
   p.move(name, s * 3 * flop, 1.4 * flop, (name.includes('rear') ? 4 : -2) * flop)
  }
  p.turn('head', -4 * rest)
  p.move('pad', 0, 0, 4 * rest)
  p.turn('pad', 16 * rest, 0, 6 * rest)
 }
}

const hatchling = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'roar', length: 1.8, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u), 7 * wave(u, .2))
  p.turn('jaw', -4 * breath(u))
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 0, 8 * wave(u, i * .12))
 },
 walk(p, u) {
  p.move('heart', 0, 1.1)
  p.turn('heart', 0, 4 * wave(u), 2 * wave(u, .25))
  p.turn('head', 0, -7 * wave(u))
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   const delay = s * e > 0 ? 0 : .5
   p.turn('leg_' + name + '_' + side(s), 15 * wave(u, delay))
   p.move('leg_' + name + '_' + side(s), s * .6, 1.2 * lift(u, delay))
  }
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 0, 11 * wave(u, .1 + i * .12))
 },
 roar(p, u) {
  const k = hold(u, .05, .35, .68, .95)
  p.turn('heart', 5 * k)
  p.move('heart', 0, .6 * k)
  for (const s of sides) p.turn('leg_front_' + side(s), -5 * k)
  p.turn('head', 12 * k, 3 * k * wave(u, 0, 8))
  p.turn('jaw', -32 * k)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, -4 * k, 6 * wave(u, i * .1, 2))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 6 * k, 8 * k)
  p.turn('jaw', -10 * k)
  p.turn('heart', 0, 0, 3 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -4 * fall)
  for (const s of sides) for (const [name, e] of [['front', -1], ['rear', 1]]) {
   const spread = smooth(u / .25)
   p.move('leg_' + name + '_' + side(s), s * 3 * spread, 4 * fall, e * 2 * spread)
  }
  p.turn('head', -2 * rest, 8 * rest)
  p.move('head', 0, 1.2 * rest)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, [2, 6, 8, 8, 8][i] * rest, 4 * rest)
 }
}

const snail = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'crawl', length: 2, loop: true, travel: true},
  {key: 'tuck', length: 3, gesture: true}, hit(), death(2)
 ],
 stalks(p, pitch, roll) {
  for (const s of sides) p.turn('stalk_' + side(s), pitch, 0, -s * roll)
 },
 idle(p, u) {
  p.turn('head', 0, 5 * wave(u))
  p.turn('stalk_right', 7 * wave(u, .1), 0, 5 * wave(u, .2))
  p.turn('stalk_left', 7 * wave(u, .4), 0, 5 * wave(u, .6))
  p.turn('shell', 0, 0, 1.5 * wave(u, .2))
 },
 crawl(p, u) {
  p.move('head', 0, .3 * breath(2 * u), -1.6 * breath(u))
  p.move('shell', 0, .4 * breath(2 * u), -.8 * breath(u - .2))
  p.turn('shell', 3 * wave(u, .25))
  snail.stalks(p, 10 * wave(u, .15), 4)
 },
 tuck(p, u) {
  const k = hold(u, .05, .25, .66, .95)
  p.move('head', 0, -.5 * k, k)
  p.move('shell', 0, -.8 * k + .3 * k * wave(u, 0, 6))
  snail.stalks(p, -66 * k, 3 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('head', 0, 0, k)
  snail.stalks(p, -28 * k, 0)
  p.turn('shell', 0, 0, 3 * k)
 },
 death(p, u) {
  const k = smooth(u / .7)
  p.move('head', 0, -.5 * k)
  p.move('shell', 0, -k)
  p.turn('shell', 0, 0, 5 * smooth((u - .4) / .4))
  snail.stalks(p, -74 * k, 14 * k)
 }
}

const lionLegs = sides.flatMap(s => ['front', 'rear'].map(name => 'leg_' + name + '_' + side(s)))
function lionTail(p, u, sway, lift = 0) {
 for (let i = 0; i < 3; i++) p.turn('tail_' + i, lift * (1 + i * .4), sway * (.5 + i * .3) * wave(u, .1 + i * .14))
}
const lion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'rear', length: 2.8, gesture: true}, {key: 'pounce', length: 1.6, trigger: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2))
  p.turn('jaw', -3 * breath(u))
  p.turn('mane', 0, 0, 2 * wave(u, .3))
  lionTail(p, u, 6)
 },
 walk(p, u) {
  p.move('heart', 0, .6 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -5 * wave(u))
  p.turn('mane', 2 * wave(u, .2, 2))
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   const delay = s * e > 0 ? 0 : .5
   p.turn('leg_' + name + '_' + side(s), 18 * wave(u, delay))
   p.move('leg_' + name + '_' + side(s), 0, 1.4 * lift(u, delay))
  }
  lionTail(p, u, 10)
 },
 rear(p, u) {
  const up = hold(u, .06, .32, .56, .66), slam = hold(u, .6, .66, .74, .98)
  const roar = hold(u, .2, .32, .5, .6)
  p.turn('heart', 24 * up)
  p.move('heart', 0, 4.6 * up - .4 * slam)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -24 * up)
   p.move('leg_rear_' + side(s), 0, -1.2 * up, 1.6 * up)
   p.turn('leg_front_' + side(s), -26 * up + 6 * slam, 0, s * 6 * up)
  }
  p.turn('head', 8 * up - 4 * slam + 2 * roar * wave(u, 0, 10))
  p.turn('jaw', -30 * roar)
  p.turn('mane', 4 * roar, 0, 3 * roar * wave(u, 0, 7))
  lionTail(p, u, 8, -10 * up)
 },
 pounce(p, u) {
  const crouch = hold(u, 0, .28, .34, .42), leap = hold(u, .36, .52, .6, .74), settle = hold(u, .66, .74, .8, 1)
  const air = sin(PI * max(0, min(1, (u - .36) / .32)))
  p.move('heart', 0, -1.4 * crouch + 5 * air - .8 * settle, 2 * crouch - 9 * leap - 9 * smooth((u - .6) / .3) * (1 - smooth((u - .74) / .26)))
  p.turn('heart', -3 * crouch + 8 * air * cos(PI * max(0, min(1, (u - .36) / .32))))
  for (const s of sides) {
   p.move('leg_front_' + side(s), 0, 1.4 * crouch + .8 * settle)
   p.move('leg_rear_' + side(s), 0, 1.4 * crouch + .8 * settle)
   p.turn('leg_front_' + side(s), -20 * air)
   p.turn('leg_rear_' + side(s), 18 * air)
  }
  p.turn('head', 8 * crouch - 6 * air)
  p.turn('jaw', -24 * leap)
  lionTail(p, u, 6, 12 * crouch - 8 * air)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('head', 8 * k, 6 * k)
  p.turn('jaw', -10 * k)
  p.turn('mane', 0, 0, 5 * k)
  p.turn('heart', 0, 0, 2 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5), spread = smooth(u / .25)
  p.move('heart', 0, -5.5 * fall)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', 1]]) {
   p.move('leg_' + name + '_' + side(s), s * 5.5 * spread, 5.5 * fall, e * 1.5 * spread)
  }
  p.turn('head', 4 * rest, 14 * rest)
  p.turn('mane', 0, 0, 4 * rest)
  for (let i = 0; i < 3; i++) p.turn('tail_' + i, [20, 18, 10][i] * rest, 6 * rest)
 }
}

const hareLegs = sides.map(s => 'leg_' + side(s))
function ears(p, pitch, roll) {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, -s * roll)
}
const hare = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'hop', length: 1, loop: true, travel: true},
  {key: 'pound', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u), 6 * wave(u, .2))
  p.turn('ear_right', 4 * wave(u, .1), 0, 3 * wave(u, .25))
  p.turn('ear_left', 4 * wave(u, .35), 0, -3 * wave(u, .5))
  p.turn('pestle', 0, 0, 4 * wave(u, .1))
  p.turn('tail', 0, 8 * wave(u, 0, 2))
 },
 hop(p, u) {
  const air = u < .2 || u > .8 ? 0 : sin(PI * (u - .2) / .6)
  const tip = u < .2 || u > .8 ? 0 : cos(PI * (u - .2) / .6)
  const crouch = hold(u, 0, .12, .16, .26) + hold(u, .74, .84, .88, 1)
  p.move('heart', 0, 7 * air - .8 * crouch)
  p.turn('heart', 10 * air * tip)
  for (const name of hareLegs) {
   p.move(name, 0, .8 * crouch)
   p.turn(name, -40 * air)
  }
  for (const s of sides) p.turn('arm_' + side(s), 10 * air)
  p.turn('mortar', 6 * air)
  ears(p, -24 * air - 8 * crouch, 4 * air)
  p.turn('tail', 14 * air)
 },
 pound(p, u) {
  const stand = hold(u, .02, .16, .84, .98)
  const beats = [.32, .5, .68].reduce((sum, at) => sum + hold(u, at - .12, at - .05, at - .03, at), 0)
  const thud = [.32, .5, .68].reduce((sum, at) => sum + strike(u, at, .05), 0)
  p.move('heart', 0, 1.2 * stand)
  p.turn('heart', 6 * stand)
  p.turn('head', 10 * thud - 4 * stand)
  p.move('pestle', 0, 4.5 * beats)
  p.turn('pestle', 0, 0, -10 * beats)
  for (const s of sides) p.turn('arm_' + side(s), -4 * stand - 3 * thud)
  p.move('mortar', 0, -.4 * thud)
  ears(p, 10 * thud, 6 * thud)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', -6 * k, 0, 4 * k)
  ears(p, -26 * k, 10 * k)
  p.turn('pestle', 0, 0, 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .3) / .5)
  p.move('heart', 0, -3.4 * fall)
  for (const name of hareLegs) {
   const s = name.endsWith('right') ? -1 : 1
   p.move(name, s * 1.6 * fall, 3.4 * fall, 1.5 * fall)
  }
  for (const s of sides) p.move('arm_' + side(s), 0, 2 * fall)
  p.move('mortar', 0, 2.4 * fall, -1 * fall)
  p.turn('pestle', 0, 0, 40 * rest)
  p.turn('head', 10 * rest, 8 * rest)
  ears(p, -50 * rest, 14 * rest)
 }
}

// Shared four-legged gaits for the newer court animals.
const quadLegs = sides.flatMap(s => ['front', 'rear'].map(name => 'leg_' + name + '_' + side(s)))
function trot(p, u, swingAngle, raise, offset = 0) {
 for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
  const delay = (s * e > 0 ? 0 : .5) + offset
  p.turn('leg_' + name + '_' + side(s), swingAngle * wave(u, delay))
  p.move('leg_' + name + '_' + side(s), 0, raise * lift(u, delay))
 }
}
// Lie down: the body drops by `drop`, front paws reach forward, hind legs fold back.
// The legs fold ahead of the drop so the paws never sweep through the floor.
function lie(p, u, drop, fold = 80, splay = 0, out = 0) {
 const bend = smooth(u / .35), k = smooth((u - .1) / .45)
 p.move('heart', 0, -drop * k)
 for (const s of sides) {
  p.turn('leg_front_' + side(s), fold * bend, 0, s * splay * bend)
  p.turn('leg_rear_' + side(s), -fold * bend, 0, s * splay * bend)
  for (const name of ['front', 'rear']) p.move('leg_' + name + '_' + side(s), s * out * bend)
 }
}
function chain(p, names, u, yaw, pitch = 0, step = .12) {
 names.forEach((name, i) => p.turn(name, pitch * wave(u, i * step + .1), yaw * (1 + i * .3) * wave(u, i * step)))
}

const pekingeseEars = sides.map(s => 'ear_' + side(s))
const pekingese = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'beg', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u, .2) * hold(u, .1, .3, .6, .8))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 3 * wave(u, .15))
  p.turn('tail', 0, 14 * wave(u, 0, 3) * hold(u, .55, .62, .82, .9))
 },
 walk(p, u) {
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
  trot(p, u, 26, 1.2)
  for (const s of sides) p.turn('ear_' + side(s), 6 * wave(u, .2, 2), 0, -s * 5 * wave(u, .1, 2))
  p.turn('tail', 0, 12 * wave(u, .2))
 },
 beg(p, u) {
  const up = hold(u, .06, .3, .7, .94), paw = hold(u, .3, .4, .6, .7)
  p.turn('heart', 38 * up)
  p.move('heart', 0, 1.5 * up, 2.4 * up)
  p.turn('head', -30 * up)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -38 * up)
   p.move('leg_rear_' + side(s), 0, 0, -1.2 * up)
   p.turn('leg_front_' + side(s), 30 * up + 18 * paw * wave(u, s > 0 ? 0 : .5, 6))
   p.turn('ear_' + side(s), 0, 0, s * 10 * paw)
  }
  p.turn('tail', 0, 18 * wave(u, 0, 6) * up)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  for (const s of sides) p.turn('ear_' + side(s), -20 * k, 0, s * 12 * k)
  p.turn('tail', -14 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  lie(p, u, 2.3, 78)
  p.turn('head', -4 * rest, 16 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 8 * rest)
  p.turn('tail', -16 * rest, 20 * rest)
 }
}

const chow = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'growl', length: 2.4, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 1.5 * wave(u, .1), 6 * wave(u, .2))
  p.move('tongue', 0, -.4 * breath(2 * u))
  p.turn('tail', 0, 6 * wave(u, .3))
 },
 walk(p, u) {
  // A chow walks stiff-legged: short swings and a level back.
  p.move('heart', 0, .4 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
  trot(p, u, 16, 1.4)
  p.turn('tail', 0, 8 * wave(u, .2))
  p.move('tongue', 0, -.3 * breath(2 * u))
 },
 growl(p, u) {
  const k = hold(u, .05, .25, .75, .95), shake = hold(u, .3, .4, .6, .7)
  p.turn('heart', -4 * k)
  p.move('heart', 0, -1 * k, 1 * k)
  for (const name of quadLegs) p.move(name, 0, k, -k)
  p.turn('head', -8 * k, 4 * shake * wave(u, 0, 9))
  p.move('tongue', 0, .8 * k, .4 * k)
  p.turn('tail', 12 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('head', 8 * k, 8 * k)
  p.turn('tail', 0, 14 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .35) / .5)
  lie(p, u, 6, 0, 84, 3)
  p.turn('head', -8 * rest, 16 * rest)
  p.move('tongue', 0, -1 * rest)
  p.turn('tail', -10 * rest, 10 * rest)
 }
}

function mothWings(p, u, cycles, amount, rest = 0) {
 for (const s of sides) {
  p.turn('wing_fore_' + side(s), 0, 0, s * (amount * wave(u, 0, cycles) + rest))
  p.turn('wing_hind_' + side(s), 0, 0, s * (amount * .85 * wave(u, .06, cycles) + rest))
 }
}
const moth = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'dust', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', .6 * wave(u, .25), 1.4 * wave(u))
  p.turn('heart', 2 * wave(u, .1), 4 * wave(u, .3))
  mothWings(p, u, 4, 14, -8)
  for (const s of sides) p.turn('antenna_' + side(s), 6 * wave(u, s > 0 ? .1 : .35), 0, s * 4 * wave(u, .2))
  for (const s of sides) for (let i = 0; i < 2; i++) p.turn('leg_' + side(s) + '_' + i, 6 * wave(u, i * .2))
 },
 fly(p, u) {
  p.turn('heart', -8 + 3 * wave(u, .25, 2))
  p.move('heart', 0, 1.4 * wave(u, .25, 2))
  mothWings(p, u, 2, 34, -6)
  for (const s of sides) p.turn('antenna_' + side(s), -12, 0, s * 4 * wave(u, .1, 2))
  for (const s of sides) for (let i = 0; i < 2; i++) p.turn('leg_' + side(s) + '_' + i, -30)
 },
 dust(p, u) {
  // Two slow claps over the head shake glowing dust onto the lanterns.
  const clap = hold(u, .1, .3, .32, .45) + hold(u, .5, .7, .72, .85)
  p.move('heart', 0, 1.6 * hold(u, 0, .2, .8, 1) + .6 * wave(u, 0, 4))
  for (const s of sides) {
   p.turn('wing_fore_' + side(s), 0, 0, -s * 70 * clap)
   p.turn('wing_hind_' + side(s), 0, 0, -s * 58 * clap)
   p.turn('antenna_' + side(s), 16 * clap)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 10 * k, 0, 16 * k)
  mothWings(p, u, 2, 24)
 },
 death(p, u) {
  const sink = smooth(u / .75), flat = smooth((u - .5) / .4)
  p.move('heart', 0, -17.3 * sink)
  p.turn('heart', -6 * hold(u, 0, .25, .5, .8), 24 * sink)
  for (const s of sides) {
   p.turn('wing_fore_' + side(s), 0, 0, -s * (30 * hold(u, 0, .2, .3, .6) - 4 * flat))
   p.turn('wing_hind_' + side(s), 0, 0, -s * (24 * hold(u, .05, .25, .35, .65) - 4 * flat))
   p.turn('antenna_' + side(s), -30 * flat)
  }
  for (const s of sides) for (let i = 0; i < 2; i++) p.turn('leg_' + side(s) + '_' + i, -70 * sink)
 }
}

const terrapin = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.6, loop: true},
  {key: 'tuck', length: 3, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u))
  p.turn('head', 3 * wave(u, .1), 10 * wave(u, .2) * hold(u, .2, .35, .7, .85))
  p.move('head', 0, 0, -.5 * breath(u))
  p.turn('tail', 0, 8 * wave(u, 0, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .3 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', 0, -6 * wave(u))
  p.move('head', 0, 0, -.6 * breath(2 * u))
  trot(p, u, 22, 1)
  p.turn('tail', 0, 10 * wave(u, .2))
 },
 tuck(p, u) {
  const k = hold(u, .05, .2, .7, .9), peek = hold(u, .4, .5, .55, .65)
  p.move('heart', 0, -1.2 * k)
  p.move('head', 0, -.5 * k, 4 * k - 1.5 * peek)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   p.move('leg_' + name + '_' + side(s), -s * 1.4 * k, 1.2 * k, e * 1.4 * k)
  }
  p.move('tail', 0, 0, -2 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('head', 0, 0, 2.4 * k)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('tail', 0, 12 * k)
 },
 death(p, u) {
  const k = smooth(u / .5), rest = smooth((u - .4) / .4)
  p.move('heart', 0, -2.5 * k)
  p.move('head', 0, -.5 * rest, 1.5 * k)
  p.turn('head', -10 * rest, 16 * rest)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   p.move('leg_' + name + '_' + side(s), s * 1.5 * k)
   p.turn('leg_' + name + '_' + side(s), e * 20 * rest, 0, s * 75 * k)
  }
  p.turn('tail', 0, 14 * rest)
 }
}

const peacock = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'display', length: 3.2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.turn('neck', 2 * wave(u))
  p.turn('head', 3 * wave(u, .2), 10 * wave(u, .1) * hold(u, .15, .3, .55, .7))
  p.turn('fan', 2 * wave(u, .3))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
 },
 walk(p, u) {
  p.move('heart', 0, .6 * breath(2 * u) - .3)
  // Birds hold the head still, then thrust it forward with each step.
  const bob = u * 2 % 1
  p.move('neck', 0, 0, -1.6 * smooth(bob / .4) + 1.6 * smooth((bob - .5) / .5))
  p.turn('neck', 6 * smooth(bob / .4) - 6 * smooth((bob - .5) / .5))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   const thigh = 20 * wave(u, delay) + 10 * lift(u, delay), shin = -30 * lift(u, delay)
   p.turn('leg_' + side(s), thigh)
   p.turn('shin_' + side(s), shin)
   p.turn('foot_' + side(s), -thigh - shin)
   p.move('leg_' + side(s), 0, .4 + 1 * lift(u, delay))
   p.turn('wing_' + side(s), 0, 0, s * 2 * breath(2 * u))
  }
  p.turn('fan', 0, 4 * wave(u), 3 * wave(u, .25))
 },
 display(p, u) {
  const open = hold(u, .05, .25, .8, .95), rattle = hold(u, .3, .36, .62, .7)
  p.turn('fan', -14 * open + 2 * rattle * wave(u, 0, 24))
  p.move('fan', 0, 1.5 * open)
  p.turn('heart', 0, 24 * wave(u, .25) * hold(u, .25, .35, .65, .8))
  p.turn('neck', -8 * open)
  p.turn('head', 6 * open)
  for (const s of sides) p.turn('wing_' + side(s), -10 * open, 0, s * 10 * open)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 12 * k)
  p.turn('head', -10 * k)
  p.turn('fan', 8 * k, 0, 6 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 18 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -3 * fold + 1.5 * fold * (1 - fold))
  for (const s of sides) {
   p.turn('leg_' + side(s), -40 * fold)
   p.turn('shin_' + side(s), 80 * fold)
   p.turn('foot_' + side(s), -40 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 14 * rest)
  }
  p.turn('fan', 50 * rest, 0, 10 * rest)
  p.turn('neck', -50 * rest)
  p.turn('head', 30 * rest, 18 * rest)
 }
}

const foxTail = ['tail_0', 'tail_1', 'tail_2']
const fox = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'pounce', length: 2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  for (const s of sides) p.turn('ear_' + side(s), 6 * hold(u, .62, .66, .7, .76), 0, -s * 3 * wave(u, .2))
  chain(p, foxTail, u, 6, 2)
 },
 walk(p, u) {
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 1.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
  trot(p, u, 28, 1.3)
  chain(p, foxTail, u, 7, 3)
 },
 pounce(p, u) {
  // A mouse jump: crouch, arc up and dive nose first, then shake off.
  const crouch = hold(u, .02, .2, .26, .32), air = sin(PI * max(0, min(1, (u - .28) / .3)))
  const dive = hold(u, .36, .5, .58, .66), shake = hold(u, .66, .72, .84, .9)
  p.move('heart', 0, -1.2 * crouch + 7 * air, -5 * smooth((u - .28) / .3) * (1 - smooth((u - .7) / .3)))
  p.turn('heart', -6 * crouch + 22 * air - 26 * dive)
  for (const name of quadLegs) p.move(name, 0, 1.2 * crouch)
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 30 * air - 20 * dive)
   p.turn('leg_rear_' + side(s), -36 * air)
   p.turn('ear_' + side(s), 10 * crouch, 0, -s * 8 * shake)
  }
  p.turn('head', 8 * crouch - 10 * dive, 0, 16 * shake * wave(u, 0, 10))
  chain(p, foxTail, u, 4, 0)
  for (const name of foxTail) p.turn(name, 16 * air)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  for (const s of sides) p.turn('ear_' + side(s), -18 * k)
  for (const name of foxTail) p.turn(name, 10 * k, 8 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  lie(p, u, 4.4, 82)
  p.turn('head', -4 * rest, 20 * rest)
  p.move('head', 0, -1.5 * rest)
  for (const s of sides) p.turn('ear_' + side(s), -20 * rest)
  for (const [i, name] of foxTail.entries()) p.turn(name, -[18, 18, 10][i] * rest, [12, 22, 24][i] * rest)
 }
}

const vase = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'hop', length: 1, loop: true, travel: true},
  {key: 'spin', length: 2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.turn('heart', 0, 0, 2 * wave(u))
  p.move('lid', 0, .3 * hold(u, .6, .62, .64, .66) + .3 * hold(u, .7, .72, .74, .76))
  p.turn('lid', 0, 6 * wave(u, .2))
  for (const s of sides) p.turn('handle_' + side(s), 0, 0, -s * 6 * wave(u, .1, 2))
 },
 hop(p, u) {
  const air = u < .25 || u > .75 ? 0 : sin(PI * (u - .25) / .5)
  const squash = hold(u, 0, .1, .14, .25) + hold(u, .75, .86, .9, 1)
  p.move('heart', 0, 6 * air)
  for (const s of sides) p.move('handle_' + side(s), 0, -1.2 * squash)
  p.move('lid', 0, -.8 * squash)
  p.turn('heart', 6 * air * cos(PI * (u - .25) / .5))
  p.move('lid', 0, 1.2 * strike(u, .8, .08) + .5 * strike(u, .9, .05))
  for (const s of sides) p.turn('handle_' + side(s), 0, 0, -s * 22 * air)
 },
 spin(p, u) {
  const k = smooth((u - .1) / .7)
  p.turn('heart', 0, 360 * k)
  p.move('heart', 0, 1.5 * sin(PI * k))
  p.move('lid', 0, 2 * sin(PI * k))
  p.turn('lid', 0, -200 * k)
  for (const s of sides) p.turn('handle_' + side(s), 0, 0, -s * 30 * sin(PI * k))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', -6 * k, 0, 6 * k)
  p.move('lid', 0, 2 * k)
  p.turn('lid', 10 * k, 0, -10 * k)
 },
 death(p, u) {
  // Two growing wobbles, then the vase tips onto its side and the lid rolls free.
  const rock = 10 * sin(2 * PI * 2 * min(u / .4, 1)) * smooth(u / .3) * (1 - smooth((u - .3) / .1))
  const tip = smooth((u - .38) / .3), slide = smooth((u - .5) / .35)
  p.turn('heart', 0, 0, rock - 90 * tip)
  p.move('heart', 0, 8.5 * tip)
  p.move('lid', 0, 4 * slide)
  p.turn('lid', 0, 0, -70 * slide)
  for (const s of sides) p.turn('handle_' + side(s), 0, 0, s * 10 * tip)
 }
}

const otterTail = ['tail_0', 'tail_1']
const otter = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'juggle', length: 2.8, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .1), 12 * wave(u, .25) * hold(u, .2, .35, .6, .75))
  p.move('pearl', .4 * wave(u, .3), 0, 0)
  chain(p, otterTail, u, 6)
 },
 walk(p, u) {
  // Otters lope: the back arches as the hind legs reach forward.
  p.move('heart', 0, .6 * breath(2 * u))
  p.turn('heart', 4 * wave(u, 0, 2), 2 * wave(u))
  p.turn('head', -3 * wave(u, 0, 2))
  trot(p, u, 30, 1)
  chain(p, otterTail, u, 6, 4)
 },
 juggle(p, u) {
  const sit = hold(u, .04, .2, .82, .96)
  const toss = [.32, .52, .72].reduce((sum, at) => sum + sin(PI * min(1, max(0, (u - at + .08) / .16))), 0)
  p.turn('heart', 36 * sit)
  p.move('heart', 0, 3.5 * sit, 3 * sit)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -36 * sit)
   p.move('leg_rear_' + side(s), 0, 0, -1.5 * sit)
   p.turn('leg_front_' + side(s), 10 * sit + 14 * toss)
  }
  p.turn('head', -30 * sit - 8 * toss)
  p.move('pearl', 0, 1 * sit + 5 * toss, -9 * sit)
  p.turn('pearl', 0, 180 * toss)
  for (const name of otterTail) p.turn(name, -34 * sit)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 8 * k)
  p.move('pearl', 0, 1.5 * k)
  for (const name of otterTail) p.turn(name, 12 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  lie(p, u, 1.7, 80)
  p.turn('head', -6 * rest, 22 * rest)
  p.move('head', 0, -1 * rest)
  p.move('pearl', 0, -.6 * rest, -1.5 * rest)
  for (const [i, name] of otterTail.entries()) p.turn(name, 6 * rest, [14, 18][i] * rest)
 }
}

const deer = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'graze', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('neck', 2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  for (const s of sides) p.turn('ear_' + side(s), 0, 12 * hold(u, s > 0 ? .7 : .74, s > 0 ? .72 : .76, s > 0 ? .76 : .8, s > 0 ? .8 : .84), 0)
  p.turn('tail', 20 * hold(u, .5, .52, .56, .6))
 },
 walk(p, u) {
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.5 * wave(u, .25))
  p.turn('neck', 3 * wave(u, .1, 2))
  p.turn('head', -3 * wave(u, .1, 2))
  trot(p, u, 18, 1.6)
  p.turn('tail', 8 * wave(u, 0, 2))
 },
 graze(p, u) {
  const k = hold(u, .05, .25, .75, .95), chew = hold(u, .3, .35, .65, .7)
  p.turn('neck', -62 * k)
  p.turn('head', 20 * k + 4 * chew * wave(u, 0, 10))
  p.move('heart', 0, -.4 * k)
  for (const name of quadLegs) p.move(name, 0, .4 * k)
  for (const s of sides) p.turn('leg_front_' + side(s), 0, 0, -s * 6 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, 16 * chew * wave(u, s > 0 ? 0 : .3, 2), 0)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 12 * k)
  p.turn('head', -8 * k, 8 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('tail', 20 * k)
 },
 death(p, u) {
  const fall = smooth(u / .55), rest = smooth((u - .35) / .5)
  lie(p, u, 12, 86)
  p.turn('neck', -34 * rest, 16 * rest)
  p.turn('head', 18 * rest, 8 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 10 * rest)
 }
}

const axolotlTail = ['tail_0', 'tail_1', 'tail_2']
const axolotl = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'smile', length: 2.4, gesture: true}, hit(), death(2)
 ],
 gills(p, amount, phase, u) {
  for (const s of sides) p.turn('gill_' + side(s), 0, 0, s * amount * wave(u, phase + (s > 0 ? 0 : .1)))
 },
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2))
  axolotl.gills(p, 8, .1, u)
  chain(p, axolotlTail, u, 5, 0, .15)
 },
 walk(p, u) {
  // Salamanders swing the spine in an S while diagonal feet step.
  p.turn('heart', 0, 8 * wave(u))
  p.turn('head', 0, -10 * wave(u, .05))
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   const delay = s * e > 0 ? 0 : .5
   p.turn('leg_' + name + '_' + side(s), 0, s * 26 * wave(u, delay), 0)
   p.move('leg_' + name + '_' + side(s), 0, .9 * lift(u, delay))
  }
  axolotl.gills(p, 6, 0, u)
  chain(p, axolotlTail, u, 9, 0, .1)
 },
 smile(p, u) {
  const k = hold(u, .05, .25, .7, .9), pulse = hold(u, .25, .32, .6, .68)
  p.turn('head', 14 * k)
  p.move('heart', 0, .6 * k)
  for (const s of sides) p.turn('gill_' + side(s), -10 * k, 0, -s * (16 * k + 8 * pulse * wave(u, 0, 5)))
  for (const name of axolotlTail) p.turn(name, 0, 10 * pulse * wave(u, 0, 3))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 8 * k, 3 * k)
  p.turn('head', 6 * k)
  for (const s of sides) p.turn('gill_' + side(s), 0, 0, s * 20 * k)
  for (const name of axolotlTail) p.turn(name, 0, -10 * k)
 },
 death(p, u) {
  const fall = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -2 * fall)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   p.move('leg_' + name + '_' + side(s), s * 1.5 * fall, 2 * fall)
   p.turn('leg_' + name + '_' + side(s), 0, -s * e * 30 * fall, 0)
  }
  p.turn('head', -3 * rest, 12 * rest)
  for (const s of sides) p.turn('gill_' + side(s), 0, 0, -s * 30 * rest)
  for (const [i, name] of axolotlTail.entries()) p.turn(name, 0, [10, 14, 16][i] * rest)
 }
}

const shihTzuEars = sides.map(s => 'ear_' + side(s))
const shihTzu = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'shake', length: 2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1), 9 * wave(u, .2) * hold(u, .1, .25, .5, .65))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 3 * wave(u, .15))
  p.turn('topknot', 3 * wave(u, .25), 0, 5 * wave(u, .3))
  p.turn('tail', 0, 12 * wave(u, 0, 4) * hold(u, .7, .75, .88, .94))
 },
 walk(p, u) {
  // Short legs patter under the coat; the robe and ears swing a beat late.
  p.move('heart', 0, .4 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
  trot(p, u, 24, 1.1)
  for (const s of sides) p.turn('ear_' + side(s), 5 * wave(u, .2, 2), 0, -s * 6 * wave(u, .15, 2))
  p.turn('topknot', 6 * wave(u, .2, 2), 0, 4 * wave(u, .3))
  p.turn('tail', 0, 12 * wave(u, .2))
 },
 shake(p, u) {
  // A wet-dog shake that starts at the head and runs down the coat.
  const k = hold(u, .1, .2, .7, .85), r = wave(u, 0, 9)
  p.turn('head', 0, 0, 22 * k * wave(u, 0, 9))
  p.turn('heart', 0, 0, 7 * k * wave(u, .08, 9))
  p.move('heart', 0, .4 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 30 * k * (.5 + .5 * r))
  p.turn('topknot', 0, 0, -20 * k * wave(u, .1, 9))
  p.turn('tail', 0, 20 * k * wave(u, .15, 9))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  for (const s of sides) p.turn('ear_' + side(s), -16 * k, 0, s * 10 * k)
  p.turn('topknot', -14 * k)
  p.turn('tail', -14 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 2.3, 78)
  p.turn('head', -4 * rest, 16 * rest)
  p.turn('topknot', 0, 0, 26 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 8 * rest)
  p.turn('tail', -14 * rest, 20 * rest)
 }
}

const salukiTail = ['tail_0', 'tail_1', 'tail_2']
const saluki = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'bow', length: 2.6, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  p.turn('neck', 2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 4 * wave(u, .2))
  chain(p, salukiTail, u, 5, 2)
 },
 walk(p, u) {
  // A long, level stride: the back stays flat and the ears stream back.
  p.move('heart', 0, .6 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.2 * wave(u, .25))
  p.turn('neck', -6 + 3 * wave(u, .1, 2))
  p.turn('head', 6 - 3 * wave(u, .1, 2))
  trot(p, u, 30, 1.8)
  for (const s of sides) p.turn('ear_' + side(s), -18 + 6 * wave(u, .2, 2), 0, s * 4 * wave(u, .2, 2))
  chain(p, salukiTail, u, 8, 4)
 },
 bow(p, u) {
  // A play bow: chest down, rump high, tail wagging, then a bounce back up.
  const k = hold(u, .06, .26, .7, .9), wag = hold(u, .25, .32, .66, .72)
  p.turn('heart', -16 * k)
  p.move('heart', 0, -2.4 * k, 0)
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 46 * k)
   p.move('leg_front_' + side(s), 0, 2.4 * k, 1 * k)
   p.turn('leg_rear_' + side(s), 16 * k)
   p.move('leg_rear_' + side(s), 0, .2 * k)
   p.turn('ear_' + side(s), 0, 0, s * 12 * wag)
  }
  p.turn('neck', 14 * k)
  p.turn('head', 6 * k, 0, 10 * wag * wave(u, .1, 2))
  for (const [i, name] of salukiTail.entries()) p.turn(name, 14 * k, 22 * wag * wave(u, i * .08, 8))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('neck', 10 * k)
  p.turn('head', -8 * k, 8 * k)
  for (const s of sides) p.turn('ear_' + side(s), -20 * k)
  for (const name of salukiTail) p.turn(name, 14 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 11, 86)
  p.turn('neck', -30 * rest, 14 * rest)
  p.turn('head', 16 * rest, 8 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 10 * rest)
  for (const [i, name] of salukiTail.entries()) p.turn(name, -[10, 6, 0][i] * rest, [8, 10, 12][i] * rest)
 }
}

const pug = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'tilt', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  // A snoring breath swells the chest and rocks the chime.
  p.move('heart', 0, .3 * breath(u))
  p.turn('heart', -1.5 * breath(u))
  p.turn('head', -2 * breath(u) + 1.5 * wave(u, .1), 0)
  p.turn('chime', 6 * wave(u, .15), 0, 4 * wave(u, .3))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 6 * hold(u, s > 0 ? .6 : .64, s > 0 ? .62 : .66, s > 0 ? .66 : .7, s > 0 ? .7 : .74))
  p.turn('tail', 0, 8 * wave(u, 0, 3) * hold(u, .1, .15, .3, .35))
 },
 walk(p, u) {
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -5 * wave(u))
  trot(p, u, 26, 1.2)
  p.turn('chime', 12 * wave(u, .2, 2), 0, 8 * wave(u, .3))
  p.turn('tail', 0, 14 * wave(u, .2, 2))
 },
 tilt(p, u) {
  // The famous head tilt, one side and then the other; the chime answers each turn.
  const left = hold(u, .06, .18, .38, .48), right = hold(u, .5, .6, .8, .92)
  p.turn('head', 4 * (left + right), 0, 24 * left - 24 * right)
  for (const s of sides) p.turn('ear_' + side(s), -10 * (s > 0 ? left : right), 0, 0)
  p.turn('chime', 0, 0, -10 * left + 10 * right + 8 * strike(u, .5, .1) * wave(u, 0, 10))
  p.turn('tail', 0, 16 * wave(u, 0, 6) * hold(u, .2, .3, .8, .9))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  p.turn('chime', -24 * k, 0, 12 * k)
  for (const s of sides) p.turn('ear_' + side(s), -14 * k)
  p.turn('tail', 0, 16 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 2.4, 80)
  p.turn('head', -6 * rest, 16 * rest)
  p.move('head', 0, -.6 * rest)
  p.turn('chime', 0, 0, 20 * rest)
  p.turn('tail', -12 * rest)
 }
}

const pangolinTail = ['tail_0', 'tail_1']
const pangolin = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'curl', length: 3.6, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('head', 4 * wave(u, .1) - 4, 10 * wave(u, .2) * hold(u, .15, .3, .55, .7))
  chain(p, pangolinTail, u, 4, 2)
 },
 walk(p, u) {
  // Pangolins walk nose down with an arched back and the tail held off the ground.
  p.move('heart', 0, .4 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', -6 + 3 * wave(u, .1, 2), -6 * wave(u))
  trot(p, u, 22, 1.2)
  chain(p, pangolinTail, u, 7, 2)
 },
 curl(p, u) {
  // Tuck the head, sweep the tail under and rock once as a glazed ball.
  const k = hold(u, .06, .3, .7, .92), rock = hold(u, .32, .4, .6, .68) * wave(u, 0, 4)
  p.turn('heart', 26 * k + 6 * rock)
  p.move('heart', 0, -1.4 * k)
  p.turn('head', -32 * k)
  p.move('head', 0, -.8 * k, 1.4 * k)
  p.turn('tail_0', -48 * k)
  p.turn('tail_1', -60 * k)
  for (const s of sides) {
   p.turn('leg_front_' + side(s), -40 * k)
   p.turn('leg_rear_' + side(s), 40 * k)
   p.move('leg_front_' + side(s), 0, 1.4 * k, 1.6 * k)
   p.move('leg_rear_' + side(s), 0, 1.4 * k, -1.6 * k)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 6 * k, 0, 3 * k)
  p.turn('head', -14 * k, 8 * k)
  for (const name of pangolinTail) p.turn(name, -8 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, .3, 70)
  p.turn('head', -10 * rest, 18 * rest)
  for (const [i, name] of pangolinTail.entries()) p.turn(name, 4 * rest, [12, 16][i] * rest)
 }
}

const qilin = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'prance', length: 2.4, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('neck', 2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 9 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 10 * hold(u, .7, .72, .76, .8))
  p.turn('tail', 4 * wave(u, .3), 6 * wave(u, .2))
 },
 walk(p, u) {
  // A high-stepping foal trot with the tail streaming.
  p.move('heart', 0, .6 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.4 * wave(u, .25))
  p.turn('neck', 4 * wave(u, .1, 2))
  p.turn('head', -4 * wave(u, .1, 2))
  trot(p, u, 22, 2)
  p.turn('tail', -10 + 6 * wave(u, .2, 2), 8 * wave(u, .2))
 },
 prance(p, u) {
  // Rear onto the hind legs, paw the air twice and land.
  const up = hold(u, .08, .3, .62, .82), paw = hold(u, .28, .34, .58, .64)
  p.turn('heart', 26 * up)
  p.move('heart', 0, 2.2 * up, 2.6 * up)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -26 * up)
   p.move('leg_rear_' + side(s), 0, 0, -.4 * up)
   p.turn('leg_front_' + side(s), 40 * up + 26 * paw * wave(u, s > 0 ? 0 : .5, 4))
   p.turn('ear_' + side(s), -14 * up)
  }
  p.turn('neck', -12 * up)
  p.turn('head', -8 * up)
  p.turn('tail', -30 * up, 10 * paw * wave(u, 0, 4))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 12 * k)
  p.turn('head', -8 * k, 8 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('tail', -16 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 11, 86)
  p.turn('neck', -30 * rest, 16 * rest)
  p.turn('head', 18 * rest, 8 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 12 * rest)
  p.turn('tail', 20 * rest, 14 * rest)
 }
}

// Shared bird legs: hip, shin and a foot that stays level with the ground.
function birdStep(p, u, thighAngle, raise) {
 for (const s of sides) {
  const delay = s > 0 ? 0 : .5
  const thigh = thighAngle * wave(u, delay) + thighAngle * .5 * lift(u, delay), shin = -thighAngle * 1.5 * lift(u, delay)
  p.turn('leg_' + side(s), thigh)
  p.turn('shin_' + side(s), shin)
  p.turn('foot_' + side(s), -thigh - shin)
  p.move('leg_' + side(s), 0, raise * lift(u, delay))
 }
}
const magpie = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .6, loop: true},
  {key: 'peck', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .1 * wave(u, 0, 2))
  p.turn('head', 3 * wave(u, .2), 18 * (hold(u, .1, .14, .3, .34) - hold(u, .5, .54, .7, .74)))
  p.turn('tail', 10 * hold(u, .8, .83, .86, .9) + 2 * wave(u))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
 },
 walk(p, u) {
  // Walk with the head held still, then thrust forward on each step, tail bobbing.
  p.move('heart', 0, .4 * breath(2 * u) - .2)
  const bob = u * 2 % 1
  p.move('head', 0, 0, -1 * smooth(bob / .4) + 1 * smooth((bob - .5) / .5))
  birdStep(p, u, 22, .8)
  p.turn('tail', 6 * wave(u, .2, 2))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(2 * u))
 },
 peck(p, u) {
  // Three quick pecks at a glaze shard, then a proud tail flick.
  const dip = hold(u, .05, .16, .62, .74)
  const taps = [.24, .36, .48].reduce((sum, at) => sum + strike(u, at, .06), 0)
  p.turn('heart', -26 * dip - 8 * taps)
  p.move('heart', 0, -.6 * dip)
  for (const s of sides) {
   p.turn('leg_' + side(s), 26 * dip + 8 * taps)
   p.move('leg_' + side(s), 0, .4 * dip)
  }
  p.turn('head', -20 * dip - 14 * taps)
  p.turn('tail', 18 * dip + 24 * hold(u, .78, .82, .86, .94))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 10 * hold(u, .78, .82, .86, .94))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 6 * k, 0, 6 * k)
  p.turn('head', -10 * k)
  p.turn('tail', 16 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 26 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -1.3 * fold)
  for (const s of sides) {
   p.turn('leg_' + side(s), -40 * fold)
   p.turn('shin_' + side(s), 80 * fold)
   p.turn('foot_' + side(s), -40 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 14 * rest)
  }
  p.turn('head', 20 * rest, 22 * rest)
  p.move('head', 0, -1.6 * rest)
  p.turn('tail', -6 * rest, 10 * rest)
 }
}

const swan = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'spread', length: 3, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('neck', 2 * wave(u))
  p.turn('throat', -2 * wave(u, .1), 4 * wave(u, .15))
  p.turn('head', 2 * wave(u, .2), 8 * wave(u, .2) * hold(u, .1, .25, .5, .65))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 2 * breath(u))
 },
 walk(p, u) {
  // A waddle: the body rolls over each planted foot and the neck counters it.
  p.move('heart', 0, .5 * breath(2 * u))
  p.turn('heart', 0, 4 * wave(u), 5 * wave(u))
  p.turn('neck', -3 * wave(u, .1, 2), 0, -4 * wave(u))
  p.turn('throat', 3 * wave(u, .15, 2))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 22 * wave(u, delay))
   p.move('leg_' + side(s), 0, 1.2 * lift(u, delay))
   p.turn('foot_' + side(s), -22 * wave(u, delay) + 14 * lift(u, delay + .1))
   p.turn('wing_' + side(s), 0, 0, s * 3 * breath(2 * u))
  }
 },
 spread(p, u) {
  // Rise, open the wings wide and bow the neck to the moon.
  const open = hold(u, .06, .3, .7, .92), bow = hold(u, .3, .45, .62, .76)
  p.move('heart', 0, .6 * open)
  p.turn('heart', 6 * open)
  for (const s of sides) p.turn('wing_' + side(s), -8 * open, -s * 8 * open, s * 40 * open + s * 5 * bow * wave(u, 0, 4))
  p.turn('neck', 10 * open - 24 * bow)
  p.turn('throat', -16 * bow)
  p.turn('head', 30 * bow)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('neck', 12 * k)
  p.turn('throat', 8 * k)
  p.turn('head', -10 * k)
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * 20 * k)
 },
 death(p, u) {
  const fold = smooth(u / .5), rest = smooth((u - .35) / .5)
  p.move('heart', 0, -3.2 * fold)
  for (const s of sides) {
   p.turn('leg_' + side(s), -70 * fold)
   p.turn('foot_' + side(s), 70 * fold)
   p.turn('wing_' + side(s), 0, 0, s * 16 * rest)
  }
  p.turn('neck', -50 * rest, 20 * rest)
  p.turn('throat', -10 * rest)
  p.turn('head', 40 * rest)
 }
}

function batWings(p, u, cycles, amount, rest = 0) {
 for (const s of sides) {
  p.turn('wing_' + side(s), 0, 0, s * (amount * wave(u, 0, cycles) + rest))
  p.turn('tip_' + side(s), 0, 0, s * (amount * .6 * wave(u, .1, cycles) + rest * .5))
 }
}
const bat = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'loop', length: 2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', .4 * wave(u, .25), 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .1), 4 * wave(u, .3))
  batWings(p, u, 3, 18, -4)
  p.turn('head', 2 * wave(u, .1), 0)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 8 * hold(u, .5, .53, .57, .6))
  for (const s of sides) p.turn('leg_' + side(s), 6 * wave(u, .2))
 },
 fly(p, u) {
  p.turn('heart', -10 + 3 * wave(u, .25, 2))
  p.move('heart', 0, 1.2 * wave(u, .25, 2))
  batWings(p, u, 2, 30, -4)
  for (const s of sides) p.turn('ear_' + side(s), -14)
  for (const s of sides) p.turn('leg_' + side(s), -30)
 },
 loop(p, u) {
  // A tight backward loop around the lantern light.
  const k = smooth((u - .1) / .7)
  p.turn('heart', 360 * k)
  p.move('heart', 0, 4 * sin(PI * k), 2 * sin(2 * PI * k))
  batWings(p, u, 4, 24 * hold(u, .05, .15, .8, .95), -6)
  for (const s of sides) p.turn('ear_' + side(s), -20 * sin(PI * k))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 10 * k, 0, 16 * k)
  batWings(p, u, 2, 20)
 },
 death(p, u) {
  const sink = smooth(u / .75), flat = smooth((u - .5) / .4)
  p.move('heart', 0, -17 * sink)
  p.turn('heart', -6 * hold(u, 0, .25, .5, .8), 24 * sink)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, -s * (30 * hold(u, 0, .2, .3, .6) - 4 * flat))
   p.turn('tip_' + side(s), 0, 0, -s * 20 * hold(u, .05, .25, .35, .65))
   p.turn('ear_' + side(s), -20 * flat)
   p.turn('leg_' + side(s), -80 * sink)
  }
 }
}

const panda = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'munch', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2 * wave(u, .1), 8 * wave(u, .2) * hold(u, .15, .3, .55, .7))
  p.turn('stem', 0, 6 * wave(u, .3))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 8 * hold(u, .8, .82, .85, .88))
  p.turn('tail', 0, 8 * wave(u, 0, 2))
 },
 walk(p, u) {
  // A heavy, rolling amble with the head swinging low.
  p.move('heart', 0, .4 * breath(2 * u))
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  p.turn('head', -2 + 2 * wave(u, .1, 2), -6 * wave(u))
  trot(p, u, 20, 1.2)
  p.turn('stem', 0, 8 * wave(u, .2))
  p.turn('tail', 0, 8 * wave(u, .2))
 },
 munch(p, u) {
  // Sit back, lift the lotus stem in both paws and chew.
  const sit = hold(u, .04, .22, .8, .96), chew = hold(u, .26, .32, .72, .78)
  p.turn('heart', 30 * sit)
  p.move('heart', 0, 2.8 * sit, 3 * sit)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -30 * sit)
   p.move('leg_rear_' + side(s), 0, 0, -1.4 * sit)
   p.turn('leg_front_' + side(s), 50 * sit + 6 * chew * wave(u, 0, 8), -s * 16 * sit)
  }
  p.turn('head', -24 * sit + 4 * chew * wave(u, 0, 8))
  p.move('stem', 0, 1.2 * sit, 0)
  p.turn('stem', 0, 0, 10 * chew * wave(u, 0, 4))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  p.turn('stem', 0, 0, -20 * k)
  p.turn('tail', 0, 12 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 3, 80)
  p.turn('head', -6 * rest, 18 * rest)
  p.move('head', 0, -.8 * rest)
  p.turn('stem', 0, 30 * rest)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 10 * rest)
 }
}

const catTail = ['tail_0', 'tail_1', 'tail_2']
const cat = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'beckon', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  chain(p, catTail, u, 8, 3, .14)
 },
 walk(p, u) {
  // A cat's walk: small level steps, head steady and the tail held up.
  p.move('heart', 0, .3 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.2 * wave(u, .25))
  p.turn('head', 1.5 * wave(u, .1, 2), -3 * wave(u))
  trot(p, u, 24, 1.1)
  chain(p, catTail, u, 6, 4, .1)
 },
 beckon(p, u) {
  // Sit up like the shrine figure and wave the cobalt paw three times.
  const sit = hold(u, .04, .2, .82, .96), wave3 = hold(u, .24, .3, .74, .8)
  p.turn('heart', 32 * sit)
  p.move('heart', 0, 1.6 * sit, 2.6 * sit)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -32 * sit)
   p.move('leg_rear_' + side(s), 0, 0, -1.2 * sit)
  }
  p.turn('leg_front_left', 32 * sit)
  p.turn('leg_front_right', 32 * sit + 70 * wave3 + 30 * wave3 * (wave(u, .05, 6) + 1) / 2)
  p.turn('head', -30 * sit, 0, 8 * wave3)
  for (const name of catTail) p.turn(name, -30 * sit)
  chain(p, catTail, u, 6 * sit, 0, .14)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  for (const name of catTail) p.turn(name, 12 * k, 10 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 3, 80)
  p.turn('head', -6 * rest, 18 * rest)
  p.move('head', 0, -.6 * rest)
  for (const [i, name] of catTail.entries()) p.turn(name, -[30, 30, 20][i] * rest, [14, 22, 24][i] * rest)
 }
}

// Court machines.
const pop = t => min(1, 5 * t) * (1 - t) * 1.2
function puffs(p, names, u, {cycles = 1, strength = 1, travel = [0, 0, 0]} = {}) {
 names.forEach((name, i) => {
  const t = ((cycles * u + i / names.length) % 1 + 1) % 1
  p.grow(name, max(0, strength * pop(t)))
  p.move(name, ...travel.map(v => v * t))
 })
}
const fall = (u, from, span) => min(1, max(0, (u - from) / span)) ** 2
const easeOut = (u, span) => 1 - (1 - min(1, u / span)) ** 2
const droplets = [0, 1, 2].map(i => 'drop_' + i)
const pairTassels = sides.map(s => 'tassel_' + side(s))

const censer = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'incense', length: 3, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 4 * wave(u, .1), 2 * wave(u, .35))
  p.turn('rotor', 0, 1080 * u)
  for (const s of sides) p.turn('pod_' + side(s), 4 * wave(u, .3 + s * .1))
  swing(p, pairTassels, u, 6, 4)
  puffs(p, droplets, u, {cycles: 2, strength: .9, travel: [0, -9, 0]})
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -12, 0, 2.5 * wave(u))
  p.turn('rotor', 0, 720 * u)
  for (const s of sides) p.turn('pod_' + side(s), 16 + 2 * wave(u, s * .25))
  pairTassels.forEach((name, i) => p.turn(name, -16 + 4 * wave(u, .2 + i * .1), 0, 3 * wave(u, .3)))
  puffs(p, droplets, u, {cycles: 2, strength: 1, travel: [0, -8, 7]})
 },
 incense(p, u) {
  const k = hold(u, .08, .3, .7, .92)
  p.move('heart', 0, 4 * k + .6 * wave(u, 0, 3))
  p.turn('heart', 0, 360 * smooth((u - .2) / .6), 0)
  p.turn('rotor', 0, 360 * (3 * u + 3 * smooth(u)))
  for (const s of sides) p.turn('pod_' + side(s), -22 * k)
  for (const s of sides) p.turn('tassel_' + side(s), 0, 0, s * 22 * k + 3 * wave(u, .2, 3))
  puffs(p, droplets, u, {cycles: 4, strength: 1 + .6 * k, travel: [0, -11, 0]})
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 10 * k, 0, 12 * k)
  p.turn('rotor', 0, 360 * u)
  for (const s of sides) p.turn('tassel_' + side(s), 14 * k, 0, s * 8 * k)
  puffs(p, droplets, u, {cycles: 1, strength: .8, travel: [0, -8, 0]})
 },
 death(p, u) {
  const drop = fall(u, 0, .45), tip = smooth((u - .4) / .25)
  p.turn('heart', 8 * hold(u, 0, .12, .2, .4), 30 * drop, 12 * tip - 2 * strike(u, .7, .1))
  p.turn('rotor', 0, 720 * easeOut(u, .55))
  for (const s of sides) {
   p.turn('pod_' + side(s), -10 * drop)
   p.turn('tassel_' + side(s), 0, 0, s * 70 * smooth(u / .4))
  }
  puffs(p, droplets, u, {cycles: 2, strength: 1 - smooth(u / .3), travel: [0, -6, 0]})
  p.land(drop)
 }
}

const gimbal = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'drift', length: 2, loop: true, travel: true},
  {key: 'level', length: 3, gesture: true}, hit(), death(2)
 ],
 rings(p, outer, inner) {
  p.turn('ring_outer', outer)
  p.turn('ring_inner', 0, inner)
 },
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2), 3 * wave(u), 2 * wave(u, .45))
  gimbal.rings(p, 360 * u, -720 * u)
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 3 * wave(u))
  gimbal.rings(p, 720 * u, -1080 * u)
 },
 level(p, u) {
  const spin = smooth(u / .45), flare = strike(u, .55, .1)
  p.move('heart', 0, 3 * hold(u, .1, .45, .75, 1) + 1.2 * flare)
  p.turn('heart', 0, 0, 3 * flare * wave(u, 0, 12))
  gimbal.rings(p, 720 * spin, -1080 * spin)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 14 * k, 0, 10 * k)
  gimbal.rings(p, 360 * u, -360 * u)
 },
 death(p, u) {
  const drop = fall(u, 0, .5), lean = smooth((u - .5) / .25)
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45), 20 * drop, 45 * lean - 3 * strike(u, .78, .08))
  gimbal.rings(p, 360 * easeOut(u, .5), -540 * easeOut(u, .5))
  p.land(drop)
 }
}

const mists = [0, 1, 2].map(i => 'mist_' + i)
const sampan = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'glide', length: 1, loop: true, travel: true},
  {key: 'twirl', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, 2 + .8 * wave(u))
  p.turn('heart', 1.2 * wave(u, .25), 0, 1.5 * wave(u, .4))
  p.turn('wheel', -720 * u)
  puffs(p, mists, u, {cycles: 2, travel: [0, -2, 6]})
 },
 glide(p, u) {
  p.move('heart', 0, 2 + .5 * wave(u, 0, 2))
  p.turn('heart', -3, 0, 2 * wave(u))
  p.turn('wheel', -720 * u)
  puffs(p, mists, u, {cycles: 2, strength: 1.1, travel: [0, -2, 8]})
 },
 twirl(p, u) {
  const k = smooth((u - .1) / .7), bank = hold(u, .08, .25, .65, .9)
  p.move('heart', 0, 2 + 1.5 * bank + .6 * wave(u, 0, 2))
  p.turn('heart', 0, 360 * k, 14 * bank)
  p.turn('wheel', -360 * (2 * u + 3 * smooth(u)))
  puffs(p, mists, u, {cycles: 3, strength: 1 + .5 * bank, travel: [0, -2, 6]})
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 2, 2 * k)
  p.turn('heart', 8 * k, 0, 10 * k)
  p.turn('wheel', -360 * u)
  puffs(p, mists, u, {travel: [0, -2, 6]})
 },
 death(p, u) {
  const sink = smooth(u / .5), tip = strike(u, .5, .1), rest = smooth((u - .5) / .3)
  p.move('heart', 0, 2 * (1 - sink))
  p.turn('heart', -3 * tip + 2 * rest, 30 * sink, 7 * tip + 5 * rest)
  p.turn('wheel', -720 * easeOut(u, .6))
  puffs(p, mists, u, {cycles: 2, strength: 1 - smooth(u / .4), travel: [0, -2, 6]})
  p.land(sink)
 }
}

const potWheels = ['front', 'rear'].flatMap(name => sides.map(s => 'wheel_' + name + '_' + side(s)))
const steam = [0, 1, 2].map(i => 'steam_' + i)
const teapot = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'pour', length: 3, gesture: true}, hit(), death(2)
 ],
 wheels(p, angle) {
  for (const name of potWheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('spout', .9 * wave(u))
  puffs(p, steam, u, {cycles: 2, strength: .8, travel: [0, 7, -2]})
  p.land(1, /wheel_/)
 },
 roll(p, u) {
  teapot.wheels(p, -360 * u)
  p.turn('spout', 1.2 * wave(u, .2))
  puffs(p, steam, u, {travel: [0, 7, 2]})
  p.land(1, /wheel_/)
 },
 pour(p, u) {
  const tilt = hold(u, .1, .3, .7, .9)
  p.turn('heart', -12 * tilt)
  p.turn('spout', -10 * tilt)
  teapot.wheels(p, 20 * tilt)
  puffs(p, steam, u, {cycles: 4, strength: 1 + .8 * tilt, travel: [0, 7 + 5 * tilt, -3]})
  p.land(1, /wheel_front/)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  teapot.wheels(p, 30 * k)
  puffs(p, steam, u, {travel: [0, 6, 0]})
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), over = fall(u, .2, .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * over - 4 * strike(u, .6, .07))
  p.turn('spout', -8 * smooth(u / .5))
  teapot.wheels(p, -40 * smooth(u / .6))
  puffs(p, steam, u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [0, 6, 0]})
  p.land()
 }
}

const bell = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'ring', length: 2.6, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('foot', 0, 1.2 * breath(u))
  p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
  p.land(1, /foot/)
 },
 hop(p, u) {
  const crouch = strike(u, 0, .16) + strike(u, 1, .16), push = hold(u, .08, .22, .5, .8)
  const air = sin(PI * min(1, max(0, (u - .12) / .76)))
  p.move('foot', 0, 1.3 * crouch - 3 * push)
  p.turn('heart', -6 * air + 4 * crouch)
  p.turn('foot', 6 * air)
  p.land(1, /foot/)
  p.move('heart', 0, 7 * air)
 },
 ring(p, u) {
  const k = hold(u, .06, .18, .72, .9), rock = k * wave(u, 0, 5)
  p.move('foot', 0, .8 * k)
  p.turn('heart', 0, 0, 12 * rock)
  p.turn('foot', 0, 0, -12 * rock)
  p.land(1, /foot/)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('foot', 0, 1.3 * k)
  p.turn('heart', 9 * k, 0, 8 * k)
  p.land(1, /foot/)
 },
 death(p, u) {
  const sag = smooth(u / .3), over = fall(u, .3, .3)
  p.move('foot', 0, 1.2 * sag)
  p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * over - 3 * strike(u, .64, .07))
  p.land()
 }
}

const strider = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
  {key: 'chime', length: 2.6, gesture: true}, hit(), death(2.2)
 ],
 knees(p, bend) {
  for (const s of sides) {
   p.turn('leg_' + side(s), bend)
   p.turn('shin_' + side(s), -2 * bend)
  }
 },
 idle(p, u) {
  strider.knees(p, 4 * breath(u))
  p.turn('heart', wave(u, .3), 4 * wave(u, .1), wave(u, .45))
  p.turn('vane', 0, 720 * u)
  swing(p, pairTassels, u, 5, 4)
  p.land(1, /shin_/)
 },
 walk(p, u) {
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 14 * up)
   p.turn('shin_' + side(s), -30 * up)
  }
  p.turn('vane', 0, 720 * u)
  pairTassels.forEach((name, i) => p.turn(name, -10 + 5 * wave(u, .2 + i * .5, 2)))
  p.land(1, /shin_/)
 },
 chime(p, u) {
  const k = hold(u, .06, .22, .7, .88)
  strider.knees(p, 10 * k)
  p.turn('heart', -12 * k, 0, 1.2 * k * wave(u, 0, 8))
  p.turn('vane', 0, 360 * (2 * u + 4 * smooth(u)))
  for (const s of sides) p.turn('tassel_' + side(s), 12 * k + 6 * k * wave(u, s * .1, 4), 0, s * 6 * k)
  p.land(1, /shin_/)
 },
 hit(p, u) {
  const k = breath(u)
  strider.knees(p, 9 * k)
  p.turn('heart', 7 * k, -5 * k)
  p.turn('vane', 0, 180 * u)
  for (const s of sides) p.turn('tassel_' + side(s), 12 * k)
  p.land(1, /shin_/)
 },
 death(p, u) {
  const buckle = smooth(u / .3), over = fall(u, .25, .32)
  strider.knees(p, 22 * buckle - 12 * over)
  p.turn('heart', -6 * hold(u, 0, .1, .18, .3) - 82 * over + 3 * strike(u, .6, .07), 25 * over)
  for (const s of sides) p.turn('leg_' + side(s), 14 * over)
  p.turn('vane', 0, 360 * easeOut(u, .6))
  p.land()
 }
}

export const motions = {
 ziggurat_maw: maw, tassel_crane: crane, ribbon_koi: koi, glaze_darter: darter,
 lotus_oracle: oracle, lilypad_toad: toad, kiln_hatchling: hatchling, scroll_snail: snail,
 gate_lion: lion, mortar_hare: hare,
 lotus_pekingese: pekingese, temple_chow: chow, moon_moth: moth, pool_terrapin: terrapin,
 glaze_peacock: peacock, moon_fox: fox, vase_hopper: vase, pearl_otter: otter,
 lotus_deer: deer, frill_axolotl: axolotl,
 topknot_shih_tzu: shihTzu, moon_saluki: saluki, chime_pug: pug, tile_pangolin: pangolin,
 qilin_foal: qilin, cobalt_magpie: magpie, lotus_swan: swan, lantern_bat: bat,
 porcelain_panda: panda, beckon_cat: cat,
 censer_rotor: censer, moon_gimbal: gimbal, paddle_sampan: sampan, teapot_buggy: teapot,
 bell_hopper: bell, pagoda_strider: strider
}
for (const product of products) if (product.kart) motions[product.id] = kartMotion(product)
export const alias = (id, find) => motions[id].clips.find(find)?.key
export const travel = id => alias(id, c => c.travel || c.key === 'walk')
export const gesture = id => alias(id, c => c.gesture)
export const triggers = id => motions[id].clips.filter(c => c.trigger).map(c => c.key)

const tidy = values => values.map(n => +n.toFixed(3) || 0)
export function animate(id) {
 const motion = motions[id]
 return Object.fromEntries(motion.clips.map(({key, length, loop = 'hold_on_last_frame'}) => {
  const step = length <= 1 || id === 'glaze_darter' ? .05 : .1
  const count = Math.round(length / step)
  const bones = {}
  for (let i = 0; i <= count; i++) {
   const p = poser()
   motion[key](p, loop === true ? i % count / count : i / count)
   if (p.landing) settle(id, p)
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
  const time = motion.clips.find(c => c.key === key).layer && layers[key]?.time
  return ['animation.modelling.' + id + '.' + key, {animation_length: length, loop, ...(time ? {anim_time_update: time} : {}), bones}]
 }))
}
