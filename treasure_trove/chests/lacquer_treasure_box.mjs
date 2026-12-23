import {sides, hand} from '../kit.mjs'
import {metal, polish, noise, pick, rim, reach, shine, stamp} from '../brushes.mjs'
import {ramp, bump, wave, ring} from '../curves.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'bamboo_teahouse', color: '#741722', spot: '#f0be68',
 story: 'The teahouse keeps its New Year gifts in a cabinet built like its own gate. When the lamp in the moon gate burns, the box is full.',
 loot: 'a gold sycee, a jade bi disc, a teapot, a red envelope and square-holed coins', top: 'a good-luck knot with a jade bead and a red tassel',
 key: {name: 'Lacquer Key', about: 'A brass bar key with a coin for a bow. The tassel is for luck.'}
}
export const tones = {
 red: list('3c0c16 56101a 741722 941e26 b4282c cc3836 e2524a'),
 gold: list('6a3a1a 9a5c24 be7c34 dc9e4c f0be68 fad88c ffecb4'),
 jade: list('0c3428 124638 1a5c48 24745a 34906e 58ac88 8accaa'),
 ink: list('121016 1c1921 27232e 332e3c 443e4e 5a5366'),
 porcelain: list('9c8a88 bcaba6 d4c6be e8dcd4 f6ede6 fffaf6')
}
const {red, gold, jade, ink, porcelain} = tones

const crane = `
GG.........GG.
.GGG.....GGG..
.gGGG...GGGg..
..gGGG.GGGg...
...gGGGGGg..r.
....GGGGG.gGGy
...GGGGGGGg...
.ddGGg........
d.d...........`

const seal = `
GGG.GG.GGG
G.G.GG.G.G
g.gggggg.g
g...gg...g
gggg..gggg`

