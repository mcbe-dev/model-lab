import {product, sides} from './kit.mjs'
import {addBlocks} from './blocks.mjs'
import {side} from '../_build/sides.mjs'
import {addKarts} from './karts.mjs'

export const products = []
function creature(id, options) {
 const kit = product(products, id, {mob: true, yaw: .62, pitch: .24, ...options})
 kit.bone('root', 0, 0, 0, null)
 return kit
}

{
 const {bone, box, beam, curve, locks, lantern} = creature('summit_mammoth', {
  story: 'The oldest mammoth on the ice carries the whole camp on its back. Its tusks froze solid during the first winter and never thawed.',
  role: 'Boss', health: 450, collision: {width: 3.4, height: 4.6}, yaw: .72, pitch: .2
 })
 bone('heart', 0, 16, 18, 'root')
 box('hide', 0, 40, 2, 34, 28, 50)
 box('fur:0', 0, 54, -13, 36, 8, 22)
 box('fur:1', 0, 52, 12, 38, 8, 32)
 box('fur:2', 0, 43, -24, 24, 22, 6)
 for (const s of sides) {
  locks('fur', 'z', s * 18, -25, 29, 33, [12, 18, 14, 19, 11, 17, 15], {flare: 6})
  locks('fur', 'z', s * 18.5, -25, 29, 46, [18, 12, 19, 14, 20, 13], {flare: 7})
  locks('fur', 'z', s * 18, -25, 29, 58, [11, 17, 10, 16, 13], {flare: 8})
 }
 locks('fur', 'x', 27.5, -19, 19, 40, [14, 16, 13, 17, 15], {flare: 6})
 locks('fur', 'x', 28, -19, 19, 56, [17, 14, 19, 16, 18], {flare: 8})
 locks('fur', 'x', -24, -18, 18, 38, [14, 17, 13, 16, 15], {flare: 5})
 for (const s of sides) {
  const strap = (y0, z0, y1, z1) => beam('strap', [s * 23, y0, z0], [s * 23, y1, z1], 1, 4, 2)
  strap(58, -10, 37, -13)
  strap(37, -13, 28, -22)
  strap(37, -13, 29, 2)
  strap(29, 2, 58, 9)
  for (const [y, z] of [[37, -13], [29, 2], [47, -11.5]]) box('buckle', s * 23.5, y, z, 2, 7, 7)
 }

 bone('tail', 0, 45, 29)
 box('fur:1', 0, 42, 33.5, 6, 10, 5, {pitch: -24})
 bone('tail_tip', 0, 37.5, 35.5, 'tail')
 box('fur:2', 0, 32, 37, 8, 12, 6, {pitch: -14})
 box('fur:0', 0, 25, 38.5, 5, 5, 4, {pitch: -14})

 bone('camp', 0, 58, 5)
 box('blanket', 0, 58, 5, 42, 4, 44)
 for (const z of [-14, 5, 24]) box('plank', 0, 61, z, 46, 3, 5)
 for (const s of sides) box('plank', s * 18, 62.5, 5, 5, 3, 46)
 box('tent', 0, 69, -2, 26, 12, 24)
 for (let i = 0; i < 4; i++) box('tent', 0, 76.5 + i * 3, -2, 23 - i * 6, 3, 24)
 for (const s of sides) {
  box('roof', s * 8.1, 79.5, -2, 22, 2, 29, {roll: -s * 43})
  box('hem', s * 8.6, 80.2, -16, 22, 2, 2, {roll: -s * 43})
  box('hem', s * 8.6, 80.2, 12, 22, 2, 2, {roll: -s * 43})
  box('strap', s * 8.8, 80.5, 4, 22, 1, 3, {roll: -s * 43})
  box('hem', s * 13.2, 69, -14, 3, 13, 3)
  box('buckle', s * 14, 69, 4, 2, 5, 5)
 }
 box('hem', 0, 87.6, -2, 4, 3, 31)
 for (const [i, w] of [11, 9, 7, 5, 3].entries()) box('gloom', 0, 65 + i * 3.4, -14.2, w, 4, 1)
 for (const s of sides) box('hem', s * 3.8, 72, -14.6, 2, 18, 1, {roll: s * 15})
 box('crate', -7, 70, 19, 18, 14, 14)
 box('snow', -7, 77.5, 19, 19, 2, 15)
 for (const x of [-12, -2]) box('webbing', x, 70, 19, 3, 15, 15)
 box('roll:z', 16.5, 69, 19, 10, 10, 18)
 for (const z of [13, 25]) box('webbing', 16.5, 69, z, 11, 11, 3)
 box('buckle', 22.3, 69, 19, 1, 5, 5)
 box('pouch', 18.5, 67.5, -3, 8, 8, 11)
 box('hem', 18.5, 71.5, -3, 9, 2, 12)
 box('buckle', 22.8, 68, -3, 1, 4, 4)
 box('roll:z', -18.5, 68, -5, 8, 8, 16)
 for (const z of [-10, 0]) box('webbing', -18.5, 68, z, 9, 9, 2)
 box('pole', 0, 95, 8, 3, 20, 3)
 box('brass', 0, 89.5, 8, 4, 2, 4)
 box('brass', 0, 101, 8, 4, 2, 4)
 box('plank', 24, 61, 14, 13, 3, 4)
 box('plank', -24, 61, 14, 13, 3, 4)
 for (let i = 0; i < 4; i++) {
  bone('flag_' + i, 0, 100, 9.5 + i * 6, i ? 'flag_' + (i - 1) : 'camp')
  box('flag:' + i, 0, 99, 12.5 + i * 6, 0, 12, 6)
 }
 lantern('lantern_left', 29, 60, 14, 'camp', 7)
 lantern('lantern_right', -29, 60, 14, 'camp', 7)

 bone('head', 0, 46, -25)
 box('hide', 0, 48, -35.5, 26, 26, 18)
 box('fur:0', 0, 62, -35.5, 29, 6, 21)
 box('fur:1', 0, 66, -35, 23, 4, 16)
 locks('fur', 'x', -45.5, -14.5, 14.5, 64, [10, 13, 9, 14, 11, 12, 8], {flare: 5})
 locks('fur', 'x', -44.5, -11.5, 11.5, 67.5, [7, 9, 6], {flare: 12})
 for (const s of sides) {
  box('eye', s * 10.5, 47.5, -43.5, 6, 8, 4)
  locks('fur', 'z', s * 13.5, -45, -27, 64, [14, 11, 15, 12], {flare: 5})
  box('hide', s * 9.5, 39, -44, 8, 9, 7)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 15.5, 60, -32, 'head')
  box('fur:2', s * 19, 55, -32, 6, 12, 10, {roll: s * 14})
  locks('fur', 'z', s * 21, -37.5, -26.5, 53, [12, 15, 10], {thick: 4, flare: 8})
  box('fur:1', s * 20, 47, -32, 3, 12, 9, {roll: s * 6})

  bone('tusk_' + side(s), s * 10, 38, -45, 'head')
  box('webbing', s * 10.5, 38, -46.5, 8, 8, 3)
  curve('ice', [[s * 10, 39, -45], [s * 17, 30, -51], [s * 22, 27, -60], [s * 24, 31, -69], [s * 23, 40, -75], [s * 20, 49, -76], [s * 16, 56, -73]], [7, 7, 6, 6, 5, 4], 2)
 }
 bone('jaw', 0, 36, -34, 'head')
 box('hide', 0, 33, -38, 14, 5, 13)
 locks('fur', 'x', -43, -6, 6, 32, [6, 8, 5], {width: 4})

 const angles = [72, 74, 70, 58, 34, 8], lengths = [9, 9, 9, 8, 8, 6], girth = [13, 12, 11, 10, 9, 8]
 let y = 48, z = -48
 angles.forEach((angle, i) => {
  const a = angle * Math.PI / 180, d = lengths[i], w = girth[i]
  const along = (t, out) => [y - Math.sin(a) * t + Math.cos(a) * out, z - Math.cos(a) * t - Math.sin(a) * out]
  const put = (paint, t, out, W, H, D) => {
   const [by, bz] = along(t, out)
   box(paint, 0, by, bz, W, H, D, {pitch: -angle})
  }
  bone('trunk_' + i, 0, y, z, i ? 'trunk_' + (i - 1) : 'head')
  put('hide', d / 2, 0, w, w - 2, d)
  if (i < 5) put('mane', d / 2, w / 2 - .5, w + 1, 3, d - 2)
  if (i === 0 || i === 2) put('webbing', d / 2 + 1, .5, w + 2, w + 2, 3)
  ;[y, z] = along(d, 0)
 })

 for (const s of sides) for (const [name, at] of [['front', -14], ['rear', 18]]) {
  bone('leg_' + name + '_' + side(s), s * 11.5, 16, at, 'root')
  box('hide', s * 11.5, 13, at, 12, 18, 13)
  box('hide', s * 11.5, 3, at, 14, 6, 14)
  for (let i = -1; i < 2; i++) box('tooth', s * 11.5 + i * 4.6, 2.5, at - 7.5, 4, 5, 3)
 }
}

