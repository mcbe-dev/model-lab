import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, stops, hold, wobble, drop, hit, death, strideLength} from '../curves.mjs'
import {plant, pace, hang} from '../limbs.mjs'

export const id = 'pagoda_strider'

const {atan2, hypot, round, abs, max, min, PI, SQRT1_2} = Math
const degrees = v => v * 180 / PI
// The roof corners in the order they ring, around the lantern from its front right.
const corners = [['front_right', -1, -1], ['front_left', 1, -1], ['back_left', 1, 1], ['back_right', -1, 1]]
const lamps = corners.map(([name]) => 'lamp_' + name), bells = corners.map(([name]) => 'bell_' + name)
// How far a foot lands ahead of its hip.
const reach = 6.5
const legs = sides.map(s => ['leg_', 'shin_', 'foot_'].map(part => part + side(s)))

export function paints({ramps, stone, gilt, edgeOf, clamp, cluster}) {
 const {marble, cobalt, gold, glow} = ramps
 const middle = ({x, y, W, H}) => [x + .5 - W / 2, y + .5 - H / 2]
 // Tiles are two texels wide with a groove between them, and start with a whole tile at both ends.
 const lane = (at, span) => (at + (span % 3 ? 0 : 1)) % 3
 return {
  // Barrel tiles that run from the middle of a roof slab down to every edge, over a porcelain eave.
  strider_tile(f) {
   const {x, y, W, H, side} = f, [a, b] = middle(f)
   if (side === 5) return edgeOf(f) < 2 ? marble[(x + y) % 3 ? 3 : 4] : cobalt[0]
   if (side < 4) return y ? stone({...f, y: 1, H: 9}, 1) : cobalt[lane(x, W) === 2 ? 1 : 4]
   const groove = (abs(a) > abs(b) ? lane(y, H) : lane(x, W)) === 2
   if (edgeOf(f) === 0) return cobalt[groove ? 2 : 5]
   return cobalt[groove ? 2 : 3]
  },
  // Gilt bracket ends in a cobalt beam, under the eaves.
  strider_beam: ({x, y, side}) => side > 3 ? cobalt[(x + y) % 2] : x % 3 ? cobalt[1 + x % 2] : gold[4],
  // A round moon in a gilt frame: the lit face of the cabin.
  strider_moon(f) {
   const {x, y, W, H, side} = f, [a, b] = middle(f)
   if (side !== 1) return gilt(f, 2)
   if (edgeOf(f) === 0) return (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? gold[5] : gilt(f, 3)
   const far = hypot(a, b) / (min(W, H) / 2 - 1)
   if (far > 1.12) return cobalt[(x + y) % 2]
   return glow[clamp(5.6 - far * 4.4 + (cluster(x, y, W, H, 4) > .8 ? .6 : 0), 5)]
  },
  // Lamp glass between two gilt rims.
  strider_lamp(f) {
   const {x, y, H, side} = f
   if (side > 3) return gilt(f, side === 4 ? 4 : 2)
   if (y === 0 || y === H - 1) return gold[y ? 2 : 4]
   return glow[clamp(1 + 3.4 * y / (H - 1) + (x === 1 ? 1 : 0), 5)]
  },
  // A sail with an enamel root, porcelain stripes and a gilt tip. `out` says which end of the longer side is the tip.
  strider_sail(f, out) {
   const {x, y, W, H, side} = f, [at, span] = W >= H ? [x, W] : [y, H], from = out === '1' ? at : span - 1 - at
   if (from === span - 1) return gilt(f, 4)
   if (from < 2) return cobalt[side === 5 ? 1 : 3]
   return (from - 2) % 4 < 2 ? stone(f, side === 5 ? 0 : 1) : cobalt[side === 5 ? 1 : 2]
  },
  // The end of a round bearing: a bright boss in gilt.
  strider_bearing(f) {
   if (f.side !== 0 && f.side !== 2) return gilt(f, 3)
   return hypot(...middle(f)) < f.W / 4 ? gold[5] : gilt(f, edgeOf(f) ? 1 : 2)
  },
  // A bell: a gilt body with a bright lip and a dark mouth.
  strider_bell: f => f.side === 5 ? edgeOf(f) ? cobalt[0] : gilt(f, 3) : gilt(f, f.side < 4 && f.y ? 4 : 2),
  // An enamel cylinder between two gilt bands, with a lit edge down its left.
  strider_sleeve(f) {
   const {x, y, W, H, side} = f
   if (side > 3 || y === 0 || y === H - 1) return gilt(f, y ? 2 : 3)
   return cobalt[clamp(3.4 - x + (y === 1 ? 1 : 0), 5)]
  },
  // A slim porcelain tube with a cobalt ring near each end.
  strider_shin(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return stone(f)
   if (y === 1 || y === H - 2) return cobalt[x ? 2 : 3]
   return marble[x === W - 1 ? 5 : 7]
  },
  // A knee drum: a bright enamel barrel with a gilt pin through it.
  strider_knee(f) {
   const {x, y, H, side} = f
   if (side === 0 || side === 2) return edgeOf(f) ? gold[4] : cobalt[2]
   return x === 1 && side < 4 ? gold[y ? 3 : 4] : cobalt[clamp(4 - y * 3 / H, 5)]
  },
  // A porcelain shoe with a cobalt line drawn around its instep.
  strider_shoe(f) {
   if (f.side < 4) return stone(f, 1)
   return edgeOf(f) === 1 ? cobalt[3] : stone(f, 1)
  },
  // A porcelain post with a gilt foot and capital.
  strider_post: f => f.side < 4 && (f.y === 0 || f.y === f.H - 1) ? gilt(f, 3) : stone(f, 1)
 }
}

// Two boxes crossed at 45 degrees make an eight-sided drum, on an axle along X or standing.
function drum(box, paint, x, y, z, w, size) {
 box(paint, x, y, z, w, size, size)
 box(paint, x, y, z, w, size, size, {pitch: 45})
}
function disc(box, paint, x, y, z, size, h) {
 box(paint, x, y, z, size, h, size)
 box(paint, x, y, z, size, h, size, {yaw: 45})
}
// A bar over a roof corner, from [radius, height] to [radius, height] along the diagonal.
function ridge(box, paint, sx, sz, [r0, y0], [r1, y1], w, h) {
 const r = (r0 + r1) / 2 * SQRT1_2
 box(paint, sx * r, (y0 + y1) / 2, sz * r, w, h, round(hypot(r1 - r0, y1 - y0)), {yaw: degrees(atan2(-sx, -sz)), pitch: degrees(atan2(y1 - y0, r1 - r0))})
}

export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'A pagoda lantern that walks the court on two porcelain legs. The pinwheel on its roof spins faster the closer it gets to the moon pool.',
  role: 'Creature', health: 30, collision: {width: 1, height: 2.9}, yaw: .6, pitch: .2
 })
 bone('heart', 0, 22, 0, null)
 // Hip beam and the balcony deck.
 box('collar', 0, 20.5, 0, 5, 4, 5)
 box('ivory', 0, 23, 0, 10, 1, 10)
 box('fret', 0, 25, 0, 12, 3, 12)
 box('ivory', 0, 27, 0, 14, 1, 14)
 // Cabin: a lit moon in front, lattice windows on the other sides, porcelain posts.
 box('marble', 0, 31.5, 0, 9, 8, 9)
 box('strider_moon', 0, 31.5, -5, 8, 8, 2)
 box('lattice', 0, 31.5, 5, 8, 8, 1)
 for (const s of sides) box('lattice', s * 5, 31.5, 0, 1, 8, 8)
 for (const [, sx, sz] of corners) box('strider_post', sx * 5, 31, sz * 5, 2, 7, 2)
 box('strider_beam', 0, 35, 0, 13, 1, 13)
 // Lower roof, lit upper storey and its rail, upper roof, finial.
 box('strider_tile', 0, 36.5, 0, 17, 2, 17)
 box('strider_tile', 0, 38, 0, 14, 1, 14)
 box('brass', 0, 39, 0, 10, 1, 10)
 box('louver', 0, 41, 0, 7, 5, 7)
 for (const s of sides) {
  box('ivory', s * 4.5, 40.5, 0, 1, 1, 8)
  box('ivory', 0, 40.5, s * 4.5, 8, 1, 1)
 }
 box('strider_tile', 0, 44, 0, 11, 2, 11)
 box('strider_tile', 0, 45.5, 0, 8, 1, 8)
 box('brass', 0, 46.5, 0, 4, 1, 4)
 for (const [, sx, sz] of corners) {
  const step = (paint, r, y, size, h) => box(paint, sx * r, y, sz * r, size, h, size)
  step('strider_tile', 7, 37.2, 5, 2)
  step('strider_tile', 9.5, 38.3, 3, 2)
  step('brass', 10.4, 40, 1, 2)
  ridge(box, 'brass', sx, sz, [6, 39.4], [12, 38.4], 1, 1)
  step('strider_tile', 4.9, 44.7, 3, 2)
  step('strider_tile', 6.8, 45.8, 2, 2)
  step('ivory', 4.5, 40.5, 1, 3)
 }
 corners.forEach(([, sx, sz], i) => {
  bone(lamps[i], sx * 9.8, 37.4, sz * 9.8)
  box('brass', sx * 9.8, 36.4, sz * 9.8, 1, 2, 1)
  box('glaze', sx * 9.8, 35, sz * 9.8, 4, 1, 4)
  box('strider_lamp', sx * 9.8, 32.5, sz * 9.8, 3, 4, 3)
  box('brass', sx * 9.8, 30, sz * 9.8, 1, 1, 1)
  bone(bells[i], sx * 7, 44.8, sz * 7)
  box('brass', sx * 7, 43.8, sz * 7, 2, 2, 2)
  box('strider_bell', sx * 7, 41.8, sz * 7, 3, 2, 3)
  box('glaze', sx * 7, 40.3, sz * 7, 1, 1, 1)
 })
 bone('vane', 0, 50, 0)
 box('brass', 0, 48, 0, 2, 2, 2)
 disc(box, 'brass', 0, 50, 0, 4, 3)
 box('pearl', 0, 52.5, 0, 3, 2, 3)
 for (const s of sides) {
  box('strider_sail:' + s, s * 7, 50, s, 9, 1, 5, {pitch: s * 32})
  box('strider_sail:' + -s, -s, 50, s * 7, 5, 1, 9, {roll: s * 32})
 }
 for (const s of sides) {
  const x = s * 4.5
  bone('leg_' + side(s), x, 20.5, 0)
  drum(box, 'strider_bearing', x, 20.5, 0, 4, 4)
  box('brass', x + s * 2.5, 20.5, 0, 1, 2, 2)
  box('strider_sleeve', x, 16, 0, 4, 5, 4)
  box('brass', x, 13, 0, 2, 2, 2)
  bone('shin_' + side(s), x, 12.5, 0, 'leg_' + side(s))
  drum(box, 'strider_knee', x, 12.5, 0, 3, 3)
  box('brass', x, 12.5, 0, 5, 2, 2)
  box('strider_shin', x, 7.5, 0, 2, 7, 2)
  box('brass', x, 8.5, 1.5, 1, 6, 1)
  bone('foot_' + side(s), x, 4, 0, 'shin_' + side(s))
  box('brass', x, 4, 0, 4, 2, 2)
  box('glaze', x, 2.5, 0, 3, 1, 3)
  box('strider_shoe', x, 1.5, 0, 5, 1, 7)
  box('ivory', x, 1.25, 0, 7, 1, 5)
  box('brass', x, .5, 0, 6, 1, 8)
 }
}

