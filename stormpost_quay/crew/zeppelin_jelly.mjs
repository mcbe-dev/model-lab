import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, fall, hold, strike, knots, ring, range, hit, death} from '../curves.mjs'
import {vertices, bounds, still} from '../rig.mjs'
import {blow, blink, glance} from './acts.mjs'
import {ramps, surface, cluster} from '../tones.mjs'
import {eye, tone} from './coats.mjs'
import {limb} from './parts.mjs'

const {sin, cos, acos, max, PI} = Math
// Seven tentacles, counted in degrees from the front. The gap in front shows the basket.
const arms = [64, 101, 139, 180, -139, -101, -64].map((angle, i) => ({i, x: sin(angle * PI / 180), z: -cos(angle * PI / 180), names: ['tentacle_', 'mid_', 'tip_'].map(name => name + i)}))
const frills = range(8).map(i => ({name: 'frill_' + i, x: -sin(PI * i / 4), z: -cos(PI * i / 4)}))
const joints = [[6.4, 25], [8.2, 19.8], [7.8, 14.6], [9.2, 9.6]]

function build({bone, box, within}) {
 const beam = limb(box)
 // Eight gores of one height. The diagonal ones sit a little lower, so no two tops share a level.
 const course = (y, W, h, [even, odd]) => {
  for (const i of range(4)) box(i % 2 ? odd : even, 0, y - i % 2 * .26, 0, W, h, Math.round(W * .414), {yaw: 45 * i})
 }
 bone('heart', 0, 26, 0, null)
 bone('bell', 0, 25, 0)
 for (const [y, W, h, level] of [[30, 19, 6, 3], [34.5, 17, 3, 3.4], [37, 14, 2, 3.8], [38.5, 10, 1, 4.2]]) course(y, W, h, ['gore:jelly:' + level, 'gore:cream:' + level])
 course(26, 18, 2, ['collar', 'collar'])
 for (const i of range(2)) box('under', 0, 24.8 - i * .26, 0, 12, 1, 12, {yaw: 45 * i})
 box('gold', 0, 39.5, 0, 5, 1, 5)
 box('gold', 0, 40.5, 0, 3, 1, 3)
 box('red', 0, 41.5, 0, 5, 1, 2)
 box('mouth', 0, 28.2, -9.6, 2, 1, 1)
 for (const s of sides) box('cheek', s * 3, 28, -9.5, 2, 1, 1)
 bone('eyes', 0, 30.7, -9.5, 'bell')
 for (const s of sides) box('eye', s * 2.5, 30.7, -9.5, 2, 4, 1)
 for (const [i, {name, x, z}] of frills.entries()) {
  bone(name, x * 8.4, 25.4, z * 8.4, 'bell')
  within([0, 25.4, 0], {yaw: 45 * i}, () => within([0, 0, -8.4], {pitch: 24}, () => {
   const paint = 'frill:' + (i % 2 ? 'cream' : 'jelly')
   box(paint, 0, -1.5, 0, 6, 3, 1)
   box(paint, 0, -3.5, 0, 4, 1, 1)
  }))
 }
 for (const {i, x, z, names} of arms) for (const [j, name] of names.entries()) {
  const [from, to] = [joints[j], joints[j + 1]].map(([r, y]) => [x * r, y, z * r])
  bone(name, ...from, j ? names[j - 1] : 'heart')
  beam('arm:' + j, from, to, 3 - j, 3 - j, j ? .6 : 0)
 }
 bone('basket', 0, 25, 0)
 box('wicker', 0, 13, 0, 7, 5, 7)
 box('rim', 0, 15.6, 0, 8, 1, 8)
 box('cream+envelope:13', -1.4, 16.7, -.6, 4, 3, 1, {roll: 8, yaw: 8})
 box('cream+airmail', 1.8, 16.6, 1.4, 3, 3, 1, {roll: -10, yaw: -14})
 box('gold', 0, 15.7, -5, 1, 1, 3)
 for (const s of sides) {
  bone('ropes_' + side(s), s * 3.3, 15.8, 0, 'basket')
  for (const e of sides) beam('rope', [s * 3.3, 15.8, e * 3.3], [s * 2.6, 24.8, e * 2.6], 1, 1)
 }
 bone('lantern', 0, 15.4, -5.8, 'basket')
 box('gold', 0, 14.9, -5.8, 1, 1, 1)
 box('gold', 0, 13.9, -5.8, 3, 1, 3)
 box('glow', 0, 12.4, -5.8, 2, 2, 2)
 box('gold', 0, 10.9, -5.8, 3, 1, 3)
}

