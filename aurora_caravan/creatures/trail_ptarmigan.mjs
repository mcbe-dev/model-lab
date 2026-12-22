import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, ramp, hold, bump, drop, hit, death} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('trail_ptarmigan', {
  story: 'A ptarmigan in its white winter coat carries the stamps for the caravan mail. It walks everywhere and flies only when somebody laughs at it.',
  role: 'Creature', health: 10, collision: {width: .7, height: 1}, yaw: .66, pitch: .2
 })
 bone('heart', 0, 7, 0, 'root')
 box('plume', 0, 9.5, 1.5, 8, 7, 11)
 box('down', 0, 6.5, 1, 6, 2, 8)
 box('down', 0, 10, -4.4, 6, 5, 2)
 box('pouch', 0, 14, 3, 5, 2, 5)
 box('hem', 0, 15.3, 3, 6, 1, 6)
 box('buckle', 0, 14, .2, 2, 2, 1)
 bone('tail', 0, 11, 6.5)
 box('down_black', 0, 11.6, 9, 6, 1, 5, {pitch: 12})
 box('plume', 0, 12.4, 8.4, 4, 1, 4, {pitch: 12})

 bone('head', 0, 12, -4)
 box('plume', 0, 14.5, -6.5, 5, 5, 5)
 box('plume', 0, 12.5, -5, 4, 2, 3)
 box('beak', 0, 14, -9.6, 1, 1, 2)
 for (const s of sides) {
  box('eye', s * 2.6, 15, -7, 1, 2, 2)
  box('blush', s * 2.6, 16.4, -7, 1, 1, 2)
 }
 for (const s of sides) {
  bone('wing_' + side(s), s * 4, 11.5, -1)
  box('feather', s * 4.4, 9.5, 2, 1, 5, 8)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 6.5, 1.5, 'root')
  box('fluff', s * 2, 4, 1.5, 2, 5, 2)
  box('fluff', s * 2, 1, .5, 3, 2, 4)
  for (const i of [-1, 1]) box('beak', s * 2 + i, .5, -2, 1, 1, 1)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: .8, loop: true},
  {key: 'flutter', length: 2.4, gesture: true}, hit(), death(1.8)
 ],
 step(p, u, stride, rise) {
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.move('leg_' + side(s), 0, rise * up, -stride * wave(u, delay + .25))
   p.turn('leg_' + side(s), 10 * up)
  }
 },
 wings(p, roll, flap = 0, u = 0, cycles = 1) {
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (roll + flap * wave(u, 0, cycles)))
 },
 idle(p, u) {
  p.move('heart', 0, .3 * wave(u, 0, 2))
  const peck = hold(u, .5, .55, .58, .64)
  p.turn('heart', -10 * peck)
  p.turn('head', -26 * peck + 2 * wave(u, .1, 2), 18 * wave(u), 6 * hold(u, .1, .16, .3, .36))
  p.turn('tail', 5 * wave(u, .2, 2) + 14 * hold(u, .82, .85, .88, .92))
  motion.wings(p, 0)
 },
 walk(p, u) {
  const thrust = (u * 2) % 1
  p.move('heart', 0, .5 + .4 * lift(u, .25, 2))
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  p.move('head', 0, 0, thrust < .3 ? -1.6 * smooth(thrust / .3) : -1.6 * (1 - smooth((thrust - .3) / .7)))
  p.turn('head', 3 * wave(u, .1, 2))
  motion.step(p, u, 2.4, 1.6)
  p.turn('tail', 6 * wave(u, .2, 2))
  motion.wings(p, 3)
 },
 flutter(p, u) {
  const k = hold(u, .1, .22, .62, .78), crouch = hold(u, 0, .08, .12, .2) + hold(u, .72, .8, .86, .96)
  p.move('root', 0, 6 * bump(u, .42, .22) * k)
  p.move('heart', 0, -.8 * crouch)
  p.turn('heart', 6 * k)
  p.turn('head', -8 * k)
  motion.wings(p, 60 * k, 26 * k, u, 6)
  p.turn('tail', -10 * k)
  for (const s of sides) p.turn('leg_' + side(s), -20 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, k)
  p.turn('heart', 6 * k)
  p.turn('head', -8 * k, 12 * k)
  motion.wings(p, 24 * k)
  p.turn('tail', 18 * k)
 },
 death(p, u) {
  const tip = drop((u - .12) / .4), settle = ramp(u, .5, .82)
  p.move('root', 9 * tip)
  p.turn('root', 0, 0, -6 * hold(u, 0, .08, .1, .2) + 84 * tip - 5 * bump(u, .6, .07))
  motion.wings(p, 30 * hold(u, .04, .2, .3, .55))
  for (const s of sides) p.turn('leg_' + side(s), -24 * settle)
  p.turn('head', -8 * settle, 0, -6 * settle)
  p.turn('tail', 10 * settle)
  return 1
 }
}
