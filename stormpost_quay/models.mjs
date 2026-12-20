import {product, sides} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {addKarts} from './karts.mjs'
import {side} from '../_build/sides.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .62, pitch: .24, ...options})

{
 const {bone, box, within, hull, hoop, goggle} = creature('dirigible_whale', {
  story: 'The flagship of the sky mail. It carries a parcel gondola beneath its keel and reads storm fronts through two brass goggles.',
  role: 'Boss', health: 400, collision: {width: 3.6, height: 5}, yaw: .86, pitch: .14, floats: true
 })
 bone('heart', 0, 62, 0, null)
 hull({z: -14, d: 26, y: 62, W: 21, H: 19, sag: 24, c: 6, side: 'red+bolt:02'})
 hull({z: 11, d: 26, y: 62, W: 20, H: 18, sag: 22, c: 6})
 hoop({z: -2, d: 4, y: 62, W: 23, H: 21, sag: 25, c: 7}, 'gold')
 hoop({z: 2, d: 4, y: 62, W: 22, H: 20, sag: 24, c: 7}, 'navy')
 box('gold', 0, 83, -2, 10, 3, 6)
 box('navy', 0, 84, -2, 6, 2, 8)
 box('red', 0, 81, -15, 14, 3, 9)
 box('red', 0, 81, 12, 10, 3, 10)
 for (const s of sides) {
  box('navy', s * 27, 66, 15, 20, 4, 5)
  box('navy', s * 38, 66, 15, 9, 9, 11)
  box('gold', s * 38, 66, 20.5, 6, 6, 3)
  box('gold', s * 38, 66, 11, 10, 10, 2)
 }

 bone('head', 0, 62, -27)
 hull({z: -41, d: 28, y: 62, W: 22, H: 20, c: 7, lower: null})
 hull({z: -57, d: 8, y: 62, W: 20, H: 17, c: 7, lower: null})
 box('red', 0, 59.5, -41, 46, 3, 29)
 box('red', 0, 59.5, -59, 42, 3, 9)
 box('red', 0, 69, -62, 24, 12, 4)
 box('ink', 0, 57.5, -43, 34, 2, 30)
 for (const s of sides) {
  box('ink+eyes:02:0,2,6,3', s * 22.2, 66, -43, 2, 11, 11)
  box('red', s * 22.4, 73, -43, 3, 3, 13, {roll: s * 14})
  box('gold', s * 23.4, 70, -31, 3, 9, 8)
  box('leather', s * 24, 70, -31, 3, 5, 4)
  box('leather', s * 13, 82.5, -41, 6, 2, 18)
  goggle([s * 10.5, 85, -55], {pitch: 30, yaw: -s * 10}, 12, 3)
 }
 box('leather', 0, 85, -54, 5, 4, 4, {pitch: 30})
 box('leather', 0, 81.5, -51, 36, 4, 6)
 hoop({z: -31, d: 5, y: 62, W: 23, H: 21, c: 7, drop: 2}, 'leather')

 bone('jaw', 0, 38, -28, 'head')
 hull({z: -41, d: 27, y: 62, W: 22, H: 26, c: 8, upper: null})
 hull({z: -57, d: 7, y: 62, W: 20, H: 20, c: 8, upper: null})
 hull({z: -61, d: 4, y: 62, W: 16, H: 15, c: 7, upper: null})
 box('pink', 0, 57, -46, 14, 2, 20)

 for (const s of sides) {
  bone('fin_' + side(s), s * 20, 54, -14)
  within([s * 20, 54, -14], {roll: -s * 34, yaw: -s * 24}, () => {
   box('navy', s * 3, 0, 0, 7, 8, 18)
   box('fin', s * 13, 0, 0, 15, 4, 15)
   box('red', s * 13, 2, 0, 5, 2, 5)
   box('fin', s * 26, 0, 1, 13, 3, 12)
   box('navy', s * 34, 0, 1.5, 5, 4, 12)
  })
  bone('prop_' + side(s), s * 38, 66, 8)
  box('gold', s * 38, 66, 7.5, 5, 5, 5)
  for (let i = 0; i < 5; i++) within([s * 38, 66, 8], {roll: i * 72}, () => {
   box('cream', 0, 7.5, 0, 5, 10, 1, {yaw: 18})
   box('gold', 0, 14, 0, 6, 4, 1, {yaw: 18})
  })
 }

 bone('tail_0', 0, 63, 23)
 hull({z: 28, d: 12, y: 63, W: 18, H: 16, sag: 19, c: 5, pitch: -8})
 hull({z: 38, d: 12, y: 65, W: 15, H: 14, sag: 16, c: 5, pitch: -10})
 box('red', 0, 80, 31, 10, 4, 14, {pitch: -8})
 within([0, 80, 34], {pitch: 38}, () => {
  box('navy', 0, 4, 0, 8, 5, 12)
  box('red', 0, 10, 0, 5, 9, 10)
  box('cream', 0, 17, 0, 4, 6, 8)
  box('red', 0, 22, 0, 3, 5, 5)
 })
 bone('tail_1', 0, 67, 43, 'tail_0')
 hoop({z: 45, d: 5, y: 67, W: 16, H: 15, sag: 17, c: 5, pitch: -12}, 'navy')
 for (const s of sides) box('gold', s * 16, 68, 45, 2, 6, 7)
 hull({z: 49, d: 11, y: 67.5, W: 13, H: 12, c: 4, split: 3, pitch: -13})
 hull({z: 58, d: 11, y: 69.5, W: 11, H: 10, c: 3, split: 2, pitch: -14})
 bone('tail_2', 0, 71, 63, 'tail_1')
 hoop({z: 64, d: 4, y: 71, W: 12, H: 11, c: 4, pitch: -15}, 'gold')
 hoop({z: 67.5, d: 4, y: 72, W: 11, H: 10, c: 4, pitch: -15}, 'navy')
 hull({z: 71, d: 11, y: 73, W: 8, H: 8, c: 3, split: 1, pitch: -18})
 hull({z: 79, d: 10, y: 75.5, W: 6, H: 6, c: 2, split: 1, pitch: -20})
 bone('fluke', 0, 78, 85, 'tail_2')
 box('gold', 0, 78, 85, 10, 9, 6, {pitch: -20})
 box('navy', 0, 79, 89, 8, 7, 4, {pitch: -20})
 for (const s of sides) within([0, 80, 90], {roll: s * 24, yaw: -s * 28, pitch: -8}, () => {
  box('fin', s * 9, 0, 1, 13, 4, 13)
  box('fin', s * 21, 0, 3, 14, 3, 18)
  box('navy', s * 30, 0, 5, 5, 4, 16)
 })

 bone('gondola', 0, 44, 8)
 box('red', 0, 10, 8, 20, 4, 40)
 box('leather', 0, 7.5, 8, 10, 3, 34)
 for (const s of sides) {
  box('red+bars:02:5+bolt:02', s * 13, 17, 8, 4, 12, 44)
  box('red+bars:13:3', 0, 17, 8 + s * 21, 24, 12, 4)
  box('navy', s * 13.5, 24, 8, 5, 3, 48)
  box('navy', 0, 24, 8 + s * 22, 26, 3, 5)
  for (const e of sides) {
   box('gold', s * 13.5, 24, 8 + e * 22, 7, 6, 7)
   box('gold', s * 13.5, 12.5, 8 + e * 20, 6, 4, 6)
   box('ink', s * 13, 35, 8 + e * 18, 3, 21, 3)
   box('gold', s * 13, 43, 8 + e * 18, 5, 3, 5)
  }
 }
 box('cream+airmail+string:4', -5, 21, -4, 13, 13, 13)
 box('red+bolt', 6, 20, -2, 9, 11, 10)
 box('red+bolt', -5, 20, 10, 11, 11, 11)
 box('cream+string:4+bolt', 5, 22, 11, 12, 15, 13)
 box('cream+airmail+string:4', -3, 21, 23, 14, 12, 10)
 box('cream+airmail:02', 7, 20, 23, 6, 8, 9)

 for (const [name, y, z] of [['bow', 39, -22], ['stern', 46, 39]]) for (const s of sides) {
  const x = s * (name === 'bow' ? 9 : 6)
  bone('lamp_' + name + '_' + side(s), x, y, z)
  box('ink', x, y - 4, z, 2, 10, 2)
  box('ink', x, y - 10, z, 7, 2, 7)
  box('glow', x, y - 14, z, 5, 6, 5)
  for (const a of sides) for (const b of sides) box('ink', x + a * 2.6, y - 14, z + b * 2.6, 1, 6, 1)
  box('ink', x, y - 18, z, 7, 2, 7)
 }
}

{
 const {bone, box, within} = creature('courier_stork', {
  story: 'A stork walks the morning route with a red satchel. It claps its bill at every door and never leaves before the answer.',
  role: 'Creature', health: 24, collision: {width: 1, height: 3.4}, yaw: .84, pitch: .16
 })
 bone('heart', 0, 31, 3, null)
 within([0, 32, 3], {pitch: 24}, () => {
  box('plume', 0, 0, 1, 14, 13, 18)
  box('plume', 0, 1, -9, 12, 12, 6)
  box('plume', 0, -1, -13, 9, 9, 4)
  box('plume', 0, 0, 12, 11, 9, 6)
  box('navy', 0, 0, 18, 8, 4, 11)
  box('cream', 0, 2.5, 16, 7, 2, 9)
 })
 box('leather', 3, 41.5, -5, 15, 2, 4, {roll: 20, pitch: 24})
 box('leather', 8.2, 34, -5.5, 2, 14, 4, {pitch: 6})

 for (const s of sides) {
  bone('wing_' + side(s), s * 7, 39, -2)
  within([s * 8, 33, 3], {pitch: 26}, () => {
   box('plume', 0, 1.5, 0, 2, 12, 17)
   box('plume', 0, -1, 10, 2, 9, 7)
   box('navy', 0, -5, 7, 2, 5, 16)
   box('navy', 0, -3, 16, 2, 5, 8)
  })
 }
 bone('bag', 9, 28, -7)
 box('red+bolt:2', 12, 22, -7, 6, 10, 12)
 box('red', 12.2, 26.5, -7, 7, 4, 13)
 box('gold', 15.6, 26, -7, 2, 5, 4)
 box('navy', 12, 28.8, -7, 5, 2, 11)

 bone('neck', 0, 40, -8)
 box('knit', 0, 41, -9.5, 11, 5, 11, {pitch: 14})
 box('knit', 0, 38, -14, 6, 5, 4)
 box('plume', 0, 46, -9.5, 6, 8, 6, {pitch: 14})
 box('plume', 0, 52, -8.5, 5, 8, 5, {pitch: 4})
 bone('scarf_0', 2, 41, -4, 'neck')
 box('knit', 2, 41, 1, 0, 6, 10)
 box('knit', 4, 39, 0, 0, 5, 8, {yaw: 12})
 bone('scarf_1', 2, 41, 6, 'scarf_0')
 box('vane', 2, 41, 12, 0, 6, 12)

 bone('head', 0, 56, -8.5, 'neck')
 box('plume', 0, 59, -10, 8, 8, 10)
 box('ink+eyes:13:3,2,3,1+eyes:02:0,1,3,1', 0, 59.5, -12, 9, 5, 7)
 box('red', 0, 63.5, -10, 10, 3, 11)
 box('gold', 0, 64.2, -10.2, 11, 1, 12)
 box('navy+bolt:1:0', 0, 67, -10, 11, 5, 11)
 box('navy', 0, 70.5, -9.5, 13, 3, 13, {pitch: 6})
 box('ink', 0, 62.5, -18, 9, 1, 6, {pitch: -10})
 box('bill', 0, 59.4, -18.5, 5, 3, 7, {pitch: -4})
 box('bill', 0, 58.6, -26, 3, 2, 10, {pitch: -6})
 bone('bill', 0, 57.5, -15, 'head')
 box('bill', 0, 57, -18.5, 4, 2, 7, {pitch: -3})
 box('bill', 0, 56.6, -25.5, 3, 1, 8, {pitch: -3})

 for (const s of sides) {
  bone('leg_' + side(s), s * 4, 26, 3)
  box('plume', s * 4, 24, 3, 5, 7, 6)
  box('bill', s * 4, 18, 3, 3, 8, 3)
  bone('shin_' + side(s), s * 4, 14, 3, 'leg_' + side(s))
  box('bill', s * 4, 14, 3, 4, 3, 4)
  box('bill', s * 4, 7, 3, 2, 12, 2)
  bone('foot_' + side(s), s * 4, 1.5, 3, 'shin_' + side(s))
  box('bill', s * 4, 1.5, 2.5, 4, 3, 5)
  for (const a of [-28, 0, 28]) within([s * 4, 1, 1], {yaw: a}, () => {
   box('bill', 0, 0, -3, 2, 2, 6)
   box('ink', 0, -.3, -6.5, 2, 1, 2)
  })
  box('bill', s * 4, .8, 6.5, 2, 1, 4)
 }
}

