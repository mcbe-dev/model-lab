import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'
import {hoop, fall} from './parts.mjs'

export const id = 'teapot_buggy'

function wheel(box, x, y, z) {
 hoop(box, 'glaze', x, y, z, 3.4, 2, 2, 3, 'yz')
 box('ivory', x, y, z, 1, 6, 1)
 box('ivory', x, y, z, 1, 1, 6)
 box('brass', x + Math.sign(x) * 1.5, y, z, 1, 3, 3)
}

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A cobalt teapot on four wheels. It brings tea to anyone sitting alone on the terrace and whistles steam from its spout when the pot is ready.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.5}, yaw: .74, pitch: .22,
  vents: {ports: {spout: [[.25, 16.32, -11.25]]}, clips: {
   idle: [.13, Infinity, .6], roll: [.13, Infinity, .53], pour: [.26, 2.62, .31], hit: [.11, .4, .22], death: [.13, .78, .31]
  }}
 })
 bone('heart', 0, 8, 0, null)
 box('glaze', 0, 6.5, 1, 9, 2, 18)
 box('brass', 0, 8, 1, 11, 1, 15)
 box('marble', 0, 14, 1, 12, 10, 12)
 box('cuff', 0, 11.5, 1, 13, 5, 13)
 box('window', 0, 15.5, -5.5, 8, 6, 2)
 box('glaze', 0, 19.5, 1, 10, 1, 10)
 box('brass', 0, 20.5, 1, 6, 1, 6)
 box('pearl', 0, 21.5, 1, 2, 1, 2)
 box('cloison', 0, 15, 8, 2, 8, 2)
 box('brass', 0, 19, 7.5, 2, 2, 3)
 box('brass', 0, 11, 7.5, 2, 2, 3)
 bone('spout', 0, 11, -6)
 box('glaze', 0, 11, -7.5, 4, 3, 3)
 box('glaze', 0, 13, -9.5, 3, 3, 3, {pitch: 35})
 box('ivory', 0, 15, -11, 2, 2, 2)
 for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 7]]) {
  bone('wheel_' + name + '_' + side(s), s * 7.5, 4.5, z)
  wheel(box, s * 7.5, 4.5, z)
 }
}

const potWheels = ['front', 'rear'].flatMap(name => sides.map(s => 'wheel_' + name + '_' + side(s)))
export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'pour', length: 3, gesture: true}, hit(), death(2)
 ],
 wheels(p, angle) {
  for (const name of potWheels) p.turn(name, angle)
 },
 idle(p, u) {
  p.turn('spout', .9 * wave(u))
  p.land(1, /wheel_/)
 },
 roll(p, u) {
  motion.wheels(p, -360 * u)
  p.turn('spout', 1.2 * wave(u, .2))
  p.land(1, /wheel_/)
 },
 pour(p, u) {
  const tilt = hold(u, .1, .3, .7, .9)
  p.turn('heart', -12 * tilt)
  p.turn('spout', -10 * tilt)
  motion.wheels(p, 20 * tilt)
  p.land(1, /wheel_front/)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 5 * k)
  p.move('heart', 0, 0, 2 * k)
  motion.wheels(p, 30 * k)
  p.land(1, /wheel_/)
 },
 death(p, u) {
  const rock = hold(u, 0, .1, .16, .28), over = fall(u, .2, .32)
  p.turn('heart', 4 * rock, 0, -6 * rock + 88 * over - 4 * strike(u, .6, .07))
  p.turn('spout', -8 * smooth(u / .5))
  motion.wheels(p, -40 * smooth(u / .6))
  p.land()
 }
}
