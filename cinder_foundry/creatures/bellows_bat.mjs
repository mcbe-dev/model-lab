import {sides} from '../kit.mjs'
import {ramps, noise, pick, metal, rim} from '../brushes.mjs'
import {wave, smooth, drop, hold, hit, death, ring} from '../curves.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, steel, red, copper, lava} = ramps

export const styles = {
 // Membrane pleat: a dark fold, a lit crest, and leather that chars above a molten hem. Deep pleats are a tone darker.
 batWeb(f, deep) {
  const {x, y, W, H, side} = f, up = H - 1 - y, n = noise(x, y, f, side)
  if (side === 4) return red[1]
  if (side === 5) return lava[2 + x % 2]
  const heat = 3.6 - up * .95 + (n - .5) * .9
  if (heat > -.5) return pick(lava, heat)
  if (up < 7) return red[up === 5 || n > .6 ? 0 : 1]
  const fold = W === 1 ? -2 : x === 0 ? -1 : x === W - 1 ? .6 : 0
  return pick(red, 3 - deep + fold + (n > .84 ? .7 : n < .14 ? -.7 : 0) - (y < 3 ? 1 : 0))
 },
 // Leather rib of the bellows: a lit ridge over a shaded fold.
 batRib(f) {
  const {x, y, side} = f, n = noise(x, y, f, side)
  if (side > 3) return pick(red, (rim(f) === 0 ? 3 : 1) - (side === 5 ? 1 : 0) + (n > .7 ? 1 : 0))
  return pick(red, (y === 0 ? 4 : 1.6) + (n > .74 ? 1 : n < .22 ? -1 : 0))
 },
 batSeam: f => iron[noise(f.x, f.y, f, f.side) > .62 || (f.x + 3 * f.y) % 7 === 1 ? 1 : 0],
 // Enamel spar with a rivet every fifth texel along the front and back.
 batSpar: f => f.side % 2 && f.side < 4 && f.x % 5 === 2 && f.y === 1 ? steel[4] : metal(red, 3, f),
 // Ear tier: iron shell around a warm leather cup that sinks into shade at the root.
 batEar(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, 3), edge = Math.min(x, W - 1 - x)
  if (side !== 1 || !edge) return metal(iron, 2, f)
  return pick(red, 1 + Math.min(edge, 3) * .9 - (W > 7 ? Math.max(0, y - H + 3) * .8 : 0) + (n > .72 ? .8 : n < .25 ? -.6 : 0))
 },
 // Round eye: dark corners, a white-hot glint and a cooler lower lid.
 batEye(f) {
  const {x, y, W, H, side} = f
  if (side !== 1 || (x === 0 || x === W - 1) && (y === 0 || y === H - 1)) return iron[(x + y) % 2]
  if (x === 1 && y === 1) return lava[6]
  return lava[y === H - 1 ? 3 : y === H - 2 || x === W - 1 ? 4 : 5]
 },
 batNose: f => f.side === 1 && f.y === 1 && (f.x === 1 || f.x === f.W - 2) ? iron[0] : metal(copper, 3, f),
 // Nozzle mouth: a hot throat inside a dark lip on the underside.
 batNozzle: f => f.side === 5 && rim(f) > 0 ? lava[3 + (f.x + f.y) % 2] : metal(iron, 2, f)
}

