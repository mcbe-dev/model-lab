import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, smooth, strike, ring, range, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'
import {blink, blow, glance, flinch, topple} from './acts.mjs'
import {ramps} from '../tones.mjs'
import {fur, eye, paw, ramp, tone, hash} from './coats.mjs'
import {limb} from './parts.mjs'

const {sin, cos, PI} = Math
const ball = [0, 6, -3]
// Rows of spines from the brow to the rump. The first three ride on the hood, which turns about `ball`: their angle over
// the brow comes first. The third waits inside the body until the hood comes forward. The others sit on the back.
const hood = [
 {at: 60, R: 6, rx: 4.3, lift: 36, arc: [-54, -18, 18, 54]},
 {at: 100, R: 6.2, rx: 5.5, lift: 46, arc: [-66, -33, 0, 33, 66]},
 {at: 146, R: 4.8, rx: 4, lift: 16, arc: [-62, -21, 21, 62]}
]
const back = [
 {z: 1.4, y: 7.2, rx: 5, ry: 4.6, lift: 34, arc: [-50, -17, 17, 50]},
 {z: 4.2, y: 7.2, rx: 5, ry: 4.4, lift: 27, arc: [-68, -34, 0, 34, 68]},
 {z: 6.6, y: 7, rx: 4.4, ry: 3.6, lift: 16, arc: [-56, -19, 19, 56]}
]
function build({bone, box, within}) {
 const beam = limb(box)
 const barrel = (paint, z, d, y, W, H, sag, c = 3) => {
  box(paint, 0, y + (H - c - sag + 2) / 2, z, Math.round(2 * W), Math.round(H - c + sag - 2), d)
  box(paint, 0, y + (H - sag) / 2, z + .25, Math.round(2 * (W - c)) + 2, Math.round(H + sag), d)
  for (const s of sides) box(paint, s * (W - c / 2 - 1.06), y + H - c / 2 - 1.06, z, Math.round(c * 1.414) + 1, 3, d - 1, {roll: -45 * s})
 }
 // One spine: a slim diamond that lies back from its root and ends in a pale point.
 const spine = (x, y, z, turn) => within([x, y, z], turn, () => {
  box('spine', 0, 0, 1, 2, 2, 4, {roll: 45})
  box('tip', 0, 0, 3.7, 1, 1, 2, {roll: 45})
 })
 bone('heart', 0, 7, 1.5, null)
 barrel('coat', 1.6, 7, 7.1, 5.8, 4.7, 4.6)
 barrel('coat', -3, 3, 7.7, 4.2, 2.6, 2.6, 1.8)
 barrel('coat', 6, 3, 7.4, 4.5, 3.9, 4, 2.6)
 // A leather girth carries the ink bottle on the left and the letter on the right.
 for (const s of sides) box('leather', s * 5.2, 6.2, 1.2, 2, 6, 2)
 box('leather', 0, 2.8, 1.2, 9, 2, 2)
 box('leather', 7.3, 4.4, 1.2, 4, 3, 4)
 box('bottle', 7.3, 6.6, 1.2, 3, 4, 3)
 box('gold', 7.3, 9, 1.2, 2, 2, 2)
 box('gold', 9.2, 4.6, 1.2, 1, 2, 2)
 box('leather', -6.7, 4.2, 1.2, 2, 3, 7)
 within([-6.7, 6.4, 1.2], {pitch: 8}, () => box('letter', 0, 0, 0, 1, 6, 6))
 bone('hood', ...ball)
 for (const at of [78, 110, 142, 170]) {
  const a = at * PI / 180
  within([0, ball[1] + 5.4 * sin(a), ball[2] - 5.4 * cos(a)], {pitch: at - 90}, () => box('coat:cap', 0, 0, 0, 8, 2, 4))
 }
 for (const [i, {at, R, rx, lift, arc}] of hood.entries()) {
  const up = R * sin(at * PI / 180), front = R * cos(at * PI / 180)
  bone('row_' + i, 0, ball[1] + .75 * up, ball[2] - .75 * front, 'hood')
  for (const a of arc) spine(sin(a * PI / 180) * rx, ball[1] + cos(a * PI / 180) * up, ball[2] - cos(a * PI / 180) * front, {roll: -a, pitch: at - 90 - lift})
 }
 for (const [i, {z, y, rx, ry, lift, arc}] of back.entries()) {
  bone('row_' + (i + 3), 0, y + ry * .7, z)
  for (const a of arc) spine(sin(a * PI / 180) * rx, y + cos(a * PI / 180) * ry, z, {roll: -a, pitch: -lift})
 }
 bone('rump', 0, 6.4, 7)
 for (const [x, y, lift] of [[-3, 6.6, 4], [0, 7.8, 10], [3, 6.6, 4], [-1.6, 4.6, -10], [1.6, 4.6, -10]]) spine(x, y, 7, {pitch: -lift, yaw: 6 * x})
 bone('tail', 0, 4, 7.4)
 box('coat:leg', 0, 3.6, 8.4, 2, 2, 3, {pitch: 14})
 // Three quill pens, stuck among the spines nib first.
 for (const [i, [x, y, z, pitch, yaw, roll]] of [[-2.4, 11, 1.8, 14, 40, 20], [2.2, 11, 3.6, 24, -36, -16], [-.4, 10.6, 5.8, 38, 24, 5]].entries()) {
  bone('pen_' + i, x, y, z)
  within([x, y, z], {roll}, () => within([0, 0, 0], {pitch}, () => within([0, 0, 0], {yaw}, () => {
   box('shaft', 0, 3.4, 0, 1, 9, 1)
   box('vane', 0, 6.4, 0, 0, 8, 5)
  })))
 }
 bone('head', 0, 6.4, -4.4)
 box('coat:face', 0, 6.7, -6, 8, 6, 4)
 for (const s of sides) within([s * 3.8, 5.2, -6.2], {yaw: s * 20}, () => box('coat:cheek', 0, 0, 0, 2, 4, 3))
 bone('eyes', 0, 7.4, -8, 'head')
 for (const s of sides) box('eye', s * 2.7, 7.4, -7.9, 2, 3, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3.4, 8.8, -5, 'head')
  within([s * 3.8, 9.3, -5], {roll: -24 * s, yaw: -14 * s}, () => box('ear', 0, .6, 0, 3, 3, 1))
 }
 // The muzzle tapers to an upturned snout and folds under the chest with the head.
 bone('snout', 0, 4.4, -7.8, 'head')
 box('coat:face', 0, 4.9, -9, 3, 3, 3)
 within([0, 4.7, -10], {pitch: 12}, () => {
  box('coat:face', 0, 0, -1, 2, 2, 3)
  box('nose', 0, .5, -2.6, 2, 2, 1)
 })
 bone('jaw', 0, 3.6, -7.6, 'snout')
 box('coat:cheek', 0, 3.4, -8.6, 2, 1, 3)
 for (const s of sides) for (const [end, z] of [['front', -2.2], ['rear', 5]]) {
  const x = s * 3.2, name = '_' + end + '_' + side(s)
  bone('leg' + name, x, 3.6, z)
  beam('coat:leg', [x, end === 'front' ? 5.2 : 4.2, z], [x + s * .3, 1, z - .2], 3, 3)
  bone('foot' + name, x + s * .3, 1.2, z - .2, 'leg' + name)
  box('foot', x + s * .3, .5, z - .9, 3, 1, 4)
 }
}

