import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, surface} from '../tones.mjs'
import {wave, smooth, fall, knots, range, ring, hit, death} from '../curves.mjs'

const {PI, sin, cos, tanh, exp, max, min, hypot} = Math

// A pressure gauge on each flank of the lamp house. Its storm mark sits toward the back.
function dial(f) {
 const {x, y, W, H} = f
 if (f.side !== 0 && f.side !== 2) return surface(ramps.red, f)
 const back = (f.side ? x : W - 1 - x) - (W - 1) / 2, up = (H - 1) / 2 - y, r = hypot(back, up)
 if (r > 4.6) return surface(ramps.red, f)
 if (r > 3.7) return ramps.gold[up > 2 ? 5 : up < -2 ? 2 : back > 0 ? 3 : 4]
 if (r > 2.7 && up >= 0) return back > 1 ? ramps.red[4] : (x + y) % 2 ? ramps.navy[2] : ramps.cream[5]
 return ramps.cream[up < -1 ? 3 : 5]
}

function build({bone, box, within, drum}) {
 // The float: a ballast keel under a tapered hull, a rope bumper and eight enamel segments.
 bone('heart', 0, 5, 0, null)
 box('plate', 0, 1, 0, 7, 2, 7)
 box('navy', 0, 2.5, 0, 12, 2, 12)
 drum('rope', [0, 4, 0], 20, 2)
 for (let i = 0; i < 8; i++) within([0, 6, 0], {yaw: 45 * i}, () => {
  if (i % 2) box('cream+airmail:0123', 0, 0, -7.5, 7, 4, 3)
  else box('red', 0, .2, -7.6, 7, 4, 3)
 })
 box('navy', 0, 6.5, 0, 12, 1, 12)
 // The tower: four raked legs around the bell carry the lamp house.
 bone('tower', 0, 7, 0)
 for (const s of sides) for (const e of sides) box('navy', s * 4.9, 11.6, e * 4.6, 1, 10, 1, {pitch: -8 * e, roll: 8 * s})
 box('navy', 0, 16.5, 0, 10, 1, 9)
 box('red', 0, 21.5, 0, 10, 9, 9)
 box('window', 0, 21.5, -5.4, 10, 9, 2)
 box('guard', 0, 21.5, 5, 8, 7, 1)
 box('navy', 0, 26.5, -.4, 12, 1, 12)
 box('red', 0, 27.5, 0, 8, 1, 7)
 for (const s of sides) box('dial', s * 5.5, 21.5, 0, 1, 9, 9)
 for (const s of sides) {
  bone('needle_' + side(s), s * 6.4, 21.5, 0, 'tower')
  box('ink', s * 6.4, 22.5, 0, 1, 4, 1)
 }
 bone('bell', 0, 15.5, 0, 'tower')
 box('ink', 0, 15, 0, 1, 2, 1)
 box('gold', 0, 14, 0, 3, 1, 3)
 box('gold', 0, 12.2, 0, 5, 3, 5)
 box('gold+mouth:5', 0, 10.4, 0, 7, 1, 7)
 bone('clapper', 0, 13, 0, 'bell')
 box('ink', 0, 10.4, 0, 1, 2, 1)
 box('ink', 0, 8.6, 0, 2, 2, 2)
 bone('mast', 0, 28, 0, 'tower')
 box('gold', 0, 29.3, 0, 2, 3, 2)
 // Three hollow cups. The wind fills the open side, so the closed side leads.
 bone('cups', 0, 31.3, 0, 'mast')
 box('gold', 0, 31.3, 0, 3, 2, 3)
 for (const i of range(3)) within([0, 31.3, 0], {yaw: 120 * i}, () => {
  box('stripes', 0, 0, -3.5, 1, 1, 5)
  box('red+hollow:0', 1.5, 0, -7.5, 1, 4, 4)
  box('red', 2.4, 0, -7.5, 1, 2, 2)
  for (const s of sides) {
   box('red+lip:0', 0, s * 1.5, -7.5, 2, 1, 4)
   box('red+lip:0', 0, 0, -7.5 + s * 1.5, 2, 2, 1)
  }
 })
}

const swell = 2, strokes = 1.1, release = .4
const strikes = range(5).map(i => release + i / (2 * strokes))