{
 const {bone, box, within} = creature('thunder_ram', {
  story: 'A ram grazed on a thunderhead and kept the weather. The quay charges its lamps by brushing the fleece.',
  role: 'Creature', health: 40, collision: {width: 1.8, height: 2.4}, yaw: .58, pitch: .2
 })
 bone('heart', 0, 24, 2, null)
 box('wool', 0, 23, 3, 24, 18, 30)

 bone('fleece', 0, 24, 3)
 const jitter = i => Math.sin(i * 91.7) * .9
 let n = 0
 for (const s of sides) for (const [row, y] of [17.5, 23, 29, 34].entries()) for (const [k, z] of [-9, -2, 5, 12, 18].entries()) {
  const bulge = [11, 14, 14, 10][row] - (k === 0 || k === 4 ? 2 : 0)
  const a = 6 + (n * 5 % 3), b = 7 + n * 3 % 2
  box('fleece', s * (bulge + jitter(n) * .6), y + jitter(n + 7), z + jitter(n + 3), a, b, 8)
  n++
 }
 for (const x of [-7, 0, 7]) for (const z of [-8, -1, 6, 13, 18]) {
  box('fleece', x + jitter(n), (z > 14 ? 34 : 37) + jitter(n + 2), z, 8, 6 + n % 2, 8)
  n++
 }
 for (const x of [-8, 0, 8]) for (const y of [19, 25, 31]) {
  box('fleece', x + jitter(n), y + jitter(n + 4), 21 - Math.abs(y - 24) * .2, 8, 8, 6)
  box('fleece', x * .9, y - 1 + jitter(n + 1), -12, 8, 8, 7)
  n++
 }
 for (const s of sides) {
  box('fleece', s * 16, 25, 5, 5, 15, 13)
  box('fleece', s * 14.6, 18, -5, 5, 10, 9)
  within([s * 18.8, 25, 5], {yaw: -s * 90}, () => {
   box('bolt', 2, 4, 0, 4, 6, 1, {roll: -24})
   box('bolt', 0, 0, 0, 8, 3, 1, {roll: 16})
   box('bolt', -2, -4, 0, 3, 6, 1, {roll: -24})
  })
  within([s * 17.4, 18, -5], {yaw: -s * 90}, () => {
   box('bolt', 1, 2, 0, 2, 4, 1, {roll: -24})
   box('bolt', 0, 0, 0, 5, 2, 1, {roll: 16})
   box('bolt', -1, -2, 0, 2, 4, 1, {roll: -24})
  })
 }

 bone('collar', 0, 24, -15)
 for (const s of sides) box('navy', s * 6, 20, -16.2, 14, 3, 2, {roll: s * 22})
 within([0, 16.5, -17.5], {roll: 45}, () => {
  box('gold', 0, 0, 0, 9, 9, 2)
  box('navy', 0, 0, -.6, 6, 6, 2)
 })
 within([0, 16.5, -19.3], {}, () => {
  box('bolt', .8, 1.4, 0, 2, 3, 1, {roll: -24})
  box('bolt', 0, 0, 0, 4, 1, 1, {roll: 16})
  box('bolt', -.8, -1.4, 0, 2, 3, 1, {roll: -24})
 })

 bone('head', 0, 31, -13)
 box('ink', 0, 30.5, -18, 12, 12, 10)
 box('ink', 0, 26.5, -23.5, 9, 6, 4)
 box('ink+slots:1:2,1,1,1', 0, 25.4, -25.2, 7, 3, 2)
 for (const s of sides) {
  box('glow', s * 3.6, 32.4, -23.2, 3, 4, 1)
  box('ink', s * 8.5, 32, -15, 7, 3, 4, {roll: -s * 16})
 }
 for (const [x, y, z, w, h, d] of [[0, 38.5, -18, 11, 6, 10], [-5, 37.5, -20, 6, 5, 7], [5, 37.5, -20, 6, 5, 7], [0, 37.4, -23, 7, 4, 4], [0, 41.5, -15, 8, 5, 8]]) box('fleece', x, y, z, w, h, d)
 for (const s of sides) {
  const turns = 9
  let x = s * 8, y = 38
  for (let i = 0; i < turns; i++) {
   const angle = (62 - i * 47) * Math.PI / 180, length = [5, 6, 6, 5, 5, 4, 4, 3, 2][i], thick = [6, 5, 5, 5, 4, 4, 3, 3, 2][i]
   const dx = s * Math.cos(angle), dy = Math.sin(angle)
   box('gold', x + dx * length / 2, y + dy * length / 2, -17 - i * .45, length + 2, thick, thick + 1, {roll: Math.atan2(dy, dx) * 180 / Math.PI})
   x += dx * length
   y += dy * length
  }
 }

 for (const s of sides) for (const [name, z] of [['front', -6], ['rear', 13]]) {
  bone('leg_' + name + '_' + side(s), s * 8, 15, z)
  box('wool', s * 8, 12, z, 8, 7, 8)
  box('cream', s * 8, 7, z, 6, 9, 6)
  box('ink+toes:1', s * 8, 1.5, z, 7, 3, 7)
 }
 bone('tail', 0, 28, 22)
 box('fleece', 0, 27, 25.5, 6, 8, 5, {pitch: 14})
}

{
 const {bone, box, within, goggle} = creature('copilot_corgi', {
  story: 'A corgi keeps the second seat warm on every flight. It has logged nine hundred hours and slept through most of them.',
  role: 'Creature', health: 20, collision: {width: 1, height: 1.7}, yaw: .66, pitch: .2
 })
 bone('heart', 0, 11, 2, null)
 box('orange', 0, 12, 4, 13, 11, 20)
 box('cream', 0, 7, 2, 4, 4, 18)
 box('cream', 0, 13.5, -8, 12, 9, 6)
 box('cream', 0, 8, -8.5, 4, 5, 6)
 box('navy+bolt:02', 0, 13, 1, 15, 9, 13)
 box('navy', 0, 18, 1, 11, 2, 13)
 box('gold', 0, 13.2, -4.5, 16, 10, 2)
 box('gold', 0, 13.2, 6.5, 16, 10, 2)
 box('cream', 0, 8, 1, 16, 2, 13)
 box('knit', 0, 17, -9, 14, 5, 10)
 box('knit', 0, 15, -14, 6, 5, 3)
 bone('scarf', 0, 14, -14)
 box('knit', 0, 10.5, -14.4, 4, 8, 2)
 box('cream', 0, 6.2, -14.4, 4, 1, 2)

 bone('head', 0, 19, -9)
 box('leather', 0, 26, -11, 15, 12, 12)
 box('leather', 0, 32.4, -10.5, 11, 2, 10)
 box('orange+blaze:1', 0, 24.5, -17, 13, 10, 3)
 box('cream', 0, 21, -20.5, 8, 5, 6)
 box('ink', 0, 23.6, -23, 4, 2, 2)
 for (const s of sides) {
  box('cream', s * 5.5, 20.5, -16.5, 4, 5, 5)
  box('ink+glint:1', s * 4.4, 25.3, -18.4, 2, 3, 1)
  box('leather', s * 8, 21.5, -11, 2, 11, 9)
  box('leather', s * 8.4, 15.8, -11.5, 2, 3, 5)
  box('gold', s * 9, 19, -11, 2, 4, 4)
  goggle([s * 4.1, 31.5, -16.6], {pitch: 18, yaw: -s * 8}, 6, 1)
 }
 box('leather', 0, 31.5, -16, 14, 3, 2)
 for (const s of sides) {
  bone('ear_' + side(s), s * 6, 32, -8, 'head')
  within([s * 6.5, 32, -8], {roll: -s * 14}, () => {
   // The ear thins toward its tip, so the steps never share a face and need no inflation.
   box('orange', 0, 2.5, 0, 8, 6, 3)
   box('orange', 0, 6.5, .5, 6, 3, 2)
   box('orange', 0, 8.8, 1, 3, 2, 1)
   box('pink', 0, 3, -1.6, 5, 5, 1)
   box('pink', 0, 6.4, -.9, 3, 2, 1)
  })
 }
 bone('jaw', 0, 18.6, -17, 'head')
 box('cream', 0, 17.6, -19.5, 6, 2, 5)
 bone('tongue', 0, 18.6, -20, 'jaw')
 box('pink', 0, 18.8, -22, 4, 1, 4)
 box('pink', 0, 16.8, -24, 4, 4, 1)

 for (const s of sides) for (const [name, z] of [['front', -7], ['rear', 11]]) {
  bone('leg_' + name + '_' + side(s), s * 4.2, 9, z)
  box(name === 'rear' ? 'orange' : 'cream', s * 4.4, 7, z, 5, 7, 6)
  box('cream', s * 4.4, 3.5, z, 4, 4, 5)
  box('cream+toes:1', s * 4.4, 1.5, z - .8, 5, 3, 7)
 }
 bone('tail', 0, 15, 13)
 box('orange', 0, 16.5, 15, 5, 5, 4, {pitch: -20})
 box('cream', 0, 18, 17, 4, 4, 3, {pitch: -20})
}

{
 const {bone, box, hull, hoop, within} = creature('postbox_strider', {
  story: 'A postbox grew tired of waiting for letters. It now walks the quay on four legs and opens its door to anyone with a stamp.',
  role: 'Creature', health: 34, collision: {width: 1.4, height: 2.3}, yaw: .6, pitch: .18
 })
 bone('heart', 0, 16, 0, null)
 box('red+bolt:023', 0, 20, 2, 20, 13, 20)
 hull({z: 2, d: 18, y: 27, W: 9, H: 11, c: 4, split: 2, upper: 'cream', lower: null})
 hull({z: -9, d: 5, y: 27, W: 11, H: 12, c: 5, split: 2, lower: null})
 hull({z: 11, d: 4, y: 27, W: 10, H: 11, c: 4, split: 2, lower: null})
 box('red', 0, 20, -9, 22, 13, 5)
 box('navy', 0, 13.5, 1, 16, 2, 18)
 box('ink', 0, 30, -10.8, 17, 10, 3)
 for (const s of sides) box('glow', s * 4, 30, -12.2, 3, 6, 1)
 box('cream', 0, 24.6, -12, 22, 3, 4)
 hoop({z: 3, d: 4, y: 27, W: 10, H: 12, c: 4, drop: 2}, 'leather')
 box('navy', 0, 39, -4, 8, 2, 6)
 box('gold', 0, 40, -4, 4, 2, 4)
 for (const s of sides) box('gold', s * 10.5, 26, 3, 2, 4, 6)

 box('ink', 0, 18.5, -11.2, 15, 8, 1)

 bone('door', 0, 14.5, -11.5)
 box('red', 0, 18.5, -12.5, 18, 9, 2)
 box('cream+envelope:1', 0, 18.5, -13.6, 11, 7, 1)
 bone('letter', 0, 18, -8)
 box('cream+envelope:13', 0, 18, -8.5, 11, 7, 1)

 bone('flag', 12, 29, -5)
 box('navy', 12.4, 29, -5, 4, 5, 5)
 box('gold', 14.4, 29, -5, 1, 2, 2)
 box('red', 12.8, 37, -5, 2, 13, 2)
 box('red', 12.8, 41, -.5, 2, 7, 9)

 for (const s of sides) for (const e of sides) {
  const name = (e < 0 ? 'front_' : 'rear_') + side(s)
  bone('leg_' + name, s * 7, 14, 1 + e * 7)
  within([s * 7, 14, 1 + e * 7], {roll: s * 9, pitch: e * 8}, () => {
   box('navy', 0, -2.5, 0, 5, 7, 5)
   box('navy', 0, -6, 0, 4, 4, 4)
  })
  const x = s * 8.4, z = 1 + e * 8.2
  box('cream', x, 4.6, z, 6, 6, 6)
  box('ink+toes:1', x, 1.5, z - .6, 7, 3, 8)
 }
}

