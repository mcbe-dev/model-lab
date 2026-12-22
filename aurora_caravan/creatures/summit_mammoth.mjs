import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, bump, drop, hit, death, legs} from '../moves.mjs'

const {sin, cos, PI} = Math

export function model(creature) {
 const {bone, box, beam, curve, locks, lantern} = creature('summit_mammoth', {
  story: 'The oldest mammoth on the ice carries the whole camp on its back. Its tusks froze solid during the first winter and never thawed.',
  role: 'Boss', health: 450, collision: {width: 3.4, height: 4.6}, yaw: .72, pitch: .2
 })
 bone('heart', 0, 16, 18, 'root')
 box('hide', 0, 40, 2, 34, 28, 50)
 box('fur:0', 0, 54, -13, 36, 8, 22)
 box('fur:1', 0, 52, 12, 38, 8, 32)
 box('fur:2', 0, 43, -24, 24, 22, 6)
 for (const s of sides) {
  locks('fur', 'z', s * 18, -25, 29, 33, [12, 18, 14, 19, 11, 17, 15], {flare: 6})
  locks('fur', 'z', s * 18.5, -25, 29, 46, [18, 12, 19, 14, 20, 13], {flare: 7})
  locks('fur', 'z', s * 18, -25, 29, 58, [11, 17, 10, 16, 13], {flare: 8})
 }
 locks('fur', 'x', 27.5, -19, 19, 40, [14, 16, 13, 17, 15], {flare: 6})
 locks('fur', 'x', 28, -19, 19, 56, [17, 14, 19, 16, 18], {flare: 8})
 locks('fur', 'x', -24, -18, 18, 38, [14, 17, 13, 16, 15], {flare: 5})
 for (const s of sides) {
  const strap = (y0, z0, y1, z1) => beam('strap', [s * 23, y0, z0], [s * 23, y1, z1], 1, 4, 2)
  strap(58, -10, 37, -13)
  strap(37, -13, 28, -22)
  strap(37, -13, 29, 2)
  strap(29, 2, 58, 9)
  for (const [y, z] of [[37, -13], [29, 2], [47, -11.5]]) box('buckle', s * 23.5, y, z, 2, 7, 7)
 }

 bone('tail', 0, 45, 29)
 box('fur:1', 0, 42, 33.5, 6, 10, 5, {pitch: -24})
 bone('tail_tip', 0, 37.5, 35.5, 'tail')
 box('fur:2', 0, 32, 37, 8, 12, 6, {pitch: -14})
 box('fur:0', 0, 25, 38.5, 5, 5, 4, {pitch: -14})

 bone('camp', 0, 58, 5)
 box('blanket', 0, 58, 5, 42, 4, 44)
 for (const z of [-14, 5, 24]) box('plank', 0, 61, z, 46, 3, 5)
 for (const s of sides) box('plank', s * 18, 62.5, 5, 5, 3, 46)
 box('tent', 0, 69, -2, 26, 12, 24)
 for (let i = 0; i < 4; i++) box('tent', 0, 76.5 + i * 3, -2, 23 - i * 6, 3, 24)
 for (const s of sides) {
  box('roof', s * 8.1, 79.5, -2, 22, 2, 29, {roll: -s * 43})
  box('hem', s * 8.6, 80.2, -16, 22, 2, 2, {roll: -s * 43})
  box('hem', s * 8.6, 80.2, 12, 22, 2, 2, {roll: -s * 43})
  box('strap', s * 8.8, 80.5, 4, 22, 1, 3, {roll: -s * 43})
  box('hem', s * 13.2, 69, -14, 3, 13, 3)
  box('buckle', s * 14, 69, 4, 2, 5, 5)
 }
 box('hem', 0, 87.6, -2, 4, 3, 31)
 for (const [i, w] of [11, 9, 7, 5, 3].entries()) box('gloom', 0, 65 + i * 3.4, -14.2, w, 4, 1)
 for (const s of sides) box('hem', s * 3.8, 72, -14.6, 2, 18, 1, {roll: s * 15})
 box('crate', -7, 70, 19, 18, 14, 14)
 box('snow', -7, 77.5, 19, 19, 2, 15)
 for (const x of [-12, -2]) box('webbing', x, 70, 19, 3, 15, 15)
 box('roll:z', 16.5, 69, 19, 10, 10, 18)
 for (const z of [13, 25]) box('webbing', 16.5, 69, z, 11, 11, 3)
 box('buckle', 22.3, 69, 19, 1, 5, 5)
 box('pouch', 18.5, 67.5, -3, 8, 8, 11)
 box('hem', 18.5, 71.5, -3, 9, 2, 12)
 box('buckle', 22.8, 68, -3, 1, 4, 4)
 box('roll:z', -18.5, 68, -5, 8, 8, 16)
 for (const z of [-10, 0]) box('webbing', -18.5, 68, z, 9, 9, 2)
 box('pole', 0, 95, 8, 3, 20, 3)
 box('brass', 0, 89.5, 8, 4, 2, 4)
 box('brass', 0, 101, 8, 4, 2, 4)
 box('plank', 24, 61, 14, 13, 3, 4)
 box('plank', -24, 61, 14, 13, 3, 4)
 for (let i = 0; i < 4; i++) {
  bone('flag_' + i, 0, 100, 9.5 + i * 6, i ? 'flag_' + (i - 1) : 'camp')
  box('flag:' + i, 0, 99, 12.5 + i * 6, 0, 12, 6)
 }
 lantern('lantern_left', 29, 60, 14, 'camp', 7)
 lantern('lantern_right', -29, 60, 14, 'camp', 7)

 bone('head', 0, 46, -25)
 box('hide', 0, 48, -35.5, 26, 26, 18)
 box('fur:0', 0, 62, -35.5, 29, 6, 21)
 box('fur:1', 0, 66, -35, 23, 4, 16)
 locks('fur', 'x', -45.5, -14.5, 14.5, 64, [10, 13, 9, 14, 11, 12, 8], {flare: 5})
 locks('fur', 'x', -44.5, -11.5, 11.5, 67.5, [7, 9, 6], {flare: 12})
 for (const s of sides) {
  box('eye', s * 10.5, 47.5, -43.5, 6, 8, 4)
  locks('fur', 'z', s * 13.5, -45, -27, 64, [14, 11, 15, 12], {flare: 5})
  box('hide', s * 9.5, 39, -44, 8, 9, 7)
 }
 for (const s of sides) {
  bone('ear_' + side(s), s * 15.5, 60, -32, 'head')
  box('fur:2', s * 19, 55, -32, 6, 12, 10, {roll: s * 14})
  locks('fur', 'z', s * 21, -37.5, -26.5, 53, [12, 15, 10], {thick: 4, flare: 8})
  box('fur:1', s * 20, 47, -32, 3, 12, 9, {roll: s * 6})

  bone('tusk_' + side(s), s * 10, 38, -45, 'head')
  box('webbing', s * 10.5, 38, -46.5, 8, 8, 3)
  curve('ice', [[s * 10, 39, -45], [s * 17, 30, -51], [s * 22, 27, -60], [s * 24, 31, -69], [s * 23, 40, -75], [s * 20, 49, -76], [s * 16, 56, -73]], [7, 7, 6, 6, 5, 4], 2)
 }
 bone('jaw', 0, 36, -34, 'head')
 box('hide', 0, 33, -38, 14, 5, 13)
 locks('fur', 'x', -43, -6, 6, 32, [6, 8, 5], {width: 4})

 const angles = [72, 74, 70, 58, 34, 8], lengths = [9, 9, 9, 8, 8, 6], girth = [13, 12, 11, 10, 9, 8]
 let y = 48, z = -48
 angles.forEach((angle, i) => {
  const a = angle * Math.PI / 180, d = lengths[i], w = girth[i]
  const along = (t, out) => [y - Math.sin(a) * t + Math.cos(a) * out, z - Math.cos(a) * t - Math.sin(a) * out]
  const put = (paint, t, out, W, H, D) => {
   const [by, bz] = along(t, out)
   box(paint, 0, by, bz, W, H, D, {pitch: -angle})
  }
  bone('trunk_' + i, 0, y, z, i ? 'trunk_' + (i - 1) : 'head')
  put('hide', d / 2, 0, w, w - 2, d)
  if (i < 5) put('mane', d / 2, w / 2 - .5, w + 1, 3, d - 2)
  if (i === 0 || i === 2) put('webbing', d / 2 + 1, .5, w + 2, w + 2, 3)
  ;[y, z] = along(d, 0)
 })

 for (const s of sides) for (const [name, at] of [['front', -14], ['rear', 18]]) {
  bone('leg_' + name + '_' + side(s), s * 11.5, 16, at, 'root')
  box('hide', s * 11.5, 13, at, 12, 18, 13)
  box('hide', s * 11.5, 3, at, 14, 6, 14)
  for (let i = -1; i < 2; i++) box('tooth', s * 11.5 + i * 4.6, 2.5, at - 7.5, 4, 5, 3)
 }
}

