import {sides} from '../kit.mjs'
import {metal, noise, pick, polish, rim, reach, shine, stamp} from '../brushes.mjs'
import {ramp, back, bump, ease, quick, wave, ring} from '../curves.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'meridian_vault', color: '#22315c', spot: '#e2a95a',
 story: 'A pocket observatory that keeps its own sky. The hands meet on the meridian once, and only for the right key.',
 loot: 'an hourglass, a star map, a gold star, a crescent moon and star coins', top: 'an armillary sphere: a blue planet, two gold rings and one small moon',
 key: {name: 'Astral Key', about: 'A crescent that cradles a star with a piece of blue sky in it.'}
}
export const tones = {
 night: list('0e142c 172143 22315c 304678 45639a 7093bf'),
 gold: list('59372c 865134 b97936 e0a245 f5ca6c fff0b4'),
 bronze: list('352227 543636 784b36 98643e bf904e eac680'),
 ivory: list('535255 85836d aaa987 d5c8a0 ece0bc fff4d5'),
 ink: list('110f20 1e192e 2b243b 393147 51445f 716181'),
 glass: list('455e70 648497 8fb0bd b7d3d8 dcecea f8fcf6'),
 moon: list('5a6588 7f8aac a4afc8 c6cfdd e6e9ec fffdf2')
}
const {night, gold, bronze, ivory, ink, glass, moon} = tones
const chart = {
 '.': '', l: night[4], s: ivory[5], i: ivory[3], g: gold[3], G: gold[4], d: gold[2]
}
// The emblem of the key on the ceiling of the open dome: a crescent that cradles a star.
const sky = `
l...gGG...s.
...gGG......
.s.GG...A...
...GG..AsA..
...GG...A..l
...dGG......
.l..dGGG..s.
s.....l.....`

