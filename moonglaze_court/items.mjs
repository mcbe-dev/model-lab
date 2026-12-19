import {PNG} from 'pngjs'
import {ramps} from './paint.mjs'

// Each icon is a 16 x 16 drawing in the collection ramps with a 1 px night-blue outline.
const keys = {
 o: ramps.maw[0],
 a: ramps.marble[1], b: ramps.marble[2], c: ramps.marble[3], d: ramps.marble[4], e: ramps.marble[5], g: ramps.marble[6], h: ramps.marble[7],
 0: ramps.cobalt[0], 1: ramps.cobalt[1], 2: ramps.cobalt[2], 3: ramps.cobalt[3], 4: ramps.cobalt[4], 5: ramps.cobalt[5],
 p: ramps.petal[3], q: ramps.petal[5], r: ramps.petal[7],
 G: ramps.glow[0], H: ramps.glow[1], I: ramps.glow[2], J: ramps.glow[3], K: ramps.glow[4], L: ramps.glow[5],
 F: ramps.flame[0], E: ramps.flame[1], D: ramps.flame[2], C: ramps.flame[3], B: ramps.flame[4]
}

export const items = [
 {
  id: 'glaze_shard', category: 'items',
  story: 'A broken piece of court porcelain. The lotus painted on it still shows on the white glaze.',
  use: 'A crafting material and a keepsake from the night the moon fell. It stacks to 64.',
  components: {'minecraft:max_stack_size': 64},
  icon: `
................
.........oo.....
........ohho....
.......ohhgoo...
......ohg44hgo..
.....ohg4334go..
....ohg42213go..
...ohgg42213eo..
...ohggg421geo..
..ohgggg432geo..
..ohggggg4geo...
.ohhgggggggeo...
.oeggegggeeo....
..ooeeeeedo.....
....ooooooo.....
................`
 },
 {
  id: 'moon_pearl', category: 'items',
  story: 'The pearl at the heart of a moon lotus. It keeps a little moonlight after the flower closes.',
  use: 'A rare crafting material with an enchanted shimmer. It stacks to 16.',
  components: {'minecraft:max_stack_size': 16, 'minecraft:glint': true},
  icon: `
................
................
................
.....oooooo.....
....oKLLKJJo....
...oKLLKJJJIo...
..oJKLKJJJIIHo..
..oJKKJJJIIIHo..
..oJJJJJIIIHHo..
..oIJJJIIIHHGo..
..oIIIIIIHHHGo..
...oIIIHHHHGo...
....oHHHHGGo....
.....oooooo.....
................
................`
 },
 {
  id: 'lotus_mooncake', category: 'items',
  story: 'A golden pastry stamped with the court lotus and filled with sweet lotus seed paste.',
  use: 'Food. Eating one restores 6 hunger and good saturation. It stacks to 64.',
  components: {
   'minecraft:max_stack_size': 64,
   'minecraft:food': {nutrition: 6, saturation_modifier: .6},
   'minecraft:use_animation': 'eat',
   'minecraft:use_modifiers': {use_duration: 1.6, movement_modifier: .35}
  },
  icon: `
................
................
....oooooooo....
...oCCDCCDCCo...
..oCDDDDDDDDCo..
.oCDDDDEDDDDDCo.
.oDDDEDEDEDDDDo.
.oCDDEEDEEDDDCo.
.oDDEDE3EDEDDDo.
.oCDDEEDEEDDDCo.
.oDDDEDEDEDDDDo.
..oEDDDEDDDDEo..
..oFEEEEEEEEFo..
...oFEFEFEFEo...
....oooooooo....
................`
 },
 {
  id: 'moon_tea', category: 'items',
  story: 'Pale tea brewed with water from the pool. It glows faintly in a blue-and-white cup.',
  use: 'Drink. It restores 2 hunger and can be drunk at any time. It stacks to 16.',
  components: {
   'minecraft:max_stack_size': 16,
   'minecraft:food': {nutrition: 2, saturation_modifier: .5, can_always_eat: true},
   'minecraft:use_animation': 'drink',
   'minecraft:use_modifiers': {use_duration: 1.6, movement_modifier: .35}
  },
  icon: `
......d..d......
.....d..d.......
......d..d......
................
..oooooooooooo..
.ohhhhhhhhhhhgo.
.ohJKKKKKJJIIgo.
.oghhhhhhhhhgeo.
.og3434343434eo.
.og2222222222eo.
..oggggggggeeo..
..ogggggggeedo..
...ogggggeedo...
....oo3333oo....
.....oooooo.....
................`
 },
 {
  id: 'glaze_brush', category: 'equipment',
  story: 'The brush the court painters use to lay cobalt glaze on fresh porcelain. Its tip is still blue.',
  use: 'A held tool. It is carried like a sword and does not stack.',
  components: {'minecraft:max_stack_size': 1, 'minecraft:hand_equipped': true},
  icon: `
............oo..
...........ohgo.
...........ogdo.
..........ohgo..
.........o54o...
.........ohgo...
........ohgo....
.......ohgo.....
......ohgo......
......o54o......
.....ohdo.......
....oqqro.......
...oqp4o........
..op42o.........
..o21o..........
...oo...........`
 }
]
for (const item of items) item.title = item.id.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')

export function icon({id, icon}) {
 const rows = icon.trim().split('\n')
 if (rows.length !== 16 || rows.some(r => r.length !== 16)) throw Error(id + ' icon must be 16 x 16')
 const image = new PNG({width: 16, height: 16})
 rows.forEach((row, y) => [...row].forEach((key, x) => {
  if (key === '.') return
  if (!keys[key]) throw Error(id + ' unknown icon color ' + key)
  image.data.writeUInt32BE(parseInt(keys[key] + 'ff', 16), 4 * (y * 16 + x))
 }))
 return image
}
export function enlarge(source, n = 16) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  const checker = (x >> 5 ^ y >> 5) & 1 ? 0x18245aff : 0x1f2d6aff
  image.data.writeUInt32BE(value & 255 ? value : checker, 4 * (y * image.width + x))
 }
 return image
}
