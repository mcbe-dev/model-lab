// Snow Crawler: a stove on two caterpillar tracks with a plough blade on push arms.
import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {hit, death} from '../moves.mjs'
import {addStyles, tone, noise, cluster, border, runs} from '../paint.mjs'
import {ease, slide, stay, spring} from './parts.mjs'

const {sin, cos, asin, atan2, hypot, floor, abs, max, min, PI} = Math
const degrees = a => a * 180 / PI

// The belt. Its path is a stadium: a run on the ground, half a turn around the
// sprocket, a run on top and half a turn around the idler. All four stretches are
// equally long, so one lap turns the sprocket exactly twice. Sixteen cleats sit
// eight to a turn, which puts one sprocket tooth on every joint.
const R = 4, stretch = PI * R, lap = 4 * stretch, count = 16, pitch = lap / count
const axle = {x: 8, y: 5.5, z: 1}
const front = axle.z - stretch / 2, rear = axle.z + stretch / 2
// Position and angle of a cleat after some distance. The distance grows the way the
// belt runs while the machine drives forward: back along the ground, up at the rear.
// `sag` lets the upper run hang down between its two wheels.
function track(distance, sag = 0) {
 const laps = floor(distance / lap), way = distance - laps * lap, turn = -360 * laps
 const part = min(3, floor(way / stretch)), along = way - part * stretch, a = along / R
 if (part === 0) return {y: axle.y - R, z: front + along, angle: turn - 180}
 if (part === 1) return {y: axle.y - R * cos(a), z: rear + R * sin(a), angle: turn - 180 - degrees(a)}
 if (part === 3) return {y: axle.y + R * cos(a), z: front - R * sin(a), angle: turn - 360 - degrees(a)}
 const share = along / stretch, slope = sag * PI / stretch * cos(PI * share)
 return {y: axle.y + R - sag * sin(PI * share), z: rear - along, angle: turn - 360 + degrees(atan2(-slope, 1))}
}
const seat = i => (i + .5) * pitch

// Points of the blade linkage as [y, z], seen from the side.
const spin = ([y, z], pitch) => {
 const a = pitch * PI / 180
 return [y * cos(a) - z * sin(a), z * cos(a) + y * sin(a)]
}
const add = (a, b) => [a[0] + b[0], a[1] + b[1]], from = (a, b) => [a[0] - b[0], a[1] - b[1]]
const slopeOf = (a, b) => degrees(atan2(b[0] - a[0], a[1] - b[1]))
const toward = (a, b, d) => { const k = d / hypot(...from(b, a)); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] }
const carry = 1, rollers = [axle.z - 2.15, axle.z + 2.15]
const profile = [[carry, -17], [4.2, -14.6], [8.2, -14.2], [11.6, -16.3]]
const trunnion = [5, -1], joint = [4.4, -13.6], eye = [7.2, -13.4], mount = [17, -3.6], centre = [7, 1]
const sleeve = 8, rod = 8
// The middle of the shovel as [x, y] and the length from there to either end.
const grip = [6.3, 17], reach = 3.8

