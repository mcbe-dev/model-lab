import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, strike, ring, hit, death} from '../curves.mjs'
import {biped, walk, stand, level, paced} from '../gait.mjs'
import {frames, apply, flip, plus, minus} from '../matrix.mjs'
import {blink, glance, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {plumage, tone, world} from './coats.mjs'
import {limb} from './parts.mjs'

function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 12, 3, null)
 box('coat', 0, 13.2, 3, 8, 9, 12)
 box('coat', 0, 13.4, 2.8, 10, 6, 10)
 box('coat', 0, 8.5, 2.8, 6, 2, 9)
 within([0, 13.4, -3.4], {pitch: 12}, () => {
  box('coat', 0, 0, -.6, 7, 7, 4)
  box('coat', 0, -.3, -2.8, 5, 5, 2)
 })
 within([0, 14.4, 9], {pitch: -20}, () => box('coat', 0, 0, .8, 7, 6, 5))
 // The strap runs round the root of the neck and low across the breast to the satchel on the left.
 within([0, 14.4, -3.2], {pitch: -26, roll: -9}, () => {
  box('strap', 0, 0, -4.3, 5, 2, 1)
  for (const s of sides) {
   within([s * 3.3, 0, -3.3], {yaw: -48 * s}, () => box('strap', 0, 0, 0, 3, 2, 1))
   box('strap', s * 4.2, 0, .6, 1, 2, 7)
  }
 })
 bone('satchel', 5, 14, -4.2)
 box('bag', 5.4, 10.4, -4, 2, 6, 6)
 box('flap', 6.2, 11.2, -4, 2, 5, 7)
 box('gold', 7, 8.5, -4, 1, 2, 2)
 box('cream+airmail:45:1', 5.2, 13.4, -4, 1, 3, 4)
 bone('neck_0', 0, 14.6, -3.4)
 beam('neck', [0, 13.8, -3], [0, 18.4, -6.3], 6, 6)
 bone('neck_1', 0, 17.6, -5.8, 'neck_0')
 beam('neck', [0, 17, -5.7], [0, 22, -6], 5, 5)
 box('red', 0, 20.6, -5.9, 6, 2, 6)
 box('red', 0, 20.6, -9.4, 2, 2, 1)
 for (const s of sides) within([s, 20.7, -9], {roll: 26 * s}, () => box('red', s * 1.4, 0, 0, 3, 2, 1))
 bone('ribbon', 0, 20.2, -9.2, 'neck_1')
 for (const s of sides) within([s * .8, 20.2, -9.2 - .15 * s], {roll: 12 * s}, () => box('tails', 0, -2.4, 0, 2, 5, 0))
 bone('neck_2', 0, 21.4, -5.9, 'neck_1')
 beam('neck', [0, 20.8, -6.1], [0, 25.2, -4.7], 4, 5)
 bone('neck_3', 0, 24.4, -4.9, 'neck_2')
 beam('neck', [0, 23.8, -4.8], [0, 28, -4.8], 3, 4)
 bone('head', 0, 27.4, -4.8, 'neck_3')
 box('face', 0, 29, -5.4, 5, 5, 5)
 box('face', 0, 27.85, -5.2, 6, 2, 4)
 within([0, 28.2, -7.8], {pitch: -9}, () => {
  box('bill', 0, .9, -.6, 3, 3, 2)
  box('bill', 0, .4, -3.1, 3, 2, 3)
  box('nail', 0, .2, -4.9, 2, 1, 1)
  box('bill', 0, 2.2, -.3, 2, 2, 2)
 })
 bone('jaw', 0, 27.4, -7.4, 'head')
 within([0, 28.2, -7.8], {pitch: -9}, () => {
  box('jaw', 0, -1.1, -.8, 3, 1, 2)
  box('jaw', 0, -1.1, -3.3, 2, 1, 3)
 })
 bone('eyes', 0, 29.8, -7, 'head')
 for (const s of sides) box('eye', s * 1.75, 29.8, -6.7, 2, 3, 3)
 // The clerk's cap: a dark band, a wide crown raised in front, a peak and a brass badge.
 bone('cap', 0, 31.4, -5.2, 'head')
 box('cap', 0, 32.2, -5.5, 6, 2, 6)
 within([0, 33.4, -5.4], {pitch: 7}, () => {
  box('crown', 0, 0, 0, 7, 2, 7)
  box('gold', 0, .8, 0, 1, 1, 1)
 })
 within([0, 31.6, -8.4], {pitch: -14}, () => box('ink', 0, 0, -.9, 5, 1, 2))
 box('badge', 0, 32.9, -8.7, 3, 3, 1)
 for (const s of sides) {
  const x = s * 2.6, hip = [x, 9.4, 3.2], hock = [x, 5.2, 5], ankle = [x, 1, 3]
  bone('leg_' + side(s), ...hip)
  beam('coat', [x, 10.4, 3], [x, 6, 4.4], 4, 5)
  bone('shin_' + side(s), ...hock, 'leg_' + side(s))
  beam('scale', [x, 6, 5], ankle, 2, 2)
  bone('foot_' + side(s), ...ankle, 'shin_' + side(s))
  within([x, 0, ankle[2]], {yaw: -7 * s}, () => {
   within([0, 1.1, .4], {pitch: 5}, () => box('web', 0, 0, 0, 2, 1, 3))
   box('web', 0, .5, -2.4, 4, 1, 5)
   box('toe', 0, .8, -3.4, 1, 1, 5)
   for (const i of sides) within([i * .7, .9, -1], {yaw: -14 * i, pitch: -4}, () => box('toe', 0, 0, -2.6, 1, 1, 4))
  })
 }
 for (const s of sides) {
  const wing = part => within([s * 5, 16.4, -.6], {pitch: -7, yaw: -3 * s}, part)
  bone('wing_' + side(s), s * 4.8, 16.4, -.4)
  wing(() => {
   box('wing', s * .25, -2.2, 2.6, 2, 6, 6)
   box('wing', s * 1.05, -1.9, 1.8, 1, 4, 5)
   box('wing', 0, -2, 7.4, 2, 5, 5)
  })
  bone('hand_' + side(s), s * 5.2, 15.6, 3, 'wing_' + side(s))
  wing(() => {
   for (const [i, z, d] of [[0, 5.4, 11], [1, 4.6, 10], [2, 5.8, 5]]) within([s * (.25 - .25 * i), -.2 - i * 1.4, 3], {pitch: 2 - 4 * i}, () => box('quill', 0, 0, z, 1, 2, d))
  })
 }
 bone('tail', 0, 15.6, 11.4)
 within([0, 15.8, 11], {pitch: -34}, () => {
  box('tail', 0, .3, 2, 3, 1, 5)
  for (const s of sides) within([s * .9, 0, 0], {yaw: 12 * s}, () => box('tail', s * .8, 0, 1.7, 2, 1, 5))
 })
}

