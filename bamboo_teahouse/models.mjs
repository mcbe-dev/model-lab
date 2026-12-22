import {product, sides} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {addKarts} from './karts.mjs'
import {founders} from './founders/index.mjs'
import {guests} from './guests/index.mjs'
import {side} from '../_build/sides.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .5, pitch: .22, ...options})

// The living guests: one file per creature with its model, coats and motion.
for (const {id, build, motion, ...options} of [...founders, ...guests]) build(creature(id, options))

// Teahouse machines: kitchen stoves that run themselves in the mold of the foundry's flying stove.
// Each has one charcoal window for a face, cast iron with brass rivets and red lacquer, and one part that spins or pumps.
function ring(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(paint, x + radius * Math.sin(a), y + radius * Math.cos(a), z, w, h, d, {roll: -i * 45})
 }
}
function steam(bone, box, x, y, z, parent = 'heart', size = 4, flat = false) {
 for (let i = 0; i < 3; i++) {
  bone('steam_' + i, x, y, z, parent)
  box('steam', x, y, z, size - i, flat ? 1 : size - i, size - i)
 }
}

{
 const {bone, box} = creature('kettle_copter', {
  story: 'A cast-iron kettle that learned to fly from the bamboo dragonfly toys sold at the gate. It brings hot water to any table that waves, and its charcoal window glows brighter when the water is close to the boil.',
  role: 'Creature', health: 20, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 20, 0, null)
 box('arare', 0, 20, 0, 14, 12, 14)
 box('firebox', 0, 20, -8, 15, 13, 3)
 box('jadeplate', 0, 20, 7.8, 10, 8, 2)
 box('iron', 0, 26.5, 0, 11, 1, 11)
 box('arare', 0, 28, 0, 8, 2, 8)
 box('brassplate', 0, 30, 0, 4, 2, 4)
 box('rod', 0, 32.5, 0, 2, 3, 2)
 box('iron', 0, 13, 0, 10, 2, 10)
 box('enamel', 0, 11, 0, 6, 2, 6)
 for (const s of sides) {
  box('enamel', s * 9.5, 20, 2, 5, 8, 8)
  box('iron', s * 12.5, 20, 2, 1, 5, 5)
  box('ivory', s * 9.5, 24.5, 2, 3, 1, 6)
 }
 box('arare', 8.5, 22.5, -4.5, 3, 3, 3)
 box('iron', 10.5, 24.5, -4.5, 2, 3, 2, {roll: -30})
 bone('rotor', 0, 34, 0)
 box('brassplate', 0, 35, 0, 4, 2, 4)
 for (const s of sides) {
  box('enamel', s * 5.5, 35, 0, 7, 1, 4)
  box('vane', s * 16, 35, 0, 14, 1, 4, {pitch: s * 8})
 }
 steam(bone, box, 11.5, 27, -4.5)
}

{
 const {bone, box, drum} = creature('steamer_drone', {
  story: 'Two bamboo rotors and a charcoal stove between them. It flies steamer baskets from the kitchen to the far tables and lowers them on a cord so the buns never cool on the way.',
  role: 'Creature', health: 30, collision: {width: 1.4, height: 2.2}, yaw: .7, pitch: .24
 })
 bone('heart', 0, 23, 0, null)
 box('arare', 0, 23, 1, 13, 11, 24)
 box('firebox', 0, 23, -12, 14, 13, 3)
 box('enamel', 0, 29.5, 1, 11, 2, 20)
 box('jadeplate', 0, 17, 1, 14, 2, 20)
 box('grille', 0, 23, 13.5, 11, 9, 2)
 for (const s of sides) {
  box('enamel', s * 7, 23, 3, 1, 7, 12)
  box('brassplate', s * 7.4, 23, -7.5, 2, 5, 4)
 }
 box('rod', 0, 31.25, -7, 3, 3, 3)
 box('rod', 0, 33.25, 9, 3, 6, 3)
 for (const [name, y, z, reach] of [['rotor_front', 34, -7, 0], ['rotor_rear', 37.5, 9, 1]]) {
  bone(name, 0, y, z)
  box('iron', 0, y, z, 7, 2, 7)
  box('brassplate', 0, y + 2, z, 4, 2, 4)
  for (const s of sides) {
   box('enamel', s * (5.5 + reach), y + .5, z, 5 + 2 * reach, 1, 4)
   box('vane', s * (11 + 3.5 * reach), y + .5, z, 6 + 3 * reach, 1, 4)
  }
 }
 bone('winch', 0, 17.5, 1)
 for (const s of sides) box('rod', s * 3.5, 15, 1, 1, 5, 1)
 bone('cargo', 0, 12.5, 1)
 drum('steamer', 0, 9, 1, 12, 6)
 box('enamel', 0, 6.5, 1, 9, 1, 9)
 bone('lid', 0, 12, 1, 'cargo')
 drum('weave', 0, 12.5, 1, 11, 1)
 box('brassplate', 0, 13.5, 1, 3, 1, 3)
 steam(bone, box, 0, 16, 1, 'cargo')
}

{
 const {bone, box} = creature('roaster_cart', {
  story: 'A tea roaster on four wheels. It turns fresh leaves in its bamboo drum over a charcoal fire and leaves a smell of toasted oolong wherever it rolls.',
  role: 'Creature', health: 34, collision: {width: 1.1, height: 1.6}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 7, 2, null)
 box('iron', 0, 7, 3, 12, 4, 22)
 box('enamel', 0, 14, -3, 11, 10, 9)
 box('firebox', 0, 14, -8, 11, 9, 2)
 box('arare', 0, 19.5, -3, 12, 1, 10)
 box('jadeplate', 0, 7, -9.5, 8, 4, 3)
 box('iron', 3, 22, -2, 3, 4, 3)
 box('brassplate', 3, 24.5, -2, 4, 1, 4)
 for (const s of sides) box('iron', s * 7.5, 13, 9, 1, 8, 2)
 bone('drum', 0, 17, 9)
 for (let i = 0; i < 4; i++) box('roaster', 0, 17, 9, 14, 6, 14, {pitch: i * 45})
 box('iron', 0, 17, 9, 14, 2, 2)
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 9]]) {
  bone('wheel_' + name + '_' + side(s), s * 7.5, 4.5, z)
  box('iron', s * 7.5, 4.5, z, 3, 9, 3)
  box('iron', s * 7.5, 4.5, z, 3, 3, 9)
  box('iron', s * 7.5, 4.5, z, 3, 6, 6, {pitch: 45})
  box('brassplate', s * 9.2, 4.5, z, 1, 3, 3)
 }
}

