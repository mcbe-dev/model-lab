import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps} from '../tones.mjs'
import {wave, smooth, hold, strike, range, knots, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, level, paced} from '../gait.mjs'

// Texture

const tones = {
 fur: ['635856', '786c69', '8d817d', 'a29691', 'b6aba5', 'cac0ba', 'ddd5cf'],
 pale: ['c4b2a4', 'd9c9ba', 'eadccf', 'f6ece1', 'fffaf2'],
 pink: ['a85f6b', 'c67a84', 'de959b', 'eeaeb0', 'f9c8c6', 'ffdedb'],
 wrap: ['c4b08a', 'd8c7a3', 'e8dabb', 'f2e8cf', 'f9f1de', 'fffaec'],
 cream: ['c9b999', 'e2d5b8', 'f3ead3', 'fffaea'],
 red: ['7e1f22', 'a52c2b', 'c93d35', 'e05a49'],
 navy: ['141d36', '1d2a4c', '283a66', '365084', '4a689f'],
 leather: ['3e2114', '58301c', '754327', '935b36', 'b57a4b'],
 brass: ['6d4715', '9a6b1f', 'c8942f', 'e8bd4e', 'ffe28a'],
 ink: ['0d0d14', '191923', '2a2a38', '464659', '77778f']
}
const glow = Array.isArray(ramps.bolt) ? ramps.bolt[Math.floor(ramps.bolt.length * .7)] : 'ffd84a'

const world = paint => Object.assign(paint, {world: true})
const pick = (ramp, v) => ramp[Math.max(0, Math.min(ramp.length - 1, Math.round(v)))]
const hash = (a, b, c = 0) => {
 const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453
 return n - Math.floor(n)
}
const lit = f => [0, .2, 0, -.3, .8, -1][f.side]
const grain = (f, c = 0) => hash(f.x + f.side * 17, f.y, c) - .5

// Short hairs that run along the body and down the face.
function hairs({side: face, at: [x, y, z]}) {
 const upright = face === 1 || face === 3, across = face === 0 || face === 2 ? y : x, along = upright ? y : z
 const row = Math.round(across * 2 + 80), run = Math.floor(along + 60 + hash(row, 3) * 3)
 return (hash(row, Math.floor(run / 3)) - .5) * 1.5 - (run % 3 ? 0 : .6)
}

