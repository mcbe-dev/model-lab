import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, ramp, hold, bump, drop, hit, death, plume, quiet} from '../moves.mjs'
import {limbs, step, gaits} from '../gait.mjs'
import {tone, noise, cluster, border, runs, skin, snowflake, styles} from '../paint.mjs'

// Angles count down from straight ahead: 90 hangs, -90 points up.
const trunk = {
 angles: [56, 78, 82, 56, 12, -38], lengths: [4, 4, 4, 3, 3, 3],
 girth: [[5, 5], [5, 5], [4, 4], [4, 4], [3, 3], [3, 3]]
}
const puffs = ['a', 'b', 'c', 'd']

export function model(creature) {
 const {bone, box, curve} = creature('trail_calf', {
  story: 'A mammoth calf on its first crossing. It carries the mail because nobody trusts it with the lunch.',
  role: 'Juvenile', health: 30, collision: {width: 1.4, height: 1.7}, yaw: .7, pitch: .24, paints
 })
 const lock = (paint, x, top, z, w, h, d, turn = {}) => box(paint, x, top - h / 2, z, w, h, d, {pivot: [x, top, z], ...turn})

 bone('heart', 0, 14, 2, 'root')
 box('sleek:hide2', 0, 11.5, 1.5, 12, 4, 16)
 box('tuft:fur4', 0, 18, 1.5, 16, 11, 18)
 box('tuft:fur5', 0, 24, 1.5, 13, 4, 16)
 box('tuft:fur52', 0, 26, -5.4, 11, 4, 5)
 box('tuft:fur41', 0, 18.5, 11, 13, 9, 3)
 box('tuft:fur42', 0, 17, -8.5, 13, 10, 3)
 for (const s of sides) {
  for (const [i, z] of [-6.4, -2.3, 1.8, 5.9, 10].entries()) lock('tuft:fur3' + i % 3, s * 7.2, 15.5, z, 2, 7, 5, {roll: s * 9, pitch: 14})
  for (const [i, z] of [-6, 9.4].entries()) lock('tuft:fur4' + i, s * 7.8, 22.5, z, 2, 9, 6, {roll: s * 8, pitch: 10})
 }
 for (const [i, x] of [-4.6, 0, 4.6].entries()) {
  lock('tuft:fur3' + i, x, 14, -9, 5, [5, 6, 5][i], 2, {pitch: 10, roll: [-12, 0, 12][i]})
  lock('tuft:fur3' + i, x, 15, 11.6, 5, 7, 2, {pitch: -8, roll: [12, 0, -12][i]})
 }
 box('blanket', 0, 26.2, 2.5, 14, 2, 11)
 box('girth', 0, 17, 2.5, 17, 14, 3)
 for (const s of sides) {
  box('blanket', s * 7.6, 24.7, 2.5, 5, 2, 11, {roll: -s * 44})
  box('blanket', s * 9.2, 19, 2.5, 2, 9, 11)
 }
 for (const s of sides) {
  bone('bag_' + side(s), s * 9, 21, 2.5)
  box('calfbag', s * 12.4, 15, 2.5, 5, 9, 11)
  if (s < 0) box('clasp', -15, 18.4, 2.5, 1, 3, 3)
  bone('lid_' + side(s), s * 9.8, 20, 2.5, 'bag_' + side(s))
  if (s > 0) box('hem', 10.6, 23, 2.5, 2, 6, 12, {roll: -12})
  else box('hem', -12.7, 20.4, 2.5, 6, 2, 12)
 }
 bone('letters', 12.4, 18, 2.5, 'bag_left')
 box('calfletter', 13.4, 20, 1.5, 1, 7, 7, {pitch: 9})
 box('calfletter:1', 11.6, 21, 3.5, 1, 7, 7, {pitch: -11})
 bone('tail', 0, 21, 12)
 box('sleek:hide2', 0, 19, 14, 2, 6, 2, {pitch: -30})
 bone('tail_tip', 0, 16.6, 15.6, 'tail')
 box('tuft:fur5', 0, 15, 16.4, 3, 5, 3, {pitch: -20})

 bone('head', 0, 21, -8)
 const H = -15.5
 box('tuft:fur5', 0, 22.5, H, 18, 12, 12)
 box('tuft:fur51', 0, 29.4, H + .5, 15, 3, 10)
 box('tuft:fur52', 0, 31.4, H + 1, 11, 2, 7)
 box('tuft:fur53', 0, 27.4, H - 6.2, 14, 4, 2)
 for (const s of sides) {
  lock('tuft:fur4', s * 8.6, 20, H + 1.5, 3, 7, 6, {roll: s * 14, pitch: 10})
  lock('tuft:fur43', s * 7.4, 17.5, H - 3.6, 3, 4, 4, {roll: s * 20, pitch: 12})
 }
 box('sleek:hide2', 0, 16, H - 5.6, 9, 3, 3)
 bone('jaw', 0, 16, H - 2, 'head')
 box('sleek:hide22', 0, 14.6, H - 4, 6, 2, 6)
 bone('fringe', 0, 31.6, H + 2, 'head')
 curve('tuft:fur54', [[0, 31, H + 3], [.4, 34.4, H], [1.6, 35, H - 4.4], [2.6, 32.4, H - 7.6], [3, 29.6, H - 8.2]], [5, 4, 3, 2])
 curve('tuft:fur57', [[-1.6, 31.6, H + 1], [-4.4, 33.4, H - 2.4], [-6.2, 31, H - 5.6]], [4, 3])
 for (const s of sides) {
  bone('eye_' + side(s), s * 6.2, 20.6, H - 6, 'head')
  box('calfeye', s * 6.2, 20.6, H - 6, 5, 6, 1)
  bone('eyelid_' + side(s), s * 6.2, 23.6, H - 4.8, 'head')
  box('calflid', s * 6.2, 20.6, H - 4.8, 5, 6, 1)
  bone('ear_' + side(s), s * 8.5, 25, H + 3, 'head')
  for (const [w, h] of [[8, 4], [6, 7], [4, 8]]) box('calfear', s * 12, 23.6, H + 4.6, w, h, 2, {yaw: -s * 32, roll: s * 6})
  bone('tusk_' + side(s), s * 4, 15.5, H - 7, 'head')
  curve('calftusk', [[s * 4.3, 16, H - 5.6], [s * 5.6, 12.6, H - 8.4], [s * 7, 11.2, H - 11.8], [s * 7.8, 12.8, H - 15]], [3, 2, 1], 1)
 }
 let y = 20, z = H - 5.6
 trunk.angles.forEach((angle, i) => {
  const a = angle * Math.PI / 180, d = trunk.lengths[i], [w, h] = trunk.girth[i]
  bone('trunk_' + i, 0, y, z, i ? 'trunk_' + (i - 1) : 'head')
  box('calftrunk:' + i, 0, y - Math.sin(a) * d / 2, z - Math.cos(a) * d / 2, w, h, d + 1, {pitch: -angle})
  y -= Math.sin(a) * d
  z -= Math.cos(a) * d
 })
 for (const [i, tag] of puffs.entries()) for (let j = 0; j < 3; j++) {
  bone('spray_' + tag + '_' + j, i * .7 - 1.05, y, z, 'trunk_5')
  box('snow', i * .7 - 1.05, y, z, 2, 2, 2)
 }
 for (const s of sides) for (const [name, at] of [['front', -4.5], ['rear', 7.5]]) {
  const end = name + '_' + side(s), x = s * 4.5
  bone('leg_' + end, x, 11, at, 'root')
  box('sleek:hide23', x, 9, at, 6, 7, 7)
  bone('shin_' + end, x, 6.8, at - 1.9, 'leg_' + end)
  box('sleek:hide24', x, 6, at, 6, 8, 5)
  bone('paw_' + end, x, 2.5, at, 'shin_' + end)
  box('sleek:hide21', x, 1.5, at - .5, 7, 3, 8)
  for (const i of [-1, 0, 1]) box('tooth', x + i * 2.45, 1, at - 4.6, 2, 2, 1)
 }
}

