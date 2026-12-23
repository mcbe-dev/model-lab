import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {hollow} from '../machines/parts.mjs'
import {addStyles, tone, noise, cluster, border, runs} from '../paint.mjs'
import {rotate, transforms} from '../rig.mjs'
import {poser} from '../moves.mjs'

// An expedition buggy: a slanted roll cage over long-travel springs, knobbly
// tires, a porthole face under a sloped hood and a lantern with a turning shade.
const {sin, cos, PI, max, min, abs, floor, hypot, round} = Math
const front = {z: -12, x: 12.5, d: 11, w: 4}, rear = {z: 11, x: 12.5, d: 13, w: 5}
const corners = [['front', front], ['rear', rear]]
const pair = put => { for (const s of sides) put(s) }

// Paints of its own. The coordinate that runs along the longest edge of a box.
const along = ({side: f, x, y, size}) => {
 const axis = size.indexOf(max(...size))
 return [axis === 0 ? (f % 2 || f > 3 ? x : 0) : axis === 1 ? (f < 4 ? y : 0) : f > 3 ? y : f % 2 ? 0 : x, size[axis]]
}
const enamel = (f, level = 3) => {
 const n = cluster(f, 7)
 return tone('cloth', level + (f.side === 4 || f.side < 4 && f.y === 0 ? 1 : 0) - (f.side === 5 || f.side < 4 && f.y === f.H - 1 && f.H > 2 ? 1 : 0) + (n > .82 ? 1 : n < .14 ? -1 : 0))
}
addStyles({
 // Cage tube: a light line on one edge and a brass clamp near each end.
 buggy_tube(f) {
  const [at, length] = along(f), across = f.side > 3 === (f.size[2] === length) ? f.x : f.y
  if (length > 7 && (at === 1 || at === length - 2)) return tone('brass', across ? 2 : 3)
  return tone('strap', (across ? 1 : 3) + (noise(floor(at / 3), f.side, length) > .6 ? 1 : 0) - (f.side === 5 ? 1 : 0))
 },
 buggy_tire(f) {
  const {x, y, W, H, side: s} = f
  if (s === 0 || s === 2) return tone('black', y === 0 ? 3 : 1 + (x % 2 ? 1 : 0))
  if (s === 5 || s % 2) return tone('black', runs(f))
  const knob = (floor(x / 2) + floor(y / 2)) % 2
  return tone('black', knob ? 3 : 1)
 },
 // One bar through the hub: two chunky lugs in the tread and two rim spokes.
 buggy_lug(f) {
  const [at, length] = along(f), out = abs(at + .5 - length / 2), across = f.side > 3 === (f.size[2] === length) ? f.x : f.y
  if (out > length / 2 - 2.6) return tone('black', out > length / 2 - 1 ? 3 + across % 2 : 1 + across % 2)
  return tone('cloth', 2 + (across % 2 ? 0 : 1))
 },
 // The rim cover: an enamel dial in a brass ring. Dark corners make it round,
 // and one white mark shows the turn.
 buggy_rim(f) {
  const {x, y, W, H, side: s} = f
  if (s !== 0 && s !== 2) return tone('strap', s === 4 ? 2 : runs(f))
  const dx = abs(x + .5 - W / 2), dy = abs(y + .5 - H / 2), edge = max(dx, dy) > W / 2 - .6
  if (edge && min(dx, dy) > W / 2 - .6) return tone('strap', 1)
  if (y < H / 2 && dx < (W % 2 ? .6 : 1.1)) return tone('fur', edge ? 5 : 6)
  if (edge) return tone('brass', y === 0 ? 4 : y === H - 1 ? 1 : 2 + (x === 0 ? 1 : 0))
  return tone('cloth', y < H / 2 ? 4 : 2)
 },
 // A round lamp in a dark can: a brass rim, then the lit glass.
 buggy_lamp(f, part) {
  const {x, y, W, H, side: s} = f, lit = part === 'tail' ? 3 : 1
  if (s !== lit) return tone('strap', (s === 4 ? 3 : s === 5 ? 0 : 1) + runs(f))
  const r = hypot(x + .5 - W / 2, y + .5 - H / 2) / W
  if (part === 'tail') return tone(y === 0 ? 'brass' : 'lamp', y === 0 ? 3 : (x + y) % 2)
  if (r > .5) return tone('brass', 1)
  if (r > (W > 3 ? .39 : .4)) return tone('brass', y < H / 2 ? 4 : 2)
  return tone('lamp', x + y < W ? 4 : 3)
 },
 // Wishbone: worn enamel that shows under the body.
 buggy_arm(f) {
  const [at, length] = along(f)
  if (at === 0 || at === length - 1) return tone('brass', 2)
  return tone('cloth', (f.side === 5 ? 1 : f.side === 4 ? 4 : 2) + (at % 4 === 1 ? 1 : 0))
 },
 // Spring steel in brass: every ring catches the light on its upper edge.
 buggy_coil: f => tone('brass', f.side === 4 ? 4 : f.side === 5 ? 0 : 2 + runs(f)),
 buggy_flap(f) {
  const {x, y, W, H, side: s} = f
  if (s !== 1 && s !== 3) return tone('black', 1 + runs(f))
  if (y === H - 1) return tone('brass', x % 2 ? 3 : 2)
  if (y === H - 2) return tone('black', 0)
  if (y === 0) return tone('black', 4)
  if (y > 1 && y < H - 2 && abs(x - (W - 1) / 2) + abs(y - 3) < 1.6) return tone('cloth', y < 3 ? 4 : 3)
  return tone('black', 1 + (x % 2 ? 1 : 0))
 },
 buggy_can(f) {
  const {x, y, W, H, side: s} = f
  if (s === 5) return tone('mint', runs(f))
  if (s === 4) return tone('mint', border(f) === 0 ? 3 : 2)
  if (border(f) === 0) return tone('mint', y === 0 || x === 0 ? 3 : 0)
  if (W > 3 && abs(abs(x - (W - 1) / 2) - abs(y - (H - 1) / 2)) < .6) return tone('mint', 4)
  return tone('mint', 1 + (cluster(f) > .6 ? 1 : 0))
 },
 // The spare lies in the slope: knobs around the rim, spokes in the middle.
 buggy_spare(f) {
  const {x, y, W, H, side: s} = f
  if (s % 2 === 0 || s > 3) return tone('black', (s === 4 ? 2 : 1) + (floor(s > 3 ? x / 2 : y / 2) + f.y) % 2)
  const far = min(y, H - 1 - y)
  if (far > 1) return x === 0 || x === W - 1 ? tone('cloth', 2 + far % 2) : tone('fur', 3 + (x + y) % 2)
  return tone('black', far === 0 ? 3 : 1)
 },
 // Two leaves share one picture: chevrons beside a brass lantern.
 buggy_hatch(f, part) {
  const {x, y, W, side: s} = f
  if (s === 1) return tone('black', runs(f))
  if (s !== 3) return tone('brass', s === 5 ? 1 : 2 + runs(f))
  const row = y + (part === 'low' ? 4 : 0), from = abs(x - 5)
  if (x === 0 || x === W - 1 || row === 0 || row === 7) return tone('brass', (x + row) % 3 === 0 ? 4 : 2)
  if (from > 2) return ((x < 5 ? x : 10 - x) + row) % 4 < 2 ? tone('fur', row > 4 ? 4 : 5) : tone('cloth', row > 4 ? 2 : 3)
  if (row === 1) return from ? tone('cloth', 1) : tone('brass', 4)
  if (row === 2 || row === 5) return from < 2 ? tone('brass', row === 2 ? 4 : 2) : tone('cloth', 1)
  if (row === 6) return tone('cloth', from < 2 ? 0 : 1)
  return from < 1 ? tone('glow', row === 3 ? 3 : 2) : from < 2 ? tone('strap', 1) : tone('cloth', 1)
 },
 buggy_whip(f) {
  const {y, H} = f
  if (f.side > 3) return tone('strap', 2)
  return y > H - 3 ? tone('brass', y === H - 1 ? 1 : 3) : tone('strap', 2 + (y % 4 === 0 ? 2 : 0))
 },
 buggy_hood(f) {
  const {x, y, W, H, side: s} = f
  if (s === 5) return tone('black', 1 + runs(f))
  if (s === 4) {
   const from = abs(x + .5 - W / 2)
   if (from < 1.1) return tone('fur', 5 + (noise(x, floor(y / 2), 3) > .7 ? 1 : 0))
   if (from < 2.1) return tone('strap', 2)
   if (border(f) === 0 && (x + y) % 3 === 1) return tone('brass', 3)
  }
  return enamel(f)
 }
})

