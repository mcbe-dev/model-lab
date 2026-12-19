import {PNG} from 'pngjs'
import {ramps} from './paint.mjs'
import {product, sides} from './kit.mjs'

// Each icon is a 16 x 16 drawing of the held model in the collection ramps with a 1 px night-blue outline.
const keys = {
 o: ramps.maw[0],
 a: ramps.marble[1], b: ramps.marble[2], c: ramps.marble[3], d: ramps.marble[4], e: ramps.marble[5], g: ramps.marble[6], h: ramps.marble[7],
 0: ramps.cobalt[0], 1: ramps.cobalt[1], 2: ramps.cobalt[2], 3: ramps.cobalt[3], 4: ramps.cobalt[4], 5: ramps.cobalt[5],
 p: ramps.petal[3], q: ramps.petal[5], r: ramps.petal[7],
 G: ramps.glow[0], H: ramps.glow[1], I: ramps.glow[2], J: ramps.glow[3], K: ramps.glow[4], L: ramps.glow[5],
 F: ramps.flame[0], E: ramps.flame[1], D: ramps.flame[2], C: ramps.flame[3], B: ramps.flame[4],
 S: ramps.gold[1], T: ramps.gold[2], U: ramps.gold[3], V: ramps.gold[4], W: ramps.gold[5],
 m: ramps.petal[4], n: ramps.petal[6], w: ramps.petal[8],
 i: ramps.crust[0], j: ramps.crust[1], k: ramps.crust[2], l: ramps.crust[4], t: ramps.crust[5]
}

export const items = [
 {
  id: 'glaze_shard', category: 'items',
  story: 'A broken piece of court porcelain. The lotus painted on it still shows on the white glaze.',
  use: 'A crafting material and a keepsake from the night the moon fell. It stacks to 64.',
  components: {'minecraft:max_stack_size': 64},
  icon: `
................
.oooooooooo.....
.o455544321o....
.o0111111110oo..
..ohhhhhhhhhgo..
..ohhhh3hhhhgo..
..ohh3h3h3hhgo..
..ohh33h33hhgo..
..ohhh333hhgeo..
..ogggggggggeo..
..oegggggggeco..
...ooggggggeo...
....oegggeooo...
....oegeeo......
.....oeco.......
......oo........`
 },
 {
  id: 'moon_pearl', category: 'items',
  story: 'The pearl at the heart of a moon lotus. It keeps a little moonlight after the flower closes.',
  use: 'A rare crafting material with an enchanted shimmer. It stacks to 16.',
  components: {'minecraft:max_stack_size': 16, 'minecraft:glint': true},
  icon: `
......oooo......
.....oVooVo.....
.....oUooUo.....
......oUUo......
.....oWVVUo.....
....oorrrnoo....
...owwrrrnnmo...
..owwwrrnnnnmo..
..owwrrrnnnnmo..
..orrrrnnnnmmo..
..onrrnnnnnmmo..
..onnnnnnnmmpo..
...ommnnnmmpo...
....oommmppo....
.....oooooo.....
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
....oooooooo....
..oottttttttoo..
.otllllllllllto.
.otljjjjjjjjlto.
otljkkkttkkkjlto
otljktkttktkjlto
otljkttkkttkjlto
otljkkttttkkjlto
.otljjjjjjjjlto.
.ollllllllllllo.
.okjkkjkkjkkjko.
.okjkkjkkjkkjko.
..oijjijjijjio..
...oooooooooo...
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
................
...oooooooooo...
..o4KKKLKKKJ2o..
..ohJJKKKJJIgo..
..ohhhhhhhhhgo..
..ohhhh3hhhhgo..
..ohh3h3h3hheo..
..ohh33h33hgeo..
..oghh333hhgeo..
...oggggggeeo...
....oddddddo....
...oo032210oo...
.oo3455554432oo.
.o012233322210o.
..oooooooooooo..
................`
 },
 {
  id: 'glaze_brush', category: 'equipment',
  story: 'The brush the court painters use to lay cobalt glaze on fresh porcelain. Its tip is still blue.',
  use: 'A held tool. It is carried like a sword and does not stack.',
  components: {'minecraft:max_stack_size': 1, 'minecraft:hand_equipped': true},
  icon: `
.............oo.
............o5o.
...........o54o.
..........o543o.
.........o4321o.
........ohg21o..
.......ohhgdo...
......oWVUSo....
.....oVUSTo.....
....ohgdco......
...o4332o.......
..ohgdco........
.o3221o.........
oWVTSo..........
oWooo...........
.o..............`
 }
]

