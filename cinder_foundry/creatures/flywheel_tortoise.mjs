import {sides} from '../kit.mjs'
import {wave, smooth, drop, hold, bounce, recoil, ring, puffs, hit, death} from '../curves.mjs'
import {quadruped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {stove, trim} from '../finish.mjs'
import {ramps, metal, noise, pick, rim, molten} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, ivory, copper, lava} = ramps
const {sin, cos, sqrt, atan2, PI} = Math
const deg = PI / 180

// Shell plate: a steel frame around enamel that was poured in rings, with one bolt in the middle. A long plate
// carries several scutes side by side.
function scute(f) {
 const {y, W, H, side} = f
 if (side !== 1) return metal(iron, 3, f)
 const count = Math.max(1, Math.round(W / 8)), wide = W / count, x = f.x % wide
 const edge = rim({x, y, W: wide, H}), n = noise(f.x, y, f, 7), corner = Math.min(x, wide - 1 - x) + Math.min(y, H - 1 - y)
 if (corner === 1) return steel[4]
 if (edge === 0) return y === 0 ? pick(steel, n > .6 ? 3 : 2) : pick(iron, y === H - 1 ? 1 : 3)
 if (edge === 1) return pick(red, (y === 1 ? 3 : 2) + (n > .7 ? 1 : 0))
 if (x === Math.floor((wide - 1) / 2) && y === Math.floor((H - 1) / 2)) return steel[5]
 return pick(red, 4 + (n > .8 ? 1 : n < .25 ? -1 : 0))
}
// Leathery hide of small overlapping scales, two texels high.
function hide(f) {
 const {x, y, side} = f, row = Math.floor(y / 2), at = (x + row % 2 * 2) % 4
 if (side > 3) return metal(slate, 2, f)
 const n = noise(x, y, f, side + 3)
 return pick(slate, y % 2 === 0 ? at === 0 ? 1 : 3 + (n > .6 ? 1 : 0) : at === 0 ? 0 : 1 + (n > .7 ? 1 : 0))
}
// Neck hose: bright ribs over dark folds, across the long side.
function hose(f) {
 const {x, y, W, H, side} = f
 const along = side > 3 ? y : W > H ? x : y
 return along % 2 ? pick(iron, 1) : pick(slate, 2 + (noise(x, y, f, side) > .6 ? 1 : 0))
}
// Elephant foot: a slate pad with three ivory nails across the front.
function foot(f) {
 const {x, y, W, H, side} = f
 const nail = side === 1 && y === H - 1 && x % 2 === 0 || side === 1 && y === H - 2 && x % 2 === 0
 return nail ? pick(ivory, y === H - 1 ? 3 : 4) : side === 1 && y >= H - 2 ? iron[1] : metal(slate, 3, f)
}
// Amber eye that wraps around the corner of the skull, with a dark pupil on that corner. `s` names the side.
function iris(f, s) {
 const {x, y, W, side} = f, outer = side === 1 ? s > 0 ? x === W - 1 : x === 0 : side === 0 ? x === W - 1 : x === 0
 if (side > 2) return iron[1]
 return outer && y > 0 ? iron[0] : y === 0 ? lava[5] : lava[4]
}
// Horn beak with two nostrils.
function beak(f) {
 const {x, y, W, side} = f
 return side === 1 && y === 0 && Math.abs(x + .5 - W / 2) === 1 ? ivory[1] : metal(ivory, 3, f)
}
export const styles = {stove, trim, tortoiseScute: scute, tortoiseHide: hide, tortoiseHose: hose, tortoiseFoot: foot, tortoiseEye: iris, tortoiseBeak: beak}

// The flywheel turns on this axle [y, z]; its gear meshes with an equal one on the drive motor behind it.
const axle = [22.5, 1], mesh = 5.1

