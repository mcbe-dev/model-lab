import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, hit, death, recoil, pairs, trot} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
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

const bands = [0, 1, 2, 3, 4].map(i => 'band_' + i)
export const motion = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'rattle', length: 2, gesture: true}, hit, death(1.8)
 ],
 idle(p, u) {
  p.turn('head', 3 * wave(u, .1), 8 * wave(u))
  bands.forEach((name, i) => p.move(name, 0, .4 * breath(u - i * .08)))
  p.move('hoard', 0, .4 + .25 * wave(u, .1))
  p.turn('tail_0', 0, 7 * wave(u, .1))
  p.turn('tail_1', 0, 9 * wave(u, .2))
 },
 walk(p, u) {
  trot(p, u, 24, .9)
  p.turn('head', 2 * wave(u, .1, 2), 4 * wave(u))
  bands.forEach((name, i) => p.move(name, 0, .45 * breath(2 * u - i * .12)))
  p.move('hoard', 0, .5 + .5 * breath(2 * u - .2))
  p.turn('tail_0', 0, 9 * wave(u, .1))
  p.turn('tail_1', 0, 12 * wave(u, .25))
  p.land(1, /leg_/)
 },
 rattle(p, u) {
  const k = hold(u, .03, .16, .74, .95)
  p.turn('heart', 0, 0, 3 * k * wave(u, 0, 8))
  for (const {bone} of pairs) p.turn(bone, 0, 0, -3 * k * wave(u, 0, 8))
  bands.forEach((name, i) => {
   p.move(name, 0, 1.1 * k * breath(5 * u - i * .2))
   p.turn(name, 0, 0, 3 * k * wave(u, i * .2, 5))
  })
  p.move('hoard', 0, 1.2 * k + 2.2 * k * lift(u, .1, 5))
  p.turn('hoard', 0, 5 * k * wave(u, 0, 5))
  p.turn('head', 4 * k, 10 * k * wave(u, 0, 3))
  p.turn('tail_0', 5 * k, 12 * k * wave(u, 0, 5))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', -7 * k, 7 * k)
  bands.forEach((name, i) => p.move(name, 0, (1 + i % 2 * .4) * k))
  p.move('hoard', 0, 2.8 * k)
  p.turn('tail_0', 14 * k)
 },
 death(p, u) {
  const hop = hold(u, 0, .1, .14, .28), fall = drop((u - .16) / .32), rest = smooth((u - .45) / .3)
  p.turn('heart', 5 * hop, 0, -80 * fall + 7 * bounce(u, .55, .08))
  p.move('heart', -4 * fall)
  p.move('hoard', 2.2 * rest, .5 * rest + 1.4 * hop)
  p.turn('head', 0, 12 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, e * (s > 0 ? 24 : 12) * rest)
  p.turn('tail_0', 0, -10 * rest)
  p.turn('tail_1', 0, -12 * rest)
  p.land()
 }
}
