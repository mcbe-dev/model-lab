import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, hit, death} from '../curves.mjs'
import {quadruped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {stove, trim, joint} from '../finish.mjs'
import {ramps, metal, noise, pick, rim, molten} from '../brushes.mjs'
import {vertices, bounds} from '../rig.mjs'
import {side} from '../../_build/sides.mjs'

const {floor, abs, max, min, hypot, atan2, PI} = Math
const {iron, slate, steel, red, ivory, copper, lava} = ramps

// Reticulated coat: riveted enamel patches with ivory seams between them.
function giraffeCoat(f) {
 const {x, y, side: face} = f, near = []
 for (let i = -1; i < 5; i++) for (let j = -1; j < 6; j++) {
  const at = n => (Math.sin(i * 127.1 + j * 311.7 + n * 74.7 + face % 2 * 19 + f.W) * 43758.5453 % 1 + 1) % 1
  const cx = i * 5 + (j % 2 ? 2.4 : 0) + 1.2 + 2 * at(1), cy = j * 4.4 + 1 + 1.8 * at(2)
  near.push([hypot(x + .5 - cx, y + .5 - cy), cx, cy])
 }
 const [[a, cx, cy], [b]] = near.sort((p, q) => p[0] - q[0])
 if (b - a < 1.05) return pick(ivory, 3 + (noise(x, y, f, face) > .7 ? 1 : 0) - (y === f.H - 1 ? 1 : 0))
 if (floor(cx) === x && floor(cy) === y) return steel[4]
 return metal(red, 3, f)
}
// Lattice boom: ivory rails with laced steel bars over a dark core on the broad faces.
function giraffeTruss(f) {
 const {x, y, W, H, side: face} = f
 if (face !== 1 && face !== 3 || W < 4 || x === 0 || x === W - 1) return metal(ivory, 3, f)
 const bay = W - 2, at = y % (2 * bay - 2), bar = at < bay ? at : 2 * bay - 2 - at
 return x - 1 === bar ? steel[4 - y % 2] : iron[noise(x, y, f) > .6 ? 1 : 0]
}
const giraffeRope = f => f.side > 3 ? steel[1] : steel[(f.y + f.side) % 3 ? 4 : 2]
// Cable wound side by side around the winch drum.
function giraffeCoil(f) {
 const {x, y, side: face} = f
 if (face === 0 || face === 2) return metal(iron, 2, f)
 return x % 2 ? copper[noise(x, y, f) > .6 ? 1 : 0] : pick(copper, 3 + (noise(x, y, f, face) > .6 ? 1 : 0) - (y ? 0 : -1))
}
// Horn with a warm lamp in its crown.
function giraffeHorn(f) {
 const {x, y, side: face} = f
 if (face === 4) return lava[5]
 if (face === 5 || y > 2) return metal(red, 2, f)
 return y === 2 ? iron[x % 2 + 1] : lava[y ? 4 : 5]
}
// Gentle eye: a dark lash over one warm row.
function giraffeEye(f) {
 const {x, y, side: face} = f
 if (y === 0 || face > 2) return iron[1]
 return face === 1 ? lava[4] : lava[x === (face ? 1 : 0) ? 3 : 4]
}
function giraffeNose(f) {
 const {x, y, W, side: face} = f
 if (face === 1 && y === 1 && (x === 0 || x === W - 1)) return iron[0]
 return metal(slate, 3, f)
}
// Split hoof under a steel coronet.
function giraffeHoof(f) {
 const {x, y, W, side: face} = f
 if (face < 4 && y === 0) return pick(steel, 3 + (x + face) % 2)
 if (face === 1 && x === floor(W / 2)) return iron[0]
 return metal(iron, 3, f)
}
function giraffeEar(f) {
 const {x, y, side: face} = f
 return face === 1 && y > 0 && x > 0 && x < f.W - 1 ? pick(ivory, 2 + (x + y) % 2) : metal(red, 3, f)
}
export const styles = {stove, trim, joint, giraffeCoat, giraffeTruss, giraffeRope, giraffeCoil, giraffeHorn, giraffeEye, giraffeNose, giraffeHoof, giraffeEar}

// Joints of the boom as [y, z], from the shoulders to the head.
const boom = [[34, -8], [41.4, -11.6], [48.4, -14], [54.6, -15]]
const rope = {y: 51, z: -19.4, piece: 8, spare: 4}

// Each spare length rests a little beside the others.
const tuck = i => [[.3, .3], [-.3, .6], [.6, .9], [-.6, 1.2]][i - 1]

export function model(creature) {
 const {bone, box} = creature('hoist_giraffe', {
  story: 'The foundry crane grew legs and wandered off the gantry. A winch turns between its shoulders, and it lowers the hook from its chin for anyone who needs a crucible lifted.',
  role: 'Creature', health: 44, collision: {width: 1.2, height: 3.7}, yaw: .62, pitch: .14
 })
 // Deep chest, sloping back. The firebox sits between the front legs.
 bone('heart', 0, 29, -4, null)
 box('iron', 0, 29.6, -5, 7, 12, 10)
 box('stove', 0, 28.8, -10.5, 5, 7, 1)
 for (const s of sides) box('giraffeCoat', s * 3.9, 30, .4, 1, 9, 9)
 box('trim', 0, 36.2, -3, 8, 2, 9, {pitch: 8})
 for (const s of sides) box('plate', s * 3.4, 38.6, -.8, 1, 5, 3)

 bone('hips', 0, 29, 4)
 box('slate', 0, 29.2, 3, 6, 8, 6)
 box('iron', 0, 28, 9, 7, 8, 8)
 box('guard', 0, 33, 7.6, 8, 2, 12, {pitch: 17})

 bone('tail_0', 0, 31, 13.4, 'hips')
 beam(box, 'steel', 0, [31, 13], [23, 15.6], 1, 1)
 bone('tail_1', 0, 23, 15.6, 'tail_0')
 box('stripes', 0, 20.6, 15.8, 2, 5, 2)

 // The winch turns between the shoulders. Its crank stands out on the left.
 bone('drum', 0, 40, -.8)
 for (const pitch of [0, 45]) box('giraffeCoil', 0, 40, -.8, 5, 5, 5, {pitch})
 box('steel', 4.4, 41.4, -.8, 1, 4, 1)
 box('copper', 5.9, 42.8, -.8, 2, 1, 1)

 // Lattice boom in three sections. Each one bends at a red collar.
 boom.slice(0, 3).forEach(([y, z], i) => {
  const [ty, tz] = boom[i + 1], length = hypot(ty - y, tz - z), u = (ty - y) / length, v = (tz - z) / length
  const wide = [5, 5, 4][i], deep = [7, 6, 5][i], lean = atan2(v, u) * 180 / PI
  const put = (paint, along, out, w, h, d, tilt = 0) => box(paint, 0, y + u * along - v * out, z + v * along + u * out, w, h, d, {pitch: lean + tilt})
  bone('neck_' + i, 0, y, z, i ? 'neck_' + (i - 1) : 'heart')
  for (const e of sides) put('giraffeTruss', length / 2, e * (deep - 1) / 2, wide, Math.round(length) + 1, 1)
  const gap = deep - 2, bay = length / 2
  for (const e of sides) put('steel', bay + e * bay / 2, 0, 1, Math.round(hypot(gap, bay)), 1, e * atan2(gap, bay) * 180 / PI)
  put('guard', length - [.2, .2, 1.8][i], 0, 6, 2, deep + 1)
 })

 bone('head', 0, 54.6, -15, 'neck_2')
 box('ivory', 0, 57, -16.9, 5, 5, 7)
 box('ivory', 0, 55.8, -22.4, 4, 3, 6, {pitch: -8})
 box('giraffeNose', 0, 55.2, -25.6, 4, 3, 2)
 box('guard', 0, 59.8, -17.8, 6, 1, 6, {pitch: -5})
 box('red', 0, 57.6, -21.6, 2, 1, 5, {pitch: -8})
 for (const s of sides) box('steel', s * 2.3, 52.7, -18.7, 1, 4, 2)
 for (const s of sides) box('giraffeHorn', s * 1.7, 62, -16, 2, 5, 2, {pitch: 10, roll: -s * 8})
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.7, 57.6, -19.1, 'head')
  box('giraffeEye', s * 2.7, 57.6, -19.1, 1, 2, 2)
 }
 bone('jaw', 0, 54.4, -20, 'head')
 box('slate', 0, 53.6, -22.8, 3, 1, 5)
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.6, 58.4, -15.4, 'head')
  box('giraffeEar', s * 5, 58.8, -15.4, 4, 2, 1, {roll: s * 10})
 }
 bone('sheave', 0, 51.15, -18.7, 'head')
 box('copper', 0, 51.15, -18.7, 3, 3, 3)

 // The cable hangs from the chin. Spare lengths wait inside the skull and slide out one after another.
 bone('cable', 0, rope.y, rope.z, 'head')
 for (let i = 1; i <= rope.spare; i++) {
  const [x, z] = tuck(i)
  bone('rope_' + i, 0, rope.y, rope.z, 'cable')
  box('giraffeRope', x, rope.y + rope.piece / 2 - .3 * i, rope.z + z, 1, rope.piece, 1)
 }
 bone('line', 0, rope.y, rope.z, 'cable')
 box('giraffeRope', 0, rope.y - 2.5, rope.z, 1, 7, 1)
 bone('hook', 0, rope.y - 6, rope.z, 'line')
 box('guard', 0, rope.y - 7.4, rope.z, 3, 3, 3)
 box('steel', 0, rope.y - 10, rope.z, 1, 3, 1)
 box('steel', 1, rope.y - 12, rope.z, 3, 1, 1)
 box('steel', 2, rope.y - 10.8, rope.z, 1, 2, 1)

 // Long legs with a shoulder or haunch in the coat pattern, a pinned knee and a split hoof.
 for (const s of sides) {
  bone('leg_front_' + side(s), s * 5, 29, -6)
  beam(box, 'giraffeCoat', s * 5, [33.6, -7.4], [22.6, -5.8], 3, 5)
  beam(box, 'ivory', s * 5, [23.6, -6], [15, -6.2], 2, 3)
  bone('shin_front_' + side(s), s * 5, 15, -6.2, 'leg_front_' + side(s))
  box('joint', s * 5, 15, -6.4, 3, 3, 4)
  beam(box, 'ivory', s * 5, [14, -6], [2, -5.6], 2, 2)
  bone('foot_front_' + side(s), s * 5, 3, -5.6, 'shin_front_' + side(s))
  box('giraffeHoof', s * 5, 1.5, -6, 3, 3, 4)

  bone('leg_rear_' + side(s), s * 5, 28.4, 9, 'hips')
  beam(box, 'giraffeCoat', s * 5, [32, 10], [21.6, 7.2], 3, 7)
  beam(box, 'ivory', s * 5, [23, 7.4], [14.4, 12.6], 2, 3)
  bone('shin_rear_' + side(s), s * 5, 14.4, 12.6, 'leg_rear_' + side(s))
  box('joint', s * 5, 14.4, 12.8, 3, 3, 3)
  beam(box, 'ivory', s * 5, [14, 12.6], [2, 11.4], 2, 2)
  bone('foot_rear_' + side(s), s * 5, 3, 11.5, 'shin_rear_' + side(s))
  box('giraffeHoof', s * 5, 1.5, 11, 3, 3, 4)
 }
}

