import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, fall, hold, strike, knots, ring, hit, death} from '../curves.mjs'
import {vertices, bounds, still} from '../rig.mjs'
import {blow, blink, glance} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {eye, hash, ramp, tone, world} from './coats.mjs'
import {limb} from './parts.mjs'

const {sin, cos, abs, hypot, floor, max, sqrt, PI} = Math
const middle = 27
// Rows of spikes, in degrees from the top. They run along the edges of the body.
const rows = [22.5, 67.5, 112.5].flatMap(angle => sides.map(s => ({name: 'spikes_' + (angle | 0) + side(s), angle: s * angle, x: s * sin(angle * PI / 180), y: cos(angle * PI / 180)})))

function build({bone, box, within}) {
 const beam = limb(box)
 // Eight clean sides: four boxes through one middle, each a hair ahead of the next, so no two ends share a level.
 const round = (paint, z, W, d) => {
  const h = Math.round(W * .414)
  box(paint, 0, middle, z - .39, W, h, d)
  box(paint, 0, middle, z + .39, h, W, d)
  for (const s of sides) box(paint, 0, middle, z + s * .13, W, h, d, {roll: 45 * s})
 }
 bone('heart', 0, middle, 0, null)
 bone('body', 0, middle, 0)
 for (const [z, W, d] of [[0, 18, 10], [-6, 16, 3], [-8.5, 13, 2], [6, 15, 3], [8.5, 10, 2]]) round('skin', z, W, d)
 for (const z of [-2.9, 2.9]) {
  round('band', z, 19, 2)
  for (const s of sides) within([0, middle, z], {roll: -45 * s}, () => box('buckle', 0, 9.7, 0, 4, 1, 4))
 }
 for (const s of sides) box('lid', s * 4.4, 32.2, -9.6, 4, 1, 2, {roll: -s * 8})
 for (const s of sides) box('cheek', s * 4, 25.2, -9.7, 4, 3, 2)
 box('maw', 0, 25, -9.75, 3, 2, 1)
 bone('eyes', 0, 29.6, -9.5, 'body')
 for (const s of sides) box('eye', s * 4.4, 29.6, -9.5, 3, 4, 2)
 bone('lips', 0, 26.4, -9.4, 'body')
 box('lip:3', 0, 26.2, -10.4, 4, 1, 2)
 box('tooth', 0, 25.4, -10.2, 2, 1, 1)
 bone('jaw', 0, 24.4, -9.4, 'body')
 box('lip:2', 0, 24.2, -10.7, 4, 1, 3)
 for (const {name, angle, x, y} of rows) {
  bone(name, x * 9, middle + y * 9, 0, 'body')
  for (const [z, r] of [[-6, 8.5], [0, 9.6], [6, 8], ...(angle ** 2 < 5000 ? [[8.7, 5.3]] : [])]) within([0, middle, z], {roll: -angle}, () => box('spike', 0, r, 0, 1, 3, 1, {pitch: 24}))
 }
 bone('dorsal', 0, 35.6, -.5, 'body')
 for (const [i, pitch] of [6, 34, 62].entries()) within([.26 * i - .26, 35, -.5], {pitch}, () => box('fin:back', 0, 3 + i % 2 * .5, 0, 1, 6 + i % 2, 3))
 for (const s of sides) {
  bone('fin_' + side(s), s * 8.6, 26, -.4, 'body')
  within([s * 8.6, 26, -.4], {yaw: -s * 38}, () => {
   for (const [i, roll] of [24, 0, -24].entries()) within([0, 0, .26 * i - .26], {roll: s * roll}, () => box('fin:side', s * (2.6 + i % 2 * .5), 0, 0, 5 + i % 2, 3, 1))
  })
 }
 bone('tail', 0, middle, 9, 'body')
 box('skin', 0, middle, 10.5, 5, 6, 4)
 bone('fan', 0, middle, 12, 'tail')
 for (const [i, pitch] of [-39, -13, 13, 39].entries()) within([.26 * i - .39, middle, 11.4], {pitch}, () => box('fin:tail', 0, 0, 3.8 - (i % 3 ? 0 : .5), 1, 3, i % 3 ? 7 : 6))
 bone('basket', 0, 20, 0)
 box('plank', 0, 11.8, 0, 8, 4, 8)
 box('rim', 0, 14, 0, 9, 1, 9)
 for (const s of sides) box('buckle', s * 4, 11.8, 0, 1, 3, 3)
 for (const s of sides) {
  bone('ropes_' + side(s), s * 3.8, 13.8, 0, 'basket')
  for (const e of sides) beam('rope', [s * 3.8, 13.8, e * 3.4], [s * 4.8, 21.5, e * 3], 1, 1)
 }
 bone('letter', -1.6, 14.5, -1.4, 'basket')
 box('cream+airmail', -1.6, 15.1, -1.4, 4, 3, 1, {roll: 9, yaw: 10})
 bone('parcel', 1.6, 14.5, .8, 'basket')
 box('hemp+string:1', 1.6, 14.9, .8, 3, 3, 3, {yaw: -12})
 bone('box', -1.7, 14.5, 1.8, 'basket')
 box('red+string:1', -1.7, 14.6, 1.8, 3, 2, 3, {yaw: 8})
}

