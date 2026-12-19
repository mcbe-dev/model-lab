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
  box('face', 1, 22, 0, 18, 5, 10)
  // The horn tapers in two steps and lifts a little towards its tip.
  box('slate', -10, 22.5, 0, 4, 4, 7)
  box('slate', -12.3, 23, 0, 3, 3, 4, {roll: -5})
  // A short heel step on the far side.
  box('slate', 11, 22.5, 0, 2, 4, 8)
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
  // Steam rises in a leaning column and thins out at the top.
  for (const [x, y, z, w] of [[-2, 16, 1, 3], [-1, 18.5, 0, 2], [1, 20.5, 1, 2], [2, 22.5, -1, 1]]) box('steam', x, y, z, w, w, w)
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
  box('flue', 0, 7.5, 0, 9, 15, 9)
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
 block('tread_plate', {story: 'A riveted checker plate from the casting floor. Lay it edge to edge and the lozenges line up across the seams.'}).box('tread', 0, 8, 0, 16, 16, 16)
 block('soot_stone', {story: 'Grey ashlar from the old furnace hall. Every stone wears its own stain from a century of smoke.'}).box('ashlar', 0, 8, 0, 16, 16, 16)
 {
  const {box} = block('tool_rack', {
   story: 'A plank board on an iron frame holds the tongs, a hammer and a pouring ladle. Each tool hangs on its own steel hook.',
   solid: {origin: [-8, 0, 3], size: [16, 16, 5]}
  })
  box('plank', 0, 8, 6.5, 12, 14, 2)
  for (const s of sides) box('iron', s * 7, 8, 6.5, 2, 16, 3)
  for (const y of [1, 15]) box('iron', 0, y, 6.5, 12, 2, 3)
  box('steel', 0, 12.5, 4.5, 12, 1, 1)
  for (const x of [-4, 0, 4]) box('steel', x, 12, 5, 1, 2, 1)
  // Tongs: two jaws pinned by a rivet.
  for (const x of [-4.7, -3.3]) box('slate', x, 7, 4.5, 1, 9, 1)
  box('steel', -4, 9.5, 4, 3, 2, 1)
  // Hammer hangs by its head.
  box('slate', 0, 10.5, 4.5, 5, 2, 2)
  box('plank', 0, 6, 4.5, 1, 7, 1)
  // Ladle: an iron handle and a copper bowl with a rolled lip.
  box('iron', 4, 8.5, 4.5, 1, 7, 1)
  box('copper', 4, 3.5, 4, 4, 2, 3)
  box('copper', 4, 5, 4, 5, 1, 4)
  // A shelf keeps two chisels.
  box('plank', 0, 2.5, 4, 12, 1, 3)
  for (const x of [-1.5, 0.5]) box('steel', x, 4, 4.5, 1, 2, 1)
 }
 {
  const {box} = block('coal_bunker', {
   story: 'A riveted iron bin heaped with coal. A few lumps still glow, and the stoking shovel stays where the last shift left it.',
   light: 4, solid: {origin: [-8, 0, -8], size: [16, 12, 16]}
  })
  box('bolted', 0, 4.5, -7, 14, 9, 2)
  box('bolted', 0, 6, 7, 14, 12, 2)
  for (const s of sides) box('bolted', s * 7, 5.5, 0, 2, 11, 12)
  for (const x of sides) for (const z of sides) box('steel', x * 7, 6, z * 7, 2, 12, 2)
  box('guard', 0, 8.5, -7, 16, 2, 2)
  box('coal', 0, 7.5, 0, 12, 5, 12)
  box('coal', 0.5, 10.5, 1, 9, 2, 8)
  box('coal', 1, 12, 2, 5, 1, 4)
  // The shovel leans on the back wall.
  box('plank', 3, 12, 3.5, 1, 9, 1, {pitch: 22.5})
  box('steel', 3, 5.5, 3.5, 4, 4, 1, {pitch: 22.5, pivot: [3, 12, 3.5]})
 }
 {
  const {box} = block('chain_hoist', {
   story: 'An iron beam with a red pulley block and a hand chain. The hook still swings a little after every pour.',
   solid: {origin: [-8, 9, -3], size: [16, 7, 6]}, pick: {origin: [-8, 0, -3], size: [16, 16, 6]}
  })
  box('iron', 0, 15, 0, 16, 2, 6)
  box('iron', 0, 12.5, 0, 16, 3, 2)
  box('iron', 0, 10.5, 0, 16, 2, 6)
  box('plate', 0, 8.8, 0, 7, 2, 4)
  box('guard', 0, 6, 0, 5, 4, 4)
  for (const s of sides) box('steel', s * 3, 6, 0, 1, 3, 3)
  // One chain link carries the hook.
  box('slate', 0, 3.4, 0, 1, 2, 2)
  // A J hook: the shank drops from the last link, curls under and turns up.
  box('steel', 0, 1.5, 0, 1, 2, 2)
  box('steel', 1, 0.5, 0, 3, 1, 2)
  box('steel', 2, 1.5, 0, 1, 1, 2)
  // The slack hand chain hangs from the sheave on one side.
  for (let i = 0; i < 4; i++) box('slate', 4, 5 - i * 1.5, -1, 1, i % 2 ? 1 : 2, i % 2 ? 2 : 1)
 }
}
