import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, fall, knots, spun, ring, hit, death} from '../curves.mjs'
import {biped, stand, step, place, paced} from '../gait.mjs'
import {ramps, surface} from '../tones.mjs'

const {sin, cos, atan2, PI, floor, max, hypot} = Math
const HIP = [21, .5], KNEE = [12, -2.5], ANKLE = [3.5, .5], X = 4
const middle = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
const lean = (a, b) => atan2(a[1] - b[1], a[0] - b[0]) * 180 / PI

const coats = {
 // Paper wound on the reel, one ring per layer.
 coil(f) {
  if (f.side !== 0 && f.side !== 2) return surface(ramps.cream, f)
  return ramps.cream[floor(hypot(f.x + .5 - f.W / 2, f.y + .5 - f.H / 2) * 1.1) % 2 ? 0 : 2]
 },
 // Copper wire wound around the magnets of the sounder.
 winding: f => f.side > 3 ? ramps.ink[3] : ramps.gold[f.y % 2 ? 1 : 3]
}
const marks = {
 // Dots and dashes along the middle of the tape.
 morse: ({x, y, W}, [from = 0]) => x === floor(W / 2) && '1011010111010110'[(y + from) % 16] === '1' ? ramps.navy[1] : undefined,
 // One brass rivet in every corner of a narrow plate.
 studs: ({x, y, W, H}) => (x === 0 || x === W - 1) && (y === 1 || y === H - 2) ? ramps.gold[4] : undefined
}

// The heights at which the flying signs rest inside the cabinet.
const signs = {fx_dot_a: 33, fx_dot_b: 30.5, fx_dash: 28}

function build({bone, box, within}) {
 bone('heart', 0, 22, 0, null)
 box('slate', 0, 23.5, 0, 11, 3, 9)
 box('navy', 0, 30, 0, 12, 10, 10)
 box('window', 0, 30.5, -5.5, 10, 9, 2)
 box('guard', 0, 35.5, 0, 13, 1, 11)
 box('guard', 0, 24, -5, 12, 2, 1)
 box('cream+airmail:0123', 0, 30, 5.5, 8, 8, 1)
 box('plate', -6.5, 30, 0, 1, 7, 7)
 for (const s of sides) box('gold', -7.5, 31.5, s * 2, 1, 2, 2)
 box('gold', 0, HIP[0], HIP[1], 13, 2, 2)
 box('gold', 7.5, 31, 0, 3, 2, 2)
 box('gold', 7, 23, 4, 3, 2, 4)
 // The key stands on the right of the roof and the sounder on the left.
 box('gold', -3, 36.5, -4, 2, 1, 2)
 box('slate', -3, 37.5, 1.5, 3, 3, 2)
 box('winding', 3, 37.5, -2, 5, 3, 3)
 box('slate', 3, 38.4, 3, 2, 4, 2)
 bone('key', -3, 39.5, 1.5)
 box('gold', -3, 39.5, -.5, 1, 1, 9)
 box('ink', -3, 40, -4.5, 3, 2, 3)
 box('red', -3, 40, 3.5, 2, 2, 2)
 bone('sounder', 3, 40.5, 3)
 box('gold', 3, 40.5, .7, 1, 1, 7)
 box('slate', 3, 40, -2, 5, 1, 2)
 // The paper reel: a flanged ring of eight blocks around the wound tape.
 bone('reel', 9.5, 31, 0)
 for (let i = 0; i < 8; i++) {
  const a = i * PI / 4
  box(i % 2 ? 'red' : 'cream', 9.5, 31 + 5 * cos(a), 5 * sin(a), 2, 2, 5, {pitch: i * 45})
 }
 box('coil', 9.5, 31, 0, 1, 8, 8)
 box('gold', 9.5, 31, 0, 3, 3, 3)
 // The tape leaves the back of the reel, runs through the brass guide and hangs free below it.
 bone('tape', 7.5, 22, 4)
 box('cream+morse:02', 7.5, 27, 4, 1, 10, 3)
 bone('tape_end', 7.5, 22, 4, 'tape')
 box('cream+morse:02:3', 7.5, 19, 4, 1, 6, 3)
 bone('tape_tip', 7.5, 16, 4, 'tape_end')
 box('cream+morse:02:1', 7.5, 14, 4, 1, 4, 3)
 for (const s of sides) {
  const n = side(s), x = s * X
  bone('leg_' + n, x, ...HIP)
  within([x, ...middle(HIP, KNEE)], {pitch: lean(HIP, KNEE)}, () => {
   box('navy+studs', 0, 1, 0, 4, 7, 4)
   box('gold', 0, -1.6, 0, 5, 1, 5)
  })
  for (let i = 0; i < 3; i++) box('red', x, ...KNEE, 4, 5, 3, {pitch: 60 * i})
  box('gold', x, ...KNEE, 6, 2, 2)
  bone('shin_' + n, x, ...KNEE, 'leg_' + n)
  within([x, ...middle(KNEE, ANKLE)], {pitch: lean(KNEE, ANKLE)}, () => {
   for (const e of sides) box('plate', e * 1.5, -.2, 0, 1, 7, 3)
   box('gold', 0, -.5, 0, 2, 8, 2)
  })
  bone('foot_' + n, x, ...ANKLE, 'shin_' + n)
  box('gold', x, ...ANKLE, 5, 2, 2)
  box('guard', x, 2, -.5, 6, 2, 8)
  box('ink', x, .5, -.5, 7, 1, 10)
 }
 // The lamp lights up by sliding a bright pane out through the window. Dots and dashes fly off the sounder.
 bone('fx_lamp', 0, 30.5, -5.9)
 box('glow', 0, 30.5, -5.9, 6, 5, 1)
 for (const [name, y] of Object.entries(signs)) {
  bone(name, 3, y, 0)
  box('bolt', 3, y, 0, name === 'fx_dash' ? 5 : 2, 2, 2)
 }
}

