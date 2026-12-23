import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {addStyles, tone, noise, cluster, border, runs} from '../paint.mjs'

// The courier's race motorbike: a long, low endurance racer built around a stove.
// A stepped orange fairing carries the aurora porthole, the raked fork and the two
// rear shocks are telescopes that really slide, a brass flywheel turns on the drive
// side, and two mail bags hang beside the tail cowl that hides the booster.
const {sin, cos, PI, abs, max, min, floor} = Math

// Paints of its own. Side 0 looks to -X, 1 to the front, 2 to +X, 3 to the back.
const eye = ['..####..', '.#oooo#.', '#oooooo#', '#oooooo#', '#oooooo#', '.#oooo#.', '..####..']
const seven = ['###', '..#', '.#.', '.#.']
function enamel(f, level = 3) {
 const {x, y, W, H, side} = f, n = cluster(f, 7)
 return tone('cloth', level + (side === 4 || side < 4 && y === 0 ? 1 : 0) - (side === 5 || side < 4 && y === H - 1 && H > 2 ? 1 : 0) + (n > .84 ? 1 : n < .12 ? -1 : 0))
}
const rivet = ({x, y, W, H}) => Math.min(W, H) > 3 && (x === 0 || x === W - 1) && (y === 0 || y === H - 1)
// Orange enamel with one brass rivet in each corner and a white racing stripe
// between black lines down the middle of every top face.
function skin(f, part) {
 const {x, W, side} = f, from = abs(x + .5 - W / 2)
 if (side === 4 && part !== 'plain' && W > 4) {
  if (from < (W % 2 ? 1 : 1.1)) return tone('fur', 5 + (noise(x, f.y, 3) > .7 ? 1 : 0))
  if (from < (W % 2 ? 2 : 2.1)) return tone('black', 2)
 }
 return rivet(f) ? tone('brass', 3) : enamel(f)
}
addStyles({
 moto_skin: skin,
 // The same enamel outside, soot inside: the argument is the face that looks in.
 moto_bin: (f, inner) => f.side === Number(inner) ? tone('black', 1 + (cluster(f) > .7 ? 1 : 0)) : skin(f),
 // The face: a round aurora window in a brass ring.
 moto_eye(f) {
  const {x, y, side} = f
  if (side !== 1) return skin(f, 'plain')
  const cell = eye[y]?.[x]
  if (cell === '.') return tone('black', 2 + (y < 2 ? 1 : 0))
  if (cell === '#') return tone('brass', (x + y) % 3 === 0 ? 4 : y < 2 || x === 0 ? 3 : 2)
  if (x === 2 && y === 2 || x === 3 && y === 1) return tone('snow', 4)
  const curtain = Math.sin(x * 1.3 + y * .5) * .8
  return tone('glow', 1.4 + y * .45 + curtain)
 },
 // A race number on a white roundel.
 moto_seven(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return skin(f, 'plain')
  const cx = x + .5 - W / 2, cy = y + .5 - H / 2, digit = seven[y - Math.floor((H - 4) / 2)]?.[x - Math.floor((W - 3) / 2)]
  if (digit === '#') return tone('black', 1)
  return cx * cx / 11 + cy * cy / 8 < 1 ? tone('fur', y < H / 2 ? 6 : 5) : rivet(f) ? tone('brass', 3) : enamel(f)
 },
 moto_fin: f => tone('strap', (f.side === 4 ? 3 : f.side === 5 ? 0 : 3) + runs(f)),
 moto_coil(f) {
  const {side, x, y} = f
  if (side === 1 || side === 3) return tone('strap', 2 + runs(f))
  const [along, across] = side > 3 ? [y, x] : [x, y]
  return (along + (across && side > 3 ? 1 : 0)) % 2 ? tone('strap', 0) : tone('brass', 3 + (side === 4 || across === 0 ? 1 : 0) - (side === 5 ? 1 : 0))
 },
 moto_chain(f) {
  const along = f.side > 3 ? f.y : f.x
  return along % 2 ? tone('strap', 0) : tone('brass', 1 + (f.side === 4 ? 1 : 0))
 },
 // A cast race wheel: a rim, four spokes and dark gaps. One spoke is white.
 moto_spoke(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('strap', 1 + runs(f))
  const dx = abs(x + .5 - W / 2), dy = abs(y + .5 - H / 2)
  if (dx < .6) return y < H / 2 ? tone('fur', 6) : tone('cloth', 3)
  if (dy < .6) return tone('cloth', 4)
  if (max(dx, dy) > W / 2 - 1) return tone('cloth', 3 + (y < H / 2 ? 1 : 0))
  return tone('black', dx + dy > 3 ? 1 : 0)
 },
 moto_rotor(f) {
  const {x, y, side} = f
  if (side !== 0 && side !== 2) return tone('snow', 1 + runs(f))
  return (x + 2 * y) % 5 === 0 ? tone('strap', 1) : tone('snow', 2 + (y < 2 ? 1 : 0))
 },
 // Nose cheeks: orange over a black lower edge.
 moto_cheek(f) {
  const {side, y, H} = f
  if (side === 0 || side === 2) return y === H - 1 ? tone('black', 2) : y === H - 2 ? tone('fur', 5) : skin(f, 'plain')
  return skin(f, 'plain')
 },
 // A rev counter for the rider: one lit bar that ends in the red.
 moto_dash(f) {
  const {x, y, W, side} = f
  if (side !== 3) return tone('strap', 2 + runs(f))
  if (x === 0 || x === W - 1) return tone('brass', y ? 2 : 3)
  return y ? tone('strap', x % 2) : x === W - 2 ? tone('cloth', 4) : tone('glow', x)
 },
 // Tail walls: a black wedge and a white line climb toward the tail lamp.
 moto_tail(f, inner) {
  const {side, x, y, W} = f
  if (side === Number(inner)) return tone('black', 1 + (cluster(f) > .7 ? 1 : 0))
  if (side !== 0 && side !== 2) return skin(f, 'plain')
  const back = side === 0 ? W - 1 - x : x, line = 4 - floor(back / 3)
  return y > line ? tone('black', 2 + (y === line + 1 ? 1 : 0)) : y === line ? tone('fur', 6) : enamel(f)
 },
 moto_hump(f) {
  const {side, y, H} = f
  if (side > 3 || side === 1 || y < H - 1) return skin(f, 'plain')
  return tone('fur', 6)
 },
 // A brass saddle with the slot that the finish banner rises through.
 moto_slot(f) {
  const {x, y, W, side} = f
  if (side === 4 && y === 1 && x > 0 && x < W - 1) return tone('black', 1)
  return tone('brass', side === 4 ? y ? 3 : 4 : side === 5 ? x % 3 ? 1 : 0 : x === 0 || x === W - 1 ? 3 : 2)
 },
 moto_flap(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return tone('walrus', 3 + (noise(x, y, side) > .7 ? 1 : 0) - (side === 5 ? 2 : 0))
  if ((side === 0 || side === 2) && x === 3) return tone('brass', y ? 2 : 4)
  return tone('walrus', y === H - 1 ? 1 : 3)
 },
 // A leather mail bag with a flap, a strap and an envelope on the outside.
 moto_bag(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('walrus', 1 + (side === 4 ? 2 : 0) + (noise(x, y, side) > .7 ? 1 : 0) - (side === 5 ? 1 : 0))
  if (y === H - 1 || x === 0 || x === W - 1) return tone('walrus', y === H - 1 ? 0 : 1)
  if (y > 1 && y < 4 && x > 0 && x < W - 1) return x === 2 && y === 2 ? tone('cloth', 3) : tone('fur', y === 2 ? 6 : 5)
  return tone('walrus', 2 + (noise(x, y, side + 9) > .72 ? 1 : 0))
 },
 // Chevrons that meet on the middle line of the two tail doors.
 moto_door(f, s) {
  const {x, y, W, H, side} = f
  if (side !== 3) return side === 1 ? tone('black', 1 + runs(f)) : enamel(f)
  const from = s === '1' ? W - 1 - x : x
  return ((y - from) % 4 + 4) % 4 < 2 ? tone('cloth', 3 + (y === 0 ? 1 : 0)) : tone('fur', 5 - (y === H - 1 ? 1 : 0))
 }
})

