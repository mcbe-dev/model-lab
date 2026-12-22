import {product, sides} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {side} from '../_build/sides.mjs'
import {addKarts} from './karts.mjs'
import {creatures} from './creatures/index.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .62, pitch: .24, ...options})

for (const {model} of creatures) model(creature)

// Court machines in the Ember Rotor mold: a porcelain appliance that runs itself, with
// one moonlit window for a face, gilt frames over cobalt enamel, striped porcelain
// blades and one part that spins or pumps.
function hoop(box, paint, x, y, z, radius, w, h, d, plane = 'xy') {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  if (plane === 'xy') box(paint, x + radius * Math.sin(a), y + radius * Math.cos(a), z, w, h, d, {roll: -i * 45})
  else if (plane === 'xz') box(paint, x + radius * Math.sin(a), y, z + radius * Math.cos(a), w, h, d, {yaw: i * 45})
  else box(paint, x, y + radius * Math.cos(a), z + radius * Math.sin(a), w, h, d, {pitch: i * 45})
 }
}
function wheel(box, x, y, z) {
 hoop(box, 'glaze', x, y, z, 3.4, 2, 2, 3, 'yz')
 box('ivory', x, y, z, 1, 6, 1)
 box('ivory', x, y, z, 1, 1, 6)
 box('brass', x + Math.sign(x) * 1.5, y, z, 1, 3, 3)
}

{
 const {bone, box, tassel} = creature('censer_rotor', {
  story: 'An incense burner that learned to fly. It hovers over the night terrace on a striped rotor and drips moonlight wherever the air smells of rain.',
  role: 'Creature', health: 20, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 20, 0, null)
 box('marble', 0, 21, 0, 14, 10, 14)
 box('window', 0, 21, -7.5, 10, 9, 2)
 box('cloison', 0, 21, 7.5, 10, 8, 2)
 box('cuff', 0, 14.5, 0, 15, 5, 15)
 box('brass', 0, 27, 0, 12, 2, 12)
 box('glaze', 0, 29, 0, 8, 2, 8)
 box('brass', 0, 30.5, 0, 3, 1, 3)
 for (const [x, z] of [[-4.5, -4.5], [4.5, -4.5], [0, 5]]) box('brass', x, 10.5, z, 2, 3, 2)
 for (const s of sides) {
  bone('pod_' + side(s), s * 7.5, 21, 0)
  box('cloison', s * 10, 21, 0, 5, 9, 9)
  box('brass', s * 13.5, 21, 0, 2, 6, 6)
  box('lamp', s * 15, 21, 0, 1, 4, 4)
  box('ivory', s * 10, 26, 0, 3, 1, 7)
  tassel('tassel_' + side(s), s * 10, 16.5, 0, 'pod_' + side(s))
 }
 bone('rotor', 0, 32, 0)
 box('brass', 0, 32, 0, 9, 2, 9)
 box('glaze', 0, 34.5, 0, 5, 3, 5)
 box('pearl', 0, 37, 0, 2, 2, 2)
 for (const s of sides) {
  box('glaze', s * 8.5, 32.5, 0, 9, 1, 5)
  box('blade', s * 18.5, 32.5, 0, 11, 1, 5)
  box('glaze', 0, 32.5, s * 8.5, 5, 1, 9)
  box('blade', 0, 32.5, s * 18.5, 5, 1, 11)
 }
 for (let i = 0; i < 3; i++) {
  bone('drop_' + i, 0, 12, 0)
  box('lamp', 0, 12, 0, 3 - i, 3 - i, 3 - i)
 }
}

{
 const {bone, box} = creature('moon_gimbal', {
  story: 'A moon lamp hung inside two gilt rings. It drifts along the colonnade and the rings keep its light level however hard the wind blows.',
  role: 'Creature', health: 18, collision: {width: 1.4, height: 2.2}, yaw: .55, pitch: .24
 })
 bone('heart', 0, 24, 0, null)
 box('marble', 0, 24, 0, 10, 10, 10)
 box('window', 0, 24, -5.5, 8, 8, 2)
 box('cloison', 0, 24, 5.3, 8, 8, 1)
 box('brass', 0, 29.5, 0, 9, 1, 9)
 box('glaze', 0, 30.5, 0, 5, 1, 5)
 box('pearl', 0, 31.5, 0, 2, 1, 2)
 box('brass', 0, 18.5, 0, 6, 1, 6)
 box('glaze', 0, 17.5, 0, 3, 1, 3)
 for (const s of sides) box('brass', s * 11.5, 24, 0, 3, 2, 2)
 bone('ring_outer', 0, 24, 0)
 hoop(box, 'blade', 0, 24, 0, 13, 10, 2, 3)
 bone('ring_inner', 0, 24, 0)
 hoop(box, 'cloison', 0, 24, 0, 8.5, 7, 2, 2, 'xz')
}

{
 const {bone, box, lotus} = creature('paddle_sampan', {
  story: 'A pleasure boat that left the pool and kept going. It rides a cushion of mist across the terrace, its paddle wheel turning, a lotus on its roof.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.6}, yaw: .78, pitch: .26
 })
 bone('heart', 0, 8, 0, null)
 box('glaze', 0, 6, 0, 12, 3, 20)
 box('cuff', 0, 9.5, 0, 14, 5, 22)
 box('ivory', 0, 12.5, -10.5, 10, 1, 3)
 box('brass', 0, 13.5, 10, 12, 1, 2)
 box('marble', 0, 16, -2, 10, 8, 10)
 box('window', 0, 16, -7.5, 8, 7, 2)
 box('louver', 0, 16, 3.3, 7, 6, 1)
 box('step', 0, 21, -2, 14, 2, 14)
 box('glaze', 0, 22.5, -2, 8, 1, 8)
 lotus(0, 23, -2)
 for (const s of sides) {
  box('brass', s * 5, 13.5, -10, 1, 3, 1)
  box('lamp', s * 5, 16.5, -10, 2, 3, 2)
 }
 for (const s of sides) box('brass', s * 5, 10, 14.5, 1, 2, 9)
 bone('wheel', 0, 10, 18)
 box('brass', 0, 10, 18, 9, 2, 2)
 for (const s of sides) box('cloison', s * 4, 10, 18, 1, 6, 6)
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box('blade', 0, 10 + 4.5 * Math.cos(a), 18 + 4.5 * Math.sin(a), 7, 4, 1, {pitch: i * 45})
 }
 for (let i = 0; i < 3; i++) {
  bone('mist_' + i, 0, 5 - .4 * i, 2)
  box('mist', 0, 5 - .4 * i, 2, 5 - i, 1, 5 - i)
 }
}

