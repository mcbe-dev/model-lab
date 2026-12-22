import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, hit, death, pairs, trot} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

export function model(creature) {
 const {bone, box} = creature('coke_ram', {
  story: 'A ram with a fleece of coke and horns of coiled steam pipe. It guards the fuel heap and butts the barrow of anyone who takes more than their share.',
  role: 'Creature', health: 32, collision: {width: 1, height: 1.4}, yaw: .62, pitch: .2
 })
 bone('heart', 0, 14, 2, null)
 box('coal', 0, 15, 2, 12, 10, 17)
 box('coal', 0, 20.5, 3, 10, 1, 13)
 box('iron', 0, 10.5, 2, 9, 1, 13)
 bone('tail', 0, 17, 10.5)
 box('coal', 0, 16, 11, 3, 3, 2)
 bone('head', 0, 14, -7)
 box('slate', 0, 16.5, -10, 6, 7, 7)
 box('muzzle', 0, 14, -14.5, 5, 4, 2)
 box('coal', 0, 20.5, -8.5, 6, 2, 6)
 for (const s of sides) box('eye', s * 1.8, 18, -13.7, 2, 1, 1)
 for (const s of sides) {
  bone('horn_' + side(s), s * 3, 19, -8, 'head')
  box('copper', s * 4.5, 20, -8, 3, 3, 5)
  box('copper', s * 6, 19, -4.5, 3, 5, 3)
  box('copper', s * 6, 15.5, -6.5, 3, 3, 5)
  box('steel', s * 6, 15.5, -9.5, 4, 4, 1)
 }
 for (const s of sides) for (const [name, z] of [['front', -3], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 4, 11, z)
  box('slate', s * 4, 6, z, 3, 10, 3)
  box('iron', s * 4, 1, z, 4, 2, 4)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .9, loop: true},
  {key: 'butt', length: 2.4, gesture: true}, hit, death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, -.3 * breath(u))
  for (const {bone} of pairs) p.move(bone, 0, .3 * breath(u))
  p.turn('head', 4 * hold(u, .1, .18, .3, .38) * (1 + wave(u, 0, 6)) / 2 - 3 * breath(u), 8 * hold(u, .5, .6, .78, .88))
  p.turn('tail', 0, 20 * hold(u, .4, .44, .52, .56) * wave(u, 0, 10))
 },
 walk(p, u) {
  trot(p, u, 20, 1.4)
  p.turn('heart', 1.5 * wave(u, .2, 2), 0, 2 * wave(u))
  p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
  p.turn('tail', 0, 12 * wave(u, .2, 2))
  p.land(1, /leg_/)
 },
 butt(p, u) {
  const rear = hold(u, .06, .3, .4, .46), lunge = hold(u, .42, .5, .6, .86), shake = hold(u, .6, .64, .74, .84)
  p.turn('heart', 14 * rear - 8 * lunge)
  p.move('heart', 0, 0, 3 * rear - 5 * lunge)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -14 * rear + 10 * lunge)
   p.turn('leg_front_' + side(s), -10 * rear + 14 * lunge)
  }
  p.turn('head', 8 * rear - 26 * lunge, 0, 10 * shake * wave(u, 0, 8))
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 6 * k)
  p.move('heart', 0, 0, 1.6 * k)
  p.turn('head', -12 * k, 10 * k)
  p.turn('tail', 20 * k)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const sag = hold(u, 0, .14, .22, .4), fall = drop((u - .18) / .34), rest = smooth((u - .48) / .3)
  p.turn('heart', -6 * sag, 0, 6 * sag + 84 * fall - 5 * bounce(u, .59, .07))
  p.turn('head', 10 * sag - 6 * rest, -8 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, 5 * sag + e * 14 * rest * (s < 0 ? 1 : .5))
  p.land()
 }
}