{
 const {bone, box, within} = creature('parcel_mouse', {
  story: 'A mouse delivers the smallest parcels to the smallest doors. Return postage is one crumb of cheese.',
  role: 'Creature', health: 8, collision: {width: .7, height: .9}, yaw: .78, pitch: .24
 })
 bone('heart', 0, 6, 4, null)
 box('fur', 0, 6.5, 2, 9, 8, 12)
 box('fur', 0, 6.2, 8, 7, 7, 4)
 box('cream', 0, 3, 1, 7, 2, 11)
 box('leather', 0, 6.8, 2, 10, 9, 2)
 bone('pack', 0, 11, 4)
 box('cream+airmail+string:4+bolt:02', 0, 14, 5, 10, 8, 9)
 for (const s of sides) box('leather', s * 3, 14.1, 5, 2, 9, 10)
 box('gold', 0, 11, .2, 3, 2, 1)

 bone('head', 0, 8, -4)
 box('fur', 0, 9.5, -7.5, 8, 7, 7)
 box('fur', 0, 8, -12, 5, 4, 3)
 box('pink', 0, 9, -13.6, 2, 2, 1)
 for (const s of sides) {
  box('ink+glint:1', s * 2.8, 10.6, -11, 2, 3, 1)
  box('pink', s * 4, 7.5, -9.6, 1, 2, 2)
  for (const e of sides) box('cream', s * 4, 7.8 + e * .7, -12.6, 4, 0, 1, {roll: s * e * 10})
 }
 box('navy', 0, 15, -8, 7, 3, 6)
 box('gold', 0, 13.6, -8, 8, 1, 7)
 box('navy', 0, 16.8, -7.8, 8, 1, 7, {pitch: 6})
 box('bolt', 0, 15.2, -11.2, 1, 2, 1)
 box('ink', 0, 13.4, -12, 6, 1, 2, {pitch: 6})
 for (const s of sides) {
  bone('ear_' + side(s), s * 4, 13, -5, 'head')
  within([s * 7.4, 15.5, -5], {yaw: -s * 12}, () => {
   box('fur', 0, 0, 0, 8, 6, 2)
   box('fur', 0, 0, 0, 6, 8, 2)
   box('pink', 0, 0, -.8, 6, 4, 1)
   box('pink', 0, 0, -.8, 4, 6, 1)
  })
 }
 bone('letter', 0, 7, -13, 'head')
 box('cream+envelope:13', 0, 4.2, -14, 9, 6, 1, {pitch: -8})

 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.2, 3.5, z)
  box('fur', s * 3.4, 2.8, z, 3, 3, 4)
  box('pink', s * 3.4, .6, z - 1, 3, 1, 4)
 }
 const path = [[0, 5, 9.5, 0, 0], [0, 4, 14, 14, 24], [1, 4, 18, 48, 40], [4, 6, 21, 20, -20], [5, 9, 24.5, 4, -60]]
 path.forEach(([x, y, z], i) => {
  const next = path[i + 1] ?? [5, 9.5, 29]
  const step = next.slice(0, 3).map((v, k) => v - path[i][k]), length = Math.hypot(...step)
  bone('tail_' + i, x, y, z, i ? 'tail_' + (i - 1) : 'heart')
  within([x, y, z], {yaw: Math.atan2(step[0], step[2]) * 180 / Math.PI}, () =>
   box('pink', 0, step[1] / 2, Math.hypot(step[0], step[2]) / 2, i < 3 ? 2 : 1, i < 3 ? 2 : 1, Math.round(length) + 1, {pitch: -Math.asin(step[1] / length) * 180 / Math.PI}))
 })
}

{
 const {bone, box, within} = creature('letter_wren', {
  story: 'An express letter folded itself into wings. It reaches the far islands before the ink is dry.',
  role: 'Creature', health: 6, collision: {width: .8, height: .9}, yaw: .74, pitch: .5, floats: true
 })
 bone('heart', 0, 20, 0, null)
 box('leather', 0, 20, 1, 8, 7, 11)
 box('red', 0, 17.2, 1, 6, 2, 9)
 box('leather', 0, 20, 7.5, 6, 5, 4)
 box('cream+envelope:4', 0, 23.5, 1.5, 5, 1, 6)
 box('knit', 0, 20.5, -5, 9, 6, 3)
 for (const s of sides) {
  box('bill', s * 2, 15.6, 3, 1, 2, 1)
  box('bill', s * 2, 14.6, 2.2, 2, 1, 3)
 }
 bone('head', 0, 21, -6)
 box('ink+eyes:02:0,1,3,2+eyes:1:3,1,3,2', 0, 22, -9, 8, 7, 7)
 box('leather', 0, 26, -8.6, 9, 2, 8)
 box('leather', 0, 27.4, -8, 6, 1, 5)
 for (const s of sides) box('gold', s * 4.3, 23.2, -5.6, 1, 6, 2)
 box('bill', 0, 21, -14, 4, 3, 4)
 box('bill', 0, 20.4, -16.5, 2, 2, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 3.5, 23, 0)
  within([s * 3.5, 23, 0], {roll: s * 12}, () => {
   box('cream+airmail:45:2', s * 7, 0, 1, 13, 1, 12)
   box('cream', s * 1.5, -.6, 0, 4, 2, 8)
  })
  const reach = Math.cos(Math.PI / 15) * 13, rise = Math.sin(Math.PI / 15) * 13
  bone('tip_' + side(s), s * (3.5 + reach), 23 + rise, 0, 'wing_' + side(s))
  within([s * (3.5 + reach), 23 + rise, 0], {roll: s * 24, yaw: -s * 16}, () => {
   box('cream+airmail:45:2', s * 5.5, 0, 1, 12, 1, 10)
   box('cream+airmail:45:1', s * 13.5, 0, 2.2, 5, 1, 6)
  })
 }
 bone('tail', 0, 20.5, 9)
 for (const i of [-1, 0, 1]) within([0, 20.5, 9], {yaw: i * 20, pitch: -6}, () => {
  box(i ? 'cream' : 'red', 0, i ? 0 : .6, 5, 3, 1, 10)
  box('red', 0, i ? 0 : .6, 10.5, 3, 1, 3)
 })
}

{
 const {bone, box, within, hull, hoop, goggle} = creature('tempest_ray', {
  story: 'A ray rides the front edge of every storm with the overnight mail on its back. The lamp on its tail warns whoever flies behind.',
  role: 'Creature', health: 48, collision: {width: 2, height: 1.6}, yaw: .62, pitch: .5, floats: true
 })
 const back = {upper: 'navy', split: 1}
 bone('heart', 0, 28, 0, null)
 hull({z: -5, d: 20, y: 28, W: 13, H: 9, c: 3, ...back})
 hull({z: 11, d: 14, y: 28, W: 11, H: 8, c: 3, ...back})
 hull({z: 21, d: 8, y: 28, W: 8, H: 6, c: 2, ...back})
 hoop({z: 6, d: 3, y: 28, W: 14, H: 10, c: 3}, 'leather')
 box('gold', 0, 38, 6, 5, 2, 5)
 box('cream+airmail+string:4+bolt:02', 0, 40, -5, 14, 7, 13)
 box('red', 0, 45, -4, 10, 4, 8)
 box('leather', 0, 41, -5, 15, 8, 2)
 within([0, 35, 16], {pitch: 34}, () => {
  box('red', 0, 4, 0, 3, 8, 9)
  box('cream', 0, 9, 1, 3, 4, 6)
 })

 bone('head', 0, 28, -14)
 hull({z: -19, d: 11, y: 28, W: 12, H: 8, c: 3, ...back})
 hull({z: -26, d: 5, y: 28, W: 10, H: 6, c: 2, ...back})
 box('ink', 0, 26.5, -28.4, 15, 3, 1)
 for (const s of sides) {
  box('ink+eyes:02:0,1,4,2', s * 12, 29, -20, 2, 8, 9)
  goggle([s * 5.6, 37, -22], {pitch: 34, yaw: -s * 8}, 7, 2)
 }
 box('leather', 0, 36, -20, 24, 2, 4)
 for (const s of sides) {
  bone('horn_' + side(s), s * 9, 27, -27, 'head')
  within([s * 9, 27, -27], {yaw: s * 8, pitch: -8}, () => {
   box('navy', 0, 0, -4, 5, 4, 9)
   box('red', 0, 0, -10.5, 4, 3, 5)
   box('gold', 0, 0, -14, 4, 4, 3)
  })
 }

 for (const s of sides) {
  bone('wing_' + side(s), s * 11, 28, 0)
  within([s * 11, 28, 0], {roll: s * 6, yaw: -s * 6}, () => {
   box('navy+bolt:4', s * 10, 0, 0, 20, 4, 28)
   box('cream', s * 10, -2, 1, 18, 2, 24)
   box('gold', s * 10, 0, -15, 20, 5, 3)
  })
  const a = [s * (11 + 19 * .989), 30, 2]
  bone('mid_' + side(s), ...a, 'wing_' + side(s))
  within(a, {roll: s * 12, yaw: -s * 16}, () => {
   box('red', s * 1, 0, -1, 4, 5, 26)
   box('fin', s * 9, 0, 0, 14, 3, 22)
   box('gold', s * 9, 0, -11.5, 14, 4, 3)
  })
  const b = [s * (30 + 15), 33, 6]
  bone('tip_' + side(s), ...b, 'mid_' + side(s))
  within(b, {roll: s * 18, yaw: -s * 28}, () => {
   box('navy', s * 5, 0, 1, 11, 3, 15)
   box('navy', s * 13, 0, 3, 7, 2, 10)
   box('gold', s * 17.5, 0, 4, 4, 3, 6)
  })
 }

 const links = [[25, 'navy', 6], [34, 'red', 5], [43, 'cream', 4], [52, 'red', 4]]
 links.forEach(([z, paint, n], i) => {
  bone('tail_' + i, 0, 28, z, i ? 'tail_' + (i - 1) : 'heart')
  box(paint, 0, 28, z + 4.5, n, n, 10)
  box('gold', 0, 28, z + .5, n + 1, n + 1, 2)
 })
 bone('lamp', 0, 27, 60, 'tail_3')
 box('gold', 0, 28, 61, 5, 5, 3)
 box('ink', 0, 24, 61, 2, 5, 2)
 box('ink', 0, 21, 61, 8, 2, 8)
 box('glow', 0, 17, 61, 6, 6, 6)
 for (const x of sides) for (const z of sides) box('ink', x * 3.1, 17, 61 + z * 3.1, 1, 6, 1)
 box('ink', 0, 13, 61, 8, 2, 8)
}

{
 const {bone, box, within, drum, goggle} = creature('balloon_octopus', {
  story: 'The head of the sorting room fills its own head with warm air. Eight arms stamp, weigh, tie and file at the same time.',
  role: 'Creature', health: 36, collision: {width: 1.7, height: 3.6}, yaw: .5, pitch: .16, floats: true
 })
 const gores = ['red', 'cream']
 bone('heart', 0, 30, 0, null)
 drum('red', [0, 24.5, 0], 20, 9)
 drum('navy', [0, 20, 0], 16, 2)
 box('ink+eyes:1:4,3,5,2', 0, 24.5, -9.6, 15, 8, 2)
 drum('gold', [0, 30, 0], 23, 3)
 for (const s of sides) goggle([s * 5.6, 31.5, -12.6], {pitch: 12, yaw: -s * 10}, 7, 2)

 bone('balloon', 0, 31, 0)
 for (const [y, W, h] of [[33, 24, 4], [37, 29, 4], [44, 32, 10], [51, 29, 4], [55, 24, 4], [58.5, 17, 3]]) drum(gores, [0, y, 0], W, h)
 drum('navy', [0, 40.5, 0], 33, 2)
 for (const s of sides) box('navy+bolt:02', s * 16.4, 44.5, 0, 2, 12, 10)
 drum('navy', [0, 61, 0], 13, 3)
 drum('gold', [0, 63, 0], 7, 2)
 box('gold', 0, 65, 0, 3, 3, 3)

 for (let i = 0; i < 8; i++) {
  const yaw = 22.5 + 45 * i, a = yaw * Math.PI / 180, out = r => [-Math.sin(a) * r, -Math.cos(a) * r]
  const at = (r, y) => [out(r)[0], y, out(r)[1]]
  bone('arm_' + i, ...at(6, 20))
  within(at(6, 20), {yaw, pitch: 40}, () => {
   box('red', 0, -4, 0, 5, 9, 5)
   box('cream', 0, -4.5, 2.4, 3, 7, 1)
  })
  bone('bend_' + i, ...at(11.5, 13.5), 'arm_' + i)
  within(at(11.5, 13.5), {yaw, pitch: 14}, () => {
   box('red', 0, -3.5, 0, 4, 8, 4)
   box('cream', 0, -3.5, 2, 2, 6, 1)
  })
  bone('curl_' + i, ...at(13.4, 6), 'bend_' + i)
  within(at(13.4, 6), {yaw}, () => {
   box('red', 0, -.6, -2.2, 3, 3, 7, {pitch: 16})
   box('gold', 0, 1.4, -6, 3, 4, 2, {pitch: 16})
   if (i === 0) box('cream+envelope:13', 0, 5, -7.5, 11, 7, 1, {pitch: 8})
   if (i === 6) {
    box('wood', 0, 5, -7, 3, 5, 3)
    box('navy', 0, 2, -7, 7, 2, 7)
    box('red', 0, .6, -7, 6, 1, 6)
   }
   if (i === 2) box('cream+airmail+string:4', 0, 5.5, -7, 8, 7, 8)
   if (i === 5) {
    box('ink', 0, 8.5, -7, 6, 1, 6)
    box('glow', 0, 5.5, -7, 5, 5, 5)
    box('ink', 0, 2.5, -7, 6, 1, 6)
   }
  })
 }
}

