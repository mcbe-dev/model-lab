import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, ramp, shade, hash} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look} from '../moves.mjs'

const {cos, PI, max} = Math
const ivory = ramp('96604a c08a68 dfb28e f1d1ae f9e6cc fdf3e2 fffcf5')
const pink = ramp('a34a58 c9656f e58b8c f3aea3 f9cdbd')

// A layer of long white hair: a lit crown, warm middle and a peach hem in ragged
// locks, so every layer stands off the one below it.
const fluff = (crown, middle, hem, {deep = 2, ...options} = {}) => coat((x, y, z, f) => {
 if (f.side === 4) return [ivory, crown - .3, .9]
 if (f.side === 5) return [ivory, hem]
 const drift = (y - f.at[1]) * 1.6, below = f.H - 1 - f.y + drift
 return below < deep ? [ivory, hem, .5] : [ivory, below > f.H - 3 ? crown : middle, .8]
}, {length: 6, share: .5, ...options})
const back = fluff(5.1, 4.2, 3)
const mane = fluff(5.4, 4.4, 2.8, {deep: 3})
const bib = fluff(4.6, 4.8, 3)
const haunch = fluff(5.1, 4.3, 2.9, {deep: 3, rim: .8})
const checks = f => (f.x >> 1) + (f.y >> 1) & 1
const leg = coat((x, y, z, f) => [ivory, f.side > 3 ? 3.6 + checks(f) : y > 7 ? 3.4 : 4.6, .9], {length: 4, share: .5, rim: .9})
const plume = fluff(5.4, 4.6, 3, {length: 5, share: .6})
const cheek = fluff(5.2, 4.8, 2.8, {length: 5})
const skull = coat((x, y) => [ivory, y > 32 ? 4.6 : 5, .8], {length: 5, share: .4})
const face = drawn(skull, {1: `
 ............
 ...s....s...
 .swws..swws.
 ...ssssss...
 ....ssss....
 ............
 .k........k.
 .pp......pp.
 ............`}, {s: [ivory, 3.6], w: [ivory, 6], k: [ivory, 2], p: [pink, 4]})
const muzzle = coat((x, y, z, f) => [ivory, f.side === 3 ? 3.6 + checks(f) : 5.4, .7], {length: 4, share: .4, edge: false})
// The black lip line climbs at its back end: the smile of the breed.
const root = drawn(muzzle, {0: `
 k..
 kk.
 .kk
 sss`, 1: `
 ........
 k......k
 kk....kk
 ........`, 2: `
 ..k
 .kk
 kk.
 sss`}, {k: ['black', 1], s: [ivory, 3]})
const snout = drawn(muzzle, {
 0: `
  .....
  ..s..
  kkkkk`,
 1: `
  ......
  ..kk..
  kkkkkk`,
 2: `
  .....
  ..s..
  kkkkk`,
 5: `
  mmmmmm
  mmmmmm
  mmmmmm
  mmmmmm
  kkkkkk`
}, {k: ['black', 1], s: [ivory, 4], m: [pink, 0]})
const chin = drawn(coat((x, y, z, f) => [ivory, f.side === 5 ? 4 + checks(f) : 4.4, .8], {length: 3, share: .5, edge: false}), {4: `
 mmmmm
 mmmmm
 mmmmm
 mmmmm
 .....`}, {m: [pink, 0]})
const nose = drawn(() => shade('black', 2), {1: `
 hhk
 kdd`, 4: `
 hhh`}, {h: ['black', 4], k: ['black', 2], d: ['black', 0]})
const tongue = f => shade(pink, (f.side === 4 ? 3 : f.side === 5 ? 1 : 2) - (f.side === 4 && f.x === 1 ? 1 : 0))
// Dark rims run down the outer corners, and the lower lids lift in a smile.
const lids = {k: ['black', 1], w: ['glow', 4], g: ['glow', 2], d: ['glow', 1], s: [ivory, 4]}
const rim = f => shade('black', 1 + (f.x + f.y) % 2)
const eye_right = drawn(rim, {1: `
 kkk
 kwg
 sgd`}, lids)
const eye_left = drawn(rim, {1: `
 kkk
 wgk
 gds`}, lids)
const ear = drawn(coat(() => [ivory, 4.2], {length: 4, share: .5}), {1: `
 .ppp.
 spqps
 sqqqs`}, {s: [ivory, 5], p: [pink, 3], q: [pink, 2]})

