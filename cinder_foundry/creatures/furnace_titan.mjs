import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, hit, death, recoil, smoke} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, PI} = Math

export function model(creature) {
 const {bone, box, drum} = creature('furnace_titan', {
  story: 'The foundry built a furnace that could carry its own hammer. It still works the night shift and shakes the coal loose with every step.',
  role: 'Boss', health: 500, collision: {width: 3.6, height: 5}, yaw: .5, pitch: .2
 })
 bone('heart', 0, 28, 2, null)
 box('iron', 0, 27, 2, 26, 10, 12)
 box('guard', 0, 25, -8, 13, 8, 3)
 box('iron', 0, 41, 1, 36, 20, 26)
 box('iron', 0, 41, -13, 30, 18, 3)
 box('grate', 0, 40.5, -14.5, 22, 13, 2)
 box('guard', 0, 50.5, -12.5, 34, 4, 6)
 box('stripes', 0, 50.5, -16, 16, 4, 1)
 box('iron', 0, 58, 2, 42, 16, 24)
 box('iron', 0, 68, 6, 32, 6, 16)
 box('guard', 0, 58, 15, 30, 13, 3)
 box('grate', 0, 41, 14.5, 20, 11, 2)
 for (const s of sides) {
  box('ivory', s * 9, 29, -8.5, 5, 4, 4)
  box('plate', s * 15.5, 47.5, -13.5, 7, 7, 5)
  box('plate', s * 15.5, 33.5, -13, 6, 6, 4)
  for (const y of [46, 35]) box('iron', s * 10.8, y, -15.3, 4, 4, 2, {roll: 45})
  box('guard', s * 18.5, 41, 1, 3, 15, 18)
  box('guard', s * 16, 59, -11, 11, 13, 4)
 }

 for (const s of sides) {
  bone('stack_' + side(s), s * 14, 69, 8)
  drum('iron', s * 14, 70, 8, 16, 6, 3)
  box('vent', s * 14, 79, 8, 12, 12, 12)
  drum('iron', s * 14, 87, 8, 15, 5, 3)
  box('lava', s * 14, 91, 8, 9, 4, 9)
  for (let i = 0; i < 3; i++) {
   bone('smoke_' + side(s) + '_' + i, s * 14, 97, 8, 'stack_' + side(s))
   box('smoke', s * 14, 97, 8, 7 - i, 6 - i, 7 - i)
   box('smoke', s * 14 + 3, 99.5 - i / 2, 9, 4, 4, 4)
  }
 }

 bone('head', 0, 60, -9)
 box('iron', 0, 60, -10, 12, 11, 8)
 box('iron', 0, 61, -18.5, 20, 16, 14)
 box('red', 0, 70, -18.5, 22, 4, 16)
 box('red', 0, 73.5, -17.5, 16, 4, 12)
 box('stripes', 0, 70.5, -27, 16, 5, 2)
 box('red', 0, 66.5, -26.5, 18, 3, 4)
 box('muzzle', 0, 57.5, -28, 12, 8, 6)
 for (const s of sides) {
  box('eye', s * 6, 63, -25.7, 5, 4, 1)
  box('ivory', s * 11, 60, -23.5, 3, 8, 5)
  box('ivory', s * 11.5, 70, -22.5, 3, 5, 4)
 }
 bone('jaw', 0, 54, -16, 'head')
 box('slate', 0, 51.5, -26, 14, 4, 11)
 for (const s of sides) box('ivory', s * 7.9, 55, -29.5, 3, 9, 3)

 for (const s of sides) {
  bone('arm_' + side(s), s * 25, 62, 1)
  box('iron', s * 29, 60, 1, 14, 14, 16)
  box('guard', s * 32, 64, 1, 18, 14, 20, {roll: -s * 16})
  box('iron', s * 31, 47, 1, 13, 16, 13)
 }
 bone('forearm_left', 31, 41, 1, 'arm_left')
 box('iron', 32, 35, 0, 15, 13, 15)
 box('hazard', 33, 26, -1, 19, 13, 20)
 box('slate', 33, 13.5, -2, 17, 13, 17)
 for (let i = 0; i < 4; i++) box('ivory', 33 + (i - 1.5) * 4.3, 9.5, -11.5, 4, 6, 4)

 bone('forearm_right', -31, 41, 1, 'arm_right')
 box('iron', -31, 40.5, 0, 14, 12, 13)
 box('iron', -31, 39.5, -12, 13, 12, 18)
 box('hazard', -31, 39.5, -16, 18, 17, 10)
 box('iron', -31, 39.5, -24.5, 5, 5, 11)
 bone('hand_right', -31, 39.5, -30, 'forearm_right')
 box('slate', -31, 39.5, -30, 15, 13, 12)
 for (let i = 0; i < 4; i++) box('ivory', -30, 39.5 + (i - 1.5) * 3.3, -37, 11, 3, 4)
 const tilt = {roll: 8, pivot: [-31, 39.5, -31]}
 box('iron', -31, 43, -31, 5, 48, 5, tilt)
 box('plate', -31, 18, -31, 8, 6, 8, tilt)
 box('lava', -31, 24.5, -31, 6, 6, 6, tilt)
 box('lava', -31, 52, -31, 6, 6, 6, tilt)
 box('red', -31, 59, -31, 9, 7, 9, tilt)
 box('vent', -31, 71, -31, 16, 16, 16, tilt)
 for (const e of sides) {
  box('plate', -31, 71, -31 + e * 10, 19, 19, 4, tilt)
  box('slate', -31, 71, -31 + e * 15.5, 17, 17, 7, tilt)
 }

 for (const s of sides) {
  bone('leg_' + side(s), s * 13, 26, 2)
  box('iron', s * 14, 18, 2, 14, 16, 15)
  box('hazard', s * 14.5, 9, 1, 17, 8, 18)
  box('slate', s * 14.5, 3, -1, 15, 6, 18)
  for (let i = -1; i < 2; i++) box('ivory', s * 14.5 + i * 5, 2.5, -12, 4, 5, 6)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.6, loop: true},
  {key: 'slam', length: 2, trigger: true}, {key: 'roar', length: 2.4, trigger: true},
  {key: 'stoke', length: 2.4, gesture: true}, hit, death(3)
 ],
 idle(p, u) {
  p.move('heart', 0, -.4 * breath(u))
  for (const s of sides) p.move('leg_' + side(s), 0, .4 * breath(u))
  p.turn('head', 2 * wave(u, .1), 6 * wave(u, .05))
  p.turn('jaw', -2 * breath(2 * u))
  p.turn('arm_left', 3 * wave(u, .15))
  p.turn('arm_right', 2 * wave(u, .3))
  p.turn('hand_right', -3 * wave(u, .35))
  smoke(p, u, 2)
 },
 walk(p, u) {
  p.turn('heart', 0, 3 * wave(u), 2.5 * wave(u, .25))
  p.turn('head', 2 * wave(u, .1, 2), -3 * wave(u))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5
   p.turn('leg_' + side(s), 16 * wave(u, delay), 0, -2.5 * wave(u, .25))
   p.move('leg_' + side(s), 0, 2.6 * lift(u, delay) - 2.6)
  }
  p.turn('arm_left', -15 * wave(u))
  p.turn('arm_right', 7 * wave(u))
  p.turn('hand_right', -5 * wave(u, .1))
  smoke(p, u, 1, 1, 14)
  p.land(1, /leg_/)
 },
 slam(p, u) {
  const wind = hold(u, 0, .36, .42, .54), blow = hold(u, .43, .55, .68, 1), jolt = bounce(u, .57, .06)
  const lean = 7 * wind - 15 * blow
  p.turn('heart', lean, 7 * blow - 5 * wind)
  p.move('heart', 0, 0, 2 * wind - 5 * blow)
  for (const s of sides) p.turn('leg_' + side(s), -lean)
  p.turn('head', 6 * blow - 3 * wind, -6 * blow)
  p.turn('jaw', -16 * blow)
  p.turn('arm_right', 62 * wind + 17 * blow, 0, -2 * blow)
  p.turn('forearm_right', 12 * wind - 50 * blow)
  p.turn('hand_right', -22 * wind - 32 * blow)
  p.turn('arm_left', -12 * wind + 24 * blow)
  for (const s of sides) p.move('stack_' + side(s), 0, 1.6 * jolt)
  smoke(p, u, 2, 1 + .5 * blow, 16 + 8 * blow)
  p.land(1, /leg_/)
 },
 roar(p, u) {
  const wind = hold(u, 0, .22, .3, .42), call = hold(u, .32, .44, .74, 1)
  const lean = -7 * wind + 8 * call, shake = call * wave(u, 0, 14)
  p.turn('heart', lean, shake * .7)
  for (const s of sides) p.turn('leg_' + side(s), -lean)
  p.turn('head', -3 * wind + 4 * call, 1.5 * shake)
  p.turn('jaw', -24 * call)
  p.turn('arm_left', -8 * wind + 14 * call, 0, 16 * call)
  p.turn('arm_right', -4 * wind + 14 * call, 0, -16 * call)
  for (const s of sides) p.move('stack_' + side(s), 0, .9 * call * (1 + wave(u, s * .25, 8)))
  smoke(p, u, 4, 1 + .6 * call, 16 + 14 * call)
  p.land(1, /leg_/)
 },
 stoke(p, u) {
  const k = hold(u, .04, .2, .8, 1)
  p.turn('heart', 0, 0, 2.5 * k * wave(u, 0, 4))
  for (const s of sides) {
   const pump = k * lift(u, s > 0 ? 0 : .5, 4)
   p.turn('leg_' + side(s), 0, 0, -2.5 * k * wave(u, 0, 4))
   p.move('stack_' + side(s), 0, 2.4 * pump)
  }
  p.turn('arm_left', 10 * k + 7 * k * wave(u, .1, 4))
  p.turn('arm_right', 5 * k * wave(u, .6, 4))
  p.turn('head', 2 * k, 5 * k * wave(u, .1, 2))
  p.turn('jaw', -7 * k * lift(u, .2, 4))
  smoke(p, u, 3, 1 + .4 * k, 18 + 6 * k)
  p.land(1, /leg_/)
 },
 hit(p, u) {
  const k = recoil(u)
  p.turn('heart', 5 * k, -4 * k)
  for (const s of sides) p.turn('leg_' + side(s), -5 * k)
  p.turn('head', 4 * k, 7 * k)
  p.turn('jaw', -10 * k)
  p.turn('arm_left', 10 * k, 0, 6 * k)
  p.turn('arm_right', 5 * k, 0, -5 * k)
  smoke(p, u, 1)
  p.land(1, /leg_/)
 },
 death(p, u) {
  const sway = hold(u, 0, .12, .2, .34), fall = drop((u - .3) / .3), rest = smooth((u - .55) / .3)
  const settle = 3 * bounce(u, .66, .07)
  const tilt = -7 * sway + 86 * fall - settle
  const heading = 62 * smooth((u - .24) / .34), back = 20 * sin(tilt * PI / 180)
  p.turn('heart', tilt, heading, 3 * sway)
  p.move('heart', back * sin(heading * PI / 180), 0, back * cos(heading * PI / 180))
  p.turn('head', -4 * sway + 3 * rest, 10 * rest)
  p.turn('jaw', -18 * rest)
  p.turn('arm_left', 10 * sway + 12 * fall - 10 * rest, 0, 14 * fall + 8 * rest)
  p.turn('arm_right', 10 * fall - 18 * rest, 0, -6 * fall - 5 * rest)
  p.turn('hand_right', -6 * rest, 0, 8 * rest)
  for (const s of sides) p.turn('leg_' + side(s), 7 * sway + (s > 0 ? 10 : 4) * rest, 0, s * 5 * rest)
  smoke(p, u, 2, 1 - smooth(u / .5))
  p.land()
 }
}
