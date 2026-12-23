import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, hang, blink} from '../limbs.mjs'

export const id = 'kiln_hatchling'

const {sin, cos, abs, max, min, PI} = Math
const petals = 6
const tail = ['tail_0', 'tail_1', 'tail_2', 'tail_3']

export function model(creature) {
 const {bone, box, petal, use} = creature(id, {
  story: 'A young maw, still warm from the kiln. It practices its roar on the snails and has never frightened one.',
  role: 'Juvenile', health: 20, collision: {width: 1, height: .9}, yaw: .82, pitch: .28
 })
 // A round belly between a narrow chest and a narrow rump. One scaled hide covers it all:
 // cobalt over the spine, pale from the flanks down.
 bone('heart', 0, 8.5, 3.5, null)
 box('hatchling_hide', 0, 9.2, 3.5, 12, 7, 14)
 box('hatchling_hide:1.5:2:3', 0, 8.2, 3.5, 14, 5, 8)
 box('scale:cobalt', 0, 12.9, 3.5, 9, 2, 13)
 box('plates', 0, 5.2, 3.5, 9, 2, 12)
 box('hatchling_hide:2.7:1:2', 0, 9.4, 11, 9, 5, 3)
 box('plates', 0, 8.6, -4.4, 9, 7, 3)
 box('hatchling_hide:4:3', 0, 11.2, -6.6, 8, 5, 6)
 box('hatchling_ring', 0, 10, -6.4, 11, 6, 3, {pitch: 8})
 box('hatchling_ring', 0, 10, -6.4, 8, 9, 3, {pitch: 8})

 // The kiln: two rounded courses of white brick under a glazed cap, with four arched mouths.
 bone('kiln', 0, 13.2, 3.5)
 // Three crossed boxes make a rounded course; the crossed pair shares one texture.
 const course = (paint, y, r, h) => {
  for (const yaw of [0, 90]) box(paint, 0, y + h / 2, 3.5, 2 * r, h, 2 * r - 4, {yaw})
  if (h > 1) box(paint, 0, y + h / 2, 3.5, 2 * r - 2, h, 2 * r - 2)
 }
 course('brass', 13.3, 6.5, 1)
 course('hatchling_brick', 14.2, 6, 4)
 course('glaze', 17.9, 5, 1)
 course('hatchling_brick:1', 18.8, 4.5, 2)
 course('hatchling_pour', 20.6, 3.5, 2)
 box('brass', 0, 22.7, 3.5, 4, 1, 4)
 for (const [x, z, yaw] of [[0, -2.8, 0], [6.3, 3.5, -90], [-6.3, 3.5, 90], [0, 9.8, 180]]) {
  box('hatchling_mouth:low', x, 16.2, z, 7, 4, 1, {yaw})
  box('hatchling_mouth:top', x * .97, 18.6, 3.5 + (z - 3.5) * .97, 5, 2, 1, {yaw})
 }
 bone('bud', 0, 22.6, 3.5, 'kiln')
 for (let i = 0; i < 4; i++) petal(0, 22.6, 3.5, 1.4, i * 90 + 45, -12, 3, 5, 3)
 for (let i = 0; i < petals; i++) {
  const a = i * 2 * PI / petals
  bone('petal_' + i, -1.6 * sin(a), 22.6, 3.5 - 1.6 * cos(a), 'bud')
  petal(0, 22.6, 3.5, 1.6, i * 360 / petals, 26, 3, 4, 0)
 }
 bone('spark', 0, 23, 3.5, 'bud')
 box('pearl', 0, 25, 3.5, 2, 4, 2, {yaw: 45})
 bone('flame', 0, 24, 3.5, 'spark') // The tip that shoots out when the kiln flares.
 box('pearl', 0, 25, 3.5, 1, 3, 1, {yaw: 20})

 // Head: one round skull under a glazed crown, one short wide snout, and big eyes that sit in
 // the front of their domes.
 bone('head', 0, 11.5, -8.5)
 box('drip:34', 0, 15.9, -13.4, 12, 7, 8)
 box('hatchling_cheek', 0, 13.2, -13.2, 14, 7, 7)
 box('coat', 0, 14.4, -9.2, 10, 6, 3)
 box('scale:cobalt', 0, 19.6, -12.8, 7, 1, 7)
 box('hatchling_snout', 0, 12.3, -20.6, 11, 4, 9)
 box('hatchling_lip', 0, 12, -25, 9, 3, 2)
 box('hatchling_bridge', 0, 14.5, -19.6, 7, 1, 7)
 box('maw', 0, 9.9, -20, 9, 1, 9)
 for (const s of sides) {
  const turn = {yaw: -s * 14, pivot: [s * 4, 17.4, -15]}
  box('hatchling_nostril', s * 2.6, 14.9, -23.4, 3, 2, 3)
  box('drip:22', s * 4, 17.6, -15, 6, 6, 5, turn)
  for (const [y, w] of [[15.2, 3], [12.8, 2]]) box('glaze', s * 7.2, y, -10.2, 2, 2, w, {yaw: s * 20})
  box('ivory', s * 4, 9.7, -25.2, 1, 2, 1)
  box('ivory', s * 5.1, 9.7, -20.6, 1, 2, 1)
  bone('eye_' + side(s), s * 4.6, 14.9, -17.5, 'head')
  box('hatchling_eye', s * 4, 17.4, -17.4, 5, 5, 1, turn)
  bone('brow_' + side(s), s * 4.6, 20, -17, 'head')
  box('scale:cobalt', s * 4, 20.5, -15.8, 6, 1, 5, {...turn, roll: s * 4})
  use('head')
 }
 bone('jaw', 0, 9.8, -12.4, 'head')
 box('plates', 0, 8.3, -18.4, 9, 2, 12)
 box('coat', 0, 8.3, -23.8, 7, 2, 3)
 box('blush', 0, 9.2, -18.6, 5, 1, 8)
 for (const s of sides) box('ivory', s * 2.4, 9.7, -24.2, 1, 2, 1)

 bone('bell', 0, 6, -7.4)
 box('brass', 0, 5.2, -7.6, 2, 2, 2)
 box('brass', 0, 4, -7.6, 3, 2, 3)
 box('brass', 0, 2.9, -7.6, 4, 1, 4)
 box('pearl', 0, 2.2, -7.6, 1, 1, 1)

 // Short fat legs with a hip, a shin and a clawed foot.
 for (const s of sides) for (const [name, z, knee, fat] of [['front', -2.4, 1.5, 5], ['rear', 9.4, -1.7, 6]]) {
  const at = '_' + name + '_' + side(s)
  bone('leg' + at, s * 6, 9, z)
  box(`hatchling_hide:${fat / 2 - 1.5}:2:round`, s * 6.8, 5.35 + fat / 2, z + knee * .4, 4, fat, fat, {pitch: -knee * 6})
  bone('shin' + at, s * 7.4, 5.2, z + knee, 'leg' + at)
  box('coat', s * 7.5, 4.3, z + knee * .6, 4, 3, 3)
  bone('foot' + at, s * 7.8, 2.2, z, 'shin' + at)
  box('coat', s * 7.8, 1, z - .4, 5, 2, 5)
  box('brass', s * 7.6, 2.5, z + .2, 5, 1, 4)
  for (let i = -1; i < 2; i++) box('hatchling_toe', s * 7.8 + i * 1.9, .9, z - 3.4, 2, 2, 2, {yaw: -i * 14})
 }

 // A tapering tail that curls up at the tip, with paired scutes.
 let z = 11.4, y = 9.6
 for (const [i, [pitch, w, h, d]] of [[12, 8, 5, 5], [0, 6, 4, 5], [-18, 5, 3, 5], [-36, 3, 2, 5]].entries()) {
  const a = pitch * PI / 180, at = (k, up) => [y - sin(a) * k + cos(a) * up, z + cos(a) * k + sin(a) * up]
  bone(tail[i], 0, y, z, i ? tail[i - 1] : 'heart')
  const [cy, cz] = at(d / 2, 0)
  box(i < 3 ? `hatchling_hide:${3 - i * .5}:${i}:${i * 2}` : 'hatchling_hide:9', 0, cy, cz, w, h, d + 1, {pitch})
  if (i < 3) for (const s of sides) {
   const [sy, sz] = at(d / 2 + .6, h / 2 + .5)
   box('ivory', s * (w / 2 - 1.5), sy, sz, 1, 2, 3 - (i > 1), {pitch: pitch - 16, roll: -s * 14})
  }
  y -= sin(a) * d
  z += cos(a) * d
 }
}

