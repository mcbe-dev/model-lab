import {product, sides} from './kit.mjs'

const cube = {origin: [-8, 0, -8], size: [16, 16, 16]}

export function addBlocks(products) {
 const block = (id, options) => {
  const kit = product(products, id, {role: 'Block', yaw: .62, pitch: .36, light: 0, solid: cube, ...options})
  kit.bone('block', 0, 0, 0, null)
  return kit
 }
 function chest(box, top) {
  box('crate', 0, top / 2, 0, 14, top, 14)
  for (const s of sides) for (const e of sides) {
   box('wood', s * 6.5, top / 2, e * 6.5, 3, top, 3)
   for (const y of [1.5, top - 1.5]) box('brass', s * 6.6, y, e * 6.6, 3, 3, 3)
  }
  box('webbing', 0, top / 2, 0, 4, top, 15)
  box('buckle', 0, top * .6, -7.8, 5, 5, 1)
  box('buckle', 0, top * .6, 7.8, 5, 5, 1)
 }

 {
  const {box} = block('supply_crate', {story: 'A strapped crate of rope, biscuits and lamp oil. Snow settles on the lid whenever the caravan rests.'})
  chest(box, 14)
  box('snow', 0, 15, 0, 16, 2, 16)
  box('webbing', 0, 15.4, 0, 4, 2, 16)
  for (const [x, z, w, h] of [[-5, -7.6, 5, 2], [5.5, -7.6, 4, 3], [-6, 7.6, 4, 3], [4.5, 7.6, 6, 2]]) box('snow', x, 14 - h / 2, z, w, h, 1)
  for (const [x, z, d, h] of [[-7.6, -3, 5, 3], [-7.6, 4, 4, 2], [7.6, -4, 4, 2], [7.6, 3, 6, 3]]) box('snow', x, 14 - h / 2, z, 1, h, d)
 }
 {
  const {box} = block('crystal_crate', {story: 'Crystals cut from the aurora fissure travel in an open crate. They hum louder toward the north.', light: 10, solid: {origin: [-7, 0, -7], size: [14, 16, 14]}})
  chest(box, 11)
  box('snow', 0, 11.5, 0, 15, 2, 15)
  for (const [x, z, w, h, pitch, roll] of [[0, 0, 5, 14, 0, 0], [-4, -2, 4, 9, -10, 18], [4, -1, 4, 10, -6, -18], [1, -4, 3, 7, -22, -6], [-2, 4, 3, 8, 20, 8], [4, 4, 3, 6, 20, -22]]) {
   const turn = {pitch, roll, pivot: [x, 11, z]}
   box('crystal', x, 11 + h / 2, z, w, h, w, turn)
   box('crystal', x, 12 + h, z, w - 2, 2, w - 2, turn)
  }
 }
 {
  const {box} = block('camp_post', {story: 'A tarred post marks the safe edge of the ice. Two brass rings take the rope.', solid: {origin: [-3, 0, -3], size: [6, 16, 6]}})
  box('pole', 0, 8, 0, 6, 16, 6)
  for (const y of [3, 12]) {
   box('brass', 0, y, 0, 7, 2, 7)
   box('brass', 0, y + 1, -3.8, 3, 2, 2)
  }
  // A rope lashing between the rings and an iron hook for a lantern, bolted to a plate and turned up at the tip.
  for (const y of [6.5, 8.5]) box('rope', 0, y, 0, 7, 1, 7)
  box('iron', 3.4, 7.5, 0, 2, 5, 3)
  box('iron', 5.5, 7, 0, 4, 1, 1)
  box('iron', 7, 8, 0, 1, 3, 1)
 }
 {
  const {box, beam} = block('pennant_line', {story: 'Three orange pennants on a rope. A crew hangs one for every night spent on the ice.', solid: false, pick: {origin: [-8, 2, -2], size: [16, 14, 4]}, cutout: true})
  // The rope sags in an even curve that meets the next block at its ends. The pennants hang straight down from it, each turned a little so they never read as a single line from the side.
  const sag = x => 11.4 + 2.6 * (x / 8) ** 2, knots = [-8, -5, -2, 2, 5, 8]
  knots.slice(1).forEach((x, i) => beam('rope', [knots[i], sag(knots[i]), 0], [x, sag(x), 0], 1, 1))
  for (const [x, roll, yaw] of [[-5.5, -3, 14], [0, 2, -11], [5.5, 3, 9]]) {
   const y = sag(x)
   box('pennant', x, y - 3.5, 0, 5, 7, 0, {roll, yaw, pivot: [x, y, 0]})
   for (const s of sides) box('brass', x + s * 1.5, sag(x + s * 1.5), 0, 1, 2, 2, {yaw})
  }
 }
 {
  const {box} = block('glacier_ice', {story: 'Old blue ice under a cap of fresh snow. It lines the rim of the camp.'})
  box('glacier', 0, 8, 0, 16, 16, 16)
 }
 {
  const {box} = block('trail_ice', {story: 'Ice polished by sled runners and wide feet. The wind leaves a little snow in the corners.'})
  box('polished', 0, 8, 0, 16, 16, 16)
 }
 {
  const {box} = block('glacier_fissure', {story: 'Light from below leaks through a crack in the glacier. The caravan steers by it at night.', light: 7})
  box('fissure', 0, 8, 0, 16, 16, 16)
 }
 {
  const {box} = block('camp_lantern', {story: 'An oil lantern with a snow cap. One burns at every tent until the last traveller is back.', light: 14, solid: {origin: [-5, 0, -5], size: [10, 15, 10]}})
  box('iron', 0, 1, 0, 10, 2, 10)
  box('lamp', 0, 6, 0, 6, 8, 6)
  for (const s of sides) for (const e of sides) box('iron', s * 3.5, 6, e * 3.5, 2, 8, 2)
  box('iron', 0, 11, 0, 10, 2, 10)
  box('snow', 0, 12.4, 0, 8, 1, 8)
  box('iron', 0, 13, 0, 5, 2, 5)
  for (const s of sides) box('brass', s * 2.5, 15, 0, 1, 3, 1)
  box('brass', 0, 16.8, 0, 6, 1, 1)
 }
 {
  const {box} = block('snow_bricks', {story: 'Wind-packed snow cut with a saw into even bricks. The crew stacks them into walls around the tents before the storm.'})
  box('brick', 0, 8, 0, 16, 16, 16)
 }
 {
  const {box} = block('sled_planks', {story: 'Planks from a broken sled, still dotted with runner nails. They make a dry floor inside the tent.'})
  box('sled', 0, 8, 0, 16, 16, 16)
 }
 {
  const {box, beam} = block('firewood_stack', {story: 'Split birch stacked on two old sled runners. Every log was carried up the glacier, so nobody burns one without asking.', solid: {origin: [-8, 0, -7], size: [16, 15, 14]}})
  for (const z of [-5, 5]) box('plank', 0, 1, z, 16, 2, 3)
  // Logs are cut to slightly different lengths and pushed in by hand, so the ends never line up.
  const reach = [[0, 14], [1, 12], [-1, 14], [0, 13], [1, 14], [-1, 12], [0, 14], [1, 13], [0, 12]]
  let n = 0
  for (const [y, xs] of [[4, [-6, -2, 2, 6]], [8, [-4, 0, 4]], [12, [-2, 2]]]) for (const x of xs) {
   const [z, d] = reach[n++]
   box('log', x, y, z, 4, 4, d, y === 12 && x > 0 ? {yaw: -6} : {})
  }
  box('snow', -1, 14.5, 0, 6, 1, 10)
  // A hatchet left bitten into the top log.
  box('steel', 3, 15.5, 3, 1, 4, 5, {roll: -18, pivot: [3, 14, 3]})
  beam('shaft', [3.4, 16, 3], [8, 21.5, 4], 1, 1)
 }
 {
  const {box, beam} = block('map_table', {story: 'A folding table with the route chart pinned flat. The orange dots mark every camp since the coast.', solid: {origin: [-8, 0, -8], size: [16, 15, 16]}})
  for (const s of sides) for (const e of sides) box('wood', s * 6.5, 6, e * 6.5, 2, 12, 2)
  for (const s of sides) box('plank', 0, 4, s * 6.5, 11, 2, 1)
  box('plank', 0, 13, 0, 16, 2, 16)
  box('map', -1, 14.5, .5, 12, 1, 11)
  box('chart', 6, 15, 1, 2, 2, 10, {yaw: 7})
  box('compass', -5, 15.5, -4, 3, 1, 3, {yaw: 18})
  // An ink pot and a quill to add the next camp.
  box('iron', 5.5, 15, -5.5, 2, 2, 2)
  beam('feather', [5.5, 15.5, -5.5], [7, 20, -3.5], 1, 1)
 }
 {
  const {box} = block('camp_stove', {story: 'A riveted iron stove that melts snow for tea. The firebox glows through the grate all night.', light: 12, solid: {origin: [-6, 0, -6], size: [12, 16, 12]}})
  for (const s of sides) for (const e of sides) box('iron', s * 4.5, 1, e * 4.5, 2, 2, 2)
  box('stove', 0, 7, 0, 12, 10, 12)
  box('grate', 0, 6, -6.5, 6, 4, 1)
  box('iron', 0, 12.5, 0, 13, 1, 13)
  box('pole', 3, 17, 3, 3, 8, 3)
  box('iron', 3, 21.5, 3, 5, 1, 5)
  box('pole', 3, 22.5, 3, 3, 1, 3)
  box('brass', 4.9, 16, 3, 1, 1, 1)
  box('pot', -2, 14.5, -2, 6, 3, 6)
 }
}
