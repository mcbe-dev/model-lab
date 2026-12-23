import {PNG} from 'pngjs'
import {ramps} from './pigments.mjs'
import {product, sides} from './kit.mjs'
import {rotate} from './rig.mjs'

// Inventory icons are 16 by 16 drawings. Each letter picks a color from the collection ramps; dots stay clear.
const grid = art => {
 const rows = art.trim().split('\n').map(row => row.trim())
 if (rows.length !== 16 || rows.some(row => row.length !== 16)) throw Error('Item drawings are 16 by 16')
 return rows
}
const food = (nutrition, saturation_modifier, can_always_eat, use_animation, use_duration) => ({
 'minecraft:food': {nutrition, saturation_modifier, can_always_eat},
 'minecraft:use_animation': use_animation,
 'minecraft:use_modifiers': {use_duration, movement_modifier: .35}
})
// Hand poses rotate the model about its grip point, which sits on the hand bone, and keep that point in the fist.
// Upright props keep their orientation in third person. The first-person rotation follows the
// Tide Lantern reference (etc/tide_lantern) and still needs tuning in game.
 // Round props are pixel-stepped: a center slab and narrower slabs on each side, none overlapping,
// so no two faces share a plane. Tiers list [width, depth] from the center outward.
function round(box, paint, x, y, z, h, tiers) {
 const [[w, d], ...rest] = tiers
 box(paint, x, y, z, w, h, d)
 let edge = w / 2
 rest.forEach(([width, depth], i) => {
  for (const s of sides) box(paint + (i === rest.length - 1 ? ':o' : ''), x + s * (edge + width / 2), y, z, width, h, depth)
  edge += width
 })
}
const upright = {third: {position: [0, 0, 0], rotation: [0, 0, 0]}, first: {position: [0, 0, 0], rotation: [38, -120, -63]}}

