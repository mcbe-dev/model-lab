import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, fall, knots, ring, hit, death} from '../curves.mjs'
import {ramps, surface, edge, clamp} from '../tones.mjs'

const {sin, cos, atan2, sqrt, PI, max, min} = Math
const post = [ramps.red[4], ramps.cream[5], '2f62a8', ramps.cream[5]]
const slant = f => post[Math.floor((f.x + f.y + 1) / 3) % 4]

const coats = {
 // Doped cloth over ribs. `f` and `b` name the free edges, front and back, that carry the airmail border.
 cloth(f, [edges = '']) {
  const front = f.side === 1 || f.side === 4 && f.y === f.H - 1 || f.side === 5 && f.y === 0
  const back = f.side === 3 || f.side === 4 && f.y === 0 || f.side === 5 && f.y === f.H - 1
  if (front && edges.includes('f') || back && edges.includes('b')) return slant(f)
  return surface(ramps.cream, f, f.side > 3 && f.x % 4 === 3 ? -1 : 1)
 },
 // An open cockpit: a leather roll around a dark well.
 well: f => f.side === 4 && edge(f) > 0 ? ramps.ink[edge(f) > 1 ? 0 : 1] : surface(ramps.leather, f, 1),
 screen: f => (f.side === 1 || f.side === 3) && edge(f) > 0 ? ramps.lens[clamp(4 - f.y + (f.x + f.y) % 4 / 2)] : surface(ramps.gold, f),
 smoke: f => surface(ramps.slate, f, f.side === 4 ? 1 : 0)
}

function build({bone, box, within}) {
 bone('heart', 0, 20, 0, null)
 box('red+bolt:02', 0, 20, 0, 10, 9, 15)
 box('navy', 0, 14.5, 0, 12, 2, 16)
 // The lamp sits back inside an open housing with a brass brow.
 box('window', 0, 20, -8.2, 9, 8, 2)
 box('navy', 0, 24.8, -8.6, 11, 2, 5)
 box('gold', 0, 25, -11.4, 9, 1, 1)
 for (const s of sides) box('navy', s * 5, 20, -9.2, 1, 8, 4)
 box('well', 0, 25, -2.6, 8, 2, 6)
 box('screen', 0, 27, -5.4, 7, 4, 1, {pitch: 24})
 box('cream+envelope:13', .6, 27.2, -1.6, 5, 4, 1, {pitch: 14, roll: -8})
 // The engine stands on a pylon, so its propeller turns in clear air behind it.
 box('plate', 0, 27, 3.6, 3, 6, 5)
 box('red', 0, 32.5, 3.4, 6, 4, 8)
 box('red', 0, 32.5, 3.4, 4, 6, 7)
 box('gold', 0, 32.5, -.8, 5, 5, 1)
 box('gold', 0, 32.5, -1.6, 3, 3, 1)
 for (const s of sides) box('slate', s * 3.4, 31, 5, 1, 1, 5)
 box('red', 0, 19.6, 9.8, 7, 5, 5)
 box('guard', 0, 19.5, 16, 4, 4, 8)
 box('red', 0, 25, 16.4, 1, 8, 4)
 box('gold', 0, 29.4, 16.9, 2, 1, 5)
 box('cloth:fb', 0, 21, 16.4, 18, 1, 4)
 for (const s of sides) within([s * 5, 22.4, 0], {roll: s * 5}, () => {
  box('cloth:f', s * 7, 0, -1.4, 14, 1, 6)
  box('cloth:b', s * 2.5, 0, 3, 5, 1, 3)
  box('gold', s * 14.4, 0, 0, 1, 2, 9)
 })
 for (const s of sides) box('slate', s * 9.6, 19.2, .2, 12, 1, 2, {roll: s * 36})
 for (const s of sides) within([s * 5, 22.4, 0], {roll: s * 5}, () => {
  bone('aileron_' + side(s), s * 9.5, 0, 1.6)
  box('red', s * 9.5, 0, 3.2, 8, 1, 3)
 })
 bone('elevator', 0, 21, 18.4)
 for (const s of sides) box('red', s * 5, 21, 20, 8, 1, 3)
 bone('rudder', 0, 26, 18.4)
 box('cream+airmail:0123:9', 0, 26, 20, 1, 7, 3)

 bone('prop', 0, 32.5, 10)
 for (const roll of [0, 45]) box('gold', 0, 32.5, 9 + roll / 450, 5, 5, 2, {roll})
 box('gold', 0, 32.5, 11.4, 3, 3, 3)
 box('gold', 0, 32.5, 13.2, 1, 1, 1)
 for (const roll of [0, 120, 240]) within([0, 32.5, 9.8], {roll}, () => {
  box('blade', 0, 5.4, 0, 3, 6, 1, {yaw: 22})
  box('red', 0, 8.9, 0, 3, 1, 1, {yaw: 22})
 })

 for (const s of sides) {
  bone('gear_' + side(s), s * 4, 15, -5)
  box('slate', s * 5.8, 13, -5, 1, 5, 2, {roll: s * 32})
  box('guard', s * 7.4, 11.2, -5, 3, 3, 8)
  box('slate', s * 7.4, 9.4, -5, 1, 4, 4, {pitch: 45})
  for (const a of [90, 135, 180, 225, 270]) box('ink', s * 7.4, 9.6 + 2.5 * cos(a * PI / 180), -5 + 2.5 * sin(a * PI / 180), a % 90 ? 1 : 2, 2, 3, {pitch: a})
 }

 // The post hangs on two straps from the back of the tray, clear of the wheels.
 bone('pouch', 0, 13.2, 6.4)
 for (const s of sides) box('ink', s * 2, 11.6, 6.4, 1, 3, 1)
 box('leather', 0, 8.4, 6.4, 8, 5, 3)
 box('red', 0, 10.4, 6.4, 9, 2, 4)
 box('gold', 0, 9.2, 4.4, 2, 2, 1)

 for (const s of sides) {
  bone('fx_puff_' + side(s), s * .4, 32.5, 4)
  box('smoke', s * .4, 32.5, 4, 3, 3, 3)
 }
}

