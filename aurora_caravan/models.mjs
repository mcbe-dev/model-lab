import {product, sides} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {side} from '../_build/sides.mjs'
import {addKarts} from './karts.mjs'
import {founders, crew} from './creatures/index.mjs'

export const products = []
function creature(id, options) {
 const kit = product(products, id, {mob: true, yaw: .62, pitch: .24, ...options})
 kit.bone('root', 0, 0, 0, null)
 return kit
}

for (const {model} of Object.values({...founders, ...crew})) model(creature)

// Caravan machines in the Ember Rotor mold: a stove with one aurora porthole for
// a face, orange enamel and brass rivets, striped vanes and one part that spins.
function puffs(bone, box, name, x, y, z, paint = 'steam', sizes = [4, 3, 2]) {
 sizes.forEach((size, i) => {
  bone(name + '_' + i, x, y, z)
  box(paint, x, y, z, size, size, size)
 })
}
function ring(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(paint, x + radius * Math.sin(a), y + radius * Math.cos(a), z, w, h, d, {roll: -i * 45})
 }
}

{
 const {bone, box, lantern} = creature('beacon_copter', {
  story: 'A stove with a rotor on its lid flies ahead of the caravan with a signal lantern on its hook. When the snow closes in it swings the lantern in circles so the sleds can find the trail.',
  role: 'Creature', health: 20, collision: {width: 1.2, height: 2.4}, yaw: .62, pitch: .26, floats: true
 })
 bone('heart', 0, 24, 0, 'root')
 box('stove', 0, 24, 0, 15, 13, 14)
 box('porthole', 0, 24, -7.5, 13, 11, 2)
 box('livery', 0, 24, 7.5, 11, 9, 2)
 box('stove', 0, 16.5, 0, 10, 3, 10)
 box('brass', 0, 14.5, 0, 6, 1, 6)
 box('livery', 0, 31.5, 0, 12, 2, 12)
 box('snow', 0, 33, 0, 9, 1, 9)
 box('iron', 0, 34.5, 0, 3, 3, 3)
 for (const s of sides) {
  box('livery', s * 9, 24, 1, 4, 9, 9)
  box('brass', s * 11.5, 24, 1, 2, 5, 5)
  box('vane', s * 9, 29, 1, 3, 1, 7)
 }
 bone('rotor', 0, 36, 0)
 box('brass', 0, 36.5, 0, 7, 2, 7)
 box('livery', 0, 38, 0, 3, 2, 3)
 for (const s of sides) {
  box('livery', s * 7.5, 37, 0, 8, 1, 4)
  box('vane', s * 17.5, 37, 0, 12, 1, 4)
  box('livery', 0, 37, s * 7.5, 4, 1, 8)
  box('vane', 0, 37, s * 17.5, 4, 1, 12)
 }
 lantern('lantern', 0, 15.5, 0, 'heart', 5, 'aurora')
}

{
 const {bone, box} = creature('snow_blower', {
  story: 'A stove on four wheels with a striped auger across its nose. It chews through the drifts ahead of the sleds and throws the snow high over its shoulder.',
  role: 'Creature', health: 34, collision: {width: 1.2, height: 1.6}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 7, 2, 'root')
 box('stove', 0, 7, 3, 12, 4, 18)
 box('livery', 0, 14, 5, 12, 10, 13)
 box('porthole', 0, 14.5, -2, 10, 7, 2)
 box('snow', 0, 20, 5, 13, 2, 14)
 box('louvre', 0, 14, 11.5, 9, 7, 2)
 box('iron', -3.5, 23, 9, 3, 6, 3)
 box('brass', -3.5, 26, 9, 4, 2, 4)
 box('livery', 4, 21.5, -.5, 3, 7, 3)
 box('brass', 4, 25.5, -1.5, 4, 2, 5)
 for (const s of sides) box('livery', s * 8, 7, -11, 2, 10, 10)
 box('chevron', 0, 13, -12, 18, 2, 10)
 puffs(bone, box, 'steam', -3.5, 29, 9)
 puffs(bone, box, 'spray', 4, 25.5, -5, 'snow', [3, 2, 1])
 bone('auger', 0, 6, -11.5)
 box('steel', 0, 6, -11.5, 13, 4, 4)
 for (let i = 0; i < 4; i++) box('vane', 0, 6, -11.5, 12, 1, 9, {pitch: i * 45})
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 9]]) {
  bone('wheel_' + name + '_' + side(s), s * 7.5, 4.5, z)
  box('rim', s * 7.5, 4.5, z, 3, 9, 3)
  box('rim', s * 7.5, 4.5, z, 3, 3, 9)
  box('rim', s * 7.5, 4.5, z, 3, 6, 6, {pitch: 45})
  box('brass', s * 9.5, 4.5, z, 2, 3, 3)
 }
}

