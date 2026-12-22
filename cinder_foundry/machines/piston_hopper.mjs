import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, hit, death} from '../curves.mjs'
import {chimney, exhaust} from './parts.mjs'

const {sin, PI, max, min} = Math

export function model(creature) {
 const {bone, box, drum} = creature('piston_hopper', {
  story: 'A stove that lost its legs and grew one piston. It gets about by hopping and lets off a puff of smoke whenever it lands well.',
  role: 'Creature', health: 24, collision: {width: 1, height: 1.9}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 21, 0, null)
 box('iron', 0, 21, 0, 13, 11, 12)
 box('grate', 0, 22, -6.5, 11, 8, 2)
 box('stripes', 0, 16.5, -6.6, 12, 2, 1)
 box('guard', 0, 27.5, 0, 14, 2, 13)
 box('vent', 0, 21, 6.5, 10, 8, 1)
 for (const s of sides) {
  box('plate', s * 7, 21, 0, 2, 8, 8)
  box('ivory', s * 8.5, 24, 0, 1, 2, 6)
 }
 box('slate', 0, 15, 0, 9, 1, 9)
 drum('steel', 0, 12, 0, 6, 5, 1)
 box('red', 0, 10, 0, 7, 1, 7)
 chimney(bone, box, 3, 30.5, 2.5)
 bone('foot', 0, 9.5, 0)
 drum('slate', 0, 6, 0, 4, 9, 1)
 box('red', 0, 2.5, 0, 6, 1, 6)
 box('plate', 0, 1, 0, 10, 2, 10)
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'vent', length: 2.6, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  const squat = breath(u)
  p.move('foot', 0, -1 + 1.4 * squat)
  p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
  exhaust(p, u, 2, .8)
  p.land(1, /foot/)
 },
 hop(p, u) {
  const crouch = bounce(u, 0, .16) + bounce(u, 1, .16), push = hold(u, .08, .22, .5, .8)
  const air = sin(PI * min(1, max(0, (u - .12) / .76)))
  p.move('foot', 0, -1 + 1.3 * crouch - 3 * push)
  p.turn('heart', -6 * air + 4 * crouch)
  p.turn('foot', 6 * air)
  exhaust(p, u, 1, 1.1, 10, [0, 10])
  p.land(1, /foot/)
  p.move('heart', 0, 7 * air)
 },
 vent(p, u) {
  const k = hold(u, .06, .2, .7, .9), shake = k * wave(u, 0, 14)
  p.move('foot', 0, -1 + 1.4 * k)
  p.turn('heart', -3 * k, 0, 1.6 * shake)
  exhaust(p, u, 3, 1 + .9 * k, 14 + 10 * k)
  p.land(1, /foot/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.move('foot', 0, 1.3 * k - 1)
  p.turn('heart', 9 * k, 0, 8 * k)
  exhaust(p, u, 1)
  p.land(1, /foot/)
 },
 death(p, u) {
  const sag = smooth(u / .3), tip = drop((u - .3) / .3), rest = bounce(u, .64, .07)
  p.move('foot', 0, 1.2 * sag - 1)
  p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * tip - 3 * rest)
  exhaust(p, u, 2, 1 - smooth(u / .5))
  p.land()
 }
}