const eyes = sides.map(s => 'eye_' + side(s))
const leg = (name, s) => ['leg_', 'shin_', 'foot_'].map(part => part + name + '_' + side(s))
const legs = sides.flatMap(s => [
 {bones: leg('front', s), delay: s > 0 ? 0 : .5, knee: -1, z: -.6, front: true, s},
 {bones: leg('rear', s), delay: s > 0 ? .5 : 0, knee: 1, z: .7, front: false, s}
])
// Plant every foot. `each` may shift single feet.
const stand = (p, each = () => ({})) => legs.forEach(l => plant(p, l.bones, {knee: l.knee, ...each(l)}))
const swish = (p, pitch, yaw) => tail.forEach((name, i) => p.turn(name, pitch(i), yaw(i)))
const curl = (p, amount) => {
 for (let i = 0; i < petals; i++) {
  const a = i * 2 * PI / petals
  p.turn('petal_' + i, amount * cos(a), 0, -amount * sin(a))
 }
}
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: .6, loop: true, stride: strideLength(3.1, .55)},
  {key: 'roar', length: 2.4, gesture: true}, hit(), death(2.2)
 ],
 // It looks up at you, sniffs twice, blinks, then flicks its tail and settles.
 idle(p, u) {
  const air = breath(u * 2), look = hold(u, .08, .2, .52, .68), sniff = accent(u, .3, .035, .05) + accent(u, .4, .035, .06)
  const flick = accent(u, .7, .05, .1) - .6 * accent(u, .79, .04, .12)
  p.move('heart', .4 * hold(u, .1, .3, .55, .75), -.35 + .3 * air)
  p.turn('heart', .8 * look, 0, 1.2 * look)
  p.turn('kiln', 0, 0, -.8 * look)
  p.turn('bud', 1.2 * wave(u, .2), 0, 1.4 * wave(u, .35))
  curl(p, -3 * air)
  p.move('spark', 0, .5 * air)
  p.turn('head', 9 * look + 3.5 * sniff - 1.2 * air, -13 * look, -7 * look)
  p.turn('jaw', -5 * hold(u, .44, .5, .56, .66))
  for (const s of sides) p.turn('brow_' + side(s), 0, 0, -s * 5 * look)
  blink(p, eyes, u, [.09, .62])
  swish(p, i => 1.5 * (wave(u, i * .08) - wave(0, i * .08)) + 5 * i * max(0, flick), i => (3 + i) * (wave(u, i * .07) - wave(0, i * .07)) + (9 + 4 * i) * flick)
  hang(p, 'bell', 2 * wave(u, .3), 3 * wave(u, .1) + 5 * hold(u, .14, .22, .24, .34))
  stand(p)
 },
 // An eager waddle: the diagonal pairs step together while the hips swing against the tail.
 walk(p, u) {
  const beat = cos(4 * PI * (u - .04)), way = cos(2 * PI * u), late = (d, i = 0) => cos(2 * PI * (u - d - i * .1))
  p.move('heart', .8 * late(.12), -.75 - .35 * beat)
  p.turn('heart', 1.2 * cos(4 * PI * (u - .16)), 6 * way, 4.4 * late(.12))
  p.turn('head', 2 + 1.6 * cos(4 * PI * (u - .24)), -5 * late(.04), -2.6 * late(.14))
  p.turn('jaw', -4 - 2 * cos(4 * PI * (u - .3)))
  p.turn('kiln', 0, 0, -1.6 * late(.24))
  p.turn('bud', 2 * cos(4 * PI * (u - .3)), 0, -4 * late(.32))
  swish(p, i => 2 * cos(4 * PI * (u - .1 - i * .08)), i => -(7 + 2 * i) * late(.06, i))
  hang(p, 'bell', 9 * cos(4 * PI * (u - .3)), 12 * late(.3))
  pace(p, u, legs, {duty: .55, reach: 3.1, raise: 1.4, roll: 12})
 },
 // It copies its parent: a deep breath, up on its toes, jaws wide. The kiln answers with a
 // flare of its own. The hatchling jumps back from the light, peeks at it over its shoulder
 // and decides that it did rather well.
 roar(p, u) {
  const air = hold(u, .02, .16, .2, .26), cry = hold(u, .21, .27, .45, .52), swell = hold(u, .25, .33, .42, .48)
  const flare = accent(u, .475, .05, .26), scare = hold(u, .49, .545, .64, .78), peek = hold(u, .64, .72, .82, .92)
  const jolt = wobble(u, .54, 4, 12), hop = accent(u, .525, .035, .035)
  p.move('heart', 0, -.35 - .9 * air + 1.35 * cry - .7 * scare + .8 * hop, 1.6 * air - .9 * cry + 2.4 * scare)
  p.turn('heart', -4 * air + 9 * cry + 3 * scare, 5 * scare * (1 - peek) - 3 * peek, -2 * jolt - 2 * peek)
  p.turn('head', -9 * air + 13 * cry + 2 * swell - 8 * scare * (1 - peek) + 9 * peek, 20 * peek, 2 * jolt + 7 * peek)
  p.move('head', 0, 0, .8 * air + .8 * scare)
  p.turn('jaw', air - 33 * cry - 3 * swell - 10 * scare)
  for (const s of sides) {
   p.turn('brow_' + side(s), 0, 0, s * (9 * cry - 8 * scare))
   p.move('brow_' + side(s), 0, .5 * air - .5 * cry + .9 * scare)
  }
  const lids = .45 * cry * (1 - scare) + .85 * hold(u, .84, .87, .9, .94)
  for (const name of eyes) p.grow(name, 1 + .1 * scare, (1 + .1 * scare) * (1 - lids), 1)
  p.turn('kiln', -1.5 * air + 3 * accent(u, .28, .05, .2) - 3 * jolt, 0, 0)
  p.turn('bud', -4 * jolt, 0, 5 * wobble(u, .5, 3, 8))
  curl(p, 8 * air - 12 * cry - 34 * flare)
  p.move('spark', 0, -.8 * air + 2.2 * flare)
  p.grow('spark', 1 + .5 * flare, 1 + .5 * flare, 1 + .5 * flare)
  p.move('flame', 0, 2 * accent(u, .5, .06, .16))
  p.grow('kiln', 1 + .03 * air + .07 * flare, 1 - .03 * air + .07 * flare, 1 + .03 * air + .07 * flare)
  swish(p, i => -3 * air + (i < 2 ? 6 : 9) * cry - 9 * scare * (1 - .5 * peek), i => (5 + 3 * i) * peek)
  hang(p, 'bell', 14 * accent(u, .28, .05, .2) - 16 * accent(u, .57, .05, .16), 12 * wobble(u, .56, 4, 7))
  stand(p, ({front, s}) => {
   const lead = s > 0 ? .02 : -.02, away = front ? hold(u, .49, .55, .79 + lead, .87 + lead) : 0
   return {toe: -20 * cry * (front ? 1 : .6), z: 1.8 * away, y: front ? 1.2 * hop + 1.1 * accent(u, .83 + lead, .04, .04) : 0}
  })
 },
 // Knocked back and to one side, with a squint, then it shakes itself straight.
 hit(p, u) {
  const k = accent(u, .2, .2, .75), late = accent(u, .38, .3, .6), back = wobble(u, .3, 1.6, 4)
  p.move('heart', -.8 * k, -.35 - .5 * k, 1.8 * k)
  p.turn('heart', 5 * k, 3 * k, -6 * k)
  p.turn('head', -9 * k + 5 * back, -13 * k, 9 * k)
  p.turn('jaw', -14 * k)
  p.turn('kiln', 2 * late, 0, 5 * late)
  p.turn('bud', 6 * late, 0, 9 * late)
  for (const name of eyes) p.grow(name, 1, 1 - .85 * hold(u, .02, .14, .4, .7), 1)
  swish(p, i => 5 * k, i => (5 + 4 * i) * (i < 2 ? k : late))
  hang(p, 'bell', -16 * late, 14 * late)
  stand(p)
 },
 // It sways twice, sits down with a bump, slides onto its belly and lays its chin on the floor.
 death(p, u) {
  const sway = stops(u, [[0, 0], [.1, 1], [.22, -1], [.32, 0]]), sit = drop(u, .24, .4), down = drop(u, .5, .68)
  const rest = ramp(u, .62, .8), sigh = hold(u, .76, .84, .86, .96)
  p.move('heart', -1.2 * sway, -.35 - .4 * abs(sway) - 3.05 * down - 1.2 * sit * (1 - down) + .3 * sigh, 1.6 * sit * (1 - down))
  p.turn('heart', 15 * sit * (1 - down) - 1.2 * accent(u, .69, .02, .1), 3 * sway, 7 * sway - 1.5 * down)
  p.turn('head', stops(u, [[0, 0], [.12, 5], [.3, -4], [.44, -8], [.52, 4], [.7, -13], [.76, -11], [.83, -12.4], [.92, -13]]), stops(u, [[0, 0], [.2, -9], [.4, 7], [.7, 4]]), -5 * sway + 3 * down)
  p.turn('jaw', -9 * hold(u, .02, .1, .5, .7))
  p.turn('kiln', 5 * wobble(u, .4, 6, 14) * (1 - down), 0, -4 * stops(u, [[.04, 0], [.15, 1], [.28, -1], [.4, 0]]) + 3 * wobble(u, .68, 5, 12))
  p.turn('bud', 7 * ramp(u, .7, .95) + 7 * wobble(u, .41, 5, 11) * (1 - down), 0, -8 * stops(u, [[.06, 0], [.17, 1], [.31, -1], [.45, 0]]) + 6 * wobble(u, .68, 4, 9))
  curl(p, 26 * ramp(u, .6, .95))
  const lids = stops(u, [[.08, 0], [.14, .7], [.2, .2], [.5, .45], [.6, .4], [.82, .9]])
  for (const name of eyes) p.grow(name, 1, 1 - lids, 1)
  for (const s of sides) p.turn('brow_' + side(s), 0, 0, -s * 8 * ramp(u, .05, .3))
  swish(p, i => -[4, 3, 2, -4][i] * sit * (1 - down) + [17, -8, 13, 20][i] * ramp(u, .56 + i * .04, .7 + i * .04), i => -(6 + 2 * i) * stops(u, [[i * .02, 0], [.12 + i * .02, 1], [.26 + i * .02, -1], [.42, 0]]) + (4 + 3 * i) * ramp(u, .5, .76))
  hang(p, 'bell', 12 * accent(u, .42, .06, .15) + 80 * down, 10 * wobble(u, .1, 3, 4) * (1 - down))
  stand(p, ({front, s}) => front ? {x: s * 2.4 * down, z: -3 * down} : {x: s * 3 * down, z: -2.4 * sit * (1 - down) + 1.2 * down})
 }
}

