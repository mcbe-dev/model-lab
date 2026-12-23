import {sides} from '../kit.mjs'
import {rotate} from '../rig.mjs'
import {ramps, surface} from '../tones.mjs'
import {wave, smooth, fall, hold, ring, spun, range, hit, death} from '../curves.mjs'

const {abs, sin, cos, min, max, PI} = Math
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k)
const hub = [0, 34, 0], blade = [20.5, 2.5], letters = range(3).map(i => 'fx_letter_' + i)
const inside = i => [0, 18, 2 * i - 2]

// The posting slot: a brass frame around a dark mouth with the lamp burning behind it.
const slot = f => {
 if (f.side !== 1) return surface(ramps.gold, f)
 if (f.x < 1 || f.x > f.W - 2 || f.y < 1 || f.y > f.H - 2) return surface(ramps.gold, f)
 return f.y === f.H - 2 ? ramps.glow[f.x % 3 ? 2 : 1] : ramps.ink[0]
}

function rotorBlades(box, y) {
 for (const s of sides) {
  box('red', s * 5.5, y, 0, 6, 1, 3, {pitch: 7 * s})
  box('blade', s * 14.5, y, 0, 12, 1, 5, {pitch: 7 * s})
  box('red', 0, y, s * 5.5, 3, 1, 6, {roll: 7 * s})
  box('blade', 0, y, s * 14.5, 5, 1, 12, {roll: 7 * s})
 }
}

function build({bone, box, drum}) {
 bone('heart', 0, 20, 0, null)
 // The pillar: black foot, red barrel, navy collar and a stepped cap.
 box('slate', 0, 8, 0, 10, 1, 10)
 drum('ink', [0, 10, 0], 16, 3)
 drum('red', [0, 19, 0], 14, 15)
 drum('navy', [0, 27.5, 0], 17, 2)
 drum('red', [0, 29.5, 0], 14, 2)
 box('gold', 0, 31, 0, 7, 1, 7)
 box('slate', 0, 32, 0, 3, 2, 3)
 box('window', 0, 17, -6.2, 11, 10, 4)
 box('slot', 0, 23.9, -6.5, 10, 4, 3)
 box('guard', 0, 16, 6.6, 8, 8, 2)
 for (const s of sides) box('red+bolt:02', s * 7, 18.5, 0, 2, 12, 7)
 // Tail boom with a fin and an airmail tailplane.
 box('gold', 0, 22.5, 7.2, 5, 5, 1)
 box('slate', 0, 22.5, 11, 3, 3, 7)
 box('guard', 0, 22.5, 16, 1, 9, 5)
 box('cream+airmail:45:1', 0, 22.5, 16, 12, 1, 4)
 // Landing skids on braced struts.
 for (const s of sides) {
  box('slate', s * 7.5, 5, 0, 2, 2, 19)
  box('slate', s * 7.5, 6, -10.6, 2, 2, 4, {pitch: 32})
  for (const e of sides) box('navy', s * 6.3, 7.3, e * 5, 2, 5, 2, {roll: -28 * s})
 }
 bone('flap', 0, 25.5, -8)
 box('gold', 0, 24, -8.4, 8, 3, 1)
 box('red', 0, 22.7, -9, 4, 1, 1)
 bone('rotor', ...hub)
 box('slate', 0, 34.3, 0, 6, 2, 6)
 box('gold', 0, 36, 0, 4, 2, 4)
 rotorBlades(box, 34.2)
 // A luggage tag on a cord, tied to the foot of the fin.
 bone('cord', 0, 18, 16.5)
 box('ink', 0, 16.3, 16.5, 1, 4, 1)
 bone('tag', 0, 14.4, 16.5, 'cord')
 box('cream+envelope:02', 0, 12, 16.5, 1, 5, 7)
 letters.forEach((name, i) => {
  bone(name, ...inside(i))
  box('cream+envelope:13', ...inside(i), 7, 5, 1)
 })
}

