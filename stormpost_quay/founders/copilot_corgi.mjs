import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, strike, knots, hit, death, fall as drop} from '../curves.mjs'
import {ramps} from '../tones.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'

const {sin, cos, floor, round, min, max, abs, PI} = Math

const {orange, cream, navy, red, pink, gold: brass, bolt, lens} = ramps

const hash = (a, b = 0, c = 0) => {
 const v = sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453
 return v - floor(v)
}
const tone = (ramp, v) => ramp[max(0, min(ramp.length - 1, round(v)))]
const facing = [.1, .3, .1, 0, .9, -1.3]
const light = f => (facing[f.side] ?? 0) + (f.side < 4 ? (.5 - (f.y + .5) / f.H) * .9 : 0)

// Fur strokes of three texels that lie along the coat: back over the body, down over the chest and the rump.
function fur(ramp, f, lift = 0) {
 const [x, y, z] = f.at
 const [a, b] = f.side === 1 || f.side === 3 ? [y, x] : f.side > 3 ? [z, x] : [z, y]
 const lane = floor(b), stroke = hash(floor((a + 3 * hash(lane, f.side)) / 3), lane, f.side), fine = hash(floor(a), lane, f.side + 7)
 return tone(ramp, 2.9 + light(f) + (stroke - .5) * 1.6 + (fine - .5) * .7 + lift)
}
const world = paint => Object.assign(paint, {world: true})
const at = (rows, f) => rows[floor(f.y)]?.[floor(f.x)]
const jag = (a, b, size = 2) => (hash(floor(a), floor(b), 3) - .5) * size

// The markings live in the space of the whole animal, so a sock or the pale belly runs on from box to box.
function pelt(f) {
 const [x, y, z] = f.at
 const belly = y < (z > 8 ? 6.2 : 8.4) + jag(z, x), chest = z < -9 - max(0, y - 12) * .5 + jag(y, x)
 return fur(belly || chest ? cream : orange, f)
}

const face = [
 'ooooooooccoooooooo',
 'ooooooooccoooooooo',
 'oollloooccooollloo',
 'oookkkooccookkkooo',
 'ookwwkkoccokwwkkoo',
 'ookwkkkoccokwkkkoo',
 'ookkkbkcccckkkbkoo',
 'cookbkcccccckbkooc',
 'cccooccccccccooccc',
 'cccccccccccccccccc'
]
const snout = ['cccccc', 'cccccc', 'ccmmcc', 'cmccmc']
const inks = {k: '1c1310', b: '6a3d22', w: 'ffffff', d: '7a3a14', m: '6b4a3e'}
const heart = [
 '............',
 '..cc....cc..',
 '.cccc..cccc.',
 'cccccccccccc',
 '.cccccccccc.',
 '..cccccccc..',
 '...cccccc...',
 '....cccc....',
 '.....cc.....'
]
// Four steps make a broad triangle with a rounded tip.
const ear = [
 ['oqqqqqqqo', 'occqqqcco'],
 ['opppppo', 'opqqqpo'],
 ['ooppo', 'opppo'],
 ['ooo']
]
const badge = ['hgg', 'gng', 'gdd']
const panel = [
 'rggggggr',
 'gnnnbbng',
 'gnnbbnng',
 'gnbbbbng',
 'gnnnbbng',
 'gnnbbnng',
 'gnnbnnng',
 'rggggggr'
]
const glass = ['wwcb', 'wcbb', 'cbbd']
const glassy = {w: lens[5], c: lens[3], b: lens[1], d: lens[0]}

