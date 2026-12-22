import {sides} from '../kit.mjs'
import {wave, smooth, hold, drop, hit, death, plume} from '../moves.mjs'
import {puffs, recoil, bounce, windDown} from './parts.mjs'

export function model(creature) {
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

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true, spins: true}, {key: 'drift', length: 2, loop: true, travel: true, spins: true},
  {key: 'gather', length: 3.2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.4 * wave(u, 0, 2))
  p.turn('heart', 2 * wave(u, .2), 0, 2 * wave(u, .45))
  p.turn('cups', 0, 720 * u)
  plume(p, 'spark', u, {cycles: 4, strength: .9, travel: [0, -7, 0]})
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 3 * wave(u))
  p.turn('cups', 0, 1080 * u)
  plume(p, 'spark', u, {cycles: 2, strength: 1, travel: [0, -7, 8]})
 },
 gather(p, u) {
  const k = hold(u, .08, .3, .7, .92), glow = bounce(u, .5, .12)
  p.move('heart', 0, 3 * k + glow)
  p.turn('heart', 0, 20 * k * wave(u, .1), 2 * glow * wave(u, 0, 10))
  p.turn('cups', 0, 360 * u + 1800 * smooth((u - .05) / .8))
  plume(p, 'spark', u, {cycles: 4, strength: 1 + .8 * k, travel: [0, -7 - 2 * k, 0]})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 14 * k, 0, 10 * k)
  p.turn('cups', 0, 360 * u)
  plume(p, 'spark', u, {cycles: 1, strength: 1, travel: [0, -7, 0]})
 },
 death(p, u) {
  const fall = drop(u / .5), tip = smooth((u - .45) / .2), rock = bounce(u, .72, .12) * wave(u, 0, 4)
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45), 20 * fall, 38 * tip + 3 * rock)
  p.turn('cups', 0, 540 * windDown(u, .5))
  plume(p, 'spark', u, {cycles: 4, strength: 1 - smooth(u / .4), travel: [0, -7 * (1 - fall), 0]})
  return fall
 }
}
