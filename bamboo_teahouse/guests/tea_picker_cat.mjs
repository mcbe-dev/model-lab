import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death, four} from '../beats.mjs'
import {gait, stand, jolt, collapse, lateral} from '../gait.mjs'
import {ramps, grain, pelt, jag, rim, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, min, max, floor, PI} = Math
const tail = ['tail_0', 'tail_1', 'tail_2', 'tail_3']
// Amber irises have a ramp of their own, because the ember texels glow and belong to flames.
const amber = ['6b3209', 'b8690f', 'e09a2a', 'ffe6a0']
// The stripe of a ginger cat is a deeper orange, never black.
const stripe = 'b4560f'
// The hat sits a little back in every clip, so the forehead shows.
const brim = 7
const crown = [0, 23.4, -10.6]
// Stations of the washing paw, as places of its wrist: first those in the world, then those that ride on the head
// and under the brim of the hat, so the paw keeps touching what it washes.
const wrist = [-3.2, 1.6, -3.2], ahead = [-1.6, 5, -6], muzzle = [-1.1, 15.9, -10.9], beside = [-9.6, 14.5, -7.5], wait = [-5.6, 11, -9]
const temple = [-8.3, 20.5, -15.7], brow = [-5, 20.2, -17.2], mouth = [-2.9, 16.8, -17.9], edge = [-9.8, 20.2, -13.4]
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k)
const plus = (a, b) => a.map((v, i) => v + b[i])
// A sine that starts at zero, so every other clip can take over from the first frame of the idle.
const drift = (u, delay, cycles) => wave(u, delay, cycles) - wave(0, delay)
// Turns a part from wherever the pose has it toward a fixed facing in the world.
function toward(p, name, k, ...facing) {
 p.turn(name)
 const from = p.pose[name].rotation
 p.level(name, ...facing)
 p.pose[name].rotation = mix(from, p.pose[name].rotation, k)
}
// Texels counted from the front edge of a side face, so both flanks carry the same markings.
const fore = f => f.side === 0 ? f.W - 1 - f.x : f.x
// A value or a point that glides from key to key: [[phase, value], ...].
function glide(u, keys) {
 const n = keys.findIndex(([at]) => u < at)
 if (n < 1) return keys.at(n)[1]
 const [[from, a], [to, b]] = [keys[n - 1], keys[n]], k = smooth((u - from) / (to - from))
 return a instanceof Array ? mix(a, b, k) : a + (b - a) * k
}