// Four bars cross in the hub at depths of their own, so no two share a plane.
// Their ends are the lugs, their middles the spokes behind the rim cover.
const lugs = w => (box, [x, y, z], s) => {
 for (const [turn, by, less] of [[0, 0, 1], [90, .5, 2], [45, -.25, 1], [135, .25, 1]]) box('buggy_lug', x + s * by, y, z, w.w - less, w.d + 1, 2, {pitch: turn})
 const size = w.d > 12 ? 6 : 5
 box('buggy_rim', x + s * (w.w / 2 - .5), y, z, 1, size, size)
}
Object.assign(front, {tire: 'buggy_tire', disc: 'gloom', cap: 1, trim: lugs(front)})
Object.assign(rear, {tire: 'buggy_tire', disc: 'gloom', cap: 2, trim: lugs(rear)})

// Where the soft and sprung parts hang.
const towers = {front: {top: 6.4, low: 8.7}, rear: {top: 7.8, low: 8.5}}, towerTop = 17
const flapAt = [12.5, 11, 19.5], whipAt = [9.5, 13.5, 18.5], beacon = [0, 36.5, 3], pivot = [0, 7, 0]
const armIn = 6.7, hubOf = (s, {x, d, z}) => [s * (x - 2), d / 2 - .5, z]

