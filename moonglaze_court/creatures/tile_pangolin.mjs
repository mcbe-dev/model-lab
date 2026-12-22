import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'
import {trot, lie, chain} from './gaits.mjs'

export const id = 'tile_pangolin'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A pangolin that grew its scales from fallen roof tiles. When a lantern goes out it rolls into a glazed ball and waits for the light to return.',
  role: 'Creature', health: 24, collision: {width: .8, height: .9}, yaw: .76, pitch: .26
 })
 bone('heart', 0, 7, 1, null)
 box('marble', 0, 7, 1, 8, 6, 14)
 box('ivory', 0, 4, 0, 6, 2, 12)
 for (const [i, z] of [-5, -1, 3, 7].entries()) {
  box(i % 2 ? 'step' : 'glaze', 0, i === 0 || i === 3 ? 9.5 : 10, z, i === 0 || i === 3 ? 8 : 10, 3, 5, {pitch: -8})
  for (const s of sides) box('glaze', s * 4.6, 7.5, z, 2, 4, 4, {roll: -s * 10})
 }

 bone('head', 0, 7, -6)
 box('marble', 0, 7, -9, 5, 5, 5)
 box('glaze', 0, 9.6, -8.5, 4, 1, 4)
 box('ivory', 0, 5.5, -13, 3, 3, 4, {pitch: 12})
 box('glaze', 0, 4.5, -15, 2, 1, 1)
 for (const s of sides) box('eye', s * 2.2, 8, -11.2, 1, 3, 3)

 bone('tail_0', 0, 7, 8)
 box('step', 0, 7, 11.5, 8, 4, 7, {pitch: 10})
 bone('tail_1', 0, 5.8, 14.5, 'tail_0')
 box('glaze', 0, 4.5, 17.5, 6, 3, 6, {pitch: 14})
 box('pearl', 0, 3.6, 20.6, 2, 2, 2)

 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 6]]) {
  bone('leg_' + name + '_' + side(s), s * 3.5, 5, z)
  box('marble', s * 3.8, 3, z, 3, 4, 3)
  box('ivory', s * 3.8, 1, z - 1, 3, 2, 4)
 }
}

const pangolinTail = ['tail_0', 'tail_1']
export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true},
  {key: 'curl', length: 3.6, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, .2 * wave(u))
  p.turn('head', 4 * wave(u, .1) - 4, 10 * wave(u, .2) * hold(u, .15, .3, .55, .7))
  chain(p, pangolinTail, u, 4, 2)
 },
 walk(p, u) {
  // Pangolins walk nose down with an arched back and the tail held off the ground.
  p.move('heart', 0, .4 * breath(2 * u))
  p.turn('heart', 0, 3 * wave(u), 2 * wave(u, .25))
  p.turn('head', -6 + 3 * wave(u, .1, 2), -6 * wave(u))
  trot(p, u, 22, 1.2)
  chain(p, pangolinTail, u, 7, 2)
 },
 curl(p, u) {
  // Tuck the head, sweep the tail under and rock once as a glazed ball.
  const k = hold(u, .06, .3, .7, .92), rock = hold(u, .32, .4, .6, .68) * wave(u, 0, 4)
  p.turn('heart', 26 * k + 6 * rock)
  p.move('heart', 0, -1.4 * k)
  p.turn('head', -32 * k)
  p.move('head', 0, -.8 * k, 1.4 * k)
  p.turn('tail_0', -48 * k)
  p.turn('tail_1', -60 * k)
  for (const s of sides) {
   p.turn('leg_front_' + side(s), -40 * k)
   p.turn('leg_rear_' + side(s), 40 * k)
   p.move('leg_front_' + side(s), 0, 1.4 * k, 1.6 * k)
   p.move('leg_rear_' + side(s), 0, 1.4 * k, -1.6 * k)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 6 * k, 0, 3 * k)
  p.turn('head', -14 * k, 8 * k)
  for (const name of pangolinTail) p.turn(name, -8 * k)
 },
 death(p, u) {
  const rest = smooth((u - .35) / .5)
  lie(p, u, .3, 70)
  p.turn('head', -10 * rest, 18 * rest)
  for (const [i, name] of pangolinTail.entries()) p.turn(name, 4 * rest, [12, 16][i] * rest)
 }
}