{
 const {bone, box} = creature('fan_sampan', {
  story: 'A river sampan that left the water for the courtyard. The stove in its cabin heats a cushion of steam under the hull, and the bamboo fan at the stern pushes it between the tables.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.2}, yaw: .78, pitch: .26
 })
 bone('heart', 0, 8, 0, null)
 box('iron', 0, 5, 0, 13, 2, 19)
 box('plank', 0, 8, 0, 15, 4, 21)
 box('enamel', 0, 8, -11, 13, 4, 1)
 box('arare', 0, 14.5, -3, 10, 9, 9)
 box('firebox', 0, 14.5, -8, 10, 9, 2)
 box('rooftile', 0, 19.5, -3, 12, 1, 11)
 for (const s of sides) box('vane', s * 7.8, 8, 0, 1, 2, 19)
 box('rod', 0, 11, 7, 3, 2, 6)
 box('rod', 0, 13.5, 9.5, 3, 7, 2)
 ring(box, 'enamel', 0, 18, 12, 7, 6, 2, 3)
 bone('fan', 0, 18, 12)
 box('brassplate', 0, 18, 12, 3, 3, 2)
 box('vane', 0, 18, 12, 11, 2, 1)
 box('vane', 0, 18, 12, 2, 11, 1)
 bone('rudder', 0, 18, 14.5)
 box('enamel', 0, 18, 16, 1, 8, 3)
 box('iron', 0, 18, 14.5, 2, 2, 1)
 steam(bone, box, 0, 3, 2, 'heart', 4, true)
}

