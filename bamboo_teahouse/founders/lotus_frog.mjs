import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, arc, bounce, hit, four} from '../beats.mjs'
import {ramps, cluster, center, rim, grain, shade, solid} from '../pigments.mjs'
import {ring} from '../limbs.mjs'
import {stand, blow} from '../gait.mjs'
import {side} from '../../_build/sides.mjs'

const {max, min, abs, hypot, floor, round, sin, cos, PI} = Math

// Distance to the nearest large skin spot, in spot radii. A face holds one spot per 8 x 6 patch at most.
function spot({x, y, W, H, side}) {
 const i = floor(x / 8), k = floor(y / 6), a = cluster(i, k, W, H, side * 5 + 1, 1), b = cluster(k, i, H, W, side * 3 + 2, 1)
 return a < .35 ? 9 : hypot((x + .5 - i * 8 - 2.5 - 3 * b) / 2.1, (y + .5 - k * 6 - 2 - 2 * a) / 1.6)
}
function skin(f) {
 if (f.side === 5) return shade('dough', 3, f)
 const d = spot(f)
 return d < .8 ? ramps.stalk[2] : d < 1.25 ? ramps.stalk[f.y % 2 ? 1 : 2] : shade('stalk', 4, f, {grain: .14})
}
// The flank runs out into the cream belly over a ragged yellow-green line.
function flank(f) {
 const edge = f.H - 2 - (cluster(f.x, 0, f.W, 1, f.side) > .5 ? 1 : 0)
 return f.side > 3 || f.y < edge ? skin(f) : f.y === edge ? ramps.stalk[5] : ramps.dough[3]
}
// Dark crossbars run around the folded hind leg and mirror from its middle, so they meet on every side.
function bars(f) {
 const {x, y, W, H, side} = f, along = side === 0 || side === 2 ? x : side > 3 ? y : -9, d = abs(along + .5 - (side > 3 ? H : W) / 2)
 return along >= 0 && (d < 1 || d > 2.6 && d < 4.6) ? ramps.stalk[2] : shade('stalk', 4, f, {grain: .14})
}
// A smooth curve through [time, value] pairs. It lies flat at every turning point, so nothing overshoots.
function track(t, ...keys) {
 const i = max(0, keys.findLastIndex(([at]) => at <= t)), next = keys[i + 1]
 if (!next) return keys[i][1]
 const slope = n => keys[n] && keys[n + 1] ? (keys[n + 1][1] - keys[n][1]) / (keys[n + 1][0] - keys[n][0]) : 0
 const [l, m, r] = [i - 1, i, i + 1].map(slope), [a, b] = [[l, m], [m, r]].map(([v, w]) => v * w > 0 ? 2 * v * w / (v + w) : 0)
 const long = next[0] - keys[i][0], s = unit((t - keys[i][0]) / long), k = s * s * (3 - 2 * s)
 return keys[i][1] * (1 - k) + next[1] * k + long * s * (1 - s) * (a * (1 - s) - b * s)
}
// The lids grow down over the eyes: 0 is wide awake, 1 is shut. `sink` presses the eyes into the head, as a frog does to swallow.
function eyes(p, shut, sink = 0) {
 for (const s of sides) {
  p.grow('lid_' + side(s), 1, 1 + 2.5 * unit(shut), 1)
  p.move('eye_' + side(s), 0, -sink)
 }
}
// Sends a hind leg from where it stands into one long line behind the hip, `slope` degrees below level. The heel comes up
// first and the toes push off last, so the ankle never sinks lower than the turned foot allows.
function trail(p, leg, amount, slope, {peel = 3, sole = slope - 172} = {}) {
 const [shin, paw] = ['shin', 'paw'].map(part => leg.replace('leg', part)), s = leg.endsWith('left') ? 1 : -1, a = slope * PI / 180
 const ankle = [s * 12, 1.6, 8], from = p.world(paw, ankle), hip = p.world(leg, [s * 6.5, 7, 9]), long = 20.75
 const pitch = sole * amount ** peel, turn = pitch * PI / 180
 const y = max(from[1] + (hip[1] - long * sin(a) - from[1]) * amount, ...[-12.2, 1.2].map(z => max(1.6 * cos(turn), -.6 * cos(turn)) + z * sin(turn)))
 const z = from[2] + (hip[2] + long * cos(a) - from[2]) * amount, out = (long ** 2 - (y - hip[1]) ** 2) ** .5
 p.reach(leg, shin, ankle, [hip[0] + s * 5.5, y, min(z, hip[2] + out)], {bend: 1})
 p.level(paw, pitch)
 // The thigh swings through half a turn. Keep its angle on one side of that, so that no frame spins it the long way round.
 for (const [name, way] of [[leg, 1], [shin, -1], [paw, 1]]) {
  const {rotation} = p.pose[name]
  if (rotation[0] * way < -60) rotation[0] += 360 * way
 }
}
// Lets a carried part go: `free` 0 leaves it where the body has it, 1 puts its pivot at a world point with a facing of its own.
function shed(p, name, parent, pivot, free, goal, turn) {
 if (!free) return
 const at = p.world(name, pivot).map((v, i) => v + (goal[i] - v) * free)
 p.level(name, ...turn)
 p.pose[name].position = p.local(parent, at).map((v, i) => v - pivot[i])
}
const blinks = (t, ...times) => max(...times.map(at => bounce(t, at, .13)))

