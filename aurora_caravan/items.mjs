import {PNG} from 'pngjs'
import {ramps} from './paint.mjs'
import {product, sides} from './kit.mjs'

// Each icon is a 16x16 sketch in the caravan ramps. The outline is added
// around every painted pixel except steam, which fades into the background.
// It takes a dark tone of the material it borders, so ice gets a deep teal
// edge and brass a deep brown one instead of one shared black.
const keys = {
 o: 'black:1',
 a: 'ice:0', b: 'ice:1', c: 'ice:2', d: 'ice:3', e: 'ice:4', f: 'ice:5',
 g: 'glow:0', h: 'glow:1', i: 'glow:2', j: 'glow:3',
 1: 'fur:0', 2: 'fur:1', 3: 'fur:2', 4: 'fur:3', 5: 'fur:4', 6: 'fur:5', 7: 'fur:6',
 r: 'cloth:0', s: 'cloth:1', t: 'cloth:2', u: 'cloth:3', v: 'cloth:4', w: 'cloth:5',
 B: 'brass:0', C: 'brass:1', D: 'brass:2', E: 'brass:3', F: 'brass:4',
 W: 'wood:1', X: 'wood:2', Y: 'wood:3', Z: 'wood:4',
 S: 'strap:1', T: 'strap:2', U: 'strap:3', V: 'strap:4',
 l: 'snow:2', m: 'snow:3',
 K: 'snow:1', L: 'snow:2', M: 'snow:3', N: 'snow:4',
 G: 'glacier:1', H: 'glacier:2', I: 'glacier:3',
 p: 'lens:0', q: 'lens:1', x: 'lens:2', y: 'lens:3'
}
const soft = new Set(['l', 'm'])

