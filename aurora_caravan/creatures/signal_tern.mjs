import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, drop, hit, death} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('signal_tern', {
  story: 'An arctic tern flies from one end of the world to the other and carries the caravan’s messages on the way. It never stops to ask for directions.',
  role: 'Creature', health: 10, collision: {width: .7, height: 1}, yaw: .5, pitch: .16, floats: true
 })
 bone('heart', 0, 10, 0, 'root')
 box('plume', 0, 10, 0, 6, 6, 12)
 box('down', 0, 7.5, -1, 5, 1, 9)
 box('scarf', 0, 12, -5, 7, 3, 3)

 bone('head', 0, 12, -5)
 box('plume', 0, 13.5, -8, 5, 5, 5)
 box('beak', 0, 15.5, -7.5, 6, 2, 6)
 box('bill', 0, 13, -12, 2, 2, 4)
 box('bill', 0, 12.5, -14.5, 1, 1, 2)
 for (const s of sides) box('eye', s * 2.6, 13.5, -9, 1, 2, 3)

 for (const s of sides) {
  bone('wing_' + side(s), s * 3, 12, -1)
  box('plume', s * 7, 12, 0, 8, 1, 6)
  bone('tip_' + side(s), s * 11, 12, 0, 'wing_' + side(s))
  box('feather', s * 15.5, 12, .5, 9, 1, 4)
  box('down_black', s * 21, 12, .5, 2, 1, 3)
 }
 bone('tail', 0, 11, 6)
 for (const s of sides) box('plume', s * 1.5, 11, 10, 2, 1, 8, {yaw: s * 14, pivot: [0, 11, 6]})
 bone('streamer', 0, 10, 6, 'tail')
 box('tag', 0, 9, 10, 0, 3, 7)
 for (const s of sides) {
  bone('leg_' + side(s), s * 1.5, 7.5, -1)
  box('bill', s * 1.5, 6, -1, 1, 3, 1)
  box('bill', s * 1.5, 4.5, -2, 2, 1, 3)
 }
 box('brass', -1.5, 6, -1, 2, 2, 2)
}

export const motion = {
 clips: [
  {key: 'idle', length: 1.6, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'dive', length: 2.8, gesture: true}, hit(), death(2)
 ],
 beat(p, u, cycles, amount, raise = 8) {
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (raise + amount * wave(u, 0, cycles)))
   p.turn('tip_' + side(s), 0, 0, s * (4 + amount * .7 * wave(u, .14, cycles)))
  }
 },
 tuck(p, angle) {
  for (const s of sides) p.turn('leg_' + side(s), -angle)
 },
 idle(p, u) {
  p.move('root', 0, 12 + 1.2 * wave(u, .3, 2))
  p.turn('heart', 10 + 2 * wave(u, .1, 2))
  p.turn('head', -8, 10 * wave(u))
  motion.beat(p, u, 4, 30, 10)
  p.turn('tail', 6 * wave(u, .2, 2))
  p.turn('streamer', 0, 10 * wave(u, .3, 2))
  motion.tuck(p, 10)
 },
 fly(p, u) {
  p.move('root', 0, 14 + 1 * wave(u, .3))
  p.turn('heart', -6 + 2 * wave(u, .2))
  p.turn('head', 6)
  motion.beat(p, u, 1, 34, 6)
  p.turn('tail', 4 * wave(u, .2))
  p.turn('streamer', 0, 14 * wave(u, .25, 2))
  motion.tuck(p, 60)
 },
 dive(p, u) {
  const climb = hold(u, .02, .24, .3, .42), plunge = hold(u, .36, .5, .56, .7), pull = hold(u, .58, .7, .8, .96)
  p.move('root', 0, 12 + 8 * climb - 10 * plunge + 2 * pull, 2 * climb - 6 * plunge - 6 * pull)
  p.turn('heart', 10 + 16 * climb - 70 * plunge + 16 * pull)
  p.turn('head', -8 + 14 * plunge)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, -s * 30 * plunge, s * ((10 + 30 * wave(u, 0, 6)) * (1 - plunge) + 60 * plunge))
   p.turn('tip_' + side(s), 0, 0, s * ((4 + 20 * wave(u, .14, 6)) * (1 - plunge) + 20 * plunge))
  }
  p.turn('tail', -10 * plunge)
  p.turn('streamer', 0, 14 * wave(u, .2, 4))
  motion.tuck(p, 10 + 50 * plunge)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('root', 0, 12 - k, 2 * k)
  p.turn('heart', 10 + 14 * k, 0, 10 * k)
  motion.beat(p, u, 2, 30, 10 + 20 * k)
  p.turn('head', -8 - 8 * k)
  p.turn('streamer', 0, 24 * k)
  motion.tuck(p, 10)
 },
 death(p, u) {
  const fall = drop(u / .5), fold = ramp(u, .16, .56), settle = ramp(u, .5, .82)
  p.move('root', 0, 12)
  p.turn('heart', 10 * (1 - fold) - 6 * hold(u, .48, .56, .6, .72), 0, 18 * fold)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, -s * 78 * fold, s * ((10 + 34 * hold(u, .02, .14, .2, .4)) * (1 - fold) - 4 * settle))
   p.turn('tip_' + side(s), 0, -s * 24 * fold, s * 4 * (1 - fold))
  }
  p.turn('head', -8 + 10 * settle, 16 * settle, -8 * settle)
  p.turn('tail', 6 * settle)
  p.turn('streamer', 0, 20 * (1 - settle) * wave(u, 0, 3))
  motion.tuck(p, 10 + 50 * fold)
  return fall
 }
}