{
 const {bone, box, curve, locks} = creature('trail_calf', {
  story: 'A mammoth calf on its first crossing. It carries the mail because nobody trusts it with the lunch.',
  role: 'Juvenile', health: 30, collision: {width: 1.4, height: 1.7}, yaw: .74, pitch: .24
 })
 bone('heart', 0, 7, 8, 'root')
 box('hide', 0, 17, 1, 15, 10, 22)
 box('fur:0', 0, 23, 0, 17, 5, 22)
 box('fur:1', 0, 26, -3, 12, 3, 12)
 for (const s of sides) {
  locks('fur', 'z', s * 8, -10, 12, 15, [6, 8, 7, 9], {thick: 2, flare: 6})
  locks('fur', 'z', s * 8, -10, 12, 24.5, [9, 12, 10, 13, 11], {thick: 2, flare: 8})
 }
 locks('fur', 'x', 12, -8, 8, 24, [11, 13, 12], {thick: 2, flare: 8})
 locks('fur', 'x', -10.5, -8, 8, 17, [6, 7], {thick: 2, flare: 4})
 box('blanket', 0, 27.5, 2, 13, 2, 8)
 for (const s of sides) {
  box('blanket', s * 8.5, 25.5, 2, 5, 2, 8, {roll: -s * 38})
  box('patch', s * 10.7, 19, 2, 1, 12, 8)
  box('pouch', s * 12.4, 13.5, 2, 4, 7, 7)
  box('hem', s * 12.4, 17, 2, 5, 2, 8)
  box('buckle', s * 14.6, 14, 2, 1, 3, 3)
 }
 bone('tail', 0, 20, 13)
 box('fur:2', 0, 17, 16, 3, 8, 3, {pitch: -20})

 bone('head', 0, 19, -11)
 box('hide', 0, 20, -16.5, 13, 12, 10)
 box('fur:0', 0, 27, -16.5, 15, 4, 12)
 box('fur:2', 0, 29.5, -16, 11, 2, 8)
 locks('fur', 'x', -22.4, -7.5, 7.5, 28, [5, 6, 4, 6], {thick: 2, flare: 10})
 for (const s of sides) {
  box('eye', s * 5, 20.5, -21, 3, 4, 2)
  locks('fur', 'z', s * 7, -21, -12, 27, [8, 6], {thick: 2, flare: 8})
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 8, 26, -15, 'head')
  box('fur:1', s * 10.4, 21.5, -15, 3, 9, 7, {roll: s * 16})
  bone('tusk_' + side(s), s * 4.5, 15, -21, 'head')
  curve('ice', [[s * 4.5, 16, -21], [s * 6.5, 12.5, -24], [s * 8, 12, -28], [s * 7.5, 14.5, -32]], [4, 4, 3], 1)
 }
 const angles = [74, 70, 50, 18], lengths = [5, 5, 5, 4], girth = [7, 6, 5, 5]
 let y = 20, z = -23
 angles.forEach((angle, i) => {
  const a = angle * Math.PI / 180, d = lengths[i], w = girth[i]
  bone('trunk_' + i, 0, y, z, i ? 'trunk_' + (i - 1) : 'head')
  box('hide', 0, y - Math.sin(a) * d / 2, z - Math.cos(a) * d / 2, w, w - 1, d, {pitch: -angle})
  y -= Math.sin(a) * d
  z -= Math.cos(a) * d
 })
 for (const s of sides) for (const [name, at] of [['front', -6], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 4.6, 6.5, at, 'root')
  box('hide', s * 4.6, 6, at, 6, 8, 7)
  box('hide', s * 4.6, 1.5, at, 7, 3, 7)
  for (const i of [-1, 0, 1]) box('tooth', s * 4.6 + i * 2.3, 1, at - 4, 2, 2, 2)
 }
}

{
 const {bone, box} = creature('courier_owl', {
  story: 'A snowy owl flies ahead of the caravan and reads the weather through two polished lenses.',
  role: 'Creature', health: 18, collision: {width: 1.1, height: 2.3}, yaw: .4, pitch: .12, floats: true
 })
 bone('heart', 0, 15, 0, 'root')
 box('plume', 0, 15, 0, 13, 14, 11)
 box('plume', 0, 8.5, 0, 10, 3, 9)
 box('down', 0, 14, -5.6, 9, 11, 2)
 box('scarf', 0, 22.5, -.5, 15, 4, 13)
 box('scarf', 4, 21.5, -7, 5, 5, 3)
 bone('scarf_0', 4.5, 20, -8.2)
 box('sash:0', 4.5, 16, -8.2, 5, 8, 0)
 bone('scarf_1', 4.5, 12, -8.2, 'scarf_0')
 box('sash:1', 4.5, 8, -8.2, 5, 8, 0)

 bone('head', 0, 24, 0)
 box('plume', 0, 30, 0, 15, 12, 12)
 box('down', 0, 28.5, -6.2, 13, 8, 2)
 for (const s of sides) box('eye', s * 3.9, 29, -7, 4, 5, 2)
 box('beak', 0, 27, -8, 3, 4, 3)
 box('beak', 0, 25, -8.4, 2, 2, 2)
 box('webbing', 0, 35, 0, 16, 3, 13)
 for (const s of sides) box('goggle', s * 4.1, 35.5, -7.2, 8, 7, 4)
 box('brass', 0, 35.5, -8, 2, 3, 3)

 for (const s of sides) {
  bone('wing_' + side(s), s * 7, 20, 0)
  box('plume', s * 9, 20, 0, 4, 3, 6)
  bone('arm_' + side(s), s * 10, 20, 0, 'wing_' + side(s))
  box('plume', s * 15.5, 20.2, -1, 11, 3, 5)
  box('feather', s * 15.5, 19.8, 4.5, 11, 2, 8)
  for (let i = 0; i < 4; i++) box('feather', s * (11.4 + i * 2.7), 19.2, 10 + i * .8, 2, 1, 7)
  bone('mid_' + side(s), s * 21, 20, 0, 'arm_' + side(s))
  box('plume', s * 26, 20.2, -1, 10, 3, 4)
  box('feather', s * 26, 19.8, 4.5, 10, 2, 8)
  for (let i = 0; i < 4; i++) box('feather', s * (22.3 + i * 2.5), 19.2, 11 + i * .6, 2, 1, 8)
  bone('tip_' + side(s), s * 31, 20, 0, 'mid_' + side(s))
  box('plume', s * 33.5, 20.1, 0, 5, 2, 6)
  for (const [i, angle] of [6, 24, 42, 60].entries()) box('feather', s * (32 + 6 * Math.cos(angle * Math.PI / 180)), 19.7 - i * .35, 1 + i * 1.6 + 6 * Math.sin(angle * Math.PI / 180), 11 - i, 1, 3, {yaw: -s * angle})
 }
 bone('fan', 0, 10, 5)
 for (const x of [-1, 0, 1]) box('feather', x * 3.6, 7.5 - Math.abs(x) * .6, 9.5, 4, 1, 12, {pitch: 28, yaw: x * 12})
 for (const s of sides) {
  bone('leg_' + side(s), s * 3.4, 8, -1)
  box('plume', s * 3.4, 5.5, -1, 4, 5, 5)
  box('brass', s * 3.4, 2.5, -1.5, 4, 2, 5)
  for (const i of [-1, 0, 1]) box('beak', s * 3.4 + i * 1.6, 1.5, -4.5, 1, 3, 2)
 }
}

{
 const {bone, box, beam} = creature('balloon_scout', {
  story: 'A small survey machine hangs below a striped balloon. It counts crystals and never agrees with the map.',
  role: 'Creature', health: 30, collision: {width: 1.4, height: 4}, yaw: .5, pitch: .1, floats: true
 })
 bone('heart', 0, 22, 0, 'root')
 box('shell', 0, 17, 0, 16, 12, 11)
 box('screen', 0, 17, -5.6, 13, 9, 2)
 box('brass', 0, 23.5, 0, 12, 2, 8)
 box('brass', 0, 10.5, 0, 12, 2, 8)
 for (const s of sides) {
  box('brass', s * 8.2, 17, 0, 3, 6, 6)
  for (const e of sides) box('brass', s * 6.5, 25, e * 3, 3, 4, 3)
  for (const y of [12, 22]) box('brass', s * 7.2, y, -5.8, 3, 3, 2)
 }
 box('iron', 0, 25, 0, 5, 3, 5)
 box('ice', 6.8, 28.5, 3, 2, 7, 2, {roll: -16})
 box('ice', 8.4, 26.5, 3, 2, 4, 2, {roll: -40})

 bone('balloon', 0, 27, 0)
 box('iron', 0, 29.5, 0, 4, 5, 4)
 box('brass', 0, 32.5, 0, 6, 2, 6)
 box('lamp', 0, 34.5, 0, 4, 3, 4)
 for (const s of sides) for (const e of sides) beam('strap', [s * 6.5, 27.2, e * 3], [s * 11, 46, e * 6], 1, 1)
 const layers = [[8, 4], [14, 4], [20, 4], [26, 5], [28, 6], [26, 4], [20, 3], [12, 2]]
 let y = 37
 layers.forEach(([w, h], i) => {
  const slim = 2 * Math.round(w * .3), mid = 2 * Math.round(w * .42)
  for (const [a, b] of [[w, slim], [slim, w], [mid, mid]]) box('gore:' + i, 0, y + h / 2, 0, a, h, b)
  y += h
 })
 box('brass', 0, y + .5, 0, 4, 2, 4)

 for (const s of sides) {
  bone('arm_' + side(s), s * 10, 18, 0)
  box('iron', s * 11.5, 18, 0, 4, 3, 3)
  box('iron', s * 13, 15.5, 0, 3, 4, 3)
  box('brass', s * 13.5, 11.5, 0, 6, 5, 6)
  box('ice', s * 13.5, 7, 0, 3, 5, 3)
  box('ice', s * 15, 7.6, 1, 2, 3, 2, {roll: -s * 18})
  bone('leg_' + side(s), s * 3.8, 10, 0)
  box('tooth', s * 3.8, 7.5, 0, 5, 4, 5)
  box('brass', s * 3.8, 4.5, -.5, 4, 3, 5)
 }
}

