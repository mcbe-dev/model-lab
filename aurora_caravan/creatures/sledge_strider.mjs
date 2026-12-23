import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {color} from '../paint.mjs'
import {drawn, shade, hash, ramp as tones} from '../coat.mjs'
import {transforms} from '../rig.mjs'
import {gait, whole} from '../limbs.mjs'
import {wave, ramp, hold, hit, death, blink, plume, quiet} from '../moves.mjs'
import {puffs} from '../machines/parts.mjs'

const {min, max, hypot, acos, atan2, sin, cos, exp, PI} = Math
const stock = name => f => color(name, f)
const border = ({x, y, W, H}) => min(x, y, W - 1 - x, H - 1 - y)

const metal = {
 B: ['brass', 4], b: ['brass', 3], n: ['brass', 2], m: ['brass', 1],
 o: ['cloth', 3], h: ['cloth', 4], H: ['cloth', 5], d: ['cloth', 2], D: ['cloth', 1],
 w: ['fur', 5], W: ['fur', 6], v: ['fur', 3],
 k: ['strap', 0], i: ['strap', 1], s: ['strap', 2], S: ['strap', 3], L: ['strap', 4]
}
const badge = drawn(stock('livery'), {0: `
 BbhhhhhhhbB
 bohhoWoooob
 hhoWoWoWood
 hhoowWwoodd
 ooovowovodd
 noooovooddm
 mnddddDDDnm`, 2: `
 BbhhhhhhhbB
 bohhoWoooob
 hhoWoWoWood
 hhoowWwoodd
 ooovowovodd
 noooovooddm
 mnddddDDDnm`}, metal)
const glass = f => {
 const edge = border(f)
 if (f.side === 0 || f.side === 2) {
  // Cooling slots with a rivet in every corner.
  if (edge) return shade('strap', f.y % 2 ? 0 : 3 - (f.y > 5))
  return (f.x === 0 || f.x === f.W - 1) && (f.y === 1 || f.y === f.H - 2) ? shade('brass', 3) : shade('strap', f.y === 0 ? 4 : f.y === f.H - 1 ? 1 : 2)
 }
 if (f.side !== 1) return color('stove', f)
 if (edge < 2) return shade('strap', f.y === 0 || f.x === 0 ? 4 : edge ? 2 : 3)
 return shade('black', (f.x + f.y) % 9 < 2 ? 2 : (f.x + f.y) % 9 === 4 ? 1 : 0)
}
const pane = drawn(stock('orb'), {1: `
 WWG
 WGg
 ggg
 ttt`}, {W: ['glow', 4], G: ['glow', 3], g: ['glow', 2], t: ['glow', 1]})
const bezel = f => shade('brass', (f.x + f.y) % 3 === 0 ? 4 : f.side === 4 || f.y === 0 && f.side < 4 ? 3 : f.side === 5 ? 1 : 2)
// Dark hip beams with a rivet at every fourth texel and hazard stripes on the back.
const housing = f => {
 const {side, x, y, W, H} = f, edge = border(f)
 if (side === 0 || side === 2) return edge ? shade('strap', edge === 1 ? 1 : 0) : shade('strap', y === 0 ? 4 : y === H - 1 ? 1 : 3)
 if (side === 3 && edge && x > 3 && x < W - 4) return (x + y) % 4 < 2 ? shade('cloth', 5 - y) : shade('fur', 7 - y)
 if (side < 4 && y === 1 && x % 4 === 1) return shade('brass', 3)
 return shade('strap', (y === 0 ? 3 : y === H - 1 ? 0 : 1) + (hash(x >> 1, y >> 1, side) > .7 ? 1 : 0))
}
const hub = drawn(stock('brass'), {0: `
 BBb
 bkn
 nmm`, 2: `
 BBb
 bkn
 nmm`}, metal)
const thigh = f => {
 const {side, x, y, W, H} = f
 if (side === 1 || side === 3) return x === 1 && y && y < H - 1 ? shade('cloth', y < 3 ? 4 : 3) : shade('strap', 1 + (y === 0 ? 1 : 0))
 if (side > 3) return shade('strap', (side === 4 ? 2 : 0) + (x === 0 ? 1 : 0))
 if (x === 0 || x === W - 1) return shade('strap', 2)
 if (y === 0) return shade('cloth', 5)
 return y === H - 1 ? shade('cloth', x % 3 === 1 ? 1 : 2) : shade('cloth', x % 4 === 2 ? 4 : 3)
}
const joint = drawn(stock('brass'), {0: `
 bBBb
 Bksn
 bkin
 nnmm`, 2: `
 bBBb
 Bksn
 bkin
 nnmm`}, metal)
