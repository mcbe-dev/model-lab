import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, drop, hit, death, legs} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('sledge_strider', {
  story: 'A brass walker on four skis hauls the heavy crates across the crevasse field. The aurora light on its chimney shows how much steam is left.',
  role: 'Creature', health: 30, collision: {width: 1.2, height: 1.9}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 14, 0, 'root')
 box('shell', 0, 19, 0, 12, 10, 14)
 box('brass', 0, 24.5, 0, 10, 1, 12)
 box('screen', 0, 19.5, -7.6, 10, 8, 2)
 box('iron', 0, 13.5, 0, 10, 1, 12)
 box('crate', 2.5, 28, 2, 6, 6, 6)
 box('snow', 2.5, 31.5, 2, 7, 1, 7)
 bone('stack', -3.5, 25, 3)
 box('iron', -3.5, 28, 3, 3, 6, 3)
 box('brass', -3.5, 31.5, 3, 4, 1, 4)
 box('aurora', -3.5, 33, 3, 2, 2, 2)
 for (const s of sides) for (const [name, at] of [['front', -7], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 7, 16, at, 'root')
  box('brass', s * 7, 16, at, 3, 3, 3)
  box('iron', s * 7.5, 12, at, 2, 6, 2)
  box('brass', s * 7.5, 8, at, 3, 3, 3)
  box('iron', s * 7.5, 4.5, at, 2, 5, 2)
  box('plank', s * 7.5, 1, at - 1, 3, 2, 6)
 }
}

const striderLegs = legs({height: 16, toe: 4, heel: 2, top: 1.5, half: 1.5, belly: 13})
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'scan', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .4 * wave(u))
  p.turn('heart', 0, 3 * wave(u, .2), .8 * wave(u, .1))
  p.move('stack', 0, .6 * breath(2 * u))
  p.turn('stack', 0, 0, 3 * wave(u, .3))
 },
 walk(p, u) {
  p.move('heart', 0, .3 * wave(u, .1, 2))
  p.turn('heart', 0, 2 * wave(u), 1 * wave(u, .2))
  striderLegs.trot(p, u, 16, 2.4)
  p.turn('stack', 3 * wave(u, .2, 2), 0, 3 * wave(u, .3))
 },
 scan(p, u) {
  const k = hold(u, .06, .2, .8, .94), sweep = k * wave(u, 0, 1.5)
  p.move('heart', 0, -1 * k)
  p.turn('heart', 3 * k, 30 * sweep)
  p.move('stack', 0, 3 * k)
  p.turn('stack', 0, -20 * sweep)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, -.8 * k, 1.2 * k)
  p.turn('heart', 6 * k, 0, 4 * k)
  p.turn('stack', -10 * k, 0, 8 * k)
 },
 death(p, u) {
  const sag = drop((u - .12) / .4), splay = ramp(u, .1, .52), settle = ramp(u, .5, .82)
  for (const name of ['front', 'rear']) for (const s of sides) {
   p.turn('leg_' + name + '_' + side(s), (name === 'front' ? 1 : -1) * 12 * splay, 0, s * 76 * splay)
   p.move('leg_' + name + '_' + side(s), s * 2 * splay, -12.5 * sag)
  }
  p.turn('heart', -6 * hold(u, .3, .45, .5, .7), 0, 4 * settle)
  p.turn('stack', 14 * settle, 0, 20 * settle)
  p.move('stack', 0, -1.5 * settle)
  p.move('heart', 0, -13 * sag)
  return sag
 }
}