{
 const {bone, box, curve, lantern} = creature('antler_wisp', {
  story: 'A spirit in a borrowed hood leads lost sleds home. Four snowballs circle it and fall asleep when it stops.',
  role: 'Creature', health: 20, collision: {width: 1, height: 2.1}, yaw: .42, pitch: .16, floats: true
 })
 bone('heart', 0, 20, 0, 'root')
 box('coat', 0, 20, .5, 14, 12, 12)
 box('coat', 0, 26.5, .5, 11, 3, 10)
 box('coat', 0, 20, 7, 10, 9, 3)
 box('visage', 0, 20, -6, 10, 10, 2)
 for (const [x, y, w, h] of [[0, 26, 8, 3], [0, 14, 8, 3], [-6, 20, 3, 8], [6, 20, 3, 8], [-5, 24.5, 4, 4], [5, 24.5, 4, 4], [-5, 15.5, 4, 4], [5, 15.5, 4, 4]]) box('ruff', x, y, -6.5, w, h, 4)
 box('coat', 0, 12.5, .5, 9, 5, 8)
 box('brass', 0, 10, .5, 7, 2, 6)
 bone('wick', 0, 9, .5)
 box('ruff', 0, 7, .5, 5, 5, 5)
 box('ruff', 0, 3.5, .5, 3, 4, 3)
 for (const s of sides) {
  bone('antler_' + side(s), s * 4, 27, 1)
  curve('antler', [[s * 4, 27, 1], [s * 7, 31, 1], [s * 12, 32.5, 1], [s * 14, 37, 1], [s * 13.5, 41, 1]], [3, 3, 3, 2])
  curve('antler', [[s * 8, 31, 1], [s * 8.5, 36, 1], [s * 7.5, 40, 1]], [2, 2])
 }
 bone('arm', 5.5, 13, -2)
 box('coat', 7.2, 11.5, -3, 4, 6, 4, {roll: 24})
 box('iron', 8.8, 8.5, -4.5, 2, 3, 4)
 lantern('lantern', 8.8, 8, -6, 'arm', 5, 'aurora')
 for (const [i, [x, y]] of [[-14, 25], [14, 25], [14, 14.5], [-14, 14.5]].entries()) {
  const z = .5
  bone('puff_' + i, x, y, z, 'root')
  box('snow', x, y, z, 5, 4, 4)
  box('snow', x, y, z, 4, 5, 4)
  box('snow', x, y, z, 4, 4, 5)
 }
}

{
 const {bone, box} = creature('pathfinder_penguin', {
  story: 'A penguin in an orange parka cuts steps for everyone behind it. It has never been lost, only early.',
  role: 'Creature', health: 24, collision: {width: 1, height: 2.6}, yaw: -.36, pitch: .16
 })
 bone('heart', 0, 7, 0, 'root')
 box('fluff', 0, 9, 0, 22, 4, 17)
 box('coat', 0, 14, 0, 21, 8, 16)
 box('coat', 0, 20.5, 0, 18, 7, 14)
 box('fluff', 0, 14.5, -8, 4, 15, 2)
 box('brass', 0, 18, -9, 2, 2, 1)
 for (const s of sides) {
  box('pouch', s * 6, 13.5, -8.2, 5, 5, 2)
  box('hem', s * 6, 16, -8.4, 6, 1, 2)
  box('strap', s * 6, 20.5, -7.2, 3, 8, 1)
  box('buckle', s * 6, 20, -7.8, 3, 3, 1)
  box('fluff', s * 4.6, 22.5, -8, 4, 8, 3, {roll: -s * 32})
 }
 box('fluff', 0, 25, 1, 22, 5, 16)
 box('pelt', 0, 23, -7.2, 6, 5, 1)
 box('pouch', 0, 17, 10, 14, 13, 6)
 box('hem', 0, 23.5, 10, 15, 2, 7)
 box('buckle', 0, 17, 13.2, 4, 4, 1)
 box('roll:x', 0, 27.3, 11.5, 18, 6, 6)
 for (const s of sides) box('webbing', s * 5, 27.3, 11.5, 2, 7, 7)

 bone('head', 0, 27, 0)
 box('down_black', 0, 34, 0, 17, 14, 14)
 box('down_black', 0, 42, 0, 14, 3, 12)
 for (const s of sides) box('eye', s * 5, 34, -7, 3, 5, 2)
 box('bill', 0, 32.5, -8.5, 7, 3, 5)
 box('bill', 0, 30.5, -8, 5, 2, 4)
 box('webbing', 0, 40.5, 0, 18, 4, 15)
 for (const s of sides) box('goggle', s * 4.6, 41, -8.3, 9, 7, 4)
 box('brass', 0, 41, -9.4, 2, 3, 2)

 for (const s of sides) {
  bone('arm_' + side(s), s * 10, 22.5, 0)
  box('coat', s * 12.4, 18, 0, 5, 11, 8, {roll: s * 14})
  box('fluff', s * 14, 12, -.5, 6, 3, 9, {roll: s * 14})
  box('pelt', s * 15.4, 8.5, -2.5, 5, 5, 8)
  bone('leg_' + side(s), s * 5, 6, 0, 'root')
  box('pelt', s * 5, 4.5, .5, 5, 4, 5)
  box('boot', s * 5, 1.5, -2, 8, 3, 11)
  for (const i of [-1, 0, 1]) box('tooth', s * 5 + i * 2.6, 1, -8, 2, 2, 3)
 }
 bone('pick', -18, 9, -5, 'arm_right')
 box('wood', -18, 16.5, -5, 2, 33, 2)
 box('webbing', -18, 9, -5, 3, 5, 3)
 box('brass', -18, 1.5, -5, 3, 3, 3)
 box('brass', -18, 31, -5, 4, 4, 4)
 box('ice', -18.5, 34, -5, 8, 4, 3)
 box('ice', -24.5, 32.9, -5, 6, 3, 3, {roll: 22})
 box('ice', -28, 30.6, -5, 4, 2, 2, {roll: 46})
 box('ice', -13.4, 33.6, -5, 3, 3, 2, {roll: -14})
}

{
 const {bone, box} = creature('pack_husky', {
  story: 'A husky carries the tea, the stove and every spare sock. It counts the party at each stop and howls when someone is missing.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.9}, yaw: .74, pitch: .2, runs: true
 })
 bone('heart', 0, 9, 8, 'root')
 box('pelt', 0, 16, 2, 11, 12, 22)
 box('white', 0, 10.5, 2, 9, 2, 20)
 box('white', 0, 15.5, -9.5, 12, 12, 6)
 box('white', 0, 20, -12, 9, 8, 4, {pitch: 18})
 for (const s of sides) {
  box('pelt', s * 4.8, 15, 9, 4, 10, 9)
  box('pelt', s * 7, 10.5, 9, 1, 8, 8)
  box('white', s * 7, 10.5, -8, 1, 8, 7)
 }
 box('pelt', 0, 23, -9, 10, 8, 8, {pitch: -26})
 box('webbing', 0, 16, -4, 13, 14, 4)
 box('webbing', 0, 14.5, -11, 13, 3, 5)
 box('buckle', 0, 14.5, -13.8, 5, 5, 1)
 for (const s of sides) {
  box('webbing', s * 6.2, 18, -8, 1, 3, 8, {pitch: 18})
  box('buckle', s * 6.8, 18, -4, 1, 5, 5)
  box('pouch', s * 8.8, 15, 4, 5, 9, 10)
  box('hem', s * 8.8, 19.5, 4, 6, 2, 11)
  box('buckle', s * 11.6, 15.5, 4, 1, 4, 4)
 }
 box('blanket', 0, 22, 4, 13, 2, 12)
 box('roll:x', 0, 26, 4, 18, 7, 7)
 for (const s of sides) box('webbing', s * 5, 26, 4, 2, 8, 8)

 bone('head', 0, 26, -12)
 box('mask', 0, 30, -16, 13, 11, 10)
 for (const s of sides) {
  box('white', s * 6.2, 27, -14, 3, 7, 6)
  box('eye', s * 3.6, 30.5, -21, 3, 3, 1)
  box('pelt', s * 4.4, 37, -14.5, 5, 4, 3, {roll: -s * 6})
  box('pelt', s * 4.9, 39.8, -14.5, 3, 3, 2, {roll: -s * 6})
  box('pelt', s * 5.2, 41.6, -14.5, 1, 2, 2, {roll: -s * 6})
  box('blush', s * 4.4, 37.2, -16, 3, 3, 1, {roll: -s * 6})
 }
 box('white', 0, 28, -24, 6, 4, 7)
 box('beak', 0, 29.6, -27.4, 4, 2, 2)
 bone('jaw', 0, 25.8, -20.5, 'head')
 box('white', 0, 24.8, -23, 5, 2, 6)
 bone('tongue', 0, 26, -24, 'jaw')
 box('blush', 0, 25.4, -27.5, 3, 1, 5, {pitch: -24})

 let y = 20, z = 13
 for (const [i, [pitch, w, d]] of [[42, 5, 6], [72, 6, 6], [108, 7, 6], [148, 6, 5], [186, 4, 4]].entries()) {
  const a = pitch * Math.PI / 180
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box(i < 2 ? 'pelt' : 'white', 0, y + Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d, {pitch: -pitch})
  y += Math.sin(a) * d
  z += Math.cos(a) * d
 }
 for (const s of sides) for (const [name, at] of [['front', -8], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 3.6, 7, at, 'root')
  box('stocking', s * 3.6, 5, at, 5, 6, 5)
  box('white', s * 3.6, 1.5, at - 1, 6, 3, 7)
  for (const i of [-1, 0, 1]) box('tooth', s * 3.6 + i * 1.9, 1, at - 5, 1, 2, 1)
 }
}

