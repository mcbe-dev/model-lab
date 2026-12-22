import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, bump, hit, death, legs} from '../moves.mjs'

export function model(creature) {
 const {bone, box, curve} = creature('bell_reindeer', {
  story: 'A reindeer wears the caravan bells and walks the last mile in front. Its antlers carry the ribbons from every camp it has reached.',
  role: 'Creature', health: 30, collision: {width: 1.2, height: 2.4}, yaw: .7, pitch: .18
 })
 bone('heart', 0, 16, 8, 'root')
 box('deer', 0, 22, 2, 12, 11, 24)
 box('fluff', 0, 23, -10.5, 13, 10, 5)
 box('deer', 0, 28.5, -10, 8, 8, 7, {pitch: 30})
 box('fluff', 0, 25, 14.5, 4, 4, 3)
 box('blanket', 0, 28.3, 3, 14, 2, 12)
 box('webbing', 0, 24, -6.5, 14, 9, 2)
 for (const i of [-4, 0, 4]) box('brass', i, 20, -13.6, 2, 2, 2)

 bone('head', 0, 30, -11)
 box('deer', 0, 34, -15, 8, 8, 9)
 box('deer', 0, 32.5, -21.5, 6, 5, 5)
 box('beak', 0, 33.5, -24.4, 4, 3, 1)
 for (const s of sides) {
  box('eye', s * 4.3, 35, -17.5, 1, 3, 3)
  box('deer', s * 5.6, 37, -12.5, 4, 2, 2, {roll: -s * 20})
 }
 for (const s of sides) {
  bone('antler_' + side(s), s * 2.5, 38, -13, 'head')
  curve('antler', [[s * 2.5, 37.5, -13], [s * 5, 43, -12], [s * 8, 48, -13], [s * 10, 53, -11], [s * 10, 57, -8]], [3, 3, 2, 2])
  curve('antler', [[s * 5, 43, -12], [s * 4.5, 47, -17], [s * 4, 49, -19]], [2, 2])
  curve('antler', [[s * 8, 48, -13], [s * 12, 50, -15]], [2])
  box('tag', s * 9, 51, -10, 0, 3, 5)
 }

 for (const s of sides) for (const [name, at] of [['front', -7], ['rear', 10]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 18, at, 'root')
  box('deer', s * 4, 11, at, 4, 14, 4)
  box('fluff', s * 4, 3.5, at, 4, 3, 4)
  box('beak', s * 4, 1, at - .5, 4, 2, 5)
 }
}

const deerLegs = legs({height: 18, toe: 3, heel: 2, top: 0, half: 2, belly: 16.5})
export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1.1, loop: true},
  {key: 'jingle', length: 2.6, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('head', 2.5 * wave(u, .1), 8 * wave(u), 2 * wave(u, .3))
  const graze = hold(u, .55, .65, .8, .9)
  p.turn('head', -20 * graze * (1 + .15 * wave(u, 0, 20)))
  p.move('head', 0, -2 * graze, -1 * graze)
 },
 walk(p, u) {
  p.move('heart', 0, .6 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 3 * wave(u, .2, 2), -2 * wave(u))
  deerLegs.trot(p, u, 20, 1.4)
 },
 jingle(p, u) {
  const k = hold(u, .06, .2, .7, .88), shake = k * wave(u, 0, 6)
  p.turn('head', 10 * k, 20 * shake, 12 * k * wave(u, .05, 6))
  p.turn('heart', 0, 0, 2 * shake)
  for (const s of sides) p.turn('antler_' + side(s), 0, 0, -s * 3 * k * wave(u, .15, 6))
  deerLegs.plant(p, 'leg_front_right', 10 * hold(u, .12, .2, .26, .34), .8 * bump(u, .23, .06))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('heart', 3 * k)
  p.turn('head', 10 * k, 10 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .5), rear = ramp(u, .14, .54), rest = ramp(u, .5, .88)
  deerLegs.fold(p, 82 * front, 82 * rear)
  p.turn('head', 8 * hold(u, 0, .14, .22, .45) - 4 * rest, 12 * rest, 6 * rest)
  p.move('head', 0, -2 * rest, -2 * rest)
  return rest
 }
}