const eye = ['.kkk.', 'kwddk', 'kgdgk', 'kgggk', 'kGGGk', '.kkk.']
const paints = {
 calfeye({side, x, y}) {
  if (side !== 1) return tone('black', 1 + runs({x, y}))
  const art = eye[y][x]
  return art === 'k' ? tone('black', 1) : art === 'd' ? tone('black', 0) : art === 'w' ? tone('fur', 6) : art === '.' ? tone('fur', 4) : tone('glow', art === 'g' ? 2 : 1)
 },
 // A closed eye: fur with a dark line of lashes that sags in the middle.
 calflid({side, x, y, W}) {
  const edge = x === 0 || x === W - 1
  if (side === 1 && y === (edge ? 3 : 4)) return tone('black', 1)
  return tone('fur', y === 0 || side === 4 ? 5 : y === 5 || side === 5 || edge && y === 4 ? 3 : 4)
 },
 calfear(f) {
  const {x, y, W, H, side} = f, X = Math.abs(x + .5 - W / 2), Y = Math.abs(y + .5 - H / 2)
  if (side !== 1 || X > 2 || Y > 2.5 || X > 1 && Y > 2) return skin('hide', 2)(f)
  return tone('blush', y < H / 2 ? 1 : 0)
 },
 calftrunk(f, i) {
  return f.side === 5 ? tone('hide', 1 + (cluster(f, 3 * i) > .5)) : skin('hide', 3, Number(i) + 11)(f)
 },
 calftusk(f) {
  const {x, y, W, H, side} = f, along = side > 3 ? y / H : side === 2 ? 1 - x / W : side === 0 ? x / W : 1
  return tone('ice', 2.4 + 2.2 * along + (side === 4 || side < 4 && y === 0 ? .8 : 0) - (side === 5 ? 1.4 : 0))
 },
 calfbag(f) {
  const {x, y, W, H, side} = f
  if ((side === 0 || side === 2) && snowflake(W, H - 1, 1)(x, y - 1)) return tone('fur', y < 5 ? 6 : 5)
  return styles.satchel(f)
 },
 calfletter(f, seal) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('fur', 5 + runs(f))
  const fold = Math.abs(x + .5 - W / 2)
  if (y === H - 1 || Math.abs(3.2 - fold - y) < .5) return tone('fur', 3)
  if (!seal && y === 1 && x === 1) return tone('cloth', 2)
  return tone('fur', 6)
 }
}

