import {product, sides} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {side} from '../_build/sides.mjs'
import {addKarts} from './karts.mjs'

export const products = []
const creature = (id, options) => product(products, id, {mob: true, yaw: .62, pitch: .24, ...options})

{
 const {bone, box, petal, ring, lotus, tassel} = creature('ziggurat_maw', {
  story: 'A crocodile carries the court temple on its back. The great lotus opens above four lantern towers whenever the moon reaches the pool.',
  role: 'Boss', health: 400, collision: {width: 3.2, height: 3.4}, yaw: .78, pitch: .26
 })
 bone('heart', 0, 24, 0, null)
 box('marble', 0, 20, 2, 30, 16, 46)
 box('marble', 0, 29, 3, 36, 10, 42)
 box('glaze', 0, 35, 4, 33, 4, 40)
 box('glaze', 0, 25, -23, 25, 17, 10)
 box('marble', 0, 30, -21, 29, 11, 6)
 for (const s of sides) {
  box('marble', s * 17, 21, 3, 4, 8, 8)
  box('drape', s * 19, 27, 4, 2, 20, 14)
  box('drape', s * 16.5, 37.6, 4, 7, 2, 14, {roll: -s * 12})
 }

 bone('temple', 0, 37, 4)
 box('step', 0, 39, 4, 34, 4, 34)
 box('step', 0, 43, 4, 28, 4, 28)
 box('step', 0, 47, 4, 22, 4, 22)
 box('marble', 0, 50, 4, 18, 2, 18)
 box('cuff', 0, 55, 4, 10, 9, 10)
 box('marble', 0, 60.5, 4, 19, 3, 19)
 box('glaze', 0, 62.5, 4, 15, 2, 15)
 for (const s of sides) for (const e of sides) {
  const x = s * 10, z = 4 + e * 10
  box('marble', x, 50, z, 5, 3, 5)
  box('banded', x, 55, z, 3, 8, 3)
  box('marble', x, 60.5, z, 5, 4, 5)
  box('ivory', x, 63.5, z, 3, 3, 3)
 }
 for (const s of sides) for (const e of sides) {
  const x = s * 15, z = 4 + e * 15
  box('glaze', x, 41.5, z, 8, 3, 8)
  box('marble', x, 44, z, 6, 2, 6)
  box('banded', x, 49, z, 4, 8, 4)
  box('marble', x, 54.5, z, 7, 3, 7)
  if (e < 0) lotus(x, 56, z)
  else box('ivory', x, 57, z, 4, 3, 4)
 }
 ring(0, 63, 4, 2.4, 5, 36, 16, 6, 15, 3)
 box('pearl', 0, 70, 4, 3, 14, 3, {yaw: 45})
 for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4
  bone('petal_' + i, -4.2 * Math.sin(a), 63, 4 - 4.2 * Math.cos(a), 'temple')
  petal(0, 63, 4, 5, i * 45 + 22.5, 66, 8, 11, 0)
  petal(0, 63, 4, 4.2, i * 45, 40, 7, 14, 1)
 }

 bone('head', 0, 28, -27)
 box('marble', 0, 29, -34, 24, 14, 15)
 box('glaze', 0, 35, -33, 26, 4, 12)
 box('crest', 0, 39, -34, 15, 2, 13, {pitch: -14})
 box('marble', 0, 28.5, -51, 18, 8, 22)
 box('ivory', 0, 33, -47, 11, 2, 15)
 box('glaze', 0, 34, -42, 7, 2, 4)
 for (const s of sides) {
  box('marble', s * 10, 40, -29, 5, 8, 6, {pitch: 18, roll: -s * 10})
  box('ivory', s * 10.6, 45.5, -27, 3, 6, 4, {pitch: 18, roll: -s * 10})
  box('eye', s * 10.8, 32, -40.5, 4, 5, 4)
  box('marble', s * 10, 35.5, -40, 7, 2, 7, {roll: s * 14})
  box('ivory', s * 5, 33.5, -59, 5, 3, 5)
  box('marble', s * 10.5, 25, -38, 4, 8, 8)
  for (const z of [-60, -54, -47]) box('ivory', s * 8, 23, z, 2, 5, 2)
  box('ivory', s * 3.5, 23, -61, 2, 4, 2)
 }
 bone('jaw', 0, 21, -31, 'head')
 box('marble', 0, 17, -46, 19, 5, 30)
 box('maw', 0, 20, -45, 14, 1, 26)
 for (const s of sides) {
  for (const z of [-57, -50.5, -43]) box('ivory', s * 8.3, 21, z, 2, 4, 2)
  box('glaze', s * 9, 17.5, -35, 3, 5, 8)
 }

 for (const s of sides) {
  bone('shoulder_' + side(s), s * 18, 33, -13)
  box('marble', s * 19, 33, -13, 12, 4, 12)
  box('crest', s * 25.5, 27, -13, 4, 19, 19, {roll: s * 5})

  bone('leg_front_' + side(s), s * 17, 24, -13)
  box('marble', s * 18, 17, -13, 10, 12, 12)
  box('cuff', s * 18.5, 10, -14, 12, 9, 12)
  box('marble', s * 18.5, 3.5, -15, 13, 7, 13)
  for (let i = 0; i < 4; i++) box('ivory', s * 18.5 + (i - 1.5) * 3.4, 2, -22.5, 3, 4, 5)

  bone('leg_rear_' + side(s), s * 17, 24, 19)
  box('marble', s * 18, 23, 19, 11, 15, 16)
  box('glaze', s * 18.3, 29, 19, 12, 3, 17)
  box('cuff', s * 18.5, 11, 19, 11, 9, 11)
  box('marble', s * 18.5, 3.5, 18, 13, 7, 13)
  for (let i = 0; i < 4; i++) box('ivory', s * 18.5 + (i - 1.5) * 3.4, 2, 10.5, 3, 4, 5)
  for (const [i, z] of [0, 3.6, 7.2].entries()) tassel('tassel_' + side(s) + '_' + i, s * 20.6, 20, z)
 }

 const tail = [[24, 17, 12], [20, 14, 12], [15, 11, 12], [11, 8, 12], [7, 6, 11], [4, 4, 8]]
 let z = 23, y = 24
 tail.forEach(([w, h, d], i) => {
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y, z + d / 2, w, h, d + 2, {pitch: 9})
  box('glaze', 0, y + h / 2, z + d / 2, Math.max(2, w - 6), 3, d - 2, {pitch: 9})
  if (i < 5) for (const s of sides) {
   box('ivory', s * (w / 2 - 2), y + h / 2 + 1.5, z + d / 2, 3, 4, 5, {pitch: 9})
   box('glaze', s * (w / 2), y, z + d / 2, 2, Math.max(3, h - 5), 4, {pitch: 9})
  }
  z += d
  y -= 3.2
 })
}

{
 const {bone, box, lotus, tassel} = creature('tassel_crane', {
  story: 'A crane keeps the hours of the court. Two glass tassels hang from its crown and ring when it bows to the moon.',
  role: 'Creature', health: 24, collision: {width: 1, height: 3.2}, yaw: .86, pitch: .2
 })
 bone('heart', 0, 28, 4, null)
 box('marble', 0, 28, 4, 11, 12, 20, {pitch: 24})
 box('marble', 0, 33, -5, 8, 9, 8, {pitch: 24})
 box('glaze', 0, 34.5, 6, 9, 3, 16, {pitch: 24})
 box('glaze', 0, 23, 2, 8, 3, 14, {pitch: 24})
 box('marble', 0, 21.5, 17, 7, 4, 12, {pitch: 46})
 box('glaze', 0, 18, 20, 5, 3, 12, {pitch: 54})

 for (const s of sides) {
  bone('wing_' + side(s), s * 5.5, 35, -2)
  box('crest', s * 6.8, 30, 4, 3, 14, 17, {pitch: 24})
  box('marble', s * 6.9, 22.5, 12, 2, 6, 14, {pitch: 48})
  box('glaze', s * 6.5, 20, 14, 2, 4, 14, {pitch: 54})
  box('marble', s * 6.2, 16.5, 16, 2, 4, 14, {pitch: 60})
 }

 bone('neck', 0, 37, -7)
 box('glaze', 0, 37.5, -7.5, 7, 3, 7, {pitch: 18})
 box('marble', 0, 40, -7.2, 5, 4, 5, {pitch: 18})
 box('marble', 0, 44, -5.5, 4, 7, 4, {pitch: 26})
 bone('throat', 0, 47, -4.5, 'neck')
 box('marble', 0, 50.5, -5.2, 4, 9, 4, {pitch: -14})
 bone('head', 0, 55, -7, 'throat')
 box('marble', 0, 57, -9, 7, 7, 9)
 box('glaze', 0, 58.5, -9, 8, 3, 7)
 for (const s of sides) box('eye', s * 2.9, 57, -11, 3, 4, 4)
 box('ivory', 0, 56.6, -15.5, 5, 4, 6, {pitch: -5})
 box('ivory', 0, 55.6, -21, 3, 3, 8, {pitch: -9})
 box('ivory', 0, 54.2, -27.5, 1, 2, 8, {pitch: -12})
 box('marble', 0, 61.5, -10, 9, 2, 9)
 box('glaze', 0, 63.5, -10, 5, 2, 5)
 lotus(0, 64, -10)
 for (const s of sides) {
  box('ivory', s * 4, 63.5, -13.5, 2, 3, 2)
  box('ivory', s * 4, 63.5, -6.5, 2, 3, 2)
  box('ivory', s * 4, 60.5, -2.5, 1, 1, 9, {pitch: -16, yaw: s * 14})
  box('ivory', s * 2.5, 57.5, -2, 1, 1, 8, {pitch: 10, yaw: s * 20})
 }
 for (const s of sides) tassel('tassel_' + side(s), s * 5, 61.5, 1.5, 'head')

 for (const s of sides) {
  bone('leg_' + side(s), s * 3.5, 22, 3)
  box('marble', s * 3.5, 20, 3, 5, 8, 6)
  box('glaze', s * 3.5, 15.5, 3, 4, 2, 4)
  bone('shin_' + side(s), s * 3.5, 14, 3, 'leg_' + side(s))
  box('banded', s * 3.5, 8, 3, 2, 14, 2)
  bone('foot_' + side(s), s * 3.5, 1, 3, 'shin_' + side(s))
  box('ivory', s * 3.5, 1, 2, 3, 2, 4)
  for (const a of [-26, 0, 26]) box('ivory', s * 3.5 - Math.sin(a * Math.PI / 180) * 4, .6, 1 - Math.cos(a * Math.PI / 180) * 4, 2, 1, 6, {yaw: a})
  box('ivory', s * 3.5, .6, 6, 1, 1, 4)
 }
}