{
 const {bone, box} = creature('aero_sled', {
  story: 'A stove on two long skis with a propeller on its tail. It tows the mail across the frozen lakes and leaves a plume of steam and powder behind it.',
  role: 'Creature', health: 28, collision: {width: 1.2, height: 1.6}, yaw: .7, pitch: .24
 })
 bone('heart', 0, 6, 0, 'root')
 for (const s of sides) {
  box('steel', s * 5, 1, 1, 3, 2, 26)
  box('steel', s * 5, 2.6, -12.6, 3, 2, 4, {pitch: 35})
  for (const z of [-6, 7]) box('iron', s * 5, 4, z, 2, 4, 2)
 }
 box('livery', 0, 7, 1, 13, 3, 20)
 box('chevron', 0, 7, -9.5, 14, 3, 2)
 box('stove', 0, 13.5, -1, 11, 10, 11)
 box('porthole', 0, 13.5, -7, 9, 8, 2)
 box('snow', 0, 19.5, -1, 12, 2, 12)
 box('louvre', 0, 13.5, 4.5, 8, 6, 2)
 box('iron', 3, 22, 2, 2, 4, 2)
 box('brass', 3, 24, 2, 3, 1, 3)
 box('iron', 0, 12.75, 8.5, 2, 9, 2)
 ring(box, 'livery', 0, 17, 11.5, 8.5, 7, 2, 2)
 puffs(bone, box, 'steam', 3, 26.5, 2, 'steam', [3, 2, 1])
 bone('propeller', 0, 17, 11.5)
 box('brass', 0, 17, 11, 3, 3, 2)
 box('vane', 0, 17, 11.5, 14, 2, 1)
 box('vane', 0, 17, 11.5, 2, 14, 1)
}

{
 const {bone, box} = creature('snow_crawler', {
  story: 'A stove on two caterpillar tracks pushes a plough blade ahead of the caravan. It clears the camp every morning and packs the snow into neat banks.',
  role: 'Creature', health: 36, collision: {width: 1.3, height: 1.7}, yaw: .66, pitch: .22
 })
 bone('heart', 0, 5, 0, 'root')
 for (const s of sides) box('tread', s * 6, 3.5, 1, 4, 7, 20)
 box('stove', 0, 9, 1, 10, 4, 18)
 box('livery', 0, 15.5, 3, 11, 9, 12)
 box('porthole', 0, 15.5, -3.5, 9, 7, 2)
 box('snow', 0, 21, 3, 12, 2, 13)
 box('louvre', 0, 15.5, 9.5, 8, 6, 2)
 box('iron', -3, 24, 6, 3, 5, 3)
 box('brass', -3, 26.5, 6, 4, 2, 4)
 puffs(bone, box, 'steam', -3, 29.5, 6)
 for (const s of sides) [-5, 1, 7].forEach((z, i) => {
  bone('wheel_' + i + '_' + side(s), s * 8.5, 3.5, z)
  box('rim', s * 8.5, 3.5, z, 2, 5, 5)
  box('rim', s * 8.5, 3.5, z, 2, 5, 5, {pitch: 45})
  box('brass', s * 9.75, 3.5, z, 1, 2, 2)
 })
 bone('plough', 0, 9, -8)
 for (const s of sides) box('iron', s * 4, 8, -11, 2, 2, 7)
 box('chevron', 0, 6, -15.5, 18, 8, 2)
 box('brass', 0, 10.5, -15.5, 19, 1, 3)
 puffs(bone, box, 'spray', 0, 4, -18, 'snow', [3, 2, 1])
}