const coats = {
 eye: eye('6b3f8c'),
 cheek: face => ramps.pink[face.y || face.side === 5 ? 1 : 2 + face.x % 2],
 mouth: face => ramps.jelly[face.side === 1 ? 0 : 1],
 // A sewn panel: dark thread on both edges, light from above.
 gore: (face, [name, level]) => {
  const {side, x, y, W, H} = face, light = +level
  if (side === 5) return tone(name, light - 2 - (x + y) % 2)
  if (side === 4) return tone(name, light + (x === 0 || x === W - 1 ? 1.6 : .9) - (cluster(x, y, W, H) < .25 ? .7 : 0))
  if (x === 0 || x === W - 1) return tone(name, light - (y % 2 ? 1.6 : .8))
  return tone(name, light + (y === 0 ? 1.2 : y === H - 1 ? -.9 : .5 - y / H) + (cluster(x, y, W, H, 3) > .74 ? .7 : 0))
 },
 collar: face => {
  const {side, x, y, W} = face
  if (side > 3) return surface(ramps.gold, face)
  return x % 3 === 1 && x < W - 1 && y === 0 ? ramps.gold[5] : ramps.gold[(y ? 1 : 3) + (x % 3 === 2 ? -1 : 0) + (y ? 0 : x % 2)]
 },
 under: face => tone('pink', (face.side === 5 ? 1.4 : 2) + ((face.x + face.y) % 4 === 0 ? 1 : 0) - (Math.hypot(face.x - 5.5, face.y - 5.5) < 3 ? 1 : 0)),
 frill: (face, [name]) => {
  const {side, x, y, W, H} = face
  if (side === 3) return ramps.pink[1 + (x + y) % 2]
  if (H === 1 || side === 5) return tone(name === 'cream' ? 'pink' : name, name === 'cream' ? 3 : 5)
  return tone(name, 3 - y * .5 + (x === 0 || x === W - 1 ? -1 : 0) + (y === H - 1 ? 2 : 0))
 },
 // Lilac at the root, pink at the tip, with a row of pale suckers.
 arm: (face, [part]) => {
  const {side, x, y, W, H} = face, down = +part * 5 + (side < 4 ? y : side === 4 ? 0 : 4)
  const shade = (side === 3 ? -1 : side === 1 ? .6 : 0) + (y % 2 ? -.3 : .3)
  if (part === '2') return tone('pink', 2.6 + shade + (y === H - 1 ? 2 : 0))
  if (side < 4 && W === 3 && x === 1 && y % 2) return ramps.pink[4]
  return down > 6.5 ? tone('pink', 1.4 + shade + (down - 7) * .3) : tone('jelly', 3.4 + shade - (x === 0 && W > 2 ? 1 : 0) - down * .12)
 },
 wicker: face => {
  const {side, x, y, H} = face
  if (side > 3) return surface(ramps.leather, face)
  if (y === H - 1) return ramps.leather[1]
  return tone('hemp', (x + (y >> 1) * 2) % 4 < 2 ? 3.4 + (y % 2 ? -1 : 1) : 1.4 + (y % 2 ? 0 : 1))
 },
 rim: face => {
  const {side, x, y, W, H} = face, open = side === 4 && Math.min(x, y, W - 1 - x, H - 1 - y) > 0
  return open ? ramps.leather[(x + y) % 3 ? 0 : 1] : side > 3 ? ramps.gold[side === 4 ? 4 : 1 + (x + y) % 2] : ramps.gold[x % 7 === 0 ? 5 : 3 - x % 2]
 }
}

