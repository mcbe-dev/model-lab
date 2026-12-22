import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, smooth, fall, hold, strike, hit, death} from '../curves.mjs'

function build({bone, box}) {
 bone('heart', 0, 24, 0, null)
 box('slate', 0, 22.5, 0, 11, 3, 9)
 box('navy', 0, 30, 0, 12, 12, 10)
 box('window', 0, 30.5, -5.5, 10, 9, 2)
 box('guard', 0, 36.5, 0, 13, 1, 11)
 box('stripes', 0, 25, -5.3, 12, 2, 1)
 box('cream+airmail:0123', 0, 30, 5.5, 8, 8, 1)
 box('plate', -6.5, 30, 0, 1, 7, 7)
 box('gold', 0, 38, 2, 2, 2, 2)
 bone('key', 0, 38, 2)
 box('gold', 0, 38.5, -1, 1, 1, 6)
 box('ink', 0, 39, -4.5, 2, 2, 2)
 bone('reel', 8, 31, 0)
 box('gold', 7, 31, 0, 2, 2, 2)
 box('blade', 8.5, 31, 0, 1, 9, 3)
 box('blade', 8.5, 31, 0, 1, 3, 9)
 box('cream', 8.5, 31, 0, 1, 7, 7, {pitch: 45})
 for (const s of sides) {
  bone('leg_' + side(s), s * 4, 21, 0)
  box('navy', s * 4, 17, 0, 4, 8, 4)
  box('red', s * 4, 13.5, 0, 5, 2, 5)
  bone('shin_' + side(s), s * 4, 13, 0, 'leg_' + side(s))
  box('gold', s * 4, 7.5, 0, 2, 11, 2)
  box('plate', s * 4, 1.5, -1, 5, 3, 7)
  box('ink', s * 4, 1, -5, 5, 2, 1)
 }
}

const stilts = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true},
  {key: 'tap', length: 2.6, gesture: true}, hit(), death(2.2)
 ],
 knees(p, bend) {
  for (const s of sides) {
   p.turn('leg_' + side(s), bend)
   p.turn('shin_' + side(s), -2 * bend)
  }
 },
 idle(p, u) {
  stilts.knees(p, 4 * breath(u))
  p.turn('heart', wave(u, .3), 4 * wave(u, .1), wave(u, .45))
  p.turn('reel', 360 * u)
  p.land(1, /shin_/)
 },
 walk(p, u) {
  p.turn('heart', 0, 4 * wave(u), 3 * wave(u, .25))
  for (const s of sides) {
   const delay = s > 0 ? 0 : .5, up = lift(u, delay)
   p.turn('leg_' + side(s), 24 * wave(u, delay) + 14 * up)
   p.turn('shin_' + side(s), -30 * up)
  }
  p.turn('reel', 360 * u)
  p.land(1, /shin_/)
 },
 tap(p, u) {
  const k = hold(u, .06, .2, .72, .88), taps = k * lift(u, 0, 12)
  stilts.knees(p, 8 * hold(u, 0, .12, .16, .3))
  p.turn('heart', -4 * k, 0, 1.2 * k * wave(u, 0, 8))
  p.turn('key', -16 * taps)
  p.turn('reel', 360 * u + 720 * smooth((u - .1) / .7))
  p.land(1, /shin_/)
 },
 hit(p, u) {
  const k = breath(u)
  stilts.knees(p, 9 * k)
  p.turn('heart', 7 * k, -5 * k)
  p.turn('key', -10 * k)
  p.land(1, /shin_/)
 },
 death(p, u) {
  const buckle = smooth(u / .3), drop = fall((u - .25) / .32), rest = strike(u, .6, .07)
  stilts.knees(p, 22 * buckle - 12 * drop)
  p.turn('heart', -6 * hold(u, 0, .1, .18, .3) - 82 * drop + 3 * rest, 25 * drop)
  for (const s of sides) p.turn('leg_' + side(s), 14 * drop)
  p.turn('key', 20 * drop)
  p.land()
 }
}

export default {
 id: 'telegraph_stilts',
 story: 'A telegraph cabinet on two piston legs. It walks the length of the quay reading the tape aloud, and taps out a reply before anyone has asked for one.',
 role: 'Creature', health: 30, collision: {width: 1, height: 2.6}, yaw: .6, pitch: .2,
 egg: ['#29596f', '#f7c944'], build, motion: stilts
}