export function model(creature) {
 const {bone, box} = creature('bellows_bat', {
  story: 'It roosts under the hottest flue and fans the coals with two riveted wings. The night crew calls it the draft.',
  role: 'Creature', health: 24, collision: {width: 1.6, height: 2.2}, yaw: .5, pitch: .16
 })
 bone('heart', 0, 25, 1, null)
 box('plate', 0, 27.5, 1, 14, 2, 10)
 box('iron', 0, 29, 0, 8, 2, 5)

 // Accordion torso: each rib hangs from the one above, so the chain can squeeze, swell and bend.
 const ribs = [[24.5, 14, 10], [21.5, 13, 9], [18.5, 11, 8], [15.5, 9, 7]]
 ribs.forEach(([y, w, d], i) => {
  bone('rib_' + i, 0, y + 1.5, 1, i ? 'rib_' + (i - 1) : 'heart')
  box('batSeam', 0, y + 1.5, 1, w - 3, 4, d - 3)
  box('batRib', 0, y, 1, w, 2, d - 2)
  box('batRib', 0, y, 1, w - 2, 2, d)
 })
 bone('plate', 0, 14, 1, 'rib_3')
 box('batSeam', 0, 14.5, 1, 6, 4, 5)
 box('plate', 0, 12.5, 1, 8, 2, 7)
 box('copper', 0, 10, 1, 5, 3, 5)
 box('batNozzle', 0, 7.5, 1, 4, 2, 4)
 for (const s of sides) {
  const out = {yaw: -s * 40, pivot: [s * 5, 12, -1]}
  bone('foot_' + side(s), s * 5, 12, -1, 'plate')
  box('iron', s * 5, 11, -1, 2, 3, 2, out)
  box('steel', s * 5, 8.5, -1, 1, 3, 1, out)
  box('steel', s * 5, 7, -2.5, 1, 1, 4, out)
  box('steel', s * 5, 8.5, -4, 1, 2, 1, out)
 }

 bone('head', 0, 30, -1)
 box('iron', 0, 33.5, -7, 16, 9, 6)
 box('iron', 0, 34, -2, 14, 10, 6)
 box('iron', 0, 38.5, -5, 12, 2, 8)
 box('plate', 0, 35.5, 1.4, 10, 5, 1)
 box('copper', 0, 35.5, 2, 4, 2, 1)
 box('slate', 0, 30.5, -11, 9, 3, 3)
 box('batNose', 0, 31.2, -12.6, 5, 3, 2, {pitch: 12})
 box('batSeam', 0, 28.5, -8, 6, 2, 7)
 for (const s of sides) {
  box('batSeam', s * 4.5, 34, -10, 7, 7, 1)
  box('ivory', s * 2.5, 28.2, -12, 1, 2, 1)
  box('plate', s * 7.7, 33.5, -3.5, 2, 6, 6)
 }
 bone('jaw', 0, 28, -5, 'head')
 box('slate', 0, 27, -8.3, 7, 2, 7)
 bone('eyes', 0, 34, -10.8, 'head')
 for (const s of sides) box('batEye', s * 4.5, 34, -10.8, 5, 5, 1)
 for (const s of sides) {
  const lean = {roll: -s * 22, pivot: [s * 5, 38, -3]}
  bone('ear_' + side(s), s * 5, 38, -3, 'head')
  box('batEar', s * 5.5, 41, -3, 9, 6, 2, lean)
  box('batEar', s * 5.5, 45.5, -3, 7, 4, 2, lean)
  box('batEar', s * 5.5, 48.5, -3, 5, 3, 2, lean)
  box('iron', s * 9.2, 40.5, -4, 2, 6, 3, lean)
  box('steel', s * 5.5, 51, -3, 2, 3, 2, lean)
 }

 const pleats = (s, z, rows) => rows.forEach(([x, top, h], i) =>
  box('batWeb:' + i % 2, s * x, top - h / 2, z + i % 2 * .6, 3, h, 1))
 for (const s of sides) {
  bone('wing_' + side(s), s * 7.5, 28, 4)
  box('plate', s * 7.5, 28, 4, 4, 4, 4)
  box('batSpar', s * 14.5, 31.3, 4.3, 16, 3, 3, {roll: s * 25})
  pleats(s, 4.2, [[10.5, 29, 9], [13.5, 30.5, 13], [16.5, 32, 16], [19.5, 33.5, 19]])
  box('iron', s * 21.5, 23, 4, 2, 22, 2)
  box('plate', s * 21.5, 34.5, 4.4, 4, 4, 4)
  box('ivory', s * 21.5, 37.5, 3.8, 2, 3, 2)

  bone('hand_' + side(s), s * 21.5, 34.5, 5, 'wing_' + side(s))
  box('batSpar', s * 27.5, 33.2, 5.8, 12, 2, 2, {roll: -s * 12})
  pleats(s, 5.9, [[21, 33, 19], [24, 33, 18], [27, 32.5, 16], [30, 32, 17]])
  box('iron', s * 32.5, 22, 5.8, 1, 20, 2)
  box('plate', s * 32.5, 32, 5.8, 3, 3, 3)

  bone('tip_' + side(s), s * 32.5, 32, 6.5, 'hand_' + side(s))
  box('batSpar', s * 37, 28.3, 7.4, 12, 2, 2, {roll: -s * 39})
  pleats(s, 7.5, [[33, 31, 17], [36, 28.5, 13], [39, 26, 10]])
  box('iron', s * 41.6, 19.5, 7.4, 1, 12, 2, {roll: s * 7})
 }
 [0, 1, 2].forEach(i => {
  bone('ember_' + i, 0, 6, 1, 'plate')
  box('lava', 0, 6, 1, 2, 2, 2)
 })
 for (const s of sides) [0, 1].forEach(i => {
  const x = s * (17 + 9 * i), name = 'ember_' + (s < 0 ? 3 + i : 5 + i)
  bone(name, x, 17, 5, i ? 'hand_' + side(s) : 'wing_' + side(s))
  box('gold', x, 17, 5, 2, 2, 2)
 })
 for (const i of [0, 1]) {
  bone('smoke_' + i, 0, 6, 1, 'plate')
  box('smoke', 0, 6, 1, 3, 3, 3)
 }
}

