import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, fall, hold, strike, spun, hit, death} from '../curves.mjs'

function rotorBlades(box, y, inner, outer, width) {
 for (const s of sides) {
  box('red', s * (2.5 + inner / 2), y, 0, inner, 1, width)
  box('blade', s * (2.5 + inner + outer / 2), y, 0, outer, 1, width)
  box('red', 0, y, s * (2.5 + inner / 2), width, 1, inner)
  box('blade', 0, y, s * (2.5 + inner + outer / 2), width, 1, outer)
 }
}

function build({bone, box}) {
 bone('heart', 0, 20, 0, null)
 box('red+bolt:02', 0, 19, 0, 14, 15, 13)
 box('window', 0, 20.5, -7.5, 13, 11, 2)
 box('guard', 0, 19, 7.3, 10, 10, 2)
 box('navy', 0, 11, 0, 12, 1, 11)
 box('plate', 0, 9.5, 0, 8, 2, 8)
 box('navy', 0, 27, 0, 16, 2, 15)
 box('red', 0, 29, 0, 12, 2, 11)
 box('gold', 0, 30.5, 0, 6, 1, 6)
 box('gold', 0, 26.5, -8.3, 8, 1, 2)
 for (const s of sides) {
  bone('pod_' + side(s), s * 7.5, 19, 1)
  box('guard', s * 9.5, 19, 1, 5, 9, 10)
  box('navy', s * 12.5, 19, 1, 2, 6, 7)
  box('plate', s * 14.5, 19, 1, 2, 4, 5)
  box('gold', s * 9.5, 24, 1, 3, 1, 6)
 }
 bone('rotor', 0, 32, 0)
 box('slate', 0, 32, 0, 8, 2, 8)
 box('gold', 0, 34.5, 0, 4, 3, 4)
 rotorBlades(box, 33.5, 7, 11, 5)
 bone('tag', 0, 8.5, 0)
 box('ink', 0, 7.5, 0, 1, 2, 1)
 box('cream+envelope:13', 0, 4.5, 0, 7, 5, 1)
}

const copter = {
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'collect', length: 2.4, gesture: true}, hit(), death(2)
 ],
 rotor: (p, turns) => p.turn('rotor', 0, 360 * turns),
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 5 * wave(u, .1), 2 * wave(u, .35))
  copter.rotor(p, 3 * u)
  p.turn('tag', 6 * wave(u, .3), 0, 5 * wave(u, .45))
 },
 fly(p, u) {
  p.move('heart', 0, .7 * wave(u, 0, 2))
  p.turn('heart', -14, 0, 3 * wave(u))
  copter.rotor(p, 2 * u)
  for (const s of sides) p.turn('pod_' + side(s), 12)
  p.turn('tag', 22 + 4 * wave(u, .3, 2), 0, -3 * wave(u, .2))
 },
 collect(p, u) {
  const dip = hold(u, 0, .18, .26, .4), rise = hold(u, .28, .42, .72, 1)
  p.move('heart', .4 * rise * wave(u, 0, 16), -3 * dip + 6 * rise)
  p.turn('heart', 0, 360 * smooth((u - .28) / .6))
  copter.rotor(p, 4 * u)
  for (const s of sides) p.turn('pod_' + side(s), 80 * rise)
  p.turn('tag', -10 * dip + 18 * rise * wave(u, .1, 4))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 12 * k, 0, 16 * k)
  copter.rotor(p, u)
  p.turn('tag', -20 * k, 0, 14 * k)
 },
 death(p, u) {
  const drop = fall(u / .45), tip = smooth((u - .4) / .22), rock = wave(u, 0, 5) * strike(u, .68, .16)
  p.turn('heart', 10 * hold(u, 0, .15, .25, .42), 40 * drop, -56 * tip + 4 * rock)
  copter.rotor(p, spun(u, 2, .42))
  p.turn('tag', 0, 0, 40 * tip)
  p.land(drop)
 }
}

export default {
 id: 'pillar_copter',
 story: 'A pillar box that grew a rotor so it could collect from the rooftops. Its slot glows brighter as it fills, and it hums all the way back to the sorting room.',
 role: 'Creature', health: 22, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26,
 egg: ['#b82e2e', '#ffdc44'], build, motion: copter
}