{
 const {bone, box} = creature('teapot_buggy', {
  story: 'A cobalt teapot on four wheels. It brings tea to anyone sitting alone on the terrace and whistles steam from its spout when the pot is ready.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.5}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 8, 0, null)
 box('glaze', 0, 6.5, 1, 9, 2, 18)
 box('brass', 0, 8, 1, 11, 1, 15)
 box('marble', 0, 14, 1, 12, 10, 12)
 box('cuff', 0, 11.5, 1, 13, 5, 13)
 box('window', 0, 15.5, -5.5, 8, 6, 2)
 box('glaze', 0, 19.5, 1, 10, 1, 10)
 box('brass', 0, 20.5, 1, 6, 1, 6)
 box('pearl', 0, 21.5, 1, 2, 1, 2)
 box('cloison', 0, 15, 8, 2, 8, 2)
 box('brass', 0, 19, 7.5, 2, 2, 3)
 box('brass', 0, 11, 7.5, 2, 2, 3)
 bone('spout', 0, 11, -6)
 box('glaze', 0, 11, -7.5, 4, 3, 3)
 box('glaze', 0, 13, -9.5, 3, 3, 3, {pitch: 35})
 box('ivory', 0, 15, -11, 2, 2, 2)
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 7]]) {
  bone('wheel_' + name + '_' + side(s), s * 7.5, 4.5, z)
  wheel(box, s * 7.5, 4.5, z)
 }
}

{
 const {bone, box, lotus} = creature('bell_hopper', {
  story: 'A temple bell that grew a spring where its clapper used to be. It hops along the gallery and rings itself whenever someone forgets to.',
  role: 'Creature', health: 24, collision: {width: 1, height: 2.4}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 20, 0, null)
 box('cuff', 0, 15, 0, 14, 5, 14)
 box('marble', 0, 21.5, 0, 12, 8, 12)
 box('window', 0, 21.5, -6.5, 8, 6, 2)
 box('louver', 0, 21.5, 6.3, 6, 6, 1)
 box('marble', 0, 27, 0, 9, 3, 9)
 box('brass', 0, 29.5, 0, 5, 2, 5)
 lotus(0, 30.5, 0)
 for (const s of sides) box('brass', s * 6.5, 21.5, 0, 1, 4, 4)
 box('brass', 0, 12, 0, 8, 1, 8)
 bone('foot', 0, 12, 0)
 box('blade', 0, 8, 0, 4, 7, 4)
 box('pearl', 0, 3.5, 0, 4, 3, 4)
 box('cloison', 0, 1, 0, 8, 2, 8)
}

{
 const {bone, box, tassel} = creature('pagoda_strider', {
  story: 'A pagoda lantern that walks the court on two porcelain legs. The pinwheel on its roof spins faster the closer it gets to the moon pool.',
  role: 'Creature', health: 30, collision: {width: 1, height: 2.9}, yaw: .6, pitch: .2
 })
 bone('heart', 0, 24, 0, null)
 box('brass', 0, 22.5, 0, 10, 3, 9)
 box('marble', 0, 28.5, 0, 10, 9, 10)
 box('window', 0, 28.5, -5.5, 8, 7, 2)
 box('louver', 0, 28.5, 5.3, 7, 7, 1)
 box('step', 0, 34, 0, 16, 2, 16)
 box('marble', 0, 37, 0, 7, 4, 7)
 box('step', 0, 40, 0, 12, 2, 12)
 box('brass', 0, 42.5, 0, 2, 3, 2)
 for (const s of sides) tassel('tassel_' + side(s), s * 7, 33, -7)
 bone('vane', 0, 44, 0)
 box('glaze', 0, 44.5, 0, 3, 1, 3)
 box('pearl', 0, 46, 0, 2, 2, 2)
 for (const s of sides) {
  box('blade', s * 6, 44.5, 0, 9, 1, 3)
  box('blade', 0, 44.5, s * 6, 3, 1, 9)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 3.5, 21, 0)
  box('brass', s * 3.5, 17.5, 0, 3, 7, 3)
  box('glaze', s * 3.5, 14, 0, 4, 2, 4)
  bone('shin_' + side(s), s * 3.5, 13.5, 0, 'leg_' + side(s))
  box('marble', s * 3.5, 8, 0, 2, 10, 2)
  box('cloison', s * 3.5, 1.5, -1, 4, 3, 6)
  box('ivory', s * 3.5, 1, -4.5, 4, 2, 1)
 }
}

addKarts(creature)
addBlocks(products)