// Every item is also a small held model. The grip point sits at the origin, so the
// grip_root bone that binds to the hand pivots exactly where the fingers close.
const models = {
 glaze_shard({box}) {
  // A rim fragment of a court bowl: a cobalt lip broken short on the right,
  // the painted lotus wall below it and a stepped break running down to a point.
  // Neighboring pieces alternate in thickness like a real break.
  const piece = (x, y, w, h, d, paint = 'stamp') => box(paint, x, y, 0, w, h, d)
  piece(-1.5, 5.5, 7, 1, 2, 'glaze')
  piece(0, 1, 9, 8, 1)
  piece(-.5, -3.5, 7, 1, 2)
  piece(-1.5, -4.5, 4, 1, 1)
  piece(-2, -5.5, 2, 1, 2)
 },
 moon_pearl({box}) {
  // A round pearl in a gold pendant cap with a hanging loop.
  box('nacre', 0, 0, 0, 6, 6, 6)
  box('nacre', 0, 0, 0, 8, 4, 4)
  box('nacre', 0, 0, 0, 4, 8, 4)
  box('nacre', 0, 0, 0, 4, 4, 8)
  box('gold', 0, 4.5, 0, 3, 1, 3)
  for (const s of sides) box('gold', s * 1.5, 6, 0, 1, 2, 1)
  box('gold', 0, 7.5, 0, 4, 1, 1)
 },
 lotus_mooncake({box}) {
  // A round baked cake: a stamped lotus top over a fluted rim.
  box('crust', 0, 0, 0, 10, 5, 10)
  for (const s of sides) for (const at of [-3, 0, 3]) {
   box('crust', at, -.5, s * 5.5, 2, 4, 1)
   box('crust', s * 5.5, -.5, at, 1, 4, 2)
  }
 },
 moon_tea({box}) {
  // A blue-and-white tea bowl of glowing tea on a cobalt saucer.
  box('glaze', 0, -2.5, 0, 10, 1, 10)
  box('glaze', 0, -1.5, 0, 4, 1, 4)
  box('cuff', 0, 0, 0, 6, 2, 6)
  for (const s of sides) {
   box('stamp', 0, 4.5, s * 3.5, 8, 7, 1)
   box('stamp', s * 3.5, 4.5, 0, 1, 7, 6)
  }
  box('tea', 0, 6.5, 0, 6, 1, 6)
  // A cobalt lip stands half a unit proud of the wall so the rim reads from the side.
  for (const s of sides) {
   box('glaze', 0, 8, s * 3.5, 9, 1, 2)
   box('glaze', s * 3.5, 8, 0, 2, 1, 5)
  }
  // The bowl's lid leans on the saucer rim, knob out, the way a gaiwan rests between sips.
  const lean = {roll: 5, pivot: [5, -2, 0]}
  box('glaze', 5, 1.5, 0, 1, 7, 7, lean)
  box('stamp', 5.8, 1.5, 0, 1, 5, 5, lean)
  box('marble', 6.6, 1.5, 0, 1, 2, 2, lean)
 },
 glaze_brush({box}) {
  // A court painting brush: banded porcelain handle, gold ferrule and a cobalt-dipped tip.
  box('gold', 0, -4.5, 0, 1, 1, 1)
  box('gold', 0, -3.5, 0, 3, 1, 3)
  box('banded', 0, 0, 0, 2, 6, 2)
  box('gold', 0, 3.5, 0, 3, 1, 3)
  box('bristle:1', 0, 5.5, 0, 4, 3, 4)
  box('bristle:2', 0, 8, 0, 3, 2, 3)
  box('bristle:2', 0, 9.5, 0, 2, 1, 2)
  box('bristle:2', 0, 10.5, 0, 1, 1, 1)
 }
}
// Hand poses: first person uses the vanilla-like held-item turn from Tide Lantern.
const firstPerson = {position: [-5.5, -3, -3], rotation: [38, -120, -63]}
const holds = {
 glaze_shard: {first: firstPerson, third: {position: [0, -1, -2], rotation: [0, 0, 0]}},
 moon_pearl: {first: firstPerson, third: {position: [0, -1, -2], rotation: [0, 0, 0]}},
 lotus_mooncake: {first: firstPerson, third: {position: [0, -1, -3], rotation: [0, 0, 0]}},
 moon_tea: {first: firstPerson, third: {position: [0, -1, -3], rotation: [0, 0, 0]}},
 glaze_brush: {first: firstPerson, third: {position: [0, -1, -1], rotation: [80, 0, 0]}}
}

export const held = []
for (const item of items) {
 item.title = item.id.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')
 item.hold = holds[item.id]
 const kit = product(held, item.id, {item: true, yaw: .62, pitch: .36})
 kit.bone('grip_root', 0, 0, 0, null)
 kit.bone('item', 0, 0, 0, 'grip_root')
 models[item.id](kit)
 item.bones = held.at(-1).bones
}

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
