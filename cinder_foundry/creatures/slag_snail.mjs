import {sides} from '../kit.mjs'
import {ramps, noise, pick, rim, metal, stripe} from '../brushes.mjs'
import {wave, breath, smooth, drop, hold, ring, puffs, hit, death} from '../curves.mjs'
import {paced} from '../gait.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, steel, red, lava} = ramps
const {sin, cos, PI, abs, max, min, hypot, floor, round} = Math

// Mottled enamel without the edge lighting of `metal`, for faces that continue on the next plate.
const enamel = (f, base) => {
 const n = noise(f.x, f.y, f, f.side + 5)
 return pick(red, base + (n > .74 ? 1 : n < .24 ? -1 : 0))
}
const lap = (f, bright) => pick(steel, bright + (noise(f.x, f.y, f, f.side + 1) > .55 ? 1 : 0))
// Heat of a thin crack that climbs from the lower edge and cools on its way, or nothing beside it.
function crack({x, y, W, H, side}, step) {
 const lane = floor(x / step), n = noise(lane, 0, {W, H}, side * 3 + 1, 1), up = H - 1 - y
 const tall = H * (.35 + .6 * noise(lane, 1, {W, H}, side * 5 + 2, 1))
 if (x === lane * step + round(step * (.25 + .5 * n) + sin(y * .9 + lane * 2 + side)) && up <= tall) return 1 - up / (tall + 1)
}
// Distance from the middle of an eight sided disc that is painted on two crossed boxes.
const ringed = ({x, y, W, H}) => {
 const dx = abs(x + .5 - W / 2), dy = abs(y + .5 - H / 2)
 return max(dx, dy, (dx + dy) * .72)
}
export const styles = {
 // One plate of the coiled shell. The top face looks outward, the side faces show the winding.
 snailCoil(f, proud) {
  const {x, y, W, H, side} = f
  if (side === 4) {
   const dx = min(x, W - 1 - x), dy = min(y, H - 1 - y)
   if (dx === 0) return lap(f, 3)
   if (dx === 1) return red[1]
   if (proud && dy === 0) return enamel(f, 2)
   if (dx === 2 && dy === 1) return steel[5]
   if (dx === 3 && dy === 1) return red[0]
   return enamel(f, 4 - (dy === 0 ? 1 : 0))
  }
  if (side === 0 || side === 2) {
   const dx = min(x, W - 1 - x)
   if (y === 0) return lap(f, 3)
   if (proud && dx === 0) return red[1]
   if (proud && dx === 1 && y === 2 && W > 6) return steel[5]
   return enamel(f, y === 1 ? 4 : y === H - 1 ? 2 : 3)
  }
  return enamel(f, 2)
 },
 snailRear(f) {
  if (f.side === 4 && f.x > 1 && f.x < f.W - 2 && f.y > 2 && f.y < f.H - 3) return stripe(f.x, f.y, f)
  return styles.snailCoil(f, 1)
 },
 snailGlass(f) {
  const {x, y, W, H, side} = f, edge = rim(f)
  if (side !== 0 && side !== 2) return metal(steel, 1, f)
  if (edge === 0) return lap(f, 3)
  const r = hypot(x + .5 - W / 2, y + .5 - H / 2)
  return r > 2 ? iron[0] : pick(lava, 6 - r * 1.4)
 },
 snailCollar(f) {
  if (f.side < 4) return stripe(f.x, f.y, f)
  const edge = rim(f)
  return edge < 2 ? iron[edge ? 0 : 3] : pick(lava, 1.5 + edge + noise(f.x, f.y, f, 6))
 },
 snailLid(f) {
  if (f.side !== 4) return metal(steel, f.side === 5 ? 1 : 3, f)
  const r = ringed(f)
  return r > 4 ? lap(f, 4) : r > 3 ? pick(steel, 1) : metal(steel, 2, f)
 },
 snailValve(f) {
  if (f.side !== 4) return metal(red, 3, f)
  const dx = abs(f.x + .5 - f.W / 2), dy = abs(f.y + .5 - f.H / 2)
  if (dx < 1 && dy < 1) return steel[5]
  return ringed(f) > 2.6 ? pick(red, f.x + f.y > f.W ? 4 : 5) : dx < 1 || dy < 1 ? red[4] : iron[0]
 },
 // `sunk` rows at the foot of a plate stand inside the hem, the glow starts above them.
 snailCrust(f, sunk = 0) {
  const {x, y, side} = f, H = side < 4 ? f.H - sunk : f.H, up = H - 1 - y
  const n = noise(x, y, f, side + 3), heat = up >= 0 && crack({...f, H}, 7)
  if (up < 0) return lava[n > .5 ? 1 : 0]
  if (side === 5) return pick(lava, n * 1.6)
  if (side === 4) return heat > .3 ? lava[heat > .7 ? 1 : 0] : pick(iron, 3 + (n > .7 ? 1 : n < .3 ? -1 : 0))
  if (up === 0) return pick(lava, .4 + n * 1.8)
  if (heat) return pick(heat > .3 ? lava : red, heat > .3 ? heat * 2.6 - .4 : 2)
  if (up === 1 && n > .3) return red[n > .65 ? 1 : 0]
  return pick(iron, 2 + (n > .7 ? 1 : n < .25 ? -1 : 0) + (y === 0 ? 1 : 0))
 },
 // The same crust without the hot hem, for the neck, the head and the stalks.
 snailSkin(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side + 3), heat = W * H > 24 && side !== 5 && crack(f, 10)
  if (heat) return heat > .6 ? lava[1] : heat > .3 ? lava[0] : red[1]
  return pick(iron, (side === 4 ? 3 : side === 5 ? 1 : 2) + (n > .7 ? 1 : n < .25 ? -1 : 0) + (side < 4 && y === 0 ? 1 : 0))
 },
 snailFace(f) {
  const {x, y, W, H, side} = f, dx = abs(x + .5 - W / 2)
  if (side === 1) {
   if (y === H - 2 && dx < W / 2 - 1 || y === H - 3 && dx > W / 2 - 1.1) return lava[dx < 1 ? 4 : 3]
   if (y === H - 1) return red[1]
   return styles.snailSkin({...f, W: 4, H: 4})
  }
  if ((side === 0 && x === W - 1 || side === 2 && x === 0) && y === H - 3) return lava[2]
  return styles.snailSkin(f)
 },
 snailFeeler: f => f.side === 1 ? lava[3] : pick(iron, f.side === 4 ? 4 : 3 - f.y % 2),
 snailHem(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side + 7)
  if (side === 5) return pick(lava, .3 + n * 1.4)
  if (side === 4) {
   const edge = min(x, W - 1 - x)
   if (edge > 0 && n > .72) return red[n > .86 ? 0 : 1]
   return pick(lava, 2.6 - edge * .8 + n * 1.2)
  }
  return pick(lava, 4.4 - 1.5 * (H - 1 - y) + (n - .5) * 2)
 },
 // The streak it leaves behind, hot at the body and cooling toward the end.
 snailTrail(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side + 7)
  if (side === 5) return pick(lava, n)
  const near = side === 4 ? (y + .5) / H : side === 0 ? (x + .5) / W : side === 2 ? 1 - (x + .5) / W : 0
  const heat = near * 4.5 - .8 + (n - .5) * 1.6
  return heat < 0 ? red[1] : pick(lava, heat)
 },
 snailLamp(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side)
  if (side === 1) {
   const r = hypot(x + .5 - W / 2, y + .5 - H / 2)
   return r < 1 ? lava[6] : r < 2 ? lava[5] : r < 2.3 ? lava[2] : lap(f, 3)
  }
  const back = side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : y
  if (side !== 3 && back === 0) return lap(f, 3)
  if ((side === 0 || side === 2) && W > 4 && H === 4 && (back === 2 || back === 3) && y > 0 && y < 3) return lava[back === 2 ? 3 : 2]
  return metal(iron, 2, f)
 }
}

