import {sides} from '../kit.mjs'
import {wave, lift, breath, smooth, drop, hold, bounce, hit, death, recoil} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, asin, PI, max, min} = Math

export function model(creature) {
 const {bone, box} = creature('hammer_heron', {
  story: 'A wading bird that stands in the quench trough and strikes with a beak shaped like a set hammer. The face stays red from the last blow.',
  role: 'Creature', health: 22, collision: {width: .9, height: 2.6}, yaw: .72, pitch: .16
 })
 bone('heart', 0, 22, 3, null)
 box('iron', 0, 25, 3, 10, 9, 15)
 box('red', 0, 23, -4.5, 8, 5, 2)
 box('steel', 0, 26.5, 13, 6, 3, 6, {pitch: 18})
 box('ivory', 0, 25, 16, 4, 2, 4, {pitch: 24})
 for (const s of sides) {
  box('red', s * 5.5, 26, 4, 2, 7, 13)
  box('stripes', s * 5.8, 23, 11, 2, 3, 6)
  box('red', s * 2.5, 18.5, 4, 3, 5, 4)
 }

 bone('neck', 0, 28, -4)
 box('iron', 0, 32, -5, 4, 9, 4)
 box('red', 0, 30, -5, 5, 3, 5)
 bone('head', 0, 36, -5, 'neck')
 box('iron', 0, 38.5, -5.5, 6, 6, 7)
 box('red', 0, 42, -4, 4, 2, 6)
 box('ivory', 0, 42.5, 1, 2, 3, 6, {pitch: 20})
 for (const s of sides) box('eye', s * 1.8, 39.5, -9.3, 2, 2, 1)
 bone('beak', 0, 37.5, -9, 'head')
 box('steel', 0, 37.5, -13.5, 2, 2, 9)
 box('slate', 0, 37.5, -19.5, 4, 5, 4)
 box('plate', 0, 37.5, -19.5, 5, 2, 5)
 box('lava', 0, 34.5, -19.5, 3, 1, 3)

 for (const s of sides) {
  bone('leg_' + side(s), s * 2.5, 21, 4)
  box('steel', s * 2.5, 14.5, 4, 2, 9, 2)
  bone('shin_' + side(s), s * 2.5, 10, 4, 'leg_' + side(s))
  box('ivory', s * 2.5, 10, 4, 3, 3, 3)
  box('steel', s * 2.5, 5.5, 4, 2, 8, 2)
  bone('foot_' + side(s), s * 2.5, 1.5, 4, 'shin_' + side(s))
  box('slate', s * 2.5, 1, 3, 3, 2, 5)
  box('ivory', s * 2.5, .5, -.5, 4, 1, 3)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.8, loop: true},
  {key: 'strike', length: 2.4, gesture: true}, hit, death(2.2)
 ],
 stance(p, pitch) {
  p.turn('heart', pitch)
  for (const s of sides) p.turn('leg_' + side(s), -pitch)
 },
 idle(p, u) {
  p.turn('neck', 3 * wave(u, .1), 6 * wave(u))
  p.turn('head', -2 * wave(u, .2), 5 * wave(u, .05))
  p.turn('beak', 2 * lift(u, .3, 2) ** 4)
  p.move('heart', 0, -.3 * breath(u))
  for (const s of sides) p.move('leg_' + side(s), 0, .3 * breath(u))
 },
 walk(p, u) {
  // A wading gait solved as a two-bone leg. The planted foot stays flat and
  // slides back at ground speed, then rolls onto its toes. The swinging foot
  // curls and rises under the backward-pointing ankle, then reaches forward
  // and flattens before it lands. The head holds still against the ground
  // and thrusts forward once per step.
  const {cycle, duty, stride, crouch} = motion.gait
  const speed = stride / (duty * cycle)
  const bob = -crouch + .35 * cos(4 * PI * (u - duty / 2))
  p.move('heart', 0, bob)
  p.turn('heart', 0, 0, 1.2 * wave(u, duty / 2 - .25))
  for (const s of sides) {
   const phase = ((u + (s > 0 ? 0 : .5)) % 1 + 1) % 1
   const [z, y, curl] = motion.step(phase)
   motion.reach(p, side(s), [4, 21 + bob], [z, y], curl)
  }
  const half = (2 * u + 1 - duty / 2 + .3) % 1, thrust = .3
  const back = speed * cycle / 2 * (1 - thrust)
  const drift = half < thrust ? back * (1 - smooth(half / thrust)) : back * (half - thrust) / (1 - thrust)
  // The head pivot sits 8 up and 1 forward from the neck pivot.
  const lean = -14 * PI / 180, offset = Math.atan2(1, 8), arm = Math.hypot(1, 8)
  const angle = offset + asin(sin(lean - offset) + (drift - back / 2) / arm)
  const rise = arm * (cos(lean - offset) - cos(angle - offset))
  p.turn('neck', angle * 180 / PI)
  p.move('neck', 0, rise - bob)
  p.turn('head', -angle * 180 / PI)
  p.turn('beak', 1.5 * bounce(half, .05, .1))
 },
 gait: {cycle: 1.8, duty: .62, stride: 10, lift: 6.5, crouch: 1.3},
 step(phase) {
  // Returns the ankle target in model space and the absolute foot pitch.
  const {duty, stride, lift} = motion.gait, front = 4 - stride / 2, rear = 4 + stride / 2
  const roll = 22, toe = [-1.5, -6]
  const tip = (z, angle) => {
   const a = angle * PI / 180
   return [z - (sin(a) * toe[0] + cos(a) * toe[1]) + toe[1], 0 - (cos(a) * toe[0] - sin(a) * toe[1])]
  }
  if (phase < duty) {
   const t = phase / duty, z = front + stride * t
   const angle = -roll * smooth((t - .78) / .22)
   if (!angle) return [z, 1.5, 0]
   return [...tip(z, angle), angle]
  }
  const t = (phase - duty) / (1 - duty)
  const [z0, y0] = tip(rear, -roll)
  const carry = smooth((t - .12) / .78)
  const z = z0 + (front - z0) * carry
  const y = y0 + (1.5 - y0) * smooth(t / .9) + lift * sin(PI * min(1, t / .92)) ** 1.2
  const angle = -roll - 34 * hold(t, .08, .3, .45, .75) + (roll + 8) * smooth((t - .4) / .4) - 8 * smooth((t - .85) / .15)
  // Keep the heel and the toe tip above the floor while the foot turns.
  const a = angle * PI / 180, floor = max(1.5 * cos(a) + 1.5 * sin(a), 1.5 * cos(a) - 6 * sin(a))
  return [z, max(y, floor), angle]
 },
 reach(p, name, [hz, hy], [az, ay], foot) {
  const upper = 11, lower = 8.5
  const dz = az - hz, dy = ay - hy, d = min(upper + lower - .01, Math.hypot(dz, dy))
  const aim = Math.atan2(-dz, -dy)
  const hip = Math.acos((upper ** 2 + d ** 2 - lower ** 2) / (2 * upper * d))
  const knee = Math.acos((lower ** 2 + d ** 2 - upper ** 2) / (2 * lower * d))
  const thigh = (aim - hip) * 180 / PI, shin = (aim + knee) * 180 / PI
  p.turn('leg_' + name, thigh)
  p.turn('shin_' + name, shin - thigh)
  p.turn('foot_' + name, max(-80, foot - shin))
 },
 strike(p, u) {
  const k = hold(u, .04, .2, .8, .96)
  const taps = k * hold(u, .2, .26, .74, .8)
  const blow = taps * (1 - lift(u, .05, 3) ** 2)
  const raise = 20 * k * (1 - taps) + 26 * taps * (1 - blow)
  motion.stance(p, -18 * k - 12 * blow)
  p.turn('neck', raise - 40 * blow, 0)
  p.turn('head', -10 * k + 4 * raise / 26 - 30 * blow)
  p.turn('beak', -4 * blow)
  for (const s of sides) p.turn('shin_' + side(s), 6 * k)
  p.land(1, /foot_/)
 },
 hit(p, u) {
  const k = recoil(u)
  motion.stance(p, 10 * k)
  p.turn('neck', 22 * k, 10 * k)
  p.turn('head', -12 * k, 8 * k)
  p.turn('beak', 6 * k)
  p.land(1, /foot_/)
 },
 death(p, u) {
  const sway = hold(u, 0, .12, .2, .34), knees = drop((u - .16) / .26), fall = drop((u - .34) / .3), rest = smooth((u - .6) / .3)
  p.turn('heart', 6 * sway - 10 * knees, 0, -82 * fall + 4 * bounce(u, .66, .07))
  for (const s of sides) {
   p.turn('leg_' + side(s), 8 * sway - 38 * knees - (s > 0 ? 6 : 20) * rest)
   p.turn('shin_' + side(s), 84 * knees - 26 * rest)
   p.turn('foot_' + side(s), -40 * knees + 20 * rest)
  }
  p.turn('neck', 14 * sway - 20 * knees + 30 * rest, 0, 12 * rest)
  p.turn('head', -10 * sway - 14 * rest, 10 * rest)
  p.turn('beak', -6 * rest)
  p.land()
 }
}