export const styles = {
 // Glossy red. The back wall carries a gold longevity seal.
 lacquer: (f, base = 3) => (f.side === 3 && f.W === 16 && f.H === 8 ? stamp(f, seal, {g: gold[3], G: gold[4]}) : undefined) ?? polish(red, base, f),
 ink: (f, base = 2) => polish(ink, base, f),
 gold: (f, base = 2) => polish(gold, base, f),
 jade: (f, base = 3) => polish(jade, base, f),
 // Red pillars wear a gold shoe and a gold collar.
 post(f) {
  if (f.side < 4 && (f.y === 0 || f.y === f.H - 1)) return gold[f.y ? 2 : 4]
  return pick(red, 4 + (f.x === 0 ? 1 : 0) - (noise(f.x, f.y, f) < .3 ? 1 : 0))
 },
 // The rim is red with a strip of gold leaf along its upper edge.
 rail: f => f.side === 4 ? gold[2 + (f.x + f.y) % 3 % 2] : polish(red, 4, f),
 // A row of gold diamonds on red lacquer, mirrored around the middle of the wall.
 fret(f) {
  if (f.side > 3) return metal(red, 2, f)
  const u = Math.floor(Math.abs(f.x + .5 - f.W / 2)) % 4
  return ['0010', '0101', '0010'][f.y % 3][u] === '1' ? gold[5 - f.y % 3] : pick(red, 4 - f.y % 3 + (noise(f.x, f.y, f) > .7 ? 1 : 0))
 },
 // Carved jade between a gold frame and a dark groove.
 inlay(f) {
  if (f.side !== 0 && f.side !== 2) return metal(gold, 3, f)
  const edge = rim(f)
  if (edge === 0) return pick(gold, f.y === 0 ? 4 : f.y === f.H - 1 ? 1 : 3)
  const cloud = stamp(f, '..11..\n.1..1.\n..11..', {1: jade[6]})
  return cloud ?? pick(jade, 4 - (noise(f.x, f.y, f, 3) < .35 ? 1 : 0) - (f.y === 1 ? 1 : 0))
 },
 // Lamplight in the round window. Its corners vanish behind the gold ring.
 moon(f) {
  if (f.side !== 1) return metal(ink, 1, f)
  return reach(f) > 3.4 ? gold[2] : shine(f.tones('ember'), 5.2, f, .75)
 },
 hub(f) {
  if (f.side !== 1 || f.W < 4) return metal(gold, 3, f)
  const cx = f.x - f.W / 2 + .5, cy = f.y - f.H / 2 + .5
  if (Math.abs(cx) < 1 && Math.abs(cy) < 1) return ink[0]
  return pick(gold, 3 - (cx + cy > 1 ? 1 : 0) + (cx + cy < -1 ? 1 : 0))
 },
 // Barrel tiles run down the slope. `turned` lays them along the other axis for the side eaves.
 tiles(f, turned = 0) {
  if (f.side === 5) return ((turned ? f.y : f.x) + 40) % 3 ? ink[1] : red[3]
  if (f.side !== 4) return jade[f.x % 2 ? 4 : 1]
  const u = (turned ? f.y : f.x) % 3, v = (turned ? f.x : f.y) % 4
  const lip = v === 3 ? -1 : 0
  return pick(jade, [1, 5, 3][u] + (u ? lip : 0) - (u && noise(f.x, f.y, f, 5) < .25 ? 1 : 0))
 },
 // Black lacquer lid with a crane in gold leaf.
 ceiling(f) {
  if (f.side !== 5) return metal(red, 3, f)
  const leaf = stamp(f, crane, {d: gold[1], g: gold[3], G: gold[5], y: gold[2], r: red[6]}, [0, 2])
  return leaf ?? pick(ink, 1 + (noise(f.x, f.y, f) > .75 ? 1 : 0))
 },
 lining: f => f.side < 4 ? pick(red, 2 - 2 * f.y / f.H + (noise(f.x, f.y, f) > .7 ? 1 : 0)) : metal(red, 1, f),
 // Silk cord: one lit edge, one shaded edge and a twist every third texel.
 cord(f, base = 5) {
  const [along, across] = f.W >= f.H ? [f.x, f.y] : [f.y, f.x]
  return pick(red, base - across % 2 - (along % 3 === 2 ? 1 : 0) + (f.side === 4 ? 1 : f.side === 5 ? -1 : 0))
 },
 // Loose threads: light and dark columns that darken toward the ends.
 fringe(f) {
  if (f.side > 3) return metal(red, 3, f)
  return pick(red, (f.x % 2 ? 4 : 5) - (f.y === 0 ? 1 : 0) - (f.y === f.H - 1 && f.x % 2 ? 1 : 0))
 },
 // Cast bronze: a bright raised rim around a darker field. `outer` names the row that belongs to the rim.
 cash(f, outer = 0) {
  if (f.side !== 4) return pick(gold, f.side === 5 ? 2 : 3 - f.x % 2)
  const edge = f.W > 2 ? f.y === outer || f.x === 0 || f.x === f.W - 1 : f.x === outer
  return edge ? gold[f.x + f.y < 5 ? 6 : 5] : gold[noise(f.x, f.y, f, 0, 1) < .4 ? 2 : 3]
 },
 // The bi carries rows of raised grains.
 bi: f => pick(jade, f.side === 4 ? (f.x + f.y) % 3 ? 4 : 5 : f.side === 5 ? 2 : 3),
 envelope(f) {
  if (f.side !== 4) return metal(red, 4, f)
  if (f.y < 2) return f.y === 1 ? red[2] : red[6]
  const cx = Math.abs(f.x + .5 - f.W / 2), cy = Math.abs(f.y - 3.5)
  if (cx + cy < 1.6) return gold[f.y === 3 ? 5 : 3]
  return pick(red, 5 - (noise(f.x, f.y, f) < .3 ? 1 : 0))
 },
 china(f, base = 3) {
  if (f.side < 4 && f.H > 2 && f.y === 1) return jade[3 + f.x % 2]
  return metal(porcelain, base, f)
 }
}

const slope = 26.565, eaves = [['front_left', -9.5], ['front_right', 9.5]]