export const spec = {
 health: 36, collision: {width: 1.9, height: 2.4}, yaw: .64,
 story: 'The scout buggy rolls ahead over the drifts on knobbly tires and long brass springs. An aurora beacon with a turning shade rides on top of its roll cage, and a booster sleeps in the cargo crate behind the seat.',
 bodyPivot: pivot, seat: [0, 9, 3], steering: [0, 13.5, -3], center: 14,
 wheels: {front, rear},
 boost: {by: 12, bz: 13.5},
 exhaust: [-4.5, 5, 20.5], exhaustTravel: [0, 7, 7],
 mast: {at: [-3.5, 34.5, 10], pole: 3, w: 6, h: 3},
 hatch: {build(bone, box) {
  bone('hatch', 0, 16, 17.5, 'body')
  box('buggy_hatch:up', 0, 14, 17.5, 11, 4, 1)
  pair(s => box('brass', s * 3.5, 12.5, 18.25, 1, 1, 1))
  bone('hatch_low', 0, 8, 17.5, 'body')
  box('buggy_hatch:low', 0, 10, 17.5, 11, 4, 1)
 }},
 doors(p, open) {
  p.turn('hatch', -105 * open)
  p.turn('hatch_low', 100 * open)
 },
 tray: {hinge: [0, 14, -8.5], at: [0, 9, -12.5], size: 4, rise: 4.5, open: 62, toss: [0, 7, -9], build(box) {
  box('buggy_hood', 0, 12.6, -13, 10, 2, 10, {pitch: -14})
  box('brass', 0, 11.6, -18, 3, 1, 1)
 }},
 trim: {at: beacon, axis: 'yaw', build(box) {
  const [x, y, z] = beacon
  box('livery', x, y, z + 3, 7, 4, 1)
  pair(s => box('livery', x + s * 3, y, z + 1, 1, 4, 3))
 }},
 extra(bone, box, beam) {
  // Every hub carries its upright and the lower half of its spring. The arms
  // swing on the hubs, and the middle rings ride between the axle and the body.
  for (const [name, w] of corners) pair(s => {
   const {x, z} = w, [hx, hy] = hubOf(s, w), corner = name + '_' + side(s), {top, low} = towers[name]
   bone('hub_' + corner, hx, hy, z, 'axles')
   box('iron', s * (x - 1.5), hy + .5, z, 2, 4, 2)
   coil(box, s, name, z, [.5], 'iron')
   coil(box, s, name, z, [2.3])
   bone('arm_' + corner, hx, hy, z, 'axles')
   for (const e of sides) beam('buggy_arm', [s * 5, armIn, z + e * 3.5], [s * (x - 1.5), hy, z + e * .5], 1, 1, 1)
   if (name === 'front') beam('iron', [s * 4, armIn - .4, z], [s * (x - 1), hy + .4, z], 1, 1, 0)
   bone('coil_' + corner, s * (top + low) / 2, 11.5, z, 'axles')
   coil(box, s, name, z, [5], 'steel', [1, 10, 1])
   coil(box, s, name, z, [4.1, 5.9])
  })
  pair(s => {
   bone('flap_' + side(s), s * flapAt[0], flapAt[1], flapAt[2], 'body')
   box('buggy_flap', s * flapAt[0], 7.5, flapAt[2], 5, 7, 1)
  })
  const [x, y, z] = whipAt
  bone('whip_0', x, y, z, 'body')
  box('buggy_whip', x, y + 5, z, 1, 10, 1)
  bone('whip_1', x, y + 10, z, 'whip_0')
  box('buggy_whip', x, y + 15, z, 1, 10, 1)
  bone('pennant', x, y + 17.5, z + .5, 'whip_1')
  box('tag', x, y + 17.5, z + 4.5, 0, 5, 8)
  // The lantern under the shade can break off its mount.
  const [a, b, c] = beacon
  bone('beacon', a, b, c, 'body')
  box('brass', a, b - 2.5, c, 7, 1, 7)
  box('aurora', a, b, c, 4, 4, 4)
  box('brass', a, b + 2.5, c, 7, 1, 7)
  box('iron', a, b + 3.5, c, 3, 1, 3)
 }
}