export const styles = {
 night: (f, base = 2) => polish(night, base, f),
 // Thin strips would be all highlight, so they start one tone lower.
 gold: (f, base = 3) => metal(gold, base - (f.side < 4 && f.H < 2 ? 1 : 0), f),
 bronze: (f, base = 3) => metal(bronze, base - (f.side < 4 && f.H < 2 ? 1 : 0), f),
 moon: (f, base = 3) => metal(moon, base, f),
 // Corner columns: a bright cap, a dark neck and one lit edge.
 column(f) {
  if (f.side > 3 || f.H < 4) return metal(gold, 3, f)
  if (f.y === 0 || f.y === f.H - 1) return pick(gold, f.y ? 3 : 5)
  if (f.y === 1 || f.y === f.H - 2) return gold[1]
  return pick(gold, (f.x ? 2 : 4) - (noise(f.x, f.y, f) > .7 ? 1 : 0))
 },
 // Smooth enamel with an inlaid crescent, or a constellation on the back.
 inlay(f) {
  if (f.side > 3 || f.W < 6) return metal(night, 3, f)
  const mark = f.W > 9 ? 's...i...s.\n.l.l.l.l..\n..s...s..i' : '.gG....\ngG...s.\ngG.....\ngGG.s..\n.dgG...'
  return stamp(f, mark, chart) ?? polish(night, 2, f)
 },
 // Ivory hour marks around a glowing sky.
 dial(f) {
  if (f.side !== 1) return metal(bronze, 2, f)
  const x = f.x + .5 - f.W / 2, y = f.y + .5 - f.H / 2, r = Math.hypot(x, y)
  if (r > 3.55) return x === 0 || y === 0 || Math.abs(Math.abs(x) - Math.abs(y)) < .5 ? ivory[5] : night[(f.x + f.y) % 2]
  return shine(f.tones('azure'), 4.6 - r * 1.05, f, 0)
 },
 boss(f) {
  if (f.side !== 1) return metal(gold, 3, f)
  if (f.x === 1 && f.y > 0) return ink[0]
  return pick(gold, f.x + f.y < 2 ? 5 : f.x + f.y > 3 ? 3 : 4)
 },
 needle: (f, base = 4) => pick(ivory, base + (f.y === 0 ? 1 : 0)),
 // Dome enamel: a lit upper edge on every step, a dark foot and quiet tops, so the tiers read at a glance.
 dome(f, base = 2) {
  const n = noise(f.x, f.y, f, f.side + 2, 3)
  if (f.side > 3) return pick(night, base + (n > .74 ? 1 : 0))
  return pick(night, f.y === 0 ? base + 2 : base - (f.y === f.H - 1 ? 1 : 0))
 },
 // The one open shutter: starlight between two gold rails, brightest at the front.
 slit(f) {
  if (f.side !== 1 && f.side !== 4) return metal(gold, 3, f)
  if (f.x === 0 || f.x === f.W - 1) return pick(gold, f.x ? 3 : 4)
  if (f.side === 4 && f.y === 0) return gold[4]
  return f.tones('azure')[f.side === 1 ? 3 + (f.y === 0 ? 1 : 0) : f.y > 4 ? 4 : f.y > 2 ? 3 : 2]
 },
 lining(f) {
  const n = noise(f.x, f.y, f, f.side + 9), fall = f.side < 4 ? 1.8 * f.y / f.H : 1.2
  if (n > .93) return night[4]
  return pick(night, 1.8 - fall + (n > .7 ? .7 : 0))
 },
 // The ceiling of the dome is a star chart. The outer texels vanish behind the walls.
 sky(f) {
  if (f.side !== 5) return pick(gold, f.x % 4 === 1 ? 5 : 4)
  const edge = rim(f)
  if (edge === 0) return gold[1]
  if (edge === 1) return pick(gold, f.x + f.y < 13 ? 3 : 2)
  return stamp(f, sky, {...chart, A: f.tones('azure')[4]}) ?? pick(night, noise(f.x, f.y, f) > .72 ? 2 : 1)
 },
 // A small ocean world: bright seas and pale land.
 planet(f) {
  const x = f.x - Math.floor(f.W / 2), y = f.y - Math.floor(f.H / 2), n = noise(x + 9, y + 9, {W: 5, H: 5}, f.side * 7)
  const lit = f.side === 4 ? 3.4 : f.side === 5 ? .6 : 2.6 - y * .5 - x * .25
  return pick(f.tones('azure'), lit + (n > .62 ? 1.4 : n < .2 ? -.8 : 0))
 },
 // Glass with sand inside. `fill` counts the sand rows from the bottom.
 bulb(f, fill = 1) {
  if (f.side > 3) return pick(f.side === 4 ? glass : gold, 3)
  if (f.y >= f.H - fill) return pick(gold, 4 - (f.x === f.W - 1 ? 1 : 0))
  return pick(glass, f.x === 0 ? 5 : f.x === f.W - 1 ? 2 : 3)
 },
 // The open part of the star map.
 map(f) {
  if (f.side !== 4) return pick(ivory, (f.x + f.y) % 3 ? 3 : 2)
  return stamp(f, 's...G\n.l.l.\n..s..\nl...i', chart) ?? pick(night, f.y === 0 ? 1 : 2)
 },
 // A struck coin: a bright rim around a dark square stamp.
 token(f) {
  if (f.side !== 1 && f.side !== 3) return pick(gold, f.side === 4 ? 4 : 2)
  return pick(gold, reach(f) < 1 ? f.x + f.y < (f.W + f.H) / 2 ? 2 : 3 : f.x + f.y < (f.W + f.H) / 2 - 1 ? 5 : 4)
 },
 paper: f => pick(ivory, f.side === 4 ? 5 : f.side === 5 ? 2 : f.y === 0 ? 4 : 3)
}

// A four-pointed star around the axis `up`: 'y' lies flat, 'z' stands. A diamond fills the corners of the cross.
function star({box}, paint, x, y, z, {up = 'z', wide = 7, body = 4} = {}) {
 const place = (style, a, b, deep, turn = {}) => box(style, x, y, z, a, ...(up === 'z' ? [b, deep] : [deep, b]), turn)
 const turn = up === 'z' ? {roll: 45} : {yaw: 45}
 place(paint, 1, wide, 1)
 place(paint, wide, 1, 1)
 place(paint, body, body, 2, turn)
 place('glow:azure:3', 2, 2, 3)
}
// A crescent: thick in the middle, thin at both horns, open to the right.
function crescent({box}, paint, x, y, z, r, up = 'z', deep = 1) {
 for (const [i, thick] of [[1, 1], [0, 1], [7, 2], [6, 2], [5, 2], [4, 1], [3, 1]]) {
  const horn = i === 1 || i === 3, w = Math.round((r - .5 + thick) * .83) - (horn ? 1 : 0), a = i * 45 - (horn ? (2 - i) * 7 : 0), at = r + (thick - 1) / 2, c = Math.cos(a * Math.PI / 180) * at, s = Math.sin(a * Math.PI / 180) * at
  if (up === 'z') box(paint, x + s, y + c, z, w, thick, deep, {roll: -a})
  else box(paint, x + s, y, z - c, w, deep, thick, {yaw: -a})
 }
}