// The foot from the head to the tail: center, length, hem width and height, crust width and height.
// Each segment reaches under the next one, so no gap opens while a wave runs through them.
const foot = [[-12, 12, 13, 2, 10, 4], [-4.5, 11, 16, 3, 11, 6], [3.5, 12, 15, 2, 12, 5], [11.5, 11, 17, 3, 10, 4], [17, 8, 13, 2, 9, 3]]
 .map(([z, d, hem, tall, crust, h]) => ({z, d, hem, tall, crust, h}))
// Where a stalk carries its lamp. The left one stands higher.
const perch = s => [s * 4, s < 0 ? 20.5 : 22.5, -17]

export function model(creature) {
 const {bone, box} = creature('slag_snail', {
  story: 'A bead of slag crawled under a discarded boiler lid and stayed. It leaves a warm trail that the chick follows.',
  role: 'Creature', health: 18, collision: {width: 1.2, height: 1.4}, yaw: .7, pitch: .26
 })
 bone('heart', 0, 2, 2, null)
 bone('belly', 0, 0, 2)
 box('snailCrust:1', 0, 3, 5, 8, 4, 24)
 // Foot segments from the head to the tail. Their pivots lie on the floor, so they swell without leaving it.
 foot.forEach(({z, d, hem, tall, crust, h}, i) => {
  bone('skirt_' + i, 0, 0, z)
  const end = i === 0 ? 1 : i === foot.length - 1 ? -1 : 0
  // Undersides that share the floor plane are pushed apart later, some of them below it. Small steps keep them all on it.
  const rest = i % 2 ? 0 : .25
  box('snailHem', 0, rest + tall / 2, z + end / 2, hem, tall, d - abs(end))
  if (end) box('snailHem', 0, .75 + tall / 2, z - end * 1.5, hem - 4, tall, d - 1)
  // Lobes of the ruffled edge, two on one side and one on the other.
  else for (const s of sides) for (const e of (i + s) % 4 ? [-1, 1] : [0]) box('snailHem', s * hem / 2, .75 + rest, z + e * d / 4, 4, 1, 3)
  const long = d + [-2, 2, 1, 0, 0][i]
  box('snailCrust:2', 0, 1.75 + h / 2, z + (long - d) / 2 + (i ? 0 : 2), crust, h + 2, long)
 })
 box('snailCrust', 0, 3, 21, 6, 2, 4)
 box('snailTrail', 0, .75, 23.5, 7, 1, 7)

 bone('neck', 0, 5, -9)
 box('snailSkin', 0, 7.5, -10.5, 9, 5, 7)
 box('snailSkin', 0, 9.5, -13.5, 8, 5, 5)
 bone('head', 0, 10, -14, 'neck')
 box('snailSkin', 0, 11.5, -16.5, 9, 5, 7)
 box('snailFace', 0, 11.5, -17, 7, 7, 8)
 for (const s of sides) box('snailFeeler', s * 2.5, 9.3, -22, 1, 1, 4, {pitch: -24, yaw: -s * 18})
 for (const s of sides) {
  const [x, y, z] = perch(s), up = s < 0 ? 0 : 2
  bone('stalk_' + side(s), s * 2.8, 14, -17, 'head')
  box('snailSkin', s * 3.3, 17 + up / 2, -17, 2, 12 + up, 2, {roll: -s * 8})
  // The lamps hang on the head, not on the stalks, so that a stalk can shorten without squashing its lamp.
  bone('lamp_' + side(s), x, y, z, 'head')
  box('snailLamp', x, y + 2.5, z - .5, 6, 4, 5)
  box('snailLamp', x, y + 2.5, z - .5, 4, 6, 5)
  box('slate', x, y + 5, z - .5, 7, 2, 6, {pitch: -5})
 }

 const cy = 14.5, cz = 5.5
 bone('shell', 0, 6, cz)
 for (let i = 0; i < 14; i++) {
  const a = (i - 1) * PI / 4, R = 13 - .6 * i, r = R - 2, proud = i % 2, cut = i ? 0 : 2.5
  box(i === 5 ? 'snailRear' : 'snailCoil:' + proud, 0, cy + r * sin(a) + cut * cos(a), cz - r * cos(a) + cut * sin(a),
   (i < 8 ? 12 : 15) + proud, 4, i ? round(.828 * R) : 6, {pitch: i * 45 - 135})
 }
 box('iron', 0, cy, cz, 11, 17, 8)
 box('iron', 0, cy, cz, 11, 8, 17)
 box('snailGlass', 0, cy, cz, 17, 6, 6)
 box('snailCollar', 0, 26.5, cz, 9, 2, 9)
 bone('lid', 0, 27.5, cz + 4, 'shell')
 box('snailLid', 0, 28.5, cz, 10, 2, 7)
 box('snailLid', 0, 28.5, cz, 7, 2, 10)
 bone('valve', 0, 30, cz, 'lid')
 box('steel', 0, 30, cz, 2, 2, 2)
 box('snailValve', 0, 31, cz, 7, 1, 5)
 box('snailValve', 0, 31, cz, 5, 1, 7)
 bone('pipe', 0, 22, cz + 9, 'shell')
 box('copper', 0, 22, cz + 9, 4, 4, 5, {pitch: 45})
 box('copper', 0, 25.5, cz + 11, 4, 4, 4)
 box('iron', 0, 28.5, cz + 11, 3, 2, 3)
 for (const i of [0, 1, 2]) {
  bone('smoke_' + i, 0, 31, cz + 11, 'pipe')
  box('steam', 0, 31, cz + 11, 3, 3, 3)
 }
}