export const models = []
export const items = [
 {
  id: 'tea_leaves', category: 'nature', kind: 'Material',
  story: 'A twist of rolled oolong leaves tied with red thread. The tortoise picks them on the terraces behind the kitchen.',
  components: {'minecraft:max_stack_size': 64},
  grip: [0, 3, 0],
  // Held by the tie like a sprig, leaves leaning forward.
  hold: {third: {position: [0, 0, 0], rotation: [45, 0, 0]}, first: {position: [0, 0, 0], rotation: [83, -120, -63]}},
  model({box}) {
   for (const [x, z, h, roll] of [[-.6, .5, 3, -9], [.7, .3, 2, 12], [0, -.7, 3, 2]]) box('stem', x, 3 - h / 2, z, 1, h, 1, {roll, pivot: [x, 3, z]})
   box('tie', 0, 3.2, 0, 3, 2, 3)
   box('cord', 1.9, 2.6, -1.4, 1, 3, 1, {roll: 24, pitch: -10})
   // A leaf is a blade over a longer rib that forms its stalk and its point. They fan out from the tie, each turned a
   // little about its own length.
   for (const [tone, x, z, long, roll, yaw, pitch] of [
    [2, 0, .2, 7, 2, 12, 2], [1, -.5, .7, 6, 27, -14, 4], [1, .6, .8, 5, -25, 18, 5], [0, -.9, -.4, 4, 58, 16, -6], [2, .8, -.8, 3, -52, -22, -16]
   ]) {
    const along = (up, out) => rotate([0, up, out], [pitch, yaw, roll].map(v => v * Math.PI / 180)).map((v, i) => v + [x, 3.6, z][i])
    box('tealeaf:' + tone, ...along(2.4 + long / 2, 0), 3, long, 1, {pitch, yaw, roll})
    box('leafrib', ...along(1.9 + long / 2, -.3), 1, long + 4, 1, {pitch, yaw, roll})
   }
  },
  colors: {o: ramps.turtle[0], G: ramps.turtle[3], L: ramps.turtle[5], D: ramps.turtle[1], M: ramps.turtle[2], R: ramps.scarlet[3], r: ramps.scarlet[5], d: ramps.scarlet[1], S: ramps.turtle[2], s: ramps.turtle[1]},
  art: grid(`
   ................
   .......oo.......
   ......oLGo......
   ...oo.oLGo.oo...
   ..oLGooLGooGMo..
   ..oGLGoLGoGGMo..
   ...oGLGLGGGMo...
   ...oMGLLGGMDo...
   ....oMGLGGMo....
   ....oDMLGMDo....
   .....oDLGDo.....
   .....oRrRRo.....
   .....oRRRdo.....
   ......oSso......
   ......oSso......
   .......oo.......`)
 },
 {
  id: 'steamed_bun', category: 'items', kind: 'Food',
  story: 'A soft bun from the top steamer, pleated by the panda and marked with a red dot so the magpie knows it has pork inside.',
  components: food(6, .6, false, 'eat', 1.6),
  grip: [0, .5, 7],
  // Pinched by the back edge of its paper like a plate, the bun sitting in front of the fingers.
  hold: upright,
  model({box}) {
   box('liner', 0, .5, 0, 12, 1, 12)
   round(box, 'bunside', 0, 3, 0, 4, [[7, 11], [1, 9], [1, 7]])
   round(box, 'bunside', 0, 5.5, 0, 1, [[5, 9], [1, 7], [1, 5]])
   round(box, 'crown', 0, 6.5, 0, 1, [[4, 6], [1, 4]])
  },
  colors: {o: ramps.hide[1], W: ramps.dough[4], H: ramps.dough[5], P: ramps.dough[2], D: ramps.dough[1], R: ramps.scarlet[3], r: ramps.scarlet[5], S: ramps.dough[3], s: ramps.dough[1]},
  art: grid(`
   ................
   ................
   ................
   .......oo.......
   .....ooPPoo.....
   ....oWPHPWWo....
   ...oHWWPWWWWo...
   ..oHHWWPWWWWDo..
   ..oHWWWrRWWWDo..
   ..oWWWWRRWWDDo..
   ..oWWWWWWWWDDo..
   ..oPWWWWWWDDDo..
   .oSSoooooooooSo.
   .osSSSSSSSSSSso.
   ..oooooooooooo..
   ................`)
 },
 {
  id: 'jade_tea', category: 'items', kind: 'Drink',
  story: 'Green tea in a porcelain cup with a jade band. Always drinkable, even on a full stomach, and the noodle sage swears it cures impatience.',
  components: food(2, .3, true, 'drink', 1.6),
  grip: [0, 4, 6],
  // The fingers wrap the back of the cup and keep it upright.
  hold: upright,
  model({box}) {
   round(box, 'saucer', 0, .5, 0, 1, [[8, 12], [1, 10], [1, 8]])
   round(box, 'porcelain', 0, 1.5, 0, 1, [[3, 5], [1, 3]])
   round(box, 'teacup', 0, 4.5, 0, 5, [[6, 8], [1, 6]])
   round(box, 'teacup', 0, 7.5, 0, 1, [[7, 9], [1, 7]])
  },
  colors: {o: ramps.jade[0], T: ramps.jade[3], t: ramps.turtle[5], W: ramps.linen[4], H: ramps.linen[5], D: ramps.linen[2], J: ramps.jade[3], j: ramps.jade[1]},
  art: grid(`
   ................
   ................
   ...oooooooooo...
   ..oHHHHHHHHHHo..
   ..oHTTTTtTTTHo..
   ..oWHHHHHHHHDo..
   ...oJJjJJjJJo...
   ...oWjWWWjWDo...
   ...oWWWWWWWDo...
   ...oHWWWWWDDo...
   ....oDWWWDDo....
   .ooHHHHHHHHHHoo.
   .oJJJJJJJJJJjJo.
   ..oooooooooooo..
   ................
   ................`)
 },
 {
  id: 'kitchen_cleaver', category: 'equipment', kind: 'Tool',
  story: "The wok panda's spare cleaver. A broad iron blade on a bamboo handle, sharp enough to split a scallion the long way.",
  components: {'minecraft:max_stack_size': 1, 'minecraft:hand_equipped': true, 'minecraft:damage': 4},
  grip: [0, 3.5, 0],
  // The handle runs along the arm's grip and the edge faces down and forward.
  hold: {third: {position: [0, -1, -1], rotation: [60, 0, 0]}, first: {position: [0, 0, 0], rotation: [98, -120, -63]}},
  model({box}) {
   box('pommel', 0, .5, 0, 3, 1, 3)
   box('handle', 0, 3.5, 0, 2, 5, 2)
   box('ferrule', 0, 6.5, 0, 3, 1, 3)
   box('blade', 0, 11, -2, 1, 8, 6)
   box('edge', 0, 11, -5.5, 1, 8, 1)
   box('spine', 0, 15.5, -1.5, 2, 1, 5)
  },
  colors: {o: ramps.iron[0], S: ramps.iron[3], I: ramps.linen[0], i: ramps.linen[1], E: ramps.linen[4], k: ramps.iron[0], r: ramps.scarlet[3], P: ramps.scarlet[3], R: ramps.scarlet[1], G: ramps.gold[3], B: ramps.bamboo[5], b: ramps.bamboo[3]},
  art: grid(`
   ................
   ................
   ................
   .....oooooooooo.
   .....oSSSSSSSSo.
   .....oIIIkIIIIo.
   oooooGIIIkIIIIo.
   oPBbRGIIIIIIIIo.
   oPBbRGIIIIIrIIo.
   oooooGIIIIIIIIo.
   .....oiiiiiiiio.
   .....oEEEEEEEEo.
   .....oooooooooo.
   ................
   ................
   ................`)
 },
 {
  id: 'blossom_charm', category: 'equipment', kind: 'Charm',
  story: 'A jade disc with the gold house blossom on a red knotted cord. Regulars hang one by the door to find their way back.',
  components: {'minecraft:max_stack_size': 1},
  grip: [0, 16, 0],
  // Dangles from the cord loop, which the hand pinches.
  hold: upright,
  model({box}) {
   box('silktassel', 0, 1.5, 0, 3, 3, 3)
   box('gold', 0, 3.4, 0, 2, 1, 2)
   // A pixel-round disc from five upright slabs, so no two faces share a plane. The option is the place of a slab across it.
   box('charmdisc:0', 0, 9, 0, 4, 10, 1)
   for (const s of sides) {
    box('charmdisc:' + s * 3, s * 3, 9, 0, 2, 8, 1)
    box('charmdisc:' + s * 4.5, s * 4.5, 9, 0, 1, 4, 1)
    // The house blossom: four petals around a red heart, raised on both faces.
    box('petal', s * 2, 9, 0, 2, 2, 2)
    box('petal', 0, 9 + s * 2, 0, 2, 2, 2)
    // The cord loop above the bead.
    box('cord', s, 15.7, 0, 1, 2, 1)
   }
   box('blossomheart', 0, 9, 0, 2, 2, 3)
   box('gold', 0, 14.4, 0, 3, 1, 2)
   box('cord', 0, 17, 0, 3, 1, 1)
  },
  colors: {o: ramps.jade[0], R: ramps.scarlet[3], r: ramps.scarlet[5], d: ramps.scarlet[1], J: ramps.jade[3], j: ramps.jade[5], D: ramps.jade[1], Y: ramps.gold[4], y: ramps.gold[2]},
  art: grid(`
   ......oRRo......
   .....orRRdo.....
   ......oRdo......
   ......oYyo......
   .....ojjJJo.....
   ....ojJJJJDo....
   ...ojJJYYJJDo...
   ...oJJYyyYJDo...
   ...oJJYyyYJDo...
   ...oJJJYYJDDo...
   ....oJJJJDDo....
   .....oDDDDo.....
   ......oYyo......
   .....oRrRdo.....
   .....oRRrdo.....
   .....oRdRdo.....`)
 }
]
for (const item of items) {
 item.title = item.id.split('_').map(word => word[0].toUpperCase() + word.slice(1)).join(' ')
 item.yaw ??= .6
 item.pitch ??= .38
 const kit = product(models, item.id, {role: 'Item'})
 kit.bone('grip_root', ...item.grip, null)
 kit.bone('body', ...item.grip, 'grip_root')
 item.model(kit)
 item.bones = models.at(-1).bones
}

export function itemIcon({art, colors}, scale = 1) {
 const image = new PNG({width: 16 * scale, height: 16 * scale})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const key = art[Math.floor(y / scale)][Math.floor(x / scale)]
  if (key === '.') continue
  if (!colors[key]) throw Error('No color for ' + key)
  image.data.writeUInt32BE(parseInt(colors[key] + 'ff', 16), 4 * (y * image.width + x))
 }
 return image
}

export function itemFiles(item, files) {
 const {id, category, components} = item, key = 'modelling:' + id
 files['BP/items/' + id + '.json'] = {format_version: '1.21.90', 'minecraft:item': {
  description: {identifier: key, menu_category: {category}},
  components: {'minecraft:icon': 'modelling_' + id, 'minecraft:display_name': {value: 'item.' + key + '.name'}, ...components}
 }}
 files['RP/textures/items/' + id + '.png'] = PNG.sync.write(itemIcon(item))
}
