import {sides} from '../kit.mjs'
import {ramps, noise, pick, rim, metal, molten} from '../brushes.mjs'
import {wave, breath, smooth, hold, bounce, ring, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, paced} from '../gait.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, slate, steel, red, lava, gold} = ramps
const {sin, cos, atan2, asin, abs, min, max, PI} = Math
const degrees = 180 / PI

// The shell fans out from the middle band like roof tiles from a ridge: every plate slides under the one above it.
// Each segment has its depth, its centre, its tilt, the width of the top plate, the length of the slanted plates,
// the height of the top and the height of the side plates.
const shell = [
 {d: 7, z: -6.8, tilt: -21, top: 6, slope: 6, y: 14.3, h: 6},
 {d: 5, z: -2.3, tilt: -8, top: 8, slope: 6, y: 15.5, h: 6},
 {d: 5, z: 2, tilt: 0, top: 8, slope: 7, y: 16.5, h: 7},
 {d: 5, z: 6.3, tilt: 8, top: 8, slope: 6, y: 15.5, h: 6},
 {d: 7, z: 10.8, tilt: 23, top: 6, slope: 6, y: 14.1, h: 6}
]

export function model(creature) {
 const {bone, box} = creature('ingot_armadillo', {
  story: 'It collects fresh ingots and keeps them warm on its back. Counting them is the only way to make it sit still.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.3}, yaw: .78, pitch: .28
 })
 // A box inside a frame that is tilted as a whole around the height `py` and the depth `pz`.
 const tilted = (tilt, py, pz) => (paint, x, y, z, w, h, d, roll = 0) => {
  const [sp, cp, sr, cr] = [sin(tilt / degrees), cos(tilt / degrees), sin(roll / degrees), cos(roll / degrees)]
  box(paint, x, py + cp * (y - py) - sp * (z - pz), pz + sp * (y - py) + cp * (z - pz), w, h, d, {
   pitch: atan2(sp * cr, cp) * degrees, yaw: asin(-sp * sr) * degrees, roll: atan2(cp * sr, cr) * degrees
  })
 }

 bone('heart', 0, 9, 2, null)
 box('dilloCore', 0, 9.5, 2, 10, 4, 20)
 box('dilloBelly', 0, 5.5, 2, 2, 4, 18)
 box('dilloBelly', 0, 5.5, 2, 10, 4, 4)

 shell.forEach(({d, z, tilt, top, slope, y, h}, i) => {
  bone('band_' + i, 0, 8, i === 2 ? 2 : i < 2 ? 0 : 4)
  const paint = i % 4 ? 'dilloPlate' : 'dilloShield', end = Math.sign(2 - i), part = tilted(tilt, y - 1, z), cut = slope / Math.SQRT2, half = top / 2 + cut
  part(`${paint}:${end}:0`, 0, y - 1, z, top, 2, d)
  for (const s of sides) {
   part(`${paint}:${end}:1`, s * (half - cut / 2 - Math.SQRT1_2), y - cut / 2 - Math.SQRT1_2, z, slope, 2, d, -s * 45)
   part(`${paint}:${end}:2`, s * (half - 1), y - cut - h / 2, z, 2, h, d)
  }
  if (i === 2) {
   box('iron', 0, 16.7, 2, 11, 1, 13)
   for (const e of sides) {
    box('red', 0, 17, 2 + e * 7, 10, 2, 1)
    box('iron', 0, 15.4, 2 + e * 5.6, 8, 2, 2)
   }
  }
 })

 const ingot = (x, y, z, turn) => {
  box('dilloGold', x, y, z, 10, 2, 4, turn)
  box('dilloGold', x, y + 1.5, z, 8, 1, 2, turn && {...turn, pivot: [x, y, z]})
 }
 bone('hoard', 0, 17.2, 2, 'band_2')
 for (const e of [-1, 0, 1]) ingot(0, 18.2, 2 + e * 4.2)
 bone('hoard_top', 0, 20.2, 2, 'hoard')
 ingot(-.3, 21.2, -.1, {yaw: 2})
 ingot(.4, 21.2, 4.2, {yaw: -9})
 box('dilloStrap', 0, 23.6, 2, 2, 1, 7)
 for (const e of sides) box('dilloStrap', 0, 20.8, 2 + e * 5, 2, 7, 1, {pitch: -e * 32})
 box('dilloBuckle', 0, 20.4, -3.6, 4, 3, 1, {pitch: 32})

 bone('neck', 0, 9, -7)
 box('iron', 0, 8.5, -9, 4, 3, 5)
 bone('head', 0, 9.5, -10, 'neck')
 box('iron', 0, 8.7, -12.5, 10, 6, 6)
 box('dilloSnout', 0, 7.3, -17.1, 6, 4, 4)
 box('dilloSnout', 0, 6.5, -20.7, 4, 3, 4)
 box('dilloNose', 0, 7.7, -22.9, 3, 2, 2)
 box('dilloVisor', 0, 12, -12.4, 12, 2, 6, {pitch: -10})
 box('dilloVisor', 0, 12, -12.8, 8, 2, 9, {pitch: -10})
 box('dilloVisor', 0, 13.5, -12.2, 5, 1, 5, {pitch: -10, pivot: [0, 12, -12.8]})
 box('steel', 0, 9.9, -17.8, 4, 1, 5, {pitch: -16})
 for (const s of sides) box('dilloEye', s * 4.2, 8.4, -14.8, 3, 3, 3)
 for (const s of sides) {
  const lean = {yaw: -s * 24, roll: -s * 14, pivot: [s * 3.2, 12, -9.8]}
  bone('ear_' + side(s), s * 3.2, 12, -9.8, 'head')
  box('dilloEar', s * 3.2, 14.8, -9.8, 5, 3, 1, lean)
  box('dilloEar', s * 3.2, 14.8, -10.1, 3, 5, 1, lean)
 }

 // The knees of the front legs bend forward and the hocks backward, by `e`.
 for (const s of sides) for (const [name, z, e] of [['front', -4.4, -1], ['rear', 8.4, 1]]) {
  const x = s * 3.2, end = '_' + name + '_' + side(s)
  bone('leg' + end, x, 8.5, z)
  box('iron', x, 8.3, z + e * .3, 3, 4, 3)
  bone('shin' + end, x, 5, z + e * 1.6, 'leg' + end)
  box('red', x, 3.8, z + e * .8, 3, 3, 3)
  bone('foot' + end, x, 2, z, 'shin' + end)
  box('slate', x, 1, z - .6, 4, 2, 5)
  for (const c of sides) box('ivory', x + c, .5, z - 3.2, 1, 1, 1)
 }

 bone('tail_0', 0, 8.5, 13)
 box('iron', 0, 8.3, 14.4, 4, 4, 4, {pitch: 10})
 box('steel', 0, 8.1, 15.2, 6, 5, 3, {pitch: 10})
 bone('tail_1', 0, 7.3, 17.4, 'tail_0')
 box('iron', 0, 7.1, 18, 3, 3, 4, {pitch: 18})
 box('steel', 0, 6.8, 19, 5, 4, 3, {pitch: 18})
 bone('tail_2', 0, 5.8, 21, 'tail_1')
 box('iron', 0, 5.8, 21.6, 2, 2, 4, {pitch: 10})
 box('steel', 0, 5.6, 22.4, 4, 3, 2, {pitch: 10})
 box('slate', 0, 5.6, 24.1, 2, 2, 2)
 box('ivory', 0, 5.6, 25.6, 1, 1, 2)
}