export default {
 id: 'tea_picker_cat',
 story: 'A ginger tabby who picks the first leaves of spring under a hat twice as wide as her head. The basket on her back is always half full.',
 role: 'Creature', health: 16, collision: {width: .8, height: 1.6}, yaw: .62, pitch: .22,
 build({bone, box, wall}) {
  bone('heart', 0, 11, 1, null)
  box('tabby', 0, 12.6, -3.4, 6, 7, 7)
  box('tabby', 0, 12.8, 2.4, 5, 6, 7)
  box('tabby', 0, 12.9, 7, 6, 7, 6)
  box('bib', 0, 12.5, -7.2, 5, 6, 1)
  // Harness: a breast band with a gold brooch, a girth, and a saddle cloth with side flaps under the basket.
  box('strap', 0, 12.3, -3.1, 7, 2, 10)
  box('brooch', 0, 11.2, -8.2, 3, 3, 1)
  box('strap', 0, 12.7, 2.5, 6, 7, 2)
  box('cloth', 0, 16.4, 4.7, 7, 1, 7)
  for (const s of sides) box('flap', s * 3.4, 14.1, 2.4, 1, 4, 4)
  for (const s of sides) {
   bone('blade_' + side(s), s * 2.2, 14, -3)
   box('tabby', s * 2.25, 14.4, -3.1, 2, 5, 4, {pitch: -12})
   box('strap', s * 2.2, 16.7, -2.2, 1, 1, 7)
  }

  // Tapered basket: eight leaning panels under a round rim.
  bone('basket', 0, 17, 5)
  wall('weave', 0, 16.6, 5, 3.1, 7, 1, 9)
  wall('rim', 0, 23.1, 5, 4.2, 1, 1, 12)
  box('leaves', 0, 21.4, 5, 5, 2, 5)
  box('leaves', 0, 21.9, 5, 5, 2, 5, {yaw: 45})
  box('tag', 0, 20.8, 9.5, 3, 3, 1, {roll: 45, pitch: -9})
  // Fresh sprigs: a shoot with a pale bud and two leaves.
  for (const [i, x, z, tall, lean] of [[0, 1.6, 3.6, 5, -10], [1, -1.7, 5.4, 4, 14], [2, 1, 7, 3, -16]]) {
   bone('sprig_' + i, x, 22, z, 'basket')
   const top = 22 + tall, at = x - tall * sin(lean * PI / 180)
   box('shoot', x, 22.5 + tall / 2, z, 1, tall + 1, 1, {roll: lean, pivot: [x, 22, z]})
   box('leaf', at + 1.5, top - .7, z + .2, 3, 1, 2, {roll: 28})
   box('leaf', at - 1.3, top - 1.5, z - .2, 3, 1, 2, {roll: -32})
  }

  bone('neck', 0, 14.5, -5.5)
  box('tabby', 0, 16.3, -7.5, 4, 5, 7, {pitch: 42})
  box('bib', 0, 15, -8.2, 5, 5, 3, {pitch: -20})
  bone('head', 0, 18, -9.4, 'neck')
  box('face', 0, 20.3, -11, 9, 8, 6)
  box('cheek', 0, 17.3, -11.7, 10, 3, 4)
  box('muzzle', 0, 17.6, -14.4, 4, 2, 2)
  box('nose', 0, 18.5, -15.2, 2, 1, 1)
  for (const s of sides) box('eye', s * 2.5, 20.2, -13.8, 3, 3, 1)
  // The ribbon that ties the hat runs down behind the cheeks to a bow with a gold bell under the chin.
  for (const s of sides) box('ribbon', s * 4.85, 19.8, -8.8, 1, 8, 1)
  bone('lids', 0, 20.2, -13.8, 'head')
  for (const s of sides) box('lid', s * 2.5, 20.2, -12.5, 3, 3, 1)
  bone('jaw', 0, 16.8, -12.8, 'head')
  box('chin', 0, 16.1, -13.9, 3, 1, 2)
  // The tongue hides inside the muzzle until she licks.
  bone('tongue', 0, 17, -13.4, 'jaw')
  box('tongue', 0, 17.4, -14.1, 2, 1, 2)
  bone('bow', 0, 15.6, -10.8, 'head')
  box('ribbon', 0, 15.3, -10.8, 9, 1, 2)
  for (const s of sides) box('ribbon', s * 2.1, 14.8, -12.1, 3, 2, 1, {roll: 16 * s})
  box('bell', 0, 14.1, -12.3, 2, 2, 2)
  for (const s of sides) {
   bone('ear_' + side(s), s * 3.1, 25.4, -10.6, 'head')
   box('ear', s * 3.3, 26.2, -10.6, 4, 4, 2, {roll: -s * 8})
   box('ear', s * 3.9, 29.7, -10.6, 2, 3, 1, {roll: -s * 8})
  }
  // Conical hat: three octagonal steps of crossing bands and a cap. The diagonal pair lies a quarter unit lower,
  // so the bands never share a plane.
  bone('hat', ...crown, 'head')
  box('lining', 0, 23.5, -10.6, 10, 1, 10)
  for (const [i, [across, w]] of [[17, 7], [12, 5], [7, 3]].entries()) for (const yaw of [0, 45, 90, 135]) {
   box(i ? 'straw' : 'brim', 0, 24.5 + 1.75 * i - (yaw % 90 ? .25 : 0), -10.6, w, 2, across, {yaw})
  }
  box('cap', 0, 29.3, -10.6, 3, 1, 3)
  box('button', 0, 30.1, -10.6, 2, 1, 2)

  for (const s of sides) {
   // The legs stand beside the body and overlap it by one unit. The elbow folds backward.
   const right = side(s)
   bone('leg_front_' + right, s * 3.2, 13.2, -3.8)
   box('limb', s * 3.3, 11.3, -3.5, 3, 7, 4)
   bone('shin_front_' + right, s * 3.2, 8.4, -2.2, 'leg_front_' + right)
   box('sock', s * 3.2, 5.3, -2.7, 2, 8, 3)
   bone('paw_front_' + right, s * 3.2, 1.6, -3.2, 'shin_front_' + right)
   box('paw', s * 3.2, 1, -4, 3, 2, 4)
   // Hind leg: thigh, a shank that slides past the inside of the thigh, the long foot below the hock, and the toes.
   bone('leg_rear_' + right, s * 3, 13, 6.6)
   box('limb', s * 3.4, 11.4, 6.1, 3, 8, 6, {pitch: 14})
   bone('shin_rear_' + right, s * 3.1, 8.2, 4.7, 'leg_rear_' + right)
   box('limb', s * 3.15, 7.1, 7.2, 2, 3, 7, {pitch: 26})
   bone('paw_rear_' + right, s * 3.1, 5.7, 9.8, 'shin_rear_' + right)
   box('sock', s * 2.9, 3.9, 9.4, 2, 6, 2, {pitch: 12})
   bone('foot_rear_' + right, s * 3.1, 1.4, 8.8, 'paw_rear_' + right)
   box('paw', s * 3.1, 1, 8, 3, 2, 4)
  }

  // Long tail: out of the rump, up and hooked at the tip. Every other segment sits a quarter unit aside.
  let y = 15, z = 9
  for (const [i, pitch] of [-20, -58, -88, -48].entries()) {
   const a = pitch * PI / 180, d = 4.6
   bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
   box(i === 3 ? 'tailtip' : 'tail', i % 2 * .26, y - sin(a) * d / 2, z + cos(a) * d / 2, 2, 2, 6, {pitch})
   y -= sin(a) * d
   z += cos(a) * d
  }
 },
 coats: {
  // Ginger tabby: a dark line along the spine, bars that run down the ribs, a cream belly with an uneven border.
  tabby(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return pelt('dough', 4, f)
   if (side === 4) return center(f) < 1 && W > 3 || y % 3 === 1 ? stripe : pelt('orange', 2, f)
   if (H > 5 && y >= H - 1 - jag(x, 1, side)) return pelt('dough', 4, f, {edges: false})
   if (side !== 1 && fore(f) % 3 === 1 && y < H - 2 - jag(fore(f), 1, 3)) return stripe
   return pelt('orange', 2, f)
  },
  // Bars wrap the legs from behind and fade out toward the front.
  limb(f) {
   const {y, W, H, side} = f
   if (side === 5) return pelt('orange', 1, f)
   if (y > 0 && y < H - 1 && y % 3 === 1 && (side === 3 || (side === 0 || side === 2) && fore(f) >= W - 3 - jag(y, 1, 2))) return stripe
   return pelt('orange', 2, f)
  },
  bib: f => pelt('dough', 4, f, {strokes: .2}),
  sock(f) {
   if (f.side < 4 && f.y < 2 + jag(f.x, 1, f.side)) return f.y === 1 ? stripe : ramps.orange[2]
   return pelt('dough', 4, f)
  },
  paw(f) {
   if (f.side === 1 && f.y === f.H - 1 && f.x === 1) return ramps.dough[1]
   // Two toe beans and the pad behind them.
   const bean = f.side === 5 && ['#.#', '...', '###', '.#.'][f.y]?.[f.x] === '#'
   return bean ? ramps.pink[f.y ? 2 : 3] : pelt('dough', f.side === 5 ? 3 : 5, f, {strokes: .1})
  },
  // Face: the M over the eyes, a cream lower face, two bars that run back from the eye.
  face(f) {
   const {x, y, H, side} = f
   if (side === 1) {
    if (['..#...#..', '.#.#.#.#.', '.#..#..#.'][y]?.[x] === '#') return stripe
    if (y >= H - 3) return pelt('dough', 4, f, {edges: false})
   }
   if ((side === 0 || side === 2) && (y === 3 || y === 5) && fore(f) > 0 && fore(f) < 5) return stripe
   if (side === 3 && y % 3 === 2 && center(f) < 3) return stripe
   return pelt('orange', side === 3 ? 1 : 2, f)
  },
  cheek(f) {
   const {x, y, W, side} = f
   if (side === 4) return pelt('orange', 2, f)
   if (side === 0 || side === 2) return y === 0 ? ramps.orange[1] : pelt('dough', y > 1 ? 3 : 4, f, {edges: false})
   if (side === 5) return ramps.dough[2 + (x + y) % 2]
   return y === 2 && (x === 0 || x === W - 1) ? ramps.dough[2] : pelt('dough', side === 3 ? 3 : 4, f, {edges: false})
  },
  muzzle: f => f.side === 1 && f.y === 1 && center(f) < 1 ? ramps.dough[1] : pelt('dough', 5, f, {edges: false, strokes: .1}),
  chin: f => ramps.dough[f.x % 2 ? 4 : 3],
  nose: f => ramps.pink[f.side === 4 ? 3 : f.side === 1 ? 2 : 1],
  // A slit pupil in amber that is darkest under the brow, and one light texel.
  eye(f) {
   if (f.side !== 1) return amber[0]
   if (f.x === 1) return ramps.ink[0]
   return amber[f.y === 0 ? f.x ? 1 : 3 : 2]
  },
  tongue: f => ramps.pink[f.y || f.side < 4 ? 2 : 3],
  lid: f => f.side === 1 && f.y === f.H - 1 ? stripe : ramps.orange[2],
  ear: f => f.side === 1 && f.y > 0 && center(f) < 1 ? ramps.pink[f.y > 1 ? 2 : 3] : pelt('orange', f.side === 3 ? 1 : 2, f),
  tail(f) {
   const along = f.side === 0 || f.side === 2 ? fore(f) : f.side > 3 ? f.H - 1 - f.y : 1
   return along % 3 === 1 ? stripe : pelt('orange', 2, f, {edges: false})
  },
  tailtip(f) {
   const along = f.side === 0 || f.side === 2 ? fore(f) : f.side > 3 ? f.H - 1 - f.y : 9
   if (along < 2) return along ? stripe : ramps.orange[2]
   return pelt('dough', 4, f, {strokes: .2, edges: false})
  },
  // Split bamboo in fine radial strips: every step is lit along its edge and falls into shade below the next one.
  straw(f) {
   const {x, y, H, side} = f, ring = min(y, H - 1 - y)
   if (side < 4) return ramps.bamboo[(y ? 3 : 5) - x % 2]
   return ramps.bamboo[ring === 0 ? 6 : ring === 1 ? 5 - x % 2 : 4 - x % 2]
  },
  // Its lowest step ends in a dark hoop with pale lashings under a lit edge.
  brim(f) {
   const {x, y, H, side} = f, ring = min(y, H - 1 - y)
   if (side === 5) return ring ? ramps.bamboo[3 - (x + y) % 2] : ramps.wood[2]
   if (side < 4) return y && x % 3 !== 0 ? ramps.wood[3 - x % 2] : ramps.bamboo[y ? 4 : 5 - x % 2]
   return ramps.bamboo[ring === 0 ? 6 : ring === 1 ? 5 - x % 2 : 4 - x % 2]
  },
  lining: f => grain('scarlet', f.side === 5 ? 1 : 2, f, .2),
  cap: f => ramps.gold[f.side === 4 ? 4 : 2 + f.x % 2],
  button: f => ramps.scarlet[f.side === 4 ? 4 : 3],
  ribbon: f => grain('scarlet', f.side === 5 ? 2 : 3, f, .2),
  bell: f => f.side === 5 ? ramps.gold[1] : ramps.gold[f.side === 4 ? 5 : f.y ? 2 : 4],
  strap: f => f.side === 5 ? ramps.jade[1 + f.x % 2] : grain('jade', f.side === 4 ? 4 : 3, f, .2),
  brooch: f => rim(f) ? ramps.scarlet[4] : ramps.gold[f.side === 1 && f.y === 0 ? 5 : f.side === 5 || f.y === f.H - 1 ? 2 : 3],
  cloth: f => f.side < 4 ? ramps.gold[f.x % 2 ? 3 : 2] : rim(f) ? grain('jade', 3, f, .24) : ramps.gold[3],
  flap: f => f.y === f.H - 1 && f.side < 4 ? ramps.gold[f.x % 2 ? 3 : 2] : f.side === 4 ? ramps.jade[4] : grain('jade', 3, f, .24),
  weave(f) {
   const {x, y, H} = f
   if (y === H - 1 || y === 3) return ramps.wood[2 + x % 2]
   return ramps.bamboo[(x + y) % 2 ? 3 : 2]
  },
  rim: f => ramps.bamboo[f.side === 4 ? 5 : f.x % 2 ? 4 : 5],
  tag: f => f.side === 3 || f.side === 1 ? rim(f) ? ramps.gold[4] : ramps.scarlet[4] : ramps.gold[3],
  leaves: f => ramps.stalk[2 + floor(3.6 * hash(f.x, f.y, f.side + f.W))],
  shoot: f => f.side > 3 || f.y < 2 ? ramps.turtle[f.y || f.side === 5 ? 4 : 5] : ramps.stalk[3],
  leaf: f => ramps.stalk[f.side === 4 ? f.y ? 4 : 5 : f.x % 2 ? 3 : 2]
 },
 motion: {
  clips: [
   {key: 'idle', length: 5, loop: true}, {key: 'walk', length: .9, loop: true, pace: true},
   {key: 'groom', length: 7, gesture: true}, hit(.5), death(2.6)
  ],
  dangles: {
   tail_1: {hz: 1.8, fade: .3, limit: 26, death: {hz: 2.6, fade: .7}}, tail_2: {hz: 2, fade: .28, limit: 30, death: {hz: 2.8, fade: .7}},
   tail_3: {hz: 2.2, fade: .26, limit: 34, death: {hz: 3, fade: .7}},
   ear_right: {hz: 5, fade: .35, limit: 14}, ear_left: {hz: 5, fade: .35, limit: 14},
   basket: {hz: 2.6, fade: .3, limit: 4},
   sprig_0: {hz: 3.2, fade: .2, limit: 20, gain: 1.5}, sprig_1: {hz: 2.8, fade: .2, limit: 20, gain: 1.5},
   bow: {hz: 2.4, fade: .25, limit: 10, groom: {limit: 5}}
  },
  idle(p, u, t) {
   // She listens to one side, looks back at her basket and shifts her weight.
   const shift = wave(u), look = hold(u, .1, .16, .36, .44), back = hold(u, .52, .6, .78, .88)
   p.move('heart', .5 * shift, -.3 * breath(2 * u) - .2)
   p.turn('heart', .5 * drift(u, .3), 1 * shift, .8 * shift)
   p.turn('neck', 1.5 * drift(u, .1, 2) - 3 * back, 8 * look - 12 * back)
   p.turn('head', 2 * look, 14 * look - 22 * back, 5 * look - 4 * back)
   p.turn('tail_0', 3 * drift(u, .2), 12 * wave(u))
   p.turn('tail_1', 0, 10 * drift(u, .15))
   p.turn('hat', brim)
   p.turn('ear_left', 0, 0, 14 * bounce(u, .3, .025))
   p.turn('ear_right', 0, 0, -14 * bounce(u, .48, .025))
   p.blink(t, .4, 2.4, 4.4)
   stand(p)
  },
  walk(p, u) {
   // Prowl: the head stays low and level while the shoulder blade over each standing leg rises.
   p.move('heart', .4 * wave(u, .1), -1 - .3 * wave(u, .1, 2))
   p.turn('heart', .8 * wave(u, .3, 2), 2.5 * wave(u, .05), 2 * wave(u, .1))
   for (const s of sides) p.move('blade_' + side(s), 0, .4 + 1.1 * cos(2 * PI * (u - (s > 0 ? .57 : .07))))
   p.turn('neck', -20, -2.5 * wave(u, .05))
   p.level('head', -4 + 1 * wave(u, .2, 2))
   p.turn('hat', brim)
   p.turn('tail_0', -14, 14 * wave(u, .1))
   p.turn('tail_1', 0, 16 * wave(u, .3))
   // The front paws step closer to the middle, so the hind legs pass outside of them.
   for (const [end, narrow] of [['front', 1.6], ['rear', 0]]) {
    gait(p, u, {legs: four.filter(leg => leg.includes(end)), order: lateral, travel: 7.4, rise: end === 'front' ? 1.7 : 2.2, duty: .64, narrow})
   }
  },
  groom(p, u, t) {
   // Down on her haunches, two rounds of licking, two strokes over ear and brim. The second one tips the hat
   // over her eyes, she freezes, pushes it back up and stands.
   const sit = hold(t, .1, .85, 5.9, 6.7), paw = hold(t, .95, 1.3, 5.2, 5.6)
   const lick = (hold(t, 1.4, 1.5, 1.95, 2.05) + hold(t, 2.2, 2.3, 2.75, 2.85)) * wave(t, .25, 3.4)
   const licking = hold(t, 1.3, 1.45, 2.8, 2.95), bend = hold(t, 2.9, 3.2, 4.05, 4.25)
   const slip = hold(t, 3.8, 4, 4.88, 5.08), lift = bounce(t, 5.14, .14), nudge = bounce(t, 3.14, .12)
   p.move('heart', .7 * paw, -3.3 * sit - .5 * bounce(t, .95, .2), .8 * sit)
   p.turn('heart', 45 * sit, 0, -2 * paw)
   p.turn('neck', -25 * sit - 5 * bend - 5 * licking + 3 * lick)
   p.level('head', -3 * licking + 5 * lick - 8 * bend + 5 * slip + 4 * lift, 12 * licking + 18 * bend, 14 * bend - 5 * slip * (1 - bend))
   // The bow slides forward out of the ruff while she tucks her chin.
   p.move('bow', 0, 0, -.7 * bend)
   p.turn('jaw', -9 * licking)
   p.move('tongue', 0, -.4 * licking, -1.7 * licking * (.6 + .4 * lick))
   p.turn('hat', brim - 25 * slip + 4 * lift, 0, 9 * slip - 4 * nudge)
   p.turn('basket', -16 * sit)
   const lay = hold(t, 0, .75, 6, 6.8)
   const flick = 24 * (bounce(t, 2.12, .2) + bounce(t, 4.4, .2))
   for (const [i, pitch, yaw] of [[0, 40, 30], [1, 68, 70], [2, 90, 112 - .5 * flick], [3, 50, 140 - flick]]) toward(p, 'tail_' + i, lay, pitch, yaw)
   p.blink(t, 4.3, 4.55)
   p.shut(max(licking, hold(t, 3.05, 3.15, 3.95, 4.05)))
   for (const s of sides) {
    const name = '_rear_' + side(s), step = bounce(t, s > 0 ? .4 : .55, .2) + bounce(t, s > 0 ? 6.4 : 6.25, .2)
    p.turn('foot' + name, -78 * sit)
    p.foot('leg' + name, {x: 2.1 * s * sit, y: .8 * step, z: -4.6 * sit, pitch: 78 * sit})
   }
   p.foot('leg_front_left', {x: -1.6 * sit, y: .8 * (bounce(t, .3, .16) + bounce(t, 6.5, .16)), z: 2.2 * sit})
   const planted = [wrist[0] + 1.6 * sit, wrist[1] + .8 * (bounce(t, .45, .16) + bounce(t, 6.35, .16)), wrist[2] + 2.2 * sit]
   const face = spot => p.world('head', spot), push = p.world('hat', edge)
   const spot = glide(t, [[.95, planted], [1.12, ahead], [1.38, muzzle], [2.8, muzzle], [2.95, beside], [3.14, face(temple)], [3.32, face(brow)], [3.48, face(mouth)],
    [3.6, beside], [3.74, face(temple)], [3.9, face(brow)], [4.05, face(mouth)], [4.3, wait], [4.55, wait], [4.72, beside], [4.9, push], [5.2, push], [5.36, beside], [5.52, wait], [5.7, planted]])
   // Pitch and yaw of the paw: upright under the tongue, its sole along the cheek, then the toes across the eyes.
   const tip = glide(t, [[1, [0, 0]], [1.38, [98, 0]], [2.85, [98, 0]], [3.14, [92, -75]], [3.32, [40, -80]], [3.48, [5, -75]],
    [3.74, [92, -75]], [3.9, [40, -80]], [4.05, [5, -75]], [4.3, [-15, 0]], [4.55, [-15, 0]], [4.9, [75, -40]], [5.2, [75, -40]], [5.42, [0, 0]]])
   p.reach('leg_front_right', 'shin_front_right', wrist, spot, {bend: -1})
   p.level('paw_front_right', ...tip)
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.6, drop: 1.4})
   for (const s of sides) p.turn('ear_' + side(s), 14 * k)
   p.turn('tail_0', 20 * k)
   p.turn('hat', brim - 6 * k, 0, 3 * k)
  },
  death(p, u) {
   const {rest} = collapse(p, u, {height: 12, roll: 84})
   for (const name of tail) p.turn(name, 10 * rest, 0, 4 * rest)
   p.turn('head', 9 * rest)
   p.turn('jaw', -10 * smooth((u - .46) / .1) + 4 * rest)
   // She lays her ears flat, the hat slips over them as she falls and comes to lie on its brim beside her head.
   for (const s of sides) p.turn('ear_' + side(s), 88 * hold(u, .17, .26, .42, .56) + 24 * rest)
   p.land(1, /^(?!hat|tail|ear|bow|sprig|basket)/)
   const up = 9 * smooth((u - .26) / .12), off = smooth((u - .35) / .15), [x, , z] = p.world('head', crown)
   const place = [x + 12, .5, z - 1]
   p.turn('hat', brim)
   toward(p, 'hat', off, 8 * bounce(u, .57, .07), 40 * off, 0)
   const seat = p.local('head', mix(p.world('head', plus(crown, [0, up, 0])), place, off))
   p.move('hat', ...seat.map((v, i) => v - crown[i]))
  }
 }
}