export function model({bone, box, band, tub, ring, lid, lock, loot, topper}) {
 // Cabinet: red walls and pillars on a black plinth with gold feet.
 for (const s of sides) for (const z of sides) {
  box('ink', s * 6.5, 1, z * 4.5, 4, 2, 4)
  box('gold', s * 8.5, .5, z * 6.5, 2, 1, 2)
 }
 tub('lacquer', 2, 16, 8, 12, {inside: 'lining', top: 'lacquer:2'})
 band('ink', 2, 18, 1, 14, 1)
 band('rail', 9, 18, 1, 14, 1)
 for (const s of sides) {
  for (const z of sides) box('post', s * 8, 6, z * 6, 2, 6, 2)
  box('inlay', s * 8, 6, 0, 1, 5, 6)
  box('gold', s * 5, 10, 6.5, 3, 2, 2)
 }
 box('coins', 0, 5, 0, 12, 4, 8)
 box('coins', 0, 7.5, .5, 10, 1, 6)

 // The moon gate: a gold ring around a lamplit window. The lattice turns with the key.
 const gate = 5.7
 box('moon', 0, gate, -6.7, 6, 6, 1)
 ring('gold', 0, gate, -7.5, 3.5, {axis: 'z', deep: 2, n: 4})
 ring('gold:3', 0, gate, -7.5, 3.5, {axis: 'z', deep: 1, n: 4, twist: 45})
 lock(0, gate, -8)
 box('ink:1', 0, gate, -7.6, 6, 1, 1)
 box('ink:1', 0, gate, -7.6, 1, 6, 1)
 box('hub', 0, gate, -8.2, 4, 4, 1)
 for (const s of sides) {
  bone('knocker_' + hand(s), s * 5.5, 7, -7)
  box('gold:3', s * 5.5, 7.5, -6.8, 1, 1, 1)
  for (const x of sides) box('gold', s * 5.5 + x, 6, -7, 1, 1, 1)
  box('gold', s * 5.5, 5, -7, 1, 1, 1)
 }

 // Lid: a fretwork frieze below a hip-and-gable roof. The ridge runs from side to side at z -1.
 lid(10, 7)
 band('fret', 10, 16, 3, 12, 1, {inside: 'lining'})
 box('tiles', 0, 13.5, -7, 20, 1, 4)
 box('tiles', 0, 13.5, 6, 20, 1, 2)
 for (const s of sides) {
  box('tiles:1', s * 8.5, 13.5, 0, 3, 1, 10)
  box('tiles:1', s * 8, 14.5, -1, 2, 1, 10)
 }
 box('lacquer', 0, 14.5, -1, 14, 1, 12, {skin: {bottom: 'ceiling'}})
 box('lacquer', 0, 15.5, -1, 14, 1, 8)
 box('gold', 0, 16.5, -1, 14, 1, 4)
 for (const z of sides) {
  box('tiles', 0, 15.95, -1 + z * 3.22, 15, 1, 7, {pitch: z * slope})
  for (const s of sides) box('gold', s * 8, 16.2, -1 + z * 3.3, 1, 1, 7, {pitch: z * slope})
 }
 box('gold', 0, 18, -1, 15, 1, 2)
 for (const s of sides) {
  box('gold', s * 8, 18.6, -1, 2, 3, 2)
  box('gold:3', s * 7, 20.1, -1, 2, 1, 1)
  // Gold hips sweep up at the four corners.
  for (const [z, yaw] of [[-8.4, 45], [6.2, 135]]) {
   box('gold', s * 9.2, 14.2, z, 2, 1, 4, {yaw: -s * yaw})
   box('gold:3', s * 10.6, 15.1, z + Math.sign(z) * 1.4, 2, 1, 3, {yaw: -s * yaw, pitch: 42})
  }
 }
 // Each tassel turns one unit below the eave, so it can lie flat against it.
 for (const [, x] of eaves) box('gold', x, 12.5, -8, 1, 1, 1)
 for (const [name, x] of eaves) {
  bone('tassel_' + name, x, 12, -8, 'lid')
  box('gold:3', x, 11.5, -8, 2, 1, 2)
  box('fringe', x, 9.5, -8, 2, 3, 2)
 }

// The upper layer leaves first and every piece flies to its own side: two up, two out, the coins to the middle.
 loot('envelope', -3.5, 13.4, -.5, [-7.2, 23, -.4], {delay: 0, time: .7, toss: .6, turns: 0, grow: 1.1, amp: .4, phase: .55, swing: 10, tilt: [-78, 10, 6]})
 box('envelope', -3.5, 13.4, -.5, 4, 1, 6)
 loot('bi', 2.6, 13.2, .2, [7, 22.8, -.4], {delay: .1, time: .7, toss: .6, grow: 1.1, amp: .4, phase: .1, swing: 12, tilt: [-80, -10, 0]})
 for (const s of sides) {
  box('bi', 2.6, 13.2, .2 + s * 3, 3, 1, 1)
  box('bi', 2.6, 13.2, .2 + s * 2, 5, 1, 1)
  box('bi', 2.6 + s * 3, 13.2, .2, 1, 1, 3)
  box('bi', 2.6 + s * 2, 13.2, .2, 1, 1, 3)
 }
 loot('coins', 3.9, 11.2, 0, [0, 18.8, -4.8], {delay: .2, time: .7, toss: .8, grow: 1, amp: .45, phase: .75, swing: 12, tilt: [-78, -6, 0]})
 for (const [x, y, z] of [[3.4, 11.9, -1.2], [4.4, 10.6, 1.2]]) for (const s of sides) {
  box('cash:' + (s > 0 ? 0 : 1), x, y, z + s * 2, 6, 1, 2)
  box('cash:' + (s > 0 ? 1 : 0), x + s * 2, y, z, 2, 1, 2)
 }
 // The rear coin would fill the hole of the front one, so a dark plate keeps the square readable.
 box('ink:0', 3.4, 11.9, -1.2, 2, 1, 2)
 loot('sycee', 1.4, 9.5, -2.4, [8, 14.2, -1.6], {delay: .46, time: .75, toss: .8, turns: 0, grow: 1.1, amp: .35, phase: .4, swing: 8, tilt: [-16, 12, 0]})
 box('gold', 1.4, 8.6, -2.4, 4, 1, 2)
 box('gold', 1.4, 9.5, -2.4, 6, 1, 3)
 for (const s of sides) box('gold', 1.4 + s * 3, 10.4, -2.4, 2, 1, 3, {roll: s * 28})
 box('gold:3', 1.4, 10.4, -2.4, 3, 1, 2)
 loot('teapot', -2, 9.5, 1.7, [-8.4, 14.6, -1], {delay: .54, time: .75, toss: .8, turns: 0, grow: 1.1, amp: .35, phase: .3, swing: 8, tilt: [8, -12, 0]})
 box('china', -2, 9.6, 1.7, 5, 3, 4)
 box('china:4', -2, 11.5, 1.7, 3, 1, 3)
 box('gold', -2, 12.4, 1.7, 1, 1, 1)
 box('china', 1.1, 10, 1.7, 3, 1, 1, {roll: -40})
 box('jade', -5, 10.6, 1.7, 1, 1, 1)
 box('jade', -5.8, 9.6, 1.7, 1, 2, 1)
 box('jade', -5, 8.6, 1.7, 1, 1, 1)

 // The knot: three thick cords weave over and under three others. An open loop with a gold bead sits at each free
 // corner, a gold stud in the middle and a jade bead above the tassel.
 const y = 31, z = -1, turned = {roll: 45, about: [0, y, z]}
 topper(0, y, z, {to: [0, y + 6.5, -1.5], hover: .6, sway: 16, grow: 1.05})
 for (const i of [-1, 0, 1]) {
  box('cord:6', i * 2.5, y, z - .5, 2, 7, 1, turned)
  box('cord:3', 0, y + i * 2.5, z + .5, 7, 2, 1, turned)
  // Every other crossing swaps the upper cord, seen from both sides.
  for (const j of [-1, 0, 1]) if ((i + j) % 2) {
   box('cord:3', i * 2.5, y + j * 2.5, z - 1, 3, 2, 1, turned)
   box('cord:6', i * 2.5, y + j * 2.5, z + 1, 2, 3, 1, turned)
  }
 }
 box('gold:3', 0, y, z, 2, 2, 3)
 for (const [a, b] of [[-1, 1], [1, -1], [1, 1]]) {
  box('cord', a * 2, y + b * 4.5, z, 1, 2, 2, turned)
  box('cord', a * 4, y + b * 5, z, 3, 1, 2, turned)
  box('cord', a * 5, y + b * 3, z, 1, 3, 2, turned)
  box('cord', a * 4, y + b * 2, z, 1, 1, 2, turned)
  box('gold:3', a * 3.5, y + b * 3.5, z, 1, 1, 3, turned)
 }
 box('gold', 0, y - 4.5, z, 2, 1, 3)
 bone('knot_tassel', 0, y - 5, z, 'topper')
 box('jade', 0, y - 6, z, 3, 2, 3)
 box('gold', 0, y - 7.5, z, 2, 1, 2)
 box('fringe', 0, y - 9.5, z, 3, 3, 3)
}

