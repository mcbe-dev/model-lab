import {product, sides} from './kit.mjs'

const cube = {origin: [-8, 0, -8], size: [16, 16, 16]}

export function addBlocks(products) {
 const block = (id, options) => {
  const kit = product(products, id, {role: 'Block', yaw: .62, pitch: .36, light: 0, solid: cube, ...options})
  kit.bone('block', 0, 0, 0, null)
  return kit
 }
 {
  const {box} = block('foundry_anvil', {story: 'The anvil stands on a riveted chest. The dents on its face spell out three generations of signatures.'})
  box('plate', 0, 1.5, 0, 16, 3, 16)
  box('guard', 0, 6.5, 0, 14, 7, 14)
  for (const x of sides) for (const z of sides) box('iron', x * 6, 6.5, z * 6, 4, 7, 4)
  box('plate', 0, 11, 0, 16, 2, 16)
  box('slate', 0, 13, 0, 13, 2, 11)
  box('slate', 0, 14.5, 0, 10, 2, 8)
  box('iron', 0, 17.5, 0, 7, 5, 6)
  box('slate', 1, 22, 0, 18, 5, 10)
  box('slate', -10, 22.5, 0, 5, 4, 7)
  box('slate', -12.2, 23.2, 0, 3, 2, 4)
 }
 {
  const {box, ingot} = block('ingot_crate', {
   story: 'Six fresh ingots cool in an iron crate. The armadillo has already counted them.',
   light: 6, solid: {origin: [-8, 0, -7], size: [16, 10, 14]}
  })
  box('iron', 0, 1, 0, 15, 2, 13)
  for (const s of sides) {
   box('stripes', 0, 5, s * 6, 12, 6, 1)
   box('iron', 0, 8.7, s * 6, 12, 2, 2)
   box('iron', s * 7, 5, 0, 1, 6, 10)
   box('iron', s * 7, 8.7, 0, 2, 2, 10)
   for (const e of sides) box('plate', s * 7, 5, e * 6, 3, 10, 3)
  }
  for (const x of [-4, 0, 4]) ingot(x, 6.5, 0, 4, 10)
  for (const x of [-2.2, 2.2]) ingot(x, 9.3, 0, 4, 9)
  ingot(0, 12.1, 0, 4, 8)
 }
 {
  const {box, hoop} = block('quench_barrel', {
   story: 'Hot iron goes in and steam comes out. The water never settles between shifts.',
   solid: {origin: [-7, 0, -7], size: [14, 15, 14]}
  })
  box('plank', 0, 1, 0, 11, 2, 11)
  hoop('plank', 0, 7.5, 0, 6.4, 6, 15, 2)
  for (const y of [3.5, 11.5]) hoop('steel', 0, y, 0, 6.9, 7, 2, 2)
  box('water', 0, 12.5, 0, 11, 1, 11)
  box('water', 0, 14.5, 0, 3, 4, 3)
  for (const [x, y, z, w] of [[-3, 15, 2, 2], [3, 17, -1, 2], [1, 20, 1, 2], [-2, 19, -2, 1], [4, 21, 2, 1]]) box('water', x, y, z, w, w, w)
 }
 {
  const {box} = block('pouring_furnace', {
   story: 'The mouth of the old smelter. Molten slag runs over its lip and feeds the channels below.',
   light: 15, solid: {origin: [-8, 0, -4], size: [16, 16, 12]}
  })
  box('brick', 0, 13, 3, 20, 26, 10)
  box('iron', 0, 27, 3, 24, 3, 13)
  box('iron', 0, 1.5, 2, 24, 3, 14)
  for (const s of sides) {
   box('iron', s * 10, 14, -2, 4, 23, 5)
   for (const y of [5.5, 23]) box('plate', s * 10, y, -4.2, 5, 5, 2)
  }
  box('iron', 0, 23.5, -2, 16, 4, 5)
  box('lava', 0, 16, -2.4, 12, 11, 1)
  box('lava', 0, 13, -4.5, 8, 2, 5)
  box('pour', 0, 7, -7, 8, 13, 2)
  box('lava', 0, 1, -8, 12, 2, 6)
 }
 {
  const {box, hoop} = block('furnace_stack', {story: 'One section of chimney with two copper hoops. Stack it as high as the smoke has to go.', solid: {origin: [-7, 0, -7], size: [14, 16, 14]}})
  box('iron', 0, 7.5, 0, 9, 15, 9)
  hoop('iron', 0, 8, 0, 5.4, 6, 16, 3)
  for (const y of [3, 12]) hoop('copper', 0, y, 0, 6.7, 7, 3, 2)
 }
 {
  const {box} = block('slag_channel', {story: 'An iron trough carries slag across the floor. Place several in a row to lead it away from the smelter.', light: 12, solid: {origin: [-8, 0, -8], size: [16, 10, 16]}})
  box('iron', 0, 3, 0, 16, 6, 16)
  box('lava', 0, 7, 0, 10, 2, 16)
  for (const s of sides) box('iron', s * 6.5, 8, 0, 3, 4, 16)
 }
 block('hazard_plate', {story: 'A riveted iron block with a painted warning. It marks the edge of every hot floor.'}).box('warning', 0, 8, 0, 16, 16, 16)
 block('grate_plate', {story: 'An iron block with a slotted window. The fire under the foundry floor shows through it.', light: 9}).box('hearth', 0, 8, 0, 16, 16, 16)
 block('forge_brick', {story: 'Red firebrick laid in short courses. It holds the heat of the last pour until morning.'}).box('brick', 0, 8, 0, 16, 16, 16)
}