// The body: a grey saddle that fades down the flank into a cream belly with a ragged edge.
const pelt = world(f => {
 const [x, y, z] = f.at, hair = hairs(f)
 if (f.side === 5 || y < 5.4 + (hash(Math.floor(z + 40), Math.floor(x > 0 ? 1 : 2)) - .5) * 1.8) return pick(tones.pale, 2.6 + lit(f) * .7 + hair * .7)
 return pick(tones.fur, 4.7 - (y - 5) * .36 + lit(f) * .5 + hair)
})
// The head: grey crown, cream cheeks, a wide pale ring around each eye and a blush. A grey blaze runs down to the nose.
const EYE = [3.2, 11.1, -10.2]
const mask = world(f => {
 const [x, y, z] = f.at, hair = hairs(f), out = Math.abs(x)
 if (z < -11.6 && y < 10) {
  // A small smile: open behind the teeth, with soft corners that turn up.
  if (f.side === 1 && z > -13.5 && y < 7.4 && out < 1.6) return '9c666c'
  if (f.side === 1 && z > -13.5 && out > 1.6 && y > 7.4 && y < 8.4) return 'd9b4aa'
  if (f.side === 4) return pick(tones.fur, (out < 1.1 ? 4.6 : 5.6) + hair * .5)
  return pick(tones.pale, 3.2 + lit(f) * .5 + hair * .5)
 }
 if ((f.side === 1 || f.side === 0 || f.side === 2) && out > 3 && z < -9.4 && y > 7 && y < 8.2) return tones.pink[out > 4 ? 4 : 5]
 if (y < 9.2 + (hash(Math.floor(z + 40), 5) - .5) * 1.2) return pick(tones.pale, 2.9 + lit(f) * .6 + hair * .6)
 const near = Math.hypot(out - EYE[0], y - EYE[1], z - EYE[2])
 if (near < 2.95 && f.side !== 4 && f.side !== 3) return pick(tones.pale, 3 + hair * .5)
 return pick(tones.fur, 4.6 - (y - 9) * .26 + (out < 1.2 && f.side === 1 ? -.5 : 0) + lit(f) * .5 + hair)
})
// A round shiny eye, built from two crossing boxes so that its corners really are clipped.
const EYES = ['.bb.', 'bwbb', 'bbbg', '.bd.']
const eye = f => {
 if (f.side !== 1) return f.side === 4 ? '3a3038' : '17121a'
 const col = f.x + (f.W === 2 ? 1 : 0), row = f.y + (f.H === 2 ? 1 : 0)
 return {w: 'ffffff', g: 'a9a3b8', d: '453640', b: '120e15'}[EYES[row][col]] ?? '120e15'
}
// A dish ear: pink bowl with a dark hollow at the base, light on its lower lip, and a pale fur rim.
const EAR = [8.8, 15.6, -5.3]
const ear = world(f => {
 const [x, y, z] = f.at, dx = Math.abs(x) - EAR[0], dy = y - EAR[1], r = Math.hypot(dx, dy, z - EAR[2])
 if (f.side === 1 && r < 3.95) {
  const hollow = Math.max(0, 1 - Math.hypot(dx + 1.4, dy + 1.4) / 3.4)
  return pick(tones.pink, 3.3 - hollow * 2.8 + (dy < -1 && dx > 0 ? .8 : 0) - (dy > 2 ? .8 : 0) + (hash(Math.floor(dx + 9), Math.floor(dy + 9)) - .5) * .7)
 }
 if (f.side === 1) return pick(tones.fur, 5.5 + (dy > 0 ? .5 : -.6) + (hash(Math.floor(x + 30), Math.floor(y)) - .5))
 return pick(tones.fur, 3.4 + lit(f) * .7 + dy * .12 + hairs(f) * .8)
})
const limb = world(f => pick(f.at[1] < 3.4 ? tones.pale : tones.fur, (f.at[1] < 3.4 ? 2.6 : 4.9 - (f.at[1] - 4) * .2) + lit(f) * .5 + hairs(f) * .8))
const paw = f => {
 const toes = f.side === 1 || f.side === 4 && f.y >= f.H - 2 || f.side === 5 && f.y < 2
 return pick(tones.pink, 3.3 + lit(f) * .7 + (toes && f.x % 2 ? -1.5 : toes ? .5 : 0) + grain(f) * .7)
}
const tail = f => {
 const along = f.side === 4 || f.side === 5 ? f.y : f.x
 return pick(tones.pink, 2.8 + lit(f) * .9 + (along % 2 ? .5 : -.6) + grain(f) * .5)
}
const tooth = f => f.y ? 'efe3c4' : 'fffdf2'
const nose = f => f.side === 4 ? 'f4a3a8' : f.side === 1 && !f.y && !f.x ? 'ffdedb' : f.side === 5 ? tones.pink[0] : f.y ? 'd0717d' : 'e98f98'
// Three separate hairs of different length. Everything else on the plane stays clear.
const whisker = world(f => {
 const out = Math.hypot(Math.abs(f.at[0]) - 2.3, f.at[2] + 12.4)
 return f.y % 2 || out > [5, 6, 4.4][f.y / 2] ? undefined : out < 3 ? 'e6d9cd' : out < 4 ? 'd3c8c1' : 'f6f0ea'
})

const metal = (ramp, base, edge) => f => {
 const rim = Math.min(f.x, f.y, f.W - 1 - f.x, f.H - 1 - f.y) === 0
 return pick(ramp, base + lit(f) + (rim && !f.y ? edge : 0) - (f.y === f.H - 1 && f.H > 1 ? .8 : 0) + grain(f) * .9)
}
const brass = metal(tones.brass, 2.4, 1.2)
const felt = f => pick(tones.navy, 2 + lit(f) * .8 + ((f.x + f.y) % 2 ? .35 : -.25) + (f.y ? 0 : .7) + grain(f) * .7)
const visor = f => f.side === 4 && f.y === 1 && f.x > 0 && f.x < f.W - 2 ? tones.ink[4] : pick(tones.ink, 1.5 + lit(f) * .7 + grain(f) * .8)
const BADGE = ['bgb', 'gyg', 'dgd']
const badge = f => f.side === 1 ? {b: tones.brass[4], g: tones.brass[3], y: glow, d: tones.brass[1]}[BADGE[f.y][f.x]] : pick(tones.brass, 2 + lit(f))
// One texel wide: dark leather with a pale stitch every third texel. Wider pieces get a lit edge and a dark edge.
const strap = f => {
 const flat = f.side === 4 || f.side === 5, along = flat ? f.x : f.y
 if (f.side === 1 || f.side === 3) return pick(tones.leather, 1.6 + lit(f) + (f.y ? 0 : 1) + (f.x % 3 === 1 ? 1.1 : 0) + grain(f) * .6)
 return along % 3 === 1 ? 'c98f58' : pick(tones.leather, 2.2 + lit(f) * .8 + grain(f) * .7)
}
const buckle = f => {
 if (f.side !== 0 && f.side !== 2) return pick(tones.brass, 2.3 + lit(f))
 if (f.x === 1 && f.y === 1) return tones.leather[0]
 return f.y === 0 ? tones.brass[4] : f.y === f.H - 1 ? tones.brass[1] : tones.brass[3]
}
const twine = f => {
 const along = f.side === 4 || f.side === 5 ? f.y + f.x : f.side === 0 || f.side === 2 ? f.x + f.y : f.y
 return along % 2 ? pick(tones.red, 2 + lit(f)) : pick(tones.cream, 2 + lit(f))
}

