import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, surface} from '../tones.mjs'
import {wave, smooth, fall, knots, spun, ring, hit, death} from '../curves.mjs'

const {sin, cos, PI, floor, abs, hypot, max} = Math

// The drum and both tyres share one radius, so one turn of each covers the same ground.
const R = 5, tread = 4
// The crank sits on the flank that the portrait shows. The machine breaks down over the other one.
const near = 1

const coats = {
 // Slanted bands that run on from one tread block to the next: eight blocks of four texels hold four pairs.
 drum(f, [phase]) {
  if (f.side !== 4) return surface(f.side === 5 ? ramps.ink : ramps.navy, f, f.side === 0 || f.side === 2 ? 1 : 0)
  const along = Number(phase) * tread + tread - 1 - f.y + floor(f.x + .5 - f.W / 2) + 40
  return along % 8 < 4 ? ramps.cream[along % 8 === 3 ? 3 : 4] : ramps.navy[along % 8 === 7 ? 1 : 2]
 },
 // Four spokes on the end of a wheel show how fast it turns.
 disc(f, [name]) {
  if (f.side !== 0 && f.side !== 2) return ramps.ink[1 + (f.x + f.y) % 2]
  const X = abs(f.x + .5 - f.W / 2), Y = abs(f.y + .5 - f.H / 2)
  if (hypot(X, Y) < 1.5) return ramps.gold[4]
  if (X < 1 || Y < 1) return ramps.gold[2]
  return ramps[name][X + Y > 4 ? 1 : 3]
 },
 tyre(f) {
  if (f.side === 4) return ramps.ink[f.y === 0 ? 0 : f.x % 2 ? 3 : 4]
  return ramps.ink[f.y ? 1 : 3]
 },
 // The lamp window with a letter slot in the brass below the glass.
 front(f, _, styles) {
  if (f.side !== 1 || f.y < 9) return styles.window(f.side === 1 ? {...f, H: 10} : f)
  if (f.y === 9) return f.x && f.x < f.W - 1 ? ramps.ink[0] : ramps.gold[2]
  return ramps.gold[f.y === 10 ? 4 : 1]
 },
 coil: f => f.side > 3 ? ramps.gold[2 + (f.x + f.y) % 2] : f.y % 2 ? ramps.ink[1] : ramps.gold[f.x % 2 ? 3 : 4],
 pad: f => f.side === 4 && f.x && f.y && f.x < f.W - 1 && f.y < f.H - 1 ? ramps.ink[(f.x + f.y) % 2 + 1] : surface(ramps.gold, f)
}
const marks = {
 // A round date stamp with two cancelling lines.
 postmark({x, y, W}) {
  const r = hypot(x + .5 - (W - 3.5), y + .5 - 2.5)
  return r > .9 && r < 1.9 ? ramps.red[3] : x > 0 && x < W - 5 && (y === 2 || y === 4) ? ramps.navy[3] : undefined
 }
}

function build({bone, box}) {
 function round([x, y, z], W, paint, hub) {
  for (let i = 0; i < 8; i++) {
   const a = i * PI / 4
   box(paint(i), x, y + (R - 1) * cos(a), z + (R - 1) * sin(a), W - i % 2, 2, tread, {pitch: i * 45})
  }
  box(hub, x, y, z, max(1, W - 2), 7, 7)
 }
 bone('heart', 0, R, 2, null)
 box('navy', 0, 6, 3, 10, 2, 14)
 box('slate', 0, 6, -2.5, 15, 2, 2)
 box('slate', 0, R, 8, 16, 2, 2)
 for (const z of [-.5, 8]) box('coil', 0, 7.5, z, 9, 3, 2)
 for (const s of sides) {
  box('slate', s * 6.5, R, -7, 2, 3, 9)
  box('plate', s * 6.5, 6, .5, 2, 5, 5)
 }
 bone('cab', 0, 8, 4)
 box('red+bolt:02', 0, 14, 4, 12, 12, 12)
 box('front', 0, 14, -2.5, 11, 12, 2)
 box('guard', 0, 21, 4, 13, 2, 13)
 box('cream+airmail:0123', 0, 14, 10.5, 9, 7, 1)
 box('pad', 0, 22.5, 0, 7, 1, 6)
 for (const s of sides) box('slate', s * 1.5, 24, 8, 1, 4, 3)
 bone('spring', 0, 22, 4.5, 'cab')
 box('coil', 0, 23, 4.5, 2, 3, 2)
 bone('press', 0, 25, 8, 'cab')
 box('gold', 0, 25, 5, 2, 2, 8)
 box('navy', 0, 25, 0, 4, 2, 4)
 box('red', 0, 23.5, 0, 5, 1, 4)
 box('gold', 0, 26.5, 0, 2, 1, 2)
 bone('crank', near * 5, 25, 8, 'cab')
 box('gold', near * 5, 25, 8, 6, 2, 2)
 box('slate', near * 8, 22.8, 8, 1, 7, 2)
 box('red', near * 10, 20.5, 8, 3, 2, 2)
 bone('fx_letter', 0, 10.5, 1, 'cab')
 box('cream+airmail:45+postmark:4', 0, 10.5, 1, 9, 1, 6)
 bone('wheel_front', 0, R, -9.5)
 round([0, R, -9.5], 10, i => 'drum:' + i % 2, 'disc:navy')
 box('gold', 0, R, -9.5, 16, 2, 2)
 for (const s of sides) {
  bone('wheel_rear_' + side(s), s * 8, R, 8)
  round([s * 8, R, 8], 3, () => 'tyre', 'disc:red')
  box('gold', s * 9, R, 8, 2, 2, 2)
 }
}