{
 const {bone, box, within, drum} = creature('beacon_tortoise', {
  story: 'The quay lighthouse is a hundred years old and walks to wherever the fog is. Its keeper lives underneath and wears a rain hat.',
  role: 'Creature', health: 80, collision: {width: 2.2, height: 4.2}, yaw: .62, pitch: .18
 })
 const slab = (paint, y, W, h, D, cut) => {
  box(paint, 0, y, 2, W, h, D - cut)
  box(paint, 0, y, 2, W - cut, h, D)
 }
 bone('heart', 0, 15, 2, null)
 slab('pleat', 10.5, 28, 5, 34, 8)
 slab('gold', 14, 38, 3, 44, 10)
 slab('navy', 18, 36, 6, 42, 10)
 slab('navy', 23, 31, 5, 36, 10)
 slab('navy', 27, 25, 4, 29, 9)
 for (const s of sides) {
  box('red+bolt:02', s * 17.6, 18.6, 2, 3, 9, 13)
  for (const z of [-11, 15]) box('navy', s * 16.6, 19, z, 4, 6, 8)
  box('leather', s * 14.6, 23, -8, 4, 7, 3)
  box('leather', s * 14.6, 23, 12, 4, 7, 3)
 }
 box('navy', 0, 19, 22, 13, 7, 4)
 box('navy', 0, 23.5, 18.5, 11, 6, 4)

 bone('tower', 0, 28, 3)
 drum('gold', [0, 30, 3], 20, 3)
 for (const [i, W] of [18, 17, 16, 15].entries()) drum(i % 2 ? 'cream' : 'red', [0, 34 + i * 5, 3], W, 5)
 box('ink', 0, 34.5, -6.2, 6, 7, 1)
 box('timber', 0, 34, -6.6, 4, 6, 1)
 box('ink', 0, 44.5, -5.2, 4, 5, 1)
 box('glow', 0, 44.5, -5.6, 2, 3, 1)
 drum('navy', [0, 52.5, 3], 21, 2)
 for (let i = 0; i < 8; i++) within([0, 55, 3], {yaw: i * 45}, () => {
  box('gold', 0, 0, -9.4, 1, 4, 1)
  box('ink', 0, 1.5, -9.2, 7, 1, 1)
 })
 for (let i = 0; i < 4; i++) within([0, 59, 3], {yaw: 45 + i * 90}, () => box('ink', 0, 0, -7.2, 2, 11, 2))
 drum('red', [0, 65.5, 3], 19, 3)
 drum('red', [0, 68.5, 3], 14, 3)
 drum('red', [0, 71, 3], 8, 2)
 box('gold', 0, 73.5, 3, 3, 4, 3)
 bone('lamp', 0, 58, 3, 'tower')
 box('gold', 0, 54.5, 3, 8, 2, 8)
 box('glow', 0, 59, 3, 8, 8, 8)
 for (const s of sides) box('gold', s * 4.2, 59, 3, 1, 8, 7)

 bone('neck', 0, 15, -18)
 box('cream', 0, 15, -22, 10, 9, 10, {pitch: 14})
 box('knit', 0, 16.4, -23, 13, 5, 8, {pitch: 18})
 box('knit', 5, 12, -27.5, 4, 8, 2, {roll: 6})
 bone('head', 0, 19, -26, 'neck')
 box('cream', 0, 21, -31, 13, 11, 12)
 box('cream', 0, 19, -38, 11, 7, 4)
 box('leather', 0, 16.4, -39, 10, 1, 3)
 for (const s of sides) {
  box('ink+eyes:02:0,2,3,1', s * 6.4, 22.5, -33.5, 1, 5, 4)
  box('ink', s * 2.4, 21, -40, 1, 1, 1)
 }
 box('gold', 0, 26.5, -30, 19, 2, 20, {pitch: 6})
 box('gold', 0, 29.5, -29.5, 13, 5, 13)
 box('gold', 0, 32.4, -29.5, 9, 2, 9)
 box('red', 0, 27.9, -29.5, 14, 2, 14)
 box('navy+bolt:1:0', 0, 30.4, -36.2, 6, 7, 1)

 bone('bell', 0, 12, -28, 'neck')
 box('leather', 0, 11.6, -28, 2, 3, 2)
 box('gold', 0, 8.8, -28, 6, 5, 6)
 box('gold', 0, 6, -28, 8, 1, 8)

 for (const s of sides) for (const [name, z] of [['front', -11], ['rear', 15]]) {
  bone('leg_' + name + '_' + side(s), s * 13, 12, z)
  box('cream', s * 14, 7, z, 10, 8, 10)
  box('ink+toes:1', s * 14, 1.5, z - .6, 11, 3, 12)
 }
 bone('tail', 0, 12, 22)
 box('cream', 0, 11, 25, 5, 5, 7, {pitch: 18})
}

{
 const {bone, box, within, hull, hoop, goggle} = creature('dynamo_beetle', {
  story: 'A beetle swallowed the quay generator and never needed lunch again. Wind the key before long flights.',
  role: 'Creature', health: 44, collision: {width: 1.9, height: 1.9}, yaw: .9, pitch: .44
 })
 bone('heart', 0, 13, 4, null)
 box('ink', 0, 11, 9, 24, 7, 28)
 box('leather', 0, 8, 8, 16, 3, 22)
 box('glow', 0, 17.5, 9, 13, 7, 22)
 for (const z of [0, 6, 12, 18]) box('gold', 0, 17, z, 16, 8, 2)
 hull({z: -10, d: 13, y: 15, W: 15, H: 12, sag: 9, c: 4, split: 2, upper: 'navy', lower: 'ink'})
 hoop({z: -4.5, d: 3, y: 15, W: 16, H: 13, c: 4, drop: 3}, 'gold')
 box('navy+bolt:4', 0, 27.4, -11, 10, 2, 10)

 for (const s of sides) {
  bone('wing_' + side(s), s * 3, 22, 4)
  box('cream+airmail:45:2', s * 6, 22, 12.5, 11, 1, 19)
  bone('shell_' + side(s), s * 3, 28, -3)
  box('red+bolt:4', s * 6, 26, 10, 12, 4, 26)
  box('red', s * 12, 24.2, 11.5, 8, 3, 23, {roll: -s * 45})
  box('red+bolt:02', s * 14.6, 18.5, 11, 3, 10, 24)
  box('cream+airmail:02', s * 14.9, 13.4, 11, 3, 2, 24)
  box('red', s * 7, 22, 24.4, 12, 8, 3)
  box('cream', s * 1.4, 28, 10, 2, 1, 26)
  box('gold', s * 11, 27, -2, 6, 3, 3)
 }
 bone('key', 0, 18, 27)
 box('gold', 0, 18, 28, 3, 3, 6)
 for (const s of sides) {
  box('gold', s * 5, 18, 32.5, 3, 8, 2)
  for (const e of sides) box('gold', s * 3, 18 + e * 3.6, 32.5, 6, 2, 2)
 }
 box('gold', 0, 18, 31.5, 4, 3, 3)

 bone('head', 0, 14, -16)
 box('ink', 0, 14, -20, 17, 11, 9)
 box('navy', 0, 19, -19.5, 13, 3, 8)
 box('ink', 0, 10.5, -25, 11, 4, 3)
 for (const s of sides) {
  box('glow', s * 5.4, 14.5, -24.2, 4, 5, 1)
  goggle([s * 5.2, 22.4, -21], {pitch: 28, yaw: -s * 10}, 6, 2)
 }
 within([0, 17.5, -24], {pitch: 8}, () => {
  box('gold', 0, 0, -4, 6, 6, 11)
  within([0, 0, -8], {pitch: 26}, () => {
   box('gold', 0, 0, -4, 5, 5, 11)
   within([0, 0, -8], {pitch: 26}, () => {
    box('gold', 0, 0, -3, 4, 4, 8)
    for (const s of sides) within([0, 0, -6], {yaw: -s * 40}, () => {
     box('gold', 0, 0, -4, 3, 3, 9)
     box('gold', 0, 2, -8.5, 3, 6, 3)
    })
   })
  })
 })
 for (const s of sides) {
  bone('feeler_' + side(s), s * 7, 19, -23, 'head')
  within([s * 7, 19, -23], {yaw: -s * 46, pitch: 24}, () => {
   box('ink', 0, 0, -5, 2, 2, 10)
   box('bolt', 0, 0, -11, 3, 3, 3)
  })
  bone('jaw_' + side(s), s * 5, 9.5, -25, 'head')
  within([s * 5, 9.5, -25], {yaw: -s * 10}, () => {
   box('navy', 0, 0, -3, 3, 3, 7)
   box('navy', -s * 2, 0, -6, 4, 3, 3)
  })
  for (const [i, [z, yaw]] of [[-9, 26], [5, -4], [18, -30]].entries()) {
   bone('leg_' + i + '_' + side(s), s * 12, 9, z)
   within([s * 12, 9, z], {yaw: s * yaw}, () => {
    box('navy', s * 5, 2, 0, 12, 5, 5, {roll: s * 18})
    box('gold', s * 10.6, 3.6, 0, 4, 5, 6)
    box('navy', s * 12, -2.4, 0, 4, 9, 4, {roll: s * 14})
    box('ink', s * 13.6, -7.6, 0, 6, 2, 5)
   })
  }
 }
}

{
 const {bone, box, within} = creature('mailbag_basset', {
  story: 'A basset hound carries the heavy second-class bags. It walks slowly and has never lost a letter, because it can smell every address.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.4}, yaw: .7, pitch: .2
 })
 bone('heart', 0, 9, 2, null)
 box('orange', 0, 10, 3, 11, 9, 24)
 box('leather', 0, 15, 4, 9, 1, 16)
 box('cream', 0, 8.5, -8.5, 9, 6, 4)
 box('cream', 0, 5.5, 3, 7, 1, 18)
 box('navy', 0, 15.5, 2, 12, 1, 6)
 bone('bags', 0, 15, 2)
 for (const s of sides) {
  box('red+bolt:02', s * 7, 11, 2, 3, 7, 9)
  box('red', s * 7.2, 14, 2, 4, 2, 10)
  box('gold', s * 8.8, 13, 2, 1, 2, 2)
 }
 bone('head', 0, 14, -9)
 box('orange', 0, 17, -14, 9, 8, 9)
 box('cream+blaze:1', 0, 17.5, -18.6, 7, 6, 1)
 box('cream', 0, 14.5, -20.5, 6, 5, 6)
 box('ink', 0, 16.5, -23.8, 3, 2, 1)
 box('pink', 0, 12.4, -21, 3, 1, 3)
 for (const s of sides) box('ink+glint:1', s * 2.6, 18.5, -19.2, 2, 2, 1)
 box('navy', 0, 22, -14, 8, 2, 7)
 box('navy', 0, 21.5, -18.5, 8, 1, 3)
 box('gold', 0, 22.2, -17.8, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 19.5, -13, 'head')
  box('leather', s * 5.5, 14.5, -13, 1, 10, 5)
  box('leather', s * 5.5, 9.5, -13, 1, 1, 3)
 }
 for (const s of sides) for (const [name, z] of [['front', -6], ['rear', 11]]) {
  bone('leg_' + name + '_' + side(s), s * 3.8, 6, z)
  box('orange', s * 3.8, 4, z, 4, 4, 4)
  box('cream+toes:1', s * 3.8, 1, z - .6, 5, 2, 5)
 }
 bone('tail', 0, 13, 15)
 within([0, 13, 15], {pitch: 35}, () => {
  box('orange', 0, 0, 3, 2, 2, 6)
  box('cream', 0, 0, 7, 2, 2, 2)
 })
}

