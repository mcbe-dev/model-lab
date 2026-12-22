import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, ramp, hold, hit, death} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('kettle_walrus', {
  story: 'A walrus in a knitted hat carries the camp kettle on its back. Tea is ready whenever it stops, and it stops often.',
  role: 'Creature', health: 36, collision: {width: 1.6, height: 1.6}, yaw: .62, pitch: .24
 })
 bone('heart', 0, 5, 4, 'root')
 box('walrus', 0, 10, -1, 22, 18, 18)
 box('walrus', 0, 8, 11, 18, 14, 8)
 box('walhide', 0, 1.5, 2, 18, 3, 24)
 box('blanket', 0, 19.5, 3, 14, 2, 12)
 for (const s of sides) {
  box('webbing', s * 11.2, 13, 3, 1, 12, 3)
  box('buckle', s * 11.7, 12, 3, 1, 3, 3)
 }
 bone('kettle', 0, 20.5, 4)
 box('brass', 0, 23.5, 4, 8, 6, 8)
 box('iron', 0, 21, 4, 9, 1, 9)
 box('brass', 5.5, 24.5, 2, 4, 2, 2, {roll: -30})
 for (const z of [.5, 7.5]) box('iron', 0, 28.5, z, 1, 3, 1)
 box('iron', 0, 30.5, 4, 1, 1, 8)
 bone('lid', 0, 26.5, 4, 'kettle')
 box('brass', 0, 27, 4, 6, 1, 6)
 box('iron', 0, 28, 4, 2, 1, 2)

 bone('rump', 0, 6, 14)
 box('walrus', 0, 5.5, 18, 13, 9, 7)
 bone('fluke', 0, 3, 21, 'rump')
 for (const s of sides) box('walhide', s * 4, 2.5, 25, 6, 2, 8, {yaw: s * 24})

 bone('head', 0, 17, -9)
 box('walrus', 0, 20, -13, 16, 12, 10)
 box('walrus', 0, 16.5, -19.5, 12, 7, 4)
 box('beak', 0, 19.6, -21.8, 4, 1, 1)
 for (const s of sides) {
  box('eye', s * 5.2, 22.5, -18.3, 3, 3, 1)
  box('tooth', s * 5, 16, -21.6, 3, 2, 0)
 }
 box('scarf', 0, 26.5, -12.5, 14, 3, 9)
 bone('pompom', 0, 28, -12.5, 'head')
 box('fur:1', 0, 29.5, -12.5, 4, 3, 4)
 for (const s of sides) {
  bone('tusk_' + side(s), s * 3.5, 14, -19.5, 'head')
  box('antler', s * 3.5, 9.5, -20, 2, 9, 2, {pitch: -8})
 }
 for (const s of sides) {
  bone('flipper_' + side(s), s * 11, 4, -6)
  box('walhide', s * 14.5, 2.5, -8, 10, 3, 8, {yaw: s * 22, roll: -s * 8})
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'scoot', length: 1.4, loop: true, travel: true},
  {key: 'brew', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 hat(p, u, amount, cycles = 1) {
  p.turn('pompom', amount * wave(u, .2, cycles), 0, amount * .6 * wave(u, .35, cycles))
 },
 idle(p, u) {
  p.move('head', 0, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 7 * wave(u), 2 * wave(u, .2))
  p.turn('heart', .8 * wave(u, .05))
  p.turn('rump', 0, 3 * wave(u, .2))
  p.turn('fluke', -6 * breath(2 * u), 4 * wave(u, .3))
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 3 * breath(u))
  p.turn('kettle', 0, 0, 1.5 * wave(u, .15))
  motion.hat(p, u, 6, 2)
 },
 scoot(p, u) {
  const push = breath(u)
  p.turn('heart', 6 * push)
  p.move('heart', 0, 1.4 * push, -2.4 * wave(u, .1))
  p.turn('head', -5 * push)
  p.turn('rump', -7 * push)
  p.turn('fluke', -12 * breath(u + .15))
  for (const s of sides) p.turn('flipper_' + side(s), 0, -s * 20 * wave(u, .1), s * 10 * lift(u, .85) - s * 6 * push)
  p.turn('kettle', -4 * push + 3 * wave(u, .25), 0, 2 * wave(u, .3))
  p.move('lid', 0, .5 * lift(u, .3, 2))
  motion.hat(p, u, 14)
 },
 brew(p, u) {
  const k = hold(u, .04, .18, .82, .96), boil = hold(u, .3, .4, .66, .76)
  p.turn('heart', 5 * k)
  p.move('heart', 0, .8 * k)
  p.turn('head', 8 * k, -12 * hold(u, .22, .32, .5, .6), -4 * hold(u, .22, .32, .5, .6))
  p.move('head', 0, .6 * k, -1 * k)
  p.move('lid', 0, boil * (1 + lift(u, 0, 12)), 0)
  p.turn('lid', 6 * boil * wave(u, .1, 12), 0, 5 * boil * wave(u, .3, 12))
  p.turn('kettle', 0, 0, 1.5 * boil * wave(u, 0, 12))
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * k * (18 * breath(3 * u)))
  p.turn('fluke', -14 * k * breath(4 * u))
  motion.hat(p, u, 10 * k, 3)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('head', 0, .4 * k, .4 * k)
  p.turn('head', 5 * k, 8 * k)
  p.turn('fluke', -16 * k)
  for (const s of sides) p.turn('flipper_' + side(s), 0, 0, s * 14 * k)
  p.move('lid', 0, 1.5 * k)
  p.turn('kettle', -4 * k)
  motion.hat(p, u, 16 * k)
 },
 death(p, u) {
  const slump = ramp(u, .1, .5), settle = ramp(u, .5, .86)
  p.turn('heart', 4 * hold(u, 0, .1, .16, .3) - 3 * slump)
  p.move('heart', 0, -1.2 * slump)
  p.move('head', 0, -3.6 * slump, -2.4 * slump)
  p.turn('head', 6 * slump, 14 * settle, 8 * settle)
  for (const s of sides) p.turn('flipper_' + side(s), 0, -s * 14 * slump, s * 8 * slump)
  p.turn('fluke', -6 * settle)
  p.turn('kettle', 0, 0, -8 * settle)
  p.move('lid', 0, 0, 0)
  p.turn('lid', 0, 0, 10 * settle)
  motion.hat(p, u, 10 * (1 - settle), 3)
  p.turn('pompom', 0, 0, 30 * settle)
  return slump
 }
}
