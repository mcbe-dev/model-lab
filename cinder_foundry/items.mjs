import {PNG} from 'pngjs'
import {ramps} from './paint.mjs'

const {iron, slate, steel, red, ivory, copper, wood, smoke, lava, gold} = ramps
const title = id => id.split('_').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')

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
....abccccdd....
...abcddddddd...
..abcddroodddd..
..bcddroyorddd..
.bcdddrooddddde.
.cdrooodddddde..
.cddroyoddroode.
.cdddrooddoyode.
..ddddddddrodde.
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
  keys: {a: slate[5], b: slate[4], c: slate[3], d: slate[2], e: slate[1], s: steel[4], h: wood[4], i: wood[3], j: wood[2]},
  paint(x, y) {
   const d1 = x - y, d2 = x + y
   if (d1 >= 4 && d1 <= 8 && d2 >= 9 && d2 <= 21) {
    if (d2 <= 10) return 's'
    if (d2 >= 20) return 'e'
    return d1 === 4 ? 'a' : d1 === 8 ? 'e' : d1 === 5 ? 'b' : d1 === 7 ? 'd' : 'c'
   }
   if (d1 >= -11 && d1 < 4 && (d2 === 15 || d2 === 16)) return d2 === 15 ? (d1 % 4 === 0 ? 'i' : 'h') : d1 < -8 ? 'j' : 'i'
   return '.'
  }
 },
 shift_token: {
  keys: {a: gold[5], b: gold[4], c: gold[3], d: gold[2], e: gold[1], f: gold[0], m: copper[1]},
  paint(x, y) {
   const r = Math.hypot(x - 7.5, y - 8.5)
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

export const items = [
 {
  id: 'steel_ingot', category: 'items',
  story: 'A bar of cooled foundry steel with the stamp of the night shift. The armadillo will trade one for a warm spot by the furnace.',
  components: {'minecraft:max_stack_size': 64}
 },
 {
  id: 'ember_coal', category: 'items',
  story: 'A lump of coal that never quite went out. It still burns in a furnace for twice as long as the ordinary kind.',
  components: {'minecraft:max_stack_size': 64, 'minecraft:fuel': {duration: 160}}
 },
 {
  id: 'foundry_tea', category: 'items',
  story: 'Strong black tea in a chipped enamel mug, brewed on the lid of the pouring furnace. It is always hot and can be drunk at any time.',
  components: {
   'minecraft:max_stack_size': 16,
   'minecraft:food': {nutrition: 3, saturation_modifier: 0.6, can_always_eat: true},
   'minecraft:use_animation': 'drink',
   'minecraft:use_modifiers': {use_duration: 1.6, movement_modifier: 0.35}
  }
 },
 {
  id: 'forge_hammer', category: 'equipment',
  story: 'A smith\'s cross-peen hammer with a slate head and a worn ash handle. It is held like a tool and hits a little harder than a fist.',
  components: {'minecraft:max_stack_size': 1, 'minecraft:hand_equipped': true, 'minecraft:damage': 5}
 },
 {
  id: 'shift_token', category: 'items',
  story: 'A brass clocking-in token punched for its hook. Number nine has not been collected since the owners left.',
  components: {'minecraft:max_stack_size': 16}
 }
].map(item => ({...item, title: title(item.id), item: true}))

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