// The fork leans back by this angle; `head` is a point on its axis, t units up from the axle.
const rake = 22, front = -13, rear = 12, tilt = rake * PI / 180
const head = t => [5 + t * cos(tilt), front + t * sin(tilt)]
const onFork = (x, t) => [x, ...head(t)]
let addBone

export const spec = {
 bike: true, health: 26, collision: {width: .8, height: 1.3}, yaw: .9, pitch: .2,
 story: 'A narrow snow motorbike for the courier run. Its stove tank carries an aurora porthole for a headlight, and the striped tail cowl folds open for a booster when the trail runs straight.',
 bodyPivot: [0, 8, 0], seat: [0, 13.5, 4.5], center: 9,
 wheels: {
  front: {z: front, d: 10, w: 3, disc: 'moto_spoke', cap: 2, trim(box, [x, y, z]) {
   for (const s of sides) box('moto_rotor', x + s, y, z, 1, 4, 4)
  }},
  rear: {z: rear, d: 10, w: 4, disc: 'moto_spoke', trim(box, [x, y, z]) {
   box('brass', x + 2.5, y, z, 1, 4, 4)
   box('brass', x + 2.5, y, z, 1, 4, 4, {pitch: 45})
  }}
 },
 fork: {pivot: onFork(0, 12), build(box, beam) {
  for (const s of sides) {
   beam('steel', onFork(s * 2.5, -.5), onFork(s * 2.5, 7.5), 1, 1)
   box('brass', s * 2.5, 5, front, 1, 2, 2)
   box('brass', s * 2.5, 6.6, front + 1.9, 2, 2, 1, {pitch: rake})
  }
  for (const [a, paint] of [[42, 'moto_skin'], [6, 'moto_skin'], [-30, 'moto_skin']]) {
   const t = a * PI / 180
   box(paint, 0, 5 + 6 * cos(t), front + 6 * sin(t), 4, 1, 4, {pitch: a})
  }
  addBone('stem', ...onFork(0, 12), 'fork')
  for (const s of sides) {
   beam('brass', onFork(s * 2.5, 7), onFork(s * 2.5, 13), 2, 2)
   beam('iron', [s * 2, 17.8, -8], [s * 5.6, 19.2, -7.4], 1, 1)
   beam('seat', [s * 5, 19.3, -7.5], [s * 8, 18.8, -6.3], 2, 2)
   beam('steel', [s * 4.6, 19.1, -8.9], [s * 7.6, 18.7, -8.4], 1, 1)
  }
  box('iron', ...onFork(0, 8.2), 7, 1, 3, {pitch: rake})
  box('iron', ...onFork(0, 12.6), 7, 1, 3, {pitch: rake})
  box('brass', 0, 17.6, -8.6, 3, 1, 2, {pitch: rake})
 }},
 boost: {by: 14.5, bz: 14, small: true}, hatch: {build(bone, box) {
  for (const s of sides) {
   bone('hatch_' + side(s), s * 4, 14.5, 18, 'body')
   box('moto_door:' + s, s * 2, 14.5, 18.5, 4, 6, 1)
  }
 }},
 doors(p, open) {
  for (const s of sides) p.turn('hatch_' + side(s), 0, s * 115 * open)
 },
 exhaust: [-5, 7, 18], exhaustTravel: [0, 7, 6],
 mast: {at: [-2.5, 13.5, 9], pole: 5, w: 4, h: 4},
 tray: {hinge: [0, 16.5, 1], at: [0, 14, -2], size: 3, rise: 4, toss: [0, 8, -20], build(box) {
  box('moto_skin', 0, 17, -2, 8, 1, 6)
  box('brass', 0, 18, -3, 2, 1, 2)
 }},
 trim: {at: [4, 6.2, 0], axis: 'pitch', build(box) {
  for (let i = 0; i < 8; i++) {
   const a = i * PI / 4
   box(i ? 'brass' : 'vane', 4.5, 6.2 + 3 * cos(a), 3 * sin(a), 1, 1, 3, {pitch: i * 45})
  }
  box('moto_spoke', 4, 6.2, 0, 1, 5, 5)
  box('brass', 4.5, 6.2, 0, 1, 2, 2)
 }},
 extra(bone, box, beam) {
  addBone = bone
  bone('stand', 4.5, 5.5, 4, 'body')
  beam('iron', [4.5, 5.5, 4], [4.5, 5.5, 9], 1, 1)
  box('brass', 4.5, 5.5, 9.5, 2, 1, 1)
 }
}

