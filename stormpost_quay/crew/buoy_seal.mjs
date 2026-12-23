import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, strike, ring, hit, death} from '../curves.mjs'
import {vertices, bounds, still} from '../rig.mjs'
import {place, stand, walk, level, paced} from '../gait.mjs'
import {blow, blink, glance} from './acts.mjs'
import {ramps} from '../tones.mjs'
import {eye, hash, ramp, tone, world} from './coats.mjs'
import {limb} from './parts.mjs'

const {sin, cos, abs, hypot, floor, min, max, PI} = Math
const crown = [0, 17, -8.2]

function build({bone, box, within}) {
 const beam = limb(box)
 // One eight-sided slice of the body: four boxes through one middle, each a hair ahead of the next.
 const slice = (paint, at, W, d, pitch = 0) => within(at, {pitch}, () => {
  const h = Math.round(W * .414)
  box(paint, 0, 0, -.39, W, h, d)
  box(paint, 0, 0, .39, h, W, d)
  for (const s of sides) box(paint, 0, 0, s * .13, W, h, d, {roll: 45 * s})
 })
 const stack = (paint, y, W, h) => {
  for (const i of [0, 1, 2, 3]) box(paint, 0, crown[1] + y + .26 * [0, 1, 0, 1][i], crown[2], W, h, Math.round(W * .414), {yaw: 45 * i})
 }
 bone('heart', 0, 4, 2, null)
 slice('skin', [0, 5.6, 3.6], 11, 9)
 bone('hips', 0, 4.6, 6.8)
 slice('skin', [0, 4.4, 9], 8, 6, 5)
 bone('tail', 0, 3.4, 11.4, 'hips')
 slice('skin', [0, 2.8, 12.8], 5, 4, 8)
 for (const s of sides) {
  bone('fluke_' + side(s), s * 1.2, 2, 14, 'tail')
  within([s * 1.2, 1.7, 13.8], {yaw: s * 20}, () => {
   box('web:back', 0, 0, 1.5, 3, 2, 3)
   box('web:back', s * .8, -.2, 4.4, 4, 1, 4)
  })
 }
 bone('chest', 0, 5, 0)
 slice('skin', [0, 6.7, -2.4], 10, 8, 26)
 bone('neck', 0, 9, -4.4, 'chest')
 slice('skin', [0, 10.2, -6], 8, 6, 52)
 within([0, 10.2, -6], {pitch: 52}, () => slice('band', [0, 0, 1.2], 9, 2))
 bone('tag', 0, 6.9, -9.2, 'neck')
 box('tag', 0, 5.6, -9.4, 3, 3, 1)
 bone('head', 0, 11.6, -7.4, 'neck')
 slice('skin', [0, 12.5, -9.4], 9, 5)
 slice('skin', [0, 12.3, -7.3], 7, 4)
 for (const s of sides) {
  box('snout', s * 1.5, 11.4, -13.4, 3, 3, 3)
  box('whisker', s * 4.6, 10.8, -13.2, 0, 3, 3, {yaw: 90 - s * 20})
 }
 box('skin', 0, 13.2, -12.8, 3, 2, 3)
 box('nose', 0, 13, -14.9, 2, 1, 1)
 bone('jaw', 0, 10.2, -11.6, 'head')
 box('snout', 0, 9.6, -12.9, 4, 1, 3)
 bone('eyes', 0, 14, -11.7, 'head')
 for (const s of sides) box('eye', s * 3.25, 14, -11.7, 3, 3, 2)
 for (const s of sides) {
  bone('arm_' + side(s), s * 4, 5.6, -4.4, 'chest')
  beam('arm', [s * 4, 5.4, -4.4], [s * 6.6, 1.5, -4.2], 3, 4, .4)
  bone('hand_' + side(s), s * 6.6, 1.2, -4.2, 'arm_' + side(s))
  within([s * 6.4, .8, -4.2], {yaw: -s * 24}, () => {
   box('web:side', s * 1.6, 0, 0, 5, 1, 5)
   box('web:side', s * 4.7, -.3, .2, 2, 1, 4)
  })
 }
 bone('buoy', ...crown, 'head')
 stack('gold', .4, 5, 1)
 stack('float:0', 2.3, 7, 3)
 stack('float:1', 4.8, 5, 2)
 box('glow', 0, crown[1] + 6.8, crown[2], 2, 2, 2)
 box('gold', 0, crown[1] + 8.2, crown[2], 3, 1, 3)
}