const {sin, cos, PI} = Math
// One wing beat: 1 at the top, -1 at the bottom. The way down takes 42 percent of the time.
const down = .42, phase = t => (t % 1 + 1) % 1
const beat = t => phase(t) < down ? cos(PI * phase(t) / down) : -cos(PI * (phase(t) - down) / (1 - down))
// Half folded on the way up, open on the way down.
const fold = t => phase(t) < down ? 0 : sin(PI * (phase(t) - down) / (1 - down)) ** 2
const pleated = ['rib_0', 'rib_1', 'rib_2', 'rib_3', 'plate']
const kick = (t, at, width) => sin(PI * Math.max(0, Math.min(1, (t - at) / width)))

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'fly', length: .7, loop: true, travel: true},
  {key: 'fan', length: 2.8, gesture: true}, hit, death(2.6)
 ],
 // Bellows between squeezed (-1) and full (1), with a bend that runs down the chain.
 pump(p, k, bend = () => 0) {
  const swell = 1 + .05 * k
  pleated.forEach((name, i) => {
   p.move(name, 0, k * (k > 0 ? -1 : -.8))
   p.turn(name, bend(i))
  })
  for (const name of ['rib_0', 'rib_1']) p.grow(name, swell, 1, swell)
  for (const name of ['rib_3', 'plate']) p.grow(name, 1 / swell, 1, 1 / swell)
 },
 // `up` lifts, `ahead` swings forward, `hem` throws the lower edge forward, `tuck` folds the outer segments.
 wing(p, s, {up = 0, ahead = 0, hem = 0, hand = 0, tip = 0, sweep = 0}) {
  p.turn('wing_' + side(s), hem, s * ahead, s * up)
  p.turn('hand_' + side(s), hem * .2, s * sweep, s * hand)
  p.turn('tip_' + side(s), hem * .2, s * sweep, s * tip)
 },
 stroke(p, t, reach, {base = 8, weight = 1, only = sides} = {}) {
  const k = reach / 20 * weight
  for (const s of only) motion.wing(p, s, {
   up: weight * base + k * 20 * beat(t), ahead: weight * 4 - k * 9 * beat(t - .06), hem: weight * -12 + k * 9 * beat(t - .16),
   hand: weight * -5 + k * (10 * beat(t - .1) - 9 * fold(t - .04)), tip: weight * -5 + k * (12 * beat(t - .19) - 12 * fold(t - .1)),
   sweep: -k * 5 * beat(t - .16)
  })
 },
 idle(p, u) {
  const t = 4 * u, sway = wave(u), rise = -1.5 * beat(t - .12)
  const look = 16 * (hold(u, .14, .2, .36, .43) - hold(u, .56, .63, .76, .84))
  p.move('heart', 1.2 * sway, rise, 0)
  p.turn('heart', -5 + 2 * beat(t - .2), 0, -2.5 * wave(u, .1))
  p.move('head', 0, -.35 * rise)
  p.turn('head', 5 - 2 * beat(t - .2), look, 2.5 * wave(u, .1) + look * .2)
  motion.stroke(p, t, 20)
  motion.pump(p, .15 + .75 * beat(t - .06), i => 1.6 * beat(t - .3 - i * .07))
  for (const s of sides) {
   p.turn('ear_' + side(s), 3 * beat(t - .3), 0, s * 1.5 * beat(t - .3))
   p.turn('foot_' + side(s), -8 + 7 * beat(t - .5))
  }
  p.turn('ear_left', 0, 0, -28 * ring(4 * u, 2.05, 3.2, 6))
  p.grow('eyes', 1, 1 - .85 * Math.max(kick(4 * u, .55, .2), kick(4 * u, 3.15, .2)), 1)
 },
 fly(p, u) {
  const rise = -1.8 * beat(u - .14)
  p.move('heart', 0, rise, 0)
  p.turn('heart', -44 + 3 * beat(u - .2))
  p.move('head', 0, 1 - .3 * rise, -.5)
  p.turn('head', 38 - 3 * beat(u - .2))
  motion.stroke(p, u, 27, {base: 6})
  motion.pump(p, .1 + .9 * beat(u - .06), i => -3 + 2.5 * beat(u - .3 - i * .08))
  for (const s of sides) {
   p.turn('ear_' + side(s), -16 + 4 * beat(u - .3), 0, s * -4)
   p.turn('foot_' + side(s), -26 + 8 * beat(u - .55))
  }
 },
 // A deep breath, three gusts, and two easy beats to settle.
 fan(p, u) {
  const t = 2.8 * u, inhale = hold(t, .05, .8, .86, 1.02)
  const gusts = [.86, 1.34, 1.82], blow = gusts.map(at => smooth((t - at) / .22) * (1 - smooth((t - at - .24) / (at > 1.8 ? .42 : .26))))
  const gust = blow[0] + blow[1] + blow[2], back = hold(t, .05, .8, .9, 1.04) + .55 * hold(t, 1.12, 1.34, 1.38, 1.5) + .55 * hold(t, 1.58, 1.8, 1.84, 1.96)
  const air = inhale * 1.5 - .9 * gust + .5 * (back - inhale)
  const calm = 1 - smooth(t / .3) + smooth((t - 2.2) / .4)
  motion.stroke(p, t / .9, 20 * calm)
  for (const s of sides) {
   motion.wing(p, s, {
    up: 20 * back - 12 * gust + sin(t * 36) * inhale, ahead: -24 * back + 46 * gust, hem: -6 * back + 24 * gust,
    hand: 6 * back - 4 * gust, tip: 6 * back - 4 * gust, sweep: -8 * back + 9 * gust
   })
   p.turn('ear_' + side(s), 10 * back - 16 * gust, 0, s * (5 * back - 6 * gust))
   p.turn('foot_' + side(s), 10 * gust - 12 * back)
  }
  p.move('heart', 0, 2.5 * inhale - 1.2 * gust, -2 * inhale + 3.5 * gust)
  p.turn('heart', -4 + 9 * back - 9 * gust)
  p.turn('head', 4 + 4 * back - 3 * gust)
  p.grow('eyes', 1, 1 - .5 * back - .25 * gust, 1)
  motion.pump(p, air, i => 3 * back - 4 * gust)
  // Sparks leave the nozzle and the hems with every gust.
  for (let i = 0; i < 7; i++) {
   const k = Math.max(...gusts.map(at => (t - at - .08 - i % 3 * .04) / .3).map(v => v > 0 && v < 1 ? v : 0))
   p.move('ember_' + i, 0, (i < 3 ? -14 : -2) * k, (i < 3 ? 5 * (i - 1) : -16) * k)
   p.grow('ember_' + i, sin(PI * k))
  }
 },
 hit(p, u) {
  const k = smooth(u / .3) * (1 - smooth((u - .34) / .66)), flinch = smooth(u / .42) * (1 - smooth((u - .42) / .58))
  const late = smooth((u - .2) / .4) * (1 - smooth((u - .6) / .4))
  p.move('heart', -1.5 * k, 1.2 * k, 5 * k)
  p.turn('heart', 17 * k, 6 * k, 12 * k)
  p.turn('head', -9 * k - 6 * late, -8 * k, -7 * k)
  for (const s of sides) {
   motion.wing(p, s, {up: (s > 0 ? 24 : 14) * flinch, ahead: 16 * flinch, hem: 10 * late, hand: -16 * flinch, tip: -8 * flinch - 12 * late, sweep: 8 * late})
   p.turn('ear_' + side(s), -14 * flinch, 0, s * -7 * late)
   p.turn('foot_' + side(s), 26 * late)
  }
  p.grow('eyes', 1, 1 - .7 * k, 1)
  motion.pump(p, -.9 * k, () => 4 * late)
 },
 death(p, u) {
  const t = 2.6 * u, shock = hold(t, 0, .15, .2, .5), alive = 1 - smooth((t - .85) / .35)
  const dive = smooth((t - .75) / .7), rest = smooth((t - 1.35) / .35), sink = .35 * smooth((t - .2) / .9) + .65 * drop((t - .85) / .55)
  p.move('heart', 3 * sin(t * 4.2) * alive, 0, 4 * shock)
  p.turn('heart', 14 * shock - 87 * dive, 338 * smooth((t - .15) / 1.35), 12 * sin(t * 6) * alive * smooth(t / .2) + 2 * rest)
  p.turn('head', -10 * shock + 86 * dive, 0, 7 * rest)
  p.move('head', 0, 2.4 * dive, .3 * dive)
  // The left wing keeps beating, the right one stalls and catches up.
  motion.stroke(p, t / .5 + .2, 22, {weight: alive, only: [1]})
  motion.stroke(p, t / .7 + .5, 15, {weight: alive, only: [-1]})
  for (const s of sides) {
   const slump = smooth((t - (s > 0 ? .85 : .95)) / .65), drag = kick(t, .95, .5) + .35 * kick(t, 1.45, .28)
   const [up, ahead, hem, curl] = s > 0 ? [-5, 20, 5, -9] : [-9, 19, 2, -13]
   motion.wing(p, s, {
    up: up * slump, ahead: ahead * slump - 16 * drag, hem: hem * slump,
    sweep: -4 * slump - 4 * drag, hand: curl * slump, tip: curl * slump
   })
   p.turn('ear_' + side(s), -14 * shock - 22 * rest, 0, s * -7 * rest)
   p.turn('foot_' + side(s), -34 * dive)
  }
  p.grow('eyes', 1, 1 - .55 * shock - .8 * rest * (1 - shock), 1)
  motion.pump(p, -.5 * shock + .4 * kick(t, .4, .6) - rest)
  p.land(sink)
  for (const i of [0, 1]) {
   const k = (t - 1.5 - .3 * i) / .7
   if (k > 0 && k < 1) p.move('smoke_' + i, 0, -10 * k, 8 * k)
   p.grow('smoke_' + i, k > 0 && k < 1 ? sin(PI * k) : 0)
  }
  p.move('heart', 0, 3 * kick(t, 1.4, .26) + .9 * kick(t, 1.66, .18))
 }
}
