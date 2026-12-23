import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, arc, hit} from '../beats.mjs'
import {ramps, shade, grain, cluster} from '../pigments.mjs'
import {ring as knock} from '../limbs.mjs'
import {steam} from './parts.mjs'
import {drop, shutdown} from './moves.mjs'

const {min, hypot, atan2, asin, sin, cos, round, abs, PI} = Math
const degrees = 180 / PI

// The gunwale from bow to stern: half width, height and place of each frame, and how deep the planks below it reach.
const frames = [[5, 14.6, -17, 4], [6.7, 11.6, -11.5, 5], [7.4, 10.6, -5, 5], [7.4, 10.6, 5, 5], [6.4, 12, 13.5]]
// Half of the canopy arch, from the gunwale up to the crown.
const arch = [[7.7, 11], [7.2, 16.2], [3.6, 20.4], [-3.6, 20.4]]
// The bamboo pole at the bow, from its foot to the hook of the lantern.
const pole = [[-5, 11, -13], [-5.2, 19.5, -13.2], [-6.2, 24.6, -14.8], [-8.7, 26.6, -18.2]]

// A curve through keys of time and value. It rests at its peaks and at both ends, and flows through the keys between them.
function through(t, ...keys) {
 const i = keys.findIndex(([at]) => at > t)
 if (i < 1) return keys.at(i)[1]
 const rate = k => (keys[k + 1][1] - keys[k][1]) / (keys[k + 1][0] - keys[k][0])
 const slope = k => {
  if (k === 0 || k === keys.length - 1) return 0
  const a = rate(k - 1), b = rate(k)
  return a * b > 0 ? 2 * a * b / (a + b) : 0
 }
 const [[t0, a], [t1, b]] = [keys[i - 1], keys[i]], long = t1 - t0, k = (t - t0) / long
 return a + (b - a) * smooth(k) + long * k * (1 - k) * (slope(i - 1) * (1 - k) - slope(i) * k)
}
// The air in the two halves of the skirt: 0 is the shape at rest, less makes a half lower and wider. An empty half sags
// off the hull, so that its folds do not climb into the planks.
function inflate(p, right, left = right) {
 for (const [name, k] of [['right', right], ['left', left]]) {
  p.grow('skirt_' + name, 1 - .25 * k, 1 + k, 1 - .15 * k)
  p.move('skirt_' + name, 0, .7 * min(0, k))
 }
}
// Bursts of spray as [puff, start, end, sideways, backwards, size]. A puff leaves the inside of the skirt below the hem,
// spreads over the floor and thins out. Between its bursts it waits inside at no size.
function spray(p, t, bursts, low = -2.2) {
 for (let i = 0; i < 3; i++) p.grow('steam_' + i, 0)
 for (const [i, start, end, x, z, size] of bursts) {
  const k = (t - start) / (end - start)
  if (k <= 0 || k >= 1) continue
  const out = 1 - (1 - k) ** 2, wide = size * smooth(k / .45) * (1 - smooth((k - .5) / .5))
  p.move('steam_' + i, x * out, low * smooth(k / .25) + 1.8 * k * k, z * out)
  p.grow('steam_' + i, wide, .75 * wide, wide)
 }
}

