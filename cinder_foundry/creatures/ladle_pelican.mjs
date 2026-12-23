import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, ring, hit, death} from '../curves.mjs'
import {biped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {strap, trim, joint} from '../finish.mjs'
import {ramps, metal, noise, pick, molten} from '../brushes.mjs'
import {transforms} from '../rig.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, ivory, copper, lava} = ramps

export const styles = {
 strap, trim, joint,
 // Enamel feathers in rows of three pixels that end in an ivory tip at the back.
 pelicanVane(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || W === 1 && side < 4 || H === 1) return metal(red, 3, f)
  const back = [x, , W - 1 - x, 0, y, H - 1 - y][side], row = (side < 4 ? y : x) % 3, n = noise(x, y, f, side)
  if (side === 3) return row === 2 ? red[1] : pick(ivory, 2 + (n > .6 ? 1 : 0))
  if (back < 2 && row < 2) return pick(ivory, 4 - row + (n > .7 ? 1 : 0))
  if (row === 2) return red[back < 3 ? 0 : 1]
  if (back === 2) return iron[1]
  return pick(red, 4 - row + (n > .78 ? 1 : n < .2 ? -1 : 0))
 },
 // Boat hull below the waterline: an ivory stripe over red plates with a riveted seam every six pixels.
 pelicanHull(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return metal(red, 2, f)
  if (y < 2) return pick(ivory, 3 - y + (noise(x, y, f, side) > .6 ? 1 : 0))
  if (side % 2 === 0 && x % 6 === 5) return red[1]
  if (side % 2 === 0 && x % 6 === 1 && y === H - 2) return steel[4]
  return metal(red, 3, {...f, y: y - 1, H: H - 1})
 },
 // Corrugated hose for the neck: a light ridge, its flank and a dark groove.
 pelicanHose(f) {
  const {x, y, W, side} = f
  if (side > 3) return metal(iron, 2, f)
  const edge = (x === 0 || x === W - 1) && W > 3 ? 1 : 0
  return y % 3 === 0 ? slate[3 - edge] : pick(iron, (y % 3 === 1 ? 3 : 0) - edge + (noise(x, y, f, side) > .7 ? 1 : 0))
 },
 // Round lamp eye at the corner of the skull, lit on its front and on the pixel next to it.
 pelicanEye({x, y, W, side}) {
  const front = side === 1 ? 0 : side === 2 ? x : W - 1 - x
  return side > 2 || front > 0 ? iron[(x + y) % 2] : lava[y ? 4 : 5]
 },
 // Webbed foot: three bright toes with darker skin between them.
 pelicanWeb(f) {
  const {x, y, W, H, side} = f
  if (side !== 4) return metal(copper, 2, f)
  const toe = x === 0 || x === W - 1 || x === (W - 1) / 2
  return toe ? pick(copper, 3 + (noise(x, y, f) > .7 ? 1 : 0)) : copper[y === H - 1 ? 2 : 1]
 }
}

// The body leans back, so its boxes are laid out level and turn together around this point.
const tilt = 16, axis = [14.5, 2]
const lean = (y, z) => {
 const a = tilt * Math.PI / 180, [dy, dz] = [y - axis[0], z - axis[1]]
 return [axis[0] + dy * Math.cos(a) - dz * Math.sin(a), axis[1] + dy * Math.sin(a) + dz * Math.cos(a)]
}
// Joints of the neck from the body to the skull, as [y, z].
const neck = [[19.5, -2.5], [24, -7], [30, -4.5]]
// The pouring lip of the ladle, and the spot fixed to the body that comes down to the floor below it during the pour.
const lip = [0, 29, -23.6], mold = [0, 8.4, -25.9]