// Distance of a texel from the front end of a face, or undefined where the face has no front end.
const along = ({side, x, y, W, H}) => side === 0 ? W - 1 - x : side === 2 ? x : side > 3 ? H - 1 - y : undefined
export const styles = {
 // A steel plate whose tucked end glows: `end` 1 is the rear end, -1 the front end, 0 a plate with two free lips.
 dilloPlate(f, end, part) {
  const at = along(f)
  // The ends where a slanted plate meets a side plate stay plain, or their seams would show as specks.
  if (at === undefined || f.side === 5 || part === (f.side < 4 ? 1 : 2)) return metal(steel, 2, f)
  const depth = f.side > 3 ? f.H : f.W, k = end > 0 ? depth - 1 - at : at
  const heat = part === 0 ? 1.4 + abs(f.x + .5 - f.W / 2) * .5 : part === 1 ? 3.6 : 3.8 + f.y * .25
  const lip = 2 + (part === 2 ? Math.floor(f.y / 4) : 0)
  if (end && k < lip) return molten(f, heat)
  if (end && k === lip) return iron[noise(f.x, f.y, f, 3) > .5 ? 1 : 0]
  // One bolt holds each side plate of the middle bands.
  if (part === 2 && f.W === 5 && at === 2 && f.y >= f.H - 3 && f.y < f.H - 1) return f.y === f.H - 3 ? steel[5] : steel[0]
  return metal(steel, 3, f)
 },
 // The shoulder and rump shields carry a red enamel panel in the steel frame, with a rivet in each corner.
 dilloShield(f, end, part) {
  const at = along(f), {x, y, W, H} = f
  if (at === undefined || f.side === 5) return metal(steel, 2, f)
  const depth = f.side > 3 ? H : W, k = end > 0 ? depth - 1 - at : at, across = f.side > 3 ? x : y, span = f.side > 3 ? W : H
  const inside = min(k - 3, depth - 2 - k), edge = min(across - 1, span - 2 - across)
  if (span < 4 || inside < 0 || edge < 0) return styles.dilloPlate(f, end, part)
  return metal(red, inside || edge ? 3 : 2, f)
 },
 dilloGold(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side)
  if (side === 4) return pick(gold, H < 3 ? (x === 0 || n > .55 ? 5 : 4) : rim(f) === 0 ? (n > .7 ? 5 : 4) : n > .4 ? 3 : 2)
  if (side === 5) return pick(gold, (x + y) % 5 ? 0 : 1)
  return pick(gold, (y === 0 ? 3 : y === H - 1 ? 0 : 1) + (n > .6 ? 1 : 0))
 },
 dilloCore(f) {
  const {x, y, W, H, side} = f
  if (side === 1 || side === 3) return metal(iron, y === H - 1 ? 2 : 1, f)
  if (side < 4) return y === H - 1 ? molten(f, 4.4 - abs(x + .5 - W / 2) * .2) : metal(iron, 1, f)
  return metal(iron, 2, f)
 },
 dilloBelly: f => f.side === 5 && f.y % 4 === 3 ? iron[0] : metal(iron, 2, f),
 dilloVisor(f) {
  const dx = f.x - 1, dy = f.y - 1
  if (f.side === 4 && f.W === 5 && dx >= 0 && dx < 3 && dy >= 0 && dy < 3 && dx + dy < 4) return dx < 2 && dy < 2 ? steel[dx + dy ? 4 : 5] : steel[0]
  return metal(steel, 3, f)
 },
 dilloSnout: f => (f.side === 0 || f.side === 2) && f.y === f.H - 2 ? iron[3] : metal(slate, 2, f),
 dilloNose: f => f.side === 1 && f.y === 1 && f.x !== 1 ? iron[0] : metal(iron, 1, f),
 dilloEye(f) {
  const {x, y, W, H, side} = f
  if (side > 2) return iron[(x + y) % 2]
  if (y === 0 && x === (side === 0 ? W - 1 : 0)) return lava[6]
  return lava[y === H - 1 ? 3 : 5]
 },
 dilloBuckle: f => f.side === 1 && rim(f) > 0 ? iron[f.x % 2] : metal(steel, 3, f),
 dilloStrap: f => pick(iron, (f.x + f.y) % 4 === 0 ? 0 : 2 + (noise(f.x, f.y, f) > .6 ? 1 : 0)),
 // Two crossed boxes make one round ear, so only the ends of each box are dark.
 dilloEar({x, y, W, H, side}) {
  const edge = W > H ? x === 0 || x === W - 1 : y === 0 || y === H - 1
  return side === 1 && !edge ? red[y > H / 2 ? 2 : (x + y) % 3 ? 4 : 3] : iron[side === 1 ? 2 : 2 + (x + y) % 2]
 }
}