{
 const {bone, box} = creature('ribbon_koi', {
  story: 'A koi swims through moonlight as if it were water. Its two ribbons write the names of visitors above the pool.',
  role: 'Creature', health: 18, collision: {width: 1.1, height: 1.4}, yaw: .98, pitch: .2, floats: true
 })
 bone('heart', 0, 22, 0, null)
 box('stamp', 0, 22, 1, 12, 14, 21)
 box('glaze', 0, 29, 1, 8, 2, 18)
 box('marble', 0, 15, 0, 8, 2, 16)
 box('marble', 0, 22, 14, 9, 10, 8)
 box('glaze', 0, 22, 12, 10, 11, 2)

 bone('head', 0, 22, -9)
 box('marble', 0, 21.5, -13, 11, 12, 9)
 box('ivory', 0, 20, -19, 9, 8, 5)
 box('glaze', 0, 27.5, -12, 9, 2, 9, {pitch: -8})
 box('glaze', 0, 24.6, -19, 5, 2, 6, {pitch: -16})
 for (const s of sides) {
  box('eye', s * 4.6, 23, -14.5, 3, 4, 4)
  box('glaze', s * 5.2, 20, -8.5, 2, 8, 2)
  box('ivory', s * 4, 17, -22, 1, 1, 5, {pitch: -20, yaw: -s * 24})
 }

 bone('dorsal', 0, 29, -3)
 box('fin', 0, 32.5, 1, 2, 9, 14, {pitch: 26})
 box('fin', 0, 38.5, 5.5, 2, 9, 11, {pitch: 38})
 box('marble', 0, 44, 8, 2, 7, 4, {pitch: 40})
 box('marble', 0, 41, 12.5, 2, 6, 4, {pitch: 52})
 for (const s of sides) {
  bone('fin_' + side(s), s * 5.5, 18, -4)
  box('fin', s * 9, 15.5, -2, 9, 2, 9, {roll: -s * 38, yaw: -s * 16})
  box('marble', s * 14.5, 10.8, 1, 8, 2, 6, {roll: -s * 46, yaw: -s * 16})
  bone('pelvic_' + side(s), s * 4, 16, 8)
  box('fin', s * 6, 14, 9, 7, 2, 6, {roll: -s * 40, yaw: -s * 24})
 }

 bone('tail', 0, 22, 17)
 box('glaze', 0, 22, 19, 6, 8, 4)
 for (const s of sides) {
  const yaw = s * 8, a = yaw * Math.PI / 180, y = s > 0 ? 32 : 16
  for (let i = 0; i < 5; i++) {
   const at = d => [s * 2 + Math.sin(a) * d, y, 20 + Math.cos(a) * d]
   bone('ribbon_' + side(s) + '_' + i, ...at(i * 11), i ? 'ribbon_' + side(s) + '_' + (i - 1) : 'tail')
   box('sash:' + s + ':' + i, ...at(i * 11 + 5.5), 0, 24, 11, {yaw})
  }
 }
}

{
 const {bone, box} = creature('glaze_darter', {
  story: 'A dragonfly patrols the lantern row on four painted panes. It stops in midair to check each flame.',
  role: 'Creature', health: 10, collision: {width: .8, height: .9}, yaw: .72, pitch: .42, floats: true
 })
 bone('heart', 0, 20, 0, null)
 box('marble', 0, 20, 0, 8, 8, 10)
 box('glaze', 0, 24, 0, 6, 2, 9)
 box('glaze', 0, 20, -4, 9, 5, 2)
 box('marble', 0, 20, 6.5, 6, 6, 4)

 bone('head', 0, 20, -5)
 box('marble', 0, 20, -8, 8, 7, 5)
 box('ivory', 0, 17, -10, 4, 3, 3)
 for (const s of sides) {
  box('glaze', s * 4, 21.5, -8.5, 5, 6, 5)
  box('eye', s * 4.3, 21.5, -10, 4, 5, 4)
  box('ivory', s * 2, 25.5, -10, 1, 4, 1, {pitch: -24, roll: -s * 16})
 }

 for (const s of sides) for (const [name, z, sweep, lift] of [['fore', -2, 14, 26], ['hind', 3, -24, 12]]) {
  bone('wing_' + name + '_' + side(s), s * 3, 24, z)
  const turn = {yaw: s * sweep, roll: s * lift, pivot: [s * 3, 24, z]}
  box('glaze', s * 5.5, 24, z, 5, 2, 3, turn)
  box('pane', s * 13.5, 24, z, 12, 1, 6, turn)
  box('pane', s * 24.5, 24, z + .5, 10, 1, 8, turn)
  box('pane', s * 31, 24, z + .5, 3, 1, 5, turn)
 }
 for (const s of sides) for (let i = 0; i < 3; i++) {
  bone('leg_' + side(s) + '_' + i, s * 3, 17, i * 3 - 3)
  box('ivory', s * 4.5, 15.5, i * 3 - 3, 4, 1, 1, {roll: -s * 38})
  box('ivory', s * 6, 12.6, i * 3 - 3, 1, 4, 1)
 }
 let z = 8, y = 20
 for (let i = 0; i < 5; i++) {
  const w = [5, 4, 4, 3, 3][i]
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y, z + 2, w, w, 4)
  box('glaze', 0, y, z + 5, w + 1, w + 1, 3)
  if (i === 4) box('lamp', 0, y, z + 8, 2, 2, 4)
  z += 6
 }
}

{
 const {bone, box, lotus, tassel} = creature('lotus_oracle', {
  story: 'A spirit wakes inside the oldest lotus. It folds four painted petals around anyone who tells the pool a secret.',
  role: 'Creature', health: 60, collision: {width: 1.1, height: 3}, yaw: .42, pitch: .16, floats: true
 })
 bone('heart', 0, 32, 0, null)
 box('glaze', 0, 33, 0, 11, 15, 8)
 box('stole', 0, 27, -5.5, 7, 25, 1)
 for (const s of sides) {
  box('marble', s * 5.5, 31, -4.3, 4, 18, 2, {roll: s * 3})
  box('marble', s * 7, 38.5, 0, 8, 5, 9, {roll: -s * 18})
  box('glaze', s * 6.5, 38.5, -5.6, 8, 3, 2, {roll: s * 30})
 }
 box('marble', 0, 41.5, 0, 14, 3, 12)
 box('crest', 0, 33, 4.6, 12, 14, 2)

 bone('robe', 0, 26, 0)
 box('glaze', 0, 21, .5, 10, 13, 7)
 for (const s of sides) {
  box('marble', s * 6, 18.5, 0, 4, 18, 8, {roll: s * 9})
  box('marble', s * 3.6, 16.5, 4, 5, 17, 2, {roll: s * 4})
  box('glaze', s * 4.5, 12, 0, 3, 9, 6, {roll: s * 4})
 }
 box('marble', 0, 11, 1, 5, 8, 5)
 box('cuff', 0, 6, 1, 4, 5, 4)
 box('ivory', 0, 2, 1, 2, 5, 2)

 bone('head', 0, 43, 0)
 box('helm', 0, 49, 0, 11, 13, 10)
 box('visage', 0, 48.5, -5.1, 8, 10, 1)
 for (const s of sides) box('marble', s * 5, 48.5, -4.5, 2, 12, 3)
 box('marble', 0, 43.6, -4.6, 13, 3, 3)
 box('marble', 0, 56.5, 0, 14, 3, 13)
 box('glaze', 0, 59, 0, 8, 2, 8)
 for (const s of sides) for (const e of sides) box('ivory', s * 5.8, 59, e * 5.3, 3, 3, 3)
 lotus(0, 59.5, 0)

 for (const s of sides) {
  bone('petal_low_' + side(s), s * 6, 40, 3)
  box('crest', s * 17, 41.5, 2, 19, 11, 2, {roll: s * 12, yaw: s * 12})
  box('marble', s * 27, 43.6, 4.2, 4, 7, 2, {roll: s * 12, yaw: s * 12})
  bone('petal_high_' + side(s), s * 5, 45, 5)
  box('crest', s * 14, 52, 6, 17, 11, 2, {roll: s * 40, yaw: s * 8})
  box('marble', s * 21, 58, 7, 4, 7, 2, {roll: s * 40, yaw: s * 8})

  bone('arm_' + side(s), s * 7, 38, 0)
  box('marble', s * 11, 33, 0, 6, 10, 7, {roll: s * 34})
  box('glaze', s * 14, 29.5, -1, 7, 4, 6, {roll: s * 22})
  box('marble', s * 12.5, 25, 1, 3, 8, 5, {roll: s * 12})
  bone('hand_' + side(s), s * 17, 30, -2, 'arm_' + side(s))
  box('ivory', s * 19, 31.5, -3, 5, 4, 5)
  tassel('tassel_' + side(s), s * 16, 29, -2, 'arm_' + side(s))
 }
}

