import {product, sides} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {addKarts} from './karts.mjs'
import {side} from '../_build/sides.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .62, pitch: .22, ...options})

{
 const {bone, box, drum} = creature('furnace_titan', {
  story: 'The foundry built a furnace that could carry its own hammer. It still works the night shift and shakes the coal loose with every step.',
  role: 'Boss', health: 500, collision: {width: 3.6, height: 5}, yaw: .5, pitch: .2
 })
 bone('heart', 0, 28, 2, null)
 box('iron', 0, 27, 2, 26, 10, 12)
 box('guard', 0, 25, -8, 13, 8, 3)
 box('iron', 0, 41, 1, 36, 20, 26)
 box('iron', 0, 41, -13, 30, 18, 3)
 box('grate', 0, 40.5, -14.5, 22, 13, 2)
 box('guard', 0, 50.5, -12.5, 34, 4, 6)
 box('stripes', 0, 50.5, -16, 16, 4, 1)
 box('iron', 0, 58, 2, 42, 16, 24)
 box('iron', 0, 68, 6, 32, 6, 16)
 box('guard', 0, 58, 15, 30, 13, 3)
 box('grate', 0, 41, 14.5, 20, 11, 2)
 for (const s of sides) {
  box('ivory', s * 9, 29, -8.5, 5, 4, 4)
  box('plate', s * 15.5, 47.5, -13.5, 7, 7, 5)
  box('plate', s * 15.5, 33.5, -13, 6, 6, 4)
  for (const y of [46, 35]) box('iron', s * 10.8, y, -15.3, 4, 4, 2, {roll: 45})
  box('guard', s * 18.5, 41, 1, 3, 15, 18)
  box('guard', s * 16, 59, -11, 11, 13, 4)
 }

 for (const s of sides) {
  bone('stack_' + side(s), s * 14, 69, 8)
  drum('iron', s * 14, 70, 8, 16, 6, 3)
  box('vent', s * 14, 79, 8, 12, 12, 12)
  drum('iron', s * 14, 87, 8, 15, 5, 3)
  box('lava', s * 14, 91, 8, 9, 4, 9)
  for (let i = 0; i < 3; i++) {
   bone('smoke_' + side(s) + '_' + i, s * 14, 97, 8, 'stack_' + side(s))
   box('smoke', s * 14, 97, 8, 7 - i, 6 - i, 7 - i)
   box('smoke', s * 14 + 3, 99.5 - i / 2, 9, 4, 4, 4)
  }
 }

 bone('head', 0, 60, -9)
 box('iron', 0, 60, -10, 12, 11, 8)
 box('iron', 0, 61, -18.5, 20, 16, 14)
 box('red', 0, 70, -18.5, 22, 4, 16)
 box('red', 0, 73.5, -17.5, 16, 4, 12)
 box('stripes', 0, 70.5, -27, 16, 5, 2)
 box('red', 0, 66.5, -26.5, 18, 3, 4)
 box('muzzle', 0, 57.5, -28, 12, 8, 6)
 for (const s of sides) {
  box('eye', s * 6, 63, -25.7, 5, 4, 1)
  box('ivory', s * 11, 60, -23.5, 3, 8, 5)
  box('ivory', s * 11.5, 70, -22.5, 3, 5, 4)
 }
 bone('jaw', 0, 54, -16, 'head')
 box('slate', 0, 51.5, -26, 14, 4, 11)
 for (const s of sides) box('ivory', s * 7.9, 55, -29.5, 3, 9, 3)

 for (const s of sides) {
  bone('arm_' + side(s), s * 25, 62, 1)
  box('iron', s * 29, 60, 1, 14, 14, 16)
  box('guard', s * 32, 64, 1, 18, 14, 20, {roll: -s * 16})
  box('iron', s * 31, 47, 1, 13, 16, 13)
 }
 bone('forearm_left', 31, 41, 1, 'arm_left')
 box('iron', 32, 35, 0, 15, 13, 15)
 box('hazard', 33, 26, -1, 19, 13, 20)
 box('slate', 33, 13.5, -2, 17, 13, 17)
 for (let i = 0; i < 4; i++) box('ivory', 33 + (i - 1.5) * 4.3, 9.5, -11.5, 4, 6, 4)

 bone('forearm_right', -31, 41, 1, 'arm_right')
 box('iron', -31, 40.5, 0, 14, 12, 13)
 box('iron', -31, 39.5, -12, 13, 12, 18)
 box('hazard', -31, 39.5, -16, 18, 17, 10)
 box('iron', -31, 39.5, -24.5, 5, 5, 11)
 bone('hand_right', -31, 39.5, -30, 'forearm_right')
 box('slate', -31, 39.5, -30, 15, 13, 12)
 for (let i = 0; i < 4; i++) box('ivory', -30, 39.5 + (i - 1.5) * 3.3, -37, 11, 3, 4)
 const tilt = {roll: 8, pivot: [-31, 39.5, -31]}
 box('iron', -31, 43, -31, 5, 48, 5, tilt)
 box('plate', -31, 18, -31, 8, 6, 8, tilt)
 box('lava', -31, 24.5, -31, 6, 6, 6, tilt)
 box('lava', -31, 52, -31, 6, 6, 6, tilt)
 box('red', -31, 59, -31, 9, 7, 9, tilt)
 box('vent', -31, 71, -31, 16, 16, 16, tilt)
 for (const e of sides) {
  box('plate', -31, 71, -31 + e * 10, 19, 19, 4, tilt)
  box('slate', -31, 71, -31 + e * 15.5, 17, 17, 7, tilt)
 }

 for (const s of sides) {
  bone('leg_' + side(s), s * 13, 26, 2)
  box('iron', s * 14, 18, 2, 14, 16, 15)
  box('hazard', s * 14.5, 9, 1, 17, 8, 18)
  box('slate', s * 14.5, 3, -1, 15, 6, 18)
  for (let i = -1; i < 2; i++) box('ivory', s * 14.5 + i * 5, 2.5, -12, 4, 5, 6)
 }
}

{
 const {bone, box} = creature('bellows_bat', {
  story: 'It roosts under the hottest flue and fans the coals with two riveted wings. The night crew calls it the draft.',
  role: 'Creature', health: 24, collision: {width: 1.6, height: 2.2}, yaw: .5, pitch: .16
 })
 bone('heart', 0, 24, 2, null)
 box('iron', 0, 23, 4, 11, 11, 12)
 box('guard', 0, 29, 5, 6, 2, 9)
 box('grate', 0, 17, 4, 7, 2, 8)
 box('iron', 0, 22, 12, 5, 5, 6)
 box('ivory', 0, 21.5, 16, 3, 3, 4)

 bone('head', 0, 27, -2)
 box('iron', 0, 27, -8, 13, 12, 11)
 for (let i = 0; i < 4; i++) box('red', 0, 34.2 + i % 2 * .5, -12.6 + i * 3.3, 14, 3, 3)
 box('mask', 0, 23.5, -15.5, 11, 7, 5)
 for (const s of sides) {
  box('eye', s * 4.2, 29, -13.7, 4, 4, 1)
  box('plate', s * 7, 28, -6, 2, 6, 6)
  box('ivory', s * 3.5, 19, -15, 2, 3, 2)
 }

 for (const s of sides) {
  bone('foot_' + side(s), s * 3.2, 18.5, 7)
  box('iron', s * 3.2, 15.5, 7, 4, 6, 4)
  for (const e of sides) box('ivory', s * 3.2 + e * 1.3, 12, 5.5, 2, 3, 3)
 }

 const web = (s, x, top, bottom, z, stripe) => {
  const h = Math.max(3, Math.round(top - bottom))
  box('web:' + Math.round(s * x - 1.5) + ':' + Math.round(top) + ':' + stripe, s * x, top - h / 2, z, 3, h, 1)
 }
 for (const s of sides) {
  bone('wing_' + side(s), s * 6.5, 28, 4)
  for (let i = 0; i < 6; i++) {
   const x = 8.5 + 3 * i
   web(s, x, 28.5 + (x - 6.5) * .5, 13 + 5 * Math.sin(Math.PI * (i + .5) / 6), 4, 1)
  }
  box('red', s * 15.5, 33, 4, 20, 3, 3, {roll: s * 26})
  box('plate', s * 6.8, 28.5, 4, 4, 5, 5)
  box('iron', s * 25, 26, 4.2, 2, 20, 2)
  box('plate', s * 25, 37.5, 4, 5, 5, 5)
  box('ivory', s * 25, 14, 4.2, 3, 5, 3)

  bone('tip_' + side(s), s * 25, 37.5, 4, 'wing_' + side(s))
  for (let i = 0; i < 5; i++) {
   const x = 28 + 3 * i
   web(s, x, 37 - (x - 25) * .5, 15 + i * .6 + 5 * Math.sin(Math.PI * (i + .5) / 5), 5.6, i > 0 ? 1 : 0)
  }
  box('red', s * 34, 33.2, 5.4, 17, 3, 3, {roll: -s * 26})
  box('iron', s * 42.3, 23, 5.6, 2, 10, 2)
  box('plate', s * 42, 29, 5.4, 4, 4, 4)
  box('ivory', s * 42.3, 16.5, 5.6, 3, 5, 3)
 }
}