const coats = {
 pelt: world(pelt),
 fluff: world(f => fur(cream, f)),
 // Layered chest fur: every third row of tips throws a shadow on the tier below.
 ruffle: world(f => fur(cream, f, f.side < 4 && (floor(f.y) + floor(f.x) % 2) % 3 === 2 ? -1 : .2)),
 rump: world(f => f.side === 3 ? fur(at(heart, f) === 'c' ? cream : orange, f, at(heart, f) === 'c' ? .3 : -.3) : pelt(f)),
 head: world(f => {
  const [x, y, z] = f.at, mark = f.side === 1 && f.W === 18 && at(face, f)
  if (mark) return inks[mark] ?? fur(mark === 'c' ? cream : orange, f, mark === 'l' ? 1 : 0)
  const blaze = abs(x) < 1.1 && z < -12 + jag(x, z), cheek = y < 22 + jag(z, x)
  return fur(blaze || cheek ? cream : orange, f)
 }),
 // The cheek ruff hangs in tiers like the chest, orange above and cream below.
 ruff: world(f => fur(f.at[1] > 23.6 + jag(f.at[2], f.at[0]) ? orange : cream, f, f.side < 4 && (floor(f.y) + floor(f.x) % 2) % 3 === 2 ? -.9 : .3)),
 ear: world((f, [step]) => {
  const mark = f.side === 1 && at(ear[step], f)
  if (mark === 'p') return tone(pink, 2.2 + hash(f.x, f.y) * .9)
  if (mark === 'q') return tone(pink, .9 + hash(f.x, f.y) * .9)
  return fur(mark === 'c' ? cream : orange, f, f.side === 3 ? -.4 : .2)
 }),
 snout: world(f => inks[f.side === 1 && at(snout, f)] ?? (f.side % 2 === 0 && f.side < 4 && f.y > 0 && f.y < 3 && (f.x + f.y) % 2 ? cream[1] : fur(cream, f, .3))),
 jaw: world(f => f.side === 4 ? tone(['5a1f26', '7a2d34'], hash(f.x, f.y)) : fur(cream, f, -.3)),
 tongue: f => tone(pink, (floor(f.x) === 1 || floor(f.x) === 2 ? 1.1 : 2.2) + (f.side === 4 ? .5 : 0) + hash(f.x, f.y) * .7),
 paw: world(f => {
  const x = floor(f.x), y = floor(f.y)
  if (f.side === 1 && y > 0 && (x === 1 || x === 3)) return cream[1]
  if (f.side === 5) return x > 0 && x < 4 && y !== 2 && y < 5 ? tone(pink, 1 + hash(x, y)) : cream[1]
  return fur(cream, f, .2)
 }),
 tail: world(f => fur(f.at[2] > 23.4 + jag(f.at[0], f.at[1]) ? cream : orange, f, .1)),
 // Navy twill with a pale stitched seam one texel inside every edge.
 vest: f => {
  const x = floor(f.x), y = floor(f.y), seam = x === 1 || y === 1 || x === f.W - 2 || y === f.H - 2
  const rim = x === 0 || y === 0 || x === f.W - 1 || y === f.H - 1
  if (seam && !rim && (x + y) % 2) return navy[5]
  return tone(navy, 2.3 + light(f) + ((x + y) % 4 === 0 ? .7 : 0) + (hash(x, y, f.side) - .5) * 1.1 - (rim ? .8 : 0))
 },
 panel: f => {
  const mark = (f.side === 0 || f.side === 2) && at(panel, f)
  if (!mark) return tone(brass, 2.4 + light(f) + hash(f.x, f.y) * .6)
  if (mark === 'r') return brass[5]
  if (mark === 'g') return tone(brass, 3.4 - f.y / f.H * 1.6 + hash(f.x, f.y) * .5)
  if (mark === 'b') return f.y < 4 ? bolt[5] : bolt[2]
  return tone(navy, .6 + hash(f.x, f.y) * 1.2)
 },
 badge: f => {
  const mark = f.side === 1 && at(badge, f)
  return mark === 'n' ? navy[1] : mark === 'h' ? brass[5] : mark === 'g' ? brass[3] : brass[1]
 },
 wing: f => f.side === 1 ? brass[f.y < 1 ? 4 - floor(f.x) % 2 : 2] : tone(brass, 2.2 + light(f)),
 glass: f => f.side === 1 ? glassy[at(glass, f)] ?? glassy.b : tone(brass, 2.5 + light(f)),
 trim: f => {
  const edge = f.y < 1 || f.x < 1
  return tone(brass, 2.5 + light(f) + (edge ? 1 : 0) + (hash(floor(f.x / 2), floor(f.y / 2), f.side) - .5) * 1.3)
 },
 // Ribbed wool. The loose ends carry two cream stripes and a fringe.
 scarf: (f, [end]) => {
  const x = floor(f.x), y = floor(f.y), left = f.H - 1 - y
  if (end && f.side < 4 && (left === 2 || left === 4)) return tone(cream, 2.6 + hash(x, y))
  if (end && f.side < 4 && left === 0) return red[x % 2 ? 1 : 3]
  return tone(red, 2.6 + light(f) + (x % 2 ? -.6 : .4) + (hash(x, floor(y / 2), f.side) - .5) * 1.1)
 }
}

