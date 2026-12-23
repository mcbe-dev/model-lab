import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, toes, ramp, shade, hash} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look} from '../moves.mjs'

const {max, floor, cos, PI} = Math
const white = ramp('5f6f92 8395b5 a6b6ce c6d1e0 dde5ee eff3f8 fdfeff')
const butter = ramp('9a8558 bda878 d9c596 ebdcb2 f5ecd0 fbf7e8')
const soot = ramp('0e1017 161922 20242f 2e3341 434a5b 5d6577')
const rose = ramp('87465a b0637b d18a9b e8b0ba f5d1d5')

// Snow white with cool shadows and a butter belly that runs from the chin to the tail.
const fur = coat((x, y) => y < 6.4 ? [butter, 3.3] : y < 8.6 ? [white, 4.1, 1.2] : [white, 5.3, 1.2], {length: 6, share: .7})
const throat = coat((x, y) => [butter, y < 9 ? 3.4 : 4], {length: 5, share: .7})
const haunch = coat((x, y) => [white, y < 5.4 ? 4 : 4.8, 1.2], {rim: 1.2, length: 5, share: .7})
const leg = coat((x, y) => [white, y < 2.6 ? 3.6 : 4.4], {rim: 1, length: 4, share: .6})
const paw = toes(white, 5)
const brush = coat((x, y) => [white, 4.6, 1.2], {length: 4, share: .7})
const ink = coat(() => [soot, 1.9, 1.2], {length: 4, share: .8})
const skull = coat((x, y) => [white, y > 14.6 ? 5.3 : 4.4, 1.2], {length: 4, share: .6})
const mask = drawn(skull, {1: `
 .g.g.
 g...g
 g.g.g
 dg.gd`}, {d: [white, 2.4], g: [white, 3.6]})
const snout = drawn(coat(() => [white, 5.2], {length: 4, share: .3, edge: false}), {
 0: `
  .d.
  ...`,
 1: `
  ...
  d.d`,
 2: `
  .d.
  ...`
}, {d: [white, 2]})
const cheek = coat((x, y) => [white, y > 13 ? 5.2 : 4], {length: 4, share: .6})
const ear = drawn(coat(() => [white, 4.6]), {1: `
 .rr
 rro`, 3: `
 ...
 ...`}, {r: [rose, 2.4], o: [rose, 1]})
const bead = drawn(() => soot[1], {
 0: `
  k
  k`,
 1: `
  wk
  kk`,
 2: `
  k
  k`
}, {k: [soot, .6], w: ['glow', 3.6]})
// Felt with a stitched brass row over a trim of white fur.
const cape = f => {
 const {side: s, x, y, W, H} = f, fold = hash(floor(x / 2), s, 4)
 const level = 3 + (fold > .66 ? 1 : fold < .3 ? -1 : 0)
 if (s < 4 && H > 2) {
  if (y === H - 1) return shade('fur', x % 3 === 1 ? 4 : 6)
  if (y === H - 2 && x % 3 === 1) return shade('brass', 4)
  return shade('cloth', level + (y === 0 ? 1 : 0))
 }
 if (s === 4) return shade('cloth', y === 0 || y === H - 1 ? 5 : level + .6)
 return shade('cloth', level - (s === 5 ? 2 : 0))
}

// Iron plates of the lantern with a checked brass edge.
const plate = f => {
 const {side: s, x, y, W, H} = f
 if (s < 4) return x % 2 ? shade('brass', 3 + (x % 4 === 1 ? 1 : 0)) : shade(soot, 1.4)
 return shade(soot, x === 0 || y === 0 || x === W - 1 || y === H - 1 ? 3 : 1.6 - (s === 5 ? 1 : 0))
}