const quill = ramp('211512 38241b 5c3d2a 94704a d9bd8e f8ecd2'), pale = ramp('86664a ab8763 cfac84 e6caa2 f3e0c0 fdf3df')
// Dark skin under the spines, pale fur below a ragged edge that climbs to the brow, and a brown mask through the eyes.
const pelt = fur((x, y, z, {side}, [part]) => {
 if (part === 'leg') return [pale, y < 2.4 ? .2 : 1.4]
 if (part === 'cap') return [quill, 1.4]
 if (part === 'cheek') return [pale, 4.4]
 if (part === 'face') {
  if (y > 8.8) return [quill, 2.2]
  if (z < -8.2) return [pale, y > 5.7 ? .8 : 4.2]
  return Math.abs(x) > 1.2 && y > 5.4 ? [pale, .6] : [pale, 4]
 }
 return y > (z < -3 ? 8 : z > 5 ? 4.4 : 6.8) ? [quill, side > 3 ? 1.6 : 1.2] : [pale, y < 4.2 ? 4.2 : 3.4]
}, {seed: 4, long: 4, jag: 1.2})
const coats = {
 coat: pelt,
 eye: eye('8a4f1e'),
 foot: paw(ramp('6e4038 8c564a ab7060 c78a76 dda592 efc2b0'), 3, 3),
 nose: ({side, x, y}) => ramps.ink[side === 4 ? 3 : side === 1 && y === 0 && x === 0 ? 5 : y ? 0 : 1],
 ear: ({side, x, y, W, H}) => side === 1 && x > 0 && x < W - 1 && y > 0 ? ramps.pink[y === H - 1 ? 1 : 3] : pale[side === 4 || y === 0 ? 3 : side === 1 ? 2 : 1],
 // Bands along a spine: a dark root, a brown waist and a pale end.
 spine: ({side, x, y, W, H}) => {
  const at = side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : side === 5 ? y : side === 1 ? 0 : 3
  return tone(quill, [1, 1, 2, 4][at] - ((side > 3 ? x : y) && side !== 4 ? 1 : 0))
 },
 tip: ({side}) => quill[side === 4 || side === 3 ? 5 : side === 5 ? 3 : 4],
 shaft: ({y, H}) => quill[y > H - 3 ? 0 : y % 3 ? 2 : 1],
 // Barbs that slope up from the shaft, a few splits in the edge and a tip dipped in ink.
 vane: ({side, x, y, W, H}) => {
  if (side !== 0 && side !== 2) return
  const out = Math.abs(x - 2)
  if (out > y || out === 2 && (y === 4 || y > H - 2)) return
  return y + out < 3 ? ramps.navy[1 + out] : ramps.cream[(y + out) % 3 ? out > 1 ? 4 : 5 : 2]
 },
 // Blue ink behind glass, a bright level line and a paper label.
 bottle: ({side, x, y, W, H}) => side === 4 ? ramps.navy[2] : side === 5 ? ramps.navy[0] : y === 0 ? ramps.lens[3] : x === 0 ? ramps.navy[4] : ramps.navy[y === 1 ? 3 : 1 + (hash(x, y, side) > .6)],
 letter: ({side, x, y, W, H}) => {
  if (side !== 0 && side !== 2) return ramps.cream[side === 4 ? 5 : 2]
  const X = Math.abs(x + .5 - W / 2)
  if (X < 1.1 && y > 0 && y < 3) return ramps.red[y === 1 ? 5 : 3]
  return ramps.cream[y === Math.round(3 - X) ? 1 : x === 0 || x === W - 1 ? 3 : 5]
 }
}

