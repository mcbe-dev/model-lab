import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, hit, death} from '../curves.mjs'
import {place, paced} from '../gait.mjs'
import {lids, through} from '../poses.mjs'
import {trim, strap, joint} from '../finish.mjs'
import {ramps, metal, noise, pick, rim, stripe, molten} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, asin, atan2, hypot, abs, round, floor, min, max, PI} = Math
const {iron, slate, steel, red, ivory, copper, lava} = ramps

// Cast skin: dark iron with raised warts that catch the light on their upper left.
function toadSkin(f) {
 const {x, y, side} = f, column = floor(x / 5), row = floor(y / 4), at = seed => noise(column, row, f, seed + side, 1)
 const wx = x - 5 * column - floor(at(3) * 3.9), wy = y - 4 * row - floor(at(8) * 2.9)
 if (side !== 5 && at(5) > .5 && min(wx, wy) >= 0 && max(wx, wy) < 2) return [slate[4], slate[2], iron[0]][wx + wy]
 return metal(iron, 2, f)
}
// Dark socket ring on the front of each eye dome.
function toadDome(f) {
 const {x, y, W, side} = f
 if (side !== 1) return metal(slate, 2, f)
 return x > 0 && x < W - 1 && y < 3 ? iron[0] : metal(iron, 2, f)
}
// Amber iris with a dark pupil that looks ahead, low and close to the nose.
function toadEye(f, inner) {
 const {x, y, W, side} = f, near = inner > 0 ? x : W - 1 - x
 if (side === 1) return y && !near ? iron[0] : lava[y ? 4 : 5]
 if (side === 0 || side === 2) return (side ? x : W - 1 - x) ? iron[1] : lava[y ? 3 : 4]
 return iron[(x + y) % 2]
}
// Enamel hood with bolted corners and a pale lip over the eye.
function toadLid(f) {
 const {x, y, W, H, side} = f
 if (side === 1) return pick(ivory, 3 + (noise(x, y, f, 4, 1) > .6 ? 1 : 0))
 if (side === 4 && min(x, W - 1 - x) === 0 && min(y, H - 1 - y) === 0) return steel[4]
 return metal(red, side === 4 && rim(f) === 0 ? 4 : 3, f)
}
// Pleated throat skin that hangs in folds until the core behind it pushes through.
function toadSac(f) {
 const {x, y, W, H, side} = f
 if (side > 3) return metal(copper, 1, f)
 return pick(copper, (min(x, W - 1 - x) % 2 ? 1 : 2) + (y === 0 ? -1 : 0) + (noise(x, y, f, side) > .7 ? 1 : 0))
}
// Metal that sets in the mold: a bright middle under a cooling skin at the rim.
function toadMelt(f) {
 const {x, y, H, side} = f
 return molten(f, side === 4 ? (rim(f) ? 4.6 : 2.4) : 4.4 - 2.6 * y / H)
}
// Casting flask: a chipped iron frame with bolted corners around rammed molding sand, and ribbed walls.
const sand = ['3b2a2a', '513b36', '684e43', '7f6350', '977a5f']
function toadMold(f) {
 const {x, y, W, H, side} = f, n = noise(x, y, f, 7 + side, 1), edge = rim(f)
 if (side === 5) return metal(iron, 1, f)
 if (side === 4) {
  if (edge === 0) return n > .86 ? steel[4] : pick(slate, 3 + (x === 0 || y === H - 1 ? 1 : 0) - (n < .25 ? 1 : 0))
  if (edge === 1 && min(y, H - 1 - y) === 1 && min(x, W - 1 - x) === 1) return steel[4]
  return pick(sand, 2 + (noise(x, y, f, 21) > .64 ? 1 : 0) - (n < .2 ? 1 : 0) + (n > .93 ? 2 : 0))
 }
 if (y === 0) return n > .8 ? steel[4] : slate[n > .4 ? 4 : 3]
 if (W > 6 ? x % 4 === 1 : x === 0 || x === W - 1) return pick(slate, y === H - 1 ? 1 : 3)
 if (W > 6 ? x % 4 === 2 : y === H - 1) return iron[0]
 return pick(sand, 1 + (n > .7 ? 1 : 0) - (n < .2 ? 1 : 0))
}
// Joint flange along the parting line, bolted every third pixel and nicked by the pry bar.
function toadFlange(f) {
 const {x, y, W, H, side} = f, along = W > H ? x : y
 if (along % 3 === 1) return side === 4 ? steel[5] : steel[3]
 return noise(x, y, f, 3, 1) > .84 ? iron[1] : metal(steel, along % 3 === 2 ? 1 : 2, f)
}
const toadClamp = f => f.side === 5 ? iron[1] : stripe(f.x, f.y, f)
const toadBelly = f => f.y % 3 === 2 && f.side < 4 ? ivory[1] : metal(ivory, 2, f)
function toadNose(f) {
 const {x, y, W, side} = f
 return side === 1 && y === 1 && min(x, W - 1 - x) === 1 ? iron[0] : metal(slate, 2, f)
}
// Cast knee cap with the hinge pin on its outer face.
const toadKnee = f => f.side % 2 || f.side > 3 ? metal(slate, 3, f) : joint(f)
// Webbed foot: pale toes with a dark web between them.
function toadFoot(f) {
 const {x, y, H, side} = f
 if ((side === 4 && y > H - 5 || side === 1) && x % 2 === 1) return iron[y % 2 ? 1 : 2]
 return metal(slate, 3, f)
}

