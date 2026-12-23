import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob, lateral} from '../gait.mjs'
import {ramps, grain, jag, center, hash, clamp} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const tail = ['tail_0', 'tail_1', 'tail_2']
const radians = Math.PI / 180

// Wet slate hide, dried paddy mud and horn have no ramp in the palette. Index 0 is darkest.
const slate = ['262b36', '343c4a', '465060', '596676', '6d7b8a', '8794a0', 'a4afb6']
const mud = ['5e4937', '7c624a', '99805f', 'b39c79']
const horn = ['25232a', '3a363c', '5c5553', '8b7f70', 'bfae8c', 'ecdfba']

// Hide: a quiet field with a few short creases, a lit upper edge and a soft shadow at the hem.
function skin(f, base = 3, {strokes = .12, edges = true} = {}) {
 const {x, y, W, H, side} = f, key = side * 13 + W * 3 + H
 const n = hash(x, Math.floor((y + Math.floor(hash(x, 1, key) * 3)) / 3), key), few = side > 3 ? strokes + .08 : strokes
 let tone = base + (n > 1 - few ? 1 : n < few ? -1 : 0)
 if (side === 4) tone += 1
 else if (side === 5) tone -= 2
 else if (edges && y === 0 && H > 2) tone = base + 1
 else if (edges && y === H - 1 && H > 3) tone = base - 1
 return slate[clamp(tone, 6)]
}
// Horn: growth rings across every segment, a lighter top.
const hornCoat = tone => f => {
 const ridge = f.side === 0 || f.side === 2 ? (hash(f.x, f.y, 5) > .7 ? 1 : 0) : f.x % 2 ? -1 : 0
 return horn[clamp(tone + ridge + (f.side === 4 ? 1 : 0), 5)]
}