const {sin, cos, atan2, PI} = Math
const coats = {
 coat: plumage((x, y, z) => ['fur', y < 9 ? 3 : z > 8 && y > 15 ? 4.6 : 4.2], {seed: 3}),
 neck: plumage((x, y, z) => ['fur', z > -4.6 ? 3.8 : 4.3], {seed: 5, wide: 2, tall: 3}),
 face: plumage(() => ['fur', 4.4], {seed: 7, wide: 3}),
 // Pale grey coverts, darker towards the back, over slate flight feathers with light edges.
 wing: plumage((x, y, z, {side}) => side === (x < 0 ? 2 : 0) ? ['stone', 2] : ['stone', z > 4.6 ? 3.2 : 4.2], {seed: 9, wide: 4}),
 quill: world(({side, x, y, W, at: [, , z]}) => side > 3 ? tone('slate', x % 2 ? 1 : 2) : side % 2 ? ramps.slate[1] : tone('slate', y ? (z > 10 ? 0 : 1) : z > 10 ? 2 : 4)),
 tail: world(({side, x, W, at: [, , z]}) => tone('fur', side > 3 ? (z > 14 ? 5 : 4) - (x === W - 1 ? 1.4 : 0) - (side === 5 ? 1 : 0) : 3)),
 strap: ({side, x, y, W, H}) => side > 3 ? ramps.leather[3 + (x + y) % 2] : y === 0 ? ramps.leather[5] : ramps.leather[x % 3 === 1 ? 1 : 2],
 bag: face => surface(ramps.red, face, -1),
 // A red flap in a dark hem with stitches, and the yellow bolt of the quay.
 flap: ({side, x, y, W, H}) => {
  if (side !== 0 && side !== 2) return ramps.red[side === 4 ? 5 : side === 5 ? 0 : y ? 2 : 4]
  if (y === 0 || y === H - 1 || x === 0 || x === W - 1) return y === H - 1 && x % 2 ? ramps.cream[3] : ramps.red[y ? 1 : 2]
  const along = side === 2 ? x : W - 1 - x
  return ['34', '234', '23'][y - 1].includes(along) ? ramps.bolt[5 - y] : ramps.red[y === 1 ? 5 : 4]
 },
 tails: ({x, y, H}) => ramps.red[y === 0 ? 1 : y === H - 1 ? 2 : 4 - (x + y) % 2],
 // A nostril at the root and the dark grin line above the lower bill.
 bill: world(({side, x, y, W, H, at: [, , z]}) => {
  if (side < 4 && y === H - 1 && H > 1 && z < -8) return ramps.orange[0]
  if (side % 2 === 0 && side < 4 && y === H - 2 && z > -9.6 && z < -8.6) return ramps.ink[1]
  return tone('orange', side === 4 ? 5 - (x % 2) : side === 5 ? 1 : y === 0 ? 4 : 3)
 }),
 nail: ({side}) => ramps.cream[side === 4 ? 4 : side === 5 ? 1 : 3],
 jaw: ({side, x, y}) => side === 4 ? ramps.pink[1 + (x + y) % 2] : tone('orange', side === 5 ? (x + y) % 2 : 1),
 // An orange rim under a dark ball. The glint stays inside the dark on the flank and beside the bill in front.
 eye: world(({side, x, y, W, H, at}) => {
  const lit = side % 2 ? (at[0] < 0) === (side === 1) ? x === W - 1 : x === 0 : x === 1
  return y === 0 && lit && side < 4 ? 'ffffff' : y === H - 1 && side < 4 ? ramps.orange[2] : '15111b'
 }),
 cap: ({side, x, y}) => side > 3 ? ramps.navy[x % 2] : y ? ramps.navy[1] : ramps.navy[x % 2 ? 2 : 3],
 crown: face => face.side < 4 && face.y === 1 ? ramps.red[3 + face.x % 2] : surface(ramps.navy, face, face.side === 4 ? 1 : 0),
 badge: ({side, x, y, H}) => side !== 1 ? ramps.gold[side === 4 ? 4 : 2] : x === 1 && y === 1 ? 'fff6c8' : ramps.gold[y === H - 1 ? 1 : (x + y) % 2 ? 3 : 4],
 scale: ({side, y}) => tone('orange', (y % 2 ? 1.4 : 3) - (side === 3 ? 1 : 0)),
 web: ({side, x, y}) => tone('orange', side === 4 ? 1 + (x + y) % 2 * .6 : side === 5 ? (x + y) % 2 : 1),
 toe: ({side, x, y, W, H}) => side === 1 || side === 4 && y === H - 1 || side === 0 && x === W - 1 || side === 2 && x === 0 ? ramps.ink[2] : tone('orange', side === 4 ? 4 - y % 2 : 2)
}