function build({bone, box, within}) {
 bone('heart', 0, 10, 2, null)
 box('pelt', 0, 12.5, 1.5, 14, 9, 14)
 box('pelt', 0, 7.6, 2, 7, 3, 24)
 box('pelt', 0, 13.6, -9, 16, 9, 8)
 box('pelt', 0, 18.4, -8.5, 12, 2, 6)
 // The chest puffs out in three tiers.
 box('ruffle', 0, 13, -14, 15, 6, 3)
 box('ruffle', 0, 11.6, -15.7, 10, 6, 3)
 box('ruffle', 0, 8.6, -14.6, 6, 3, 3)

 // The vest: a navy shell with a raised yoke, bound in brass at both openings.
 box('vest', 0, 13, 1.5, 16, 12, 9)
 box('vest', 0, 19.5, 1.5, 12, 2, 8)
 for (const z of [-3.5, 6.5]) {
  box('trim', 0, 13, z, 17, 13, 1)
  box('trim', 0, 19.8, z, 13, 2, 1)
 }
 for (const s of sides) box('panel', s * 8.5, 13, 1.5, 1, 8, 8)

 box('pelt', 0, 18, -10, 11, 7, 8)
 box('scarf', 0, 17.5, -11, 14, 4, 11)
 box('scarf', 0, 20, -11, 12, 2, 9)
 box('scarf', 7, 15.8, -17, 4, 4, 3)
 box('badge', -1.5, 12.4, -17.4, 3, 3, 1)
 for (const s of sides) {
  box('wing', -1.5 + s * 3, 13.2, -17.2, 3, 1, 1, {roll: -s * 10})
  box('wing', -1.5 + s * 2.4, 12.1, -17.1, 2, 1, 1, {roll: -s * 10})
 }
 bone('scarf_a', 6.2, 15.5, -18)
 box('scarf:1', 6.1, 11.7, -18.2, 3, 8, 1)
 bone('scarf_b', 8, 15.5, -17)
 box('scarf:1', 8.8, 12.3, -17, 3, 7, 1, {roll: -8})

 bone('head', 0, 20, -11)
 box('head', 0, 25, -14, 18, 10, 10)
 box('head', 0, 30.5, -13.2, 14, 2, 8)
 for (const s of sides) {
  box('ruff', s * 10, 22, -13.4, 4, 7, 7)
  box('ruff', s * 9.4, 26, -13, 3, 3, 5)
  box('ruff', s * 9, 18.9, -13.2, 4, 3, 6)
 }
 box('fluff', 0, 21, -20, 8, 4, 3)
 box('snout', 0, 21.4, -22.2, 6, 4, 3)
 box('ink+glint:1', 0, 23, -23.7, 4, 2, 2)
 box('leather', 0, 29, -14, 19, 2, 11)
 for (const s of sides) {
  box('trim', s * 9.7, 29, -12, 1, 3, 3)
  within([s * 3.8, 30.7, -19.4], {pitch: 20}, () => {
   box('trim', 0, 0, 0, 6, 5, 2)
   box('glass', 0, 0, -1.2, 4, 3, 1)
  })
 }
 box('leather', 0, 30.8, -19.4, 2, 1, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 5.8, 30.5, -11.5, 'head')
  within([s * 6.4, 30.4, -11.5], {roll: -s * 20, yaw: -s * 14}, () => {
   box('ear:0', 0, .6, 0, 9, 2, 4)
   box('ear:1', 0, 2.6, .2, 7, 2, 3)
   box('ear:2', 0, 4.6, .3, 5, 2, 3)
   box('ear:3', 0, 6.1, .4, 3, 1, 2)
  })
 }
 bone('jaw', 0, 19.6, -18.8, 'head')
 within([0, 19.6, -18.8], {pitch: -15}, () => {
  box('jaw', 0, -1.1, -1.9, 6, 2, 4)
  bone('tongue', 0, .2, -1.2, 'jaw')
  box('tongue', 0, .2, -2.8, 4, 1, 4)
  box('tongue', 0, -.6, -5, 4, 2, 1)
 })

 for (const s of sides) {
  const x = s * 6
  bone('leg_front_' + side(s), x, 10, -8)
  box('pelt', s * 6.4, 9.6, -8.4, 5, 8, 5)
  bone('shin_front_' + side(s), x, 5.6, -10, 'leg_front_' + side(s))
  box('pelt', x, 3.8, -9, 4, 4, 3)
  bone('foot_front_' + side(s), x, 2, -8, 'shin_front_' + side(s))
  box('paw', x, 1.5, -9.2, 5, 3, 6)
 }

 bone('rump', 0, 12, 9)
 box('pelt', 0, 13.4, 12.6, 16, 9, 10)
 box('pelt', 0, 18.3, 12.6, 12, 2, 7)
 box('rump', 0, 12.8, 17.7, 12, 9, 2)
 for (const s of sides) {
  const x = s * 6
  bone('leg_rear_' + side(s), x, 10, 13, 'rump')
  box('pelt', s * 6.5, 9, 13.2, 5, 7, 6)
  bone('shin_rear_' + side(s), x, 5, 15, 'leg_rear_' + side(s))
  box('pelt', x, 3.7, 14, 4, 4, 3)
  bone('foot_rear_' + side(s), x, 2, 13, 'shin_rear_' + side(s))
  box('paw', x, 1.5, 12.2, 5, 3, 6)
 }
 bone('tail', 0, 16.6, 17, 'rump')
 within([0, 16.6, 17], {pitch: -38}, () => {
  box('tail', 0, 0, 1.5, 4, 4, 4)
  box('tail', 0, .3, 5, 6, 6, 5)
  box('tail', 0, .3, 8.6, 5, 5, 3)
  box('tail', 0, .4, 10.8, 3, 3, 2)
 })
}