// Turns a hanging part away from the middle, or along the rim.
const flare = (p, name, {x, z}, out, along = 0) => p.turn(name, -z * out - x * along, 0, x * out - z * along)
const ruffle = (p, out) => {
 for (const frill of frills) flare(p, frill.name, frill, out)
}
// Squeezes or opens the bell and carries the roots of the tentacles along.
function squeeze(p, k, tall = k) {
 const wide = 1 - k * .2
 p.grow('bell', wide, 1 + tall * .22, wide)
 for (const {x, z, names} of arms) p.move(names[0], x * 6.4 * (wide - 1), 0, z * 6.4 * (wide - 1))
}
// One swimming stroke: a quick squeeze, a leap, a wide bell, a slow fall. The tentacles learn of it late and spare the basket.
const beat = u => knots(u, [[0, 0], [.26, 1], [.62, -.5], [1, 0]])
const leap = u => knots(u < .1 ? u + 1 : u, [[.1, -1], [.46, 1], [1.1, -1]])
function stroke(p, u, size) {
 squeeze(p, size * beat(u))
 p.move('heart', 0, 1.7 * size * leap(u))
 ruffle(p, 11 * size * max(0, wave(u, .48)))
 for (const arm of arms) for (const [j, name] of arm.names.entries()) {
  const swing = wave(u, .48 + .1 * j + .02 * (arm.i % 3))
  flare(p, name, arm, size * [9, 10, 12][j] * (swing < 0 ? .4 * swing : swing))
 }
}
const lowest = (p, test) => bounds(vertices(p.bones, Object.fromEntries(p.bones.map(bone => [bone.name, {...still(), ...p.pose[bone.name]}])), bone => test.test(bone.name))).low[1]

