import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {snowflake} from '../paint.mjs'
import {coat, drawn, shade, ramp} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look} from '../moves.mjs'

const {sin, cos, PI, max, min, abs, sign} = Math
const taupe = ramp('2a2327 3d3235 524344 685551 7f6b60 988371 b09c86 c6b69e')
const cream = ramp('8f8279 ab9c90 c6b9ac dccfc2 ece3d8 f7f1e9 fefcf7')
const bone = ramp('6b5647 8d7560 ae977d cbb798 e1d1b4 f1e6cf fcf6e6')
const horn = ramp('17161c 23222a 32313a 45444e 5c5a63')

// Dark back, warm flanks, a dark stripe over the pale belly and a pale rump around the tail.
const hide = coat((x, y, z) => {
 if (z > 13.6 && y > 19 && y < 26.4 && abs(x) < 3.4) return [cream, 4.4]
 const waist = z > -1 && z < 8 ? 1.4 : 0
 if (y < 18 + waist) return [cream, 3.7]
 if (y < 19.6 + waist) return [taupe, 2.6]
 return [taupe, y > 26.2 ? 2 : y > 24 ? 3 : 4.4, .8]
}, {length: 6, share: .5})
const withers = coat(() => [taupe, 2], {length: 5, share: .7})
const thigh = coat((x, y) => [taupe, y > 21.4 ? 3.2 : y > 16.8 ? 4.6 : 3.2, .8], {seed: 2, rim: .8, length: 5, share: .64})
const leg = coat((x, y) => [taupe, y > 12 ? 3.4 : 2.2], {rim: .8, length: 5, share: .5})
const cuff = coat((x, y) => [cream, y > 3.6 ? 4.8 : 3.8], {length: 3, share: .7})
const bib = coat((x, y) => [cream, y < 18 ? 3.4 : 4.6], {length: 5, share: .75})
// The neck is cream with a dark crest along the nape.
const nape = coat((x, y, z) => {
 const spine = -8.6 - .51 * (y - 26.2)
 return z - spine > 1.8 ? [taupe, 2.6] : [cream, 4.6]
}, {length: 5, share: .7})
const beard = coat((x, y) => [cream, y > 28 ? 5 : 4], {length: 5, share: .85})
const hoof = drawn(coat(() => [horn, 2], {share: .3, edge: false}), {1: `
 h..h
 .kk.`, 4: `
 ....
 .kk.
 .kk.
 .kk.
 hkkh`, 5: `
 kkkk
 h..h
 h..h
 hkkh
 kkkk`}, {k: [horn, 0], h: [horn, 4]})
const claw = coat(() => [horn, 1.4])

const skull = drawn(coat((x, y) => [taupe, y > 38.6 ? 2 : y > 35.6 ? 3.2 : 4.4], {length: 4}), {
 0: `
  ........
  ........
  .....www
  ....w...
  ....w...
  .....www
  ........`,
 2: `
  ........
  ........
  www.....
  ...w....
  ...w....
  www.....
  ........`
}, {w: [cream, 3]})
const bridge = coat((x, y) => [taupe, y > 37 ? 1.6 : y > 34.6 ? 3 : 4.6], {length: 4, share: .5})
const muzzle = drawn(coat((x, y, z) => y > 35.6 && z > -24.6 ? [taupe, 3] : [cream, 4.8], {length: 3, share: .5, edge: false}), {
 0: `
  ....
  ....
  ....
  .kkk
  ....`,
 1: `
  .hhhh.
  .knnk.
  ..nn..
  kkkkkk
  ......`,
 2: `
  ....
  ....
  ....
  kkk.
  ....`
}, {k: [horn, .4], n: [horn, 2], h: [horn, 3.6]})
const chin = coat(() => [cream, 3.8], {length: 3, share: .5})
const cheek = coat((x, y) => [taupe, y > 35 ? 4 : 5.2], {length: 4, share: .7})
const pupil = drawn(() => shade(horn, 1), {1: `
 hhh
 wgg
 ggk`}, {h: [taupe, .4], w: ['glow', 4], g: ['glow', 2], k: ['glow', 1]})
const ear = drawn(coat(() => [taupe, 3], {share: .4}), {1: `
 ddddd
 wwwww
 dbbbd`}, {d: [taupe, 2.4], w: [cream, 4.4], b: [cream, 2.6]})