// A spring leans from the hub to its tower. `at` lists rings by their distance
// from the lower cup.
function coil(box, s, name, z, at, paint = 'buggy_coil', size = [3, 1, 3]) {
 const {top, low} = towers[name], from = [low, 6], to = [top, towerTop], length = hypot(to[0] - from[0], to[1] - from[1])
 const roll = s * 180 / PI * Math.atan2(from[0] - to[0], to[1] - from[1])
 for (const d of at) box(paint, s * (from[0] + (to[0] - from[0]) * d / length), from[1] + (to[1] - from[1]) * d / length, z, ...size, {roll})
}

export function axles(box) {
 // The drive shaft runs through the tail frame from hub to hub.
 box('iron', 0, rear.d / 2, rear.z, 2 * rear.x - 4, 1, 1)
}
export function body(box, beam) {
 const tube = (from, to, extra = 1, size = 2) => pair(s => beam('buggy_tube', [s * from[0], from[1], from[2]], [s * to[0], to[1], to[2]], size, size, extra))
 // Tub, rails and tail frame.
 box('stove', 0, 6, 0, 11, 2, 17)
 pair(s => box('buggy_tube', s * 6.5, 7.5, 0, 2, 2, 19))
 box('stove', 0, 6.5, 12.5, 9, 2, 10)
 // Nose: skid plate, open bay, face, bumper with its winch, lamps on a bar.
 box('steel', 0, 5.6, -14, 9, 1, 10, {pitch: 9})
 box('cowl:4', 0, 9.5, -13, 10, 5, 9)
 box('porthole', 0, 9.5, -18, 8, 5, 2)
 box('livery', 0, 12.5, -8, 15, 4, 3)
 box('buggy_tube', 0, 6.5, -20, 17, 2, 2)
 box('rope', 0, 6.5, -21.5, 4, 2, 1)
 box('brass', 0, 5, -21.5, 1, 1, 1)
 box('iron', 0, 12, -16, 14, 1, 1)
 pair(s => {
  box('iron', s * 7.5, 12.5, -16.5, 3, 3, 2)
  box('buggy_lamp', s * 7.5, 12.5, -18, 5, 5, 1)
 })
 // Cockpit.
 box('seat', 0, 8, 3, 8, 2, 6)
 box('seat', 0, 13.5, 6.5, 8, 9, 2)
 box('seat', 0, 19, 6.5, 4, 2, 2)
 beam('iron', [0, 12.5, -7], [0, 13.5, -3], 1, 1)
 pair(s => {
  box('livery', s * 7, 10.5, -1, 1, 5, 12)
  box('tread', s * 9, 7, -1, 3, 1, 9)
 })
 // Gear: a jerry can on one step, a shovel along the other side.
 box('buggy_can', 9, 11, .5, 3, 7, 5)
 box('brass', 9, 15, -.5, 1, 1, 2)
 box('webbing', 9, 10.5, .5, 4, 1, 6)
 box('plank', -8, 12, 1, 1, 1, 9)
 box('steel', -8, 12, -5, 1, 4, 4)
 box('brass', -8, 12, 5.5, 1, 3, 1)
 // Roll cage: slanted pillars, a main hoop that bulges at the rider's elbows,
 // stays down to the tail, side bars and roof braces.
 const waist = [9.5, 17.5, 8.2], crown = [7.5, 31.5, 9], brow = [7.5, 31.5, -1.5]
 tube([8.2, 12.5, -9], brow)
 tube([8, 7.5, 7.7], waist)
 tube(waist, crown)
 tube(crown, [8, 8, 19])
 tube(brow, crown)
 tube([8.1, 17, -7.2], waist, 0)
 tube([7.7, 24.5, -4.2], [7.5, 31, 2.8], 0, 1)
 box('buggy_tube', 0, 31.5, -1.5, 15, 2, 2)
 box('buggy_tube', 0, 31.5, 9, 15, 2, 2)
 box('buggy_tube', 0, 7, 19.5, 16, 2, 2)
 // The spare lies on a bar between the stays, above the crate.
 const slope = -23, spare = [0, 23.2, 14.2]
 box('buggy_tube', 0, 23, 12.7, 15, 1, 1)
 for (let i = 0; i < 4; i++) box('buggy_spare', ...spare, 4, 10, 3 - i % 2, dial(slope, i * 45))
 box('disc', ...spare, 4, 4, 4, dial(slope, 0))
 box('brass', ...spare, 2, 2, 5, dial(slope, 0))
 // Cargo crate.
 hollow(box, 'hold', [0, 12, 13], [12, 9, 8])
 box('snow', 0, 17, 13, 11, 1, 7)
 // Roof: light bar, beacon mount and rolled tarp.
 for (const x of [-6, -2, 2, 6]) box('buggy_lamp', x, 34, -2, 3, 3, 2)
 pair(s => box('iron', s * 2, 31.5, 3.5, 1, 1, 11))
 box('stove', 0, 33, 3, 5, 2, 5)
 box('roll:x', 0, 34.5, 10, 15, 4, 4)
 pair(s => box('webbing', s * 4.5, 34.5, 10, 1, 5, 5))
 // Spring towers, flap brackets, tail lamps and tail pipe.
 for (const [name, {z}] of corners) pair(s => {
  coil(box, s, name, z, [7.7])
  coil(box, s, name, z, [9.5], 'iron', [3, 2, 3])
  coil(box, s, name, z, [11], 'brass', [1, 1, 1])
 })
 pair(s => {
  box('iron', s * 11.5, 11.5, 19, 7, 1, 2)
  box('buggy_lamp:tail', s * 9, 9, 20, 2, 3, 1)
 })
 box('brass', 9.5, 12.5, 18.5, 2, 2, 2)
 box('iron', -4.5, 5, 18.5, 2, 2, 4)
}
// Turn a box about its own Z axis first, then pitch it: Euler angles for a
// wheel that lies on a slope.
function dial(pitch, spin) {
 const p = pitch * PI / 180, a = spin * PI / 180, d = 180 / PI
 return {
  yaw: -d * Math.asin(sin(p) * sin(a)), pitch: d * Math.atan2(sin(p) * cos(a), cos(p)), roll: d * Math.atan2(cos(p) * sin(a), cos(a))
 }
}

