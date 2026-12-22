import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, range, hit, death} from '../curves.mjs'

const {sin, cos, PI} = Math

function build({bone, box, within, drum, goggle}) {
 const gores = ['red', 'cream']
 bone('heart', 0, 30, 0, null)
 drum('red', [0, 24.5, 0], 20, 9)
 drum('navy', [0, 20, 0], 16, 2)
 box('ink+eyes:1:4,3,5,2', 0, 24.5, -9.6, 15, 8, 2)
 drum('gold', [0, 30, 0], 23, 3)
 for (const s of sides) goggle([s * 5.6, 31.5, -12.6], {pitch: 12, yaw: -s * 10}, 7, 2)

 bone('balloon', 0, 31, 0)
 for (const [y, W, h] of [[33, 24, 4], [37, 29, 4], [44, 32, 10], [51, 29, 4], [55, 24, 4], [58.5, 17, 3]]) drum(gores, [0, y, 0], W, h)
 drum('navy', [0, 40.5, 0], 33, 2)
 for (const s of sides) box('navy+bolt:02', s * 16.4, 44.5, 0, 2, 12, 10)
 drum('navy', [0, 61, 0], 13, 3)
 drum('gold', [0, 63, 0], 7, 2)
 box('gold', 0, 65, 0, 3, 3, 3)

 for (let i = 0; i < 8; i++) {
  const yaw = 22.5 + 45 * i, a = yaw * Math.PI / 180, out = r => [-Math.sin(a) * r, -Math.cos(a) * r]
  const at = (r, y) => [out(r)[0], y, out(r)[1]]
  bone('arm_' + i, ...at(6, 20))
  within(at(6, 20), {yaw, pitch: 40}, () => {
   box('red', 0, -4, 0, 5, 9, 5)
   box('cream', 0, -4.5, 2.4, 3, 7, 1)
  })
  bone('bend_' + i, ...at(11.5, 13.5), 'arm_' + i)
  within(at(11.5, 13.5), {yaw, pitch: 14}, () => {
   box('red', 0, -3.5, 0, 4, 8, 4)
   box('cream', 0, -3.5, 2, 2, 6, 1)
  })
  bone('curl_' + i, ...at(13.4, 6), 'bend_' + i)
  within(at(13.4, 6), {yaw}, () => {
   box('red', 0, -.6, -2.2, 3, 3, 7, {pitch: 16})
   box('gold', 0, 1.4, -6, 3, 4, 2, {pitch: 16})
   if (i === 0) box('cream+envelope:13', 0, 5, -7.5, 11, 7, 1, {pitch: 8})
   if (i === 6) {
    box('wood', 0, 5, -7, 3, 5, 3)
    box('navy', 0, 2, -7, 7, 2, 7)
    box('red', 0, .6, -7, 6, 1, 6)
   }
   if (i === 2) box('cream+airmail+string:4', 0, 5.5, -7, 8, 7, 8)
   if (i === 5) {
    box('ink', 0, 8.5, -7, 6, 1, 6)
    box('glow', 0, 5.5, -7, 5, 5, 5)
    box('ink', 0, 2.5, -7, 6, 1, 6)
   }
  })
 }
}

const arms = range(8).map(i => {
 const a = (22.5 + 45 * i) * PI / 180
 return {i, x: -sin(a), z: -cos(a)}
})
const octopus = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'float', length: 1.6, loop: true, travel: true},
  {key: 'sort', length: 3.2, gesture: true}, {key: 'whirl', length: 2, trigger: true, step: .05}, hit(), death(2.4)
 ],
 spread(p, part, {i, x, z}, angle) {
  p.turn(part + '_' + i, -z * angle, 0, x * angle)
 },
 ripple(p, u, base, amount) {
  for (const arm of arms) ['arm', 'bend', 'curl'].forEach((part, k) =>
   octopus.spread(p, part, arm, base[k] + amount[k] * wave(u, arm.i * .25 + k * .14)))
 },
 idle(p, u) {
  p.move('heart', 0, 3 + 1.8 * wave(u))
  p.turn('heart', 0, 0, 1.5 * wave(u, .2))
  p.turn('balloon', 1.2 * wave(u, .3), 0, 1.6 * wave(u, .4))
  octopus.ripple(p, u, [4, 4, 0], [5, 8, 10])
 },
 float(p, u) {
  const push = breath(u)
  p.move('heart', 0, 3 + 3 * wave(u, .35))
  p.turn('heart', -8)
  p.turn('balloon', -2 + 2 * wave(u, .3))
  for (const arm of arms) {
   octopus.spread(p, 'arm', arm, 24 * push)
   octopus.spread(p, 'bend', arm, 16 * breath(u - .12))
   octopus.spread(p, 'curl', arm, -12 + 24 * breath(u - .2))
  }
 },
 sort(p, u) {
  const k = hold(u, .04, .2, .8, .96)
  p.move('heart', 0, 3 + 2 * k)
  p.turn('heart', 0, 10 * k * wave(u, 0, 2))
  p.turn('balloon', 0, 0, 2 * k * wave(u, .1, 2))
  for (const arm of arms) {
   const held = [0, 2, 5, 6].includes(arm.i), reach = arm.i ? 44 : 26
   octopus.spread(p, 'arm', arm, 4 + k * (held ? reach + 12 * wave(u, arm.i * .25, 4) : 14 + 5 * wave(u, arm.i * .25, 2)))
   octopus.spread(p, 'bend', arm, 4 + k * (held ? 34 + 14 * wave(u, arm.i * .25 + .15, 4) : 8))
   octopus.spread(p, 'curl', arm, k * (held ? -30 : 10))
  }
 },
 whirl(p, u) {
  const k = hold(u, .1, .36, .66, .94), wind = hold(u, 0, .14, .18, .34)
  p.move('heart', 0, 3 - 2 * wind + 5 * k)
  p.turn('heart', 0, 1080 * smooth((u - .14) / .76) - 24 * wind)
  for (const arm of arms) {
   octopus.spread(p, 'arm', arm, 4 + 40 * k)
   octopus.spread(p, 'bend', arm, 4 + 16 * k)
   octopus.spread(p, 'curl', arm, 8 * k)
  }
 },
 hit(p, u) {
  const k = breath(u)
  p.move('heart', 0, 3)
  p.turn('heart', 6 * k, 0, 7 * k)
  p.turn('balloon', 5 * k, 0, -4 * k)
  octopus.ripple(p, u, [4, 4, 0], [6, 9, 9])
 },
 death(p, u) {
  const sink = smooth(u / .65), rest = smooth((u - .4) / .4)
  p.move('heart', 0, 3 * (1 - sink) - 13.25 * sink)
  p.turn('heart', -3 * rest, 0, 4 * wave(u, 0, 2) * (1 - sink))
  p.turn('balloon', 3 * rest, 0, -5 * rest)
  for (const arm of arms) {
   octopus.spread(p, 'arm', arm, 4 + 34 * sink)
   octopus.spread(p, 'bend', arm, 4 + 22 * sink)
   octopus.spread(p, 'curl', arm, 6 * rest)
  }
 }
}

export default {
 id: 'balloon_octopus',
 story: 'The head of the sorting room fills its own head with warm air. Eight arms stamp, weigh, tie and file at the same time.',
 role: 'Creature', health: 36, collision: {width: 1.7, height: 3.6}, yaw: .5, pitch: .16, floats: true,
 egg: ['#c93a35', '#ece0cb'], build, motion: octopus
}