{
 const {bone, box} = creature('scarf_seal', {
  story: 'A spotted seal guards the breathing hole beside the camp. Someone knitted it a scarf and it has been proud ever since.',
  role: 'Creature', health: 20, collision: {width: 1.4, height: 1.6}, yaw: .62, pitch: .26
 })
 bone('heart', 0, 5, 4, 'root')
 box('seal', 0, 8, -2, 20, 14, 14)
 box('seal', 0, 7, 9, 18, 12, 10)
 box('sealskin', 0, 1.5, 3, 16, 3, 22)
 box('scarf', 0, 15.5, -4, 21, 5, 17)
 box('scarf', -4, 13.5, -12.5, 8, 6, 3)
 bone('scarf_0', -4, 11, -14.3)
 box('sash:2', -4, 6, -14.3, 8, 10, 0)

 bone('rump', 0, 6, 14)
 box('seal', 0, 5.5, 17.5, 13, 9, 9)
 box('sealskin', 0, 4, 24, 8, 6, 6)
 bone('fluke', 0, 3, 27, 'rump')
 for (const s of sides) {
  box('sealskin', s * 4.4, 3, 31, 6, 2, 9, {yaw: s * 24})
  for (const i of [-1, 0, 1]) box('sealskin', s * (6.6 + i * 1.8), 3, 35.8 - i * .8, 1, 1, 3, {yaw: s * 24})
 }

 bone('head', 0, 18, -5)
 box('sealskin', 0, 24, -7, 18, 12, 15)
 box('sealskin', 0, 30.5, -6, 14, 2, 11)
 for (const s of sides) {
  box('orb', s * 5.6, 25, -14, 4, 5, 2)
  box('tooth', s * 2.4, 20.8, -15.6, 5, 5, 4)
  box('seal', s * 4.8, 29.6, -13.2, 3, 1, 2)
 }
 box('beak', 0, 23.6, -17, 4, 2, 2)
 box('sealskin', 0, 18.6, -13.5, 7, 3, 5)
 for (const s of sides) {
  bone('flipper_' + side(s), s * 10, 4, -5)
  box('sealskin', s * 13.5, 2.8, -8, 10, 3, 8, {yaw: s * 22, roll: -s * 8})
  for (const i of [-1, 0, 1]) box('tooth', s * (18.8 + i * .9), 1.6, -10.2 + i * 2.4, 3, 2, 2, {yaw: s * 22})
 }
}

{
 const {bone, box} = creature('marker_hare', {
  story: 'An arctic hare runs ahead with the trail markers in its saddle pack. It thumps the ice twice where the crust is thin.',
  role: 'Creature', health: 12, collision: {width: .8, height: 1.4}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 6, 4, 'root')
 box('white', 0, 10.5, 1.5, 10, 9, 15)
 box('white', 0, 11, 6.5, 11, 10, 8)
 box('fluff', 0, 9.5, -6.5, 8, 8, 3)
 box('blanket', 0, 16.5, 3, 11, 2, 10)
 for (const s of sides) {
  box('blanket', s * 6, 14.5, 3, 2, 3, 10)
  box('pouch', s * 7, 10.5, 3.5, 2, 6, 7)
  box('hem', s * 7.2, 13.5, 3.5, 3, 1, 8)
  box('buckle', s * 8.2, 11, 3.5, 1, 3, 3)
 }
 box('roll:x', 0, 19.5, 5.5, 12, 4, 4)
 for (const s of sides) box('webbing', s * 4, 19.5, 5.5, 2, 5, 5)
 box('pole', -4, 24, 1, 1, 14, 1)
 box('brass', -4, 31.5, 1, 2, 1, 2)
 bone('pennant', -4, 30.5, 1.5)
 box('tag', -4, 28, 5, 0, 5, 7)
 bone('tail', 0, 12, 10.5)
 box('fluff', 0, 13, 11.5, 5, 5, 4)

 bone('head', 0, 13, -6)
 box('white', 0, 17, -10, 9, 8, 8)
 box('fluff', 0, 14.5, -14.5, 5, 3, 2)
 box('blush', 0, 16.4, -15.8, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.9, 18.5, -14.3, 3, 3, 1)
  box('white', s * 3.8, 15, -11, 3, 4, 6)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.2, 20.5, -8.5, 'head')
  box('ear', s * 2.6, 26, -8.5, 3, 12, 2, {roll: -s * 8, pivot: [s * 2.2, 20.5, -8.5]})
 }

 for (const s of sides) {
  bone('leg_front_' + side(s), s * 2.6, 7, -5, 'root')
  box('white', s * 2.6, 4.5, -5, 3, 6, 3)
  box('fluff', s * 2.6, 1, -5.5, 3, 2, 4)
  bone('leg_rear_' + side(s), s * 4.4, 9, 6.5, 'root')
  box('white', s * 4.4, 8, 6.5, 3, 7, 7)
  box('white', s * 4.4, 3.5, 8.5, 3, 4, 3)
  box('fluff', s * 4.4, 1, 5, 3, 2, 9)
  for (const i of [-1, 1]) box('tooth', s * 4.4 + i * .9, .8, .1, 1, 1, 1)
 }
}

{
 const {bone, box} = creature('drift_narwhal', {
  story: 'A narwhal swims through the aurora above the caravan with the spare bedrolls strapped to its back. Its ice tusk always points at the next camp.',
  role: 'Creature', health: 26, collision: {width: 1.2, height: 1.6}, yaw: .64, pitch: .2, floats: true
 })
 bone('heart', 0, 14, 0, 'root')
 box('narwhal', 0, 14, 0, 12, 11, 20)
 box('belly', 0, 9, 0, 10, 2, 18)
 box('webbing', 0, 14, -3, 13, 12, 3)
 box('buckle', 0, 8.6, -3, 4, 1, 4)
 box('blanket', 0, 20, 2, 10, 2, 10)
 box('roll:x', 0, 23, 2.5, 14, 4, 5)
 for (const s of sides) {
  box('webbing', s * 4, 23, 2.5, 2, 5, 6)
  box('pouch', s * 6.6, 14, 4, 2, 5, 6)
  box('hem', s * 6.8, 17, 4, 3, 1, 7)
 }

 bone('head', 0, 14, -10)
 box('narwhal', 0, 14, -14, 10, 9, 8)
 box('narwhal', 0, 13.5, -18.5, 8, 7, 2)
 for (const s of sides) box('eye', s * 5, 15, -15, 1, 3, 3)
 bone('tusk', -1, 14.5, -19, 'head')
 box('ice', -1, 14.5, -21, 3, 3, 4)
 box('ice', -1, 15, -26, 2, 2, 7, {pitch: 4})
 box('ice', -1, 15.6, -32.5, 2, 2, 7, {pitch: 4})
 box('ice', -1, 16.1, -37.5, 1, 1, 5, {pitch: 4})

 for (const s of sides) {
  bone('flipper_' + side(s), s * 5.5, 10.5, -6)
  box('narwhal', s * 8.5, 9.5, -5, 6, 2, 5, {roll: -s * 24, yaw: -s * 18, pivot: [s * 5.5, 10.5, -6]})
 }
 bone('tail_0', 0, 14, 9)
 box('narwhal', 0, 14, 13.5, 9, 8, 9)
 bone('tail_1', 0, 14, 17.5, 'tail_0')
 box('narwhal', 0, 14, 21, 6, 6, 7)
 bone('tail_2', 0, 14, 24, 'tail_1')
 box('narwhal', 0, 14, 25.5, 4, 3, 3)
 for (const s of sides) box('narwhal', s * 4.5, 14, 28, 8, 2, 5, {yaw: -s * 22, pivot: [0, 14, 25.5]})
}

{
 const {bone, box} = creature('sled_samoyed', {
  story: 'A samoyed in orange booties leads the sled team. It smiles at every storm, and the bell on its harness tells the others where to turn.',
  role: 'Creature', health: 30, collision: {width: 1, height: 1.8}, yaw: .74, pitch: .2, runs: true
 })
 bone('heart', 0, 10, 8, 'root')
 box('fluff', 0, 17, 2, 13, 13, 22)
 box('white', 0, 10.5, 2, 11, 2, 20)
 box('fluff', 0, 18, -10, 17, 15, 6)
 box('fluff', 0, 24.5, -6, 15, 4, 10)
 box('webbing', 0, 17, -3, 15, 15, 3)
 box('webbing', 0, 24, 5, 4, 1, 16)
 box('brass', 0, 24.5, 12, 4, 2, 3)
 for (const s of sides) {
  box('webbing', s * 7, 15, 5, 1, 3, 16)
  box('buckle', s * 7.4, 15, -3, 1, 4, 4)
 }
 bone('bell', 0, 12, -13)
 box('strap', 0, 11.5, -13.5, 2, 1, 1)
 box('brass', 0, 9.5, -14, 4, 4, 4)

 bone('head', 0, 24, -12)
 box('fluff', 0, 29.5, -17, 14, 12, 11)
 box('white', 0, 26.5, -25, 7, 5, 6)
 box('beak', 0, 28.2, -28.4, 3, 2, 1)
 for (const s of sides) {
  box('eye', s * 3.8, 30.5, -22.9, 3, 3, 1)
  box('blush', s * 5.4, 27.5, -22.8, 2, 1, 1)
  box('fluff', s * 7.4, 27.5, -16, 2, 6, 8)
  box('fluff', s * 4.6, 37, -15, 4, 4, 3, {roll: -s * 8})
  box('fluff', s * 5, 39.6, -15, 2, 2, 2, {roll: -s * 8})
  box('blush', s * 4.6, 37, -16.6, 2, 2, 1, {roll: -s * 8})
 }
 bone('jaw', 0, 25, -21.5, 'head')
 box('white', 0, 24.6, -24.5, 5, 2, 5)
 bone('tongue', 0, 25, -25, 'jaw')
 box('blush', 0, 24.6, -27.5, 3, 1, 4, {pitch: -22})

 let y = 22, z = 12
 for (const [i, [pitch, w, d]] of [[50, 7, 6], [86, 8, 6], [122, 8, 6], [160, 7, 5], [196, 5, 4]].entries()) {
  const a = pitch * Math.PI / 180
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('fluff', 0, y + Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d, {pitch: -pitch})
  y += Math.sin(a) * d
  z += Math.cos(a) * d
 }
 for (const s of sides) for (const [name, at] of [['front', -8], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 9, at, 'root')
  box('white', s * 4, 6.5, at, 5, 9, 5)
  box('boot', s * 4, 1.5, at - 1, 6, 3, 7)
  box('hem', s * 4, 3.5, at - 1, 7, 1, 8)
 }
}