// Ragged hem of long hair, cut out of a flat sheet.
const jags = [2, 0, 1, 3, 1, 0, 2, 1, 3, 0, 1, 2]
const fringe = f => {
 const end = f.H - jags[f.x % 12]
 if (f.side > 3 || f.W === 0 || f.y >= end) return
 return shade(ivory, f.y > end - 2 ? 2.6 : 3.6 + (hash(f.x >> 1, 0, 3) > .5 ? 1 : 0))
}

// Orange webbing with a light and a dark seam and brass rivets between them.
const web = f => {
 const {side, x, y, W, H} = f, [along, across, wide] = W > H ? [x, y, H] : [y, x, W]
 if (side > 3) return shade('cloth', (side === 4 ? 4 : 1) + (x + y) % 2)
 if (across === 1 && along % 4 === 1) return shade('brass', 4)
 return shade('cloth', across === 0 ? 5 : across === wide - 1 ? 1 : 3)
}
const buckle = drawn(f => shade('brass', 2 + (f.x + f.y) % 2), {0: `
 lhhhb
 hkokb
 hkokb
 hkokb
 bbbbd`, 2: `
 lhhhb
 hkokb
 hkokb
 hkokb
 bbbbd`}, {l: ['brass', 4], h: ['brass', 3], b: ['brass', 2], d: ['brass', 1], k: ['strap', 0], o: ['cloth', 4]})
const bell = f => shade('brass', 2 + (f.side === 4 ? 1 : f.side === 5 ? -1 - (f.x + f.y) % 2 : 0) + (f.x < f.W / 3 ? 1 : f.x > f.W * .7 ? -1 : 0))
const boot = drawn(f => shade('cloth', 3 + (f.side === 4 ? 1 : 0)), {
 0: `
  ooooshh
  oooosoh
  kkkkkkk`,
 1: `
  hhhhh
  ohhoo
  kkkkk`,
 2: `
  hhsoooo
  hosoooo
  kkkkkkk`,
 3: `
  ooooo
  odddo
  kkkkk`,
 4: `
  ooooo
  ooooo
  ooooo
  ooooo
  sssss
  hhoho
  hhhho`,
 5: `
  kkkkk
  jjjjj
  kkkkk
  jjjjj
  kkkkk
  jjjjj
  kkkkk`
}, {o: ['cloth', 3], h: ['cloth', 5], d: ['cloth', 1], s: ['strap', 1], k: ['strap', 1], j: ['strap', 3]})
// A dark ankle strap with a brass stud under a turned-down orange cuff.
const cuff = f => {
 if (f.side > 3) return shade('cloth', (f.side === 4 ? 5 : 1) - (f.x + f.y >> 1) % 2)
 if (!f.y) return shade('cloth', f.x % 3 === 2 ? 4 : 5)
 return f.x === 2 ? shade('brass', 4) : shade('strap', f.x % 2 ? 1 : 2)
}