export function model(creature) {
 const {bone, box} = creature('ladle_pelican', {
  story: 'Its bill is a casting ladle and the pouch below it never cools. It waddles to the molds at the end of every pour and tips in what is left.',
  role: 'Creature', health: 22, collision: {width: .9, height: 2}, yaw: .7, pitch: .18
 })
 const hull = (paint, x, y, z, w, h, d, roll = 0) => box(paint, x, y, z, w, h, d, {pitch: tilt, roll, pivot: [0, ...axis]})

 bone('heart', 0, 14.5, 2, null)
 hull('iron', 0, 16.7, 2.5, 9, 7, 15)
 hull('pelicanHull', 0, 11.9, 2, 7, 4, 13)
 hull('steel', 0, 9.4, 2, 3, 2, 10)
 hull('iron', 0, 17.1, 11.2, 7, 5, 4)
 hull('guard', 0, 20.5, 2.7, 6, 1, 13)
 hull('guard', 0, 16.9, -5.5, 7, 6, 2)
 hull('steel', 0, 14.5, -6.4, 2, 9, 1)

 bone('tail', 0, ...lean(17.9, 12.6))
 for (const s of sides) box('pelicanVane', s * 2.4, 14.5, 16.4, 3, 1, 7, {yaw: s * 18, pitch: -6})
 box('pelicanVane', 0, 15, 16.8, 3, 1, 8, {pitch: -6})

 for (const s of sides) {
  bone('wing_' + side(s), s * 4.6, ...lean(19.5, -3))
  hull('trim', s * 6.6, 17.5, -1.5, 1, 6, 8)
  bone('quill_' + side(s), s * 5.6, ...lean(18.5, -1), 'wing_' + side(s))
  hull('pelicanVane', s * 5.9, 16.7, 5, 1, 6, 12)
  bone('tip_' + side(s), s * 5.2, ...lean(17.5, 1), 'quill_' + side(s))
  hull('stripes', s * 5.2, 15.5, 11.5, 1, 4, 11)
 }

 bone('neck', 0, ...neck[0])
 beam(box, 'pelicanHose', 0, [18.1, -1.1], neck[1], 5, 5, 1)
 box('copper', 0, 20.9, -3.9, 8, 2, 6, {pitch: -45})
 bone('throat', 0, ...neck[1], 'neck')
 beam(box, 'pelicanHose', 0, [23.1, -7.4], neck[2], 4, 4, 2.6)
 bone('head', 0, ...neck[2], 'throat')
 box('iron', 0, 31.5, -6.8, 6, 5, 6)
 box('iron', 0, 31.7, -3.2, 5, 4, 2)
 box('guard', 0, 34.3, -6.6, 5, 1, 5)
 for (const s of sides) box('red', s * 2.7, 33.9, -8.2, 2, 1, 4, {roll: -s * 16})
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.9, 32.4, -9.15, 'head')
  box('pelicanEye', s * 2.9, 32.4, -9.15, 1, 2, 2)
 }
 bone('crest', 0, 33.5, -4, 'head')
 box('red', 0, 34.9, -2, 2, 1, 6, {pitch: -30})
 box('ivory', 0, 33.5, -1.2, 1, 1, 5, {pitch: -12})
 bone('bill', 0, 31.1, -9.2, 'head')
 box('steel', 0, 31.5, -16.2, 3, 2, 14)
 box('guard', 0, 32.7, -12.4, 2, 1, 6)
 box('ivory', 0, 31.2, -24.2, 3, 3, 2)
 box('ivory', 0, 29.5, -25, 2, 2, 1)

 // The jaw is the yoke of the ladle. The bucket hangs in it on two trunnions and tips on its own.
 bone('jaw', 0, 29.5, -8, 'head')
 for (const s of sides) {
  box('joint', s * 3.6, 29.5, -8, 1, 3, 3)
  box('slate', s * 4, 28.1, -12, 1, 2, 9, {pitch: -10})
 }
 bone('pouch', 0, 27.5, -16, 'jaw')
 box('steel', 0, 28.9, -16, 8, 1, 11)
 box('plate', 0, 26.9, -16, 6, 4, 9)
 box('slate', 0, 24.1, -16, 4, 2, 6)
 box('steel', 0, 28.8, -22.2, 3, 1, 3, {pitch: 14})
 for (const s of sides) box('joint', s * 4.6, 27.5, -16, 1, 3, 3)
 bone('melt', 0, 29.1, -16, 'pouch')
 box('lava', 0, 29.5, -16, 6, 1, 9)
 // Sparks leave the lip while the ladle pours, and the floor where the metal lands.
 bone('ember_lip_0', ...lip, 'pouch')
 box('gold', ...lip, 1, 1, 1)
 bone('ember_mold_0', ...mold)
 box('gold', ...mold, 1, 1, 1)
 // The molten stream waits inside the hull until the ladle tips.
 bone('flow', 0, 14, 2)
 box('pour', 0, 14, 2, 2, 8, 2)

 for (const s of sides) {
  bone('leg_' + side(s), s * 3.4, 11.6, 2.2)
  beam(box, 'slate', s * 4, [12.6, 1.5], [6.8, 5.6], 3, 4, 1)
  bone('shin_' + side(s), s * 3.6, 6.2, 6, 'leg_' + side(s))
  box('joint', s * 3.95, 6.2, 6, 4, 3, 3)
  beam(box, 'copper', s * 3.6, [6.2, 6], [1.3, 3], 2, 2)
  bone('foot_' + side(s), s * 3.6, 1.3, 3, 'shin_' + side(s))
  box('pelicanWeb', s * 3.6, .5, .5, 5, 1, 6)
  for (const t of [-2, 0, 2]) box('copper', s * 3.6 + t, .5, -3.5 - (t ? 0 : .6), 1, 1, 2)
 }
}

