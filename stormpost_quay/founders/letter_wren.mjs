import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps} from '../tones.mjs'
import {smooth, knots, hit, death} from '../curves.mjs'

const {sin, cos, PI, abs, min, max, floor, round} = Math
const clamp = (t, low = 0, high = 1) => min(high, max(low, t))
const noise = (a, b = 0, c = 0) => {
 const n = sin(floor(a) * 127.1 + floor(b) * 311.7 + floor(c) * 74.7) * 43758.5453
 return n - floor(n)
}

// The egg of the body leans back by this much. Its paint is laid out along the same axis.
const lean = 24, C = cos(lean * PI / 180), S = sin(lean * PI / 180), middle = 19

// ---------------------------------------------------------------- model
function build({bone, box, within}) {
 bone('heart', 0, middle, 0, null)
 within([0, middle, 0], {pitch: lean}, () => {
  box('wren', 0, 0, -.6, 11, 10, 8)
  box('wren', 0, 0, .3, 13, 6, 7)
  box('wren', 0, 5, .2, 8, 2, 8)
  box('wren', 0, -5.4, .5, 8, 2, 8)
  box('wren', 0, 1, 5, 10, 8, 5)
  box('wren', 0, 2, 8, 8, 5, 3)
  box('letter', 0, -.8, -6, 9, 10, 3)
  box('seal', 0, -2, -7.7, 5, 3, 1)
  box('seal', 0, -2, -8, 3, 5, 1)
 })

 bone('head', 0, 24.5, -3)
 box('face', 0, 28, -5, 10, 8, 8)
 box('wren:cap', 0, 32, -5, 8, 2, 6)
 box('wren:cap', 0, 27.5, -.5, 8, 5, 2)
 box('down', 0, 23.9, -6, 6, 2, 5)
 box('brass', 0, 27.4, -9.6, 2, 1, 2)
 box('brass:tip', 0, 27.2, -12, 1, 1, 5, {pitch: -5})
 bone('jaw', 0, 26.5, -8.6, 'head')
 box('brass:low', 0, 26.5, -10.3, 1, 1, 4, {pitch: -3})

 for (const s of sides) {
  // Local to the shoulder: x runs out along the wing, z runs back to the trailing edge.
  within([s * 5, 22, 2.5], {roll: s * 10}, () => {
   bone('wing_' + side(s), 0, 0, 0)
   box('wren:arm', s * 1.7, .2, .6, 4, 3, 6)
   box('wren:arm', s * 8, .7, -2, 10, 2, 3)
   box('address', s * 8, 1, 2, 9, 1, 7)
   for (const j of [0, 1, 2]) {
    box('leaf', s * (4.8 + j * 3.3), j * .36, 5.3 + j * .35, 4, 1, 5)
    box('leaf:long', s * (5.1 + j * 3.3), -1.35 + j * .36, 5.3 + j * .4, 4, 1, 8)
   }
   within([s * 13, 0, 0], {roll: s * 6}, () => {
    bone('tip_' + side(s), 0, 0, 0, 'wing_' + side(s))
    const quill = (paint, angle, length, width, y, from = 1) => within([0, y, 0], {yaw: -s * angle}, () =>
     box(paint, s * (from + length / 2), 0, 0, length, 1, width))
    within([0, .6, -1.9], {yaw: -s * 5}, () => box('wren:arm', s * 4, 0, 0, 8, 2, 2))
    quill('quill:plain', 16, 6, 5, 1.1, 0)
    quill('quill:plain', 48, 6, 5, .7, 0)
    for (const [i, length] of [10, 10, 8].entries()) quill('quill:plain', 14 + i * 28, length, 5, .1 - i * .34)
    for (const [i, length] of [15, 15, 14, 13, 11, 10].entries())
     quill(i % 2 ? 'quill:blue' : 'quill:red', 4 + i * 15, length, 4, -1.5 - i * .34)
   })
  })
 }

 bone('tail', 0, 18, 9)
 within([0, 18, 9], {pitch: -62}, () => {
  for (const i of [-2, -1, 0, 1, 2]) {
   const length = [11, 10, 9][abs(i)]
   within([0, i * .3, 0], {yaw: i * 13}, () => box('rudder', 0, 0, .5 + length / 2, 3, 1, length))
  }
 })

 for (const s of sides) {
  bone('perch_' + side(s), s * 2.5, 12.2, 1.5)
  within([s * 2.5, 12.2, 1.5], {}, () => {
   box('claw', 0, -.2, 0, 1, 5, 1)
   for (const i of [-1, 0, 1]) within([0, -2.8, 0], {yaw: i * 24, pitch: -14}, () => box('claw:toe', 0, i * .1, -1.4, 1, 1, 3))
   box('claw', 0, -2.7, 1.2, 1, 1, 2, {pitch: 16})
   if (s > 0) box('capsule', 1.3, -1.2, .3, 2, 2, 4)
  })
 }
}

