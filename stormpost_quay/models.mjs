import {product, sides} from './kit.mjs'
import {addBlocks} from './blocks.mjs'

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
  bone('fin_' + s, s * 20, 54, -14)
  within([s * 20, 54, -14], {roll: -s * 34, yaw: -s * 24}, () => {
   box('navy', s * 3, 0, 0, 7, 8, 18)
   box('fin', s * 13, 0, 0, 15, 4, 15)
   box('red', s * 13, 2, 0, 5, 2, 5)
   box('fin', s * 26, 0, 1, 13, 3, 12)
   box('navy', s * 34, 0, 1.5, 5, 4, 12)
  })
  bone('prop_' + s, s * 38, 66, 8)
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
  bone('lamp_' + name + '_' + s, x, y, z)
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
  bone('wing_' + s, s * 7, 39, -2)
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
  bone('leg_' + s, s * 4, 26, 3)
  box('plume', s * 4, 24, 3, 5, 7, 6)
  box('bill', s * 4, 18, 3, 3, 8, 3)
  bone('shin_' + s, s * 4, 14, 3, 'leg_' + s)
  box('bill', s * 4, 14, 3, 4, 3, 4)
  box('bill', s * 4, 7, 3, 2, 12, 2)
  bone('foot_' + s, s * 4, 1.5, 3, 'shin_' + s)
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
  bone('leg_' + name + '_' + s, s * 8, 15, z)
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
  bone('ear_' + s, s * 6, 32, -8, 'head')
  within([s * 6.5, 32, -8], {roll: -s * 14}, () => {
   box('orange', 0, 2.5, 0, 8, 6, 3)
   box('orange', 0, 6.5, 0, 6, 3, 3)
   box('orange', 0, 8.8, 0, 3, 2, 3)
   box('pink', 0, 3, -1.6, 5, 5, 1)
   box('pink', 0, 6.4, -1.6, 3, 2, 1)
  })
 }
 bone('jaw', 0, 18.6, -17, 'head')
 box('cream', 0, 17.6, -19.5, 6, 2, 5)
 bone('tongue', 0, 18.6, -20, 'jaw')
 box('pink', 0, 18.8, -22, 4, 1, 4)
 box('pink', 0, 16.8, -24, 4, 4, 1)

 for (const s of sides) for (const [name, z] of [['front', -7], ['rear', 11]]) {
  bone('leg_' + name + '_' + s, s * 4.2, 9, z)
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
  const name = (e < 0 ? 'front_' : 'rear_') + s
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
  bone('ear_' + s, s * 4, 13, -5, 'head')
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
  bone('leg_' + name + '_' + s, s * 3.2, 3.5, z)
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
  bone('wing_' + s, s * 3.5, 23, 0)
  within([s * 3.5, 23, 0], {roll: s * 12}, () => {
   box('cream+airmail:45:2', s * 7, 0, 1, 13, 1, 12)
   box('cream', s * 1.5, -.6, 0, 4, 2, 8)
  })
  const reach = Math.cos(Math.PI / 15) * 13, rise = Math.sin(Math.PI / 15) * 13
  bone('tip_' + s, s * (3.5 + reach), 23 + rise, 0, 'wing_' + s)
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
 const {bone, box, bolt} = creature('spark_sprite', {
  story: 'The spark that runs the sorting machine after dark. It leaves scorch marks on overdue mail.',
  role: 'Creature', health: 14, collision: {width: .9, height: 1.8}, yaw: .5, pitch: .16, floats: true
 })
 bone('heart', 0, 22, 0, null)
 box('glow+slots:1:3,2,5,3', 0, 22, 0, 12, 11, 10)
 box('spark', 0, 28, 0, 8, 2, 7)
 box('spark', 0, 16, 0, 8, 2, 7)
 for (const s of sides) {
  bone('arm_' + s, s * 7, 22, 0)
  box('spark', s * 9, 21, 0, 5, 2, 2, {roll: s * 18})
  box('spark', s * 12, 23.5, 0, 2, 6, 2, {roll: -s * 18})
  box('spark', s * 15, 25.5, 0, 6, 2, 2, {roll: s * 18})
  box('bolt', s * 18, 28, 0, 2, 4, 2, {roll: -s * 24})
 }
 bone('crest', 1, 30, 0)
 bolt('spark', [4, 36.5, 0], {roll: -8}, 14)
 bone('foot', -1, 14, 0)
 bolt('spark', [-3.5, 8, 0], {roll: -8}, 13)
 for (const [i, [x, y, z, w, h]] of [[-12, 31, 3, 6, 2], [-9, 13, -4, 5, 2], [13, 14, 3, 6, 2], [14, 34, -3, 5, 2]].entries()) {
  bone('mote_' + i, 0, y, 0)
  box('bolt', x, y, z, w, h, 2, {roll: 20})
  box('bolt', x + Math.sign(x) * 3, y + 2, z, 2, 4, 2, {roll: -24 * Math.sign(x)})
 }
}

addBlocks(products)
