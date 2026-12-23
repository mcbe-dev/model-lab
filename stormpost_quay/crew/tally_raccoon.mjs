import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, strike, knots, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'
import {matrix, frames, times, flip, apply, plus, minus} from '../matrix.mjs'
import {blink, glance, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {fur, paw, ramp, tone, hash, world} from './coats.mjs'
import {limb} from './parts.mjs'

// The brush: [width, height, pitch] of each segment. A segment is a pale tuft and a dark ring.
const brush = [[5, 4, 20], [6, 5, 2], [7, 6, -20], [6, 5, -40]]
function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 10, 2, null)
 box('coat', 0, 11.4, 2, 11, 9, 7)
 box('coat', 0, 6.3, 2.6, 6, 2, 8)
 bone('hips', 0, 10, 5)
 within([0, 11, 6.6], {pitch: 12}, () => box('coat', 0, 0, 0, 12, 11, 7))
 within([0, 10, 10.6], {pitch: 26}, () => box('coat', 0, 0, 0, 9, 8, 3))
 bone('chest', 0, 10, -1)
 within([0, 10.2, -3.4], {pitch: -12}, () => {
  // A clerk's waistcoat, buttoned down the front, under the strap of the tally board.
  box('vest', 0, .2, 0, 10, 10, 8)
  box('vest:front', 0, -.4, -4.4, 6, 8, 2)
  box('leather', 0, .3, 3.8, 11, 11, 1)
  box('gold', 0, 5.8, 3.8, 3, 1, 2)
 })
 bone('board', 6.4, 14.6, 1.2, 'chest')
 within([7.1, 10.4, 1.2], {roll: -3}, () => {
  box('board', 0, 0, 0, 1, 8, 7)
  box('gold', 0, 4, 0, 2, 2, 3)
 })

 bone('neck', 0, 13, -6, 'chest')
 beam('coat', [0, 11.5, -5], [0, 15, -9.5], 7, 7)
 within([0, 13.2, -7.6], {pitch: -34}, () => box('collar', 0, 0, 0, 8, 2, 8))
 bone('head', 0, 14.5, -8.5, 'neck')
 box('face', 0, 15.6, -11.6, 11, 8, 7)
 for (const s of sides) within([s * 5.5, 13.8, -11], {yaw: s * 26, roll: s * -16}, () => box('face:cheek', 0, 0, 0, 3, 6, 5))
 box('face:muzzle', 0, 13.4, -16.4, 5, 4, 5)
 box('nose', 0, 14.8, -18.8, 3, 2, 1)
 // The eyeshade: a brass band round the head and a green peak that slopes over the brows.
 box('band', 0, 19.9, -11.6, 12, 2, 8)
 within([0, 19.8, -15.4], {pitch: -9}, () => {
  box('shade', 0, 0, -1.4, 11, 1, 3)
  box('shade:rim', 0, 0, -3.9, 9, 1, 2)
 })
 bone('jaw', 0, 12, -14, 'head')
 box('jaw', 0, 11.2, -15.8, 4, 1, 4)
 bone('eyes', 0, 15.9, -15, 'head')
 for (const s of sides) box('eye', s * 2.9, 15.9, -15, 3, 3, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.6, 20.2, -9.4, 'head')
  within([s * 4.6, 20.2, -9.4], {roll: -14 * s, yaw: s * 10}, () => {
   box('ear', 0, 1.4, 0, 5, 3, 2)
   box('ear', 0, 3.3, 0, 3, 1, 2)
  })
 }
 bone('pencil', -6.6, 19.4, -10.4, 'head')
 within([-6.6, 19.4, -10.4], {pitch: -20, yaw: -4}, () => {
  box('bill', 0, 0, .5, 1, 1, 7)
  box('deck', 0, 0, -3.5, 1, 1, 1)
  box('pink', 0, 0, 4.5, 1, 1, 1)
 })

 for (const s of sides) {
  // The arms end in small dark hands with spread fingers.
  const shoulder = [s * 4, 10, -4.4], elbow = [s * 4.2, 5.6, -3.2], wrist = [s * 4, 1.6, -4.4]
  bone('leg_front_' + side(s), ...shoulder, 'chest')
  beam('coat', [s * 4, 11, -4.6], elbow, 4, 5)
  bone('shin_front_' + side(s), ...elbow, 'leg_front_' + side(s))
  beam('coat', [s * 4.2, 6.2, -3.2], wrist, 3, 3)
  bone('foot_front_' + side(s), ...wrist, 'shin_front_' + side(s))
  box('paw', s * 4, 1.2, -4.8, 3, 2, 3)
  box('fingers', s * 4, .7, -7, 5, 1, 3)
  // The hind legs stand on long flat soles.
  const hip = [s * 4.4, 10, 7.6], knee = [s * 4.8, 5.6, 5.2], ankle = [s * 4.6, 1.8, 8.4]
  bone('leg_rear_' + side(s), ...hip, 'hips')
  beam('coat', [s * 4.6, 12, 8], [s * 4.8, 5, 6], 4, 7)
  bone('shin_rear_' + side(s), ...knee, 'leg_rear_' + side(s))
  beam('coat', [s * 4.8, 5.6, 5.6], ankle, 3, 4)
  bone('foot_rear_' + side(s), ...ankle, 'shin_rear_' + side(s))
  box('paw', s * 4.6, 1, 6.6, 4, 2, 7)
 }
 let [y, z] = [12, 11]
 for (const [i, [w, h, pitch]] of brush.entries()) {
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'hips')
  within([0, y, z], {pitch}, () => {
   box('tuft', 0, 0, 1.1, w, h, 3)
   box('ring', 0, 0, 3.6, w, h, 2)
   if (i === 3) box('ring', 0, 0, 5.1, 4, 3, 1)
  })
  y -= Math.sin(pitch * Math.PI / 180) * 4.4
  z += Math.cos(pitch * Math.PI / 180) * 4.4
 }
}