const {sin, cos, atan2, acos, hypot, min, max, PI} = Math
const legs = biped({bend: -1})
const long = {idle: 4.6, walk: .7, pour: 3.1, death: 2.6}
const gait = {reach: 7, duty: .6, lift: 2.2, peel: 26, curl: 18, toe: 8}

// A world point in the resting space of the body, whatever the body does.
const heart = [0, 14.5, 2]
function inside(p, point) {
 const {position = [0, 0, 0], rotation = [0, 0, 0]} = p.pose.heart ?? {}
 let [x, y, z] = point.map((v, i) => v - heart[i] - position[i])
 const [a, b, c] = [rotation[0], -rotation[1], rotation[2]].map(v => v * PI / 180);
 [x, y] = [x * cos(c) - y * sin(c), x * sin(c) + y * cos(c)];
 [x, z] = [x * cos(b) + z * sin(b), z * cos(b) - x * sin(b)];
 [y, z] = [y * cos(a) - z * sin(a), y * sin(a) + z * cos(a)]
 return [x + heart[0], y + heart[1], z + heart[2]]
}
// Birds hold the head still in space while the body moves below it. This bends the two neck segments so that the
// skull sits at its resting spot plus an offset in the world, and gives the head fixed angles in the world.
function poise(p, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0, roll = 0} = {}) {
 const [root, bend, top] = neck, spot = inside(p, [x, top[0] + y, top[1] + z])
 const side = spot[0], up = spot[1] - root[0], ahead = spot[2] - root[1], tall = Math.sign(up || 1) * hypot(side, up)
 const one = hypot(bend[0] - root[0], bend[1] - root[1]), two = hypot(top[0] - bend[0], top[1] - bend[1])
 const far = max(one * .35, min(one + two - .02, hypot(tall, ahead)))
 const line = atan2(ahead, tall), lower = line - acos(max(-1, min(1, (one * one + far * far - two * two) / (2 * one * far))))
 const upper = atan2(far * sin(line) - one * sin(lower), far * cos(line) - one * cos(lower))
 const first = (lower - atan2(bend[1] - root[1], bend[0] - root[0])) * 180 / PI
 const second = (upper - atan2(top[1] - bend[1], top[0] - bend[0])) * 180 / PI
 p.turn('neck', first, 0, up > 2 ? atan2(-side, up) * 180 / PI : 0)
 p.turn('throat', second - first)
 level(p, 'head', pitch, yaw, roll)
}

