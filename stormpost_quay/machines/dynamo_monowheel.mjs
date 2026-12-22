import {sides} from '../kit.mjs'
import {wave, breath, smooth, fall, hold, strike, hit, death} from '../curves.mjs'

function build({bone, box}) {
 bone('heart', 0, 12.3, 0, null)
 box('gold', 0, 12.3, 0, 12, 2, 2)
 bone('cab', 0, 12.3, 0)
 box('navy+bolt:02', 0, 11.5, .5, 8, 10, 10)
 box('window', 0, 12, -5, 8, 8, 2)
 box('guard', 0, 17.5, .5, 9, 2, 10)
 box('guard', 0, 11.5, 5.9, 6, 6, 2)
 box('plate', 0, 6, .5, 6, 1, 6)
 box('gold', 0, 20, 1, 1, 3, 1)
 box('red', 0, 22, 1, 2, 1, 2)
 bone('wheel', 0, 12.3, 0)
 for (const s of sides) {
  for (let i = 0; i < 8; i++) {
   const a = i * Math.PI / 4
   box('stripes', s * 5.5, 12.3 + 10.6 * Math.cos(a), -10.6 * Math.sin(a), 2, 2, 10, {pitch: -i * 45})
  }
  box('gold', s * 7, 12.3, 0, 1, 3, 3)
 }
}

const monowheel = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: 1.2, loop: true, travel: true},
  {key: 'spark', length: 3, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  p.turn('cab', 3 * wave(u))
  p.turn('heart', 0, 0, .8 * wave(u, .25))
  p.turn('wheel', -6 * wave(u, .1))
 },
 roll(p, u) {
  p.turn('wheel', -360 * u)
  p.turn('cab', -12 + 2 * wave(u, 0, 2))
  p.turn('heart', 0, 0, 2 * wave(u))
 },
 spark(p, u) {
  // Spins on the spot with the cab swinging up inside, then rocks to rest.
  const k = hold(u, .08, .3, .62, .86), turn = smooth((u - .08) / .78)
  p.turn('wheel', -720 * turn)
  p.turn('cab', -40 * k + 6 * k * wave(u, 0, 10) + 10 * strike(u, .9, .08))
 },
 hit(p, u) {
  const k = breath(u)
  p.turn('cab', 20 * k)
  p.turn('wheel', 25 * k)
  p.turn('heart', 0, 0, 5 * k)
 },
 death(p, u) {
  const wobble = hold(u, 0, .12, .2, .32), tip = fall((u - .25) / .3), rest = strike(u, .62, .07)
  p.turn('heart', 0, 0, -8 * wobble + 86 * tip - 3 * rest)
  p.turn('wheel', -60 * smooth(u / .4))
  p.turn('cab', 30 * smooth(u / .5))
  p.land()
 }
}

export default {
 id: 'dynamo_monowheel',
 story: 'A dynamo that rides inside its own wheel. It charges the quay lamps as it rolls, and on stormy nights it spins on the spot until its antenna sparks.',
 role: 'Creature', health: 28, collision: {width: 1, height: 1.6}, yaw: .42, pitch: .2,
 egg: ['#18334a', '#fcc01c'], build, motion: monowheel
}
