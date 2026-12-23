import {sides} from '../kit.mjs'
import {wave, lift, breath, unit, smooth, hold, bounce, arc, hit, death, four} from '../beats.mjs'
import {ramps, cluster, clamp, rim, center, grain, shade, scarlet, linen} from '../pigments.mjs'
import {spiral} from '../motifs.mjs'
import {stride} from '../limbs.mjs'
import {stand, jolt, blow} from '../gait.mjs'
import {side} from '../../_build/sides.mjs'

const {max, floor, abs, sin, atan2, PI} = Math

// Boar hair: a lit back, a shaded lower edge with ragged borders between them, and short hanging strands.
function pelt(f, base = 3) {
 const {x, y, W, H, side} = f
 const jag = floor(cluster(x, 0, W, 9, side * 3) * 3), strand = cluster(x + floor(y / 3) * 5, floor(y / 3) * 2, W, H, side * 5)
 if (side === 5) return grain('hide', base - 2, f, .24, 3)
 if (side === 4) return ramps.hide[clamp(base + (center(f) < 2 + jag ? -1 : strand > .7 ? 1 : 0), 5)]
 const tone = y < 1 + jag ? 1 : y >= H - 2 - jag ? -1 : 0
 return ramps.hide[clamp(base + tone + (strand > .84 ? 1 : strand < .16 ? -1 : 0), 5)]
}
// Distance from the middle of a round lid. Every quarter turn of a drum shows the same rings.
function rings({x, y, W, H}) {
 const X = x + .5 - W / 2, Y = y + .5 - H / 2
 return {r: max(abs(X), abs(Y), (abs(X) + abs(Y)) / Math.SQRT2), a: atan2(Y, X), rim: max(W, H) / 2}
}
// Key poses as [second, value], eased from one to the next.
function keys(t, [start, first], ...rest) {
 let value = first, from = start
 for (const [at, next] of rest) {
  value += (next - value) * smooth((t - from) / (at - from))
  from = at
 }
 return value
}
// A foot that takes single steps, each written as [from, to, z, rise]. It stands still between them.
function steps(t, plan) {
 let y = 0, z = 0
 for (const [from, to, goal, rise] of plan) {
  const s = unit((t - from) / (to - from))
  z += (goal - z) * smooth(s)
  y += rise * sin(PI * s)
 }
 return {y, z}
}
// The corners of a round basket, for the given radius and heights.
const rounds = (radius, ...heights) => heights.flatMap(y => Array.from({length: 8}, (_, i) => {
 const a = (i + .5) * PI / 4, far = radius / Math.cos(PI / 8)
 return [far * sin(a), y, 9 + far * Math.cos(a)]
}))
const blocks = (xs, ys, zs) => xs.flatMap(x => ys.flatMap(y => zs.map(z => [x, y, z])))
const bunAt = i => [4.6 * sin(i * 2 * PI / 3 + .5), 9 - 4.6 * Math.cos(i * 2 * PI / 3 + .5)]
// What comes off when he falls: the bone that carries each part and its corners in the rest pose.
const cargo = {
 satchel_right: {parent: 'heart', solid: blocks([-20.6, -13], [21.4, 36], [1.4, 18.6])},
 stack: {parent: 'heart', solid: [...rounds(13, 39), ...rounds(14, 48)]},
 upper: {parent: 'stack', solid: [...rounds(13, 47.9), ...rounds(14.6, 55, 57.9)]},
 basket: {parent: 'upper', solid: [...rounds(12.6, 56.7), ...rounds(13.1, 64.1, 66.7)]},
 lid: {parent: 'basket', solid: [...rounds(14.1, 66.1, 68.8), [4, 76.4, 8], [-4, 76.4, 10]]},
 ...Object.fromEntries([0, 1, 2].map(i => {
  const [x, z] = bunAt(i)
  return ['bun_' + i, {parent: 'basket', solid: blocks([x - 4, x + 4], [59.8, 64.9], [z - 4, z + 4])}]
 }))
}
// A part breaks loose at the second `at`, flies in an arc and lies on the floor at `spot` from the second `to` on.
// On the way it tumbles from `facing` to `turn`; its corners never sink in. Toss a carrier before what it carries.
function toss(p, name, {t, at, to, spot: [x, z], facing, turn, hop, skip = 1.5}) {
 if (t <= at) return
 const {parent, solid} = cargo[name], k = (t - at) / (to - at), middle = [0, 1, 2].map(i => solid.reduce((sum, c) => sum + c[i], 0) / solid.length)
 const start = p.world(name, middle)
 p.level(name, ...facing.map((v, i) => v + (turn[i] - v) * unit(k)))
 const now = p.world(name, middle), under = now[1] - Math.min(...solid.map(c => p.world(name, c)[1]))
 const high = start[1] + (under - start[1]) * unit(k) ** 2 + hop * arc(k) + skip * arc((t - to) / .16)
 const goal = [start[0] + (x - start[0]) * unit(k), max(under, high) + .1, start[2] + (z - start[2]) * unit(k)]
 const [from, into] = [now, goal].map(point => p.local(parent, point))
 p.move(name, ...into.map((v, i) => v - from[i]))
}

