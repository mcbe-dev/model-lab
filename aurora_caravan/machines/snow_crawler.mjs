import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {smooth, hold, hit, death, plume, quiet} from '../moves.mjs'
import {puffs, recoil, bounce} from './parts.mjs'

export function model(creature) {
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

const wheels = sides.flatMap(s => [0, 1, 2].map(i => 'wheel_' + i + '_' + side(s)))
export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'crawl', length: 1.2, loop: true, travel: true, spins: true},
  {key: 'plow', length: 3.2, gesture: true}, hit(), death(2.2)
 ],
 wheels(p, angle) {
  for (const name of wheels) p.turn(name, angle)
 },
 idle(p, u) {
  plume(p, 'steam', u, {cycles: 2, strength: .9, travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 },
 crawl(p, u) {
  motion.wheels(p, -720 * u)
  p.turn('plough', 4)
  plume(p, 'steam', u, {cycles: 1, strength: 1.1, travel: [0, 10, 10]})
  plume(p, 'spray', u, {cycles: 3, strength: .8, travel: [0, 5, -6]})
  return 1
 },
 plow(p, u) {
  const lower = hold(u, .06, .22, .66, .8), push = hold(u, .25, .4, .6, .75), dump = hold(u, .7, .8, .86, .96)
  p.move('plough', 0, -1.5 * lower + 2.5 * dump)
  p.turn('plough', -3 * lower + 10 * dump)
  p.move('heart', 0, 0, -3 * push)
  motion.wheels(p, -69 * push)
  plume(p, 'steam', u, {cycles: 3, strength: 1 + .6 * push, travel: [1, 14, 4]})
  plume(p, 'spray', u, {cycles: 5, strength: 1.2 * push, travel: [0, 7, -5], spread: .31})
  return 1
 },
 hit(p, u) {
  const k = recoil(u)
  p.move('heart', 0, 0, 1.5 * k)
  p.turn('heart', 0, 0, 3 * k)
  p.turn('plough', 6 * k)
  motion.wheels(p, 30 * k)
  plume(p, 'steam', u, {cycles: 1, strength: 1, travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 },
 death(p, u) {
  const slump = smooth((u - .1) / .35), rest = bounce(u, .5, .08)
  p.move('plough', 0, -1.8 * slump)
  p.turn('heart', -5 * slump + rest, 0, 7 * slump)
  motion.wheels(p, -30 * smooth(u / .4))
  plume(p, 'steam', u, {cycles: 2, strength: 1 - smooth(u / .5), travel: [1, 12, 3]})
  quiet(p, 'spray')
  return 1
 }
}