{
 const {bone, box, lotus} = creature('lilypad_toad', {
  story: 'A toad wears a lily pad for a hat and calls it an umbrella. It croaks once before rain and twice before guests.',
  role: 'Creature', health: 16, collision: {width: 1.3, height: 1.4}, yaw: .5, pitch: .24
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 8, 3, 22, 12, 18)
 box('glaze', 0, 13, 6, 20, 4, 13)
 box('marble', 0, 5, -3, 18, 7, 12)
 box('glaze', 0, 8, 10.5, 16, 8, 5)

 bone('throat', 0, 8, -6)
 box('stamp', 0, 7.5, -7.5, 19, 10, 5)

 bone('head', 0, 13, -1)
 box('marble', 0, 14.5, -3, 22, 5, 15)
 box('glaze', 0, 17, 0, 14, 3, 11)
 for (const s of sides) {
  box('marble', s * 7.5, 19, -5, 8, 7, 8)
  box('eye', s * 7.5, 19, -8, 5, 5, 4)
  box('glaze', s * 11, 18.5, -3.5, 2, 5, 5)
 }

 bone('pad', 0, 21, 4, 'head')
 box('vine', 0, 21, 5, 3, 6, 3)
 for (let i = 0; i < 8; i++) {
  const angle = i * 45, a = angle * Math.PI / 180
  const reach = i % 2 ? 8.4 : 7.6
  box('leaf', -reach * Math.sin(a), 24.2 + i % 2 * .3, 5 - reach * Math.cos(a), 9, 1, 12, {yaw: angle, pitch: -5 - i % 3 * 2})
 }
 box('leaf', 0, 25, 5, 10, 1, 10)
 for (const [x, z] of [[-11, 1], [4, 18], [12, 9]]) box('leaf', x, 22, z, 3, 3, 1, {yaw: x * 8})
 box('glaze', 0, 25.5, 5, 5, 1, 5)
 lotus(0, 25.5, 5)

 for (const s of sides) {
  bone('leg_front_' + side(s), s * 9, 8, -5)
  box('marble', s * 11, 5.5, -6, 6, 9, 7, {roll: s * 8})
  box('glaze', s * 11.4, 8, -6, 7, 3, 8, {roll: s * 8})
  for (let i = -1; i < 2; i++) box('ivory', s * 13 + i * 2.6, 1, -11, 2, 2, 6, {yaw: -i * 14})
  bone('leg_rear_' + side(s), s * 10, 8, 8)
  box('marble', s * 13, 6.5, 8, 7, 9, 12)
  box('glaze', s * 13, 10, 8, 8, 3, 10)
  box('marble', s * 14.5, 1.5, 4, 6, 3, 12)
  for (let i = -1; i < 2; i++) box('ivory', s * 14.5 + i * 2.4, 1, -3, 2, 2, 5, {yaw: -i * 14})
 }
}

{
 const {bone, box, lotus} = creature('kiln_hatchling', {
  story: 'A young maw, still warm from the kiln. It practices its roar on the snails and has never frightened one.',
  role: 'Juvenile', health: 20, collision: {width: 1, height: .9}, yaw: .82, pitch: .28
 })
 bone('heart', 0, 9, 0, null)
 box('marble', 0, 9, 1, 13, 9, 18)
 box('stamp', 0, 10, 1, 15, 8, 12)
 box('glaze', 0, 14.5, 1, 13, 3, 16)
 box('marble', 0, 16, 1, 9, 2, 9)
 lotus(0, 16.5, 1)

 bone('head', 0, 10, -8)
 box('marble', 0, 11, -12, 13, 9, 9)
 box('glaze', 0, 15, -11, 11, 2, 7)
 box('marble', 0, 10.5, -20, 10, 5, 9)
 for (const s of sides) {
  box('eye', s * 5, 12.5, -15, 4, 4, 4)
  box('marble', s * 5, 15.6, -13.5, 5, 2, 6, {roll: s * 10})
  box('ivory', s * 3, 13.5, -22.5, 3, 2, 3)
  box('ivory', s * 4.3, 7, -23, 1, 3, 1)
  box('ivory', s * 4.3, 7, -18, 1, 3, 1)
 }
 bone('jaw', 0, 7, -10, 'head')
 box('marble', 0, 5.5, -17, 9, 3, 13)
 box('maw', 0, 7.2, -17, 7, 1, 11)
 for (const s of sides) box('ivory', s * 3.7, 7.8, -21, 1, 3, 1)

 for (const s of sides) for (const [name, z] of [['front', -5], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 6.5, 8, z)
  box('marble', s * 8, 5.5, z, 5, 8, 6)
  box('glaze', s * 8, 5, z, 6, 2, 7)
  box('marble', s * 8, 1.5, z - 1, 6, 3, 7)
  for (let i = -1; i < 2; i++) box('ivory', s * 8 + i * 2, 1, z - 5.3, 1, 2, 3)
 }
 const pitches = [2, -16, -30, -42, -50]
 let z = 9, y = 10
 pitches.forEach((pitch, i) => {
  const a = pitch * Math.PI / 180, w = [10, 8, 7, 5, 4][i], h = [8, 7, 6, 5, 4][i], d = 5
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, h, d + 1, {pitch})
  box('glaze', 0, y - Math.sin(a) * d / 2 + Math.cos(a) * h / 2, z + Math.cos(a) * d / 2 + Math.sin(a) * h / 2, Math.max(2, w - 2), 2, 3, {pitch})
  y -= Math.sin(a) * d
  z += Math.cos(a) * d
 })
}

{
 const {bone, box, lotus} = creature('scroll_snail', {
  story: 'A snail carries the court records in its shell. Each turn of the spiral holds one year.',
  role: 'Creature', health: 22, collision: {width: 1.1, height: 1.6}, yaw: .78, pitch: .24
 })
 bone('heart', 0, 4, 2, null)
 box('marble', 0, 3, 3, 14, 6, 28)
 box('ivory', 0, 1, 19, 10, 2, 9)
 box('marble', 0, 7, 3, 11, 3, 18)

 bone('head', 0, 5, -9)
 box('marble', 0, 5.5, -13, 13, 9, 11)
 box('marble', 0, 8, -10, 11, 6, 12, {pitch: -14})
 box('muzzle', 0, 4.5, -18.5, 10, 6, 2)
 for (const s of sides) {
  bone('stalk_' + side(s), s * 4, 11, -14, 'head')
  box('ivory', s * 4.3, 15, -14, 3, 9, 3, {roll: -s * 5})
  box('marble', s * 5, 21, -14, 6, 6, 5)
  box('eye', s * 5, 21, -16, 4, 4, 3)
 }

 bone('shell', 0, 8, 5)
 box('glaze', 0, 18, 6, 12, 20, 20)
 box('scroll', 0, 18, 6, 16, 18, 18)
 box('glaze', 0, 18, 6, 14, 20, 16)
 box('crest', 0, 17, -4.4, 11, 13, 2)
 box('crest', 0, 17, 16.4, 11, 13, 2)
 box('marble', 0, 28.3, 6, 10, 2, 10)
 lotus(0, 29, 6)
}