const legs = quadruped({front: ['leg', 'foot'], beat: 'trot'})
const gait = {reach: 4, duty: .5, lift: 1.5, peel: 12, curl: 8, toe: 6}
// Raises the spines, in degrees for the whole dome or row by row.
const bristle = (p, by) => {
 for (const i of range(6)) p.turn('row_' + i, -(typeof by === 'function' ? by(i) : by))
 p.turn('rump', -.3 * (typeof by === 'function' ? by(6) : by))
}
const motion = {
 step: .05,
 trail: {
  ear_left: {hz: 5, fade: .3, limit: 16}, ear_right: {hz: 5, fade: .3, limit: 16},
  pen_0: {hz: 2.6, fade: .16, limit: 13}, pen_1: {hz: 3, fade: .16, limit: 13}, pen_2: {hz: 2.8, fade: .16, limit: 13}
 },
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'trundle', length: .4, loop: true, travel: true, ...paced(.4, gait)},
  {key: 'curl', length: 4, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  // It sniffs high to the left, checks the right and shakes the spines into place from the brow to the rump.
  const t = 4 * u, high = glance(u, .1, .16, .36, .44), low = glance(u, .66, .72, .84, .92), sniff = Math.max(high, low) * Math.max(0, wave(u, 0, 14))
  p.move('heart', .25 * wave(u, .1), .16 * wave(u, 0, 2) - .16)
  p.turn('heart', 0, 0, .8 * wave(u, .15))
  p.turn('head', 11 * high - 7 * low + 1.2 * wave(u, .2, 2), 16 * low - 13 * high, 5 * high - 4 * low)
  p.turn('snout', 9 * sniff)
  p.turn('jaw', -5 * sniff)
  bristle(p, i => 3 * wave(u, .1 + .03 * i, 2) + 22 * strike(u, .5 + .014 * i, .03) + 12 * strike(u, .555 + .014 * i, .025))
  p.turn('ear_left', 0, 0, -16 * strike(u, .3, .025))
  p.turn('ear_right', 0, 0, 16 * strike(u, .8, .025))
  p.turn('tail', 0, 16 * strike(u, .54, .03) - 16 * strike(u, .59, .03))
  stand(p, legs)
  blink(p, t, [.35, 1.8, 2.05, 3.75])
 },
 trundle(p, u) {
  p.move('heart', .25 * wave(u, .25), .3 * wave(u, .1, 2) + .5)
  p.turn('heart', .8 * wave(u, .15, 2), 2.4 * wave(u, .2), 4 * wave(u, .25))
  p.turn('head', -4 + 1.6 * wave(u, .25, 2), -2.4 * wave(u, .2), -3.4 * wave(u, .25))
  p.turn('snout', 4 * wave(u, 0, 2))
  bristle(p, i => 4 * wave(u, .15 + .08 * i, 2) - 2)
  p.turn('tail', 0, 14 * wave(u, .4))
  walk(p, u, legs, gait)
 },
 curl(p, u) {
  // It sniffs, starts, folds the face under the chest and pulls the hood over it, rocks, peeks out and unrolls.
  const t = 4 * u, sniff = strike(t, .2, .09) + strike(t, .4, .09), start = hold(t, .5, .58, .6, .78)
  const tuck = hold(t, .64, .84, 3.25, 3.6), cover = hold(t, .72, .98, 3.1, 3.5), open = smooth((t - 2.45) / .2), peek = smooth((t - 2.58) / .25)
  const face = tuck * (1 - peek), lid = cover * (1 - .9 * open), spiky = hold(t, .5, .58, 3.25, 3.7), away = hold(t, .54, .7, 3.4, 3.75)
  const since = Math.max(0, t - .95), rock = 26 * sin(2 * PI * .9 * since) * Math.exp(-.7 * since) * (1 - smooth((t - 2.2) / .35))
  p.move('heart', 0, 1.6 * start - 1.4 * tuck)
  p.turn('heart', 5 * sniff * (1 - tuck) + 4 * start)
  p.turn('head', 6 * sniff + 12 * start - 78 * face, 14 * peek * tuck * wave(t, .1, 1.6))
  p.move('head', 0, .5 * face, -.4 * tuck)
  p.turn('snout', 8 * sniff - 108 * face + 7 * peek * wave(t, 0, 5))
  p.turn('hood', -86 * lid)
  bristle(p, i => (i === 2 ? 42 : 34 + 4 * ring(t, .58, 6, 5)) * (i === 2 ? lid ** 5 : spiky) + 9 * strike(t, 3.76 + .03 * i, .1))
  for (const s of sides) {
   p.turn('ear_' + side(s), 22 * face)
   p.move('ear_' + side(s), 0, -1.2 * face)
  }
  // The feet stay under the belly, so they are placed before the ball rocks and tips back to let the nose swing past.
  for (const {s, end, chain} of legs) place(p, chain, {x: 1.5 * s * away, z: end === 'front' ? 2.6 * away : -.4 * away})
  p.move('heart', 0, 0, 7 * rock * PI / 180)
  p.turn('heart', rock + 60 * face * (1 - face))
  p.land()
  blink(p, t, [.12, 2.95, 3.72])
 },
 hit(p, u) {
  bristle(p, 34 * blow(u))
  const k = flinch(p, u, legs, {back: 1.2, drop: .7, pitch: 6})
  p.turn('jaw', -14 * k)
  for (const s of sides) p.turn('ear_' + side(s), -24 * k)
 },
 death(p, u) {
  const {shock, rest, thud} = topple(p, u, legs, {height: 6, sag: .8})
  bristle(p, 30 * shock + 12 * thud - 7 * rest)
  p.turn('snout', -12 * rest)
  p.turn('jaw', -12 * rest)
  for (const s of sides) p.turn('ear_' + side(s), -20 * shock - 10 * rest)
  p.turn('tail', -14 * rest)
 }
}

export default {
 id: 'inkquill_hedgehog',
 story: 'A hedgehog keeps the station quills in its spines and lends them out for signatures. It counts them back in every evening.',
 role: 'Creature', health: 10, collision: {width: .7, height: .9}, yaw: .66, pitch: .26,
 egg: ['#55331f', '#ece0cb'], build, coats, motion
}
