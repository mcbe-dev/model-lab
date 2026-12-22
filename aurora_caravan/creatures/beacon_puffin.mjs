import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, ramp, hold, hit, death, birdStep, birdRest} from '../moves.mjs'

export function model(creature) {
 const {bone, box} = creature('beacon_puffin', {
  story: 'A puffin carries a little aurora lamp on a cord around its neck. It stands at the edge of the ice and bows the caravan across.',
  role: 'Creature', health: 10, collision: {width: .6, height: 1.2}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 7, 1, 'root')
 box('down_black', 0, 11, 1, 7, 9, 8)
 box('white', 0, 10.5, -2.6, 6, 8, 2)
 bone('lantern', 0, 12.5, -3.8)
 box('iron', 0, 12, -4.3, 1, 1, 1)
 box('iron', 0, 11, -4.5, 3, 1, 3)
 box('aurora', 0, 9.5, -4.5, 2, 2, 2)
 box('iron', 0, 8, -4.5, 3, 1, 3)
 bone('tail', 0, 8.5, 5)
 box('down_black', 0, 8.5, 6.5, 4, 1, 3, {pitch: 20})

 bone('head', 0, 15, 0)
 box('down_black', 0, 18, -.5, 7, 6, 7)
 box('white', 0, 17.5, -1, 8, 4, 5)
 box('puffbill', 0, 17, -5.5, 3, 4, 3)
 box('bill', 0, 16.5, -7.4, 2, 3, 1)
 for (const s of sides) box('eye', s * 4.1, 18, -2.5, 1, 2, 2)
 for (const s of sides) {
  bone('wing_' + side(s), s * 3.5, 14, 0)
  box('down_black', s * 3.9, 11, 1.5, 1, 6, 6)
 }
 for (const s of sides) {
  bone('leg_' + side(s), s * 2, 6.5, 1.5, 'root')
  box('bill', s * 2, 4, 1.5, 1, 5, 1)
  box('bill', s * 2, .5, 0, 3, 1, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.8, loop: true}, {key: 'walk', length: .7, loop: true},
  {key: 'bow', length: 2.8, gesture: true}, hit(), death(1.8)
 ],
 wings(p, roll, flap = 0, u = 0, cycles = 1) {
  for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (roll + flap * wave(u, 0, cycles)))
 },
 idle(p, u) {
  p.move('heart', 0, .25 * wave(u, 0, 2))
  p.turn('head', 2 * wave(u, .1, 2), 20 * wave(u), 8 * hold(u, .2, .26, .4, .46))
  p.turn('lantern', 6 * wave(u, .2, 2), 0, 4 * wave(u, .35))
  p.turn('tail', 6 * wave(u, .2, 2))
  motion.wings(p, 2 + 2 * breath(u))
 },
 walk(p, u) {
  p.move('heart', 0, .4 + .3 * lift(u, .25, 2))
  p.turn('heart', 0, 6 * wave(u), 6 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
  birdStep(p, u, 1.6, 1.2)
  motion.wings(p, 10 + 4 * wave(u, .25, 2))
  p.turn('lantern', 10 * wave(u, .3, 2), 0, 8 * wave(u, .35))
  p.turn('tail', 8 * wave(u, .2, 2))
 },
 bow(p, u) {
  const dip = hold(u, .1, .26, .36, .5) + hold(u, .5, .62, .7, .84), flap = hold(u, .26, .32, .44, .52)
  p.turn('heart', -26 * dip)
  p.move('heart', 0, -.6 * dip)
  p.turn('head', 10 * dip)
  p.turn('lantern', 22 * dip)
  motion.wings(p, 30 * flap, 24 * flap, u, 8)
  p.turn('tail', 18 * dip)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, .8 * k)
  p.turn('heart', 8 * k)
  p.turn('head', -8 * k, 14 * k)
  p.turn('lantern', -20 * k)
  motion.wings(p, 30 * k)
 },
 death(p, u) {
  const sit = birdRest(p, u, 5), rest = ramp(u, .45, .85)
  motion.wings(p, 24 * hold(u, .04, .16, .26, .5) + 6 * rest)
  p.turn('heart', 8 * hold(u, 0, .1, .16, .32))
  p.turn('head', -26 * rest, 20 * rest, -10 * rest)
  p.turn('lantern', 14 * sit)
  p.turn('tail', 10 * rest)
  return 1
 }
}