const deg = 180 / PI, still = [0, 0, 0]
const chain = [['heart', still], ['lean', still, 'heart'], ['body', pivot, 'lean']].map(([name, at, parent]) => ({name, pivot: at, parent}))
const placed = pose => transforms(chain, Object.fromEntries(chain.map(({name}) => [name, {position: pose[name]?.position ?? still, rotation: pose[name]?.rotation ?? still}])))
const swingOf = ([x, y], [a, b]) => {
 const turn = Math.atan2(b, a) - Math.atan2(y, x)
 return deg * (turn > PI ? turn - 2 * PI : turn < -PI ? turn + 2 * PI : turn)
}
// The arms swing on the hubs and the middle rings ride halfway, so each corner
// stays joined while the body moves on its springs. `dropped` shifts a hub.
function link(p, dropped = {}) {
 const at = transforms(chain.slice(2).map(b => ({...b, parent: undefined})), {body: {position: p.pose.body?.position ?? still, rotation: p.pose.body?.rotation ?? still}}).body
 for (const [name, w] of corners) for (const s of sides) {
  const corner = name + '_' + side(s), {z} = w, [hx, hy] = hubOf(s, w), {top, low} = towers[name], [x, y] = dropped[corner] ?? still
  const inner = at([s * 5, armIn, z]), cap = at([s * top, towerTop, z])
  p.move('hub_' + corner, x, y)
  p.move('arm_' + corner, x, y)
  p.turn('arm_' + corner, 0, 0, swingOf([s * 5 - hx, armIn - hy], [inner[0] - hx - x, inner[1] - hy - y]))
  p.move('coil_' + corner, (cap[0] - s * top + x) / 2, (cap[1] - towerTop + y) / 2, (cap[2] - z) / 2)
  p.turn('coil_' + corner, deg * Math.atan2(cap[2] - z, 11), 0, swingOf([s * (top - low), 11], [cap[0] - s * low - x, cap[1] - 6 - y]))
 }
}

