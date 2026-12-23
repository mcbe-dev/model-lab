import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {drawn} from '../art.mjs'
import {bolt} from '../motifs.mjs'
import {matrix, times, flip, apply} from '../matrix.mjs'
import {vertices, bounds, still} from '../rig.mjs'
import {ramps, cluster, clamp, edge, surface} from '../tones.mjs'
import {wave, smooth, hold, strike, knots, ring, hit, death} from '../curves.mjs'

const {sin, cos, atan2, asin, acos, hypot, abs, min, max, round, sign, sqrt, PI} = Math
const rad = PI / 180

// The eight arms, clockwise from the front right as seen from above. `run` lists the parts of an arm from its root
// under the skirt to the tip, as length and slope in degrees. Bone k turns about joint k, and the curl carries the tip.
const root = [8, 14]
const loose = v => [[9, -24 + v], [8, -54 + v], [5.5, -16 + 2 * v], [4, 38 + 2 * v], [3, 104 + 2 * v]]
const arms = [
 {holds: 'parcel', run: [[9.5, -38], [7, -78], [12, -2], [5, 95]], hand: [6.1, 5.5]},
 {holds: 'letter', run: [[9.5, -20], [7, -40], [7, 6]], hand: [1.6, 4.2]},
 {run: loose(3)}, {run: loose(-2)}, {run: loose(2)},
 {holds: 'lantern', run: [[9, -14], [7, 16], [4, -36]], hand: [2.3, -1.9]},
 {run: loose(1)},
 {holds: 'stamp', run: [[9.5, -26], [8, -22]], hand: [0, 0]}
].map((arm, i) => {
 const joints = arm.run.reduce((list, [length, slope]) => [...list, [list.at(-1)[0] + length * cos(slope * rad), list.at(-1)[1] + length * sin(slope * rad)]], [root])
 const grip = arm.hand && [joints[2][0] + arm.hand[0], joints[2][1] + arm.hand[1]]
 return {...arm, i, joints, grip, widths: arm.holds ? [6, 5, 3, 2] : [6, 5, 4, 3, 2], way: 22.5 + 45 * i}
})
const spot = ({way}, [r, y]) => [-sin(way * rad) * r, y, -cos(way * rad) * r]
const parts = ['arm', 'bend', 'curl']
const eye = {x: 5.1, y: 24.6, z: -14, turn: 16}