addStyles({
 // Track shoes: bolted plates with a worn grouser bar across.
 crawler_shoe(f) {
  const {x, y, W, side} = f
  if (side === 4) return x % 2 && y !== 1 ? tone('pelt', 3) : tone('strap', 2 + (y === 0 ? 1 : 0))
  if (side === 5) return tone('strap', runs(f))
  return tone('strap', 1 + (x === floor(W / 2) ? 1 : 0))
 },
 crawler_grouser: f => tone('pelt', f.side === 4 ? 3 + (f.x % 4 === 0 ? 1 : 0) : 2 + (f.x % 3 === 0 ? 1 : 0)),
 crawler_packed: f => tone('snow', 3 - (f.side < 4 ? 1 : 0) + (noise(f.x, f.y, f.side) > .6 ? 1 : 0)),
 // Drive sprocket: brass teeth at the corners, an enamel disc and a dark hub ring.
 crawler_gear(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('brass', 1 + runs(f))
  const dx = abs(x + .5 - W / 2), dy = abs(y + .5 - H / 2)
  if (dx + dy > 3.6) return tone('brass', y < H / 2 ? 4 : 2)
  if (max(dx, dy) > 2) return tone('strap', 3 + (y === 0 ? 1 : 0))
  return dx < 1 && dy < 1 ? tone('strap', 1) : tone('cloth', dy > dx ? 2 : 4)
 },
 crawler_idler(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('strap', 2 + runs(f))
  const dx = abs(x + .5 - W / 2), dy = abs(y + .5 - H / 2)
  if (max(dx, dy) > 2) return tone('strap', y < H / 2 ? 4 : 3)
  if (dx < 1) return tone('fur', 6 - y % 2)
  return tone('cloth', y < H / 2 ? 4 : 3)
 },
 crawler_roller(f) {
  const {x, y, W, side} = f
  if (side !== 0 && side !== 2) return tone('strap', 2 + runs(f))
  return x === floor(W / 2) && y === 1 ? tone('brass', 4) : tone('pelt', x === 1 || y === 1 ? 3 : 2)
 },
 // Fenders: enamel with a brass edge on the outside.
 crawler_fender(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return tone('brass', side === 1 || side === 3 ? 3 : 2 + (cluster(f) > .5 ? 1 : 0))
  if (side === 5) return tone('strap', 1 + runs(f))
  if (x === 0 || x === W - 1 || y === H - 1) return tone('brass', (x + y) % 3 ? 3 : 4)
  const n = cluster(f, 7)
  return tone('cloth', 4 + (n > .8 ? 1 : n < .16 ? -1 : 0) - (y % 6 === 5 ? 1 : 0))
 },
 crawler_rubber(f) {
  const {y, H, side} = f
  if (side !== 1 && side !== 3) return tone('black', 2 + runs(f))
  return y === H - 1 ? tone('fur', 5 + f.x % 2) : tone('black', y === 0 ? 3 : 1 + (cluster(f) > .6 ? 1 : 0))
 },
 // The cab: enamel with a door in each side wall.
 crawler_cab(f) {
  const {x, y, W, H, side} = f
  const base = tone('cloth', 3 + (side === 4 || y === 0 ? 1 : 0) - (side === 5 || y === H - 1 ? 1 : 0) + (cluster(f, 7) > .84 ? 1 : cluster(f, 7) < .12 ? -1 : 0))
  if (side !== 0 && side !== 2) return border(f) === 0 && (side > 3 ? x + y : x) % 3 === 1 ? tone('brass', 3) : base
  const along = side === 2 ? x : W - 1 - x
  if (along > 0 && along < 6 && y > 0) {
   if (along === 1 || along === 5 || y === 1) return tone('cloth', 0)
   if (y < 5) return tone('lens', along + y === 4 ? 3 : y === 4 ? 0 : 1 + (along === 2 ? 1 : 0))
   if (along === 4 && y === 6) return tone('brass', 4)
   return tone('cloth', y === 5 ? 5 : 4 - (y === H - 1 ? 1 : 0))
  }
  return border(f) === 0 && (x + y) % 3 === 1 ? tone('brass', 3) : base
 },
 // The mouldboard: tall chevrons on the belly, bare riveted steel on its back. The
 // argument counts plates from the edge up and names the wing, so the stripes run on
 // from plate to plate and around both corners.
 crawler_belly(f, plate) {
  const {x, y, W, side} = f
  if (side === 3) return x % 5 === 2 && y === 1 ? tone('brass', 2) : tone('strap', 1 + (y === 0 ? 1 : 0) + (cluster(f) > .7 ? 1 : 0))
  if (side !== 1) return tone('brass', 2 + runs(f))
  const [row, wing] = plate.split(',').map(Number)
  const far = wing > 0 ? 10 + x : wing < 0 ? 9 + W - x : floor(abs(x + .5 - W / 2)), band = (far + 4 * row - y + 24) % 8
  const worn = noise(x, y, row) > .95 ? 1 : 0
  return band < 4 ? tone('cloth', 3 + (y === 0 ? 1 : 0) - worn) : tone('fur', 5 + (y === 0 ? 1 : 0) - worn)
 },
 crawler_edge(f) {
  const {x, y, H, side} = f
  if (side === 3) return tone('strap', 1 + runs(f))
  if (side !== 1) return tone('brass', 1 + runs(f))
  if (y === H - 1) return tone('snow', 1 + (x % 3 === 0 ? 1 : 0))
  if (y === 0) return styleBelly(f)
  return y === 1 && x % 3 === 1 ? tone('strap', 1) : tone('brass', 3 - (y > 1 ? 1 : 0) + (cluster(f) > .7 ? 1 : 0))
 },
 crawler_sleeve(f) {
  const {x, y, H, side} = f, along = side > 3 ? y : side === 2 ? f.x : side === 0 ? f.W - 1 - x : 3
  if (side === 1 || side === 3) return tone('brass', 2 + runs(f))
  return along === 0 || along === 7 ? tone('brass', 3) : tone('cloth', (side === 4 ? 4 : 3) - (side < 4 && y === H - 1 ? 1 : 0))
 },
 crawler_rod: f => tone('snow', f.side === 4 ? 4 : 2 + (f.side < 4 && runs(f) ? 1 : 0)),
 // Headlamp: a brass ring around warm glass.
 crawler_lamp(f) {
  const {x, y, side} = f
  if (side !== 1) return tone('strap', 2 + runs(f) + (side === 4 ? 1 : 0))
  if (border(f) === 0) return tone('brass', y === 0 ? 4 : 2 + (x + y) % 2)
  return tone('lamp', 4)
 },
 crawler_coil(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('ruff', 1 + (x + y) % 2)
  const X = abs(x + .5 - W / 2), Y = abs(y + .5 - H / 2)
  return max(X, Y) < 1 ? tone('strap', 1) : tone('ruff', (H > W ? y : x) % 2 + (X + Y > 2.5 ? 1 : 2))
 }
})
const styleBelly = f => tone('brass', 3 + (f.x % 2))