// ---------------------------------------------------------------- texture
const brown = ['3a2013', '55301c', '74452a', '935d39', 'b07a4e', 'cc9c6c']
const buff = ['c29c6c', 'd2b080', 'e0c497', 'ead4ad']
const airmail = {red: [ramps.red[2], ramps.red[3], ramps.red[4]], blue: ['1f3c70', '2b5596', '3b6fb8']}
const paper = step => ramps.cream[clamp(round(step), 0, 5)]
const coat = step => brown[clamp(round(step), 0, 5)]
const world = paint => Object.assign(paint, {world: true})

// Texels from the root of a wing feather, whichever side it is on.
const outward = f => (f.at[0] > 0) === (f.side !== 3) ? f.x : f.W - 1 - f.x
// Texels from the back edge of a box.
const fromBack = f => f.side > 3 ? f.y : f.side === 0 ? f.x : f.W - 1 - f.x

const down = f => {
 const [x, y, z] = f.at, grain = noise(x + 40, y, z + 40)
 return paper((f.side === 5 ? 3 : 4) - (grain > .8 ? 1 : 0) + (grain < .12 ? 1 : 0))
}

function plumage(f, [part] = []) {
 const [x, y, z] = f.at, high = (y - middle) * C + z * S, along = -(y - middle) * S + z * C
 const grain = noise(x + 40, y, z + 40)
 if (part === 'cap') {
  const streak = noise(x + 40, z / 3 + 40)
  return coat((f.side === 4 ? 3.2 : 2.7) + (streak - .5) * 1.5 + (grain - .5) * .7)
 }
 if (part === 'arm') {
  const bar = floor(abs(x) + z * .3) % 3 === 0
  return coat((f.side === 4 ? 3.3 : f.side === 5 ? 1.8 : 2.6) + (grain - .5) * .9 - (bar && grain > .15 ? 1.4 : 0))
 }
 const hem = (along < -3 ? (-3 - along) * 1.3 - 1 : -1.6) + noise(along + 40, 3) * 1.5
 if (high < hem) {
  const edge = hem - high < 1
  return edge ? (grain > .5 ? 'b98a58' : 'cfa672') : buff[(high < -5 || f.side === 5 ? 1 : 2) - (grain > .78 ? 1 : 0) + (grain < .14 ? 1 : 0)]
 }
 const row = f.side === 3 ? -high + 40 : along + abs(x) * .35 + 40, bar = floor(row) % 3 === 0
 return coat((f.side === 4 ? 3.3 : 2.6) + min(.6, high * .08) + (grain - .5) * (f.side === 3 ? 1.7 : .9) - (bar && grain > .15 ? 1.4 : 0))
}

