import {sides} from '../kit.mjs'
import {wave, breath, smooth, fall, hold, strike, spun, hit, death} from '../curves.mjs'

const {max} = Math

function build({bone, box}) {
 bone('heart', 0, 13, 0, null)
 box('red', 0, 14.5, 0, 12, 11, 12)
 box('stripes', 0, 8, 0, 13, 3, 13)
 box('window', 0, 15, -6.5, 10, 9, 2)
 box('guard', 0, 15, 6.4, 8, 8, 2)
 box('navy', 0, 21, 0, 10, 2, 10)
 box('navy', 0, 5.5, 0, 9, 2, 9)
 box('gold', 0, 25, 0, 2, 6, 2)
 for (const s of sides) box('plate', s * 6.3, 14.5, 0, 1, 7, 7)
 bone('cups', 0, 28.5, 0)
 box('gold', 0, 28.5, 0, 3, 3, 3)
 for (let i = 0; i < 4; i++) {
  const [x, z] = [[0, -1], [1, 0], [0, 1], [-1, 0]][i]
  box('navy', x * 4, 28.5, z * 4, x ? 5 : 1, 1, z ? 5 : 1)
  box(i % 2 ? 'cream' : 'red', x * 7.5, 28.5, z * 7.5, 3, 3, 3)
 }
 bone('bell', 0, 4.5, 0)
 box('ink', 0, 3.5, 0, 1, 2, 1)
 box('gold', 0, 1.5, 0, 4, 2, 4)
 box('gold', 0, .5, 0, 6, 1, 6)
}

const buoy = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'drift', length: 1.5, loop: true, travel: true},
  {key: 'toll', length: 3, gesture: true}, hit(), death(2.2)
 ],
 cups: (p, turns) => p.turn('cups', 0, -360 * turns),
 idle(p, u) {
  p.move('heart', 0, 2 + 1 * wave(u))
  p.turn('heart', 3 * wave(u, .2), 0, 4 * wave(u, .45))
  buoy.cups(p, 2 * u)
  p.turn('bell', -5 * wave(u, .35), 0, -6 * wave(u, .6))
 },
 drift(p, u) {
  p.move('heart', 0, 2 + .6 * wave(u, 0, 2))
  p.turn('heart', -8, 0, 4 * wave(u))
  buoy.cups(p, 2 * u)
  p.turn('bell', 14 + 3 * wave(u, .3, 2), 0, -6 * wave(u, .25))
 },
 toll(p, u) {
  const k = hold(u, .06, .2, .78, .94), swing = k * wave(u, 0, 5)
  p.move('heart', 0, 2 + 2 * k)
  p.turn('heart', 0, 0, 7 * swing)
  buoy.cups(p, 2 * u + 3 * smooth((u - .1) / .7))
  p.turn('bell', 0, 0, -26 * swing)
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 2, 1.5 * k)
  p.turn('heart', 12 * k, 0, 10 * k)
  buoy.cups(p, u)
  p.turn('bell', -18 * k)
 },
 death(p, u) {
  const sink = smooth(u / .4), tip = fall((u - .35) / .3), rest = strike(u, .7, .08)
  p.move('heart', 0, 2 * (1 - sink))
  p.turn('heart', 0, 0, 84 * tip - 3 * rest)
  buoy.cups(p, spun(u, 1, .6))
  p.turn('bell', 0, 0, -40 * tip)
  p.land(max(sink, tip))
 }
}

export default {
 id: 'gauge_buoy',
 story: 'A harbour buoy that reads the weather. It floats just above the quay, counts the wind on its brass cups and rings its bell when a storm is close.',
 role: 'Creature', health: 24, collision: {width: 1, height: 1.8}, yaw: .62, pitch: .24,
 egg: ['#c93a35', '#eeb02e'], build, motion: buoy
}