// Swing arm, chain, coil springs and rear guard: they stay level with the wheel.
export function axles(box, beam) {
 for (const s of sides) {
  beam('iron', [s * 3.5, 6.4, 4], [s * 3.5, 5, rear + .5], 1, 2)
  box('brass', s * 4, 5, rear, 1, 2, 2)
  beam('moto_coil', [s * 3.5, 6, 9.6], [s * 3.5, 10.6, 7.8], 2, 2)
 }
 box('moto_chain', 2.5, 7.5, 8, 1, 1, 9, {pitch: 2})
 box('moto_chain', 2.5, 2.9, 8, 1, 1, 9, {pitch: 8})
 for (const a of [62]) {
  const t = a * PI / 180
  box('moto_skin', 0, 5 + 6.4 * cos(t), rear - 6.4 * sin(t), 4, 1, 4, {pitch: -a})
 }
}
export function body(box, beam) {
 // Frame: a head tube, two spars down to the swing arm and a rear subframe.
 box('iron', ...onFork(0, 10.4), 3, 4, 3, {pitch: rake})
 for (const s of sides) {
  beam('iron', [s * 3.5, 14, -8], [s * 3.5, 7.4, 4], 1, 2)
  beam('iron', [s * 2.5, 9, 3], [s * 2.5, 12, 11], 1, 1)
  beam('steel', [s * 3.5, 9, 8.4], [s * 3.5, 12.6, 7], 1, 1)
 }
 // Engine: crankcase, finned cylinder, brass intakes.
 box('stove', 0, 6.2, .5, 6, 5, 8)
 box('iron', 0, 10.6, -3.4, 4, 5, 4, {pitch: -14})
 for (let i = 0; i < 3; i++) box('moto_fin', 0, 9 + 1.75 * i, -3 - .44 * i, 6, 1, 6, {pitch: -14})
 for (const s of sides) box('brass', s * 1.5, 11, .8, 2, 2, 3)
 box('chevron', 0, 2.9, 0, 5, 2, 8)
 box('brass', -3.5, 6.2, 0, 1, 4, 4)
 for (const s of sides) box('brass', s * 5, 7.4, 5, 3, 1, 1)
 // Exhaust along the right side.
 beam('brass', [-1.5, 10, -6.4], [-2.6, 5, -6.4], 2, 2)
 beam('brass', [-2.6, 5, -6.4], [-4, 3.4, -2.5], 2, 2)
 beam('brass', [-4, 3.4, -2.5], [-4.5, 4.2, 6], 2, 2)
 beam('steel', [-4.5, 4.2, 6], [-5, 6.8, 16], 3, 3)
 beam('brass', [-5, 6.7, 15.6], [-5, 7.1, 17.4], 2, 2)
 // Fairing: the porthole, cheeks that step back from it, a beak over the wheel
 // and side panels that run down to the engine.
 box('moto_eye', 0, 16.5, -18.5, 8, 7, 2)
 box('moto_skin', 0, 16.5, -15, 8, 6, 5)
 for (const s of sides) {
  box('moto_cheek', s * 4.5, 16, -14.5, 1, 5, 6)
  box('moto_seven', s * 4.5, 14.5, -8, 1, 6, 7)
  box('moto_cheek', s * 4.5, 9.6, -6.5, 1, 4, 6)
 }
 box('moto_skin', 0, 12.7, -18.8, 4, 1, 5, {pitch: 4})
 // Windscreen between two brackets over a small dashboard.
 box('ice', 0, 21.4, -14.8, 6, 1, 7, {pitch: -38})
 for (const s of sides) box('moto_skin', s * 3.5, 20.3, -15.8, 1, 1, 4, {pitch: -38})
 box('moto_dash', 0, 20.5, -12.5, 6, 2, 2)
 // Tank: a well for the item tray with stepped ends and knee pads.
 for (const s of sides) box('moto_bin:' + (s > 0 ? 0 : 2), s * 3.5, 14.5, -2, 1, 4, 6)
 box('moto_bin:3', 0, 14.5, -4.5, 6, 4, 1)
 box('moto_bin:1', 0, 14.5, .5, 6, 4, 1)
 box('gloom', 0, 13, -2, 6, 1, 4)
 box('moto_skin', 0, 14, -6, 6, 3, 2)
 box('moto_skin', 0, 14.5, 2, 6, 4, 2)
 for (const s of sides) box('seat', s * 3.5, 14.5, 1.5, 1, 3, 3)
 // Seat and the hump that hides the banner mast.
 box('seat', 0, 12.5, 5, 6, 2, 6)
 box('moto_hump', 0, 13.8, 9, 8, 6, 2)
 box('seat', 0, 14.8, 7.5, 6, 3, 1)
 for (const s of sides) box('louvre', s * 3, 10, 5, 1, 4, 5)
 // Tail cowl: side walls with a sweep, a crown that rises to the lamp.
 for (const s of sides) box('moto_tail:' + (s > 0 ? 0 : 2), s * 3.5, 14.5, 14, 1, 6, 8)
 box('moto_bin:5', 0, 17, 14, 6, 1, 8)
 box('moto_bin:4', 0, 12, 14, 6, 1, 8)
 box('moto_bin:3', 0, 14.5, 10.5, 6, 4, 1)
 box('moto_skin', 0, 17.9, 13, 6, 1, 11, {pitch: -4})
 box('moto_slot', 0, 18.05, 9, 8, 1, 3)
 box('lamp', 0, 18.1, 18.6, 4, 1, 1)
 for (const s of sides) {
  box('moto_bag', s * 5, 11, 13, 2, 5, 6)
  box('moto_flap', s * 5.5, 13, 13, 2, 2, 7)
 }
}

