import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, bump, drop, hit, death, legs, carry} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('polar_cub', {
  story: 'A polar bear cub follows the caravan for the cocoa. Somebody gave it orange earmuffs and now it thinks it is in charge.',
  role: 'Juvenile', health: 20, collision: {width: .9, height: 1.3}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 7, 3, 'root')
 box('fluff', 0, 11, 2, 12, 10, 15)
 box('fluff', 0, 10.5, 10, 10, 8, 3)
 box('fluff', 0, 13, 12, 3, 3, 2)
 box('fluff', 0, 16.5, -3.5, 10, 2, 6)
 box('roll:x', 0, 17.5, 4, 10, 4, 4)
 for (const s of sides) box('webbing', s * 3, 17.5, 4, 2, 5, 5)

 bone('head', 0, 14, -5)
 box('fluff', 0, 18, -9.5, 12, 10, 9)
 box('fluff', 0, 15.5, -16, 6, 4, 5)
 box('fluff', 0, 17.8, -15, 4, 1, 3)
 box('beak', 0, 17, -18.8, 3, 2, 1)
 for (const s of sides) {
  box('eye', s * 3.4, 18.8, -14.3, 3, 3, 1)
  box('fluff', s * 5, 23.5, -9, 3, 3, 2)
  box('pouch', s * 6.5, 19, -9.5, 2, 5, 5)
 }
 box('webbing', 0, 23.6, -9.5, 15, 1, 2)

 for (const s of sides) for (const [name, at] of [['front', -2], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 3.6, 7.5, at, 'root')
  box('fluff', s * 3.6, 4, at, 4, 7, 4)
  box('fluff', s * 3.6, 1, at - .5, 5, 2, 5)
  if (name === 'front') for (const i of [-1, 1]) box('beak', s * 3.6 + i * 1.5, .5, at - 3.4, 1, 1, 1)
 }
}

const cubLegs = legs({height: 7.5, toe: 3, heel: 2, top: 0, half: 2, belly: 6})
const cubHip = [0, 4, 9]
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .9, loop: true},
  {key: 'stand', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u))
  p.turn('heart', .8 * wave(u, .1))
  p.turn('head', 2 * wave(u, .1, 2), 12 * wave(u), 5 * wave(u, .3))
  p.turn('head', -6 * hold(u, .6, .66, .72, .8) * (1 + wave(u, 0, 16)) / 2)
 },
 walk(p, u) {
  p.move('heart', 0, .6 + .4 * wave(u, .1, 2))
  p.turn('heart', 0, 3 * wave(u), 2.5 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -4 * wave(u), -3 * wave(u, .2))
  cubLegs.trot(p, u, 22, 1.4)
 },
 stand(p, u) {
  const up = hold(u, .06, .3, .7, .9), sniff = hold(u, .3, .36, .6, .66)
  const pitch = 58 * up
  carry(p, 'heart', [0, 7, 3], cubHip, pitch)
  for (const s of sides) {
   carry(p, 'leg_front_' + side(s), [s * 3.6, 7.5, -2], cubHip, pitch)
   p.turn('leg_front_' + side(s), -40 * up + 10 * sniff * wave(u, s * .25, 4), 0, s * 8 * up)
   cubLegs.plant(p, 'leg_rear_' + side(s), -10 * up)
  }
  p.turn('head', -40 * up + 6 * sniff * wave(u, 0, 10), 14 * sniff * wave(u, .1, 2))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 4 * k)
  p.turn('head', 10 * k, 10 * k)
 },
 death(p, u) {
  const tip = drop((u - .12) / .4), settle = ramp(u, .5, .82)
  p.move('root', 11 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 86 * tip - 5 * bump(u, .6, .07))
  for (const s of sides) {
   p.turn('leg_front_' + side(s), 14 * settle)
   p.turn('leg_rear_' + side(s), -16 * settle)
  }
  p.turn('head', -6 * settle, 6 * settle)
  return 1
 }
}