{
 const {bone, box, lotus} = creature('gate_lion', {
  story: 'Two lions once flanked the court gate. One still stands, and it guards every doorway it finds with a lotus on its brow.',
  role: 'Creature', health: 40, collision: {width: 1.2, height: 2.4}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 14, 2, null)
 box('marble', 0, 15, 4, 14, 11, 22)
 box('stamp', 0, 14.5, 5, 16, 8, 14)
 box('glaze', 0, 21, 5, 12, 3, 18)
 box('marble', 0, 17, -7, 15, 13, 8)
 box('glaze', 0, 13, -10.5, 11, 4, 2)

 bone('head', 0, 24, -9)
 box('marble', 0, 26, -15, 12, 11, 9)
 box('glaze', 0, 32, -14.5, 13, 2, 9)
 box('muzzle', 0, 23, -21, 9, 6, 3)
 for (const s of sides) {
  box('eye', s * 3.4, 27.5, -20, 4, 4, 2)
  box('marble', s * 6.6, 31.5, -13, 3, 4, 3, {roll: -s * 20})
  box('ivory', s * 3, 19.5, -22, 1, 3, 1)
 }
 box('marble', 0, 33.5, -14.5, 7, 2, 7)
 lotus(0, 34, -14.5)
 bone('jaw', 0, 21, -17, 'head')
 box('marble', 0, 19, -19.5, 9, 3, 7)
 box('maw', 0, 20.6, -20, 7, 1, 5)
 bone('mane', 0, 26, -11, 'head')
 box('crest', 0, 26, -10, 18, 18, 3)
 for (let i = 0; i < 12; i++) {
  const angle = i * 30, a = angle * Math.PI / 180
  box(i % 2 ? 'ivory' : 'glaze', 10.5 * Math.sin(a), 26 + 10.5 * Math.cos(a), -9.5, 5, 7, 4, {roll: -angle})
 }

 for (const s of sides) for (const [name, z] of [['front', -6], ['rear', 11]]) {
  bone('leg_' + name + '_' + side(s), s * 5.5, 12, z)
  if (name === 'rear') {
   box('marble', s * 6, 11, z, 5, 10, 8)
   box('marble', s * 5.8, 5, z - 1, 4, 6, 5)
  } else box('marble', s * 5.6, 8, z, 5, 9, 6)
  box('cuff', s * 5.8, 4.5, z - 1, 6, 3, 7)
  box('marble', s * 5.8, 1.5, z - 1.5, 6, 3, 8)
  for (let i = -1; i < 2; i++) box('ivory', s * 5.8 + i * 2, 1, z - 6.2, 1, 2, 2)
 }
 const pitches = [-30, -62, -96]
 let z = 15, y = 18
 pitches.forEach((pitch, i) => {
  const a = pitch * Math.PI / 180, w = [4, 4, 3][i], d = 5
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d + 1, {pitch})
  y -= Math.sin(a) * d
  z += Math.cos(a) * d
 })
 box('glaze', 0, y + 1.5, z - 1, 7, 6, 6, {pitch: 20})
 box('ivory', 0, y + 5, z - 2.5, 4, 4, 4, {pitch: 20})
}

{
 const {bone, box, lotus} = creature('mortar_hare', {
  story: 'The hare from the moon came down with its mortar. It grinds fallen moonlight into the glaze that keeps the court blue.',
  role: 'Creature', health: 14, collision: {width: .8, height: 1.4}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 10, 2, null)
 box('marble', 0, 10, 4, 11, 10, 14)
 box('glaze', 0, 15, 5, 9, 3, 11)
 box('marble', 0, 12, -3, 9, 9, 6)
 box('ivory', 0, 7, -2.5, 7, 4, 5)
 box('marble', 0, 17, 5, 6, 2, 6)
 lotus(0, 17.5, 5)

 bone('tail', 0, 11, 11)
 box('ivory', 0, 11, 12.5, 4, 4, 3)

 bone('head', 0, 16, -4)
 box('marble', 0, 19, -6, 9, 8, 8)
 box('glaze', 0, 23, -5.5, 8, 2, 6)
 box('ivory', 0, 16.5, -7.5, 10, 3, 5)
 box('ivory', 0, 17, -10.5, 5, 3, 3)
 box('glaze', 0, 18.6, -12.3, 2, 1, 1)
 for (const s of sides) box('eye', s * 4.3, 20, -8, 3, 3, 3)
 for (const s of sides) {
  const roll = -s * 12, base = [s * 2.6, 23, -4]
  const at = d => [base[0], base[1] + d]
  bone('ear_' + side(s), ...base, 'head')
  box('marble', ...at(6), -4, 3, 12, 2, {roll, pivot: base})
  box('petal:2:10:90', ...at(5.5), -5.2, 1, 8, 1, {roll, pivot: base})
  box('glaze', ...at(12.5), -4, 3, 3, 2, {roll, pivot: base})
 }

 for (const s of sides) {
  bone('arm_' + side(s), s * 3.8, 12, -5)
  box('marble', s * 4, 9, -7.5, 3, 6, 3)
  box('ivory', s * 4, 6.5, -9.8, 3, 3, 3)
  bone('leg_' + side(s), s * 5, 10, 6)
  box('marble', s * 5.8, 8.5, 6, 4, 9, 9)
  box('marble', s * 5.8, 3.5, 7.5, 3, 4, 4)
  box('ivory', s * 5.8, 1, 4, 4, 2, 10)
 }

 bone('mortar', 0, 8, -12)
 box('cuff', 0, 6.5, -12, 8, 5, 7)
 box('marble', 0, 9.5, -12, 10, 2, 9)
 box('pearl', 0, 10.4, -12, 6, 1, 5)
 box('marble', 0, 3, -12, 5, 2, 4)
 const tilt = 22, foot = [-.8, 9, -12.5]
 const reach = d => [foot[0], foot[1] + d, foot[2]]
 bone('pestle', ...foot, 'mortar')
 box('ivory', ...reach(6), 2, 12, 2, {roll: tilt, pivot: foot})
 box('glaze', ...reach(12.5), 3, 3, 3, {roll: tilt, pivot: foot})
}

{
 const {bone, box, lotus} = creature('lotus_pekingese', {
  story: 'A lapdog of the old court, small enough to sleep in a tea bowl. It carries its lotus like a crown and its plumed tail like a banner.',
  role: 'Companion', health: 12, collision: {width: .7, height: 1.1}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 8, 3, 10, 8, 14)
 box('glaze', 0, 12.5, 4, 8, 2, 11)
 box('ivory', 0, 5, 1, 8, 3, 10)
 box('crest', 0, 10, -4, 14, 8, 5)

 bone('head', 0, 12, -5)
 box('marble', 0, 15, -8, 12, 10, 8)
 box('glaze', 0, 20.5, -8, 9, 2, 7)
 box('muzzle', 0, 13, -12.5, 7, 4, 2)
 box('glaze', 0, 14.6, -13.8, 2, 1, 1)
 box('maw', 0, 11.6, -12.8, 3, 1, 1)
 for (const s of sides) box('eye', s * 3.4, 16.5, -11.8, 3, 3, 2)
 box('marble', 0, 22.3, -8, 6, 2, 6)
 lotus(0, 23, -8)
 for (const s of sides) {
  bone('ear_' + side(s), s * 5.5, 19, -7, 'head')
  box('marble', s * 7, 14.5, -7, 2, 9, 5, {roll: -s * 6})
  box('glaze', s * 7.2, 10.5, -7, 2, 1, 4, {roll: -s * 6, pivot: [s * 5.5, 19, -7]})
  box('ivory', s * 7.3, 9.5, -7, 2, 2, 4, {roll: -s * 6})
 }

 bone('tail', 0, 11, 9)
 box('marble', 0, 14, 10, 4, 6, 4, {pitch: -20})
 box('ivory', 0, 17.5, 8, 8, 4, 8, {pitch: 10})
 box('glaze', 0, 19.3, 5, 6, 3, 6, {pitch: 22})
 box('ivory', 0, 18.5, 1.5, 4, 2, 4, {pitch: 30})

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 6, z)
  box('marble', s * 3.5, 3.5, z, 3, 5, 3)
  box('ivory', s * 3.5, 1, z - .5, 4, 2, 4)
 }
}

{
 const {bone, box} = creature('temple_chow', {
  story: 'A chow from the temple kitchens with a cobalt tongue, as if it once drank the glaze. It walks the terrace on stiff legs and growls at nothing.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.9}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 13, 2, null)
 box('marble', 0, 13, 4, 14, 10, 20)
 box('glaze', 0, 18.5, 5, 11, 3, 16)
 box('stamp', 0, 13, 5, 15, 7, 12)
 box('ivory', 0, 18, -6, 18, 12, 8)

 bone('head', 0, 20, -9)
 box('marble', 0, 23, -13, 13, 11, 9)
 box('glaze', 0, 29, -12.5, 10, 2, 7)
 box('ivory', 0, 20.5, -19.5, 8, 6, 5)
 box('glaze', 0, 22.7, -22.3, 3, 2, 1)
 for (const s of sides) {
  box('eye', s * 3.6, 25, -17.8, 3, 3, 1)
  box('marble', s * 3.6, 26.8, -17.4, 4, 1, 2)
  box('marble', s * 4.5, 30.5, -11, 3, 4, 3, {roll: s * 8})
  // A chow's ruff stands out past the cheeks and breaks the square head.
  box('ivory', s * 7.6, 22, -12, 3, 10, 6, {roll: s * 12})
  box('marble', s * 6.6, 28, -12, 3, 3, 5, {roll: s * 24})
 }
 bone('tongue', 0, 18, -21, 'head')
 box('glaze', 0, 16.5, -21.5, 3, 3, 1)

 bone('tail', 0, 18, 12)
 box('ivory', 0, 21, 12.5, 7, 6, 6, {pitch: -20})
 box('marble', 0, 24, 9, 6, 4, 6, {pitch: 10})
 box('glaze', 0, 24.5, 5.5, 4, 3, 3)

 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 4.5, 10, z)
  box('marble', s * 4.5, 5.5, z, 5, 9, 5)
  box('cuff', s * 4.5, 3, z, 6, 3, 6)
  box('ivory', s * 4.5, 1, z - .5, 6, 2, 7)
 }
}

