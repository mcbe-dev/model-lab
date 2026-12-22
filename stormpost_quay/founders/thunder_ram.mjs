import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, knots, hit, death, quad, trot} from '../curves.mjs'

function build({bone, box, within}) {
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

const ram = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'crackle', length: 2.4, gesture: true, step: .05}, {key: 'charge', length: 1.8, trigger: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('fleece', 0, .5 * wave(u))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .2))
  p.turn('tail', 0, 14 * wave(u, 0, 3))
 },
 walk(p, u) {
  p.move('heart', 0, .8 + .5 * breath(2 * u))
  trot(p, u, 14, 1)
  p.move('fleece', 0, .6 * wave(u, .2, 2))
  p.turn('head', 2.5 * wave(u, .1, 2))
  p.turn('tail', 0, 12 * wave(u))
 },
 crackle(p, u) {
  const k = hold(u, .05, .25, .72, .96), shake = hold(u, .22, .34, .6, .76)
  p.turn('heart', 0, 0, 2 * shake * wave(u, 0, 12))
  for (const {bone} of quad) p.turn(bone, 0, 0, -2 * shake * wave(u, 0, 12))
  p.turn('fleece', 0, 0, 4 * shake * wave(u, .1, 12))
  p.move('fleece', 0, 1.2 * k)
  p.turn('head', 8 * k, 0, 4 * shake * wave(u, .2, 12))
  p.turn('tail', 0, 20 * shake * wave(u, 0, 12))
 },
 charge(p, u) {
  const wind = hold(u, 0, .32, .42, .52), rush = hold(u, .44, .56, .66, 1)
  p.move('heart', 0, 1.2 * (wind + rush), 5 * wind - 16 * rush)
  p.move('head', 0, 0, -1.5 * (wind + rush))
  p.turn('head', -13 * wind - 10 * rush)
  for (const {bone, e} of quad) p.turn(bone, -10 * wind + e * 14 * rush)
  p.turn('tail', -12 * rush)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('fleece', 0, k)
  p.move('head', 0, 0, -1.5 * k)
  p.turn('head', 3 * k, 5 * k)
  p.turn('heart', 0, 0, 2 * k)
 },
 death(p, u) {
  const tip = smooth((u - .08) / .5) ** 1.5, rest = smooth((u - .45) / .4)
  const floor = [[0, 0], [.12, .2], [.22, 1.2], [.31, 2.9], [.37, 2.2], [.43, -1.2], [.49, -3.2], [.55, -1.7], [.62, -1.2], [1, -1]]
  p.move('heart', 16 * tip, knots(u, floor) + strike(u, .64, .07))
  p.turn('heart', 0, 0, -82 * tip)
  p.move('head', 0, 0, -1.5 * rest)
  p.turn('head', -7 * rest, 0, 8 * tip)
  for (const {bone, e} of quad) p.turn(bone, e * (14 * hold(u, .05, .2, .3, .5) + 8 * rest))
  p.turn('tail', -12 * rest)
 }
}

export default {
 id: 'thunder_ram',
 story: 'A ram grazed on a thunderhead and kept the weather. The quay charges its lamps by brushing the fleece.',
 role: 'Creature', health: 40, collision: {width: 1.8, height: 2.4}, yaw: .58, pitch: .2,
 egg: ['#cecde0', '#fcc01c'], build, motion: ram
}
