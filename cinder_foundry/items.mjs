import {PNG} from 'pngjs'
import {ramps} from './paint.mjs'
import {product} from './kit.mjs'

const {iron, slate, steel, red, ivory, copper, wood, smoke, lava, gold} = ramps

// Each icon is a 16x16 grid. A dot is transparent; the build traces a 1 px iron outline around the shape.
// Keys listed in bare, such as steam, stay unoutlined.
const icons = {
 steel_ingot: {
  keys: {a: steel[5], b: steel[4], c: steel[3], d: steel[2], e: steel[1], f: steel[0], g: steel[3]},
  rows: `
................
................
................
................
................
....aaaaaaaa....
...abbbbbbbbc...
...cccccccccc...
...gddddddddf...
..gddddeedddde..
..gdddeddddddf..
.gddddddddddddf.
.ffffffffffffff.
................
................
................`
 },
 ember_coal: {
  keys: {a: iron[5], b: iron[4], c: iron[3], d: iron[2], e: iron[1], r: lava[0], o: lava[2], y: lava[5]},
  rows: `
................
................
................
......abba......
....abcccrdd....
...abcdddordd...
..abcdddroddde..
..bcddddoyrdde..
.bcdddddoyrddde.
.bcddddoyyordde.
.cddddoyyodoore.
.cddrooyordddde.
..drrooddddddde.
...edddddddee...
.....eeeeee.....
................`
 },
 foundry_tea: {
  bare: 'st', keys: {s: smoke[3], t: smoke[2], v: ivory[5], w: ivory[4], u: ivory[2], b: copper[1], c: copper[2], R: red[4], r: red[3], q: red[2], x: iron[2]},
  rows: `
....s...s.......
.....t...t......
....s...s.......
.....t..........
................
...wvvvvvvw.....
..wbbbbbbbbw....
..ucccbbbbbu....
..RRRRRRRrqq.rr.
..RRRRRRrrqq..r.
..RRvRRRrrqq..r.
..RRRRRRrrqq..r.
..RRRRRRrrqqrr..
..RRRRRRrrqq....
...uuuuuuuu.....
................`
 },
 forge_hammer: {
  keys: {a: slate[5], b: slate[4], c: slate[3], d: slate[2], e: slate[1], s: steel[4], h: ivory[3], i: ivory[2], r: red[4], q: red[2], k: iron[3]},
  paint(x, y) {
   const d1 = x - y, d2 = x + y
   if (d1 >= 4 && d1 <= 8 && d2 >= 9 && d2 <= 21) {
    if (d2 <= 10) return 's'
    if (d2 >= 20) return 'e'
    return d1 === 4 ? 'a' : d1 === 8 ? 'e' : d1 === 5 ? 'b' : d1 === 7 ? 'd' : 'c'
   }
   if (d1 >= -11 && d1 < 4 && (d2 === 15 || d2 === 16)) {
    if (d1 < -10) return 'k'
    if (d1 < -5) return d2 === 15 ? (d1 % 2 ? 'r' : 'q') : 'q'
    return d2 === 15 ? 'h' : 'i'
   }
   return '.'
  }
 },
 shift_token: {
  keys: {a: gold[5], b: gold[4], c: gold[3], d: gold[2], e: gold[1], f: gold[0], s: steel[4]},
  paint(x, y) {
   const r = Math.hypot(x - 7.5, y - 8.5)
   if (y <= 2 && r > 6.6) return (y === 0 && x >= 6 && x <= 9) || (y > 0 && (x === 6 || x === 9)) ? 's' : '.'
   if (r > 6.6) return '.'
   if (Math.hypot(x - 7.5, y - 4.5) < 1.2) return '.'
   if (Math.hypot(x - 7.5, y - 4.5) < 2) return 'f'
   const lit = (7.5 - x) + (8.5 - y)
   if (r > 5.6) return lit > 2 ? 'b' : lit < -3 ? 'f' : 'd'
   const digit = ['111', '1.1', '111', '..1', '111']
   const gx = x - 6, gy = y - 7
   if (gx >= 0 && gx < 3 && gy >= 0 && gy < 5 && digit[gy][gx] === '1') return 'e'
   if (gx >= 1 && gx < 4 && gy >= 1 && gy < 6 && digit[gy - 1][gx - 1] === '1') return 'a'
   return lit > 4 ? 'b' : lit < -4 ? 'd' : 'c'
  }
 }
}