// Blend a solved joint toward a loose angle.
function slacken(p, name, amount, pitch, roll) {
 const {pose} = p, now = pose[name].rotation
 pose[name].rotation = [-pitch, 0, -roll].map((v, i) => now[i] + (v - now[i]) * amount)
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true, travel: true, stride: strideLength(reach)},
  {key: 'chime', length: 3, gesture: true}, hit(), death(2.4)
 ],
 stand(p) {
  for (const bones of legs) plant(p, bones)
 },
 // The lamps and bells hang by their own weight. `sway` and `ring` give an extra [pitch, roll]
 // for the one at each corner, on top of the slow drift, and the eaves stop a wide swing.
 loose(p, u, sway, ring) {
  const settle = (names, limit, drift, extra) => names.forEach((name, i) => {
   const [a, b] = drift(i), [c, d] = extra?.(i) ?? [0, 0]
   hang(p, name, a + c, b + d)
   p.pose[name].rotation = p.pose[name].rotation.map(v => max(-limit, min(limit, v)))
  })
  settle(lamps, 34, i => [3 * wave(u, .1 + i * .23), 4 * wave(u, .2 + i * .09)], sway)
  settle(bells, 44, i => [0, 3 * wave(u, .35 + i * .21)], ring)
 },
 // The weight drifts from one foot to the other while the lantern stays level.
 idle(p, u) {
  p.move('heart', .9 * wave(u), -.9 - .35 * breath(2 * u), .3 * wave(2 * u))
  p.turn('vane', 0, 30 + 360 * u)
  motion.stand(p)
  motion.loose(p, u)
 },
 // Each step carries the body over the standing foot. The lantern itself never tips.
 walk(p, u) {
  p.move('heart', -1.5 * wave(u, .05), -1.9 + .3 * wave(u, .15, 2))
  p.turn('heart', 0, 3 * wave(u, .8))
  p.turn('vane', 0, 30 + 720 * u)
  pace(p, u, legs.map((bones, i) => ({bones, delay: i / 2})), {reach, raise: 3})
  motion.loose(p, u, i => [-4 + 4 * wave(u, .1 + i * .07, 2), 6 * wave(u, .2 + i * .06)], i => [3 * wave(u, .2 + i * .1, 2), 4 * wave(u, .3 + i * .08)])
 },
 // It bows from the hips over planted feet, the bells ring one after another around the
 // roof with the lamp below each one following, and the pinwheel spins up meanwhile.
 chime(p, u) {
  const bow = stops(u, [[0, 0], [.09, -.15], [.32, .94], [.68, 1], [.86, -.1], [1, 0]]), down = max(0, bow)
  p.move('heart', 0, -.9 - 2.1 * down + .4 * hold(u, 0, .09, .09, .22), 1.8 * bow)
  p.turn('heart', -19 * bow)
  p.turn('vane', 0, 30 + 1440 * ramp(u, .05, 1))
  motion.stand(p)
  const calm = 1 - ramp(u, .86, 1)
  // Swings run along the eave, so a bell never strikes the rail behind it.
  const along = (i, angle) => [-angle * corners[i][1], -angle * corners[i][2]]
  motion.loose(p, 0, i => {
   const [pitch, roll] = along(i, 13 * calm * wobble(u, .32 + i * .1, 5, 6))
   return [pitch + 8 * wobble(u, .1, 4, 7) - 9 * calm * wobble(u, .7, 5, 8), roll]
  }, i => along(i, 62 * calm * wobble(u, .29 + i * .1, 7, 7)))
 },
 // A blow from the front right: it rocks back over dipping knees and braces with the left foot.
 hit(p, u) {
  const jolt = stops(u, [[0, 0], [.25, 1], [.62, -.22], [1, 0]]), dip = stops(u, [[0, 0], [.37, 1], [1, 0]])
  const step = stops(u, [[0, 0], [.3, 1], [.55, 1], [1, 0]]), raise = max(hold(u, 0, .15, .15, .3), hold(u, .55, .78, .78, 1))
  p.move('heart', 1.4 * jolt, -.9 - 2 * dip, 1.9 * jolt)
  p.turn('heart', 11 * jolt, 0, -9 * jolt)
  p.turn('vane', 0, 30 - 36 * jolt)
  plant(p, legs[0])
  plant(p, legs[1], {x: step, z: 3 * step, y: 1.4 * raise})
  motion.loose(p, 0, i => [-24 * jolt * (1 - i * .12), 14 * jolt * (1 - i * .1)], i => [-30 * jolt * (1 - i * .15), 20 * jolt])
 },
 // The left knee gives way, the lantern sinks onto it, topples over and rocks to rest on its
 // side lamps with the legs trailing, while the pinwheel runs down.
 death(p, u) {
  const give = stops(u, [[0, 0], [.09, .34], [.15, .26], [.33, 1]]), tip = drop(u, .27, .54), limp = ramp(u, .36, .56)
  const rock = wobble(u, .54, 5, 12)
  p.move('heart', 2 * give - 2 * tip, -.9 - 5.5 * give, .8 * give)
  p.turn('heart', -4 * give * (1 - tip), 0, -9 * give - 68 * tip + 8 * rock)
  p.turn('vane', 0, 30 + 330 * (1 - (1 - min(1, u / .84)) ** 2))
  motion.stand(p)
  for (const [name, pitch, roll] of [
   ['leg_left', 24, -13], ['shin_left', -74, 0], ['foot_left', 30, 0], ['leg_right', 36, 20], ['shin_right', -22, 0], ['foot_right', -18, 0]
  ]) slacken(p, name, limp, pitch, roll)
  motion.loose(p, 0, i => [10 * rock, 0])
  // The lamps underneath are pressed flat against the floor.
  for (const name of ['lamp_front_left', 'lamp_back_left']) slacken(p, name, ramp(u, .44, .54), 0, -13)
  p.land()
 }
}
