import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, strike, knots, smooth, hit, death} from '../curves.mjs'
import {biped, stand, place, level, paced} from '../gait.mjs'
import {frames, apply, flip, plus, minus} from '../matrix.mjs'
import {blink, glance, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {fur, paw, ramp, world} from './coats.mjs'
import {limb} from './parts.mjs'

const slot = [-.6, 17, -7.9]
function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 14, 3, null)
 within([0, 17.4, 1.2], {pitch: -30}, () => {
  box('coat', 0, -1, 0, 8, 7, 8)
  box('vest:1', 0, 2.2, .2, 9, 5, 9)
  box('leather', 0, -1.8, 0, 9, 2, 9)
 })
 bone('hips', 0, 14, 5)
 within([0, 13.4, 5.4], {pitch: -24}, () => {
  box('coat', 0, 0, 0, 9, 9, 11)
  box('coat', 0, .4, 0, 7, 11, 9)
 })
 // The pouch: a canvas bag with a stitched rim around an open top, held by the belt.
 bone('pouch', 0, 11.4, -2.4)
 within([0, 14, -4.8], {pitch: -8}, () => {
  box('canvas', 0, -.6, -.5, 7, 6, 7)
  box('canvas', 0, -3.4, 0, 5, 2, 5)
  box('rim', 0, 3, -3.8, 8, 3, 1)
  for (const s of sides) {
   box('rim', s * 3.5, 3, -.2, 1, 3, 7)
   box('gold', s * 4.2, 1.8, 1, 1, 2, 2)
  }
  box('mail:1', 1.6, 5, -1.4, 4, 5, 1, {roll: -13})
  box('mail:2', .6, 4.6, 0, 4, 5, 1, {roll: 7})
 })
 bone('letter', ...slot, 'pouch')
 within(slot, {pitch: -8, roll: -5}, () => box('mail:0', 0, 1.6, 0, 5, 7, 1))
 bone('chest', 0, 19, 0)
 within([0, 22, -1.6], {pitch: -20}, () => {
  box('coat', 0, .6, 0, 6, 8, 6)
  box('vest:1', 0, -.4, 0, 7, 6, 7)
  box('vest', 0, .6, 0, 8, 4, 6)
  for (const y of [-2.2, 0]) for (const s of sides) box('gold', s * 1.5, y, -3.6, 1, 1, 1)
 })
 bone('neck', 0, 24.6, -3, 'chest')
 beam('coat', [0, 23.6, -2.4], [0, 27.4, -4], 5, 5)
 beam('coat', [0, 25, -3.2], [0, 30.6, -5.4], 4, 4)
 bone('head', 0, 30, -5, 'neck')
 box('coat', 0, 31.6, -5.8, 6, 6, 6)
 within([0, 30.6, -8.4], {pitch: -9}, () => {
  box('coat', 0, 0, -1.4, 4, 4, 5)
  box('coat', 0, -.2, -4.6, 3, 3, 3)
  box('ink', 0, .8, -6, 2, 1, 1)
 })
 // A postman's cap between the ears.
 box('cap', 0, 35.4, -6.9, 5, 2, 4)
 box('gold', 0, 35.9, -8.8, 1, 2, 1)
 box('ink', 0, 34.6, -9.4, 5, 1, 2)
 bone('jaw', 0, 29, -7.4, 'head')
 within([0, 28.8, -7.4], {pitch: -9}, () => box('jaw', 0, -.4, -2.4, 2, 1, 5))
 bone('eyes', 0, 32.2, -8.1, 'head')
 for (const s of sides) box('eye', s * 2.4, 32.2, -8.1, 2, 3, 2)
 for (const s of sides) {
  bone('ear_' + side(s), s * 2, 34, -4, 'head')
  within([s * 2.2, 34, -4], {roll: -13 * s, yaw: 14 * s}, () => {
   box('ear', 0, 2.6, 0, 3, 6, 2)
   box('ear', 0, 6.4, .2, 2, 2, 1)
  })
 }
 for (const s of sides) {
  const name = '_' + side(s), shoulder = [s * 4, 22.4, -3], elbow = [s * 5.4, 18.6, -1.6], wrist = [s * 5, 19, -6.8]
  bone('arm' + name, ...shoulder, 'chest')
  beam('coat', shoulder, elbow, 3, 3, 1)
  bone('fore' + name, ...elbow, 'arm' + name)
  beam('coat', elbow, wrist, 2, 2, 1)
  bone('hand' + name, ...wrist, 'fore' + name)
  within(wrist, {pitch: 24}, () => {
   box('sock', 0, -1, 0, 2, 3, 2)
   box('claw', 0, -3, -.4, 2, 1, 1)
  })
 }
 for (const s of sides) {
  const name = '_' + side(s), hip = [s * 4.2, 14, 5.4], knee = [s * 6, 8.8, -1.6], ankle = [s * 5.2, 2.6, 6]
  bone('leg' + name, ...hip, 'hips')
  beam('coat:thigh', [s * 4.2, 15, 6.6], [s * 5.2, 10.8, 1.2], 5, 9)
  beam('coat:thigh', hip, knee, 4, 6, 1)
  bone('shin' + name, ...knee, 'leg' + name)
  beam('coat', knee, ankle, 3, 3)
  beam('coat', knee, [s * 5.7, 6.4, 1.2], 4, 4)
  bone('foot' + name, ...ankle, 'shin' + name)
  box('coat', s * 5.2, 1.6, 5.4, 3, 3, 4)
  box('coat', s * 5.2, 1, -.4, 3, 2, 8)
  box('sock', s * 5.2, 1, -5.8, 4, 2, 4)
  box('claw', s * 5.2, .5, -8.4, 2, 1, 2)
 }
 const joints = [[13.2, 9.4, 40], [9.2, 14, 46], [5.5, 17.6, 34], [2.1, 22.6, 4]]
 for (const [i, [y, z, pitch]] of joints.entries()) {
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'hips')
  within([0, y, z], {pitch}, () => {
   box('coat:' + (i < 3 ? 'tail' : 'tip'), 0, 0, 2.6, 6 - i, 6 - i, 7)
   if (i === 3) box('coat:tip', 0, 0, 6.4, 2, 2, 2)
  })
 }
}

