import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hit, death} from '../moves.mjs'
import {addStyles, tone, noise, border, runs} from '../paint.mjs'
import {ease, slide, stay} from './parts.mjs'

const {sin, cos, PI, max, min, abs} = Math

// Paints of its own. A face number names the face that looks inward or outward:
// 0 = -X, 1 = front, 2 = +X, 3 = back, 4 = top, 5 = bottom.
addStyles({
 // A turned brass post: a bright edge, a dark edge and a collar at each end.
 vl_post(f) {
  const {x, y, W, H, side} = f, end = min(y, H - 1 - y)
  if (side > 3) return tone('brass', 2 + (x + y) % 2)
  if (end === 1) return tone('brass', x === 0 ? 1 : 0)
  if (end === 0) return tone('brass', x === 0 ? 4 : 3)
  return tone('brass', x === W - 1 ? 1 : end === 2 ? 4 : 3)
 },
 // A brass drip edge with a worn lip.
 vl_drip(f) {
  const {x, y, side} = f
  if (side < 4) return tone('brass', noise(x >> 1, side, 5) > .78 ? 4 : noise(x >> 1, side, 9) > .84 ? 2 : 3)
  return tone('brass', (side === 4 ? 3 : 1) + (noise(x >> 1, y >> 1, side) > .72 ? 1 : 0))
 },
 // Window glass with aurora curtains: every column hangs from its own height.
 vl_glass(f) {
  const {x, y, W, H, side} = f
  if (side !== 1) return tone('glow', 1 + runs(f))
  if (x + y === 1 || x + y === 2 && x === 1) return tone('snow', 4)
  const top = H * .3 + sin(x * 1.15 + .6) * 1.6 + noise(x, 1, 3), d = y - top
  if (d < -1) return tone('glow', noise(x, y, 4) > .8 ? 1 : 0)
  if (d < 0) return tone('glow', 2)
  return tone('glow', 4.4 - d * .52 + (noise(x, 2, 7) > .55 ? .7 : 0))
 },
 // Blackened window frame with a lit upper edge.
 vl_frame(f) {
  const {x, y, W, H, side} = f
  return tone('strap', (side === 4 || side < 4 && y === 0 ? 3 : side === 5 ? 0 : 1) + (noise(x >> 1, y, side) > .64 ? 1 : 0))
 },
 // The side panes burn brighter: they stay hidden until the shutters open.
 vl_pane(f) {
  const {x, y, W, H, side} = f
  if (side > 3 || W < 3) return tone('glow', 2 + runs(f))
  const crest = H * .5 + sin(x * 1.3 + side) * 1.8, d = abs(y - crest)
  return tone('glow', 4.6 - d * .62 + (noise(x, 3, side) > .6 ? .6 : 0))
 },
 // A louvred shutter. The argument is its outward face, the other one is a mirror.
 vl_shutter(f, out) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (side === Number(out)) {
   if (edge === 0) return (x === 0 || x === W - 1) && (y === 1 || y === H - 2) ? tone('brass', 4) : tone('cloth', y === 0 ? 4 : y === H - 1 ? 2 : 3)
   return y % 2 ? tone('strap', 3 - (noise(x, y, 6) > .8 ? 1 : 0)) : tone('strap', 0)
  }
  if (side < 4 && W > 3) {
   if (edge === 0) return tone('brass', y === 0 || x === 0 ? 3 : 1)
   return tone('glow', 3.4 - abs((x + y) % 7 - 3) * .8)
  }
  return tone('cloth', 2 + runs(f) + (side === 4 ? 1 : 0))
 },
 vl_slat: f => tone('strap', (f.side === 4 ? 4 : f.side === 5 ? 1 : 3) - (noise(f.x, f.y, f.side) > .7 ? 1 : 0)),
 // Wind cups. The argument holds the coat, the inward face and the open lip.
 // The bowl is dark gold inside and darkest at its bottom. Face 9 means none.
 vl_cup(f, [coat, inner, lip]) {
  const {x, y, W, H, side} = f, n = noise(x >> 1, y >> 1, side + W)
  if (side === Number(inner)) {
   if (inner === lip) return border(f) ? tone('brass', 1) : tone('brass', 0)
   return tone('brass', n > .5 ? 1 : 2)
  }
  if (side === Number(lip)) return coat === 'o' ? tone('cloth', 5 - (n > .6 ? 1 : 0)) : tone('fur', 6 - (n > .6 ? 1 : 0))
  const light = (side === 4 ? 1 : side === 5 ? -1 : H > 1 && y === 0 ? 1 : H > 2 && y === H - 1 ? -1 : 0) + (n > .74 ? 1 : n < .16 ? -1 : 0)
  return coat === 'o' ? tone('cloth', 3 + light) : tone('fur', 5 + light)
 },
 // The tail vane: white cloth on a brass spar with black bands and an orange end.
 vl_fin(f) {
  const {x, y, W, H, side} = f
  if (side !== 0 && side !== 2) return tone('fur', 4 + runs(f))
  const along = side === 2 ? x : W - 1 - x
  if (along >= W - 2) return tone('cloth', 3 + (y === 0 ? 1 : 0) - (y === H - 1 ? 1 : 0))
  if (along % 3 === 1) return tone('black', 2 + (y === 0 ? 1 : 0))
  return tone('fur', 6 - (y === H - 1 ? 2 : 0) - (noise(x, y, 5) > .8 ? 1 : 0))
 },
 // A glowing crystal with one lit edge.
 vl_shard(f) {
  const {x, y, W, H, side} = f
  if (side > 3) return tone('glow', 2 + runs(f))
  return tone('glow', (x === 0 ? 4 : x === W - 1 ? 1 : 2.6) + (noise(x, y, side) > .7 ? 1 : 0) - y / H)
 },
 // Aurora meter on the back: a staircase of light behind black glass.
 vl_meter(f) {
  const {x, y, W, H, side} = f, edge = border(f)
  if (side !== 3) return tone('brass', 2 + runs(f))
  if (edge === 0) return tone('brass', (x === 0 || x === W - 1) && (y === 0 || y === H - 1) ? 0 : x === 0 || y === 0 ? 4 : 2)
  if (x + y >= 6) return tone('glow', x - 1 + (x + y === 6 ? 1 : 0))
  return tone('black', x + y === 2 ? 4 : 1)
 },
 // The bell: orange enamel over a bright brass lip.
 vl_bell(f) {
  const {x, y, side} = f
  if (side === 5) return tone('strap', 1 + (x + y) % 2)
  if (side === 4) return tone('brass', 3 + (x + y) % 2)
  return y ? tone('cloth', x === 0 ? 2 : 4) : tone('cloth', x === 0 ? 3 : 5)
 }
})