const wheels = ['wheel_front', ...sides.map(s => 'wheel_rear_' + side(s))]
// Rolls all three wheels over a distance, forward when positive.
const travel = (p, distance) => wheels.forEach(name => p.turn(name, -distance / R * 180 / PI))
// Raises the stamp lever. The coil below it stretches to keep hold of the arm.
function lever(p, angle) {
 const a = angle * PI / 180
 p.turn('press', angle)
 p.grow('spring', 1, 1 + (3.5 * sin(a) + 1 - cos(a)) / 2.5, 1)
}
// The stamp has landed: the housing dips on its springs and rings out.
function thump(p, t, at, k = 1) {
 p.move('cab', 0, -.8 * k * ring(t, at, 4, 7))
 p.turn('cab', -3.4 * k * ring(t, at, 4, 6), 0, 1.3 * k * ring(t, at, 5, 6))
}
// A lever that jumps after a knock and drops back on its pad.
const rattle = (t, at, hz, fade) => max(0, ring(t, at, hz, fade))

const trike = {
 step: .05,
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'roll', length: .8, loop: true, travel: true},
  {key: 'frank', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  // Clockwork: the crank clicks round in quarters, the lever climbs with it and drops on the fourth.
  const t = 2.4 * u, clicks = [.1, .7, 1.3, 1.9], drop = 2.05
  const after = (at, hz, fade) => ring(t, at, hz, fade) + ring(t + 2.4, at, hz, fade)
  let turned = 0, raised = 0
  clicks.forEach((at, i) => {
   turned += 90 * smooth((t - at) / .15) + 7 * after(at + .15, 4, 9)
   if (i < 3) raised += 4 * smooth((t - at) / .15)
   p.turn('cab', 0, 0, .45 * after(at + .1, 4, 8))
  })
  p.turn('crank', -turned)
  lever(p, raised * (1 - fall((t - drop + .1) / .1)) + 3 * max(0, after(drop, 5, 10)))
  p.turn('cab', -1.1 * after(drop, 4, 8))
  p.move('cab', 0, -.25 * after(drop, 4, 8))
 },
 roll(p, u) {
  // One turn of the wheels, with the crank geared to them. The blocks of the rings stand proud of the
  // circle by turns, so the axles ride at the mean height.
  travel(p, 2 * PI * R * u)
  p.move('heart', 0, .2)
  p.turn('crank', -360 * u)
  p.move('cab', 0, .3 * wave(u, 0, 2))
  p.turn('cab', wave(u, .1, 2), 0, .7 * wave(u, .2))
  lever(p, 2 + 2 * wave(u, .22, 2))
 },
 frank(p, u) {
  // Two turns of the crank cock the lever twice. Each time it slips off the cam and the spring slams it down.
  const t = 2.4 * u, first = .7, second = 1.15
  p.turn('crank', -360 * knots(t, [[.05, 0], [.5, 1], [.75, 1], [1, 2]]) - 12 * ring(t, .5, 4, 8) - 12 * ring(t, 1, 4, 8))
  const cock = t < first ? 42 * smooth((t - .05) / .45) * (1 - fall((t - first + .1) / .1))
   : 32 * smooth((t - .8) / .2) * (1 - fall((t - second + .1) / .1))
  lever(p, cock + 10 * rattle(t, first, 5, 12) * (t < .8 ? 1 : 0) + 12 * rattle(t, second, 5, 9))
  p.turn('cab', cock * .05)
  thump(p, t, first)
  thump(p, t, second, 1.25)
  // The franked letter steps out of the slot with each blow, tips over the drum and drops flat.
  const letter = 'fx_letter'
  const out = t < 2.32
  p.move(letter, 0,
   out ? knots(t, [[1.5, 0], [1.72, -5], [1.85, -10]]) : 0,
   out ? knots(t, [[first, 0], [.85, -4], [second, -4], [1.28, -8], [1.52, -13.5], [1.72, -17.5], [1.85, -18.5]]) : 0)
  p.turn(letter, out ? knots(t, [[1.42, 0], [1.7, -62], [1.86, 0]]) - 9 * rattle(t, 1.86, 4, 9) : 0)
  p.grow(letter, t < 2.38 ? max(.01, 1 - smooth((t - 2.1) / .18)) : 1)
 },
 hit(p, u) {
  // Shunted back on its wheels, while the housing rocks on the springs and the lever rattles.
  const t = .4 * u, rest = 1 - smooth((u - .6) / .4)
  const back = knots(u, [[0, 0], [.27, 2.2], [.68, -.35], [1, 0]])
  p.move('heart', 0, 0, back)
  travel(p, -back)
  p.turn('cab', 9 * rest * ring(t, 0, 3, 5), 0, 5 * rest * ring(t, 0, 4, 6))
  p.turn('crank', -34 * rest * ring(t, 0, 3, 4))
  lever(p, 20 * rest * rattle(t, .03, 3.5, 5))
 },
 death(p, u) {
  // The far end of the rear axle snaps, the frame drops on that corner, teeters and goes over.
  const t = 2 * u, far = 'wheel_rear_' + side(-near), snap = fall(t / .1), land = .95
  const over = fall((t - .45) / (land - .45)), bounce = (at, time) => t > at && t < at + time ? sin(PI * (t - at) / time) : 0
  const lean = 11 * snap + 4 * ring(t, .1, 3, 6) * (1 - over) + 6 * smooth((t - .15) / .4) + (flat - 17) * over
   - 10 * bounce(land, .25) - 2.5 * bounce(land + .25, .15)
  const a = lean * PI / 180
  p.turn('heart', 4 * snap * (1 - over), 0, near * lean)
  // It pivots on the outer edge of the broken wheel, which skids half of the way.
  p.move('heart', -near * .5 * (9.5 - 9.5 * cos(a) + R * sin(a)))
  p.move(far, 0, 1.8 * snap * (1 - .45 * over))
  p.turn(far, 0, 0, near * (26 * snap + 5 * ring(t, .1, 3, 6)) * (1 - .8 * over))
  p.turn('wheel_rear_' + side(near), -430 * spun(max(0, t - .4), 1, 1.35))
  p.turn('wheel_front', -70 * spun(max(0, t - .1), 1, .9))
  p.turn('cab', 1.5 * ring(t, .1, 3.5, 6), 0, near * (2.5 * ring(t, .1, 4, 6) + 3 * ring(t, land, 4, 6)))
  p.turn('crank', -16 * ring(t, .1, 2.5, 4) - 205 * spun(max(0, t - land + .1), 1, .65) - 14 * ring(t, land + .45, 2.5, 6))
  lever(p, 14 * rattle(t, .1, 4, 7) + knots(t, [[land - .1, 0], [land + .12, 38], [land + .32, 12], [land + .47, 20], [land + .6, 17]]))
  p.land()
 }
}
// The roll at which the machine lies on its broken wheel and the edge of the lid.
const flat = 107

export default {
 id: 'franking_trike',
 story: 'A franking machine on three wheels. It rolls down the sorting line on its own inked drum and stamps every letter it passes over.',
 role: 'Creature', health: 30, collision: {width: 1, height: 1.4}, yaw: .74, pitch: .22,
 egg: ['#1f475e', '#ece0cb'], build, coats, marks, motion: trike
}
