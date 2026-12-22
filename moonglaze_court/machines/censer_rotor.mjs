import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'
import {swing} from '../limbs.mjs'
import {puffs, fall, easeOut, pairTassels} from './parts.mjs'

export const id = 'censer_rotor'

export function model(creature) {
 const {bone, box, tassel} = creature(id, {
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

const droplets = [0, 1, 2].map(i => 'drop_' + i)
export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'incense', length: 3, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 4 * wave(u, .1), 2 * wave(u, .35))
  p.turn('rotor', 0, 1080 * u)
  for (const s of sides) p.turn('pod_' + side(s), 4 * wave(u, .3 + s * .1))
  swing(p, pairTassels, u, 6, 4)
  puffs(p, droplets, u, {cycles: 2, strength: .9, travel: [0, -9, 0]})
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -12, 0, 2.5 * wave(u))
  p.turn('rotor', 0, 720 * u)
  for (const s of sides) p.turn('pod_' + side(s), 16 + 2 * wave(u, s * .25))
  pairTassels.forEach((name, i) => p.turn(name, -16 + 4 * wave(u, .2 + i * .1), 0, 3 * wave(u, .3)))
  puffs(p, droplets, u, {cycles: 2, strength: 1, travel: [0, -8, 7]})
 },
 incense(p, u) {
  const k = hold(u, .08, .3, .7, .92)
  p.move('heart', 0, 4 * k + .6 * wave(u, 0, 3))
  p.turn('heart', 0, 360 * smooth((u - .2) / .6), 0)
  p.turn('rotor', 0, 360 * (3 * u + 3 * smooth(u)))
  for (const s of sides) p.turn('pod_' + side(s), -22 * k)
  for (const s of sides) p.turn('tassel_' + side(s), 0, 0, s * 22 * k + 3 * wave(u, .2, 3))
  puffs(p, droplets, u, {cycles: 4, strength: 1 + .6 * k, travel: [0, -11, 0]})
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 10 * k, 0, 12 * k)
  p.turn('rotor', 0, 360 * u)
  for (const s of sides) p.turn('tassel_' + side(s), 14 * k, 0, s * 8 * k)
  puffs(p, droplets, u, {cycles: 1, strength: .8, travel: [0, -8, 0]})
 },
 death(p, u) {
  const drop = fall(u, 0, .45), tip = smooth((u - .4) / .25)
  p.turn('heart', 8 * hold(u, 0, .12, .2, .4), 30 * drop, 12 * tip - 2 * strike(u, .7, .1))
  p.turn('rotor', 0, 720 * easeOut(u, .55))
  for (const s of sides) {
   p.turn('pod_' + side(s), -10 * drop)
   p.turn('tassel_' + side(s), 0, 0, s * 70 * smooth(u / .4))
  }
  puffs(p, droplets, u, {cycles: 2, strength: 1 - smooth(u / .3), travel: [0, -6, 0]})
  p.land(drop)
 }
}