const beamwood = coat((x, y) => [bone, y < 43 ? 1.8 : y < 49 ? 3 : 4], {length: 5, share: .6})
const velvet = coat(() => [bone, 5.4], {length: 3, share: .7})

// Woven blanket: a diamond over a studded hem on both sides and a snowflake on the back.
const cloth = f => shade('cloth', 3 + (f.y % 2 && (f.x + f.y) % 4 < 2 ? .6 : 0) - (f.side === 5 ? 2 : 0))
const weave = `
 hhhhhhhhh
 ooookoooo
 oookwkooo
 ookwwwkoo
 oookwkooo
 ooookoooo
 kbkkbkkbk`
const blanket = drawn(f => {
 if (f.side !== 4) return cloth(f)
 if (f.x === 0 || f.x === f.W - 1) return shade('cloth', 5)
 return snowflake(f.W, f.H, 0)(f.x, f.y) ? shade(cream, 5) : cloth(f)
}, {0: weave, 2: weave}, {h: ['cloth', 5], o: ['cloth', 3], k: [horn, 2], w: [cream, 5], b: ['brass', 3]})
const fringe = f => {
 if (f.side !== 0 && f.side !== 2) return
 return f.y && f.x % 2 ? undefined : shade(f.x % 2 ? 'cloth' : cream, f.y ? 4 : 3)
}
const collar = f => {
 const {x, y, W, H, side} = f
 if (side > 3 || H > 4 && W < 4) return shade('cloth', (side === 5 ? 1 : 3) + ((x + y) % 5 === 0 ? 1 : 0))
 if (y === 0 || y === H - 1) return shade('cloth', y ? 1 : 5)
 return x % 3 === 1 ? shade('brass', 3) : shade('cloth', 3)
}
// A bell in three boxes: a crown with a lit shoulder, a flared lip and a dark clapper.
const bell = f => {
 const {x, y, W, H, side} = f, rim = !x || x === W - 1 || !y || y === H - 1
 if (side === 4) return shade('brass', rim ? 4 : 2)
 if (side === 5) return rim ? shade('brass', 1) : shade(horn, 0)
 return shade('brass', (H === 1 ? 4 : y ? 2 : 3) + (x === 0 ? 1 : x === W - 1 ? -1 : 0))
}
const clapper = coat(() => [horn, 2], {share: .8})

// Where the three bells hang from the collar.
const bells = [[0, 21.4, -13], [-4.8, 22.6, -11], [4.8, 22.6, -11]]