{
 const {bone, box} = creature('ember_rotor', {
  story: 'A flying stove inspects the chimneys. It hums when a flue is clear and drops sparks when one is blocked.',
  role: 'Creature', health: 20, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 20, 0, null)
 box('iron', 0, 20, 0, 15, 13, 14)
 box('window', 0, 20, -8, 16, 15, 3)
 box('guard', 0, 20, 7.8, 12, 10, 2)
 box('iron', 0, 12.5, 0, 10, 3, 10)
 box('plate', 0, 10.5, 0, 6, 2, 6)
 box('iron', 0, 27.5, 0, 10, 3, 10)
 box('lava', 0, 30, 0, 4, 3, 4)
 for (const s of sides) {
  bone('engine_' + side(s), s * 7.5, 20, 1)
  box('guard', s * 10, 20, 1, 6, 9, 10)
  box('iron', s * 13.8, 20, 1, 2, 6, 7)
  box('plate', s * 16, 20, 1, 3, 4, 5)
  box('ivory', s * 10, 25, 1, 3, 2, 6)
 }
 bone('rotor', 0, 33, 0)
 box('slate', 0, 32.5, 0, 9, 2, 9)
 box('guard', 0, 35.5, 0, 6, 3, 6)
 for (const s of sides) {
  box('red', s * 8.5, 33.9, 0, 11, 1, 5)
  box('blade', s * 20, 33.9, 0, 12, 1, 5)
  box('red', 0, 33.9, s * 8.5, 5, 1, 11)
  box('blade', 0, 33.9, s * 20, 5, 1, 12)
 }
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 8, 0)
  box('lava', 0, 8, 0, 4 - i, 4 - i, 4 - i)
 }
}

{
 const {bone, box} = creature('tongs_smith', {
  story: 'A thin automaton in a leather apron. It has held the same ingot since the first pour and checks the color every few minutes.',
  role: 'Creature', health: 40, collision: {width: 1.2, height: 4}, yaw: -.5, pitch: .18
 })
 bone('heart', 0, 29, 0, null)
 box('iron', 0, 29.5, 0, 10, 4, 6)
 box('iron', 0, 33, 0, 6, 5, 5)
 box('iron', 0, 39.5, 0, 12, 9, 7)
 box('red', 0, 38.5, -4, 8, 9, 1)
 box('guard', 0, 39, 5, 9, 10, 3)
 box('grate', 0, 38, 6.8, 5, 5, 1)
 box('iron', 0, 46, 0, 4, 4, 4)
 for (const s of sides) {
  box('red', s * 3, 43.8, -2.8, 2, 2, 4)
  box('ivory', s * 6.5, 43.8, 0, 5, 3, 9)
 }
 bone('apron', 0, 33.5, -4)
 box('apron', 0, 24.5, -4.6, 12, 18, 1)
 for (const s of sides) box('ivory', s * 5, 32.5, -4.4, 3, 3, 2)

 bone('head', 0, 47.5, 0)
 box('iron', 0, 54, 0, 13, 12, 12)
 box('mask', 0, 53.5, -7, 14, 12, 3)
 box('red', 0, 60.8, -1, 14, 2, 13)
 box('ivory', -4, 63.7, 3, 4, 4, 4)
 box('ivory', 3.5, 64.2, 3, 4, 5, 4)
 box('ivory', -4, 59, 7.5, 4, 5, 3)
 for (const s of sides) {
  box('ivory', s * 7.4, 54, 0, 2, 6, 6)
  box('plate', s * 8.6, 54, 0, 1, 3, 3)
 }

 for (const s of sides) {
  bone('arm_' + side(s), s * 8.6, 41.5, 0)
  box('iron', s * 9.4, 35, 0, 4, 15, 4)
 }
 bone('forearm_right', -9.4, 29.5, 0, 'arm_right')
 box('slate', -9.4, 28.5, 0, 5, 5, 5)
 box('plate', -9.4, 25.5, 0, 7, 2, 7)
 box('red', -9.4, 20.5, 0, 6, 9, 6)
 box('ivory', -9.4, 16, 0, 7, 2, 7)
 box('slate', -9.4, 12.5, 0, 4, 6, 5)
 bone('forearm_left', 9.4, 29.5, 0, 'arm_left')
 box('slate', 9.4, 29.5, -.5, 5, 5, 6)
 box('iron', 9.4, 29.5, -5, 3, 3, 6)
 box('plate', 9.4, 29.5, -6, 7, 7, 2)
 box('red', 9.4, 29.5, -10.5, 6, 6, 8)
 bone('tongs', 9.4, 29.5, -17, 'forearm_left')
 box('ivory', 9.4, 29.5, -17.3, 5, 5, 5)
 box('red', 9.4, 33, -17, 2, 13, 2)
 box('slate', 9.4, 40.5, -17, 5, 4, 3)
 for (const s of sides) {
  box('slate', 9.4 + s * 3.4, 44.5, -17, 2, 8, 3, {roll: -s * 42})
  box('slate', 9.4 + s * 6, 50.5, -17, 2, 8, 3)
  box('slate', 9.4 + s * 5.2, 55, -17, 2, 4, 3, {roll: s * 30})
 }
 box('gold', 9.4, 51, -17, 10, 4, 12)
 box('gold', 9.4, 53.5, -17, 8, 1, 10)

 for (const s of sides) {
  bone('leg_' + side(s), s * 3.6, 28, 0)
  box('iron', s * 3.6, 21.5, 0, 4, 13, 4)
  bone('shin_' + side(s), s * 3.6, 16, 0, 'leg_' + side(s))
  box('ivory', s * 3.6, 15.8, 0, 5, 4, 5)
  box('iron', s * 3.6, 11.5, 0, 4, 5, 4)
  box('plate', s * 3.6, 9, 0, 6, 2, 6)
  box('vent', s * 3.6, 6, 0, 5, 5, 5)
  box('slate', s * 3.6, 2, -1, 6, 4, 8)
  for (const e of sides) box('ivory', s * 3.6 + e * 1.7, 1.5, -6, 3, 3, 3)
 }
}

{
 const {bone, box} = creature('rivet_boar', {
  story: 'Scrap plates are its winter coat. The tusks never cool, so the smiths light their pipes on them.',
  role: 'Creature', health: 80, collision: {width: 1.9, height: 2.4}, yaw: .72, pitch: .24
 })
 bone('heart', 0, 20, 6, null)
 box('iron', 0, 21, 6, 20, 17, 32)
 box('iron', 0, 31, -1, 18, 6, 18)
 box('plate', 0, 34.5, -3, 21, 4, 15)
 for (let i = 0; i < 3; i++) box('red', 0, 30.2 - i * .9, 8 + i * 5, 21, 6, 4, {pitch: -12})
 for (const s of sides) {
  box('plate', s * 10.4, 29.5, -3, 3, 8, 13)
  box('plate', s * 10.6, 24.5, 13, 3, 8, 16)
  box('hazard', s * 10.4, 16.5, 12, 2, 8, 14)
  box('red', s * 10.2, 20, -3, 2, 11, 8)
  box('ivory', s * 5.5, 38.5, -5, 4, 7, 4, {pitch: -16})
  box('ivory', s * 5.5, 37.5, 1.5, 3, 5, 3, {pitch: -20})
  for (let i = 0; i < 3; i++) box('ivory', s * 5.5, 34.2 - i, 9 + i * 5, 3, 5, 3, {pitch: -26})
 }
 bone('tail', 0, 25, 21.5)
 box('iron', 0, 25, 24.5, 4, 4, 6)
 box('ivory', 0, 25, 28.5, 5, 5, 4)

 bone('head', 0, 23, -9.5)
 box('iron', 0, 24.5, -10, 11, 7, 7)
 box('iron', 0, 22, -18.5, 17, 16, 14)
 box('plate', 0, 30.5, -19.5, 18, 3, 11)
 box('red', 0, 31.5, -19.5, 8, 4, 13)
 box('iron', 0, 25, -26.5, 10, 4, 5)
 box('snout', 0, 19.5, -29, 12, 8, 9)
 for (const s of sides) {
  box('eye', s * 6.4, 25.5, -25.7, 4, 4, 1)
  box('plate', s * 8, 34.5, -15.5, 4, 7, 3, {roll: -s * 16})
  box('plate', s * 8.8, 22, -17.5, 2, 7, 7, {pitch: 45})
  box('tusk:0', s * 8.5, 16.5, -26, 5, 5, 7)
  box('tusk:1', s * 11, 18, -30.5, 5, 5, 5)
  box('tusk:2', s * 12, 23, -31.5, 4, 6, 4)
  box('tusk:3', s * 11.5, 28, -31, 3, 5, 3)
 }
 bone('jaw', 0, 15, -15, 'head')
 box('slate', 0, 13.5, -23.5, 10, 3, 14)

 for (const s of sides) for (const [name, z] of [['front', -2.5], ['rear', 17]]) {
  bone('leg_' + name + '_' + side(s), s * 7.5, 17, z)
  box('iron', s * 8, 12.5, z, 8, 11, 10)
  box('plate', s * 12.4, 12.5, z, 2, 7, 7, {pitch: 45})
  box('red', s * 8, 6, z, 7, 5, 8)
  box('slate', s * 8, 2.5, z, 8, 5, 9)
  for (const e of sides) box('ivory', s * 8 + e * 2.2, 1.5, z - 5.5, 4, 3, 4)
 }
}

