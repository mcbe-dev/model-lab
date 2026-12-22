import {sides} from '../kit.mjs'
import {wave, lift, breath, unit, smooth, hold, bounce, hit, death, two} from '../beats.mjs'
import {ramps, rim, scarlet, linen} from '../pigments.mjs'
import {spiral} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

const {abs} = Math

function broth(p, u, sway = 1) {
 for (const s of sides) {
  p.turn('whisker_' + side(s), 0, 0, s * 4 * sway * wave(u, .2))
  p.turn('beard_' + side(s), 4 * sway * wave(u, .15 + (s > 0 ? .08 : 0)) + 3, 0, 1.5 * sway * wave(u, .3))
  p.turn('beard_tip_' + side(s), 6 * sway * wave(u, .3 + (s > 0 ? .08 : 0)))
 }
 p.turn('tassel', 5 * sway * wave(u, .2), 0, 6 * sway * wave(u, .35))
}
function plant(p, pitch = 0, yaw = 0, rise = 0) {
 p.turn('arm_left', pitch, yaw)
 p.turn('staff', -pitch, -yaw)
 p.move('staff', 0, rise)
}

export default {
 id: 'noodle_sage',
 story: 'A hermit who answers every question with lunch. The broth in the bowl is older than the mountain road.',
 role: 'Creature', health: 60, collision: {width: 1.2, height: 3.6}, yaw: .36, pitch: .2,
 build({bone, box, drum, gaze}) {
  bone('heart', 0, 20, 0, null)
  box('robe', 0, 28, 0, 12, 13, 8)
  box('noodle', 0, 35.5, 0, 6, 3, 6)
  box('cream', 0, 22, 0, 13, 3, 9)
  box('robe', 0, 16.5, 0, 12, 9, 8)
  for (const s of sides) box('robe', s * 6, 15.5, 0, 2, 13, 10, {roll: s * 14})
  box('robe', 0, 15.5, 5, 12, 13, 2, {pitch: -13})
  box('robe', 0, 15.5, -5, 12, 13, 2, {pitch: 13})
  bone('stole', 0, 22, -6)
  box('stole', 0, 14.5, -7.8, 9, 15, 0)

  for (const s of sides) {
   bone('leg_' + side(s), s * 3.3, 11, 0)
   box('bark', s * 3.3, 6, 0, 5, 10, 6)
   box('cream', s * 3.3, 1.5, -1.4, 6, 3, 8)
  }
  bone('arm_right', -6, 33, 0)
  box('wide_sleeve', -11, 29, 0, 11, 8, 9, {roll: 35})
  box('cream', -15.4, 26, 0, 3, 11, 11, {roll: 35})
  box('paw', -18, 24, 0, 5, 5, 5, {roll: 35})
  bone('arm_left', 6, 33, 0)
  box('wide_sleeve', 11, 30, -1, 11, 8, 9, {roll: -22})
  box('cream', 16, 28, -1, 3, 11, 11, {roll: -22})
  box('paw', 18.6, 27, -1, 5, 5, 5, {roll: -22})
  bone('staff', 22.5, 26, -1.5, 'arm_left')
  box('cream', 22.5, 26, -1.5, 5, 5, 5)
  box('chopstick', 22.5, 33, -1.5, 3, 66, 3)
  box('chopstick', 26, 56, -1.5, 3, 24, 3, {roll: -16})
  box('scarlet', 23.5, 45, -1.5, 7, 3, 5, {roll: 7})
  box('scarlet', 23.7, 48.4, -1.5, 8, 3, 5, {roll: -5})
  bone('tassel', 27, 44, -1.5, 'staff')
  box('scarlet', 27, 42.5, -1.5, 2, 4, 2)
  box('gold', 27, 39.5, -1.5, 3, 3, 3)
  box('ribbon', 27, 34, -1.5, 4, 8, 0)
  box('ribbon', 27, 34, -1.5, 0, 8, 4)

  bone('head', 0, 36.5, 0)
  drum('porcelain', 0, 38, 0, 14, 3)
  drum('porcelain', 0, 41.4, 0, 22, 4)
  drum('bowl', 0, 48.5, 0, 30, 11)
  drum('porcelain', 0, 54.5, 0, 32, 2)
  drum('broth', 0, 55.8, 0, 28, 1)
  box('visage', 0, 48, -15.2, 14, 8, 1)
  const strands = [[-9, 57, -6, 4, 4, 9, 30], [-4, 58, -9, 12, 3, 3, 8], [-11, 58, 2, 3, 4, 9, 10], [-5, 59, -4, 11, 3, 3, -24], [-6, 60, 0, 3, 3, 12, 50], [1, 59, 1, 13, 3, 3, 35],
   [2, 57.5, -11, 8, 3, 3, -12], [10, 57, 4, 3, 4, 9, -15], [5, 58.5, 7, 11, 3, 3, 14], [-3, 58, 10, 10, 3, 3, -10], [12, 57, -2, 3, 3, 7, 18], [-1, 60.5, 4, 3, 3, 10, -30]]
  for (const [x, y, z, w, h, d, yaw] of strands) box('noodle', x, y, z, w, h, d, {yaw})
  for (const [x, y, z, roll, pitch] of [[-7, 63, 5, 14, 0], [-3, 65, 6, -4, 8], [1, 63, 8, -16, 0], [-5, 62, 9, 8, -10]]) box('scallion', x, y, z, 4, 8, 4, {roll, pitch})
  for (const [w, d] of [[13, 9], [9, 13]]) box('eggwhite', 7, 61.5, -6, w, 2, d, {pitch: -38, yaw: -10})
  box('yolk', 7, 62.4, -6.8, 6, 2, 5, {pitch: -38, yaw: -10})
  gaze('head', 4, 48, -15.8, {lid: 'iron'})
  for (const s of sides) {
   bone('whisker_' + side(s), s * 2, 43.4, -16.6, 'head')
   box('noodle', s * 4.4, 42.6, -16.8, 8, 3, 3, {roll: -s * 18})
   box('noodle', s * 10, 39.6, -16.8, 7, 3, 3, {roll: -s * 36})
   box('noodle', s * 15, 38.6, -16.8, 6, 3, 3, {roll: s * 16})
   box('noodle', s * 18, 41, -16.8, 3, 5, 3, {roll: -s * 8})
   bone('beard_' + side(s), s * 2.4, 41.5, -16.4, 'head')
   box('noodle', s * 2.4, 35.5, -16.4, 3, 12, 2)
   bone('beard_tip_' + side(s), s * 2.4, 30, -16.4, 'beard_' + side(s))
   box('noodle', s * 2.4, s > 0 ? 24 : 26, -16.4, 3, s > 0 ? 12 : 8, 2)
  }
 },
 coats: {
  stole(f) {
   const {x, y} = f
   if (rim(f) === 0) return ramps.linen[y % 4 ? 5 : 4]
   if (x > 1 && x < 7 && (spiral(x - 2, y - 2) || spiral(x - 2, y - 8, 5, true))) return ramps.scarlet[y < 8 ? 4 : 3]
   return linen(f)
  },
  wide_sleeve(f) {
   const {x, y, side} = f
   if ((side === 1 || side === 3) && y > 1 && y < 5 && x > 3 && x < 8 && (y === 2 || x === 7)) return ramps.linen[4]
   return scarlet(f)
  },
  bowl(f) {
   const {x, y, W, side} = f
   if ((side === 1 || side === 3) && W === 12 && x > 2 && x < 10 && y > 1 && y < 9 && spiral(x - 3, y - 2, 7)) return ramps.scarlet[y < 5 ? 4 : 3]
   return linen(f)
  },
  visage(f) {
   return f.side !== 1 || rim(f) === 0 ? ramps.iron[(f.x + f.y) % 3 ? 1 : 2] : ramps.iron[(f.x * 3 + f.y) % 5 ? 0 : 1]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true, settle: ['heart']},
   {key: 'lunge', length: 1.8, trigger: true, settle: ['heart']}, {key: 'tap', length: 2.6, gesture: true}, hit(), death(2.6)
  ],
  idle(p, u, t) {
   broth(p, u)
   p.squat(two, .4 * breath(u))
   p.move('staff', 0, .4 * breath(u))
   p.turn('head', 1.2 * wave(u, .1), 5 * wave(u, .2), 1.5 * wave(u))
   p.turn('arm_right', 5 * wave(u, .1), 0, -3 * breath(u))
   p.turn('stole', 2 * breath(u))
   p.blink(t, 1, 2.6, 2.9)
  },
  walk(p, u) {
   broth(p, u, 1.6)
   p.turn('heart', -2, 3 * wave(u), 1.5 * wave(u, .25))
   p.turn('head', 2, -3 * wave(u), -1.5 * wave(u, .25))
   for (const s of sides) {
    const delay = s > 0 ? 0 : .5
    p.turn('leg_' + side(s), 20 * wave(u, delay))
    p.move('leg_' + side(s), 0, 1 * lift(u, delay))
   }
   p.turn('stole', 8 * abs(wave(u)))
   p.turn('arm_right', 14 * wave(u))
   plant(p, 7 * wave(u, .5), 0, 2 + 2 * lift(u, .5))
  },
  lunge(p, u) {
   const wind = hold(u, 0, .3, .38, .48), thrust = hold(u, .38, .5, .62, 1), level = hold(u, .04, .28, .66, .96)
   broth(p, u, .6)
   p.move('heart', 0, 0, 4 * wind - 9 * thrust)
   p.turn('heart', 3 * wind - 7 * thrust, -14 * wind + 10 * thrust)
   p.turn('head', -2 * wind + 6 * thrust, 12 * wind - 9 * thrust)
   p.turn('arm_left', 8 * level + 20 * thrust, -10 * level)
   p.turn('staff', -82 * level - 12 * thrust, 10 * level)
   p.move('staff', 0, 0, 4 * wind - 4 * thrust)
   p.turn('arm_right', -14 * thrust, 0, -10 * level)
   p.turn('leg_left', -3 * wind + 22 * thrust)
   p.turn('leg_right', -3 * wind - 12 * thrust)
   p.turn('stole', 10 * thrust)
   for (const s of sides) p.turn('beard_' + side(s), 10 * wind - 7 * thrust)
  },
  tap(p, u, t) {
   const raise = hold(u, .06, .24, .28, .34) + hold(u, .4, .52, .56, .62), knock = bounce(u, .35, .04) + bounce(u, .63, .04)
   const jolt = hold(u, .34, .37, .4, .55) + hold(u, .62, .65, .7, .9)
   broth(p, u, .5)
   plant(p, 12 * raise, 0, 5 * raise)
   p.turn('head', 3 * raise - 4 * jolt, -8 * hold(u, .05, .2, .7, .95))
   p.squat(two, .8 * knock)
   p.move('staff', 0, .8 * knock)
   for (const s of sides) {
    p.turn('whisker_' + side(s), 0, 0, s * 16 * jolt)
    p.turn('beard_' + side(s), 8 * jolt)
    p.turn('beard_tip_' + side(s), 12 * jolt)
   }
   p.turn('tassel', 0, 0, 18 * jolt * wave(u, 0, 5))
   p.blink(t, .91, 1.64)
  },
  hit(p, u) {
   const k = breath(u)
   broth(p, 0)
   p.turn('head', 5 * k, 6 * k)
   p.squat(two, .5 * k)
   p.move('staff', 0, .5 * k)
   p.turn('arm_right', 12 * k)
   for (const s of sides) p.turn('whisker_' + side(s), 0, 0, s * 14 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const wobble = hold(u, 0, .14, .18, .3), fall = unit((u - .18) / .36) ** 2, thud = bounce(u, .6, .06)
   broth(p, 0)
   p.turn('heart', -6 * wobble + 76 * fall - 4 * thud)
   p.turn('head', -4 * wobble)
   p.turn('arm_left', 0, 0, 10 * fall)
   p.turn('staff', 6 * fall, 0, -10 * fall)
   p.turn('arm_right', -10 * fall, 0, -12 * fall)
   for (const s of sides) {
    p.turn('leg_' + side(s), s * 5 * fall)
    p.turn('beard_' + side(s), -5 * fall, 0, s * 10 * fall)
    p.turn('whisker_' + side(s), 0, 0, -s * 6 * fall)
   }
   p.turn('tassel', -60 * fall)
   p.shut(smooth((u - .46) / .14))
  }
 }
}
