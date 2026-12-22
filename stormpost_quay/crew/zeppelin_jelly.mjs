import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, strike, range, hit, death} from '../curves.mjs'

const {sin, cos, PI} = Math

function build({bone, box, drum}) {
 bone('heart', 0, 26, 0, null)
 drum('jelly', [0, 30, 0], 16, 8)
 drum('jelly', [0, 35.5, 0], 12, 3)
 drum('jelly', [0, 38, 0], 6, 2)
 drum('gold', [0, 26.5, 0], 17, 1)
 box('pink', 0, 25.5, 0, 10, 1, 10)
 box('jelly', 0, 30, -8.2, 8, 5, 1)
 for (const s of sides) box('ink+glint:1', s * 2.2, 30.5, -9, 2, 2, 1)
 box('pink', 0, 28.5, -8.9, 2, 1, 1)
 for (let i = 0; i < 6; i++) {
  const a = (i + .5) * Math.PI / 3, x = +(5.5 * Math.sin(a)).toFixed(2), z = +(5.5 * Math.cos(a)).toFixed(2)
  bone('tentacle_' + i, x, 25, z)
  box('jelly', x, 21, z, 2, 8, 2)
  bone('tip_' + i, x, 17, z, 'tentacle_' + i)
  box('pink', x, 13.5, z, 1, 7, 1)
 }
 bone('basket', 0, 25, 0)
 for (const s of sides) box('ink', s * 2.5, 21.5, 0, 1, 5, 1)
 box('leather', 0, 16.5, 0, 6, 5, 6)
 box('gold', 0, 19.2, 0, 7, 1, 7)
 box('cream+envelope:13', -1, 19.5, 0, 3, 3, 1)
 box('cream+airmail', 1.5, 20, .5, 2, 3, 2)
}

const tentacles = range(6).map(i => {
 const a = (i + .5) * PI / 3
 return {i, x: sin(a), z: cos(a), delay: i / 6}
})
const jelly = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'drift', length: 1.6, loop: true, travel: true},
  {key: 'pulse', length: 2.4, gesture: true, step: .05}, hit(), death(2.2)
 ],
 flare(p, root, tip, sway = 0, u = 0) {
  for (const {i, x, z, delay} of tentacles) {
   const r = root + sway * wave(u, delay), t = tip + sway * .8 * wave(u, delay + .12)
   p.turn('tentacle_' + i, -z * r, 0, x * r)
   p.turn('tip_' + i, -z * t, 0, x * t)
  }
 },
 idle(p, u) {
  p.move('heart', 0, 1.2 * wave(u))
  p.turn('heart', 0, 6 * wave(u, .2), 2 * wave(u, .4))
  jelly.flare(p, 3, 2, 5, u)
  p.turn('basket', 3 * wave(u, .3), 0, 3 * wave(u, .1))
 },
 drift(p, u) {
  p.move('heart', 0, .8 * wave(u, 0, 2))
  p.turn('heart', -6)
  jelly.flare(p, 2, 2, 4, 2 * u)
  for (const {i} of tentacles) {
   p.turn('tentacle_' + i, -10 - 4 * wave(u, i / 6))
   p.turn('tip_' + i, -8 - 4 * wave(u, i / 6 + .15))
  }
  p.turn('basket', -5 + 2 * wave(u, .2, 2))
 },
 pulse(p, u) {
  const squeeze = hold(u, .05, .22, .3, .42), rise = hold(u, .22, .42, .6, .94)
  p.move('heart', 0, 4 * rise - 1 * squeeze)
  jelly.flare(p, 22 * squeeze - 6 * rise, 10 * squeeze - 8 * rise)
  p.turn('basket', 6 * rise * wave(u, 0, 2))
  p.turn('heart', 0, 360 * smooth((u - .2) / .7))
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 1.4 * k, 1 * k)
  p.turn('heart', 10 * k, 0, 6 * k)
  jelly.flare(p, -8 * k, 12 * k)
 },
 death(p, u) {
  const fall = smooth((u - .1) / .6), spread = smooth(u / .4), rest = smooth((u - .55) / .4)
  p.move('heart', 0, -14 * fall + .5 * strike(u, .72, .07))
  p.turn('heart', 0, 40 * fall, 4 * rest)
  jelly.flare(p, 62 * spread, 26 * spread + 8 * rest)
  p.turn('basket', 0, 0, -3 * rest)
 }
}

export default {
 id: 'zeppelin_jelly',
 story: 'A jellyfish filled itself with warm air and joined the night post. Its basket is waterproof, which it mentions often.',
 role: 'Creature', health: 14, collision: {width: 1.1, height: 1.6}, yaw: .62, pitch: .24, floats: true,
 egg: ['#aa84bc', '#eeb02e'], build, motion: jelly
}
