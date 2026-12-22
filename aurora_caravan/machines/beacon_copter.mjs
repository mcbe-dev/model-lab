import {sides} from '../kit.mjs'
import {wave, smooth, ramp, hold, drop, hit, death} from '../moves.mjs'
import {recoil, bounce, windDown} from './parts.mjs'

const {sin, cos, PI} = Math

export function model(creature) {
 const {bone, box, lantern} = creature('beacon_copter', {
  story: 'A stove with a rotor on its lid flies ahead of the caravan with a signal lantern on its hook. When the snow closes in it swings the lantern in circles so the sleds can find the trail.',
  role: 'Creature', health: 20, collision: {width: 1.2, height: 2.4}, yaw: .62, pitch: .26, floats: true
 })
 bone('heart', 0, 24, 0, 'root')
 box('stove', 0, 24, 0, 15, 13, 14)
 box('porthole', 0, 24, -7.5, 13, 11, 2)
 box('livery', 0, 24, 7.5, 11, 9, 2)
 box('stove', 0, 16.5, 0, 10, 3, 10)
 box('brass', 0, 14.5, 0, 6, 1, 6)
 box('livery', 0, 31.5, 0, 12, 2, 12)
 box('snow', 0, 33, 0, 9, 1, 9)
 box('iron', 0, 34.5, 0, 3, 3, 3)
 for (const s of sides) {
  box('livery', s * 9, 24, 1, 4, 9, 9)
  box('brass', s * 11.5, 24, 1, 2, 5, 5)
  box('vane', s * 9, 29, 1, 3, 1, 7)
 }
 bone('rotor', 0, 36, 0)
 box('brass', 0, 36.5, 0, 7, 2, 7)
 box('livery', 0, 38, 0, 3, 2, 3)
 for (const s of sides) {
  box('livery', s * 7.5, 37, 0, 8, 1, 4)
  box('vane', s * 17.5, 37, 0, 12, 1, 4)
  box('livery', 0, 37, s * 7.5, 4, 1, 8)
  box('vane', 0, 37, s * 17.5, 4, 1, 12)
 }
 lantern('lantern', 0, 15.5, 0, 'heart', 5, 'aurora')
}

export const motion = {
 clips: [
  {key: 'idle', length: 2, loop: true, spins: true}, {key: 'fly', length: 1, loop: true, travel: true, spins: true},
  {key: 'signal', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 1.5 * wave(u, .2), 4 * wave(u, .1), 1.5 * wave(u, .35))
  p.turn('rotor', 0, 1080 * u)
  p.turn('lantern', 5 * wave(u, .4), 0, 4 * wave(u, .6))
 },
 fly(p, u) {
  p.move('heart', 0, .6 * wave(u, 0, 2))
  p.turn('heart', -10, 0, 2.5 * wave(u))
  p.turn('rotor', 0, 720 * u)
  p.turn('lantern', -6 + 3 * wave(u, .3, 2), 0, -3 * wave(u, .2))
 },
 signal(p, u) {
  const k = hold(u, .06, .2, .8, .95), a = 4 * PI * ramp(u, .1, .9)
  p.move('heart', 0, 2.5 * k + .6 * wave(u, 0, 2))
  p.turn('heart', -4 * k, 14 * k * wave(u, .1))
  p.turn('rotor', 0, 2160 * u)
  p.turn('lantern', 32 * k * cos(a), 0, 32 * k * sin(a))
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 10 * k, 0, 12 * k)
  p.turn('rotor', 0, 360 * u)
  p.turn('lantern', -16 * k, 0, -10 * k)
 },
 death(p, u) {
  const fall = drop(u / .5), slip = smooth((u - .3) / .3), rock = wave(u, 0, 5) * bounce(u, .7, .14)
  p.turn('heart', 6 * hold(u, 0, .15, .25, .45) + 2 * rock, 24 * fall, -8 * slip)
  p.turn('rotor', 0, 720 * windDown(u, .5))
  p.move('lantern', 15 * slip, 3.5 * slip)
  p.turn('lantern', 0, 0, 90 * slip)
  return fall
 }
}