export function model(creature) {
 const {bone, box, beam} = creature('snow_crawler', {
  story: 'A stove on two caterpillar tracks pushes a plough blade ahead of the caravan. It clears the camp every morning and packs the snow into neat banks.',
  role: 'Creature', health: 36, collision: {width: 1.4, height: 1.8}, yaw: .66, pitch: .22
 })
 const emitter = (name, x, y, z, parent, paint = 'snow') => { bone(name + '_0', x, y, z, parent); box(paint, x + .37, y + .41, z + .39, 1, 1, 1) }

 bone('heart', 0, axle.y, axle.z, 'root')
 for (const z of [-4, 6]) box('iron', 0, 5.5, z, 11, 2, 2)

 for (const s of sides) {
  const n = side(s), x = s * axle.x, on = 'track_' + n
  bone(on, x, axle.y, axle.z)
  box('stove', s * 5.7, 5.5, 1, 1, 2, 12)
  box('livery', s * 7.2, 5.3, axle.z, 2, 3, 4)
  box('crawler_fender', s * 8.3, 12, 4, 5, 1, 18)
  bone('mudflap_' + n, s * 8.3, 11.6, 13.4, on)
  box('crawler_rubber', s * 8.3, 9.4, 13.4, 5, 4, 1)

  // The road wheels run in front of the sprocket and the idler, so all four are
  // free to turn although they overlap from the side.
  bone('sprocket_' + n, s * 7.5, axle.y, rear, on)
  box('crawler_gear', s * 7.7, axle.y, rear, 2, 6, 6)
  box('crawler_gear', s * 7.4, axle.y, rear, 2, 6, 6, {pitch: 45})
  box('brass', s * 9, axle.y, rear, 1, 2, 2)
  bone('idler_' + n, s * 7.5, axle.y, front, on)
  box('crawler_idler', s * 7.7, axle.y, front, 2, 6, 4)
  box('crawler_idler', s * 7.4, axle.y, front, 2, 4, 6)
  box('brass', s * 9, axle.y, front, 1, 2, 2)
  rollers.forEach((z, i) => {
   bone('roller_' + i + '_' + n, s * 9.3, 3.8, z, on)
   box('crawler_roller', s * 9.4, 3.8, z, 1, 3, 3)
   box('crawler_roller', s * 9.1, 3.8, z, 1, 3, 3, {pitch: 45})
   box('brass', s * 8.2, 3.8, z, 4, 1, 1)
  })
  for (let i = 0; i < count; i++) {
   const {y, z, angle} = track(seat(i)), X = x + (i % 2 ? .13 : -.13), lean = {pitch: (angle + 540) % 360 - 180}
   const out = spin([1, 0], angle)
   bone('cleat_' + n + '_' + i, X, y, z, on)
   box('crawler_shoe', X, y, z, 5, 1, 3, lean)
   box(i % 8 === 2 ? 'crawler_packed' : 'crawler_grouser', X, y + out[0], z + out[1], 5, 1, 1, lean)
  }
 }

 // The sprung hull: a riveted tub, the deck and the cab with the window in front.
 bone('hull', 0, ...centre)
 box('stove', 0, 7.5, 1.5, 6, 5, 18)
 box('stove', 0, 11, .5, 10, 2, 20)
 box('crawler_cab', 0, 16.5, 3.5, 11, 9, 12)
 box('porthole', 0, 16.5, -3, 9, 7, 2)
 box('louvre', 0, 16, 10, 8, 6, 2)
 box('livery', 0, 21.5, 3.25, 13, 1, 14)
 box('snow', .5, 22.5, 4, 11, 1, 11)
 box('snow', 1.7, 23.5, 5, 7, 1, 7)
 box('iron', -3, 24.5, 6.5, 3, 5, 3)
 box('brass', -3, 27.5, 6.5, 4, 2, 4)
 for (const s of sides) {
  box('iron', s * 4.2, 22, -2.2, 1, 1, 1)
  box('iron', s * 7, 17, -2.6, 3, 2, 3)
 }
 // A rope coil on the right wall.
 box('crawler_coil', -6, 16.5, 6, 1, 3, 5)
 box('crawler_coil', -6.3, 16.5, 6, 1, 5, 3)
 box('brass', -6.7, 19, 6, 1, 1, 1)
 // A tow hitch for the sledges and two tail lamps.
 box('iron', 0, 8, 11.5, 4, 3, 2)
 box('brass', 0, 8.6, 13.4, 2, 1, 3)
 for (const s of sides) box('lamp', s * 4.4, 11.2, 10.9, 2, 1, 1)
 for (const s of sides) {
  bone('lamp_' + side(s), s * 4.2, 22.6, -2.2, 'hull')
  box('crawler_lamp', s * 4.2, 24, -2.4, 3, 3, 2)
 }
 // A snow shovel hangs on the left wall.
 bone('shovel', ...grip, 7, 'hull')
 box('steel', 6.1, 15.2, 7, 1, 4, 3)
 box('wood', 6.4, 18.5, 7, 1, 3, 1)
 box('wood', 6.4, 20.4, 7, 1, 1, 3)
 bone('lid', -3, 28.6, 8.4, 'hull')
 box('iron', -3, 29, 6.5, 4, 1, 4)
 emitter('steam', -3, 29.4, 6.5, 'hull', 'steam')

 // Push arms, the blade in front of them and two lift cylinders.
 bone('arms', 0, ...trunnion)
 for (const s of sides) beam('livery', [s * 4.2, ...trunnion], [s * 4.2, ...joint], 2, 2, 1)
 bone('plough', 0, ...joint, 'arms')
 profile.slice(1).forEach((to, i) => {
  const [y, z] = add(profile[i], to).map(v => v / 2), lean = degrees(atan2(to[1] - profile[i][1], to[0] - profile[i][0]))
  const paint = i ? 'crawler_belly:' + i : 'crawler_edge'
  box(i ? paint + ',0' : paint, 0, y, z, 20, 4, 1, {pitch: lean})
  for (const s of sides) box(i ? paint + ',' + s : paint, s * (9.8 + 2.5 * cos(.6)), y, z - 2.5 * sin(.6), 5, 4, 1, {pitch: lean, yaw: s * degrees(.6)})
 })
 box('brass', 0, 12, -16.6, 19, 1, 2)
 for (const s of sides) box('iron', s * 4.5, 6, -13.4, 2, 5, 1)
 // The snow in front of the blade: a low roll at the edge and three lumps on top.
 bone('load', 0, 2.4, -14.9, 'plough')
 box('snow', -4.7, 3.4, -16.6, 9, 2, 2, {pitch: 24, yaw: -5})
 box('snow', 3.2, 3.5, -16.7, 10, 2, 2, {pitch: 20, yaw: 3})
 bone('heap', 0, 4, -14.8, 'plough')
 box('snow', 3.4, 5, -15.6, 6, 2, 2, {pitch: 14, yaw: 6, roll: -5})
 box('snow', -4.2, 4.6, -15.5, 5, 2, 2, {pitch: 16, yaw: -8, roll: 6})
 box('snow', -.6, 5.8, -15.2, 4, 2, 2, {pitch: 8, yaw: -4, roll: 3})
 for (const [tag, x] of [['near', -8], ['mid', 0], ['far', 8]]) emitter('spray_' + tag, x, 3, -18, 'plough')
 for (const s of sides) emitter('spray_tail_' + side(s), s * axle.x, 7, 12.4, 'track_' + side(s))
 for (const s of sides) {
  const x = s * 8
  bone('lift_' + side(s), x, ...mount, 'hull')
  beam('crawler_sleeve', [x, ...mount], [x, ...toward(mount, eye, sleeve)], 2, 2)
  bone('rod_' + side(s), x, ...eye, 'plough')
  beam('crawler_rod', [x, ...toward(eye, mount, rod)], [x, ...eye], 1, 1)
 }
 emitter('steam_leak', 8, 11.5, -9.4, 'lift_left', 'steam')
}