const legs = biped()
const gait = {reach: 10, duty: .6, lift: 3.5, peel: 8, curl: 5, toe: 4}
// The message, in seconds: the key goes down at the first number and up at the second.
const message = [[.42, .5, 'fx_dot_a'], [.68, .76, 'fx_dot_b'], [.94, 1.18, 'fx_dash'], [1.38, 1.46, 'fx_dot_a'], [1.64, 1.9, 'fx_dash']]
const pressed = (t, late = 0) => message.reduce((sum, [a, b]) => sum + smooth((t - late - a) / .07) * (1 - smooth((t - late - b) / .07)), 0)
const recoil = (t, hz, fade, late = 0) => message.reduce((sum, [, b]) => sum + ring(t, b + late + .05, hz, fade), 0)

// Moves the lit pane in front of the window and back behind it.
const lamp = (p, on) => p.move('fx_lamp', 0, 0, -.5 * on)
// Sends one sign up from the sounder. It rests inside the cabinet at full size.
function send(p, name, t, from) {
 const v = (t - from) / .6
 p.move(name)
 p.grow(name, 1)
 if (v <= -.1 || v >= 1.1) return
 const inside = v <= 0 || v >= 1
 p.grow(name, inside ? .01 : max(.01, smooth(v / .2) * (1 - smooth((v - .55) / .45))))
 if (!inside) p.move(name, 0, 42 - signs[name] + 6 * smooth(v * .8 + .1), 0)
}