export function model(creature) {
 const {bone, box} = creature('flywheel_tortoise', {
  story: 'An old tortoise that dozed under the line shaft until a flywheel settled into its shell. It keeps the wheel turning for the night shift and pulls its head in when the bearings run hot.',
  role: 'Creature', health: 70, collision: {width: 1.5, height: 1.8}, yaw: .72, pitch: .2
 })
 // The shell is hollow at its four corners and behind the collar, so the legs and the neck can draw in.
 bone('heart', 0, 10, 1, null)
 box('slate', 0, 5.5, .5, 8, 3, 22)
 box('iron', 0, 10, 7.4, 9, 6, 12)
 for (const s of sides) {
  box('iron', s * 7.4, 10.4, .4, 5, 4, 9)
  box('iron', s * 5.4, 16, .7, 5, 3, 17)
 }
 // Rim: enamel with an ivory lip all around, open at the collar.
 for (const s of sides) {
  box('trim', s * 11.3, 10.4, .5, 2, 3, 18)
  box('trim', s * 9.9, 10.1, -10.9, 7, 3, 2, {yaw: -s * 45})
  box('trim', s * 9.9, 10.1, 11.9, 7, 3, 2, {yaw: -s * 135})
 }
 box('trim', 0, 10.4, 13.4, 16, 3, 2)
 box('trim', 0, 16.2, -12.2, 11, 3, 3)

 // Scutes lean on the dome like roof tiles: the middle ones lie over their neighbours.
 for (const s of sides) {
  for (const e of sides) {
   box('tortoiseScute', s * 9.2, 15, .5 + e * 6.6, 7, 8, 2, {pitch: 32, yaw: -s * 90})
   box('tortoiseScute', s * 7.8, 15.3, .5 + e * 9.9, 5, 8, 2, {pitch: 34, yaw: -s * (90 + e * 45)})
  }
  box('stove', s * 10, 15.3, .5, 7, 7, 2, {pitch: 32, yaw: -s * 90})
  box('tortoiseScute', s * 5.5, 18.6, .7, 16, 6, 2, {pitch: 63, yaw: -s * 90})
 }
 box('tortoiseScute', 0, 18.6, -9.8, 8, 6, 2, {pitch: 40})
 box('tortoiseScute', 0, 15.4, 12, 8, 8, 2, {pitch: 36, yaw: 180})

 // Bearings, the drive motor and its exhaust stand on the crown.
 for (const s of sides) box('plate', s * 3.9, 22, axle[1], 2, 5, 5)
 box('plate', 4.4, 21.5, axle[1] + mesh - .1, 3, 5, 4)

 for (let i = 0; i < 3; i++) {
  const at = [4.4 + i * .4, 25.4 + i * .4, axle[1] + mesh + 1 + i * .4]
  bone('steam_' + i, ...at)
  box('steam', ...at, 2, 2, 2)
 }

 bone('wheel', 0, axle[0], axle[1])
 for (let i = 0; i < 12; i++) {
  const a = i * 30 * deg
  box(i % 6 ? i % 2 ? 'steel' : 'plate' : 'stripes', 0, axle[0] + 8 * cos(a), axle[1] + 8 * sin(a), i % 2 ? 3 : 4, 2, 5, {pitch: i * 30})
 }
 for (let i = 0; i < 3; i++) box('red', 0, ...axle, 1, 15, 2, {pitch: 15 + i * 60})
 box('copper', 0, ...axle, 5, 5, 5)
 box('steel', .9, ...axle, 16, 2, 2)
 for (let i = 0; i < 3; i++) box('steel', 6.9 + i * .3, ...axle, 2, 6, 2, {pitch: 15 + i * 60})
 bone('gear', 6.9, axle[0], axle[1] + mesh)
 for (let i = 0; i < 3; i++) box('copper', 7.2 - i * .3, axle[0], axle[1] + mesh, 2, 6, 2, {pitch: 15 + i * 60})

 bone('neck_0', 0, 10.6, -8)
 beam(box, 'tortoiseHose', 0, [10.4, -7], [11.4, -15], 5, 5)
 bone('neck_1', 0, 11.6, -14, 'neck_0')
 beam(box, 'tortoiseHose', 0, [11, -12.5], [15, -19.5], 4, 4)
 bone('head', 0, 14.6, -18.5, 'neck_1')
 box('iron', 0, 16, -21, 6, 5, 6)
 box('guard', 0, 18.7, -20.6, 7, 1, 6)
 box('tortoiseBeak', 0, 15.1, -25, 5, 3, 3)
 box('ivory', 0, 13.4, -26.3, 3, 1, 1)
 for (const s of sides) box('steel', s * 2.7, 18.6, -24, 3, 1, 2, {roll: -s * 12})
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.25, 17.6, -23.4, 'head')
  box('tortoiseEye:' + s, s * 2.25, 17.6, -23.4, 2, 2, 2)
 }
 bone('jaw', 0, 13.6, -19, 'head')
 box('slate', 0, 13, -22, 5, 1, 6)

 for (const s of sides) for (const [end, z, bend] of [['front', -8, 1], ['rear', 9, -1]]) {
  const name = end + '_' + side(s)
  bone('leg_' + name, s * 7, 9, z)
  beam(box, 'guard', s * 7, [8.8, z], [5.6, z + 1 * bend], 5, 5)
  bone('shin_' + name, s * 7, 5.2, z + 1.2 * bend, 'leg_' + name)
  beam(box, 'tortoiseHide', s * 7, [6.6, z + 1.4 * bend], [1.6, z - .2 * bend], 4, 4)
  bone('foot_' + name, s * 7, 2, z, 'shin_' + name)
  box('tortoiseFoot', s * 7, 1.5, z - .4, 6, 3, 6)
 }
 bone('tail', 0, 9, 13)
 beam(box, 'tortoiseHide', 0, [8.6, 12.4], [6, 16.6], 3, 3)
 beam(box, 'slate', 0, [6.4, 16], [4, 18.4], 2, 2)
}

