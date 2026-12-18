import {product, sides} from './kit.mjs'

export function addBlocks(products) {
 const block = (id, options) => {
  const kit = product(products, id, {role: 'Block', yaw: .62, pitch: .36, ...options})
  kit.bone('block', 0, 0, 0, null)
  return kit
 }
 function vine(box) {
  for (const [x, y] of [[-4, 1.5], [-2.4, 4], [-.8, 6.5], [.8, 9], [2.4, 11.5], [4, 14]]) box('vine', x, y, -6.3, 1, 3, 1, {roll: -34})
  for (const [x, y, w] of [[-5.4, 4, 3], [-1.6, 2, 2], [-2.6, 7.6, 3], [2, 6.4, 3], [.4, 11.6, 2], [4.4, 10.4, 3], [2.4, 14.4, 2]])
   box('vine', x, y, -6.7, w, w, 1, {roll: 45})
  for (const [y, z, w] of [[13, -4, 3], [10, -2.4, 2], [14.4, -1.2, 2]]) box('vine', 6.5, y, z, 1, w, w, {pitch: 45})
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
  box('crest', 0, 8, 0, 16, 16, 16)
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
  vine(box)
 }
 {
  const {box} = block('broken_capital', {
   story: 'The crown of a court column, split on the night the moon fell into the pool.',
   light: 0, solid: {origin: [-7, 0, -7], size: [14, 13, 14]}
  })
  box('flute', 0, 2, 0, 12, 4, 8)
  box('flute', 0, 2, 0, 8, 4, 12)
  box('cuff', 0, 5, 0, 13, 3, 13)
  box('marble', 0, 8, 0, 16, 4, 16)
  box('marble', 2, 11.5, 1, 12, 3, 14)
  box('marble', 4, 14, 2, 8, 3, 11, {roll: 7})
  box('marble', 5, 17, 3, 5, 4, 7, {roll: 10})
  box('marble', -5, 11, 4, 5, 3, 7, {roll: -9})
 }
}