function build({bone, box, within, drum}) {
 // A round section with a broad front: W across, F the width of the front, side and back faces.
 const barrel = (paint, y, W, F, h) => {
  box(paint, 0, y, 0, W, h, F)
  box(paint, 0, y, 0, F, h, W)
  for (const s of sides) box(paint, 0, y, 0, round((W + F) / sqrt(2)), h, round((W - F) / sqrt(2)), {yaw: 45 * s})
 }
 const socket = (s, build) => within([s * eye.x, eye.y, eye.z], {yaw: -s * eye.turn}, build)

 bone('heart', 0, 22, 0, null)
 for (const yaw of [0, 45]) box('hub', 0, 13.4, 0, 15, 5, 15, {yaw})
 within([0, 0, 0], {yaw: 22.5}, () => drum('skirt', [0, 17, 0], 28, 3))
 barrel('skin', 23.5, 27, 13, 11)
 barrel('strap', 30.5, 25, 12, 3)
 barrel('skin', 33.5, 23, 11, 3)
 for (const s of sides) {
  socket(s, () => box('eye', 0, 0, 1.5, 7, 8, 3))
  within([s * 4.1, 31.3, -12.9], {pitch: 8, yaw: -s * 12}, () => box('goggle', 0, 0, 0, 6, 5, 2))
 }
 box('leather', 0, 31.2, -13, 2, 1, 1)
 drum('hoop', [0, 36, 0], 26, 3)
 for (const s of sides) box('gold', s * 14, 35.4, 0, 3, 1, 11)

 // Eyes: the pupil lies just proud of the glowing disc, and the red lid with its dark lash slides down in front of it.
 for (const s of sides) socket(s, () => {
  bone('pupil_' + side(s), 0, 0, 0)
  box('pupil', 0, -.6, .2, 3, 4, 1)
  bone('lid_' + side(s), 0, 4.2, -.4)
  box('lid', 0, 3.7, -.8, 7, 1, 1)
  bone('lash_' + side(s), 0, 2.7, -.4)
  box('lash', 0, 2.8, -1.1, 7, 1, 1, {roll: -s * 8})
 })
 for (const s of sides) {
  bone('pennant_' + side(s), s * 15, 35, 0)
  box('pennant', s * 15, 28, 0, 0, 14, 9)
 }

 // The envelope: every ring is eight leaning panels, and a cord covers each seam between them.
 bone('balloon', 0, 37, 0)
 let r = 11.4, y = 36.8
 const crown = 1 / cos(22.5 * rad)
 ;[[14, 23, 12], [8, -17, 13], [8, -55, 10]].forEach(([length, lean, width], k) => {
  const out = length * sin(lean * rad), up = length * cos(lean * rad)
  const slab = (paint, yaw, r, out, w, h, d, sink) => {
   const slope = atan2(out, up), [R, Y] = [r + out / 2, y + up / 2]
   within([0, 0, 0], {yaw}, () => box(paint, 0, Y + sink * sin(slope), sink * cos(slope) - R, w, h, d, {pitch: -slope / rad}))
  }
  for (let i = 0; i < 8; i++) {
   slab('gore:' + (i % 2 ? 'red' : 'cream') + ':' + k, 45 * i, r, out, width, length, 3, 1.5)
   slab('cord', 22.5 + 45 * i, r * crown, out * crown, 2, Math.ceil(hypot(out * crown, up) + .5), 2, .3)
  }
  r += out
  y += up
 })
 drum('cap', [0, y, 0], 20, 3)
 for (const [w, d] of [[13, 7], [7, 13], [11, 11]]) box('cap', 0, y + 2.4, 0, w, 2, d)
 box('gold', 0, y + 3.8, 0, 6, 1, 6)
 box('gold', 0, y + 5.7, 0, 4, 3, 4, {yaw: 45})
 box('gold', 0, y + 7.8, 0, 2, 2, 2)

 for (const arm of arms) {
  const {i, way, run, joints, holds, grip, widths} = arm
  for (let k = 0; k < max(3, run.length); k++) {
   if (k < 3) bone(parts[k] + '_' + i, ...spot(arm, joints[k]), k ? parts[k - 1] + '_' + i : 'heart')
   if (!run[k]) continue
   const [length, slope] = run[k], w = widths[k], back = k ? w / 2 - .5 : 1, over = run[k + 1] ? w / 2 - 1 : 0
   const long = round(length + back + over)
   within(spot(arm, joints[k]), {yaw: way, pitch: slope}, () => box('limb:' + (holds && k > 2 ? 4 : k), 0, 0, back - long / 2, w, w, long))
  }
  within(spot(arm, grip ?? [0, 0]), {yaw: way}, () => {
   if (holds === 'parcel') box('parcel', 0, 0, 0, 8, 8, 8)
   if (holds === 'stamp') {
    box('wood', 0, .5, 0, 3, 8, 3)
    box('wood', 0, 5, 0, 5, 3, 5)
    box('coil', 0, 0, 0, 5, 3, 5)
    box('navy', 0, -3.5, 0, 6, 2, 6)
    box('red', 0, -5, 0, 5, 1, 5)
   }
   if (holds === 'letter') {
    box('letter', 2.2, 0, 0, 1, 7, 10)
    box('limb:4', 3.5, -2.9, -1, 2, 4, 3)
   }
   if (holds === 'lantern') {
    bone('lantern', 0, 0, 0, 'curl_' + i)
    box('gold', 0, -1.2, 0, 1, 3, 3)
    box('ink', 0, -3.2, 0, 6, 2, 6)
    box('pane', 0, -6.4, 0, 4, 5, 4)
    box('ink', 0, -9.2, 0, 6, 1, 6)
   }
  })
  // The fresh postmark that `sort` leaves on the parcel.
  if (holds === 'parcel') {
   bone('fx_mark', ...spot(arm, [grip[0], grip[1] + 3.7]), 'curl_' + i)
   within(spot(arm, grip), {yaw: way}, () => box('mark', 0, 3.7, 0, 6, 1, 6))
  }
 }
}

const tone = (ramp, n) => ramps[ramp][clamp(n)]
const noise = ({x, y, W, H}, seed = 0) => cluster(x, y, W, H, seed)
const grain = n => n > .76 ? .7 : n < .24 ? -.7 : 0

// The cloth of the envelope. It is brightest under the crown and dark above the hoop, bulges between the cords and
// has a sewn seam across it now and then. The lining shows once the air is out.
function gore(f, [ramp, level]) {
 const {side, x, y, W, H} = f, k = Number(level)
 if (side === 3) return tone(ramp, y % 5 === 4 ? 0 : noise(f) > .6 ? 2 : 1)
 if (side !== 1) return tone(ramp, 1 + (x + y) % 2)
 const [top, low] = [[3.6, 1.7], [4.2, 3.5], [4.7, 4.1]][k], rim = min(x, W - 1 - x), row = H - 1 - y
 if (!k && (row < 3 || row === 3 && (x % 4 === 1 || x % 4 === 2))) return row === 2 && (x % 4 === 1 || x % 4 === 2) ? tone('gold', 3) : tone('navy', row ? 3 - (x % 4 === 0 || x % 4 === 3 ? 1 : 0) : 1)
 const seams = [[4, 8], [3], [3]][k]
 return tone(ramp, top + (low - top) * y / (H - 1) - (rim ? rim > 1 ? 0 : .4 : 1.1) + (abs(x - W * .36) < 1.1 ? .6 : 0)
  - (seams.includes(y) ? 1 : 0) + (seams.includes(y - 1) ? .5 : 0) + grain(noise(f, k)) * .8)
}
const cord = ({side, x, y}) => ramps.hemp[side > 3 ? 1 : (y + x) % 4 === 0 ? 2 : side === 1 ? (x ? 3 : 4) : 1]

