import {sides} from '../kit.mjs'
import {wave, unit, smooth, hold, arc, bounce, hit} from '../beats.mjs'
import {ramps, cluster, clamp, rim, grain, solid} from '../pigments.mjs'
import {ring} from '../limbs.mjs'
import {side} from '../../_build/sides.mjs'

const {cos, sin, min, max, abs, round, sqrt, PI} = Math
const radians = degrees => degrees * PI / 180

// Steamed dough: puffy lobes gathered into the crimp, with a fold between two of them that runs out halfway down. Below
// it the wrapper sags in soft patches and specks of the filling show through; the folds stay out of the face.
function wrapper(f, filling) {
 const {x, y, W, H, side} = f, low = H < 5, n = cluster(x, y, W, H, side * 5 + 2, low ? 2 : 3)
 if (side === 5) return grain('dough', 1, f, .3, 3)
 if (side === 4) return ramps.dough[rim(f) ? n > .72 ? 4 : n < .22 ? 2 : 3 : n > .5 ? 4 : 2]
 if (filling && y > H * .3 && y < H - 1 && cluster(x, y, W, H, side + 4, 5) > (side === 1 ? .7 : .5) && cluster(x, y, W, H, side + 9, 1) > .7) return ramps[filling].at(-1)
 const X = x + .5 - W / 2, k = round(X / 3.6), off = abs(X - 3.6 * k), depth = side === 1 ? 1 : H * (.3 + .3 * cluster(k, 0, W, H, side, 1))
 if (!low && y < depth) {
  if (off < .6) return ramps.dough[y < depth * .6 ? 1 : 2]
  if (off > .9 && y) return ramps.dough[n > .4 ? 5 : 4]
 }
 const base = y === H - 1 ? 2 : y > H * .65 ? 3 : 4
 return ramps.dough[clamp(base + (n > (low ? .6 : .7) ? 1 : n < (low ? .3 : .22) && y < H - 1 ? -1 : 0), 5)]
}
// The pan side: a golden crust that climbs the hem in uneven tongues, with darker blisters.
function seared(f) {
 const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side * 3, 2)
 if (side === 5) return ramps.bamboo[rim(f) < 2 ? 1 : n > .7 ? 4 : n < .3 ? 2 : 3]
 if (side === 4) return ramps.dough[n > .5 ? 4 : 3]
 const climb = y - round(1.2 * cluster(x, 0, W, 1, side, 2))
 if (climb < 0) return ramps.dough[4]
 return ramps.bamboo[climb === 0 ? 5 : y === H - 1 ? n > .5 ? 1 : 2 : n > .55 ? 4 : 3]
}
// One gathered pleat: a bright ridge that rolls over into a dark fold.
function pleat({x, y, W, H, side}) {
 if (side === 4) return ramps.dough[x ? 5 : 4]
 if (side === 5) return ramps.dough[x % 2]
 if (side === 0 || side === 2) return ramps.dough[y > H - 3 ? 0 : 1]
 return ramps.dough[x === W - 1 ? 2 : y === H - 1 ? 3 : x ? 5 : 4]
}
// The twisted tip where all pleats meet.
const knot = ({x, y, W, H, side}) => ramps.dough[side === 4 ? 1 + 4 * ((x + y) % 2) : (x + y + side) % 3 ? 5 : 2]
function chilli({x, y, W, H, side}) {
 const n = cluster(x, y, W, H, side, 2)
 if (side === 4) return ramps.scarlet[n > .5 ? 5 : 4]
 if (y && (x * 2 + side) % 5 === 1) return ramps.gold[4]
 return ramps.scarlet[y === 0 ? 5 : n > .5 ? 3 : 2]
}
// Spring onion: pale near the root, green above, cut open at the top.
function scallion({x, y, W, H, side}, root) {
 if (side === 4 && W === H) return ramps.stalk[x === 1 && y === W - 2 ? 1 : 5]
 if (side === 4) return ramps.stalk[y === 1 ? 5 : cluster(x, y, W, H, 3, 2) > .5 ? 4 : 3]
 const lit = x === 0 ? 1 : x === W - 1 ? -1 : 0
 if (root && y > H - 3) return y === H - 1 ? ramps.dough[4 + lit] : ramps.turtle[4 + lit]
 return ramps.stalk[clamp(3 + lit + (cluster(x, y, W, H, side, 2) > .6 ? 1 : 0), 5)]
}
function petal({x, y, W, H, side}) {
 if (side !== 1) return ramps.orange[side === 4 ? 3 : cluster(x, y, W, H, side, 2) > .5 ? 1 : 0]
 const X = abs(x + .5 - W / 2), Y = abs(y + .5 - H / 2)
 return ramps.orange[max(X, Y) > 3 ? 3 : max(X, Y) > 2 && (X < 1 || Y < 1) ? 1 : 2]
}
const spark = ramps.linen[5]
const bead = ({x, y, W, H, side}) => side === 1 && x === W - 1 && y === 0 ? spark : ramps.ink[side === 1 && x === 0 && y === H - 1 ? 4 : (x + y) % 3 ? 0 : 1]
// The heavy lid that hangs over the open eye of the dozer.
const heavy = ({x, y, H}) => y === H - 1 ? ramps.hide[2] : ramps.dough[x ? 3 : 4]

