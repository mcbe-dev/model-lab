import {sides} from '../kit.mjs'
import {wave, smooth, unit, hold, bounce, hit} from '../beats.mjs'
import {ring, stride} from '../limbs.mjs'
import {steam} from './parts.mjs'
import {drop, shutdown} from './moves.mjs'
import {ramps, shade, grain, rim, clamp, cluster} from '../pigments.mjs'

const {sin, cos, asin, atan, hypot, PI, max, min} = Math
const degrees = angle => angle * 180 / PI, radians = angle => angle * PI / 180

// The spring is one helix in five half turns, each a bone of its own. A half turn climbs from one end of the coil's
// diameter to the other, so its tilt follows from the height of the spring and the ends of two neighbors always meet.
const turns = 5, span = 6.5, seat = 4, rest = 10, top = seat + rest
const climb = height => degrees(asin(min(1, height / turns / (2 * span))))
const share = i => (i + .5) / turns, slant = i => i % 2 ? 1 : -1

// Tops of round parts: only the short ends of a crossed slab lie on the outside of the octagon.
const brim = ({y, H}) => min(y, H - 1 - y)
const reach = ({x, y, W, H}) => hypot(x + .5 - W / 2, y + .5 - H / 2)

// Runs through the given [time, value] points, with a rest at every turning point so that it never swings past one.
function through(u, ...keys) {
 const next = keys.findIndex(([at]) => at > u)
 if (next < 1) return keys.at(next)[1]
 const rate = i => (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0])
 const slope = i => !i || i === keys.length - 1 || rate(i - 1) * rate(i) <= 0 ? 0 : 2 / (1 / rate(i - 1) + 1 / rate(i))
 const [[t0, a], [t1, b]] = [keys[next - 1], keys[next]], w = t1 - t0, k = (u - t0) / w
 return a + (b - a) * k * k * (3 - 2 * k) + w * k * (1 - k) * (slope(next - 1) * (1 - k) - slope(next) * k)
}
// Places the stove over its seat and strings the coil in between. The middle line of the coil leaves the seat and the
// stove at right angles and bends on the way, and every half turn takes its place, lean and climb from that line.
function spring(p, {x = 0, z = 0, height = rest, pitch = 0, roll = 0}) {
 p.move('stove', x, height - rest, z)
 p.turn('stove', pitch, 0, roll)
 const ways = [[x, -sin(radians(roll))], [z, sin(radians(pitch))]]
 for (let i = 0; i < turns; i++) {
  const k = share(i), [dx, dz] = ways.map(([off, lean]) => off * k * k * (3 - 2 * k) + height * lean * k * k * (k - 1))
  const [sx, sz] = ways.map(([off, lean]) => degrees(atan(6 * k * (1 - k) * off / height + (3 * k - 2) * k * lean)))
  p.move('coil_' + i, dx, (height - rest) * k, dz)
  p.turn('coil_' + i, sz, 0, slant(i) * (climb(height) - climb(rest)) - sx)
 }
}
// Tilts the lid on the rim of the pot: it rises until the edge that dips rests on the iron again.
function rock(p, rise, pitch, roll) {
 p.turn('lid', pitch, 0, roll)
 p.move('lid', 0, rise + 7 * sin(radians(hypot(pitch, roll))))
}
// One breath of steam from under the lid: three puffs that shoot out over the rim, slow down and thin out.
function vent(p, phase, strength, ways) {
 ways.forEach((way, i) => {
  const k = unit(phase * 1.2 - i * .1), gone = 1 - (1 - k) ** 2
  p.move('steam_' + i, ...way.map(v => v * gone))
  p.grow('steam_' + i, strength * smooth(k / .2) * (1 - smooth((k - .45) / .55)))
 })
}

