import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, hit, death, legs, carry} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('map_lemming', {
  story: 'A lemming keeps the caravan’s oldest map rolled up on its back. It reads it upside down and still finds every shortcut.',
  role: 'Juvenile', health: 6, collision: {width: .5, height: .6}, yaw: .74, pitch: .26
 })
 bone('heart', 0, 3, 1, 'root')
 box('lemming', 0, 5, 1, 6, 5, 8)
 box('lemming', 0, 4, 5.5, 2, 2, 1)
 box('blanket', 0, 7.9, 1, 5, 1, 5)
 bone('map', 0, 8.4, 1)
 box('chart', 0, 9.9, 1, 3, 3, 7)
 box('hem', 0, 9.9, 1, 4, 4, 1)

 bone('head', 0, 5, -3)
 box('lemming', 0, 6, -5.5, 6, 5, 5)
 box('blush', 0, 5.5, -8.4, 1, 1, 1)
 for (const s of sides) {
  box('eye', s * 1.6, 6.8, -8.2, 1, 2, 1)
  box('blush', s * 2.4, 8.6, -4.5, 2, 1, 1)
 }

 for (const s of sides) for (const [name, at] of [['front', -2], ['rear', 3.5]]) {
  bone('leg_' + name + '_' + side(s), s * 2, 3, at, 'root')
  box('lemming', s * 2, 1.5, at, 2, 3, 2)
 }
}

const lemmingLegs = legs({height: 3, toe: 1, heel: 1, top: 0, half: 1, belly: 2.5})
const lemmingHip = [0, 3, 3.5]
export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'scurry', length: .4, loop: true, travel: true},
  {key: 'read', length: 3.2, gesture: true}, hit(), death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u, 0, 2))
  p.turn('head', 6 * wave(u, 0, 8) * hold(u, .1, .14, .3, .34), 16 * wave(u), 4 * wave(u, .3))
  p.turn('map', 0, 0, 2 * wave(u, .2))
 },
 scurry(p, u) {
  p.move('heart', 0, .3 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 4 * wave(u), 2 * wave(u, .2))
  p.turn('head', 3 * wave(u, .2, 2))
  lemmingLegs.trot(p, u, 30, .8)
  p.turn('map', 4 * wave(u, .25, 2), 0, 3 * wave(u, .3))
 },
 read(p, u) {
  const up = hold(u, .06, .22, .76, .92), tilt = hold(u, .3, .38, .52, .6) - hold(u, .54, .62, .7, .76)
  const pitch = 56 * up
  carry(p, 'heart', [0, 3, 1], lemmingHip, pitch)
  for (const s of sides) {
   carry(p, 'leg_front_' + side(s), [s * 2, 3, -2], lemmingHip, pitch)
   p.turn('leg_front_' + side(s), -44 * up)
   lemmingLegs.plant(p, 'leg_rear_' + side(s), -8 * up)
  }
  p.turn('head', -36 * up, 0, 18 * tilt)
  p.turn('map', -20 * up)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, .8 * k)
  p.turn('head', 10 * k, 14 * k)
  p.turn('map', 12 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  lemmingLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 8 * rest, 14 * rest, 8 * rest)
  p.turn('map', 0, 0, -14 * rest)
  return rest
 }
}