const shapes = {
 sniff: [40, 46, 34, 2, -34, -66],
 curl: [46, 68, 96, 128, 164, 202],
 reach: [26, 44, 62, 50, 14, -14],
 scoop: [48, 70, 79, 40, -20, -70],
 over: [-20, -62, -84, -98, -116, -142],
 tuck: [22, 64, 112, 156, 198, 236],
 slack: [34, 50, 54, 46, 34, 20]
}
const {sin, cos, PI} = Math
// Bends the trunk toward weighted shapes, side(i) leans one segment toward -X.
function coil(p, weights, side = () => 0) {
 let last = 0
 trunk.angles.forEach((angle, i) => {
  const turn = Object.entries(weights).reduce((sum, [name, k]) => sum + k * (angle - shapes[name][i]), 0)
  const a = (angle - turn + last) * PI / 180, lean = side(i)
  p.turn('trunk_' + i, turn - last, lean * cos(a), -lean * sin(a))
  last = turn
 })
}
const leg = {front: -4.5, rear: 7.5}
const put = limbs([['heart', [0, 14, 2]]], Object.fromEntries(Object.entries(leg).map(([name, z]) =>
 [name, {x: 4.5, hip: [11, z], knee: [6.8, z - 1.9], ankle: [2.5, z], bend: 1}])))
const stand = (p, place = () => ({})) => {
 for (const s of sides) for (const name of ['front', 'rear']) put(p, name, s, place(name, s))
}
const ears = (p, angle) => { for (const s of sides) p.turn('ear_' + side(s), 0, s * angle(s)) }
// Bags hang on their straps and only swing away from the body.
const bags = (p, angle, hop = 0) => {
 for (const s of sides) {
  p.turn('bag_' + side(s), 0, 0, s * Math.max(0, angle(s)))
  p.move('bag_' + side(s), 0, hop)
 }
}
const shut = (p, k) => {
 for (const s of sides) {
  p.move('eyelid_' + side(s), 0, 0, k > .02 ? -1.9 : 0)
  p.grow('eye_' + side(s), k > .9 ? .86 : 1)
  p.grow('eyelid_' + side(s), 1, k > .02 ? k : 1, 1)
 }
}
const still = p => { for (const tag of puffs) quiet(p, 'spray_' + tag) }