const steam = [0, 1, 2].map(i => 'smoke_' + i)
const rad = PI / 180
// Travel of one foot segment along the floor: it stays behind for the share `duty` and is then drawn forward.
const gait = {reach: 2.6, duty: .5}
const glide = (u, i) => {
 const t = ((u - (foot.length - 1 - i) * .17) % 1 + 1) % 1, back = t < gait.duty
 const v = back ? t / gait.duty : (t - gait.duty) / (1 - gait.duty)
 return {z: gait.reach * (back ? v - .5 : .5 - smooth(v)), swell: back ? 0 : breath(v)}
}

export const motion = {
 clips: [
  {key: 'idle', length: 4.8, loop: true},
  // The molten foot flows a little on its own slag, so one wave covers more ground than its segments do.
  {key: 'crawl', length: 1.6, loop: true, travel: true, extra: paced(1.6, {reach: 12, duty: .67})},
  {key: 'simmer', length: 3, gesture: true}, hit, death(2.4)
 ],
 // Leans and stretches one stalk and keeps its lamp on the tip. `look` turns the lamp by itself.
 eye(p, s, {pitch = 0, roll = 0, tall = 1, look = []}) {
  const name = side(s), [x, y] = perch(s), up = (y - 14) * tall, out = x - s * 2.8
  const a = pitch * rad, b = roll * rad, rise = up * cos(a)
  p.turn('stalk_' + name, pitch, 0, roll)
  p.grow('stalk_' + name, 1, tall, 1)
  p.move('lamp_' + name, out * (cos(b) - 1) - rise * sin(b), out * sin(b) + rise * cos(b) - (y - 14), up * sin(a))
  p.turn('lamp_' + name, ...look)
 },
 idle(p, u) {
  foot.forEach((_, i) => {
   const k = breath(2 * u - i * .12)
   p.grow('skirt_' + i, 1 + .025 * k, 1 + .07 * k, 1)
  })
  const near = hold(u, .06, .14, .32, .42), far = hold(u, .5, .58, .74, .86)
  p.turn('neck', 2 * breath(2 * u), 4 * near - 4 * far)
  p.turn('head', 2 * wave(u, .1, 2), 12 * near - 10 * far, 3 * near - 3 * far)
  p.move('head', 0, .3 * breath(2 * u - .1))
  const dip = hold(u, .36, .42, .47, .6), peek = hold(u, .8, .85, .89, .97)
  motion.eye(p, -1, {
   pitch: 3 * wave(u, .15, 2), roll: 3 * wave(u, .1) + 4 * near, tall: 1 - .45 * peek,
   look: [4 * wave(u, .2, 2) - 8 * peek, 14 * hold(u, .1, .17, .3, .38) - 16 * hold(u, .6, .66, .72, .78)]
  })
  motion.eye(p, 1, {
   pitch: 3 * wave(u, .35, 2), roll: -3 * wave(u, .3) - 4 * far, tall: 1 - .5 * dip,
   look: [4 * wave(u, .45, 2) - 10 * dip, 12 * hold(u, .16, .22, .28, .34) - 18 * hold(u, .54, .6, .76, .84)]
  })
  const sigh = breath(2 * u - .2)
  p.move('shell', 0, .35 * sigh)
  p.turn('shell', .8 * wave(u, .2, 2), 0, .8 * wave(u, .1))
  const crack = hold(u, .64, .7, .72, .745)
  p.turn('lid', 9 * crack + 2.5 * breath(max(0, min(1, (u - .745) / .04))))
  p.turn('valve', 0, 20 * hold(u, .6, .68, .8, .95))
 },
 crawl(p, u) {
  const steps = foot.map((_, i) => glide(u, i))
  steps.forEach(({z, swell}, i) => {
   p.move('skirt_' + i, 0, 0, z)
   p.grow('skirt_' + i, 1 + .1 * swell, 1 + (i % 4 ? .21 : .24) * swell, 1)
  })
  p.move('neck', 0, .9 * steps[0].swell, .35 * steps[0].z - .5)
  p.turn('neck', 3 * wave(u, .2), 1.5 * wave(u, .1))
  p.move('head', 0, .3 * wave(u, .3), .4 * wave(u, .6))
  p.turn('head', -3 * wave(u, .25), 3 * wave(u, .2))
  for (const s of sides) motion.eye(p, s, {
   pitch: -4 + 9 * wave(u, s > 0 ? .3 : .42), roll: -s * 2 + 4 * wave(u, s > 0 ? .1 : .3), tall: 1 + .08 * wave(u, s > 0 ? .5 : .7),
   look: [-3 * wave(u, .4), 7 * wave(u, s > 0 ? .15 : .5)]
  })
  p.move('shell', 0, 1.2 * max(...steps.slice(1, 4).map(step => step.swell)), .2 * (steps[2].z + steps[3].z))
  p.turn('shell', 3 * wave(u, .62), 0, 2 * wave(u, .3))
  p.turn('lid', 1.5 + 1.5 * wave(u, .9))
  p.turn('pipe', 2.5 * wave(u, .8))
 },
 simmer(p, u) {
  const t = u * 3, build = smooth(u / .56) * (1 - smooth((u - .56) / .05)), shake = build ** 2
  const vent = hold(u, .55, .6, .78, .9), ease = hold(u, .64, .76, .86, 1), start = ring(t, 1.68, 2.4, 3.2)
  const rattle = wave(u, 0, 15), clack = wave(u, .3, 15)
  foot.forEach((_, i) => {
   p.grow('skirt_' + i, 1 + .03 * build + .05 * ease, 1 + .12 * build + .05 * shake * wave(u, i * .2, 15) - .12 * ease, 1)
  })
  p.move('neck', 0, .3 * build - .5 * ease, build)
  p.turn('neck', 3 * build - 3 * ease)
  p.move('head', 0, -.6 * build - .4 * ease, .8 * build)
  p.turn('head', -5 * build + 9 * start - 5 * ease, 2 * shake * clack, 2 * shake * rattle)
  for (const s of sides) motion.eye(p, s, {
   pitch: 8 * build - 12 * start - 8 * ease, roll: -s * (5 * build + 9 * ease) + 3 * shake * wave(u, s * .2, 15),
   tall: 1 - .3 * build + .3 * start - .16 * ease, look: [6 * build - 14 * ease, -s * 10 * build]
  })
  p.move('shell', 0, 1.4 * build + .4 * shake * abs(rattle) - 1.3 * start - .5 * ease)
  p.turn('shell', 1.5 * shake * clack - 3.5 * start, 0, 3.4 * shake * rattle)
  p.turn('lid', 17 * shake * breath(7.5 * u) + 3 * vent * breath(9 * u))
  p.turn('valve', 0, 150 * smooth(u / .56) * (1 - smooth((u - .57) / .28)))
  p.turn('pipe', 2 * shake * rattle - 5 * start)
  puffs(p, steam, u, {cycles: 5, strength: 1.3 * vent, travel: [0, 16, 5]})
 },
 hit(p, u) {
  const k = smooth(u / .3) * (1 - smooth((u - .38) / .62)), t = u * .4
  p.move('neck', 0, .2 * k, 1.9 * k)
  p.turn('neck', 4 * k)
  p.move('head', 0, .2 * k, 1.1 * k)
  p.turn('head', 5 * k)
  for (const s of sides) motion.eye(p, s, {pitch: 16 * k, roll: -s * 6 * k, tall: 1 - .55 * k, look: [-6 * k, -s * 8 * k]})
  p.move('skirt_0', 0, 0, 1.2 * k)
  foot.forEach((_, i) => p.grow('skirt_' + i, 1 + .03 * k, 1 + (i ? .06 : .16) * k, 1))
  p.move('shell', 0, .4 * k, .8 * k)
  p.turn('shell', 5 * k, 0, 3 * ring(t, 0, 5, 7))
  p.turn('lid', 9 * hold(u, .1, .4, .5, .9))
 },
 death(p, u) {
  const t = u * 2.4, gasp = hold(u, 0, .16, .2, .34), melt = smooth((u - .2) / .5), slide = smooth((u - .2) / .2), sink = smooth((u - .26) / .28)
  const fall = drop((u - .3) / .2), clank = ring(t, 1.2, 2.6, 5), lean = fall * 20 - 6 * abs(clank)
  foot.forEach(({z}, i) => {
   p.move('skirt_' + i, 0, 0, .06 * melt * (z - 2))
   p.grow('skirt_' + i, 1 + .24 * melt - .03 * gasp, 1 - .36 * melt + .08 * gasp, 1 + .1 * melt)
  })
  p.grow('belly', 1 + .2 * melt, 1 - .36 * melt, 1)
  p.move('neck', 0, 1.6 * gasp - 2.2 * sink, -2 * slide)
  p.turn('neck', 6 * gasp)
  p.move('head', 0, .6 * gasp - 4.5 * sink, -3 * slide)
  p.turn('head', 8 * gasp - 5 * clank, 0, 0)
  for (const s of sides) {
   const slump = smooth((u - (s > 0 ? .36 : .42)) / .3) ** 1.6, slack = 7 * ring(t, s > 0 ? 1.55 : 1.7, 2.5, 6)
   motion.eye(p, s, {
    pitch: 6 * gasp, roll: -s * ((s > 0 ? 106 : 112) * slump + 4 * gasp - abs(slack)), tall: 1 + .2 * gasp,
    look: [6 * gasp, 0, -s * (90 * slump - abs(slack))]
   })
   p.move('stalk_' + side(s), s * 1.2 * slump, .8 * slump)
  }
  p.move('shell', 0, .7 * gasp + .3 * fall)
  p.turn('shell', 0, 0, lean)
  p.move('lid', -4 * smooth((u - .5) / .14), 0)
  p.turn('lid', 0, 0, 24 * smooth((u - .52) / .14))
 }
}
