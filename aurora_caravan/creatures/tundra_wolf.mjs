import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, toes, ramp} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, smooth, ramp as ease, hold, bump, hit, death, blink, look, sit} from '../moves.mjs'

const {max, min, abs} = Math
const slate = ramp('22252f 2e323e 3b404e 4a5060 5d6474 757c8b 9299a6 b3b9c2')
const cream = ramp('8f8279 ab9c90 c6b9ac dccfc2 ece3d8 f7f1e9 fefcf7')

// Dark saddle, grey flanks and a pale underside that runs from the chin to the tail.
const back = coat((x, y, z) => {
 const waist = z > 1 && z < 8 ? 1.8 : 0
 if (y < 12.6 + waist) return [cream, 3.6]
 if (y < 14.8 + waist) return [slate, 5.7]
 return [slate, y > 21.2 ? 1.7 : y > 19.2 ? 2.7 : 4]
})
const mane = coat((x, y) => [slate, y > 21 ? 1.6 : 3], {length: 5, share: .8})
const bib = coat((x, y) => [cream, y < 11 ? 3.2 : 4.7], {length: 5, share: .7})
const haunch = coat((x, y) => [slate, y > 16 ? 3.2 : y > 13 ? 4.2 : 5.2], {rim: 1, share: .7})
const leg = coat((x, y) => y > 6.4 ? [slate, 5.2] : [cream, 4.4], {rim: .9, length: 4, share: .75})
const paw = toes(cream, 4.8)
const brush = coat((x, y, z) => [slate, y > 17.6 - (z - 14) * .8 ? 2 : 4.2], {length: 5, share: .8})
const tip = coat(() => [cream, 4.6], {length: 4, share: .7})
const skull = coat((x, y) => y < 26 && abs(x) > 3 ? [cream, 4.6] : [slate, y > 29 ? 2.4 : 3.6], {length: 4})
const face = drawn(skull, {1: `
 sddsddsdds
 ddsddddsdd
 dwwsddswwd
 dddddddddd
 dkddddddkd
 cdkdssdkdc
 ccckcckccc
 bccccccccb`}, {s: [slate, 4.4], d: [slate, 2.6], k: [slate, 1], w: [cream, 3.6], c: [cream, 5], b: [cream, 3]})
const snout = drawn(coat((x, y) => y > 25.8 ? [slate, 4.6] : [cream, 5], {length: 4, share: .3, edge: false}), {
 0: `
  ......
  ......
  ......
  .kkkkk`,
 1: `
  ggggg
  .....
  ..k..
  .kkk.`,
 2: `
  ......
  ......
  ......
  kkkkk.`
}, {k: [slate, .6], g: [slate, 4]})
const bridge = coat((x, y) => [slate, 4.8], {length: 3, share: .5})
const chin = coat(() => [cream, 4], {length: 3, share: .5})
const cheek = coat((x, y) => y > 26 ? [slate, 4.8] : [cream, y > 24 ? 5 : 4], {length: 4, share: .8})
const ear = drawn(coat((x, y) => [slate, y > 33 ? 1.4 : 2.8]), {1: `
 dssd
 swws
 sbbs`}, {s: [slate, 3.4], d: [slate, 1.8], w: [cream, 4.4], b: [cream, 2.6]})
const point = drawn(coat(() => [slate, 1.6]), {1: `
 dd
 wd
 ww`}, {d: [slate, 1.4], w: [cream, 4]})