// A face drawn texel by texel over a base. Rows of a side run from the front edge to the back.
const sketch = (base, faces, key) => {
 const art = Object.fromEntries(Object.entries(faces).map(([place, text]) => [place, text.trim().split('\n').map(row => row.trim())]))
 return world((f, args, styles) => {
  const rows = art[f.side === 0 ? 2 : f.side]
  return key[rows?.[f.y]?.[f.side === 0 ? f.W - 1 - f.x : f.x]] ?? base(f, args, styles)
 })
}
const inks = {
 k: '17110f', e: 'ffffff', a: ramps.gold[3], w: ramps.cream[5], c: ramps.cream[4], t: ramps.cream[3], f: ramps.cream[2],
 i: ramps.gold[0], o: ramps.cream[1], b: brown[2], B: brown[3], d: brown[0], R: ramps.red[3], r: ramps.red[1], h: ramps.red[5]
}

const coats = {
 wren: world(plumage),
 down: world(down),
 face: sketch(f => f.side === 5 ? down(f) : plumage(f, ['cap']), {
  1: `
   bBbbBBbbBb
   BbbwddwbbB
   wwwwbbwwww
   kkwwbbwwkk
   ekccttccke
   kiccttccik
   cccccccccc
   tcccccccct`,
  2: `
   BbBbbBbb
   bBbbBbbB
   wwwwwwbb
   kkwwwwwb
   ekbbbbbb
   kicbBbBb
   ccctbBbb
   tccccctb`
 }, inks),
 letter: sketch(f => paper((f.side === 5 ? 2 : f.x === 1 ? 3 : 4) - (noise(f.x, f.y, f.side) > .8 ? 1 : 0)), {
  1: `
   ooooooooo
   owwwwwwwo
   ofwwwwwfo
   owfwwwfwo
   ocwfwfwco
   occwfwcco
   occcfccco
   occfcfcco
   ofcccccfo
   ooooooooo`
 }, inks),
 // One round blob over two crossed boxes: a raised rim, a pressed hollow and a light on the upper left.
 seal: world(f => {
  if (f.side !== 1) return ramps.red[f.side === 4 ? 4 : f.side === 5 ? 0 : 1]
  const x = f.x - (f.W - 1) / 2, y = f.y - (f.H - 1) / 2, far = max(abs(x), abs(y))
  if (!far) return ramps.gold[4]
  return ramps.red[far > 1 ? (x + y < 0 ? 4 : 2) : x + y < 0 ? 1 : 3]
 }),
 brass: world((f, [part]) => {
  const step = (f.side === 4 ? 4 : f.side === 5 ? 1 : 3) - (part === 'low' ? 1 : 0) - (part === 'tip' && (f.side === 1 || fromBack(f) > 2) ? 2 : 0) + (noise(f.x, f.y, f.side) > .75 ? 1 : 0)
  return ramps.gold[clamp(step, 0, 5)]
 }),
 claw: world((f, [toe]) => {
  if (toe && (f.side === 1 || f.side !== 3 && fromBack(f) === 2)) return ramps.leather[2]
  return ramps.gold[f.side === 4 ? 3 : f.side === 5 ? 1 : 2 - (f.y % 2)]
 }),
 capsule: world(f => {
  const end = f.side === 1 || f.side === 3 || fromBack(f) === 0 || fromBack(f) === 3
  return end ? ramps.gold[f.side === 4 ? 4 : f.side === 5 ? 1 : 3 - f.y] : ramps.navy[f.side === 4 ? 4 : 3 - (f.y % 2)]
 }),
 // A long feather that points out along the wing: a folded crease, a bright rim and one airmail dash at its end.
 quill: world((f, [dash]) => {
  const grain = noise(f.x, f.y, f.at[2] + 40)
  if (f.side === 0 || f.side === 2) return paper(grain > .5 ? 4 : 3)
  const n = f.W - 1 - outward(f), v = f.y, inked = airmail[dash]
  if (f.side < 4) return inked && n > 0 && n < 4 ? inked[0] : paper(n % 5 === 4 ? 2 : 3)
  const slant = n - (v >> 1), fold = f.H >> 1
  if (inked && v > 0 && slant > 0 && slant < 4) return inked[f.side === 5 ? 0 : slant === 1 ? 2 : 1]
  let step = n === 0 || v === 0 || v === fold - 1 ? 5 : v === fold ? 2 : v === f.H - 1 ? 3 : 4
  if (n > f.W - 5) step -= 1
  if (grain < .12) step -= 1
  return paper(step - (f.side === 5 ? 1 : 0))
 }),
 // A short feather that points back.
 leaf: world(f => {
  const grain = noise(f.x, f.y, f.at[0] + 40), n = fromBack(f)
  if (f.side < 4) return paper(f.side === 3 ? 4 : n % 4 === 3 ? 2 : 3)
  const step = n === 0 || f.x === 1 ? 5 : f.x === 2 ? 2 : f.x === 0 || f.x === f.W - 1 ? 3 : 4
  return paper(step - (n > 3 ? 1 : 0) - (grain < .12 ? 1 : 0) - (f.side === 5 ? 1 : 0))
 }),
 // The inner wing is the front of the letter: three lines of an address and a postmark.
 address: world(f => {
  const grain = noise(f.x, f.y, 9)
  if (f.side !== 4) return paper((f.side === 5 ? 3 : 4) - (grain > .7 ? 1 : 0))
  const o = outward(f), mark = ['.oo.', 'o..o', 'o..o', '.oo.'][f.y - 1]?.[o - 4]
  if (mark === 'o') return '8f97ae'
  if (o > 0 && o < 3 && f.y % 2 === 1 && f.y < 6) return 'b8a88c'
  return paper(f.y === 0 || o === f.W - 1 ? 5 : grain > .86 ? 3 : 4)
 }),
 rudder: world(f => {
  const n = fromBack(f), grain = noise(f.x, f.y, f.at[0] + 40)
  if (f.side === 3) return paper(5)
  if (n < 2) return paper((n ? 4 : 5) - (f.side === 5 ? 1 : 0))
  if (n === 2) return ramps.red[1]
  const step = (f.side === 4 ? 3 : 2) + (f.side > 3 && f.x === 1 ? 1 : 0) - (n % 3 === 2 && f.x !== 1 ? 1 : 0) - (grain < .15 ? 1 : 0)
  return ramps.red[clamp(step, 0, 5)]
 })
}