const stilts = {
 step: .05,
 trail: {
  tape_end: {hz: 1.7, fade: .22, limit: [40, 40, 8], hang: true, death: {hang: false, limit: 30}},
  tape_tip: {hz: 2.6, fade: .22, limit: [40, 40, 8], death: {limit: 25}}
 },
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.2, loop: true, travel: true, ...paced(1.2, {reach: 10, duty: .6})},
  {key: 'tap', length: 2.6, gesture: true}, hit(), death(2.2)
 ],
 // The reel ratchets round tooth by tooth. The pistons leak down slowly and are pumped up again in two strokes.
 idle(p, u) {
  const t = 3 * u, tooth = floor(8 * u), f = (8 * u - tooth) * .375
  const click = ring(f, .1, 7, 16)
  p.turn('reel', 45 * (tooth + smooth(f / .13)) + 9 * click)
  p.move('heart', 0, knots(t, [[0, 0], [1.95, -1.1], [2.1, -.45], [2.25, -.6], [2.42, .15], [2.6, -.06], [2.8, 0], [3, 0]]) - .1 * click)
  p.turn('heart', .5 * ring(t, 2.05, 4, 6))
  p.turn('key', -8 * (knots(t, [[.95, 0], [1.02, 1], [1.08, 1], [1.15, 0]]) + knots(t, [[1.25, 0], [1.32, 1], [1.38, 1], [1.45, 0]])) + 3 * ring(t, 1.45, 5, 9))
  stand(p, legs)
 },
 walk(p, u) {
  const t = 1.2 * u, knock = (hz, fade) => [0, .6].reduce((sum, at) => sum + ring(t, at, hz, fade) + ring(t + 1.2, at, hz, fade), 0)
  p.move('heart', 1.9 * wave(u, .05), -.55 + .35 * cos(4 * PI * (u - .3)) - .7 * knock(3, 8), 0)
  p.turn('heart', -2 - 1.2 * knock(3, 7), 2 * wave(u, .05), 0)
  p.turn('key', 5 * knock(5, 7))
  p.turn('sounder', 3 * knock(6, 8))
  p.turn('reel', 360 * u)
  for (const {at, chain, bend} of legs) {
   const {y, z, pitch} = step(u - at, gait)
   place(p, chain, {y, z, pitch, bend})
  }
 },
 tap(p, u) {
  const t = 2.6 * u, down = pressed(t), answer = pressed(t, .06)
  const ready = smooth((t - .05) / .25) * (1 - smooth((t - 2.05) / .35))
  const fed = message.reduce((sum, [a, b]) => sum + (b - a > .15 ? 1.5 : .8) * smooth((t - a) / (b - a + .06)), 0)
  const out = fed * (1 - smooth((t - 2.05) / .38))
  p.move('heart', 0, -1.4 * ready - .55 * down + .35 * recoil(t, 4, 9) + .3 * ring(t, 2.4, 5, 14) * (1 - u), 0)
  p.turn('heart', -3 * ready - 1.3 * down + .8 * recoil(t, 4, 9))
  p.turn('key', 5 * ready * (1 - down) - 13 * down + 4 * recoil(t, 5, 10))
  p.turn('sounder', -7 * answer + 3 * recoil(t, 6, 12, .06))
  p.turn('reel', 30 * out)
  p.move('tape', 0, -out)
  lamp(p, answer)
  for (const [a, , sign] of message) send(p, sign, t, a + .06)
  stand(p, legs)
 },
 hit(p, u) {
  const k = knots(u, [[0, 0], [.2, 1], [.5, -.3], [.75, .1], [1, 0]])
  p.move('heart', 0, -1.6 * knots(u, [[0, 0], [.3, 1], [.65, -.1], [1, 0]]), 1.6 * k)
  p.turn('heart', 9 * k, -5 * k, 2 * k)
  p.turn('key', knots(u, [[0, 0], [.15, 10], [.4, -8], [.65, 4], [1, 0]]))
  p.turn('sounder', knots(u, [[0, 0], [.25, 6], [.5, -4], [.75, 2], [1, 0]]))
  p.turn('reel', -14 * knots(u, [[0, 0], [.3, 1], [1, 0]]))
  stand(p, legs)
 },
 // One knee gives way, then the other. The cabinet sits down behind its feet and drops onto its back.
 death(p, u) {
  const t = 2.2 * u
  const pitch = knots(t, [[0, 0], [.12, -4], [.3, 0], [.55, 2], [.85, 12]]) + 78 * fall((t - .82) / .38)
   - knots(t, [[1.2, 0], [1.32, 8], [1.45, 0], [1.53, 2.5], [1.62, 0]])
  p.turn('heart', pitch, knots(t, [[.15, 0], [.5, -7], [.85, 5], [1.2, 0]]), knots(t, [[.12, 0], [.45, -15], [.55, -13], [.85, 7], [1.2, 0]]))
  p.land(1, /^(heart|reel)$/)
  const ground = p.pose.heart.position[1]
  const height = knots(t, [[0, 0], [.12, .3], [.45, -5], [.55, -4.6], [.85, -10], [1.02, -12.5], [1.2, -24]])
  p.pose.heart.position[1] = max(ground, height) + knots(t, [[1.2, 0], [1.32, 1.2], [1.45, 0]])
  p.move('heart', knots(t, [[.12, 0], [.45, 1.5], [.85, -.8], [1.2, 0]]), 0, knots(t, [[.12, 0], [.5, 2], [.85, 7], [1.2, 11.5]]))
  p.turn('key', knots(t, [[0, 0], [.1, 9], [.25, 0]]) + 12 * ring(t, 1.2, 4, 5) - 3 * smooth((t - 1.2) / .3))
  p.turn('sounder', 7 * ring(t, 1.22, 5, 6))
  p.turn('reel', spun(t, 270, 1.6))
  const skid = knots(t, [[.8, 0], [1.3, 7.6]])
  for (const {s, chain, bend} of legs) {
   const late = s > 0 ? 0 : .06
   place(p, chain, {bend, x: s * .6 * smooth((t - .9) / .4), z: -skid + (s > 0 ? 0 : 1.2 * smooth((t - 1) / .4)), pitch: knots(t - late, [[1, 0], [1.2, 9], [1.42, 0]])})
  }
 }
}

export default {
 id: 'telegraph_stilts',
 story: 'A telegraph cabinet on two piston legs. It walks the length of the quay reading the tape aloud, and taps out a reply before anyone has asked for one.',
 role: 'Creature', health: 30, collision: {width: 1, height: 2.6}, yaw: .6, pitch: .2,
 egg: ['#29596f', '#f7c944'], coats, marks, build, motion: stilts
}