const tan = ramp('5e3b25 84552f a87342 c58f57 dbac72 eec893')
const pelt = fur((x, y, z, {side: f}, [part]) => {
 const wide = Math.abs(x)
 if (part === 'tip') return ['ink', 2.4]
 if (part === 'tail') return z > 20 ? ['ink', 2.4] : y > 16.6 - .52 * z + 2 ? [tan, 1.4] : f === 5 ? ['cream', 3.4] : [tan, 3]
 if (part === 'thigh') return f === (x < 0 ? 2 : 0) || y < 7.6 && f === 1 ? ['cream', 3.4] : [tan, y > 13 ? 4 : y > 9 ? 3.2 : 2.4]
 // The head: a dark bridge and muzzle, a white stripe on the cheek, a white chin and throat.
 if (y > 27.6 && z < -4) {
  if (z < -12.8 && y > 29.2) return ['ink', 2.6]
  if (y < 29.6) return ['cream', 4]
  if (z < -7 && y < 31 && wide > 1) return ['cream', 4.2]
  return f === 4 || y > 33 || z < -8.4 ? [tan, 1.6] : [tan, 3.4]
 }
 if (y < 3.4) return [tan, 2]
 if (y < 9 && z > -5) return [tan, 2.6]
 // The belly line leans with the trunk, and a dark stripe follows the spine.
 const front = z + .5 * (y - 14)
 if (y > 9 && front < 1.6 && wide < 3.6 && f !== 3) return ['cream', 4]
 return (f === 3 || f === 4) && wide < 3 ? [tan, 1] : f === 3 ? [tan, 2.4] : [tan, 3.4]
}, {seed: 6, wide: 3, long: 7, grain: .7, crisp: .8})
const coats = {
 coat: pelt,
 sock: paw('ink', 3, 3),
 claw: ({x, y}) => ramps.ink[(x + y) % 2],
 // Dark deer eyes that look ahead and to the side.
 eye: world(({side: f, x, y, W, H, at}) => {
  if (f > 2) return '15111b'
  const outer = f === 1 ? at[0] < 0 ? x : W - 1 - x : at[0] < 0 ? W - 1 - x : x
  if (y === 0 && !outer) return 'ffffff'
  return y === H - 1 ? f === 1 || outer < 2 ? '7a4a22' : '15111b' : '15111b'
 }),
 jaw: face => face.side === 4 ? ramps.pink[2 + (face.x + face.y) % 2] : surface(ramps.cream, face),
 // Dark behind, cream inside a tan rim in front.
 ear: face => {
  const {side: f, x, y, W, H} = face
  if (f === 1 && x > 0 && x < W - 1 && y > 0) return ramps.cream[y === H - 1 ? 2 : 4 - (y >> 1) % 2]
  return f === 1 ? tan[y ? 3 : 4] : surface(H < 3 ? ramps.ink : tan, face, H < 3 ? 0 : -1)
 },
 cap: face => face.side < 4 && face.y === face.H - 1 ? ramps.gold[2 + face.x % 2] : surface(ramps.navy, face, face.side === 4 ? 1 : 0),
 // The waistcoat is open at the throat and has a gold hem.
 vest: (face, [low]) => {
  const {side: f, x, y, W, H} = face, middle = Math.abs(x - (W - 1) / 2)
  if (f < 4 && low && y === H - 1) return ramps.gold[2 + x % 2]
  if (f === 1 && middle < 1.6 - .5 * y) return ramps.cream[4 - (x + y) % 2]
  if (f === 1 && middle < 2.6 - .5 * y) return ramps.navy[5]
  if (f === 1 && middle < .6) return ramps.navy[0]
  return surface(ramps.navy, face, f === 4 ? 1 : 0)
 },
 // Canvas with seams down the edges and a red badge with a bolt.
 canvas: face => {
  const {side: f, x, y, W, H} = face
  if (f === 4) return ramps.leather[(x + y) % 3 ? 0 : 1]
  if (f === 1 && W === 7 && x > 1 && x < 5 && y > 0 && y < 5) {
   return ['.B', 'BB.', '.BB', 'B..'][y - 1][x - 2] === 'B' ? ramps.bolt[3 + y % 2] : ramps.red[y < 3 ? 4 : 3]
  }
  if (f < 4 && (x === 0 || x === W - 1)) return ramps.hemp[y % 2 ? 2 : 4]
  return surface(ramps.cream, face, y > H / 2 ? -1 : 0)
 },
 rim: ({side: f, x, y, W}) => y === 1 && f < 4 ? x % 2 ? ramps.cream[5] : ramps.leather[1] : ramps.leather[f === 4 || !y ? 4 - (x + y) % 2 : 2 - (x === 0 || x === W - 1)],
 // An express letter with airmail edges, and behind it a red and a brown envelope.
 mail: ({side: f, x, y, W, H}, [i]) => {
  const tones = [ramps.cream, ramps.red, ramps.hemp][i], edge = x === 0 || y === 0 || x === W - 1 || y === H - 1
  if (f !== 1 && f !== 3) return tones[3 + (x + y) % 2]
  if (+i) return y === 2 && x && x < W - 1 ? ramps.cream[4] : tones[edge ? 4 : 3]
  if (edge) return [ramps.red[4], ramps.cream[5], ramps.navy[4], ramps.cream[5]][(x + y) % 4]
  if (y < 3 && x === W - 2) return ramps.gold[y + 1]
  return y > 2 && y % 2 && x < W - 1 - (y > 3) ? ramps.wool[1] : ramps.cream[5 - (x + y) % 2]
 }
}