// Eases a bone from the pose it has to fixed angles on its own socket.
function settle(p, name, k, pitch, yaw = 0, roll = 0) {
 const {rotation, position} = p.pose[name]
 p.turn(name, k * (pitch + rotation[0]), k * (yaw - rotation[1]), k * (roll + rotation[2]))
 p.move(name, ...position.map(v => -k * v))
}

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'pour', length: long.pour, gesture: true}, hit, death(long.death)
 ],
 // Lifts a wing off the flank and fans it out. The three feather plates open one after the other.
 wing(p, s, raise, fan, late = fan) {
  p.turn('wing_' + side(s), 22 * fan, 0, s * raise)
  p.turn('quill_' + side(s), 34 * fan)
  p.turn('tip_' + side(s), 28 * late)
 },
 // The ladle hangs level on its trunnions, so it answers the head late and the metal answers the ladle.
 ladle(p, swing, tip = 0, slosh = swing) {
  p.turn('pouch', swing)
  p.turn('melt', -.7 * slosh, 0, tip)
 },
 // The stream hangs from the lip, falls to the floor and breaks off again. `head` and `end` run from 0 at the lip to 1
 // on the floor. Outside the pour it waits in the hull.
 stream(p, t, from, to) {
  const out = t > from - .06 && t < to + .28, [x, y, z] = transforms(p.bones, p.pose).pouch(lip)
  if (!out) return p.grow('flow', 1 - hold(t, from - .2, from - .1, to + .3, to + .4))
  const fall = y - .5, head = fall * drop((t - from) / .2), end = fall * drop((t - to) / .22)
  const spot = inside(p, [x, y - .4 - (head + end) / 2, z - 1.2])
  p.move('flow', spot[0], spot[1] - 14, spot[2] - 2)
  level(p, 'flow')
  const thin = 1 - .35 * smooth((t - to + .3) / .3)
  p.grow('flow', thin, max(0, (head - end) / 8), thin)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u, .02)
  const look = through(u, [[0, 0], [.06, 0], [.11, 1], [.3, 1], [.36, -.75], [.62, -.75], [.7, .3], [.82, .3], [.9, 0], [1, 0]])
  const stretch = hold(t, 1.6, 2.2, 2.7, 3.25), reach = hold(t, 1.75, 2.35, 2.65, 3.2), settle = hold(t, 3.2, 3.35, 3.6, 4.1)
  p.move('heart', .8 * sway + .5 * stretch, -.5 - .3 * breath(3 * u) + .3 * stretch)
  p.turn('heart', .8 * wave(3 * u, .1) - 3 * stretch, 0, -2 * sway + 3 * stretch)
  motion.wing(p, 1, 5 * settle * wave(4 * t) + 68 * stretch, reach, hold(t, 1.9, 2.5, 2.7, 3.15))
  motion.wing(p, -1, 2 + 1.5 * wave(3 * u, .3) - 2 * wave(0, .3) + 6 * stretch + 5 * settle * wave(4 * t, .5), 0)
  p.turn('tail', 3 * wave(3 * u, .3) + 8 * stretch, 14 * settle * wave(3.5 * t))
  poise(p, {x: .25 * sway, y: -.3 + .8 * stretch, z: -.8 * stretch, pitch: -2 - 3 * Math.abs(look), yaw: 24 * look, roll: 4 * look})
  p.turn('crest', 14 * stretch + 3 * wave(3 * u, .35))
  const slosh = ring(t, .35, 1.6, 2.4) - ring(t, 1.5, 1.6, 2.4) + .6 * ring(t, 3.1, 1.6, 5)
  motion.ladle(p, 2 * wave(2 * u, .2) + 5 * slosh, 6 * slosh)
  blink(p, t, [.3, 1.55, 3.3])
  stand(p, legs)
 },
 walk(p, u) {
  // One head bob for each step: the skull holds its spot over the ground, then thrusts forward.
  const v = (2 * u + .2) % 1, still = .55, bob = 1.6
  const nod = v < still ? 2 * v / still - 1 : 1 - 2 * smooth((v - still) / (1 - still))
  p.move('heart', 1.3 * wave(u, .05), -.6 + .4 * wave(2 * u, .35))
  p.turn('heart', -2 + 1.5 * wave(2 * u, .1), 5 * wave(u, -.25), -6 * wave(u, .05))
  for (const s of sides) motion.wing(p, s, 5 + 3 * wave(2 * u, .55) + s * 2 * wave(u, .2), .04)
  p.turn('tail', 3 * wave(2 * u, .3), -10 * wave(u, .2))
  poise(p, {x: .5 * wave(u, .08), y: -.8, z: -.6 + bob * nod, pitch: -3 - 1.5 * nod, roll: 1.5 * wave(u, .15)})
  p.turn('crest', -4 * wave(2 * u, .3))
  motion.ladle(p, 5 * wave(2 * u, .1), 5 * wave(u, .3), 5 * wave(2 * u, .3))
  walk(p, u, legs, gait)
 },
 pour(p, u) {
  const t = u * long.pour
  // It draws back, leans over the mold, lets the metal run, shakes off two drops with a clap of the bill and stands up.
  const ready = hold(t, 0, .4, .5, .85), over = hold(t, .5, 1, 2.3, 2.85), tip = hold(t, .75, 1.2, 1.75, 2.05)
  const clap = bounce(t, 2.15, .1) + bounce(t, 2.4, .1), gape = hold(t, .55, .95, 1.85, 2.1)
  const jolt = ring(t, 2.05, 2, 4) + .7 * ring(t, 2.45, 3, 5), spent = hold(t, 1.05, 1.8, 2.2, 3)
  p.move('heart', 0, -.5 * smooth(t / .3) * (1 - smooth((t - 2.8) / .3)) - .6 * ready - over, 1.2 * ready - 1.6 * over)
  p.turn('heart', 5 * ready - 12 * over)
  for (const s of sides) motion.wing(p, s, 8 * ready + 26 * over + 3 * over * wave(2.5 * t), .3 * over)
  p.turn('tail', -8 * ready + 16 * over)
  poise(p, {y: ready - 9 * over, z: 2 * ready - 7.5 * over, pitch: 10 * ready - 20 * over - 5 * clap})
  p.turn('crest', 16 * over)
  p.turn('bill', 5 * ready + 32 * gape + 12 * clap)
  p.turn('jaw', -14 * gape)
  motion.ladle(p, -8 * ready - 38 * tip + 7 * jolt, 0, 4 * jolt)
  p.move('melt', 0, -.3 * spent, -1.6 * spent)
  p.grow('melt', 1 - .34 * spent, 1, 1 - .45 * spent)
  p.grow('ember_lip_0', hold(t, 1.1, 1.2, 1.8, 1.95) + hold(t, 2.1, 2.2, 2.45, 2.6))
  p.grow('ember_mold_0', hold(t, 1.15, 1.25, 1.95, 2.15))
  motion.stream(p, t, 1.05, 1.8)
  lids(p, 1 - .45 * tip)
  stand(p, legs)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u), open = hold(t, 0, .12, .15, .36)
  p.move('heart', 0, -.5 - 1.2 * k, 1.8 * k)
  p.turn('heart', 7 * k, 0, 3 * k)
  for (const s of sides) motion.wing(p, s, 58 * open, .5 * open)
  p.turn('tail', -14 * k)
  poise(p, {y: -.5, z: 3 * k, pitch: 12 * k, yaw: 10 * k, roll: 8 * k})
  p.turn('crest', 24 * k)
  p.turn('bill', 14 * k)
  p.turn('jaw', -8 * k)
  motion.ladle(p, -14 * ring(t, 0, 3.4, 5), 10 * k)
  lids(p, 1 - .9 * k)
  stand(p, legs)
 },
 death(p, u) {
  const t = u * long.death
  // The legs give way and slide back, the breast thuds down between the open wings, and the neck lies down last.
  const reel = hold(t, 0, .2, .3, .7), sink = drop((t - .43) / .42), open = smooth((t - .25) / .5), kick = smooth((t - .2) / .32), flip = smooth((t - .43) / .32)
  const thud = bounce(t, .9, .12), lie = drop((t - 1.3) / .55), nod = hold(t, .8, .95, 1, 1.3), clank = bounce(t, 1.95, .1)
  p.move('heart', -1.2 * reel)
  p.turn('heart', 3 * reel - 14 * sink + 3 * thud, 0, 3 * reel)
  p.land(sink, /heart/)
  for (const s of sides) motion.wing(p, s, 62 * open + 8 * thud, .9 * open)
  p.turn('tail', -10 * reel + 14 * smooth((t - .9) / .3))
  poise(p, {y: -9 * sink - 1.5 * nod - 13.8 * lie + .6 * clank, z: -3 * sink - 7.5 * lie, pitch: -4 * sink - 8 * nod + 4 * lie, yaw: 6 * lie, roll: 5 * lie})
  p.turn('crest', -10 * lie)
  motion.ladle(p, 6 * ring(t, .85, 2, 4))
  lids(p, 1 - .5 * reel - smooth((t - 1.6) / .5) * (1 - .5 * reel))
  // The legs kick back in the air, and the feet flip over once the hocks are high enough.
  stand(p, legs)
  for (const s of sides) {
   settle(p, 'leg_' + side(s), kick, -43 + 9 * drop((t - .62) / .24), s * 12)
   settle(p, 'shin_' + side(s), kick, -68)
   level(p, 'foot_' + side(s), -168 * flip, s * 12 * kick)
  }
 }
}