{
 const {bone, box, within, goggle} = creature('cloud_samoyed', {
  story: 'A samoyed flies weather reconnaissance in a leather cap. Pilots trust its reports because it only smiles at good ones.',
  role: 'Creature', health: 22, collision: {width: 1, height: 1.9}, yaw: .66, pitch: .2
 })
 bone('heart', 0, 12, 2, null)
 box('fur', 0, 13, 3, 13, 11, 20)
 box('fur', 0, 15, -7, 15, 12, 5)
 box('cream', 0, 7.5, 3, 9, 1, 16)
 box('red+bolt:02', 0, 13.5, 1, 14, 9, 5)
 box('leather', 0, 18.6, 1, 6, 1, 7)
 box('gold', 0, 18.6, 1, 2, 2, 2)
 bone('scarf', 0, 16, -10)
 box('knit', 0, 16.5, -10, 12, 3, 2)
 box('knit', 3, 12, -10.6, 4, 7, 2)

 bone('head', 0, 19, -8)
 box('fur', 0, 23, -12, 12, 10, 10)
 box('fur', 0, 20.5, -19, 6, 4, 5)
 box('ink', 0, 22, -21.6, 2, 2, 1)
 box('ink', 0, 19.6, -21.6, 3, 1, 1)
 for (const s of sides) {
  box('ink+glint:1', s * 3, 24, -17.4, 2, 2, 1)
  box('fur', s * 6.5, 21.5, -12, 2, 6, 8)
 }
 box('leather', 0, 28.6, -11.5, 11, 2, 9)
 box('leather', 0, 27.6, -16.6, 12, 2, 1)
 for (const s of sides) goggle([s * 3.2, 28.6, -17.6], {pitch: 20, yaw: -s * 8}, 5, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4, 29, -10, 'head')
  box('fur', s * 4.5, 31.5, -10, 4, 5, 3)
  box('pink', s * 4.5, 31.5, -11.6, 2, 3, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 4.3, 9, z)
  box('fur', s * 4.3, 6, z, 5, 7, 5)
  box('cream+toes:1', s * 4.3, 1.5, z - .5, 5, 3, 6)
 }
 bone('tail', 0, 17, 12)
 within([0, 17, 12], {pitch: 40}, () => {
  box('fur', 0, 1, 3, 6, 5, 6)
  box('fur', 0, 3, 7, 5, 4, 4)
 })
}

{
 const {bone, box, within} = creature('homing_pigeon', {
  story: 'A pigeon flies the same route between two islands every day. It brings the reply back in a brass tube on its ankle.',
  role: 'Creature', health: 8, collision: {width: .6, height: .9}, yaw: .78, pitch: .24
 })
 bone('heart', 0, 9, 1, null)
 box('slate', 0, 10, 1, 8, 8, 11)
 box('slate', 0, 14.4, 2, 6, 1, 8)
 box('moss', 0, 13, -4, 7, 5, 3)
 box('slate', 0, 8, -4, 6, 4, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 4, 13, -1)
  box('slate', s * 4.6, 10.5, 2, 2, 6, 10)
  box('navy', s * 4.8, 10, 4, 2, 2, 6)
  box('ink', s * 4.6, 9.5, 8, 2, 3, 3)
  // Two dark bars across the folded wing, the mark of a rock pigeon.
  for (const z of [1, 3.5]) box('ink', s * 4.7, 11, z, 2, 3, 1)
 }
 bone('tail', 0, 11, 6)
 within([0, 11, 6], {pitch: 10}, () => {
  box('slate', 0, 0, 3.5, 6, 1, 7)
  box('ink', 0, 0, 7.5, 6, 1, 1)
 })
 bone('head', 0, 14, -4)
 box('moss', 0, 15.5, -5, 5, 4, 4)
 box('slate', 0, 19, -6, 5, 5, 5)
 for (const s of sides) box('ink+glint:02', s * 2.6, 19.5, -6.5, 1, 2, 2)
 box('ink', 0, 18.5, -9.5, 2, 1, 2)
 box('cream', 0, 19.5, -9, 2, 1, 1)
 box('red', 0, 22, -6, 5, 1, 5)
 box('red', 0, 21.6, -9, 4, 1, 2)
 box('gold', 0, 22.6, -6, 3, 1, 3)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 6, 1)
  box('pink', s * 2, 3.5, 1, 1, 5, 1)
  box('pink', s * 2, .5, 0, 3, 1, 4)
  if (s > 0) {
   box('gold', s * 2, 4, 1, 2, 3, 2)
   box('red', s * 2, 5.8, 1, 2, 1, 2)
  }
 }
}

{
 const {bone, box} = creature('stamp_frog', {
  story: 'A frog licks every stamp at the counter. It keeps one on its back for luck, and the glue has never run out.',
  role: 'Creature', health: 10, collision: {width: .8, height: .8}, yaw: .7, pitch: .32
 })
 bone('heart', 0, 5, 1, null)
 box('moss', 0, 5.5, 1, 12, 7, 12)
 box('cream', 0, 2.5, 0, 10, 1, 10)
 box('cream+airmail:4+bolt:4:2', 0, 9.3, 2, 8, 1, 8)
 box('leather', 0, 6, -2.5, 13, 2, 2)
 bone('head', 0, 8, -4)
 box('moss', 0, 10, -7, 12, 4, 6)
 for (const s of sides) {
  box('moss', s * 4, 12.5, -6.5, 4, 3, 4)
  box('ink+glint:1', s * 4, 13, -8.6, 2, 2, 1)
 }
 box('navy', 0, 13, -5, 4, 2, 4)
 box('gold', 0, 13, -7.1, 2, 1, 1)
 bone('jaw', 0, 8, -4, 'head')
 box('cream', 0, 7.5, -7.5, 11, 2, 6)
 box('pink', 0, 8.3, -8, 8, 1, 4)
 bone('tongue', 0, 8, -6, 'jaw')
 box('pink', 0, 8, -8, 2, 1, 4)
 box('pink', 0, 8, -10.5, 3, 1, 1)
 for (const s of sides) {
  bone('leg_front_' + side(s), s * 4.5, 4, -4)
  box('moss', s * 5, 2.5, -5, 3, 4, 3)
  box('moss', s * 5.5, .5, -6.5, 4, 1, 4)
  bone('leg_rear_' + side(s), s * 6, 5, 4)
  box('moss', s * 7, 3.5, 4.5, 3, 4, 7)
  box('moss', s * 7.5, .5, 1.5, 4, 1, 6)
 }
}

{
 const {bone, box, within} = creature('anchor_crab', {
  story: 'A crab guards the spare anchor of the quay. It drops it on any airship that tries to leave without signing out.',
  role: 'Creature', health: 18, collision: {width: 1.4, height: 1}, yaw: .6, pitch: .3
 })
 bone('heart', 0, 8, 0, null)
 box('red', 0, 9, 0, 16, 6, 12)
 box('red', 0, 12.5, 0, 12, 1, 9)
 for (const s of sides) box('red', s * 4.5, 13.4, -2.5, 2, 1, 2)
 box('red', 0, 11.5, -6.4, 10, 2, 1)
 box('cream', 0, 6, 0, 13, 1, 10)
 box('navy', 0, 13, 1, 6, 1, 5)
 box('gold', 0, 13.5, 1, 4, 1, 3)
 bone('eyes', 0, 12, -5)
 for (const s of sides) {
  box('red', s * 2.5, 14, -5, 1, 4, 1)
  box('ink+glint:1', s * 2.5, 16.5, -5.2, 2, 2, 2)
 }
 for (const s of sides) for (const [i, z] of [-3, 1, 5].entries()) {
  bone('leg_' + i + '_' + side(s), s * 7, 8, z)
  within([s * 7, 8, z], {roll: -s * 30, yaw: s * (i - 1) * 14}, () => box('red', s * 3, 0, 0, 7, 2, 2))
  box('red', s * 12.6 , 3.5, z + (i - 1) * 1.4, 2, 7, 2)
  box('ink', s * 12.6, .5, z + (i - 1) * 1.4, 2, 1, 2)
 }
 for (const s of sides) {
  const big = s > 0
  bone('claw_' + side(s), s * 6, 9, -5)
  box('red', s * 7.5, 9, -8, 2, 2, 5)
  box('red', s * 8, 9.5, -12, big ? 5 : 4, big ? 5 : 4, 4)
  box('cream', s * 8, 9.5, -14.6, big ? 4 : 3, 1, 1)
  if (big) {
   box('gold', 8, 15, -12, 2, 8, 2)
   box('gold', 8, 20, -12, 4, 2, 2)
   box('gold', 8, 17, -12, 6, 1, 2)
   box('gold', 8, 11, -12, 8, 2, 2)
   for (const e of sides) box('gold', 8 + e * 4, 12.5, -12, 2, 3, 2)
  }
 }
}

{
 const {bone, box, drum} = creature('zeppelin_jelly', {
  story: 'A jellyfish filled itself with warm air and joined the night post. Its basket is waterproof, which it mentions often.',
  role: 'Creature', health: 14, collision: {width: 1.1, height: 1.6}, yaw: .62, pitch: .24, floats: true
 })
 bone('heart', 0, 26, 0, null)
 drum('jelly', [0, 30, 0], 16, 8)
 drum('jelly', [0, 35.5, 0], 12, 3)
 drum('jelly', [0, 38, 0], 6, 2)
 drum('gold', [0, 26.5, 0], 17, 1)
 box('pink', 0, 25.5, 0, 10, 1, 10)
 box('jelly', 0, 30, -8.2, 8, 5, 1)
 for (const s of sides) box('ink+glint:1', s * 2.2, 30.5, -9, 2, 2, 1)
 box('pink', 0, 28.5, -8.9, 2, 1, 1)
 for (let i = 0; i < 6; i++) {
  const a = (i + .5) * Math.PI / 3, x = +(5.5 * Math.sin(a)).toFixed(2), z = +(5.5 * Math.cos(a)).toFixed(2)
  bone('tentacle_' + i, x, 25, z)
  box('jelly', x, 21, z, 2, 8, 2)
  bone('tip_' + i, x, 17, z, 'tentacle_' + i)
  box('pink', x, 13.5, z, 1, 7, 1)
 }
 bone('basket', 0, 25, 0)
 for (const s of sides) box('ink', s * 2.5, 21.5, 0, 1, 5, 1)
 box('leather', 0, 16.5, 0, 6, 5, 6)
 box('gold', 0, 19.2, 0, 7, 1, 7)
 box('cream+envelope:13', -1, 19.5, 0, 3, 3, 1)
 box('cream+airmail', 1.5, 20, .5, 2, 3, 2)
}

{
 const {bone, box, within, drum} = creature('harbor_otter', {
  story: 'An otter ties every airship to the quay with a knot from its grandmother. Nobody else can untie it, including the otter.',
  role: 'Creature', health: 14, collision: {width: .8, height: .9}, yaw: .66, pitch: .26
 })
 bone('heart', 0, 7, 3, null)
 box('wood', 0, 8, 3, 9, 8, 22)
 box('cream', 0, 4, 1, 7, 1, 16)
 box('navy', 0, 9, -6.5, 11, 7, 3)
 box('cream', 0, 12.6, -6.5, 11, 1, 3)
 box('red', 0, 6.6, -8.2, 3, 3, 1)
 bone('coil', 0, 12, 5)
 drum('rope', [0, 13.5, 5], 8, 3)
 box('ink', 0, 15.1, 5, 4, 1, 4)
 bone('head', 0, 10, -8)
 box('wood', 0, 12, -12, 8, 7, 8)
 box('cream', 0, 10.5, -16.5, 6, 4, 3)
 box('ink', 0, 12.2, -18.4, 3, 2, 1)
 for (const s of sides) {
  box('ink+glint:1', s * 2.4, 13.4, -16.4, 2, 2, 1)
  box('wood', s * 3.5, 16, -10, 2, 2, 2)
  for (const e of sides) box('cream', s * 4, 10.4 + e * .6, -17.2, 4, 0, 1, {roll: s * e * 10})
 }
 box('navy', 0, 16.4, -11.5, 7, 2, 6)
 box('ink', 0, 16.4, -8, 7, 2, 1)
 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 11]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 4.5, z)
  box('wood', s * 3.5, 2.5, z, 3, 4, 4)
  box('leather', s * 3.5, .5, z - .5, 4, 1, 5)
 }
 bone('tail_0', 0, 8, 14)
 box('wood', 0, 8, 17, 5, 3, 7)
 bone('tail_1', 0, 8, 20, 'tail_0')
 within([0, 8, 20], {pitch: -4}, () => {
  box('wood', 0, -.5, 3.5, 4, 2, 7)
  box('leather', 0, -.5, 7.5, 3, 2, 2)
 })
}