export default {
 id: 'lotus_frog',
 story: 'A pond frog who wraps sticky rice in lotus leaves for the morning crowd. It wears the widest leaf as a hat and carries the day\'s parcel on its back.',
 role: 'Creature', health: 14, collision: {width: 1.1, height: 1.2}, yaw: .62, pitch: .26,
 build({bone, box, drum}) {
  bone('heart', 0, 6, 1, null)
  box('flank', 0, 10.4, -1, 16, 9, 15, {pitch: 20})
  box('flank', 0, 6.4, 8.6, 18, 8, 9, {pitch: 6})
  box('rump', 0, 6, 13, 13, 7, 3, {pitch: 6})
  box('frogbelly', 0, 3.4, 2, 15, 4, 18, {pitch: 3})
  box('frogbelly', 0, 7.5, -7.4, 13, 8, 4, {pitch: 16})

  bone('parcel', 0, 11, 7)
  box('mat', 0, 11.4, 6.8, 13, 1, 11, {pitch: 10})
  box('parcel', 0, 14.4, 7.2, 11, 5, 9, {pitch: 10})
  box('twine', 0, 14.4, 7.2, 1, 6, 10, {pitch: 10})
  box('twine', 0, 14.4, 7.2, 12, 6, 1, {pitch: 10})
  box('gold', 0, 17.8, 6.7, 2, 2, 2, {pitch: 10})
  for (const s of sides) box('gold', s * 2.6, 18, 6.7, 4, 2, 1, {roll: -s * 20})

  bone('head', 0, 11, -6)
  box('froghead', 0, 14, -12, 18, 6, 12)
  box('frogcrown', 0, 18.5, -5, 11, 7, 9)
  for (const s of sides) {
   bone('eye_' + side(s), s * 6.4, 16, -11.5, 'head')
   box('frogcrown', s * 6.2, 19.3, -11, 6, 7, 7)
   box('frogeye:' + side(s), s * 7.5, 20, -12.6, 6, 6, 6)
   box('froglid', s * 7.4, 23.3, -12.4, 7, 2, 7)
   // Two plates hang from the brow and grow down over the eye, one in front and one at the side.
   bone('lid_' + side(s), s * 7.4, 24, -12.4, 'eye_' + side(s))
   box('froglid', s * 7.9, 23, -15.7, 7, 2, 1)
   box('froglid', s * 10.7, 23, -12.2, 1, 2, 7)
  }
  bone('jaw', 0, 10, -7, 'head')
  box('frogbelly', 0, 9.5, -12.2, 17, 3, 11)
  bone('throat', 0, 9, -8, 'jaw')
  box('throat', 0, 7.6, -11.4, 12, 4, 8)
  // The tongue extends from its heel on the jaw; both blocky segments share that scale pivot.
  bone('tongue', 0, 10.4, -13.3, 'jaw')
  box('tongue', 0, 10.4, -14.8, 3, 1, 3)
  box('tongue', 0, 10.4, -16.8, 2, 1, 1)

  bone('hat', 0, 22, -1, 'head')
  // The rim is wavy: turned up in front, so that the pale underside frames the eyes, and drooping behind.
  for (const [i, tilt] of [-27, -21, 7, 20, 12, 24, 3, -25].entries()) {
   const a = i * PI / 4, t = tilt * PI / 180, out = 5 + 3.5 * cos(t)
   box('leaf', -out * sin(a), 22.9 - 3.5 * sin(t), 1.2 - out * cos(a), 9, 1, 7, {pitch: -tilt, yaw: i * 45})
  }
  drum('leafcap', 0, 23.2, 1.2, 13, 1)
  bone('bud', 0, 23.5, 1.2, 'hat')
  box('lotus', 0, 26, 1.2, 3, 5, 3)
  for (const s of sides) box('petal', s * 2.1, 26, 1.2, 1, 4, 4, {roll: -s * 32})
  for (const s of sides) box('petal', 0, 26, 1.2 + s * 2.1, 4, 4, 1, {pitch: s * 32})

  for (const s of sides) {
   bone('leg_front_' + side(s), s * 7, 10, -6)
   box('froglimb', s * 8, 7.6, -5.8, 4, 6, 4, {pitch: -14})
   box('froglimb', s * 8.2, 3.1, -7.2, 3, 6, 3, {pitch: 6})
   bone('paw_front_' + side(s), s * 8.2, 1, -7.6, 'leg_front_' + side(s))
   for (const turn of [-34, 0, 34]) box('frogtoe', s * 8.2, .76, -8.8, 1, 1, 5, {yaw: s * 14 + turn, pivot: [s * 8.2, .5, -7]})
   bone('leg_rear_' + side(s), s * 6.5, 7, 9)
   box('frogthigh', s * 9.8, 8.2, 3.8, 5, 7, 11, {pitch: 24})
   bone('shin_rear_' + side(s), s * 11, 9, -.4, 'leg_rear_' + side(s))
   box('frogshin', s * 12, 5.2, 4.2, 3, 4, 10, {pitch: 38})
   bone('paw_rear_' + side(s), s * 12, 1.6, 8, 'shin_rear_' + side(s))
   box('froglimb', s * 12, 1, 6.2, 3, 2, 6)
   for (const turn of [-20, 0, 20]) box('frogtoe', s * 12, .5, .6, 2, 1, 9, {yaw: turn - s * 6, pivot: [s * 12, .5, 5]})
  }
 },
 coats: {
  flank, frogcrown: solid('stalk', 4, {grain: .16}), froglid: f => f.side < 4 ? ramps.stalk[f.y ? 2 : cluster(f.x, 0, f.W, 1, f.side) > .7 ? 4 : 5] : shade('stalk', 5, f, {grain: .2}),
  frogthigh: bars, frogshin: bars,
  froglimb: solid('stalk', 4, {grain: .2}),
  rump: f => f.side > 2 && center(f) < 2 ? grain('stalk', 5, f, .2) : skin(f),
  frogtoe: f => ramps.stalk[f.side === 5 ? 1 + f.y % 2 : f.side === 4 ? f.y > f.H - 3 ? 5 : 4 : 3],
  frogeye(f, which) {
   const {x, y, W, side} = f
   if (side > 3) return ramps.ember[x % 2]
   // One pupil wraps the outer front corner, so the eye looks the same way from the front and from the side.
   const right = which === 'right', k = side === 1 ? right ? x : W - 1 - x : side === (right ? 0 : 2) ? right ? W - 1 - x : x : 9
   if (k < 3 && y < 5) return k === 1 && y === 2 && side === 1 ? ramps.linen[5] : ramps.ink[k === 2 && y === 4 ? 2 : 0]
   return ramps.ember[y > 4 || k === 3 ? 0 : k === 5 && y < 3 ? 2 : 1]
  },
  froghead(f) {
   const {x, y, W, H, side} = f, X = center(f)
   if (side === 1) {
    const line = H - 1 - (X > 5 ? 1 : 0)
    if (y === line) return ramps.stalk[0]
    if (y > line) return ramps.dough[4]
    if (X > 6 && y > 1 && y < 4) return ramps.pink[y === 2 ? 3 : 2]
    if (y === 1 && X > 1 && X < 2) return ramps.stalk[1]
   } else if (side === 0 || side === 2) {
    const k = side ? x : W - 1 - x, line = H - 2 - (k > 3 ? 1 : 0)
    if (k < 6 && y === line) return ramps.stalk[0]
    if (y > line && y > H - 3) return ramps.dough[k > 7 ? 3 : 4]
    if (k > 0 && k < 3 && y > 1 && y < 4) return ramps.pink[y === 2 ? 3 : 2]
   }
   return shade('stalk', 4, f, {grain: .16})
  },
  frogbelly: solid('dough', 4, {grain: .16}),
  throat: solid('dough', 4, {grain: .24}),
  mat(f) {
   return f.side < 4 ? ramps.turtle[4] : rim(f) < 1 ? ramps.turtle[4] : grain('turtle', 3, f, .2)
  },
  // One vein runs from the middle of the leaf through every petal and forks before the pale rim.
  leaf(f) {
   const {x, y, W, H, side} = f, X = center(f)
   if (side < 4) return ramps.turtle[4]
   if (side === 5) return ramps.turtle[X < 1 || X === y - 3 ? 5 : cluster(x, y, W, H, 1) > .6 ? 3 : 4]
   return y === H - 1 ? ramps.turtle[X > 2 ? 4 : 5] : X < 1 || X === y - 3 ? ramps.jade[5] : ramps.jade[cluster(x, y, W, H) > .55 ? 4 : 3]
  },
  leafcap: f => f.side < 4 ? ramps.jade[3] : center(f) < 1 ? ramps.jade[5] : grain('jade', 3, f, .24),
  lotus: f => ramps.pink[f.side === 4 ? 4 : f.y < 2 ? 4 : f.y < f.H - 1 ? 3 : 2],
  petal: f => ramps.pink[f.side === 4 ? 4 : f.y === 0 ? 4 : f.y === f.H - 1 ? 1 : f.y === 1 || center(f) > 1 ? 3 : 2],
  twine: f => ramps.gold[(f.x + f.y) % 3 ? 3 : 2],
  parcel(f) {
   const {x, y, W, H, side} = f, fold = abs(round(center(f) * H / W * 2) - y) < 1
   return fold && side < 4 ? ramps.turtle[3] : shade('turtle', 2, f, {grain: .3})
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'hop', length: 1.2, loop: true, travel: true, pace: true},
   {key: 'catch', length: 2.4, gesture: true}, hit(), {key: 'death', length: 2.2}
  ],
  dangles: {hat: {hz: 2.4, fade: .35, limit: [7, 6, 7], death: {limit: 1}}, bud: {hz: 3.4, fade: .22, limit: 12}, parcel: {hz: 2.8, fade: .4, limit: 5, death: {limit: 1}}},
  // The throat flutters softly, swells once into a full croak, and one hand looks for a better place.
  idle(p, u, t) {
   const croak = track(t, [1.2, 0], [1.5, 1], [1.62, .86], [1.78, 1], [2.05, .9], [2.3, 0]), draw = hold(t, .95, 1.2, 1.24, 1.5)
   const shift = hold(t, 2.65, 2.85, 3.0, 3.3), flutter = (1 - croak) * (1 - draw) * max(0, wave(u, .05, 5)) * smooth(abs(t - 1.7) - .5)
   p.move('heart', -.7 * shift, .35 * breath(u) - .5 * draw + .5 * croak, .3 * draw)
   p.turn('heart', 2.5 * croak - 1.5 * draw, 0, 1.5 * shift)
   p.turn('head', 5 * croak - 4 * draw, 7 * hold(t, .2, .45, .75, 1), -1.5 * shift)
   p.grow('throat', 1 + .22 * croak, 1 + .9 * croak + .14 * flutter, 1 + .18 * croak + .04 * flutter)
   stand(p, four, {leg_front_left: {y: 1.4 * hold(t, 2.7, 2.84, 2.9, 3.05), pitch: -14 * hold(t, 2.7, 2.82, 2.88, 3.02)}})
   eyes(p, max(blinks(t, .3, 2.62), .45 * croak), .4 * croak)
  },
  // Coil, spring, a long stretch over the top, hands first, then the hind feet beside them, and the belly takes the rest.
  hop(p, u, t) {
   p.move('heart', 0,
    track(t, [0, 0], [.1, -.9], [.2, 6.8], [.26, 9.7], [.32, 11.9], [.4, 13.4], [.5, 14], [.6, 12.8], [.7, 9.6], [.8, 4.4], [.87, .8], [.96, -1.1], [1.08, .3], [1.2, 0]),
    track(t, [-.2, -2], [0, 0], [.1, 1.4], [.2, -.8], [.35, -3], [.6, -4], [.84, -4], [1, -2], [1.2, 0], [1.3, 1.4]))
   p.turn('heart', track(t, [0, 0], [.1, -3], [.2, 17], [.3, 27], [.5, 6], [.7, -9], [.82, -13], [.96, 1], [1.2, 0]))
   p.turn('head', track(t, [0, 0], [.1, -4], [.2, -5], [.32, -14], [.55, -3], [.8, 6], [.96, -5], [1.1, 1.5], [1.2, 0]))
   // While a foot is down it runs back with the floor.
   const floor = 20 * (t < .5 ? t : t - 1.2), tuck = hold(t, .14, .3, .46, .72), spring = hold(t, .17, .29, .5, .8)
   for (const s of sides) {
    const [arm, leg] = ['leg_front_', 'leg_rear_'].map(name => name + side(s))
    p.foot(arm, {z: max(-7, floor), y: t < .5 ? 0 : track(t, [.6, 6], [.86, 0]), pitch: track(t, [.08, 0], [.2, -40], [.5, -40], [.7, 20], [.86, 0])})
    p.ease(arm, tuck, -40, 0, s * 14)
    p.ease(arm.replace('leg', 'paw'), tuck, -44)
    p.foot(leg, {z: max(-6, floor), y: t < .5 ? 0 : track(t, [.6, 9], [.9, 0]), pitch: track(t, [.6, 14], [.9, 0])})
    trail(p, leg, spring, track(t, [.2, 34], [.32, 15], [.5, 4], [.7, 20]))
   }
   // Hat and parcel float at the top of the leap and come down after the frog.
   p.move('hat', 0, track(t, [.2, 0], [.5, 1.1], [.84, 1.5], [.98, 0], [1.04, .4], [1.12, 0]))
   p.move('parcel', 0, track(t, [.25, 0], [.55, .8], [.86, 1.1], [1, 0], [1.06, .3], [1.13, 0]))
   p.grow('throat', 1, 1 + .22 * bounce(t, .98, .16), 1 + .1 * bounce(t, .98, .16))
   eyes(p, .5 * bounce(t, .11, .1) + .6 * bounce(t, .96, .14), .9 * bounce(t, .96, .13))
  },
  // He follows the fly, sinks into a creep, shoots, snaps shut, presses the catch down with his eyes and sits there content.
  catch(p, u, t) {
   const creep = hold(t, .3, .62, .84, .92), lunge = hold(t, .84, .93, 1.0, 1.24), shoot = hold(t, .85, .97, .99, 1.17)
   const gape = hold(t, .82, .9, 1.12, 1.2), snap = ring(t, 1.19, 3.4, 8), gulp = track(t, [1.36, 0], [1.5, 1], [1.62, .55], [1.76, 1], [1.95, 0])
   const content = hold(t, 1.88, 2.04, 2.14, 2.38)
   p.move('heart', 0, -.7 * creep + 1.1 * lunge - .5 * snap - .5 * gulp + .8 * content, 1.6 * creep - 1.9 * lunge + .8 * snap)
   p.turn('heart', -3 * creep + 8 * lunge - 2 * gulp + 3 * content, track(t, [0, 0], [.2, -3], [.45, 3], [.7, 0]), 2 * content * wave(t, 0, 2.5))
   p.turn('head', track(t, [0, 0], [.12, 9], [.3, 5], [.5, 8], [.72, 1], [.86, 2], [.95, 5], [1.24, 0]) - 7 * gulp + 4 * content,
    track(t, [0, 0], [.14, -15], [.24, -13], [.42, 14], [.52, 12], [.72, 0]), track(t, [0, 0], [.14, 4], [.42, -4], [.72, 0]))
   p.turn('jaw', -17 * gape - 3 * max(0, -snap))
   p.turn('tongue', 13 * gape)
   p.grow('tongue', 1, 1, 1 + 4 * shoot)
   p.grow('throat', 1 + .12 * gulp, 1 + .45 * gulp - .15 * lunge, 1 + .12 * gulp)
   const step = hold(t, .36, .46, .5, .62) + hold(t, 1.94, 2.04, 2.08, 2.2), ahead = -2 * hold(t, .38, .6, 1.96, 2.18)
   stand(p, four, {leg_front_left: {z: ahead, y: 1.5 * step, pitch: -10 * step}})
   eyes(p, max(.35 * creep * (1 - lunge), gulp, .6 * content, bounce(t, 1.22, .09)), 1.7 * gulp)
  },
  // Squashed flat: head and eyes are knocked into the body, the feet slide apart, the hat is left hanging in the air.
  hit(p, u, t) {
   const k = blow(u)
   p.move('heart', 0, -.6 * max(0, k) + .6 * max(0, -k), 2 * k)
   p.turn('heart', 1.5 * k, 0, -3 * k)
   p.grow('head', 1 + .07 * k, 1 - .16 * k, 1 + .05 * k)
   p.turn('head', -3 * k, 9 * k, 3 * k)
   p.grow('throat', 1 + .12 * k, 1 - .2 * k, 1)
   p.move('hat', 0, track(t, [0, 0], [.12, 3], [.26, 0], [.32, .5], [.38, 0]))
   p.turn('hat', 6 * hold(t, 0, .1, .14, .28), 0, -8 * hold(t, 0, .12, .16, .3))
   p.move('parcel', 0, track(t, [.02, 0], [.13, 1.2], [.24, 0]))
   stand(p, four, Object.fromEntries(four.map(leg => [leg, {x: (leg.endsWith('left') ? .8 : -.8) * max(0, k)}])))
   eyes(p, hold(u, 0, .14, .6, .95), .8 * max(0, k))
  },
  // Struck, he leaps once more, goes limp in the air and lands flat on his belly. The chin and the parcel follow, the tongue
  // rolls out, and the leaf sails down last.
  death(p, u, t) {
   const shock = blow(unit(t / .3)), air = arc((t - .24) / .42), thud = arc((t - .66) / .16), over = smooth((t - .3) / .2)
   const lifted = 9 * air + 1.4 * thud, slump = smooth((t - .62) / .16), nod = arc((t - .78) / .18), slack = smooth((t - 1.02) / .3)
   p.move('head', 0, -1.2 * slump, -1.2 * slump)
   p.turn('heart', track(t, [0, 0], [.07, 5], [.2, -4], [.36, 16], [.62, -4], [.74, -7]), 0, 3 * slump)
   p.turn('head', track(t, [0, 0], [.07, -8], [.24, 2], [.42, -12], [.6, 9], [.78, -10]) + 5 * nod, 5 * slack, 4 * slack)
   p.turn('jaw', -9 * slack)
   p.turn('tongue', slack, 14 * slack)
   p.grow('tongue', 1, 1, 1 + 1.7 * slack)
   p.grow('throat', 1 + .1 * thud, 1 - .7 * slump, 1)
   p.land(over, /^(heart|head|jaw|throat)$/)
   p.move('heart', 0, lifted - .8 * hold(t, .1, .2, .22, .3), 1.5 * shock)
   for (const [i, s] of sides.entries()) {
    const [arm, leg] = ['leg_front_', 'leg_rear_'].map(name => name + side(s)), fling = smooth((t - .3) / .24)
    const open = smooth((t - .6 - .03 * i) / .2)
    p.foot(arm, {x: s * (2 * fling + 4 * open), y: max(0, lifted - 3 * fling), z: 2 * fling + 2 * i * open, yaw: -s * 40 * open, pitch: -30 * arc((t - .3) / .4)})
    p.foot(leg)
    trail(p, leg, smooth((t - .23) / .28), track(t, [.24, 34], [.4, 12], [.66, 22]) - 6 * bounce(t, 1.24 + .1 * i, .08), {sole: -178})
    p.turn(leg, 4.5 * open, s * (5 + 7 * i) * open)
    p.move(leg, 0, 2.2 * smooth((t - .5) / .15))
   }
   p.move('parcel', 0, track(t, [.3, 0], [.56, 2.4], [.74, 0], [.82, .6], [.9, 0]))
   p.turn('parcel', 0, 9 * smooth((t - .66) / .24))
   const sail = hold(t, .42, .62, 1.05, 1.4) * sin(5.2 * (t - .4))
   shed(p, 'hat', 'head', [0, 22, -1], smooth((t - .34) / .16),
    [track(t, [.34, 0], [1.1, 25]) + 2 * sail, track(t, [.3, 27], [.58, 39], [.95, 27], [1.42, 2.4]), track(t, [.34, -1], [1.4, -19])], [8 * sail, 50 * smooth((t - .34) / 1.1), -18 * sail])
   eyes(p, max(hold(t, .02, .08, .2, .3), smooth((t - .62) / .12)), 0)
  }
 }
}
