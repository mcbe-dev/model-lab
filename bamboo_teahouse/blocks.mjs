import {product, sides} from './kit.mjs'

const full = {origin: [-8, 0, -8], size: [16, 16, 16]}
const post = r => ({origin: [-r, 0, -r], size: [2 * r, 16, 2 * r]})

export function addBlocks(products) {
 const block = (id, options) => {
  const kit = product(products, id, {role: 'Block', yaw: .62, pitch: .36, light: 0, solid: full, ...options})
  kit.bone('block', 0, 0, 0, null)
  return kit
 }
 {
  const {box, drum} = block('steamer_stack', {story: 'Two baskets fresh from the stove. Stack more on a counter before the morning rush.', solid: post(8)})
  drum('basket', 0, 3.5, 0, 16, 7)
  drum('seam', 0, 7.5, 0, 14, 1)
  drum('basket', 0, 11.5, 0, 16, 7)
  drum('twill', 0, 15.4, 0, 13, 1)
  box('gold', 0, 16.8, 0, 5, 2, 4)
 }
 {
  const {box, drum, wall} = block('scallion_pot', {story: 'The chef cuts what the kitchen needs and the pot grows it back by noon.', solid: {origin: [-6, 0, -6], size: [12, 8, 12]}})
  drum('twill', 0, 3, 0, 11, 6)
  wall('basket', 0, 0, 0, 6, 8, 2)
  for (const [x, y, z, h, roll] of [[-3, 9, 1, 9, 9], [0, 11, -1, 12, -3], [3, 10, 1, 10, -10], [1, 8, 3, 7, 4], [-1, 8, -3, 6, 14]]) box('chive', x, y, z, 3, h, 3, {roll})
 }
 {
  const {box, drum} = block('bamboo_stalk', {story: 'Living bamboo holds up the roof. It grows a little each spring, and so does the teahouse.', solid: post(5)})
  drum('culm', 0, 7, 0, 10, 14)
  drum('culmnode', 0, 15, 0, 12, 2)
  for (const [s, y] of [[1, 9], [-1, 3]]) {
   box('frond', s * 6.8, y, 0, 5, 3, 3, {roll: s * 45})
   box('frond', s * 10.4, y + 2.2, 0, 6, 3, 3)
  }
 }
 {
  const {drum} = block('bamboo_pole', {story: 'A cured pole for gates, railings and table edges.', solid: post(4), axis: true})
  drum('rod', 0, 7, 0, 7, 14)
  drum('rod', 0, 15, 0, 8, 2)
 }
 {
  const {box, drum} = block('flower_lantern', {
   story: 'The blossom on the silk glows from within. Hang one from a pole to show that the kitchen is open.',
   light: 14, solid: {origin: [-7, 0, -7], size: [14, 16, 14]}, cutout: true
  })
  box('iron', 0, 14.5, 0, 3, 3, 3)
  drum('iron', 0, 12.4, 0, 10, 2)
  drum('lantern', 0, 10.6, 0, 13, 2)
  drum('lantern', 0, 5.5, 0, 16, 9)
  drum('lantern', 0, .4, 0, 13, 2)
  drum('iron', 0, -1.4, 0, 9, 2)
  box('gold', 0, -3.4, 0, 6, 3, 6)
  box('fringe', 0, -8, 0, 5, 6, 0)
  box('fringe', 0, -8, 0, 0, 6, 5)
 }
 {
  const {box} = block('blossom_banner', {
   story: 'A red door curtain with the house blossom. Guests brush it with one hand for luck.',
   solid: false, pick: {origin: [-8, 0, -2], size: [16, 16, 4]}, facing: true, cutout: true, yaw: .4, pitch: .2
  })
  box('rod', 0, 14, 0, 16, 3, 3)
  for (const s of sides) box('gold', s * 5, 14, 0, 2, 4, 4)
  box('banner', 0, 6, 0, 14, 13, 0)
 }
 {
  const {box} = block('tea_counter', {story: 'A bamboo counter with lacquered doors. The tea tins are behind the left one.', facing: true})
  box('plank', 0, 14.5, 0, 16, 3, 16)
  box('door', 0, 7, 0, 14, 12, 14)
  for (const s of sides) for (const e of sides) box('plank', s * 6.9, 6.5, e * 6.9, 2, 13, 2)
 }
 for (const [id, paint, story] of [
  ['lacquer_panel', 'frame:scarlet', 'Red lacquer in a bamboo frame. It trims the front of the stage.'],
  ['jade_panel', 'frame:jade', 'Green lacquer for the panels between the red ones.'],
  ['jade_tile', 'tile', 'Glazed floor tile, cool under paw and easy to mop.']
 ]) block(id, {story}).box(paint, 0, 8, 0, 16, 16, 16)
 for (const [id, paint, story] of [
  ['bamboo_slats', 'slats', 'Cured canes bound upright into walls. The kitchen side smells of smoke and the dining side of tea.'],
  ['roof_tile', 'rooftile', 'Charcoal glazed scales from the mountain kiln. Rain runs off them in thin silver lines.']
 ]) block(id, {story}).box(paint, 0, 8, 0, 16, 16, 16)
 {
  const {box} = block('paper_screen', {
   story: 'A sliding screen of rice paper in a bamboo lattice, marked with the house blossom. Steam from the kitchen glows through it at dusk.',
   solid: {origin: [-8, 0, -1], size: [16, 16, 2]}, facing: true, yaw: .5, pitch: .2
  })
  for (const s of sides) box('rod', s * 7, 8, 0, 2, 16, 2)
  box('rod', 0, 1, 0, 12, 2, 2)
  box('paper', 0, 8, 0, 12, 12, 1)
  box('rod', 0, 15, 0, 12, 2, 2)
 }
 {
  const {box, drum} = block('tea_shelf', {story: 'Open shelves for the house tea. Jade jars hold the green leaf, red tins the oolong and the pressed cakes age on top.', facing: true, yaw: .42, pitch: .26})
  box('plank', 0, 8, 7, 16, 16, 2)
  for (const s of sides) box('plank', s * 7, 8, -1, 2, 16, 14)
  box('plank', 0, 1, -1, 12, 2, 14)
  box('plank', 0, 8.5, -1, 12, 1, 14)
  box('plank', 0, 15, -1, 12, 2, 14)
  drum('pot', -2.5, 4.5, -2, 6, 5)
  drum('jade', -2.5, 7.5, -2, 3, 1)
  box('tin', 3.5, 4, -3, 4, 4, 4)
  for (const [y, z] of [[10, -2], [12, -2.5]]) drum('teacake', -2, y, z, 7, 2)
  box('tin', 4, 11, -3, 3, 4, 3)
 }
 {
  const {box, drum} = block('charcoal_brazier', {
   story: 'An iron brazier that keeps the kettle warm between orders. Its vents glow red when the chef fans it.',
   light: 12, solid: {origin: [-7, 0, -7], size: [14, 12, 14]}, yaw: .62, pitch: .5
  })
  for (const s of sides) for (const e of sides) box('iron', s * 4, 1.5, e * 4, 2, 3, 2)
  drum('brazier', 0, 6, 0, 14, 6)
  drum('gold', 0, 9.5, 0, 15, 1)
  drum('coals', 0, 10, 0, 12, 2)
  // An iron grill over the coals and a ring handle on each side for carrying it out to the yard.
  for (const z of [-2.5, 2.5]) box('spine', 0, 11.5, z, 11, 1, 1)
  box('spine', 0, 11.5, 0, 1, 1, 11)
  for (const s of sides) {
   box('iron', s * 8, 7.5, 0, 1, 1, 4)
   for (const e of sides) box('iron', s * 7.5, 6.5, e * 1.5, 1, 1, 1)
  }
 }
}
