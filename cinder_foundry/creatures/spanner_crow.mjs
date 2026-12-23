import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, recoil, ring, hit, death} from '../curves.mjs'
import {biped, stand, place, level, walk, paced} from '../gait.mjs'
import {blink, lids, through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {transforms, vertices} from '../rig.mjs'
import {stove, strap, trim, joint} from '../finish.mjs'
import {ramps, metal, noise, pick, rim} from '../brushes.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, ivory, lava} = ramps
const {max, min} = Math
// The middle of the spanner, and the sparks that fly where its jaw strikes the floor.
const grip = [0, 21.8, -16], sparks = [['ember_tap_0', -7.8, 18.6], ['ember_tap_1', -9.4, 19.4], ['ember_tap_2', -6.2, 19]]

export const styles = {
 stove, strap, trim, joint,
 // Sheet iron feathers laid like roof tiles: a dark seam on both sides and a bright lower edge.
 ravenScale(f) {
  const {x, y, W, side} = f
  if (side > 3) return metal(slate, 1, f)
  const row = Math.floor(y / 3), at = (x + row % 2 * 2) % 4, n = noise(x, y, f, side)
  if (y % 3 === 2) return at === 0 ? iron[0] : pick(slate, at === 2 ? 4 : 3)
  if (at === 0) return iron[W > 2 ? 0 : 2]
  return pick(iron, 3 - y % 3 + (n > .7 ? 1 : 0))
 },
 // Long quills in rows of two pixels. Every quill ends in a steel edge, one pixel shorter than the one above it.
 ravenVane(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || W === 1 && side < 4 || H === 1) return metal(slate, 2, f)
  if (side === 3) return metal(steel, 3, f)
  const back = [x, , W - 1 - x, , y, H - 1 - y][side], across = side < 4 ? y : x, n = noise(x, y, f, side)
  const quill = Math.floor(across / 2), tip = quill % 2
  if (back <= tip) return pick(steel, 4 - across % 2 + (n > .7 ? 1 : 0))
  if (back === tip + 1) return iron[0]
  if (across % 2) return pick(iron, n > .75 ? 2 : 1)
  return pick(slate, back % 5 === 0 ? 1 : 2 + (n > .6 ? 1 : 0))
 },
 // Throat feathers hang straight down and end in a steel point.
 ravenHackle(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return metal(slate, 1, f)
  if (y === H - 1 - x % 2) return steel[3]
  if (y > H - 1 - x % 2) return iron[0]
  return x % 2 ? pick(iron, y ? 1 : 2) : pick(slate, 2 + (noise(x, y, f, side) > .6 ? 1 : 0))
 },
 // Bright gauge ring around a dark socket.
 ravenRing(f) {
  const {x, y, side} = f
  if (side !== 1) return metal(slate, 2, f)
  return rim(f) ? iron[(x + y) % 2] : pick(steel, (y === 0 ? 4 : 2) + (noise(x, y, f) > .7 ? 1 : 0))
 },
 ravenEye({x, y, side}) {
  return side === 1 ? lava[y ? 4 : x ? 5 : 6] : iron[(x + y) % 2]
 },
 // Forged bill: a light ridge that darkens towards the cutting edge.
 ravenBill(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side)
  if (side === 4) return pick(slate, (x === 0 || x === W - 1 ? 2 : 4) + (n > .75 ? 1 : 0))
  if (side < 4 && y === H - 1 && H > 1) return iron[n > .6 ? 2 : 1]
  return metal(slate, 2, f)
 },
 // Polished tool steel with a pressed groove along the handle.
 ravenSpanner(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side)
  if (side % 2 === 1 && side < 4 && W > 6 && y === H - 1 && x > 0 && x < W - 1) return steel[n > .6 ? 2 : 1]
  return pick(steel, (side === 5 ? 2 : side === 4 || y === 0 ? 5 : 4) - (n < .3 ? 1 : 0))
 },
 // Toe with dark knuckle lines and a bright claw.
 ravenToe(f) {
  const {x, y, W, H, side} = f
  if (side === 1) return steel[4]
  if (side === 3 || side === 5) return metal(slate, 2, f)
  const front = [W - 1 - x, , x, , H - 1 - y][side]
  return front === 0 ? steel[4] : front % 2 ? slate[3] : slate[1]
 },
 // Tag at the end of the scarf: ivory and black across every face.
 ravenTag(f) {
  const {x, y, W, side} = f, along = [x, x, W - 1 - x, x, y, y][side]
  return along % 2 ? iron[1] : pick(ivory, 3 + (noise(x, y, f, side) > .6 ? 1 : 0))
 }
}