// Flaps, whip and pennant are small weights on springs. They feel how the clip
// throws their tips around, so they always lag behind the body and settle.
const rate = 120, tips = [[flapAt[0], 4.5, flapAt[2]], [-flapAt[0], 4.5, flapAt[2]], [whipAt[0], whipAt[1] + 20, whipAt[2]]]
const soften = (raw, length, loop) => {
 const count = round(length * rate), cycles = loop ? 3 : 1, dt = 1 / rate, path = []
 for (let i = 0; i <= count; i++) {
  const p = poser()
  raw(p, i / count)
  const space = placed(p.pose).body
  path.push({at: tips.map(tip => space(tip)), axes: [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => space(axis, true))})
 }
 const get = i => path[loop ? (i % count + count) % count : max(0, min(count, i))]
 const weights = [[2.3, .3], [2.3, .3], [1.45, .2]].map(([hertz, damp]) => ({k: (2 * PI * hertz) ** 2, c: 4 * PI * hertz * damp, x: 0, z: 0, vx: 0, vz: 0}))
 const tag = {k: (2 * PI * 1.8) ** 2, c: 4 * PI * 1.8 * .3, x: 0, v: 0}, out = []
 const soft = (v, most) => most * Math.tanh(v / most)
 for (let i = 0; i <= count * cycles; i++) {
  const [before, now, next] = [get(i - 1), get(i), get(i + 1)]
  const push = weights.map((w, n) => {
   const a = [0, 1, 2].map(k => (next.at[n][k] - 2 * now.at[n][k] + before.at[n][k]) / dt ** 2)
   const [ax, ay, az] = now.axes.map(axis => axis.reduce((sum, v, k) => sum + v * a[k], 0))
   const fall = max(0, (before.at[n][1] - now.at[n][1]) / dt)
   w.vx += dt * (-ax - w.k * w.x - w.c * w.vx)
   w.vz += dt * (-az + (n > 1 ? .3 * ay : .07 * w.k * fall) - w.k * w.z - w.c * w.vz)
   w.x += dt * w.vx
   w.z += dt * w.vz
   return ax
  })
  tag.v += dt * (-push[2] * .5 - tag.k * tag.x - tag.c * tag.v)
  tag.x += dt * tag.v
  if (i >= count * (cycles - 1)) out.push({flaps: [0, 1].map(n => soft(-deg * weights[n].z / 7, 42)), whip: [soft(deg * weights[2].z / 20, 26), soft(-deg * weights[2].x / 20, 24)], tag: soft(deg * tag.x / 8, 50)})
 }
 return (u, late = 0) => out[max(0, min(count, round(u * count - late * rate)))]
}