export const styles = {trim, strap, joint, toadSkin, toadDome, toadEye, toadLid, toadSac, toadMelt, toadMold, toadFlange, toadClamp, toadBelly, toadNose, toadKnee, toadFoot}

// A bar between two joints in space, `w` wide and `t` thick, with its long side rounded to whole pixels.
function limb(box, paint, [x, y, z], to, w, t, over = 0) {
 let d = [to[0] - x, to[1] - y, to[2] - z]
 const length = hypot(...d), size = round(length + over), k = size / 2 / length, at = [x + d[0] * k, y + d[1] * k, z + d[2] * k]
 const tall = abs(d[1]) > abs(d[2])
 if (d[tall ? 1 : 2] > 0) d = d.map(v => -v)
 if (tall) box(paint, ...at, w, size, t, {pitch: asin(-d[2] / length) * 180 / PI, roll: atan2(d[0], -d[1]) * 180 / PI})
 else box(paint, ...at, w, t, size, {pitch: asin(d[1] / length) * 180 / PI, yaw: atan2(-d[0], -d[2]) * 180 / PI})
}

// A tilted group of boxes: `at` turns a level spot [y, z] about a center, and `box` lays a box there with the same tilt.
function tilt(box, pitch, cy, cz) {
 const a = pitch * PI / 180, at = (y, z) => [cy + (y - cy) * cos(a) - (z - cz) * sin(a), cz + (y - cy) * sin(a) + (z - cz) * cos(a)]
 return {at, box: (paint, x, y, z, w, h, d) => box(paint, x, ...at(y, z), w, h, d, {pitch})}
}