const legs = quadruped({beat: 'amble', knee: 1, hock: -1})
const gait = {reach: 14, duty: .62, lift: 4, peel: 24, curl: 24, toe: 8}
const long = {idle: 4.4, walk: 1.3, lower: 3.2, death: 2.6}
const lowest = (p, pattern) => bounds(vertices(p.bones, p.pose, bone => pattern.test(bone.name))).low[1]

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'lower', length: long.lower, gesture: true}, hit, death(long.death)
 ],
 // Pays out `far` units of cable below the chin and turns the winch and the pulley with it. The cable hangs plumb,
 // whatever the head does. Spare lengths follow the skull until the cable pulls them out.
 cable(p, far, pitch = 0, roll = 0, yaw = 0) {
  for (const name of ['line', 'rope_1', 'rope_2', 'rope_3', 'rope_4']) delete p.pose[name]
  level(p, 'cable', pitch, yaw, roll)
  const [a, b, c] = p.pose.cable.rotation
  p.move('line', 0, -far)
  p.turn('drum', far * 14)
  p.turn('sheave', far * 14)
  for (let i = 1; i <= rope.spare; i++) {
   const out = max(0, far - 1 - 7 * (i - 1)), inside = 1 - smooth(out / 6), [x, z] = tuck(i)
   p.move('rope_' + i, -x * (1 - inside), -out, -z * (1 - inside))
   p.turn('rope_' + i, a * inside, -b * inside, c * inside)
  }
 },
 // Bends the boom section by section, each one a little later than the one below it.
 boom(p, bend) {
  for (let i = 0; i < 3; i++) p.turn('neck_' + i, ...bend(i))
 },
 ears(p, swing, spread = 0) {
  for (const s of sides) p.turn('ear_' + side(s), 0, s * swing, s * spread)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u, .05)
  const look = through(u, [[0, 0], [.08, 0], [.2, 1], [.42, 1], [.58, -.9], [.8, -.9], [.94, 0], [1, 0]])
  const chew = hold(u, .2, .26, .4, .46) + hold(u, .58, .64, .76, .82)
  const flick = at => hold(t, at, at + .1, at + .1, at + .25) + .7 * hold(t, at + .25, at + .35, at + .35, at + .5)
  p.move('heart', .5 * sway, -.12 - .24 * breath(2 * u))
  p.turn('heart', .5 * wave(2 * u, .1), 0, -1 * sway)
  p.turn('hips', 0, -1.5 * sway, 1.2 * sway)
  motion.boom(p, i => [1.5 * wave(2 * u, .12 + .07 * i) - 1, 5 * look, 1.7 * wave(u, .12 + .08 * i)])
  p.turn('head', 2 * wave(2 * u, .36) - 3 * abs(look) + 2, 13 * look, 5 * look)
  p.turn('jaw', -5 * chew * breath(9 * u), 7 * chew * wave(9 * u, .2))
  p.turn('ear_left', 0, 5 * wave(u, .3) + 26 * flick(1.15), 3 * wave(2 * u, .4) + 16 * flick(1.15))
  p.turn('ear_right', 0, -5 * wave(u, .45) - 26 * flick(3.05), -3 * wave(2 * u, .3) - 16 * flick(3.05))
  p.turn('tail_0', 2 * wave(2 * u, .3), 0, 9 * wave(2 * u))
  p.turn('tail_1', 3 * wave(2 * u, .45), 0, 14 * wave(2 * u, .16))
  motion.cable(p, 2.4 * hold(t, 2.2, 2.5, 3.3, 3.9), 3.5 * wave(3 * u, .1) + 1.5 * wave(2 * u, .5), 4 * wave(3 * u, .3) - 3 * wave(u, .2))
  p.turn('hook', 2 * wave(3 * u, .25), 0, 4 * wave(3 * u, .45))
  blink(p, t, [.6, 1.9, 3.6])
  stand(p, legs)
 },
 walk(p, u) {
  p.move('heart', .4 * wave(u, .02), -1.1 + .55 * wave(2 * u, -.3))
  p.turn('heart', 1.2 * wave(2 * u, .1), 2 * wave(u, .1), 1.8 * wave(u))
  p.turn('hips', -1.2 * wave(2 * u, .2), -4 * wave(u, .1), -2 * wave(u))
  // The boom swings against the stride twice per cycle and leans over the standing side.
  motion.boom(p, i => [-2 + 3 * wave(2 * u, .3 + .07 * i), -1 * wave(u, .1), -1.4 * wave(u, .06 * i)])
  level(p, 'head', -3 + 3 * wave(2 * u, .62), 2 * wave(u, .3), 1.5 * wave(u, .2))
  p.turn('jaw', -1.5 * breath(2 * u))
  motion.ears(p, 6 + 7 * wave(2 * u, .6), 6 * wave(2 * u, .45))
  p.turn('tail_0', -4 + 4 * wave(2 * u, .3), 0, 9 * wave(u, .12))
  p.turn('tail_1', -4 + 6 * wave(2 * u, .45), 0, 14 * wave(u, .28))
  motion.cable(p, 0, -1 + 6 * wave(2 * u, .8), 6 * wave(u, .35))
  p.turn('hook', 5 * wave(2 * u, .95), 0, 5 * wave(u, .5))
  blink(p, u * long.walk, [.7])
  walk(p, u, legs, gait)
 },
 lower(p, u) {
  const t = u * long.lower
  // The head rises, the boom tips over, the hook runs to the floor, takes the weight and comes home.
  const up = hold(t, 0, .25, .3, .65), down = hold(t, .3, 1.05, 1.95, 2.75), out = hold(t, .4, 1.4, 1.7, 2.8)
  const load = hold(t, 1.5, 1.68, 2, 2.6), strain = load * wave(t * 7) * (1 - smooth((t - 1.9) / .4))
  p.move('heart', 0, -.4 * down - 1.1 * load, .8 * down - .5 * load)
  p.turn('heart', 2 * up - 2.5 * down - 2 * load, 0, .5 * strain)
  p.turn('hips', 2 * down + 1.5 * load, 0, -.5 * strain)
  motion.boom(p, i => [[3, 4, 4][i] * up - [21, 15, 12][i] * down - [2, 2.5, 3][i] * load + [0, 1, 2][i] * hold(t, 2.65, 2.85, 2.85, 3.15), 0, .5 * strain])
  level(p, 'head', 5 * up - 13 * down - 4 * load + 2 * hold(t, 2.7, 2.9, 2.9, 3.18), 0, 1.2 * strain)
  p.turn('jaw', -9 * load - 5 * hold(t, 2.75, 2.85, 2.9, 3.05))
  motion.ears(p, 18 * up - 14 * down, 8 * up - 14 * down - 6 * load + 14 * ring(t, 2.7, 3, 7))
  p.turn('tail_0', -10 * down - 8 * load, 0, 10 * ring(t, .4, 1.1, 1.2) * (1 - smooth((t - 2.7) / .4)))
  p.turn('tail_1', -8 * down - 12 * load, 0, 14 * ring(t, .55, 1.1, 1.2) * (1 - smooth((t - 2.7) / .4)))
  motion.cable(p, 0)
  const home = 1 - smooth((t - 2.95) / .25), free = max(0, 1 - out * 1.15)
  const swing = free * (9 * ring(t, .1, 1.3, 1.1) + 10 * ring(t, 2.35, 1.7, 2.6)) * home
  const reach = lowest(p, /hook/)
  p.turn('drum', -30 * up * (1 - out))
  motion.cable(p, reach * out, swing, 3 * free * ring(t, 2.4, 1.4, 2.4) * home)
  p.turn('hook', swing * .5)
  lids(p, 1 - .45 * down * (1 - load) - .7 * load - .55 * hold(t, .15, .25, .3, .45))
  stand(p, legs)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u)
  p.move('heart', 0, -1.3 * k, 1.4 * k)
  p.turn('heart', 5 * k, 0, 3 * k)
  p.turn('hips', -6 * k)
  motion.boom(p, i => [[5, 7, 8][i] * k, [2, 4, 5][i] * k, 2 * k])
  p.turn('head', 7 * k, 9 * k, 7 * k)
  p.turn('jaw', -14 * k)
  motion.ears(p, 26 * k, 22 * k)
  p.turn('tail_0', -18 * k, 0, 16 * ring(t, 0, 4, 7))
  p.turn('tail_1', -16 * k, 0, 24 * ring(t, .04, 4, 8) * (1 - smooth((t - .3) / .1)))
  motion.cable(p, 0, 20 * k, 9 * k)
  p.turn('hook', 14 * k)
  lids(p, 1 - .9 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // The long legs slide apart, the belly thuds down, and the boom topples last and drags its hook along.
  const stagger = hold(t, 0, .2, .35, .7), front = drop((t - .3) / .55), rear = drop((t - .42) / .55)
  const slide = smooth((t - .3) / .6), kick = smooth((t - .32) / .56)
  const fall = drop((t - 1.05) / .6), thud = bounce(t, 1.02, .12), slap = hold(t, 1.65, 1.75, 1.75, 1.95)
  p.move('heart', -.8 * stagger, -.3 * stagger, .6 * stagger)
  p.turn('heart', 2 * stagger - 8 * front * (1 - rear) + 1.5 * thud, 0, 3 * stagger)
  p.turn('hips', 6 * front * (1 - rear) - 3 * rear, 0, -2 * stagger)
  const slump = () => legs.forEach(({s, end, chain, bend}) => end === 'front'
   ? place(p, chain, {bend, z: (-27.5 + s) * slide, pitch: 50 * slide})
   : place(p, chain, {bend, z: (24.6 + .8 * s) * kick, pitch: -74 * kick}))
  p.land(max(front, rear), /heart|hips/)
  slump()
  for (let pass = 0; pass < 3; pass++) {
   const low = lowest(p, /heart|hips|leg|shin/)
   if (low < 0) p.move('heart', 0, -low)
   slump()
  }
  motion.boom(p, i => [[6, 5, 4][i] * stagger + [7, 5, 4][i] * front * (1 - fall) - [70, 14, -4][i] * fall, [2, 3, 3][i] * fall, 0])
  p.move('neck_0', 0, .8 * fall, -4 * fall)
  p.move('head', 0, 2 * fall)
  level(p, 'head', 8 * stagger + 7 * front * (1 - fall) - 4 * fall + 8 * slap, 10 * fall, 3 * fall)
  // The boom stops where it meets the floor.
  for (let pass = 0; pass < 12 && fall > .5; pass++) {
   const gap = lowest(p, /^(neck|head|jaw|sheave)/) - (1 - fall) * 14
   p.turn('neck_0', fall === 1 ? -gap * 2 : max(0, -gap * 2))
  }
  p.turn('jaw', -9 * front * (1 - fall) - 2 * fall)
  motion.ears(p, 14 * front * (1 - fall) + 10 * fall, 16 * front * (1 - fall) - 16 * fall + 12 * ring(t, 1.65, 3, 6))
  p.turn('tail_0', -14 * front * (1 - rear) - 50 * smooth((t - .42) / .45), 0, 12 * ring(t, .4, 1.4, 1.6))
  p.turn('tail_1', -16 * front * (1 - rear) - 22 * smooth((t - .55) / .5), 0, 14 * ring(t, .5, 1.4, 1.6))
  // The hook lags behind the falling head and ends up in front of the chin.
  const flung = smooth((t - 1.25) / .42)
  let tilt = 8 * ring(t, .15, 1.3, 1.2) * (1 - flung) + 84 * flung
  motion.cable(p, 0, tilt, 0, 10 * fall)
  while (lowest(p, /hook|line/) < 0 && tilt < 100) motion.cable(p, 0, tilt += .5, 0, 10 * fall)
  lids(p, 1 - .5 * stagger - smooth((t - 1.5) / .4) * (1 - .5 * stagger))
 }
}