// Where a point of the world sits inside the body when the body is moved by `at` and turned by pitch and roll.
const pivot = [0, 20, 0]
const local = (world, at, pitch, roll) => {
 const p = world.map((v, i) => v - pivot[i] - at[i])
 return rotate(rotate(p, [0, 0, -roll * PI / 180]), [-pitch * PI / 180, 0, 0]).map((v, i) => v + pivot[i])
}
const shift = (p, name, from, to) => p.move(name, ...to.map((v, i) => v - from[i]))
// How far the loose rotor reaches below its hub when it lies tilted.
const below = (tilt, yaw) => max(...range(4).flatMap(i => sides.map(e => {
 const a = (yaw + 90 * i) * PI / 180, x = blade[0] * cos(a) + e * blade[1] * sin(a)
 return x * sin(tilt * PI / 180) + .8 * cos(tilt * PI / 180)
})))

const copter = {
 step: .05,
 trail: {
  cord: {hz: 1.8, fade: .22, limit: 60, idle: {hz: 3, fade: .4}, death: {hang: true, limit: 95}},
  tag: {hz: 2.6, fade: .2, limit: 45, idle: {hz: 4, fade: .4}, death: {hang: true, limit: 60}}
 },
 clips: [
  {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'collect', length: 2.4, gesture: true}, hit(), death(2)
 ],
 rotor: (p, turns) => p.turn('rotor', 0, 360 * turns),
 idle(p, u) {
  p.move('heart', .5 * wave(u, .5), 1.1 * wave(u))
  p.turn('heart', 1.6 * wave(u, .1), 4 * wave(u), 2.2 * wave(u, .4))
  copter.rotor(p, 3 * u)
 },
 // The nose hangs down into the wind and the body bobs under the rotor, the tag streams behind.
 fly(p, u) {
  p.move('heart', 0, 1 + 1.1 * wave(u), .5 * wave(u, .3))
  p.turn('heart', -17 + 2.2 * wave(u, .22), 0, 2.5 * wave(u, .1))
  copter.rotor(p, 2 * u)
  p.turn('cord', -30 + 6 * wave(u, .3, 2), 0, 7 * wave(u, .35))
  p.turn('tag', -12 + 9 * wave(u, .5, 2), 0, 8 * wave(u, .55))
 },
 // Sinks to the quay, opens the flap, draws three letters off the floor through the slot and snaps shut.
 collect(p, u) {
  const t = 2.4 * u, rest = 1 - smooth((t - 2) / .4), snap = 1.6
  const low = hold(t, .12, .5, 1.62, 1.98), taken = i => 1.02 + .24 * i
  const knock = range(3).reduce((sum, i) => sum + ring(t, taken(i) - .04, 5, 9), 0), slam = ring(t, snap, 3.2, 5.5) * rest
  const at = [0, .9 * hold(t, 0, .14, .16, .4) - 2.5 * low + .25 * low * wave(t, 0, 1.6) - 1.2 * slam + 2.6 * hold(t, 1.7, 2.02, 2.06, 2.4), .7 * knock + 1.4 * slam]
  const pitch = 4 * hold(t, .1, .28, .3, .55) - 6 * low + 2 * knock + 7 * slam
  p.move('heart', ...at)
  p.turn('heart', pitch)
  copter.rotor(p, 4 * u)
  const open = smooth((t - .34) / .16) * (1 - fall((t - snap + .1) / .1))
  p.turn('flap', 96 * open + 12 * ring(t, .48, 5, 8) * open + 5 * knock * open + 26 * abs(ring(t, snap, 5, 9)) * rest)
  p.turn('cord', -22 * low)
  letters.forEach((name, i) => {
   const home = inside(i), go = min(1, max(0, (t - taken(i) + .56) / .56)), x = [-5, 4.5, -.5][i]
   const start = local([x, .6, [-17, -19.5, -23][i]], at, pitch, 0), high = local([1.9 * x, 12 + 3 * i, -25 - 2 * i], at, pitch, 0)
   const k = go * go * (1.6 - .6 * go), mouth = [0, 24, -9.5]
   const path = mix(mix(start, high, k), mix(high, mouth, k), k)
   const deep = smooth((t - taken(i)) / .12), pose = mix(path, [0, 24, -1], deep)
   const away = smooth((t - 1.9) / .3), out = t < .08 ? 0 : 1
   shift(p, name, home, out ? mix(pose, home, away) : home)
   p.grow(name, t < .03 ? 1 : max(.01, smooth((t - .1) / .16)))
   if (out) p.turn(name, (90 + 360 * smooth(k)) * (1 - away) + 360 * away, [35, -50, 15][i] * (1 - smooth(k * 1.1)))
  })
 },
 // A blow on the front: shoved back, it rings out under the rotor.
 hit(p, u) {
  const t = .4 * u, rest = 1 - smooth((u - .55) / .45), swing = ring(t, 0, 3.4, 5) * rest, late = ring(t, .04, 4.4, 5) * rest
  p.move('heart', 1.6 * late, -1.6 * swing, 4 * hold(u, 0, .28, .32, 1))
  p.turn('heart', 17 * swing, 7 * late, 17 * late)
  copter.rotor(p, u)
  p.turn('flap', 48 * abs(ring(t, 0, 3.6, 5)) * rest)
 },
 // The rotor runs down, the box drops on its skids, bounces once and falls on its side. A blade strikes the
 // quay on the way, which shears the rotor off its mast, and it rattles flat beside the cap.
 death(p, u) {
  const t = 2 * u, lands = .5, again = .78, flat = 1.18, off = 1.08
  const body = t => {
   const tip = 74 * Math.max(0, Math.min(1, (t - again) / (flat - again))) ** 2.2
   const rebound = t > flat ? 7 * max(0, 1 - ((t - flat - .11) / .11) ** 2) + 1.6 * max(0, 1 - ((t - flat - .29) / .07) ** 2) : 0
   const roll = -(-5 * hold(t, 0, .16, .2, .42) + 6 * smooth((t - .25) / .25) + 8.7 * smooth((t - lands) / .28) + tip - rebound)
   const lift = t < .2 ? 4 + 2 * smooth(t / .2) : t < lands ? 6 * (1 - ((t - .2) / (lands - .2)) ** 2) : t < again ? 2.8 * (1 - ((2 * t - lands - again) / (again - lands)) ** 2) : 0
   return {roll, lift, x: -3 * smooth((t - lands) / .7), pitch: 5 * ring(t, 0, 2.6, 4) * (1 - smooth((t - .5) / .3))}
  }
  const now = body(t)
  p.move('heart', now.x)
  p.turn('heart', now.pitch, 0, now.roll)
  p.land(1, /heart/)
  p.move('heart', 0, now.lift)
  const yaw = 360 * spun(t, 1.125, 1.12)
  p.turn('flap', 40 * abs(ring(t, lands, 4, 6)) + 34 * abs(ring(t, flat, 3, 4)) + 24 * smooth((t - flat) / .3))
  p.turn('rotor', 0, yaw)
  const at = p.pose.heart.position
  if (t > off) {
   const s = t - off, world = rotate([0, hub[1] - pivot[1], 0], [0, 0, now.roll * PI / 180])
   const tilt = now.roll * (1 - smooth(s / .3)) + 9 * ring(s, .3, 4, 7), out = smooth(s / .34)
   const from = [world[0] + at[0], world[1] + at[1] + pivot[1]]
   const x = from[0] + (at[0] + 19.5 - from[0]) * out + 5 * hold(s, 0, .12, .14, .34), y = max(from[1] * (1 - fall(s / .3)), below(abs(tilt), yaw))
   shift(p, 'rotor', hub, local([x, y, 0], at, 0, now.roll))
   p.turn('rotor', 0, 0, tilt - now.roll)
  }
 }
}

export default {
 id: 'pillar_copter',
 story: 'A pillar box that grew a rotor so it could collect from the rooftops. Its slot glows brighter as it fills, and it hums all the way back to the sorting room.',
 role: 'Creature', health: 22, collision: {width: 1.2, height: 2.2}, yaw: .62, pitch: .26, floats: true,
 egg: ['#b82e2e', '#ffdc44'], coats: {slot}, build, motion: copter
}
