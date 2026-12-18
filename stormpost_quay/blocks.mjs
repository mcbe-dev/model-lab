import {product, sides} from './kit.mjs'

export function addBlocks(products) {
 const block = (id, options) => {
  const kit = product(products, id, {role: 'Block', yaw: .62, pitch: .36, light: 0, ...options})
  kit.bone('block', 0, 0, 0, null)
  return kit
 }
 const cube = (w, h, d = w) => ({origin: [-w / 2, 0, -d / 2], size: [w, h, d]})
 function post(box, top) {
  box('navy', 0, 2, 0, 8, 4, 8)
  box('navy', 0, 5, 0, 6, 2, 6)
  box('timber', 0, top / 2 + 2, 0, 4, top - 4, 4)
 }

 {
  const {box} = block('storm_crate', {
   story: 'A red crate for heavy post. The bolt marks cargo that may travel through a storm.',
   solid: cube(16, 16), turns: true
  })
  box('red+bolt:0123', 0, 6, 0, 14, 12, 14)
  box('red', 0, 13.5, 0, 16, 5, 16)
  for (const x of sides) for (const z of sides) box('navy', x * 6.5, 5.5, z * 6.5, 3, 11, 3)
  box('gold', 0, 12, -7.8, 4, 4, 2)
 }
 {
  const {box} = block('airmail_parcel', {
   story: 'A paper parcel with a striped border. The red string is tied in a courier knot.',
   solid: cube(14, 13), turns: true
  })
  box('cream+airmail:0123:2+bolt:0123:2', 0, 6.5, 0, 14, 13, 14)
  box('red', 0, 12.8, 0, 2, 1, 15)
  box('red', 0, 12.9, 0, 15, 1, 2)
  for (const s of sides) {
   box('red', s * 2.4, 14, 0, 4, 2, 2, {roll: s * 24})
   box('red', s * 2, 13.4, -3, 1, 1, 5, {yaw: s * 24})
  }
 }
 {
  const {box} = block('letter_stack', {
   story: 'Three bundles that missed the evening flight. Each one is sorted by island.',
   solid: cube(14, 13), turns: true
  })
  box('cream+airmail:0123+string:4', 0, 3, 0, 14, 6, 11)
  box('red+bolt', 1, 8, .5, 11, 4, 9, {yaw: 9})
  box('cream+airmail:0123+envelope:4', -.5, 11.5, 0, 10, 3, 8, {yaw: -12})
 }
 {
  const {box} = block('quay_deck', {
   story: 'Weathered planks on a cross beam. Lay them side by side to extend the landing.',
   solid: cube(16, 16)
  })
  box('board', 0, 13, 0, 16, 6, 16)
  box('timber', 0, 5, 0, 16, 10, 14)
  for (const s of sides) box('timber', s * 5, 5, 0, 5, 10, 16)
 }
 {
  const {box} = block('quay_railing', {
   story: 'Two rails between short posts. It keeps parcels on the quay when the wind turns.',
   solid: cube(16, 16, 6), turns: true
  })
  for (const s of sides) {
   box('navy', s * 6, 1.5, 0, 4, 3, 5)
   box('timber', s * 6, 7.5, 0, 3, 11, 3)
   box('gold', s * 6, 14, 0, 4, 4, 4)
  }
  box('timber', 0, 11, 0, 16, 3, 2)
  box('timber', 0, 5.5, 0, 16, 2, 2)
 }
 {
  const {box} = block('mooring_post', {
   story: 'A timber mast with a brass collar. Stack a few beneath a windsock.',
   solid: cube(8, 16)
  })
  box('navy', 0, 2, 0, 8, 4, 8)
  box('navy', 0, 5, 0, 6, 2, 6)
  box('timber', 0, 8, 0, 4, 16, 4)
  box('gold', 0, 13, 0, 6, 3, 6)
 }
 {
  const {box} = block('storm_lantern', {
   story: 'A jar of lightning on a short post. It guides the last flight home.',
   light: 14, solid: cube(10, 16)
  })
  post(box, 5)
  box('ink', 0, 5.5, 0, 9, 2, 9)
  box('glow', 0, 9.5, 0, 6, 7, 6)
  for (const x of sides) for (const z of sides) box('ink', x * 3.4, 9.5, z * 3.4, 1, 7, 1)
  box('ink', 0, 13.5, 0, 9, 2, 9)
  box('gold', 0, 15, 0, 5, 2, 5)
 }
 {
  const {box, within} = block('windsock', {
   story: 'A striped sock on a brass ring. Couriers check it before they leave the ground.',
   solid: cube(6, 16), turns: true
  })
  box('timber', 0, 7, 0, 4, 14, 4)
  box('gold', 0, 4, 0, 6, 3, 6)
  box('gold', 0, 14.5, 0, 6, 3, 6)
  box('navy', 3.5, 9, 0, 4, 4, 4)
  within([4.5, 9, 0], {roll: -8}, () => {
   box('red', 1, 0, 0, 3, 13, 13)
   box('ink+grate:0', .2, 0, 0, 2, 9, 9)
   for (const [i, size] of [12, 11, 10, 9, 8].entries()) box(i % 2 ? 'red' : 'cream', i < 4 ? 4 + i * 3 : 15.5, 0, 0, i < 4 ? 3 : 2, size, size)
  })
 }
}
