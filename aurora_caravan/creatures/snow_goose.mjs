import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, ramp, hold, hit, death, birdStep, birdRest} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('snow_goose', {
  story: 'A snow goose takes the roll call at every camp and honks at whoever is late. It wears the caravan scarf as a badge of office.',
  role: 'Creature', health: 14, collision: {width: .7, height: 1.6}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 6, 1, 'root')
 box('plume', 0, 9, 2, 8, 8, 14)
 box('down', 0, 5.5, 2.5, 6, 1, 10)
 bone('tail', 0, 11, 8.5)
 box('plume', 0, 11, 10, 6, 3, 3, {pitch: 20})
 bone('neck', 0, 12, -4)
 box('plume', 0, 16, -5, 4, 8, 4)
 box('scarf', 0, 14, -5, 5, 3, 5)
 bone('head', 0, 19.5, -5, 'neck')
 box('plume', 0, 21.5, -6.5, 5, 5, 6)
 box('blush', 0, 20.5, -11, 2, 2, 3)
 box('beak', 0, 19.9, -10.6, 3, 1, 2)
 for (const s of sides) box('eye', s * 2.6, 22, -8, 1, 2, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 4, 12, -2)
  box('feather', s * 4.4, 9.5, 2.5, 1, 5, 10)
  box('down_black', s * 4.4, 10, 8.5, 1, 3, 3)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 5, 2, 'root')
  box('blush', s * 2, 3, 2, 1, 4, 1)
  box('blush', s * 2, .5, .5, 3, 1, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'honk', length: 2.4, gesture: true}, hit(), death(2)
 ],
 wings(p, roll, flap = 0, u = 0, cycles = 1) {
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (roll + flap * wave(u, 0, cycles)))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  const preen = hold(u, .55, .62, .72, .78)
  p.turn('neck', 3 * wave(u, .1), 8 * wave(u) + 40 * preen, 0)
  p.turn('head', 2 * wave(u, .2, 2) - 20 * preen, 6 * wave(u, .3) + 50 * preen)
  p.turn('tail', 4 * wave(u, .2, 2), 0, 10 * hold(u, .3, .33, .36, .4) * wave(u, 0, 20))
  motion.wings(p, 0)
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .3 * lift(u, .25, 2))
  p.turn('heart', 0, 6 * wave(u), 4 * wave(u, .25))
  p.turn('neck', 4 * wave(u, .1, 2), -5 * wave(u))
  p.turn('head', -3 * wave(u, .1, 2))
  birdStep(p, u, 2.4, 1.6)
  motion.wings(p, 2)
  p.turn('tail', 0, 8 * wave(u, .2))
 },
 honk(p, u) {
  const k = hold(u, .06, .2, .7, .86), call = hold(u, .22, .26, .3, .34) + hold(u, .4, .44, .48, .52)
  p.turn('heart', -6 * k)
  p.turn('neck', -42 * k)
  p.move('neck', 0, -1 * k, -1 * k)
  p.turn('head', 36 * k + 10 * call)
  motion.wings(p, 30 * k, 8 * k, u, 6)
  p.turn('tail', 10 * k, 0, 6 * k * wave(u, 0, 6))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 6 * k)
  p.turn('neck', 14 * k, 12 * k)
  p.turn('head', -10 * k)
  motion.wings(p, 24 * k)
 },
 death(p, u) {
  const sit = birdRest(p, u, 7), rest = ramp(u, .45, .85)
  motion.wings(p, 28 * hold(u, .04, .16, .26, .5) + 6 * rest)
  p.turn('neck', -40 * rest, 30 * rest)
  p.turn('head', -30 * rest, 10 * rest)
  p.turn('tail', 8 * sit)
  return 1
 }
}