const shade = (ramp, n, f) => tone(ramp, n + ((f.x + f.y * 2) % 7 === 0 ? .6 : 0))
// Soft blotches that run on around the head, from a small lattice of random values.
const dice = (a, b) => { const v = sin(((a % 18) + 18) % 18 * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v) }
const soft = (u, v) => {
 const [a, b] = [Math.floor(u), Math.floor(v)], s = smooth(u - a), t = smooth(v - b)
 return (dice(a, b) * (1 - s) + dice(a + 1, b) * s) * (1 - t) + (dice(a, b + 1) * (1 - s) + dice(a + 1, b + 1) * s) * t
}
// The skin of the head: bright under the hoop, darker above the band, with a small blush under each eye.
const skin = Object.assign(f => {
 const {side, at: [x, y, z]} = f, blot = soft(atan2(x, -z) / PI * 9 + 9, y / 3.4) - .5
 if (side === 5) return shade('red', 1, f)
 const pinkness = z < 0 && y < 22 ? 1 - hypot((abs(x) - 7.6) / 2.7, (y - 19.9) / 1.3) : 0
 if (pinkness > 0) return ramps.pink[pinkness > .45 ? 4 : 3]
 return tone('red', (side === 4 ? 4.7 : 2 + 2.6 * (y - 18) / 17) + 1.7 * blot + (dice(Math.floor(x * 1.3 + z), Math.floor(y)) > .78 ? .8 : 0))
}, {world: true})
// The leather strap of the goggles, stitched along both edges, with its buckle at the back.
function strap(f) {
 const {side, x, y, W} = f, X = abs(x + .5 - W / 2)
 if (side > 3) return shade('leather', side === 4 ? 4 : 1, f)
 if (side === 3 && W < 13 && X < 2.6) return y === 1 && X < 1.6 ? ramps.leather[1] : tone('gold', 5 - y)
 return ramps.leather[y === 0 ? 4 : y === 2 ? 1 : (x + side) % 3 ? 2 : 5]
}

// An arm: red above, and a clean pale underside with two rows of round suckers. The pale skin shows as a plain stripe
// along the lower edge of the flanks.
function limb(f, [level]) {
 const {side, x, y, W, H} = f, k = Number(level)
 if (side === 3) return shade('red', 1, f)
 if (side === 1) return y > H - 2 ? ramps.cream[4] : shade('red', k > 3 ? 4 : 3, f)
 const along = [x, 0, W - 1 - x, 0, y, H - 1 - y][side], root = k ? 0 : max(0, 5 - along) * .5, n = grain(noise(f, k))
 if (side === 5) {
  const rim = min(x, W - 1 - x), big = W > 4, on = big ? along % 3 < 2 && rim < 2 : along % 2 < 1 && !rim
  if (on) return ramps.pink[big && along % 3 && x % 2 === (x < W / 2 ? 0 : W % 2) ? 3 : 1]
  return ramps.cream[root > 1 ? 3 : big && rim > 1 && along % 3 === 2 ? 4 : 5]
 }
 if (side === 4) {
  const rim = min(x, W - 1 - x), freckle = k < 3 && along % 6 === 4 && x === (along % 12 > 6 ? 1 : W - 2)
  return freckle ? ramps.orange[2] : tone('red', 4.5 - (rim ? 0 : .6) - root + n * .6)
 }
 const row = H - 1 - y, pale = H > 4 ? 2 : 1
 if (row < pale) return tone('cream', (row || pale < 2 ? 4.4 : 3.6) - root * .5)
 return tone('red', (row === pale && H > 2 ? 2 : 3.8 - y * .4) - root + n * .5)
}
const coil = f => f.side > 3 ? shade('red', f.side === 4 ? 4 : 1, f) : f.y > 1 ? ramps.cream[(f.x + f.side) % 2 ? 4 : 2] : tone('red', 4 - f.y + ((f.x + f.side) % 3 ? 0 : .8))
// The underside of the head: a web of skin between the roots of the arms and the beak in the middle.
const hub = Object.assign(f => {
 const {side, at} = f, r = hypot(at[0], at[2])
 if (side !== 5) return shade('red', side === 4 ? 2 : 1.4, f)
 return r < 1.6 ? ramps.ink[0] : r < 3 ? ramps.bill[2] : tone('pink', 1 + (r | 0) % 2 + grain(noise(f)) * .7)
}, {world: true})

