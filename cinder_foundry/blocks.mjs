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
  // Two crossed sheets, because the corners of one square would poke through the staves.
  box('water', 0, 12.5, 0, 11, 1, 8)
  box('water', 0, 12.5, 0, 8, 1, 11)
  // Steam rises in a leaning column and thins out at the top.
  for (const [x, y, z, w] of [[-2, 16, 1, 3], [-1, 18.5, 0, 2], [1, 20.5, 1, 2], [2, 22.5, -1, 1]]) box('steam', x, y, z, w, w, w)
 }
 {
  const {box} = block('pouring_furnace', {
   story: 'The mouth of the old smelter. Molten slag runs over its lip and feeds the channels below.',
   light: 15, solid: {origin: [-8, 0, -4], size: [16, 16, 12]}
  })
  box('brick', 0, 13, 4, 20, 26, 8)
  box('iron', 0, 27, 3, 24, 3, 13)
  box('iron', 0, 1.5, 2, 24, 3, 14)
  for (const s of sides) {
   box('iron', s * 10, 14, -2, 4, 23, 5)
   for (const y of [5.5, 23]) box('plate', s * 10, y, -4.2, 5, 5, 2)
  }
  box('iron', 0, 23.5, -2, 16, 4, 5)
  // The mouth steps back in two sooty frames toward the glow.
  box('brick', 0, 6, -1.5, 16, 7, 4)
  for (const s of sides) box('scorch', s * 7, 15.5, -1.5, 2, 12, 3)
  box('scorch', 0, 20.5, -1.5, 12, 2, 3)
  box('mouth', 0, 14.5, -.3, 12, 10, 1)
  // Molten slag runs over a slate spout that narrows toward its lip.
  box('slate', 0, 9.4, -3, 14, 2, 3)
  box('slate', 0, 9, -5, 10, 2, 3)
  for (const s of sides) {
   box('slate', s * 5.5, 11, -3, 3, 2, 3)
   box('slate', s * 4, 10.6, -5.2, 2, 2, 3)
  }
  box('lava', 0, 10.5, -2.5, 8, 1, 4)
  box('lava', 0, 10.3, -5, 6, 1, 3)
  // The stream is narrower than the lip and tapers on its way down.
  box('stream', 0, 9.3, -7, 6, 3, 2)
  box('stream', 0, 6.2, -7, 5, 4, 2)
  box('stream', 0, 2.7, -7, 4, 4, 2)
  // Splash pool: a cooled black rim around the hot middle.
  box('iron', 0, .5, -8, 14, 1, 4)
  box('iron', 0, .5, -8, 12, 1, 6)
  box('lava', 0, 1, -8, 10, 1, 4)
  for (const [x, z] of [[-3, -9], [3, -8.5]]) box('lava', x, 1.8, z, 2, 1, 1)
 }
 {
  const {box} = block('furnace_stack', {story: 'One section of chimney with two copper hoops. Stack it as high as the smoke has to go.', solid: {origin: [-7, 0, -7], size: [14, 16, 14]}})
  box('flue', 0, 7.5, 0, 9, 14, 9)
  // Eight staves close an octagon, and every other one sits a quarter unit lower at both ends, so a stack meets without a gap.
  // The copper hoops hug them, 8 units apart also from section to section. The small shifts keep the faces of one ring off the other.
  for (let i = 0; i < 8; i++) {
   const a = i * Math.PI / 4, sin = Math.sin(a), cos = Math.cos(a)
   const stave = (paint, y, radius, shift, h, d) =>
    box(paint, shift * cos - radius * sin, y - i % 2 * .25, -shift * sin - radius * cos, 6, h, d, {yaw: i * 45})
   stave('iron', 8, 5, .2, 16, 3)
   for (const y of [4, 12]) stave('copper', y, 6.15, -.05, 3, 2)
  }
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
  box('board', 0, 8, 6.75, 12, 12, 1)
  for (const s of sides) {
   box('iron', s * 7, 8, 6.5, 2, 16, 3)
   for (const y of [1, 15]) box('steel', s * 7, y, 5, 1, 1, 1)
  }
  for (const y of [1, 15]) box('iron', 0, y, 6.5, 12, 2, 3)
  // Each hook is a plate on the board with a peg through its tool. The hammer rests on a fork.
  for (const [x, y] of [[-4.8, 8], [4.8, 10]]) {
   box('hook', x, y + 2, 5.75, 1, 3, 1)
   box('hook', x, y, 4.4, 1, 1, 4)
  }
  for (const s of sides) box('hook', s * 1.25, 10.5, 4.6, 1, 1, 4)
  // Tongs: jaws below and two red reins that straddle the hook, so the pivot bolt hangs on it.
  for (const s of sides) {
   box('red', -4.8 + s * 1.25, 9.6, 4.75, 1, 6, 1, {roll: s * -5})
   box('steel', -4.8 + s * 1.2, 4.7, 4.75, 1, 3, 1, {roll: s * 20})
   box('steel', -4.8 + s * 1.2, 2.7, 4.75, 1, 2, 1, {roll: s * -25})
  }
  box('slate', -4.8, 6.4, 4.5, 3, 2, 2)
  // Hammer: a tapered peen, a square face and an ash handle.
  box('slate', -2, 12.7, 4.5, 1, 1, 2)
  box('slate', -.5, 12.7, 4.5, 2, 2, 2)
  box('steel', 1.5, 12.7, 4.5, 2, 3, 2)
  box('ash', 0, 8.7, 4.5, 1, 6, 1)
  box('ash', 0, 4.2, 4.5, 2, 4, 2)
  // Ladle: a ringed handle and a copper bowl with a rolled lip.
  for (const s of sides) box('steel', 4.8 + s, 10, 4.75, 1, 3, 1)
  box('steel', 4.8, 11.5, 4.75, 1, 1, 1)
  box('steel', 4.8, 7, 4.75, 1, 5, 1)
  box('dipper', 4.8, 4.5, 4, 5, 1, 4)
  box('copper', 4.8, 3, 4, 4, 2, 3)
 }
 {
  const {box} = block('coal_bunker', {
   story: 'A riveted iron bin heaped with coal. A few lumps still glow, and the stoking shovel stays where the last shift left it.',
   light: 4, solid: {origin: [-8, 0, -8], size: [16, 12, 16]}
  })
  box('iron', 0, 1, 0, 12, 2, 12)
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
  // A trolley: red yokes straddle the lower flange on four rollers, and their straps carry the axle of the sheave.
  for (const s of sides) {
   box('red', 0, 10.5, s * 3.5, 10, 4, 1)
   box('red', 0, 7, s * 3.5, 4, 5, 1)
   box('slate', 0, 6, s * 4.3, 2, 2, 1)
   for (const x of sides) box('slate', x * 3, 12.5, s * 2, 2, 2, 2)
   // The sheave: two steel rims around a dark groove.
   box('steel', 0, 6, s * 1.5, 8, 4, 1)
   box('steel', 0, 6, s * 1.5, 6, 6, 1)
   box('steel', 0, 6, s * 1.5, 4, 8, 1)
  }
  box('iron', 0, 6, 0, 6, 6, 2)
  // Alternating links carry the load down to a red collar and a large open hook.
  box('link', 0, 2, 0, 1, 3, 3)
  box('link', 0, 0, 0, 3, 3, 1)
  box('red', 0, -2, 0, 4, 2, 3)
  box('steel', 0, -3.5, 0, 2, 1, 2)
  box('steel', -2, -5, 0, 2, 3, 2)
  box('steel', 0, -7, 0, 4, 2, 2)
  box('steel', 2.4, -6, 0, 2, 2, 2)
  box('steel', 2.9, -4.6, 0, 1, 1, 2)
  // The slack hand chain hangs on one side and ends in a copper grip.
  for (let i = 0; i < 5; i++) box('slate', 6, 8.5 - i * 1.6, 0, i % 2 ? 2 : 1, 2, i % 2 ? 1 : 2)
  box('copper', 6, 0, 0, 2, 2, 2)
 }
}