const spring = (hz, fade, limit) => ({hz, fade, limit, death: {limit: 30, fade: .5}})
const motion = {
 step: .05,
 trail: {
  ...Object.fromEntries(arms.flatMap(({i, names: [root, mid, tip]}) => [
   [root, spring(1.5 + .13 * (i * 3 % 7), .4, 14)], [mid, spring(1.7 + .15 * (i * 5 % 7), .34, 20)], [tip, spring(2 + .16 * (i * 2 % 7), .3, 28)]
  ])),
  basket: {hz: 1.1, fade: .22, hang: true, limit: 16, death: {limit: 0}},
  lantern: {hz: 1.9, fade: .16, hang: true, limit: [30, 5, 26], death: {limit: 0}}
 },
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'drift', length: 1.6, loop: true, travel: true},
  {key: 'pulse', length: 3, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  const left = glance(u, .1, .18, .34, .46), right = glance(u, .56, .64, .8, .92)
  stroke(p, 2 * u % 1, .5)
  p.move('heart', .5 * wave(u, .1))
  p.turn('heart', 1.5 * wave(u, .3), 9 * left - 9 * right, 2.5 * wave(u, .15))
  for (const arm of arms) flare(p, arm.names[1], arm, 0, 4 * wave(u, arm.i / 7))
  blink(p, 4 * u, [.5, 2.1, 2.35, 3.3])
 },
 drift(p, u) {
  stroke(p, u, 1)
  p.move('heart', 0, 0, -1.4 * leap((u + .06) % 1))
  p.turn('heart', -13 + 5 * leap((u + .12) % 1), 0, 2 * wave(u, .1))
  for (const {i, names} of arms) for (const [j, name] of names.entries()) p.turn(name, (i % 6 ? -1 : -.3) * [4, 7, 8][j] + 3 * wave(u, .2 + .12 * j + i / 14))
  p.turn('basket', -9)
  blink(p, 1.6 * u, [.4])
 },
 pulse(p, u) {
  // Opens wide, squeezes with all its might, shoots up and wobbles from the crown to the last tip.
  const t = 3 * u, ready = hold(u, 0, .12, .15, .22), k = hold(u, .15, .23, .3, .4), up = hold(u, .19, .34, .4, .94)
  const shake = ring(t, 1, 2.2, 1.9) * (1 - smooth((u - .8) / .2))
  squeeze(p, k - .8 * ready - .55 * shake, 1.7 * k - .8 * ready - .7 * shake)
  p.move('heart', 0, 7.5 * up - 1.6 * ready)
  p.turn('heart', 5 * ready - 7 * k + 3 * shake, 0, 4 * ring(t, .9, 1.4, 2) * (1 - smooth((u - .8) / .2)))
  ruffle(p, 12 * hold(u, .02, .14, .28, .5) + 12 * hold(u, .38, .52, .6, .8))
  for (const arm of arms) for (const [j, name] of arm.names.entries()) {
   const late = .13 * j, out = 10 * hold(u, .18, .27, .36, .52) + 14 * hold(u, .02, .14, .16, .24) + [13, 15, 17][j] * hold(u - .05 * j, .38, .52, .6, .8)
   flare(p, name, arm, out, [9, 14, 20][j] * ring(t - late, .75, 2, 1.7) * (1 - smooth((u - .82) / .16)))
  }
  p.turn('basket', 9 * ring(t, .8, 1.1, 1.5) * (1 - smooth((u - .8) / .2)), 0, 7 * ring(t, .95, 1.1, 1.5) * (1 - smooth((u - .8) / .2)))
  blink(p, t, [1.7], .75 * k)
 },
 hit(p, u) {
  const k = blow(u)
  squeeze(p, .8 * k, -.9 * k)
  p.move('heart', 0, 1.2 * k, 1.6 * k)
  p.turn('heart', 13 * k, 7 * k, 7 * k)
  for (const arm of arms) for (const name of arm.names) flare(p, name, arm, 9 * k)
  blink(p, 0, [], hold(u, 0, .1, .55, .9))
 },
 death(p, u) {
  // The air rushes out, the bell comes down on the basket, slides off backwards and the tentacles splay on the floor.
  const shock = strike(u, .06, .08), out = smooth((u - .08) / .46), sink = fall((u - .1) / .42), slump = smooth((u - .46) / .2)
  const flap = hold(u, .08, .16, .4, .54) * wave(u, 0, 11), thud = ring(2 * u, 1.04, 2.6, 5)
  const wide = 1 - .12 * out + .24 * slump + .05 * flap + .07 * thud
  p.grow('bell', wide, 1 + .12 * hold(u, 0, .05, .06, .16) - .2 * out - .07 * slump - .08 * thud, wide - .1 * flap)
  for (const frill of frills) flare(p, frill.name, frill, 52 * out + (14 + 22 * frill.z) * slump)
  for (const {x, z, names} of arms) p.move(names[0], x * 6.4 * (wide - 1), -.9 * out, z * 6.4 * (wide - 1))
  p.turn('heart', 10 * shock + 26 * slump, 16 * out, 5 * flap + 4 * slump)
  p.land(.6 * sink + .4 * slump - .04 * strike(u, .7, .05), /^(bell|frill_.)$/)
  p.turn('basket', -26 * slump, 0, -4 * slump)
  p.move('heart', 0, 1.2 * slump)
  p.move('basket', 0, 0, -7.5 * slump)
  const push = max(0, .06 - lowest(p, /^(basket|lantern)$/)) / cos(26 * slump * PI / 180), fold = acos(max(0, 1 - push / 7.5)) * 180 / PI
  p.move('basket', 0, push)
  for (const s of sides) p.turn('ropes_' + side(s), 0, 0, s * fold)
  for (const arm of arms) for (const [j, name] of arm.names.entries()) flare(p, name, arm, [34, 14, 10][j] * out + ([9, 14, -18][j] - max(0, 9 * arm.x - 12 * arm.z)) * slump)
  blink(p, 0, [], smooth((u - .46) / .1))
 }
}

export default {
 id: 'zeppelin_jelly',
 story: 'A jellyfish filled itself with warm air and joined the night post. Its basket is waterproof, which it mentions often.',
 role: 'Creature', health: 14, collision: {width: 1.1, height: 1.6}, yaw: .62, pitch: .24, floats: true,
 egg: ['#aa84bc', '#eeb02e'], build, coats, motion
}