{
 const {bone, box, ingot} = creature('ingot_armadillo', {
  story: 'It collects fresh ingots and keeps them warm on its back. Counting them is the only way to make it sit still.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.3}, yaw: .78, pitch: .28
 })
 bone('heart', 0, 9, 2, null)
 box('iron', 0, 9, 2, 12, 8, 23)
 const widths = [15, 16, 16, 15, 13], tops = [14.4, 15, 15, 14.2, 12.8]
 widths.forEach((w, i) => {
  const z = -6.2 + i * 4.4, y = tops[i]
  bone('band_' + i, 0, 9, z)
  box('steel', 0, y, z, w, 3, 4)
  for (const s of sides) {
   box('rib', s * (w / 2), y - 3.8, z, 2, 6, 4)
   box('lava', s * (w / 2 - .4), y - 8, z, 2, 3, 3)
  }
 })
 bone('hoard', 0, 16.5, -2)
 for (const [x, y, z, yaw] of [[0, 17.4, -6, 4], [0, 17.8, -.6, -5], [0, 17.5, 4.8, 3], [.5, 20.6, -3.2, -8]]) ingot(x, y, z, 13, 5, {yaw})

 bone('head', 0, 9.5, -9.5)
 box('iron', 0, 9.5, -14.5, 10, 8, 10)
 box('muzzle', 0, 7.5, -21, 6, 4, 5)
 box('steel', 0, 14, -14, 7, 2, 7)
 for (const s of sides) {
  box('eye', s * 3.3, 11, -19.7, 3, 3, 1)
  box('ivory', s * 4.8, 15.5, -11.8, 3, 7, 2, {roll: -s * 16})
 }
 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 6.5, z)
  box('red', s * 4, 4.5, z, 4, 5, 5)
  box('iron', s * 4, 1.5, z, 4, 3, 4)
  for (const e of sides) box('ivory', s * 4 + e * 1.1, 1, z - 3, 2, 2, 3)
 }
 bone('tail_0', 0, 9, 13.5)
 box('iron', 0, 8.8, 14, 4, 4, 5)
 box('steel', 0, 8.8, 16.8, 7, 6, 5)
 bone('tail_1', 0, 8.4, 18.5, 'tail_0')
 box('steel', 0, 8.2, 20.5, 5, 4, 5)
 box('ivory', 0, 7.9, 24.5, 3, 3, 4)
}

{
 const {bone, box} = creature('coal_chick', {
  story: 'It hatched in the coal bin and the red comb came in by morning. Every spark on the floor is worth a peck.',
  role: 'Juvenile', health: 6, collision: {width: .7, height: 1.2}, yaw: .5, pitch: .2
 })
 bone('heart', 0, 8, 0, null)
 box('bib', 0, 8, .5, 11, 9, 10)
 box('iron', 0, 10.5, 6.5, 7, 4, 3)
 box('iron', 0, 12, 8.5, 5, 3, 3)
 bone('head', 0, 12.5, 0)
 box('iron', 0, 17.8, 0, 13, 10, 12)
 box('red', 0, 24, -1, 4, 3, 9)
 box('red', 0, 26.5, .5, 4, 3, 5)
 box('red', 0, 28.5, 1.5, 3, 2, 3)
 for (const s of sides) box('eye', s * 4, 19, -6.2, 3, 4, 1)
 box('bill', 0, 17, -8.2, 4, 2, 5)
 bone('bill', 0, 15.5, -5.5, 'head')
 box('bill', 0, 15.2, -7.4, 3, 1, 4)
 for (const s of sides) {
  bone('wing_' + side(s), s * 5.8, 11.5, 0)
  box('red', s * 7.2, 8.8, .5, 3, 6, 8)
  box('red', s * 7.2, 5.4, 2, 2, 2, 5)
  bone('leg_' + side(s), s * 2.8, 4.5, .5)
  box('bill', s * 2.8, 2.6, .5, 2, 4, 2)
  for (const e of [-1, 0, 1]) box('bill', s * 2.8 + e * 1.6, .5, -1.2 - (e ? 0 : 1), 1, 1, 4)
 }
}

{
 const {bone, box} = creature('slag_snail', {
  story: 'A bead of slag crawled under a discarded boiler lid and stayed. It leaves a warm trail that the chick follows.',
  role: 'Creature', health: 18, collision: {width: 1.2, height: 1.4}, yaw: .7, pitch: .26
 })
 bone('heart', 0, 2, 2, null)
 box('slag', 0, 4.5, 2, 13, 5, 25)
 bone('skirt_front', 0, 1, -8)
 box('lava', 0, 1, -7, 17, 2, 17)
 box('lava', -3, 1, -16.5, 8, 2, 3)
 bone('skirt_rear', 0, 1, 8)
 box('lava', 0, 1, 8, 18, 2, 13)
 box('lava', 3, 1, 17, 11, 2, 6)
 bone('tail', 0, 4, 13)
 box('slag', 0, 5.5, 16, 10, 5, 5)
 box('slag', 0, 4.2, 20, 7, 3, 4)

 bone('head', 0, 7, -9)
 box('slag', 0, 10, -12, 13, 13, 8)
 for (const s of sides) box('eye', s * 3.6, 10.5, -16.2, 3, 5, 1)
 for (const s of sides) {
  bone('stalk_' + side(s), s * 3.6, 16, -11.5, 'head')
  box('lava', s * 3.6, 19, -11.5, 2, 6, 2)
  box('lamp', s * 3.6, 24, -11.5, 5, 5, 5)
 }
 bone('shell', 0, 7, 4)
 box('iron', 0, 12.5, 4, 14, 12, 15)
 box('red', 0, 19.5, 4, 12, 3, 13)
 box('plate', 0, 21.8, 4, 7, 2, 7)
 box('guard', 0, 13, -4.2, 12, 11, 2)
 box('guard', 0, 12.5, 12.2, 12, 11, 2)
 for (const s of sides) {
  box('stripes', s * 7.3, 11.5, 4, 2, 7, 11)
  box('red', s * 6.4, 17.5, 4, 3, 3, 14)
 }
}

{
 const {bone, box, drum} = creature('crucible_crab', {
  story: 'It found a cracked crucible by the pouring floor and wore it home. The metal inside never sets, and it tips a little out whenever the molds run dry.',
  role: 'Creature', health: 28, collision: {width: 1.4, height: 1.3}, yaw: .66, pitch: .3
 })
 bone('heart', 0, 7, 2, null)
 box('iron', 0, 7.5, 2, 18, 7, 14)
 box('guard', 0, 6.5, -5.5, 14, 5, 2)
 box('slate', 0, 3.5, 2, 12, 2, 10)
 for (const s of sides) {
  box('red', s * 8.5, 10.5, 2, 3, 2, 12)
  box('steel', s * 7.5, 12, -4, 2, 3, 2)
  box('eye', s * 7.5, 14.5, -4.5, 3, 3, 2)
 }
 bone('crucible', 0, 11, -3)
 drum('slate', 0, 15, 3, 12, 8, 2)
 drum('red', 0, 13, 3, 14, 2, 2)
 box('lava', 0, 18.5, 3, 8, 2, 8)
 box('steel', 0, 17.5, -4.5, 4, 2, 3)
 box('lava', 0, 18.5, -5, 2, 1, 2)
 for (const s of sides) box('plate', s * 7, 16, 3, 2, 4, 4)

 for (const s of sides) {
  bone('claw_' + side(s), s * 7, 7, -5)
  box('iron', s * 9, 7, -8, 4, 4, 7)
  bone('pincer_' + side(s), s * 10, 7.5, -11.5, 'claw_' + side(s))
  box('guard', s * 10.5, 8, -14.5, 7, 6, 7)
  box('ivory', s * 10.5, 10, -20, 5, 3, 5)
  bone('nip_' + side(s), s * 10.5, 6, -17.5, 'pincer_' + side(s))
  box('ivory', s * 10.5, 5.5, -20.5, 4, 2, 5)
 }

 for (const s of sides) [-1.5, 2.5, 6.5].forEach((z, i) => {
  bone('leg_' + i + '_' + side(s), s * 9, 6.5, z)
  box('red', s * 12, 6.5, z, 6, 2, 2)
  box('slate', s * 15.5, 3.5, z, 2, 7, 2)
  box('ivory', s * 15.5, .5, z - .5, 3, 1, 2)
 })
}

{
 const {bone, box} = creature('hammer_heron', {
  story: 'A wading bird that stands in the quench trough and strikes with a beak shaped like a set hammer. The face stays red from the last blow.',
  role: 'Creature', health: 22, collision: {width: .9, height: 2.6}, yaw: .72, pitch: .16
 })
 bone('heart', 0, 22, 3, null)
 box('iron', 0, 25, 3, 10, 9, 15)
 box('red', 0, 23, -4.5, 8, 5, 2)
 box('steel', 0, 26.5, 13, 6, 3, 6, {pitch: 18})
 box('ivory', 0, 25, 16, 4, 2, 4, {pitch: 24})
 for (const s of sides) {
  box('red', s * 5.5, 26, 4, 2, 7, 13)
  box('stripes', s * 5.8, 23, 11, 2, 3, 6)
  box('red', s * 2.5, 18.5, 4, 3, 5, 4)
 }

 bone('neck', 0, 28, -4)
 box('iron', 0, 32, -5, 4, 9, 4)
 box('red', 0, 30, -5, 5, 3, 5)
 bone('head', 0, 36, -5, 'neck')
 box('iron', 0, 38.5, -5.5, 6, 6, 7)
 box('red', 0, 42, -4, 4, 2, 6)
 box('ivory', 0, 42.5, 1, 2, 3, 6, {pitch: 20})
 for (const s of sides) box('eye', s * 1.8, 39.5, -9.3, 2, 2, 1)
 bone('beak', 0, 37.5, -9, 'head')
 box('steel', 0, 37.5, -13.5, 2, 2, 9)
 box('slate', 0, 37.5, -19.5, 4, 5, 4)
 box('plate', 0, 37.5, -19.5, 5, 2, 5)
 box('lava', 0, 34.5, -19.5, 3, 1, 3)

 for (const s of sides) {
  bone('leg_' + side(s), s * 2.5, 21, 4)
  box('steel', s * 2.5, 14.5, 4, 2, 9, 2)
  bone('shin_' + side(s), s * 2.5, 10, 4, 'leg_' + side(s))
  box('ivory', s * 2.5, 10, 4, 3, 3, 3)
  box('steel', s * 2.5, 5.5, 4, 2, 8, 2)
  bone('foot_' + side(s), s * 2.5, 1.5, 4, 'shin_' + side(s))
  box('slate', s * 2.5, 1, 3, 3, 2, 5)
  box('ivory', s * 2.5, .5, -.5, 4, 1, 3)
 }
}