// Runs one belt by a distance and turns its wheels at the same speed.
function run(p, s, distance, {sag = 0} = {}) {
 const n = side(s)
 for (let i = 0; i < count; i++) {
  const a = track(seat(i)), b = track(seat(i) + distance, sag)
  p.move('cleat_' + n + '_' + i, 0, b.y - a.y, b.z - a.z)
  p.turn('cleat_' + n + '_' + i, b.angle - a.angle)
 }
 for (const name of ['sprocket_', 'idler_']) p.turn(name + n, -degrees(distance / R))
 for (const i of [0, 1]) p.turn('roller_' + i + '_' + n, -degrees(distance / 1.6))
}
// Sets the hull on its springs and the blade by the height of its cutting edge. The
// arms swing on their trunnions, the blade keeps its own tilt and both cylinders
// keep pointing from the hull to the blade.
function linkage(p, {height = carry, tilt = 0, nose = 0, roll = 0, sink = 0} = {}) {
 const arm = from(joint, trunnion), lift = height - spin(from(profile[0], joint), tilt)[0] - trunnion[0]
 const raise = degrees(asin(max(-1, min(1, lift / hypot(...arm))))) - slopeOf(trunnion, joint)
 p.turn('arms', raise)
 p.turn('plough', tilt - raise)
 p.turn('hull', nose, 0, roll)
 p.move('hull', 0, -sink)
 const hold = add(add(trunnion, spin(arm, raise)), spin(from(eye, joint), tilt))
 for (const s of sides) {
  const top = add(add(centre, spin(from(mount, centre), nose)), [s * 8 * sin(roll * PI / 180) - sink, 0])
  const swing = slopeOf(top, hold) - slopeOf(mount, eye)
  const yaw = -degrees(asin((mount[0] - centre[0]) * sin(roll * PI / 180) / (top[1] - hold[1])))
  p.turn('lift_' + side(s), swing - nose, yaw, -roll)
  p.turn('rod_' + side(s), swing - tilt, yaw)
 }
}
// The rain flap jumps with a puff of steam, falls back and taps once more.
const flick = t => t < 0 ? 0 : t < .12 ? ease(t / .12) : t < .34 ? 1 - ((t - .12) / .22) ** 2 : t < .46 ? .16 * (1 - ((t - .4) / .06) ** 2) : 0
function chuff(p, t, times, {angle = 34, length = 0} = {}) {
 p.grow('steam_0', times.some(at => abs(t - at) < .02) ? 1 : 0)
 p.turn('lid', angle * max(...times.flatMap(at => [flick(t - at + .05), length ? flick(t - at + .05 + length) : 0])))
}
const gate = (p, names, on) => { for (const name of names) p.grow(name + '_0', on ? 1 : 0) }
const blade = ['spray_near', 'spray_mid', 'spray_far'], tails = ['spray_tail_left', 'spray_tail_right'], leak = ['steam_leak']