// The parcel: a clean cream wrapper in a striped airmail border. A big express stamp sits between the straps on both
// flanks, the back carries a small stamp with its postmark, the top an address.
const EXPRESS = ['nnnnnn', 'nnnyyn', 'nnyynn', 'nyyyyn', 'nnyynn', 'nnynnn', 'rrrrrr']
const STAMP = ['rrrr', 'ryyr', 'yyrr', 'ryyr', 'rryr', 'wwww', '....']
const POST = ['.ii.', 'i..i', 'i..i', '.ii.', '....', 'iiii', '....']
const LINES = ['....', 'iiii', '....', 'iii.', '....', 'iiii', '....']
const parcel = world(f => {
 const [x, y, z] = f.at, edge = Math.min(f.x, f.y, f.W - 1 - f.x, f.H - 1 - f.y)
 if (!edge) {
  const k = Math.floor((f.x + f.y) % 8 / 2)
  return pick([tones.red, tones.cream, tones.navy, tones.cream][k], [2.2, 2.6, 2.4, 2.6][k] + lit(f) * .6 + grain(f) * .5)
 }
 const left = Math.floor(x + 6), down = Math.floor(20.5 - y), deep = Math.floor(z + 1.5)
 const half = left < 6 ? left - 1 : left - 7
 const mark = f.side === 3 ? (left < 6 ? POST : STAMP)[down - 1]?.[half]
  : f.side === 1 ? LINES[down - 1]?.[half]
  : f.side === 4 ? (left < 6 ? [] : LINES)[deep - 3]?.[half]
  : f.side === 5 ? undefined : EXPRESS[down - 1]?.[deep - 3]
 if (mark && mark !== '.') return mark === 'y' ? glow : mark === 'w' ? 'fff8e6' : mark === 'i' ? '6f6590'
  : pick(mark === 'n' ? tones.navy : tones.red, 2 + lit(f) * .4 + grain(f) * .8)
 // Soft creases in the paper and a shadow under the border.
 const crease = (f.x * 2 + f.y * 3 + f.side * 5) % 11 === 0 ? -.8 : 0
 return pick(tones.wrap, 3.6 + lit(f) * .8 - f.y / f.H * .8 - (edge === 1 && f.y === 1 ? .5 : 0) + crease + grain(f) * .9)
})
const ENVELOPE = ['aeeea', 'earae', 'eerRe', 'rcncr']
const letter = f => f.side === 1 || f.side === 3
 ? {a: 'c3ab80', e: 'fff7e2', c: 'f3e6c8', r: tones.red[2], R: 'f1e2c1', n: tones.navy[3]}[f.side === 1 ? ENVELOPE[f.y][f.x] : 'ece'[(f.x + f.y) % 3]]
 : pick(tones.cream, 1.6 + lit(f))

// Model

