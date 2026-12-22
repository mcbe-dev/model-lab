import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, bump, drop, hit, death} from '../moves.mjs'

const {sin, cos, PI} = Math

export function model(creature) {
 const {bone, box, curve, lantern} = creature('antler_wisp', {
  story: 'A spirit in a borrowed hood leads lost sleds home. Four snowballs circle it and fall asleep when it stops.',
  role: 'Creature', health: 20, collision: {width: 1, height: 2.1}, yaw: .42, pitch: .16, floats: true
 })
 bone('heart', 0, 20, 0, 'root')
 box('coat', 0, 20, .5, 14, 12, 12)
 box('coat', 0, 26.5, .5, 11, 3, 10)
 box('coat', 0, 20, 7, 10, 9, 3)
 box('visage', 0, 20, -6, 10, 10, 2)
 for (const [x, y, w, h] of [[0, 26, 8, 3], [0, 14, 8, 3], [-6, 20, 3, 8], [6, 20, 3, 8], [-5, 24.5, 4, 4], [5, 24.5, 4, 4], [-5, 15.5, 4, 4], [5, 15.5, 4, 4]]) box('ruff', x, y, -6.5, w, h, 4)
 box('coat', 0, 12.5, .5, 9, 5, 8)
 box('brass', 0, 10, .5, 7, 2, 6)
 bone('wick', 0, 9, .5)
 box('ruff', 0, 7, .5, 5, 5, 5)
 box('ruff', 0, 3.5, .5, 3, 4, 3)
 for (const s of sides) {
  bone('antler_' + side(s), s * 4, 27, 1)
  curve('antler', [[s * 4, 27, 1], [s * 7, 31, 1], [s * 12, 32.5, 1], [s * 14, 37, 1], [s * 13.5, 41, 1]], [3, 3, 3, 2])
  curve('antler', [[s * 8, 31, 1], [s * 8.5, 36, 1], [s * 7.5, 40, 1]], [2, 2])
 }
 bone('arm', 5.5, 13, -2)
 box('coat', 7.2, 11.5, -3, 4, 6, 4, {roll: 24})
 box('iron', 8.8, 8.5, -4.5, 2, 3, 4)
 lantern('lantern', 8.8, 8, -6, 'arm', 5, 'aurora')
 for (const [i, [x, y]] of [[-14, 25], [14, 25], [14, 14.5], [-14, 14.5]].entries()) {
  const z = .5
  bone('puff_' + i, x, y, z, 'root')
  box('snow', x, y, z, 5, 4, 4)
  box('snow', x, y, z, 4, 5, 4)
  box('snow', x, y, z, 4, 4, 5)
 }
}

const puffs = [[-14, 25], [14, 25], [14, 14.5], [-14, 14.5]]
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'drift', length: 1.6, loop: true, travel: true},
  {key: 'kindle', length: 3.2, gesture: true}, {key: 'volley', length: 2.2, trigger: true}, hit(), death(2.4)
 ],
 orbit(p, k, angle, radius = 18) {
  puffs.forEach(([x, y], i) => {
   const a = (angle + [225, 135, 45, 315][i]) * PI / 180
   p.move('puff_' + i, (radius * sin(a) - x) * k, (21 - y) * k, radius * cos(a) * k)
  })
 },
 bob(p, u, height, amount) {
  puffs.forEach((_, i) => p.move('puff_' + i, 0, height + amount * wave(u, i * .25)))
 },
 idle(p, u) {
  p.move('heart', 0, 8 + 1.4 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 5 * wave(u, .1), 2 * wave(u, .3))
  p.turn('wick', 7 * wave(u, .25), 0, 5 * wave(u, .4))
  p.turn('lantern', 8 * wave(u, .3), 0, 5 * wave(u, .15))
  motion.bob(p, u, 8, 1.8)
 },
 drift(p, u) {
  p.move('heart', 0, 9 + wave(u))
  p.turn('heart', -12, 0, 3 * wave(u, .2))
  p.turn('wick', -18 + 8 * wave(u, .25))
  p.turn('arm', 10)
  p.turn('lantern', -10 + 9 * wave(u, .3))
  motion.bob(p, u, 9, 1.6)
  puffs.forEach((_, i) => p.move('puff_' + i, 0, 0, 3 + 1.5 * wave(u, .1 + i * .2)))
 },
 kindle(p, u) {
  const k = hold(u, .04, .26, .74, .97)
  p.move('heart', 0, 8 + 3 * k + wave(u))
  p.turn('heart', 6 * k)
  p.turn('wick', 6 * wave(u, .2, 2))
  p.turn('arm', 24 * k)
  p.turn('lantern', -30 * k + 6 * k * wave(u, 0, 3))
  motion.bob(p, u, 8 + 4 * k, 1)
  motion.orbit(p, k, 360 * ramp(u, .1, .9), 20)
 },
 volley(p, u) {
  const gather = hold(u, 0, .24, .42, .5), throwAt = i => hold(u, .4 + i * .05, .52 + i * .05, .6 + i * .05, .92)
  p.move('heart', 0, 8 + 2 * gather, 2 * gather)
  p.turn('heart', 10 * gather - 10 * hold(u, .42, .54, .66, .92))
  p.turn('wick', -8 * gather)
  p.turn('lantern', 10 * wave(u, 0, 3) * (1 - u))
  puffs.forEach(([x], i) => {
   const t = throwAt(i)
   p.move('puff_' + i, Math.sign(x) * (4 * gather - 3 * t), 8 + 2 * gather, 6 * gather - 34 * t)
  })
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 8, 2 * k)
  p.turn('heart', 10 * k, 0, 8 * k)
  p.turn('lantern', 14 * k)
  puffs.forEach(([x, y], i) => p.move('puff_' + i, Math.sign(x) * 5 * k, 8 + (y > 20 ? 3 : -3) * k, 2 * k))
 },
 death(p, u) {
  const sink = ramp(u, .1, .62), set = ramp(u, .2, .56)
  p.move('heart', 0, 8 - 9.4 * sink)
  p.turn('heart', -5 * hold(u, .5, .7, .9, 2))
  p.turn('wick', 4 * wave(u, 0, 3) * (1 - sink))
  p.move('lantern', 1.5 * set, 8.56 * sink, -8 * set)
  p.turn('lantern', 5 * hold(u, .5, .7, .9, 2))
  puffs.forEach(([x, y], i) => {
   const start = .06 + (3 - i) * .08, t = (u - start) / .3, floor = 2.5 - y - 8
   p.move('puff_' + i, Math.sign(x) * (y > 20 ? 9 : 3) * ramp(u, start, start + .5), 8 + floor * drop(t) + (t > 1 ? 4 * bump(t, 1.35, .35) : 0), (y > 20 ? 6 : -3) * ramp(u, start, start + .5))
  })
 }
}