{
 const {bone, box} = creature('frost_fox', {
  story: 'An arctic fox scouts the drifts for mouse tunnels and for the caravan’s lost mittens. It keeps both in the same scarf.',
  role: 'Creature', health: 14, collision: {width: .7, height: 1.1}, yaw: .7, pitch: .2
 })
 bone('heart', 0, 7, 3, 'root')
 box('white', 0, 10, 1, 8, 7, 14)
 box('fluff', 0, 9.5, -6, 9, 8, 3)
 box('scarf', 0, 13, -5.5, 10, 4, 6)
 bone('scarf_0', 2.5, 12, -8.6)
 box('sash:1', 2.5, 8.5, -8.6, 4, 7, 0)

 bone('head', 0, 13, -7)
 box('white', 0, 16, -10.5, 9, 7, 7)
 box('white', 0, 14.5, -15.5, 4, 3, 3)
 box('beak', 0, 15.5, -17.4, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.6, 16.5, -14.3, 3, 2, 1)
  box('fluff', s * 4.8, 14.5, -10, 2, 4, 5, {roll: s * 12})
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.6, 19, -9.5, 'head')
  box('ear', s * 3, 21.5, -9.5, 3, 5, 2, {roll: -s * 12, pivot: [s * 2.6, 19, -9.5]})
 }

 bone('tail_0', 0, 11, 7.5)
 box('fluff', 0, 11.5, 10.5, 4, 4, 6, {pitch: 12})
 bone('tail_1', 0, 12, 13, 'tail_0')
 box('fluff', 0, 12.5, 16.5, 6, 6, 7, {pitch: 8})
 bone('tail_2', 0, 13, 20, 'tail_1')
 box('fluff', 0, 13, 22.5, 5, 5, 5)
 box('snow', 0, 13, 26, 3, 3, 2)

 for (const s of sides) for (const [name, at] of [['front', -4], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 2.6, 7, at, 'root')
  box('white', s * 2.6, 4.5, at, 3, 8, 3)
  box('fluff', s * 2.6, 1, at - .5, 3, 2, 4)
 }
}

{
 const {bone, box, curve, locks} = creature('musk_ox', {
  story: 'A musk ox walks at the back of the caravan and breaks the wind for everyone in front. Its saddlebags hold the spare tent pegs.',
  role: 'Creature', health: 40, collision: {width: 1.6, height: 2}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 14, 8, 'root')
 box('shag', 0, 20, 2, 18, 16, 28)
 box('shag:1', 0, 29.5, -4, 14, 3, 16)
 for (const s of sides) locks('shag', 'z', s * 9.5, -12, 16, 22, [12, 14, 11, 13, 12, 14, 13], {flare: 4, thick: 2})
 locks('shag', 'x', 16.5, -8, 8, 24, [14, 12, 15, 13], {flare: 4, thick: 2})
 locks('shag', 'x', -13, -8, 8, 22, [8, 10, 7, 9], {flare: 3, thick: 2})
 box('blanket', 0, 28.5, 6, 16, 2, 12)
 for (const s of sides) {
  box('pouch', s * 11, 23, 6, 4, 8, 9)
  box('hem', s * 11, 27, 6, 5, 2, 10)
  box('buckle', s * 13.1, 23.5, 6, 1, 3, 3)
 }
 box('roll:x', 0, 31.5, 7, 14, 5, 5)
 for (const s of sides) box('webbing', s * 4, 31.5, 7, 2, 6, 6)

 bone('head', 0, 22, -12)
 box('shag:2', 0, 20, -18, 12, 12, 10)
 box('hide', 0, 16.5, -24.5, 8, 6, 3)
 box('beak', 0, 17.5, -26.4, 4, 2, 1)
 locks('shag', 'x', -21, -5, 5, 15, [6, 8, 6], {thick: 2, flare: 6})
 for (const s of sides) box('eye', s * 4.6, 21, -23.4, 3, 3, 1)
 box('antler', 0, 26.5, -18, 14, 3, 7)
 for (const s of sides) {
  bone('horn_' + side(s), s * 6, 26, -18, 'head')
  curve('antler', [[s * 6.5, 26.5, -18], [s * 10, 25.5, -17.5], [s * 11.5, 21, -18], [s * 11.5, 17, -20.5], [s * 13.5, 15.5, -23]], [4, 4, 3, 2])
 }

 for (const s of sides) for (const [name, at] of [['front', -7], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 5, 12, at, 'root')
  box('hide', s * 5, 6.5, at, 5, 11, 5)
  box('beak', s * 5, 1, at - .5, 6, 2, 6)
 }
}

{
 const {bone, box} = creature('trail_ptarmigan', {
  story: 'A ptarmigan in its white winter coat carries the stamps for the caravan mail. It walks everywhere and flies only when somebody laughs at it.',
  role: 'Creature', health: 10, collision: {width: .7, height: 1}, yaw: .66, pitch: .2
 })
 bone('heart', 0, 7, 0, 'root')
 box('plume', 0, 9.5, 1.5, 8, 7, 11)
 box('down', 0, 6.5, 1, 6, 2, 8)
 box('down', 0, 10, -4.4, 6, 5, 2)
 box('pouch', 0, 14, 3, 5, 2, 5)
 box('hem', 0, 15.3, 3, 6, 1, 6)
 box('buckle', 0, 14, .2, 2, 2, 1)
 bone('tail', 0, 11, 6.5)
 box('down_black', 0, 11.6, 9, 6, 1, 5, {pitch: 12})
 box('plume', 0, 12.4, 8.4, 4, 1, 4, {pitch: 12})

 bone('head', 0, 12, -4)
 box('plume', 0, 14.5, -6.5, 5, 5, 5)
 box('plume', 0, 12.5, -5, 4, 2, 3)
 box('beak', 0, 14, -9.6, 1, 1, 2)
 for (const s of sides) {
  box('eye', s * 2.6, 15, -7, 1, 2, 2)
  box('blush', s * 2.6, 16.4, -7, 1, 1, 2)
 }
 for (const s of sides) {
  bone('wing_' + side(s), s * 4, 11.5, -1)
  box('feather', s * 4.4, 9.5, 2, 1, 5, 8)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 6.5, 1.5, 'root')
  box('fluff', s * 2, 4, 1.5, 2, 5, 2)
  box('fluff', s * 2, 1, .5, 3, 2, 4)
  for (const i of [-1, 1]) box('beak', s * 2 + i, .5, -2, 1, 1, 1)
 }
}

{
 const {bone, box} = creature('kettle_walrus', {
  story: 'A walrus in a knitted hat carries the camp kettle on its back. Tea is ready whenever it stops, and it stops often.',
  role: 'Creature', health: 36, collision: {width: 1.6, height: 1.6}, yaw: .62, pitch: .24
 })
 bone('heart', 0, 5, 4, 'root')
 box('walrus', 0, 10, -1, 22, 18, 18)
 box('walrus', 0, 8, 11, 18, 14, 8)
 box('walhide', 0, 1.5, 2, 18, 3, 24)
 box('blanket', 0, 19.5, 3, 14, 2, 12)
 for (const s of sides) {
  box('webbing', s * 11.2, 13, 3, 1, 12, 3)
  box('buckle', s * 11.7, 12, 3, 1, 3, 3)
 }
 bone('kettle', 0, 20.5, 4)
 box('brass', 0, 23.5, 4, 8, 6, 8)
 box('iron', 0, 21, 4, 9, 1, 9)
 box('brass', 5.5, 24.5, 2, 4, 2, 2, {roll: -30})
 for (const z of [.5, 7.5]) box('iron', 0, 28.5, z, 1, 3, 1)
 box('iron', 0, 30.5, 4, 1, 1, 8)
 bone('lid', 0, 26.5, 4, 'kettle')
 box('brass', 0, 27, 4, 6, 1, 6)
 box('iron', 0, 28, 4, 2, 1, 2)

 bone('rump', 0, 6, 14)
 box('walrus', 0, 5.5, 18, 13, 9, 7)
 bone('fluke', 0, 3, 21, 'rump')
 for (const s of sides) box('walhide', s * 4, 2.5, 25, 6, 2, 8, {yaw: s * 24})

 bone('head', 0, 17, -9)
 box('walrus', 0, 20, -13, 16, 12, 10)
 box('walrus', 0, 16.5, -19.5, 12, 7, 4)
 box('beak', 0, 19.6, -21.8, 4, 1, 1)
 for (const s of sides) {
  box('eye', s * 5.2, 22.5, -18.3, 3, 3, 1)
  box('tooth', s * 5, 16, -21.6, 3, 2, 0)
 }
 box('scarf', 0, 26.5, -12.5, 14, 3, 9)
 bone('pompom', 0, 28, -12.5, 'head')
 box('fur:1', 0, 29.5, -12.5, 4, 3, 4)
 for (const s of sides) {
  bone('tusk_' + side(s), s * 3.5, 14, -19.5, 'head')
  box('antler', s * 3.5, 9.5, -20, 2, 9, 2, {pitch: -8})
 }
 for (const s of sides) {
  bone('flipper_' + side(s), s * 11, 4, -6)
  box('walhide', s * 14.5, 2.5, -8, 10, 3, 8, {yaw: s * 22, roll: -s * 8})
 }
}