const legs = quadruped({beat: 'trot'})
const gait = {reach: 6, duty: .6, lift: 1.6, peel: 16, curl: 6, toe: 6}
const bands = [0, 1, 2, 3, 4]
const tail = [0, 1, 2].map(i => 'tail_' + i)

// Rolls the bands toward a ball and tucks the head and the tail under them.
function curl(p, k, tuck = k, rear = k) {
 for (const i of bands) p.turn('band_' + i, [-13, -5, 0, 5, 13][i] * k)
 p.turn('neck', -9 * tuck)
 p.turn('head', -20 * tuck)
 p.move('tail_0', 0, -k)
 tail.forEach((name, i) => p.turn(name, [10, 14, 20][i] * rear))
}
function ears(p, pitch, right = 0, left = right) {
 p.turn('ear_right', pitch, 0, right)
 p.turn('ear_left', pitch, 0, -left)
}
// The two layers of the hoard hop up from the cradle and never sink into it.
function chime(p, low, top, tilt = 0) {
 p.move('hoard', 0, max(0, low))
 p.move('hoard_top', 0, max(0, top))
 p.turn('hoard_top', 0, tilt)
}

export const motion = {
 clips: [
  {key: 'idle', length: 6, loop: true}, {key: 'walk', length: .5, loop: true, extra: paced(.5, gait)},
  {key: 'rattle', length: 3, gesture: true}, hit, death(2.6)
 ],
 // It sniffs along the floor, then looks back over its shoulder and nods once for every bar it counts.
 idle(p, u) {
  const t = 6 * u, sniff = hold(u, .04, .13, .3, .39), look = hold(u, .47, .56, .82, .92), air = breath(3 * u)
  const nod = [3.65, 4.05, 4.45].reduce((sum, at) => sum + bounce(t, at, .16), 0)
  p.move('heart', .5 * wave(u, .1), -.35 + .25 * air - .5 * sniff, .3 * sniff)
  p.turn('heart', -1.5 * sniff + look, -8 * look, 1.2 * wave(u, .1))
  for (const i of bands) p.move('band_' + i, 0, .4 * breath(3 * u - i * .1))
  p.move('neck', 0, 0, -2.9 * look)
  p.turn('neck', -7 * sniff + 3 * look, 4 * sniff * wave(u, .04, 4) - 18 * look)
  p.turn('head', -9 * sniff + 1.2 * sniff * wave(u, 0, 24) + 9 * look - 7 * nod, 5 * sniff * wave(u, .1, 4) - 23 * look, 5 * look)
  const flick = 16 * ring(t, .5, 4, 5) + 14 * ring(t, 3.2, 4, 5)
  ears(p, -6 * sniff + 14 * look, 14 * ring(t, 1.5, 4, 5), flick)
  tail.forEach((name, i) => p.turn(name, 1.5 * wave(u, i * .1, 3), (3 + i) * wave(u, .1 + i * .08) + (2 + i) * look))
  stand(p, legs)
 },
 // A quick low trundle: the body dips after each landing and the shell passes the bump on to the rump and the tail.
 walk(p, u) {
  const sway = wave(u, .08), dip = (at = 0) => breath(2 * u - .12 - at)
  p.move('heart', .5 * sway, -.75 + .6 * dip())
  p.turn('heart', 1.2 * wave(u, .1, 2), 2.5 * wave(u, .2), 2.4 * sway)
  for (const i of bands) p.move('band_' + i, 0, .45 * breath(2 * u - .1 - i * .12))
  p.turn('neck', -2 - 1.5 * wave(u, .2, 2), -2 * wave(u, .2))
  p.turn('head', -2 + 2 * wave(u, .3, 2), -2 * wave(u, .25), -2 * sway)
  ears(p, 5 * wave(u, .42, 2))
  chime(p, .35 * dip(.3), .5 * dip(.42), 1.5 * wave(u, .35))
  tail.forEach((name, i) => p.turn(name, 2 + 2 * wave(u, .25 + i * .1, 2), (5 + 2 * i) * wave(u, .3 + i * .12)))
  walk(p, u, legs, gait)
 },
 // It hunches into half a ball and shakes until the hoard chimes, then peeks out to both sides and unrolls.
 rattle(p, u) {
  const t = 3 * u, up = hold(t, 0, .22, .26, .5), k = hold(t, .22, .52, 2.35, 2.85), shake = hold(t, .55, .7, 1.25, 1.5)
  const peek = hold(t, 1.5, 1.72, 2.3, 2.7), look = hold(t, 1.75, 1.88, 2.0, 2.16) - hold(t, 2.0, 2.16, 2.34, 2.62)
  const beat = (at = 0) => sin(2 * PI * 6 * (t - .55 - at))
  p.move('heart', 0, .5 * up - .6 * k)
  p.turn('heart', 4 * up, 3 * shake * beat(.03), 5 * shake * beat())
  curl(p, k, .76 * k - .56 * peek, .1 * k)
  p.turn('head', 8 * up, 18 * look, 4 * look)
  p.move('neck', 0, 0, -2 * peek)
  p.turn('neck', 0, 14 * look)
  ears(p, 8 * up - 14 * k + 12 * peek, 5 * shake * beat(.06), -5 * shake * beat(.06))
  chime(p, 1.1 * shake * abs(beat(.05)), 1.3 * shake * abs(beat(.09)), 5 * shake * beat(.08))
  tail.forEach((name, i) => p.turn(name, 0, [12, 40, 44][i] * hold(t, .25, .6 + i * .05, 2.3 + i * .05, 2.85) + (2 + i) * shake * beat(.05 + i * .03)))
  stand(p, legs)
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, .95), t = .4 * u
  p.move('heart', 0, -1.1 * k, 1.6 * k)
  p.turn('heart', 3 * k, 0, 5 * ring(t, 0, 4, 7) * (1 - smooth((u - .7) / .3)))
  curl(p, .6 * k, .5 * k, .2 * k)
  ears(p, -14 * k)
  chime(p, 1.8 * breath(min(1, max(0, (u - .12) / .62))), 1.4 * breath(min(1, max(0, (u - .2) / .7))), 5 * k)
  stand(p, legs)
 },
 // Startled, it springs up, lands on its belly as a ball and rolls onto its side. The hoard slides off ahead of it.
 death(p, u) {
  const t = 2.6 * u, jolt = hold(t, 0, .1, .14, .3), leap = min(1, max(0, (t - .28) / .36)), k = smooth((t - .28) / .3), wrap = smooth((t - .85) / .4)
  // It tips past its side and rocks back and forth twice.
  const tip = -98 * min(1, max(0, (t - .42) / .83)) ** 1.6, rock = (at, time) => smooth((t - at) / time)
  const roll = tip + 24 * rock(1.25, .28) - 21 * rock(1.53, .24) + 8 * rock(1.77, .2) - 3 * rock(1.97, .18)
  const limp = smooth((t - 1.9) / .4)
  p.move('heart', -6 * leap - 7 * roll / degrees, -1.2 * jolt, 1.2 * jolt)
  p.turn('heart', 4 * jolt, 0, roll)
  curl(p, k, .25 * k + .75 * wrap, .2 * k + .8 * wrap)
  p.turn('head', 8 * jolt - 14 * wrap, -3 * limp)
  ears(p, -10 * jolt - 12 * k)
  tail.forEach((name, i) => p.turn(name, (8 + 6 * i) * wrap, 6 * limp))
  const thud = breath(min(1, max(0, (t - .64) / .16))), slide = min(1, max(0, (t - .98) / .38)) ** 1.6
  chime(p, 1.2 * thud, thud + 1.5 * breath(min(1, max(0, (t - 1.36) / .22))), 7 * smooth((t - 1.36) / .2))
  if (t < .28) stand(p, legs)
  else {
   for (const {s, end} of legs) {
    const e = end === 'front' ? 1 : -1, name = end + '_' + side(s)
    p.turn('leg_' + name, e * 34 * k)
    p.turn('shin_' + name, e * -80 * k)
    p.turn('foot_' + name, e * 30 * k)
   }
   p.land(smooth((t - .28) / .3), /^(?!hoard)/)
   p.move('heart', 0, 22 * leap * (1 - leap))
  }
  // `x` and `y` lead from the cradle to the resting place of the pile, in the frame of the rolled body.
  const a = roll / degrees, [dx, dy] = p.pose.heart.position, [x, y] = [22 - dx, -9 - dy + 1.2 * breath(min(1, max(0, (t - 1.36) / .16)))]
  p.move('hoard', slide * (x * cos(a) + y * sin(a)), slide * (y * cos(a) - x * sin(a) - 8.2))
  p.turn('hoard', 0, 0, -roll * slide)
 }
}