const mod = (a, n) => ((a % n) + n) % n
const legs = biped()
// The tail is the third leg: its tip stays where it leans on the floor.
const tripod = [...legs, {chain: ['tail_1', 'tail_2', 'tail_3'], bend: 1, end: 'rear'}]
// A smooth line through [u, value] keys that closes over the loop. The first key stands at 0.
function line(u, keys) {
 const n = keys.length, key = i => [keys[mod(i, n)][0] + Math.floor(i / n), keys[mod(i, n)][1]]
 const i = keys.findLastIndex(([at]) => at <= u % 1), [a, b, c, d] = [i - 1, i, i + 1, i + 2].map(key)
 const h = c[0] - b[0], t = (u % 1 - b[0]) / h, m = (c[1] - a[1]) / (c[0] - a[0]) * h, k = (d[1] - b[1]) / (d[0] - b[0]) * h
 return b[1] + t * (m + t * (3 * (c[1] - b[1]) - 2 * m - k + t * (2 * (b[1] - c[1]) + m + k)))
}
// Puts the letter at the finger tips of the right hand, by a share, at angles of the world.
function carry(p, share, [pitch, yaw, roll]) {
 p.move('letter', 0, 0, 0)
 if (!share) return
 const {hand_right: hand, pouch} = frames(p.bones, p.pose)
 const at = plus(apply(hand.m, [-2.5, 16, -8.9]), hand.t), spot = minus(apply(flip(pouch.m), minus(at, pouch.t)), slot)
 level(p, 'letter', pitch * share, yaw * share, roll * share)
 p.move('letter', ...spot.map(v => v * share))
}
const reach = 16, duty = .4
const motion = {
 step: .05,
 trail: {
  ear_left: {hz: 5, fade: .3, limit: 22, death: {limit: 40}}, ear_right: {hz: 5, fade: .3, limit: 22, death: {limit: 40}}
 },
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true, ...paced(.8, {reach, duty})},
  {key: 'deliver', length: 4, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  const left = glance(u, .12, .17, .34, .42), right = glance(u, .56, .61, .8, .88), sniff = hold(u, .2, .24, .3, .34)
  p.move('heart', .4 * wave(u, .1), .2 * wave(u, 0, 2) - .3)
  p.turn('heart', .8 * wave(u, .05, 2), 0, .8 * wave(u, .1))
  p.turn('chest', 1.2 * wave(u, .1, 2), 3 * left - 3 * right)
  p.turn('neck', 2 * wave(u, .2, 2) + 4 * left - 5 * right, 10 * left - 12 * right)
  p.turn('head', -3 * left + 5 * right + 3 * sniff * wave(u, 0, 14), 16 * left - 20 * right, 5 * right)
  p.turn('ear_left', 0, -26 * hold(u, .44, .47, .52, .56) + 12 * right)
  p.turn('ear_right', 0, 26 * hold(u, .9, .93, .96, .99) - 12 * left)
  for (const s of sides) {
   p.turn('arm_' + side(s), 3 * wave(u, .15, 2) + 6 * right)
   p.turn('hand_' + side(s), 5 * wave(u, .3, 2) - 14 * strike(u, s > 0 ? .48 : .9, .04))
  }
  stand(p, tripod)
  blink(p, 4 * u, [.5, 1.75, 1.95, 3.45])
 },
 hop(p, u) {
  const pitch = line(u, [[0, -5], [.17, -15], [.4, -3], [.7, -14]])
  p.move('heart', 0, line(u, [[0, 3], [.15, -1.4], [.29, 4], [.4, 9.4], [.7, 12.4], [.88, 8]]), line(u, [[0, 1], [.2, 1.6], [.4, -2.4], [.7, -1]]))
  p.turn('heart', pitch)
  p.turn('hips', line(u, [[0, 6], [.2, 3], [.42, -6], [.7, 2]]))
  p.turn('chest', line(u, [[0, -2], [.22, -5], [.45, 5], [.75, -2]]))
  p.turn('neck', -.4 * pitch - 6 + line(u, [[0, -3], [.2, -5], [.45, 3], [.75, 2]]))
  p.turn('head', -.6 * pitch + 6 + line(u, [[0, 2], [.24, 6], [.5, -5], [.8, 0]]))
  for (const [i, keys] of [[[0, -36], [.2, -26], [.42, -4], [.7, -28]], [[.04, -14], [.26, -12], [.48, 4], [.76, -12]], [[.08, -8], [.3, -10], [.54, 6], [.82, -6]], [[.12, 6], [.34, 0], [.6, 20], [.86, 14]]].entries()) {
   p.turn('tail_' + i, line(mod(u - keys[0][0], 1), keys.map(([at, v]) => [at - keys[0][0], v])))
  }
  for (const s of sides) {
   p.turn('ear_' + side(s), -20)
   p.turn('arm_' + side(s), line(u, [[0, 16], [.22, 30], [.46, 4], [.75, 10]]))
   p.turn('hand_' + side(s), line(u, [[0, -10], [.26, -26], [.5, 10], [.8, 4]]))
  }
  p.turn('letter', 0, 0, 3 * wave(u, .2))
  for (const {chain, bend} of legs) {
   const planted = u < duty
   place(p, chain, {
    bend, y: planted ? 0 : line(u, [[0, 0], [duty, 0], [.52, 2.6], [.68, 7], [.88, 4]]),
    z: planted ? 2 + reach * (u / duty - .5) : line(u, [[0, -6], [.3, 6], [duty, 10], [.49, 14.4], [.6, 9], [.72, -1], [.89, -8.4]]),
    pitch: line(u, [[0, 6], [.05, 0], [.2, 0], [.31, -10], [duty, -28], [.5, -50], [.62, -40], [.76, -6], [.92, 14]])
   })
  }
 },
 deliver(p, u) {
  // Leans back on the tail, fetches a letter from the pouch, hands it over with a bow, puts it back and pats the pouch.
  const t = 4 * u, prop = hold(t, .05, .4, 3.4, 3.85), look = hold(t, .3, .55, .95, 1.2) + hold(t, 2.35, 2.6, 3.45, 3.75)
  const out = hold(t, 1.2, 1.42, 2.3, 2.6), bow = hold(t, 1.5, 1.72, 2.1, 2.35), pat = [3.18, 3.44].reduce((sum, at) => sum + strike(t, at, .12), 0)
  p.move('heart', 0, .6 * prop - .8 * bow, 1.6 * prop - 1.4 * out)
  p.turn('heart', 9 * prop - 9 * out - 7 * bow)
  p.turn('chest', -4 * look - 6 * bow + 1.5 * pat, 7 * out)
  p.turn('neck', -8 * look - 6 * bow + 6 * out)
  p.turn('head', -16 * look - 8 * bow + 6 * out, 8 * look - 4 * out, 7 * bow - 4 * pat)
  p.turn('jaw', -12 * hold(t, 1.66, 1.76, 1.9, 2.05))
  for (const s of sides) p.turn('ear_' + side(s), 8 * out - 12 * look, 0, -s * 5 * look)
  p.turn('arm_left', 8 * prop - 10 * out)
  p.turn('hand_left', -12 * out)
  p.turn('pouch', -14 * (hold(t, .35, .6, 1.1, 1.4) + hold(t, 2.3, 2.6, 2.95, 3.12)) + 3 * pat)
  // The hand moves in the frame of the pouch: over the rim, down behind the letter, straight up, then out.
  const keys = [
   [.3, [0, 0, 0, 0]], [.58, [1.2, 3.6, -2, 10]], [.8, [1.9, 1, 1, 0]], [.88, [1.9, 1, 1, 0]], [1.08, [1.2, 4.2, -1.4, 14]], [1.42, [.8, 5.6, -7, 84]],
   [1.72, [.6, 4, -8, 76]], [2.1, [.6, 4, -8, 76]], [2.32, [.8, 5.6, -7, 84]], [2.62, [1.1, 4.1, -1.7, 14]], [2.82, [1.9, 1, 1, 0]], [2.92, [1.9, 1, 1, 0]],
   [3.08, [.8, 4, -3.2, 40]], [3.18, [1, 3, -3, 56]], [3.31, [.6, 4.4, -4.6, 50]], [3.44, [1, 3, -3, 56]], [3.58, [.6, 2.6, -2.4, 24]], [3.88, [0, 0, 0, 0]]
  ]
  const [x, y, z, pitch] = [0, 1, 2, 3].map(i => knots(t, keys.map(([at, spot]) => [at, spot[i]]))), use = hold(t, .3, .5, 3.6, 3.9)
  if (use) {
   const before = structuredClone(['arm_right', 'fore_right', 'hand_right'].map(name => p.pose[name] ?? {}))
   const {m, t: from} = frames(p.bones, p.pose).pouch, [dx, dy, dz] = minus(plus(apply(m, slot), from), slot)
   place(p, ['arm_right', 'fore_right', 'hand_right'], {bend: -1, x: x + dx, y: 14.7 + y + dy, z: z + dz, pitch})
   for (const [i, name] of ['arm_right', 'fore_right', 'hand_right'].entries()) for (const channel of ['rotation', 'position']) {
    p.pose[name][channel] = (p.pose[name][channel] ?? [0, 0, 0]).map((v, c) => v * use + (before[i][channel]?.[c] ?? 0) * (1 - use))
   }
  }
  carry(p, hold(t, .8, .88, 2.84, 2.92), [-10 + 16 * out - 10 * bow, 4 * out, 5])
  for (const name of ['arm_right', 'fore_right', 'hand_right', 'letter']) { p.turn(name, 0); p.move(name, 0, 0, 0) }
  stand(p, tripod)
  blink(p, t, [.35, 2.5, 3.3], .5 * bow)
 },
 hit(p, u) {
  const k = flinch(p, u, tripod, {back: 1.6, drop: 1.4, pitch: 6, nod: 12, turn: 12})
  for (const s of sides) {
   p.turn('ear_' + side(s), -28 * k)
   p.turn('arm_' + side(s), 34 * k, 0, -s * 12 * k)
  }
  p.turn('jaw', -14 * k)
  p.turn('letter', 0, 0, -8 * k)
 },
 death(p, u) {
  const solid = /^(?!ear|arm|fore|hand)/, {fall, rest, shock} = topple(p, u, tripod, {height: 14, sag: 2.4, solid})
  for (const s of sides) {
   p.turn('ear_' + side(s), -26 * shock - 20 * rest)
   p.turn('shin_' + side(s), 26 * smooth((u - .23) / .12))
   p.turn('arm_' + side(s), 30 * shock + 24 * fall - 10 * rest, 0, s > 0 ? 24 * rest : 0)
  }
  p.turn('jaw', -12 * rest)
  // Neck and tail sink from the high flank until they lie on the floor.
  p.turn('chest', 0, 0, 8 * rest)
  p.turn('neck', 0, 0, 20 * rest)
  for (const [i, yaw] of [-15, -9, 4, 9].entries()) p.turn('tail_' + i, i ? 0 : -8 * fall - 9 * hold(u, .18, .23, .27, .36), yaw * rest)
  if (fall) p.land(smooth((u - .2) / .04), solid)
 }
}

export default {
 id: 'pouch_kangaroo',
 story: 'A kangaroo carries the express letters in its pouch and hops them across the quay in four bounds. It has never been asked to sign for anything.',
 role: 'Creature', health: 20, collision: {width: .8, height: 2.2}, yaw: .7, pitch: .18,
 egg: ['#c58f57', '#1f475e'], build, coats, motion
}