// The body leans into the walk. Its boxes are laid out level and turn together around this point.
const tilt = 18, axis = [14, 1]
const lean = (y, z) => {
 const a = tilt * Math.PI / 180, [dy, dz] = [y - axis[0], z - axis[1]]
 return [axis[0] + dy * Math.cos(a) - dz * Math.sin(a), axis[1] + dy * Math.sin(a) + dz * Math.cos(a)]
}

export function model(creature) {
 const {bone, box} = creature('spanner_crow', {
  story: 'A crow that steals wrenches from the tool rack and hides them in the stack. It struts back with one in its beak and taps it on every bolt it passes.',
  role: 'Creature', health: 12, collision: {width: .7, height: 1.4}, yaw: .7, pitch: .2
 })
 const hull = (paint, x, y, z, w, h, d, turn = {}) => box(paint, x, ...lean(y, z), w, h, d, {pitch: tilt, ...turn})

 bone('heart', 0, 14, 1, null)
 hull('iron', 0, 14.5, 1.5, 6, 6, 11)
 hull('slate', 0, 11, 2.6, 4, 2, 7)
 hull('iron', 0, 14.5, 8.2, 5, 4, 4)
 hull('strap', 0, 17.8, 2.3, 3, 1, 8)
 // The keel stands almost upright, so the pilot light in it faces forward.
 box('ravenScale', 0, 14, -4.7, 7, 7, 5, {pitch: -7})
 box('slate', 0, 10.6, -2.6, 5, 2, 5, {pitch: 30})
 box('stove', 0, 13.4, -7.1, 4, 5, 1, {pitch: -7})

 // Five blades fan out of the rump, the middle one on top.
 bone('tail', 0, ...lean(15.4, 9))
 hull('ravenVane', 0, 16.4, 14.5, 3, 1, 12)
 for (const s of sides) {
  bone('fan_' + side(s), s, ...lean(15.4, 9), 'tail')
  hull('ravenVane', s * 1.9, 15.9, 14, 2, 1, 11, {yaw: s * 5})
  hull('ravenVane', s * 3.3, 15.4, 13, 2, 1, 9, {yaw: s * 10})
 }

 for (const s of sides) {
  bone('wing_' + side(s), s * 4, ...lean(17, -4))
  hull('ravenVane', s * 5.1, 14.8, -1.4, 1, 6, 7)
  hull('trim', s * 5.8, 16.1, -2.8, 1, 4, 5)
  bone('quill_' + side(s), s * 4.4, ...lean(16.5, -2), 'wing_' + side(s))
  hull('ravenVane', s * 4.4, 14.9, 4, 1, 5, 12)
  bone('tip_' + side(s), s * 3.7, ...lean(16, 2), 'quill_' + side(s))
  hull('ravenVane', s * 3.7, 15.6, 9, 1, 3, 12)
 }

 bone('neck', 0, 17, -4)
 beam(box, 'ravenScale', 0, [16, -3.6], [22.6, -7.6], 5, 5)
 beam(box, 'guard', 0, [17.6, -4.5], [20, -5.9], 8, 7)
 for (const s of sides) {
  bone('scarf_' + side(s), s * 1.6, 20.2, -2.4, 'neck')
  box('red', s * 2, 19.4 - s * .4, .4, 2, 1, 6, {pitch: 16, yaw: s * 12})
  box('ravenTag', s * 2.8, 18 - s * .4, 4.6, 3, 1, 3, {pitch: 16, yaw: s * 12})
 }
 bone('hackle', 0, 21, -9, 'neck')
 box('ravenHackle', 0, 19, -10.3, 3, 5, 1, {pitch: -14})
 for (const s of sides) box('ravenHackle', s * 2.2, 19.4, -9.4, 3, 4, 1, {pitch: -10, yaw: -s * 32})
 bone('head', 0, 22.5, -7, 'neck')
 box('iron', 0, 23.8, -8.4, 6, 5, 6)
 box('slate', 0, 26.9, -7.4, 4, 1, 7, {pitch: -6})
 box('copper', 0, 23.4, -11.7, 4, 3, 1)
 box('ravenBill', 0, 23.4, -14.6, 3, 2, 6)
 box('ravenBill', 0, 22.7, -18, 2, 2, 2)
 for (const s of sides) {
  box('ravenRing', s * 2.8, 24.7, -11, 4, 4, 1, {yaw: -s * 45})
  box('iron', s * 2.6, 26.9, -10.8, 5, 1, 3, {yaw: -s * 45, pitch: -8})
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 3.15, 24.7, -11.35, 'head')
  box('ravenEye', s * 3.15, 24.7, -11.35, 2, 2, 1, {yaw: -s * 45})
 }
 bone('jaw', 0, 21.6, -10, 'head')
 box('ravenBill', 0, 20.8, -13.1, 2, 1, 6)

 // A double open-ended spanner. The larger jaw hangs over the right side and the bill grips it a little askew.
 bone('spanner', 0, 21.8, -16, 'head')
 const askew = -7, tool = (x, y, w, h, d) => {
  const a = askew * Math.PI / 180
  box('ravenSpanner', x * Math.cos(a) - y * Math.sin(a), 21.8 + x * Math.sin(a) + y * Math.cos(a), -16, w, h, d, {roll: askew})
 }
 tool(0, 0, 10, 2, 1)
 tool(-6, 0, 2, 5, 2)
 tool(5.5, 0, 2, 4, 2)
 for (const e of sides) {
  tool(-7.7, e * 2.3, 3, 1, 1)
  tool(6.9, e * 1.8, 2, 1, 1)
 }

 for (const [name, x, y] of sparks) {
  bone(name, x, y, -16, 'spanner')
  box('gold', x, y, -16, 1, 1, 1)
 }

 for (const s of sides) {
  bone('leg_' + side(s), s * 2.4, 12, 2)
  beam(box, 'ravenScale', s * 2.9, [13, 1.4], [7.2, 4.8], 3, 4)
  bone('shin_' + side(s), s * 2.9, 7.1, 5, 'leg_' + side(s))
  box('joint', s * 2.9, 7.1, 5, 2, 2, 2)
  beam(box, 'steel', s * 2.9, [7.1, 5], [2, 2], 1, 2)
  beam(box, 'copper', s * 2.9, [4.6, 3.5], [3.8, 3], 2, 3)
  bone('foot_' + side(s), s * 2.9, 1.4, 1.4, 'shin_' + side(s))
  box('slate', s * 2.9, 1.7, 1, 2, 2, 2)
  box('ravenToe', s * 2.9, .8, -1.7, 1, 1, 5)
  for (const t of sides) box('ravenToe', s * 2.9 + t * 1.6, .5, -1.3, 1, 1, 4, {yaw: -t * 20})
  box('ravenToe', s * 2.9, .5, 3, 1, 1, 3, {yaw: 180})
 }
}