{
 const {bone, box} = creature('moon_moth', {
  story: 'A moth that only flies when the moon sits in the pool. It fans the lanterns with four pale wings and never lands on a lit one.',
  role: 'Creature', health: 8, collision: {width: .8, height: .8}, yaw: .62, pitch: .5, floats: true
 })
 bone('heart', 0, 22, 0, null)
 box('ivory', 0, 22, -1, 6, 6, 7)
 box('glaze', 0, 25, -1, 5, 1, 6)
 box('marble', 0, 21.5, 6, 5, 5, 8)
 box('banded', 0, 21, 11, 3, 3, 4)

 bone('head', 0, 22, -4)
 box('ivory', 0, 22, -6.5, 5, 5, 4)
 for (const s of sides) {
  box('eye', s * 2.4, 22.5, -8, 3, 3, 2)
  bone('antenna_' + side(s), s * 1.5, 24, -7, 'head')
  box('ivory', s * 2.5, 27.5, -9, 1, 7, 1, {pitch: 30, roll: -s * 20, pivot: [s * 1.5, 24, -7]})
  box('fin', s * 4, 28.5, -10.5, 4, 6, 0, {pitch: 30, roll: -s * 20, pivot: [s * 1.5, 24, -7]})
 }

 for (const s of sides) for (const [name, z, w, d, sweep] of [['fore', -2, 16, 11, -10], ['hind', 4, 12, 9, 18]]) {
  bone('wing_' + name + '_' + side(s), s * 2.5, 24, z)
  const turn = {yaw: s * sweep, pivot: [s * 2.5, 24, z]}
  box('plume', s * (2.5 + w / 2), 24, z + d / 2 - 2, w, 0, d, turn)
  if (name === 'hind') box('plume', s * 8, 24, z + d + 4, 3, 0, 10, turn)
 }
 for (const s of sides) for (let i = 0; i < 2; i++) {
  bone('leg_' + side(s) + '_' + i, s * 2, 19.5, i * 3 - 3)
  box('ivory', s * 3.5, 17, i * 3 - 3, 1, 5, 1, {roll: -s * 24})
 }
}

{
 const {bone, box, lotus} = creature('pool_terrapin', {
  story: 'A terrapin wearing an upturned rice bowl for a shell. It suns itself on the pool rim and keeps a lotus growing from the foot of the bowl.',
  role: 'Creature', health: 20, collision: {width: 1, height: .9}, yaw: .74, pitch: .3
 })
 bone('heart', 0, 6, 1, null)
 box('ivory', 0, 4, 1, 12, 3, 16)
 box('marble', 0, 6, 1, 18, 2, 20)
 box('stamp', 0, 9, 1, 16, 5, 18)
 box('glaze', 0, 12.5, 1, 12, 2, 14)
 box('marble', 0, 14, 1, 8, 1, 8)
 box('cuff', 0, 15, 1, 6, 2, 6)
 lotus(0, 16, 1)

 bone('head', 0, 6, -8)
 box('marble', 0, 6, -10.5, 4, 4, 5)
 box('marble', 0, 7.5, -14, 6, 5, 6)
 box('glaze', 0, 10.3, -14, 5, 1, 5)
 box('maw', 0, 6, -17.1, 4, 1, 1)
 for (const s of sides) box('eye', s * 2.6, 8.5, -16.2, 3, 3, 2)

 bone('tail', 0, 5, 10)
 box('marble', 0, 4.5, 12, 3, 2, 4, {pitch: -10})

 for (const s of sides) for (const [name, z] of [['front', -6], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 6, 5, z)
  box('marble', s * 7, 2.5, z, 4, 5, 4)
  box('glaze', s * 7.2, 4, z, 5, 1, 5)
  box('ivory', s * 7.5, 1, z - 1, 4, 2, 5)
 }
}

{
 const {bone, box} = creature('glaze_peacock', {
  story: 'A peacock painted in a single breath of cobalt. Its train carries the eyes of every lantern in the court, and it opens them all at once to stare down the moon.',
  role: 'Creature', health: 18, collision: {width: .8, height: 2}, yaw: .5, pitch: .18
 })
 bone('heart', 0, 16, 1, null)
 box('glaze', 0, 17, 1, 9, 9, 13)
 box('marble', 0, 15, -1, 7, 5, 8)
 box('glaze', 0, 21, -4, 7, 4, 5, {pitch: 20})
 box('glaze', 0, 17, 10, 6, 5, 6, {pitch: -16})
 for (const s of sides) {
  bone('wing_' + side(s), s * 4.5, 20, -2)
  box('crest', s * 5, 17, 2, 2, 8, 12, {pitch: 10})
  box('marble', s * 5, 15, 9, 1, 4, 6, {pitch: 20})
 }

 bone('neck', 0, 21, -5)
 box('glaze', 0, 25, -6, 4, 9, 4, {pitch: 10})
 bone('head', 0, 29, -7, 'neck')
 box('glaze', 0, 31, -8, 6, 5, 6)
 box('ivory', 0, 30.5, -12, 2, 2, 3)
 for (const s of sides) box('eye', s * 3.1, 31.5, -9, 1, 3, 3)
 for (const [x, roll] of [[-1.5, 16], [0, 0], [1.5, -16]]) {
  box('ivory', x, 36, -8, 1, 4, 1, {roll, pivot: [x, 34, -8]})
  box('pearl', x - Math.sin(roll * Math.PI / 180) * 3, 38.5, -8, 2, 2, 1, {roll, pivot: [x, 34, -8]})
 }

 bone('fan', 0, 20, 10)
 for (let i = -3; i <= 3; i++) {
  box('plume', 0, 30, 11 + Math.abs(i) * .3, 6, 22, 0, {roll: i * 22, pitch: 16, pivot: [0, 20, 11]})
 }

 for (const s of sides) {
  bone('leg_' + side(s), s * 2.5, 14, 2)
  box('marble', s * 2.5, 12.5, 2, 4, 5, 5)
  bone('shin_' + side(s), s * 2.5, 10, 2, 'leg_' + side(s))
  box('banded', s * 2.5, 5.5, 2, 2, 9, 2)
  bone('foot_' + side(s), s * 2.5, 1, 2, 'shin_' + side(s))
  box('ivory', s * 2.5, .5, 1, 2, 1, 4)
  for (const a of [-30, 30]) box('ivory', s * 2.5 - Math.sin(a * Math.PI / 180) * 2.5, .5, -.2, 1, 1, 4, {yaw: a})
  box('ivory', s * 2.5, .5, 4.5, 1, 1, 3)
 }
}

{
 const {bone, box} = creature('moon_fox', {
  story: 'A fox that stole a drop of moonlight from the pool and hid it in the tip of its tail. The court has let it keep the light.',
  role: 'Creature', health: 16, collision: {width: .7, height: 1.2}, yaw: .8, pitch: .22
 })
 bone('heart', 0, 10, 2, null)
 box('marble', 0, 10, 3, 8, 7, 14)
 box('glaze', 0, 14, 4, 6, 2, 11)
 box('ivory', 0, 8, -3, 7, 6, 4)

 bone('head', 0, 13, -4)
 box('marble', 0, 15, -7.5, 8, 7, 7)
 box('glaze', 0, 19, -7, 6, 2, 5)
 box('ivory', 0, 13.5, -13, 4, 3, 5)
 box('glaze', 0, 14.6, -15.8, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.6, 16.5, -11, 3, 3, 1)
  box('ivory', s * 4.2, 13, -8, 1, 3, 4)
  bone('ear_' + side(s), s * 2.8, 18, -6, 'head')
  box('marble', s * 3, 20.5, -6, 4, 5, 2, {roll: -s * 10, pivot: [s * 2.8, 18, -6]})
  box('marble', s * 3.4, 23.5, -6, 2, 2, 2, {roll: -s * 10, pivot: [s * 2.8, 18, -6]})
  box('petal:2:10:90', s * 3, 20.5, -7.2, 2, 3, 1, {roll: -s * 10, pivot: [s * 2.8, 18, -6]})
 }

 // The brush rises behind the fox: each segment starts inside the last.
 let at = [12, 9]
 for (const [i, [length, w, rise]] of [[7, 5, 24], [8, 7, 42], [6, 6, 62]].entries()) {
  const a = rise * Math.PI / 180, dy = Math.sin(a), dz = Math.cos(a)
  bone('tail_' + i, 0, at[0], at[1], i ? 'tail_' + (i - 1) : 'heart')
  box(i === 2 ? 'ivory' : 'marble', 0, at[0] + dy * length / 2, at[1] + dz * length / 2, w, w, length + 1, {pitch: -rise})
  if (i === 1) box('glaze', 0, at[0] + dy * length / 2 + dz * w / 2, at[1] + dz * length / 2 - dy * w / 2, w - 2, 1, length - 2, {pitch: -rise})
  if (i === 2) box('pearl', 0, at[0] + dy * (length + 2), at[1] + dz * (length + 2), 4, 4, 4, {pitch: -rise})
  at = [at[0] + dy * length * .8, at[1] + dz * length * .8]
 }

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 2.8, 8, z)
  box('marble', s * 2.8, 5, z, 3, 6, 3)
  box('glaze', s * 2.8, 2.5, z, 3, 1, 3)
  box('ivory', s * 2.8, 1, z - .5, 3, 2, 4)
 }
}

