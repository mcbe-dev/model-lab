import {product, sides} from './kit.mjs'

const full = {origin: [-8, 0, -8], size: [16, 16, 16]}
const post = r => ({origin: [-r, 0, -r], size: [2 * r, 16, 2 * r]})

// A pixel-round disc or post in upright slabs that touch but never overlap, so both ends are one flat surface and
// stacked blocks meet without a seam. The paint option is the position of a slab across the disc.
function round(box, paint, y, across, h) {
 const r = across / 2, odd = across % 2 / 2, depth = x => 2 * (Math.round(Math.sqrt(r * r - x * x) - odd) + odd)
 const slab = (from, to, d) => {
  for (const s of from < 0 ? [1] : sides) box(paint + ':' + s * (from + to) / 2, s * (from + to) / 2, y, 0, to - from, h, d)
 }
 let from = -r, d = depth(odd ? 0 : .5)
 for (let x = odd ? 1 : 1.5; x < r + 1; x++) {
  const next = x < r ? depth(x) : 0
  if (next === d) continue
  if (from < 0) from = .5 - x
  slab(from, x - .5, d)
  from = x - .5
  d = next
 }
}
// A drum whose diagonal slabs sit a quarter unit higher, so that no two tops share a plane where they cross.
function hoop(box, paint, y, across, h) {
 for (let i = 0; i < 4; i++) box(paint, 0, y + i % 2 / 4, 0, Math.round(across * .414), h, across, {yaw: i * 45})
}

export function addBlocks(products) {
 const block = (id, options) => {
  const kit = product(products, id, {role: 'Block', yaw: .62, pitch: .36, light: 0, solid: full, ...options})
  kit.bone('block', 0, 0, 0, null)
  return kit
 }
 {
  const {box} = block('steamer_stack', {story: 'Two baskets fresh from the stove. Stack more on a counter before the morning rush.', solid: post(8)})
  round(box, 'steamerbase', .5, 12, 1)
  for (const [y, s] of [[.5, 1], [6.25, -1]]) {
   hoop(box, 'steamerwall', y + 2.5, 14, 5)
   hoop(box, 'steamerhoop', y + 5, 16, 2)
   box('steamerlap', s * 4.8, y + 2.25, -4.8, 2, 4, 1, {yaw: s * -45})
  }
  hoop(box, 'steamerbase', 12.7, 13, 2)
  hoop(box, 'steamerhoop', 14.2, 15, 2)
  round(box, 'lidweave', 15.5, 12, 1)
  box('gold', 0, 15.8, 0, 7, 1, 3)
  for (const s of sides) box('rope', s * 2.5, 16.5, 0, 1, 1, 1)
  box('rope', 0, 17.3, 0, 6, 1, 1)
 }
 {
  const {box} = block('scallion_pot', {story: 'The chef cuts what the kitchen needs and the pot grows it back by noon.', solid: {origin: [-6, 0, -6], size: [12, 8, 12]}})
  for (let i = 0; i < 8; i++) {
   const a = i * Math.PI / 4
   box('stave', -6.5 * Math.sin(a), 4 + i % 2 / 4, -6.5 * Math.cos(a), 6, 8, 1, {yaw: i * 45})
  }
  hoop(box, 'potband', 1.7, 15, 1)
  hoop(box, 'potband:soil', 5.5, 15, 1)
  box('soil', 0, 3.6, 0, 9, 6, 9)
  // White foot, green shaft and split leaves. The last one is freshly cut.
  for (const [x, z, h, lean, tips] of [[-2.6, .8, 5, 9, [6, 5]], [.4, -2.4, 6, -2, [5, 4]], [2.8, 1.4, 5, -11, [5, 6]], [-.6, 3.2, 4, 4, [5, 4]], [-2.8, -2.8, 3, 3, []]]) {
   const roll = lean * Math.PI / 180, top = [x - h * Math.sin(roll), 6 + h * Math.cos(roll), z]
   box('scallionstem', x, 6 + h / 2, z, 2, h, 2, {roll: lean, pivot: [x, 6, z]})
   tips.forEach((long, i) => {
    const s = sides[i]
    box('scallionleaf', top[0] + s * .5, top[1] + long / 2 - .4, z + s * .3, 1, long, 1, {roll: lean - s * 14, pitch: s * 10, pivot: top})
   })
  }
 }
 {
  const {box} = block('bamboo_stalk', {story: 'Living bamboo holds up the roof. It grows a little each spring, and so does the teahouse.', solid: post(5)})
  round(box, 'stalkculm', 8, 8, 16)
  round(box, 'stalknode', 5, 9, 2)
  // A leaf is a flat blade and its narrower tip. Both turn about the point where they grow from the branch.
  const leaf = (s, [x, y], z, roll, yaw, pitch, long) => {
   const turn = {pitch, yaw: s * yaw, roll: s * roll, pivot: [s * x, y, z]}
   box('bambooleaf', s * (x + long / 2), y, z, long, 0, 3, turn)
   box('bambooleaf:tip', s * (x + long + 1), y, z, 2, 0, 1, turn)
  }
  for (const [s, z, rise] of [[1, -1, 56], [-1, 1, 46]]) {
   const at = l => [4 + l * Math.cos(rise * Math.PI / 180), 5.5 + l * Math.sin(rise * Math.PI / 180)]
   box('twig', s * at(3)[0], at(3)[1], z, 6, 1, 1, {roll: s * rise})
   leaf(s, at(5.8), z, 40, 10, -34, 5)
   leaf(s, at(5.6), z, 4, 36, -26, 5)
   leaf(s, at(5.4), z, -30, -20, -42, 4)
   leaf(s, at(3), z, -14, s * 44, -30, 4)
  }
 }
 {
  const {box} = block('bamboo_pole', {story: 'A cured pole for gates, railings and table edges.', solid: post(4), axis: true})
  round(box, 'pole', 8, 7, 16)
  round(box, 'polenode', 8.5, 8, 1)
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
  ['bamboo_slats', 'canewall', 'Cured canes bound upright into walls. The kitchen side smells of smoke and the dining side of tea.'],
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