const slate = ramp('2b3547 46546b 66768e 8b9bb0 b0bfce d6e0e8'), dusk = ramp('1a2131 283247 36435b 485873 5c6d89 7284a0')
const pale = ramp('8b8c93 abaeb2 cbcfd0 e2e4e1 f3f2ec ffffff')
// The spine from tail to nose as [z, y]. The coat measures back and belly from it, however the body bends.
const spine = [[17, 2], [12.8, 2.9], [9, 4.4], [3.6, 5.6], [-2.4, 6.9], [-6, 10.2], [-8.6, 12.5], [-15, 12.3]]
const girth = z => z > 14 ? 1.5 : z > 11 ? 2.5 : z > 6.5 ? 4 : z > -1 ? 5.5 : z > -5 ? 5 : 4
// How far a point lies on the back side of the spine.
function above(y, z) {
 let near = [99, 0]
 for (const [i, [z1, y1]] of spine.slice(1).entries()) {
  const [z0, y0] = spine[i], [dz, dy] = [z1 - z0, y1 - y0], size = hypot(dz, dy)
  const t = max(0, min(1, ((z - z0) * dz + (y - y0) * dy) / size ** 2)), [ez, ey] = [z - z0 - t * dz, y - y0 - t * dy]
  if (hypot(ez, ey) < near[0]) near = [hypot(ez, ey), (ez * dy - ey * dz) / size]
 }
 return near[1]
}
const spots = [[13, 20, 1], [10.2, 50, 1.3], [8.4, 10, 1.2], [7.4, 82, 1.1], [5.6, 46, 1.4], [3.4, 86, 1.2], [3.2, 14, 1.3], [.8, 54, 1.4], [-1, 88, 1.1], [-1.6, 16, 1.3], [-3.4, 58, 1.2], [-5.4, 22, 1.1]].flatMap(([z, angle, r]) => sides.map(s => {
 const i = spine.findIndex(([at]) => at <= z), [[z0, y0], [z1, y1]] = [spine[i - 1], spine[i]], size = hypot(z1 - z0, y1 - y0)
 const [out, up] = [sin(angle * PI / 180) * girth(z), cos(angle * PI / 180) * girth(z)]
 return [s * out, y0 + (y1 - y0) * (z - z0) / (z1 - z0) + up * (z0 - z1) / size, z + up * (y1 - y0) / size, r]
}))
const coats = {
 eye: eye('5a3d2a'),
 // Silver with a slate saddle and dark spots, a dark cap and a pale belly, throat and chin.
 skin: world(({side, at: [x, y, z]}) => {
  const up = above(y, z), grain = (hash(floor(x / 2) + 7 * floor(z / 2), floor(y / 2), 5) - .5) * .7, head = z < -9.5 || y > 13.4
  const line = head ? -.6 : -1.9 + .7 * sin(z * .9)
  if (up < line) return tone(pale, (up > line - 1 ? 2.6 : 3.6) + grain - (side === 5 ? 1 : 0))
  if (head) return y > 15.6 - .5 * abs(x) * (z < -11) ? tone(dusk, 3.4 + grain) : tone(slate, 3.4 + grain + (up < line + 1 ? 1 : 0))
  const gap = spots.reduce((near, [sx, sy, sz, r]) => min(near, hypot(x - sx, y - sy, z - sz) - r), 9)
  if (gap < 0) return tone(dusk, 1.8 + grain)
  return tone(slate, (up < line + 1.1 ? 4.6 : up > girth(z) - 1.4 ? 2.4 : 3.6) + (gap < 1 ? .5 : 0) + grain)
 }),
 snout: ({side, x, y, H}) => tone(pale, side === 4 ? 5 : side === 5 ? 2 : y === H - 1 && H > 1 ? 2.6 : (side === 1 && H > 1 && y === 1 && x % 2 === 0 ? 1 : 4)),
 nose: ({side, x}) => side === 4 ? '4a4658' : side === 1 && x === 0 ? '3a3648' : '191722',
 whisker: ({side, y}) => side % 2 || y % 2 ? undefined : slate[5 - y / 2],
 arm: ({side, x, y}) => tone(slate, side > 3 ? 3 : 3.4 - y * .35 + (hash(x, y, side) > .75 ? .8 : 0) - (x === 0 ? .7 : 0)),
 // Flippers darken to the rim. Pale lines part the fingers.
 web: world(({side, x, y, W, H, at: [px, , pz]}, [part]) => {
  if (side < 4 && H === 1) return tone(slate, 1 + (x + y) % 2)
  const back = part === 'back', across = side > 3 ? back ? x : y : x, far = back ? (pz - 14) / 6 : (abs(px) - 5.6) / 5.4
  if (side === 5) return tone(dusk, 3 + across % 2)
  return tone(slate, 3.6 - 1.9 * far + (across % 2 ? .7 : -.6))
 }),
 band: ({side, x, y, W, H}) => {
  if (side === 1 || side === 3) return ramps.navy[1 + (x + y) % 2]
  const along = side > 3 ? x : y, across = side > 3 ? y : x
  return tone('navy', (across ? 2 : 3.6) - (along % 3 === 2 ? 1 : 0))
 },
 tag: ({side, x, y}) => side % 2 === 0 ? ramps.gold[2 + y % 2] : x === 1 && y === 1 ? ramps.gold[1] : ramps.gold[y === 0 ? 5 : x === 2 || y === 2 ? 3 : 4],
 float: (face, [part]) => {
  const {side, x, y, W} = face, white = part === '0' ? y === 0 : y === 1
  if (side === 4) return tone(part === '0' ? 'cream' : 'red', 4 + (x % 3 === 1 ? 1 : 0))
  if (side === 5) return ramps.red[(x + y) % 3 ? 1 : 2]
  return tone(white ? 'cream' : 'red', (white ? 4 : 3) + (y === 0 ? 1 : 0) - (x === 0 || x === W - 1 ? 1 : 0) - (part === '0' && y === 2 ? 1 : 0))
 }
}