export default {
 id: 'cooker_hopper',
 story: 'A rice cooker that sits on its own little stove and gets about on one big brass spring. The lid rattles and lets off a puff of steam every time it lands.',
 role: 'Creature', health: 24, collision: {width: 1.2, height: 2}, yaw: .62, pitch: .22,
 coats: {
  // White plaster under a riveted brass hoop, with soot along its foot. White keeps the stove apart from lid and spring.
  clay(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return brim(f) < 2 ? ramps.gold[side === 4 ? 4 : 1] : grain('linen', 1, f)
   if (y === 0) return ramps.gold[x === W >> 1 ? 5 : 3]
   if (y === 1) return x === W >> 1 ? ramps.ink[1] : ramps.gold[1]
   if (y === 2) return ramps.linen[0]
   return grain('linen', y === H - 1 ? 2 : 4, f)
  },
  collar(f) {
   if (f.side > 3) return grain('linen', 2, f)
   return f.y === 0 ? ramps.linen[0] : grain('linen', 2, f, .3)
  },
  // The mouth of the stove: an iron arch with a brass lining around the fire.
  mouth(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) return shade('iron', 2, f, {lift: .4})
   const edge = rim(f), corner = min(x, W - 1 - x) + y
   if (edge === 0 || corner < 2) return ramps.iron[x === 0 || y === 0 ? 4 : 2]
   if (edge === 1 && y < H - 2 || corner < 4) return ramps.gold[x < 2 || y < 2 ? 4 : 2]
   const heat = hypot(x + .5 - W / 2, (y + 1 - H) * .9) + (cluster(x, y, W, H, 3, 1) - .5) * .8
   return heat < 1.5 ? ramps.ember[3] : heat < 2.4 ? ramps.ember[1] : ramps.lamp[clamp(6.6 - heat, 5)]
  },
  // Cast iron, polished round the pot so that every facet carries one vertical glint.
  hagama(f) {
   const {x, y, W, side} = f
   if (side > 3) return brim(f) < 1 ? ramps.iron[4] : grain('iron', side === 4 ? 2 : 0, f)
   if (y === 0) return ramps.iron[4]
   return x === 1 ? ramps.ink[5] : x === 2 ? ramps.iron[4] : grain('iron', x === W - 1 ? 1 : 2, f)
  },
  flange(f) {
   if (f.side < 4) return ramps.iron[f.x % 3 ? 4 : 3]
   return brim(f) < 1 ? ramps.ink[5] : brim(f) < 3 ? grain('iron', 3, f) : ramps.iron[1]
  },
  rice(f) {
   return ramps.linen[(f.x * 3 + f.y * 5 + f.side) % 7 < 2 ? 3 : (f.x + f.y * 2) % 3 ? 5 : 4]
  },
  // Red cedar lid: growth rings on top, the lit edge of the boards and their seams around the side.
  lid(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return brim(f) < 1 ? ramps.bay[side === 4 ? 5 : 1] : ramps.bay[reach(f) % 2.6 < 1 ? 3 : 4]
   if (y === 0) return ramps.bay[5]
   if (x === W - 1 || y === H - 1) return ramps.bay[1]
   return grain('bay', 3, f, .3)
  },
  // Pale bamboo battens across the lid.
  bar(f) {
   const {x, y, W, H, side} = f
   if (side === 1 || side === 3) return rim(f) ? ramps.bamboo[2] : ramps.bamboo[y === 0 ? 6 : 3]
   const along = max(W, H) === W ? x : y
   return side === 4 ? ramps.bamboo[x === 0 ? 6 : along % 5 === 3 ? 4 : 5] : ramps.bamboo[y ? 2 : 5]
  },
  // Round brass wire: a hard light on its crown, dark inside the coil.
  coil(f) {
   const {x, y, side} = f
   if (side === 4) return ramps.gold[x % 4 === 1 ? 5 : y ? 3 : 4]
   if (side === 5) return ramps.gold[0]
   if (side === 3) return ramps.wood[y ? 2 : 3]
   return y ? ramps.gold[x % 2] : ramps.gold[x % 4 === 1 ? 5 : 4]
  },
  // Kitchen cloth with two green stripes near its hem.
  cloth(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return grain('linen', side === 4 ? 5 : 1, f)
   if (H > 4 && (y === H - 2 || y === H - 4)) return ramps.jade[x % 2 ? 3 : 4]
   return grain('linen', x === W - 1 || y === H - 1 ? 3 : 4, f, .24)
  },
  // Iron foot plate on a sole of plaited straw.
  plate(f) {
   const {x, y, H, side} = f
   if (side > 3) return side === 5 ? grain('bamboo', 2, f) : brim(f) < 1 ? ramps.iron[4] : grain('iron', 2, f)
   if (y === H - 1) return ramps.bamboo[x % 2 ? 3 : 5]
   return y ? grain('iron', 1, f) : ramps.iron[x % 4 === 1 ? 4 : 3]
  }
 },
 // The heart is the spring seat on the foot plate: what stands on the floor is the root, so nothing above can drag it.
 build({bone, box, drum}) {
  bone('heart', 0, 0, 0, null)
  box('enamel', 0, 4, 0, 7, 2, 7)
  bone('leg_plate', 0, 3, 0)
  drum('plate', 0, 2, 0, 16, 3)
  for (let i = 0; i < turns; i++) {
   const y = seat + share(i) * rest
   bone('coil_' + i, 0, y, 0)
   for (let k = 0; k < 4; k++) box('coil', 0, y, -6, 6, 2, 2, {yaw: (i % 2) * 180 + 45 * k - 67.5, roll: slant(i) * climb(rest), pivot: [0, y, 0]})
  }
  bone('stove', 0, top, 0)
  box('iron', 0, 14, 0, 7, 2, 7)
  drum('enamel', 0, 15.5, 0, 15, 2)
  drum('clay', 0, 19, 0, 19, 5)
  drum('collar', 0, 22.5, 0, 17, 2)
  box('mouth', 0, 19, -9, 10, 8, 3)
  box('iron', 0, 15, -9.5, 12, 1, 5)
  drum('flange', 0, 24, 0, 20, 1)
  drum('hagama', 0, 26, 0, 14, 3)
  for (const yaw of [0, 45]) box('rice', 0, 27.5, 0, 8, 2, 8, {yaw})
  // A brass loop for the handle of the rice paddle on one side, a towel rail on the other.
  box('brassplate', 11, 20, 1, 4, 3, 3)
  for (const s of sides) box('iron', -10, 21.5, s * 4, 4, 2, 1)
  box('cloth', -11, 22, 0, 3, 2, 7)
  bone('lid', 0, 27.5, 0, 'stove')
  drum('lid', 0, 29, 0, 16, 3)
  for (const s of sides) box('bar', s * 3.5, 31.5, 0, 3, 2, 13)
  steam(bone, box, 0, 26, 0, 'stove')
  bone('paddle', 11, 20, 1, 'stove')
  box('plank', 11, 23, 1, 2, 13, 1, {roll: -10, pivot: [11, 20, 1]})
  box('ivory', 11, 32, 1, 5, 6, 1, {roll: -10, pivot: [11, 20, 1]})
  bone('towel', -12, 21.5, 0, 'stove')
  box('cloth', -12, 17.5, 0, 1, 7, 7)
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .8, loop: true, travel: true, pace: true},
   {key: 'boil', length: 2.6, gesture: true}, hit(.5), shutdown(2.4)
  ],
  dangles: {
   paddle: {hz: 3.2, fade: .16, limit: [5, 5, 4]},
   towel: {hz: 1.7, fade: .25, hang: true, limit: [13, 13, 7], death: {limit: 8}}
  },
  // It balances on its spring: slow drifts to one side, each caught by a short twitch of the coil.
  idle(p, u, t) {
   const drift = wave(u), nod = wave(u, 0, 2), twitch = ring(t, .5, 3, 5) + .8 * ring(t, 1.65, 3, 5)
   spring(p, {x: -.5 * drift, z: .3 * nod, height: rest - .7 * twitch, pitch: 1.1 * nod, roll: 1.8 * drift - .8 * twitch})
   const rattle = hold(u, .24, .3, .4, .5) + .8 * hold(u, .72, .78, .88, .97)
   rock(p, .3 * rattle, 1.6 * rattle * wave(t, .1, 5), 2 * rattle * wave(t, 0, 5))
   vent(p, unit((u - .26) / .7), .9, [[-13, 6, -3], [12, 8, -5], [-3, 7, 13]])
  },
  // Touchdown is at u = 0. While the plate is down it runs back with the floor; then the stove flies a free arc and the
  // spring decides where under it the plate hangs. The stove gives way to the plate by a quarter, or the coil would shear.
  hop(p, u) {
   const down = 7 / 16, flight = .8 * (1 - down), gravity = 280, half = 4.5
   const height = through(u, [0, 11.2], [.0625, 8], [.125, 6.3], [.1875, 5.8], [.25, 6.5], [.3125, 5.9], [.375, 8.7], [down, 12.8],
    [.5, 11.6], [.5625, 9.6], [.625, 8.7], [.6875, 8.6], [.8125, 9.5], [1, 11.2])
   const step = stride(u, 0, down), t = .8 * max(0, u - down), launch = -1.6 / flight + gravity * flight / 2
   const rise = step.down ? 0 : 12.8 + launch * t - gravity * t * t / 2 - height
   const ankle = through(u, [down, 0], [.56, -15], [.75, -3], [.88, 5], [1, 0])
   p.move('heart', 0, rise, -half * step.reach)
   p.turn('heart', ankle)
   const lean = through(u, [0, 5], [.14, 6], [.31, -4], [down, -12], [.6, -9], [.85, 3], [1, 5])
   const [x, y, z] = p.local('heart', [0, rise + seat + height, -.25 * half * step.reach])
   spring(p, {x, z, height: y - seat, pitch: lean - ankle, roll: 1.5 * wave(u, .1)})
   const pop = through(u, [.15, 0], [.27, 2.6], [.4, 0], [.52, 0], [.68, 1.2], [.84, 0])
   rock(p, pop, -2.2 * pop, 1.6 * pop * (u < .5 ? 1 : -1))
   vent(p, unit((u - .17) / .7), 1.15, [[-13, 5, 5], [13, 6, 6], [1, 9, 15]])
  },
  // The pressure winds the spring down while the lid chatters faster and faster, then everything lets go at once.
  boil(p, u, t) {
   const build = smooth(t / 1.25) * (1 - smooth((t - 1.3) / .1)), chatter = wave(2.2 * t + 1.3 * t * t)
   const open = hold(t, 1.36, 1.5, 1.8, 2.02), roar = hold(t, 1.4, 1.5, 1.75, 1.95)
   const height = through(t, [0, rest], [.5, 9.2], [1.1, 7.6], [1.35, 6.2], [1.5, 13], [1.62, 11.8], [1.8, 12.2], [2.05, 8], [2.22, 10.5], [2.4, 9.8], [2.6, rest])
   spring(p, {
    x: .35 * build * chatter + .3 * roar * wave(t, 0, 7), height,
    pitch: -1.5 * build + 3 * roar + .8 * roar * wave(t, .2, 6), roll: -1.6 * build * chatter + 1.6 * roar * wave(t, 0, 7)
   })
   const clack = bounce(t, 2.14, .1)
   rock(p, 1.3 * build * (.6 + .4 * chatter) + 6.5 * open + .7 * roar * wave(t, 0, 5) + clack, 3.5 * build * wave(2.2 * t + 1.3 * t * t, .25) + 9 * open, 4.5 * build * chatter - 7 * open)
   const early = unit((t - .45) / .85), burst = unit((t - 1.38) / 1.1)
   vent(p, burst || early, burst ? 1.9 : 1, burst ? [[-17, 10, -7], [16, 12, -5], [-2, 15, 16]] : [[-12, 6, -4], [12, 7, -4], [-3, 7, 13]])
  },
  hit(p, u, t) {
   const calm = 1 - smooth((u - .6) / .4), knock = ring(t, 0, 3, 5) * calm
   spring(p, {x: -2.4 * knock, z: 3 * knock, height: rest - 2.2 * ring(t, 0, 4, 6) * calm, pitch: 13 * knock, roll: 9 * knock})
   const pop = through(u, [.1, 0], [.3, 2.6], [.56, 0], [.7, .7], [.86, 0])
   rock(p, pop, -3 * pop, -2 * pop)
   vent(p, unit((u - .15) / .85), .8, [[-12, 6, -5], [12, 6, -4], [-2, 7, 13]])
  },
  // The spring goes limp in two jolts, the stove reels in a widening circle and goes over backward. The lid jumps out of
  // the pot on impact and comes to lean against its rim.
  death(p, u, t) {
   const tip = drop((t - .95) / .45), fallen = smooth((t - 1.3) / .15), reel = smooth(t / .9) * (1 - smooth((t - .9) / .35))
   const thud = bounce(t, 1.52, .12) + .35 * bounce(t, 1.72, .08), sprung = ring(t, 1.4, 3.2, 5)
   p.turn('heart', 90 * tip - 7 * thud, 16 * tip)
   spring(p, {
    x: 2.6 * reel * wave(t, 0, 1.5), z: 3 * hold(t, .6, .95, 1.1, 1.4) - 2.6 * reel * wave(t, .1, 1.5) - 2 * fallen,
    height: through(t, [0, rest], [.12, 7.6], [.26, 9.3], [.45, 8], [.62, 8.9], [.95, 8.4], [1.4, 9.5]) + 1.8 * sprung,
    pitch: 13 * hold(t, .6, .95, 1.1, 1.4) - 8 * reel * wave(t, .1, 1.5), roll: -9 * reel * wave(t, 0, 1.5)
   })
   const rattle = hold(t, .05, .12, .8, 1)
   rock(p, .5 * rattle, 2.5 * rattle * wave(t, .2, 5), 3 * rattle * wave(t, 0, 5))
   const out = through(t, [1.36, 0], [1.55, 6.5], [1.75, 4.4], [1.86, 5], [2, 4.5]), slump = smooth((t - 1.42) / .33)
   p.move('lid', 0, out, 3.1 * slump)
   p.turn('lid', -31 * slump)
   vent(p, unit(t), .9, [[-13, 7, -4], [12, 8, -5], [-3, 8, 13]])
   p.land(1, /^(heart|leg|coil|stove)/)
   p.move('heart', 0, 0, -9 * tip)
  }
 }
}