function build({bone, box, within}) {
 // A pear lying down: round rump, slim waist, small chest.
 bone('heart', 0, 6, 4, null)
 box('pelt', 0, 7.5, 6.5, 10, 9, 9)
 box('pelt', 0, 7.4, 6.6, 8, 7, 11)
 box('pelt', 0, 7.5, -.6, 8, 8, 7)
 // Two belts hug the body and carry on around the parcel in the same line.
 box('strap', 0, 7.5, 1, 9, 9, 1)
 box('strap', 0, 7.5, 8, 11, 10, 1)
 for (const s of sides) box('buckle', s * 4.6, 8, 1, 1, 2, 3)

 bone('pack', 0, 11.5, 4.5)
 box('parcel', 0, 16, 4.5, 12, 9, 12)
 box('twine', 0, 16, 4.5, 1, 10, 13)
 for (const z of [1, 8]) {
  box('strap', 0, 16, z, 13, 10, 1)
  for (const s of sides) box('buckle', s * 6.4, 13.6, z, 1, 2, 3)
 }
 bone('bow', 0, 21, 4.5, 'pack')
 box('twine', 0, 21.6, 4.5, 2, 1, 2)
 for (const s of sides) box('twine', s * 2.1, 22, 4.5, 3, 1, 2, {roll: s * 22})

 bone('chest', 0, 7.5, -2.5)
 box('pelt', 0, 7.3, -4.6, 7, 6, 4)
 box('pelt', 0, 9, -4.4, 6, 6, 3)
 box('strap', 0, 6.4, -4.6, 8, 1, 5)
 box('brass', 0, 6.3, -7.3, 2, 2, 1)
 bone('letter', 0, 5.6, -7, 'chest')
 box('letter', 0, 3.6, -7, 5, 4, 1)

 bone('head', 0, 9, -5, 'chest')
 box('mask', 0, 10.5, -7, 9, 8, 5)
 box('mask', 0, 10.4, -10.4, 6, 7, 2)
 box('mask', 0, 7.6, -8.6, 10, 3, 5)
 box('mask', 0, 7.9, -12.2, 5, 3, 2)
 for (const s of sides) within(EYE.map((v, i) => i ? v : s * v), {yaw: -s * 40}, () => {
  box('eye', 0, 0, 0, 4, 2, 2)
  box('eye', 0, 0, -.1, 2, 4, 2)
 })
 for (const s of sides) box('tooth', s * .55, 6.1, -12.9, 1, 2, 1)
 bone('snout', 0, 8.2, -13, 'head')
 box('mask', 0, 8.3, -13.5, 3, 2, 1)
 box('nose', 0, 9.1, -14.3, 2, 2, 1)
 for (const s of sides) {
  bone('whisker_' + side(s), s * 2.3, 6.9, -12.4, 'snout')
  box('whisker', s * 5.12, 6.9, -11.37, 0, 5, 6, {yaw: s * 70})
 }
 bone('cap', 0, 14.5, -7.4, 'head')
 within([0, 14.5, -7.4], {pitch: 7, roll: -5}, () => {
  box('felt', 0, .6, 0, 6, 2, 6)
  box('brass', 0, .7, 0, 7, 1, 7)
  box('felt', 0, 2.2, -.1, 7, 2, 6)
  box('brass', 0, 3.4, 0, 2, 1, 2)
  box('badge', 0, 2, -3.5, 3, 3, 1)
  box('visor', 0, .3, -4, 6, 1, 2, {pitch: 4})
 })
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.8, 12.6, -5, 'head')
  within([s * EAR[0], EAR[1], EAR[2]], {yaw: -s * 12}, () => {
   box('ear', 0, 0, 0, 10, 6, 1)
   box('ear', 0, 0, 0, 8, 8, 1)
   box('ear', 0, 0, 0, 6, 10, 1)
  })
 }

 for (const s of sides) {
  bone('leg_front_' + side(s), s * 4.1, 6.4, -4.2, 'chest')
  box('limb', s * 4.1, 5.2, -3.4, 2, 4, 3, {pitch: -34})
  bone('shin_front_' + side(s), s * 4.1, 3.9, -2.5, 'leg_front_' + side(s))
  box('limb', s * 4.1, 2.7, -3.3, 2, 3, 2, {pitch: 32})
  bone('foot_front_' + side(s), s * 4.1, 1.4, -4.2, 'shin_front_' + side(s))
  box('paw', s * 4.1, 1, -4.8, 3, 2, 3)

  bone('leg_rear_' + side(s), s * 4.8, 6.6, 8.2)
  box('pelt', s * 5.1, 6.9, 8, 3, 5, 5)
  box('pelt', s * 5.1, 6.9, 8, 2, 3, 7)
  bone('shin_rear_' + side(s), s * 5, 4.2, 5.6, 'leg_rear_' + side(s))
  box('limb', s * 5, 2.8, 7.3, 2, 4, 2, {pitch: -50})
  bone('foot_rear_' + side(s), s * 5, 1.4, 9, 'shin_rear_' + side(s))
  box('paw', s * 5, .5, 6.6, 3, 1, 6)
  box('limb', s * 5, 1.3, 8.4, 2, 1, 2)
 }

 // The tail sinks from the rump, swings out to the left and lifts its tip: one soft S.
 const path = [[0, 6, 11], [.3, 4.7, 14.6], [1.6, 4, 18.2], [3.6, 4.6, 21.4], [5.2, 6.4, 24.4], [5.5, 9, 27], [4.2, 11.6, 28.8]]
 for (const i of range(6)) {
  const [x, y, z] = path[i], step = path[i + 1].map((v, k) => v - path[i][k]), length = Math.hypot(...step)
  const slim = i < 3 ? 2 : 1
  bone('tail_' + i, x, y, z, i ? 'tail_' + (i - 1) : 'heart')
  within([x, y, z], {yaw: Math.atan2(step[0], step[2]) * 180 / Math.PI, pitch: -Math.asin(step[1] / length) * 180 / Math.PI}, () =>
   box('tail', 0, 0, length / 2, slim, slim, Math.round(length) + 1))
 }
}