const trio = [0, 1, 2]
const places = [[-14, 4], [14, 4], [0, -11]]
function waveHands(p, i, amount) {
 for (const s of sides) p.turn('hand_' + i + '_' + side(s), 0, 0, s * amount)
}
function kick(p, i, pitch, roll = 0) {
 for (const s of sides) p.turn('foot_' + i + '_' + side(s), pitch, 0, s * roll)
}
// Dough keeps its volume: a positive `k` presses a dumpling flat and wide, a negative one draws it out tall and thin.
function press(p, i, k) {
 const h = 1 - k, w = 1 / sqrt(h)
 p.grow('sprite_' + i, w, h, w)
}
// A blink around second `at`.
const near = (t, at) => bounce(t, at, .08)
const squint = (p, i, k) => p.move('lids_' + i, 0, 0, -1.8 * k)
function gape(p, i, k) {
 p.move('mouth_' + i, 0, 0, -.3 * unit(k))
 p.grow('mouth_' + i, 1 + .25 * k, 1 + k, 1)
}
// Garnish folds back and is pressed flat under a dumpling that sits on it.
function flatten(p, name, k) {
 p.turn(name, 108 * k)
 p.move(name, 0, .7 * k, .8 * k)
 p.grow(name, 1, 1, 1 - .5 * k)
}
// The dozer pulls its heavy lids back and stares.
const wake = (p, k) => p.move('droop_0', 0, 0, 1.2 * k)

// Eases through a list of [second, value] keys and rests between two equal ones.
function track(t, ...keys) {
 const next = keys.findIndex(([at]) => at > t)
 if (next < 1) return keys.at(next)[1]
 const [[from, a], [to, b]] = keys.slice(next - 1, next + 1)
 return a + (b - a) * smooth((t - from) / (to - from))
}
// Both feet keep their spot on the floor, or `lift` above it, while the body on top of them turns, leans and swells.
function plant(p, i, lift = 0, pitch = 0) {
 const [x, z] = places[i], toe = [4.4, 3.4, 3.2][i], thick = 2 * (p.pose['sprite_' + i].scale?.[1] ?? 1)
 for (const s of sides) {
  const foot = 'foot_' + i + '_' + side(s), spot = [x + s * toe, 2, z - 1]
  const at = p.local('sprite_' + i, [spot[0], thick + lift, spot[2]])
  p.level(foot, pitch)
  p.move(foot, ...at.map((v, c) => v - spot[c]))
 }
}
// Tips a dumpling over the `edge` of its sole and lets it lie on whatever touches the floor first.
function topple(p, i, [dx, dz], [pitch, yaw, roll], high = 0) {
 const name = 'sprite_' + i, [x, z] = places[i], edge = [x + dx, 0, z + dz]
 p.turn(name, pitch, yaw, roll)
 const at = p.world(name, edge)
 p.move(name, edge[0] - at[0], 0, edge[2] - at[2])
 p.land(1, new RegExp('^(sprite|crown|hand|foot)_' + i))
 const drop = p.pose.heart.position[1]
 p.move('heart', 0, -drop)
 p.move(name, 0, drop + high + .03)
}
// The carrot flower flies off, rocks down through the air like a leaf and comes to rest on the back of the captain.
function sail(p, v) {
 const [x, z] = places[2], heart = [x + 5, 13, z - 4.6], from = p.world('bloom_2', heart), to = p.world('sprite_2', [x + 1, 6.5, z + 7.6])
 const rock = sin(4.5 * PI * v) * sin(PI * v), free = smooth(v / .2), over = smooth(v / .8)
 p.level('bloom_2', 62 * free - 24 * rock, 0, 30 * rock)
 const high = v < .3 ? 19 * (1 - (1 - v / .3) ** 2) : 19 * (1 - ((v - .3) / .7) ** 1.5)
 const goal = from.map((n, i) => n + (to[i] - n) * over + [6 * rock, high, 0][i])
 const now = p.local('crown_2', p.world('bloom_2', heart))
 p.move('bloom_2', ...p.local('crown_2', goal).map((n, i) => n - now[i]))
}
// The first moment of a blow: the captain is squashed flat, the lookout shoots up, the dozer rocks back and is wide awake.
function startle(p, t, calm) {
 const blow = calm * ring(t, 0, 2.9, 7)
 press(p, 0, .3 * blow)
 press(p, 1, -.36 * blow)
 press(p, 2, .5 * blow)
 for (const i of trio) {
  waveHands(p, i, [30, 62, 44][i] * blow)
  gape(p, i, [1.6, 1.2, .9][i] * calm * hold(t, 0, .05, .2, .4))
 }
 return blow
}