{
 const {bone, box} = creature('cinder_hound', {
  story: 'A night watch hound with a firebox in its chest and enamel ears that hang to its jaw. It walks the furnace line and shakes the soot off its coat at every corner.',
  role: 'Creature', health: 30, collision: {width: .9, height: 1.4}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 13, 2, null)
 box('iron', 0, 13.5, 3, 9, 8, 17)
 box('grate', 0, 13, -6, 7, 6, 2)
 box('guard', 0, 18, 4, 10, 2, 12)
 box('plate', 0, 16.5, -4.5, 10, 4, 3)
 box('slate', 0, 9.5, 3, 7, 1, 13)
 bone('tail_0', 0, 16, 11.5)
 box('iron', 0, 17.5, 13.5, 3, 3, 5, {pitch: 30})
 bone('tail_1', 0, 19, 15.5, 'tail_0')
 box('red', 0, 20.5, 17, 3, 3, 4, {pitch: 45})
 box('lamp', 0, 22.5, 18.5, 3, 3, 3, {pitch: 45})

 bone('head', 0, 18, -6)
 box('iron', 0, 21, -9.5, 9, 8, 8)
 box('muzzle', 0, 18, -15.5, 5, 4, 5)
 box('slate', 0, 19.5, -18.2, 3, 2, 1)
 box('red', 0, 25.5, -9.5, 7, 1, 6)
 for (const s of sides) box('eye', s * 2.4, 22, -13.7, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 24, -9.5, 'head')
  box('red', s * 5.5, 20.5, -9.5, 2, 8, 5, {roll: s * 8, pivot: [s * 4.5, 24, -9.5]})
  box('ivory', s * 5.9, 16, -9.5, 2, 2, 4, {roll: s * 8, pivot: [s * 4.5, 24, -9.5]})
 }
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 11, z)
  box('iron', s * 3, 6, z, 3, 8, 3)
  box('red', s * 3, 8.5, z, 4, 3, 4)
  box('slate', s * 3, 1, z - .5, 3, 2, 4)
 }
}

{
 const {bone, box} = creature('spark_pup', {
  story: 'The hound\'s pup still trips over its ears. It chases the sparks that bounce off the anvil and pounces on the ones that land.',
  role: 'Juvenile', health: 10, collision: {width: .6, height: .9}, yaw: .55, pitch: .2
 })
 bone('heart', 0, 7, 1, null)
 box('iron', 0, 7.5, 2, 7, 6, 10)
 box('grate', 0, 7, -3.2, 5, 4, 1)
 box('guard', 0, 11, 2.5, 6, 1, 7)
 bone('tail', 0, 9.5, 6.5)
 box('red', 0, 11, 8, 2, 2, 3, {pitch: 40})
 box('lamp', 0, 12.5, 9, 2, 2, 2, {pitch: 40})

 bone('head', 0, 10, -2)
 box('iron', 0, 13.5, -4, 9, 8, 8)
 box('muzzle', 0, 11, -9, 5, 3, 3)
 box('slate', 0, 12, -10.6, 2, 1, 1)
 for (const s of sides) box('eye', s * 2.4, 14, -8.2, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 16.5, -4, 'head')
  box('red', s * 5.5, 13, -4, 2, 7, 4, {roll: s * 12, pivot: [s * 4.5, 16.5, -4]})
 }
 for (const s of sides) for (const [name, z] of [['front', -1], ['rear', 5]]) {
  bone('leg_' + name + '_' + side(s), s * 2.2, 5.5, z)
  box('iron', s * 2.2, 3, z, 2, 4, 2)
  box('slate', s * 2.2, .5, z - .5, 3, 1, 3)
 }
}

{
 const {bone, box} = creature('ladle_pelican', {
  story: 'Its bill is a casting ladle and the pouch below it never cools. It waddles to the molds at the end of every pour and tips in what is left.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.7}, yaw: .7, pitch: .18
 })
 bone('heart', 0, 11, 2, null)
 box('iron', 0, 13.5, 3, 9, 9, 13)
 box('ivory', 0, 14, -3.8, 7, 5, 1)
 box('ivory', 0, 10.5, -3.8, 5, 2, 1)
 box('steel', 0, 15, 11, 7, 4, 5, {pitch: 15})
 for (const s of sides) {
  bone('wing_' + side(s), s * 4.5, 17, -1)
  box('red', s * 5.2, 14, 4, 2, 7, 11)
  box('stripes', s * 5.4, 13, 10.5, 2, 4, 4)
 }
 bone('neck', 0, 17, -2)
 box('iron', 0, 20.5, -3.5, 4, 8, 4)
 bone('head', 0, 24, -4, 'neck')
 box('iron', 0, 26, -5, 6, 6, 7)
 box('red', 0, 29.5, -4, 4, 1, 5)
 for (const s of sides) box('eye', s * 2, 27.5, -8.7, 2, 2, 1)
 box('steel', 0, 25, -13.5, 3, 2, 10)
 box('ivory', 0, 24.5, -19, 3, 3, 2)
 bone('pouch', 0, 24, -8, 'head')
 box('steel', 0, 22, -13, 5, 3, 9)
 box('lava', 0, 23.6, -13, 3, 1, 7)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2.5, 9, 3)
  box('bill', s * 2.5, 7.5, 3, 2, 5, 2)
  bone('shin_' + side(s), s * 2.5, 5.5, 3, 'leg_' + side(s))
  box('bill', s * 2.5, 3.5, 3, 2, 5, 2)
  bone('foot_' + side(s), s * 2.5, 1, 3, 'shin_' + side(s))
  box('bill', s * 2.5, .5, 2, 3, 1, 3)
  for (const t of [-1.5, 0, 1.5]) box('bill', s * 2.5 + t, .5, -.5 - (t ? 0 : .5), 1, 1, 2 + (t ? 0 : 1))
 }
}

{
 const {bone, box} = creature('bolt_beetle', {
  story: 'A rhinoceros beetle that grew a hex bolt for a horn. It shoves stray ingots back into line and airs its glowing wing cases when the shop gets too hot.',
  role: 'Creature', health: 26, collision: {width: 1.1, height: 1.2}, yaw: .7, pitch: .3
 })
 bone('heart', 0, 6, 2, null)
 box('iron', 0, 6.5, 5, 12, 6, 16)
 box('lava', 0, 9.6, 5, 8, 1, 13)
 box('slate', 0, 3, 5, 9, 1, 13)
 for (const s of sides) {
  bone('case_' + side(s), s * .5, 12, -2.5)
  box('guard', s * 3.5, 10.5, 5, 6, 3, 16)
  box('red', s * 6.8, 9, 5, 1, 4, 14)
 }
 bone('head', 0, 7, -3)
 box('iron', 0, 7, -6.5, 10, 6, 7)
 box('red', 0, 10.5, -6.5, 11, 2, 8)
 box('slate', 0, 5.5, -10.5, 6, 3, 2)
 for (const s of sides) box('eye', s * 3.6, 8, -10.2, 2, 2, 1)
 bone('horn', 0, 11, -8, 'head')
 const lean = {pitch: -18, pivot: [0, 11, -8]}
 box('steel', 0, 15, -8.5, 3, 9, 3, lean)
 box('plate', 0, 20, -8.5, 7, 3, 7, lean)
 box('steel', 0, 20, -8.5, 5, 3, 5, {...lean, yaw: 45})
 for (const s of sides) [-4, 1.5, 7].forEach((z, i) => {
  bone('leg_' + i + '_' + side(s), s * 5, 5, z)
  box('red', s * 7.5, 5, z, 5, 2, 2)
  box('slate', s * 10.5, 2.5, z, 2, 5, 2)
  box('ivory', s * 10.5, .5, z - .5, 3, 1, 2)
 })
}

{
 const {bone, box} = creature('tipper_cart', {
  story: 'A coal tub that ran off its rails and kept going. It rolls to the furnace on its own, tips its load into the hearth and rolls back for more.',
  role: 'Creature', health: 34, collision: {width: 1, height: 1.2}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 6, 2, null)
 box('iron', 0, 6.5, 2, 12, 3, 18)
 box('steel', 0, 6.5, -8, 2, 2, 3)
 box('lamp', 0, 6.5, -10, 3, 3, 1)
 bone('bucket', 0, 8, 10)
 box('guard', 0, 13, 2, 14, 9, 16)
 box('coal', 0, 17.6, 2, 12, 1, 14)
 box('hazard', 0, 13, -6.4, 12, 7, 1)
 box('steel', 0, 17.8, -6.4, 16, 2, 2)
 box('steel', 0, 17.8, 10.4, 16, 2, 2)
 for (const s of sides) {
  box('eye', s * 3.2, 14.5, -7.3, 3, 3, 1)
  box('plate', s * 7.4, 13, 2, 1, 7, 12)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 8]]) {
  bone('wheel_' + name + '_' + side(s), s * 7, 4.3, z)
  box('slate', s * 7, 4.3, z, 2, 8, 3)
  box('slate', s * 7, 4.3, z, 2, 3, 8)
  box('slate', s * 7, 4.3, z, 2, 6, 6)
  box('steel', s * 8.2, 4.3, z, 1, 3, 3)
 }
}