{
 const {bone, box, within} = creature('tally_raccoon', {
  story: 'A raccoon counts every parcel twice and the stamps three times. It washes its paws before it signs anything.',
  role: 'Creature', health: 14, collision: {width: .8, height: 1.3}, yaw: .68, pitch: .22
 })
 bone('heart', 0, 9, 3, null)
 box('slate', 0, 10, 3, 11, 9, 16)
 box('cream', 0, 5.5, 2, 8, 1, 12)
 // The vest wraps the body top and sides, clear of its faces, so the body keeps its size.
 box('navy', 0, 10, -.5, 12, 10, 7)
 box('gold', 0, 9.5, -4.2, 1, 4, 1)
 box('cream', 0, 12.5, -4.2, 4, 2, 1)
 bone('head', 0, 13, -5)
 box('slate', 0, 15, -9, 10, 8, 8)
 box('ink', 0, 16, -13.2, 10, 3, 1)
 box('cream', 0, 18, -13.2, 8, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2.5, 16, -13.9, 2, 2, 1)
 for (const s of sides) box('fur', s * 5.4, 13, -11, 2, 3, 3)
 box('cream', 0, 13.5, -15, 5, 3, 4)
 box('ink', 0, 14.6, -17.4, 2, 1, 1)
 box('moss', 0, 19.6, -9.5, 11, 1, 8)
 box('moss', 0, 19.4, -14.5, 9, 1, 3, {pitch: 12})
 box('bill', 5.6, 18, -7.5, 1, 1, 6, {pitch: -10})
 box('pink', 5.6, 18.5, -4.5, 1, 1, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4, 19, -7, 'head')
  box('slate', s * 4, 21, -7, 3, 3, 2)
  box('ink', s * 4, 21, -8.2, 1, 2, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 8.5]]) {
  bone('leg_' + name + '_' + side(s), s * 3.8, 6, z)
  box('slate', s * 3.8, 4, z, 4, 5, 4)
  box('ink', s * 3.8, 1, z - .5, 4, 2, 5)
 }
 bone('tail_0', 0, 12, 11)
 within([0, 12, 11], {pitch: 22}, () => {
  box('slate', 0, 0, 3, 5, 5, 6)
  box('ink', 0, 0, 7, 5, 5, 2)
 })
 bone('tail_1', 0, 15.4, 18.6, 'tail_0')
 within([0, 15.4, 18.6], {pitch: 34}, () => {
  box('slate', 0, 0, 1.5, 4, 4, 3)
  box('ink', 0, 0, 4, 4, 4, 2)
  box('slate', 0, 0, 6.5, 3, 3, 3)
 })
}

{
 const {bone, box, within, goggle} = creature('rotor_dragonfly', {
  story: 'A dragonfly fitted itself with a nose propeller and now outruns the express. It carries urgent telegrams only.',
  role: 'Creature', health: 8, collision: {width: .8, height: .8}, yaw: .7, pitch: .4, floats: true
 })
 bone('heart', 0, 22, 0, null)
 box('navy', 0, 22, 0, 5, 5, 7)
 box('gold', 0, 24.8, 0, 3, 1, 5)
 for (const s of sides) for (const z of [-2, 1, 3]) box('ink', s * 2, 18.6, z, 1, 3, 1)
 bone('bag', 0, 19.5, 0)
 box('red+bolt:02', 0, 17, 0, 4, 4, 4)
 box('leather', 0, 19.4, 0, 2, 1, 5)
 bone('tail', 0, 22, 3.5)
 box('navy', 0, 22, 7, 3, 3, 6)
 box('gold', 0, 22, 10.5, 3, 3, 1)
 box('navy', 0, 22, 14, 2, 2, 6)
 box('gold', 0, 22, 17.5, 2, 2, 1)
 box('red', 0, 22, 19.5, 2, 2, 3)
 bone('head', 0, 22.5, -3.5)
 box('navy', 0, 22.5, -5.5, 5, 4, 4)
 for (const s of sides) goggle([s * 2.2, 23.6, -6.4], {yaw: -s * 34}, 3, 1)
 box('ink', 0, 21.2, -7.8, 3, 1, 1)
 bone('prop', 0, 22.5, -8.5, 'head')
 box('gold', 0, 22.5, -8.5, 2, 2, 2)
 for (const r of [0, 180]) within([0, 22.5, -9], {roll: r}, () => box('cream', 0, 3.5, 0, 2, 5, 1, {yaw: 18}))
 for (const s of sides) for (const [name, z, sweep] of [['front', -2, 14], ['rear', 2, -16]]) {
  bone('wing_' + name + '_' + side(s), s * 2.5, 24.5, z)
  within([s * 2.5, 24.5, z], {yaw: s * sweep}, () => {
   box('lens', s * 8, 0, 0, 14, 1, 3)
  })
 }
}

{
 const {bone, box, within} = creature('semaphore_fox', {
  story: 'A fox signals the incoming airships with two flags on its harness. It also signals the cook when lunch is late.',
  role: 'Creature', health: 16, collision: {width: .8, height: 1.4}, yaw: .64, pitch: .22
 })
 bone('heart', 0, 10, 2, null)
 box('orange', 0, 11, 2, 9, 8, 18)
 box('cream', 0, 10, -7.5, 7, 6, 3)
 box('cream', 0, 6.6, 1, 6, 1, 14)
 box('navy', 0, 12, -2, 10, 7, 3)
 box('leather', 0, 15.5, 3, 6, 1, 7)
 box('gold', 0, 15.5, -2, 2, 2, 3)
 for (const s of sides) {
  bone('flag_' + side(s), s * 2, 16, 4)
  box('ink', s * 2, 21, 4, 1, 10, 1)
  box('gold', s * 2, 26.4, 4, 2, 1, 2)
  box('red', s * 4.5, 23.5, 4, 4, 4, 0)
  box('gold', s * 5.5, 24.5, 4.1, 2, 2, 0)
 }
 bone('head', 0, 14, -7)
 box('orange', 0, 16, -10, 9, 7, 7)
 box('cream', 0, 14, -12, 10, 3, 4)
 for (const s of sides) box('cream', s * 5.6, 13.5, -10, 2, 2, 3)
 box('orange', 0, 15, -15.5, 4, 3, 4)
 box('cream', 0, 13.4, -15.5, 4, 1, 4)
 box('ink', 0, 15.6, -17.8, 2, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2.3, 17, -13.8, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 19, -9, 'head')
  box('orange', s * 3, 21, -9, 3, 4, 2)
  box('ink', s * 3, 23.5, -9, 3, 1, 2)
  box('cream', s * 3, 20.5, -10.2, 1, 2, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 3.2, 7.5, z)
  box('orange', s * 3.2, 5, z, 3, 5, 3)
  box('ink', s * 3.2, 1.5, z - .5, 3, 3, 4)
 }
 bone('tail_0', 0, 13, 11)
 within([0, 13, 11], {pitch: 15}, () => box('orange', 0, 0, 3.5, 5, 5, 7))
 bone('tail_1', 0, 14.8, 17.8, 'tail_0')
 within([0, 14.8, 17.8], {pitch: 10}, () => {
  box('orange', 0, 0, 2.5, 6, 6, 5)
  box('cream', 0, 0, 6.5, 5, 5, 3)
 })
}

{
 const {bone, box, within} = creature('parcel_pug', {
  story: 'A pug delivers the small parcels within snorting distance of the quay. It snorts at every doorstep, so nobody can say it did not knock.',
  role: 'Creature', health: 14, collision: {width: .7, height: 1.1}, yaw: .66, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('deck', 0, 9, 2, 9, 8, 14)
 box('cream', 0, 5.4, 2, 7, 1, 10)
 box('navy', 0, 9.5, -2.5, 10, 7, 2)
 box('gold', 0, 9, -3.8, 2, 2, 1)
 box('leather', 0, 13.4, 3, 4, 1, 9)
 bone('parcel', 0, 13.5, 3)
 box('cream+string:01234', 0, 16, 3, 7, 5, 7)
 box('red', 0, 18.9, 3, 2, 1, 2)
 for (const s of sides) box('red', s * 1.8, 19.2, 3, 2, 1, 1, {roll: -s * 25})
 bone('head', 0, 12, -5)
 box('deck', 0, 14.5, -9, 10, 9, 8)
 box('ink', 0, 12, -13.6, 7, 4, 2)
 box('ink', 0, 13.6, -14.9, 3, 2, 1)
 box('pink', 0, 10.2, -14, 2, 1, 2)
 box('deck', 0, 17, -13.2, 6, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 3, 15.5, -13.2, 2, 2, 1)
 box('leather', 0, 19.5, -9, 9, 2, 7)
 box('leather', 0, 19, -13, 7, 1, 2)
 box('gold', 0, 19.6, -12.8, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 18, -8, 'head')
  box('ink', s * 5.4, 17, -8.5, 2, 3, 3, {roll: -s * 25})
 }
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 5.5, z)
  box('deck', s * 3, 3.5, z, 3, 4, 3)
  box('ink+toes:1', s * 3, 1, z - .5, 3, 2, 4)
 }
 bone('tail', 0, 12, 9)
 box('deck', 0, 13.5, 9.5, 3, 3, 2)
 box('deck', 0, 15.5, 8.5, 3, 2, 3)
}

{
 const {bone, box, within} = creature('buoy_newfie', {
  story: 'A Newfoundland keeps a lifebuoy on its back in case a letter falls off the quay. It has jumped after eleven letters and one very surprised pigeon.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.9}, yaw: .7, pitch: .2
 })
 bone('heart', 0, 14, 2, null)
 box('fur', 0, 15, 3, 13, 12, 26)
 box('ink', 0, 16, 8, 14, 10, 12)
 box('fur', 0, 9.4, 3, 11, 1, 22)
 box('fur+blaze:1', 0, 14, -10.6, 9, 9, 2)
 box('red', 0, 16, -4, 14, 11, 3)
 box('gold', 0, 12, -5.8, 2, 2, 1)
 bone('buoy', 0, 21, 7)
 for (let i = 0; i < 8; i++) {
  const a = i * 45, r = a * Math.PI / 180
  box(i % 2 ? 'cream' : 'red', +(5.5 * Math.sin(r)).toFixed(3), 22.5, 7 + +(5.5 * Math.cos(r)).toFixed(3), 5, 3, 3, {yaw: a})
 }
 box('leather', 0, 21.6, 7, 15, 1, 2)
 bone('head', 0, 21, -10)
 box('ink', 0, 24, -15, 11, 10, 10)
 box('fur+blaze:1', 0, 24.5, -20.4, 5, 8, 1)
 box('fur', 0, 21.5, -21.5, 7, 5, 5)
 box('ink', 0, 23.4, -24.3, 3, 2, 1)
 box('pink', 0, 19.4, -22, 3, 1, 3)
 for (const s of sides) box('ink+glint:1', s * 3.2, 25.5, -20.3, 2, 2, 1)
 box('navy', 0, 29.4, -15, 9, 1, 8)
 box('navy', 0, 29, -19.8, 8, 1, 2)
 box('gold', 0, 29.6, -19.4, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 5.5, 27, -14, 'head')
  box('ink', s * 6.2, 23.5, -14, 2, 7, 5)
 }
 for (const s of sides) for (const [name, z] of [['front', -6], ['rear', 12]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 10, z)
  box('fur', s * 4, 6, z, 5, 8, 5)
  box('fur+toes:1', s * 4, 1.5, z - .5, 6, 3, 6)
 }
 bone('tail', 0, 18, 16)
 within([0, 18, 16], {pitch: 40}, () => {
  box('ink', 0, 0, 4, 4, 4, 8)
  box('fur', 0, 0, 9, 3, 3, 3)
 })
}

{
 const {bone, box, within} = creature('weather_puffin', {
  story: 'A puffin wears a weather vane on its cap and reads the wind for the morning flights. It is right four days in five and loud on all five.',
  role: 'Creature', health: 8, collision: {width: .6, height: 1.2}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 8, 1, null)
 box('ink', 0, 9.5, 1, 8, 9, 10)
 box('cream', 0, 9, -3.5, 7, 7, 2)
 box('cream', 0, 5.2, 1, 6, 1, 8)
 bone('tail', 0, 8, 6)
 box('ink', 0, 8, 7, 5, 2, 3)
 for (const s of sides) {
  bone('wing_' + side(s), s * 4, 13, -1)
  box('ink', s * 4.6, 10, 1.5, 2, 7, 8)
  box('slate', s * 4.8, 7.5, 4, 2, 2, 4)
 }
 bone('head', 0, 13.5, -2)
 box('ink', 0, 16.5, -2.5, 7, 6, 6)
 box('cream', 0, 16, -3, 8, 4, 5)
 for (const s of sides) box('ink+glint:1', s * 2.2, 17, -5.8, 2, 2, 1)
 box('slate', 0, 16, -6.2, 3, 3, 2)
 box('orange', 0, 16, -7.6, 3, 3, 1)
 box('red', 0, 15.5, -8.6, 2, 2, 1)
 box('navy', 0, 20, -2.5, 6, 1, 5)
 bone('vane', 0, 20.5, -2.5, 'head')
 box('gold', 0, 23, -2.5, 1, 5, 1)
 box('gold', 0, 25, -2.5, 1, 1, 8)
 box('gold', 0, 25, -6.5, 1, 3, 1)
 box('red', 0, 25.5, 1, 0, 3, 3)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 5.5, 1)
  box('orange', s * 2, 3, 1, 1, 5, 1)
  box('orange', s * 2, .5, 0, 3, 1, 4)
 }
}

