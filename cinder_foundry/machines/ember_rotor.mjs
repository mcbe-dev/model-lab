import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, drop, hold, bounce, recoil, puffs, embers, hit, death} from '../curves.mjs'

const {min} = Math

export function model(creature) {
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

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'flare', length: 2.4, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 5 * wave(u, .1), 2 * wave(u, .35))
  p.turn('rotor', 0, 1080 * u)
  puffs(p, embers, u, {cycles: 2, strength: 1, travel: [0, -11, 1]})
 },
 fly(p, u) {
  p.move('heart', 0, .7 * wave(u, 0, 2))
  p.turn('heart', -14, 0, 3 * wave(u))
  p.turn('rotor', 0, 720 * u)
  for (const s of sides) p.turn('engine_' + side(s), 12)
  puffs(p, embers, u, {cycles: 2, strength: 1, travel: [0, -8, 9]})
 },
 flare(p, u) {
  const dip = hold(u, 0, .18, .26, .4), burn = hold(u, .28, .42, .72, 1)
  p.move('heart', .4 * burn * wave(u, 0, 16), -3 * dip + 7 * burn)
  p.turn('heart', 0, 360 * smooth((u - .28) / .6))
  p.turn('rotor', 0, 1440 * u)
  for (const s of sides) p.turn('engine_' + side(s), 90 * burn)
  puffs(p, embers, u, {cycles: 4, strength: 1 + 1.1 * burn, travel: [0, -11 - 4 * burn, 0]})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 12 * k, 0, 16 * k)
  p.turn('rotor', 0, 360 * u)
  puffs(p, embers, u, {cycles: 1, strength: 1, travel: [0, -11, 1]})
 },
 death(p, u) {
  const fall = drop(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * bounce(u, .68, .16)
  p.turn('heart', 10 * hold(u, 0, .15, .25, .42), 40 * fall, -56 * tip + 4 * rock)
  p.turn('rotor', 0, 720 * (1 - (1 - min(1, u / .42)) ** 2))
  puffs(p, embers, u, {cycles: 4, strength: 1 - smooth(u / .4), travel: [0, -9 * (1 - fall), 0]})
  p.land(fall)
 }
}