export function model(creature) {
 const {bone, box} = creature('mold_toad', {
  story: 'A broad toad that sat in an ingot mold until it fit. The mold still rides on its back, and its throat glows when it calls across the casting floor.',
  role: 'Creature', health: 18, collision: {width: 1.1, height: 1}, yaw: .62, pitch: .3
 })
 // The trunk sits up at the front, and everything on the back shares its lean.
 const back = tilt(box, 18, 7, 3), tail = tilt(box, 32, 5.8, 9)
 bone('heart', 0, 7, 3, null)
 back.box('toadSkin', 0, 7.4, 2, 12, 8, 13)
 back.box('toadSkin', 0, 6.6, 2.5, 14, 5, 6)
 back.box('toadBelly', 0, 3.3, 1.6, 10, 1, 11)
 back.box('toadBelly', 0, 6.4, -4.8, 9, 5, 1)
 back.box('guard', 0, 11.9, -2.5, 10, 1, 3)
 for (const z of [-.6, 6.3]) back.box('strap', 0, 7.6, z, 13, 9, 1)

 // The casting that sets between the mold halves.
 back.box('toadMelt', 0, 12.4, 3.8, 6, 3, 8)
 back.box('toadMelt', 0, 14.2, 3.8, 3, 2, 7)

 // Each half of the mold hinges on its outer lower edge. One clamp belongs to either side.
 for (const s of sides) {
  bone('mold_' + side(s), s * 6, ...back.at(11.4, 3.8))
  back.box('toadMold', s * 3.2, 13.4, 3.8, 5, 5, 11)
  back.box('toadFlange', s * 1.6, 16.2, 3.8, 1, 1, 10)
  back.box('guard', s * 6, 13.6, 3.8, 1, 3, 7)
  back.box('toadClamp', s * .5, 17, 3.8 - s * 2.6, 7, 1, 2)
  back.box('copper', s * 3, 17.2, 3.8 - s * 2.6, 1, 2, 1)
 }

 bone('rump', 0, 7, 8)
 tail.box('toadSkin', 0, 5.8, 9, 10, 7, 6)
 tail.box('guard', 0, 6.2, 12.2, 8, 5, 1)
 tail.box('joint', 0, 6.4, 12.9, 2, 2, 1)

 bone('head', 0, 9, -3.5)
 box('toadSkin', 0, 10.6, -7.4, 13, 5, 8)
 box('trim', 0, 8.8, -7.9, 14, 3, 8)
 box('toadNose', 0, 11.2, -11.8, 6, 3, 1)
 box('guard', 0, 13.4, -7, 6, 1, 6)
 for (const s of sides) box('copper', s * 5.6, 13, -3.4, 3, 2, 4)
 for (const s of sides) {
  bone('dome_' + side(s), s * 5.2, 13, -8, 'head')
  box('toadDome', s * 5.2, 14, -8, 4, 4, 5)
  bone('eye_' + side(s), s * 5.2, 14.3, -10, 'dome_' + side(s))
  box('toadEye', s * 5.2, 14.3, -9.9, 2, 2, 2)
  bone('lid_' + side(s), s * 5.2, 14, -8, 'dome_' + side(s))
  box('toadLid', s * 5.3, 15.9, -8.6, 5, 1, 5)
 }
 bone('jaw', 0, 7.6, -4, 'head')
 box('slate', 0, 6.3, -7.6, 13, 2, 7)
 bone('throat', 0, 5.8, -7, 'jaw')
 box('toadSac', 0, 4.6, -7.4, 8, 3, 6)
 box('toadSac', 0, 4.4, -7.4, 10, 2, 4)
 bone('glow', 0, 4.6, -7.4, 'throat')
 box('lava', 0, 4.4, -7.4, 6, 1, 5)

 for (const s of sides) {
  // Front leg: the elbow stands out and back, and the hand turns in.
  const shoulder = [s * 5.6, 9, -3.6], elbow = [s * 8.3, 5.7, -2], wrist = [s * 7, 1.2, -5.6]
  bone('leg_front_' + side(s), ...shoulder)
  limb(box, 'guard', shoulder, elbow, 3, 4)
  bone('shin_front_' + side(s), ...elbow, 'leg_front_' + side(s))
  box('joint', s * 8.6, ...elbow.slice(1), 4, 3, 3)
  limb(box, 'iron', elbow, wrist, 3, 3, -1)
  bone('foot_front_' + side(s), ...wrist, 'shin_front_' + side(s))
  box('toadFoot', s * 6.6, .5, -7, 5, 1, 5, {yaw: s * 20})

  // Rear leg: folded like a Z beside the flank, thigh over shin over the long foot.
  const hip = [s * 5.6, 6.2, 8.7], knee = [s * 9.4, 8.2, 2.4], ankle = [s * 9.4, 2, 9.4]
  bone('leg_rear_' + side(s), ...hip, 'rump')
  limb(box, 'guard', hip, knee, 4, 5, -1)
  bone('shin_rear_' + side(s), ...knee, 'leg_rear_' + side(s))
  box('toadKnee', s * 9.5, ...knee.slice(1), 4, 4, 4)
  limb(box, 'iron', knee, ankle, 3, 3)
  bone('foot_rear_' + side(s), ...ankle, 'shin_rear_' + side(s))
  box('joint', s * 9.4, 2, 9.4, 4, 3, 3)
  box('toadFoot', s * 9.6, .5, 5.6, 5, 1, 9, {yaw: -s * 8})
 }
}