const legs = quadruped({beat: 'walk', knee: -1, hock: 1})
const gait = {reach: 6, duty: .7, lift: 1.7, peel: 9, curl: 5, toe: 5}
const long = {idle: 4.5, walk: 1.8, spin: 3.2, death: 2.6}
const steam = [0, 1, 2].map(i => 'steam_' + i)

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'spin', length: long.spin, gesture: true}, hit, death(long.death)
 ],
 // Turns the wheel forward and lets the drive gear answer the other way.
 drive(p, angle) {
  p.turn('wheel', -angle)
  p.turn('gear', angle)
 },
 // Draws the neck into the hollow behind the collar until only the beak looks out.
 tuck(p, k) {
  p.move('neck_0', 0, -1.3 * k, 7.6 * k * Math.abs(k))
  p.turn('neck_0', -7 * k)
  p.turn('neck_1', -23 * k)
  p.turn('head', 28 * k)
  p.move('head', 0, 0, 1.2 * k)
 },
 // Steam from the motor, only while the wheel is driven hard.
 vent(p, u, strength = 0, cycles = 4) {
  puffs(p, steam, u, {cycles, strength, travel: [3, 11, 5]})
 },
 // Lets the shell sink over the legs: each one stays a straight column on its spot and slides up into its hollow.
 fold(p, spot = () => ({})) {
  for (const leg of legs) {
   const {roll = 0, ...at} = spot(leg), a = Math.abs(roll) * deg
   place(p, leg.chain.slice(0, 1), {...at, roll, y: 2 - 2 * cos(a) - 3 * sin(a)})
   p.turn(leg.chain[2], 0, 0, -roll)
  }
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u, .1)
  const look = through(u, [[0, 0], [.12, 0], [.24, 1], [.44, 1], [.6, -.85], [.8, -.85], [.94, 0], [1, 0]])
  const reach = through(u, [[0, 0], [.08, 0], [.24, 1], [.78, 1], [.96, 0], [1, 0]])
  motion.drive(p, 360 * u)
  motion.vent(p, u)
  p.move('heart', .5 * sway, -.55 - .45 * wave(2 * u, .2))
  p.turn('heart', .7 * wave(2 * u, .3), 0, -1.3 * sway)
  p.move('neck_0', 0, 0, 1 - 1.6 * reach)
  p.turn('neck_0', -2 + 5 * reach + 1.2 * wave(2 * u, .35), 7 * look)
  p.turn('neck_1', -3 + 6 * reach + 1.2 * wave(2 * u, .45), 9 * look)
  p.turn('head', 5 - 9 * reach + 1.5 * wave(2 * u, .55), 15 * look, 5 * look)
  p.turn('jaw', -5 * hold(t, 2.05, 2.25, 2.35, 2.6) - 5 * hold(t, 2.55, 2.7, 2.8, 3.05))
  p.turn('tail', 2 * wave(2 * u, .4), 11 * wave(2 * u, .2))
  blink(p, t, [.4, 1.7, 3.3])
  stand(p, legs)
 },
 walk(p, u) {
  motion.drive(p, 360 * u)
  motion.vent(p, u)
  p.move('heart', .7 * wave(u, .1), -.35 + .3 * wave(2 * u, .1))
  p.turn('heart', 1.1 * wave(2 * u, .3), 2 * wave(u, .05), -2.4 * wave(u, .1))
  p.move('neck_0', 0, 0, .7 * wave(2 * u, .2))
  p.turn('neck_0', 1 + 2 * wave(2 * u, .35), -3 * wave(u, .1))
  p.turn('neck_1', 2 * wave(2 * u, .45), -3 * wave(u, .16))
  level(p, 'head', -1 + 2.5 * wave(2 * u, .6), 3 * wave(u, .3), -1.2 * wave(u, .2))
  p.turn('tail', 3 * wave(2 * u, .4), 12 * wave(u, .3))
  blink(p, u * long.walk, [.9])
  walk(p, u, legs, gait)
 },
 spin(p, u) {
  const t = u * long.spin
  // Head and legs draw in, the wheel runs up and coasts down, then the head looks out before the shell rises.
  const load = hold(t, 0, .2, .25, .45), sink = hold(t, .2, .55, 2.45, 2.95), tuck = hold(t, .15, .45, 2.1, 2.9)
  const speed = hold(t, .4, 1.2, 1.5, 2.6), peek = hold(t, 2.3, 2.5, 2.7, 3.1), jolt = bounce(t, .57, .1)
  const shake = lag => speed * wave(t * 5, lag)
  motion.drive(p, 1080 * through(u, [[0, 0], [.1, 0], [.9, 1], [1, 1]]))
  motion.vent(p, u, 1.7 * speed, 6)
  p.move('heart', .3 * shake(0), .5 * load - 3.1 * sink - .3 * jolt + .2 * speed * (1 + wave(t * 10)) / 2)
  p.turn('heart', 1.5 * load - 1.2 * speed + .5 * shake(.3), .8 * shake(.2), 1.3 * shake(.1))
  motion.tuck(p, tuck - .06 * load)
  p.turn('neck_1', 4 * load)
  p.turn('head', 3 * load + 2 * shake(.4), 13 * peek * wave(t, .05, 1.3), 5 * peek)
  p.turn('tail', -30 * tuck, 9 * shake(.5))
  lids(p, 1 - hold(t, .2, .4, 2.2, 2.4) - .9 * hold(t, 2.55, 2.65, 2.7, 2.8))
  motion.fold(p)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  motion.drive(p, -26 * k)
  motion.vent(p, u)
  p.move('heart', .4 * k, -1.2 * k, .9 * k)
  p.turn('heart', 4 * k, 0, 4 * k)
  motion.tuck(p, .62 * k)
  p.turn('head', 0, 6 * k, -6 * k)
  p.turn('tail', -14 * k, 20 * ring(t, 0, 4, 7))
  lids(p, 1 - .95 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // The wheel hitches to a stop in ever shorter steps. The front gives way, then the rear, and the neck comes down last.
  const steps = through(t, [[0, 0], [.35, 95], [.45, 100], [.8, 158], [.92, 160], [1.25, 194], [1.4, 192], [1.75, 212], [2, 207], [2.6, 207]])
  const stagger = hold(t, 0, .2, .35, .7), front = drop((t - .4) / .45), rear = drop((t - .75) / .4)
  const thud = bounce(t, 1.18, .12), nod = drop((t - .95) / .5), rest = smooth((t - 1.45) / .4)
  motion.drive(p, steps)
  motion.vent(p, u, .8 * hold(t, 1.1, 1.2, 1.5, 2.1), 5)
  p.move('heart', -.9 * stagger, -2.1 * front - 1.8 * rear)
  p.turn('heart', -10 * front + 10 * rear + 2 * thud, 0, 4 * stagger + 1.5 * thud)
  p.turn('neck_0', 6 * stagger + 10 * front - 28 * nod, 3 * nod)
  p.turn('neck_1', 4 * stagger + 4 * front - 34 * nod + 3 * bounce(t, 1.52, .1), 4 * nod)
  p.turn('head', -8 * stagger - 4 * front + 48 * nod, 7 * nod, 6 * rest)
  p.turn('jaw', -9 * front * (1 - nod) - 4 * rest)
  p.turn('tail', -8 * front - 21 * rear, 14 * rest)
  lids(p, 1 - .5 * stagger - smooth((t - 1.2) / .4) * (1 - .5 * stagger))
  const spread = ({s, end}) => {
   const k = end === 'front' ? smooth((t - .4) / .45) : smooth((t - .75) / .4)
   return {x: s * .4 * k, z: (end === 'front' ? -1 : 1) * k, roll: s * 3 * k}
  }
  p.land(Math.max(front, rear), /heart/)
  motion.fold(p, spread)
 }
}