// ---------------------------------------------------------------- motion
const light = .55
const pulse = (u, at, width) => Math.exp(-(((u - at) / width) ** 2))

// One stroke per turn of the phase. The wrist follows the shoulder by a quarter beat, so the tips bend up while the
// wing goes down and fold while it comes up. The body bobs against the wings.
function beat(p, phase, k, {lift = 0, sweep = 0, fold = 0, bend = 0, pitch = 0} = {}) {
 const turn = 2 * PI * phase, up = sin(turn), rising = cos(turn)
 p.move('heart', 0, -1.5 * k * sin(turn - .5))
 for (const s of sides) {
  p.turn('wing_' + side(s), pitch + 8 * k * rising, -s * sweep, s * (2 + lift + 37 * k * up))
  p.turn('tip_' + side(s), 0, -s * (fold + 18 * k * max(0, rising) ** 2), s * (4 + bend - 30 * k * rising))
 }
}
const feet = (p, pitch, roll = 0) => {
 for (const s of sides) p.turn('perch_' + side(s), pitch, 0, s * roll)
}

const motion = {
 step: .04,
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'fly', length: .64, loop: true, travel: true},
  {key: 'loop', length: 2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  const flick = pulse(u, .34, .035) + .8 * pulse(u, .43, .035) + pulse(u, .84, .04)
  beat(p, u * 6, light)
  p.move('heart', 0, .9 * sin(2 * PI * u))
  p.turn('heart', 1.5 * sin(2 * PI * u), 0, 2 * sin(2 * PI * u))
  const glance = knots(u, [[0, 0], [.1, 0], [.18, 15], [.42, 15], [.52, -13], [.78, -13], [.9, 0], [1, 0]])
  p.turn('head', -1.5 * sin(2 * PI * u) + 4 * pulse(u, .47, .06), glance, glance * .35)
  p.turn('jaw', -16 * (pulse(u, .27, .025) + pulse(u, .34, .025)))
  p.turn('tail', -11 * flick, -glance * .3)
  feet(p, -8 * sin(2 * PI * u))
 },
 fly(p, u) {
  const turn = 4 * PI * u
  beat(p, u * 2, 1, {pitch: 8})
  p.turn('heart', -15 + 2 * cos(turn))
  p.turn('head', 13 - 2 * cos(turn - .5))
  p.turn('tail', 14 + 6 * sin(turn - .8))
  feet(p, -38 + 5 * sin(turn - 1.2))
 },
 loop(p, u) {
  const turn = smooth((u - .2) / .6), arc = sin(PI * turn), busy = smooth(u / .15) * (1 - smooth((u - .85) / .15))
  const dip = pulse(u, .13, .055), flare = pulse(u, .85, .055)
  beat(p, u * 5, (light + (1 - light) * busy) * (1 - arc), {lift: 14 * arc, sweep: 14 * arc, fold: 34 * arc, bend: 6 * arc})
  p.move('heart', 0, 22 * arc ** 2 - 2 * dip - 1.5 * flare, -11 * sin(2 * PI * turn) + 1.5 * dip)
  p.turn('heart', 360 * turn - 10 * dip + 9 * flare)
  p.turn('head', 12 * arc + 6 * dip - 7 * flare)
  p.turn('jaw', -16 * flare)
  p.turn('tail', 16 * arc - 8 * dip - 12 * flare)
  feet(p, -40 * arc + 14 * flare)
 },
 hit(p, u) {
  const k = knots(u, [[0, 0], [.2, 1], [.52, -.28], [.78, .1], [1, 0]])
  beat(p, u, light, {lift: 12 * pulse(u, .25, .13)})
  p.move('heart', 1.5 * k, -1.5 * pulse(u, .4, .14), 2 * k)
  p.turn('heart', 16 * k, 8 * k, 26 * k)
  p.turn('head', -10 * k, 0, -10 * k)
  p.turn('jaw', -14 * pulse(u, .22, .12))
  p.turn('tail', 14 * k)
  feet(p, 20 * k)
 },
 death(p, u) {
  const t = clamp((u - .06) / .56), lay = smooth((u - .56) / .24), air = smooth(u / .14) * (1 - lay)
  const sway = sin(3 * PI * t) * (1 - t), bounce = .1 * sin(PI * clamp((u - .64) / .14))
  beat(p, u * 4, light * (1 - smooth(u / .16)), {
   lift: 24 * air + 6 * air * sin(6 * PI * t) - 19 * lay, bend: 12 * air - 3 * lay, pitch: 18 * lay
  })
  p.move('heart', 5 * sway)
  p.turn('heart', 8 * air - 20 * lay, 430 * (1 - (1 - t) ** 1.6), 20 * sway)
  p.turn('head', -8 * air - 9 * lay, 10 * lay, 13 * lay)
  p.move('head', 0, 0, -1.2 * lay)
  p.turn('tail', 8 * air + 34 * lay)
  feet(p, 0, 78 * lay)
  for (const s of sides) {
   p.move('perch_' + side(s), s * 1.8 * lay, 1.4 * lay)
   p.move('wing_' + side(s), s * .8 * lay, -4.5 * lay)
  }
  p.land(t ** 1.5 * (1 - bounce), /./)
 }
}

export default {
 id: 'letter_wren',
 story: 'An express letter folded itself into wings. It reaches the far islands before the ink is dry.',
 role: 'Creature', health: 6, collision: {width: .8, height: .9}, yaw: .74, pitch: .5, floats: true,
 egg: ['5c3927', 'c93a35'], build, coats, motion
}