export default {
 id: 'paddy_buffalo',
 story: 'A water buffalo who brings the rice harvest up from the paddies in two tied sheaves. It is slow, patient and certain that the teahouse door is wide enough.',
 role: 'Creature', health: 60, collision: {width: 1.4, height: 2}, yaw: .64, pitch: .2,
 build({bone, box}) {
  // Barrel, high withers, a deep chest and a rump that slopes away.
  bone('heart', 0, 16, 2, null)
  box('hide', 0, 17.5, 3, 12, 12, 16)
  box('hide', 0, 20.4, -5.4, 10, 9, 7, {pitch: -7})
  box('ridge', 0, 24.8, -5.2, 6, 2, 5, {pitch: -9})
  box('chest', 0, 15.2, -7.4, 9, 10, 4)
  box('rump', 0, 17.8, 12.2, 9, 10, 6, {pitch: 9})
  box('strap', 0, 17.3, 2.8, 13, 13, 2)
  box('mat', 0, 20.6, 2.8, 14, 7, 10)

  // Pack frame: two crossed trees carry a bamboo ridge pole and stand on a bamboo rail on each flank.
  bone('load', 0, 23.5, 2.8)
  for (const s of sides) {
   for (const z of [-1.2, 6.8]) box('wood', s * 3.1, 26.1, z + s * .5, 2, 13, 2, {roll: s * 45})
   box('cane', s * 7.9, 21.6, 2.8, 2, 2, 14)
  }
  box('cane', 0, 30.8, 2.8, 2, 2, 14)
  for (const z of [-4.6, 10.2]) box('gold', 0, 30.8, z, 3, 3, 1)
  for (const s of sides) {
   // Rice sheaf: the stalks flare below and above a tight red cord, and the ripe ears bend over the top edge
   // and hang down on three sides, each at its own length.
   const right = side(s)
   bone('sheaf_' + right, s * 8, 21.6, 2.8, 'load')
   box('straw', s * 10.1, 16.4, 2.8, 4, 7, 3)
   for (const e of sides) {
    box('straw', s * 9.5 + e * .15, 16.9, 2.8 + e * 1.8, 4, 7, 4, {pitch: -e * 16})
    box('straw', s * 9.7 + e * .15, 24.2, 2.8 + e * 1.6, 4, 7, 4, {pitch: e * 14, roll: -s * 6})
   }
   box('cord', s * 9.7, 20.5, 2.8, 5, 2, 6)
   box('cord', s * 12.3, 19.7, 2.8, 1, 3, 2)
   box('grain', s * 10.2, 28.2, 2.8, 4, 2, 7, {roll: -s * 10})
   bone('grain_side_' + right, s * 11.8, 28, 2.8, 'sheaf_' + right)
   for (const [z, long] of [[-2.9, 5], [0, 7], [2.9, 6]]) box('grain', s * (12.6 + (z ? 0 : .4)), 28.6 - long / 2, 2.8 + z, 2, long, 2, {roll: s * 10, pitch: -z * 3})
   bone('grain_front_' + right, s * 10.2, 28, -.8, 'sheaf_' + right)
   box('grain', s * 10.1, 25.7, -2.1, 3, 6, 2, {pitch: 16})
   bone('grain_rear_' + right, s * 10.2, 28, 6.4, 'sheaf_' + right)
   box('grain', s * 10.1, 26.1, 7.7, 3, 5, 2, {pitch: -16})
  }

  bone('neck', 0, 18, -7)
  box('hide', 0, 18.3, -8.6, 8, 9, 13, {pitch: -12})
  box('throat', 0, 13, -11.4, 5, 3, 7, {pitch: -20})
  box('cord', 0, 17.3, -12, 9, 10, 1, {pitch: -12})
  bone('bell', 0, 11.8, -13, 'neck')
  box('bell', 0, 10.4, -13, 3, 3, 3)

  // The head hangs 30 degrees below level: `up` and `out` run along the face.
  bone('head', 0, 18, -14, 'neck')
  const tilt = 30, sin = Math.sin(tilt * radians), cos = Math.cos(tilt * radians)
  const face = (paint, x, up, out, w, h, d) => box(paint, x, 18.4 + up * cos - out * sin, -15.6 - out * cos - up * sin, w, h, d, {pitch: -tilt})
  face('face', 0, 0, 0, 8, 8, 6)
  face('brow', 0, 3.3, 1.2, 9, 2, 4)
  face('boss', 0, 3.7, -2.7, 7, 3, 3)
  face('hair', 0, 5, -2.4, 5, 2, 3)
  face('hair', 0, 4.4, .4, 3, 1, 4)
  face('cheek', 0, -1.8, -.2, 9, 5, 4)
  face('bridge', 0, -.4, 5.6, 5, 6, 6)
  face('nose', 0, -.9, 9.1, 7, 5, 3)
  for (const s of sides) face('bead', s * 3.6, .8, 2.5, 2, 3, 2)
  bone('hood', 0, 19, -18.6, 'head')
  for (const s of sides) face('lid', s * 3.6, 2.5, 2.4, 3, 2, 3)
  bone('jaw', 0, 14.6, -15, 'head')
  face('chin', 0, -4.05, 4.6, 6, 2, 8)
  // A stalk of rice hangs out of the corner of the mouth.
  bone('sprig', 2.6, 13, -20, 'jaw')
  box('sprig', 5, 12.2, -21.2, 6, 1, 1, {yaw: 24, roll: 16})
  bone('ring', 0, 12.4, -24, 'head')
  for (const s of sides) box('brass', s * 1.5, 11, -24, 1, 3, 1)
  box('brass', 0, 9.1, -24, 2, 1, 1)
  for (const s of sides) {
   // Crescent horns: every segment turns further from outward to inward, in a plane that leans back.
   bone('horn_' + side(s), s * 3, 22.6, -14.6, 'head')
   let at = [3, 22.6, -14.6]
   for (const [i, [thick, long, turn]] of [[4, 4, 4], [4, 5, 26], [3, 5, 52], [3, 5, 80], [2, 4, 106]].entries()) {
    const way = [Math.cos(turn * radians), Math.sin(turn * radians) * .77, Math.sin(turn * radians) * .64]
    const [x, y, z] = at.map((v, c) => v + way[c] * long / 2)
    box('horn_' + i, s * x, y, z, long, thick, thick, {yaw: -s * Math.asin(way[2]) / radians, roll: s * Math.atan2(way[1], way[0]) / radians})
    at = at.map((v, c) => v + way[c] * (long - 1.2))
   }
   bone('ear_' + side(s), s * 4, 19.6, -14, 'head')
   box('ear', s * 6.4, 18.4, -13.6, 6, 3, 2, {roll: -s * 28, yaw: -s * 16})
  }

  for (const s of sides) {
   // The legs stand beside the barrel. The front knee folds forward, the hock folds backward.
   const right = side(s)
   bone('leg_front_' + right, s * 6, 17, -5.6)
   box('hide', s * 6.6, 14.2, -5.6, 4, 10, 6)
   bone('shin_front_' + right, s * 6.4, 9.6, -6.2, 'leg_front_' + right)
   box('shank', s * 6.4, 6.4, -5.7, 3, 9, 4)
   bone('paw_front_' + right, s * 6.4, 2.4, -5.6, 'shin_front_' + right)
   box('hoof', s * 6.4, 1.5, -6, 5, 3, 5)
   bone('leg_rear_' + right, s * 5.8, 17.5, 10.6)
   box('hide', s * 6.3, 15.8, 10.8, 4, 9, 8)
   box('hide', s * 6.2, 11, 11.6, 3, 6, 5, {pitch: -14})
   bone('shin_rear_' + right, s * 6.2, 9.2, 13, 'leg_rear_' + right)
   box('shank', s * 6.2, 6.2, 12.4, 3, 9, 3)
   bone('paw_rear_' + right, s * 6.2, 2.4, 11.8, 'shin_rear_' + right)
   box('hoof', s * 6.2, 1.5, 11.4, 5, 3, 5)
  }

  bone('tail_0', 0, 21, 14.6)
  box('hide', 0, 18.6, 15.3, 2, 6, 1, {pitch: 8})
  bone('tail_1', 0, 16.4, 15.7, 'tail_0')
  box('hide', 0, 14.2, 15.8, 1, 6, 1, {pitch: 2})
  bone('tail_2', 0, 11.8, 15.9, 'tail_1')
  box('tuft', 0, 10, 16, 2, 4, 2)
 },
 coats: {
  hide: f => skin(f),
  // Sparse dark hair along the spine.
  ridge: f => f.side === 4 && center(f) < 1 + jag(f.y, 1) ? slate[hash(f.x, f.y) > .6 ? 2 : 1] : skin(f),
  rump(f) {
   if (f.side === 3 && f.x > 0 && f.x < f.W - 1) return skin(f, f.y > 6 ? 2 : 3)
   return skin(f, 2)
  },
  // Pale chevron on the chest and a second one under the throat.
  chest(f) {
   const {x, y, side} = f, arm = Math.floor(center(f))
   if (side === 1 && y + arm > 4 && y + arm < 7) return ramps.linen[hash(x, y, 2) > .7 ? 1 : 2]
   return skin(f)
  },
  throat: f => ramps.linen[f.side === 5 ? hash(f.x, f.y, 4) > .6 ? 0 : 1 : f.y === f.H - 1 ? 1 : hash(f.x, f.y, 4) > .7 ? 1 : 2],
  face: f => skin(f),
  brow: f => skin(f, 3, {strokes: .1}),
  boss: f => skin(f, 2, {strokes: .16}),
  // Dark forelock, combed forward in single strands.
  hair: f => slate[(hash(f.x, f.side > 3 ? 1 : f.side, 4) > .5 ? 1 : 0) + (f.side === 4 && hash(f.x, f.y, 2) > .75 ? 1 : 0)],
  cheek: f => skin(f, 3),
  bridge: f => skin(f, f.side === 4 ? 3 : 2),
  nose(f) {
   const {x, y, W, H, side} = f
   if (side === 1 && y > 0 && y < 3 && (x === 1 || x === W - 2)) return ramps.iron[0]
   if (side === 1 && y === 0 || side === 4) return ramps.ink[hash(x, y, 6) > .75 ? 5 : 4]
   if (side < 4 && y === H - 1) return ramps.ink[2]
   return ramps.ink[side === 5 ? 1 + x % 2 : hash(x, y, 8) > .8 ? 4 : 3]
  },
  chin: f => ramps.linen[f.side === 5 ? hash(f.x, f.y) > .6 ? 1 : 0 : f.y === 0 ? 1 : hash(f.x, f.y, 9) > .7 ? 1 : 2],
  bead: f => f.y === 1 && f.x === (f.side === 1 ? 0 : 1) ? slate[6] : ramps.ink[0],
  lid: f => skin(f, 4, {strokes: 0}),
  brass: f => ramps.gold[f.side === 4 ? 4 : f.side === 5 ? 1 : f.H < 2 ? 2 : 4 - f.y],
  // Green stalk, golden ear.
  sprig(f) {
   const out = f.side === 2 ? 5 : f.side === 0 ? 0 : f.side === 3 ? 5 - f.x : f.x
   return out > 2 ? ramps.gold[out % 2 ? 2 : 4] : ramps.stalk[out % 2 ? 4 : 5]
  },
  bell: f => f.side === 5 ? ramps.iron[f.x === 1 && f.y === 1 ? 0 : 3] : ramps.gold[f.side === 4 ? 5 : f.y === f.H - 1 ? 2 : f.x === 0 ? 4 : 3],
  ear(f) {
   if (f.side === 1 && f.y === 1 && f.x > 0 && f.x < f.W - 1) return ramps.pink[f.x % 3 ? 0 : 1]
   return skin(f, f.side === 1 ? 4 : 3)
  },
  // Dried mud climbs the lower legs in a wavy line.
  shank(f) {
   const {x, y, H, side} = f
   if (side < 4 && y > H - 5 - jag(x, 2, side)) return mud[clamp(1 + (hash(x, y, side) > .7 ? 1 : 0) + (y === H - 5 ? 1 : 0), 3)]
   return skin(f, 3)
  },
  hoof(f) {
   if (f.side === 1 && center(f) < .5 && f.y > 0) return ramps.iron[0]
   return f.side === 4 ? mud[hash(f.x, f.y) > .7 ? 2 : 1] : ramps.iron[f.y === 0 ? 4 : f.y === f.H - 1 ? 2 : 3]
  },
  tuft: f => slate[f.y > f.H - 2 ? 0 : f.x % 2 ? 1 : 0],
  horn_0: hornCoat(1), horn_1: hornCoat(1), horn_2: hornCoat(2), horn_3: hornCoat(3), horn_4: hornCoat(4),
  // Woven rush mat with a red hem.
  mat(f) {
   const {x, y, W, H, side} = f
   if (side < 4 && y === H - 1 || side === 4 && (y === 0 || y === H - 1)) return ramps.scarlet[x % 3 ? 2 : 3]
   return ramps.bamboo[(Math.floor(x / 2) + y) % 2 ? 4 : 3]
  },
  strap: f => grain('scarlet', f.side === 5 ? 1 : 2, f, .24),
  wood: f => grain('wood', f.side === 4 ? 4 : f.side === 5 ? 1 : 2, f, .24),
  // Culm with dark node bands and a gold ferrule on both ends.
  cane(f) {
   const long = f.side === 0 || f.side === 2 ? f.x : f.side > 3 ? f.y : 0
   if (long % 5 === 1) return ramps.wood[1]
   return grain('bamboo', f.side === 4 ? 5 : f.side === 5 ? 3 : 4, f, .24)
  },
  gold: f => grain('gold', f.side === 4 ? 4 : 3, f, .2),
  cord: f => ramps.scarlet[f.side === 5 ? 1 + f.x % 2 : (f.x + f.y) % 3 ? 3 : 4],
  // Stalks run along the bundle, every column its own straw, with dark gaps between some of them.
  straw(f) {
   const {x, y, H, side} = f
   if (side > 3) return ramps.bamboo[hash(x, y, 7) > .5 ? 3 : 5]
   const n = hash(x, side, 3), tone = n > .6 ? 6 : n > .22 ? 5 : 4
   return ramps.bamboo[tone - (y === H - 1 ? 2 : y === 0 || hash(x, y, 8) > .88 ? 1 : 0)]
  },
  // Ripe ears: plump kernels in slanting rows, deeper in color than the straw.
  grain(f) {
   const {x, y, H, side} = f
   if (side === 4) return ramps.gold[2 + Math.floor(hash(y, 3) * 3) - (x % 3 ? 0 : 1)]
   const row = (y + x + Math.floor(hash(H, side, 6) * 3)) % 3
   const tone = (row ? row === 1 ? 3 : 2 : 1) + (hash(x, y, 9) > .88 ? 1 : 0)
   return ramps.gold[clamp(side === 5 || y === H - 1 ? tone - 1 : tone, 5)]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4.8, loop: true}, {key: 'walk', length: 1.4, loop: true, pace: true},
   {key: 'graze', length: 5, gesture: true}, hit(.6), death(3)
  ],
  dangles: {
   bell: {hz: 2.2, fade: .14, hang: true, limit: 24}, ring: {hz: 2.6, fade: .2, hang: true, limit: [26, 6, 16]},
   ear_right: {hz: 3, fade: .3, limit: 20, gain: 1.4}, ear_left: {hz: 3, fade: .3, limit: 20, gain: 1.4},
   grain_side_right: {hz: 1.8, fade: .2, limit: 14, gain: 1.6}, grain_side_left: {hz: 1.8, fade: .2, limit: 14, gain: 1.6},
   grain_front_right: {hz: 2, fade: .2, limit: 14, gain: 1.6}, grain_front_left: {hz: 2.1, fade: .2, limit: 14, gain: 1.6},
   grain_rear_right: {hz: 2.1, fade: .2, limit: 14, gain: 1.6}, grain_rear_left: {hz: 1.9, fade: .2, limit: 14, gain: 1.6},
   tail_1: {hz: 2.2, fade: .28, limit: 34}, tail_2: {hz: 2.6, fade: .26, limit: 40}
  },
  // The heavy upper lids slide down over the eyes along the face.
  shut(p, amount) { p.move('hood', 0, -1.6 * amount, .85 * amount) },
  blink(p, t, ...times) { this.shut(p, Math.max(0, ...times.map(at => 1 - Math.abs(t - at) / .14))) },
  idle(p, u, t) {
   const shift = wave(u, .1), look = hold(u, .3, .4, .58, .7)
   p.move('heart', .5 * shift, -.3 * breath(2 * u) - .2)
   p.turn('heart', .4 * wave(u, .3), .8 * shift, .7 * shift)
   p.turn('neck', 1.2 * wave(u, .05, 2) - 2, 5 * look)
   p.turn('head', 1.5 * wave(u, .2, 2) + 3 * look, 9 * look, 4 * look)
   p.turn('jaw', -4 * breath(6 * u) * (1 - look), 3 * wave(u, .2, 6) * (1 - look))
   p.turn('tail_0', 0, 0, 22 * hold(u, .1, .16, .3, .38) * wave(u, 0, 8))
   p.turn('ear_left', 0, 0, 22 * bounce(u, .46, .04))
   p.turn('ear_right', 0, 0, -22 * bounce(u, .82, .04))
   this.blink(p, t, .7, 2.9, 4.2)
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .5 * wave(u, .2), bob(u, .5) - .6)
   p.turn('heart', .9 * wave(u, .1, 2), 1.4 * wave(u, .2), 1.8 * wave(u, .2))
   p.turn('neck', 3.6 * wave(u, .02, 2) - 3, -2 * wave(u, .25))
   p.turn('head', -2 * wave(u, .14, 2), -1.5 * wave(u, .3), -1.4 * wave(u, .25))
   p.turn('load', .6 * wave(u, .2, 2), 0, 1.2 * wave(u, .3))
   for (const s of sides) p.turn('sheaf_' + side(s), 1.6 * wave(u, .3, 2), 0, 1.5 * wave(u, .35))
   p.turn('tail_0', 0, 0, 9 * wave(u, .05))
   gait(p, u, {order: lateral, travel: 8.5, rise: 2.2, duty: .65})
  },
  // The whole front end sinks until the muzzle meets the grass, two sideways jerks tear it off,
  // then the head comes halfway up and the jaw goes round in small circles.
  graze(p, u, t) {
   const down = hold(u, .05, .19, .42, .54), chew = hold(u, .46, .56, .86, .95)
   const tear = bounce(u, .29, .03) - 1.3 * bounce(u, .38, .035), pull = bounce(u, .3, .04) + bounce(u, .39, .045)
   p.move('heart', .4 * tear, -1 * down - .3 * chew, -.4 * down + .5 * pull)
   p.turn('heart', -4 * down - 1.5 * chew, 1.5 * tear, .8 * wave(u, .1))
   p.move('neck', 0, -1.4 * down, -1.2 * down)
   p.turn('neck', -2.4 - 24 * down - 9 * chew + 3 * pull, 7 * tear, -3 * tear)
   p.turn('head', 3 * down + 2 * chew + 3 * pull, 5 * tear, -6 * tear)
   p.turn('jaw', -5 * hold(u, .2, .24, .4, .44) * breath(20 * u) - 6 * chew * breath(9 * u), 5 * chew * wave(u, .25, 9))
   p.turn('tail_0', 0, 0, 26 * hold(u, .56, .6, .76, .84) * wave(u, 0, 9))
   p.turn('ear_left', 0, 0, 22 * bounce(u, .7, .03) + 14 * bounce(u, .75, .025))
   this.blink(p, t, .5, 3.1, 4.4)
   stand(p)
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.2, drop: 1, head: 'neck', nod: 7, turn: 7})
   p.turn('neck', -2.4)
  p.turn('head', -6 * k, 5 * k)
   p.turn('tail_0', -20 * k)
   p.turn('jaw', -9 * k)
   this.shut(p, hold(u, 0, .12, .6, .95))
  },
  death(p, u) {
   const {shock, rest} = collapse(p, u, {head: 'neck', height: 16, roll: 84, sag: 2})
   for (const name of tail) p.turn(name, 6 * rest, 0, 5 * rest)
   for (const s of sides) p.turn('ear_' + side(s), -14 * shock)
   p.turn('jaw', -10 * smooth((u - .46) / .1))
   this.shut(p, smooth((u - .5) / .1))
  }
 }
}