const mammothLegs = legs({height: 16, toe: 9, heel: 7, top: 6, half: 6.5, belly: 26})
function mammothRest(p, u, sway = 1) {
 for (let i = 0; i < 4; i++) p.turn('flag_' + i, 0, (5 + i * 3) * wave(u, i * .16, 2))
 for (const s of sides) p.turn('lantern_' + side(s), 5 * sway * wave(u, .1), 0, s * 1.5 * sway * (1 + wave(u, .3)))
 p.turn('tail', 0, 0, 5 * sway * wave(u, .1))
 p.turn('tail_tip', 0, 0, 7 * sway * wave(u, .25))
}
export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.8, loop: true},
  {key: 'stomp', length: 2.2, trigger: true}, {key: 'gore', length: 2, trigger: true},
  {key: 'trumpet', length: 3.2, gesture: true}, hit(), death(3)
 ],
 idle(p, u) {
  p.move('heart', 0, .5 * wave(u))
  p.turn('head', 1.5 * wave(u, .1), 2 * wave(u, .25))
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, (1 + i * .5) * wave(u, i * .08), (1 + i * .5) * wave(u, .2 + i * .08))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 4 * breath(2 * u))
  mammothRest(p, u)
 },
 walk(p, u) {
  p.move('heart', 0, .5 + .6 * wave(u, .1, 2))
  p.turn('heart', 0, 0, 1.2 * wave(u, .2))
  p.turn('head', 1.5 * wave(u, .2, 2), 2 * wave(u))
  mammothLegs.trot(p, u, 13, 3)
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, 1.5 * wave(u, i * .1, 2), (1 + i * .6) * wave(u, .15 + i * .08))
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 5 * breath(2 * u))
  mammothRest(p, u, 1.4)
 },
 stomp(p, u) {
  const rear = ramp(u, .04, .4) * (1 - drop((u - .5) / .1)), slam = hold(u, .58, .62, .68, .9)
  p.turn('heart', 15 * rear - 1.5 * slam)
  p.turn('head', 6 * rear - 5 * slam)
  for (const s of sides) {
   const a = 15 * PI / 180 * rear
   p.turn('leg_front_' + side(s), -14 * rear * (s > 0 ? 1 : .6))
   p.move('leg_front_' + side(s), 0, 32 * sin(a), 32 * (1 - cos(a)))
   p.turn('ear_' + side(s), 0, 0, s * (16 * rear + 8 * slam))
   p.turn('lantern_' + side(s), -15 * rear + 14 * slam * wave(u, .1, 6))
  }
  for (let i = 0; i < 6; i++) {
   p.turn('trunk_' + i, 9 * rear + 2 * slam)
   if (i < 4) p.turn('flag_' + i, 0, (6 + i * 3) * wave(u, i * .16, 2))
  }
  p.turn('tail', -12 * rear)
 },
 gore(p, u) {
  const wind = hold(u, 0, .34, .4, .52), heave = hold(u, .44, .58, .7, 1)
  p.move('heart', 0, -1.5 * wind, 1.5 * wind - 4 * heave)
  for (const s of sides) {
   mammothLegs.plant(p, 'leg_front_' + side(s), 4 * wind)
   p.turn('ear_' + side(s), 0, 0, s * 12 * (wind + heave))
   p.turn('lantern_' + side(s), -6 * wind + 12 * heave)
  }
  for (const name of ['front', 'rear']) for (const s of sides) p.move('leg_' + name + '_' + side(s), 0, 0, 1 * wind - 3.5 * heave)
  p.move('head', 0, 0, -3 * (wind + heave))
  p.turn('head', -10 * wind + 12 * heave, 6 * wind - 6 * heave)
  for (let i = 0; i < 6; i++) {
   p.turn('trunk_' + i, 5 * wind + 5 * heave)
   if (i < 4) p.turn('flag_' + i, 0, (6 + i * 3) * wave(u, i * .16, 2))
  }
 },
 trumpet(p, u) {
  const k = hold(u, .06, .34, .72, .97), shake = k * wave(u, 0, 8)
  p.turn('head', 5 * k + .8 * shake)
  p.turn('jaw', -16 * k)
  p.move('trunk_0', 0, -2 * k, -3 * k)
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, [20, 18, 18, 18, 17, 12][i] * k, 1.2 * shake)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * (14 * k + 6 * k * wave(u, 0, 4)))
  mammothRest(p, u)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 0, 1.2 * k)
  p.move('head', 0, 0, -1.2 * k)
  p.turn('head', 5 * k, 4 * k)
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * 12 * k)
   p.turn('lantern_' + side(s), 9 * k)
  }
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, 4 * k)
 },
 death(p, u) {
  const kneel = ramp(u, .08, .46), sink = ramp(u, .14, .52), droop = ramp(u, .45, .85)
  mammothLegs.fold(p, 82 * kneel, 82 * sink)
  p.move('root', 0, .3 * sink)
  p.move('heart', 0, .9 * bump(u, .56, .05))
  p.move('head', 0, 0, -2 * droop)
  p.turn('head', 5 * hold(u, 0, .12, .2, .45) - 4 * droop, 5 * droop)
  for (let i = 0; i < 6; i++) p.turn('trunk_' + i, [8, 7, 8, 12, 14, 8][i] * droop, 3 * droop)
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * 5 * droop)
   p.turn('lantern_' + side(s), 12 * (1 - u) * wave(u, 0, 4))
  }
  for (let i = 0; i < 4; i++) p.turn('flag_' + i, 0, (5 + i * 3) * wave(u, i * .16, 2) * (1 - droop))
  p.turn('tail', 10 * sink)
 }
}