{
 const {bone, box, lotus} = creature('vase_hopper', {
  story: 'A plum vase that woke when the moon fell into the pool. It hops after visitors, and its lid rattles every time it lands.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.9}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 2, 0, null)
 box('ivory', 0, 1, 0, 8, 2, 8)
 box('cuff', 0, 4, 0, 10, 4, 10)
 box('stamp', 0, 11, 0, 14, 10, 14)
 box('glaze', 0, 17, 0, 12, 2, 12)
 box('marble', 0, 19, 0, 9, 2, 9)
 box('banded', 0, 22.5, 0, 6, 5, 6)
 box('marble', 0, 25.5, 0, 8, 1, 8)
 for (const s of sides) box('eye', s * 3, 12.5, -7.1, 3, 3, 1)
 box('maw', 0, 9.5, -7.1, 4, 1, 1)

 bone('lid', 0, 26, 0)
 box('glaze', 0, 27, 0, 9, 2, 9)
 box('marble', 0, 28.5, 0, 5, 1, 5)
 lotus(0, 29, 0)

 for (const s of sides) {
  bone('handle_' + side(s), s * 5, 21, 0)
  box('glaze', s * 6.5, 21.5, 0, 3, 2, 2)
  box('ivory', s * 8, 19.5, 0, 2, 4, 2)
 }
}

{
 const {bone, box, lotus} = creature('pearl_otter', {
  story: 'An otter that dives for the pearls the moon left in the pool. It keeps the best one on its belly and rolls it from paw to paw.',
  role: 'Creature', health: 16, collision: {width: .7, height: .8}, yaw: .74, pitch: .26
 })
 bone('heart', 0, 7, 2, null)
 box('marble', 0, 7, 3, 8, 7, 16)
 box('glaze', 0, 11, 4, 6, 2, 13)
 box('ivory', 0, 4.5, 1, 6, 2, 10)

 bone('head', 0, 9, -5)
 box('marble', 0, 10, -8.5, 7, 6, 6)
 box('glaze', 0, 13.5, -8, 5, 1, 4)
 box('ivory', 0, 9, -12.5, 5, 3, 3)
 box('glaze', 0, 10.4, -14.2, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.4, 11.6, -11.3, 3, 3, 1)
  box('marble', s * 3.4, 13.5, -7, 2, 2, 2)
  box('ivory', s * 3.6, 9, -13, 2, 1, 1, {yaw: -s * 20})
 }

 bone('pearl', 0, 5, -5)
 box('pearl', 0, 5, -7.5, 3, 3, 3)

 bone('tail_0', 0, 7, 10)
 box('marble', 0, 6.5, 13, 5, 4, 6, {pitch: 8})
 bone('tail_1', 0, 6, 15.5, 'tail_0')
 box('glaze', 0, 5.5, 19, 5, 2, 7, {pitch: 6})

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 5, z)
  box('marble', s * 3.6, 3, z, 3, 4, 3)
  box('ivory', s * 3.6, 1, z - .5, 3, 2, 4)
 }
}

{
 const {bone, box} = creature('lotus_deer', {
  story: 'A fawn whose antlers grew as lotus stems. Buds open at the tips each spring, and it lowers its head to let the moths drink.',
  role: 'Creature', health: 20, collision: {width: .8, height: 2.1}, yaw: .74, pitch: .18
 })
 bone('heart', 0, 17, 2, null)
 box('marble', 0, 17, 3, 8, 8, 15)
 box('glaze', 0, 21.5, 4, 6, 1, 12)
 box('stamp', 0, 17, 4, 9, 6, 9)
 box('ivory', 0, 13.5, 3, 6, 1, 10)
 bone('tail', 0, 20, 10)
 box('ivory', 0, 19, 11, 3, 3, 2, {pitch: -20})

 bone('neck', 0, 20, -3)
 box('marble', 0, 24, -5, 4, 9, 4, {pitch: 18})
 box('glaze', 0, 21.5, -5.5, 5, 3, 5, {pitch: 18})
 bone('head', 0, 28, -7, 'neck')
 box('marble', 0, 29.5, -8.5, 6, 5, 6)
 box('ivory', 0, 28.5, -13, 4, 3, 4)
 box('glaze', 0, 29.5, -15.2, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 3.1, 30.3, -10, 1, 3, 3)
  bone('ear_' + side(s), s * 3, 31, -7, 'head')
  box('marble', s * 5, 31.5, -7, 4, 2, 1, {roll: s * 20, pivot: [s * 3, 31, -7]})
  box('petal:2:10:90', s * 5, 31.5, -7.6, 3, 1, 1, {roll: s * 20, pivot: [s * 3, 31, -7]})
  const base = [s * 2, 32, -8]
  box('vine', s * 2.5, 35, -8, 1, 6, 1, {roll: -s * 12, pivot: base})
  box('vine', s * 4.3, 36.5, -8, 1, 4, 1, {roll: -s * 52, pivot: base})
  box('petal:2:0:100', s * 2.9, 39, -8, 2, 3, 2, {roll: -s * 12, pivot: base})
  box('petal:2:0:100', s * 7, 37.3, -8, 2, 3, 2, {roll: -s * 52, pivot: base})
 }

 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 2.8, 15, z)
  box('marble', s * 2.8, 11, z, 3, 7, 3)
  box('ivory', s * 2.8, 5, z, 2, 7, 2)
  box('glaze', s * 2.8, 1, z - .5, 3, 2, 3)
 }
}

{
 const {bone, box} = creature('frill_axolotl', {
  story: 'An axolotl that lives under the lily pads and breathes through six glass petals. They glow brighter whenever someone drops a coin in the pool.',
  role: 'Creature', health: 12, collision: {width: .9, height: .6}, yaw: .74, pitch: .32
 })
 bone('heart', 0, 5, 2, null)
 box('marble', 0, 5, 3, 10, 6, 14)
 box('glaze', 0, 8.5, 3, 4, 1, 12)
 box('ivory', 0, 2.5, 3, 8, 1, 12)

 bone('head', 0, 5, -4)
 box('marble', 0, 6, -8.5, 12, 6, 9)
 box('ivory', 0, 4, -12.5, 10, 2, 2)
 box('maw', 0, 5.5, -13.1, 6, 1, 1)
 for (const s of sides) box('eye', s * 3.8, 8, -12.9, 3, 3, 2)
 for (const s of sides) {
  bone('gill_' + side(s), s * 5.5, 8, -7, 'head')
  for (const [i, z] of [-10, -7, -4].entries()) {
   const pivot = [s * 5.5, 8 - i, z]
   box('petal:3:0:100', s * 5.5, 12 - i, z, 1, 8, 2, {roll: -s * (28 + i * 28), yaw: s * (i - 1) * 14, pivot})
  }
 }

 let z = 10, y = 5
 for (let i = 0; i < 3; i++) {
  const w = [6, 4, 2][i], h = [5, 4, 3][i]
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y, z + 2.5, w, h, 6)
  box('fin', 0, y + h / 2 + 1, z + 2.5, 1, 3, 6)
  z += 5.5
 }

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 4.5, 4, z)
  box('marble', s * 6.5, 2.5, z, 4, 3, 3)
  box('ivory', s * 8, 1, z - .5, 3, 2, 4)
 }
}

{
 const {bone, box} = creature('topknot_shih_tzu', {
  story: 'A lion dog of the inner court whose coat sweeps the terrace like a robe. A maid ties its topknot with a cobalt cord each morning and hangs a moon bead from the bow.',
  role: 'Companion', health: 12, collision: {width: .7, height: 1.1}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 9, 3, 10, 7, 14)
 box('glaze', 0, 13, 4, 8, 2, 11)
 box('ivory', 0, 9.5, -4, 11, 8, 4)
 for (const s of sides) {
  box('ivory', s * 5.4, 6.5, 3, 2, 7, 13)
  box('glaze', s * 5.6, 3.5, 3, 2, 1, 12)
 }

 bone('head', 0, 12, -5)
 box('marble', 0, 15, -8.5, 11, 9, 8)
 box('ivory', 0, 13, -13, 6, 4, 2)
 box('glaze', 0, 14.6, -14.3, 2, 1, 1)
 box('ivory', 0, 10.5, -12.5, 5, 3, 2)
 box('maw', 0, 12.2, -14.1, 2, 1, 1)
 for (const s of sides) box('eye', s * 3.3, 16.3, -12.8, 3, 3, 1)
 box('glaze', 0, 19.9, -8.5, 8, 1, 6)
 for (const s of sides) {
  bone('ear_' + side(s), s * 5, 18, -8, 'head')
  box('marble', s * 6.2, 13, -8, 2, 10, 5, {roll: -s * 4})
  box('glaze', s * 6.4, 7.5, -8, 2, 1, 4, {roll: -s * 4, pivot: [s * 5, 18, -8]})
 }
 bone('topknot', 0, 20, -8.5, 'head')
 box('cuff', 0, 21, -8.5, 4, 2, 4)
 box('ivory', 0, 24, -8.5, 3, 4, 3, {pitch: -10})
 box('glaze', 0, 23.5, -6.6, 5, 2, 1)
 box('pearl', 0, 22, -5.8, 2, 2, 2)

 bone('tail', 0, 12, 9)
 box('ivory', 0, 15, 9.5, 4, 5, 4, {pitch: -24})
 box('marble', 0, 17.8, 7, 7, 3, 6, {pitch: 14})
 box('ivory', 0, 18.4, 3.6, 5, 2, 4, {pitch: 28})

 for (const s of sides) for (const [name, z] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 6, z)
  box('marble', s * 3, 3.5, z, 3, 5, 3)
  box('ivory', s * 3, 1, z - .5, 4, 2, 4)
 }
}

