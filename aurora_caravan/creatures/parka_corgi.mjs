import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, toes, ramp, shade} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, arc, hit, death, blink, look} from '../moves.mjs'

const {max, abs, floor} = Math
const gold = ramp('5a3026 7c452c a05e34 bf7c42 d8995b e9b67e f6d6a8')
const sable = ramp('2b2023 3e2c2a 573c32 72503c 8d684a')
const white = ramp('8a828e a9a1a8 c8bfc0 ded6d2 eee8e1 f8f5ee fffefb')
const fleece = ramp('a2876b bfa283 d8c09f ead8ba f5e9d1 fdf8ea')
const skin = ramp('8f5650 b5786a d39a87 e8bba6')

// Golden red with a sable line along the spine, and white from the belly up to the seat.
const rump = coat((x, y, z) => {
 if (y < 7 + max(0, z - 9) * 1.2) return [white, 4.6]
 if (y > 13.6 && abs(x) < 3.6) return [sable, 3]
 return [gold, y > 11 ? 2.9 : 3.8]
})
const haunch = coat((x, y, z) => y < 6.4 + max(0, z - 9) * 1.1 ? [white, 4.7] : [gold, y > 10 ? 3.2 : 4], {rim: .8, share: .8, seed: 2})
const pants = coat((x, y) => y > 10 ? [gold, 4.2] : [white, 4.8], {length: 4, share: .7})
const leg = coat(() => [white, 4.4], {rim: .9, length: 4})
// Pink pads under the paws, seen when it lies with its hind legs stretched out.
const paw = drawn(toes(white, 5), {5: `
 .pp.
 p..p
 .pp.
 .pp.
 ....`}, {p: [skin, 1.4]})
const stub = coat((x, y, z) => y < 12.6 ? [white, 4.8] : z > 14.8 ? [gold, 4.6] : [gold, 3], {length: 3})
const bib = coat((x, y) => [white, y < 11 ? 4 : 5], {length: 5, share: .7})
const lining = coat(() => [fleece, 3.6], {length: 4, share: .75, jag: 1})

// Quilted shell: down pillows in staggered rows, lit from above, with a dark stitched seam under each.
const quilt = Object.assign(({side, at: [x, y, z]}) => {
 const down = side > 3 ? z + 40 : 40.4 - y, row = floor(down / 4), part = floor(down) % 4
 const across = floor((side % 2 || side > 3 ? x : z) + 43 + row % 2 * 3) % 6
 const seam = part === 3 ? 1.9 : across === 0 ? 1.2 : 0
 return shade('cloth', (part === 0 ? 4 : 3.2) - seam - (part === 3 && across % 2 ? .8 : 0) + (part < 2 && across === 2 ? .8 : 0) - (side === 5 ? 1 : 0))
}, {world: true})
// Webbing with a lit rim and a row of stitches.
const belt = ({side, x, y, W, H}) => {
 const along = side > 3 ? x : side % 2 ? x : y, across = side > 3 ? y : side % 2 ? y : x
 return shade('strap', (across === 0 ? 3.4 : 1.6) - (along % 3 === 0 ? 1 : 0) - (side === 5 ? 1 : 0))
}

const skull = coat((x, y, z) => {
 if (abs(x) < 1.1 && z < -10) return [white, 5]
 if (y < 16.4 && abs(x) > 2) return [white, 4.8]
 return [gold, y > 21 ? 2.6 : 3.6]
}, {length: 4, share: .5})
const face = drawn(skull, {1: `
 ddggwwggdd
 gllgwwgllg
 gkkkwwkkkg
 gkkkwwkkkg
 gggwwwwggg
 wwgwwwwgww
 wwwwwwwwww`}, {d: [gold, 2.4], g: [gold, 3.6], l: [gold, 5.4], w: [white, 5], k: [sable, 1]})
// The smile runs back along the muzzle and turns up at the cheek.
const snout = drawn(coat(() => [white, 5], {length: 4, share: .3, edge: false}), {
 0: `
  ...
  k..
  .kk`,
 2: `
  ...
  ..k
  kk.`
}, {k: [sable, 1]})
const muzzle = drawn(coat(() => [white, 5], {length: 4, share: .3, edge: false}), {
 0: `
  ...
  ...
  kkk`,
 1: `
  ....
  wkkw
  kwwk`,
 2: `
  ...
  ...
  kkk`
}, {k: [sable, 1], w: [white, 5]})
const bridge = coat(() => [white, 5.2], {length: 3, share: .4})
const chin = coat(() => [white, 3.6], {length: 3, share: .5})
const cheek = coat((x, y) => y > 16.6 ? [gold, 3.8] : [white, 4.9], {length: 4, share: .7})
const nose = drawn(() => shade('black', 1), {1: `
 nhn
 bnb`, 4: `
 hhh`}, {n: ['black', 1], h: ['black', 4], b: ['black', 0]})
