import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, hit, death, legs, carry} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('whistle_marmot', {
  story: 'A hoary marmot stands guard on the rocks by the trail. One whistle means snow is coming, and two mean somebody opened the cocoa.',
  role: 'Creature', health: 14, collision: {width: .8, height: 1}, yaw: .72, pitch: .22
 })
 bone('heart', 0, 6, 3, 'root')
 box('marmot', 0, 10, 2.5, 11, 9, 15)
 box('fluff', 0, 9.5, -5.5, 9, 7, 2)
 box('scarf', 0, 13, -4.5, 11, 3, 4)
 box('brass', 0, 10.5, -6.9, 1, 2, 1)

 bone('head', 0, 12, -5)
 box('fluff', 0, 15, -8.5, 9, 7, 7)
 box('tooth', 0, 13, -13, 5, 3, 2)
 box('beak', 0, 14.1, -14.4, 2, 1, 1)
 box('beak', 0, 17.6, -12.1, 7, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.6, 15.5, -12.3, 3, 2, 1)
  box('marmot', s * 3.6, 18.8, -7, 2, 2, 1)
 }
 bone('tail', 0, 11, 10)
 box('shag', 0, 10.5, 12.5, 4, 3, 5, {pitch: 15})

 for (const s of sides) for (const [name, at] of [['front', -3], ['rear', 7.5]]) {
  bone('leg_' + name + '_' + side(s), s * 3.6, 6, at, 'root')
  box('marmot', s * 3.6, 3.5, at, 3, 5, 3)
  box('beak', s * 3.6, .5, at - .5, 4, 1, 4)
 }
}

const marmotLegs = legs({height: 6, toe: 2.5, heel: 1.5, top: 0, half: 1.5, belly: 5.5})
const marmotHip = [0, 5, 8]
export const motion = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'whistle', length: 3.4, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u))
  p.turn('head', 2 * wave(u, .1, 2), 12 * wave(u), 3 * wave(u, .3))
  p.turn('head', 5 * hold(u, .4, .44, .52, .56) * (1 + wave(u, 0, 18)) / 2)
  p.turn('tail', 4 * wave(u, .2), 6 * wave(u, .4))
 },
 walk(p, u) {
  p.move('heart', 0, .4 + .3 * wave(u, .1, 2))
  p.turn('heart', 0, 4 * wave(u), 2 * wave(u, .2))
  p.turn('head', 2 * wave(u, .2, 2), -3 * wave(u))
  marmotLegs.trot(p, u, 24, 1)
  p.turn('tail', 6 * wave(u, .2, 2))
 },
 whistle(p, u) {
  const up = hold(u, .06, .24, .78, .92), call = hold(u, .36, .4, .44, .48) + hold(u, .54, .58, .62, .66)
  const pitch = 62 * up
  carry(p, 'heart', [0, 6, 3], marmotHip, pitch)
  for (const s of sides) {
   carry(p, 'leg_front_' + side(s), [s * 3.6, 6, -3], marmotHip, pitch)
   p.turn('leg_front_' + side(s), -48 * up, 0, s * 6 * up)
   marmotLegs.plant(p, 'leg_rear_' + side(s), -8 * up)
  }
  p.turn('head', -44 * up + 10 * call, 16 * hold(u, .7, .74, .8, .84))
  p.move('head', 0, .6 * call)
  p.turn('tail', -40 * up + 16 * call)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 4 * k)
  p.turn('head', 10 * k, 12 * k)
  p.turn('tail', 18 * k)
 },
 death(p, u) {
  const front = ramp(u, .1, .46), rear = ramp(u, .12, .5), rest = ramp(u, .42, .86)
  marmotLegs.fold(p, 80 * front, 80 * rear)
  p.turn('head', 6 * hold(u, 0, .12, .2, .4) - 12 * rest, 14 * rest, 8 * rest)
  p.turn('tail', 0, -24 * rest)
  return rest
 }
}