{
 const {bone, box, within} = creature('pouch_kangaroo', {
  story: 'A kangaroo carries the express letters in its pouch and hops them across the quay in four bounds. It has never been asked to sign for anything.',
  role: 'Creature', health: 20, collision: {width: .8, height: 2.2}, yaw: .7, pitch: .18
 })
 bone('heart', 0, 12, 4, null)
 box('wood', 0, 17, 3, 10, 14, 9)
 box('cream', 0, 14, -2.5, 7, 5, 2)
 box('navy', 0, 21.5, 3, 11, 5, 10)
 box('gold', 0, 21.5, -2.2, 2, 2, 1)
 bone('letter', 0, 16, -2.5)
 box('cream+envelope:13', -1, 17, -2.5, 3, 4, 1, {roll: 10})
 box('cream+airmail', 1.5, 17, -2.2, 2, 3, 1, {roll: -12})
 bone('head', 0, 24, 2)
 box('wood', 0, 27.5, 1, 7, 7, 7)
 box('wood', 0, 26.5, -4, 5, 4, 4)
 box('cream', 0, 25, -4.2, 4, 1, 4)
 box('ink', 0, 27.6, -6.4, 2, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2, 29, -2.8, 2, 2, 1)
 box('navy', 0, 31.5, 1, 7, 2, 7)
 box('navy', 0, 31, -3.5, 6, 1, 2)
 box('gold', 0, 31.6, -2.8, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.5, 32, 2.5, 'head')
  box('wood', s * 2.8, 35, 2.5, 2, 6, 2, {roll: s * 10})
  box('pink', s * 2.8, 35, 1.4, 1, 4, 1, {roll: s * 10})
 }
 for (const s of sides) {
  bone('arm_' + side(s), s * 5, 21, 0)
  box('wood', s * 5.2, 18, -1, 2, 6, 2)
  box('wood', s * 5.2, 14.5, -1.5, 2, 2, 3)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 4, 12, 4)
  box('wood', s * 4.5, 9, 4.5, 4, 7, 7)
  box('wood', s * 4.5, 4, 6, 3, 4, 3)
  box('wood', s * 4.5, 1, 2, 3, 2, 10)
  box('cream', s * 4.5, 1, -3.5, 3, 2, 1)
 }
 bone('tail', 0, 12, 7.5)
 within([0, 12, 7.5], {pitch: 38}, () => {
  box('wood', 0, 0, 5, 4, 4, 10)
  box('wood', 0, 0, 11, 3, 3, 3)
 })
}

{
 const {bone, box} = creature('telegraph_mole', {
  story: 'A mole listens to the telegraph wires through brass earphones and taps the replies on a key strapped to its back. It has never seen who it talks to.',
  role: 'Creature', health: 12, collision: {width: .8, height: .8}, yaw: .66, pitch: .26
 })
 bone('heart', 0, 7, 2, null)
 box('leather', 0, 7.5, 2, 11, 8, 16)
 box('leather', 0, 12, 2, 9, 2, 14)
 box('wood', 0, 13.5, 5, 6, 2, 6)
 box('gold', 0, 13, 1.5, 7, 1, 1)
 box('ink', 2, 17.5, 7, 1, 6, 1)
 box('glow', 2, 21, 7, 2, 2, 2)
 bone('key', 0, 15, 7)
 box('gold', 0, 15, 4.5, 1, 1, 5)
 box('ink', 0, 15.8, 2.2, 2, 1, 2)
 bone('head', 0, 8, -6)
 box('leather', 0, 8.5, -9, 9, 7, 6)
 box('leather', 0, 7.5, -13, 4, 3, 3)
 box('pink', 0, 8, -15, 4, 3, 1)
 for (const s of sides) box('pink', s * 2.5, 8, -15, 1, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2.5, 10.5, -12.2, 2, 1, 1)
 box('navy', 0, 12.5, -8.5, 10, 1, 2)
 for (const s of sides) {
  box('gold', s * 5, 10, -8.5, 1, 3, 3)
  box('navy', s * 5.6, 10, -8.5, 1, 2, 2)
 }
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 4.5, 5, z)
  box('leather', s * 4.5, 3, z, 3, 4, 3)
  box('pink+toes:1', s * (name === 'front' ? 5.5 : 4.5), 1, z - .5, name === 'front' ? 4 : 3, 2, 4)
 }
 bone('tail', 0, 6, 10)
 box('pink', 0, 6, 11.5, 1, 1, 3)
}

{
 const {bone, box, drum} = creature('buoy_seal', {
  story: 'A seal balances the harbour buoy on its head while the airships moor. When the buoy is needed in the water, the seal goes with it.',
  role: 'Creature', health: 16, collision: {width: .9, height: 1.3}, yaw: .64, pitch: .22
 })
 bone('heart', 0, 5, 2, null)
 box('stone', 0, 5, 1, 11, 10, 14)
 box('stone', 0, 4.5, 10, 9, 8, 4)
 box('cream', 0, 4, -5.6, 9, 7, 1)
 box('navy', 0, 9.5, -5, 11, 3, 3)
 box('gold', 0, 9.2, -6.8, 2, 2, 1)
 bone('head', 0, 9, -5)
 box('stone', 0, 12.5, -7, 9, 8, 8)
 box('cream', 0, 11, -11.5, 5, 3, 2)
 box('ink', 0, 12.2, -12.6, 2, 1, 1)
 for (const s of sides) for (const e of sides) box('cream', s * 3.5, 11 + e * .6, -12, 3, 0, 1, {roll: s * e * 10})
 for (const s of sides) box('ink+glint:1', s * 2.4, 14, -11.2, 2, 2, 1)
 bone('buoy', 0, 16.5, -7, 'head')
 drum(['red', 'cream'], [0, 18.5, -7], 6, 4)
 box('gold', 0, 20.8, -7, 2, 1, 2)
 for (const s of sides) {
  bone('flipper_' + side(s), s * 5.5, 2, -3)
  box('stone', s * 7.5, 1, -2, 4, 1, 5, {yaw: -s * 20})
 }
 bone('tail', 0, 3, 12)
 box('stone', 0, 3, 13, 5, 4, 3)
 for (const s of sides) box('stone', s * 2.5, 1, 15.5, 4, 1, 5, {yaw: s * 20})
}

{
 const {bone, box} = creature('courier_goose', {
  story: 'A goose runs the parcel counter and lets nobody past without a stamp. The other couriers queue very politely.',
  role: 'Creature', health: 14, collision: {width: .7, height: 2}, yaw: .72, pitch: .2
 })
 bone('heart', 0, 12, 2, null)
 box('fur', 0, 13, 3, 10, 9, 15)
 box('fur', 0, 15, 11.5, 7, 4, 4)
 box('cream', 0, 8.8, 3, 8, 1, 12)
 bone('satchel', 0, 17, 3)
 for (const s of sides) box('red+bolt:02', s * 6, 13.5, 3, 2, 6, 7)
 box('leather', 0, 17.8, 3, 11, 1, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 5, 16, -2)
  box('fur', s * 5.6, 14.5, 4, 2, 5, 12)
  box('slate', s * 5.6, 15, 10.5, 2, 4, 3)
 }
 bone('neck', 0, 16, -3)
 box('fur', 0, 21, -4, 4, 10, 4)
 box('red', 0, 18.5, -4, 5, 2, 5)
 bone('head', 0, 26, -4, 'neck')
 box('fur', 0, 28, -5, 5, 5, 6)
 box('bill', 0, 27.5, -9.5, 3, 2, 3)
 box('bill', 0, 28.8, -8.4, 2, 1, 1)
 for (const s of sides) box('ink+glint:02', s * 2.6, 29, -6, 1, 2, 2)
 box('navy', 0, 30.6, -5, 6, 2, 6)
 box('navy', 0, 30, -8.5, 4, 1, 2)
 box('gold', 0, 31, -8.2, 2, 1, 1)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2.5, 9, 3)
  box('bill', s * 2.5, 5, 3, 2, 8, 2)
  box('bill', s * 2.5, .5, 1.5, 4, 1, 5)
 }
}

{
 const {bone, box, within} = creature('glider_squirrel', {
  story: 'A flying squirrel glides the urgent notes from the mooring masts to the counter. It wears goggles for the landings, which are frequent and sudden.',
  role: 'Creature', health: 8, collision: {width: .6, height: .9}, yaw: .68, pitch: .24
 })
 bone('heart', 0, 7, 2, null)
 box('slate', 0, 8, 2, 7, 6, 11)
 box('cream', 0, 5.4, 2, 5, 1, 9)
 box('red', 0, 9.5, -3.5, 8, 4, 2)
 for (const s of sides) {
  bone('cape_' + side(s), s * 3.5, 7, 2)
  box('slate', s * 5, 6.5, 2, 3, 1, 9)
  box('cream', s * 6.2, 6.5, 2, 1, 1, 7)
 }
 bone('head', 0, 10, -3)
 box('slate', 0, 12, -6, 7, 6, 6)
 box('cream', 0, 10.5, -8.6, 5, 2, 2)
 box('pink', 0, 11.6, -9.4, 1, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2, 13, -9.2, 2, 2, 1)
 box('leather', 0, 15.4, -5.5, 8, 1, 2)
 for (const s of sides) box('lens', s * 1.8, 15.8, -8, 2, 2, 1, {pitch: 20})
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.5, 15, -4.5, 'head')
  box('slate', s * 2.5, 16, -4.5, 2, 3, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -1], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 2.5, 5, z)
  box('slate', s * 2.5, 3, z, 2, 4, 2)
  box('ink', s * 2.5, .5, z - .5, 2, 1, 3)
 }
 bone('tail_0', 0, 10, 7.5)
 within([0, 10, 7.5], {pitch: -30}, () => {
  box('slate', 0, 0, 2.5, 6, 2, 5)
  bone('tail_1', 0, 0, 4.5, 'tail_0')
  within([0, 0, 4.5], {pitch: -45}, () => {
   box('slate', 0, 0, 3, 7, 2, 6)
   box('cream', 0, 0, 6.5, 6, 2, 1)
  })
 })
}

{
 const {bone, box, within, hull, hoop} = creature('blimp_puffer', {
  story: 'A pufferfish swallowed enough warm air to float and now tows the small parcels between the islands. When it is startled, the parcels get startled too.',
  role: 'Creature', health: 12, collision: {width: 1, height: 1.6}, yaw: .64, pitch: .2, floats: true
 })
 bone('heart', 0, 26, 0, null)
 hull({z: 0, d: 14, y: 26, W: 8, H: 8, c: 3, sag: 7, upper: 'bill'})
 hull({z: -9, d: 4, y: 26, W: 6, H: 6, c: 2, sag: 5, upper: 'bill'})
 hull({z: 9, d: 4, y: 26, W: 6, H: 6, c: 2, sag: 5, upper: 'bill'})
 hoop({z: 0, d: 2, y: 26, W: 9, H: 9, c: 3, sag: 8}, 'navy')
 for (const s of sides) box('ink+glint:1', s * 2.6, 28, -11.2, 2, 2, 1)
 box('red', 0, 24.5, -11.2, 2, 1, 1)
 for (const [name, at, turn] of [['top', [0, 34, 0], 0], ['left', [-8, 28, 0], 90], ['right', [8, 28, 0], -90]]) {
  bone('spikes_' + name, ...at)
  within(at, {roll: turn}, () => {
   for (const z of [-5, 5]) box('cream', 0, .8, z, 1, 2, 1)
   box('cream', 0, .8, -9, 1, 2, 1)
  })
 }
 for (const s of sides) {
  bone('fin_' + side(s), s * 8, 24, -4)
  box('red', s * 9.5, 24, -4, 3, 1, 4, {roll: -s * 20})
 }
 bone('tail', 0, 26, 11)
 box('red', 0, 26, 13, 1, 6, 4)
 bone('prop', 0, 26, 15.5, 'tail')
 box('gold', 0, 26, 15.5, 2, 2, 1)
 for (const r of [0, 180]) within([0, 26, 15.8], {roll: r}, () => box('cream', 0, 3, 0, 2, 4, 1, {yaw: 18}))
 bone('basket', 0, 18, 0)
 for (const s of sides) box('ink', s * 3, 16, 0, 1, 4, 1)
 box('leather', 0, 12, 0, 7, 4, 5)
 box('gold', 0, 14.2, 0, 8, 1, 6)
 box('cream+envelope:13', -1, 14.5, 0, 3, 3, 1)
 box('cream+airmail', 1.6, 15, .5, 2, 3, 2)
}