export default {
 id: 'steamer_boar',
 story: 'A boar hauls breakfast up the mountain before dawn. The top basket rattles when the buns are ready.',
 role: 'Creature', health: 90, collision: {width: 2.2, height: 3.2}, yaw: .68, pitch: .22,
 build({bone, box, drum, wall, gaze}) {
  bone('heart', 0, 24, 5, null)
  box('pelt', 0, 27, 7, 23, 20, 22)
  box('belly', 0, 16.6, 5.5, 9, 6, 35)
  box('cloth', 0, 37.6, 10, 26, 3, 24)
  for (const s of sides) box('drape', s * 12.1, 28, 11, 3, 18, 22)

  bone('chest', 0, 26, -4)
  box('pelt', 0, 30, -7, 28, 22, 16)
  box('pelt', 0, 41.5, -6.5, 21, 7, 14, {pitch: -8})
  for (const s of sides) box('jade', s * 14.2, 28.5, -5.5, 1, 27, 5, {pitch: -14})
  box('gold', 0, 18.4, -15.4, 11, 3, 2)
  bone('mane', 0, 43, -6, 'chest')
  for (let i = 0; i < 4; i++) box('bristle', i % 2 * 2 - 1, 46.5 + i % 2, -13 + i * 3.6, 5, 8, 3, {pitch: -32, roll: i % 2 * -22 + 11})
  bone('bib', 0, 17.4, -16.8, 'chest')
  box('bib', 0, 11.2, -17, 11, 12, 0)

  bone('hips', 0, 25, 17)
  box('pelt', 0, 27.4, 20.5, 21, 14, 13, {pitch: 12})
  box('pelt', 0, 25, 25.3, 19, 9, 6)
  box('cloth', 0, 34.2, 22, 18, 2, 9, {pitch: 12})
  for (const s of sides) box('trace', s * 13, 26.5, 20.6, 1, 3, 15)
  box('trace', 0, 26.5, 28.4, 27, 3, 1)
  bone('tail', 0, 31, 28, 'hips')
  box('pelt', 0, 27.6, 29.6, 3, 8, 3, {pitch: 10})
  bone('tuft', 0, 24, 30.4, 'tail')
  box('bristle', 0, 21.4, 30.6, 4, 6, 4)

  bone('stack', 0, 39, 9)
  drum('tier', 0, 42.6, 9, 26, 7)
  drum('hoop', 0, 47, 9, 28, 2)
  box('lap', -9.4, 42.6, -.4, 3, 7, 1, {yaw: 45})
  bone('upper', 0, 48, 9, 'stack')
  drum('tier', 0, 51.4, 9, 26, 7)
  drum('hoop', 0, 55.8, 9, 28, 2)
  box('lap', 9.4, 51.4, -.4, 3, 7, 1, {yaw: -45})
  box('jade', 0, 57.2, 9, 29, 1, 5)
  for (const s of sides) {
   bone('strap_' + side(s), s * 14.7, 39, 9, 'stack')
   box('jade', s * 14.7, 47.6, 9, 1, 20, 5)
   box('gold', s * 15.2, 41, 9, 1, 4, 7)
  }

  bone('basket', 0, 57.7, 9, 'upper')
  drum('band', 0, 58.7, 9, 23, 2)
  wall('tier', 0, 58.4, 9, 10.5, 7, 2)
  wall('hoop', 0, 64.4, 9, 11.5, 2, 3)
  for (let i = 0; i < 3; i++) {
   const [x, z] = bunAt(i)
   bone('bun_' + i, x, 60, z, 'basket')
   box('bao', x, 62, z, 7, 4, 7, {yaw: i * 40})
   box('bao', x, 64.4, z, 5, 1, 5, {yaw: i * 40})
  }
  bone('lid', 0, 66.6, 18, 'basket')
  drum('hoop', 0, 67.6, 9, 27, 2)
  drum('dome', 0, 69.4, 9, 23, 2)
  drum('dome', 0, 71, 9, 14, 1)
  box('gold', 0, 72, 9, 10, 1, 4)
  for (const s of sides) box('cord', s * 3, 73.4, 9, 2, 3, 2)
  box('cord', 0, 75.4, 9, 8, 2, 2)

  for (const s of sides) {
   bone('satchel_' + side(s), s * 14, 36, 10)
   box('satchel', s * 16.35, 28, 10, 5, 13, 15)
   box('flap', s * 16.1, 32.8, 10, 6, 6, 17)
   box('jade', s * 19.2, 28.5, 10, 1, 14, 5)
   box('gold', s * 19.6, 29, 10, 1, 6, 7)
   box('jade', s * 20, 29, 10, 1, 3, 3)
  }

  bone('neck', 0, 29, -12, 'chest')
  box('pelt', 0, 31.8, -16.5, 23, 16, 9, {pitch: -8})
  box('pelt', 0, 21, -17, 10, 8, 8)
  bone('head', 0, 28, -19, 'neck')
  box('boar', 0, 27.5, -25.5, 20, 18, 14)
  box('headband', 0, 34.5, -25.5, 22, 5, 16)
  box('gold', 0, 34.5, -33.8, 8, 5, 1)
  box('muzzle', 0, 23.5, -34.5, 14, 10, 7)
  box('snout', 0, 23.5, -39, 12, 8, 5)
  box('nose', 0, 24, -42.1, 14, 10, 2)
  for (const s of sides) {
   box('jowl', s * 10, 22.5, -24.5, 3, 10, 10)
   box('ivory', s * 6.4, 38.4, -25, 5, 5, 5, {roll: -s * 10})
   box('ivory', s * 7.8, 42.8, -24.6, 4, 6, 4, {roll: s * 2, pitch: -8})
   box('ivory', s * 7.4, 47, -23.6, 3, 4, 3, {roll: s * 14, pitch: -14})
  }
  gaze('head', 7.5, 29.8, -32.5, {eye: 'ember', lid: 'pelt'})
  bone('jaw', 0, 19.5, -22, 'head')
  box('pelt', 0, 17.2, -30.5, 12, 4, 17)
  for (const s of sides) {
   box('ivory', s * 7.4, 19.5, -37, 4, 4, 4)
   box('ivory', s * 9, 23.5, -38, 3, 7, 3, {roll: -s * 14})
   box('ivory', s * 9.4, 27.6, -37.7, 2, 3, 2, {roll: s * 8})
  }
  for (const s of sides) {
   bone('ear_' + side(s), s * 8.5, 36, -20, 'head')
   box('boarear', s * 12, 40, -20, 7, 8, 3, {roll: -s * 34, pivot: [s * 9, 37, -20]})
  }

  for (const s of sides) {
   bone('leg_front_' + side(s), s * 9, 23, -7, 'chest')
   box('thigh', s * 10, 19, -7, 9, 16, 11)
   bone('shin_front_' + side(s), s * 9.6, 12, -7.7, 'leg_front_' + side(s))
   box('sock', s * 9.6, 11, -7.5, 7, 10, 7)
   box('sock', s * 9.6, 4.5, -7.5, 5, 5, 5)
   bone('paw_front_' + side(s), s * 9.6, 4, -7.5, 'shin_front_' + side(s))
   for (const e of sides) box('hoof', s * 9.6 + e * 2.2, 2, -8.3, 4, 4, 9, {yaw: -e * 4})
   bone('leg_rear_' + side(s), s * 8.4, 26, 18, 'hips')
   box('thigh', s * 9, 21.5, 18.6, 8, 15, 13, {pitch: 8})
   box('thigh', s * 9, 16.9, 20.4, 7, 13, 9)
   bone('shin_rear_' + side(s), s * 9, 12.5, 21.6, 'leg_rear_' + side(s))
   box('sock', s * 9, 11, 21.3, 6, 10, 6)
   box('sock', s * 9, 4.5, 21.2, 5, 5, 5)
   bone('paw_rear_' + side(s), s * 9, 4, 21.2, 'shin_rear_' + side(s))
   for (const e of sides) box('hoof', s * 9 + e * 2.2, 2, 20.4, 4, 4, 9, {yaw: -e * 4})
  }
 },
 coats: {
  pelt: (f, tone) => pelt(f, tone ? Number(tone) : 3),
  // Upper legs: one tone lighter than the body behind them, with a rounded, darker outline.
  thigh(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return pelt(f)
   const edge = floor(cluster(x, 0, W, 3, side) * 3)
   if (y >= H - 2 - edge) return ramps.hide[2]
   return x + y < 2 || W - 1 - x + y < 2 ? ramps.hide[2] : pelt({...f, H: 99}, y < 2 ? 3 : 4 - (cluster(x, floor(y / 3), W, H, side) > .6 ? 1 : 0))
  },
  belly: f => grain('hide', f.side === 5 ? 4 : 2, f, .24, 3),
  bristle: f => ramps.hide[f.side < 4 && f.y < 2 - f.x % 2 ? 2 : cluster(f.x, 0, f.W, 5, f.side, 1) > .5 ? 1 : 0],
  boar(f) {
   if (f.side === 1 && f.y > 2 && f.y < 11 && center(f) > 4 && center(f) < 9.5) return ramps.hide[f.y > 9 ? 1 : 0]
   return pelt(f)
  },
  jowl: f => f.side > 3 ? grain('hide', 3, f, .3) : pelt(f, 4),
  muzzle: f => pelt(f, 4),
  snout: f => shade('pink', f.side === 5 ? 1 : 2, f),
  nose(f) {
   const {side, x, y, W, H} = f
   if (side === 1 && center(f) > 2 && center(f) < 5 && y > 2 && y < 7) return ramps.pink[y === 3 ? 1 : 0]
   if (side === 1) return ramps.pink[rim(f) === 0 ? y ? 2 : 4 : 3]
   return shade('pink', 3, f)
  },
  headband(f) {
   const {x, y, side} = f
   if (side > 3) return scarlet(f)
   if (y === 0 || y === 4) return ramps.gold[y ? 2 : 4]
   return x % 5 === 2 && y === 2 ? ramps.gold[3] : grain('scarlet', y === 1 ? 4 : 3, f, .2)
  },
  boarear: f => f.side === 1 && rim(f) > 0 ? ramps.pink[f.y < 3 ? 1 : 2] : pelt(f, 2),
  sock(f) {
   const edge = 2 + floor(cluster(f.x, 0, f.W, 3, f.side) * 3)
   return f.side < 4 && f.y >= edge ? grain('dough', f.y === f.H - 1 ? 2 : f.y === edge ? 5 : 4, f, .2) : f.side === 4 ? grain('hide', 2, f, .3) : pelt(f)
  },
  hoof: f => f.side < 4 && f.y === 0 ? ramps.ink[4] : grain('ink', f.side === 4 ? 3 : 1, f, .24),
  cloth(f) {
   if (f.side > 3) return rim(f) < 1 ? ramps.gold[3] : grain('scarlet', 2, f, .24)
   return f.y === f.H - 1 ? ramps.gold[2] : grain('scarlet', 3, f, .24)
  },
  drape(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return grain('gold', 2, f, .2)
   if (side % 2) return y < H - 2 ? ramps.scarlet[1 + x] : ramps.gold[2]
   if (y >= H - 2 || x === 0 || x === W - 1) return ramps.gold[y === H - 1 ? 1 : 3]
   return grain('scarlet', x % 6 === 5 ? 2 : 3, f, .22)
  },
  // Bent bamboo wall: thin upright slats in the shadow of the hoop, over a dark band of binding.
  tier(f) {
   const {x, y, H, side} = f
   if (side > 3) return grain('bamboo', 3, f, .2)
   if (y === 0) return ramps.bamboo[2]
   if (y >= H - 2) return ramps[y === H - 1 ? 'wood' : 'bamboo'][y === H - 1 ? 3 : 1]
   return x % 3 === 1 ? ramps.bamboo[3] : grain('bamboo', y === 1 ? 3 : 4, {...f, H: 99}, .16)
  },
  // The lap where the bent wall meets itself, sewn with dark cane.
  lap: f => f.side === 1 && f.x === 1 && f.y % 2 ? ramps.wood[1] : ramps.bamboo[f.x === 2 ? 3 : 5],
  band: f => f.side > 3 ? grain('dough', 3, f, .24) : ramps.wood[f.y ? 3 : 4],
  hoop(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return grain('bamboo', 2, f, .2)
   if (side === 4) return ramps.bamboo[rings(f).r > max(W, H) / 2 - 2 ? 6 : 5]
   return y ? grain('bamboo', 5, f, .16) : ramps.bamboo[6]
  },
  cord: f => ramps.scarlet[(f.side === 4 ? 4 : f.side === 5 ? 1 : 3) + ((f.x + f.y) >> 1) % 2 * (f.side === 4 ? 1 : -1)],
  // Woven lid: rings two texels wide, crossed by ribs. The flanks repeat the top so that no seam shows between quarters.
  dome(f) {
   const {x, y, W, side} = f
   if (side === 5) return grain('bamboo', 2, f, .2)
   if (y && side < 4) return ramps.bamboo[3]
   const {r, a, rim: last} = rings(side === 4 ? f : side % 2 ? {x, y: 0, W, H: Math.round(W / .414)} : {x: 0, y: x, W: Math.round(W * .414), H: W})
   if (r > last - 1) return ramps.bamboo[6]
   return ramps.bamboo[(floor((last - r) / 2) + Math.round(a / (PI / 8)) & 1) ? 5 : 4]
  },
  // Saddle leather with a stitched border; the flap ends in a dark edge and is riveted at its corners.
  satchel(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return grain('wood', 1, f, .2, 3)
   if (x === 0 || x === W - 1 || y === H - 1) return ramps.wood[3]
   if ((x === 2 || x === W - 3 || y === H - 3) && x > 1 && x < W - 2 && y < H - 2) return ramps.wood[(x + y) % 3 ? 4 : 1]
   return ramps.wood[y < 7 ? 0 : cluster(x, y, W, H, side, 3) > .66 ? 2 : 1]
  },
  flap(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return grain('wood', 1, f, .2, 3)
   if (side < 4 && W > 9 && y === H - 3 && (x === 1 || x === W - 2)) return ramps.gold[5]
   if (side < 4 && y === H - 1) return ramps.wood[1]
   if (side < 4 && y === H - 2) return x % 2 ? ramps.bamboo[5] : ramps.wood[2]
   return y === 0 ? ramps.wood[5] : ramps.wood[cluster(x, y, W, H, side, 3) > .72 ? 4 : 3]
  },
  trace: f => f.side > 3 ? grain('jade', 3, f, .3) : f.y === 1 && f.x % 5 === 2 ? ramps.gold[4] : ramps.jade[f.y ? f.y === f.H - 1 ? 1 : 3 : 4],
  bib(f) {
   const {x, y} = f
   if (y > 2 && y < 10 && x > 1 && x < 9 && spiral(x - 2, y - 3, 7)) return ramps.scarlet[y < 6 ? 4 : 3]
   return rim(f) ? linen(f) : ramps.linen[2]
  }
 },
 motion: {
  dangles: {
   stack: {hz: 2.6, fade: .32, limit: [6, 4, 6], charge: {limit: [3, 5, 5]}, death: {limit: .01}}, upper: {hz: 3, fade: .3, limit: 3, death: {limit: .01}},
   basket: {hz: 3.2, fade: .25, limit: 4, death: {limit: .01}},
   mane: {hz: 3.4, fade: .25, limit: [14, 5, 12]}, ear_left: {hz: 3.8, fade: .25, limit: 24}, ear_right: {hz: 4.3, fade: .28, limit: 24},
   tail: {hz: 2.2, fade: .2, limit: [5, 36, 30]}, tuft: {hz: 2.8, fade: .18, limit: [8, 38, 38]}, bib: {hz: 1.5, fade: .2, hang: true, limit: [34, 6, 12], death: {hang: false, limit: 10}},
   satchel_left: {hz: 1.9, fade: .25, limit: [9, 9, 2]}, satchel_right: {hz: 2.1, fade: .25, limit: [9, 9, 2], death: {limit: .01}}
  },
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1.2, loop: true, pace: true},
   {key: 'charge', length: 2.4, trigger: true}, {key: 'steam', length: 3.2, gesture: true}, hit(), {key: 'death', length: 3}
  ],
  // Slow breath under the load. He shifts his weight to one side, sniffs, looks back at the baskets, then rests.
  idle(p, u, t) {
   const air = breath(u), lean = hold(u, .3, .42, .62, .78), sniff = hold(u, .06, .12, .22, .3), glance = hold(u, .4, .5, .64, .76)
   p.move('heart', 1.3 * lean, -.7 * air - .3 * lean)
   p.turn('heart', .7 * air, 0, -1.8 * lean)
   p.grow('heart', 1 + .012 * air, 1, 1)
   p.turn('neck', -2 - 1.6 * breath(u - .08) + 4 * sniff, -7 * glance)
   p.move('head', 0, 0, -1.2 * glance)
   p.turn('head', 5 * sniff + 1.4 * sniff * wave(t, 0, 5), -11 * glance, 5 * glance)
   p.turn('jaw', -1.5 * sniff)
   stand(p)
   p.turn('ear_left', 0, 0, 22 * bounce(u, .84, .022) + 14 * bounce(u, .9, .022))
   p.turn('ear_right', 0, 0, -16 * bounce(u, .27, .025))
   p.turn('stack', 0, 0, -1.6 * hold(u, .38, .52, .68, .86))
   p.turn('tail', 0, 0, 16 * hold(u, .12, .18, .22, .3) - 16 * hold(u, .2, .27, .3, .4))
   p.move('lid', 0, .5 * hold(u, .5, .53, .54, .57) + .3 * hold(u, .57, .59, .6, .62))
   p.blink(t, .5, 2.9)
  },
  // Rear left, front left, rear right, front right: one hoof every quarter of the cycle. The body sinks onto each pair.
  walk(p, u) {
   const beat = {leg_rear_left: 0, leg_front_left: .25, leg_rear_right: .5, leg_front_right: .75}
   const sway = (delay, cycles = 1) => wave(u, delay - .25 * cycles, cycles)
   p.move('heart', .9 * sway(.45), .9 * sway(.42, 2) - .7, .5 * sway(.1, 2))
   p.turn('heart', 1.6 * sway(.1, 2), 0, 2 * sway(.45))
   p.turn('chest', 0, 3.4 * sway(.25), 2.2 * sway(.575))
   p.turn('hips', 0, -2.6 * sway(.5), 1.8 * sway(.325))
   p.turn('neck', -4 + 3 * sway(.62, 2), -2.4 * sway(.3), -1.2 * sway(.5))
   p.turn('head', 1 + 2.5 * sway(.8, 2), -2 * sway(.35), -2.4 * sway(.6))
   for (const leg of four) {
    const s = stride(u, beat[leg], .64), front = leg.includes('front')
    p.foot(leg, {z: (front ? 0 : .8) - 7 * s.reach, y: (front ? 2.3 : 2) * s.rise, pitch: -(front ? 42 : 30) * s.peel + 9 * s.toe})
   }
   p.move('lid', 0, .4 * lift(u, .2, 2))
   p.turn('lid', 1.4 * lift(u, .25, 2))
   for (const s of sides) p.turn('satchel_' + side(s), 0, 0, s * 2)
   p.turn('tail', 0, 0, 9 * sway(.5))
   p.turn('jaw', -2 - 2 * sway(.9, 2))
  },
  // Two scrapes with the left hoof, a deep coil, one bound with the tusks low, and a stop that throws the whole load forward.
  charge(p, u, t) {
   const ram = keys(t, [1, 0], [1.3, 1], [1.7, 1], [2.2, 0]), slam = keys(t, [1.28, 0], [1.38, 1], [1.5, .8], [1.8, 0])
   p.move('heart', keys(t, [0, 0], [.2, 1.2], [.76, 1.2], [.9, 0]),
    keys(t, [0, 0], [.25, -.8], [.76, -.8], [.96, -3.2], [1.15, 1.6], [1.34, -1.8], [1.56, -.8], [2.3, 0]),
    keys(t, [0, 0], [.25, 2], [.76, 2], [.96, 5], [1.34, -19], [1.64, -18], [2.32, 0]))
   p.turn('heart', keys(t, [0, 0], [.25, 1], [.76, 1], [.96, 3], [1.12, 7], [1.36, -6], [1.6, 1], [1.9, 0]), 0, keys(t, [0, 0], [.2, -2.4], [.76, -2.4], [.96, 0]))
   p.turn('neck', keys(t, [0, -2], [.25, -7], [.76, -7], [.96, -9.5], [1.22, -9], [1.38, 5], [1.55, 4], [2, -3], [2.4, -2]))
   p.turn('head', keys(t, [0, 0], [.25, -5], [.76, -5], [.96, -9], [1.22, -7], [1.38, 10], [1.55, 7], [2, -2], [2.4, 0]), 0, 3 * wave(t, 0, 2.6) * hold(t, .1, .3, .6, .8))
   p.move('head', 0, 0, keys(t, [0, 0], [.25, -1.6], [.76, -1.6], [.96, -3.4], [1.22, -3.4], [1.45, 0]))
   p.turn('jaw', -12 * hold(t, 1.1, 1.3, 1.5, 1.8))
   p.turn('bib', -26 * hold(t, .1, .3, 1.25, 1.5))
   p.turn('mane', keys(t, [.1, 0], [.4, 6], [1.2, 3], [1.38, -7], [1.7, -5], [2.2, 0]))
   const plan = {
    leg_front_left: [[.16, .28, -3, 2.2], [.28, .42, 4.5, 0], [.42, .54, -3, 2.2], [.54, .7, 4, 0], [.7, .84, 0, 1.6], [1, 1.26, -22, 3.6], [1.26, 1.4, -25, 0], [1.62, 1.8, -13, 2], [1.98, 2.16, 0, 2]],
    leg_front_right: [[.98, 1.24, -24, 3.4], [1.24, 1.4, -27, 0], [1.8, 1.98, -12, 2], [2.16, 2.34, 0, 2]],
    leg_rear_left: [[1.1, 1.42, -14, 3], [1.8, 1.98, -7, 1.6], [2.16, 2.34, 0, 1.6]],
    leg_rear_right: [[1.12, 1.44, -16, 3], [1.62, 1.8, -8, 1.6], [1.98, 2.16, 0, 1.6]]
   }
   for (const leg of four) {
    const {y, z} = steps(t, plan[leg])
    p.foot(leg, {y, z, pitch: -7 * y})
   }
   p.turn('stack', -2 * slam)
   p.move('upper', 0, 0, -slam)
   p.move('basket', 0, 0, -2 * slam)
   p.move('lid', 0, 2.6 * arc((t - 1.34) / .24) + .8 * arc((t - 1.58) / .12))
   p.turn('lid', 15 * arc((t - 1.32) / .28) + 4 * arc((t - 1.6) / .12))
   for (const i of [0, 1, 2]) p.move('bun_' + i, 0, (2.2 - .5 * i) * arc((t - 1.36 - .03 * i) / .22))
   for (const s of sides) p.turn('ear_' + side(s), -22 * hold(t, .1, .3, 1.7, 2.1), 0, s * 10 * ram)
   p.turn('tail', -30 * hold(t, .9, 1.05, 1.3, 1.7), 0, 14 * wave(t, 0, 2) * hold(t, .1, .3, .7, .9))
  },
  // The basket rattles until the lid pops up on its rear edge. The buns hop, he looks back and sniffs, then it claps shut.
  steam(p, u, t) {
   const rattle = hold(t, .15, .35, .75, .95), look = keys(t, [.7, 0], [1.15, 1], [2.3, 1], [2.85, 0]), sniff = hold(t, 1.3, 1.45, 1.95, 2.15)
   const open = keys(t, [.86, 0], [1.02, 66], [1.18, 50], [1.34, 56], [2.3, 54], [2.42, 60]) * (1 - unit((t - 2.42) / .2) ** 2)
   const clap = bounce(t, 2.64, .07), tilt = open + 5 * arc((t - 2.62) / .16) + 2 * arc((t - 2.78) / .1) + 3 * rattle * max(0, wave(t, 0, 6.5))
   p.move('heart', -1.2 * look, -.7 * rattle + .5 * sniff - .9 * clap)
   p.turn('heart', 1.6 * sniff, -3.5 * look, 1.4 * look)
   p.turn('chest', 0, -3 * look)
   p.turn('neck', -2 + 2 * rattle + 3 * sniff, -8 * look)
   p.turn('head', -3 * rattle + 3 * look + (4 + 2.5 * wave(t, 0, 4)) * sniff - 5 * clap, -13 * look, 7 * look)
   p.move('head', 0, 0, -3.2 * look)
   p.turn('jaw', -5 * hold(t, 1.95, 2.1, 2.3, 2.5))
   stand(p)
   p.turn('basket', 0, 0, 1.5 * rattle * wave(t, 0, 5))
   p.move('basket', 0, .5 * rattle * lift(t, 0, 5))
   p.turn('lid', tilt)
   p.move('lid', 0, 4.6 * sin(tilt * PI / 180) + .2 * unit(tilt), 4.6 * (1 - Math.cos(tilt * PI / 180)))
   for (const i of [0, 1, 2]) {
    p.move('bun_' + i, 0, 5.5 * arc((t - .92 - .05 * i) / .34) + 6 * arc((t - 1.4 - .2 * i) / .32) + 1.8 * arc((t - 1.72 - .2 * i) / .18))
    p.turn('bun_' + i, 0, 24 * keys(t, [1.4 + .2 * i, 0], [1.7 + .2 * i, 1], [2.9, 0]))
   }
   for (const s of sides) p.turn('ear_' + side(s), 12 * hold(t, .2, .3, 1, 1.2) - 20 * bounce(t, 2.7, .12), 0, s * 3 * look)
   p.turn('tail', 0, 0, 15 * wave(t, 0, 2) * hold(t, 1.2, 1.4, 2, 2.3))
   p.blink(t, .7, 2.66)
  },
  // The head snaps aside, the body gives behind it, and the load jumps a moment later.
  hit(p, u, t) {
   const k = blow(u)
   p.turn('chest', 0, 3 * k, -2.5 * k)
   p.turn('hips', 0, -2 * k, 2 * k)
   p.turn('neck', -2 * (1 - k), 6 * k, 3 * k)
   p.move('head', 0, 0, -1.6 * max(0, k))
   p.turn('jaw', -13 * hold(u, 0, .14, .3, .7))
   jolt(p, u, {back: 2.2, drop: 1.2, pitch: 3.5, nod: 5, turn: 11})
   p.move('upper', 0, .8 * arc((t - .08) / .16))
   p.move('basket', 0, 1.6 * arc((t - .1) / .18))
   p.move('lid', 0, 3.2 * arc((t - .1) / .22))
   p.turn('lid', 7 * arc((t - .1) / .22))
   for (const i of [0, 1, 2]) p.move('bun_' + i, 0, (1.6 + .4 * i) * arc((t - .11) / .2))
   for (const s of sides) p.turn('ear_' + side(s), -24 * k, 0, s * 12 * k)
   p.turn('tail', -16 * k, 0, 12 * k)
  },
  // Hit hard, he staggers under the load, the front knees go, and the tower pulls him over. The straps snap on the way
  // down: tiers, lid, buns and a satchel hit the floor one after the other while he comes to rest on his side.
  death(p, u, t) {
   const shock = keys(t, [0, 0], [.1, 1], [.4, 0]), sink = keys(t, [.35, 0], [.75, 1]), fall = unit((t - .78) / .5) ** 2, limp = keys(t, [1.2, 0], [1.7, 1])
   const lean = keys(t, [.1, 0], [.35, -5], [.65, 3.6], [.8, 3]) * (1 - fall) + 90 * fall - 6 * arc((t - 1.28) / .2), nod = 4 * shock - 6.5 * sink * (1 - fall)
   const tip = keys(t, [.2, 0], [.45, -3], [.7, 2], [1, 12]) * (1 - keys(t, [1.1, 0], [1.5, 1]))
   p.move('heart', keys(t, [.1, 0], [.35, 1.4], [.65, -1.4], [.8, -1.6]) * (1 - fall) - 4 * fall, 1.6 * shock - 2.6 * sink, 2.4 * shock)
   p.turn('heart', nod, 0, lean)
   p.turn('neck', 7 * shock + 5 * sink * (1 - fall) - 4 * limp, 5 * limp, -8 * hold(t, .9, 1.15, 1.25, 1.5))
   p.turn('head', 10 * shock + 5 * sink * (1 - fall) - 6 * limp, 6 * limp, 8 * shock)
   p.turn('jaw', -14 * hold(t, 0, .08, .3, .6) - 9 * limp)
   stand(p, four, {leg_front_left: steps(t, [[.2, .42, -3.2, 2]]), leg_rear_right: steps(t, [[.36, .56, 3, 1.6]])})
   for (const [i, leg] of four.entries()) {
    const front = leg.includes('front'), high = leg.endsWith(side(1)), slack = keys(t, [.8 + .02 * i, 0], [1.1 + .03 * i, 1]), sag = keys(t, [1.15 + .05 * i, 0], [1.6 + .05 * i, 1])
    const kick = hold(t, 1.32, 1.44, 1.5, 1.8) * (high ? 12 : 4)
    p.pose[leg].position.forEach((v, axis, at) => { at[axis] = v * (1 - smooth(fall * 6)) })
    p.ease(leg, slack, (front ? 7 : -12) * (high ? .5 : 1) + kick, 0, high ? 4 - 15 * sag + .3 * kick : -1)
    p.ease(leg.replace('leg', 'shin'), slack, front ? -20 : 24, 0, high ? .5 * kick - 16 * sag : 0)
    p.ease(leg.replace('leg', 'paw'), slack, front ? 20 : -20, 0, high ? -14 * sag : 0)
   }
   p.land(1, /^(heart|chest|hips|neck|head|jaw|leg|shin|paw)/)
   p.move('heart', 0, 1.6 * arc((t - 1.28) / .2))
   p.move('stack', 0, .2 * abs(tip))
   p.turn('mane', -.8 * tip)
   p.turn('stack', 0, 0, tip)
   const facing = [nod, 0, lean + tip], throwOff = (name, at, to, spot, turn, hop, from = facing) => toss(p, name, {t, at, to, spot, facing: from, turn, hop})
   throwOff('satchel_right', .76, 1.2, [-30, 42], [0, 20, -90], 5)
   throwOff('stack', .98, 1.36, [-46, 12], [0, 24, 0], 4)
   const roll = keys(t, [1.4, 0], [1.9, 1]), mouth = [-68, -26, 0]
   throwOff('upper', .98, 1.46, [-62, 34 + 12 * roll], [0, 45 * roll, 90], 12)
   throwOff('basket', .98, 1.54, [-60, -8.4], mouth, 15)
   throwOff('lid', .98, 1.7, [-90, -4], [0, 60, 0], 20)
   const crumbs = [[-49, -44, 1.95], [-59, -58, 2.15], [-70, -52, 2.3]]
   crumbs.forEach(([x, z, to], i) => throwOff('bun_' + i, 1.54, to, [x, z], [0, 40, 0], 6, mouth))
   for (const s of sides) {
    const slack = keys(t, [1.1, 0], [1.6, 1])
    p.turn('strap_' + side(s), 0, 0, -s * (s < 0 ? 86 : 25) * slack)
    p.move('strap_' + side(s), s * .6 * slack, (s < 0 ? 1.1 : 1.5) * slack)
   }
   p.turn('bib', -34 * hold(t, .1, .35, .9, 1.3) - 8 * fall, 0, -62 * fall)
   p.move('bib', 0, -4.8 * fall)
   p.shut(keys(t, [0, 0], [.08, 1], [.3, 0], [1.2, 0], [1.4, 1]))
  }
 }
}
