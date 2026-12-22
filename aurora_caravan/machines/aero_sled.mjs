import {sides} from '../kit.mjs'
import {smooth, hold, drop, hit, death, plume} from '../moves.mjs'
import {puffs, ring, recoil, bounce, windDown} from './parts.mjs'

export function model(creature) {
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

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true, spins: true}, {key: 'glide', length: 1, loop: true, travel: true, spins: true},
  {key: 'rev', length: 2.8, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.turn('propeller', 0, 0, 720 * u)
  plume(p, 'steam', u, {cycles: 2, strength: .8, travel: [0, 9, 4]})
  return 1
 },
 glide(p, u) {
  p.turn('propeller', 0, 0, 2160 * u)
  p.turn('heart', 1.2)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [0, 7, 14]})
  return 1
 },
 rev(p, u) {
  const k = hold(u, .06, .3, .7, .92)
  p.turn('propeller', 0, 0, 360 * u + 1800 * smooth((u - .05) / .85))
  p.turn('heart', 2 * k)
  plume(p, 'steam', u, {cycles: 4, strength: 1 + .6 * k, travel: [0, 12, 6 + 8 * k]})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', -4 * k, 0, 8 * k)
  p.move('heart', 0, 0, 1.5 * k)
  p.turn('propeller', 0, 0, 180 * u)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [0, 9, 4]})
  return 1
 },
 death(p, u) {
  const tip = drop((u - .25) / .35), rock = hold(u, 0, .1, .16, .3)
  p.turn('heart', -3 * rock, 0, -5 * rock + 84 * tip - 4 * bounce(u, .64, .07))
  p.turn('propeller', 0, 0, 540 * windDown(u, .6))
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [0, 9, 4]})
  return 1
 }
}