const skirt = Object.assign(f => {
 const {side, x, y, W, H, at} = f, r = hypot(at[0], at[2])
 if (side === 5) return ramps.navy[r % 3 < 1 ? 0 : 1]
 if (side === 4) return tone('navy', (r > 12.6 ? 4.4 : 3) + grain(noise(f)) * .6)
 if (y === H - 1) return tone('gold', x % 3 ? 3 : 4.4)
 return tone('navy', 3.6 - y * .8 - (x % 5 === 4 ? 1.4 : 0) + (x % 5 === 0 ? .7 : 0))
}, {world: true})
function hoop(f) {
 const {side, x, y, W} = f
 if (side === 4) return ramps.ink[(x + y) % 2]
 if (side === 5) return shade('gold', 1, f)
 if (x < 1 || x > W - 2) return ramps.hemp[y ? 2 : 4]
 return x % 4 === 2 && y === 1 ? ramps.gold[1] : tone('gold', [5, 3.4, 1.2][y] + (noise(f) > .7 ? .8 : 0))
}
// The crown is sewn from eight wedges, so its seams run on over all the boxes.
const cap = Object.assign(f => {
 const {side, x, y, W, H, size, at} = f, r = hypot(at[0], at[2]), R = size[0] / 2
 if (side === 5) return shade('navy', 1, f)
 if (side < 4) return y === H - 1 ? tone('gold', x % 4 ? 3 : 5) : tone('navy', 4 - y * .9 + grain(noise(f)) * .7)
 const wedge = abs((atan2(at[0], at[2]) / rad / 45 + 8.5) % 1 - .5) * r * .78
 return tone('navy', r > R - 1.3 ? 4.6 : wedge < .5 ? 1.6 : 3.4 + grain(cluster(round(at[0]) + 20, round(at[2]) + 20, 9, 9)) * .8)
}, {world: true})
// A swallow-tailed pennant on a brass rod, with a gold hem around the bolt.
function pennant(f) {
 const {side, x, y, W, H} = f
 if (side !== 0 && side !== 2) return
 const notch = y - (H - 1) + abs(x + .5 - W / 2) * -.8 + 3.4 > 0 && abs(x + .5 - W / 2) < 3.6
 if (notch) return
 if (y < 1) return x % 3 ? ramps.gold[4] : ramps.leather[2]
 const hem = x === 0 || x === W - 1 || y - (H - 2) + abs(x + .5 - W / 2) * -.8 + 3.4 > 0
 if (hem) return tone('gold', 4 - 2.4 * y / H)
 const level = bolt(W, H - 3, 1)(x, y - 1)
 return level ? level > 0 ? tone('bolt', 1 + level * 4.2) : ramps.navy[0] : tone('navy', 2.8 - 1.4 * y / H + grain(noise(f)) * .7)
}
// One brass eyepiece with its lens sunk behind the frame.
function goggle(f) {
 const {side, x, y, W, H} = f, e = edge(f), corner = (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
 if (side === 3) return shade('leather', 1, f)
 if (side !== 1) return (side > 3 ? y : side ? W - 1 - x : x) < 1 ? ramps.leather[2] : shade('gold', side === 4 ? 4 : side === 5 ? 1 : 3 - y * .3, f)
 if (corner) return ramps.gold[1]
 if (!e) return tone('gold', y === 0 ? 5 : y === H - 1 ? 1.4 : x ? 2.4 : 4)
 if (y === 1) return ramps.lens[0]
 const glint = x + y
 return ramps.lens[glint === 5 || glint === 6 ? 5 : glint === 8 ? 4 : clamp(3.6 - y * .5)]
}
const lid = ({side, x, W}) => side === 5 ? ramps.ink[1] : tone('red', side === 4 ? 5 : x === 0 || x === W - 1 ? 3 : 4)
const lash = ({side, x, W}) => side === 1 ? ramps.ink[0] : ramps.ink[side === 4 ? 2 : 1]
function parcel(f) {
 const {side, x, y, W, H} = f, middle = x === 3 || x === 4, across = side > 3 && (y === 3 || y === 4)
 if (middle && across) return ramps.hemp[side === 4 && x + y === 7 ? 5 : 4]
 if (middle || across) return ramps.hemp[(across ? x : y) % 3 ? 3 : 1]
 if (side < 4 && y === H - 1) return [ramps.red[4], ramps.cream[5], '2f62a8', ramps.cream[5]][(x / 2 | 0) % 4]
 return surface(ramps.cream, f, side === 4 ? 1 : 0)
}
const pane = f => f.side > 3 ? ramps.glow[2 + (f.x + f.y) % 2] : f.x === 0 || f.x === f.W - 1 ? ramps.ink[2] : tone('glow', 5 - abs(f.y - 2) * .9)
// An airmail letter with a wax seal. Its broad faces are the flanks of the box.
function letter(f) {
 const {side, x, y, W, H} = f, X = abs(x + .5 - W / 2)
 if (side !== 0 && side !== 2) return ramps.cream[side === 4 ? 5 : 2]
 if (!edge(f)) return [ramps.red[4], ramps.cream[5], '2f62a8', ramps.cream[5]][((x + y + 1) / 2 | 0) % 4]
 if (X < 1.1 && y > 2 && y < 5) return ramps.red[y === 3 ? 5 : 3]
 return ramps.cream[y === round(4.6 - X) ? 1 : y < 4.6 - X ? 5 : 4]
}
function mark(f) {
 const {side, x, y} = f, r = hypot(x - 2.5, y - 2.5)
 if (side !== 4) return ramps.red[2 + (x + y) % 2]
 return r > 3 ? ramps.cream[4] : r > 2 ? ramps.red[4] : (x + y) % 2 ? ramps.red[3] : ramps.cream[5]
}

const coats = {
 gore, cord, skin, strap, limb, coil, hub, skirt, hoop, cap, pennant, goggle, lid, lash, parcel, pane, letter, mark,
 eye: drawn('red', {front: `
  RRkkkRR
  RkkkkkR
  koyyyok
  oyYYYyo
  oyYYYyo
  oyYYYyo
  royyyor
  rrooorr`}, {k: 'ink:0', R: 'red:3', r: 'red:2', o: 'glow:1', y: 'glow:3', Y: 'glow:4'}),
 pupil: drawn('ink', {front: `
  kwk
  wwk
  kkk
  kko`}, {k: 'ink:0', w: 'glow:5', o: 'ink:2'})
}

const angles = m => [atan2(m[2][1], m[2][2]), asin(max(-1, min(1, -m[2][0]))), atan2(m[1][0], m[0][0])].map(v => v / rad)
// The orientation of part k of an arm against its rest, turned by `swing` and lifted to a slope, then rolled about its
// own length. `pose` hands a chain of them to the bones.
const aim = ({way, run}, k, slope, swing = 0, roll = 0) => {
 const rest = run[k]?.[1] ?? 0
 return times(times(matrix(0, way + swing), matrix(slope)), times(matrix(0, 0, roll), times(matrix(-rest), matrix(0, -way))))
}
function chain(p, {i}, list) {
 let last = matrix(0)
 parts.forEach((part, k) => {
  p.turn(part + '_' + i, ...angles(times(flip(last), list[k])))
  last = list[k]
 })
}
const frames = (arm, {lift, swing = [0, 0, 0]}) => parts.map((_, k) => aim(arm, k, lift[k] + (arm.run[k]?.[1] ?? 0), swing[k]))
const pose = (p, arm, turns) => chain(p, arm, frames(arm, turns))
// A share of the shortest rotation from one orientation to another.
function toward(a, b, k) {
 const m = times(flip(a), b), angle = acos(max(-1, min(1, (m[0][0] + m[1][1] + m[2][2] - 1) / 2)))
 if (angle < 1e-4) return a
 const [x, y, z] = [m[2][1] - m[1][2], m[0][2] - m[2][0], m[1][0] - m[0][1]].map(v => v / (2 * sin(angle))), c = cos(angle * k), s = sin(angle * k), t = 1 - c
 return times(a, [[c + x * x * t, x * y * t - z * s, x * z * t + y * s], [x * y * t + z * s, c + y * y * t, y * z * t - x * s], [x * z * t - y * s, y * z * t + x * s, c + z * z * t]])
}

// The slow wave that runs down an arm, later and wider towards the tip.
function flow({i, holds}, u, size = 1, cycles = 1) {
 const [a, b, c] = [0, 1, 2].map(k => size * (holds ? [3, 4, 5] : [4, 8, 15])[k] * wave(u, i * .375 + k * .15, cycles))
 const sway = (holds ? 1.5 : 5) * size * wave(u, i * .375 + .4, cycles)
 return {lift: [a, a + b, a + b + c], swing: [sway * .4, sway, sway * 1.5]}
}
const add = (a, b, k = 1) => ({lift: a.lift.map((v, i) => v + k * (b.lift?.[i] ?? 0)), swing: a.swing.map((v, i) => v + k * (b.swing?.[i] ?? 0))})
const to = (arm, slopes) => slopes.map((v, k) => v - (arm.run[k]?.[1] ?? 0))

// Where an arm holds its thing, and the lifts that bring it to a place in the frame of the body at a tilt.
const spin = ([r, y], turn) => [r * cos(turn * rad) - y * sin(turn * rad), r * sin(turn * rad) + y * cos(turn * rad)]
const from = ({joints, grip}) => ({one: hypot(joints[1][0] - joints[0][0], joints[1][1] - joints[0][1]), two: hypot(joints[2][0] - joints[1][0], joints[2][1] - joints[1][1]), hand: [grip[0] - joints[2][0], grip[1] - joints[2][1]]})
function held(arm, {lift, swing}) {
 const {joints} = arm, {hand} = from(arm)
 const steps = [[joints[1][0] - joints[0][0], joints[1][1] - joints[0][1]], [joints[2][0] - joints[1][0], joints[2][1] - joints[1][1]], hand]
 const [r, y] = steps.reduce(([r, y], step, k) => { const [a, b] = spin(step, lift[k]); return [r + a, y + b] }, [0, 0])
 const way = (arm.way + swing[0]) * rad, [x, , z] = spot(arm, joints[0])
 return [x - sin(way) * r, joints[0][1] + y, z - cos(way) * r]
}
// `knee` is 1 for an arm that arches and -1 for one that sags.
function reach(arm, [x, y, z], tilt = 0, knee = 1, twist = 0) {
 const {joints} = arm, {one, two, hand} = from(arm), [X, , Z] = spot(arm, joints[0])
 const swing = ((atan2(X - x, Z - z) / rad - arm.way) % 360 + 540) % 360 - 180, [hr, hy] = spin(hand, tilt)
 const [r, h] = [hypot(x - X, z - Z) - hr, y - joints[0][1] - hy], far = max(abs(one - two) + .1, min(one + two - .02, hypot(r, h)))
 const a = atan2(h, r) + knee * acos((one * one + far * far - two * two) / (2 * one * far)), bend = [one * cos(a), one * sin(a)]
 const b = atan2(far * sin(atan2(h, r)) - bend[1], far * cos(atan2(h, r)) - bend[0])
 return {lift: [a / rad - arm.run[0][1], b / rad - arm.run[1][1], tilt], swing: [swing, swing, swing + twist]}
}
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k)
const blend = (a, b, k) => ({lift: mix(a.lift, b.lift, k), swing: mix(a.swing, b.swing, k)})