{
 const {bone, box} = creature('polar_cub', {
  story: 'A polar bear cub follows the caravan for the cocoa. Somebody gave it orange earmuffs and now it thinks it is in charge.',
  role: 'Juvenile', health: 20, collision: {width: .9, height: 1.3}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 7, 3, 'root')
 box('fluff', 0, 11, 2, 12, 10, 15)
 box('fluff', 0, 10.5, 10, 10, 8, 3)
 box('fluff', 0, 13, 12, 3, 3, 2)
 box('fluff', 0, 16.5, -3.5, 10, 2, 6)
 box('roll:x', 0, 17.5, 4, 10, 4, 4)
 for (const s of sides) box('webbing', s * 3, 17.5, 4, 2, 5, 5)

 bone('head', 0, 14, -5)
 box('fluff', 0, 18, -9.5, 12, 10, 9)
 box('fluff', 0, 15.5, -16, 6, 4, 5)
 box('fluff', 0, 17.8, -15, 4, 1, 3)
 box('beak', 0, 17, -18.8, 3, 2, 1)
 for (const s of sides) {
  box('eye', s * 3.4, 18.8, -14.3, 3, 3, 1)
  box('fluff', s * 5, 23.5, -9, 3, 3, 2)
  box('pouch', s * 6.5, 19, -9.5, 2, 5, 5)
 }
 box('webbing', 0, 23.6, -9.5, 15, 1, 2)

 for (const s of sides) for (const [name, at] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.6, 7.5, at, 'root')
  box('fluff', s * 3.6, 4, at, 4, 7, 4)
  box('fluff', s * 3.6, 1, at - .5, 5, 2, 5)
  if (name === 'front') for (const i of [-1, 1]) box('beak', s * 3.6 + i * 1.5, .5, at - 3.4, 1, 1, 1)
 }
}

{
 const {bone, box, curve} = creature('bell_reindeer', {
  story: 'A reindeer wears the caravan bells and walks the last mile in front. Its antlers carry the ribbons from every camp it has reached.',
  role: 'Creature', health: 30, collision: {width: 1.2, height: 2.4}, yaw: .7, pitch: .18
 })
 bone('heart', 0, 16, 8, 'root')
 box('deer', 0, 22, 2, 12, 11, 24)
 box('fluff', 0, 23, -10.5, 13, 10, 5)
 box('deer', 0, 28.5, -10, 8, 8, 7, {pitch: 30})
 box('fluff', 0, 25, 14.5, 4, 4, 3)
 box('blanket', 0, 28.3, 3, 14, 2, 12)
 box('webbing', 0, 24, -6.5, 14, 9, 2)
 for (const i of [-4, 0, 4]) box('brass', i, 20, -13.6, 2, 2, 2)

 bone('head', 0, 30, -11)
 box('deer', 0, 34, -15, 8, 8, 9)
 box('deer', 0, 32.5, -21.5, 6, 5, 5)
 box('beak', 0, 33.5, -24.4, 4, 3, 1)
 for (const s of sides) {
  box('eye', s * 4.3, 35, -17.5, 1, 3, 3)
  box('deer', s * 5.6, 37, -12.5, 4, 2, 2, {roll: -s * 20})
 }
 for (const s of sides) {
  bone('antler_' + side(s), s * 2.5, 38, -13, 'head')
  curve('antler', [[s * 2.5, 37.5, -13], [s * 5, 43, -12], [s * 8, 48, -13], [s * 10, 53, -11], [s * 10, 57, -8]], [3, 3, 2, 2])
  curve('antler', [[s * 5, 43, -12], [s * 4.5, 47, -17], [s * 4, 49, -19]], [2, 2])
  curve('antler', [[s * 8, 48, -13], [s * 12, 50, -15]], [2])
  box('tag', s * 9, 51, -10, 0, 3, 5)
 }

 for (const s of sides) for (const [name, at] of [['front', -7], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 18, at, 'root')
  box('deer', s * 4, 11, at, 4, 14, 4)
  box('fluff', s * 4, 3.5, at, 4, 3, 4)
  box('beak', s * 4, 1, at - .5, 4, 2, 5)
 }
}

{
 const {bone, box} = creature('lamp_ermine', {
  story: 'An ermine carries a tiny aurora lantern in its teeth and squeezes through snow tunnels to check the path from below.',
  role: 'Creature', health: 10, collision: {width: .6, height: .8}, yaw: .74, pitch: .24
 })
 bone('heart', 0, 5, 2, 'root')
 box('white', 0, 6.5, 1, 6, 5, 16)
 box('fluff', 0, 6, -7.5, 6, 6, 3)
 box('hem', 0, 8, -6, 7, 3, 3)
 box('pouch', 0, 9.5, 2, 5, 2, 6)

 bone('head', 0, 8, -8)
 box('white', 0, 10, -11.5, 6, 5, 6)
 box('white', 0, 9, -15.5, 4, 3, 3)
 box('beak', 0, 9.8, -17.4, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2, 11, -14.6, 3, 2, 1)
  box('white', s * 2.4, 13, -10, 2, 2, 1)
 }
 bone('lantern', 0, 8.5, -16, 'head')
 box('iron', 0, 7.5, -16.5, 1, 2, 1)
 box('iron', 0, 6, -16.5, 4, 1, 4)
 box('aurora', 0, 4, -16.5, 3, 3, 3)
 box('iron', 0, 2, -16.5, 4, 1, 4)

 bone('tail_0', 0, 7, 9)
 box('white', 0, 7.5, 12, 3, 3, 6)
 bone('tail_1', 0, 7.5, 15, 'tail_0')
 box('down_black', 0, 7.5, 17.5, 3, 3, 5)

 for (const s of sides) for (const [name, at] of [['front', -5], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 2, 5, at, 'root')
  box('white', s * 2, 2.5, at, 2, 5, 2)
  box('fluff', s * 2, .5, at - .5, 2, 1, 3)
 }
}

{
 const {bone, box} = creature('signal_tern', {
  story: 'An arctic tern flies from one end of the world to the other and carries the caravan’s messages on the way. It never stops to ask for directions.',
  role: 'Creature', health: 10, collision: {width: .7, height: 1}, yaw: .5, pitch: .16, floats: true
 })
 bone('heart', 0, 10, 0, 'root')
 box('plume', 0, 10, 0, 6, 6, 12)
 box('down', 0, 7.5, -1, 5, 1, 9)
 box('scarf', 0, 12, -5, 7, 3, 3)

 bone('head', 0, 12, -5)
 box('plume', 0, 13.5, -8, 5, 5, 5)
 box('beak', 0, 15.5, -7.5, 6, 2, 6)
 box('bill', 0, 13, -12, 2, 2, 4)
 box('bill', 0, 12.5, -14.5, 1, 1, 2)
 for (const s of sides) box('eye', s * 2.6, 13.5, -9, 1, 2, 3)

 for (const s of sides) {
  bone('wing_' + side(s), s * 3, 12, -1)
  box('plume', s * 7, 12, 0, 8, 1, 6)
  bone('tip_' + side(s), s * 11, 12, 0, 'wing_' + side(s))
  box('feather', s * 15.5, 12, .5, 9, 1, 4)
  box('down_black', s * 21, 12, .5, 2, 1, 3)
 }
 bone('tail', 0, 11, 6)
 for (const s of sides) box('plume', s * 1.5, 11, 10, 2, 1, 8, {yaw: s * 14, pivot: [0, 11, 6]})
 bone('streamer', 0, 10, 6, 'tail')
 box('tag', 0, 9, 10, 0, 3, 7)
 for (const s of sides) {
  bone('leg_' + side(s), s * 1.5, 7.5, -1)
  box('bill', s * 1.5, 6, -1, 1, 3, 1)
  box('bill', s * 1.5, 4.5, -2, 2, 1, 3)
 }
 box('brass', -1.5, 6, -1, 2, 2, 2)
}