// Motion

const legs = quadruped({beat: 'trot', knee: -1, hock: 1})
const gait = {reach: 4.4, duty: .54, lift: 1.7, peel: 18, curl: 10, toe: 6}
const SCURRY = .35
const front = legs.filter(leg => leg.end === 'front'), rear = legs.filter(leg => leg.end === 'rear')
const slack = {front: [20, -26, -18], rear: [12, 14, -22]}

const mouse = {
 clips: [
  {key: 'idle', length: 4.8, loop: true, step: .05},
  {key: 'scurry', length: SCURRY, loop: true, travel: true, ...paced(SCURRY, gait)},
  {key: 'present', length: 3, gesture: true, step: .05}, hit(), death(1.6)
 ],
 trail: {
  ear_left: {hz: 4.5, fade: .35, limit: 12}, ear_right: {hz: 4.5, fade: .35, limit: 12},
  bow: {hz: 4, fade: .3, limit: 8},
  ...Object.fromEntries(range(6).map(i => ['tail_' + i, {hz: 2.2 + i * .25, fade: .4, limit: 9}]))
 },
 // Positive folds the ears forward, negative lays them back.
 ears(p, yaw) {
  for (const s of sides) p.turn('ear_' + side(s), 0, s * yaw)
 },
 tail(p, u, yaw, cycles = 1) {
  for (const i of range(6)) p.turn('tail_' + i, 0, yaw * (wave(u, i * .11, cycles) - wave(0, i * .11)))
 },
 whiskers(p, roll) {
  for (const s of sides) p.turn('whisker_' + side(s), 0, 0, s * roll)
 },
 idle(p, u) {
  // Two quick looks with a rest after each, then the nose goes up and works.
  const look = knots(u, [[0, 0], [.14, 0], [.175, 18], [.32, 18], [.36, -15], [.5, -15], [.54, 0], [1, 0]])
  const sniff = hold(u, .6, .64, .84, .89), work = sniff * wave(u, 0, 20)
  p.move('heart', .012 * look, .16 * wave(u, 0, 3))
  p.turn('chest', 4 * sniff + .8 * wave(u, 0, 3), .25 * look)
  p.turn('head', 7 * sniff + 1.4 * work, .75 * look, -.2 * look)
  p.turn('snout', 5 * work)
  mouse.whiskers(p, 9 * work + 8 * strike(u, .25, .03) + 8 * strike(u, .44, .03))
  p.turn('ear_left', 0, -18 * strike(u, .25, .03) - 14 * strike(u, .7, .025))
  p.turn('ear_right', 0, 18 * strike(u, .43, .03) + 14 * strike(u, .75, .025))
  p.turn('pack', .5 * wave(u, .05, 3))
  mouse.tail(p, u, 4)
  stand(p, legs)
 },
 scurry(p, u) {
  p.move('heart', 0, -.8 + .3 * wave(u, .1, 2))
  p.turn('heart', -1 + 1.4 * wave(u, .2, 2), 2.5 * wave(u), 1.8 * wave(u, .25))
  p.turn('chest', 0, -3 * wave(u), -1 * wave(u, .25))
  p.turn('head', 2 - 1.6 * wave(u, .28, 2), 1.2 * wave(u, .1), -.8 * wave(u, .25))
  // The parcel leaves the back after the body has already turned down.
  p.move('pack', 0, .4 + .4 * wave(u, .3, 2))
  p.turn('pack', 1.6 * wave(u, .36, 2), 0, 1.8 * wave(u, .4))
  mouse.ears(p, -13)
  mouse.whiskers(p, 5 * wave(u, .2, 2))
  mouse.tail(p, u, 5)
  walk(p, u, legs, gait)
 },
 present(p, u) {
  // A crouch, up on the haunches with the letter between both paws, held out with a shy tilt of the head, back down.
  const dip = hold(u, 0, .06, .08, .16), up = hold(u, .08, .24, .82, .96), offer = hold(u, .28, .38, .7, .78)
  const tilt = hold(u, .4, .46, .54, .6) - .8 * hold(u, .56, .62, .68, .74)
  p.move('heart', 0, 2.3 * up - .8 * dip + .12 * offer * wave(u, 0, 4), 1.4 * up)
  p.turn('heart', 46 * up - 3 * dip)
  p.turn('chest', 8 * up)
  p.move('head', 0, 2.7 * up, -1.1 * up)
  p.turn('head', -50 * up + 4 * dip - 4 * offer, 0, 12 * tilt)
  mouse.ears(p, 7 * offer - 10 * dip)
  mouse.whiskers(p, 6 * offer * wave(u, 0, 12))
  p.move('pack', 0, .5 * strike(u, .26, .05))
  level(p, 'tail_0', -12 * up)
  stand(p, rear)
  const grip = {y: 9.3 * up + .5 * offer, z: -.9 * up - .7 * offer, pitch: 14 * up}
  for (const {s, chain, bend} of front) place(p, chain, {x: s * .1 * up, ...grip, bend})
  place(p, ['letter'], {y: 1.6 + 7.6 * up + .5 * offer, z: .2 * up - .7 * offer, pitch: 8 * offer})
  p.grow('letter', 1 + .3 * up)
 },
 hit(p, u) {
  const k = u < .25 ? smooth(u / .25) : 1 - smooth((u - .25) / .75)
  p.move('heart', 0, -1.3 * k, 1.2 * k)
  p.turn('heart', -3 * k, 0, 3 * k)
  p.turn('head', -9 * k, 6 * k)
  p.move('pack', 0, .7 * strike(u, .4, .2))
  mouse.ears(p, -22 * k)
  mouse.whiskers(p, -10 * k)
  p.turn('tail_0', -10 * k)
  stand(p, legs)
 },
 death(p, u) {
  // The legs give way, the parcel pulls the mouse over, one bounce, and everything loose sinks.
  const buckle = smooth(u / .16), t = Math.max(0, Math.min(1, (u - .12) / .27)), tip = t * t
  const bounce = u > .39 && u < .55 ? Math.sin(Math.PI * (u - .39) / .16) : 0
  const limp = smooth((u - .12) / .26), rest = smooth((u - .34) / .26)
  p.move('heart', 0, -1.4 * buckle)
  p.turn('heart', -3 * buckle * (1 - rest))
  p.turn('head', -6 * buckle, 0, 5 * rest)
  stand(p, legs)
  for (const {chain, end} of legs) chain.forEach((name, i) => {
   const pose = p.pose[name]
   pose.rotation = pose.rotation.map((v, axis) => v * (1 - limp) - (axis ? 0 : slack[end][i] * limp))
   pose.position = (pose.position ?? [0, 0, 0]).map(v => v * (1 - limp))
  })
  p.turn('heart', 0, 0, 89 * tip - 6 * bounce)
  p.move('heart', 2 * tip)
  // The lower ear folds flat along the cheek, the upper one flops.
  p.turn('ear_right', 0, -84 * smooth((u - .12) / .22))
  p.move('ear_right', -.9 * smooth((u - .12) / .22))
  p.turn('ear_left', 0, 26 * rest)
  // The lower whiskers bend back against the floor.
  p.turn('whisker_right', 0, 30 * smooth((u - .12) / .22))
  const sink = [-55, -10, 23, 14, 24, 40]
  for (const i of range(6)) p.turn('tail_' + i, 0, sink[i] * smooth((u - .16 - i * .02) / .3))
  p.land(1, /^(heart|pack|head|chest|leg|shin|foot)/)
  p.move('heart', 0, bounce)
 }
}

export default {
 id: 'parcel_mouse',
 story: 'A mouse delivers the smallest parcels to the smallest doors. Return postage is one crumb of cheese.',
 role: 'Creature', health: 8, collision: {width: .7, height: .9}, yaw: .78, pitch: .24,
 egg: ['#dad3d1', '#ee9ca3'], build, motion: mouse,
 coats: {pelt, mask, eye, ear, limb, paw, tail, tooth, nose, whisker, brass, felt, visor, badge, strap, buckle, twine, parcel, letter}
}