export const motion = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: 1, loop: true, rate: .63},
  {key: 'spray', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  const sniff = hold(u, .06, .24, .4, .56), curl = hold(u, .56, .74, .8, .98), flick = hold(u, .64, .68, .7, .76)
  p.move('heart', 0, .35 * wave(u, .12, 2) - .1)
  p.turn('heart', .7 * wave(u, .2, 2), 0, 1.6 * wave(u, .05))
  stand(p)
  p.move('head', 0, 0, -.8 * sniff)
  p.turn('head', 1.6 * wave(u, .22, 2) + 5 * sniff + 1.5 * curl, 9 * sniff - 9 * curl, 9 * sniff - 5 * curl)
  coil(p, {sniff, curl: .46 * curl}, i => 3.5 * wave(u, .1 + i * .06) + 2.5 * sniff * wave(u, i * .08, 4))
  shut(p, hold(u, .46, .482, .5, .535) + hold(u, .9, .92, .935, .965))
  ears(p, s => 5 * wave(u, .15, 2) + 10 * sniff + (s > 0 ? 34 : 12) * flick)
  p.turn('fringe', 3 * wave(u, .3, 2), 0, 3 * wave(u, .2) + 4 * sniff)
  bags(p, () => 1.4 + 1.4 * wave(u, .25, 2))
  p.turn('tail', 4 * wave(u, .1, 2), 0, 15 * wave(u, .1, 2))
  p.turn('tail_tip', 0, 0, 13 * wave(u, .26, 2))
  still(p)
 },
 walk(p, time) {
  const u = time + .175
  p.move('heart', 0, .7 * wave(u, .18, 2) - .1)
  p.turn('heart', 1.8 * wave(u, .32, 2), 0, 3.6 * wave(u, .17))
  stand(p, (name, s) => step(u - gaits.walk[name + '_' + side(s)], {length: 6, rise: 1.4, duty: .6, toe: 20}))
  p.move('head', 0, 0, -.5)
  p.turn('head', 2 + 4.5 * wave(u, .3, 2), 3 * wave(u, .1), -3 * wave(u, .2))
  coil(p, {sniff: .22 + .16 * wave(u, .42, 2)}, i => 6 * wave(u, .22 + i * .07))
  shut(p, 0)
  ears(p, () => 4 + 13 * wave(u, .42, 2))
  p.turn('fringe', 8 * wave(u, .46, 2), 0, 5 * wave(u, .34))
  bags(p, s => 5 + 4 * wave(u, .4, 2) + 2 * s * wave(u, .3), .35 * wave(u, .38, 2))
  p.move('letters', 0, .5 + .5 * wave(u, .5, 2))
  p.turn('tail', 7 * wave(u, .4, 2), 0, 14 * wave(u, .3))
  p.turn('tail_tip', 6 * wave(u, .5, 2), 0, 14 * wave(u, .44))
  still(p)
 },
 spray(p, u) {
  const wind = hold(u, 0, .06, .07, .14), dip = hold(u, .06, .18, .28, .4), drag = ramp(u, .17, .28)
  const up = hold(u, .31, .46, .7, .81), shake = hold(u, .78, .83, .9, .99), blow = hold(u, .43, .48, .72, .78)
  p.move('heart', 0, -.9 * dip + .3 * up - .4 * shake, -.7 * dip + .8 * up)
  p.turn('heart', 2 * wind - 4 * dip + 3.4 * up, 0, 3.4 * shake * wave(u, 0, 10))
  stand(p)
  p.move('head', 0, .4 * up, -1.4 * up - .5 * shake)
  p.turn('head', 5 * wind - 9 * dip + 12 * up + 2 * blow * wave(u, 0, 8), 10 * shake * wave(u, .02, 10), 9 * shake * wave(u, .06, 10))
  coil(p, {reach: dip * (1 - drag), scoop: dip * drag, over: up, sniff: .5 * wind + .4 * shake},
   i => 7 * blow * wave(u, i * .05, 4) + 7 * shake * wave(u, .04 + i * .03, 10))
  shut(p, hold(u, .47, .49, .74, .76) + hold(u, .8, .82, .95, .97))
  ears(p, () => 12 * dip - 8 * wind + 22 * up + shake * (14 + 26 * wave(u, .08, 10)))
  p.turn('fringe', 14 * up - 8 * dip, 0, 16 * shake * wave(u, .1, 10))
  bags(p, s => 5 * dip + 3 * up + shake * (10 + 9 * s * wave(u, .06, 10)))
  p.move('letters', 0, shake * (.8 + .7 * wave(u, .1, 10)))
  p.turn('tail', 14 * up + 10 * shake, 0, 16 * (up + shake) * wave(u, 0, 7))
  p.turn('tail_tip', 0, 0, 14 * (up + shake) * wave(u, .12, 7))
  for (const [i, tag] of puffs.entries()) plume(p, 'spray_' + tag, u + i * .03, {cycles: 4, strength: 1.2 * blow, travel: [i * 2 - 3, 3, 9]})
 },
 hit(p, u) {
  const k = ramp(u, 0, .25) * (1 - ramp(u, .3, .85)) - .16 * hold(u, .72, .86, .88, 1), late = hold(u, .1, .38, .45, 1)
  p.move('heart', 0, -.5 * k, 1.1 * k)
  p.turn('heart', 5 * k, 0, 2 * k)
  stand(p)
  p.move('head', 0, .3 * k, -1.2 * k)
  p.turn('head', 7 * k, 7 * k, 7 * k)
  coil(p, {tuck: .85 * hold(u, 0, .28, .42, 1)})
  shut(p, hold(u, .05, .12, .4, .62))
  ears(p, () => 40 * k)
  p.turn('fringe', -14 * k + 8 * late)
  bags(p, () => 13 * late)
  p.move('letters', 0, 1.4 * late)
  p.turn('tail', 26 * late, 0, 8 * late)
  still(p)
 },
 death(p, u) {
  const start = hold(u, 0, .06, .1, .2), buckle = hold(u, .08, .3, .44, .62), tip = drop((u - .3) / .28)
  const settle = ramp(u, .56, .76), rest = ramp(u, .7, .96), jolt = bump(u, .64, .07)
  p.move('root', 13 * tip)
  p.turn('root', 0, 0, -3 * start + 88 * tip - 4 * jolt)
  p.move('heart', 0, .3 * start - 1.8 * buckle, .8 * start - 1.2 * buckle)
  p.turn('heart', 4 * start - 5 * buckle)
  stand(p, (name, s) => ({
   y: .3 * tip, z: (name === 'front' ? s > 0 ? 1.5 : -3.5 : s > 0 ? -2 : 3.5) * tip - (name === 'front' ? 3 : .6) * buckle
  }))
  for (const s of sides) for (const name of ['front', 'rear']) p.turn('leg_' + name + '_' + side(s), 0, 0, -13 * settle)
  p.move('head', 1.9 * tip, 0, -tip)
  p.turn('head', 8 * start + 10 * buckle - 6 * settle, 0, 3 * tip - 5 * settle)
  coil(p, {sniff: start, tuck: .8 * ramp(u, .1, .3) * (1 - rest), slack: rest}, i => [0, 6, 22, 26, 0, -26][i] * settle)
  shut(p, ramp(u, .5, .6))
  for (const s of sides) p.turn('ear_' + side(s), 0, s < 0 ? 48 * tip : 14 * start + 16 * jolt - 10 * settle)
  p.turn('fringe', -8 * start, 0, 18 * settle)
  p.turn('bag_right', 0, 0, -60 * ramp(u, .3, .5) - 120 * ramp(u, .46, .6))
  p.move('bag_right', -2 * ramp(u, .46, .6), 6.5 * ramp(u, .44, .6))
  p.turn('bag_left', 0, 0, 6 * start + 14 * jolt)
  p.move('letters', 0, 1.6 * settle)
  p.turn('tail', 0, 0, -44 * settle)
  p.turn('tail_tip', 0, 0, -18 * settle)
  still(p)
  return 1
 }
}
