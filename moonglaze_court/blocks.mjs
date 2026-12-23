import {product, sides} from './kit.mjs'

export function addBlocks(products) {
 const block = (id, options) => {
  const kit = product(products, id, {role: 'Block', yaw: .62, pitch: .36, ...options})
  kit.bone('block', 0, 0, 0, null)
  return kit
 }
 // A glass vine climbs the face in one S-curve that leaves the top at the same point it
 // enters the bottom, so stacked drums carry one unbroken stem. Each link overlaps the
 // last by a unit.
 function vine(box, z, facing) {
  const at = y => 3 * Math.sin(Math.PI * y / 8) * facing
  for (let y = 0; y < 16; y += 2) {
   const dx = at(y + 2) - at(y), length = Math.round(Math.hypot(dx, 2)) + 1
   box('vine', (at(y) + at(y + 2)) / 2, y + 1, z, 1, length, 1, {roll: -Math.atan2(dx, 2) * 180 / Math.PI})
  }
  // Broad leaves fold away from the outside of each bend, and a bud opens where the stem crosses over.
  const out = Math.sign(z)
  for (const [y, side] of [[2, -1], [5.5, 1], [10.5, -1], [14, 1]]) {
   const turn = side * facing, x = at(y) + turn * 2.2
   box('vine', x, y, z + out * .5, 3, 2, 1, {roll: turn * 28})
   box('vine', x + turn * 1.9, y + 1, z + out * .25, 2, 1, 1, {roll: turn * 28})
  }
  box('gold', 0, 7.2, z + out * .8, 2, 1, 1)
  box('petal:3:0:60', 0, 9, z + out * 1.1, 2, 3, 1)
  for (const s of sides) box('petal:1:0:60', s * 1.7, 8.7, z + out * .65, 2, 3, 1, {roll: s * -32})
 }

 {
  const {box, ring} = block('lotus_lantern', {
   story: 'A flame sleeps under a glass lotus. Lanterns mark the path around the pool.',
   light: 13, solid: {origin: [-6, 0, -6], size: [12, 16, 12]}
  })
  box('marble', 0, 1.5, 0, 14, 3, 14)
  box('glaze', 0, 3.6, 0, 12, 2, 12)
  box('marble', 0, 5.5, 0, 10, 2, 10)
  box('glaze', 0, 8, 0, 4, 4, 4)
  box('glaze', 0, 10.5, 0, 9, 2, 9)
  box('flame', 0, 14, 0, 6, 5, 6)
  for (const s of sides) for (const e of sides) box('glaze', s * 3.4, 14, e * 3.4, 2, 6, 2)
  box('glaze', 0, 17.5, 0, 11, 2, 11)
  ring(0, 18, 0, 3, 7, 0, 54, 5, 7, 0)
  ring(0, 18, 0, 2, 5, 30, 26, 4, 9, 2)
  box('pearl', 0, 22, 0, 2, 8, 2, {yaw: 45})
 }
 {
  const {box, ring} = block('moon_lotus', {
   story: 'This water lily opens at moonrise and lights the pool from above.',
   light: 9, solid: false, pick: {origin: [-7, 0, -7], size: [14, 10, 14]}
  })
  for (let i = 0; i < 7; i++) {
   const angle = 26 + i * 51.4, a = angle * Math.PI / 180
   box('leaf', -4.4 * Math.sin(a), .6 + i % 2 * .12, -4.4 * Math.cos(a), 5, 1, 6, {yaw: angle, pitch: 5})
  }
  box('leaf', 0, .9, 0, 6, 1, 6)
  ring(0, 1, 0, 2.8, 7, 0, 62, 5, 6, 0)
  ring(0, 1, 0, 1.8, 6, 30, 36, 4, 8, 1)
  ring(0, 1, 0, 1, 4, 45, 12, 3, 9, 3)
  box('pearl', 0, 5, 0, 2, 7, 2, {yaw: 45})
 }
 {
  const {box} = block('lotus_frieze', {
   story: 'A glazed lotus panel set in pale marble. Repeat it along the rim of a terrace.',
   light: 0, solid: {origin: [-8, 0, -8], size: [16, 16, 16]}
  })
  box('frieze', 0, 8, 0, 16, 16, 16)
 }
 {
  const {box} = block('lotus_plinth', {
   story: 'The foot of a court column. A painted drum stands on two marble slabs.',
   light: 0, solid: {origin: [-8, 0, -8], size: [16, 16, 16]}
  })
  box('marble', 0, 1.5, 0, 16, 3, 16)
  box('marble', 0, 4, 0, 14, 2, 14)
  box('cuff', 0, 9.5, 0, 13, 9, 11)
  box('cuff', 0, 9.5, 0, 11, 9, 13)
  box('marble', 0, 15, 0, 14, 2, 12)
  box('marble', 0, 15, 0, 12, 2, 14)
 }
 {
  const {box} = block('fluted_shaft', {
   story: 'A grooved column drum with a blue glass vine. Stack as many as the hall needs.',
   light: 0, solid: {origin: [-6, 0, -6], size: [12, 16, 12]}
  })
  box('flute', 0, 8, 0, 12, 16, 8)
  box('flute', 0, 8, 0, 8, 16, 12)
  box('flute', 0, 8, 0, 10, 16, 10)
  vine(box, -6.5, 1)
  vine(box, 6.5, -1)
 }
 {
  const {box} = block('broken_capital', {
   story: 'The crown of a court column, split on the night the moon fell into the pool.',
   light: 0, solid: {origin: [-7, 0, -7], size: [14, 13, 14]}
  })
  // The neck repeats the shaft profile so a capital seats on a drum without a step.
  box('flute', 0, 2, 0, 12, 4, 8)
  box('flute', 0, 2, 0, 8, 4, 12)
  box('flute', 0, 2, 0, 10, 4, 10)
  box('cuff', 0, 5, 0, 13, 3, 13)
  box('marble', 0, 7.5, 0, 14, 2, 14)
  // Three volutes hold the slab. The fourth fell with the broken front corner.
  for (const [x, z] of [[-1, -1], [-1, 1], [1, 1]]) box('ivory', x * 6.5, 7, z * 6.5, 3, 3, 3)
  // The abacus slab with its front-right corner split away in two steps.
  box('marble', 0, 10, 3, 16, 4, 10)
  box('marble', -3, 10, -5, 10, 4, 6)
  box('marble', 3.5, 9.5, -3.5, 3, 3, 3)
  box('marble', 6.5, 8.5, -2.5, 3, 1, 1)
  // The fallen piece leans on the slab, one edge down and one lifted.
  box('marble', -2, 13.2, 1, 7, 3, 6, {roll: 8, yaw: -14})
  box('marble', 3, 12.5, 4.5, 2, 1, 3, {yaw: 20})
 }
 {
  const {box} = block('glazed_tile', {
   story: 'Blue-and-white porcelain tiles from the court kilns. Lay them on floors and walls, where they tile without a seam.',
   light: 0, full: true, solid: {origin: [-8, 0, -8], size: [16, 16, 16]}
  })
  box('tile', 0, 8, 0, 16, 16, 16)
 }
 {
  const {box} = block('moon_paving', {
   story: 'Pale marble flagstones worn smooth by moonlit processions. They pave the terraces around the pool.',
   light: 0, full: true, solid: {origin: [-8, 0, -8], size: [16, 16, 16]}
  })
  box('paving', 0, 8, 0, 16, 16, 16)
 }
 {
  const {box} = block('glazed_roof_tiles', {
   story: 'A slab of cobalt barrel tiles with white eave caps. Lay rows of them on pavilion roofs and garden walls.',
   light: 0, solid: {origin: [-8, 0, -8], size: [16, 8, 16]}
  })
  box('trough', 0, 2.5, 0, 16, 5, 16)
  for (const x of [-6.5, -2.5, 1.5, 5.5]) {
   box('barrel', x, 6.5, .5, 3, 3, 15)
   box('cap', x, 6.5, -7.5, 3, 3, 1)
  }
  // Drip tiles hang from the eave between the round caps and point the rain off the wall.
  for (const x of [-4.5, -.5, 3.5]) {
   box('glaze', x, 4.5, -8.4, 2, 2, 1)
   box('glaze', x, 3, -8.4, 1, 1, 1)
  }
 }
 {
  const {box} = block('lattice_screen', {
   story: 'A marble frame around a cobalt lattice. Screens like this one divide the court without hiding the moon.',
   light: 0, turn: true, solid: {origin: [-8, 0, -1], size: [16, 16, 2]}
  })
  for (const s of sides) box('marble', s * 7, 8, 0, 2, 16, 2)
  box('marble', 0, 1, 0, 12, 2, 2)
  box('cuff', 0, 15, 0, 12, 2, 2)
  for (const s of sides) box('glaze', s * 2.5, 8, 0, 1, 12, 1)
  for (const y of [5.5, 10.5]) {
   for (const s of sides) box('glaze', s * 4.5, y, 0, 3, 1, 1)
   box('glaze', 0, y, 0, 4, 1, 1)
  }
  box('glaze', 0, 3.5, 0, 1, 3, 1)
  box('glaze', 0, 12.5, 0, 1, 3, 1)
  for (const s of sides) box('glaze', s * 4.5, 8, 0, 3, 1, 1)
  box('cap', 0, 8, 0, 3, 3, 2, {roll: 45})
 }
 {
  const {box} = block('moon_basin', {
   story: 'A porcelain basin that holds a little of the pool. Pilgrims rinse their hands here before they meet the oracle.',
   light: 0, solid: {origin: [-7, 0, -7], size: [14, 13, 14]}
  })
  box('marble', 0, 1, 0, 12, 2, 12)
  box('glaze', 0, 3.5, 0, 8, 3, 8)
  box('marble', 0, 6, 0, 14, 2, 14)
  for (const s of sides) {
   box('cuff', 0, 10, s * 6, 14, 6, 2)
   box('cuff', s * 6, 10, 0, 2, 6, 10)
  }
  box('pool', 0, 11.5, 0, 10, 1, 10)
  box('leaf', 2, 12.5, -1, 4, 1, 3, {yaw: 20})
 }
}
