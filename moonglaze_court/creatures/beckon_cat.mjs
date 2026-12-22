import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {trot, lie, chain} from './gaits.mjs'

export const id = 'beckon_cat'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A porcelain cat from the gate shrine that stepped down from its shelf. When it sits it still lifts one paw to wave visitors into the court.',
  role: 'Companion', health: 12, collision: {width: .6, height: 1}, yaw: .7, pitch: .22
 })
 bone('heart', 0, 8, 2, null)
 box('marble', 0, 8.5, 3, 7, 6, 13)
 box('glaze', 0, 11.8, 4, 5, 1, 9)
 box('cuff', 0, 10, -3, 8, 3, 2)
 box('pearl', 0, 8.6, -4.2, 2, 2, 1)

 bone('head', 0, 11, -4)
 box('marble', 0, 13.5, -7, 9, 7, 6)
 box('ivory', 0, 12, -10.3, 4, 2, 1)
 box('glaze', 0, 13.3, -10.5, 1, 1, 1)
 for (const s of sides) {
  box('eye', s * 2.5, 14.5, -10.3, 3, 3, 1)
  box('marble', s * 3, 18, -7, 3, 3, 2, {roll: -s * 8})
  box('glaze', s * 3, 18, -8.1, 1, 2, 1, {roll: -s * 8})
 }

 let at = [10, 9]
 for (const [i, [length, rise]] of [[5, 30], [5, 64], [4, 88]].entries()) {
  const a = rise * Math.PI / 180, dy = Math.sin(a), dz = Math.cos(a)
  bone('tail_' + i, 0, at[0], at[1], i ? 'tail_' + (i - 1) : 'heart')
  box(i === 2 ? 'glaze' : 'marble', 0, at[0] + dy * length / 2, at[1] + dz * length / 2, 2, 2, length + 1, {pitch: -rise})
  at = [at[0] + dy * length * .85, at[1] + dz * length * .85]
 }

 for (const s of sides) for (const [name, z] of [['front', -1], ['rear', 7]]) {
  bone('leg_' + name + '_' + side(s), s * 2.3, 6, z)
  box('marble', s * 2.3, 3.5, z, 2, 5, 2)
  box(name === 'front' && s > 0 ? 'glaze' : 'ivory', s * 2.3, 1, z - .5, 3, 2, 3)
 }
}

const catTail = ['tail_0', 'tail_1', 'tail_2']
export const motion = {
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1, loop: true},
  {key: 'beckon', length: 3.2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('head', 2 * wave(u, .1), 10 * wave(u, .2) * hold(u, .1, .25, .45, .6))
  chain(p, catTail, u, 8, 3, .14)
 },
 walk(p, u) {
  // A cat's walk: small level steps, head steady and the tail held up.
  p.move('heart', 0, .3 * breath(2 * u))
  p.turn('heart', 0, 2 * wave(u), 1.2 * wave(u, .25))
  p.turn('head', 1.5 * wave(u, .1, 2), -3 * wave(u))
  trot(p, u, 24, 1.1)
  chain(p, catTail, u, 6, 4, .1)
 },
 beckon(p, u) {
  // Sit up like the shrine figure and wave the cobalt paw three times.
  const sit = hold(u, .04, .2, .82, .96), wave3 = hold(u, .24, .3, .74, .8)
  p.turn('heart', 32 * sit)
  p.move('heart', 0, 1.6 * sit, 2.6 * sit)
  for (const s of sides) {
   p.turn('leg_rear_' + side(s), -32 * sit)
   p.move('leg_rear_' + side(s), 0, 0, -1.2 * sit)
  }
  p.turn('leg_front_left', 32 * sit)
  p.turn('leg_front_right', 32 * sit + 70 * wave3 + 30 * wave3 * (wave(u, .05, 6) + 1) / 2)
  p.turn('head', -30 * sit, 0, 8 * wave3)
  for (const name of catTail) p.turn(name, -30 * sit)
  chain(p, catTail, u, 6 * sit, 0, .14)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 0, 0, 4 * k)
  p.turn('head', 10 * k, 10 * k)
  for (const name of catTail) p.turn(name, 12 * k, 10 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, 3, 80)
  p.turn('head', -6 * rest, 18 * rest)
  p.move('head', 0, -.6 * rest)
  for (const [i, name] of catTail.entries()) p.turn(name, -[30, 30, 20][i] * rest, [14, 22, 24][i] * rest)
 }
}