const arms = [[1, 0], [0, -1], [-1, 0], [0, 1]]
const faceOf = (x, z) => x ? x > 0 ? 2 : 0 : z > 0 ? 3 : 1

export function model(creature) {
 const {bone, box, beam} = creature('vane_lantern', {
  story: 'A lamp stove that drinks the aurora. Four wind cups spin on its roof and its window glows brighter the harder the sky shimmers. When the sky is rich it swings its shutters open and lets the light out.',
  role: 'Creature', health: 16, collision: {width: 1, height: 2.75}, yaw: .55, pitch: .24, floats: true
 })
 bone('heart', 0, 26, 0, 'root')
 // Lantern body: a dark core between four brass posts.
 box('stove', 0, 26, 0, 8, 12, 8)
 for (const s of sides) for (const e of sides) box('vl_post', s * 5, 26, e * 5, 2, 12, 2)
 // Window frame around the recessed glass.
 box('vl_frame', 0, 31, -5, 8, 2, 2)
 box('vl_frame', 0, 20.5, -5, 8, 1, 2)
 for (const s of sides) box('vl_frame', s * 3.5, 25.5, -5, 1, 9, 2)
 // Back plate with the aurora meter and a vent.
 box('vl_meter', 0, 27.5, 4.5, 7, 7, 1)
 box('louvre', 0, 22, 4.5, 6, 3, 1)
 // Stepped roof under one slab of snow that sags over the front and one side.
 box('vl_drip', 0, 32.5, 0, 14, 1, 14)
 box('livery', 0, 34, 0, 12, 2, 12)
 box('snow', 0, 35.5, 0, 11, 1, 11)
 box('snow', .5, 36.5, .5, 8, 1, 8)
 box('snow', -2, 34.75, -6.25, 5, 2, 1)
 box('snow', 6.25, 34.75, 1.5, 1, 2, 6)
 box('iron', 0, 37.5, 0, 4, 1, 4)
 box('iron', 0, 38.5, 0, 2, 1, 2)
 // Icicles under the front eave.
 box('ice', -5.25, 30.5, -6.5, 1, 3, 1)
 box('ice', -3.75, 31, -6.5, 1, 2, 1)
 box('ice', 4.5, 31, -6.5, 1, 2, 1)
 // Stepped base and the funnel.
 box('livery', 0, 19, 0, 14, 2, 14)
 box('vl_drip', 0, 17.5, 0, 12, 1, 12)
 box('stove', 0, 16.5, 0, 8, 1, 8)
 box('brass', 0, 15.5, 0, 6, 1, 6)
 box('brass', 0, 14.5, 0, 4, 1, 4)
 // Bracket of the tail vane.
 box('brass', 0, 33.5, 7.5, 2, 1, 4)

 bone('pane_front', 0, 25.5, -4)
 box('vl_glass', 0, 25.5, -4.5, 6, 9, 1)
 for (const s of sides) {
  bone('pane_' + side(s), s * 4, 26, 0)
  box('vl_pane', s * 4.5, 26, 0, 1, 10, 7)
  bone('shutter_' + side(s), s * 6.25, 26, 4)
  box('vl_shutter:' + (s > 0 ? 2 : 0), s * 5.75, 26, 0, 1, 11, 8)
  for (const y of [23, 25.7, 28.4]) box('vl_slat', s * 6.45, y, 0, 1, 1, 6, {roll: -s * 28})
  for (const y of [22.5, 29.5]) box('brass', s * 6.25, y, 4, 1, 2, 1)
  box('brass', s * 6.75, 26, -3.25, 1, 2, 1)
 }

 bone('cups', 0, 40, 0)
 box('brass', 0, 40, 0, 4, 2, 4)
 box('livery', 0, 41.5, 0, 3, 1, 3)
 box('brass', 0, 43, 0, 1, 2, 1)
 arms.forEach(([x, z], i) => {
  // Every cup leads with its round back, so the wind fills the open side.
  const [a, b] = arms[(i + 1) % 4], coat = i % 2 ? 'w' : 'o', lip = faceOf(-a, -b), y = 41.5
  const put = (paint, r, h, t, w, tall, d) => box(paint, x * r + a * t, h, z * r + b * t, ...x ? [w, tall, d] : [d, tall, w])
  beam('iron', [1.5 * x, 40.2, 1.5 * z], [6.5 * x, y, 6.5 * z], 1, 1)
  put('vl_cup:' + coat + '5' + lip, 9, y + 2.5, -1.5, 4, 1, 3)
  put('vl_cup:' + coat + '4' + lip, 9, y - 2.5, -1.5, 4, 1, 3)
  put('vl_cup:' + coat + faceOf(x, z) + lip, 6.5, y, -1.5, 1, 4, 3)
  put('vl_cup:' + coat + faceOf(-x, -z) + lip, 11.5, y, -1.5, 1, 4, 3)
  put('vl_cup:' + coat + lip + lip, 9, y, .5, 4, 4, 1)
  put('vl_cup:' + coat + '99', 9, y, 1.5, 2, 2, 1)
 })

 bone('tail', 0, 34, 8.5)
 box('iron', 0, 35, 8.5, 1, 5, 1)
 box('brass', 0, 35.5, 11, 1, 1, 4)
 box('vl_fin', 0, 35.5, 14.5, 1, 5, 5)
 box('vl_fin', 0, 35.5, 18, 1, 7, 2)

 // The crystal hangs from a bone of its own beside the heart. Both move as one
 // until the socket lets go.
 bone('drop', 0, 26, 0, 'root')
 bone('crystal', 0, 14, 0, 'drop')
 box('vl_shard', 0, 12.5, 0, 3, 3, 3, {yaw: 45})
 box('vl_shard', 0, 10.5, 0, 2, 1, 2, {yaw: 45})
 // Three spark emitters stand around the crystal, just outside its faces.
 for (const [name, x, y, z] of [['front', 0, 11.5, -3], ['left', -3, 12.5, .5], ['right', 3, 10.5, .5]]) {
  bone('spark_' + name + '_0', x, y, z, 'crystal')
  box('aurora', x, y, z, 1, 1, 1)
 }
 bone('chain', 0, 10, 0, 'crystal')
 box('iron', 0, 9, 0, 1, 2, 1)
 bone('bell', 0, 8, 0, 'chain')
 box('brass', 0, 7.5, 0, 2, 1, 2)
 box('vl_bell', 0, 6, 0, 3, 2, 3)
 box('brass', 0, 4.5, 0, 4, 1, 4)
 box('iron', 0, 3.75, 0, 1, 1, 1)
}