const sun = ramp('8a4a16 b96c1c e0962a f5b838 fdd458 feeb93'), umber = ramp('4a2413 65341a 834a1d 9f6122 b97a2b cf9238')
const spots = [[0, -7.4, 1.5], [32, -6, 1.8], [78, -6, 1.9], [38, 0, 1.8], [72, .4, 1.9], [0, 6.4, 1.9], [42, 6.4, 2.1], [86, 6.4, 2], [28, 9.4, 1.3]].flatMap(([angle, z, r]) => sides.map(s => {
 const R = sqrt(92 - z * z)
 return [s * sin(angle * PI / 180) * R, cos(angle * PI / 180) * R, z, r]
}))
const coats = {
 eye: eye('2f7f8f'),
 // Gold with umber spots above, a cream belly and chin below.
 skin: world(({side, at: [x, y, z]}) => {
  const up = y - middle, grain = (hash(floor(x / 2) + 5 * floor(z / 2), floor(y / 2), 3) - .5) * .9
  const line = (z < -7 ? -.6 : -2.6) + .7 * sin(z * 1.1) - (side === 1 && abs(x) > 5 ? 1 : 0)
  if (up < line) return tone('cream', (up > line - 1 ? 4.6 : 3.7 + up * .09) + grain - (side === 5 ? .8 : 0))
  const gap = spots.reduce((near, [sx, sy, sz, r]) => Math.min(near, hypot(x - sx, up - sy, z - sz) - r), 9)
  if (gap < 0) return tone(umber, 2.4 + (gap < -.9 ? -1 : 0) + grain * .6)
  return tone(sun, (up < line + 1.2 ? 4.2 : 3 + up * .1) + grain - (gap < .5 ? .8 : 0))
 }),
 lid: ({side, x}) => tone(sun, side === 4 ? 4 : side === 5 ? 1 : 2 + x % 2 * .6),
 cheek: ({side, x, y, W, H}) => side === 1 && y === 1 && x > 0 && x < W - 1 ? ramps.pink[3 + x % 2] : tone('cream', side === 4 ? 5 : side === 5 ? 2 : y === 0 ? 4.6 : y === H - 1 ? 2.6 : 3.6),
 maw: () => ramps.red[0],
 lip: ({side, x, y, W}, [level]) => tone('red', +level + (side === 4 ? 2 : side === 5 ? -1 : side === 1 && x > 0 && x < W - 1 ? 1 : 0)),
 tooth: ({side, x}) => ramps.cream[side === 1 ? 5 - x % 2 : 3],
 spike: ({side, y}) => side === 4 ? ramps.cream[5] : y === 0 ? ramps.cream[5] : y === 1 ? ramps.cream[3] : umber[2],
 // Webbed fins: dark ribs, bright skin between them and a pale hem.
 fin: world(({side, x, y, W, H, at: [px, py, pz]}, [part]) => {
  const far = part === 'back' ? hypot(py - 35, pz + .5) : part === 'side' ? hypot(abs(px) - 8.6, py - 26, pz + .4) : hypot(py - middle, pz - 11.4)
  const across = part === 'back' ? x : y, size = part === 'back' ? W : H, rim = part === 'side' ? 4.6 : 5.9
  if (size === 1) return ramps.red[part === 'back' && side === 4 ? 5 : far > rim ? 4 : 1]
  return far > rim ? tone('orange', 4 + (across === 1 ? 0 : 1)) : tone('red', across === 1 ? 1.4 : 3 + (far > rim - 2 ? 1 : 0) - (far < 2 ? 1 : 0))
 }),
 // Woven strap with a stitched seam.
 band: ({side, x, y, W, H}) => {
  if (side === 1 || side === 3) return ramps.navy[(x + y) % 5 ? 2 : 3]
  const along = side > 3 ? x : y, across = side > 3 ? y : x
  return along % 3 === 1 && across === 0 ? ramps.gold[4] : tone('navy', (across ? 2 : 3.4) - (along % 3 === 2 ? 1 : 0))
 },
 buckle: ({side, x, y, W, H}) => {
  const edge = x === 0 || y === 0 || x === W - 1 || y === H - 1
  if (W < 3 || H < 3) return ramps.gold[2 + (x + y) % 2]
  return edge ? ramps.gold[y === 0 || x === 0 ? 5 : 3] : ramps.navy[side === 4 && x === 1 ? 1 : 2]
 },
 plank: ({side, x, y, W, H}) => {
  if (side > 3) return tone('wood', 1 + (x % 3 ? 1 : 0) + hash(x, y >> 2))
  if (x === 0 || x === W - 1) return tone('wood', y === 0 ? 2 : 1)
  return tone('wood', (y % 2 ? 2 : 3.6) + (hash(x >> 1, y, side) - .5) * 1.6)
 },
 rim: face => {
  const {side, x, y, W, H} = face, open = side === 4 && Math.min(x, y, W - 1 - x, H - 1 - y) > 0
  return open ? ramps.leather[(x + y) % 3 ? 0 : 1] : side > 3 ? surface(ramps.gold, face) : ramps.gold[x % 8 === 0 ? 5 : 3 - x % 2]
 }
}