const strut = f => shade('strap', f.side > 3 ? (f.side === 4 ? 3 : 0) + f.x % 2 : 1 + (f.y === 0 ? 2 : 0) - (f.y === f.H - 1 ? 1 : 0) + (f.x % 4 === 3 ? 1 : 0))
const coil = f => {
 const along = f.side > 3 ? f.y : f.x
 if (f.side === 1 || f.side === 3) return shade('strap', border(f) ? 1 : 2)
 return along % 2 ? shade('strap', 0) : shade('brass', f.side === 4 || f.y === 0 ? 4 : f.y === f.H - 1 || f.side === 5 ? 1 : 3)
}
const shoe = drawn(stock('plank'), {4: `
 yyyyy
 yxxxy
 yWWWy
 yxxxy
 yxxxy
 yWWWy
 yxxxy`}, {y: ['wood', 4], x: ['wood', 1], W: ['fur', 4]})
const ram = f => shade('cloth', (f.side === 4 || f.side < 4 && f.y === 0 ? 4 : 3) - (f.side === 5 ? 2 : 0) - ((f.side > 3 ? f.y : f.x) % 4 === 3 ? 1 : 0))
const toe = drawn(stock('plank'), {4: `
 yxxxy
 BBBBB
 BnBnB`, 1: 'bbbbd'}, {y: ['wood', 4], x: ['wood', 1], B: ['cloth', 4], b: ['cloth', 3], d: ['cloth', 2], n: ['brass', 3]})
const pin = f => f.side === 0 || f.side === 2 ? shade('brass', f.x === 1 ? 4 : f.y ? 1 : 3) : shade('strap', (f.side === 4 ? 3 : 1) + (f.y ? 0 : 1))
// The crate: pale boards in a dark frame, with brass corners on the two free ends.
const boards = tones('6e4d36 8d6646 a87f58 bf9a70')
const cargo = f => {
 const {side, x, y, W, H} = f, edge = border(f)
 if (side > 3) return shade('wood', x % 3 ? 3 : 1)
 if (side % 2 && min(x, W - 1 - x) + min(y, H - 1 - y) < 2) return shade('brass', y < 2 ? 3 : 1)
 if (!edge) return shade('wood', y === 0 ? 2 : 1)
 return y % 3 === 0 ? shade('wood', 1) : shade(boards, (y % 3 === 1 ? 3 : 2) - (hash(x >> 1, y, side) > .7 ? 1 : 0))
}
const belt = f => shade('strap', (f.side === 4 ? 3 : 1) + (f.y % 3 === 1 ? 2 : 0))
// A slotted steel grate in an enamel frame closes the back of the stove.
const grate = f => {
 const {side, x, y, W, H} = f, edge = border(f)
 if (side !== 3) return shade('cloth', side > 3 ? (side === 4 ? 4 : 1) + (x % 4 === 3 ? 1 : 0) : y === 0 ? 4 : y > H - 3 ? 2 : 3)
 if (min(x, W - 1 - x) + min(y, H - 1 - y) < 1) return shade('brass', 3)
 if (!edge) return shade('cloth', y === 0 ? 4 : y === H - 1 ? 1 : 3)
 return shade('strap', y % 2 ? 0 : 4 - (y >> 2))
}

// Joints of a leg as height and distance from the middle of the body. The knees
// point away from it, so a front and a hind leg mirror each other.
const middle = .5, wide = 7.5
const hip = [15, 5], knee = [9.8, 11], ankle = [2.6, 8.5], upper = [12.2, 5.4], lower = [6, 8.4]
const ends = [['front', -1], ['rear', 1]]
const toward = (from, to, length) => from.map((v, i) => v + (to[i] - v) * length / hypot(to[0] - from[0], to[1] - from[1]))