const iris = Object.fromEntries(sides.map(s => ['iris_' + side(s), drawn(() => shade('black', 1), {1: s < 0 ? `
 kwg
 kgm` : `
 wgk
 gmk`}, {w: ['glow', 4], g: ['glow', 3], m: ['glow', 1], k: [sable, 0]})]))
const ear = drawn(coat((x, y) => [gold, y > 23 ? 2.6 : 3.6]), {1: `
 dgggd
 gpppg
 gpspg
 gsssg`, 3: `
 ddddd
 dgggd
 gglgg
 gllll`}, {d: [gold, 2], g: [gold, 3], l: [gold, 4], p: [skin, 2.8], s: [skin, 1.6]})
const top = drawn(coat(() => [gold, 2.6]), {1: `
 dggd
 gppg`}, {d: [gold, 2], g: [gold, 3], p: [skin, 2.8]})
const point = coat(() => [gold, 2])

export function model(creature) {
 const {bone, box, beam} = creature('parka_corgi', {
  story: 'A corgi in a tiny orange parka herds the caravan from behind. Nobody asked it to, and nobody has fallen behind since.',
  role: 'Creature', health: 18, collision: {width: .8, height: 1}, yaw: .72, pitch: .22,
  paints: {rump, haunch, pants, leg, paw, stub, bib, lining, quilt, belt, face, skull, snout, muzzle, bridge, chin, cheek, nose, ear, top, point, ...iris}
 })
 bone('heart', 0, 9.6, 2, 'root')
 box('quilt', 0, 10, 2.2, 11, 11, 6)
 box('lining', 0, 10, 5.7, 12, 12, 2)
 box('rump', 0, 10, 9, 11, 10, 7)
 box('rump', 0, 10, 12.5, 8, 8, 3)
 box('snow', -1.6, 15.8, 2.6, 6, 1, 3)

 bone('chest', 0, 9.6, 1.6)
 box('quilt', 0, 10.4, -3, 12, 11, 5)
 box('quilt', 0, 10.1, -6.8, 10, 11, 5)
 box('belt', 0, 10.2, -.7, 13, 12, 2)
 for (const s of sides) box('brass', s * 6.7, 11.4, -.7, 1, 3, 3)
 box('bib', 0, 11.8, -9.6, 6, 5, 2)
 for (const y of [8.4, 6.2]) box('brass', 0, y, -9.5, 3, 1, 1)

 bone('hood', 0, 14.5, -3.6, 'chest')
 box('lining', 0, 17.8, -5.6, 11, 3, 3)
 box('quilt', 0, 16.6, -2.6, 9, 5, 5, {pitch: 20})
 box('quilt', 0, 15.6, 1, 6, 3, 4, {pitch: 38})
 for (const s of sides) {
  box('lining', s * 5.3, 15, -6.7, 3, 6, 3, {pitch: 12})
  box('lining', s * 3.9, 11.1, -8.8, 3, 3, 3, {roll: s * 20})
 }

 bone('neck', 0, 14, -7, 'chest')
 box('skull', 0, 14.6, -7.8, 7, 6, 5)

 bone('head', 0, 16.6, -9.4, 'neck')
 box('face', 0, 18, -11.6, 10, 7, 7)
 box('skull', 0, 21.7, -11.2, 8, 1, 5)
 box('snout', 0, 15.6, -15.6, 6, 3, 3)
 box('muzzle', 0, 15.2, -17.1, 4, 3, 3)
 box('bridge', 0, 17.1, -16.2, 2, 1, 4, {pitch: -20})
 box('nose', 0, 16.4, -18.9, 3, 2, 1)
 for (const s of sides) {
  box('cheek', s * 5.2, 17, -11.8, 2, 5, 5, {roll: s * 10})
  box('cheek', s * 5.4, 16.2, -9, 1, 4, 4, {roll: s * 14, yaw: -s * 12})
 }
 bone('eyes', 0, 18.5, -15, 'head')
 for (const s of sides) box('iris_' + side(s), s * 2.8, 18.5, -15, 3, 2, 1)
 for (const s of sides) {
  const pivot = [s * 3.2, 21.2, -11], lean = {pitch: 5, roll: -s * 10, pivot}
  bone('ear_' + side(s), ...pivot, 'head')
  box('ear', s * 3.6, 23, -11, 5, 4, 3, lean)
  box('top', s * 3.6, 25.8, -10.9, 4, 2, 2, lean)
  box('point', s * 3.6, 27.1, -10.8, 3, 1, 1, lean)
 }
 bone('jaw', 0, 14.8, -14.6, 'head')
 box('chin', 0, 13.9, -15.6, 3, 2, 4)
 box('blush', 0, 15.2, -16, 2, 1, 4)

 bone('tail', 0, 12.6, 12.6)
 box('stub', 0, 13.4, 14, 4, 3, 3, {pitch: -24})
 for (const s of sides) {
  bone('pants_' + side(s), s * 2.4, 10.4, 12.6)
  box('pants', s * 2.5, 8.6, 12.8, 5, 6, 4, {pitch: 6, roll: -s * 5})
 }

 for (const s of sides) {
  const f = s * 3.9, r = s * 3.6
  bone('leg_front_' + side(s), f, 9.5, -5.6, 'chest')
  box('quilt', s * 4.5, 8.6, -5.8, 4, 6, 6)
  box('lining', s * 4.4, 6.3, -5.7, 5, 2, 5)
  bone('shin_front_' + side(s), f, 5.6, -3.6, 'leg_front_' + side(s))
  box('leg', f, 4.5, -5.4, 3, 6, 3)
  bone('paw_front_' + side(s), f, 1.9, -5.4, 'shin_front_' + side(s))
  box('paw', f, 1, -6.4, 4, 2, 5)

  bone('leg_rear_' + side(s), r, 10, 8.6, 'heart')
  box('haunch', s * 4, 9, 8.4, 4, 8, 7)
  bone('shin_rear_' + side(s), r, 6, 6, 'leg_rear_' + side(s))
  beam('leg', [r, 6, 6.4], [r, 4, 10.4], 3, 3)
  bone('hock_rear_' + side(s), r, 4, 10.4, 'shin_rear_' + side(s))
  box('leg', r, 4.1, 10.1, 3, 5, 3)
  bone('paw_rear_' + side(s), r, 1.8, 9.8, 'hock_rear_' + side(s))
  box('paw', r, 1, 8.8, 4, 2, 5)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .6, loop: true, rate: 1.25},
  {key: 'wiggle', length: 5.4, gesture: true}, hit(), death(2.1)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 4.4, damp: .3, limit: 24, slack: .3}, ear_right: {freq: 4.4, damp: .3, limit: 24, slack: .3},
  hood: {freq: 2.8, damp: .4, limit: 8, slack: .1}, tail: {freq: 5, damp: .4, limit: 30, slack: .2},
  pants_left: {freq: 5, damp: .5, limit: 14, slack: .2}, pants_right: {freq: 5, damp: .5, limit: 14, slack: .2}
 },
 idle(p, u) {
  // It looks up at someone tall, tilts its head, then taps a paw to be noticed.
  const up = look(u, .12, .18, .5, .6), aside = look(u, .68, .73, .86, .95)
  const tap = bump(u, .4, .035), wag = hold(u, .2, .27, .44, .52)
  p.move('heart', .5 * wave(u, .1), -.15 * breath(u))
  p.turn('heart', 0, 1.6 * wave(u, .1), -1.4 * wave(u, .1))
  p.turn('chest', 1.2 * up + .8 * breath(u), -1.6 * wave(u, .1), 1.4 * wave(u, .1))
  p.turn('neck', 6 * up, -7 * aside)
  p.turn('head', 9 * up, 5 * up - 15 * aside, 11 * hold(u, .24, .29, .46, .56))
  p.turn('ear_right', 0, 18 * hold(u, .66, .7, .84, .92), -7 * bump(u, .6, .025))
  p.turn('ear_left', -10 * bump(u, .2, .03), 12 * hold(u, .1, .15, .3, .4), 9 * bump(u, .78, .025))
  p.turn('tail', -14 * wag, 22 * wag * wave(u, 0, 12))
  p.step('front_left', 0, 1.8 * tap, -1.2 * tap, 14 * tap)
  blink(p, u * 4, [.42, 2.5, 3.6])
 },
 walk(p, u) {
  // A trot on short legs: up on every push, rump swinging from side to side.
  gait(p, u, {order: gaits.trot, stride: 6, rise: 1.6, duty: .5, peel: 24, tuck: 16, rear: {rise: 1.5}})
  p.move('heart', .5 * wave(u, .1), .2 + .55 * wave(u, -.2, 2))
  p.turn('heart', 1.4 * wave(u, .05, 2), 6 * wave(u, .25), 4.5 * wave(u, .1))
  p.turn('chest', -1.8 * wave(u, .1, 2), -8 * wave(u, .25), -5.5 * wave(u, .1))
  p.turn('neck', 3 + 1.4 * wave(u, .3, 2), 1.5 * wave(u, .25))
  p.turn('head', 1 - 1.8 * wave(u, .4, 2), 1 * wave(u, .25), 1.6 * wave(u, .2))
  p.turn('tail', -8, 16 * wave(u, .35))
 },
 wiggle(p, u, t) {
  const bow = hold(t, .3, .7, 2.3, 2.5), wind = hold(t, .75, 1.25, 2.05, 2.4), sway = wind * wave(t - .75, 0, 3)
  const crouch = bump(t, 2.52, .16), air = arc(t, 2.6, 2.96), flop = hold(t, 2.8, 3.02, 4.15, 4.65), push = bump(t, 4.45, .3)
  const thud = t < 2.98 ? 0 : Math.exp(-(t - 2.98) / .12), smile = hold(t, 3.15, 3.4, 4.2, 4.5)
  // Bow, wind up, wiggle.
  p.move('heart', 1.3 * sway, .7 * bow - 1.6 * crouch + 4.2 * air - 4.2 * flop + .6 * push, 1.4 * bow)
  p.turn('heart', -16.5 * bow + 7 * air * (1 - flop) + 3 * push, 9 * sway, 8 * sway)
  p.turn('chest', .8 * smile * wave(t, .1, 2.5), -10 * sway, -8 * sway)
  p.turn('hood', 3 * wind)
  p.turn('neck', 7 * bow + 5 * flop, -1.5 * sway)
  p.turn('head', 9 * bow - 7 * bump(t, .22, .2) - 6 * crouch + 6 * flop - 8 * thud, 0, 5 * sway + 9 * smile)
  p.turn('jaw', -15 * hold(t, .8, 1, 2.2, 2.45) - (17 + 4 * wave(t, 0, 2.5)) * smile)
  p.turn('tail', -18 * bow, -20 * sway + 18 * smile * wave(t - 3.2, 0, 3))
  for (const s of sides) {
   p.turn('ear_' + side(s), 10 * bow + 12 * flop, 0, -s * 12 * smile)
   // The hop carries all four paws; the hind legs land stretched out behind and come back one by one.
   const hind = hold(t, 2.72, 3.02, s > 0 ? 4.3 : 4.52, s > 0 ? 4.76 : 4.98)
   p.step('front_' + side(s), s * .8 * flop, 3.6 * air, -3.1 * bow - 4 * flop, -20 * air)
   p.turn('pants_' + side(s), -32 * Math.sqrt(hind))
   p.step('rear_' + side(s), s * (.8 * bow + 1.2 * hind), 3.4 * air + 1.7 * hind, 14.6 * hind, -160 * hind)
  }
  blink(p, t, [.2, 2.95], .75 * smile)
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1.2 * k, 1.8 * k)
  p.turn('heart', 5 * k, -4 * k, 2 * k)
  p.turn('neck', 6 * k)
  p.turn('head', -9 * k, 14 * k, 9 * k)
  p.turn('jaw', -12 * k)
  p.turn('tail', 24 * k)
  for (const s of sides) p.turn('ear_' + side(s), 26 * k, 0, -s * 6 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  // The short legs slide out from under it and it lies flat like a loaf.
  const buckle = ease(u, .04, .28), sink = ease(u, .16, .46), rest = ease(u, .4, .74), ears = ease(u, .5, .86)
  p.limp(ease(u, .3, .7))
  p.move('heart', .6 * buckle * (1 - sink), -4.2 * sink)
  p.turn('heart', -9 * buckle * (1 - sink), 3 * sink, 3 * buckle * (1 - sink))
  p.turn('chest', 0, 3 * rest)
  p.move('neck', 0, -3 * rest, -2 * rest)
  p.move('head', 0, -2.4 * rest, -.6 * rest)
  p.turn('neck', -5 * buckle - 7 * rest, 3 * rest)
  p.turn('head', 9 * buckle * (1 - rest) - 4 * rest, 4 * rest, 5 * rest)
  p.turn('jaw', -9 * hold(u, .05, .16, .3, .5))
  p.turn('tail', 26 * rest)
  for (const s of sides) {
   p.step('front_' + side(s), s * 1.8 * sink, 0, -2 * buckle - 3.4 * sink, 0, -s * 14 * sink)
   p.step('rear_' + side(s), s * 2.4 * sink, 0, -1 * sink, 0, -s * 24 * sink)
   p.turn('ear_' + side(s), 14 * ears, 0, -s * 34 * ears)
  }
  blink(p, 0, [], ease(u, .2, .5))
 }
}