const legs = biped({bend: -1}), reach = 6.5, duty = .62, column = ['neck_0', 'neck_1', 'neck_2', 'neck_3']
// Holds the head at an offset from its rest spot in the world. The neck bends towards that spot from its root and its
// middle, and the four joints share the little that is left.
function steady(p, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0, roll = 0} = {}) {
 const bones = Object.fromEntries(p.bones.map(bone => [bone.name, bone])), goal = plus(bones.head.pivot, [x, y, z])
 const seen = name => {
  const space = frames(p.bones, p.pose), at = joint => plus(apply(space[joint].m, bones[joint].pivot), space[joint].t)
  return [goal, at('head')].map(spot => apply(flip(space[bones[name].parent].m), minus(spot, at(name))))
 }
 for (const name of ['neck_0', 'neck_2', 'neck_1', 'neck_0']) {
  const [to, from] = seen(name).map(v => [atan2(v[2], v[1]), atan2(v[0], v[1])].map(a => a * 180 / PI))
  p.turn(name, (to[0] - from[0]) * .7, 0, (from[1] - to[1]) * .7)
 }
 for (const [i, name] of ['neck_1', 'neck_2', 'neck_3', 'head'].entries()) {
  const [to, from] = seen(name)
  p.move(name, ...minus(to, from).map(v => v / (4 - i)))
 }
 level(p, 'head', pitch, yaw, roll)
}
// Bends the four joints of the neck by a list of angles.
const bend = (p, share, pitches, yaw = 0, roll = 0) => {
 for (const [i, name] of column.entries()) p.turn(name, share * pitches[i], share * yaw, share * roll)
}
// Swings a wing out from the flank and up, and spreads its flight feathers.
const wing = (p, s, open, beat = 0) => {
 p.turn('wing_' + side(s), -34 * open - 20 * beat, 74 * s * open, 0)
 p.turn('hand_' + side(s), -12 * open - 8 * beat, 8 * s * open)
}
const motion = {
 step: .05,
 trail: {
  satchel: {hz: 1.6, fade: .3, limit: [9, 9, 5], death: {limit: 4}}, ribbon: {hz: 2.6, fade: .3, limit: [40, 4, 20]},
  tail: {hz: 4, fade: .4, limit: 9}
 },
 clips: [
  {key: 'idle', length: 4.5, loop: true}, {key: 'walk', length: .9, loop: true, travel: true, ...paced(.9, {reach, duty})},
  {key: 'honk', length: 4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  // A stern look to each side, then a bow to check the satchel and a shake of the tail.
  const right = glance(u, .06, .09, .22, .3), left = glance(u, .3, .33, .44, .52), check = hold(u, .55, .63, .76, .85), wag = hold(u, .84, .87, .93, .97)
  p.move('heart', .5 * wave(u, .1), .16 * wave(u, 0, 2) - .3)
  p.turn('heart', -3 * check, 0, -1.2 * wave(u, .1))
  for (const s of sides) p.turn('wing_' + side(s), -1.5 * wave(u, .1, 2) - 4 * wag, 0, 1.5 * s * (1 + wave(u, .1, 2)) + 6 * s * wag)
  p.turn('tail', 8 * wag, 20 * wag * wave(u, 0, 18))
  steady(p, {
   x: -1.2 * right + 1.4 * left + 3.4 * check, y: .15 * wave(u, .1, 2) - .6 * right + .5 * left - 4.4 * check, z: -.6 * right - 2.6 * check,
   pitch: -4 * right + 5 * left - 30 * check + 4 * check * wave(u, 0, 8), yaw: 42 * right - 40 * left - 34 * check, roll: -6 * right + 8 * left - 10 * check
  })
  p.turn('jaw', -9 * strike(u, .66, .025) - 9 * strike(u, .72, .025))
  stand(p, legs)
  blink(p, 4.5 * u, [.34, 1.4, 2.5, 3.72], .3 * check)
 },
 walk(p, u) {
  // Stately: the head waits in the air while the body passes under it, then the neck reaches ahead, twice a cycle.
  const beat = 2 * u % 1, rest = .62, stride = rest * reach / duty / 2 * .8
  p.move('heart', 1.1 * wave(u, .05), -.4 - .4 * cos(4 * PI * (u - .05)))
  p.turn('heart', 1.5 * wave(u, .1, 2), -5 * wave(u, .25), -5 * wave(u, .05))
  p.turn('tail', 3 * wave(u, .1, 2), 9 * wave(u, .3))
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, 2 * s + 1.5 * wave(u, .3) + 1.5 * s * wave(u, .1, 2))
  steady(p, {x: .3 * wave(u, .05), y: -.3, z: stride * (beat < rest ? beat / rest - .5 : .5 - smooth((beat - rest) / (1 - rest))) - .6, pitch: 2})
  walk(p, u, legs, {reach, duty, lift: 2.6, toe: 10, peel: 26})
 },
 honk(p, u) {
  // Draws back, snakes out low with a hiss, rears up and honks twice. The wings close one after the other.
  const back = hold(u, .01, .07, .08, .15), low = hold(u, .09, .18, .4, .48), tall = hold(u, .42, .5, .7, .82)
  const honks = [.52, .63], call = honks.reduce((sum, at) => sum + hold(u, at, at + .02, at + .06, at + .1), 0), sway = low * wave(u, .1, 6)
  const wag = hold(u, .83, .87, .94, .99), beat = tall * sin(2 * PI * 9.1 * (u - .5)) * hold(u, .48, .5, .68, .74)
  p.move('heart', 0, -.9 * low - .3 * back + .5 * tall, .8 * back - 1.4 * low + .8 * tall)
  p.turn('heart', 4 * back - 9 * low + 20 * tall, 3 * sway, 1.5 * sway)
  bend(p, 1, [14 * back - 44 * low - 14 * tall - 6 * call, -10 * back - 20 * low + 2 * tall, -14 * back + 6 * low - 6 * tall, 6 * back + 24 * low - 2 * tall + 5 * call], 7 * sway)
  p.move('neck_0', 0, .9 * low)
  level(p, 'head', -6 * back - 4 * low + 8 * tall + 20 * call, 5 * sway, 4 * sway)
  p.turn('jaw', -16 * low * (.8 + .2 * wave(u, 0, 14)) - 30 * call)
  wing(p, 1, hold(u, .1, .2, .74, .82), beat)
  wing(p, -1, hold(u, .12, .22, .8, .88), beat)
  p.turn('tail', 14 * low - 10 * tall, 26 * wag * wave(u, 0, 14))
  stand(p, legs)
  blink(p, 4 * u, [.2, 3.1, 3.6], .5 * call)
 },
 hit(p, u) {
  const k = flinch(p, u, legs, {back: 1.4, drop: 1, nod: 6, turn: 14}), open = Math.max(0, k)
  bend(p, k, [12, -8, -14, 8], 3)
  p.turn('jaw', -26 * open)
  for (const s of sides) wing(p, s, .4 * open)
  p.turn('tail', -14 * k)
 },
 death(p, u) {
  // The neck gives way joint by joint, from the root to the head, and comes to rest along the floor.
  const flap = hold(u, .02, .1, .2, .34), slack = column.map((_, i) => smooth((u - .3 - .07 * i) / .2)), jolt = hold(u, 0, .05, .1, .22)
  bend(p, jolt, [10, -8, -10, 6])
  for (const [i, name] of column.entries()) p.turn(name, [-6, 4, -4, -10][i] * slack[i], 0, [5, 5, 4, -4][i] * slack[i])
  for (const s of sides) wing(p, s, .6 * flap, .4 * flap * wave(u, 0, 9))
  const {rest} = topple(p, u, legs, {height: 12, sag: 2.6, solid: /^(?!neck|head|jaw|eyes|cap|tail|ribbon|satchel)/})
  p.turn('jaw', -24 * jolt - 12 * rest)
  p.turn('tail', 0, -8 * rest)
  p.turn('wing_left', 0, 0, -3 * rest + 6 * ring(2 * u, .95, 2.4, 6))
 }
}

export default {
 id: 'courier_goose',
 story: 'A goose runs the parcel counter and lets nobody past without a stamp. The other couriers queue very politely.',
 role: 'Creature', health: 14, collision: {width: .7, height: 2}, yaw: .72, pitch: .2,
 egg: ['#f8f5f0', '#f2b22a'], build, coats, motion
}