export function model({bone, box, band, tub, ring, disc, spin, spot, lid, lock, loot, topper}) {
 // Three crossed plates make a rounder dial than an octagon.
 const round = (paint, size, z, deep) => {
  for (const [w, h] of [[size, size - 6], [size - 2, size - 2], [size - 6, size]]) box(paint, 0, 6.5, z, w, h, deep)
 }
 // A stepped plinth carries four columns and enamel walls.
 box('bronze:2', 0, .5, 0, 20, 1, 16)
 box('gold', 0, 1.5, 0, 18, 1, 14)
 tub('night', 2, 16, 7, 12)
 for (const s of sides) {
  for (const z of [-6, 6]) box('column', s * 8, 5.5, z, 2, 7, 2)
  box('inlay', s * 8, 5.5, 0, 1, 6, 8)
 }
 box('inlay', 0, 5.5, 6, 12, 5, 1)
 band('bronze:4', 9, 18, 1, 14, 2, {top: 'gold:3'})
 box('coins', 0, 5, 0, 12, 4, 8)
 box('coins', 2.6, 7.2, 1, 6, 1, 5)
 spot('fx_dial', 0, 6.5, -9.5)

 // The dial is wider than the wall is high and rises over the rim like a rising moon.
 round('gold:3', 11, -7.5, 1)
 round('dial', 9, -8, 2)
 bone('needle_short', 0, 6.5, -9.2)
 box('needle:3', 0, 8.5, -9.2, 1, 3, 1, {roll: 60, about: [0, 6.5, -9.2]})
 bone('needle_long', 0, 6.5, -9.4)
 box('needle', 0, 8.9, -9.4, 1, 4, 1)
 lock(0, 6.5, -9.6)
 box('boss', 0, 6.5, -9.6, 3, 3, 2)

 // The dome: a gold cornice, an enamel drum and two rounded steps, split by one bright shutter.
 lid(10, 7)
 band('gold', 10, 18, 1, 14, 2, {inside: 'lining', bottom: 'gold:2'})
 band('night', 11, 16, 3, 12, 1, {inside: 'lining'})
 for (const s of sides) for (const z of [-5.5, 5.5]) box('gold:4', s * 7.5, 12.5, z, 2, 3, 2)
 box('sky', 0, 14.5, 0, 16, 1, 12)
 for (const [w, d] of [[14, 8], [12, 10]]) box('dome:2', 0, 16, 0, w, 2, d)
 for (const [w, d] of [[10, 6], [8, 8]]) box('dome:4', 0, 17.5, 0, w, 1, d)
 box('slit', 0, 16.3, -1.5, 4, 4, 8)

 // The treasures leave from the top of the pile and spread to the four corners, with the coins in the middle.
 loot('hourglass', -3.5, 10.3, .6, [-8.8, 14.6, -.4], {delay: .26, time: .64, turns: 0, toss: 1, grow: 1.05, amp: .4, swing: 10, tilt: [0, 14, 7]})
 for (const y of sides) box('gold', -3.5, 10.3 + y * 3, .6, 5, 1, 5)
 for (const x of sides) for (const z of sides) box('bronze:3', -3.5 + x * 1.9, 10.3, .6 + z * 1.9, 1, 5, 1)
 box('bulb:1', -3.5, 11.8, .6, 3, 2, 3)
 box('gold:4', -3.5, 10.3, .6, 1, 1, 1)
 box('bulb:1', -3.5, 8.8, .6, 3, 2, 3)
 loot('star_map', 2.7, 8.9, .1, [8.6, 14.9, -1.6], {delay: .4, time: .7, turns: 0, toss: 1, grow: 1.05, amp: .35, phase: .3, swing: 7, tilt: [-76, -6, 0]})
 box('map', 2.7, 8.9, .1, 5, 1, 4)
 for (const z of sides) {
  box('paper', 2.7, 8.9, .1 + z * 2.5, 6, 2, 2)
  for (const s of sides) box('gold', 2.7 + s * 3.2, 8.9, .1 + z * 2.5, 1, 1, 1)
 }
 loot('star', 2.6, 11.1, 0, [-8.4, 24, -.4], {delay: .2, time: .8, turns: 1, toss: 1.4, grow: 1.05, amp: .45, phase: .62, swing: 12, tilt: [-84, 0, 0]})
 star({box}, 'gold', 2.6, 11.1, 0, {up: 'y'})
 loot('crescent', 3.7, 13.1, 0, [8.6, 24, -.4], {delay: 0, time: .75, turns: 1, toss: 1.6, grow: 1.05, amp: .45, phase: .8, swing: 12, tilt: [-82, 0, 10]})
 crescent({box}, 'moon:2', 3.7, 13.1, 0, 2.5, 'y')
 loot('coins', -4, 9.2, -3.4, [.2, 14.7, -3.8], {delay: .62, time: .7, turns: -1, toss: 1.2, grow: 1.05, amp: .4, phase: .1, swing: 14, tilt: [0, 10, 0]})
 disc('token', -4.9, 10, -4, 4, {axis: 'z', cut: 1})
 disc('token', -3.1, 8.5, -2.8, 4, {axis: 'z', cut: 1})

 // The armillary sphere: the meridian ring turns on its poles, the tilted orbit carries the moon.
 topper(0, 27, 0, {to: [0, 34.6, -1], hover: .6, sway: 10, grow: 1.05})
 bone('planet', 0, 27, 0, 'topper')
 box('planet', 0, 27, 0, 5, 5, 3)
 box('planet', 0, 27, 0, 5, 3, 5)
 box('planet', 0, 27, 0, 3, 5, 5)
 spin('y', 1)
 bone('meridian', 0, 27, 0, 'topper')
 ring('gold', 0, 27, 0, 6, {axis: 'z', thick: 1, deep: 2})
 for (const s of sides) box('needle', 0, 27 + s * 7, 0, 2, 1, 2)
 spin('y', -1)
 bone('orbit_tilt', 0, 27, 0, 'topper')
 bone('orbit', 0, 27, 0, 'orbit_tilt')
 ring('gold:4', 0, 27, 0, 4.1, {thick: 1, deep: 1})
 box('moon:4', 4.1, 27, 0, 2, 2, 2)
 spin('y', 1)
}