{
 const {bone, box} = creature('sledge_strider', {
  story: 'A brass walker on four skis hauls the heavy crates across the crevasse field. The aurora light on its chimney shows how much steam is left.',
  role: 'Creature', health: 30, collision: {width: 1.2, height: 1.9}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 14, 0, 'root')
 box('shell', 0, 19, 0, 12, 10, 14)
 box('brass', 0, 24.5, 0, 10, 1, 12)
 box('screen', 0, 19.5, -7.6, 10, 8, 2)
 box('iron', 0, 13.5, 0, 10, 1, 12)
 box('crate', 2.5, 28, 2, 6, 6, 6)
 box('snow', 2.5, 31.5, 2, 7, 1, 7)
 bone('stack', -3.5, 25, 3)
 box('iron', -3.5, 28, 3, 3, 6, 3)
 box('brass', -3.5, 31.5, 3, 4, 1, 4)
 box('aurora', -3.5, 33, 3, 2, 2, 2)
 for (const s of sides) for (const [name, at] of [['front', -7], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 7, 16, at, 'root')
  box('brass', s * 7, 16, at, 3, 3, 3)
  box('iron', s * 7.5, 12, at, 2, 6, 2)
  box('brass', s * 7.5, 8, at, 3, 3, 3)
  box('iron', s * 7.5, 4.5, at, 2, 5, 2)
  box('plank', s * 7.5, 1, at - 1, 3, 2, 6)
 }
}

{
 const {bone, box, beam} = creature('cairn_malamute', {
  story: 'A malamute hauls the marker stones and builds a cairn at every turn of the trail. It digs each one a proper footing first.',
  role: 'Creature', health: 34, collision: {width: 1.2, height: 2}, yaw: .74, pitch: .2
 })
 bone('heart', 0, 10, 8, 'root')
 box('pelt', 0, 17, 2, 13, 13, 24)
 box('white', 0, 11, 2, 11, 2, 22)
 box('white', 0, 16.5, -10.5, 14, 13, 6)
 box('pelt', 0, 24, -9, 12, 8, 8, {pitch: -26})
 box('webbing', 0, 17, -4, 15, 15, 3)
 box('webbing', 0, 17, 9, 15, 15, 3)
 box('blanket', 0, 24, 3, 14, 2, 14)
 for (const s of sides) {
  box('plank', s * 8.2, 18, 3, 1, 9, 13)
  box('webbing', s * 8.4, 18, 3, 1, 2, 15)
  box('buckle', s * 8.8, 18, 3, 1, 3, 3)
 }
 bone('cairn', 0, 25, 3)
 box('snow', 0, 27, 3.5, 7, 4, 7)
 box('snow', .5, 30.5, 3, 5, 3, 5, {yaw: 18})
 box('snow', 0, 33, 3.5, 3, 2, 3, {yaw: -12})
 box('hem', 0, 35, 3.5, 1, 2, 1)

 bone('head', 0, 27, -13)
 box('mask', 0, 31, -17.5, 14, 12, 11)
 box('white', 0, 28.5, -26, 7, 5, 6)
 box('beak', 0, 30.2, -29.4, 4, 2, 2)
 for (const s of sides) {
  box('white', s * 6.6, 28, -15, 3, 7, 7)
  box('eye', s * 3.8, 31.5, -23.4, 3, 3, 1)
  box('pelt', s * 4.6, 38.5, -16, 5, 4, 3, {roll: -s * 8})
  box('pelt', s * 5, 41.2, -16, 3, 2, 2, {roll: -s * 8})
  box('blush', s * 4.6, 38.6, -17.6, 3, 3, 1, {roll: -s * 8})
 }
 bone('jaw', 0, 26.5, -22.5, 'head')
 box('white', 0, 25.6, -25.5, 6, 2, 6)
 bone('tongue', 0, 26.5, -26, 'jaw')
 box('blush', 0, 26, -28.5, 3, 1, 4, {pitch: -20})

 let y = 21, z = 14
 for (const [i, [pitch, w, d]] of [[44, 6, 6], [76, 7, 6], [112, 7, 6], [150, 6, 5], [188, 4, 4]].entries()) {
  const a = pitch * Math.PI / 180
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box(i < 3 ? 'pelt' : 'white', 0, y + Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, w, d, {pitch: -pitch})
  y += Math.sin(a) * d
  z += Math.cos(a) * d
 }
 for (const s of sides) for (const [name, at] of [['front', -9], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 8, at, 'root')
  box('stocking', s * 4, 5.5, at, 5, 7, 5)
  box('white', s * 4, 1.5, at - 1, 6, 3, 7)
  for (const i of [-1, 0, 1]) box('tooth', s * 4 + i * 1.9, 1, at - 5, 1, 2, 1)
 }
}

{
 const {bone, box} = creature('parka_corgi', {
  story: 'A corgi in a tiny orange parka herds the caravan from behind. Nobody asked it to, and nobody has fallen behind since.',
  role: 'Creature', health: 18, collision: {width: .8, height: 1}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 6, 3, 'root')
 box('tan', 0, 10, 2, 10, 8, 18)
 box('white', 0, 6.5, 2, 8, 1, 16)
 box('white', 0, 10, -7.5, 9, 7, 3)
 box('coat', 0, 11.5, 1.5, 11, 6, 12)
 box('fluff', 0, 14.5, -4.5, 9, 2, 3)
 box('hem', 0, 8.5, 1.5, 12, 1, 13)
 box('patch', 0, 14.7, 2.5, 7, 1, 7)
 bone('tail', 0, 12, 11)
 box('fluff', 0, 12.5, 12.5, 4, 4, 3)

 bone('head', 0, 13, -7)
 box('tan', 0, 16, -10.5, 9, 8, 7)
 box('white', 0, 13.5, -15.5, 4, 3, 3)
 box('white', 0, 18, -14.2, 2, 4, 1)
 box('beak', 0, 14.6, -17.4, 2, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.8, 16.5, -14.3, 3, 2, 1)
  box('white', s * 4.8, 14, -11, 1, 3, 5)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.6, 19.5, -10, 'head')
  box('tanear', s * 3.6, 22, -10, 4, 5, 2, {roll: -s * 18, pivot: [s * 2.6, 19.5, -10]})
 }

 for (const s of sides) for (const [name, at] of [['front', -4], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 5, at, 'root')
  box('tan', s * 3, 3, at, 3, 4, 3)
  box('white', s * 3, .5, at - .5, 3, 1, 4)
 }
}

{
 const {bone, box} = creature('tundra_wolf', {
  story: 'A grey wolf walks a little apart from the caravan and keeps the night watch. It accepted the scarf but still refuses the booties.',
  role: 'Creature', health: 30, collision: {width: 1, height: 1.7}, yaw: .72, pitch: .2
 })
 bone('heart', 0, 10, 5, 'root')
 box('pelt', 0, 15, 2, 10, 10, 22)
 box('white', 0, 10.5, 2, 8, 1, 18)
 box('white', 0, 15, -9, 11, 11, 4)
 box('pelt', 0, 20.5, -1, 8, 2, 14)
 box('scarf', 0, 20, -8.5, 12, 4, 6)
 bone('scarf_0', 3.5, 18.5, -11.6)
 box('sash:1', 3.5, 14.5, -11.6, 4, 8, 0)

 bone('head', 0, 19, -10)
 box('pelt', 0, 22.5, -14, 10, 8, 8)
 box('white', 0, 20.5, -20.5, 5, 4, 5)
 box('beak', 0, 21.9, -23.4, 3, 1, 1)
 for (const s of sides) {
  box('eye', s * 3, 23.5, -18.3, 3, 2, 1)
  box('white', s * 5.4, 21, -13, 2, 5, 6, {roll: s * 10})
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 26, -13, 'head')
  box('wolfear', s * 3.3, 28.5, -13, 3, 5, 2, {roll: -s * 10, pivot: [s * 3, 26, -13]})
 }
 bone('jaw', 0, 19.5, -18.5, 'head')
 box('white', 0, 18.8, -21, 4, 1, 5)

 bone('tail_0', 0, 18, 13)
 box('pelt', 0, 16.5, 15.5, 5, 5, 6, {pitch: -30})
 bone('tail_1', 0, 15, 18, 'tail_0')
 box('pelt', 0, 13, 20, 5, 6, 5, {pitch: -45})
 bone('tail_2', 0, 11, 22, 'tail_1')
 box('white', 0, 9.5, 23, 4, 4, 3, {pitch: -55})

 for (const s of sides) for (const [name, at] of [['front', -6], ['rear', 9]]) {
  bone('leg_' + name + '_' + side(s), s * 3.2, 10, at, 'root')
  box('pelt', s * 3.2, 6, at, 3, 8, 3)
  box('white', s * 3.2, 1, at - .5, 4, 2, 5)
 }
}

{
 const {bone, box} = creature('goggle_lynx', {
  story: 'A lynx in brass snow goggles watches the ridges for the caravan. It pushes the goggles up to wash its face and never quite gets them back.',
  role: 'Creature', health: 22, collision: {width: .9, height: 1.5}, yaw: .7, pitch: .2
 })
 bone('heart', 0, 10, 4, 'root')
 box('lynx', 0, 15, 2, 10, 9, 20)
 box('white', 0, 11, 2, 8, 1, 18)
 box('white', 0, 14.5, -8.5, 9, 8, 3)
 bone('tail', 0, 17, 12)
 box('lynx', 0, 17.5, 14, 4, 4, 4, {pitch: 20})
 box('beak', 0, 18.2, 16.8, 3, 3, 2, {pitch: 20, pivot: [0, 17, 12]})

 bone('head', 0, 19, -8)
 box('lynx', 0, 22.5, -12, 10, 8, 8)
 box('white', 0, 20.5, -17, 5, 3, 2)
 box('beak', 0, 21.5, -18.4, 2, 1, 1)
 box('strap', 0, 26.5, -12, 11, 2, 9)
 for (const s of sides) {
  box('eye', s * 2.8, 23.5, -16.3, 3, 2, 1)
  box('white', s * 5.4, 20, -13, 2, 4, 4, {roll: s * 16})
  box('goggle', s * 2.6, 26.5, -16.8, 4, 3, 1)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 3, 27, -10.5, 'head')
  box('lynxear', s * 3.2, 29.5, -10.5, 3, 4, 2, {roll: -s * 8, pivot: [s * 3, 27, -10.5]})
  box('down_black', s * 3.6, 32.5, -10.5, 1, 2, 1, {roll: -s * 8, pivot: [s * 3, 27, -10.5]})
 }

 for (const s of sides) for (const [name, at] of [['front', -5], ['rear', 8]]) {
  bone('leg_' + name + '_' + side(s), s * 3, 10, at, 'root')
  box('lynx', s * 3, 6, at, 3, 8, 3)
  box('white', s * 3, 1, at - .5, 4, 2, 5)
 }
}