{
 const {bone, box} = creature('sprue_salamander', {
  story: 'It sleeps in the sprue channels after a pour and wakes when the metal sets. The bands on its back glow brighter the longer it basks.',
  role: 'Creature', health: 16, collision: {width: .8, height: .6}, yaw: .75, pitch: .32
 })
 bone('heart', 0, 4, 2, null)
 box('iron', 0, 4.5, 2, 8, 5, 14)
 box('slate', 0, 2, 2, 6, 1, 12)
 for (let i = 0; i < 4; i++) box('lava', 0, 7.2, -3.5 + i * 3.6, 6, 1, 2)
 for (const s of sides) box('red', s * 4.2, 5, 2, 1, 3, 12)
 bone('head', 0, 5, -5)
 box('iron', 0, 5.5, -8.5, 7, 4, 7)
 box('red', 0, 7.8, -8.5, 5, 1, 5)
 box('slate', 0, 4.5, -13, 5, 3, 2)
 for (const s of sides) box('eye', s * 2.6, 6.5, -12.2, 2, 2, 1)
 bone('tongue', 0, 4, -11, 'head')
 box('lava', 0, 4, -12, 1, 1, 4)
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 4, z)
  box('iron', s * 5.5, 4, z, 4, 2, 3)
  box('red', s * 7, 2, z, 2, 4, 2)
  box('slate', s * 7.5, .5, z - 1, 3, 1, 4)
 }
 bone('tail_0', 0, 4.5, 8.5)
 box('iron', 0, 4.5, 11, 6, 4, 6)
 box('lava', 0, 6.8, 11, 4, 1, 2)
 bone('tail_1', 0, 4.3, 13.5, 'tail_0')
 box('iron', 0, 4.2, 16, 4, 3, 6)
 box('lava', 0, 6, 16, 2, 1, 2)
 bone('tail_2', 0, 4, 18.5, 'tail_1')
 box('red', 0, 3.8, 21, 2, 2, 6)
 box('lamp', 0, 3.8, 24.5, 2, 2, 2)
}

{
 const {bone, box} = creature('ember_moth', {
  story: 'It found the foundry by its glow and never left. The eye spots on its wings are hot enough to read by, and every beat shakes loose a few sparks.',
  role: 'Creature', health: 12, collision: {width: 1, height: 1.8}, yaw: .5, pitch: .5
 })
 bone('heart', 0, 22, 2, null)
 box('ash', 0, 22, -.5, 5, 5, 6)
 box('stripes', 0, 21, 6.5, 4, 4, 8)
 box('lamp', 0, 21, 11.5, 2, 2, 2)
 for (const s of sides) for (const z of [-2, 1]) box('iron', s * 2, 18.5, z, 1, 3, 1)
 bone('head', 0, 22, -3)
 box('iron', 0, 22.5, -5, 4, 4, 4)
 for (const s of sides) box('eye', s * 1.5, 23, -7.2, 2, 3, 1)
 for (const s of sides) {
  bone('antenna_' + side(s), s * 1, 24.5, -5.5, 'head')
  box('ash', s * 2.2, 27.5, -7, 2, 6, 1, {roll: -s * 22, pivot: [s * 1, 24.5, -5.5]})
 }
 for (const s of sides) {
  bone('forewing_' + side(s), s * 2.5, 23.5, -1)
  box('moth', s * 10, 23.5, -1, 14, 1, 10)
  box('moth', s * 18, 23.5, -4, 4, 1, 6)
  bone('hindwing_' + side(s), s * 2.5, 22.5, 4)
  box('moth', s * 8, 22.5, 7, 10, 1, 8)
 }
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 18, 0)
  box('lava', 0, 18, 0, 2, 2, 2)
 }
}

{
 const {bone, box} = creature('flywheel_tortoise', {
  story: 'An old tortoise that dozed under the line shaft until a flywheel settled on its shell. It keeps the wheel turning for the night shift and pulls its head in when the belts squeal.',
  role: 'Creature', health: 70, collision: {width: 1.2, height: 1.9}, yaw: .72, pitch: .2
 })
 bone('heart', 0, 6, 2, null)
 box('slate', 0, 4, 2, 14, 2, 18)
 box('iron', 0, 7.5, 2, 16, 5, 20)
 box('guard', 0, 11, 2, 14, 2, 16)
 box('red', 0, 12.5, 2, 10, 1, 12)
 for (const s of sides) {
  box('rib', s * 8.4, 7.5, 2, 1, 3, 18)
  box('iron', s * 2.5, 17.5, 2, 2, 11, 3)
  box('plate', s * 2.5, 22, 2, 2, 4, 6)
 }
 box('steel', 0, 22, 2, 7, 2, 2)
 bone('wheel', 0, 22, 2)
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box('steel', 0, 22 + 7.5 * Math.cos(a), 2 + 7.5 * Math.sin(a), 2, 2, 8, {pitch: i * 45})
 }
 box('red', 0, 22, 2, 1, 13, 2)
 box('red', 0, 22, 2, 1, 2, 13)
 box('lamp', 0, 22, 2, 3, 3, 3)
 bone('head', 0, 7, -8)
 box('iron', 0, 7, -9, 4, 4, 8)
 box('iron', 0, 8, -15, 6, 5, 6)
 box('red', 0, 10.8, -15, 4, 1, 4)
 box('slate', 0, 6.5, -18.4, 4, 2, 1)
 for (const s of sides) box('eye', s * 1.8, 9, -18.2, 2, 2, 1)
 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 6, 5, z)
  box('slate', s * 6.5, 3, z, 4, 5, 4)
  box('ivory', s * 6.5, .5, z - 2, 3, 1, 2)
 }
 bone('tail', 0, 5, 12)
 box('iron', 0, 5, 13.5, 2, 2, 3)
}

{
 const {bone, box} = creature('mold_toad', {
  story: 'A broad toad that sat in an ingot mold until it fit. The mold still rides on its back, and its throat glows when it calls across the casting floor.',
  role: 'Creature', health: 18, collision: {width: .9, height: .9}, yaw: .62, pitch: .28
 })
 bone('heart', 0, 6, 2, null)
 box('iron', 0, 6.5, 2, 12, 7, 12)
 box('slate', 0, 10.5, 3, 10, 2, 8)
 box('pour', 0, 11.6, 3, 6, 1, 4)
 bone('head', 0, 8, -4)
 box('iron', 0, 9, -7.5, 13, 5, 7)
 for (const s of sides) {
  box('red', s * 4, 12.5, -7, 4, 3, 4)
  box('eye', s * 4, 12.5, -9.2, 3, 2, 1)
 }
 bone('jaw', 0, 6.5, -4.5, 'head')
 box('slate', 0, 6, -8, 12, 2, 7)
 bone('throat', 0, 5, -6, 'head')
 box('lava', 0, 4.5, -8, 6, 2, 4)
 for (const s of sides) {
  bone('leg_front_' + side(s), s * 5, 5, -2)
  box('iron', s * 6, 3, -3, 3, 5, 3)
  box('slate', s * 6.5, .5, -4.5, 4, 1, 4)
  bone('leg_rear_' + side(s), s * 5, 6, 6)
  box('red', s * 7, 5, 5.5, 4, 5, 7)
  bone('foot_rear_' + side(s), s * 7, 2.5, 3, 'leg_rear_' + side(s))
  box('iron', s * 7, 2, 5, 3, 3, 5)
  box('slate', s * 7.5, .5, 1.5, 4, 1, 5)
 }
}

{
 const {bone, box, drum} = creature('kiln_bear', {
  story: 'A bear that carries a kiln on its back and keeps it lit with the fat of the winter. The night crew warms their hands on the firebox and the bear lets them.',
  role: 'Creature', health: 60, collision: {width: 1.4, height: 1.9}, yaw: .66, pitch: .2
 })
 bone('heart', 0, 16, 3, null)
 box('iron', 0, 17, 4, 16, 13, 24)
 box('iron', 0, 23.5, -3, 14, 3, 10)
 box('guard', 0, 24, 9, 15, 2, 14)
 box('vent', 0, 28, 8, 10, 6, 10)
 box('red', 0, 31.5, 8, 12, 1, 12)
 box('slate', 0, 10, 4, 12, 1, 20)
 box('iron', 0, 18, 16.5, 4, 4, 2)
 bone('chimney', 0, 32, 10)
 drum('copper', 0, 35, 10, 6, 6, 1)
 box('lava', 0, 38.5, 10, 4, 1, 4)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 41, 10, 'chimney')
  box('smoke', 0, 41, 10, 5 - i, 5 - i, 5 - i)
 }
 bone('head', 0, 20, -8)
 box('iron', 0, 21, -14, 13, 11, 10)
 box('muzzle', 0, 18.5, -20.5, 7, 5, 4)
 box('slate', 0, 20.5, -22.7, 3, 2, 1)
 box('red', 0, 26.5, -13, 9, 1, 7)
 for (const s of sides) {
  box('red', s * 5, 27.5, -12, 3, 3, 2)
  box('eye', s * 3.2, 23, -19.2, 2, 2, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 12]]) {
  bone('leg_' + name + '_' + side(s), s * 5.5, 13, z)
  box('iron', s * 5.5, 8, z, 6, 12, 6)
  box('red', s * 5.5, 7.5, z, 7, 3, 7)
  box('slate', s * 5.5, 1, z - 1, 7, 2, 8)
  for (const e of [-1, 0, 1]) box('ivory', s * 5.5 + e * 2.2, .5, z - 5.5, 1, 1, 1)
 }
}