const panes = ['pane_front', 'pane_left', 'pane_right'], degrees = 180 / PI
// The heart and the hanging crystal share one pivot and one pose.
function float(p, y, pitch = 0, roll = 0) {
 for (const name of ['heart', 'drop']) {
  p.move(name, 0, y)
  p.turn(name, pitch, 0, roll)
 }
}
// Opens a shutter by degrees. Both doors hinge on the rear posts.
const open = (p, name, angle) => p.turn('shutter_' + name, 0, name === 'left' ? -angle : angle)
// The three emitters take turns: each one fires once per `every` seconds.
const sparks = (p, t, every, strength = 1) => ['front', 'left', 'right'].forEach((name, i) =>
 p.grow('spark_' + name + '_0', (t / every + i / 3) % 1 * every < .25 ? strength : 0))
// A pull of gravity from rest to rest: it starts slowly and ends at full speed.
const fall = (t, from, to) => max(0, min(1, (t - from) / (to - from))) ** 2
// A hop that leaves and meets the floor at the same speed.
const hop = (t, from, to) => {
 const v = (t - from) / (to - from)
 return v > 0 && v < 1 ? 4 * v * (1 - v) : 0
}

// The rim it rolls over in its death, seen from the pivot: funnel lip, lower drip
// edge, base. An edge carries the load until the next one has turned down to it.
const rim = [[2, -12], [6, -9], [7, -8]], handover = [Math.atan2(3, 4), PI / 4, PI]
const above = ([z, y], a) => z * sin(a) - y * cos(a)
const rolled = (from, to) => rim.reduce((sum, [z, y], i) => {
 const a = i ? max(from, handover[i - 1]) : from, b = min(to, handover[i])
 return b > a ? sum - y * (sin(b) - sin(a)) - z * (cos(b) - cos(a)) : sum
}, 0)

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true, spins: true}, {key: 'drift', length: 2, loop: true, travel: true, spins: true},
  {key: 'gather', length: 6, gesture: true}, hit(.6), death(3.2)
 ],
 idle(p, u) {
  float(p, 1.2 * wave(u), 1.5 * wave(u, .2), 2 * wave(u, .35))
  p.turn('cups', 0, 720 * u)
  p.turn('tail', 0, 5 + 14 * wave(u, .1) + 3 * wave(u, .3, 2))
  p.turn('chain', 6 * wave(u, .4), 0, 7 * wave(u, .55))
  p.turn('bell', 5 * wave(u, .5), 0, 6 * wave(u, .68))
  sparks(p, 4 * u, 2)
 },
 drift(p, u) {
  float(p, .6 * wave(u), -11, 2 * wave(u, .2))
  p.turn('cups', 0, 1080 * u)
  p.turn('tail', 0, 7 * wave(u, .3))
  p.turn('chain', -11 + 3 * wave(u, .4), 0, 4 * wave(u, .45))
  p.turn('bell', -9 + 4 * wave(u, .55), 0, 5 * wave(u, .6))
  sparks(p, 2 * u, 1)
 },
 // It settles, climbs, swings the shutters open one after the other and lets
 // the light swell once. Then it closes up and sinks back.
 gather(p, u, t) {
  const up = stay(t, .55, 1.7, 4.6, 5.8), load = stay(t, 0, .5, .55, 1.3), sway = stay(t, .8, 2, 4.2, 5.7)
  float(p, 3.5 * up - 1.6 * load, 2.5 * load - 1.5 * up, 0)
  p.turn('cups', 0, 180 * t + 1080 * slide(t, .4, 5.4))
  open(p, 'left', 112 * stay(t, 1.35, 2.25, 4.1, 4.9))
  open(p, 'right', 112 * stay(t, 1.75, 2.65, 4.35, 5.15))
  const swell = stay(t, 2.3, 3.2, 3.3, 4.2)
  // Every pane bulges out of its own window and hardly stretches in the frame.
  for (const name of panes) p.grow(name, 1 + (name === 'pane_front' ? .08 : .5) * swell, 1 + .08 * swell, 1 + (name === 'pane_front' ? .5 : .1) * swell)
  p.turn('tail', 0, 16 * sin(2 * PI * t / 3) * sway)
  p.turn('chain', 5 * sin(2 * PI * t / 2) * sway, 0, 6 * sin(2 * PI * (t - .4) / 2) * sway)
  p.turn('bell', 5 * sin(2 * PI * (t - .25) / 2) * sway, 0, 6 * sin(2 * PI * (t - .65) / 2) * sway)
  sparks(p, t, .6, stay(t, .9, 1.6, 4.6, 5.4))
 },
 // One shove. The doors and the bell rattle once, a moment later.
 hit(p, u, t) {
  const knock = (from, peak, to) => t < peak ? 1 - (1 - max(0, (t - from) / (peak - from))) ** 2 : 1 - ease((t - peak) / (to - peak))
  const k = knock(0, .1, .5)
  float(p, -.6 * k, 11 * k, 6 * k)
  p.turn('cups', 0, 360 * u)
  open(p, 'left', 20 * knock(.03, .15, .45))
  open(p, 'right', 12 * knock(.06, .2, .5))
  p.turn('tail', 0, 18 * knock(0, .15, .6))
  p.turn('chain', -14 * knock(.03, .15, .5), 0, 0)
  p.turn('bell', -12 * knock(.06, .2, .44) + 5 * stay(t, .34, .46, .46, .6), 0, 0)
  sparks(p, t, .3, t < .3 ? 1 : 0)
 },
 // The socket lets go of the crystal, the cups lose the wind and the lantern
 // sinks in two steps. It lands on the lip of its funnel, rolls back over the edge
 // of its base and comes to rest on the tail vane, which props it up like a
 // kickstand. The left door drops open until it meets the floor.
 death(p, u, t) {
  const rest = Math.atan2(14, 12) * degrees, tip = 11 * slide(t, .5, 1.2)
  const lean = tip + (rest - tip) * fall(t, 1.6, 2.15) - 6 * hop(t, 2.15, 2.5) - 1.5 * hop(t, 2.5, 2.68)
  const a = lean / degrees, touch = max(...rim.map(edge => above(edge, a)))
  // The height falls 5 units, catches a last breath of wind and gives up.
  const air = 26 - 6 * slide(t, .4, .95) + .6 * slide(t, .9, 1.15)
  const height = t < 1.4 ? air + (touch - air) * fall(t, 1.1, 1.4) : touch + 1.1 * hop(t, 1.4, 1.6)
  const slip = t < 1.4 ? 0 : rolled(11 / degrees, a)
  p.move('heart', 0, height - 26, slip)
  p.turn('heart', lean)
  p.turn('cups', 0, 225 * (1 - (1 - min(1, t / 2.5)) ** 2))
  // The free corner of the door swings no further than the floor lets it.
  const room = (touch - 5.5 * cos(a)) / max(.01, sin(a)) - 4, stop = Math.acos(-max(-1, min(1, room / 8))) * degrees
  open(p, 'left', min(stop, 150 * fall(t, 1.65, 2.2)) - 14 * hop(t, 2.2, 2.52) - 4 * hop(t, 2.52, 2.7))
  open(p, 'right', 10 * hop(t, 1.4, 1.65) + 6 * hop(t, 2.05, 2.3))
  p.turn('tail', 0, 20 * stay(t, .5, 1.1, 1.3, 2.1))
  const over = 90 * fall(t, .3, .8) - 7 * hop(t, .8, 1.02) - 2 * hop(t, 1.02, 1.14), b = over / degrees
  p.move('crystal', 0, (t < .3 ? 14 - 3.25 * fall(t, .1, .3) : 10.75 * cos(b) + 2.12 * sin(b)) - 14, -6 * slide(t, .25, 1))
  p.turn('crystal', over)
  p.turn('bell', 12 * hop(t, .5, .95), 0, 0)
  sparks(p, t, .3, t < .5 ? 1 : 0)
 }
}
