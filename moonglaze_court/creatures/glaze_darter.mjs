import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, hit, death} from '../curves.mjs'

export const id = 'glaze_darter'

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A dragonfly patrols the lantern row on four painted panes. It stops in midair to check each flame.',
  role: 'Creature', health: 10, collision: {width: .8, height: .9}, yaw: .72, pitch: .42, floats: true
 })
 bone('heart', 0, 20, 0, null)
 box('marble', 0, 20, 0, 8, 8, 10)
 box('glaze', 0, 24, 0, 6, 2, 9)
 box('glaze', 0, 20, -4, 9, 5, 2)
 box('marble', 0, 20, 6.5, 6, 6, 4)

 bone('head', 0, 20, -5)
 box('marble', 0, 20, -8, 8, 7, 5)
 box('ivory', 0, 17, -10, 4, 3, 3)
 for (const s of sides) {
  box('glaze', s * 4, 21.5, -8.5, 5, 6, 5)
  box('eye', s * 4.3, 21.5, -10, 4, 5, 4)
  box('ivory', s * 2, 25.5, -10, 1, 4, 1, {pitch: -24, roll: -s * 16})
 }

 for (const s of sides) for (const [name, z, sweep, lift] of [['fore', -2, 14, 26], ['hind', 3, -24, 12]]) {
  bone('wing_' + name + '_' + side(s), s * 3, 24, z)
  const turn = {yaw: s * sweep, roll: s * lift, pivot: [s * 3, 24, z]}
  box('glaze', s * 5.5, 24, z, 5, 2, 3, turn)
  box('pane', s * 13.5, 24, z, 12, 1, 6, turn)
  box('pane', s * 24.5, 24, z + .5, 10, 1, 8, turn)
  box('pane', s * 31, 24, z + .5, 3, 1, 5, turn)
 }
 for (const s of sides) for (let i = 0; i < 3; i++) {
  bone('leg_' + side(s) + '_' + i, s * 3, 17, i * 3 - 3)
  box('ivory', s * 4.5, 15.5, i * 3 - 3, 4, 1, 1, {roll: -s * 38})
  box('ivory', s * 6, 12.6, i * 3 - 3, 1, 4, 1)
 }
 let z = 8, y = 20
 for (let i = 0; i < 5; i++) {
  const w = [5, 4, 4, 3, 3][i]
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
  box('marble', 0, y, z + 2, w, w, 4)
  box('glaze', 0, y, z + 5, w + 1, w + 1, 3)
  if (i === 4) box('lamp', 0, y, z + 8, 2, 2, 4)
  z += 6
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
  {key: 'dart', length: 1.6, gesture: true}, hit(), death(1.6)
 ],
 beat(p, u, cycles, amount) {
  for (const s of sides) {
   p.turn('wing_fore_' + side(s), 0, 0, s * amount * wave(u, 0, cycles))
   p.turn('wing_hind_' + side(s), 0, 0, s * amount * wave(u, .25, cycles))
  }
 },
 legs(p, pitch) {
  for (const s of sides) for (let i = 0; i < 3; i++) p.turn('leg_' + side(s) + '_' + i, pitch)
 },
 idle(p, u) {
  p.move('heart', .8 * wave(u, .25), 1.2 * wave(u))
  motion.beat(p, u, 8, 20)
  p.turn('head', 0, 9 * wave(u))
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 3 * wave(u, i * .1) + 2)
 },
 fly(p, u) {
  p.turn('heart', -10)
  p.move('heart', 0, .8 * wave(u))
  motion.beat(p, u, 4, 26)
  motion.legs(p, -30)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 2 + 2 * wave(u, i * .1), 3 * wave(u, i * .1))
 },
 dart(p, u) {
  const pull = hold(u, 0, .25, .3, .42), rush = hold(u, .32, .46, .55, .95)
  p.move('heart', 0, 2 * pull, 7 * pull - 14 * rush)
  p.turn('heart', 18 * pull - 14 * rush, 0, 10 * rush)
  motion.beat(p, u, 8, 28)
  motion.legs(p, -40 * rush)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 4 * pull - 4 * rush)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 12 * k, 0, 20 * k)
  motion.beat(p, u, 2, 30)
 },
 death(p, u) {
  const sink = smooth(u / .7)
  p.move('heart', 0, -13.2 * sink)
  p.turn('heart', -10 * hold(u, 0, .3, .5, .75), 200 * sink)
  for (const s of sides) {
   p.turn('wing_fore_' + side(s), 0, -s * 16 * sink, -s * 22 * sink)
   p.turn('wing_hind_' + side(s), 0, 0, -s * 10 * sink)
  }
  motion.legs(p, -58 * sink)
  for (let i = 0; i < 5; i++) p.turn('tail_' + i, 0, 9 * sink)
 }
}