export function model(creature) {
 const {bone, box, beam} = creature('sledge_strider', {
  story: 'A brass walker on four snowshoes hauls the heavy crates across the crevasse field. The aurora light on its mast shows how much steam is left.',
  role: 'Creature', health: 30, collision: {width: 1.2, height: 1.9}, yaw: .62, pitch: .2,
  paints: {badge, glass, pane, bezel, housing, hub, thigh, joint, strut, coil, shoe, ram, toe, pin, cargo, belt, grate}
 })
 bone('heart', 0, 15, middle, 'root')
 box('stove', 0, 19.5, .5, 12, 10, 13)
 for (const s of sides) box('badge', s * 6.2, 20.6, .5, 1, 7, 11)
 box('livery', 0, 25.5, .5, 13, 2, 13)
 for (const [, e] of ends) box('housing', 0, hip[0], middle + e * hip[1], 18, 4, 5)
 box('grate', -1.6, 20.2, 7.2, 8, 7, 2)
 box('snow', 1.6, 26.8, -4, 7, 1, 3)
 box('iron', 4.4, 24, 8.6, 3, 12, 3)
 box('brass', 4.4, 19, 8.2, 4, 3, 4)
 box('brass', 4.4, 30.6, 8.6, 4, 2, 4)
 puffs(bone, box, 'steam', 4.4, 33, 8.6)
 // The lamp is what shorts out when the walker takes a blow.
 puffs(bone, box, 'spark', -6.4, 36.6, -5.8, 'aurora', [2, 1, 1])

 bone('head', 0, 19.5, -7)
 box('iron', 0, 19.5, -6.4, 9, 8, 3)
 box('glass', 0, 19.5, -9.6, 13, 10, 5)
 for (const e of sides) box('bezel', 0, 19.5 + e * 3.5, -12.3, 11, 1, 1)
 for (const s of sides) box('bezel', s * 5, 19.5, -12.3, 1, 6, 1)
 box('livery', 0, 25.6, -11, 14, 2, 6)
 box('snow', 0, 27.4, -10.7, 12, 2, 5)
 box('chevron', 0, 13.7, -10, 9, 2, 4)
 bone('eyes', 0, 19.5, -12, 'head')
 for (const s of sides) box('pane', s * 2, 19.5, -11.9, 3, 4, 1)

 bone('crate', 1.2, 26.5, 2.4)
 box('cargo', 1.2, 29.9, 2.4, 8, 7, 8)
 box('belt', 1.2, 29.8, 2.4, 9, 7, 2)
 box('hub', 1.2, 30.2, 2.4, 10, 3, 3)
 box('snow', 1.2, 34.2, 2.4, 10, 2, 9)

 bone('mast', -4.6, 26.5, -4.2)
 box('steel', -4.6, 28.6, -4.2, 1, 6, 1)
 box('brass', -4.6, 32, -4.2, 4, 1, 4)
 box('iron', -4.6, 34, -4.2, 2, 3, 2)
 box('brass', -4.6, 36, -4.2, 4, 1, 4)
 bone('light', -4.6, 34, -4.2, 'mast')
 box('aurora', -4.6, 34, -4.2, 3, 3, 3)
 bone('beacon', -4.6, 34, -4.2, 'mast')
 box('iron', -4.6, 34, -2.6, 4, 3, 1)
 bone('collar', -4.6, 26.5, -4.2)
 box('iron', -4.6, 28.6, -4.2, 2, 5, 2)

 for (const s of sides) for (const [end, e] of ends) {
  const limb = end + '_' + side(s), at = ([y, z], x = wide) => [s * x, y, middle + e * z]
  bone('leg_' + limb, ...at(hip), 'heart')
  box('hub', ...at(hip, 9.3), 1, 3, 3)
  beam('thigh', at(hip), at(knee), 3, 3)
  bone('ram_' + limb, ...at(upper), 'leg_' + limb)
  beam('ram', at(upper), at(toward(upper, lower, 4)), 2, 2)
  bone('shin_' + limb, ...at(knee), 'leg_' + limb)
  box('joint', ...at(knee), 4, 4, 4, {pitch: -e * 20})
  beam('strut', at(knee), at(ankle), 2, 3)
  beam('coil', at(toward(ankle, knee, .6)), at(toward(ankle, knee, 3.6)), 4, 4)
  bone('rod_' + limb, ...at(lower), 'shin_' + limb)
  beam('steel', at(lower), at(toward(lower, upper, 5)), 1, 1)
  bone('paw_' + limb, ...at(ankle), 'shin_' + limb)
  const [x, , z] = at(ankle)
  box('pin', x, 2, z, 3, 2, 3)
  box('shoe', x, .5, z, 5, 1, 7)
  box('toe', x, 1.1, z - 4.4, 5, 1, 3, {pitch: 24})
 }
}

