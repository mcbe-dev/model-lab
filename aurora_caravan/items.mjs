import {PNG} from 'pngjs'
import {ramps} from './paint.mjs'

// Each icon is a 16x16 sketch in the caravan ramps. The outline is added
// around every painted pixel except steam, which fades into the background.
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
 p: 'lens:0', q: 'lens:1', x: 'lens:2', y: 'lens:3'
}
const soft = new Set(['l', 'm'])

export const items = [
 {
  id: 'aurora_shard', category: 'items',
  story: 'A splinter of the glowing ice from the fissure. It keeps a faint green light long after the sun is down.',
  use: 'Aurora Shard is a crafting material that shimmers in the inventory. It stacks to 64.',
  components: {'minecraft:max_stack_size': 64, 'minecraft:glint': true},
  art: `
................
................
.......fe.......
.......fdc......
......fjdc......
......fjicb.....
.....fjiicb.....
.....fjihcb.....
.....ejihcb.....
.....ejihba.....
.....djihba..e..
.....dihhba.edc.
.....dihgba.dcb.
......dhgba.dcb.
................
................`
 },
 {
  id: 'mammoth_wool', category: 'items',
  story: 'A skein of shed mammoth wool, tied with orange webbing. The crew knits it into scarves on long nights.',
  use: 'Mammoth Wool is a crafting material. It stacks to 64.',
  components: {'minecraft:max_stack_size': 64},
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
  story: 'Hot cocoa in an enamel camp mug with the snowflake of the caravan. Whoever comes back last gets the first cup.',
  use: 'Camp Cocoa is a drink that restores 4 hunger and can be drunk at any time. It stacks to 16.',
  components: {
   'minecraft:max_stack_size': 16,
   'minecraft:food': {nutrition: 4, saturation_modifier: .6, can_always_eat: true},
   'minecraft:use_animation': 'drink',
   'minecraft:use_modifiers': {use_duration: 1.6, movement_modifier: .35}
  },
  art: `
................
......m...m.....
.....l...l......
......l...l.....
..oooooooooooo..
..o5XWWWWWWX5o..
..o6777777776o..
..ouvwvvvvvutooo
..ouvwvv7vvutoto
..ouvwv777vutoto
..ouvvvv7vvutoto
..ouvvvvvvvutooo
..otuuuuuuuuto..
..osttttttttso..
...oooooooooo...
................`
 },
 {
  id: 'glacier_compass', category: 'equipment',
  story: 'A brass compass with a mint glass face. Near the fissure its needle drifts toward the brightest ice.',
  use: 'Glacier Compass is a trinket that does not stack.',
  components: {'minecraft:max_stack_size': 1},
  art: `
................
.......oo.......
......oFDo......
.....oooooo.....
...ooFEEEEDoo...
..oFEyxxxxqDCo..
.oFEyxxuxxqqDCo.
.oEyxxxuxxqqpCo.
.oExxxxuxxqqpCo.
.oExxxxFxxqppCo.
.oDxxxx7xxqppCo.
.oDqxxx7xqqppBo.
..oDqqq6qqppBo..
..oCDqqqqppBBo..
...ooCCCCBBoo...
.....oooooo.....`
 },
 {
  id: 'ice_axe', category: 'equipment',
  story: 'The trail axe that cuts steps for the caravan. Its pick is tipped with blue glacier ice and the grip is wrapped in orange webbing.',
  use: 'Ice Axe is a hand-held tool that does not stack.',
  components: {'minecraft:max_stack_size': 1, 'minecraft:hand_equipped': true},
  art: `
................
.....VV.........
.....UVV........
......TUV.......
.......TUV......
........TUV.....
........ZXUde...
.......ZX..cde..
......ZX....bc..
.....ZX.........
....ZX..........
...vt...........
..vt............
.vs.............
.US.............
................`
 }
].map(item => ({...item, title: item.id.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')}))

export function icon({id, art}) {
 const rows = art.trim().split('\n')
 if (rows.length !== 16 || rows.some(row => row.length !== 16)) throw Error(id + ' icon must be 16x16')
 const at = (x, y) => rows[y]?.[x] ?? '.'
 const image = new PNG({width: 16, height: 16})
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
  let key = at(x, y)
  if (key === '.' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => !'.o'.includes(at(x + dx, y + dy)) && !soft.has(at(x + dx, y + dy)))) key = 'o'
  if (key === '.') continue
  if (!keys[key]) throw Error(id + ' has unknown color ' + key)
  const [name, step] = keys[key].split(':')
  image.data.writeUInt32BE(parseInt(ramps[name][step] + 'ff', 16), 4 * (y * 16 + x))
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