export function model(creature) {
 const {bone, box, beam} = creature('bell_reindeer', {
  story: 'A reindeer wears the caravan bells and walks the last mile in front. Its antlers carry the ribbons from every camp it has reached.',
  role: 'Creature', health: 30, collision: {width: 1.2, height: 2.4}, yaw: .7, pitch: .18,
  paints: {hide, withers, thigh, leg, cuff, bib, nape, beard, hoof, claw, skull, bridge, muzzle, chin, cheek, pupil, ear, beamwood, velvet, blanket, fringe, collar, bell, clapper}
 })
 bone('heart', 0, 20, 8, 'root')
 box('hide', 0, 23.2, 4.4, 9, 9, 10)
 box('hide', 0, 22.8, 10.6, 10, 10, 6)
 box('hide', 0, 22.6, 14, 8, 8, 3)
 box('withers', 0, 27.4, 10.6, 7, 2, 7, {pitch: 9})
 box('blanket', 0, 25.2, 3.6, 13, 7, 9)
 for (const s of sides) box('fringe', s * 6.9, 20.8, 3.6, 0, 2, 9)
 box('strap', 0, 21, 3.6, 10, 6, 2)

 bone('tail', 0, 25.4, 14.6)
 box('beard', 0, 24.6, 15.8, 4, 3, 3, {pitch: 30})
 box('beard', 0, 22.8, 17.2, 3, 3, 2, {pitch: 24})

 bone('chest', 0, 22, 0)
 box('hide', 0, 22.4, -4, 11, 12, 8)
 box('hide', 0, 22.6, -8.4, 8, 9, 3)
 box('withers', 0, 28.6, -3.6, 6, 2, 8, {pitch: -5})
 for (const s of sides) box('thigh', s * 4.2, 20, -4.4, 4, 8, 7, {pitch: 10})
 box('bib', 0, 20.2, -10.2, 7, 8, 3)
 box('bib', 0, 16.2, -9, 5, 3, 4, {pitch: 14})

 bone('neck', 0, 24.5, -6, 'chest')
 beam('nape', [0, 22.8, -5], [0, 26.4, -8], 7, 9)
 beam('nape', [0, 26.2, -8.6], [0, 36, -13.6], 6, 8)
 box('collar', 0, 25.4, -7.2, 9, 3, 11, {pitch: -39})
 bone('beard', 0, 32, -15.6, 'neck')
 box('beard', 0, 29.6, -15.2, 5, 6, 3, {pitch: -10})
 box('beard', 0, 26.6, -15.4, 3, 5, 2, {pitch: -4})
 bone('bell_0', ...bells[0], 'neck')
 box('bell', 0, 20, -13.6, 4, 3, 4)
 box('bell', 0, 18.2, -13.6, 5, 1, 5)
 box('clapper', 0, 17.3, -13.6, 2, 1, 2)
 for (const s of sides) {
  bone('bell_' + (s + 3) / 2, ...bells[(s + 3) / 2], 'neck')
  box('bell', s * 5, 21.4, -11.6, 3, 2, 3)
  box('bell', s * 5, 20, -11.6, 4, 1, 4)
  box('clapper', s * 5, 19.1, -11.6, 1, 1, 1)
 }

 bone('head', 0, 35, -12.6, 'neck')
 box('skull', 0, 37, -15.4, 8, 7, 8)
 box('bridge', 0, 35.8, -20.6, 5, 6, 6, {pitch: -12})
 box('muzzle', 0, 34, -24.4, 6, 5, 4)
 for (const s of sides) box('cheek', s * 3.5, 34.4, -15.6, 2, 5, 5, {yaw: -s * 8})
 bone('eyes', 0, 37.4, -18.6, 'head')
 for (const s of sides) box('pupil', s * 4, 37.4, -19.1, 3, 3, 1, {yaw: -s * 52})
 bone('jaw', 0, 32.8, -17.4, 'head')
 box('chin', 0, 31.4, -21.6, 4, 2, 7)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.8, 38.4, -12.8, 'head')
  box('ear', s * 6.2, 38.6, -12.6, 5, 3, 1, {roll: s * 8, yaw: s * 14})
  box('ear', s * 9.2, 38.2, -12, 2, 2, 1, {roll: s * 14, yaw: s * 18})
 }
 for (const s of sides) {
  const at = ([x, y, z]) => [s * x, y, z]
  const horns = (paint, points, widths) => points.slice(1).forEach((to, i) => beam(paint, at(points[i]), at(to), widths[i], widths[i], 1))
  bone('antler_' + side(s), s * 2.2, 40, -13.4, 'head')
  horns('beamwood', [[2.2, 39.6, -13.6], [4.4, 43.6, -9.8], [7.8, 48, -7.2], [11, 53, -7.4], [12.4, 57.6, -10.6]], [3, 3, 2, 2])
  horns('velvet', [[12.4, 57.4, -10.4], [11.8, 61.4, -15]], [1])
  horns('beamwood', [[2.6, 40.8, -13], [2.4, 43.2, -17.4]], [2])
  horns('velvet', [[5, 44.4, -9.4], [7.6, 46.6, -13], [8.4, 49.6, -16]], [2, 1])
  horns('velvet', [[9.6, 51, -7.2], [10.4, 55.4, -3]], [1])
  horns('velvet', [[11.6, 54.8, -8.6], [14, 61.8, -7.6]], [1])
  horns('velvet', [[2.4, 43, -17], [1.8, 46, -21]], [1])
  box('scarf', s * 7, 46.8, -8, 4, 2, 4, {roll: -s * 38})
  bone('ribbon_' + side(s), s * 8.4, 46.4, -7.4, 'antler_' + side(s))
  box('sash:1', s * 8.8, 42.4, -7.2, 3, 8, 0, {roll: s * 4})
  box('sash:1', s * 7.2, 43.4, -6.8, 3, 6, 0, {roll: -s * 10})
 }

 for (const s of sides) {
  const x = s * 3.4
  bone('leg_front_' + side(s), x, 18.4, -4.6, 'chest')
  box('thigh', x + s * .3, 14.4, -4.7, 4, 8, 4)
  bone('shin_front_' + side(s), x, 10.4, -5.2, 'leg_front_' + side(s))
  box('leg', x, 7.4, -5, 3, 8, 3)
  box('leg', x, 10.6, -5.2, 4, 3, 4)
  box('cuff', x, 3.6, -5, 4, 3, 4)
  bone('paw_front_' + side(s), x, 2.6, -5, 'shin_front_' + side(s))
  box('hoof', x + s * .35, 1, -5.8, 4, 2, 5)
  box('claw', x, 2, -2.8, 3, 1, 1)

  bone('leg_rear_' + side(s), x, 21, 9.8, 'heart')
  box('thigh', x + s * .7, 20, 10, 4, 8, 7, {pitch: -10})
  box('thigh', x + s * .25, 15.6, 8.4, 4, 7, 6, {pitch: 18})
  bone('shin_rear_' + side(s), x, 15.2, 7.2, 'leg_rear_' + side(s))
  beam('leg', [x + s * .35, 15.2, 7.6], [x + s * .35, 9.6, 12.6], 3, 4, 1)
  bone('hock_rear_' + side(s), x, 9.6, 12.6, 'shin_rear_' + side(s))
  box('leg', x, 7, 12, 3, 7, 3)
  box('cuff', x, 3.6, 11.2, 4, 3, 4)
  bone('paw_rear_' + side(s), x, 2.6, 11.6, 'hock_rear_' + side(s))
  box('hoof', x + s * .35, 1, 10.8, 4, 2, 5)
  box('claw', x, 2, 13.8, 3, 1, 1)
 }
}