const turned = (from, to) => atan2(-to[1], -to[0]) - atan2(-from[1], -from[0])
const minus = (a, b) => a.map((v, i) => v - b[i])
const swung = ([y, z], a) => [y * cos(a) + z * sin(a), z * cos(a) - y * sin(a)]
const long = [hypot(...minus(knee, hip)), hypot(...minus(ankle, knee))]
const opening = reach => acos(max(-1, min(1, (long[0] ** 2 + long[1] ** 2 - reach ** 2) / 2 / long[0] / long[1])))
const straight = opening(hypot(...minus(ankle, hip)))
const body = [{name: 'root', pivot: [0, 0, 0]}, {name: 'heart', pivot: [0, 15, middle], parent: 'root'}]
// A ram on the thigh and its rod on the shin have to point at each other. The legs
// are solved later, so this works out how far each knee is going to bend.
function rams(p) {
 const {root, heart} = whole(p.pose), place = transforms(body, {root, heart}).heart
 for (const s of sides) for (const [end, e] of ends) {
  const limb = end + '_' + side(s), {at} = p.stance[limb] ?? {at: [0, 0, 0]}
  const top = place([s * wide, hip[0], middle + e * hip[1]])
  const bend = opening(hypot(s * wide + at[0] - top[0], ankle[0] + at[1] - top[1], middle + e * ankle[1] + at[2] - top[2])) - straight
  // In the mirrored side view an opening knee swings the shin outward.
  const eye = knee.map((v, i) => v + swung(minus(lower, knee), bend)[i]), seat = knee.map((v, i) => v + swung(minus(upper, knee), -bend)[i])
  p.turn('ram_' + limb, -e * turned(minus(lower, upper), minus(eye, upper)) * 180 / PI)
  p.turn('rod_' + limb, -e * turned(minus(upper, lower), minus(seat, lower)) * 180 / PI)
 }
}

// A servo starts fast, runs a hair past its mark and stops. `steps` strings such
// moves together: each entry is a time in seconds, a target and a duration.
const servo = (t, at, time = .35) => {
 const x = max(0, t - at) / time
 return 1 - exp(-4.5 * x) * (cos(5 * x) + .9 * sin(5 * x))
}
const steps = (t, list) => list.reduce((sum, [at, to, time], i) => sum + (to - (i ? list[i - 1][1] : 0)) * servo(t, at, time), 0)
const steam = (p, u, cycles, strength, travel = [1, 11, 3]) => plume(p, 'steam', u, {cycles, strength, travel})

