import {sides} from '../kit.mjs'
import {wave, smooth, drop, hold, bounce, recoil, hit, death} from '../curves.mjs'

const {min} = Math

export function model(creature) {
 const {bone, box, ingot} = creature('tandem_hauler', {
  story: 'Two rotors and a boiler between them. It lifts crates of hot ingots from the casting floor to the racks and never sets one down crooked.',
  role: 'Creature', health: 30, collision: {width: 1.4, height: 2.2}, yaw: .7, pitch: .24
 })
 bone('heart', 0, 23, 0, null)
 box('iron', 0, 23, 1, 13, 11, 24)
 box('window', 0, 23, -12, 14, 13, 3)
 box('red', 0, 29.5, 1, 11, 2, 20)
 box('stripes', 0, 17, 1, 14, 2, 20)
 box('guard', 0, 23, 13.5, 11, 9, 2)
 for (const s of sides) {
  box('vent', s * 7, 23, 3, 1, 7, 12)
  box('plate', s * 7.4, 23, -7.5, 2, 5, 4)
 }
 box('slate', 0, 31.25, -7, 3, 3, 3)
 box('slate', 0, 33.25, 9, 3, 6, 3)
 for (const [name, y, z, reach] of [['rotor_front', 34, -7, 0], ['rotor_rear', 37.5, 9, 1]]) {
  bone(name, 0, y, z)
  box('slate', 0, y, z, 7, 2, 7)
  box('guard', 0, y + 2, z, 4, 2, 4)
  for (const s of sides) {
   box('red', s * (5.5 + reach), y + .5, z, 5 + 2 * reach, 1, 4)
   box('blade', s * (11 + 3.5 * reach), y + .5, z, 6 + 3 * reach, 1, 4)
  }
 }
 bone('winch', 0, 17.5, 1)
 for (const s of sides) box('slate', s * 3.5, 15, 1, 1, 5, 1)
 bone('cargo', 0, 12.5, 1)
 box('plate', 0, 9, 1, 11, 7, 9)
 box('hazard', 0, 9, -4, 9, 5, 1)
 box('steel', 0, 12.9, 1, 12, 1, 2)
 ingot(-2.5, 13.5, 2.5, 4, 3)
 ingot(2.5, 13.5, 2.5, 4, 3)
}

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'winch', length: 3.2, gesture: true}, hit, death(2.2)
 ],
 rotors(p, turns) {
  p.turn('rotor_front', 0, 360 * turns)
  p.turn('rotor_rear', 0, -360 * turns)
 },
 idle(p, u) {
  p.move('heart', 0, 1.1 * wave(u))
  p.turn('heart', 1.5 * wave(u, .2), 4 * wave(u, .1), 1.5 * wave(u, .35))
  motion.rotors(p, 3 * u)
  p.turn('cargo', -3 * wave(u, .45), 0, 3 * wave(u, .6))
  p.turn('winch', -3 * wave(u, .45), 0, 3 * wave(u, .6))
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 2.5 * wave(u))
  motion.rotors(p, 2 * u)
  p.turn('cargo', 13 + 2 * wave(u, .3, 2), 0, -2 * wave(u, .2))
  p.turn('winch', 13 + 2 * wave(u, .3, 2), 0, -2 * wave(u, .2))
 },
 winch(p, u) {
  const lower = hold(u, .08, .4, .6, .92), jolt = bounce(u, .42, .05) + bounce(u, .93, .05)
  const reach = 6 * lower
  p.move('heart', 0, 1.5 * lower + .6 * wave(u, 0, 2))
  p.turn('heart', 2 * jolt, 0, 0)
  motion.rotors(p, 6 * u)
  p.grow('winch', 1, 1 + reach / 5, 1)
  p.move('cargo', 0, -reach - .6 * jolt)
  p.turn('cargo', 0, 18 * hold(u, .3, .45, .5, .65) * wave(u, 0, 3), 0)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 10 * k, 0, 12 * k)
  motion.rotors(p, u)
  p.turn('cargo', -14 * k, 0, -10 * k)
  p.turn('winch', -14 * k, 0, -10 * k)
 },
 death(p, u) {
  const fall = drop(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * bounce(u, .68, .16)
  p.turn('heart', 8 * hold(u, 0, .15, .25, .42), 30 * fall, 34 * tip + 3 * rock)
  motion.rotors(p, 2 * (1 - (1 - min(1, u / .42)) ** 2))
  p.land(fall)
 }
}