export function model(creature) {
 const {bone, box, beam} = creature('lamp_ermine', {
  story: 'An ermine carries a tiny aurora lantern in its teeth and squeezes through snow tunnels to check the path from below.',
  role: 'Creature', health: 10, collision: {width: .6, height: .8}, yaw: .8, pitch: .22,
  paints: {fur, throat, haunch, leg, paw, brush, ink, skull, mask, snout, cheek, ear, bead, cape, plate}
 })
 bone('heart', 0, 7.6, 7.4, 'root')
 box('fur', 0, 7.5, 7.8, 6, 6, 6, {pitch: 20})
 box('fur', 0, 6.5, 10.6, 4, 4, 3, {pitch: 30})

 bone('loin', 0, 8.4, 4.6)
 box('fur', 0, 9, 2.6, 5, 6, 6, {pitch: 3})

 bone('ribs', 0, 8.4, -.2, 'loin')
 box('fur', 0, 8.6, -2, 5, 5, 6, {pitch: -11})

 bone('chest', 0, 7.8, -4.4, 'ribs')
 box('fur', 0, 7.6, -7, 5, 6, 6, {pitch: 4})
 box('throat', 0, 7.4, -10.4, 4, 4, 2, {pitch: 24})
 box('strap', 0, 7.7, -3.6, 6, 6, 1, {pitch: -4})
 box('cape', 0, 10.9, -7, 7, 1, 6, {pitch: 6})
 for (const s of sides) box('cape', s * 3.1, 9, -7, 1, 4, 6, {pitch: 6, roll: s * 10})

 bone('neck', 0, 8.8, -8.8, 'chest')
 box('fur', 0, 11.2, -11, 4, 5, 8, {pitch: 52})
 box('cape', 0, 9.9, -10, 6, 7, 2, {pitch: 52})
 box('brass', 0, 7.9, -12.6, 2, 2, 1, {pitch: 40})

 bone('head', 0, 13.4, -12.8, 'neck')
 box('mask', 0, 14.3, -15, 5, 4, 6)
 box('snout', 0, 12.6, -18.9, 3, 2, 3)
 box('skull', 0, 14.3, -18.2, 1, 1, 3, {pitch: -24})
 box('beak', 0, 13.4, -20.5, 2, 1, 1)
 for (const s of sides) box('cheek', s * 2.7, 13.2, -14.4, 1, 3, 4, {roll: s * 10, yaw: s * 8})
 box('brass', 0, 11.3, -19, 5, 1, 1)
 bone('eyes', 0, 14.9, -18.2, 'head')
 for (const s of sides) box('bead', s * 1.9, 14.9, -18, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.2, 15.8, -13.2, 'head')
  box('ear', s * 2.9, 16.4, -13.2, 3, 2, 1, {roll: -s * 30, yaw: -s * 12, pivot: [s * 2.2, 15.8, -13.2]})
 }
 bone('jaw', 0, 11.4, -16.6, 'head')
 box('throat', 0, 10.6, -18.1, 2, 1, 4)

 bone('lantern', 0, 11.3, -19, 'head')
 for (const s of sides) box('iron', s * 1.8, 10.1, -19, 1, 3, 1)
 box('brass', 0, 9.4, -19, 3, 1, 3)
 box('plate', 0, 8.6, -19, 5, 1, 5)
 box('aurora', 0, 6.7, -19, 3, 3, 3)
 for (const s of sides) for (const e of sides) box('iron', s * 1.7, 6.7, -19 + e * 1.7, 1, 3, 1)
 box('plate', 0, 4.8, -19, 5, 1, 5)
 box('brass', 0, 4, -19, 3, 1, 3)

 bone('tail_0', 0, 7, 11.4)
 box('brush', 0, 6.6, 13, 2, 2, 5, {pitch: 14})
 bone('tail_1', 0, 6, 15, 'tail_0')
 box('brush', 0, 5.9, 16.6, 2, 2, 4)
 bone('tail_2', 0, 5.9, 18.2, 'tail_1')
 box('ink', 0, 6.1, 19.6, 3, 3, 4, {pitch: -8})
 bone('tail_3', 0, 6.4, 21.4, 'tail_2')
 box('ink', 0, 6.8, 22.4, 2, 2, 4, {pitch: -18})

 for (const s of sides) {
  const x = s * 2.2
  bone('leg_front_' + side(s), x, 7.8, -7.2, 'chest')
  box('haunch', x + s * .1, 6, -6.6, 3, 5, 4)
  bone('shin_front_' + side(s), x, 4.6, -5.2, 'leg_front_' + side(s))
  beam('leg', [x, 4.8, -5.6], [x, 1.2, -7.6], 2, 2, 1)
  bone('paw_front_' + side(s), x, 1.1, -7.6, 'shin_front_' + side(s))
  box('paw', x, .5, -8.4, 3, 1, 3)

  bone('leg_rear_' + side(s), x, 7.8, 7.8, 'heart')
  box('haunch', x + s * .5, 6, 7.2, 3, 6, 5)
  bone('shin_rear_' + side(s), x, 4.8, 5.4, 'leg_rear_' + side(s))
  beam('leg', [x, 4.6, 6], [x, 3, 9.4], 2, 2, 1)
  bone('hock_rear_' + side(s), x, 3, 9.6, 'shin_rear_' + side(s))
  box('leg', x, 2.2, 9.2, 2, 3, 2)
  bone('paw_rear_' + side(s), x, 1, 8.8, 'hock_rear_' + side(s))
  box('paw', x, .5, 7.8, 3, 1, 4)
 }
}