const buoy = {
 clips: [
  {key: 'idle', length: 3, loop: true}, {key: 'drift', length: 1.5, loop: true, travel: true, step: .05},
  {key: 'toll', length: 3, gesture: true, step: .05}, hit(), {...death(2.2), step: .05}
 ],
 trail: {mast: {hz: 3.5, fade: .22, limit: 5}},
 cups: (p, turns) => p.turn('cups', 0, -360 * turns),
 // Degrees from fair weather (-60) over change (0) to storm (60).
 gauge(p, reading) {
  for (const s of sides) p.turn('needle_' + side(s), reading)
 },
 // The float rides the swell about its waterline and the tower follows late.
 idle(p, u) {
  p.move('heart', 0, swell + .8 * wave(u, .1))
  p.turn('heart', 3.5 * wave(u, .25), 5 * wave(u, .15), 5 * wave(u))
  p.turn('tower', 1 * wave(u, .4), 0, 1.4 * wave(u, .15))
  p.turn('bell', -4 * wave(u, .33), 0, -8 * wave(u, .08))
  p.turn('clapper', -3 * wave(u, .42), 0, -7 * wave(u, .17))
  buoy.cups(p, 2 * u + .04 * wave(u, .3))
  buoy.gauge(p, -34 + 6 * wave(u, .25) + 1.5 * wave(u, 0, 3))
 },
 drift(p, u) {
  p.move('heart', 0, swell + .3 + .9 * wave(u, .2))
  p.turn('heart', -6 + 5 * wave(u), 3 * wave(u, .4), 5 * wave(u, .3))
  p.turn('tower', -1 + 1.5 * wave(u, .15), 0, 1.4 * wave(u, .45))
  p.turn('bell', 5 - 6 * wave(u, .12), 0, -9 * wave(u, .4))
  p.turn('clapper', 2 - 5 * wave(u, .22), 0, -9 * wave(u, .5))
  buoy.cups(p, 2 * u)
  buoy.gauge(p, -14 + 6 * wave(u, .2) + 2.5 * wave(u, 0, 3))
 },
 // The gauge climbs to storm, the bell is hauled aside and let go, and the clapper beats the rim at each end of the swing.
 toll(p, u) {
  const t = 3 * u, phase = 2 * PI * strokes * (t - release), rest = 1 - smooth((t - 2.5) / .5)
  const power = (t < release ? smooth(t / release) : exp(-1.5 * max(0, t - 1.9))) * rest
  const swing = t < release ? -power : -power * cos(phase), jar = strikes.reduce((sum, at, i) => sum + (i % 2 ? 1 : -1) * ring(t, at, 7, 9), 0) * rest
  buoy.idle(p, 0)
  p.move('heart', 0, .8 * wave(u) + smooth(t / release) * rest)
  p.turn('heart', 2 * wave(u) * rest, 0, -5 * swing)
  p.turn('tower', 0, 0, -1.5 * swing + 1.6 * jar)
  p.turn('bell', 0, 0, 34 * swing + 4 * jar)
  p.turn('clapper', 0, 0, t < release ? 12 * sin(PI * min(1, t / .3)) - 23.6 * smooth((t - .2) / .2) : 24 * power * tanh(4 * sin(phase - .8 * PI)))
  buoy.cups(p, 5 * (.35 * u + .65 * smooth(u)))
  buoy.gauge(p, 86 * smooth(t / .45) * (1 - smooth((t - 2) / .9)) + 9 * jar)
 },
 // A shove from the front corner. The ballast rights the float, and the bell and the needle follow late.
 hit(p, u) {
  const knock = knots(u, [[0, 0], [.3, 1], [.65, -.4], [1, 0]]), late = knots(u, [[.1, 0], [.45, 1], [.75, -.45], [1, 0]])
  buoy.idle(p, 0)
  p.move('heart', 0, -.8 * knock, 2 * knots(u, [[0, 0], [.35, 1], [1, 0]]))
  p.turn('heart', 11 * knock, 0, 13 * knock)
  p.turn('tower', 2 * late, 0, 2 * late)
  p.turn('bell', -14 * late, 0, -18 * late)
  p.turn('clapper', 8 * knock, 0, 12 * knock)
  buoy.cups(p, smooth(u))
  buoy.gauge(p, 50 * knots(u, [[0, 0], [.2, 1], [.45, -.3], [.7, .2], [1, 0]]))
 },
 // It lists twice, each time further, capsizes, slams down on its flank and rocks until bell and cups are still.
 death(p, u) {
  const t = 2.2 * u, over = fall((t - .6) / .6), slam = 1.2, flat = 98
  const list = knots(t, [[0, 0], [.3, -9], [.65, 12], [slam, 0]])
  p.move('heart', 6 * smooth((t - .6) / .7), swell)
  p.turn('heart', .4 * list * (1 - over), 9 * ring(t, slam, 1.8, 3.2), list + flat * over - 7 * ring(t, slam, 2.6, 5))
  p.turn('tower', 0, 0, 2 * ring(t, slam, 5, 6))
  p.turn('bell', 0, 0, -1.2 * list - 44 * over + 16 * ring(t, slam, 2.4, 3.5))
  p.turn('clapper', 0, 0, -.8 * list - 14 * over + 12 * ring(t, slam, 3.2, 3.5))
  buoy.cups(p, 1.25 * (1 - (1 - min(1, t / 1.75)) ** 2.4))
  buoy.gauge(p, -34 + 24 * ring(t, .02, 3, 3) - 40 * smooth((t - .5) / 1.1) + 10 * ring(t, slam, 5, 5))
  p.land(smooth(t / .55))
 }
}

export default {
 id: 'gauge_buoy',
 story: 'A harbour buoy that reads the weather. It floats just above the quay, counts the wind on its brass cups and rings its bell when a storm is close.',
 role: 'Creature', health: 24, collision: {width: 1, height: 1.8}, yaw: .62, pitch: .24,
 egg: ['#c93a35', '#eeb02e'], coats: {dial},
 marks: {
  hollow: f => ramps.red[f.x % 3 && f.y % 3 ? 0 : 1],
  lip: () => ramps.cream[4],
  mouth: ({x, y, W, H}) => min(x, y, W - 1 - x, H - 1 - y) ? ramps.ink[(x + y) % 2] : undefined
 },
 build, motion: buoy
}
