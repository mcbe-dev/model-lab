import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'

const {min} = Math

function build({bone, box, within, hull, hoop, goggle}) {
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

const tailBones = ['tail_0', 'tail_1', 'tail_2', 'fluke'], lampRows = ['bow', 'stern']
const whale = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 2, loop: true, travel: true},
  {key: 'bellow', length: 3.2, gesture: true}, {key: 'ram', length: 2.2, trigger: true}, {key: 'slap', length: 2.2, trigger: true},
  hit(), death(3.2)
 ],
 props(p, turns) {
  for (const s of sides) p.turn('prop_' + side(s), 0, 0, s * 360 * turns)
 },
 tail(p, u, pitch, yaw = 0) {
  tailBones.forEach((name, i) => {
   const k = [.35, .7, 1, 1.5][i]
   p.turn(name, pitch * k * wave(u, .1 + i * .11), yaw * k * wave(u, i * .1))
  })
 },
 lamps(p, angle) {
  for (const s of sides) lampRows.forEach((name, i) => p.turn('lamp_' + name + '_' + side(s), ...angle(i)))
 },
 hang(p, u, pitch, roll) {
  p.turn('gondola', pitch * wave(u, .22), 0, roll * wave(u, .3))
  whale.lamps(p, i => [2 * pitch * wave(u, .3 + i * .1), 0, 2 * roll * wave(u, .36 + i * .1)])
 },
 idle(p, u) {
  p.move('heart', 0, 2 * wave(u))
  p.turn('heart', wave(u, .2), 0, 1.2 * wave(u, .1))
  p.turn('head', 1.5 * wave(u, .12))
  whale.props(p, 2 * u)
  whale.tail(p, u, 4, 2)
  whale.hang(p, u, 1.5, 1.2)
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * 8 * wave(u, .15))
 },
 fly(p, u) {
  p.move('heart', 0, 2 * wave(u, .1))
  p.turn('heart', 2 * wave(u, .3))
  p.turn('head', -2 * wave(u, .35))
  whale.props(p, 3 * u)
  whale.tail(p, u, 8)
  whale.hang(p, u, 2, .6)
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * (3 + 13 * wave(u, .15)))
 },
 bellow(p, u) {
  const k = hold(u, .06, .34, .7, .97), song = hold(u, .26, .4, .66, .82)
  p.move('heart', 0, 3 * k)
  p.turn('heart', 5 * k)
  p.turn('head', 4 * k)
  p.turn('jaw', -17 * song + .8 * song * wave(u, 0, 12))
  p.turn('gondola', -5 * k)
  whale.props(p, 2 * u)
  whale.lamps(p, () => [-7 * k])
  for (const name of tailBones) p.turn(name, -4 * k)
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * 18 * k)
 },
 ram(p, u) {
  const wind = hold(u, 0, .34, .42, .54), rush = hold(u, .44, .58, .68, 1)
  p.move('heart', 0, 5 * wind - 3 * rush, 14 * wind - 34 * rush)
  p.turn('heart', 7 * wind - 6 * rush)
  p.turn('head', -3 * wind)
  p.turn('gondola', -4 * wind + 5 * rush)
  whale.props(p, 8 * smooth(u))
  whale.lamps(p, () => [-12 * wind + 18 * rush])
  tailBones.forEach((name, i) => p.turn(name, (2 + i) * (wind - rush)))
  for (const s of sides) p.turn('fin_' + side(s), 0, -s * 8 * rush, s * 16 * wind)
 },
 slap(p, u) {
  const raise = hold(u, 0, .4, .48, .6), slam = hold(u, .5, .6, .68, 1)
  p.move('heart', 0, 2 * raise + 3 * slam)
  p.turn('heart', -7 * raise + 5 * slam)
  p.turn('head', 3 * raise - 2 * slam)
  p.turn('gondola', 4 * raise - 3 * slam)
  whale.props(p, 2 * u)
  whale.lamps(p, () => [8 * raise - 6 * slam])
  tailBones.forEach((name, i) => p.turn(name, [-4, -8, -10, -14][i] * raise + [4, 8, 10, 16][i] * slam))
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, s * (14 * raise - 6 * slam))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 2 * k, 0, 3 * k)
  p.turn('head', 3 * k, 3 * k)
  p.turn('gondola', -2 * k, 0, -5 * k)
  whale.props(p, u)
  whale.tail(p, u, 4)
 },
 death(p, u) {
  const sink = smooth(u / .62), rest = smooth((u - .4) / .4), lurch = hold(u, .05, .3, .4, .62)
  p.move('heart', 0, -6 * sink + .7 * strike(u, .68, .07))
  p.turn('heart', -3 * lurch)
  p.turn('gondola', 3 * lurch)
  p.turn('head', -3 * rest, 2 * rest)
  whale.props(p, 2.2 * (1 - (1 - min(1, u / .75)) ** 2))
  whale.lamps(p, i => [(6 - 3 * i) * wave(u, 0, 2) * (1 - u)])
  tailBones.forEach((name, i) => p.turn(name, [5, 8, 10, 12][i] * rest))
  for (const s of sides) p.turn('fin_' + side(s), 0, 0, -s * 14 * rest)
 }
}

export default {
 id: 'dirigible_whale',
 story: 'The flagship of the sky mail. It carries a parcel gondola beneath its keel and reads storm fronts through two brass goggles.',
 role: 'Boss', health: 400, collision: {width: 3.6, height: 5}, yaw: .86, pitch: .14, floats: true,
 egg: ['#b82e2e', '#ece0cb'], build, motion: whale
}