export function model(creature) {
 const {bone, box, beam} = creature('sled_samoyed', {
  story: 'A samoyed in orange booties leads the sled team. It smiles at every storm, and the bell on its harness tells the others where to turn.',
  role: 'Creature', health: 30, collision: {width: 1, height: 1.8}, yaw: .74, pitch: .2, runs: true,
  paints: {back, mane, bib, haunch, leg, plume, skull, face, root, snout, chin, nose, tongue, eye_left, eye_right, ear, cheek, fringe, web, buckle, bell, boot, cuff}
 })
 bone('heart', 0, 15, 8, 'root')
 box('back', 0, 17.4, 4.6, 11, 10, 9)
 box('back', 0, 17.8, 10.4, 12, 12, 7)
 box('back', 0, 24, 9.2, 9, 2, 8)
 for (const s of sides) box('haunch', s * 3.4, 16, 14.2, 5, 8, 3, {pitch: -8, yaw: s * 10})
 for (const s of sides) {
  bone('skirt_' + side(s), s * 4.8, 12.8, 3, 'heart')
  box('fringe', s * 4.8, 11, 4, 0, 5, 7)
 }

 bone('chest', 0, 17, 0)
 box('back', 0, 17.6, -4.5, 12, 13, 11)
 box('mane', 0, 25, -2.8, 10, 4, 9, {pitch: 18})
 box('bib', 0, 14.2, -11, 8, 9, 4, {pitch: 8})
 box('web', 0, 17.4, 1.6, 13, 15, 3)
 box('web', 0, 17.7, -5.6, 13, 3, 16)
 for (const s of sides) box('buckle', s * 6.8, 17.8, 1.6, 1, 5, 5)
 box('brass', 0, 25.4, 1.6, 3, 2, 1)

 bone('neck', 0, 21, -7, 'chest')
 box('mane', 0, 21.6, -12, 12, 6, 5, {pitch: 12})
 box('mane', 0, 26.6, -9, 13, 12, 7, {pitch: 4})
 for (const s of sides) {
  bone('ruff_' + side(s), s * 6, 28, -8.4, 'neck')
  box('mane', s * 7, 23, -8.6, 4, 10, 8, {roll: s * 9})
 }

 bone('bell', 0, 17.6, -14, 'chest')
 box('brass', 0, 17.2, -14.2, 3, 2, 1)
 box('bell', 0, 15.4, -14.8, 3, 1, 3)
 box('bell', 0, 13.6, -14.8, 4, 3, 4)
 box('bell', 0, 11.8, -14.8, 5, 1, 5)

 bone('head', 0, 25, -11, 'neck')
 box('face', 0, 28.5, -16, 12, 9, 9)
 box('skull', 0, 33.4, -15.6, 9, 2, 7)
 box('root', 0, 26.5, -21.2, 8, 4, 3)
 box('snout', 0, 26.6, -23.9, 6, 3, 5)
 box('nose', 0, 28, -26.7, 3, 2, 1)
 for (const s of sides) box('cheek', s * 6.4, 26.4, -15, 3, 8, 7, {roll: s * 12})
 bone('eyes', 0, 29.4, -20.6, 'head')
 for (const s of sides) box('eye_' + side(s), s * 3.5, 29.4, -20.3, 3, 3, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.4, 32.6, -15, 'head')
  box('ear', s * 4.9, 34, -15, 5, 3, 3, {roll: -s * 12, pivot: [s * 4.6, 32.6, -15]})
  box('skull', s * 5, 35.8, -14.8, 3, 1, 2, {roll: -s * 12, pivot: [s * 4.6, 32.6, -15]})
 }
 bone('jaw', 0, 25, -20.4, 'head')
 box('chin', 0, 23.8, -22.9, 5, 2, 5, {pitch: -7})
 bone('tongue', 0, 25, -23.4, 'jaw')
 box('tongue', 0, 24.8, -24.6, 3, 1, 4, {pitch: -14})
 box('tongue', 0, 23.6, -26.6, 3, 1, 2, {pitch: -50})

 // The plume climbs off the rump, rolls over the back and falls to one side.
 const curl = [[0, 21.6, 12.6], [0, 27.4, 15.4], [.8, 31.6, 11.8], [3.8, 31.6, 7.2], [8.8, 27.4, 6.6]]
 for (const [i, [w, h]] of [[6, 6], [8, 7], [7, 7], [5, 5]].entries()) {
  bone('tail_' + i, ...curl[i], i ? 'tail_' + (i - 1) : 'heart')
  beam('plume', curl[i], curl[i + 1], w, h, 2)
 }
 box('plume', 10, 25.8, 6.4, 3, 3, 3, {roll: 20, yaw: 10})

 for (const s of sides) {
  const x = s * 4
  bone('leg_front_' + side(s), x, 17, -6.5, 'chest')
  box('haunch', x + s * .5, 12.9, -5.4, 5, 9, 6)
  bone('shin_front_' + side(s), x, 10.4, -3.8, 'leg_front_' + side(s))
  box('leg', x, 8.2, -5, 4, 10, 4)
  bone('paw_front_' + side(s), x, 3, -6, 'shin_front_' + side(s))
  box('boot', x, 1.5, -7, 5, 3, 7)
  box('cuff', x, 3.8, -5.4, 6, 2, 6)

  bone('leg_rear_' + side(s), x, 17, 9.5, 'heart')
  box('haunch', x + s * .8, 15, 9, 5, 8, 8)
  bone('shin_rear_' + side(s), x, 11, 6.2, 'leg_rear_' + side(s))
  beam('leg', [x, 11, 6.6], [x, 6.4, 12], 4, 5, 1)
  bone('hock_rear_' + side(s), x, 6.4, 12, 'shin_rear_' + side(s))
  box('leg', x, 5.2, 11.6, 4, 5, 4)
  bone('paw_rear_' + side(s), x, 3, 11, 'hock_rear_' + side(s))
  box('boot', x, 1.5, 10, 5, 3, 7)
  box('cuff', x, 3.8, 11.6, 6, 2, 6)
 }
}