{
 const {bone, box} = creature('bellows_bulldog', {
  story: 'A squat guard dog with a pair of forge bellows strapped to its ribs. When it huffs, the bellows fold and a blast of soot rolls out of its jowls.',
  role: 'Creature', health: 36, collision: {width: 1, height: 1.2}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 10, 2, null)
 box('iron', 0, 10.5, 2, 11, 8, 14)
 box('guard', 0, 15, 3, 10, 2, 10)
 box('grate', 0, 10, -5.5, 7, 5, 1)
 box('slate', 0, 6, 2, 9, 1, 11)
 for (const s of sides) {
  bone('bellows_' + side(s), s * 5.5, 10.5, 3)
  box('plank', s * 6.5, 10.5, 3, 2, 6, 9)
  box('red', s * 7.5, 10.5, 3, 1, 4, 7)
  box('steel', s * 7.5, 10.5, -2, 1, 2, 2)
 }
 bone('tail', 0, 13, 9)
 box('red', 0, 14, 9.5, 2, 2, 2, {pitch: 30})
 bone('head', 0, 13, -5)
 box('iron', 0, 13.5, -8.5, 11, 8, 7)
 box('red', 0, 18, -8.5, 9, 1, 6)
 box('muzzle', 0, 11, -13.5, 9, 6, 3)
 box('slate', 0, 13.5, -15.2, 3, 1, 1)
 for (const s of sides) {
  box('eye', s * 3, 15, -12.2, 2, 2, 1)
  box('red', s * 4.2, 10, -13, 2, 4, 4)
  box('ivory', s * 2, 13.5, -15.3, 1, 1, 1)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 17, -8, 'head')
  box('red', s * 5.5, 17, -8, 3, 2, 4, {roll: -s * 20, pivot: [s * 4.5, 17, -8]})
 }
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 11, -16, 'head')
  box('smoke', 0, 11, -16, 4 - i, 4 - i, 4 - i)
 }
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 8, z)
  box('iron', s * 4, 4.5, z, 3, 7, 3)
  box('red', s * 4, 6, z, 4, 2, 4)
  box('slate', s * 4, 1, z - .5, 4, 2, 4)
 }
}

{
 const {bone, box} = creature('clinker_dachshund', {
  story: 'A long low dog that noses through the ash pit for clinker. Its enamel ears drag in the cinders and its tail lamp shows where it has been digging.',
  role: 'Creature', health: 20, collision: {width: .7, height: .8}, yaw: .75, pitch: .24
 })
 bone('heart', 0, 8, 2, null)
 box('iron', 0, 8.5, 3, 7, 6, 22)
 box('guard', 0, 12, 3, 6, 1, 17)
 box('slate', 0, 5, 3, 5, 1, 18)
 for (const s of sides) box('stripes', s * 3.6, 8.5, 3, 1, 3, 14)
 bone('tail_0', 0, 10, 13.5)
 box('iron', 0, 11, 15.5, 2, 2, 4, {pitch: 25})
 bone('tail_1', 0, 12, 17, 'tail_0')
 box('red', 0, 13, 18.5, 2, 2, 3, {pitch: 40})
 box('lamp', 0, 14, 20, 2, 2, 2, {pitch: 40})
 bone('head', 0, 10, -7)
 box('iron', 0, 11.5, -10, 6, 6, 6)
 box('muzzle', 0, 9.5, -15.5, 4, 3, 5)
 box('slate', 0, 10.5, -18.3, 2, 1, 1)
 box('red', 0, 15, -10, 4, 1, 4)
 for (const s of sides) box('eye', s * 1.6, 12.5, -13.2, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 13.5, -9.5, 'head')
  box('red', s * 3.6, 10, -9.5, 1, 7, 4, {roll: s * 6, pivot: [s * 3, 13.5, -9.5]})
 }
 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 2.5, 6.5, z)
  box('iron', s * 2.5, 4, z, 2, 5, 2)
  box('slate', s * 2.5, 1, z - .5, 3, 2, 3)
 }
}

{
 const {bone, box} = creature('hoist_giraffe', {
  story: 'The foundry crane grew legs and wandered off the gantry. It still carries the hook in its mouth and lowers it for anyone who needs a crucible lifted.',
  role: 'Creature', health: 44, collision: {width: 1.2, height: 3.6}, yaw: .62, pitch: .14
 })
 bone('heart', 0, 26, 2, null)
 box('iron', 0, 27, 2, 10, 9, 16)
 box('guard', 0, 32, 3, 9, 2, 8)
 box('slate', 0, 22.5, 2, 8, 1, 13)
 for (const s of sides) box('hazard', s * 5.3, 27, 4, 1, 6, 8)
 bone('tail', 0, 30, 10)
 box('steel', 0, 27, 10.5, 1, 6, 1)
 box('red', 0, 23.5, 10.5, 2, 2, 2)
 bone('neck', 0, 31, -5)
 box('steel', 0, 39.5, -5, 4, 23, 4)
 for (const y of [37, 42, 47]) box('plate', 0, y, -5, 5, 2, 5)
 bone('head', 0, 50, -6, 'neck')
 box('iron', 0, 52.5, -9, 6, 5, 9)
 box('red', 0, 55.5, -8, 5, 1, 6)
 box('slate', 0, 51.5, -14, 4, 3, 2)
 for (const s of sides) {
  box('eye', s * 1.5, 54, -13.7, 2, 2, 1)
  box('steel', s * 1.5, 57.5, -6, 1, 3, 1)
  box('lamp', s * 1.5, 59.5, -6, 2, 1, 2)
  box('red', s * 3.5, 55, -5.5, 2, 1, 3)
 }
 bone('hook', 0, 50, -14, 'head')
 box('steel', 0, 45.5, -14, 1, 9, 1)
 box('plate', 0, 40.5, -14, 3, 2, 3)
 box('steel', 1, 38.5, -14, 1, 3, 1)
 box('steel', -.5, 37.5, -14, 2, 1, 1)
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 24, z)
  box('steel', s * 3.5, 13, z, 3, 22, 3)
  box('red', s * 3.5, 12, z, 4, 2, 4)
  box('slate', s * 3.5, 1, z - .5, 4, 2, 4)
 }
}

{
 const {bone, box} = creature('coke_ram', {
  story: 'A ram with a fleece of coke and horns of coiled steam pipe. It guards the fuel heap and butts the barrow of anyone who takes more than their share.',
  role: 'Creature', health: 32, collision: {width: 1, height: 1.4}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 14, 2, null)
 box('coal', 0, 15, 2, 12, 10, 17)
 box('coal', 0, 20.5, 3, 10, 1, 13)
 box('iron', 0, 10.5, 2, 9, 1, 13)
 bone('tail', 0, 17, 10.5)
 box('coal', 0, 16, 11, 3, 3, 2)
 bone('head', 0, 14, -7)
 box('slate', 0, 16.5, -10, 6, 7, 7)
 box('muzzle', 0, 14, -14.5, 5, 4, 2)
 box('coal', 0, 20.5, -8.5, 6, 2, 6)
 for (const s of sides) box('eye', s * 1.8, 18, -13.7, 2, 1, 1)
 for (const s of sides) {
  bone('horn_' + side(s), s * 3, 19, -8, 'head')
  box('copper', s * 4.5, 20, -8, 3, 3, 5)
  box('copper', s * 6, 19, -4.5, 3, 5, 3)
  box('copper', s * 6, 15.5, -6.5, 3, 3, 5)
  box('steel', s * 6, 15.5, -9.5, 4, 4, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 11, z)
  box('slate', s * 4, 6, z, 3, 10, 3)
  box('iron', s * 4, 1, z, 4, 2, 4)
 }
}

{
 const {bone, box} = creature('rivet_squirrel', {
  story: 'It hoards dropped rivets in the rafters and sits up on the beam to polish the best one. The tip of its tail glows like a rivet fresh from the forge.',
  role: 'Creature', health: 8, collision: {width: .5, height: .9}, yaw: .55, pitch: .2
 })
 bone('heart', 0, 5, 2, null)
 box('iron', 0, 6, 2, 5, 6, 7)
 box('ivory', 0, 6, -1.6, 3, 4, 1)
 bone('head', 0, 9, -.5)
 box('iron', 0, 11, -1, 5, 5, 5)
 box('muzzle', 0, 10, -4, 3, 2, 1)
 for (const s of sides) {
  box('eye', s * 1.5, 11.5, -3.7, 2, 2, 1)
  box('red', s * 1.8, 14, -.5, 1, 2, 1)
 }
 bone('paws', 0, 8, -1.5)
 for (const s of sides) box('iron', s * 1.5, 6, -2.5, 1, 4, 1)
 box('steel', 0, 5, -3.5, 2, 2, 1)
 box('plate', 0, 6.5, -3.5, 1, 1, 1)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 4.5, 3.5)
  box('iron', s * 2.5, 2.5, 3.5, 2, 4, 4)
  box('slate', s * 2.5, .5, 1.5, 2, 1, 4)
 }
 bone('tail_0', 0, 5, 5)
 box('red', 0, 8.5, 7, 4, 7, 3)
 bone('tail_1', 0, 12, 7.5, 'tail_0')
 box('red', 0, 14, 6.5, 4, 4, 4)
 box('lamp', 0, 15.5, 4, 2, 2, 2)
}