const ash = ramp('3f3a48 58535f 6e6976 89848f a9a4ad dcd7da')
const pelt = fur((x, y, z, {side}) => {
 if (z < 1 ? y < 7.6 : y < 3.4) return [ramps.ink, 2.6]
 if (side === 5 || (y < 6.4 && Math.abs(x) < 4)) return [ramps.fur, 3]
 return [ash, side === 4 || y > 15 ? 1.6 : y > 12.4 ? 2.4 : 3.2]
}, {seed: 5, long: 5, grain: .7, crisp: .8})
const coats = {
 coat: pelt,
 // A black mask runs from the nose over the eyes to the cheeks, between white brows and a white muzzle.
 face: fur((x, y, z, {side}, [part]) => {
  const out = Math.abs(x)
  if (part === 'muzzle') return out < 1 && (side === 4 || side === 1) && y > 13 ? [ramps.ink, 2] : [ramps.fur, 4.4]
  if (part === 'cheek') return side === 3 || z > -9.6 ? [ash, 3] : y > 14 - (out - 5) * .6 && out < 6.6 ? [ramps.ink, 2.6] : [ramps.fur, 4.6]
  if (side === 1) {
   if (out < 1 && y > 14) return [ramps.ink, 2.4]
   if (y > 17.3) return [ramps.fur, 5]
   return y > 14.4 - out * .3 ? [ramps.ink, 3] : [ramps.fur, 4.4]
  }
  if (side % 2 === 0 && side < 4 && z < -11.4 && y > 12.6 && y < 17) return [ramps.ink, 2.6]
  return y < 12.6 ? [ramps.fur, 3.6] : [ash, side === 4 ? 2 : 3]
 }, {seed: 6, jag: 0, grain: .8, crisp: .6}),
 tuft: fur(() => [ash, 4], {seed: 7, long: 3, grain: 1}),
 ring: fur(() => [ramps.ink, 2.4], {seed: 9, long: 3, grain: 1}),
 paw: paw('ink', 3, 4),
 fingers: ({side, x, y}) => ramps.ink[side === 4 || side === 1 ? (x % 2 ? 0 : 4) : 1 + (x + y) % 2],
 // Dark eyes that shine in the mask: a glint above and an amber rim below.
 eye: world(({side, x, y, W, at}) => side === 1 ? ['wdd', 'ddd', 'daa'][y][at[0] < 0 ? x : W - 1 - x].replace('w', 'ffffff').replace('d', '0b0810').replace('a', 'd9822b') : '0b0810'),
 nose: face => ramps.ink[face.side === 4 || face.y === 0 ? 5 : 1],
 jaw: ({side, x, y}) => side === 4 ? ramps.pink[1 + (x + y) % 2] : tone('fur', side === 5 ? 2 + x % 2 : 3.6),
 ear: ({side, x, y, W, H}) => {
  if (side === 1) return W < 4 || x === 0 || x === W - 1 ? ramps.fur[y || W < 4 ? 5 : 4] : ramps.ink[y === H - 1 ? 1 : 3 - x % 2]
  return side === 3 ? ash[1 + (x + y) % 2] : tone('fur', side === 4 ? 5 : 3.4 - y % 2)
 },
 collar: ({side, x, y}) => tone('fur', side === 4 ? 5 - (x + y) % 2 : side === 5 ? 1 + x % 2 : y ? 3 : 4 + x % 2),
 vest: (face, [part]) => {
  const {side, x, y, W, H} = face
  if (part && side === 1) {
   const middle = Math.abs(x - (W - 1) / 2)
   if (middle < 2.6 - y * .7) return ramps.fur[4 + (x + y) % 2]
   if (middle < 3.6 - y * .7) return ramps.navy[5]
   if (y > 3 && (y - 4) % 2 === 0 && middle > 1 && middle < 2) return ramps.gold[x < W / 2 ? 5 : 4]
   if (middle < 1) return ramps.navy[x % 2 ? 1 : 3]
  }
  return surface(ramps.navy, face, side < 4 && y === H - 1 ? 1 : 0)
 },
 band: ({side, x, y, W, H}) => {
  if (side === 4 && x > 0 && x < W - 1 && y > 0 && y < H - 1) return ash[1 + (hash(x, y >> 1, 3) > .6) + (hash(x, y, 4) > .8)]
  return ramps.gold[side === 4 ? 5 : side === 5 ? x % 2 : y ? (x + side) % 4 ? 2 : 1 : (x + side) % 4 ? 4 : 5]
 },
 shade: ({side, x, y, W, H}, [rim]) => {
  if (side === 5) return ramps.moss[(rim ? 2 : 1) + x % 2]
  if (side < 4) return ramps.moss[side === 1 ? 5 : 2]
  return x === 0 || x === W - 1 || (rim && y === H - 1) ? ramps.moss[2] : ramps.moss[(rim ? 4 : 3) + (hash(x >> 1, y, 2) > .7 ? 1 : 0)]
 },
 // Three strokes and a red line through them, in ink on the paper and in chalk on the back of the board.
 board: ({side, x, y, W, H}) => {
  if (side % 2 || side > 3) return ramps.wood[side === 4 ? 4 : side === 5 ? 0 : 2 - y % 2]
  if (x === 0 || x === W - 1 || y === 0 || y === H - 1) return ramps.wood[y === 0 ? 4 : y === H - 1 ? 1 : 3]
  const slash = y === Math.round(5 - x / 2), stroke = x % 2 && y > 1 && y < H - 2
  if (side === 2) return slash ? ramps.red[3] : stroke ? ramps.ink[1] : ramps.cream[y > H - 3 ? 3 : 5 - (x + y) % 2]
  return slash ? ramps.gold[4] : stroke ? ramps.cream[5] : ramps.wood[1 + (y % 3 === 0)]
 }
}