// Clips of its own. The bike rides on real telescopes: `ride` sinks the head onto
// the fork by `f` and the tail onto the rear shocks by `b`, `bars` steers about
// the raked fork axis, `tip` leans the bike over on the edge of its tires.
export function clips(tools) {
 const {
  wave, bump, slide, stay, spring, ease, roll, travel, spinTrim, exhaust, quiet, smoke, about, doors, deploy, flag, reach, recoil, front: fore, rear: aft
 } = tools
 const deg = 180 / PI, sag = sin(tilt) / cos(tilt), base = 17
 const ride = (p, f, b) => {
  const pitch = (b - f) / base
  p.turn('body', pitch * deg)
  p.move('body', 0, -(f + b) / 2, -f * sag - 8 * pitch)
  p.move('stem', 0, -f, -f * sag)
 }
 const bars = (p, angle) => {
  const a = angle / deg, c = cos(a), s = sin(a), uy = cos(tilt), uz = sin(tilt)
  p.turn('fork', Math.atan2(uy * uz * (1 - c), c + uz * uz * (1 - c)) * deg, Math.asin(uy * s) * deg, Math.atan2(uz * s, c) * deg)
 }
 const tip = (p, angle) => {
  p.turn('lean', 0, 0, angle)
  p.move('lean', 0, 2 * sin(abs(angle) / deg))
 }
 // Yaw about the front contact patch: the tail steps out, the front wheel stays.
 const swing = (p, angle) => {
  p.turn('heart', 0, angle)
  p.move('heart', -front * sin(angle / deg), 0, front - front * cos(angle / deg))
 }
 const prop = (p, down) => p.turn('stand', 56 * down, 0, 14 * down)
 // One parabola of flight between two times.
 const arc = (t, from, to) => t <= from || t >= to ? 0 : 4 * (t - from) * (to - t) / (to - from) ** 2
 return {
  steer(p, u, d) {
   tip(p, -13 * d)
   bars(p, -8 * d)
  },
  // A slide like on a dirt oval: the tail hangs out, the bike leans in and the
  // front wheel pulls it deeper into the turn.
  drift(p, u, d) {
   const sway = wave(u, 0, 1), late = wave(u, .12, 1)
   p.turn('heart', 0, -22 * d - 2 * d * sway)
   tip(p, -17 * d - 1.2 * d * late)
   bars(p, -13 * d - 2.5 * d * late)
   smoke(p, u, 4, 1, 'smoke')
  },
  surge(p) { ride(p, -.35, .45) },
  brake(p) { ride(p, .7, -.25) },
  // Three revs on the lights. Then the clutch bites: the tail squats and steps
  // out once while the rear tire spins up.
  start(p, u) {
   const t = u * 3, rev = bump(t, .4, .3) + bump(t, 1.2, .3) + bump(t, 2, .3) + stay(t, 2.25, 2.5, 2.85, 3)
   const load = stay(t, 2.2, 2.55, 2.65, 3), step = 5 * stay(t, 2.35, 2.6, 2.65, 3)
   ride(p, -.4 * load, .6 * load)
   swing(p, step)
   bars(p, -step)
   spinTrim(p, 360 * t + 540 * (slide(t, .15, .75) + slide(t, .95, 1.55) + slide(t, 1.75, 2.35)) + 1080 * max(0, (t - 2.3) / .7) ** 2)
   exhaust(p, u, 9, .8 + .7 * rev)
   roll(p, -720 * max(0, (t - 2.3) / .7) ** 2, aft)
   smoke(p, u, 6, stay(t, 2.4, 2.6, 2.85, 3))
  },
  boost(p, u) {
   const t = u * 1.6, fire = stay(t, .3, .5, 1, 1.3)
   deploy(p, {open: stay(t, 0, .24, 1.32, 1.58), out: stay(t, .1, .38, 1.1, 1.4)})
   ride(p, -.4 * fire, .5 * fire)
  },
  nitro(p, u) {
   const t = u * 3, stage = stay(t, .5, .8, 2.36, 2.64), fins = stay(t, .66, 1.04, 2.02, 2.4)
   deploy(p, {open: stay(t, 0, .24, 2.72, 2.98), out: stay(t, .1, .38, 2.52, 2.8)})
   p.move('nitro', 0, 0, 4 * stage)
   p.turn('fin_left', 0, 0, -152 * fins)
   p.turn('fin_right', 0, 0, 152 * fins)
   const lit = stay(t, .3, .5, 2.3, 2.6), blast = stay(t, .8, 1, 2.1, 2.4)
   ride(p, -.25 * lit - .25 * blast, .3 * lit + .25 * blast)
  },
  // Two flat spins on the rear tire. The bike leans in, the bars hang on the
  // lock, then it stands up, rocks over once and is still.
  spin(p, u) {
   const t = u * 1.4, load = stay(t, 0, .28, .72, 1.12)
   p.turn('heart', 0, -720 * slide(t, 0, 1.26))
   tip(p, -14 * load + 3 * stay(t, .92, 1.14, 1.16, 1.4))
   bars(p, 24 * stay(t, .04, .32, .8, 1.2))
   ride(p, .4 * load, .2 * load)
   roll(p, -360 * slide(t, 0, 1.3), fore)
   smoke(p, u, 5, 1.1 * stay(t, 0, .15, .9, 1.3))
   quiet(p)
  },
  // Thrown over once. The wheels hang out in the air, the tail lands first.
  launch(p, u) {
   const t = u * 1.8, air = arc(t, 0, .78), hop = arc(t, .78, 1.1)
   about(p, 'heart', [0, 9, 0], -360 * ease((t - .02) / .74))
   p.move('heart', 0, 20 * air + 1.6 * hop)
   ride(p, -.6 * air - spring(t, .8, {depth: 1.1, rate: 2.2}) - .5 * hop - spring(t, 1.12, {depth: .6, rate: 2.4}),
    -.6 * air - spring(t, .78, {depth: .9, rate: 2.2}) - .5 * hop - spring(t, 1.1, {depth: .5, rate: 2.4}))
   tip(p, 5 * stay(t, .8, 1, 1.02, 1.3) - 2 * stay(t, 1.18, 1.42, 1.44, 1.74))
   bars(p, 16 * stay(t, .05, .3, .5, .75) - 7 * stay(t, .82, 1.02, 1.04, 1.36))
   roll(p, -360 * slide(t, 0, 1.6))
   exhaust(p, u, 6, 1.3 * stay(t, 0, .1, 1.2, 1.7))
   smoke(p, u, 5, 1.1 * stay(t, .78, .84, 1, 1.35))
  },
  // The tail steps out twice about the front wheel and the bars catch it.
  slip(p, u) {
   const t = u * 1.2, fade = (1 - ease(t / 1.2)) * slide(t, 0, .24)
   const sway = 24 * sin(2 * PI * t * 1.45) * fade, lag = 24 * sin(2 * PI * max(0, t - .06) * 1.45) * fade
   swing(p, sway * .8)
   tip(p, lag * .4)
   bars(p, -lag * .9)
   roll(p, -360 * slide(t, 0, 1.2))
   smoke(p, u, 4, fade)
   quiet(p)
  },
  // A nose hit: the fork takes it, the tail kicks up over the front wheel and
  // drops back onto the rear shocks.
  bump(p, u) {
   const t = u * .8, push = t < .14 ? sin(PI / 2 * t / .14) : 1 - slide(t, .16, .66), kick = arc(t, .02, .42)
   about(p, 'heart', [0, 0, front], -6.5 * kick)
   p.move('heart', 0, 0, 2.6 * push)
   ride(p, 1.2 * stay(t, 0, .1, .14, .44), -.4 * kick - spring(t, .42, {depth: .8, rate: 2.6}))
   roll(p, 30 * push, fore)
   bars(p, 9 * stay(t, 0, .12, .2, .6))
   exhaust(p, u, 2, 1.2 * (1 - slide(t, .3, .7)))
  },
  // A crouch on the lip, a small whip at the top, tail down first, then the nose.
  ramp_jump(p, u) {
   const t = u * 1.4, air = arc(t, .14, .96), nose = 9 * stay(t, .06, .32, .4, .84) + 4 * stay(t, .66, .9, .96, 1.12)
   p.turn('heart', nose)
   p.move('heart', 0, 11 * air + max(0, rear * sin(nose / deg)))
   ride(p, .7 * stay(t, 0, .08, .1, .22) - .6 * stay(t, .14, .3, .9, 1.1) - spring(t, 1.08, {depth: .9, rate: 2.4}),
    .8 * stay(t, 0, .1, .14, .26) - .6 * stay(t, .16, .32, .86, .96) - spring(t, .96, {depth: .9, rate: 2.4}))
   p.turn('lean', 0, 0, 9 * stay(t, .2, .5, .54, .92))
   bars(p, -12 * stay(t, .24, .54, .58, .94))
   travel(p, u, 'ramp_jump')
   spinTrim(p, 1080 * u)
   smoke(p, u, 5, 1.1 * stay(t, .94, 1, 1.1, 1.35))
   exhaust(p, u, 4, 1)
  },
  // Set down from above on both wheels, one low hop, one shrug of the bars.
  respawn(p, u) {
   const t = u * 2, fall = t < .56 ? 18 * (1 - (t / .56) ** 2) : 0, hop = arc(t, .56, .86)
   p.move('heart', 0, fall + 1.6 * hop)
   const hang = .6 * (1 - slide(t, .46, .58)) + .4 * hop
   ride(p, -hang - spring(t, .56, {depth: 1.1, rate: 2.2}) - spring(t, .86, {depth: .5, rate: 2.4}),
    -hang - spring(t, .56, {depth: .8, rate: 2.2}) - spring(t, .86, {depth: .4, rate: 2.4}))
   tip(p, 4 * stay(t, .6, .82, .84, 1.16) - 1.6 * stay(t, 1, 1.26, 1.28, 1.6))
   bars(p, -8 * stay(t, .62, .86, .9, 1.3))
   spinTrim(p, 720 * slide(t, 0, 1.9))
   smoke(p, u, 4, 1.2 * stay(t, .54, .6, .75, 1.1))
   exhaust(p, u, 4, .9)
  },
  // Parked for a look: the kickstand drops, the bike settles on it with the bars
  // turned in, the tail opens and shows the booster, then it all folds away.
  show_off(p, u) {
   const t = u * 2.6, lean = stay(t, .3, .66, 2.02, 2.36)
   prop(p, stay(t, 0, .36, 2.28, 2.6))
   tip(p, -6 * lean - .7 * stay(t, .56, .7, .72, .92))
   bars(p, -16 * stay(t, .34, .78, 1.94, 2.36))
   doors(p, stay(t, .6, .92, 1.84, 2.16))
   p.move('booster', 0, 0, reach * .8 * stay(t, .84, 1.2, 1.5, 1.86))
   const rev = stay(t, 1, 1.25, 1.4, 1.7)
   spinTrim(p, 1080 * u + 720 * slide(t, .95, 1.75))
   exhaust(p, u, 8, .8 + .8 * rev)
  },
  // The banner goes up while the bike weaves once to each side of the road.
  finish(p, u) {
   const t = u * 3, weave = stay(t, .3, .9, 1, 1.6) - stay(t, 1.3, 1.95, 2.05, 2.75)
   flag(p, t, {up: stay(t, .05, .85, 2.15, 2.95), open: stay(t, .7, 1.15, 1.82, 2.27), flutter: stay(t, .95, 1.3, 1.6, 2)})
   tip(p, 8 * weave)
   p.turn('heart', 0, 4 * weave)
   bars(p, 4 * (stay(t, .2, .8, .9, 1.5) - stay(t, 1.2, 1.85, 1.95, 2.65)))
   travel(p, u, 'finish')
   spinTrim(p, 2160 * u)
   exhaust(p, u, 9, 1.2)
  },
  // A knock from the side: the bike rocks over and the fork gives.
  hit(p, u) {
   const k = recoil(u)
   tip(p, 7 * k)
   ride(p, .5 * k, .3 * k)
   bars(p, -9 * k)
   p.move('heart', 0, 0, k)
   quiet(p)
  },
  // The engine coughs twice and dies, the bike rolls on without drive, loses its
  // balance and drops on its side. It bounces once, the front wheel falls to the
  // lock and spins down, one tail door drops open.
  death(p, u) {
   const t = u * 2.4, hitAt = 1.05
   const fall = 84.6 * max(0, min(1, (t - .4) / (hitAt - .4))) ** 2.4
   const lean = fall - 3 * stay(t, .15, .42, .42, .7) - 8 * arc(t, hitAt, 1.36) - 2 * arc(t, 1.36, 1.54)
   p.turn('lean', 0, 0, lean)
   p.move('lean', 0, 2 * sin(min(90, abs(lean)) / deg))
   // It coasts a hand's width; in the air the wheels keep that speed and lose it.
   let spun = 0
   for (let x = 0; x < t; x += .01) spun += .01 * (90 * slide(x, .05, .7) + 330 * slide(x, .6, 1)) * (1 - slide(x, 1.05, 2.35))
   p.move('heart', 0, 0, -4 * slide(t, .1, 1.3))
   roll(p, -spun)
   const cough = bump(t, .1, .1) + bump(t, .34, .12)
   ride(p, .6 * cough * .5 - spring(t, hitAt, {depth: .5, rate: 2.4}), .5 * cough - spring(t, hitAt, {depth: .4, rate: 2.4}))
   bars(p, -6 * stay(t, .2, .5, .6, .9) + 24 * slide(t, .8, 1.3) - 5 * arc(t, 1.3, 1.6))
   spinTrim(p, 200 * slide(t, 0, .22) + 160 * slide(t, .24, .5) + 90 * slide(t, .6, 1.5))
   p.turn('hatch_right', 0, -(123 * ease((t - hitAt) / .3) - 16 * arc(t, hitAt + .3, 1.62)))
   prop(p, .3 * slide(t, hitAt - .06, 1.3) - .08 * arc(t, 1.3, 1.6))
   exhaust(p, u, 5, 1.5 * min(1, cough) + 1.2 * stay(t, 1.05, 1.25, 1.6, 2.3))
   return slide(fall, 12, 40)
  }
 }
}