{
 const {bone, box} = creature('kettle_hopper', {
  story: 'A camp kettle that grew a spring and a snowshoe. It hops from tent to tent with hot water and whistles through its spout when the cocoa is ready.',
  role: 'Creature', health: 18, collision: {width: .9, height: 1.8}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 14, 0, 'root')
 box('stove', 0, 17, 0, 12, 10, 12)
 box('porthole', 0, 17.5, -6.5, 8, 7, 2)
 box('livery', 0, 12.5, 0, 13, 3, 13)
 box('livery', 0, 23, 0, 10, 2, 10)
 box('brass', 0, 25, 0, 3, 2, 3)
 for (const s of sides) box('brass', s * 6.5, 19, 2, 2, 6, 2)
 box('brass', 7.5, 16, 0, 4, 3, 3)
 box('iron', 10, 18.5, 0, 2, 3, 2)
 puffs(bone, box, 'steam', 10, 21.5, 0, 'steam', [3, 2, 1])
 bone('vane', 0, 26, 0)
 box('iron', 0, 26.5, 0, 1, 3, 1)
 box('vane', 0, 28, 0, 9, 1, 2)
 box('vane', 0, 28, 0, 2, 1, 9)
 bone('foot', 0, 11, 0)
 for (let i = 0; i < 5; i++) box(i % 2 ? 'iron' : 'brass', 0, 9.5 - i, 0, 6 - 2 * (i % 2), 1, 6 - 2 * (i % 2))
 box('steel', 0, 3.5, 0, 2, 3, 2)
 box('plank', 0, 1.5, 0, 8, 2, 12)
 box('webbing', 0, 2.5, 0, 6, 1, 3)
}

{
 const {bone, box} = creature('vane_lantern', {
  story: 'A lamp stove that drinks the aurora. Four wind cups spin on its roof and its window glows brighter the harder the sky shimmers.',
  role: 'Creature', health: 16, collision: {width: 1, height: 2.2}, yaw: .55, pitch: .24, floats: true
 })
 bone('heart', 0, 22, 0, 'root')
 box('stove', 0, 22, 0, 10, 11, 10)
 box('porthole', 0, 22, -5.5, 8, 9, 2)
 box('livery', 0, 16, 0, 12, 2, 12)
 box('stove', 0, 13.5, 0, 7, 3, 7)
 box('brass', 0, 11.5, 0, 3, 2, 3)
 box('livery', 0, 28.5, 0, 12, 2, 12)
 box('snow', 0, 30, 0, 9, 2, 9)
 for (const s of sides) box('brass', s * 5.5, 22, 1, 2, 9, 2)
 box('iron', 0, 32.5, 0, 2, 4, 2)
 puffs(bone, box, 'spark', 0, 10, 0, 'aurora', [3, 2, 1])
 bone('cups', 0, 34.5, 0)
 box('brass', 0, 34.5, 0, 3, 2, 3)
 for (const s of sides) {
  box('iron', s * 4.5, 34.5, 0, 6, 1, 1)
  box('iron', 0, 34.5, s * 4.5, 1, 1, 6)
  box('livery', s * 8.5, 34.5, -s * 1.5, 3, 3, 3)
  box('vane', s * 1.5, 34.5, s * 8.5, 3, 3, 3)
 }
}

addKarts(creature)
addBlocks(products)