export function key({bone, box}) {
 // The bow is a coin with a real square hole.
 for (const s of sides) {
  box('gold', s * 2, -4, 0, 2, 4, 1)
  box('gold', 0, -4 + s * 2, 0, 4, 2, 1)
 }
 box('gold', 0, -.5, 0, 3, 1, 2)
 box('lacquer:4', 0, 1, 0, 2, 2, 2)
 // A square shaft with one long and one short tooth.
 box('gold', 0, 5, 0, 2, 6, 1)
 box('gold:3', 2.5, 7, 0, 3, 2, 1)
 box('gold', 2, 4.5, 0, 2, 1, 1)
 box('jade:5', 0, -7.5, 0, 1, 1, 1)
 box('fringe', 0, -9.5, 0, 2, 3, 2)
}
export const icon = {
 keys: {g: gold[4], G: gold[6], d: gold[2], r: red[4], R: red[6], j: jade[5]},
 rows: `
................
.R..............
.rR..GGG........
..rjGGggd.......
...GG..gd.......
...Gg..gd.......
...gggggd.......
....dddrR.......
.......rrg......
.........Gg.....
..........Gg.gG.
...........Ggd..
............Ggd.
...........gdGg.
...........G..d.
................`
}

const {click, slam} = beats
const knock = (p, k) => { for (const s of sides) p.turn('knocker_' + hand(s), k) }
// Tassels hang from the lid and lie against the eave once it stands open.
const hang = (p, i, roll) => {
 const lid = -(p.pose.lid?.rotation[0] ?? 0)
 p.turn('tassel_' + eaves[i][0], -Math.min(84, lid * .84), 0, roll)
}
const each = (p, roll) => eaves.forEach((_, i) => hang(p, i, roll(i)))
const still = (t, from, to) => 1 - ramp(t, from, to)
export const motion = {
 // A draft passes under the eaves from left to right and reaches the knot last.
 idle(p, t, u) {
  each(p, i => 20 * bump(t, .2 + .4 * i, 1.9 + .4 * i) * wave((t - .2 - .4 * i) / .85))
  p.turn('knot_tassel', 0, 0, 14 * bump(t, 1, 3.1) * wave((t - 1) / .7) + 3 * wave(u, 1))
 },
 unlock(p, t) {
  each(p, i => 16 * ring(t, click + .05 * i, 2.6, 4) * still(t, 1.35, 1.6))
  p.turn('knot_tassel', 0, 0, 14 * ring(t, click + .1, 2.4, 4) * still(t, 1.35, 1.6))
  knock(p, 34 * Math.abs(ring(t, click, 2.4, 5)) * still(t, 1.4, 1.6))
 },
 open(p, t) {
  each(p, i => 14 * ring(t, .5 + .06 * i, 2.4, 4) * still(t, 1.3, 1.6))
  p.turn('knot_tassel', 20 * bump(t, 0, .5), 0, 12 * ring(t, .4, 2, 3) * still(t, 1.3, 1.6))
  knock(p, 26 * Math.abs(ring(t, .48, 2.4, 5)) * still(t, 1.3, 1.6))
 },
 opened(p, t, u) {
  each(p, i => 5 * bump(t, .3 * i, 2.6 + .3 * i) * wave(u, 2))
  p.turn('knot_tassel', 0, 0, 9 * wave(u, 2))
 },
 close(p, t) {
  each(p, i => 20 * ring(t, slam + .04 * i, 3, 5) * still(t, 1, 1.2))
  p.turn('knot_tassel', -16 * bump(t, .5, 1.1), 0, 0)
  knock(p, 40 * Math.abs(ring(t, slam, 2.8, 5)) * still(t, 1, 1.2))
 },
 hit(p, t) {
  each(p, i => 18 * ring(t, .02 + .03 * i, 3.4, 6) * still(t, .34, .5))
  p.turn('knot_tassel', 0, 0, 16 * ring(t, .05, 3, 5) * still(t, .34, .5))
  knock(p, 36 * Math.abs(ring(t, .02, 3, 6)) * still(t, .34, .5))
 }
}