const strand = (freq, damp, limit, more) => ({freq, damp, limit, ...more})
export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .8, loop: true, rate: 1.13}, {key: 'run', length: .55, loop: true, rate: 4.46},
  {key: 'shake', length: 3.4, gesture: true}, hit(), death(2.4)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: strand(5, .6, 11, {slack: .1}), ear_right: strand(5, .6, 11, {slack: .1}),
  ruff_left: strand(3.6, .35, 14, {slack: 0}), ruff_right: strand(3.6, .35, 14, {slack: 0}),
  tail_0: strand(3, .6, 12, {slack: 0}), tail_1: strand(2.8, .5, 14, {slack: 0}), tail_2: strand(3, .5, 14, {slack: .1}), tail_3: strand(3.4, .6, 14, {slack: .2, thick: 3}),
  bell: strand(1.8, .25, 50, {hang: 1, slack: .2, thick: 2})
 },
 // A wag starts at the root of the tail and runs out to its tip.
 wag(p, swing, delay = 0) {
  for (let i = 0; i < 4; i++) p.turn('tail_' + i, 0, (i ? 2 : 5) * swing(i * .07 + delay), -(i ? 3 : 9) * swing(i * .07 + delay))
 },
 pant(p, u, cycles, open = 1) {
  p.turn('jaw', -open * (3 + 3 * breath(cycles * u)))
  p.turn('tongue', -open * 5 * breath(cycles * u - .15))
 },
 idle(p, u, t) {
  const tilt = look(u, .14, .2, .42, .52), glance = look(u, .6, .67, .82, .93)
  p.move('heart', .4 * wave(u, .05), -.2 * breath(u))
  p.turn('heart', 0, 0, -.8 * wave(u, .05))
  p.turn('chest', .9 * breath(u), 0, .5 * wave(u, .05))
  p.turn('neck', 2 * tilt, 6 * tilt - 7 * glance, 4 * tilt)
  p.turn('head', 3 * tilt - 1.2 * breath(u), 8 * tilt - 14 * glance, 15 * tilt - 4 * glance)
  p.turn('ruff_left', 0, 0, 7 * glance)
  p.turn('ruff_right', 0, 0, -5 * tilt)
  p.turn('ear_left', 0, 0, 10 * bump(u, .7, .025) + 8 * bump(u, .76, .025))
  p.turn('ear_right', -10 * bump(u, .25, .03))
  const joy = .35 + .65 * hold(u, .16, .24, .42, .56)
  motion.wag(p, delay => joy * wave(u, delay, 8))
  motion.pant(p, u, 8, 1 - .8 * hold(u, .12, .18, .4, .5))
  blink(p, t, [.5, 2.3, 3.5], .25 * hold(u, .2, .26, .42, .5))
 },
 walk(p, u) {
  gait(p, u, {order: gaits.walk, stride: 9, rise: 2.4, duty: .62, front: {rise: 2.6, tuck: 26}, rear: {rise: 2}})
  p.move('heart', .5 * wave(u, .05), -.4 + .35 * wave(u, .2, 2))
  p.turn('heart', .8 * wave(u, .08, 2), 2.6 * wave(u, .3), 2 * wave(u, .05))
  p.turn('chest', -.8 * wave(u, .2, 2), -4 * wave(u, .3), -1.6 * wave(u, .1))
  p.turn('neck', 4 + 1.8 * wave(u, .3, 2), 1.4 * wave(u, .3))
  p.turn('head', 1 - 1.6 * wave(u, .4, 2), 1.6 * wave(u, .3), 1.6 * wave(u, .1))
  p.turn('tail_0', 4 * wave(u, .3, 2), 0, 5 * wave(u, .2))
  p.turn('tail_1', 3 * wave(u, .42, 2), 0, 3 * wave(u, .28))
  p.turn('tail_2', 2 * wave(u, .54, 2))
  motion.pant(p, u, 2)
 },
 // Gathered in the air at .95, stretched as the hind legs push off at .4.
 run(p, u) {
  const bend = cos(2 * PI * (u - .95)), late = cos(2 * PI * (u - 1.03))
  gait(p, u, {order: gaits.gallop, stride: 11, rise: 3.4, duty: .28, front: {tuck: 36}})
  p.move('heart', 0, .5 + 1.6 * cos(2 * PI * (u - .98)))
  p.turn('heart', 7 * bend - 1)
  p.turn('chest', -11 * bend + 1)
  p.turn('neck', -6 + 6 * late)
  p.turn('head', 6 - 1 * late)
  for (const s of sides) p.turn('ear_' + side(s), 26, 0, s * 8)
  p.turn('tail_0', 40 - 6 * late)
  p.turn('tail_1', 40 - 7 * cos(2 * PI * (u - 1.12)))
  p.turn('tail_2', 26 - 8 * cos(2 * PI * (u - 1.2)))
  p.turn('tail_3', 10)
  motion.pant(p, u, 1, 1.4)
 },
 // A wave of rolls runs from the nose to the tail and dies away on the way.
 shake(p, u, t) {
  const brace = hold(u, .03, .16, .66, .78), content = hold(u, .72, .8, .9, 1)
  const roll = (from, to, delay) => hold(u, from, from + .07, to - .2, to) * wave(u, delay, 11)
  p.move('heart', 0, -1.4 * brace)
  p.turn('heart', 0, 0, 5 * roll(.27, .7, .2))
  p.turn('chest', -4 * brace, 0, 6 * roll(.21, .64, .12))
  p.turn('neck', -12 * brace + 4 * content, 0, 7 * roll(.16, .58, .06))
  p.turn('head', -6 * brace + 8 * content, 5 * roll(.14, .56, .1), 18 * roll(.14, .56, 0) + 5 * content)
  for (const s of sides) p.turn('ear_' + side(s), 12 * brace, 0, s * 10 * brace)
  p.turn('tail_0', -4 * brace, 0, 12 * roll(.33, .78, .3))
  p.turn('tail_1', 0, 0, 10 * roll(.36, .8, .36))
  p.turn('tail_2', 0, 0, 8 * roll(.38, .82, .42))
  for (const s of sides) for (const [end, z] of [['front', -1], ['rear', 1]]) p.step(end + '_' + side(s), s * 1.2 * brace, 0, z * .8 * brace)
  motion.wag(p, delay => .8 * content * wave(u, delay, 8))
  motion.pant(p, u, 8, content + .3 * (1 - brace) * (1 - content))
  p.turn('jaw', 5 * brace)
  blink(p, t, [], max(brace, .55 * content))
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1.6 * k, 2 * k)
  p.turn('heart', 5 * k, -3 * k)
  p.turn('neck', 8 * k)
  p.turn('head', -8 * k, 6 * k, 5 * k)
  p.turn('jaw', -12 * k)
  for (const s of sides) p.turn('ear_' + side(s), 28 * k, 0, s * 12 * k)
  p.turn('tail_0', 12 * k)
  p.turn('tail_1', 8 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  const kneel = ease(u, .05, .32), sink = ease(u, .2, .52), rest = ease(u, .52, .84), fall = ease(u, .4, .86)
  p.limp(ease(u, .5, .9))
  p.move('heart', 0, -8.2 * sink)
  p.turn('heart', -14 * kneel * (1 - sink))
  p.turn('chest', -1.5 * rest)
  p.turn('neck', -6 * kneel - 18 * rest)
  p.turn('head', 10 * kneel * (1 - rest) + 12 * rest, 4 * rest, 7 * rest)
  p.turn('jaw', -10 * hold(u, .05, .2, .4, .7) + 4 * rest)
  for (const s of sides) {
   p.step('front_' + side(s), s * (.6 * kneel + 1.4 * sink), 0, -5 * kneel - 7.8 * sink, 0, -s * 6 * sink)
   p.step('rear_' + side(s), s * 6 * sink, 0, -.6 * sink, 0, -s * 26 * sink)
   p.turn('ear_' + side(s), 20 * rest, 0, s * 14 * rest)
   p.turn('skirt_' + side(s), 0, 0, -s * 74 * sink)
  }
  ;[84, 89, 43, 34].forEach((angle, i) => p.turn('tail_' + i, angle * fall, 14 * fall))
  blink(p, 0, [], ease(u, .44, .66))
 }
}
