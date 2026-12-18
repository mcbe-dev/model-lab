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
  drum('steamer', 0, 3.5, 0, 16, 7)
  drum('seam', 0, 7.5, 0, 14, 1)
  drum('steamer', 0, 11.5, 0, 16, 7)
  drum('weave', 0, 15.4, 0, 13, 1)
  box('gold', 0, 16.8, 0, 5, 2, 4)
 }
 {
  const {box, drum, wall} = block('scallion_pot', {story: 'The chef cuts what the kitchen needs and the pot grows it back by noon.', solid: {origin: [-6, 0, -6], size: [12, 8, 12]}})
  drum('weave', 0, 3, 0, 11, 6)
  wall('steamer', 0, 0, 0, 6, 8, 2)
  for (const [x, y, z, h, roll] of [[-3, 9, 1, 9, 9], [0, 11, -1, 12, -3], [3, 10, 1, 10, -10], [1, 8, 3, 7, 4], [-1, 8, -3, 6, 14]]) box('scallion', x, y, z, 3, h, 3, {roll})
 }
 {
  const {box, drum} = block('bamboo_stalk', {story: 'Living bamboo holds up the roof. It grows a little each spring, and so does the teahouse.', solid: post(5)})
  drum('stalk', 0, 7, 0, 10, 14)
  drum('node', 0, 15, 0, 12, 2)
  for (const [s, y] of [[1, 9], [-1, 3]]) {
   box('leafblade', s * 6.8, y, 0, 5, 3, 3, {roll: s * 45})
   box('leafblade', s * 10.4, y + 2.2, 0, 6, 3, 3)
  }
 }
 {
  const {drum} = block('bamboo_pole', {story: 'A cured pole for gates, railings and table edges.', solid: post(4), axis: true})
  drum('cane', 0, 7, 0, 7, 14)
  drum('cane', 0, 15, 0, 8, 2)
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
  box('cane', 0, 14, 0, 16, 3, 3)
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
}