const legs = biped({bend: -1})
const long = {idle: 4, walk: .7, tap: 3.1, death: 2.3}
const gait = {reach: 6.6, duty: .6, lift: 2.4, peel: 26, curl: 14, toe: 8}

// World point of a resting point that belongs to a bone.
const world = (p, name, point) => transforms(p.bones, p.pose)[name](point)
// Lowest corner of the matching bones.
const lowest = (p, parts = /spanner/) => min(...vertices(p.bones, p.pose, bone => parts.test(bone.name)).map(v => v[1]))
// Moves the pivot of a bone to a spot in the world, whatever its parent does.
function carry(p, name, parent, pivot, spot) {
 const zero = world(p, parent, [0, 0, 0]), axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(v => world(p, parent, v).map((c, i) => c - zero[i]))
 p.move(name, ...axes.map((a, i) => a.reduce((sum, c, j) => sum + c * (spot[j] - zero[j]), 0) - pivot[i]))
}

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'tap', length: long.tap, gesture: true}, hit, death(long.death)
 ],
 // Lifts a wing off the flank. The three rows of feathers slide out one after the other.
 wing(p, s, raise, fan = 0, late = fan) {
  p.turn('wing_' + side(s), 12 * fan, 0, s * raise)
  p.turn('quill_' + side(s), 20 * fan)
  p.turn('tip_' + side(s), 22 * late)
 },
 tail(p, pitch, yaw = 0, fan = 0) {
  p.turn('tail', pitch, yaw)
  for (const s of sides) p.turn('fan_' + side(s), 0, s * 13 * fan)
 },
 scarf(p, swing, sway = 0) {
  for (const s of sides) p.turn('scarf_' + side(s), swing, sway, 0)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u, .05)
  // A bird does not glance, it snaps to a new view and freezes there.
  const yaw = through(t, [[0, 0], [.3, 0], [.45, 26], [1.1, 26], [1.2, 14], [1.5, 14], [1.7, -26], [2.5, -26], [2.65, -12], [3.2, -12], [3.35, 0], [4, 0]])
  const roll = through(t, [[0, 0], [.3, 0], [.45, 3], [1.1, 3], [1.2, -11], [1.5, -11], [1.7, 0], [2.5, 0], [2.65, 15], [3.2, 15], [3.35, 0], [4, 0]])
  const pitch = through(t, [[0, 0], [.3, 0], [.45, 5], [1.1, 5], [1.2, -4], [1.5, -4], [1.7, 3], [2.5, 3], [2.65, -7], [3.2, -7], [3.35, 0], [4, 0]])
  const shrug = hold(t, 1.95, 2.15, 2.2, 2.5), flick = ring(t, .5, 3, 4) - ring(t, 2.5, 3, 4)
  p.move('heart', .6 * sway, -.55 - .3 * breath(2 * u) + .35 * shrug)
  p.turn('heart', 1.1 * wave(2 * u, .1) + 2 * shrug, 1.5 * sway, -2 * sway)
  for (const s of sides) motion.wing(p, s, 2 + 1.5 * wave(2 * u, .3) + (s > 0 ? 17 : 13) * shrug, .35 * hold(t, 2, 2.2, 2.25, 2.6))
  motion.tail(p, 2.5 * wave(2 * u, .3) - 9 * hold(t, .5, .6, .65, .9) - 7 * hold(t, 2.55, 2.65, 2.7, 2.95), 9 * flick, .5 * shrug + .25 * hold(t, .5, .6, .7, 1))
  p.turn('neck', 1.5 * wave(2 * u, .2) + .3 * pitch, .25 * yaw)
  p.turn('head', .7 * pitch, .75 * yaw, roll)
  p.turn('hackle', 2 + 3 * wave(2 * u, .3) + 7 * shrug)
  motion.scarf(p, -2 + 2 * wave(2 * u, .4) + 5 * shrug, 3 * wave(u, .3))
  blink(p, t, [.4, 1.65, 3.3])
  stand(p, legs)
 },
 walk(p, u) {
  // One head bob for each step: the skull holds its spot over the ground, then thrusts forward.
  const v = (2 * u + .2) % 1, still = .55
  const nod = v < still ? 2 * v / still - 1 : 1 - 2 * smooth((v - still) / (1 - still))
  p.move('heart', .9 * wave(u, .05), -.8 + .4 * wave(2 * u, .35))
  p.turn('heart', -2 + 1.5 * wave(2 * u, .1), 4 * wave(u, -.25), -5 * wave(u, .05))
  for (const s of sides) motion.wing(p, s, 3 + 2.5 * wave(2 * u, .55) + s * 1.5 * wave(u, .2), .06)
  motion.tail(p, 3 + 4 * wave(2 * u, .3), -9 * wave(u, .2), .12)
  p.turn('neck', -3 + 11 * nod, -2 * wave(u, -.25))
  p.move('neck', 0, 0, .5 * nod)
  level(p, 'head', -3 - 2 * nod, 0, 2 * wave(u, .15))
  p.turn('hackle', 3 - 5 * wave(2 * u, .3))
  motion.scarf(p, -4 + 5 * wave(2 * u, .4), 6 * wave(u, .25))
  walk(p, u, legs, gait)
 },
 tap(p, u) {
  const t = u * long.tap, beats = [.75, 1.1, 1.45]
  // It rears back, bows, raps three times, freezes with its head on one side to hear the answer and stands up again.
  const ready = hold(t, 0, .3, .34, .62), bow = hold(t, .34, .72, 1.5, 1.95), listen = hold(t, 1.6, 1.82, 2.5, 2.68)
  const other = hold(t, 2.12, 2.24, 2.5, 2.68), strike = beats.reduce((sum, at) => sum + bounce(t, at, .1), 0)
  p.move('heart', 0, -.55 + .3 * ready - 3.8 * bow - .9 * listen, 1.2 * ready + .6 * bow)
  p.turn('heart', 6 * ready - 31 * bow - 5 * listen)
  for (const s of sides) motion.wing(p, s, 6 * ready + 13 * bow + 5 * strike + 4 * listen, .25 * bow)
  motion.tail(p, -7 * ready + 9 * bow - 7 * strike - 4 * listen, 5 * ring(t, 2.7, 3, 4), .7 * bow + .3 * listen)
  p.turn('neck', 9 * ready - 38 * bow - 8 * listen)
  p.turn('head', 8 * ready + 5 * bow + 4 * listen, 12 * listen - 34 * other, 24 * bow + 22 * listen - 42 * other)
  // The neck strikes until the jaw of the spanner meets the floor.
  const height = through(t, [[0, 9], [.55, 7], [.75, 0], [.93, 3.6], [1.1, 0], [1.28, 3.6], [1.45, 0], [1.75, 6], [4, 9]])
  const press = hold(t, .5, .72, 1.47, 1.7)
  if (press) for (let pass = 0; pass < 5; pass++) p.turn('neck', press * max(-12, min(12, (height - lowest(p)) * 3.2)))
  p.turn('hackle', -5 * bow - 12 * listen + 4 * strike)
  motion.scarf(p, 10 * bow - 6 * strike - 5 * ready, 6 * ring(t, 1.6, 2, 4))
  sparks.forEach(([name], i) => p.grow(name, beats.reduce((sum, at) => sum + hold(t, at - .05, at, at + .05, at + .15 + .03 * i), 0)))
  lids(p, 1 - max(.55 * strike, hold(t, 2.0, 2.1, 2.12, 2.24), hold(t, 2.72, 2.82, 2.85, 2.98)))
  stand(p, legs)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u), open = hold(t, 0, .11, .15, .36), hop = 1.8 * hold(t, .02, .1, .12, .24)
  p.move('heart', 0, -.55 - .9 * k + hop, 2 * k)
  p.turn('heart', 11 * k, 0, 4 * k)
  for (const s of sides) motion.wing(p, s, 52 * open, .5 * open)
  motion.tail(p, 14 * k, 9 * ring(t, 0, 4, 7), k)
  p.turn('neck', 13 * k, 7 * k)
  p.turn('head', 5 * k, 12 * k, 12 * k)
  p.turn('spanner', 0, 0, 12 * ring(t, 0, 5, 7))
  p.turn('hackle', 20 * k)
  motion.scarf(p, -12 * k, 6 * k)
  lids(p, 1 - .9 * k)
  stand(p, legs, {y: hop, z: 1.4 * k, pitch: -6 * hop})
 },
 death(p, u) {
  const t = u * long.death
  // It reels to both sides, the wings sink, the breast thuds down between them and the spanner clatters out of the bill.
  const reel = hold(t, 0, .18, .22, .42) - .8 * hold(t, .3, .5, .52, .75), sink = drop((t - .53) / .42), open = smooth((t - .3) / .6)
  const slide = smooth((t - .44) / .5), thud = bounce(t, 1.0, .12), lie = drop((t - 1.02) / .38), knock = bounce(t, 1.5, .1)
  p.move('heart', -1.3 * reel, -.55)
  p.turn('heart', -22 * sink + 2 * thud, 0, 7 * reel)
  p.land(sink, /heart/)
  for (const s of sides) {
   motion.wing(p, s, 8 * Math.abs(reel) + 66 * open + 9 * thud, 1.1 * open)
   // The feathers sink until they lie on the floor.
   const own = RegExp('(wing|quill|tip)_' + side(s)), limp = smooth((t - .95) / .3)
   for (let pass = 0; pass < 5; pass++) p.turn('wing_' + side(s), 0, 0, -s * 5 * limp * max(-3, min(3, lowest(p, own))))
  }
  motion.tail(p, 6 * Math.abs(reel) - 12 * sink + 26 * smooth((t - 1) / .3) - 3 * bounce(t, 1.36, .1), 0, open)
  p.move('neck', 0, .8 * lie, -4.4 * lie)
  p.turn('neck', 6 * Math.abs(reel) - 6 * sink - 40 * lie + 2 * knock)
  const face = [6 * Math.abs(reel) - 6 * sink - 4 * lie + 4 * knock, -14 * lie, 10 * reel - 9 * lie]
  level(p, 'head', ...face)
  p.turn('jaw', -4 * hold(t, .8, .95, 1.2, 1.45))
  if (lie) for (let pass = 0; pass < 4; pass++) {
   p.turn('neck', max(-14, min(14, 6 * lie * (.9 * knock - lowest(p, /head|jaw|hackle/)))))
   level(p, 'head', ...face)
  }
  motion.scarf(p, 12 * lie + 30 * drop((t - 1.35) / .3) - 5 * bounce(t, 1.72, .1), 2 * lie)
  for (const s of sides) p.move('scarf_' + side(s), 0, 0, 1.8 * lie)
  // The spanner slips out sideways, falls flat and spins to a stop.
  const free = (t - .85) / .4, out = smooth(free), fall = drop(free), clank = 1.3 * hold(t, 1.25, 1.32, 1.33, 1.42)
  const held = world(p, 'head', grip), goal = [12, 1, -22], y = held[1] + (goal[1] - held[1]) * fall
  if (free > 0) {
   level(p, 'spanner', face[0] + (90 - face[0]) * out, face[1] * (1 - out) + 62 * smooth((t - .85) / .8), face[2] + (7 - face[2]) * out + 12 * clank * (1 - out))
   carry(p, 'spanner', 'head', grip, [held[0] + (goal[0] - held[0]) * out, y, held[2] + (goal[2] - held[2]) * smooth(2 * free)])
   const [x, , z] = world(p, 'spanner', grip), sunk = clank - lowest(p)
   if (fall === 1 || sunk > 0) {
    p.pose.spanner.position = [0, 0, 0]
    carry(p, 'spanner', 'head', grip, [x, y + sunk, z])
   }
  }
  lids(p, 1 - .5 * hold(t, 0, .18, .3, .6) - smooth((t - 1.2) / .45))
  // The feet roll over their toes and drag back until the legs lie straight behind the rump.
  legs.forEach(({chain, bend}) => place(p, chain, {bend, z: 23 * slide, pitch: -165 * smooth(1.15 * slide)}))
 }
}