export const items = [
 {
  id: 'aurora_shard', category: 'items',
  grip: 'The hand closes around the ice chip and the crystals stand upright above the fist.',
  story: 'A cluster of glowing crystals broken from the fissure, still frozen to a chip of glacier ice. It keeps a faint green light long after the sun is down.',
  use: 'Aurora Shard is a crafting material that shimmers in the inventory. It stacks to 64.',
  components: {'minecraft:max_stack_size': 64, 'minecraft:glint': true},
  // A cluster of aurora crystals on a chip of glacier ice, held by the chip.
  hold: {third: [[0, 1, 0], [18, 0, 0]], first: [[0, 1, 0], [80, 0, -10]]},
  model({bone, box}) {
   bone('shard', 0, 0, 0, 'grip_root')
   box('polished', 0, 0, 0, 6, 3, 5)
   box('snow', -1, 1.6, .5, 4, 1, 3)
   box('shard', 0, 6.5, 0, 3, 10, 3, {roll: -6, pivot: [0, 1, 0]})
   box('shard:tip', -.6, 12, 0, 1, 2, 1, {roll: -6, pivot: [0, 1, 0]})
   box('shard', -2.3, 4.5, .6, 2, 6, 2, {roll: 26, pitch: 8, pivot: [-1.6, 1.5, .6]})
   box('shard', 2.4, 4, -.6, 2, 5, 2, {roll: -28, pitch: -10, pivot: [1.6, 1.5, -.6]})
   box('shard', .6, 2.8, -2.2, 1, 3, 1, {pitch: -30, pivot: [.6, 1.5, -1.6]})
  },
  art: `
................
........ij......
........hj......
.......fhic.....
...e...fhic..d..
..fe...fhic.dc..
..fhe..fhic.dc..
...fhe.fhicddc..
....fhefhicdcb..
.....heihgcbb...
....NHHHHHHHG...
...NMHIIHHHHHG..
...GHHHHHHHHGG..
....GGGGGGGGG...
................
................`
 },
 {
  id: 'mammoth_wool', category: 'items',
  grip: 'The hand grips the webbing band, with a loop of wool on each side of the fist.',
  story: 'A skein of shed mammoth wool, tied with orange webbing. The crew knits it into scarves on long nights.',
  use: 'Mammoth Wool is a crafting material. It stacks to 64.',
  components: {'minecraft:max_stack_size': 64},
  // Two fat loops of wool pinched by a webbing band, held by the band.
  hold: {third: [[0, 0, 0], [18, 0, 0]], first: [[0, 1, 0], [80, 0, 0]]},
  model({bone, box, curve}) {
   bone('skein', 0, 0, 0, 'grip_root')
   for (const s of sides) {
    box('wool:' + (s > 0 ? 0 : 1), s * 3.5, 0, 0, 6, 6, 6)
    box('wool:2', s * 3.5, 0, 0, 5, 7, 5)
    box('wool:1', s * 7, 0, 0, 1, 4, 4)
   }
   box('webbing', 0, 0, 0, 3, 8, 8)
   box('buckle', 0, 0, -4.5, 4, 4, 1)
   // The loose end slips out of the loop and curls up again.
   curve('yarn', [[5, -2.5, -1.5], [6.6, -5, -2.4], [5.8, -7.4, -2.8], [3.4, -8, -2.4], [2.2, -6.4, -2]], [1, 1, 1, 1], .4)
  },
  art: `
................
................
................
....677ut776....
...6776ut6776...
..56775ut57765..
..44554ut45544..
..66776ut67766..
..35445ut54453..
...3443ut3443...
....322ts223....
.......ts.......
......t..s......
................
................
................`
 },
 {
  id: 'camp_cocoa', category: 'items',
  grip: 'The hand holds the mug by its handle and keeps it upright in front of the fist.',
  story: 'Hot cocoa with a marshmallow in an enamel camp mug that carries the snowflake of the caravan. Whoever comes back last gets the first cup.',
  use: 'Camp Cocoa is a drink that restores 4 hunger and can be drunk at any time. It stacks to 16.',
  components: {
   'minecraft:max_stack_size': 16,
   'minecraft:food': {nutrition: 4, saturation_modifier: .6, can_always_eat: true},
   'minecraft:use_animation': 'drink',
   'minecraft:use_modifiers': {use_duration: 1.6, movement_modifier: .35}
  },
  // An enamel mug of cocoa with a marshmallow, held upright by the handle.
  yaw: 2.3,
  hold: {third: [[0, 0, 0], [18, 0, 0]], first: [[0, 0, 0], [80, 0, 0]]},
  model({bone, box}) {
   bone('mug', 0, 0, 0, 'grip_root')
   box('enamel', 0, -.5, -5, 7, 7, 7)
   for (const s of sides) {
    box('rim', s * 3.5, 4, -5, 1, 1, 8)
    box('rim', 0, 4, -5 + s * 3.5, 6, 1, 1)
    box('enamel:arm', 0, s * 2.5, -.5, 2, 1, 3)
   }
   box('enamel:arm', 0, 0, 1.5, 2, 6, 1)
   box('cocoa', 0, 3, -5, 6, 1, 6)
   box('mallow', 1, 4.3, -6, 2, 2, 2, {yaw: 20})
  },
  art: `
................
................
......77........
..SSSS775SSS....
..SYXXZXXXYS....
..SSSSSSSSSS....
..vuuuuuuuuttt..
..vuu7u7u7ut.t..
..vuuu777uut.t..
..vuu77777ut.t..
..vuuu777uut.t..
..vuu7u7u7uttt..
..vuuuuuuuut....
..SSSSSSSSSS....
................
................`
 },
 {
  id: 'glacier_compass', category: 'equipment',
  grip: 'The compass lies flat in front of the hand with the dial up and the open lid away from the player.',
  story: 'A brass field compass with a mint glass face. The open lid shows the aurora over the glacier, and near the fissure the needle drifts toward the brightest ice.',
  use: 'Glacier Compass is a trinket that does not stack.',
  components: {'minecraft:max_stack_size': 1},
  // A brass field compass with its lid open, held flat in the palm.
  yaw: .62 + Math.PI, pitch: .5,
  hold: {third: [[0, 0, -3], [18, 0, 0]], first: [[0, 2, -2], [80, 0, 0]]},
  model({bone, box, beam}) {
   bone('compass', 0, 0, 0, 'grip_root')
   box('case', 0, 0, 0, 8, 2, 8)
   for (const s of sides) {
    box('case:rib', s * 4.4, 0, 0, 1, 1, 6)
    box('bezel', 0, 1.4, s * 3.5, 8, 1, 1)
    box('bezel', s * 3.5, 1.4, 0, 1, 1, 6)
   }
   box('dial', 0, 1.1, 0, 6, 1, 6)
   box('needle', 0, 1.7, 0, 1, 1, 4, {yaw: 25})
   box('brass', 0, 0, 4.6, 2, 2, 1)
   beam('webbing', [0, 0, 5], [0, -1, 10], 2, 1)
   box('brass', 0, 1.8, -4.3, 4, 1, 1)
   box('lid', 0, 6, -5, 8, 8, 1, {pitch: 12, pivot: [0, 2, -4.5]})
  },
  art: `
................
...DDDDDDDDDD...
...DSSSSSSSSD...
...DShSShhSSD...
...DhjhhjjhhD...
...DccdccdccD...
...EEEEEEEEEE...
..EFFFFFFFFFFE..
..FEqqqqqqvqEC..
..FEqqqqqvqqEC..
..FEqqqqvqqqEC..
..FEqqqSqqqqEC..
..FEqqSqqqqqEC..
..DEEEEEEEEEEC..
...CCCCuuCCCC...
.......uu.......`
 },
 {
  id: 'ice_axe', category: 'equipment',
  grip: 'The hand holds the wrapped grip. The head points forward and up, with the pick turned down.',
  story: 'The trail axe that cuts steps for the caravan. Its pick is tipped with blue glacier ice and the grip is wrapped in orange webbing.',
  use: 'Ice Axe is a hand-held tool that does not stack.',
  components: {'minecraft:max_stack_size': 1, 'minecraft:hand_equipped': true},
  // A sled-wood shaft with a steel head and an ice-tipped pick, held by the wrapped grip.
  hold: {third: [[0, 0, 0], [60, 0, 0]], first: [[0, 0, 0], [130, 0, 0]]},
  model({bone, box, beam}) {
   bone('axe', 0, 0, 0, 'grip_root')
   box('shaft', 0, 3.5, 0, 2, 11, 2)
   box('webbing', 0, 0, 0, 3, 4, 3)
   box('webbing', 0, 5.5, 0, 3, 1, 3)
   box('iron', 0, -2.5, 0, 3, 1, 3)
   box('steel:spike', 0, -4, 0, 1, 2, 1)
   box('steel', 0, 9, 0, 3, 3, 4)
   beam('steel', [0, 9, -2], [0, 7, -6.5], 2, 2)
   beam('ice', [0, 7, -6.5], [0, 5.5, -9], 1, 1)
   beam('steel:adze', [0, 9.5, 2], [0, 8.5, 6], 3, 1)
  },
  art: `
................
.......NM.......
........NML.....
.........NML....
.........ZMLK...
........ZX.LK...
.......ZX...LK..
......ZX.....fe.
.....ZX.......d.
....ZX..........
...vu...........
..vu............
.vu.............
.S..............
T...............
................`
 }
].map(item => {
 const list = [], kit = product(list, item.id, {})
 kit.bone('grip_root', 0, 0, 0, null)
 item.model(kit)
 const [{title, bones}] = list
 return {yaw: .62, pitch: .36, ...item, title, bones}
})