{
 const {bone, box, within} = creature('inkquill_hedgehog', {
  story: 'A hedgehog keeps the station quills in its spines and lends them out for signatures. It counts them back in every evening.',
  role: 'Creature', health: 10, collision: {width: .7, height: .9}, yaw: .66, pitch: .26
 })
 bone('heart', 0, 6, 2, null)
 box('deck', 0, 6.5, 2, 9, 7, 12)
 box('wood', 0, 8.5, 3, 11, 7, 12)
 box('wood', 0, 12.4, 3, 9, 1, 10)
 for (const z of [0, 4, 8]) for (const s of sides) box('wood', s * 3, 12.4, z, 2, 3, 2, {pitch: -30, roll: s * 22})
 bone('quills', 0, 12, 4)
 for (const [x, z, roll] of [[-2, 1, 18], [1.5, 3, -12], [-.5, 6.5, 6]]) {
  within([x, 12, z], {pitch: -30, roll}, () => {
   box('cream', 0, 3, 0, 1, 6, 1)
   box('cream', 0, 4.5, .6, 0, 4, 2)
   box('ink', 0, 6.5, 0, 1, 1, 1)
  })
 }
 box('cream+airmail', 3, 12.5, 6.5, 4, 3, 1, {pitch: -20, yaw: 10})
 bone('head', 0, 7, -4)
 box('deck', 0, 7.5, -6.5, 7, 6, 5)
 box('wood', 0, 10.5, -5.5, 8, 2, 4)
 box('deck', 0, 6.5, -10, 4, 3, 3)
 box('ink', 0, 7.4, -11.8, 2, 1, 1)
 for (const s of sides) box('ink+glint:1', s * 2, 9, -9.1, 2, 2, 1)
 box('pink', 0, 5.4, -10.2, 2, 1, 2)
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 10, -6, 'head')
  box('deck', s * 3.4, 11, -6.5, 2, 2, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 3.5, z)
  box('deck', s * 3, 2, z, 2, 3, 2)
  box('ink', s * 3, .5, z - .5, 2, 1, 3)
 }
}

// The night machines: post office fittings built in the mold of Cinder Foundry's
// Ember Rotor, each with one lamp window for a face and one part that spins.
function rotorBlades(box, y, inner, outer, width) {
 for (const s of sides) {
  box('red', s * (2.5 + inner / 2), y, 0, inner, 1, width)
  box('blade', s * (2.5 + inner + outer / 2), y, 0, outer, 1, width)
  box('red', 0, y, s * (2.5 + inner / 2), width, 1, inner)
  box('blade', 0, y, s * (2.5 + inner + outer / 2), width, 1, outer)
 }
}

{
 const {bone, box} = creature('pillar_copter', {
  story: 'A pillar box that grew a rotor so it could collect from the rooftops. Its slot glows brighter as it fills, and it hums all the way back to the sorting room.',
  role: 'Creature', health: 22, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 20, 0, null)
 box('red+bolt:02', 0, 19, 0, 14, 15, 13)
 box('window', 0, 20.5, -7.5, 13, 11, 2)
 box('guard', 0, 19, 7.3, 10, 10, 2)
 box('navy', 0, 11, 0, 12, 1, 11)
 box('plate', 0, 9.5, 0, 8, 2, 8)
 box('navy', 0, 27, 0, 16, 2, 15)
 box('red', 0, 29, 0, 12, 2, 11)
 box('gold', 0, 30.5, 0, 6, 1, 6)
 box('gold', 0, 26.5, -8.3, 8, 1, 2)
 for (const s of sides) {
  bone('pod_' + side(s), s * 7.5, 19, 1)
  box('guard', s * 9.5, 19, 1, 5, 9, 10)
  box('navy', s * 12.5, 19, 1, 2, 6, 7)
  box('plate', s * 14.5, 19, 1, 2, 4, 5)
  box('gold', s * 9.5, 24, 1, 3, 1, 6)
 }
 bone('rotor', 0, 32, 0)
 box('slate', 0, 32, 0, 8, 2, 8)
 box('gold', 0, 34.5, 0, 4, 3, 4)
 rotorBlades(box, 33.5, 7, 11, 5)
 bone('tag', 0, 8.5, 0)
 box('ink', 0, 7.5, 0, 1, 2, 1)
 box('cream+envelope:13', 0, 4.5, 0, 7, 5, 1)
}

{
 const {bone, box} = creature('franking_trike', {
  story: 'A franking machine on three wheels. It rolls down the sorting line on its own inked drum and stamps every letter it passes over.',
  role: 'Creature', health: 30, collision: {width: 1, height: 1.4}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('navy', 0, 7, 3, 10, 3, 16)
 box('red+bolt:02', 0, 14.5, 4, 12, 12, 12)
 box('window', 0, 15, -2.5, 11, 10, 2)
 box('guard', 0, 21.5, 4, 13, 2, 13)
 box('gold', 0, 23, 2, 3, 1, 3)
 box('cream+airmail:0123', 0, 14, 11.5, 9, 7, 2)
 for (const s of sides) {
  box('plate', s * 6.5, 14, 6, 1, 7, 6)
  box('slate', s * 4, 7, -5.5, 2, 3, 5)
 }
 box('gold', 0, 9.5, -6.5, 8, 2, 2)
 bone('wheel_front', 0, 5.2, -9.5)
 box('stripes', 0, 5.2, -9.5, 9, 10, 3)
 box('stripes', 0, 5.2, -9.5, 9, 3, 10)
 box('ink', 0, 5.2, -9.5, 9, 7, 7, {pitch: 45})
 for (const s of sides) box('gold', s * 5, 5.2, -9.5, 1, 3, 3)
 for (const s of sides) {
  bone('wheel_rear_' + side(s), s * 6.5, 4, 8)
  box('slate', s * 6.5, 4, 8, 3, 8, 3)
  box('slate', s * 6.5, 4, 8, 3, 3, 8)
  box('ink', s * 6.5, 4, 8, 3, 6, 6, {pitch: 45})
  box('gold', s * 8.2, 4, 8, 1, 3, 3)
 }
}

{
 const {bone, box} = creature('gauge_buoy', {
  story: 'A harbour buoy that reads the weather. It floats just above the quay, counts the wind on its brass cups and rings its bell when a storm is close.',
  role: 'Creature', health: 24, collision: {width: 1, height: 1.8}, yaw: .62, pitch: .24
 })
 bone('heart', 0, 13, 0, null)
 box('red', 0, 14.5, 0, 12, 11, 12)
 box('stripes', 0, 8, 0, 13, 3, 13)
 box('window', 0, 15, -6.5, 10, 9, 2)
 box('guard', 0, 15, 6.4, 8, 8, 2)
 box('navy', 0, 21, 0, 10, 2, 10)
 box('navy', 0, 5.5, 0, 9, 2, 9)
 box('gold', 0, 25, 0, 2, 6, 2)
 for (const s of sides) box('plate', s * 6.3, 14.5, 0, 1, 7, 7)
 bone('cups', 0, 28.5, 0)
 box('gold', 0, 28.5, 0, 3, 3, 3)
 for (let i = 0; i < 4; i++) {
  const [x, z] = [[0, -1], [1, 0], [0, 1], [-1, 0]][i]
  box('navy', x * 4, 28.5, z * 4, x ? 5 : 1, 1, z ? 5 : 1)
  box(i % 2 ? 'cream' : 'red', x * 7.5, 28.5, z * 7.5, 3, 3, 3)
 }
 bone('bell', 0, 4.5, 0)
 box('ink', 0, 3.5, 0, 1, 2, 1)
 box('gold', 0, 1.5, 0, 4, 2, 4)
 box('gold', 0, .5, 0, 6, 1, 6)
}

{
 const {bone, box} = creature('telegraph_stilts', {
  story: 'A telegraph cabinet on two piston legs. It walks the length of the quay reading the tape aloud, and taps out a reply before anyone has asked for one.',
  role: 'Creature', health: 30, collision: {width: 1, height: 2.6}, yaw: .6, pitch: .2
 })
 bone('heart', 0, 24, 0, null)
 box('slate', 0, 22.5, 0, 11, 3, 9)
 box('navy', 0, 30, 0, 12, 12, 10)
 box('window', 0, 30.5, -5.5, 10, 9, 2)
 box('guard', 0, 36.5, 0, 13, 1, 11)
 box('stripes', 0, 25, -5.3, 12, 2, 1)
 box('cream+airmail:0123', 0, 30, 5.5, 8, 8, 1)
 box('plate', -6.5, 30, 0, 1, 7, 7)
 box('gold', 0, 38, 2, 2, 2, 2)
 bone('key', 0, 38, 2)
 box('gold', 0, 38.5, -1, 1, 1, 6)
 box('ink', 0, 39, -4.5, 2, 2, 2)
 bone('reel', 8, 31, 0)
 box('gold', 7, 31, 0, 2, 2, 2)
 box('blade', 8.5, 31, 0, 1, 9, 3)
 box('blade', 8.5, 31, 0, 1, 3, 9)
 box('cream', 8.5, 31, 0, 1, 7, 7, {pitch: 45})
 for (const s of sides) {
  bone('leg_' + side(s), s * 4, 21, 0)
  box('navy', s * 4, 17, 0, 4, 8, 4)
  box('red', s * 4, 13.5, 0, 5, 2, 5)
  bone('shin_' + side(s), s * 4, 13, 0, 'leg_' + side(s))
  box('gold', s * 4, 7.5, 0, 2, 11, 2)
  box('plate', s * 4, 1.5, -1, 5, 3, 7)
  box('ink', s * 4, 1, -5, 5, 2, 1)
 }
}

{
 const {bone, box} = creature('airmail_glider', {
  story: 'A mail tray with wings and a pusher propeller. It flies the short hops between the islands, lamp first, and loops once over the quay when the bag is light.',
  role: 'Creature', health: 18, collision: {width: 1.2, height: 1.4}, yaw: .78, pitch: .3
 })
 bone('heart', 0, 20, 0, null)
 box('red+bolt:02', 0, 20, 1, 10, 9, 18)
 box('window', 0, 20.5, -8.5, 9, 8, 2)
 box('navy', 0, 25.5, -1, 8, 2, 9)
 box('gold', 0, 26.8, -1, 4, 1, 5)
 box('cream+airmail:45:1', 0, 20.5, 0, 36, 1, 8)
 for (const s of sides) {
  box('gold', s * 18.5, 20.5, 0, 1, 3, 8)
  box('ink', s * 3, 14.5, -3, 1, 2, 1)
  box('slate', s * 3, 12.5, -3, 2, 3, 3)
 }
 box('cream+airmail:45:1', 0, 23, 7, 16, 1, 4)
 box('red', 0, 27, 6.5, 1, 7, 4)
 box('stripes', 0, 15, 1, 11, 1, 16)
 bone('prop', 0, 20, 11)
 box('gold', 0, 20, 10.5, 3, 3, 2)
 box('blade', 0, 20, 11.5, 13, 2, 1)
 box('blade', 0, 20, 11.5, 2, 13, 1)
}

{
 const {bone, box} = creature('dynamo_monowheel', {
  story: 'A dynamo that rides inside its own wheel. It charges the quay lamps as it rolls, and on stormy nights it spins on the spot until its antenna sparks.',
  role: 'Creature', health: 28, collision: {width: 1, height: 1.6}, yaw: .42, pitch: .2
 })
 bone('heart', 0, 12.3, 0, null)
 box('gold', 0, 12.3, 0, 12, 2, 2)
 bone('cab', 0, 12.3, 0)
 box('navy+bolt:02', 0, 11.5, .5, 8, 10, 10)
 box('window', 0, 12, -5, 8, 8, 2)
 box('guard', 0, 17.5, .5, 9, 2, 10)
 box('guard', 0, 11.5, 5.9, 6, 6, 2)
 box('plate', 0, 6, .5, 6, 1, 6)
 box('gold', 0, 20, 1, 1, 3, 1)
 box('red', 0, 22, 1, 2, 1, 2)
 bone('wheel', 0, 12.3, 0)
 for (const s of sides) {
  for (let i = 0; i < 8; i++) {
   const a = i * Math.PI / 4
   box('stripes', s * 5.5, 12.3 + 10.6 * Math.cos(a), -10.6 * Math.sin(a), 2, 2, 10, {pitch: -i * 45})
  }
  box('gold', s * 7, 12.3, 0, 1, 3, 3)
 }
}

addKarts(creature, products)
addBlocks(products)