export default {
 id: 'fan_sampan',
 story: 'A river sampan that left the water for the courtyard. The stove in its cabin heats a cushion of steam under the hull, and the bamboo fan at the stern pushes it between the tables.',
 role: 'Creature', health: 26, collision: {width: 1.2, height: 1.2}, yaw: .78, pitch: .26,
 build({bone, box}) {
  bone('heart', 0, 7, 0, null)
  box('plank', 0, 6.5, 0, 13, 3, 12)
  box('plank', 0, 7, -8, 12, 2, 9, {pitch: 9})
  box('plank', 0, 8.9, -14, 10, 2, 8, {pitch: 23})
  box('plank', 0, 7.4, 9, 12, 2, 10, {pitch: -10})
  box('enamel', 0, 10.6, -17.2, 9, 3, 2, {pitch: 26})
  box('enamel', 0, 9.3, 13.6, 12, 3, 1, {pitch: -10})
  frames.slice(1).forEach(([x1, y1, z1], i) => {
   const [x0, y0, z0, deep] = frames[i], long = hypot(x1 - x0, y1 - y0, z1 - z0), at = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]
   const pitch = asin((y0 - y1) / long) * degrees, yaw = atan2(x1 - x0, z1 - z0) * degrees
   for (const s of sides) {
    const pivot = [s * at[0], at[1], at[2]], turn = {pitch, yaw: s * -yaw, roll: s * -7, pivot}
    box('strake', s * (at[0] - .4), at[1] - deep / 2, at[2], 1, deep, round(long) + 1, turn)
    box('rail', ...pivot, 2, 1, round(long) + 1, turn)
   }
  })
  for (const s of sides) {
   box('brassplate', s * 4.8, 15, -17.8, 3, 2, 2, {pitch: 28})
   box('brassplate', s * 6.3, 12.3, 14.4, 3, 2, 2, {pitch: -10})
  }

  box('arare', 0, 12.5, -4.5, 8, 9, 5)
  box('firebox', 0, 14, -7.5, 9, 9, 2)
  box('brassplate', 0, 18.5, -6, 4, 3, 4)
  for (const s of sides) arch.slice(1).forEach(([x1, y1], i) => {
   if (i === 2 && s > 0) return
   const [x0, y0] = arch[i], long = hypot(x1 - x0, y1 - y0)
   box('matting', s * (x0 + x1) / 2, (y0 + y1) / 2, 2, round(long + .5), 1, 11, {roll: s * -atan2(y1 - y0, x0 - x1) * degrees})
  })

  // Every second plate of the shroud is deeper, so that no two neighbors share a front.
  for (let i = 0; i < 8; i++) {
   const a = i * PI / 4
   box('enamel', 9 * sin(a), 19.5 + 9 * cos(a), 12, 8, 1, i % 2 ? 4 : 5, {roll: -i * 45})
  }
  for (const z of [9.9, 14.1]) for (const s of sides) box('iron', 0, 19.5, z, 1, 18, 1, {roll: s * 45})
  bone('fan', 0, 19.5, 12)
  box('brassplate', 0, 19.5, 12, 3, 3, 3)
  for (let i = 0; i < 5; i++) {
   const a = i * PI * .4
   box('blade', 4.9 * sin(a), 19.5 + 4.9 * cos(a), 12, 4, 6, 1, {yaw: -22, roll: -i * 72})
  }
  bone('rudder', 0, 19.5, 14.6)
  box('brassplate', 0, 19.5, 14.6, 1, 14, 1)
  box('helm', 0, 18.5, 17, 1, 11, 4)
  box('helm', 0, 16.5, 20, 1, 7, 2)

  bone('lid', 0, 20, -6)
  box('arare', 0, 20.5, -6, 3, 1, 3)
  box('enamel', 0, 21.5, -6, 1, 1, 1)

  bone('pole', ...pole[0])
  pole.slice(1).forEach((b, i) => {
   const a = pole[i], [x, y, z] = b.map((v, c) => v - a[c]), long = hypot(x, y, z)
   box('rod', ...b.map((v, c) => (v + a[c]) / 2), 1, round(long + .4), 1, {pitch: asin(z / long) * degrees, roll: atan2(-x, y) * degrees})
  })
  const [x, y, z] = pole.at(-1)
  bone('lantern', x, y, z, 'pole')
  box('cord', x, y - 1.5, z, 1, 3, 1)
  box('glim', x, y - 6, z, 5, 4, 5)
  box('glim', x, y - 6, z, 4, 6, 4)
  box('tassel', x, y - 10, z, 1, 2, 1)

  for (const s of sides) {
   bone('skirt_' + side(s), 0, 5.5, 0)
   box('skirt', s * 3.5, 3.5, .5, 7, 4, 19)
   box('hem', s * 6.8, 2.1, .5, 3, 3, 16, {roll: 45})
   for (const e of sides) {
    box('hem', s * 3, 2.1, .5 + e * 10, 6, 3, 3, {pitch: 45})
    box('hem', s * 5.9, 2.1, .5 + e * 9, 5, 3, 3, {pitch: 45, yaw: s * e * 45})
   }
  }
  steam(bone, box, 0, 3.75, 4)
 },
 coats: {
  // Clinker planks: a lit upper edge, a dark seam under each board and one nail beside every butt joint.
  strake(f) {
   const {x, y, W, side} = f
   if (side > 3) return grain('wood', side === 4 ? 4 : 1, f)
   const row = y % 3, joint = (x + (y > 2 ? 5 : 0)) % 9
   if (row === 2 || joint === 4) return ramps.wood[row === 2 ? 1 : 2]
   if (row === 1 && joint === 5) return ramps.gold[2]
   return grain('wood', row ? 3 : 5, {...f, W: 99}, .3)
  },
  // Lacquered gunwale with a gold line along its outer edge.
  rail(f) {
   const {x, y, W, side} = f
   if (side === 4) return x === 0 ? ramps.gold[4] : x === W - 1 ? ramps.gold[2] : grain('scarlet', 4, f)
   return grain('scarlet', side === 5 ? 1 : 3, f, .24, 3)
  },
  // Split-bamboo matting in a twill, held by three darker hoops with gold lashings.
  matting(f) {
   const {x, y, W, H, side} = f
   if (side < 4) return ramps.bamboo[side % 2 ? x % 3 ? 5 : 6 : x % 3 ? 3 : 4]
   const hoop = y === 0 || y === H - 1 || y === H >> 1
   if (hoop) return x === W >> 1 ? ramps.gold[side === 4 ? 4 : 1] : ramps.wood[side === 4 ? 2 + x % 2 : 1]
   return ramps.bamboo[((y % 5 < 3 ? x + y : x - y + 32) % 4 < 2 ? 5 : 4) - (side === 5 ? 3 : 0) - (cluster(x, y, W, H, 3, 1) > .82 ? 1 : 0)]
  },
  // Fan blade: bamboo with two ink bands and a lacquered tip, darker along the trailing edge.
  blade(f) {
   const {x, y, W, side} = f
   if (side === 4) return ramps.scarlet[4]
   if (y < 1) return ramps.scarlet[x ? 3 : 4]
   if (y === 3) return ramps.ink[2 + x % 2]
   return grain('bamboo', x === 0 ? 6 : x === W - 1 ? 3 : 5, f, .2)
  },
  // Junk rudder: lacquered boards with a gold edge and a row of slots that let the wind through.
  helm(f) {
   const {x, y, W, H, side} = f
   if (side > 3 || side % 2) return grain('gold', side === 4 ? 4 : 3, f, .3, 1)
   if (y === 0 || y === H - 1) return ramps.gold[y ? 2 : 4]
   if (W > 2 && y % 3 === 2 && x > 0 && x < W - 1) return ramps.ink[x % 2]
   return grain('scarlet', y % 3 ? 3 : 4, f, .2, 1)
  },
  // Paper lantern: ribs across a glow that is brightest in the middle.
  glim(f) {
   const {x, y, W, H, side} = f
   if (H > 5 && (side > 3 || y === 0 || y === H - 1)) return ramps.iron[side === 5 || y ? 1 + x % 2 : 3]
   if (side > 3) return ramps.lamp[(x + y) % 3 ? 2 : 1]
   const far = hypot(x + .5 - W / 2, (y + .5 - H / 2) * .9)
   return ramps.lamp[Math.max(1, round(5.4 - far * 1.1) - (y % 2 ? 1 : 0))]
  },
  // Rubber cloth in deep folds under a riveted band.
  skirt(f) {
   const {x, y, side} = f
   if (side > 3) return grain('ink', 0, f, .3)
   if (y === 0) return x % 4 === 1 ? ramps.gold[2] : ramps.iron[3]
   return ramps.ink[[1, 2, 3, 2][x % 4] - (y === f.H - 1 ? 1 : 0)]
  },
  hem(f) {
   const {x, y, W, H, side} = f, along = W >= H ? x : y
   return ramps.ink[[2, 3, 4, 3][along % 4] - (side === 5 ? 2 : side === 4 ? 0 : 1)]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 2, loop: true}, {key: 'glide', length: 2, loop: true, travel: true},
   {key: 'swerve', length: 2.4, gesture: true}, hit(.5), shutdown(2.4)
  ],
  // Five blades look still when a frame turns them by 72 degrees, so no rate comes near 1440.
  spins: {fan: {axis: 'roll', rate: {idle: 540, glide: 1800, swerve: 1700, hit: 400}}},
  dangles: {
   pole: {hz: 3, fade: .2, limit: 4},
   lantern: {hz: 1.1, fade: .13, hang: true, limit: [18, 12, 16]}
  },
  idle(p, u) {
   const roll = 1.8 * wave(u, .4), air = .14 * wave(u, .03), rattle = hold(u, .3, .34, .44, .52) + .6 * hold(u, .74, .78, .84, .9)
   p.move('heart', 0, 2 + .8 * wave(u))
   p.turn('heart', 1.1 * wave(u, .25), 0, roll)
   p.turn('rudder', 0, 9 * hold(u, .08, .2, .34, .5) - 6 * hold(u, .56, .68, .76, .94))
   p.move('lid', 0, .5 * rattle * abs(wave(u, 0, 5)))
   p.turn('lid', 0, 0, 7 * rattle * wave(u, .06, 5))
   inflate(p, air - .016 * roll, air + .016 * roll)
   spray(p, u, [[0, .06, .46, -11, -6, .8], [1, .32, .72, 11, -2, 1], [2, .56, .96, 2, 11, 1.3]])
  },
  glide(p, u) {
   const roll = 3.2 * wave(u), air = .08 * wave(u, .03, 3), beat = u * 3 % 1
   p.move('heart', 1.2 * wave(u, .2), 2.3 + .4 * wave(u, 0, 3))
   p.turn('heart', -7 + .7 * wave(u, .1, 3), 3 * wave(u, .12), roll)
   p.turn('rudder', 0, -15 * wave(u, .22) + 4 * wave(u, .1, 2))
   p.move('lid', 0, .3 * abs(wave(u, 0, 6)))
   p.turn('lantern', -8)
   inflate(p, air - .016 * roll, air + .016 * roll)
   spray(p, beat, [[0, .04, .7, -10, 9, .9], [1, .3, .96, 10, 9, 1.2], [2, .16, .84, 0, 15, 1.7]])
  },
  // Winds up to the right, carves to the left on one edge of the skirt, swings back past the middle and settles.
  swerve(p, u, t) {
   const roll = through(t, [0, 0], [.32, -6], [.85, 17], [1.12, 13], [1.6, -10], [1.95, 3.5], [2.3, 0])
   const heave = through(t, [0, 0], [.3, -.9], [.85, 1.6], [1.25, .4], [1.55, -.4], [1.95, .3], [2.3, 0])
   p.move('heart',
    through(t, [0, 0], [.35, 1.2], [1.1, -7], [1.8, 1], [2.3, 0]), 2 + heave,
    through(t, [0, 0], [.32, 1.8], [.95, -5], [1.75, .6], [2.3, 0]))
   p.turn('heart',
    through(t, [0, 0], [.3, 4], [.7, -5], [1.3, 2], [1.7, -1], [2.2, 0]),
    through(t, [0, 0], [.35, -10], [1.05, 46], [1.7, -13], [2, 4], [2.35, 0]), roll)
   p.turn('rudder', 0, through(t, [0, 0], [.42, 14], [.9, -30], [1.2, -20], [1.65, 26], [2.05, -9], [2.4, 0]))
   p.move('lid', 0, .5 * hold(t, .4, .6, 1.7, 2) * abs(wave(t, 0, 2.5)))
   inflate(p, .1 * heave - .014 * roll, .1 * heave + .014 * roll)
   spray(p, t, [
    [2, .12, .5, 11, 0, 1.4], [0, .5, 1.05, -13, -4, 1.3], [1, .66, 1.2, -13, 5, 1.6], [2, .84, 1.36, -10, 9, 2.2],
    [0, 1.38, 1.86, 12, -4, 1.1], [1, 1.5, 2, 12, 5, 1.4], [2, 1.72, 2.24, 0, 11, 1.4]
   ], .14 * abs(roll) - 2.2)
  },
  hit(p, u, t) {
   const calm = 1 - smooth((t - .3) / .2), k = smooth(t / .1) * calm * (t < .1 ? 1 : cos(5.4 * PI * (t - .1)) * 2.7 ** (-6 * (t - .1)))
   p.move('heart', .8 * k, 2 - .3 * abs(k), 2.6 * k)
   p.turn('heart', 9 * k, -4 * k, -8 * k)
   p.turn('rudder', 0, 16 * calm * knock(t, .05, 3, 5))
   p.move('lid', 0, 1.6 * arc((t - .05) / .25))
   p.turn('lid', 0, 0, 14 * arc((t - .05) / .25))
   inflate(p, .06 * k, -.2 * k)
   spray(p, t, [[0, .02, .36, 11, -3, 1], [1, .06, .44, 10, 6, 1.2], [2, .04, .42, 0, 11, 1.6]])
  },
  // The fan stalls and the right half of the skirt loses its air first. The hull tips over that edge until the left half
  // gives way too, then it drops flat, bounces and rocks to rest.
  death(p, u, t) {
   const thump = 1.2, slam = drop((t - .9) / (thump - .9)), turned = min(1, t / 1.34), stall = hold(t, .04, .16, .4, .62)
   const right = -.74 * smooth((t - .3) / .5), left = -.66 * slam + .1 * arc((t - thump) / .24)
   p.turn('heart',
    through(t, [0, 0], [.2, -2.5], [.8, 4]) * (1 - slam) - 2.6 * knock(t, thump, 2.1, 4),
    through(t, [0, 0], [.15, 2], [thump, -9], [1.6, -8]),
    1.6 * stall * wave(t, .5, 4) + 16 * smooth((t - .3) / .58) * (1 - slam) + 3.4 * slam + 8 * knock(t, thump, 1.9, 3.6))
   p.turn('fan', 0, 0, 360 * (1 - (1 - turned) ** 2) + 7 * wave(t, 0, 3) * (1 - turned) + 9 * knock(t, 1.3, 2.4, 4))
   p.turn('rudder', 0, 20 * smooth((t - .6) / .6) + 14 * knock(t, thump, 2, 3.5))
   p.move('lid', .6 * smooth((t - thump) / .3), 2.4 * arc((t - thump) / .3) + .5 * arc((t - thump - .3) / .16))
   p.turn('lid', 0, 0, 20 * arc((t - thump) / .3) + 7 * smooth((t - thump) / .3))
   inflate(p, right, left)
   spray(p, t, [
    [0, .26, .72, -13, -5, 1.2], [1, .4, .88, -13, 4, 1.6], [2, .56, 1.06, -11, 8, 2.2],
    [0, 1.16, 1.7, 13, -5, 1.2], [1, 1.16, 1.76, 13, 6, 1.6], [2, 1.2, 1.84, 0, 13, 2.2]
   ], 2.6 * smooth((t - .3) / .5) + 1.4 * slam - 2.2)
   p.land(smooth(t / .3))
   p.move('heart', 0, 2 * (1 - drop((t - .15) / .65)) + 1.1 * arc((t - thump) / .26))
  }
 }
}