// One stroke each way between two moments, as when a rod is tried by hand.
const check = (u, from, to) => {
 const t = (u - from) / (to - from)
 return t <= 0 || t >= 1 ? 0 : sin(2 * PI * t) * sin(PI * t) ** .5
}
// Progress with a short run-up and a short run-out and an even pace between.
const pace = (t, r) => {
 t = max(0, min(1, t))
 return t < r ? t * t / (2 * r * (1 - r)) : t > 1 - r ? 1 - (1 - t) ** 2 / (2 * r * (1 - r)) : (t - r / 2) / (1 - r)
}

const glider = {
 step: .05,
 trail: {pouch: {hz: 1.6, fade: .22, limit: [40, 40, 26], fly: {limit: [30, 30, 18]}, hit: {hz: 3}, death: {hz: 3, fade: .5, limit: [8, 12, 16]}}},
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'loop', length: 2.4, gesture: true}, hit(), death(2)
 ],
 prop: (p, turns) => p.turn('prop', 0, 0, 360 * turns),
 // Stick and pedals. Positive values roll the top to -X, lift the nose and turn the nose to -X.
 steer(p, roll, pitch, yaw) {
  for (const s of sides) p.turn('aileron_' + side(s), s * roll)
  p.turn('elevator', -pitch)
  p.turn('rudder', 0, -yaw)
 },
 idle(p, u) {
  // Each control is tried in turn, and the airframe answers a moment later.
  const roll = check(u, .02, .36), pitch = check(u, .36, .66), yaw = check(u, .64, .98)
  glider.steer(p, 26 * roll, 22 * pitch, 24 * yaw)
  p.move('heart', 0, 1.1 * wave(u, .1) + .12 * wave(u, 0, 10))
  p.turn('heart', 1.2 * wave(u, .3) + 2.4 * check(u, .42, .76), 3 * check((u + .28) % 1, 0, .36), 1.2 * wave(u, .5) + 3.6 * check(u, .08, .46))
  glider.prop(p, 4 * u)
 },
 fly(p, u) {
  // Shallow turns left and right. The ailerons lead the bank by a quarter of a cycle.
  p.move('heart', 1.4 * wave(u), .9 * wave(u, .2))
  p.turn('heart', -3 + 1.6 * wave(u, .95), 3 * wave(u, .08), 9 * wave(u))
  glider.steer(p, 22 * wave(u, -.25), 9 * wave(u, .7), 12 * wave(u, -.17))
  glider.prop(p, 3 * u)
 },
 loop(p, u) {
  // A round loop: fast through the bottom, slow over the top.
  const R = 11, s = pace((u - .1) / .78, .16)
  const angle = 2 * atan2(1.45 * sin(PI * s), cos(PI * s)), a = angle * 180 / PI
  const pull = smooth((u - .08) / .1) * (1 - smooth((u - .78) / .12)), dive = check(u, 0, .26) * (u < .13)
  const settle = ring(2.4 * u, 2.4 * .86, 2.2, 6)
  p.turn('heart', a + 5 * pull - 9 * dive + 6 * settle)
  p.move('heart', 0, R * (1 - cos(angle)) - 1.6 * dive - .8 * settle, -R * sin(angle))
  glider.steer(p, 0, 22 * pull - 12 * dive - 10 * settle, 0)
  glider.prop(p, 6 * u)
 },
 hit(p, u) {
  const t = .4 * u, rest = 1 - smooth((u - .65) / .35), k = ring(t, 0, 3.2, 5) * rest, late = ring(t, .05, 3.2, 5) * rest
  p.turn('heart', 7 * breath(min(1, u * 1.3)), 6 * late, 21 * k)
  p.move('heart', 0, -1.2 * k, 1.6 * breath(min(1, u * 1.2)))
  glider.steer(p, -26 * late, -8 * late, -14 * late)
  glider.prop(p, u)
 },
 death(p, u) {
  const t = 2 * u
  // The engine coughs twice, stops and lets the nose fall.
  const cough = ring(t, .16, 4, 9) + ring(t, .46, 4, 8)
  glider.prop(p, knots(u, [[0, 0], [.09, .36], [.15, .42], [.24, .78], [.3, .83], [.37, 1], [.44, 1.04], [.56, 1.1], [.66, 1.08]]))
  const down = fall((u - .24) / .24), touch = smooth((u - .48) / .07)
  const pitch = knots(u, [[0, 0], [.1, 2], [.28, 15], [.45, -20], [.56, -5], [.63, -3], [.72, -8], [.84, -4]])
  const roll = knots(u, [[0, 0], [.28, -3], [.48, 5], [.57, -4], [.7, 12], [.8, 27], [.89, 20], [.97, 22]])
  p.turn('heart', pitch + 5 * cough, knots(u, [[.3, 0], [.56, 3], [.88, 16]]), roll + 6 * cough)
  p.move('heart', 0, 0, knots(u, [[0, 0], [.25, 1], [.5, -5], [.7, -10], [.9, -13]]))
  // Both sprung legs give way and throw the plane up again. Under the second blow the low one folds for good.
  p.turn('gear_right', 0, 0, -knots(u, [[.48, 0], [.55, 62], [.65, 34], [.74, 88], [.82, 84]]))
  p.turn('gear_left', 0, 0, knots(u, [[.48, 0], [.55, 62], [.65, 20], [.74, 30], [.84, 19]]))
  glider.steer(p, 10 * cough - 14 * touch, knots(u, [[0, 0], [.12, 10], [.3, 22], [.5, 18], [.6, -16], [.7, -10], [.8, -13]]), 12 * smooth((u - .6) / .2))
  p.turn('pouch', knots(u, [[.3, 0], [.46, -80], [.6, -84], [.72, -78], [.86, -58]]))
  p.land(down, /^(?!pouch)/)
  const hop = (u - .56) / .13
  if (hop > 0 && hop < 1) p.move('heart', 0, 11 * hop * (1 - hop))
  for (const [i, s] of sides.entries()) {
   // Each cough throws one ball of smoke out of an exhaust pipe.
   const age = (t - [.18, .48][i]) / .5, name = 'fx_puff_' + side(s)
   if (age > 0 && age < 1) p.move(name, s * (4 + 2 * age), 1 + 8 * age, 4 + 4 * age)
   p.move(name)
   p.grow(name, age > 0 && age < 1 ? 1.6 * sin(PI * age ** .6) + .02 : .02)
  }
 }
}

export default {
 id: 'airmail_glider',
 story: 'A mail tray with wings and a pusher propeller. It flies the short hops between the islands, lamp first, and loops once over the quay when the bag is light.',
 role: 'Creature', health: 18, collision: {width: 1.2, height: 1.4}, yaw: .78, pitch: .3,
 egg: ['#ece0cb', '#b82e2e'], build, coats, floats: true, motion: glider
}