// How the limp body lies in the end: slumped to its right on the cushion of its arms, which spread over the floor
// in their own directions. `fan` bends an arm aside a little and `rest` lists the heights its joints come down to.
const lying = {roll: 20, height: 16.4}
const limp = [
 {fan: 2, rest: [3.6, 2.4, 2.4]}, {fan: -4, rest: [3.2, 2.6, 1.8]}, {fan: 5, rest: [3.2, 2.6, 2]}, {fan: -3, rest: [3.2, 2.6, 2]},
 {fan: 4, rest: [3.2, 2.6, 2]}, {fan: -8, rest: [3.6, 3.4, 3]}, {fan: 6, rest: [3.2, 2.6, 2]}, {fan: 3, rest: [5, 5.6]}
]
const fallen = arms.map((arm, i) => {
 const {fan, rest} = limp[i], body = matrix(0, 0, lying.roll), [x, , z] = spot(arm, arm.joints[0])
 let y = lying.height + apply(body, [x, root[1] - 22, z])[1]
 return slack => parts.map((_, k) => {
  if (!arm.run[k]) return flip(body)
  const length = arm.run[k][0], slope = -asin(max(-.5, min([.58, .98, .9][k], (y - rest[k]) / length))) / rad
  if (k < 2) y += length * sin(slope * rad)
  else y = lying.height + apply(body, [x, root[1] - 22, z])[1]
  return times(flip(body), aim(arm, k, slope + slack * [4, 8, 14][k], fan * (k + 1) / 2))
 })
})
// The lowest point of the body and its arms. The lamp and the pennants find the floor on their own.
const lowest = p => bounds(vertices(p.bones, Object.fromEntries(p.bones.map(({name}) => [name, {...still(), ...p.pose[name]}])), ({name}) => !/^(fx_|lantern)/.test(name))).low[1]