// The key of `drawing`: 0-7 marble, a-f cobalt, p-x petal, G-L glow, A-F gold, k m n maw.
export const paints = ({ramps, styles, hash, flow, shade, gilt, glaze, drawing}) => {
 const arch = {
  low: drawing({base: 'brass', faces: {front: `
CbIKIbC
DbHJHbC
CaGIGaC
DaHJHaC`}}),
  top: drawing({base: 'brass', faces: {front: `
CEEDC
EbJbC`}})
 }
 return {
  // The hide of its parent at a smaller size: scales that point to the tail, dipped in cobalt
  // down to `dip` texels below the top edge, bare porcelain under that. `down` and `ahead`
  // line the scales up with a neighbour that starts lower or further back. `ahead` as `round` lets the
  // cobalt hang deeper at the corners, so a haunch still blends into the back when it swings.
  hatchling_hide(f, dip = 3.6, down = 0, ahead = 0) {
   const {x, W, H, side} = f, [along, across] = flow(f), cut = ahead === 'round'
   if (side === 5) return styles.plates(f)
   const run = along + (cut ? 0 : Number(ahead)), over = side % 2 ? across : across + Number(down)
   const row = Math.floor(run / 3), r = run % 3, at = over + row % 2 * 2, c = at % 4, cell = Math.floor(at / 4)
   const drape = !cut ? 0 : side % 2 ? 2 : max(0, abs(x - (W - 1) / 2) - .5)
   const level = side === 4 ? -9 : (side % 2 ? along : across) - drape
   const blue = level + (r === 2 && c % 3 ? .8 : 0) < Number(dip), n = hash(row, cell, side + 3)
   const rim = r === 2 ? c === 1 || c === 2 : r === 1 && (c === 0 || c === 3)
   if (blue) return shade('cobalt', rim ? 0 : (r ? 2 : 1) + (n > .85 ? 1 : n < .15 ? -1 : 0))
   const low = side !== 4 && H > 4 && level > H - 2 ? 1 : 0
   return shade('marble', (rim ? 0 : n > .75 ? 3 : 2) - low - (side === 3 ? 1 : 0))
  },
  // Glaze that ran over the edge of the cap while it was fired.
  hatchling_pour(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return glaze(f)
   const end = 1 + Math.round(hash(x >> 1, side, W) * (H - .6))
   if (side < 4 && y < end) return ramps.cobalt[y === end - 1 && x % 2 ? 1 : y ? 2 + (hash(x, y) > .7 ? 1 : 0) : 4]
   return styles.coat(f)
  },
  // A neck band seen edge on: gilt rims front and back, and studs in the enamel.
  hatchling_ring(f) {
   const {x, y, W, H, side} = f, edge = side === 4 || side === 5 ? Math.min(y, H - 1 - y) : side === 1 || side === 3 ? Math.min(x, y, W - 1 - x, H - 1 - y) : Math.min(x, W - 1 - x)
   return edge ? glaze({...f, side: 1, y: Math.max(1, Math.min(H - 2, y))}) : gilt(f, 3)
  },
  hatchling_mouth: (f, part) => arch[part](f),
  // White brick with pale joints, a shade darker towards the hearth.
  hatchling_brick(f, shift = 0) {
   const {x, y, W, side} = f, v = side > 3 ? y : y + Number(shift)
   if (side > 3) return styles.coat(f)
   const row = v >> 1, at = x + row % 2 * 2 + (side % 2 ? 0 : 1), n = hash(at >> 2, row, side + W)
   if (v % 2) return ramps.marble[at % 4 === 3 ? 2 : 3]
   return ramps.marble[at % 4 === 3 ? 3 : n > .7 ? 7 : n < .25 ? 5 : 6]
  },
  hatchling_eye: drawing({base: 'coat', faces: {front: `
kkkkk
kLLkb
kLkbc
kbcHI
.HIJ.`}}),
  hatchling_nostril: drawing({base: 'coat', faces: {front: `
...
.k.`}}),
  hatchling_toe: drawing({base: 'coat', faces: {front: `
76
dc`}}),
  // Freckles on the muzzle, and lips that turn up at the corners.
  hatchling_snout: drawing({base: 'coat', faces: {front: `
...........
...........
...........
k.........k`, sides: `
.........
..e..e...
....e..e.
.........`}}),
  hatchling_lip: drawing({base: 'coat', faces: {front: `
.........
.........
4.......4`}}),
  hatchling_bridge: drawing({base: 'coat', faces: {top: `
.ddcdd.
.dcdcd.
..dcd..
..ddd..
..cdc..
...d...
...d...`}}),
  hatchling_cheek: drawing({base: 'coat', faces: {sides: `
.......
.......
.st....
.tst...
..k....
.k.....
k......`}})
 }
}