export const motion = {
 clips: [
  {key: 'idle', length: 4.8, loop: true}, {key: 'walk', length: 1.4, loop: true, rate: .47},
  {key: 'scan', length: 5.4, gesture: true}, hit(), death(2.6)
 ],
 limbs: {front: 1, rear: -1},
 soft: {mast: {freq: 3, damp: .3, limit: 9}},
 idle(p, u, t) {
  // The body levels itself: a tilt creeps in, a servo takes it out again.
  p.move('heart', steps(t, [[.5, .7], [2.1, -.6], [3.7, 0]]), steps(t, [[.5, -.7], [1.3, -.2], [2.1, -.9], [3.7, 0]]))
  p.turn('heart', steps(t, [[1.3, 1.6], [2.9, -1.2], [3.9, 0]]), 0, steps(t, [[.5, -1.8], [2.1, 1.6], [3.7, 0]]))
  p.turn('head', steps(t, [[1.3, -1.6], [2.9, 3], [3.9, 0]]), steps(t, [[.9, 15, .3], [2.3, -13, .4], [3.8, 0, .3]]))
  p.move('eyes', steps(t, [[.8, -.8, .15], [2.2, .8, .15], [3.7, 0, .15]]))
  p.turn('beacon', 0, steps(t, [[.3, 75], [1.5, -20], [2.7, -90], [3.9, 0]]))
  blink(p, t, [.85, 2.25, 3.2])
  steam(p, u, 2, .9 * hold(u, .5, .56, .84, .98))
  quiet(p, 'spark')
  rams(p)
 },
 walk(p, u) {
  gait(p, u, {stride: 8, rise: 3.6, duty: .76, peel: 10, land: 6, tuck: 0})
  // The weight goes over the side that stands and away from the lifted corner.
  const lean = wave(u, -.25) - wave(u, -.25, 3) / 6, beat = u * 4 % 1, knock = exp(-3.5 * beat) * sin(2 * PI * beat)
  p.move('heart', -1.1 * lean, -.7 - .7 * knock, -.5 * wave(u, .26, 2))
  p.turn('heart', -1.2 * wave(u, .26, 2), 0, 2 * lean)
  p.turn('head', 1.2 * wave(u, .26, 2) - 2.4 * knock, 0, -1.4 * lean)
  p.turn('beacon', 0, 40 * wave(u))
  blink(p, 0, [])
  steam(p, u, 2, .9, [0, 8, 10])
  quiet(p, 'spark')
  rams(p)
 },
 scan(p, u, t) {
  p.move('heart', 0, steps(t, [[.25, .8, .2], [.5, -4.7, .5], [4.45, 0, .5]]), steps(t, [[.5, .8, .5], [4.45, 0, .5]]))
  p.turn('heart', steps(t, [[.5, 3, .5], [3.1, -3], [4.45, 0, .5]]), steps(t, [[1.6, 6], [2.35, -7, .45], [3.1, 4], [4.4, 0]]))
  p.move('mast', 0, steps(t, [[1, 5, .45], [4.2, 0, .4]]))
  const sweep = steps(t, [[1.6, 20], [2.35, -21, .45], [3.1, 11, .3], [4.4, 0]])
  p.turn('head', steps(t, [[.3, -5, .2], [.6, 2], [3.1, 6, .3], [3.65, -10, .2], [3.85, 4, .2], [4.05, -8, .2], [4.25, 0, .25]]), sweep)
  p.turn('beacon', 0, 2 * sweep)
  p.move('eyes', steps(t, [[1.5, .9, .15], [2.25, -.9, .15], [3, .5, .15], [4.4, 0, .15]]))
  const spot = hold(t, 3.1, 3.2, 3.4, 3.7)
  p.grow('light', 1 + .3 * spot)
  // The window narrows for the search and opens wide at the find.
  blink(p, t, [.4, 4.5], .45 * hold(t, 1.4, 1.6, 2.95, 3.05))
  if (spot) p.grow('eyes', 1 + .1 * spot, 1 + .25 * spot, 1)
  steam(p, u, 6, 1.3 * hold(t, .45, .6, 1.1, 1.5) + .8 * hold(t, 4.4, 4.55, 4.8, 5.3), [2, 9, 6])
  quiet(p, 'spark')
  rams(p)
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', -.8 * k, -1.2 * k, 2.4 * k)
  p.turn('heart', 8 * k, -4 * k, 3 * k)
  p.turn('head', -9 * k, 10 * k, 5 * k)
  p.turn('mast', 8 * k)
  blink(p, 0, [], .8 * k)
  p.grow('light', 1 - .6 * hold(u, .1, .25, .3, .5))
  plume(p, 'spark', u, {cycles: 1, strength: 1.3 * hold(u, 0, .1, .6, .95), travel: [5, 6, -4]})
  quiet(p, 'steam')
  rams(p)
 },
 death(p, u, t) {
  // One leg after another loses its pressure, and the body drops onto that corner.
  const fails = {front_right: .15, rear_left: .55, front_left: .9, rear_right: 1.15}, down = servo(t, .75, .5)
  p.move('heart', 0, steps(t, [[.15, -2.4], [.55, -5.6], [.9, -9], [1.15, -12.2]]))
  p.turn('heart', steps(t, [[.15, -7], [.55, 5], [.9, -2], [1.15, -1]]), 0, steps(t, [[.15, 6], [.55, -6], [.9, -4], [1.15, 1.5]]))
  for (const s of sides) for (const [end, e] of ends) {
   const limb = end + '_' + side(s), k = .45 * servo(t, fails[limb]) + .55 * down
   p.step(limb, s * 7.5 * k, .3 * k, e * 5.5 * k, 0, -s * e * 16 * k)
  }
  p.turn('head', steps(t, [[.2, -4], [.6, 5], [1.35, -1.5]]), steps(t, [[.6, -5], [1.35, 3]]), steps(t, [[1.35, 3]]))
  p.move('crate', steps(t, [[1.2, 1.2]]), 0, steps(t, [[1.2, .8]]))
  p.turn('crate', 0, steps(t, [[1.2, -9, .4]]))
  p.turn('mast', 0, 0, steps(t, [[1.25, 12, .45]]))
  // The window shuts to a line and then to a dot, and the beacon dies with it.
  const flicker = hold(t, .3, .4, .5, .6), line = .7 * flicker + ramp(t, .8, .95), dot = ramp(t, 1, 1.2)
  p.grow('eyes', 1 - .96 * dot, 1 - .9 * line - .06 * dot, 1 - .96 * dot)
  p.grow('light', 1 - .4 * flicker - .75 * ramp(t, .95, 1.15))
  steam(p, u, 5, 1.2 * hold(t, .1, .3, .9, 1.2) + 1.1 * hold(t, 1.4, 1.5, 1.7, 2.3), [2, 8, 5])
  plume(p, 'spark', u, {cycles: 3, strength: hold(t, .3, .4, .9, 1.1), travel: [4, 5, -3]})
  rams(p)
 }
}