// Every item is a held model. The prop hangs from a grip_root bone whose pivot sits in the fist.
// hold gives the grip_root pose for each camera: rotation in degrees, then position in units.
export const items = []
const item = (id, options) => {
 const kit = product(items, id, {item: true, yaw: .62, pitch: .36, ...options})
 kit.bone('grip_root', 0, 0, 0, null)
 kit.bone('body', 0, 0, 0, 'grip_root')
 return kit
}
{
 const {box} = item('steel_ingot', {
  category: 'items',
  story: 'A bar of cooled foundry steel with the stamp of the night shift. The armadillo will trade one for a warm spot by the furnace.',
  components: {'minecraft:max_stack_size': 64},
  hold: {third: {rotation: [-15, 0, 0], position: [0, 0, 0]}, first: {rotation: [-5, 25, 10], position: [-1, 1, 0]}}
 })
 // The fist closes around the back third of the bar.
 // A tapered bar: a wide foot, a narrower body and the stamped top.
 box('steel', 0, -.5, -3.5, 7, 2, 12)
 box('steel', 0, 1, -3.5, 6, 1, 11)
 box('stamp', 0, 2, -3.5, 5, 1, 10)
}
{
 const {box} = item('ember_coal', {
  category: 'items',
  story: 'A lump of coal that never quite went out. It still burns in a furnace for twice as long as the ordinary kind.',
  components: {'minecraft:max_stack_size': 64, 'minecraft:fuel': {duration: 160}},
  hold: {third: {rotation: [0, 20, 0], position: [0, -1, -3]}, first: {rotation: [10, 20, 0], position: [-2, 1, -2]}}
 })
 // Four dark pieces of one lump around a burning heart. The gaps between them are the cracks.
 box('heart', .2, -.4, -3, 7, 6, 7)
 box('lump', -2.4, -.8, -3, 4, 7, 8, {roll: -5, yaw: 3})
 box('lump', -3.8, -1.2, -3.2, 2, 5, 6, {roll: -5, yaw: 3})
 box('lump', 2.6, -2.7, -3.1, 4, 3, 8, {roll: 6, yaw: -4})
 box('lump', 2.6, 1.7, -4.8, 4, 4, 4, {roll: -8, yaw: 7})
 box('lump', 2.6, 1.5, -.3, 4, 3, 3, {roll: -4, yaw: -8})
 // Small chips cling to the outside.
 box('lump', -2.4, 3, -4, 2, 1, 3, {roll: -8, yaw: 20})
 box('lump', 4.4, -3, -5.5, 2, 2, 2, {yaw: 30, roll: 12})
 box('lump', -3.4, -3.2, -7, 2, 2, 1, {yaw: -20, roll: 10})
}
{
 const {box} = item('foundry_tea', {
  category: 'items',
  story: 'Strong black tea in a chipped enamel mug, brewed on the lid of the pouring furnace. It is always hot and can be drunk at any time.',
  components: {
   'minecraft:max_stack_size': 16,
   'minecraft:food': {nutrition: 3, saturation_modifier: 0.6, can_always_eat: true},
   'minecraft:use_animation': 'drink',
   'minecraft:use_modifiers': {use_duration: 1.6, movement_modifier: 0.35}
  },
  hold: {third: {rotation: [0, -90, 0], position: [0, 0, 0]}, first: {rotation: [0, -120, 0], position: [-1, 1, 0]}}
 })
 // The handle sits at the origin so the fist closes around it.
 box('ivory', -6, -4, 0, 6, 1, 6)
 box('enamel', -6, -0.5, 0, 7, 6, 7)
 for (const s of [-1, 1]) {
  box('ivory', -6, 3, s * 3, 7, 1, 1)
  box('ivory', -6 + s * 3, 3, 0, 1, 1, 5)
 }
 box('red', -1.5, 2, 0, 2, 1, 2)
 box('red', -1.5, -2.5, 0, 2, 1, 2)
 box('red', 0, 0, 0, 1, 5, 2)
 box('smoke', -7, 6, 0, 2, 2, 2)
 box('smoke', -5, 8, -1, 2, 2, 2)
 box('smoke', -6.5, 10, 0, 1, 1, 1)
}
{
 const {box} = item('forge_hammer', {
  category: 'equipment',
  story: 'A smith\'s cross-peen hammer with a slate head and a worn ash handle. It is held like a tool and hits a little harder than a fist.',
  components: {'minecraft:max_stack_size': 1, 'minecraft:hand_equipped': true, 'minecraft:damage': 5},
  hold: {third: {rotation: [-75, 0, 0], position: [0, 0, 0]}, first: {rotation: [-45, 20, 10], position: [-1, 0, 0]}}
 })
 box('iron', 0, -3, 0, 3, 1, 3)
 box('wrap', 0, -1, 0, 3, 3, 3)
 box('ash', 0, 3, 0, 2, 7, 2)
 box('iron', 0, 6, 0, 3, 2, 3)
 box('slate', 0, 8.5, 0, 4, 4, 7)
 // Striking face proud of a chamfered collar, a tapered cross peen and a wedge in the eye.
 box('steel', 0, 8.5, -4, 5, 5, 1)
 box('steel', 0, 8.5, -5, 3, 3, 1)
 box('steel', 0, 8.5, 4, 4, 3, 1)
 box('steel', 0, 8.5, 5, 4, 1, 1)
 box('iron', 0, 10.8, 0, 1, 1, 2)
}
{
 const {box} = item('shift_token', {
  category: 'items',
  story: 'A brass clocking-in token punched for its hook. Number nine has not been collected since the owners left.',
  components: {'minecraft:max_stack_size': 16},
  hold: {third: {rotation: [-60, 0, 0], position: [0, 0, 0]}, first: {rotation: [-45, 0, 15], position: [-1, 0, 0]}}
 })
 // The fingers pinch the lower rim, so the stamped face stays in view.
 const c = 4.5
 box('token', 0, c, 0, 7, 7, 1)
 for (const s of [-1, 1]) {
  box('gold', 0, c + s * 4, 0, 5, 1, 2)
  box('gold', s * 4, c, 0, 1, 5, 2)
  for (const t of [-1, 1]) box('gold', s * 3, c + t * 3, 0, 1, 1, 2)
 }
 box('steel', 0, c + 6, 0, 3, 1, 1)
 for (const s of [-1, 1]) box('steel', s * 1.5, c + 5, 0, 1, 2, 1)
}

// Fill the grid, then trace an outline on every empty pixel that touches the shape.
export function icon(id) {
 const {keys, rows, paint, bare = ''} = icons[id]
 const grid = rows ? rows.trim().split('\n') : Array.from({length: 16}, (_, y) => Array.from({length: 16}, (_, x) => paint(x, y)).join(''))
 if (grid.length !== 16 || grid.some(row => row.length !== 16)) throw Error(id + ' icon must be 16x16')
 const at = (x, y) => x >= 0 && y >= 0 && x < 16 && y < 16 && grid[y][x] !== '.'
 const solid = (x, y) => at(x, y) && !bare.includes(grid[y][x])
 const image = new PNG({width: 16, height: 16})
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
  let hex = null
  if (at(x, y)) {
   hex = keys[grid[y][x]]
   if (!hex) throw Error(id + ' has no color for ' + grid[y][x])
  } else if (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1)) hex = iron[0]
  if (hex) image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * (y * 16 + x))
 }
 return image
}

export function enlarge(source, n) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  const checker = (x >> 5 ^ y >> 5) & 1 ? 0x30181cff : 0x3c2024ff
  image.data.writeUInt32BE(value & 255 ? value : checker, 4 * (y * image.width + x))
 }
 return image
}