{
 const {bone, box} = creature('spanner_crow', {
  story: 'A crow that steals wrenches from the tool rack and hides them in the stack. It struts back with one in its beak and taps it on every bolt it passes.',
  role: 'Creature', health: 12, collision: {width: .6, height: 1.2}, yaw: .7, pitch: .2
 })
 bone('heart', 0, 11, 2, null)
 box('iron', 0, 12, 2, 6, 6, 10)
 box('slate', 0, 10.5, -3.2, 4, 3, 1)
 box('steel', 0, 13, 9.5, 4, 1, 6, {pitch: -15})
 for (const s of sides) {
  bone('wing_' + side(s), s * 3, 14, 0)
  box('red', s * 3.4, 12.5, 3.5, 1, 5, 9)
  box('stripes', s * 3.6, 12, 7, 1, 3, 3)
 }
 bone('head', 0, 15, -2)
 box('iron', 0, 16.5, -3.5, 5, 5, 5)
 box('red', 0, 19.5, -3, 3, 1, 3)
 for (const s of sides) box('eye', s * 1.5, 17.5, -6.2, 2, 2, 1)
 box('steel', 0, 15.5, -7.5, 2, 2, 3)
 bone('spanner', 0, 15.5, -8, 'head')
 box('steel', 0, 15.5, -9, 5, 1, 1)
 box('plate', 3.5, 15.5, -9, 3, 1, 3)
 box('plate', -3, 15.5, -9, 2, 1, 2)
 for (const s of sides) {
  bone('leg_' + side(s), s * 1.8, 9.5, 3)
  box('slate', s * 1.8, 8, 3, 1, 4, 1)
  bone('shin_' + side(s), s * 1.8, 6, 3, 'leg_' + side(s))
  box('steel', s * 1.8, 3.5, 3, 1, 5, 1)
  bone('foot_' + side(s), s * 1.8, 1, 3, 'shin_' + side(s))
  box('slate', s * 1.8, .5, 1.5, 3, 1, 4)
 }
}

{
 const {bone, box} = creature('gauge_owl', {
  story: 'Its eyes are a pair of pressure gauges and it reads the boilers all night from the top of the stack. When a needle climbs it turns its head right round to find the leak.',
  role: 'Creature', health: 16, collision: {width: .7, height: 1.6}, yaw: .55, pitch: .16
 })
 bone('heart', 0, 10, 2, null)
 box('iron', 0, 11, 2, 9, 10, 9)
 box('bib', 0, 11, -2.6, 7, 8, 1)
 box('steel', 0, 9, 7, 5, 4, 2, {pitch: 20})
 for (const s of sides) {
  bone('wing_' + side(s), s * 4.6, 15, 2)
  box('red', s * 5, 11.5, 2.5, 1, 8, 7)
  box('stripes', s * 5.2, 9, 4, 1, 3, 4)
 }
 bone('head', 0, 16, 1)
 box('iron', 0, 20, 1, 10, 8, 9)
 box('red', 0, 24.5, 1, 8, 1, 7)
 for (const s of sides) {
  box('plate', s * 2.5, 20.5, -3.8, 4, 4, 1)
  box('eye', s * 2.5, 20.5, -4.6, 2, 2, 1)
  box('red', s * 4, 25.5, 2, 2, 3, 2)
 }
 box('ivory', 0, 18, -4, 1, 2, 1)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 7, 1)
  box('slate', s * 2, 4.5, 1, 2, 5, 2)
  bone('foot_' + side(s), s * 2, 2, 1, 'leg_' + side(s))
  box('ivory', s * 2, 1, -.5, 3, 2, 4)
 }
}

{
 const {bone, box} = creature('smelter_mole', {
  story: 'A mole with a drill bit for a nose and a miner\'s lamp on its brow. It bores ore veins under the foundry floor and comes up wherever the furnace is hungry.',
  role: 'Creature', health: 22, collision: {width: .9, height: .8}, yaw: .62, pitch: .28
 })
 bone('heart', 0, 6, 2, null)
 box('coal', 0, 6.5, 2, 10, 8, 14)
 box('guard', 0, 11, 3, 8, 1, 9)
 box('slate', 0, 2.5, 2, 8, 1, 12)
 bone('tail', 0, 6, 9)
 box('red', 0, 6, 10, 1, 1, 2)
 bone('head', 0, 6, -5)
 box('coal', 0, 6.5, -7, 8, 6, 5)
 box('steel', 0, 10, -6.5, 6, 1, 3)
 box('lamp', 0, 10.5, -8.5, 3, 2, 1)
 for (const s of sides) box('eye', s * 2.5, 7.5, -9.7, 1, 1, 1)
 bone('drill', 0, 6, -9.5, 'head')
 box('steel', 0, 6, -10.5, 4, 4, 2)
 box('steel', 0, 6, -12.5, 3, 3, 2, {roll: 45})
 box('plate', 0, 6, -14, 2, 2, 2)
 box('ivory', 0, 6, -15.5, 1, 1, 1)
 for (const s of sides) {
  bone('leg_front_' + side(s), s * 4.5, 5, -3)
  box('slate', s * 5.5, 3, -3, 3, 4, 3)
  box('ivory', s * 6, 1, -5, 4, 2, 3)
  bone('leg_rear_' + side(s), s * 4, 4, 7)
  box('slate', s * 4.5, 2.5, 7, 3, 3, 3)
  box('slate', s * 4.5, .5, 6, 3, 1, 4)
 }
}

{
 const {bone, box} = creature('pipe_serpent', {
  story: 'A length of steam pipe that learned to crawl. The valve on its head hisses when it rears, and the flanges along its back stay warm for hours.',
  role: 'Creature', health: 24, collision: {width: .7, height: .5}, yaw: .7, pitch: .36
 })
 bone('heart', 0, 3, 0, null)
 box('iron', 0, 3, 1, 5, 5, 6)
 bone('head', 0, 3.5, -2)
 box('iron', 0, 3.5, -5, 6, 4, 6)
 box('copper', 0, 3.5, -2, 6, 6, 1)
 box('slate', 0, 2.5, -8.5, 4, 2, 1)
 box('red', 0, 6, -4.5, 3, 1, 3)
 box('steel', 0, 7, -4.5, 1, 1, 1)
 for (const s of sides) box('eye', s * 1.8, 5, -8.2, 2, 1, 1)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 8, -4.5, 'head')
  box('steam', 0, 8, -4.5, 3 - i, 3 - i, 3 - i)
 }
 const segments = [[5, 5], [4, 5], [4, 5], [3, 5], [2, 4]]
 let z = 4, parent = 'heart'
 segments.forEach(([w, d], i) => {
  bone('seg_' + i, 0, 3, z, parent)
  box('iron', 0, w / 2 + .5, z + d / 2, w, w, d)
  if (w > 2) box('copper', 0, w / 2 + .5, z, w + 1, w + 1, 1)
  else box('lamp', 0, 1.5, z + d, 2, 2, 1)
  if (w > 3) box('lava', 0, w + 1, z + d / 2, 2, 1, 2)
  parent = 'seg_' + i
  z += d
 })
}

{
 const {bone, box, ingot} = creature('billet_rhino', {
  story: 'A rhinoceros that wears a hot steel billet for a horn. It paws the floor plates and snorts soot before it charges the scrap pile.',
  role: 'Creature', health: 80, collision: {width: 1.5, height: 1.8}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 16, 3, null)
 box('iron', 0, 17, 3, 14, 12, 22)
 box('guard', 0, 23.5, 0, 13, 2, 9)
 box('guard', 0, 23.5, 9, 13, 2, 8)
 box('slate', 0, 10.5, 3, 11, 1, 18)
 for (const s of sides) box('plate', s * 7.3, 17, -2, 1, 8, 8)
 bone('tail', 0, 20, 14)
 box('iron', 0, 18, 14.5, 1, 5, 1)
 box('red', 0, 15, 14.5, 2, 2, 2)
 bone('head', 0, 13, -9)
 box('iron', 0, 16, -12.5, 9, 9, 9)
 box('slate', 0, 13.5, -19, 7, 6, 4)
 box('red', 0, 21, -11, 7, 1, 6)
 for (const s of sides) {
  box('eye', s * 2.8, 18, -17.2, 2, 2, 1)
  box('red', s * 3.5, 22, -8.5, 2, 3, 1)
  box('slate', s * 2, 15, -21.2, 1, 1, 1)
 }
 bone('horn', 0, 16.5, -19, 'head')
 box('gold', 0, 19.5, -19, 3, 6, 3, {pitch: 20, pivot: [0, 16.5, -19]})
 box('lava', 0, 23, -19, 2, 2, 2, {pitch: 20, pivot: [0, 16.5, -19]})
 box('gold', 0, 19, -15.5, 2, 3, 2)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, 0, 13, -21, 'head')
  box('smoke', 0, 13, -21, 4 - i, 4 - i, 4 - i)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 5, 12, z)
  box('slate', s * 5, 6.5, z, 5, 11, 5)
  box('red', s * 5, 9, z, 6, 2, 6)
  box('iron', s * 5, 1, z - .5, 6, 2, 6)
 }
}

// Fourth shift: self-running machines in the Ember Rotor mold. A stove or boiler
// with one hot face, bolted enamel and steel, and one part that spins or pumps.
function ring(box, paint, x, y, z, radius, w, h, d) {
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  box(paint, x + radius * Math.sin(a), y + radius * Math.cos(a), z, w, h, d, {roll: -i * 45})
 }
}
function chimney(bone, box, x, y, z, parent = 'heart') {
 box('copper', x, y, z, 4, 4, 4)
 box('iron', x, y + 3, z, 3, 2, 3)
 for (let i = 0; i < 3; i++) {
  bone('smoke_' + i, x, y + 6.5, z, parent)
  box('smoke', x, y + 6.5, z, 4 - i, 4 - i, 4 - i)
 }
}