const ink = '11141c'
function outline(name) {
 const [a, b] = [ramps[name][0], ink].map(hex => [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16)))
 return a.map((v, i) => Math.round(v * .45 + b[i] * .55).toString(16).padStart(2, '0')).join('')
}
export function icon({id, art}) {
 const rows = art.trim().split('\n')
 if (rows.length !== 16 || rows.some(row => row.length !== 16)) throw Error(id + ' icon must be 16x16')
 const at = (x, y) => rows[y]?.[x] ?? '.'
 const image = new PNG({width: 16, height: 16})
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
  let key = at(x, y), hex
  const touching = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].map(([dx, dy]) => at(x + dx, y + dy))
   .filter((k, i) => !'.o'.includes(k) && !soft.has(k) && (i < 4 || key === 'o'))
  if (key === '.' && touching.slice(0, 4).length) key = 'o'
  if (key === '.') continue
  if (key === 'o') {
   const count = {}
   for (const k of touching) if (keys[k]) count[keys[k].split(':')[0]] = (count[keys[k].split(':')[0]] ?? 0) + 1
   const name = Object.entries(count).sort((a, b) => b[1] - a[1])[0]?.[0]
   hex = name && name !== 'black' ? outline(name) : ramps.black[1]
  } else {
   if (!keys[key]) throw Error(id + ' has unknown color ' + key)
   const [name, step] = keys[key].split(':')
   hex = ramps[name][step]
  }
  image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * (y * 16 + x))
 }
 return image
}

export function enlarge(source, n = 16) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  const checker = (x >> 4 ^ y >> 4) & 1 ? 0x15474aff : 0x1b5557ff
  image.data.writeUInt32BE(value & 255 ? value : checker, 4 * (y * image.width + x))
 }
 return image
}

export function itemFiles({id, category, components}, files) {
 const type = 'modelling:' + id
 files['BP/items/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:item': {
  description: {identifier: type, menu_category: {category}},
  components: {'minecraft:icon': 'modelling_' + id, 'minecraft:display_name': {value: 'item.' + type + '.name'}, ...components}
 }}
}