{
 const {bone, box} = creature('moon_saluki', {
  story: 'A sighthound that races the moon along the terrace rim every night and has never once let it win. Its feathered ears stream behind it like banners.',
  role: 'Creature', health: 18, collision: {width: .7, height: 1.6}, yaw: .74, pitch: .2
 })
 bone('heart', 0, 16, 2, null)
 box('marble', 0, 17, 3, 6, 6, 16)
 box('glaze', 0, 20.5, 4, 4, 1, 12)
 box('ivory', 0, 15.5, -4.5, 6, 8, 5)
 box('ivory', 0, 14, 4, 4, 2, 9)

 bone('neck', 0, 19, -5)
 box('marble', 0, 23, -7, 4, 9, 4, {pitch: 24})
 box('cuff', 0, 20.5, -6, 5, 3, 5, {pitch: 24})
 box('pearl', 0, 18.4, -8.6, 2, 2, 2)
 bone('head', 0, 27, -9, 'neck')
 box('marble', 0, 28, -10.5, 5, 5, 6)
 box('ivory', 0, 27, -15.5, 3, 3, 5)
 box('glaze', 0, 28, -18.2, 2, 1, 1)
 box('glaze', 0, 30.8, -10, 3, 1, 4)
 for (const s of sides) {
  box('eye', s * 2.6, 29, -12.6, 1, 3, 3)
  bone('ear_' + side(s), s * 2.6, 30, -9, 'head')
  box('drape', s * 3.6, 26, -8.5, 1, 8, 3, {roll: -s * 8, pivot: [s * 2.6, 30, -9]})
 }

 let at = [17, 10]
 for (const [i, [length, w, rise]] of [[6, 2, -40], [6, 2, -10], [5, 2, 30]].entries()) {
  const a = rise * Math.PI / 180, dy = Math.sin(a), dz = Math.cos(a)
  bone('tail_' + i, 0, at[0], at[1], i ? 'tail_' + (i - 1) : 'heart')
  box(i === 2 ? 'glaze' : 'marble', 0, at[0] + dy * length / 2, at[1] + dz * length / 2, w, w, length + 1, {pitch: -rise})
  at = [at[0] + dy * length * .85, at[1] + dz * length * .85]
 }

 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 2.2, 15, z)
  box('marble', s * 2.2, 11.5, z, 3, 8, 3)
  box('ivory', s * 2.2, 5, z, 2, 6, 2)
  box('glaze', s * 2.2, 1, z - .5, 3, 2, 3)
 }
}

{
 const {bone, box} = creature('chime_pug', {
  story: 'A pug that wears a porcelain wind chime on its collar. It snores in the pavilion doorway, and the chime rings softly with every breath.',
  role: 'Companion', health: 14, collision: {width: .7, height: .9}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 9, 3, 10, 8, 13)
 box('glaze', 0, 13.5, 5, 7, 1, 9)
 box('cuff', 0, 10.5, -3.5, 11, 3, 3)
 box('ivory', 0, 6.4, 1, 8, 2, 10)

 bone('chime', 0, 9, -5)
 box('ivory', 0, 7.5, -5.5, 1, 3, 1)
 box('glaze', 0, 5, -5.5, 4, 3, 4)
 box('lamp', 0, 3, -5.5, 2, 2, 2)

 bone('head', 0, 12, -4)
 box('marble', 0, 14.5, -8, 10, 9, 7)
 box('glaze', 0, 13, -11.8, 7, 5, 1)
 box('ivory', 0, 11.5, -12.2, 4, 2, 1)
 box('maw', 0, 14.6, -12.4, 2, 1, 1)
 box('marble', 0, 17.5, -11.7, 8, 1, 1)
 for (const s of sides) {
  box('eye', s * 3.3, 16, -12.1, 3, 3, 1)
  bone('ear_' + side(s), s * 4.5, 18.5, -7, 'head')
  box('glaze', s * 5.5, 18, -7.5, 3, 3, 1, {roll: -s * 30, pivot: [s * 4.5, 18.5, -7]})
 }

 bone('tail', 0, 12, 9)
 box('marble', 0, 14, 9.5, 3, 4, 3, {pitch: -30})
 box('glaze', 0, 15.8, 7.8, 3, 3, 3)

 for (const s of sides) for (const [name, z] of [['front', -1], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 6, z)
  box('marble', s * 3.5, 3.5, z, 3, 5, 3)
  box('ivory', s * 3.5, 1, z - .5, 4, 2, 4)
 }
}

{
 const {bone, box} = creature('tile_pangolin', {
  story: 'A pangolin that grew its scales from fallen roof tiles. When a lantern goes out it rolls into a glazed ball and waits for the light to return.',
  role: 'Creature', health: 24, collision: {width: .8, height: .9}, yaw: .76, pitch: .26
 })
 bone('heart', 0, 7, 1, null)
 box('marble', 0, 7, 1, 8, 6, 14)
 box('ivory', 0, 4, 0, 6, 2, 12)
 for (const [i, z] of [-5, -1, 3, 7].entries()) {
  box(i % 2 ? 'step' : 'glaze', 0, i === 0 || i === 3 ? 9.5 : 10, z, i === 0 || i === 3 ? 8 : 10, 3, 5, {pitch: -8})
  for (const s of sides) box('glaze', s * 4.6, 7.5, z, 2, 4, 4, {roll: -s * 10})
 }

 bone('head', 0, 7, -6)
 box('marble', 0, 7, -9, 5, 5, 5)
 box('glaze', 0, 9.6, -8.5, 4, 1, 4)
 box('ivory', 0, 5.5, -13, 3, 3, 4, {pitch: 12})
 box('glaze', 0, 4.5, -15, 2, 1, 1)
 for (const s of sides) box('eye', s * 2.2, 8, -11.2, 1, 3, 3)

 bone('tail_0', 0, 7, 8)
 box('step', 0, 7, 11.5, 8, 4, 7, {pitch: 10})
 bone('tail_1', 0, 5.8, 14.5, 'tail_0')
 box('glaze', 0, 4.5, 17.5, 6, 3, 6, {pitch: 14})
 box('pearl', 0, 3.6, 20.6, 2, 2, 2)

 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 5, z)
  box('marble', s * 3.8, 3, z, 3, 4, 3)
  box('ivory', s * 3.8, 1, z - 1, 3, 2, 4)
 }
}

{
 const {bone, box} = creature('qilin_foal', {
  story: 'A young qilin born from the glaze kiln on the night the moon fell. Its single horn ends in a bud, and its hooves never crush the lotus it walks on.',
  role: 'Creature', health: 26, collision: {width: .8, height: 2}, yaw: .74, pitch: .18
 })
 bone('heart', 0, 16, 2, null)
 box('marble', 0, 16, 3, 8, 8, 15)
 box('stamp', 0, 16.5, 3, 9, 6, 9)
 box('glaze', 0, 20.5, 4, 6, 1, 12)
 box('ivory', 0, 12.5, 3, 6, 1, 10)
 bone('tail', 0, 19, 10)
 box('plume', 0, 17, 14, 0, 8, 6, {pitch: -30, pivot: [0, 19, 10]})

 bone('neck', 0, 19, -3)
 box('marble', 0, 23, -5, 4, 9, 5, {pitch: 18})
 box('fin', 0, 25, -2.6, 1, 9, 3, {pitch: 18})
 bone('head', 0, 27, -7, 'neck')
 box('marble', 0, 28.5, -8.5, 6, 6, 6)
 box('ivory', 0, 27, -13, 4, 4, 4)
 box('glaze', 0, 28.2, -15.1, 3, 1, 1)
 box('glaze', 0, 31.8, -8.5, 4, 1, 4)
 box('vine', 0, 34.5, -9, 1, 5, 1, {pitch: 20, pivot: [0, 32, -9]})
 box('petal:2:0:100', 0, 37.5, -10.2, 2, 3, 2, {pitch: 20, pivot: [0, 32, -9]})
 for (const s of sides) {
  box('eye', s * 3.1, 29.5, -10, 1, 3, 3)
  bone('ear_' + side(s), s * 3, 30.5, -7, 'head')
  box('marble', s * 4.6, 31, -7, 3, 2, 1, {roll: s * 24, pivot: [s * 3, 30.5, -7]})
  box('glaze', s * 3.2, 26, -11.6, 1, 2, 2)
 }

 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 2.8, 14, z)
  box('marble', s * 2.8, 10.5, z, 3, 7, 3)
  box('cuff', s * 2.8, 6, z, 3, 3, 3)
  box('ivory', s * 2.8, 3.5, z, 2, 3, 2)
  box('glaze', s * 2.8, 1, z - .5, 3, 2, 3)
 }
}