const waddling = quadruped({beat: 'walk', knee: -1, hock: 1}).map(leg => leg.end === 'front' ? {...leg, shift: -.6} : leg)
const [left, right] = [1, -1].map(s => waddling.find(leg => leg.s === s && leg.end === 'front'))
const hind = waddling.filter(leg => leg.end === 'rear')
// Eases through [u, [x, y, z, pitch, yaw, roll]] knots.
const path = (u, list) => list[0][1].map((_, i) => knots(u, list.map(([at, values]) => [at, values[i]])))
// Holds a hand at a point of the world: the middle of its heel in x and z, its lowest corner in y.
const reachTo = (p, {chain, bend, s}, [x, y, z, pitch = 0, yaw = 0, roll = 0]) => place(p, chain, {bend, x: x - 4 * s, y, z: z + 3.3, pitch, yaw, roll})
const down = s => [4 * s, 0, -3.3, 0, 0, 0]
const bone = (p, name) => p.bones.find(b => b.name === name)
// Takes a bone out of its place on the body, by a share: its pivot goes to a point of the world, turned by a matrix.
// `round` widens the way there toward the side.
function carry(p, name, spot, turn, share, round = 0) {
 const {pivot, parent} = bone(p, name), {m, t} = frames(p.bones, p.pose)[parent], back = flip(m)
 const local = times(back, turn), at = minus(apply(back, minus(spot, t)), pivot)
 const angles = [Math.atan2(local[2][1], local[2][2]), Math.asin(-local[2][0]), Math.atan2(local[1][0], local[0][0])].map(v => v * 180 / Math.PI)
 p.pose[name] = {rotation: [-angles[0] * share, angles[1] * share, -angles[2] * share], position: at.map((v, i) => v * share + (i ? 0 : round * Math.sin(Math.PI * share)))}
}
const tail = (p, pitch, yaw, curl = pitch * .4) => {
 p.turn('tail_0', pitch, yaw)
 for (const i of [1, 2, 3]) p.turn('tail_' + i, curl, yaw * .6)
}
// Rears up on the haunches: the rump goes down to the floor and the belly shows. `squat` hops the hind feet under it.
function sit(p, k) {
 p.turn('heart', 66 * k)
 p.move('heart', 0, 1.7 * k + Math.sin(Math.PI * k), 2.4 * k)
 p.turn('chest', -8 * k)
 p.turn('neck', -20 * k)
 p.move('neck', 0, 1.2 * k, -1.8 * k)
 p.turn('head', -36 * k)
 tail(p, -74 * k, 0, 3 * k)
 p.land(k, /^(heart|hips)$/)
}
const squat = (p, k) => hind.forEach(({chain, bend}) => place(p, chain, {bend, z: -3 * k, y: .9 * Math.sin(Math.PI * k)}))
const reach = 6, limp = {limit: 30}
const motion = {
 step: .05,
 trail: {
  ear_left: {hz: 5, fade: .35, limit: 16, death: {limit: 30}}, ear_right: {hz: 5, fade: .35, limit: 16, death: {limit: 30}},
  tail_0: {hz: 3, fade: .6, limit: 6}, tail_1: {hz: 1.8, fade: .3, limit: 24, death: limp}, tail_2: {hz: 2, fade: .28, limit: 28, death: limp}, tail_3: {hz: 2.4, fade: .26, limit: 30, death: limp},
  board: {hz: 1.7, fade: .2, limit: [16, 16, 5], tally: {hz: 8, fade: 1, limit: 2}}
 },
 clips: [
  {key: 'idle', length: 4.5, loop: true}, {key: 'walk', length: .8, loop: true, travel: true, ...paced(.8, {reach, duty: .62})},
  {key: 'tally', length: 4, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  // Leans back once and washes its hands.
  const t = 4.5 * u, wash = hold(u, .5, .6, .8, .9), look = glance(u, .1, .15, .3, .38)
  sit(p, .5 * wash)
  p.move('heart', .3 * wave(u, .1), .16 * wave(u, 0, 2) - .16)
  p.turn('chest', .8 * wave(u, .05, 2), 2 * look)
  p.turn('neck', 1.4 * wave(u, .1, 2), 8 * look)
  p.turn('head', -2 * look - 4 * wash, 16 * look + 4 * wash * wave(u, 0, 4), -5 * look)
  p.turn('ear_left', 0, 16 * strike(u, .44, .025))
  p.turn('ear_right', 0, -16 * strike(u, .95, .025))
  tail(p, 1.5 * wave(u, .2, 2), 8 * wave(u, .1), 0)
  squat(p, .5 * wash)
  const rub = hold(u, .59, .63, .76, .8) * Math.sin(2 * Math.PI * 2.6 * t)
  for (const leg of [left, right]) {
   const {s} = leg, soap = [3 * s, 7.8, -9.6, 58, 32 * s, 0], way = [4 * s, 3.4, -8.6, 30, 8 * s, 0]
   reachTo(p, leg, path(u, [[.49, down(s)], [.54, way], [.6, soap], [.79, soap], [.86, way], [.91, down(s)]]).map((v, i) => v + (i === 1 || i === 2 ? .9 * s * rub : 0)))
  }
  blink(p, t, [.5, 1.9, 3.9, 4.1], .4 * wash)
 },
 walk(p, u) {
  // A shuffle: the wide rump swings over the standing leg and the nose stays low.
  const bob = Math.cos(4 * Math.PI * (u - .1)), sway = wave(u, -.02)
  p.move('heart', .5 * sway, .25 * bob - .2)
  p.turn('heart', .8 * wave(u, .1, 2), 0, -2.4 * sway)
  p.turn('hips', 0, 5 * wave(u, .2), -2.4 * sway)
  p.turn('chest', 1 * bob, -4 * wave(u, .2), 2 * sway)
  p.turn('neck', -5 - bob, 2 * wave(u, .2))
  p.turn('head', 3 - 1.4 * wave(u, .2, 2), 0, 2.4 * sway)
  tail(p, 4 + 2 * wave(u, .3, 2), -7 * wave(u, .3), -2)
  walk(p, u, waddling, {reach, duty: .62, lift: 2, peel: 18, curl: 10, toe: 6})
 },
 tally(p, u) {
  const up = hold(u, .03, .11, .9, .98), dip = strike(u, .03, .03) + .6 * strike(u, .985, .03), shock = hold(u, .47, .49, .53, .57), stare = hold(u, .53, .56, .6, .63)
  const ticks = [.27, .32, .37, .42, .655, .685, .715, .745, .79], tick = ticks.reduce((sum, at) => sum + strike(u, at, .017), 0)
  const count = knots(u, [[.24, 0], [.43, 1], [.6, 1], [.635, 0], [.76, 1], [.8, .4]])
  sit(p, up)
  p.move('heart', 0, -.8 * dip)
  squat(p, up)
  p.turn('chest', 6 * shock - 3 * stare, 0, 2 * wave(u, 0, 3) * up)
  p.turn('neck', 6 * shock - 6 * stare)
  p.move('neck', 0, .8 * shock, -1.6 * shock)
  p.turn('head', -14 * hold(u, .2, .25, .85, .9) - 5 * tick + 10 * shock - 3 * stare, 7 * up * (count - .5) + 24 * hold(u, .5, .515, .53, .55), 9 * hold(u, .8, .82, .85, .88))
  for (const s of sides) p.turn('ear_' + side(s), -4 * up - 14 * shock)
  const flank = [10.6, 9.4, -1.8, 40, 0, -20], out = [11, 7, -5.4, 40, 0, -10], held = [5, 8.6, -6.4, 58, 14, 0], ear = [-9.6, 19.4, -1, 86, 0, 0], round = [-7.8, 12.6, -5.6, 60, -8, 0]
  const write = [-4.8 + 2.4 * count, 10.8 - tick, -4.8 - .5 * tick, 44, -20, 0], low = s => [5.4 * s, 4, -7, 30, 0, 0]
  reachTo(p, left, path(u, [[.04, down(1)], [.07, low(1)], [.1, out], [.135, flank], [.15, flank], [.22, held], [.85, held], [.89, flank], [.9, flank], [.93, out], [.955, low(1)], [.985, down(1)]]))
  reachTo(p, right, path(u, [[.05, down(-1)], [.11, round], [.16, ear], [.18, ear], [.21, round], [.25, write], [.82, write], [.85, round], [.88, ear], [.9, ear], [.92, round], [.95, low(-1)], [.985, down(-1)]]))
  const at = frames(p.bones, p.pose), hand = ({chain}, offset) => plus(plus(apply(at[chain[2]].m, bone(p, chain[2]).pivot), at[chain[2]].t), offset)
  carry(p, 'board', hand(left, [-4.6, 5, -5.6]), times(matrix(-34), matrix(0, -80)), smooth((u - .15) / .06) * (1 - smooth((u - .85) / .04)), 7)
  carry(p, 'pencil', hand(right, [.6, 2.2, -2.2]), matrix(0, -26), smooth((u - .17) / .03) * (1 - smooth((u - .87) / .03)))
  blink(p, 4 * u, [.35, 1.35, 2.7, 3.3], -.3 * shock)
 },
 hit(p, u) {
  const k = flinch(p, u, waddling)
  for (const s of sides) p.turn('ear_' + side(s), -24 * k)
  tail(p, -16 * k, 0)
  p.turn('jaw', -16 * k)
 },
 death(p, u) {
  const {rest, shock} = topple(p, u, waddling, {to: 1, height: 9, solid: /^(?!ear|tail|board|pencil)/})
  for (const s of sides) p.turn('ear_' + side(s), -20 * shock - 10 * rest)
  p.turn('jaw', -12 * rest)
  tail(p, -8 * rest, -16 * rest)
 }
}

export default {
 id: 'tally_raccoon',
 story: 'A raccoon counts every parcel twice and the stamps three times. It washes its paws before it signs anything.',
 role: 'Creature', health: 14, collision: {width: .8, height: 1.3}, yaw: .68, pitch: .22,
 egg: ['#6e7789', '#15111b'], build, coats, motion
}
