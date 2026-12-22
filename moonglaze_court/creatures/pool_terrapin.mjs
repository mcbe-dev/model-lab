import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {trot} from './gaits.mjs'

export const id = 'pool_terrapin'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A terrapin wearing an upturned rice bowl for a shell. It suns itself on the pool rim and keeps a lotus growing from the foot of the bowl.',
  role: 'Creature', health: 20, collision: {width: 1, height: .9}, yaw: .74, pitch: .3
 })
 bone('heart', 0, 6, 1, null)
 box('ivory', 0, 4, 1, 12, 3, 16)
 box('marble', 0, 6, 1, 18, 2, 20)
 box('stamp', 0, 9, 1, 16, 5, 18)
 box('glaze', 0, 12.5, 1, 12, 2, 14)
 box('marble', 0, 14, 1, 8, 1, 8)
 box('cuff', 0, 15, 1, 6, 2, 6)
 lotus(0, 16, 1)

 bone('head', 0, 6, -8)
 box('marble', 0, 6, -10.5, 4, 4, 5)
 box('marble', 0, 7.5, -14, 6, 5, 6)
 box('glaze', 0, 10.3, -14, 5, 1, 5)
 box('maw', 0, 6, -17.1, 4, 1, 1)
 for (const s of sides) box('eye', s * 2.6, 8.5, -16.2, 3, 3, 2)

 bone('tail', 0, 5, 10)
 box('marble', 0, 4.5, 12, 3, 2, 4, {pitch: -10})

 for (const s of sides) for (const [name, z] of [['front', -6], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 6, 5, z)
  box('marble', s * 7, 2.5, z, 4, 5, 4)
  box('glaze', s * 7.2, 4, z, 5, 1, 5)
  box('ivory', s * 7.5, 1, z - 1, 4, 2, 5)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.6, loop: true},
  {key: 'tuck', length: 3, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.move('heart', 0, .15 * wave(u))
  p.turn('head', 3 * wave(u, .1), 10 * wave(u, .2) * hold(u, .2, .35, .7, .85))
  p.move('head', 0, 0, -.5 * breath(u))
  p.turn('tail', 0, 8 * wave(u, 0, 2))
 },
 walk(p, u) {
  p.move('heart', 0, .3 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', 0, -6 * wave(u))
  p.move('head', 0, 0, -.6 * breath(2 * u))
  trot(p, u, 22, 1)
  p.turn('tail', 0, 10 * wave(u, .2))
 },
 tuck(p, u) {
  const k = hold(u, .05, .2, .7, .9), peek = hold(u, .4, .5, .55, .65)
  p.move('heart', 0, -1.2 * k)
  p.move('head', 0, -.5 * k, 4 * k - 1.5 * peek)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   p.move('leg_' + name + '_' + side(s), -s * 1.4 * k, 1.2 * k, e * 1.4 * k)
  }
  p.move('tail', 0, 0, -2 * k)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('head', 0, 0, 2.4 * k)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('tail', 0, 12 * k)
 },
 death(p, u) {
  const k = smooth(u / .5), rest = smooth((u - .4) / .4)
  p.move('heart', 0, -2.5 * k)
  p.move('head', 0, -.5 * rest, 1.5 * k)
  p.turn('head', -10 * rest, 16 * rest)
  for (const s of sides) for (const [name, e] of [['front', 1], ['rear', -1]]) {
   p.move('leg_' + name + '_' + side(s), s * 1.5 * k)
   p.turn('leg_' + name + '_' + side(s), e * 20 * rest, 0, s * 75 * k)
  }
  p.turn('tail', 0, 14 * rest)
 }
}