export function model(creature) {
 const {bone, box, beam} = creature('tundra_wolf', {
  story: 'A grey wolf walks a little apart from the caravan and keeps the night watch. It accepted the scarf but still refuses the booties.',
  role: 'Creature', health: 30, collision: {width: 1, height: 1.7}, yaw: .72, pitch: .2,
  paints: {back, mane, bib, haunch, leg, paw, brush, tip, face, snout, bridge, chin, cheek, ear, point}
 })
 bone('heart', 0, 16, 9, 'root')
 box('back', 0, 17.5, 5.5, 9, 8, 10)
 box('back', 0, 17.5, 11, 10, 9, 5)

 bone('chest', 0, 17, 1)
 box('back', 0, 17, -4.5, 11, 12, 11)
 box('mane', 0, 23.4, -3.5, 8, 2, 11)
 box('bib', 0, 16.6, -10.4, 7, 10, 3)
 box('bib', 0, 11.6, -9.6, 5, 3, 3, {pitch: 16})

 bone('neck', 0, 21, -8, 'chest')
 box('mane', 0, 23, -10.5, 8, 9, 8, {pitch: 34})
 box('scarf', 0, 22, -10.6, 11, 4, 10, {pitch: 34})
 box('scarf', 4.6, 19.4, -14.6, 3, 3, 3, {pitch: 34, roll: 12})
 bone('scarf_0', 4.6, 18.6, -15.2, 'neck')
 box('sash:1', 5.2, 14.6, -15.2, 4, 8, 0, {roll: 6})
 bone('scarf_1', 3.6, 18.8, -14.8, 'neck')
 box('sash:1', 2.6, 15.8, -14.8, 4, 6, 0, {roll: -10})

 bone('head', 0, 25, -13, 'neck')
 box('face', 0, 27, -17, 10, 8, 8)
 box('snout', 0, 24.8, -23.4, 5, 4, 6)
 box('bridge', 0, 27.1, -22.4, 3, 1, 5, {pitch: -16})
 box('beak', 0, 26, -26.5, 3, 2, 1)
 for (const s of sides) {
  box('cheek', s * 5.4, 25, -15.4, 2, 6, 6, {roll: s * 12})
  box('cheek', s * 5.6, 24.4, -12.4, 1, 4, 4, {roll: s * 18, yaw: -s * 14})
 }
 bone('eyes', 0, 27.6, -21, 'head')
 for (const s of sides) box('eye', s * 3.1, 27.5, -20.8, 3, 2, 1, {roll: s * 11})
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.2, 30.4, -15.4, 'head')
  box('ear', s * 3.6, 32, -15.4, 4, 3, 2, {roll: -s * 10, pivot: [s * 3.2, 30.4, -15.4]})
  box('point', s * 3.8, 34.6, -15.4, 2, 3, 1, {roll: -s * 10, pivot: [s * 3.2, 30.4, -15.4]})
 }
 bone('jaw', 0, 23.6, -20.4, 'head')
 box('chin', 0, 22.4, -23.2, 4, 1, 5)

 bone('tail_0', 0, 20, 13)
 box('brush', 0, 18.8, 15, 3, 3, 5, {pitch: -32})
 bone('tail_1', 0, 17.6, 17, 'tail_0')
 box('brush', 0, 15.6, 19, 5, 5, 6, {pitch: -46})
 bone('tail_2', 0, 13.4, 21, 'tail_1')
 box('brush', 0, 11.6, 22.8, 5, 5, 5, {pitch: -44})
 bone('tail_3', 0, 9.8, 24.4, 'tail_2')
 box('tip', 0, 8.6, 25.6, 3, 3, 4, {pitch: -44})

 for (const s of sides) {
  const x = s * 3.6
  bone('leg_front_' + side(s), x, 15.5, -6.5, 'chest')
  box('haunch', x + s * .3, 13.4, -5.4, 4, 7, 6)
  bone('shin_front_' + side(s), x, 10, -4.6, 'leg_front_' + side(s))
  box('leg', x, 7.4, -5.3, 3, 10, 3)
  bone('paw_front_' + side(s), x, 2.2, -6, 'shin_front_' + side(s))
  box('paw', x, 1, -7.2, 4, 2, 5)

  bone('leg_rear_' + side(s), x, 17, 9.4, 'heart')
  box('haunch', x + s * .5, 14.6, 8.8, 4, 8, 8)
  bone('shin_rear_' + side(s), x, 11, 6.6, 'leg_rear_' + side(s))
  beam('leg', [x, 11, 7], [x, 6.4, 12], 3, 4, 1)
  bone('hock_rear_' + side(s), x, 6.6, 12, 'shin_rear_' + side(s))
  box('leg', x, 4.4, 11.6, 3, 5, 3)
  bone('paw_rear_' + side(s), x, 2.2, 11, 'hock_rear_' + side(s))
  box('paw', x, 1, 10, 4, 2, 5)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .95, loop: true, rate: 1.17},
  {key: 'howl', length: 4.2, gesture: true}, hit(), death(2.2)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 6, damp: .35, limit: 22, slack: .1}, ear_right: {freq: 6, damp: .35, limit: 22, slack: .1},
  tail_0: {freq: 2.6, damp: .5, hang: .6, limit: 30, thick: 2, slack: .2}, tail_1: {freq: 2.3, damp: .42, limit: 34, thick: 3, slack: .3},
  tail_2: {freq: 2.2, damp: .38, limit: 38, thick: 3, slack: .4}, tail_3: {freq: 2.4, damp: .36, limit: 40, thick: 2, slack: .5},
  scarf_0: {freq: 1.7, damp: .3, hang: .8, limit: 60, slack: .35}, scarf_1: {freq: 1.9, damp: .32, hang: .8, limit: 60, slack: .6}
 },
 idle(p, u, t) {
  const glance = look(u, .16, .22, .46, .54), other = look(u, .6, .66, .82, .92)
  p.move('heart', .35 * wave(u, .1), -.25 * breath(u))
  p.turn('heart', 0, 0, -.7 * wave(u, .1))
  p.turn('chest', .8 * breath(u), 1.5 * glance, .4 * wave(u, .1))
  p.turn('neck', 2 * glance - 3 * other, 9 * glance - 6 * other)
  p.turn('head', -1.5 * breath(u), 15 * glance - 12 * other, 5 * glance)
  p.turn('ear_right', -8 * bump(u, .24, .03), 10 * glance)
  p.turn('ear_left', 0, 0, 9 * bump(u, .7, .025) + 7 * bump(u, .76, .025))
  p.turn('tail_0', 0, 6 * wave(u, .1))
  p.turn('tail_1', 0, 4 * wave(u, .2))
  blink(p, u * 3.6, [.62, 2.2, 2.45])
 },
 walk(p, u) {
  gait(p, u, {order: gaits.walk, stride: 11, rise: 2.6, duty: .62, front: {tuck: 34, rise: 2.8}, rear: {rise: 2}})
  p.move('heart', .45 * wave(u, .05), -.35 + .25 * wave(u, .2, 2))
  p.turn('heart', .7 * wave(u, .08, 2), 2.4 * wave(u, .3), 1.6 * wave(u, .05))
  p.turn('chest', -1 * wave(u, .2, 2), -4 * wave(u, .3), -1.2 * wave(u, .1))
  p.turn('neck', -9 + 1.6 * wave(u, .3, 2), 1.2 * wave(u, .3))
  p.turn('head', 7 - 1.4 * wave(u, .38, 2), 1.4 * wave(u, .3))
  p.turn('tail_0', 6, 5 * wave(u, .35))
  p.turn('tail_1', 5, 5 * wave(u, .5))
  p.turn('scarf_0', 12)
  p.turn('scarf_1', 9)
 },
 howl(p, u, t) {
  const down = hold(u, .04, .2, .82, .97), tip = hold(u, .17, .3, .7, .84)
  const cry = hold(u, .26, .33, .38, .42) * .7 + hold(u, .44, .5, .66, .74)
  sit(p, down)
  p.turn('neck', 14 * tip + 4 * cry, 4 * tip * wave(u, .2))
  p.turn('head', 30 * tip + 5 * cry - 8 * hold(u, .06, .16, .18, .28), -6 * tip * wave(u, .2), 3 * tip * wave(u, .1))
  p.turn('jaw', -22 * cry)
  for (const s of sides) p.turn('ear_' + side(s), -26 * tip, 0, s * 8 * tip)
  // The tail sweeps round to one side and lies along the snow.
  p.turn('tail_0', -26 * down, 22 * down + 5 * tip * wave(u, 0, 2))
  p.turn('tail_1', -4 * down, 24 * down + 6 * tip * wave(u, .1, 2))
  p.turn('tail_2', -8 * down, 22 * down)
  blink(p, t, [], max(0, tip * .9 - .2 * cry))
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1.6 * k, 2 * k)
  p.turn('heart', 5 * k, -3 * k)
  p.turn('neck', 8 * k)
  p.turn('head', -10 * k, 16 * k, 8 * k)
  p.turn('jaw', -14 * k)
  for (const s of sides) p.turn('ear_' + side(s), 30 * k, 0, s * 12 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  const kneel = ease(u, .06, .34), sink = ease(u, .2, .52), roll = ease(u, .4, .68), rest = ease(u, .5, .86)
  p.limp(ease(u, .2, .6))
  p.move('heart', 1.2 * roll, -7.9 * sink)
  p.turn('heart', -15 * kneel * (1 - sink) - 3 * sink, 4 * roll, 4 * roll)
  p.turn('chest', -4 * sink, 6 * roll, -1.5 * roll)
  p.turn('neck', -8 * kneel - 20 * rest, 10 * rest)
  p.turn('head', 12 * kneel * (1 - rest) + 9 * rest, 8 * rest, 6 * rest)
  p.turn('jaw', -10 * hold(u, .05, .2, .4, .7))
  for (const s of sides) {
   p.step('front_' + side(s), s * (.8 * kneel + 2 * sink), 0, -4 * kneel - 2 * sink, 0, -s * 12 * sink)
   p.step('rear_' + side(s), s * 2.6 * sink, 0, -3 * sink, 0, -s * 16 * sink)
   p.turn('ear_' + side(s), 22 * rest, 0, s * 14 * rest)
  }
  p.turn('tail_0', 4 * sink, -14 * sink)
  p.turn('tail_1', -10 * sink, -16 * sink)
  p.turn('tail_2', -14 * sink, -14 * sink)
  blink(p, 0, [], ease(u, .4, .62))
 }
}