const legs = sides.flatMap(s => [
 {s, end: 'front', chain: ['leg', 'shin', 'foot'].map(part => part + '_front_' + side(s)), bend: -1},
 {s, end: 'rear', chain: ['leg', 'shin', 'foot'].map(part => part + '_rear_' + side(s)), bend: 1}
])
// Places every foot. `spot` answers with the way of one leg from its rest spot.
const feet = (p, spot = () => ({})) => legs.forEach(({s, end, chain, bend}) => place(p, chain, {bend, ...spot(s, end)}))
const long = {idle: 4, hop: 1.6, croak: 3, death: 2.4}

// A smooth curve through [time, value] points that closes over the loop. `gain` is what one cycle adds.
function glide(u, points, gain = 0) {
 const at = i => {
  const turns = floor(i / points.length), [t, v] = points[i - turns * points.length]
  return [t + turns, v + turns * gain]
 }
 const i = points.findLastIndex(([t]) => t <= u), [a, b, c, d] = [-1, 0, 1, 2].map(k => at(i + k)), span = c[0] - b[0]
 const speed = ([t0, v0], [t1, v1], [t2, v2]) => ((v1 - v0) / (t1 - t0) * (t2 - t1) + (v2 - v1) / (t2 - t1) * (t1 - t0)) / (t2 - t0)
 const t = (u - b[0]) / span, m = speed(a, b, c) * span, n = speed(b, c, d) * span
 return b[1] + t * (m + t * (3 * (c[1] - b[1]) - 2 * m - n + t * (2 * (b[1] - c[1]) + m + n)))
}
// One leap covers `leap` units while the game moves the toad at an even speed. The trunk waits over its feet,
// shoots ahead and waits again, so `advance` gives the share of the leap that it has done.
const leap = 30
const advance = u => glide(u, [[0, 0], [.12, -.012], [.21, 0], [.31, .15], [.42, .42], [.68, .86], [.8, .985], [.9, 1]], 1)
// A foot holds the floor from `land` to `lift`. In between it follows `path`: [time, way behind its rest spot under
// the trunk, height, pitch].
function spring(u, {lift, land, path}) {
 const under = t => leap * (advance(t) - (t < (lift + land) / 2 ? 0 : 1))
 if (u <= lift || u >= land) return {z: under(u), y: 0}
 const ends = [lift - .04, lift], more = [land, land + .04]
 const way = (i, still) => glide(u, [...ends.map(t => [t, still ?? under(t)]), ...path.map(point => [point[0], point[i]]), ...more.map(t => [t, still ?? under(t)])])
 return {z: way(1), y: max(0, way(2, 0))}
}
const jump = {
 front: {lift: .28, land: .68, path: [[.35, 5.6, 3.4], [.43, 6, 9.4], [.52, 2, 13], [.61, -4.4, 8.6]], pitch: [[0, 0], [.2, 0], [.28, -16], [.36, -50], [.44, -56], [.53, -28], [.61, 6], [.67, 9], [.73, 0], [.9, 0]]},
 rear: {lift: .42, land: .82, path: [[.48, 25, 2.4], [.55, 31, 9], [.62, 23, 7.4], [.69, 10.4, 2], [.76, 2.6, .6]], pitch: [[0, 0], [.27, 0], [.35, -14], [.42, -50], [.48, -100], [.54, -136], [.61, -92], [.69, -24], [.76, -3], [.82, 0], [.92, 0]]}
}

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'hop', length: long.hop, loop: true, travel: true, extra: paced(long.hop, {reach: leap, duty: 1})},
  {key: 'croak', length: long.croak, gesture: true}, hit, death(long.death)
 ],
 // Shut eyes sink into the head, as a toad does it, and the enamel hood comes down over them.
 peer(p, open) {
  lids(p, open)
  for (const s of sides) {
   p.move('dome_' + side(s), 0, -1.1 * (1 - open))
   p.turn('lid_' + side(s), -9 * (1 - open))
   p.move('lid_' + side(s), 0, -.5 * (1 - open))
  }
 },
 // The throat sac fills downward and forward until the melt shows between its pleats.
 sac(p, full, flutter = 0) {
  p.grow('throat', 1 + .26 * full + .03 * flutter, 1 + 1.15 * full + .3 * flutter, 1 + .5 * full + .1 * flutter)
  p.move('throat', 0, -.2 * full, -1.3 * full - .2 * flutter)
  p.grow('glow', 1 + .12 * full, 1 + .2 * full, 1 + .25 * full)
 },
 mold(p, left, right = left) {
  p.turn('mold_left', 0, 0, -left)
  p.turn('mold_right', 0, 0, right)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u, .1), breathe = breath(2 * u)
  const look = through(u, [[0, 0], [.14, 0], [.21, 1], [.4, 1], [.5, -.9], [.72, -.9], [.8, 0], [1, 0]])
  const shut = max(...[.55, 1.9, 2.15, 3.35].map(at => hold(t, at - .1, at, at + .05, at + .25)))
  const pump = max(hold(t, .1, .4, 1.1, 1.5), hold(t, 2.3, 2.6, 3.4, 3.8))
  p.move('heart', .5 * sway, .1 - .45 * breathe, .2 * wave(u, .3))
  p.turn('heart', 1.2 * wave(2 * u, .1), 2 * look, -1.2 * sway)
  p.turn('rump', -1.5 * wave(2 * u, .25), -1.8 * look, sway)
  p.turn('head', 2 * wave(2 * u, .35) + 2.5 * abs(look), 12 * look, -4 * look)
  p.turn('jaw', -1.2 * pump * breath(8 * u))
  motion.mold(p, .5 + 1.4 * breath(2 * u - .15))
  motion.sac(p, 0, .15 * breathe + pump * breath(8 * u))
  motion.peer(p, 1 - shut)
  // The left hand steps aside for a better grip and later steps back. The right one only drums its toes.
  const aside = smooth((t - 1.25) / .25) - smooth((t - 3) / .25)
  const raise = hold(t, 1.2, 1.35, 1.4, 1.55) + hold(t, 2.95, 3.1, 3.15, 3.3), drum = hold(t, 2.2, 2.3, 2.32, 2.42) + hold(t, 2.45, 2.55, 2.57, 2.67)
  feet(p, (s, end) => end === 'rear' ? {} : s > 0 ? {x: aside, z: -.8 * aside, y: 1.1 * raise, yaw: -8 * aside, pitch: -10 * raise} : {pitch: 11 * drum})
 },
 hop(p, u) {
  const t = u * long.hop, pitch = glide(u, [[0, 0], [.13, -7], [.2, -7], [.31, 12], [.42, 19], [.54, 7], [.68, -12], [.78, -6], [.88, 2]])
  const land = ring(t, .7 * long.hop, 3.2, 6)
  p.move('heart', 0, glide(u, [[0, -.6], [.13, -1.7], [.2, -1.7], [.31, 3], [.42, 9.4], [.53, 12.6], [.68, 3.9], [.77, 0], [.86, -1]]), leap * (u - advance(u)) - .5)
  p.turn('heart', pitch)
  p.turn('rump', glide(u, [[0, 0], [.2, 3], [.42, -12], [.56, -8], [.7, 6], [.84, 3]]))
  p.turn('head', glide(u, [[0, 0], [.2, 5], [.32, -6], [.44, -12], [.56, -4], [.7, 10], [.82, -5], [.9, -2]]))
  motion.mold(p, .5 + max(0, 7 * land) * (1 - smooth((u - .84) / .14)))
  motion.sac(p, glide(u, [[0, .05], [.2, .16], [.42, 0], [.6, .04], [.76, .2], [.88, .02]]))
  motion.peer(p, 1 - max(.7 * hold(u, .32, .4, .46, .56), hold(u, .64, .7, .76, .86)))
  feet(p, (s, end) => {
   const {z, y} = spring(u, jump[end])
   return {z: z + leap * (u - advance(u)) - .5, y, pitch: glide(u, jump[end].pitch)}
  })
 },
 croak(p, u) {
  const t = u * long.croak, beats = [1.05, 1.5, 1.95]
  // A deep breath, three calls that shake the whole casting, and a long sigh.
  const gulp = hold(t, 0, .35, .45, .75), full = hold(t, .45, .95, 2.3, 2.75), ajar = hold(t, .6, .95, 2.35, 2.6)
  const call = lag => max(...beats.map(at => hold(t, at + lag, at + lag + .1, at + lag + .15, at + lag + .35)))
  const now = call(0), late = call(.07), clap = ring(t, 2.55, 4, 7), sigh = hold(t, 2.4, 2.6, 2.65, 2.95)
  p.move('heart', 0, -1.3 * gulp + .3 * full - .4 * late - .4 * sigh, .8 * gulp + .5 * full - .9 * now)
  p.turn('heart', -4 * gulp + 5 * full + 1.5 * now - 1.5 * sigh, 0, 1.2 * late * wave(4 * t))
  p.turn('rump', 3 * gulp - 4 * full - 2 * late)
  p.turn('head', -6 * gulp + 5 * full + 6 * now - 5 * sigh)
  p.turn('jaw', -3 * full - 7 * now)
  motion.sac(p, max(0, full - .3 * now), -.5 * now * full + .7 * sigh * breath(8 * t))
  motion.mold(p, 9 * ajar + 3 * late * ajar + 2.5 * max(0, clap))
  motion.peer(p, 1 - max(.75 * gulp, .45 * now, hold(t, 2.4, 2.5, 2.6, 2.85)))
  feet(p, (s, end) => end === 'front' ? {pitch: 7 * now} : {})
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u), rattle = k * ring(t, 0, 5, 3)
  p.move('heart', .3 * k, -.4 * k, 1.3 * k)
  p.turn('heart', 6 * k, 0, 1.5 * k)
  p.turn('rump', -5 * k)
  p.turn('head', 7 * k, 9 * k, 7 * k)
  p.turn('jaw', -9 * k)
  motion.sac(p, .5 * k, .8 * rattle)
  motion.mold(p, 4.5 * k + 3 * rattle, 3 * k - 3 * rattle)
  motion.peer(p, 1 - k)
  feet(p)
 },
 death(p, u) {
  const t = u * long.death
  // The knees give way, the belly slaps down, the legs slide out from under it and the last air leaves the sac.
  const gasp = hold(t, 0, .25, .35, .7), sink = drop((t - .3) / .45), slide = smooth((t - .5) / .6), kick = smooth((t - .62) / .7)
  const slap = t > .7 ? bounce(t, .86, .16) : 0, nod = drop((t - .75) / .35), limp = smooth((t - 1) / .8), rest = smooth((t - 1.3) / .6)
  p.move('heart', 0, 1.1 * gasp, .8 * gasp)
  p.turn('heart', 7 * gasp - 15 * sink + 2.5 * slap, 0, 3 * gasp + 1.5 * rest)
  p.turn('rump', -5 * gasp - 11 * sink)
  p.turn('head', 8 * gasp + 13 * sink + 5 * slap - 4 * nod, 0, -5 * gasp + 3 * rest)
  p.turn('jaw', -9 * gasp - 3 * rest)
  motion.sac(p, .85 * gasp, .5 * (1 - limp) * sink * breath(6 * t))
  p.grow('throat', 1 + .22 * gasp + .16 * limp, 1 + 1.1 * gasp - .68 * max(sink, limp), 1 + .4 * gasp + .1 * limp)
  p.move('throat', 0, .2 * sink)
  motion.mold(p, 9 * slap + 7 * rest, 9 * slap + 11 * rest)
  motion.peer(p, 1 - .4 * gasp - smooth((t - 1.05) / .55) * (1 - .4 * gasp))
  const sprawl = () => feet(p, (s, end) => end === 'front'
   ? {x: s * 3.4 * slide, z: -4.5 * slide, yaw: -s * 34 * slide}
   : {x: s * 6.5 * kick, z: 3 * kick, yaw: -s * 46 * kick})
  p.land(sink, /heart|rump|jaw|throat/)
  sprawl()
 }
}