{
 const {bone, box, ingot} = creature('tandem_hauler', {
  story: 'Two rotors and a boiler between them. It lifts crates of hot ingots from the casting floor to the racks and never sets one down crooked.',
  role: 'Creature', health: 30, collision: {width: 1.4, height: 2.2}, yaw: .7, pitch: .24
 })
 bone('heart', 0, 23, 0, null)
 box('iron', 0, 23, 1, 13, 11, 24)
 box('window', 0, 23, -12, 14, 13, 3)
 box('red', 0, 29.5, 1, 11, 2, 20)
 box('stripes', 0, 17, 1, 14, 2, 20)
 box('guard', 0, 23, 13.5, 11, 9, 2)
 for (const s of sides) {
  box('vent', s * 7, 23, 3, 1, 7, 12)
  box('plate', s * 7.4, 23, -7.5, 2, 5, 4)
 }
 box('slate', 0, 31.25, -7, 3, 3, 3)
 box('slate', 0, 33.25, 9, 3, 6, 3)
 for (const [name, y, z, reach] of [['rotor_front', 34, -7, 0], ['rotor_rear', 37.5, 9, 1]]) {
  bone(name, 0, y, z)
  box('slate', 0, y, z, 7, 2, 7)
  box('guard', 0, y + 2, z, 4, 2, 4)
  for (const s of sides) {
   box('red', s * (5.5 + reach), y + .5, z, 5 + 2 * reach, 1, 4)
   box('blade', s * (11 + 3.5 * reach), y + .5, z, 6 + 3 * reach, 1, 4)
  }
 }
 bone('winch', 0, 17.5, 1)
 for (const s of sides) box('slate', s * 3.5, 15, 1, 1, 5, 1)
 bone('cargo', 0, 12.5, 1)
 box('plate', 0, 9, 1, 11, 7, 9)
 box('hazard', 0, 9, -4, 9, 5, 1)
 box('steel', 0, 12.9, 1, 12, 1, 2)
 ingot(-2.5, 13.5, 2.5, 4, 3)
 ingot(2.5, 13.5, 2.5, 4, 3)
}

{
 const {bone, box, hoop} = creature('gyro_lantern', {
  story: 'A lantern stove hung inside two spinning rings. It drifts above the night shift and the rings keep the flame level whatever it bumps into.',
  role: 'Creature', health: 18, collision: {width: 1.4, height: 2.2}, yaw: .55, pitch: .24
 })
 bone('heart', 0, 24, 0, null)
 box('iron', 0, 24, 0, 9, 9, 9)
 box('window', 0, 24, -5, 9, 9, 2)
 box('guard', 0, 24, 4.8, 7, 7, 1)
 box('red', 0, 29.5, 0, 8, 2, 8)
 box('lava', 0, 31, 0, 3, 1, 3)
 box('plate', 0, 18.5, 0, 6, 2, 6)
 box('steel', 0, 16.5, 0, 2, 2, 2)
 bone('ring_outer', 0, 24, 0)
 ring(box, 'blade', 0, 24, 0, 13, 10, 2, 3)
 for (const s of sides) box('slate', s * 11, 24, 0, 3, 2, 2)
 bone('ring_inner', 0, 24, 0, 'ring_outer')
 hoop('guard', 0, 24, 0, 9.5, 8, 2, 2)
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 7.5, 0)
  box('lava', 0, 7.5, 0, 3 - i, 3 - i, 3 - i)
 }
}

{
 const {bone, box, drum} = creature('piston_hopper', {
  story: 'A stove that lost its legs and grew one piston. It gets about by hopping and lets off a puff of smoke whenever it lands well.',
  role: 'Creature', health: 24, collision: {width: 1, height: 1.9}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 21, 0, null)
 box('iron', 0, 21, 0, 13, 11, 12)
 box('grate', 0, 22, -6.5, 11, 8, 2)
 box('stripes', 0, 16.5, -6.6, 12, 2, 1)
 box('guard', 0, 27.5, 0, 14, 2, 13)
 box('vent', 0, 21, 6.5, 10, 8, 1)
 for (const s of sides) {
  box('plate', s * 7, 21, 0, 2, 8, 8)
  box('ivory', s * 8.5, 24, 0, 1, 2, 6)
 }
 box('slate', 0, 15, 0, 9, 1, 9)
 drum('steel', 0, 12, 0, 6, 5, 1)
 box('red', 0, 10, 0, 7, 1, 7)
 chimney(bone, box, 3, 30.5, 2.5)
 bone('foot', 0, 9.5, 0)
 drum('slate', 0, 6, 0, 4, 9, 1)
 box('red', 0, 2.5, 0, 6, 1, 6)
 box('plate', 0, 1, 0, 10, 2, 10)
}

{
 const {bone, box, drum} = creature('auger_buggy', {
  story: 'A boiler on four wheels with a drill on its nose. It bores ore out of the quarry wall and hauls the rubble home in its own exhaust.',
  role: 'Creature', health: 34, collision: {width: 1.1, height: 1.4}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 7, 2, null)
 box('iron', 0, 7, 2, 12, 4, 20)
 box('red', 0, 14, 4, 11, 10, 13)
 box('window', 0, 15, -3, 11, 9, 2)
 box('guard', 0, 19.5, 4, 12, 2, 14)
 box('grate', 0, 14, 11, 9, 7, 1)
 box('slate', 0, 8, -9, 6, 6, 3)
 for (const s of sides) box('plate', s * 6, 14, 4, 1, 7, 9)
 chimney(bone, box, -3, 22, 7)
 bone('drill', 0, 8, -10.5)
 box('steel', 0, 8, -11.5, 8, 8, 2)
 box('ivory', 0, 8, -13.5, 6, 6, 2)
 box('steel', 0, 8, -15.5, 4, 4, 2)
 box('ivory', 0, 8, -17, 2, 2, 1)
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 8, -18)
  box('lava', 0, 8, -18, 3 - i, 3 - i, 3 - i)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 9]]) {
  bone('wheel_' + name + '_' + side(s), s * 7.5, 4.5, z)
  box('slate', s * 7.5, 4.5, z, 3, 9, 3)
  box('slate', s * 7.5, 4.5, z, 3, 3, 9)
  box('slate', s * 7.5, 4.5, z, 3, 6, 6, {pitch: 45})
  box('steel', s * 9.2, 4.5, z, 1, 3, 3)
 }
}

{
 const {bone, box} = creature('fan_skiff', {
  story: 'A furnace raft that rides a cushion of its own hot air. The big fan at the stern pushes it across the slag pools faster than anything with feet.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.2}, yaw: .78, pitch: .26
 })
 bone('heart', 0, 8, 0, null)
 box('slate', 0, 5, 0, 13, 2, 19)
 box('red', 0, 8, 0, 15, 4, 21)
 box('hazard', 0, 8, -11, 13, 4, 1)
 box('iron', 0, 14.5, -3, 10, 9, 9)
 box('window', 0, 14.5, -8, 10, 9, 2)
 box('guard', 0, 19.5, -3, 11, 1, 10)
 for (const s of sides) box('stripes', s * 7.8, 8, 0, 1, 2, 19)
 box('steel', 0, 11, 7, 3, 2, 6)
 box('steel', 0, 13.5, 9.5, 3, 7, 2)
 ring(box, 'plate', 0, 18, 12, 7, 6, 2, 3)
 bone('fan', 0, 18, 12)
 box('slate', 0, 18, 12, 3, 3, 2)
 box('blade', 0, 18, 12, 11, 2, 1)
 box('blade', 0, 18, 12, 2, 11, 1)
 bone('rudder', 0, 18, 14.5)
 box('guard', 0, 18, 16, 1, 8, 3)
 box('steel', 0, 18, 14.5, 2, 2, 1)
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 3, 2)
  box('lava', 0, 3, 2, 4 - i, 1, 4 - i)
 }
}

{
 const {bone, box, drum} = creature('stilt_boiler', {
  story: 'A boiler that walks the gantry on two long pistons. It blows its whistle at the start of every shift and nobody has found the valve to stop it.',
  role: 'Creature', health: 30, collision: {width: 1, height: 2.8}, yaw: .6, pitch: .2
 })
 bone('heart', 0, 24, 0, null)
 box('slate', 0, 22, 0, 11, 3, 10)
 drum('red', 0, 29, 0, 14, 11, 3)
 box('window', 0, 29, -7.5, 10, 10, 2)
 box('steel', 0, 35.5, 0, 12, 2, 12)
 box('guard', 0, 37.5, 0, 7, 2, 7)
 box('vent', 0, 29, 7.2, 7, 8, 1)
 for (const s of sides) {
  box('plate', s * 7.2, 29, 0, 1, 7, 7)
  box('copper', s * 6, 31, 5.5, 2, 11, 2)
 }
 chimney(bone, box, 0, 40.5, 0)
 for (const s of sides) {
  bone('leg_' + side(s), s * 4.5, 21, 0)
  box('iron', s * 4.5, 17, 0, 4, 8, 4)
  box('red', s * 4.5, 13.5, 0, 5, 2, 5)
  bone('shin_' + side(s), s * 4.5, 13, 0, 'leg_' + side(s))
  box('steel', s * 4.5, 7.5, 0, 3, 11, 3)
  box('plate', s * 4.5, 1.5, -1, 5, 3, 7)
  box('ivory', s * 4.5, 1, -5, 5, 2, 1)
 }
}

addKarts(creature)
addBlocks(products)
