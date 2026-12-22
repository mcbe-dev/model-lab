import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {smooth, drop, hold, bounce, recoil, puffs, embers, hit, death} from '../curves.mjs'
import {chimney, exhaust} from './parts.mjs'

const {min} = Math

export function model(creature) {
 const {bone, box, drum} = creature('auger_buggy', {
  story: 'A boiler on four wheels with a drill on its nose. It bores ore out of the quarry wall and hauls the rubble home in its own exhaust.',
  role: 'Creature', health: 34, collision: {width: 1.1, height: 1.4}, yaw: .74, pitch: .22
 })
 bone('heart', 0, 7, 2, null)
 box('iron', 0, 7, 2, 12, 4, 20)
 box('red', 0, 14, 4, 11, 10, 13)
 box('window', 0, 15, -3, 11, 9, 2)
 box('guard', 0, 19.5, 4, 12, 2, 14)
 box('grate', 0, 14, 11, 9, 7, 1)
 box('slate', 0, 8, -9, 6, 6, 3)
 for (const s of sides) box('plate', s * 6, 14, 4, 1, 7, 9)
 chimney(bone, box, -3, 22, 7)
 bone('drill', 0, 8, -10.5)
 box('steel', 0, 8, -11.5, 8, 8, 2)
 box('ivory', 0, 8, -13.5, 6, 6, 2)
 box('steel', 0, 8, -15.5, 4, 4, 2)
 box('ivory', 0, 8, -17, 2, 2, 1)
 for (let i = 0; i < 3; i++) {
  bone('ember_' + i, 0, 8, -18)
  box('lava', 0, 8, -18, 3 - i, 3 - i, 3 - i)
 }
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 9]]) {
  bone('wheel_' + name + '_' + side(s), s * 7.5, 4.5, z)
  box('slate', s * 7.5, 4.5, z, 3, 9, 3)
  box('slate', s * 7.5, 4.5, z, 3, 3, 9)
  box('slate', s * 7.5, 4.5, z, 3, 6, 6, {pitch: 45})
  box('steel', s * 9.2, 4.5, z, 1, 3, 3)
 }
}

const wheels = ['front', 'rear'].flatMap(n => sides.map(s => 'wheel_' + n + '_' + side(s)))
export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'bore', length: 3, gesture: true}, hit, death(2)
 ],
 wheels(p, angle) {
  for (const name of wheels) p.turn(name, angle)
 },
 idle(p, u) {
  exhaust(p, u, 2, .9)
  puffs(p, embers, u, {cycles: 1, strength: 0, travel: [0, 0, 0]})
 },
 roll(p, u) {
  motion.wheels(p, -360 * u)
  exhaust(p, u, 1, 1.1, 10, [0, 12])
  puffs(p, embers, u, {cycles: 1, strength: 0, travel: [0, 0, 0]})
 },
 bore(p, u) {
  const spin = smooth(u / .3) * (1 - smooth((u - .82) / .18)), push = hold(u, .25, .38, .72, .86)
  p.turn('drill', 0, 0, 1440 * smooth((u - .05) / .88))
  p.move('heart', 0, 0, -3 * push)
  p.turn('heart', -2 * push)
  motion.wheels(p, -90 * push)
  exhaust(p, u, 3, 1 + .6 * spin, 14 + 6 * spin)
  puffs(p, embers, u, {cycles: 6, strength: 1.2 * push, travel: [3, 6, -5], spread: .37})
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  p.turn('drill', 0, 0, 90 * u)
  motion.wheels(p, 30 * k)
  exhaust(p, u, 1)
  puffs(p, embers, u, {cycles: 1, strength: 0, travel: [0, 0, 0]})
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), fall = drop((u - .2) / .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * fall - 4 * bounce(u, .6, .07))
  p.turn('drill', 0, 0, 360 * (1 - (1 - min(1, u / .5)) ** 2))
  motion.wheels(p, -40 * smooth(u / .6))
  exhaust(p, u, 2, 1 - smooth(u / .5))
  puffs(p, embers, u, {cycles: 1, strength: 0, travel: [0, 0, 0]})
  p.land()
 }
}