// Fills the body with air and lifts it by as much, so its belly stays clear of the parcels. `up` raises the spikes.
function swell(p, air, up = max(0, air), wide = air) {
 p.grow('body', 1 + .25 * wide, 1 + .25 * air, 1 + .22 * wide)
 p.move('body', 0, (air > 0 ? 3.7 : 2.25) * air)
 for (const {name, x, y} of rows) p.move(name, x * 1.5 * up, y * 1.5 * up)
}
// Side fins row: out and back along the flank with a late twist. `spread` holds them away from the body.
function row(p, u, cycles, size, spread = 0) {
 for (const s of sides) p.turn('fin_' + side(s), 0, -s * (size * wave(u, s * .06, cycles) - spread), s * .7 * size * wave(u, .25 + s * .06, cycles))
}
const lowest = (p, test) => bounds(vertices(p.bones, Object.fromEntries(p.bones.map(bone => [bone.name, {...still(), ...p.pose[bone.name]}])), bone => test.test(bone.name))).low[1]

const motion = {
 step: .05,
 trail: {
  fan: {hz: 2.4, fade: .3, limit: 26, death: {fade: .5}},
  basket: {hz: 1.1, fade: .22, hang: true, limit: 18, death: {limit: 0}}
 },
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'cruise', length: 1.6, loop: true, travel: true},
  {key: 'puff', length: 3.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  const left = glance(u, .12, .18, .32, .42), right = glance(u, .58, .64, .74, .86)
  swell(p, .14 * wave(u, .1, 2), .15 * breath(u))
  p.move('heart', .5 * wave(u, .3), .9 * wave(u, 0, 2))
  p.turn('heart', 1.6 * wave(u, .2, 2), 13 * left - 11 * right, 2.4 * wave(u, .35))
  row(p, u, 4, 20)
  p.turn('tail', 0, -9 * left + 8 * right + 7 * wave(u, .05, 2))
  p.turn('dorsal', 5 * wave(u, .5) - 8 * strike(u, .5, .05))
  p.turn('jaw', -9 * max(0, wave(u, .3, 2)))
  blink(p, 4 * u, [.45, 2.3, 2.52, 3.5])
 },
 cruise(p, u) {
  swell(p, .1 * wave(u, .15, 2), 0)
  p.move('heart', .7 * wave(u, .05), .7 * wave(u, .1, 2))
  p.turn('heart', -5 + 1.5 * wave(u, .3, 2), 6 * wave(u), 3 * wave(u, .15))
  p.turn('tail', 0, -22 * wave(u, .08))
  p.turn('fan', 0, -16 * wave(u, .2))
  p.turn('dorsal', 7 + 3 * wave(u, .2, 2))
  p.turn('basket', -8)
  row(p, u, 2, 26, -6)
  p.turn('jaw', -7 * max(0, wave(u, .3, 2)))
  blink(p, 1.6 * u, [.9])
 },
 puff(p, u) {
  // A fright, a gulp, a pop to full size, a proud and shaky hold, then a long raspberry.
  const t = 3.4 * u, fright = hold(t, .06, .16, .3, .5), gulp = hold(t, .3, .55, .62, .72), out = hold(t, 1.95, 2.1, 2.7, 2.95)
  const air = knots(t, [[0, 0], [.3, .1], [.6, -.35], [.82, 1.2], [.95, .92], [1.1, 1.02], [1.95, 1], [2.75, .05], [2.95, -.16], [3.4, 0]])
  const up = hold(t, .08, .2, 2, 2.6) * (.4 + .6 * smooth((t - .62) / .15)), full = hold(t, .7, .85, 1.95, 2.1)
  const shake = sin(2 * PI * 7 * t) * full * smooth((t - 1) / .3), buzz = sin(2 * PI * 6.5 * t) * out
  swell(p, air + .035 * shake + .05 * buzz, up)
  p.move('heart', 0, 1.6 * fright - 1.2 * gulp + 2.4 * hold(t, .66, .9, 1.9, 2.8), -.8 * fright + 3 * hold(t, 1.95, 2.5, 2.7, 3.3))
  p.turn('heart', 9 * gulp - 4 * full + 7 * out, 4 * buzz, .9 * shake + 3 * wave(t, 0, .9) * out)
  p.turn('jaw', -34 * gulp - 6 * full * smooth((t - 1.8) / .15) - out * (14 + 13 * sin(2 * PI * 6.5 * t)))
  p.turn('lips', 22 * gulp + out * (10 - 13 * sin(2 * PI * 6.5 * t)))
  p.move('lips', 0, 0, -.5 * out)
  p.move('jaw', 0, 0, -.7 * out)
  p.grow('eyes', 1 + .12 * fright, 1 + .2 * fright + .1 * full - .35 * out, 1)
  row(p, t / 3.4, 17, 11 * full + 6 * out, 30 * full + 18 * fright)
  p.turn('dorsal', -12 * full - 10 * fright)
  p.turn('tail', 0, 9 * shake * .4 + 16 * buzz * .6)
  const leap = (name, at, high, tilt) => {
   const k = hold(t, at, at + .16, at + .16, at + .34) + .25 * hold(t, at + .34, at + .42, at + .42, at + .5)
   p.move(name, 0, high * k)
   p.turn(name, tilt * k, 0, -tilt * k)
  }
  leap('letter', .74, 2.4, 14)
  leap('parcel', .78, 1.9, -10)
  leap('box', .82, 1.7, 9)
  blink(p, t, [.62, 3.05])
 },
 hit(p, u) {
  const k = blow(u)
  swell(p, .45 * k, max(0, k))
  p.move('heart', 0, 1 * k, 2 * k)
  p.turn('heart', 12 * k, 8 * k, 9 * k)
  row(p, u, 1, 4, 34 * k)
  p.turn('tail', 0, -14 * k)
  p.turn('jaw', -20 * max(0, k))
  blink(p, 0, [], hold(u, 0, .1, .55, .9))
 },
 death(p, u) {
  // The air whistles out, the basket lands, the body rolls off it and comes to rest on its flank with slack ropes.
  const shock = strike(u, .05, .07), out = smooth((u - .08) / .5), sink = fall((u - .1) / .36), tip = smooth((u - .38) / .24), down = smooth((u - .47) / .16)
  const flap = hold(u, .06, .14, .34, .48) * sin(2 * PI * 5 * 2 * u), thud = ring(2 * u, 1.22, 2.6, 5)
  swell(p, .5 * shock - .75 * out - .16 * thud, shock - .7 * out, .3 * shock - .5 * out + .2 * thud)
  p.turn('heart', 8 * shock, 14 * out)
  p.grow('body', 1 - .14 * tip, 1 + .06 * tip, 1 + .08 * tip)
  p.turn('body', 0, 6 * flap - 16 * down, 5 * flap - 90 * tip)
  p.move('body', 15.5 * tip)
  for (const s of sides) {
   p.turn('fin_' + side(s), 0, -s * (14 * out + 14 * tip), s * 14 * flap)
   p.move('fin_' + side(s), s * 1.8 * tip)
  }
  p.turn('tail', 0, 10 * flap + 8 * tip)
  p.turn('dorsal', 9 * out)
  p.move('dorsal', 0, .5 * out)
  p.turn('jaw', -10 * hold(u, .06, .12, .4, .5) - 9 * tip)
  p.turn('ropes_left', 0, 0, -56 * tip)
  p.grow('ropes_left', 1, 1 - .55 * tip, 1)
  p.turn('ropes_right', 0, 0, -88 * tip)
  p.land(sink, /^basket$/)
  p.move('body', 0, 2.5 * hold(u, .36, .46, .48, .6) - down * lowest(p, /^(body|spikes_.*|fin_.*|tail|dorsal)$/) + 1.4 * hold(u, .6, .67, .67, .75))
  blink(p, 0, [], smooth((u - .5) / .12))
 }
}

export default {
 id: 'blimp_puffer',
 story: 'A pufferfish swallowed enough warm air to float and now tows the small parcels between the islands. When it is startled, the parcels get startled too.',
 role: 'Creature', health: 12, collision: {width: 1, height: 1.6}, yaw: .64, pitch: .2, floats: true,
 egg: ['#f2b22a', '#1f475e'], build, coats, motion
}