// How high it hovers over the pose it was built in. The long arms need the room.
const high = 6.6
const octopus = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'float', length: 1.6, loop: true, travel: true, step: .05},
  {key: 'sort', length: 3.2, gesture: true, step: .05}, {key: 'whirl', length: 2.2, trigger: true, step: .05}, hit(), {...death(3), step: .05}
 ],
 trail: {
  lantern: {hz: 1.2, fade: .25, limit: 28, hang: true, death: {hang: false, limit: 22, fade: .4}},
  pennant_left: {hz: 1.7, fade: .25, limit: [24, 24, 6], death: {limit: [30, 30, 3]}}, pennant_right: {hz: 1.7, fade: .25, limit: [24, 24, 6], death: {limit: [30, 30, 3]}}
 },
 // How far the lids are shut, from below 0 for wide open to 1, and where the pupils look.
 face(p, shut, x = 0, y = 0) {
  for (const s of sides) {
   p.grow('lid_' + side(s), 1, 1 + 6.4 * max(0, shut), 1)
   p.move('lash_' + side(s), 0, -6.4 * max(-.03, shut))
   p.move('pupil_' + side(s), x * cos(eye.turn * rad), y, s * x * sin(eye.turn * rad))
  }
 },
 hover(p, u) {
  p.move('heart', 0, high + 1.5 * wave(u))
  p.turn('heart', wave(u, .1) - wave(0, .1), 2.5 * wave(u), 1.2 * wave(u, .5))
  p.turn('balloon', 1.4 * wave(u, .2), 0, 1.4 * wave(u, .7))
  p.grow('balloon', 1 + .016 * wave(u, .3), 1 + .012 * wave(u, .4))
  p.grow('fx_mark', 0)
 },
 idle(p, u) {
  octopus.hover(p, u)
  for (const arm of arms) pose(p, arm, flow(arm, u))
  const right = hold(u, .26, .3, .46, .5), left = hold(u, .58, .62, .8, .84)
  octopus.face(p, max(strike(u, .28, .028), strike(u, .56, .026), strike(u, .63, .026)), 1.1 * left - 1.1 * right, -.5 * right + .3 * left)
 },
 // A pulse: the arms open like an umbrella, snap shut and stream behind while the body shoots ahead and glides.
 float(p, u) {
  const beat = d => { const v = ((u - d) % 1 + 1) % 1; return smooth(v / .26) * (1 - smooth((v - .4) / .6)) }
  const shut = beat(0), surge = beat(.1)
  p.move('heart', 0, high + 2.8 + 4 * surge - 1.2 * shut, 1.5 - 3 * surge)
  p.turn('heart', -10 - 5 * surge)
  p.turn('balloon', 5 + 5 * surge - 5 * shut)
  p.grow('balloon', 1 - .03 * surge + .02 * shut, 1 + .035 * surge - .02 * shut)
  p.grow('fx_mark', 0)
  octopus.face(p, .12 * surge, 0, .4)
  for (const arm of arms) {
   const front = cos(arm.way * rad), aside = sin(arm.way * rad), k = arm.holds ? .45 : 1
   const open = [17, 28, 22], close = [-20 - 8 * front, -6 - 10 * front, -44 - 8 * front], sweep = [8, 12, 16].map(v => v * aside)
   const lag = [0, 1, 2].map(j => beat(.05 + .06 * j))
   pose(p, arm, {lift: lag.map((v, j) => k * (close[j] * v + open[j] * (1 - v))), swing: lag.map((v, j) => k * sweep[j] * v)})
  }
 },
 // The parcel comes to the middle, the stamp winds up, slams down and leaves its mark.
 sort(p, u) {
  const at = .42, t = (u - at) * 3.2, work = hold(u, .03, .22, .76, .97), up = hold(u, .2, .34, .37, at), thump = u > at ? ring(t, 0, 2.2, 5) : 0
  const press = hold(u, at - .01, at + .01, .5, .57), look = hold(u, .05, .12, .8, .88)
  octopus.hover(p, u)
  p.move('heart', 0, 2.6 * up - 2.6 * thump - 1.2 * press, .8 * up - .8 * press)
  p.turn('heart', 5 * up - 5 * press - 3 * thump, -3 * up)
  p.turn('balloon', 4 * up - 6 * thump - 2 * press)
  p.grow('balloon', 1 - .02 * up + .035 * thump, 1 + .03 * up - .05 * thump)
  octopus.face(p, .25 * hold(u, .1, .2, .36, .4) + .62 * strike(u, at + .01, .05) - .25 * hold(u, .56, .62, .74, .82) + strike(u, .86, .03), .5 * up, -1.3 * look)
  // The two working arms make room for each other at their roots.
  const seat = [-.6, 6.2 - 1.2 * press, -22.8], apart = 1.6 * work
  for (const arm of arms) {
   const idle = flow(arm, u)
   if (arm.holds === 'parcel') {
    p.move('arm_' + arm.i, -apart, -.4 * apart)
    pose(p, arm, blend(idle, reach(arm, [seat[0] + 1.6, seat[1] + .6, seat[2]]), work))
    p.grow('fx_mark', 1 / max(1e-6, 1))
    const inked = u > at + .02 ? 1 - smooth((u - .84) / .1) : 0
    p.pose.fx_mark.scale = [inked, inked, inked]
   } else if (arm.holds === 'stamp') {
    const home = held(arm, idle), raised = [6.5, 19.5, -22], down = [seat[0] - 1.6, seat[1] + 8.9, seat[2]], away = [10, 12.5, -21.5]
    const place = knots(u, [[.06, 0], [.33, 1], [.37, 1], [at, 2], [.5, 2], [.57, 3], [.67, 4], [.76, 4], [.97, 5]])
    const stops = [home, raised, down, [down[0] + .5, down[1] + 3, down[2]], away, home], n = min(4, Math.floor(place)), spotted = mix(stops[n], stops[n + 1], place - n)
    const tilt = idle.lift[2] * (1 - work) + 30 * hold(u, .1, .33, .37, at) + 26 * hold(u, .5, .57, .72, .97)
    p.move('arm_' + arm.i, apart, .4 * apart)
    pose(p, arm, reach(arm, spotted, tilt, -1, 12 * hold(u, .44, .47, .49, .56)))
   } else pose(p, arm, add(add(idle, {lift: [3, 7, 12]}, up), {lift: [-7, -12, -20]}, thump))
  }
 },
 // It coils up, spins three times on the spot with the arms flung out, overshoots and swings back.
 whirl(p, u) {
  const wind = hold(u, 0, .13, .15, .25), out = hold(u, .13, .3, .66, .94), fast = hold(u, .17, .34, .5, .7), late = hold(u, .64, .76, .78, .96)
  octopus.hover(p, u)
  p.move('heart', 0, 6 * out - 2.4 * wind)
  p.turn('heart', 0, knots(u, [[0, 0], [.13, -34], [.7, 1106], [.86, 1068], [1, 1080]]))
  p.turn('balloon', 5 * late * wave(u, 0, 3), 0, 5 * late)
  p.grow('balloon', 1 + .05 * fast - .03 * wind, 1 - .04 * fast + .02 * wind)
  for (const arm of arms) {
   const idle = flow(arm, u), flat = to(arm, {parcel: [-24, -40, 6], letter: [-16, -8, 10], lantern: [-14, 4, -20], stamp: [-14, -4, 0]}[arm.holds] ?? [-14, 2, 14])
   const rest = blend(idle, {lift: flat, swing: [0, 0, 0]}, out)
   pose(p, arm, add(add(rest, {lift: arm.holds ? [-4, -5, -4] : [-10, -12, -14]}, wind), {swing: [9, 18, 30]}, .5 * late - fast))
  }
  octopus.face(p, .3 * wind - .3 * fast + .5 * hold(u, .72, .78, .84, .94), 0, 0)
 },
 hit(p, u) {
  const k = knots(u, [[0, 0], [.25, 1], [.65, -.25], [1, 0]])
  octopus.hover(p, 0)
  p.move('heart', 0, -.6 * k, 2.6 * k)
  p.turn('heart', 9 * k, 0, 7 * k)
  p.turn('balloon', 4 * k, 0, 3 * k)
  p.grow('balloon', 1 + .06 * k, 1 - .08 * k)
  octopus.face(p, .8 * max(0, k), 0, 0)
  for (const arm of arms) pose(p, arm, add(flow(arm, 0), {lift: [12, 20, 26]}, k * (arm.holds ? .5 : 1)))
 },
 // The air goes out: it lurches up, sinks with its arms trailing, slumps onto them, bounces once and lies limp under the slack envelope.
 death(p, u) {
  const gasp = hold(u, 0, .07, .1, .24), e = max(0, min(1, (u - .1) / .5)), down = u > .6 ? 1 : 0
  const hop = v => v > 0 && v < 1 ? 4 * v * (1 - v) : 0, bounce = hop((u - .6) / .13) + .25 * hop((u - .73) / .09)
  const keel = lying.roll * e ** 1.7 - 4 * hold(u, .02, .1, .12, .24) - 3 * bounce, sag = smooth((u - .08) / .5), flat = smooth((u - .52) / .14)
  p.move('heart', 2 * e, high + 2 * gasp - (22 - lying.height + high) * e ** 2.1 + 1.8 * bounce)
  p.turn('heart', 5 * gasp, 0, keel)
  p.move('balloon', 0, 1.1 * flat)
  p.turn('balloon', 0, 0, -3 * hold(u, .1, .3, .42, .6) + 1 * flat)
  p.grow('balloon', 1 + .05 * gasp + .05 * flat - .04 * sag, 1 - .06 * gasp - .18 * sag - .2 * flat + .1 * bounce, 1 + .05 * flat - .04 * sag)
  p.grow('fx_mark', 0)
  octopus.face(p, smooth((u - .22) / .3) - .25 * gasp, 0, -.8 * sag)
  const slack = hop((u - .64) / .16) + .3 * hop((u - .8) / .1)
  for (const arm of arms) {
   const start = frames(arm, add(flow(arm, 0), {lift: [8, 12, 16]}, gasp)), end = fallen[arm.i](slack)
   const list = start.map((a, k) => toward(a, end[k], smooth((u - .12 - .03 * k) / .5)))
   chain(p, arm, list)
   // The lamp hangs plumb at first and comes to lie on the floor beyond the tip of its arm.
   if (arm.holds === 'lantern') {
    const plumb = times(matrix(0, arm.way), times(matrix(86 * smooth((u - .3) / .28)), matrix(0, -arm.way)))
    p.turn('lantern', ...angles(times(flip(times(matrix(5 * gasp, 0, keel), list[2])), plumb)))
   }
  }
  const low = lowest(p), hold_ = smooth((u - .82) / .12)
  p.move('heart', 0, max(0, -low) * (1 - hold_) - low * hold_)
 }
}

export default {
 id: 'balloon_octopus',
 story: 'The head of the sorting room fills its own head with warm air. Eight arms stamp, weigh, tie and file at the same time.',
 role: 'Creature', health: 36, collision: {width: 1.7, height: 3.6}, yaw: .5, pitch: .16, floats: true,
 egg: ['#c93a35', '#ece0cb'], build, coats, motion: octopus
}
