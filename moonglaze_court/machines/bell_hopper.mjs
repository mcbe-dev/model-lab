import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, strike, hit, death} from '../curves.mjs'
import {fall} from './parts.mjs'

const {sin, PI, max, min} = Math
export const id = 'bell_hopper'

export function model(creature) {
 const {bone, box, lotus} = creature(id, {
  story: 'A temple bell that grew a spring where its clapper used to be. It hops along the gallery and rings itself whenever someone forgets to.',
  role: 'Creature', health: 24, collision: {width: 1, height: 2.4}, yaw: .62, pitch: .22
 })
 bone('heart', 0, 20, 0, null)
 box('cuff', 0, 15, 0, 14, 5, 14)
 box('marble', 0, 21.5, 0, 12, 8, 12)
 box('window', 0, 21.5, -6.5, 8, 6, 2)
 box('louver', 0, 21.5, 6.3, 6, 6, 1)
 box('marble', 0, 27, 0, 9, 3, 9)
 box('brass', 0, 29.5, 0, 5, 2, 5)
 lotus(0, 30.5, 0)
 for (const s of sides) box('brass', s * 6.5, 21.5, 0, 1, 4, 4)
 box('brass', 0, 12, 0, 8, 1, 8)
 bone('foot', 0, 12, 0)
 box('blade', 0, 8, 0, 4, 7, 4)
 box('pearl', 0, 3.5, 0, 4, 3, 4)
 box('cloison', 0, 1, 0, 8, 2, 8)
}

export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true},
  {key: 'ring', length: 2.6, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  p.move('foot', 0, 1.2 * breath(u))
  p.turn('heart', 1.5 * wave(u, .25), 3 * wave(u, .1))
  p.land(1, /foot/)
 },
 hop(p, u) {
  const crouch = strike(u, 0, .16) + strike(u, 1, .16), push = hold(u, .08, .22, .5, .8)
  const air = sin(PI * min(1, max(0, (u - .12) / .76)))
  p.move('foot', 0, 1.3 * crouch - 3 * push)
  p.turn('heart', -6 * air + 4 * crouch)
  p.turn('foot', 6 * air)
  p.land(1, /foot/)
  p.move('heart', 0, 7 * air)
 },
 ring(p, u) {
  const k = hold(u, .06, .18, .72, .9), rock = k * wave(u, 0, 5)
  p.move('foot', 0, .8 * k)
  p.turn('heart', 0, 0, 12 * rock)
  p.turn('foot', 0, 0, -12 * rock)
  p.land(1, /foot/)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('foot', 0, 1.3 * k)
  p.turn('heart', 9 * k, 0, 8 * k)
  p.land(1, /foot/)
 },
 death(p, u) {
  const sag = smooth(u / .3), over = fall(u, .3, .3)
  p.move('foot', 0, 1.2 * sag)
  p.turn('heart', 6 * hold(u, 0, .12, .2, .32), 0, 84 * over - 3 * strike(u, .64, .07))
  p.land()
 }
}