{
 const {bone, box} = creature('ration_wolverine', {
  story: 'A wolverine stole the biscuit tin on the first night and has carried it ever since. It shares, eventually, one biscuit at a time.',
  role: 'Creature', health: 24, collision: {width: .9, height: .9}, yaw: .72, pitch: .24
 })
 bone('heart', 0, 6, 3, 'root')
 box('wolverine', 0, 10, 2, 11, 8, 18)
 box('wolverine', 0, 9.5, -7.5, 10, 7, 3)
 box('wolverine', 0, 10, 12, 10, 7, 2)
 box('webbing', 0, 10.5, 3, 12, 8, 2)
 bone('tin', 0, 14, 3)
 box('tin', 0, 16, 3, 7, 4, 6)
 bone('lid', 0, 18, 6.5, 'tin')
 box('tin:lid', 0, 18.5, 3, 8, 1, 7)

 bone('head', 0, 10, -7)
 box('wolverine', 0, 12, -10.5, 9, 7, 7)
 box('tan', 0, 10.5, -15, 5, 3, 2)
 box('beak', 0, 11.5, -16.4, 2, 1, 1)
 box('tan', 0, 14.6, -14.1, 9, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.6, 13, -14.3, 3, 2, 1)
  box('brown', s * 3.6, 16, -9.5, 2, 2, 2)
 }
 bone('tail_0', 0, 12, 12.5)
 box('brown', 0, 11.5, 15, 4, 4, 5, {pitch: -10})
 bone('tail_1', 0, 11, 17.5, 'tail_0')
 box('brown', 0, 10.5, 19.5, 5, 5, 4)

 for (const s of sides) for (const [name, at] of [['front', -4.5], ['rear', 7.5]]) {
  bone('leg_' + name + '_' + side(s), s * 3.8, 6, at, 'root')
  box('brown', s * 3.8, 3.5, at, 3, 5, 3)
  box('beak', s * 3.8, .5, at - .5, 4, 1, 4)
 }
}

{
 const {bone, box} = creature('map_lemming', {
  story: 'A lemming keeps the caravan’s oldest map rolled up on its back. It reads it upside down and still finds every shortcut.',
  role: 'Juvenile', health: 6, collision: {width: .5, height: .6}, yaw: .74, pitch: .26
 })
 bone('heart', 0, 3, 1, 'root')
 box('lemming', 0, 5, 1, 6, 5, 8)
 box('lemming', 0, 4, 5.5, 2, 2, 1)
 box('blanket', 0, 7.9, 1, 5, 1, 5)
 bone('map', 0, 8.4, 1)
 box('chart', 0, 9.9, 1, 3, 3, 7)
 box('hem', 0, 9.9, 1, 4, 4, 1)

 bone('head', 0, 5, -3)
 box('lemming', 0, 6, -5.5, 6, 5, 5)
 box('blush', 0, 5.5, -8.4, 1, 1, 1)
 for (const s of sides) {
  box('eye', s * 1.6, 6.8, -8.2, 1, 2, 1)
  box('blush', s * 2.4, 8.6, -4.5, 2, 1, 1)
 }

 for (const s of sides) for (const [name, at] of [['front', -2], ['rear', 3.5]]) {
  bone('leg_' + name + '_' + side(s), s * 2, 3, at, 'root')
  box('lemming', s * 2, 1.5, at, 2, 3, 2)
 }
}

{
 const {bone, box} = creature('beacon_puffin', {
  story: 'A puffin carries a little aurora lamp on a cord around its neck. It stands at the edge of the ice and bows the caravan across.',
  role: 'Creature', health: 10, collision: {width: .6, height: 1.2}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 7, 1, 'root')
 box('down_black', 0, 11, 1, 7, 9, 8)
 box('white', 0, 10.5, -2.6, 6, 8, 2)
 bone('lantern', 0, 12.5, -3.8)
 box('iron', 0, 12, -4.3, 1, 1, 1)
 box('iron', 0, 11, -4.5, 3, 1, 3)
 box('aurora', 0, 9.5, -4.5, 2, 2, 2)
 box('iron', 0, 8, -4.5, 3, 1, 3)
 bone('tail', 0, 8.5, 5)
 box('down_black', 0, 8.5, 6.5, 4, 1, 3, {pitch: 20})

 bone('head', 0, 15, 0)
 box('down_black', 0, 18, -.5, 7, 6, 7)
 box('white', 0, 17.5, -1, 8, 4, 5)
 box('puffbill', 0, 17, -5.5, 3, 4, 3)
 box('bill', 0, 16.5, -7.4, 2, 3, 1)
 for (const s of sides) box('eye', s * 4.1, 18, -2.5, 1, 2, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 3.5, 14, 0)
  box('down_black', s * 3.9, 11, 1.5, 1, 6, 6)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 6.5, 1.5, 'root')
  box('bill', s * 2, 4, 1.5, 1, 5, 1)
  box('bill', s * 2, .5, 0, 3, 1, 4)
 }
}

{
 const {bone, box} = creature('snow_goose', {
  story: 'A snow goose takes the roll call at every camp and honks at whoever is late. It wears the caravan scarf as a badge of office.',
  role: 'Creature', health: 14, collision: {width: .7, height: 1.6}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 6, 1, 'root')
 box('plume', 0, 9, 2, 8, 8, 14)
 box('down', 0, 5.5, 2.5, 6, 1, 10)
 bone('tail', 0, 11, 8.5)
 box('plume', 0, 11, 10, 6, 3, 3, {pitch: 20})
 bone('neck', 0, 12, -4)
 box('plume', 0, 16, -5, 4, 8, 4)
 box('scarf', 0, 14, -5, 5, 3, 5)
 bone('head', 0, 19.5, -5, 'neck')
 box('plume', 0, 21.5, -6.5, 5, 5, 6)
 box('blush', 0, 20.5, -11, 2, 2, 3)
 box('beak', 0, 19.9, -10.6, 3, 1, 2)
 for (const s of sides) box('eye', s * 2.6, 22, -8, 1, 2, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 4, 12, -2)
  box('feather', s * 4.4, 9.5, 2.5, 1, 5, 10)
  box('down_black', s * 4.4, 10, 8.5, 1, 3, 3)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 5, 2, 'root')
  box('blush', s * 2, 3, 2, 1, 4, 1)
  box('blush', s * 2, .5, .5, 3, 1, 4)
 }
}

{
 const {bone, box, curve} = creature('lantern_beluga', {
  story: 'A beluga swims through the aurora with a lantern on a rod above its forehead. It sings to the caravan below, and the lantern hums along.',
  role: 'Creature', health: 28, collision: {width: 1.2, height: 1.6}, yaw: .64, pitch: .2, floats: true
 })
 bone('heart', 0, 14, 0, 'root')
 box('sealskin', 0, 14, 0, 12, 11, 20)
 box('belly', 0, 9, 0, 10, 2, 18)
 box('webbing', 0, 14, -3, 13, 12, 3)
 box('buckle', 0, 20, -3, 3, 1, 3)
 curve('pole', [[0, 19.5, -3], [0, 28, -6], [0, 30, -13]], [1, 1])
 bone('lantern', 0, 30, -14)
 box('iron', 0, 29, -14, 1, 2, 1)
 box('iron', 0, 27.5, -14, 4, 1, 4)
 box('aurora', 0, 25.5, -14, 3, 3, 3)
 box('iron', 0, 23.5, -14, 4, 1, 4)

 bone('head', 0, 14, -10)
 box('sealskin', 0, 13.5, -14, 10, 9, 8)
 box('sealskin', 0, 15, -18.5, 8, 6, 2)
 box('tooth', 0, 11, -18.8, 6, 2, 2)
 for (const s of sides) box('eye', s * 5, 14.5, -15, 1, 2, 2)
 for (const s of sides) {
  bone('flipper_' + side(s), s * 5.5, 10.5, -6)
  box('sealskin', s * 8.5, 9.5, -5, 6, 2, 5, {roll: -s * 24, yaw: -s * 18, pivot: [s * 5.5, 10.5, -6]})
 }
 bone('tail_0', 0, 14, 9)
 box('sealskin', 0, 14, 13.5, 9, 8, 9)
 bone('tail_1', 0, 14, 17.5, 'tail_0')
 box('sealskin', 0, 14, 21, 6, 6, 7)
 bone('tail_2', 0, 14, 24, 'tail_1')
 box('sealskin', 0, 14, 25.5, 4, 3, 3)
 for (const s of sides) box('sealskin', s * 4.5, 14, 28, 8, 2, 5, {yaw: -s * 22, pivot: [0, 14, 25.5]})
}

{
 const {bone, box} = creature('whistle_marmot', {
  story: 'A hoary marmot stands guard on the rocks by the trail. One whistle means snow is coming, and two mean somebody opened the cocoa.',
  role: 'Creature', health: 14, collision: {width: .8, height: 1}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 6, 3, 'root')
 box('marmot', 0, 10, 2.5, 11, 9, 15)
 box('fluff', 0, 9.5, -5.5, 9, 7, 2)
 box('scarf', 0, 13, -4.5, 11, 3, 4)
 box('brass', 0, 10.5, -6.9, 1, 2, 1)

 bone('head', 0, 12, -5)
 box('fluff', 0, 15, -8.5, 9, 7, 7)
 box('tooth', 0, 13, -13, 5, 3, 2)
 box('beak', 0, 14.1, -14.4, 2, 1, 1)
 box('beak', 0, 17.6, -12.1, 7, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.6, 15.5, -12.3, 3, 2, 1)
  box('marmot', s * 3.6, 18.8, -7, 2, 2, 1)
 }
 bone('tail', 0, 11, 10)
 box('shag', 0, 10.5, 12.5, 4, 3, 5, {pitch: 15})

 for (const s of sides) for (const [name, at] of [['front', -3], ['rear', 7.5]]) {
  bone('leg_' + name + '_' + side(s), s * 3.6, 6, at, 'root')
  box('marmot', s * 3.6, 3.5, at, 3, 5, 3)
  box('beak', s * 3.6, .5, at - .5, 4, 1, 4)
 }
}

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