{
 const {bone, box} = creature('lantern_strider', {
  story: 'A lantern stove on two bamboo stilts. It walks the courtyard at dusk with a pinwheel turning on its roof, and late guests follow its glow down to the night market.',
  role: 'Creature', health: 30, collision: {width: 1, height: 2.8}, yaw: .6, pitch: .2
 })
 bone('heart', 0, 24, 0, null)
 box('iron', 0, 22, 0, 11, 3, 10)
 box('enamel', 0, 29, 0, 13, 11, 12)
 box('firebox', 0, 29, -6.5, 11, 10, 2)
 box('grille', 0, 29, 6.2, 7, 8, 1)
 for (const s of sides) box('jadeplate', s * 7, 29, 0, 1, 7, 7)
 box('rooftile', 0, 35.5, 0, 17, 2, 16)
 box('arare', 0, 37.5, 0, 9, 2, 9)
 box('brassplate', 0, 39.5, 0, 3, 2, 3)
 box('rod', 0, 44.5, 0, 1, 8, 1)
 box('iron', 8, 31, 4, 2, 2, 2)
 box('rod', 9.5, 33, 4, 2, 10, 2)
 bone('pinwheel', 0, 49, -1.5)
 box('brassplate', 0, 49, -1.5, 2, 2, 2)
 for (const s of sides) {
  box('vane', 0, 49 + s * 4.5, -1.5, 3, 7, 1)
  box('enamel', s * 4.5, 49, -1.5, 7, 3, 1)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 4.5, 21, 0)
  box('iron', s * 4.5, 16.5, 0, 4, 7, 4)
  box('enamel', s * 4.5, 13.5, 0, 5, 2, 5)
  bone('shin_' + side(s), s * 4.5, 13, 0, 'leg_' + side(s))
  box('rod', s * 4.5, 7.5, 0, 3, 11, 3)
  box('iron', s * 4.5, 1.5, -1, 5, 3, 7)
  box('brassplate', s * 4.5, 1, -5, 5, 2, 1)
 }
 steam(bone, box, 9.5, 39.5, 4)
}

{
 const {bone, box, drum} = creature('cooker_hopper', {
  story: 'A rice cooker that sits on its own little stove and gets about on one bamboo spring. The lid rattles and lets off a puff of steam every time it lands.',
  role: 'Creature', health: 24, collision: {width: 1, height: 1.9}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 21, 0, null)
 box('arare', 0, 20, 0, 13, 10, 12)
 box('firebox', 0, 20, -6.5, 11, 9, 2)
 for (const s of sides) box('brassplate', s * 7, 20, 0, 1, 6, 6)
 box('enamel', 0, 25.5, 0, 14, 1, 13)
 drum('enamel', 0, 29.5, 0, 12, 7)
 box('brassplate', 0, 29.5, -6.2, 4, 3, 1)
 box('iron', 0, 14.5, 0, 9, 1, 9)
 bone('lid', 0, 33, 0)
 drum('iron', 0, 34, 0, 13, 2)
 box('arare', 0, 35.5, 0, 6, 1, 6)
 box('brassplate', 0, 36.5, 0, 3, 1, 3)
 steam(bone, box, 2.5, 38, 2.5, 'lid')
 bone('foot', 0, 13.5, 0)
 box('rod', 0, 8.5, 0, 3, 9, 3)
 for (let k = 0; k < 3; k++) box('brassplate', 0, 6 + k * 3, 0, 6, 1, 6)
 box('enamel', 0, 2.5, 0, 6, 1, 6)
 box('iron', 0, 1, 0, 10, 2, 10)
}

addKarts(products)
addBlocks(products)