{
 const {bone, box} = creature('cobalt_magpie', {
  story: 'A magpie dipped tail first in cobalt glaze. It collects every shard that falls from the broken columns and chatters at anyone who walks too close to its hoard.',
  role: 'Creature', health: 8, collision: {width: .5, height: .8}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 8, 1, null)
 box('glaze', 0, 9, 1, 6, 6, 9)
 box('ivory', 0, 7.5, -.5, 5, 3, 6)
 box('marble', 0, 8, 4.5, 4, 3, 3)
 for (const s of sides) {
  bone('wing_' + side(s), s * 3.2, 11, -1)
  box('crest', s * 3.4, 9.5, 1.5, 1, 5, 8, {pitch: 8})
  box('ivory', s * 3.5, 9.5, -.5, 1, 2, 3, {pitch: 8})
 }

 bone('head', 0, 11, -3)
 box('glaze', 0, 13, -4.5, 5, 5, 5)
 box('ivory', 0, 12.5, -8, 1, 1, 3)
 for (const s of sides) box('eye', s * 2.6, 13.5, -5.5, 1, 3, 3)

 bone('tail', 0, 9, 5)
 box('glaze', 0, 9.6, 9.5, 3, 1, 9, {pitch: 14, pivot: [0, 9, 5]})
 box('petal:2:0:100', 0, 11.1, 15.5, 4, 1, 5, {pitch: 14, pivot: [0, 9, 5]})

 for (const s of sides) {
  bone('leg_' + side(s), s * 1.6, 6.5, 1)
  box('marble', s * 1.6, 6, 1, 2, 2, 2)
  bone('shin_' + side(s), s * 1.6, 5, 1, 'leg_' + side(s))
  box('banded', s * 1.6, 3, 1, 1, 4, 1)
  bone('foot_' + side(s), s * 1.6, 1, 1, 'shin_' + side(s))
  box('ivory', s * 1.6, .5, .3, 1, 1, 3)
  for (const a of [-30, 30]) box('ivory', s * 1.6 - Math.sin(a * Math.PI / 180) * 1.5, .5, -.4, 1, 1, 2, {yaw: a})
  box('ivory', s * 1.6, .5, 2.5, 1, 1, 2)
 }
}

{
 const {bone, box, lotus} = creature('lotus_swan', {
  story: 'A swan that nests in the largest lotus of the pool and carries a bloom between its wings wherever it walks. It bows its long neck to the moon before it sleeps.',
  role: 'Creature', health: 18, collision: {width: .9, height: 1.6}, yaw: .66, pitch: .22
 })
 bone('heart', 0, 9, 2, null)
 box('marble', 0, 9, 2, 10, 8, 16)
 box('ivory', 0, 6, 1, 8, 2, 12)
 box('marble', 0, 11, 10.5, 6, 4, 4, {pitch: -20})
 box('cuff', 0, 13.5, 2, 4, 1, 4)
 lotus(0, 14, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 5, 12, -2)
  box('marble', s * 5.6, 10.5, 3, 2, 6, 14, {pitch: 6})
  box('glaze', s * 5.7, 8.2, 3.5, 2, 1, 12, {pitch: 6, pivot: [s * 5.6, 10.5, 3]})
  box('ivory', s * 6.2, 12.5, 7, 1, 3, 9, {pitch: 18, pivot: [s * 5, 12, -2]})
 }

 bone('neck', 0, 11, -5)
 box('marble', 0, 14.5, -7, 4, 8, 4, {pitch: -16})
 bone('throat', 0, 18.5, -8, 'neck')
 box('ivory', 0, 22, -8, 3, 8, 3, {pitch: 10})
 bone('head', 0, 26, -8, 'throat')
 box('marble', 0, 27, -9.5, 4, 4, 5)
 box('glaze', 0, 26.5, -13.5, 2, 2, 4, {pitch: 14})
 box('maw', 0, 27.3, -11.5, 3, 1, 1)
 for (const s of sides) box('eye', s * 2.1, 28, -10, 1, 3, 3)

 for (const s of sides) {
  bone('leg_' + side(s), s * 3, 6, 3)
  box('glaze', s * 3, 3.5, 3, 2, 5, 2)
  bone('foot_' + side(s), s * 3, 1, 3, 'leg_' + side(s))
  box('fin', s * 3, .5, 1.5, 4, 1, 4)
 }
}

{
 const {bone, box} = creature('lantern_bat', {
  story: 'A fruit bat that sleeps inside the paper lanterns and carries their glow out on its belly. Lantern keepers follow it to find the lamps that have gone dark.',
  role: 'Creature', health: 8, collision: {width: .8, height: .8}, yaw: .62, pitch: .4, floats: true
 })
 bone('heart', 0, 20, 0, null)
 box('marble', 0, 20.5, 0, 5, 6, 5)
 box('lamp', 0, 19.5, -1.2, 3, 4, 3)
 box('glaze', 0, 23.8, .5, 4, 1, 4)

 bone('head', 0, 23, -1)
 box('marble', 0, 25, -1.5, 5, 4, 4)
 box('ivory', 0, 24.2, -4.2, 3, 2, 2)
 for (const s of sides) {
  box('pearl', s * 1.4, 25.6, -3.6, 1, 1, 1)
  bone('ear_' + side(s), s * 1.8, 27, -1.5, 'head')
  box('glaze', s * 2.2, 28.5, -1.5, 2, 3, 1, {roll: -s * 14, pivot: [s * 1.8, 27, -1.5]})
 }

 for (const s of sides) {
  bone('wing_' + side(s), s * 2.5, 22, 0)
  box('marble', s * 5.5, 22.5, 0, 6, 1, 1)
  box('fin', s * 6.5, 20, .6, 8, 5, 0)
  bone('tip_' + side(s), s * 8.5, 22.5, 0, 'wing_' + side(s))
  box('marble', s * 11, 22, 0, 5, 1, 1, {roll: s * 10})
  box('fin', s * 11, 19.8, .6, 6, 4, 0, {roll: s * 10, pivot: [s * 8.5, 22.5, 0]})
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 1.5, 18, 1.5)
  box('ivory', s * 1.5, 16.5, 1.5, 1, 3, 1)
 }
}

{
 const {bone, box} = creature('porcelain_panda', {
  story: 'A panda cub painted in blue and white like the court dishes. It steals lotus stems from the pool and chews them in the shade of the pavilion.',
  role: 'Creature', health: 20, collision: {width: .9, height: 1.1}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 9, 2, null)
 box('marble', 0, 10, 3, 12, 10, 15)
 box('glaze', 0, 11, -2.5, 13, 6, 4)
 box('ivory', 0, 6, 3, 9, 2, 11)
 bone('tail', 0, 11, 10.5)
 box('marble', 0, 11, 11, 3, 3, 2)

 bone('head', 0, 13, -5)
 box('marble', 0, 16, -9, 11, 9, 8)
 box('ivory', 0, 14, -13.5, 5, 3, 2)
 box('glaze', 0, 15.3, -14.6, 2, 1, 1)
 for (const s of sides) {
  box('glaze', s * 2.8, 17, -13.1, 3, 3, 1)
  box('pearl', s * 2.8, 17.4, -13.7, 1, 1, 1)
  bone('ear_' + side(s), s * 4.5, 20.5, -8, 'head')
  box('glaze', s * 4.6, 21.5, -8, 3, 3, 2)
 }
 bone('stem', 0, 11, -12, 'head')
 box('vine', 0, 12.5, -14, 1, 1, 8, {yaw: 70, pivot: [0, 12.5, -14]})
 box('petal:2:0:100', -4, 12.5, -13, 2, 2, 2, {yaw: 70, pivot: [0, 12.5, -14]})

 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 7, z)
  box('glaze', s * 4, 4, z, 4, 6, 4)
  box('glaze', s * 4, 1, z - .5, 4, 2, 5)
 }
}

{
 const {bone, box} = creature('beckon_cat', {
  story: 'A porcelain cat from the gate shrine that stepped down from its shelf. When it sits it still lifts one paw to wave visitors into the court.',
  role: 'Companion', health: 12, collision: {width: .6, height: 1}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 8.5, 3, 7, 6, 13)
 box('glaze', 0, 11.8, 4, 5, 1, 9)
 box('cuff', 0, 10, -3, 8, 3, 2)
 box('pearl', 0, 8.6, -4.2, 2, 2, 1)

 bone('head', 0, 11, -4)
 box('marble', 0, 13.5, -7, 9, 7, 6)
 box('ivory', 0, 12, -10.3, 4, 2, 1)
 box('glaze', 0, 13.3, -10.5, 1, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.5, 14.5, -10.3, 3, 3, 1)
  box('marble', s * 3, 18, -7, 3, 3, 2, {roll: -s * 8})
  box('glaze', s * 3, 18, -8.1, 1, 2, 1, {roll: -s * 8})
 }

 let at = [10, 9]
 for (const [i, [length, rise]] of [[5, 30], [5, 64], [4, 88]].entries()) {
  const a = rise * Math.PI / 180, dy = Math.sin(a), dz = Math.cos(a)
  bone('tail_' + i, 0, at[0], at[1], i ? 'tail_' + (i - 1) : 'heart')
  box(i === 2 ? 'glaze' : 'marble', 0, at[0] + dy * length / 2, at[1] + dz * length / 2, 2, 2, length + 1, {pitch: -rise})
  at = [at[0] + dy * length * .85, at[1] + dz * length * .85]
 }

 for (const s of sides) for (const [name, z] of [['front', -1], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 2.3, 6, z)
  box('marble', s * 2.3, 3.5, z, 2, 5, 2)
  box(name === 'front' && s > 0 ? 'glaze' : 'ivory', s * 2.3, 1, z - .5, 3, 2, 3)
 }
}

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
 for (let i = 0; i < 3; i++) {
  bone('steam_' + i, .25, 16.25, -11.25, 'spout')
  box('mist', .25, 16.25, -11.25, 3 - i, 3 - i, 3 - i)
 }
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
