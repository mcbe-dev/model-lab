import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, drop, hit, death, plume, quiet} from '../moves.mjs'
import {puffs, recoil, bounce, windDown} from './parts.mjs'

export function model(creature) {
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

const wheels = ['front', 'rear'].flatMap(n => sides.map(s => 'wheel_' + n + '_' + side(s)))
export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true, spins: true}, {key: 'roll', length: .8, loop: true, travel: true, spins: true},
  {key: 'blow', length: 3, gesture: true}, hit(), death(2)
 ],
 wheels(p, angle) {
  for (const name of wheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('auger', -360 * u)
  p.turn('heart', 0, 0, .6 * wave(u, 0, 2))
  plume(p, 'steam', u, {cycles: 2, strength: .9, travel: [1, 12, 4]})
  quiet(p, 'spray')
  return 1
 },
 roll(p, u) {
  motion.wheels(p, -360 * u)
  p.turn('auger', -720 * u)
  p.turn('heart', .6 * wave(u, 0, 4))
  plume(p, 'steam', u, {cycles: 1, strength: 1.1, travel: [0, 10, 12]})
  plume(p, 'spray', u, {cycles: 2, strength: .7, travel: [9, 9, 2]})
  return 1
 },
 blow(p, u) {
  const k = hold(u, .08, .25, .75, .92), buzz = k * wave(u, 0, 24)
  p.turn('auger', -360 * u - 1080 * smooth((u - .08) / .84))
  p.move('heart', .2 * buzz, 0, -1.5 * k)
  p.turn('heart', -1.5 * k, 0, .6 * buzz)
  motion.wheels(p, -19 * k)
  plume(p, 'steam', u, {cycles: 3, strength: 1 + .5 * k, travel: [1, 14, 4]})
  plume(p, 'spray', u, {cycles: 6, strength: 1.3 * k, travel: [12, 14, 2]})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  p.turn('auger', -90 * u)
  motion.wheels(p, 25 * k)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [1, 12, 4]})
  quiet(p, 'spray')
  return 1
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), fall = drop((u - .2) / .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * fall - 4 * bounce(u, .6, .07))
  p.turn('auger', -360 * windDown(u, .5))
  motion.wheels(p, -40 * smooth(u / .6))
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [1, 12, 4]})
  quiet(p, 'spray')
  return 1
 }
}