const legs = quadruped({beat: 'trot'})
const gait = {reach: 8, duty: .4, lift: 2.4, peel: 18, curl: 6, toe: 8}
const beat = (u, cycles) => sin(2 * PI * cycles * u)
const pant = (u, cycles) => (1 - cos(2 * PI * cycles * u)) / 2

const corgi = {
 clips: [
  {key: 'idle', length: 3.2, loop: true, step: .05},
  {key: 'run', length: .5, loop: true, travel: true, ...paced(.5, gait)},
  {key: 'play', length: 2.8, gesture: true, step: .025}, hit(), death(1.8)
 ],
 trail: {
  ear_left: {hz: 4, fade: .3, limit: 14}, ear_right: {hz: 4, fade: .3, limit: 14},
  scarf_a: {hz: 2.2, fade: .5, limit: 26}, scarf_b: {hz: 2.6, fade: .5, limit: 26},
  tongue: {hz: 3.4, fade: .35, limit: 14}, tail: {hz: 3, fade: .35, limit: 20}
 },
 ears(p, pitch, roll) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, -s * roll)
 },
 // Pants all the time, glances aside, flicks one ear at a sound and wiggles its rump about it.
 idle(p, u) {
  const wiggle = hold(u, .58, .64, .8, .88), look = knots(u, [[0, 0], [.12, 0], [.2, 1], [.42, 1], [.52, 0], [1, 0]])
  p.move('heart', 0, -.4 * pant(u, 2))
  p.turn('heart', .5 * beat(u, 2), 0, .8 * beat(u, 1))
  p.turn('rump', 0, 6 * wiggle * beat(u, 10), 3 * wiggle * beat(u, 10))
  p.turn('tail', 0, 20 * wiggle * beat(u, 10) + 5 * beat(u, 3))
  p.turn('head', 1.4 * pant(u, 8) + 3 * look, 12 * look, -9 * look + 4 * wiggle * beat(u, 5))
  p.turn('jaw', -5 * pant(u, 8))
  p.turn('tongue', 5 * pant(u, 8))
  p.turn('ear_right', -10 * strike(u, .3, .04) - 8 * strike(u, .38, .04), 0, 14 * strike(u, .3, .04))
  stand(p, legs)
 },
 // A bouncy trot: the body sinks on each diagonal pair, springs off it, and the rump swings against the chest.
 run(p, u) {
  const bob = delay => cos(4 * PI * (u - .2 - delay))
  p.move('heart', 0, 1.3 - 1.6 * bob(0))
  p.turn('heart', 3 * bob(.1), 3 * wave(u, .05), 3 * wave(u, 0))
  p.turn('rump', -3 * bob(.14), -11 * wave(u, .05), -8 * wave(u, .08))
  p.turn('head', 3 - 4 * bob(.14), -3 * wave(u, .1), -4 * wave(u, .08))
  p.turn('jaw', -6 - 4 * bob(.1))
  p.turn('tail', 0, 24 * wave(u, .22), 8 * wave(u, .3))
  corgi.ears(p, -10 + 7 * bob(.12), 3 + 5 * bob(.12))
  p.turn('scarf_a', 0, 0, -16)
  p.turn('scarf_b', 0, 0, -24)
  walk(p, u, legs, gait)
 },
 // A play bow with the chest on the floor and the rump in the air, one hop on all fours, then a shake that runs
 // from the nose to the tail.
 play(p, u) {
  const bow = hold(u, .035, .15, .36, .45), t = (u - .47) / .16
  const air = t > 0 && t < 1 ? 4 * t * (1 - t) : 0, tip = t > 0 && t < 1 ? sin(2 * PI * t) : 0
  const crouch = strike(u, .46, .04), land = strike(u, .655, .05), wag = bow * beat(u, 12)
  const shake = delay => hold(u - delay, .71, .75, .86, .93) * beat(u - delay, 14)
  p.move('heart', 0, -1.1 * bow - 1.2 * crouch - 1.4 * land + 7.5 * air, 1.5 * bow)
  p.turn('heart', -14 * bow + 10 * tip, 0, 8 * shake(.012))
  p.turn('rump', -5 * bow + 5 * land, 11 * wag, -5 * wag + 11 * shake(.024))
  p.turn('head', 21 * bow - 6 * tip - 6 * land, 0, 9 * hold(u, .1, .17, .26, .33) + 11 * shake(0))
  p.turn('jaw', -8 * bow - 9 * air)
  p.turn('tail', -8 * bow, 30 * wag, 20 * shake(.04))
  for (const end of 'ab') p.turn('scarf_' + end, 26 * bow)
  corgi.ears(p, -8 * bow - 16 * air + 10 * land, 12 * shake(.01))
  for (const leg of legs) {
   // The front paws step out one after the other and come back together in the air.
   const front = leg.end === 'front', at = leg.s > 0 ? .015 : .04, reach = hold(u, at, at + .06, .475, .58)
   const paw = max(0, sin(PI * max(0, min(1, (u - at + .01) / .08))))
   place(p, leg.chain, {
    x: leg.s * (front ? 1.6 * reach : 0),
    y: 5.5 * air + (front ? 1.5 * paw : 0), z: front ? -4.8 * reach : 0,
    pitch: (front ? 14 : -24) * air, bend: leg.bend
   })
  }
 },
 hit(p, u) {
  const k = hold(u, 0, .2, .3, 1)
  p.move('heart', 0, -.4 * k, 1.2 * k)
  p.turn('heart', 5 * k, 0, 4 * k)
  p.turn('head', -8 * k, -9 * k, 5 * k)
  p.turn('jaw', 10 * k)
  p.turn('rump', -5 * k)
  corgi.ears(p, -24 * k, 10 * k)
  stand(p, legs)
 },
 // The legs give, the body tips over onto its left side, bounces once and lies still, legs, ears and tongue slack.
 death(p, u) {
  const buckle = smooth(u / .22), over = drop((u - .14) / .3), slack = smooth((u - .42) / .3)
  const bounce = u > .44 && u < .62 ? sin(PI * (u - .44) / .18) : 0, nod = strike(u, .66, .07)
  p.turn('heart', -5 * buckle * (1 - over), 0, -90 * over + 9 * bounce)
  p.move('head', -1.8 * over)
  p.turn('head', -8 * buckle * (1 - over) + 5 * slack, 0, 16 * over * (1 - slack) + 4 * nod)
  p.turn('jaw', -4 * slack)
  p.turn('rump', 0, 0, -5 * bounce)
  for (const {s, end, chain: [leg, shin, foot]} of legs) {
   const e = end === 'front' ? 1 : -1, bend = 20 * buckle * (1 - .6 * slack), kick = 10 * bounce
   p.turn(leg, e * (bend + 10 * slack + kick), 0, s < 0 ? 14 * slack : 0)
   p.turn(shin, -e * 1.6 * bend)
   p.turn(foot, e * .6 * bend - 16 * slack)
  }
  p.turn('ear_left', -10 * slack, 0, 24 * over)
  p.turn('ear_right', -14 * slack, 0, -14 * slack)
  p.turn('tail', 24 * slack, 0, 0)
  p.turn('tongue', 0, 0, -14 * slack)
  p.turn('scarf_a', 0, 0, -20 * over)
  p.turn('scarf_b', 0, 0, -34 * over)
  p.land(1, /./)
 }
}

export default {
 id: 'copilot_corgi',
 story: 'A corgi keeps the second seat warm on every flight. It has logged nine hundred hours and slept through most of them.',
 role: 'Creature', health: 20, collision: {width: 1, height: 1.7}, yaw: .66, pitch: .2,
 egg: ['#e48a34', '#ece0cb'], build, coats, motion: corgi
}
