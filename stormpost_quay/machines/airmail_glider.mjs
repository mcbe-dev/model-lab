import {sides} from '../kit.mjs'
import {wave, breath, smooth, fall, hold, strike, spun, hit, death} from '../curves.mjs'

function build({bone, box}) {
 bone('heart', 0, 20, 0, null)
 box('red+bolt:02', 0, 20, 1, 10, 9, 18)
 box('window', 0, 20.5, -8.5, 9, 8, 2)
 box('navy', 0, 25.5, -1, 8, 2, 9)
 box('gold', 0, 26.8, -1, 4, 1, 5)
 box('cream+airmail:45:1', 0, 20.5, 0, 36, 1, 8)
 for (const s of sides) {
  box('gold', s * 18.5, 20.5, 0, 1, 3, 8)
  box('ink', s * 3, 14.5, -3, 1, 2, 1)
  box('slate', s * 3, 12.5, -3, 2, 3, 3)
 }
 box('cream+airmail:45:1', 0, 23, 7, 16, 1, 4)
 box('red', 0, 27, 6.5, 1, 7, 4)
 box('stripes', 0, 15, 1, 11, 1, 16)
 bone('prop', 0, 20, 11)
 box('gold', 0, 20, 10.5, 3, 3, 2)
 box('blade', 0, 20, 11.5, 13, 2, 1)
 box('blade', 0, 20, 11.5, 2, 13, 1)
}

const glider = {
 step: .05,
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'loop', length: 2.4, gesture: true}, hit(), death(2)
 ],
 prop: (p, turns) => p.turn('prop', 0, 0, 360 * turns),
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 2 * wave(u, .2), 3 * wave(u, .1), 5 * wave(u, .35))
  glider.prop(p, 4 * u)
 },
 fly(p, u) {
  p.move('heart', 0, .7 * wave(u, 0, 2))
  p.turn('heart', -6 + 1.5 * wave(u, .2), 0, 8 * wave(u))
  glider.prop(p, 5 * u)
 },
 loop(p, u) {
  // A barrel roll over the quay: climb, roll once, settle.
  const climb = hold(u, .05, .25, .75, .95), roll = smooth((u - .25) / .5)
  p.move('heart', 0, 7 * climb)
  p.turn('heart', -10 * climb, 0, 360 * roll)
  glider.prop(p, 8 * u)
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('heart', 10 * k, 0, 18 * k)
  p.move('heart', 0, 0, 1.5 * k)
  glider.prop(p, 2 * u)
 },
 death(p, u) {
  const dive = fall(u / .45), tip = smooth((u - .42) / .2), rock = wave(u, 0, 4) * strike(u, .7, .14)
  p.turn('heart', -24 * dive + 24 * tip, 20 * dive, 22 * tip + 3 * rock)
  glider.prop(p, spun(u, 3, .5))
  p.land(dive)
 }
}

export default {
 id: 'airmail_glider',
 story: 'A mail tray with wings and a pusher propeller. It flies the short hops between the islands, lamp first, and loops once over the quay when the bag is light.',
 role: 'Creature', health: 18, collision: {width: 1.2, height: 1.4}, yaw: .78, pitch: .3,
 egg: ['#ece0cb', '#b82e2e'], build, motion: glider
}
