import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, hit, death, pairs, trot} from '../curves.mjs'
import {dogEars} from '../poses.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, PI} = Math

export function model(creature) {
 const {bone, box} = creature('spark_pup', {
  story: 'The hound\'s pup still trips over its ears. It chases the sparks that bounce off the anvil and pounces on the ones that land.',
  role: 'Juvenile', health: 10, collision: {width: .6, height: .9}, yaw: .55, pitch: .2
 })
 bone('heart', 0, 7, 1, null)
 box('iron', 0, 7.5, 2, 7, 6, 10)
 box('grate', 0, 7, -3.2, 5, 4, 1)
 box('guard', 0, 11, 2.5, 6, 1, 7)
 bone('tail', 0, 9.5, 6.5)
 box('red', 0, 11, 8, 2, 2, 3, {pitch: 40})
 box('lamp', 0, 12.5, 9, 2, 2, 2, {pitch: 40})

 bone('head', 0, 10, -2)
 box('iron', 0, 13.5, -4, 9, 8, 8)
 box('muzzle', 0, 11, -9, 5, 3, 3)
 box('slate', 0, 12, -10.6, 2, 1, 1)
 for (const s of sides) box('eye', s * 2.4, 14, -8.2, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.5, 16.5, -4, 'head')
  box('red', s * 5.5, 13, -4, 2, 7, 4, {roll: s * 12, pivot: [s * 4.5, 16.5, -4]})
 }
 for (const s of sides) for (const [name, z] of [['front', -1], ['rear', 5]]) {
  bone('leg_' + name + '_' + side(s), s * 2.2, 5.5, z)
  box('iron', s * 2.2, 3, z, 2, 4, 2)
  box('slate', s * 2.2, .5, z - .5, 3, 1, 3)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .5, loop: true},
  {key: 'pounce', length: 2.2, gesture: true}, hit, death(1.6)
 ],
 idle(p, u) {
  p.move('heart', 0, -.2 * breath(2 * u))
  for (const {bone} of pairs) p.move(bone, 0, .2 * breath(2 * u))
  p.turn('head', 3 * wave(u, .1), 0, 12 * hold(u, .3, .38, .56, .64))
  dogEars(p, 3 * wave(u, .2), 4 * breath(2 * u))
  p.turn('tail', 0, 24 * wave(u, 0, 4))
 },
 walk(p, u) {
  trot(p, u, 26, 1)
  p.turn('heart', 2 * wave(u, .2, 2))
  p.turn('head', 3 * wave(u, .1, 2))
  dogEars(p, -8 + 10 * wave(u, .3, 2), 6 * breath(2 * u))
  p.turn('tail', 10, 20 * wave(u, 0, 2))
  p.land(1, /leg_/)
 },
 pounce(p, u) {
  const crouch = hold(u, .04, .22, .44, .5), wiggle = crouch * wave(u, 0, 10)
  const leap = hold(u, .46, .56, .64, .76), splat = hold(u, .7, .76, .86, .98)
  p.turn('heart', 10 * crouch - 12 * leap + 4 * splat, 0, 3 * wiggle)
  for (const {bone, e} of pairs) p.turn(bone, -10 * crouch + 12 * leap - 4 * splat + e * 30 * leap)
  p.move('heart', 0, 7 * sin(PI * smooth((u - .48) / .26)), -6 * smooth((u - .48) / .26) * (1 - smooth((u - .82) / .16)))
  p.turn('head', -6 * crouch + 14 * splat)
  dogEars(p, -12 * leap + 10 * splat, 8 * crouch)
  p.turn('tail', 20 * crouch, 30 * wiggle)
  p.land(1 - leap, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('head', 10 * k, 12 * k)
  p.move('heart', 0, 0, 1.4 * k)
  dogEars(p, 22 * k, 14 * k)
  p.turn('tail', -16 * k)
 },
 death(p, u) {
  const hop = hold(u, 0, .12, .16, .3), fall = drop((u - .14) / .32), rest = smooth((u - .45) / .3)
  p.turn('heart', 4 * hop, 0, 86 * fall - 6 * bounce(u, .55, .08))
  p.turn('head', 0, 0, -10 * rest)
  dogEars(p, 0, 16 * rest)
  for (const {bone, e, s} of pairs) p.turn(bone, e * (s > 0 ? 18 : 8) * rest)
  p.turn('tail', 0, -14 * rest)
  p.land()
 }
}