export function key({box}) {
 crescent({box}, 'gold', -.4, -5, 0, 3.4, 'z', 2)
 star({box}, 'gold', 1, -5, 0, {wide: 5, body: 3})
 box('gold:4', 0, -.6, 0, 3, 1, 3)
 box('night:3', 0, .9, 0, 2, 2, 2)
 box('gold:4', 0, 2.4, 0, 3, 1, 3)
 box('gold', 0, 4.9, 0, 1, 4, 1)
 box('gold:4', 1.4, 6.4, 0, 2, 1, 1)
 box('gold:4', 1.4, 4.4, 0, 2, 1, 1)
}
export const icon = {
 keys: {g: gold[3], G: gold[4], W: gold[5], d: gold[2], D: gold[1], a: '36a3f0', A: 'aeebff', n: night[4]},
 rows: `
................
...WGG..........
..WGg...........
.WGg...W........
.GG...WAG.......
.GG.WGAaagg.....
.Gg...Gag.......
.dGg...g........
..dGg....gG.....
...ddGGGGg......
.....dddgnn.....
.........nGg....
..........dGg...
...........dGgG.
............dGd.
...........Gg.d.`
}

const {turn, click, slam} = beats
// Both hands meet on the meridian: the long one points down, the short one up.
function align(p, k) {
 p.turn('needle_long', 0, 0, -180 * k)
 p.turn('needle_short', 0, 0, -60 * k)
}
const tilt = (p, t) => p.turn('orbit_tilt', 8 * wave(t / 3.2, 1, .25), 0, 24)
export const motion = {
 lid: {stop: .52, over: 2.6, rebound: 2.6},
 fx: {},
 // The long hand ticks through eight marks. Each step overshoots a little.
 idle(p, t) {
  tilt(p, t)
  const step = Math.min(7, Math.floor(t / .4 + 1e-6)), k = back(ramp(t - step * .4, .2, .4), 2.2)
  p.turn('needle_long', 0, 0, -45 * (step + k))
 },
 unlock(p, t) {
  tilt(p, 0)
  align(p, back(ramp(t, turn, click + .2), 1.4))
 },
 open(p, t) {
  tilt(p, 0)
  align(p, 1)
  p.turn('needle_long', 0, 0, 9 * ring(t, .5, 3, 5) * (1 - ramp(t, 1.2, 1.6)))
 },
 opened(p, t) {
  tilt(p, t)
  align(p, 1)
 },
 close(p, t) {
  tilt(p, 0)
  align(p, 1 - ease(ramp(t, .1, slam)))
  p.turn('needle_long', 0, 0, 10 * bump(t, slam, slam + .2))
 },
 hit(p, t) {
  tilt(p, 0)
  p.turn('needle_long', 0, 0, 40 * ring(t, .02, 3, 8) * (1 - ramp(t, .36, .5)))
  p.turn('needle_short', 0, 0, -24 * ring(t, .02, 2.4, 8) * (1 - ramp(t, .36, .5)))
 }
}