// The cutting edge has this height when its corner rests on the ground.
const touch = .3
const crawl = 3.2
export const motion = {
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'crawl', length: crawl, loop: true, travel: true, spins: true, rate: +(lap / crawl / 16).toFixed(2)},
  {key: 'plow', length: 5.6, gesture: true}, hit(.5), death(3.4)
 ],
 // The lift leaks, the blade creeps down and the pump brings it up again.
 idle(p, u, t) {
  linkage(p, {height: carry - .7 * slide(t, .2, 2.3) + .7 * slide(t, 2.4, 3)})
  chuff(p, t, [.4, 1.2, 2, 2.8], {length: 3.2})
  gate(p, [...blade, ...tails, ...leak], false)
 },
 crawl(p, u, t) {
  for (const s of sides) {
   run(p, s, lap * u)
   p.turn('mudflap_' + side(s), 7 + 2.5 * sin(2 * PI * (2 * u - (s > 0 ? .25 : 0))))
  }
  linkage(p, {height: carry + 1.4})
  chuff(p, t, [.4, 1.2, 2, 2.8], {length: crawl})
  gate(p, [...blade, ...leak], false)
  // Snow comes loose whenever one of the two packed cleats rounds the sprocket.
  gate(p, tails, abs(t % (crawl / 2) - .7) < .22)
 },
 // Blade down, one long push while the snow piles up, then lift, tip the pile onto
 // the bank, pat it flat and back up to the start.
 plow(p, u, t) {
  const gone = 11 * slide(t, .9, 2.8) - 11 * slide(t, 4.1, 5.4)
  for (const s of sides) {
   run(p, s, gone)
   p.turn('mudflap_' + side(s), 7 * stay(t, 1.2, 1.8, 2.2, 2.9) - 5 * stay(t, 4.3, 4.7, 4.9, 5.5))
  }
  p.move('heart', 0, 0, -gone)
  const down = slide(t, .25, .8) * (1 - slide(t, 2.75, 3.3))
  const up = stay(t, 2.75, 3.35, 3.55, 3.85), tip = stay(t, 3.15, 3.5, 3.55, 3.9)
  linkage(p, {
   height: carry + (touch - carry) * down + 6 * up + (touch - carry) * stay(t, 3.55, 3.85, 4, 4.7),
   tilt: 10 * stay(t, 2.4, 2.95, 3.1, 3.45) - 20 * tip,
   nose: -2 * stay(t, 1, 1.6, 2.3, 2.9)
  })
  const pile = slide(t, 1.1, 2.6) * (1 - slide(t, 3.3, 3.6)), bare = stay(t, 3.3, 3.6, 3.8, 4.5)
  // An empty blade hides both snow bones inside its lowest plate.
  p.grow('load', 1 + .12 * pile - .3 * bare, 1 + .9 * pile - .9 * bare, 1 + pile - .9 * bare)
  p.move('load', 0, 0, -1.05 * bare)
  // The lumps climb after the roll, turn over on themselves and slide off first.
  const heap = slide(t, 1.35, 2.75) * (1 - slide(t, 3.22, 3.5)), off = stay(t, 3.22, 3.5, 3.9, 4.7)
  p.grow('heap', 1 + .3 * heap - .4 * off, 1 + .9 * heap - .9 * off, 1 + .9 * heap - .9 * off)
  p.move('heap', 0, 1.7 * heap - 1.6 * off, -.6 * heap - 1.15 * off)
  p.turn('heap', -9 * stay(t, 1.5, 2.1, 2.2, 2.9))
  chuff(p, t, [.35, .95, 1.3, 1.65, 2, 2.35, 2.9, 3.6, 4.35, 5])
  gate(p, blade, t > 1.2 && t < 2.6 || t > 3.3 && t < 3.6 || t > 3.8 && t < 3.95)
  gate(p, tails, t > 1.2 && t < 2.5)
  gate(p, leak, false)
 },
 hit(p, u, t) {
  const jolt = slide(t, 0, .1) * (1 - slide(t, .1, .48)), late = slide(t, .04, .16) * (1 - slide(t, .16, .5))
  linkage(p, {height: carry + 1.3 * late, nose: 3.4 * jolt, roll: 1.6 * jolt})
  for (const s of sides) p.turn('lamp_' + side(s), -14 * late)
  chuff(p, t, [.07])
  gate(p, [...blade, ...tails, ...leak], false)
 },
 // The pressure surges, the blade heaves up, a lift hose bursts and the blade drops.
 // The engine coughs twice, then the springs on the left give way: the hull leans,
 // its belt goes slack, a headlamp nods off and the shovel tumbles from its hook.
 death(p, u, t) {
  const land = .6, heave = slide(t, .04, .34) * (1 - min(1, max(0, t - .38) / (land - .38)) ** 2)
  const hop = max(0, 1 - ((t - land - .14) / .14) ** 2) + .25 * max(0, 1 - ((t - land - .35) / .07) ** 2)
  const cough = [1, 1.45].reduce((sum, at) => sum + slide(t, at - .04, at + .06) * (1 - slide(t, at + .06, at + .34)), 0)
  const at = 2.05, give = min(1, max(0, t - 1.6) / (at - 1.6)) ** 2 - spring(t, at, {depth: .16, rate: 2.2, fade: 6})
  const roll = -7.5 * give, sink = 1.1 * give
  linkage(p, {
   height: carry + (touch - carry) * slide(t, .1, land) + 5 * heave + 1.1 * hop, tilt: 5 * heave - 2.5 * hop,
   nose: -1.6 * heave + 1.4 * stay(t, land, land + .1, land + .1, land + .4) - 1.4 * cough, roll, sink
  })
  const slack = slide(t, 1.65, 2.15) - spring(t, 2.1, {depth: .12, rate: 2, fade: 5}) * slide(t, 2.1, 2.2)
  run(p, 1, 0, {sag: 1.8 * slack})
  run(p, -1, 0)
  p.turn('lamp_left', -52 * (min(1, max(0, t - at) / .24) ** 2 - spring(t, at + .24, {depth: .2, rate: 2.6, fade: 7})))
  p.turn('lamp_right', -9 * cough)
  tumble(p, t - at + .08, roll, sink)
  chuff(p, t, [1, 1.45])
  gate(p, [...blade, ...tails], false)
  gate(p, leak, t > .34 && t < .85)
 }
}
// The sinking hull sets its shovel down on the fender. It tips outward over the edge,
// drops beside the track and hops once. The path is known in the world and carried
// back into the leaning hull.
function tumble(p, t, roll, sink) {
 const a = roll * PI / 180, tip = min(1, max(0, t) / .36) ** 2, fall = min(1, max(0, t - .36) / .24), hop = max(0, 1 - ((t - .7) / .1) ** 2)
 const foot = [grip[0], grip[1] - reach - centre[0]]
 const start = [foot[0] * cos(a) - foot[1] * sin(a), centre[0] + foot[0] * sin(a) + foot[1] * cos(a) - sink]
 const lean = -roll + (78 + roll) * tip, l = lean * PI / 180
 const base = [start[0] + (10.9 - start[0]) * tip, max(start[1], 12.6)]
 const x = base[0] + reach * sin(l) + 2.4 * fall + .5 * slide(t, .6, .8)
 const high = base[1] + reach * cos(l) + .6 * (sin(l) + sin(a)), y = high + (.84 - high) * (.3 * fall + .7 * fall ** 2) + .9 * hop
 const X = x, Y = y + sink - centre[0]
 p.move('shovel', X * cos(a) + Y * sin(a) - grip[0], Y * cos(a) - X * sin(a) + centre[0] - grip[1])
 p.turn('shovel', 24 * fall + 6 * slide(t, .6, .85), 0, -lean - roll - 12 * fall + 5 * hop)
}