// How each of them hops: the dozer late, low and rocking, the lookout tall and upright, the captain first and high.
const hops = [{late: .46, height: 5.5, lean: 9, rock: 9, soft: .3}, {late: .23, height: 8, lean: 12, rock: 3, soft: .26}, {late: 0, height: 10, lean: 17, rock: 0, soft: .28}]

export default {
 id: 'dumpling_trio',
 story: 'Three dumplings escaped the same basket and never agreed on a leader. They settle arguments by standing on each other.',
 role: 'Creature', health: 18, collision: {width: 1.4, height: 1.2}, yaw: .3, pitch: .3,
 build({bone, box, gaze}) {
  // Pleats fanned around a gathered neck; every pleat leans in and a little sideways, like a twist of dough. The body is
  // rounder than a box and squarer than a circle, so the pleats on its corners start further out.
  function crimp(x, y, z, radius, [w, h, d], {count = 8, lean = 32, twist = 12} = {}) {
   for (let i = 0; i < count; i++) {
    const yaw = i * 360 / count, a = radians(yaw), r = radius * (1 + .1 * abs(sin(2 * a))), px = x - r * sin(a), pz = z - r * cos(a)
    box('pleat', px, y + h / 2, pz, w, h, d, {pitch: lean, yaw, roll: twist, pivot: [px, y, pz]})
   }
  }
  function limbs(i, x, z, {arm: [ax, ay], toe}) {
   for (const s of sides) {
    bone('hand_' + i + '_' + side(s), x + s * (ax - 1), ay, z - 1, 'sprite_' + i)
    box('mitt', x + s * (ax + 1), ay - .6, z - 1, 4, 4, 4, {roll: s * 16})
    bone('foot_' + i + '_' + side(s), x + s * toe, 2, z - 1, 'sprite_' + i)
    box('stub', x + s * toe, 1, z - 4.5, 4, 2, 5)
   }
  }
  function face(i, x, z, front, {y, gap, cheek: [cx, cy], mouth: [paint, my, w, h]}) {
   for (const s of sides) box('blush', x + s * cx, cy, z - front - .1, 3, 2, 1)
   gaze('sprite_' + i, gap, y, z - front, {eye: 'bead', lid: 'dozing', at: x, name: 'lids_' + i})
   bone('mouth_' + i, x, my + h / 2, z - front, 'sprite_' + i)
   box(paint, x, my, z - front, w, h, 1)
  }
  bone('heart', 0, 0, 0, null)

  // The dozer: a wide half-moon with a pan-fried hem and a limp scallion.
  {
   const [x, z] = places[0]
   bone('sprite_0', x, 0, z)
   for (const [paint, y, w, h, d] of [['wrapper', 6, 15, 8, 11], ['wrapper', 5.5, 18, 6, 9], ['wrapper', 5, 20, 4, 7], ['seared', 2.8, 17, 3, 12], ['seared', 2.4, 19, 3, 9]]) box(paint, x, y, z, w, h, d)
   face(0, x, z, 5.5, {y: 7, gap: 4, cheek: [6.2, 4.6], mouth: ['yawn', 5, 2, 1]})
   bone('droop_0', x, 7, z - 5.8, 'sprite_0')
   box('dozing', x - 4, 7, z - 5.8, 3, 4, 1)
   box('heavy', x + 4, 8, z - 5.8, 3, 2, 1)
   bone('crown_0', x, 9, z, 'sprite_0')
   box('wrapper', x, 10.4, z, 12, 2, 8)
   box('fold', x, 11.4, z, 14, 3, 3)
   for (let k = -4; k < 5; k++) box('pleat', x + 2.1 * k, 12.8 - .3 * k * k, z, 2, 4, 6, {yaw: 20, roll: -7 * k})
   bone('sprig_0', x + 1, 14, z + .5, 'crown_0')
   box('scallion:root', x + 1, 16, z + .5, 3, 5, 3, {roll: -12})
   bone('leaf_0', x + 1.6, 18, z + .5, 'sprig_0')
   box('scallion', x + 4, 17.8, z + .5, 6, 2, 3, {roll: -22})
   limbs(0, x, z, {arm: [9.6, 5.6], toe: 4.4})
  }
  // The lookout: a tall soup dumpling with a chilli ring round its topknot.
  {
   const [x, z] = places[1]
   bone('sprite_1', x, 0, z)
   for (const [paint, y, dz, w, h, d] of [['wrapper', 7.5, -.5, 11, 10, 12], ['wrapper:turtle', 6.6, -.5, 13, 8, 10], ['wrapper:turtle', 6, 1, 9, 7, 12], ['wrapper:turtle', 3.8, 0, 15, 4, 10], ['wrapper:turtle', 3.4, 0, 11, 4, 15]]) box(paint, x, y, z + dz, w, h, d)
   face(1, x, z, 6.5, {y: 10, gap: 3.4, cheek: [4.8, 6.8], mouth: ['shout', 7, 2, 2]})
   bone('crown_1', x, 13, z, 'sprite_1')
   box('fold', x, 14, z, 7, 5, 7)
   crimp(x, 10.6, z, 6.4, [3, 8, 2], {lean: 28})
   box('chilli', x, 18.8, z, 6, 2, 6)
   box('knot', x, 20.6, z, 4, 2, 4)
   bone('sprig_1', x, 21.2, z, 'crown_1')
   for (const s of sides) box('scallion:root', x + s * 1.7, 23.4, z, 3, 5, 3, {roll: -s * 10})
   bone('leaf_1', x, 25.4, z, 'sprig_1')
   for (const s of sides) box('scallion', x + s * 2.9, 27.6, z, 2, 5, 2, {roll: -s * 20})
   limbs(1, x, z, {arm: [7, 7.4], toe: 3.4})
  }
  // The captain: a small round one with a carrot flower.
  {
   const [x, z] = places[2]
   bone('sprite_2', x, 0, z)
   for (const [paint, y, dz, w, h, d] of [['wrapper', 6, -.5, 11, 7, 11], ['wrapper:orange', 5.4, -.5, 13, 5, 9], ['wrapper:orange', 5.2, 1, 9, 5, 11], ['wrapper:orange', 3.2, 0, 15, 3, 9], ['wrapper:orange', 2.4, 0, 11, 2, 13]]) box(paint, x, y, z + dz, w, h, d)
   face(2, x, z, 6, {y: 7.4, gap: 3.4, cheek: [4.8, 4.4], mouth: ['shout', 4.6, 3, 2]})
   bone('crown_2', x, 9, z, 'sprite_2')
   box('fold', x, 10.8, z, 6, 4, 6)
   crimp(x, 7.6, z, 6.3, [3, 7, 2], {lean: 36})
   box('knot', x, 13.8, z, 4, 2, 4)
   bone('sprig_2', x, 14.6, z, 'crown_2')
   for (const s of sides) box('scallion:root', x + s * 1.5, 16.4, z, 2, 4, 2, {roll: -s * 24})
   bone('bloom_2', x + 4.4, 11, z - 3.6, 'crown_2')
   box('petal', x + 5, 13, z - 4.6, 7, 3, 1, {pitch: 28, yaw: -24})
   box('petal', x + 5, 13, z - 4.6, 3, 7, 1, {pitch: 28, yaw: -24})
   box('pollen', x + 5.2, 13.3, z - 5.1, 2, 2, 1, {pitch: 28, yaw: -24})
   limbs(2, x, z, {arm: [6.8, 5.6], toe: 3.2})
  }
 },
 coats: {
  wrapper, seared, pleat, knot, chilli, petal, scallion, bead, heavy,
  fold: f => grain('dough', 0, f, .3),
  mitt: solid('dough', 4, {grain: .3}),
  stub: solid('dough', 3, {grain: .3}),
  pollen: f => ramps.gold[(f.x + f.y) % 2 ? 5 : 4],
  blush: f => ramps.pink[f.y ? 3 : 4],
  shout: ({y}) => ramps.scarlet[y ? 4 : 2],
  yawn: ({y}) => ramps.scarlet[y ? 4 : 1]
 },
 motion: {
  // Garnish whips late, the topknots wobble like jelly and the mitts flail behind the bodies.
  dangles: {
   crown_0: {hz: 3.4, fade: .3, limit: 4, death: {limit: .1}}, sprig_0: {hz: 2.2, fade: .2, limit: 24, tower: {limit: 9}}, leaf_0: {hz: 3, fade: .22, limit: 26, tower: {limit: 12}},
   crown_1: {hz: 2.6, fade: .22, limit: 5, death: {limit: .1}}, sprig_1: {hz: 2.8, fade: .2, limit: 16}, leaf_1: {hz: 3.6, fade: .18, limit: 24},
   crown_2: {hz: 3.8, fade: .28, limit: 6, death: {limit: .1}}, sprig_2: {hz: 4.2, fade: .2, limit: 24, tower: {limit: 9}}, bloom_2: {hz: 3, fade: .2, limit: 12, death: {limit: 1}},
   ...Object.fromEntries(trio.flatMap(i => sides.map(s => ['hand_' + i + '_' + side(s), {hz: 3 + .5 * i, fade: .3, limit: [16, 16, 24]}])))
  },
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'hop', length: .9, loop: true, travel: true},
   {key: 'tower', length: 5, gesture: true}, hit(), {key: 'death', length: 2.7}
  ],
  idle(p, u, t) {
   // The dozer nods off in steps, wakes with a start and pretends that nothing happened.
   const nod = track(t, [0, 0], [.35, 0], [1, -6], [1.15, -3], [1.8, -9], [1.95, -6], [2.4, -11.5], [2.5, 6], [2.72, 0])
   const start = arc((t - 2.42) / .32), glance = track(t, [2.8, 0], [2.92, 20], [3.1, 20], [3.24, -18], [3.44, -18], [3.62, 0])
   p.move('sprite_0', 0, 3.6 * start + max(0, -sin(radians(nod)) * 6 - .3))
   p.turn('sprite_0', nod, glance, .4 * nod)
   press(p, 0, .035 * wave(u, .1, 2) - .005 * min(0, nod) - .22 * start + .3 * ring(t, 2.74, 2.8, 5.5))
   plant(p, 0, 3.6 * start, -20 * start)
   waveHands(p, 0, 38 * start + .5 * nod)
   wake(p, track(t, [2.4, 0], [2.46, 1], [3.4, 1], [3.55, .45], [3.7, .45], [3.95, 0]))
   squint(p, 0, hold(t, .7, 1.2, 2.4, 2.44) + near(t, 3.18))
   gape(p, 0, 1.4 * start + .8 * hold(t, 1.2, 1.6, 1.9, 2.3))
   // The lookout stands up tall, checks one side, then the other, and catches the dozer waking up.
   const watch = track(t, [1.05, 0], [1.25, -28], [1.6, -28], [1.85, 20], [2.5, 20], [2.6, 36], [3.15, 36], [3.5, 0])
   p.turn('sprite_1', 0, watch, .06 * watch)
   press(p, 1, .022 * wave(u, .4, 2) + .07 * bounce(t, 1, .16) - .1 * hold(t, 1.05, 1.3, 2.1, 2.5) + .12 * ring(t, 2.5, 3, 6))
   plant(p, 1)
   waveHands(p, 1, 14 * hold(t, 1.05, 1.3, 1.7, 2) + 22 * hold(t, 2.5, 2.6, 2.7, 3.1))
   squint(p, 1, near(t, .5) + near(t, 1.72) + near(t, 3.35))
   gape(p, 1, .9 * hold(t, 2.5, 2.58, 2.9, 3.2))
   // The captain bounces for joy and looks over its shoulder at the noise.
   const skip = [arc((t - .32) / .36), arc((t - .8) / .28)], high = 5.5 * skip[0] + 3 * skip[1]
   p.move('sprite_2', 0, high)
   p.turn('sprite_2', 0, track(t, [2.62, 0], [2.8, 26], [3.3, 26], [3.6, 0]), 6 * skip[0] - 5 * skip[1])
   press(p, 2, .02 * wave(u, .7, 3) + .2 * hold(t, .12, .26, .28, .36) - .14 * skip[0] - .08 * skip[1] + .24 * ring(t, .68, 3.4, 9) + .2 * ring(t, 1.08, 3.2, 6))
   plant(p, 2, high, -18 * skip[0])
   waveHands(p, 2, 28 * skip[0] + 22 * skip[1])
   squint(p, 2, near(t, .72) + near(t, 1.9) + near(t, 2.7))
   gape(p, 2, .8 * skip[0] + .5 * skip[1])
  },
  hop(p, u) {
   const down = .4, step = 3.3
   for (const i of trio) {
    const {late, height, lean, rock, soft} = hops[i], v = (u - late + 1) % 1, s = unit((v - down) / (1 - down)), air = arc(s)
    const crouch = hold(v, .16, .34, .36, .43), spring = hold(v, .36, .46, .5, .7), reach = hold(v, .76, .9, .95, 1)
    // On the floor it runs back with the ground, in the air it catches up.
    p.move('sprite_' + i, 2.4 * (i === 2 ? 0 : i ? 1 : -1), height * air, (i === 2 ? -3 : 0) + step * (v < down ? 2 * v / down - 1 : 1 - 2 * s))
    p.turn('sprite_' + i, lean * cos(PI * s) * unit(3 * air), 0, rock * sin(2 * PI * s))
    press(p, i, soft * (1.15 * ring(v * .9, 0, 2.9, 6) + .8 * crouch - .7 * spring - .45 * reach))
    kick(p, i, -air * cos(PI * s) * (s < .5 ? 32 : 12))
    waveHands(p, i, 6 + 18 * air - 8 * crouch)
    squint(p, i, hold(v, 0, .06, .12, .2))
    gape(p, i, .7 * air)
   }
   wake(p, hold((u - hops[0].late + 1) % 1, .02, .1, .3, .5))
  },
  tower(p, u, t) {
   const calm = 1 - smooth((t - 4.75) / .25)
   // Rises before it moves over its carrier, and is clear of it again before it drops.
   function climb(i, seat, [go, there], [leave, back], hop) {
    const up = unit((t - go) / (there - go)), down = unit((t - leave) / (back - leave)), over = smooth((up - .3) / .7) * (1 - smooth(down / .6))
    const [x, z] = places[i], high = seat[1] * smooth(up / .62) * (1 - unit((down - .22) / .78) ** 2)
    p.move('sprite_' + i, (seat[0] - x) * over, high + hop * arc(up) + 5 * arc(down / .7), (seat[2] - z) * over)
    return {air: arc(up) + arc(down), seated: smooth((up - .9) / .1) * (1 - smooth(down / .1))}
   }
   const sway = late => hold(t, 2.3, 2.9, 3.1, 3.7) * wave((t - 2.3) * .95, late), tip = late => smooth((t - 3.25 - late) / .5) * (1 - smooth((t - 3.9) / .3))
   const thump = (late, size) => size * (ring(t, 2.86 + late, 3, 8) + ring(t, 3.16 + late, 3, 8))
   // The captain calls the others, takes the load and strains; freed of it, it shoots up like a cork.
   const call = arc((t - .24) / .3), load = hold(t, .98, 1.06, 3.9, 3.98), more = hold(t, 2.22, 2.3, 3.7, 3.78), win = arc((t - 4.42) / .3)
   p.move('sprite_2', 0, 4 * call + 5 * win)
   p.turn('sprite_2', 0, 0, 3 * sway(0) + 5 * tip(0))
   press(p, 2, .22 * hold(t, .04, .18, .22, .3) - .14 * call + .1 * load + .1 * more + thump(.1, .1) + .24 * ring(t, .54, 3.4, 9) + .24 * ring(t, 1, 2.6, 5)
    + .2 * ring(t, 2.3, 2.3, 5) - .3 * calm * ring(t, 3.94, 2.4, 5) - .1 * win + .2 * calm * ring(t, 4.72, 3.4, 8))
   plant(p, 2, 4 * call + 5 * win, -20 * (call + win))
   waveHands(p, 2, 34 * call + 26 * load + 34 * win)
   const mat = hold(t, .88, .97, 4.02, 4.1)
   flatten(p, 'sprig_2', mat)
   p.move('bloom_2', 1.2 * mat, -2.4 * mat, -1.6 * mat)
   p.turn('bloom_2', -20 * mat, 0, -12 * mat)
   squint(p, 2, hold(t, .98, 1.02, 1.3, 1.36) + hold(t, 2.24, 2.28, 2.66, 2.72))
   gape(p, 2, 1.2 * call + 1.1 * win + .7 * hold(t, 3.3, 3.45, 3.9, 4))
   // The dozer is woken by the call and falls asleep again as soon as it lies comfortably.
   const {air, seated} = climb(0, p.world('sprite_2', [places[2][0], 14.2 + 4.5 * abs(sin(radians(3 * sway(.1) + 10 * tip(.06)))), places[2][1]]), [.62, 1.02], [3.84, 4.38], 7)
   p.turn('sprite_0', 14 * arc((t - .62) / .2) - 10 * arc((t - .84) / .2), 0, 6 * sway(.1) + 15 * tip(.06) + 16 * arc((t - 3.9) / .4))
   press(p, 0, .3 * hold(t, .36, .54, .58, .66) - .2 * hold(t, .6, .7, .78, 1) + .26 * ring(t, 1.02, 2.8, 5) + .12 * more + .24 * ring(t, 2.26, 2.5, 5)
    + thump(.05, .13) - .16 * hold(t, 3.86, 3.96, 4.1, 4.36) + .34 * calm * ring(t, 4.38, 2.6, 5))
   if (air > 0 || seated) kick(p, 0, -24 * air + 6 * seated)
   else plant(p, 0)
   waveHands(p, 0, 40 * air + 10 * seated + 24 * tip(.1))
   flatten(p, 'sprig_0', hold(t, 2, 2.16, 3.94, 4.04))
   wake(p, hold(t, .26, .32, 1.5, 1.8) + hold(t, 3.62, 3.68, 4.5, 4.9))
   squint(p, 0, hold(t, 1, 1.03, 1.14, 1.2) + hold(t, 2.5, 2.9, 3.6, 3.64))
   gape(p, 0, 1.2 * air + .9 * hold(t, 2.7, 3, 3.3, 3.5) + 1.3 * hold(t, 3.62, 3.68, 3.9, 4.2))
   // The lookout falls short once, winds up, makes it and cheers so hard that the whole tower feels it.
   const tries = arc((t - 1.24) / .28), cheer = 2.6 * (arc((t - 2.62) / .24) + arc((t - 2.92) / .24))
   const top = climb(1, p.world('sprite_0', [places[0][0], 13.9 + 3 * abs(sin(radians(9 * tip(.12)))), places[0][1]]), [1.78, 2.26], [3.7, 4.26], 7)
   p.move('sprite_1', 0, 7 * tries + cheer, -2 * tries)
   p.turn('sprite_1', 12 * tries + 12 * arc((t - 1.78) / .24) - 8 * arc((t - 2.04) / .22), track(t, [.2, 0], [.4, 24], [1.7, 24], [2.2, 0]), 9 * sway(.2) + 18 * tip(.12) - 10 * arc((t - 3.74) / .5))
   press(p, 1, .16 * hold(t, 1.08, 1.2, 1.22, 1.3) - .12 * tries + .24 * ring(t, 1.52, 3.2, 9) + .22 * hold(t, 1.56, 1.72, 1.75, 1.82) - .22 * hold(t, 1.76, 1.86, 1.96, 2.24)
    + .26 * ring(t, 2.26, 2.8, 5) + thump(0, .14) - .16 * hold(t, 3.7, 3.82, 4, 4.24) + .3 * calm * ring(t, 4.26, 2.8, 5))
   if (top.air > 0 || top.seated) kick(p, 1, -24 * top.air + 10 * top.seated)
   else plant(p, 1, 7 * tries, -20 * tries)
   waveHands(p, 1, 30 * tries + 36 * top.air + 40 * hold(t, 2.4, 2.55, 3.1, 3.4) + 30 * tip(.1))
   squint(p, 1, hold(t, 1.5, 1.53, 1.62, 1.68) + hold(t, 2.62, 2.66, 3.1, 3.16))
   gape(p, 1, 1.1 * tries + .8 * top.air + 1.2 * hold(t, 2.5, 2.6, 3.1, 3.3) + 1.4 * hold(t, 3.5, 3.56, 3.9, 4.2))
  },
  hit(p, u, t) {
   const calm = 1 - smooth((t - .26) / .14), blow = startle(p, t, calm), shock = calm * hold(t, 0, .05, .16, .3)
   p.turn('sprite_0', 20 * blow, 0, 7 * blow)
   p.turn('sprite_1', 5 * blow, -14 * blow, -9 * blow)
   p.turn('sprite_2', -7 * blow, 10 * blow, 0)
   const high = 5 * arc(t / .22)
   p.move('sprite_1', 0, high)
   const tip = max(0, blow)
   p.move('sprite_0', 0, 1.7 * tip, 1.6 * blow)
   plant(p, 0, 1.3 * tip, 16 * tip)
   plant(p, 1, high, -24 * arc(t / .22))
   plant(p, 2)
   wake(p, shock)
   squint(p, 1, shock)
   squint(p, 2, shock)
  },
  death(p, u, t) {
   const calm = 1 - smooth((t - .3) / .2), blow = startle(p, t, calm), drop = (at, long) => unit((t - at) / long) ** 2.2
   // The captain reels, falls flat on its face and loses its flower, which sails down after it.
   const face = drop(.55, .36), flat = smooth((t - .88) / .12), limp = smooth((t - 1) / .5)
   if (flat) p.grow('sprite_2', 1 + .07 * flat, 1 + .05 * flat, 1 - .14 * flat - .13 * ring(t, .9, 3, 6))
   waveHands(p, 2, 40 * face - 12 * limp)
   kick(p, 2, 14 * face - 24 * limp + 16 * (arc((t - 1.42) / .14) + arc((t - 1.6) / .12)))
   topple(p, 2, [0, -6], [-90 * face + 7 * arc((t - .92) / .22), 13 * hold(t, .08, .3, .4, .6) * wave(t, .1, 2.4), 12 * hold(t, .08, .25, .4, .7) * wave(t, 0, 2.4)], 1.2 * arc((t - .92) / .22))
   squint(p, 2, hold(t, .02, .06, .16, .24) + smooth((t - .74) / .1))
   if (t > .8) sail(p, unit((t - .8) / 1.36))
   // The lookout teeters on its toes, flails and goes down sideways like a tree.
   const fell = drop(.86, .5), down = smooth((t - 1.33) / .12), teeter = track(t, [.08, 0], [.3, 7], [.56, -9], [.84, 6], [1, 0])
   if (down) p.grow('sprite_1', 1 - .14 * down - .06 * ring(t, 1.36, 2.8, 5.5), 1 + .05 * down, 1 + .07 * down)
   waveHands(p, 1, 54 * hold(t, .2, .34, 1.2, 1.4) * wave(t, 0, 3.4))
   kick(p, 1, -20 * fell)
   topple(p, 1, [6, 0], [0, 0, teeter - 93 * fell + 7 * arc((t - 1.37) / .26)], 1.4 * arc((t - 1.37) / .26))
   squint(p, 1, hold(t, .02, .06, .16, .24) + smooth((t - 1.24) / .1))
   // The dozer watches both go, sighs and lies down on its back too.
   const back = drop(1.72, .4), lie = smooth((t - 2.09) / .12), look = track(t, [.4, 0], [.56, -30], [.95, -30], [1.08, -46], [1.42, -46], [1.56, 0])
   if (t > 1.45) p.grow('sprite_0', 1 + .05 * lie, 1 + .04 * lie - .1 * hold(t, 1.62, 1.72, 1.74, 1.86) + .06 * hold(t, 1.48, 1.56, 1.58, 1.66), 1 - .12 * lie - .09 * ring(t, 2.12, 3, 7))
   waveHands(p, 0, 20 * hold(t, 1.48, 1.58, 1.6, 1.72) + 34 * back - 30 * lie)
   kick(p, 0, 14 * back - 26 * lie)
   topple(p, 0, [0, 5], [16 * blow + 90 * back - 6 * arc((t - 2.12) / .2), look, 4 * blow], .9 * arc((t - 2.12) / .2))
   wake(p, hold(t, .02, .08, 1.5, 1.64))
   squint(p, 0, near(t, .5) + near(t, 1.02) + smooth((t - 1.84) / .14))
  }
 }
}