export function clips(tools) {
 const {
  base, wave, slide, stay, spring, bump, ease, roll, travel, cruise, spinTrim, exhaust, quiet, smoke, about, steerWheels, doors, deploy, flag, reach, recoil, lengthOf
 } = tools
 // `lean` is how far the wind of a clip pushes the soft parts back. A flap
 // that swings forward stops at the tire, `room` degrees in front of it.
 const flaps = (p, angle) => { for (const s of sides) p.turn('flap_' + side(s), angle) }
 const whip = (p, pitch, over = 0) => {
  p.turn('whip_0', .5 * pitch, 0, .5 * over)
  p.turn('whip_1', .8 * pitch, 0, .8 * over)
 }
 const wind = (p, u, waves) => {
  flaps(p, -15)
  whip(p, 7)
  p.turn('pennant', -4 + 3 * wave(u, .2, waves), 9 * wave(u, 0, waves))
 }
 const dress = (key, raw, {lean = 0, room = 2, loop = false, layer = false} = {}) => {
  const length = lengthOf(key), memory = {}, waves = round(2 * length)
  return (p, u, ...rest) => {
   raw(p, u, ...rest)
   const swing = memory[rest.join()] ??= soften((q, v) => raw(q, v, ...rest), length, loop)
   const now = swing(u), late = swing(u, loop ? 0 : .06), fade = loop || key === 'death' ? 1 : 1 - slide(u * length, length - min(.45, length / 2), length)
   sides.forEach(s => p.turn('flap_' + side(s), min(room + lean * 15, fade * now.flaps[s > 0 ? 0 : 1])))
   p.turn('whip_0', .5 * fade * now.whip[0], 0, .5 * fade * now.whip[1])
   p.turn('whip_1', .8 * fade * late.whip[0], 0, .8 * fade * late.whip[1])
   p.turn('pennant', 0, fade * late.tag)
   if (lean) wind(p, u, waves)
   if (key !== 'death') link(p)
  }
 }
 const raw = {
  idle(p, u) {
   spinTrim(p, 360 * u)
   exhaust(p, u, 2, .8)
   p.turn('pennant', 0, 6 * wave(u))
  },
  drive(p, u) {
   travel(p, u, 'drive')
   spinTrim(p, 360 * u)
   exhaust(p, u, 3, 1)
  },
  reverse(p, u) {
   cruise(p, [1, -u])
   spinTrim(p, 360 * u)
   exhaust(p, u, 4, .9)
   whip(p, -3)
   p.turn('pennant', 0, 7 * wave(u))
  },
  steer(p, u, d) {
   steerWheels(p, -26 * d)
   p.turn('body', 0, 0, 3.5 * d)
   whip(p, 0, 5 * d)
  },
  // The tail hangs out, the front wheels point down the road and the body
  // leans on the outer springs.
  drift(p, u, d) {
   const sway = wave(u), late = wave(u, .1)
   p.turn('heart', 0, -22 * d - 2 * d * sway)
   steerWheels(p, -24 * d - 3 * d * late)
   p.turn('body', 0, 0, 5 * d + .8 * d * late)
   whip(p, 0, 9 * d)
   p.turn('pennant', 0, -16 * d)
   smoke(p, u, 4, 1, 'smoke')
  },
  surge(p) {
   p.turn('body', 2.2)
   p.move('body', 0, -.3, .4)
   flaps(p, -9)
   whip(p, 6)
  },
  brake(p) {
   p.turn('body', -2.8)
   p.move('body', 0, -.4, -.4)
   flaps(p, 9)
   whip(p, -8)
  },
  // Three revs on the lights wind up the beacon. Then the clutch bites: the
  // tail squats on its long springs and the snow flies under the flaps.
  start(p, u) {
   const t = u * 3, rev = bump(t, .4, .3) + bump(t, 1.2, .3) + bump(t, 2, .3) + stay(t, 2.25, 2.5, 2.85, 3)
   const load = stay(t, 2.2, 2.5, 2.6, 3)
   p.turn('body', 3 * load)
   p.move('body', 0, -.45 * load, .5 * load)
   flaps(p, -24 * stay(t, 2.32, 2.55, 2.65, 3))
   spinTrim(p, 1080 * slide(t, 0, 3))
   exhaust(p, u, 9, .8 + .7 * rev)
   roll(p, -720 * max(0, (t - 2.3) / .7) ** 2, tools.rear)
   smoke(p, u, 6, stay(t, 2.4, 2.6, 2.85, 3))
  },
  boost(p, u) {
   const t = u * 1.6, fire = stay(t, .34, .56, .96, 1.3), after = stay(t, 1.1, 1.3, 1.34, 1.58)
   deploy(p, {open: stay(t, 0, .27, 1.3, 1.58), out: stay(t, .12, .41, 1.08, 1.4)})
   p.turn('body', 2.6 * fire - .7 * after)
   p.move('body', 0, -.4 * fire, .5 * fire)
   flaps(p, -14 * fire)
   whip(p, 9 * fire)
  },
  nitro(p, u) {
   const t = u * 3, stage = stay(t, .5, .8, 2.36, 2.64), fins = stay(t, .64, 1.08, 1.98, 2.42)
   deploy(p, {open: stay(t, 0, .27, 2.7, 2.98), out: stay(t, .12, .41, 2.48, 2.82)})
   p.move('nitro', 0, 0, 4 * stage)
   p.turn('fin_left', 0, 0, -152 * fins)
   p.turn('fin_right', 0, 0, 152 * fins)
   const lit = stay(t, .34, .56, 2.3, 2.62), blast = stay(t, .84, 1.06, 2.08, 2.4)
   p.turn('body', 1.8 * lit + 1.6 * blast)
   p.move('body', 0, -.3 * lit - .3 * blast, .4 * lit + .4 * blast)
   flaps(p, -10 * lit - 12 * blast)
   whip(p, 5 * lit + 7 * blast)
  },
  item: base.item,
  spin: base.spin,
  launch: base.launch,
  slip(p, u) {
   const t = u * 1.2, fade = 1 - ease(t / 1.2), sway = 26 * sin(2 * PI * t * 1.45) * fade * slide(t, 0, .16)
   p.turn('heart', 0, sway)
   p.turn('body', 0, 0, -sway * .2)
   steerWheels(p, -24 * sin(2 * PI * (t - .05) * 1.45) * fade * slide(t, .05, .3))
   roll(p, -360 * slide(t, 0, 1.2))
   smoke(p, u, 4, fade)
   quiet(p)
  },
  // The bumper hits: the nose dives on its long springs, the hood jumps on its
  // hinge and slams shut again.
  bump(p, u) {
   const t = u * .8, push = t < .16 ? sin(PI / 2 * t / .16) : 1 - slide(t, .2, .68)
   const dive = stay(t, 0, .11, .13, .42) - .35 * stay(t, .28, .48, .5, .78)
   p.move('heart', 0, 0, 2.8 * push)
   p.turn('body', -4.5 * dive)
   p.move('body', 0, -.6 * dive, -.7 * dive)
   p.turn('lid', 13 * stay(t, .05, .2, .2, .4) + 3 * stay(t, .4, .48, .48, .58))
   roll(p, 60 * push)
   steerWheels(p, 12 * stay(t, 0, .16, .2, .6))
   exhaust(p, u, 2, 1.2 * (1 - slide(t, .3, .7)))
  },
  // The wheels drop out of their arches in the air and take the landing.
  ramp_jump(p, u) {
   const t = u * 1.4, fly = (t - .14) / .84, air = fly > 0 && fly < 1 ? 4 * fly * (1 - fly) : 0
   const nose = 9 * stay(t, .06, .34, .42, .86) + 3 * stay(t, .7, .92, .98, 1.12), tail = rear.z * sin(nose / deg)
   p.turn('heart', nose)
   p.move('heart', 0, 10 * air + max(0, tail))
   p.move('body', 0, -1 * stay(t, 0, .07, .1, .24) + 1.4 * stay(t, .14, .4, .74, .98) + spring(t, .98, {depth: 1.6, rate: 2.2, fade: 7}))
   p.turn('lid', 6 * stay(t, .98, 1.08, 1.08, 1.22))
   travel(p, u, 'ramp_jump')
   spinTrim(p, 360 * u)
   smoke(p, u, 5, 1.1 * stay(t, .96, 1, 1.1, 1.35))
   exhaust(p, u, 4, 1)
  },
  respawn: base.respawn,
  // Parked: the buggy crouches, then stands tall on its brass springs while
  // the beacon whirls and the booster looks out of the crate.
  show_off(p, u) {
   const t = u * 2.6, crouch = stay(t, .1, .5, .55, .95), tall = stay(t, .6, 1.05, 1.5, 2)
   p.move('body', 0, -1.3 * crouch + 1.9 * tall, .2 * crouch)
   p.turn('body', 1.2 * crouch - .8 * tall)
   doors(p, stay(t, .4, .75, 2.1, 2.5))
   p.move('booster', 0, 0, reach * .7 * stay(t, .7, 1.1, 1.65, 2.08))
   p.turn('lid', 9 * stay(t, .95, 1.15, 1.2, 1.5))
   spinTrim(p, 1440 * slide(t, .1, 2.5))
   exhaust(p, u, 9, .8 + .8 * tall)
  },
  finish(p, u) {
   const t = u * 3
   flag(p, t, {up: stay(t, .05, .85, 2.15, 2.95), open: stay(t, .7, 1.15, 1.8, 2.27), flutter: stay(t, 1, 1.35, 1.45, 1.85)})
   travel(p, u, 'finish')
   spinTrim(p, 1440 * u)
   exhaust(p, u, 9, 1.2)
  },
  hit(p, u) {
   const k = recoil(u)
   p.turn('body', -2 * k, 0, 4 * k)
   p.move('heart', 0, 0, k)
   quiet(p)
  },
  // A jolt, the rear springs give way and the tail drops. Then the left front
  // wheel folds under, the beacon breaks off its mount and winds down.
  death(p, u) {
   const t = u * 2.4, fell = (from, to) => { const v = max(0, min(1, (t - from) / (to - from))); return v * v }
   const settle = (at, depth) => t < at ? 0 : depth * Math.exp(-6 * (t - at)) * sin(2 * PI * 2.6 * (t - at))
   const sag = fell(.12, .4) + settle(.4, .16), fold = fell(.55, .86) + settle(.86, .07)
   p.turn('body', 9 * sag - 3.5 * fold, 0, -5.5 * fold)
   p.move('body', 0, .5 * stay(t, 0, .1, .1, .2) - .7 * sag - 1.2 * fold)
   const [x, y] = [2.6 * fold, -1.55 * fold]
   p.turn('wheel_front_left', 0, 0, -68 * fold)
   p.move('wheel_front_left', x, y)
   p.turn('wheel_front_right', 0, -14 * slide(t, .5, 1), 0)
   p.turn('wheel_rear_left', 0, 0, 5 * sag)
   p.turn('wheel_rear_right', 0, 0, -5 * sag)
   p.turn('steering', 0, 0, 40 * slide(t, .5, 1))
   link(p, {front_left: [.5 * x, .8 * y]})
   const hang = fell(.86, 1.12) + settle(1.12, .2)
   for (const name of ['beacon', 'trim']) {
    p.turn(name, 0, 0, -21 * hang)
    p.move(name, 1.4 * hang, -.2 * hang)
   }
   spinTrim(p, 540 * (1 - (1 - min(1, t / 1.7)) ** 2))
   p.turn('hatch_low', 74 * fell(.42, .7) + 90 * settle(.7, .16))
   p.turn('lid', 13 * stay(t, .86, 1, 1, 1.2) + 5 * slide(t, 1.05, 1.3))
   whip(p, 16 * slide(t, .5, 1.5), -20 * slide(t, .7, 1.6))
   p.turn('pennant', 34 * slide(t, .7, 1.7))
   p.turn('flap_left', -36 * slide(t, .5, .86))
   p.turn('flap_right', -14 * slide(t, .2, .5))
   exhaust(p, u, 3, 1.4 * (1 - slide(t, 1.4, 2.3)))
  }
 }
 const windy = new Set(['drive', 'ramp_jump', 'finish']), loops = new Set(['idle', 'drive', 'reverse', 'surge', 'brake'])
 return Object.fromEntries(Object.entries(raw).map(([key, clip]) => {
  const layer = key === 'steer' || key === 'drift'
  return [key, dress(layer ? key + '_left' : key, clip, {lean: windy.has(key) ? 1 : 0, room: ['boost', 'nitro', 'item', 'brake'].includes(key) ? 12 : 1, loop: layer || loops.has(key)})]
 }))
}