const hands = sides.map(s => ({s, at: 0, chain: ['arm_' + side(s), 'hand_' + side(s)]}))
const belly = /^(heart|chest|hips|tail)$/
// A soft hump around one moment of a loop.
const swell = (u, at, width) => {
 const d = abs(((u - at) % 1 + 1.5) % 1 - .5)
 return d < width ? .5 + .5 * cos(PI * d / width) : 0
}
const flukes = (p, pitch, spread) => {
 for (const s of sides) p.turn('fluke_' + side(s), pitch, s * spread)
}
const reach = (p, name) => bounds(vertices(p.bones, Object.fromEntries(p.bones.map(bone => [bone.name, {...still(), ...p.pose[bone.name]}])), bone => bone.name === name))

// Blends a bone from an earlier pose, and a planted arm into a limp one.
const mix = (p, name, {rotation = [0, 0, 0], position = [0, 0, 0]}, share) => {
 const now = p.pose[name], [turn, at] = [now.rotation ?? [0, 0, 0], now.position ?? [0, 0, 0]]
 p.pose[name] = {...now, rotation: rotation.map((v, i) => v + (turn[i] - v) * share), position: position.map((v, i) => v + (at[i] - v) * share)}
}
const limp = (p, name, share, [pitch, yaw, roll]) => {
 const before = {...p.pose[name]}
 p.pose[name] = {...before, rotation: [-pitch, yaw, -roll], position: [0, 0, 0]}
 mix(p, name, before, share)
}
// Moves a part by small steps until it is clear of the floor.
const clear = (p, names, turn) => {
 for (let n = 0; n < 24 && min(...names.map(name => reach(p, name).low[1])) < -.05; n++) turn()
}
const lift = (p, s, pitch, roll) => {
 const {chain} = hands.find(hand => hand.s === s)
 clear(p, chain, () => p.turn(chain[0], pitch, 0, roll))
}