// Bends the long back: a positive share rounds it upward, a negative one hollows it.
function arch(p, angle) {
 p.turn('heart', angle)
 p.turn('loin', -.7 * angle)
 p.turn('ribs', -.7 * angle)
 p.turn('chest', -.6 * angle)
 p.turn('neck', .6 * angle)
 p.turn('head', .4 * angle)
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'bound', length: .6, loop: true, travel: true, rate: 2.74},
  {key: 'periscope', length: 4.4, gesture: true}, hit(), death(2.4)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 7, damp: .4, limit: 18, slack: .1}, ear_right: {freq: 7, damp: .4, limit: 18, slack: .1},
  lantern: {freq: 2, damp: .4, hang: 1, limit: 34, thick: 2.5, slack: 1},
  tail_0: {freq: 3.4, damp: .7, limit: 16, thick: 1, slack: .3}, tail_1: {freq: 3.2, damp: .6, limit: 18, thick: 1, slack: .4},
  tail_2: {freq: 3, damp: .55, limit: 20, thick: 2, slack: .5}, tail_3: {freq: 3, damp: .55, limit: 20, thick: 1, slack: .5}
 },
 // Short bursts with pauses between them: a look left, a sniff, a look right, a flick of the tail.
 idle(p, u, t) {
  const left = look(u, .1, .14, .3, .37), right = look(u, .56, .6, .76, .84)
  const sniff = hold(u, .4, .43, .5, .54), flick = hold(u, .66, .69, .7, .76) - .7 * hold(u, .72, .75, .76, .84)
  p.move('heart', .3 * wave(u, .2), 0, -.4 * sniff)
  p.turn('heart', 0, 0, -1 * wave(u, .2))
  p.turn('loin', 1.4 * breath((2 * u) % 1))
  p.turn('ribs', -1.8 * breath((2 * u) % 1))
  p.turn('chest', 1 * breath((2 * u) % 1), 5 * left - 4 * right)
  p.turn('neck', 5 * left - 8 * sniff + 3 * right, 14 * left - 12 * right)
  p.turn('head', -3 * left + 12 * sniff + 2 * sniff * wave(u, 0, 12), 24 * left - 22 * right, 7 * left - 9 * right)
  p.turn('ear_right', 0, 0, -12 * bump(u, .2, .02) - 9 * bump(u, .26, .02))
  p.turn('ear_left', 0, 0, 12 * bump(u, .64, .02))
  p.turn('tail_0', -4 * flick, 8 * wave(u, .1))
  p.turn('tail_1', -8 * flick, 6 * wave(u, .2) + 10 * flick)
  p.turn('tail_2', -14 * flick, 16 * flick)
  p.turn('tail_3', -16 * flick, 18 * flick)
  blink(p, t, [.4, 2.25, 2.5])
 },
 // The hind feet land where the front feet stood: the back closes and opens like a spring.
 bound(p, u) {
  const close = cos(2 * PI * (u - .02)), air = cos(4 * PI * (u - .44))
  gait(p, u, {order: gaits.bound, stride: 10, rise: 2.4, duty: .38, tuck: 16, front: {stride: 8.4, duty: .32}, rear: {rise: 1.7}})
  p.move('heart', 0, .8 + 1.1 * air + .3 * close, -1.8 * close)
  arch(p, 8 + 23 * close)
  p.turn('heart', -5 * wave(u, .25))
  p.turn('head', -6 - 4 * air)
  p.turn('tail_0', -14 - 16 * close)
  p.turn('tail_1', 6 + 8 * wave(u, .1))
  for (const s of sides) p.turn('ear_' + side(s), 14)
 },
 // Rises vertebra by vertebra, scans the horizon with the lantern and drops back on its paws.
 periscope(p, u, t) {
  const crouch = hold(u, 0, .06, .08, .15), land = hold(u, .89, .925, .935, 1)
  const up = (from, to, back) => ease(u, from, to) * (1 - ease(u, back, back + .13))
  const hips = up(.08, .22, .8), waist = up(.12, .26, .785), chest = up(.15, .29, .775), neck = up(.17, .31, .79)
  const free = ease(u, .09, .16) * (1 - ease(u, .87, .925))
  const left = look(u, .33, .38, .46, .5), right = look(u, .48, .54, .62, .67), sky = hold(u, .66, .7, .76, .8)
  const low = crouch + land
  p.move('heart', 0, -1.6 * low + .6 * hips, 1.2 * crouch - 1.4 * hips)
  p.turn('heart', -3 * low + 56 * hips)
  p.turn('loin', 16 * waist)
  p.turn('ribs', 10 * waist)
  p.turn('chest', 2 * low + 2 * chest, 6 * left - 6 * right)
  p.turn('neck', -8 * low - 64 * neck + 8 * sky, 20 * left - 20 * right)
  p.turn('head', 9 * low - 18 * neck + 16 * sky, 34 * left - 34 * right, 5 * left - 5 * right)
  for (const s of sides) {
   p.loose('front_' + side(s), free, -64 + 4 * wave(u, s * .1, 3), 26, -30, -s * 3)
   p.turn('ear_' + side(s), 0, 0, -s * 8 * (left + right + sky))
  }
  p.turn('tail_0', -44 * hips)
  p.turn('tail_1', -10 * hips, 10 * (left - right))
  p.turn('tail_2', -8 * hips, 12 * (left - right))
  blink(p, t, [1.4, 2.12, 3.6])
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -.8 * k, 1.8 * k)
  arch(p, 14 * k)
  p.turn('neck', 6 * k, -6 * k)
  p.turn('head', 8 * k, -16 * k, 9 * k)
  for (const s of sides) p.turn('ear_' + side(s), 24 * k, 0, s * 14 * k)
  p.turn('tail_0', -20 * k)
  p.turn('tail_1', -12 * k)
  blink(p, 0, [], k)
 },
 // Chest, ribs, loin and rump lie down one after another; the lantern lands first and leans over.
 death(p, u) {
  const kneel = ease(u, .04, .3), sink = ease(u, .22, .56), head = ease(u, .3, .74), rest = ease(u, .5, .86)
  p.limp(ease(u, .2, .6))
  p.move('heart', 0, -3.05 * sink)
  p.turn('heart', -12 * kneel * (1 - sink) - 1 * sink, 3 * rest)
  p.turn('loin', -4 * kneel * (1 - sink) - 3 * sink, 3 * rest)
  p.turn('ribs', 2 * sink, 3 * rest)
  p.turn('chest', 6 * kneel * (1 - sink) + 1 * sink)
  p.turn('neck', -14 * kneel * (1 - head) - 42 * head)
  p.turn('head', 10 * kneel * (1 - head) + 42 * head, 20 * rest, 6 * rest)
  p.turn('lantern', 84 * ease(u, .14, .46))
  for (const s of sides) {
   p.step('front_' + side(s), s * (.8 * kneel + 2 * sink) - 1.4 * rest, 0, -3.8 * kneel - 1.8 * sink, 0, -s * 10 * sink)
   p.step('rear_' + side(s), s * 2 * sink, 0, -1.2 * sink, 0, -s * 16 * sink)
   p.turn('ear_' + side(s), 14 * rest, 0, s * 14 * rest)
  }
  p.turn('tail_0', 0, 10 * rest)
  p.turn('tail_1', 0, 14 * rest)
  p.turn('tail_2', 0, 16 * rest)
  blink(p, 0, [], ease(u, .42, .64))
 }
}