// The bells lie before the chest, so they keep their place there when the neck goes down by an angle.
function drape(p, angle, spots = [[0, 0], [0, 0]]) {
 const c = cos(angle * PI / 180), s = sin(angle * PI / 180)
 bells.forEach(([x, y, z], i) => {
  const from = [y - 24.5, z + 6], [up, ahead, inward = 0] = spots[min(i, 1)], [a, b] = [from[0] + up, from[1] - ahead]
  p.move('bell_' + i, -sign(x) * inward, a * c - b * s - from[0], a * s + b * c - from[1])
 })
}

const swing = {freq: 2.4, damp: .16, hang: .85, limit: 60, thick: .1, slack: .1}
const ribbon = {freq: 1.8, damp: .4, hang: .4, limit: 70, slack: .4}
export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: 1.2, loop: true, rate: .9},
  {key: 'jingle', length: 4, gesture: true}, hit(), death(2.5)
 ],
 limbs: {front: 1, rear: 1},
 soft: {
  ear_left: {freq: 5, damp: .35, limit: 20, slack: .15}, ear_right: {freq: 5, damp: .35, limit: 20, slack: .15},
  tail: {freq: 3, damp: .4, limit: 26, slack: .3}, beard: {freq: 2.2, damp: .5, hang: .6, limit: 40, thick: 1.4, slack: .1},
  bell_0: {...swing, freq: 2}, bell_1: swing, bell_2: {...swing, freq: 2.6}, ribbon_left: ribbon, ribbon_right: {...ribbon, freq: 2}
 },
 idle(p, u, t) {
  const glance = look(u, .12, .18, .38, .47), low = look(u, .56, .63, .84, .94)
  const lean = hold(u, .3, .42, .8, .92), chew = hold(u, .02, .06, .14, .18) + hold(u, .48, .54, .86, .92)
  p.move('heart', -.7 * lean, -.3 * lean)
  p.turn('heart', 0, .8 * lean, 1.6 * lean)
  p.step('rear_left', 0, 0, -1.4 * lean, -24 * lean)
  p.turn('chest', .7 * breath((u * 2) % 1), 1.2 * glance, -1.2 * lean)
  p.turn('neck', 3 * glance - 7 * low, 10 * glance - 5 * low)
  p.turn('head', -1 * breath((u * 2) % 1) + 2 * low, 18 * glance - 8 * low, 4 * glance)
  p.turn('jaw', -5 * chew * breath((t * 2) % 1), 7 * chew * sin(2 * PI * 2 * t))
  p.turn('ear_left', 0, 24 * bump(u, .1, .05), 12 * bump(u, .52, .03) + 9 * bump(u, .58, .03))
  p.turn('ear_right', 0, -26 * hold(u, .24, .28, .36, .42), -10 * bump(u, .74, .03))
  p.turn('tail', 14 * bump(u, .68, .025) + 10 * bump(u, .74, .025))
  blink(p, t, [.55, 2.05, 3.4, 3.62])
 },
 walk(p, u) {
  // Each end of the body rides up over its standing leg, so shoulders and rump rise in turn.
  const fore = wave(u, -.11, 2), hind = wave(u, .39, 2)
  gait(p, u, {order: gaits.walk, stride: 11, rise: 3, duty: .64, front: {rise: 5, tuck: 48, peel: 34}, rear: {rise: 3, tuck: 26}})
  p.move('heart', .5 * wave(u, .05), -.6 + .4 * hind)
  p.turn('heart', 1.7 * (fore - hind), 2 * wave(u, .3), 1.4 * wave(u, .05))
  p.turn('chest', 0, -3.4 * wave(u, .3), -1 * wave(u, .1))
  p.turn('neck', -4 - 3.6 * wave(u, -.02, 2), 1 * wave(u, .3))
  p.turn('head', 3 + 2.4 * wave(u, .04, 2), 1.2 * wave(u, .3))
  p.turn('tail', 5 + 3 * wave(u, .1, 2))
 },
 jingle(p, u, t) {
  const high = hold(u, .02, .12, .41, .48), bow = hold(u, .7, .79, .87, .98)
  const shake = hold(u, .42, .47, .56, .69) * sin(2 * PI * 3 * (t - 1.7)), out = hold(u, .76, .82, .86, .96)
  const stamp = hold(u, .12, .2, .21, .25) + hold(u, .26, .33, .34, .38), knock = bump(u, .255, .025) + bump(u, .385, .025)
  p.move('heart', -.5 * hold(u, .06, .14, .36, .44), -.9 * high - .5 * knock - .8 * bow, .8 * bow)
  p.turn('heart', 1.6 * high - 2.4 * bow)
  p.turn('chest', 1.5 * high - 1 * knock - 5 * bow, 0, 2 * shake)
  p.turn('neck', 14 * high - 2 * knock - 28 * bow + 2 * hold(u, .42, .48, .62, .72), 9 * shake, 5 * shake)
  p.turn('head', 4 * high - 18 * bow, 10 * shake, 15 * shake)
  drape(p, 28 * bow)
  p.turn('beard', -10 * bow)
  p.step('front_right', 0, 5.5 * stamp, -2.4 * stamp, -42 * stamp)
  p.turn('jaw', -9 * out)
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 16 * high - s * 22 * bow, -s * 10 * high + s * 12 * bow)
  p.turn('tail', -30 * high)
  blink(p, t, [.3], max(.7 * hold(u, .43, .47, .62, .68), .9 * bow))
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1.4 * k, 1.8 * k)
  p.turn('heart', 3 * k, -3 * k)
  p.turn('chest', 3 * k)
  p.turn('neck', 11 * k, 6 * k)
  p.turn('head', -8 * k, 12 * k, 8 * k)
  p.turn('jaw', -12 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 30 * k, s * 14 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  const kneel = ease(u, .05, .34), slide = ease(u, .18, .5), sink = ease(u, .24, .6), rest = ease(u, .54, .86)
  p.limp(ease(u, .2, .6))
  p.move('heart', 0, -4.5 * kneel - 9.1 * sink)
  p.turn('heart', -14 * kneel * (1 - sink) - sink)
  p.turn('neck', 8 * kneel * (1 - rest) - 65 * rest, 8 * rest)
  p.turn('head', -10 * kneel * (1 - rest) + 46 * rest, 10 * rest, 6 * rest)
  p.turn('jaw', -10 * hold(u, .05, .2, .4, .7))
  p.move('neck', 0, rest, -2 * rest)
  drape(p, 65 * rest, [[-3.6 * rest, -1.6 * rest], [1.4 * kneel - rest, kneel - 2 * rest, .8 * kneel]])
  p.turn('beard', 0, 0, 78 * rest)
  // The legs fold flat beside the belly. The front hoof turns over about its pastern while the
  // cannon comes to lie behind the knee, and the hind hooves slide forward under the haunches.
  const fold = 125 * kneel, c = cos(fold * PI / 180), q = sin(fold * PI / 180)
  const pastern = 2.6 - .5 * kneel + 1.9 * sin(PI * kneel)
  for (const s of sides) {
   p.move('leg_front_' + side(s), s * 2.8 * kneel)
   p.move('leg_rear_' + side(s), s * 2.7 * slide)
   p.step('front_' + side(s), 0, pastern - 2.6 * c - 3.3 * q, 3.3 - 3.3 * c + 2.6 * q, -fold)
   p.step('rear_' + side(s), 0, 0, -11 * slide)
   p.turn('ear_' + side(s), 0, s * 12 * rest, s * 18 * rest)
  }
  blink(p, 0, [], ease(u, .56, .76))
 }
}
