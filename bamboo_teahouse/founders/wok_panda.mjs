import {sides} from '../kit.mjs'
import {wave, lift, breath, unit, smooth, hold, arc, bounce, hit, death, two} from '../beats.mjs'
import {ramps, rim, shade, solid, gold, scarlet, linen, fur} from '../pigments.mjs'
import {blossom, spiral, stamp, bun} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, abs, PI} = Math

const dice = Array.from({length: 8}, (_, i) => 'dice_' + i)
const lanes = [1, 5, 7, 0, 4, 6, 3, 2]
function tilt(p, pitch) {
 p.turn('wok', pitch)
 p.move('wok', 0, .07 * abs(pitch))
}
function chef(p, u, sway = 1) {
 tilt(p, -13)
 p.move('jaw', 0, -1.2)
 for (const s of sides) p.turn('knot_' + side(s), 4 * sway * wave(u, .2) + 4, 0, s * 3 * sway * wave(u, .3))
}

export default {
 id: 'wok_panda',
 story: 'The head chef of the teahouse keeps one paw on the hip and one under the wok. Nobody has ever seen a carrot hit the floor.',
 role: 'Boss', health: 320, collision: {width: 2.6, height: 4.8}, yaw: .34, pitch: .2,
 build({bone, box, drum, wall, gaze}) {
  bone('heart', 0, 17, 0, null)
  box('jacket', 0, 30, 0, 28, 22, 20)
  box('linen', 0, 16.5, 0, 27, 7, 19)
  box('scarlet', 0, 20.5, 0, 30, 3, 22)
  box('gold', 0, 41, 0, 22, 2, 18)
  box('fur', 0, 42.5, -1, 18, 4, 14)
  box('gold', -3, 35, -10.6, 8, 2, 2)
  box('gold', -3, 28, -10.6, 8, 2, 2)
  box('linen', 0, 23, 11.5, 7, 6, 4)
  for (const s of sides) box('jade', s * 13, 20.5, -10.4, 5, 5, 4)
  for (const s of sides) {
   bone('knot_' + side(s), s * 13, 18, -12)
   box('ribbon', s * 13, 13.5, -12.4, 5, 10, 0)
  }
  bone('apron', 0, 19.5, -11.5)
  box('apron', 0, 12, -11.9, 20, 15, 1)

  for (const s of sides) {
   bone('leg_' + side(s), s * 8, 14, 0)
   box('fur', s * 8.5, 9.5, 0, 13, 11, 14)
   box('fur', s * 8.5, 3, -1, 14, 6, 17)
   for (let i = -1; i < 2; i++) box('toe', s * 8.5 + i * 4.5, 2, -10, 4, 4, 3)
  }

  for (const s of sides) {
   bone('sleeve_' + side(s), s * 13, 39, 0)
   box('sleeve', s * 18, 36.5, 0, 13, 12, 17, {roll: -s * 20})
  }
  bone('arm_right', -16, 37, 0)
  box('fur', -21.5, 28, 1, 11, 15, 12, {roll: -8})
  bone('forearm_right', -23, 22, 1, 'arm_right')
  box('fur', -20.5, 21.5, -6, 10, 10, 18, {yaw: -25})
  box('paw', -16, 21.5, -16, 12, 11, 8, {yaw: -25})
  bone('arm_left', 16, 37, 0)
  box('fur', 21.5, 29.5, -1, 11, 13, 12, {roll: 8})
  bone('forearm_left', 23, 25.5, -2, 'arm_left')
  box('fur', 25, 25.5, -11, 10, 10, 20, {yaw: -8})
  box('paw', 27, 28, -24, 13, 9, 12)

  bone('wok', 27, 33, -24, 'forearm_left')
  drum('iron', 27, 34, -24, 14, 2)
  wall('iron', 27, 34, -24, 6, 8, 2, 58)
  wall('wok', 27, 38, -24, 12.6, 8, 2, 28)
  drum('iron', 27, 38, -24, 22, 1)
  for (const s of sides) box('iron', 27 + s * 18.5, 43, -24, 4, 2, 7)
  const diced = [[-6, -5, 'carrot'], [1, -7, 'scallion'], [7, -3, 'carrot'], [-7, 3, 'scallion'], [0, 0, 'carrot'], [6, 5, 'scallion'], [-1, 7, 'carrot'], [-3, -1, 'scallion']]
  diced.forEach(([x, z, paint], i) => {
   bone('dice_' + i, 27 + x, 40.5, z - 24, 'wok')
   if (paint === 'carrot') box(paint, 27 + x, 40.5, z - 24, 4, 4, 4, {yaw: i * 23})
   else box(paint, 27 + x, 40.7, z - 24, 3, 3, 6, {yaw: i * 31, pitch: 14})
  })

  bone('head', 0, 43, -1)
  box('panda', 0, 54, -3, 26, 20, 22)
  box('linen', 0, 51.5, -15.4, 12, 5, 3)
  box('nose', 0, 53, -17.2, 6, 3, 2)
  gaze('head', 6.5, 56, -14, {lid: 'fur'})
  bone('jaw', 0, 49, -14, 'head')
  box('linen', 0, 47.5, -15.2, 10, 3, 3)
  box('tongue', 0, 48.7, -15.6, 6, 1, 3)
  for (const s of sides) {
   bone('ear_' + side(s), s * 11, 63, 0, 'head')
   box('ear', s * 13.4, 66, 0, 9, 9, 5)
  }
  bone('hat', 0, 64, -3, 'head')
  box('hatband', 0, 67.4, -3, 18, 7, 17)
  box('pleat', 0, 73.5, -3, 17, 6, 16)
  box('linen', -7, 80, -3, 12, 10, 15, {roll: 10})
  box('linen', 7, 80.5, -2, 12, 11, 15, {roll: -10})
  box('linen', 0, 82.5, -4, 12, 12, 18)
  box('linen', 0, 80, 3, 16, 10, 8)
 },
 coats: {
  jacket(f) {
   const {x, y, side, H} = f
   if (side === 1) {
    if (x === 9 || x === 10) return gold(f)
    if (x === 11) return ramps.ink[y % 3 ? 1 : 2]
    if (x > 11 && x < 21) {
     const button = (x === 16 || x === 17) && (y % 7 === 3 || y % 7 === 4)
     return button ? ramps.wood[y % 7 === 3 ? 4 : 2] : linen(f)
    }
    if (x === 21) return ramps.scarlet[1]
   }
   if (side === 3 && blossom(x, y - 1, f.W, H, 9)) return gold(f)
   return side === 4 && rim(f) < 2 ? gold(f) : scarlet(f)
  },
  sleeve(f) {
   const {x, y, W, H, side} = f
   if (side < 4) {
    if (y >= H - 2) return gold(f)
    const X = Math.floor(Math.abs(x + .5 - W / 2)), top = y - 3
    return top >= 0 && top < 5 && (X + top) % 4 < 1 && X < 5 ? gold(f) : scarlet(f)
   }
   return rim(f) === 0 ? gold(f) : scarlet(f)
  },
  apron(f) {
   const {x, y, W, side} = f
   if (side !== 1 && side !== 3) return gold(f)
   if (y < 2) return scarlet(f)
   if (Math.min(x, W - 1 - x, f.H - 1 - y) < 2) return gold({...f, y: y + 1})
   return side === 1 && stamp(bun, x, y, W, 4) ? shade('dough', 4, {...f, y: y + 2}) : scarlet(f)
  },
  wok(f) {
   const {x, y, W, H, side} = f
   if (side === 1 && W > 6) {
    if (y === 0) return ramps.iron[4]
    if (y === H - 1) return x % 5 ? ramps.gold[1] : ramps.gold[2]
    const turn = Math.floor(x / 7) % 2
    if (y < 6 && x % 7 < 5 && spiral(x % 7, y - 1, 5, turn)) return ramps.scarlet[y < 3 ? 4 : 3]
   }
   return solid('iron', side === 3 ? 1 : 2)(f)
  },
  panda(f) {
   const {side, x, y, W} = f
   if (side === 1) {
    const X = Math.abs(x + .5 - W / 2)
    if (X > 3.4 + (y > 9 ? .8 : 0) && X < 10.6 + (y > 8 ? 1 : 0) && y > 3 && y < 14 && !(y === 4 && X > 8) && !(y === 13 && X < 5.5)) return fur({...f, y: y + 1})
    if (X < 5 && y > 14 && y < 18) return ramps.pink[0]
   }
   return linen(f)
  },
  ear(f) {
   return f.side === 1 && rim(f) > 1 ? ramps.ink[(f.x + f.y) % 4 ? 1 : 0] : shade('ink', 3, f)
  },
  hatband(f) {
   const {x, y, W, side} = f
   if (side > 3) return linen(f)
   if (y < 2 || y === 6) return scarlet({...f, y: y + 1})
   const X = Math.abs(x + .5 - W / 2)
   return X % 6 > 2 && X % 6 < 5 && y > 2 && y < 5 ? ramps.scarlet[3] : gold({...f, y: 2})
  },
  pleat: f => f.side < 4 && f.x % 4 === 3 ? ramps.linen[2 + f.y % 2] : linen(f)
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true, settle: ['heart']},
   {key: 'slam', length: 1.8, trigger: true, settle: ['heart']}, {key: 'fling', length: 2.4, trigger: true, settle: ['heart']},
   {key: 'toss', length: 2.6, gesture: true}, hit(), death(2.8)
  ],
  idle(p, u, t) {
   chef(p, u)
   p.squat(two, .5 * breath(u))
   p.turn('head', 1.5 * wave(u, .1), 4 * wave(u, .2), 3 * wave(u))
   p.move('jaw', 0, -.8 * breath(2 * u))
   p.turn('forearm_left', 3 * wave(u, .1))
   tilt(p, -3 * wave(u, .1))
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 8 * bounce(u, .62, .03))
   p.blink(t, 1.2, 1.5, 3.1)
  },
  walk(p, u) {
   chef(p, u, 2)
   p.turn('heart', 0, 4 * wave(u, .25), 4 * wave(u))
   p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u, .25), -3 * wave(u))
   for (const s of sides) {
    const delay = s > 0 ? 0 : .5
    p.turn('leg_' + side(s), 13 * wave(u, delay))
    p.move('leg_' + side(s), 0, .6 * lift(u, delay))
   }
   p.turn('apron', 13 * abs(wave(u)))
   p.turn('arm_left', 3 * wave(u, .1, 2))
   tilt(p, -3 * wave(u, .1, 2))
  },
  slam(p, u) {
   const wind = hold(u, 0, .34, .42, .54), smash = hold(u, .42, .54, .66, 1)
   chef(p, u)
   p.turn('heart', 5 * wind - 12 * smash, -16 * wind + 16 * smash)
   p.turn('head', -2 * wind + 10 * smash, 12 * wind - 12 * smash)
   p.move('jaw', 0, -1.6 * (wind + smash))
   p.turn('arm_left', 16 * wind - 10 * smash, -22 * wind)
   p.turn('forearm_left', 16 * wind - 13 * smash, -8 * wind)
   tilt(p, -26 * wind + 28 * smash)
   p.turn('apron', 8 * smash)
   for (const s of sides) p.turn('leg_' + side(s), -5 * wind + 12 * smash, 16 * wind - 16 * smash)
   dice.forEach((name, i) => p.move(name, 0, (4 + i % 3 * 2) * arc((u - .52 - i * .006) / .2)))
  },
  fling(p, u) {
   const wind = hold(u, 0, .22, .28, .38), push = hold(u, .28, .38, .5, .72)
   chef(p, u)
   p.turn('heart', 4 * wind - 7 * push, -8 * wind + 8 * push)
   p.turn('head', 4 * push, 8 * wind - 8 * push)
   p.move('jaw', 0, -1.8 * push)
   p.turn('forearm_left', -8 * wind + 14 * push)
   tilt(p, 14 * wind - 14 * push)
   for (const s of sides) p.turn('leg_' + side(s), -4 * wind + 7 * push)
   dice.forEach((name, i) => {
    const t = unit((u - .33 - i * .012) / .5), out = sin(PI * t)
    p.move(name, (lanes[i] - 3.5) * 8 * out * smooth(t * 3), 26 * out ** .6, -78 * smooth((t - .06) / .5) * (1 - smooth((t - .46) / .46)))
    p.turn(name, -720 * t)
   })
  },
  toss(p, u) {
   const dip = hold(u, .02, .16, .18, .26), up = hold(u, .18, .27, .34, .5), caught = hold(u, .68, .75, .78, .95)
   chef(p, u)
   p.squat(two, 1.2 * dip + .8 * caught)
   p.turn('forearm_left', -9 * dip + 12 * up - 6 * caught)
   tilt(p, 7 * dip - 8 * up + 5 * caught)
   const watch = hold(u, .22, .36, .6, .78)
   p.turn('head', 9 * watch, -11 * hold(u, .05, .3, .66, .95))
   p.move('jaw', 0, -1.6 * watch)
   dice.forEach((name, i) => {
    const t = (u - .25 - i * .008) / (.4 + i % 3 * .03)
    p.move(name, 0, (30 + i % 3 * 9) * arc(t))
    p.turn(name, 360 * smooth(t), 0)
   })
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 9 * caught)
  },
  hit(p, u) {
   const k = breath(u)
   chef(p, u)
   p.turn('heart', 3 * k)
   p.turn('head', 5 * k, 7 * k)
   for (const leg of two) p.turn(leg, -3 * k)
   tilt(p, -4 * k)
   p.move('jaw', 0, -1.4 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const sway = hold(u, 0, .16, .2, .34), fall = unit((u - .2) / .34) ** 2, thud = bounce(u, .62, .07)
   const pitch = 86 * fall - 5 * thud, yaw = -64 * smooth((u - .26) / .3)
   chef(p, u, 0)
   p.turn('heart', -6 * sway + pitch)
   p.turn('head', -4 * sway - 2 * fall, 0, 7 * smooth((u - .55) / .2))
   p.turn('forearm_left', 0, yaw)
   p.turn('wok', 13 * fall - pitch, -yaw)
   p.move('wok', -7.6 * fall, -5 * fall, -3.7 * fall - 5 * arc(fall))
   for (const s of sides) p.turn('knot_' + side(s), -6 * fall)
   p.turn('leg_right', 12 * fall)
   p.turn('leg_left', 5 * fall)
   p.turn('apron', 12 * fall)
   p.move('jaw', 0, -1.4 * smooth(u / .2))
   p.shut(smooth((u - .5) / .14))
  }
 }
}