const motion = {
 step: .05,
 trail: {tag: {hz: 2.2, fade: .2, hang: true, limit: [40, 4, 34], death: {hang: false, limit: 20}}},
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'scoot', length: 1, loop: true, travel: true, ...paced(1, {reach: 7.5, duty: .5})},
  {key: 'balance', length: 3.8, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  const left = glance(u, .1, .16, .3, .4), right = glance(u, .52, .58, .7, .8), air = breath(2 * u % 1)
  const pat = hold(u, .82, .85, .85, .88) + hold(u, .89, .92, .92, .95)
  p.turn('chest', 1.6 * air, 3 * left - 3 * right, 1.4 * wave(u, .2))
  p.turn('neck', 1.4 * wave(u, .12, 2), 7 * left - 6 * right)
  p.turn('head', -2 * air + 3 * wave(u, .3), 12 * left - 11 * right, 3 * left - 3 * right)
  p.turn('hips', 0, 3 * wave(u, .4))
  p.turn('tail', -3 - 3 * wave(u, .1), 5 * wave(u, .5))
  flukes(p, -4 - 7 * hold(u, .3, .4, .5, .62), 6 * wave(u, .1, 2))
  p.land(1, belly)
  stand(p, hands.slice(0, 1))
  place(p, hands[1].chain, {y: 2.2 * pat, roll: -18 * pat})
  level(p, 'buoy', 2 * wave(u, .1, 2), 12 * left - 10 * right, 3 * wave(u, .22) + 2.5 * wave(u, .4, 3))
  blink(p, 4 * u, [.38, 2.02, 2.24, 3.2])
 },
 scoot(p, u) {
  // The chest climbs over the planted flippers and drops, a wave runs back through the belly and pulls the hips along.
  const up = swell(u, .24, .36), arch = swell(u, .62, .34), late = swell(u, .8, .32)
  p.move('heart', 0, 0, 1.4 * wave(u, .02))
  p.turn('heart', 7 * up - 6 * arch)
  p.turn('chest', 13 * up - 4 * arch)
  p.turn('neck', -9 * up + 3 * arch)
  p.turn('head', -9 * up + 8 * arch)
  p.turn('hips', -11 * up + 12 * arch)
  p.move('hips', 0, .6 * arch, -.8 * arch)
  p.turn('tail', -9 * arch + 10 * late)
  flukes(p, -24 * late + 5 * up, -9 * late)
  p.land(1, belly)
  walk(p, u, hands, {reach: 7.5, duty: .5, lift: 2.6, peel: 8, curl: 6, toe: 5, shift: -.6})
  for (const s of sides) lift(p, s, 0, s * 2)
  level(p, 'buoy', 5 * wave(u, .1), 0, 3.5 * wave(u, .3))
  blink(p, u, [.55])
 },
 balance(p, u) {
  // Crouch, toss, two claps while the buoy turns over, a catch with a wobble and a proud hold.
  const t = 3.8 * u, crouch = hold(t, 0, .34, .4, .54), rear = hold(t, .4, .58, 1.5, 1.68), sag = hold(t, 1.68, 1.78, 1.82, 2.1), proud = hold(t, 2.3, 2.62, 3.2, 3.7)
  const wobble = ring(t, 1.7, 1.7, 1.6) * (1 - smooth((t - 2.7) / .4))
  const [chest, neck, head] = [-11 * crouch + 17 * rear - 8 * sag + 8 * proud, -8 * crouch + 6 * rear - 6 * sag + 4 * proud, 5 * crouch + 10 * rear + 4 * sag + 1 * proud]
  p.turn('chest', chest, 0, 3 * wobble)
  p.turn('neck', neck, 0, -4 * wobble)
  p.turn('head', head, 0, -5 * wobble)
  p.turn('hips', -4 * rear + 3 * crouch)
  p.turn('tail', -8 * rear - 6 * proud)
  flukes(p, -10 * rear - 12 * proud + 5 * crouch, 12 * proud)
  p.turn('jaw', -16 * hold(t, .5, .62, 1.4, 1.62) - 9 * proud)
  p.land(1, belly)
  const clap = hold(t, .58, .72, 1.4, 1.62), shut = strike(t, .86, .13) + strike(t, 1.18, .13)
  stand(p, hands)
  if (clap) for (const {s, chain: [arm, hand]} of hands) {
   limp(p, arm, clap, [74, s * (-4 + 60 * shut), 0])
   limp(p, hand, clap, [0, s * (34 + 62 * shut), -s * 60])
   lift(p, s, 4, 0)
  }
  const fly = max(0, min(1, (t - .52) / 1.18)), high = 46 * fly * (1 - fly), tilt = (chest + neck + head) * PI / 180
  level(p, 'buoy', 4 * crouch, 0, 13 * wobble)
  p.turn('buoy', -360 * fly)
  p.move('buoy', 0, high * cos(tilt), -high * sin(tilt))
  blink(p, t, [.44, 2.1], .85 * proud)
 },
 hit(p, u) {
  const k = blow(u), hop = hold(u, .04, .24, .3, .6)
  p.turn('chest', 9 * k, 5 * k)
  p.turn('neck', 5 * k)
  p.turn('head', -9 * k, 12 * k, 7 * k)
  p.turn('tail', -10 * k)
  flukes(p, -14 * k, 8 * k)
  p.land(1, belly)
  stand(p, hands)
  level(p, 'buoy', 8 * k, 0, -13 * k)
  p.move('buoy', 0, 2.4 * hop)
  blink(p, 0, [], hold(u, 0, .1, .55, .9))
 },
 death(p, u) {
  // It sways, the flippers give way, the buoy slides off the drooping head and the body rolls onto its flank.
  const sway = hold(u, .02, .1, .16, .26) * sin(9 * PI * u), sink = smooth((u - .14) / .2), over = smooth((u - .34) / .22), slack = smooth((u - .5) / .2)
  const thud = strike(u, .57, .06)
  p.turn('heart', 0, 0, 5 * sway + 74 * over - 7 * thud)
  p.turn('chest', 5 * sway - 21 * sink, 0, 4 * sway)
  p.turn('neck', -15 * sink - 8 * slack, 6 * over)
  p.turn('head', 8 * sink - 12 * slack, 0, 10 * over)
  p.turn('hips', 3 * sink, -5 * over)
  p.turn('tail', 0, -6 * over)
  flukes(p, -18 * strike(u, .55, .1), -19 * over)
  p.turn('jaw', -10 * slack)
  p.move('heart', 4 * over)
  p.land(1, /^(heart|chest|hips|tail|neck|head)$/)
  stand(p, hands)
  limp(p, 'arm_left', over, [60, 0, -8])
  const upper = {...p.pose.hand_left}
  level(p, 'hand_left', 0, 48, -68)
  mix(p, 'hand_left', upper, over)
  place(p, hands[0].chain, {x: 12 * over, y: -.4 * over, z: -7 * over, yaw: -110 * over, roll: 20 * over})
  p.move('arm_right', .4 * over)
  // Counts on past a half turn, so the flipper never spins back between two keys.
  if (p.pose.hand_right.rotation[2] < -90) p.pose.hand_right.rotation[2] += 360
  lift(p, 1, 2, 2)
  clear(p, ['fluke_right'], () => p.turn('fluke_right', 0, 3))
  level(p, 'buoy', 6 * sway, 0, 16 * sway + 12 * sink)
  const {low, high} = reach(p, 'buoy'), slide = max(0, min(1, (u - .26) / .24)), roll = smooth((u - .5) / .3)
  if (slide) {
   const spot = [0, 2].map((k, i) => (low[k] + high[k]) / 2 * (1 - slide) + [-13 - 2 * roll, -10][i] * slide)
   const y = low[1] * (1 - slide ** 2) + 2.6 * strike(u, .56, .06) + .8 * strike(u, .66, .04)
   const turn = {y, yaw: 26 * roll, roll: 12 + 86 * smooth(slide)}
   place(p, ['buoy'], turn)
   const now = reach(p, 'buoy')
   place(p, ['buoy'], {...turn, x: spot[0] - (now.low[0] + now.high[0]) / 2, z: spot[1] - (now.low[2] + now.high[2]) / 2})
  }
  blink(p, 0, [], smooth((u - .5) / .1))
 }
}

export default {
 id: 'buoy_seal',
 story: 'A seal balances the harbour buoy on its head while the airships moor. When the buoy is needed in the water, the seal goes with it.',
 role: 'Creature', health: 16, collision: {width: .9, height: 1.5}, yaw: .64, pitch: .22,
 egg: ['#8893a5', '#c93a35'], build, coats, motion
}
