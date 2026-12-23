import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, strike, ring, hit, death} from '../curves.mjs'
import {biped, walk, stand, place, level, paced} from '../gait.mjs'
import {frames, apply, flip, plus, minus} from '../matrix.mjs'
import {blink, glance, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {plumage, fur, ramp, tone, world} from './coats.mjs'
import {limb} from './parts.mjs'

const lean = -10
function build({bone, box, within}) {
 const beam = limb(box), trunk = part => within([0, 9.7, .6], {pitch: lean}, part)
 bone('heart', 0, 9, .6, null)
 trunk(() => {
  box('coat', 0, 0, 0, 8, 10, 8)
  box('coat', 0, -.5, .1, 10, 7, 6)
  box('coat', 0, -.7, -4.3, 6, 8, 2)
  box('coat', 0, -.2, 4.4, 6, 8, 2)
  box('coat', 0, -5.2, .4, 6, 2, 6)
 })
 bone('neck', 0, 13, -.2)
 trunk(() => box('coat', 0, 5.2, -.2, 6, 3, 7))
 bone('head', 0, 15, -1.2, 'neck')
 box('face', 0, 17.5, -1.6, 7, 6, 6)
 box('face', 0, 15.8, -1.6, 8, 2, 5)
 box('face', 0, 16.05, -4.3, 5, 2, 2)
 within([0, 16, -4.6], {pitch: -10}, () => {
  box('bill', 0, 1.5, -1.4, 3, 3, 3)
  box('bill', 0, 1, -3.9, 2, 2, 2)
  box('bill', 0, .6, -5.4, 2, 2, 1)
 })
 for (const s of sides) box('gape', s * 1.75, 15.8, -5.1, 1, 2, 1)
 bone('jaw', 0, 15.6, -4.4, 'head')
 within([0, 16, -4.6], {pitch: -10}, () => {
  box('bill', 0, -1, -1.4, 3, 2, 3)
  box('bill', 0, -.5, -3.9, 2, 1, 2)
 })
 bone('eyes', 0, 17.9, -3.8, 'head')
 for (const s of sides) box('eye', s * 2.75, 17.9, -3.85, 2, 3, 2)
 // The watch cap: a ribbed crown over a turned-up brim. A brass foot holds the spindle and the compass cross.
 bone('cap', 0, 20.4, -1.6, 'head')
 box('knit', 0, 20.6, -1.6, 8, 2, 7)
 box('knit', 0, 22, -1.4, 7, 2, 6)
 box('knit', 0, 23.2, -1.4, 5, 1, 4)
 box('gold', 0, 23.8, -1.4, 2, 1, 2)
 box('gold', 0, 25.6, -1.4, 1, 3, 1)
 box('gold', 0, 25.1, -1.4, 7, 1, 1)
 box('gold', 0, 25.1, -1.4, 1, 1, 7)
 for (const s of sides) {
  box('ink', s * 3.8, 25.1, -1.4, 1, 2, 2)
  box(s < 0 ? 'red' : 'ink', 0, 25.1, -1.4 + s * 3.8, 2, 2, 1)
 }
 bone('vane', 0, 28, -1.4, 'cap')
 box('gold', 0, 28, -1.4, 2, 2, 2)
 box('gold', 0, 28, -1.9, 1, 1, 5)
 box('gold', 0, 28, -5.4, 1, 3, 3, {pitch: 45})
 box('plate', 0, 28.4, 2.6, 1, 5, 4)
 for (const s of sides) {
  const x = s * 2.3, hip = [x, 6, .4], hock = [x, 3.3, 1.9], ankle = [x, 1, .6]
  bone('leg_' + side(s), ...hip)
  beam('coat', [x - .1 * s, 6.8, .2], [x - .1 * s, 3.8, 1.3], 3, 4)
  bone('shin_' + side(s), ...hock, 'leg_' + side(s))
  beam('scale', [x, 3.8, 1.9], ankle, 2, 2)
  bone('foot_' + side(s), ...ankle, 'shin_' + side(s))
  within([x, 0, ankle[2]], {yaw: -7 * s}, () => {
   within([0, 1, .3], {pitch: 5}, () => box('web', 0, 0, 0, 2, 1, 3))
   box('web', 0, .5, -2.2, 4, 1, 4)
   box('toe', 0, .8, -3, 1, 1, 5)
   for (const i of sides) within([i * .7, .9, -.8], {yaw: -14 * i, pitch: -4}, () => box('toe', 0, 0, -2.4, 1, 1, 4))
  })
 }
 for (const s of sides) {
  const wing = part => within([s * 4.6, 13.4, -.4], {pitch: lean, yaw: -5 * s}, part)
  bone('wing_' + side(s), s * 4.6, 13, -.3)
  wing(() => {
   box('wing', s * .5, -1.8, .4, 2, 5, 5)
   box('wing', s * .9, -2.2, .1, 2, 3, 3)
  })
  bone('hand_' + side(s), s * 5, 10, .8, 'wing_' + side(s))
  wing(() => {
   box('quill', s * .3, -5, .6, 1, 4, 4)
   box('quill', s * .6, -5.8, 1, 1, 5, 3)
   box('quill', 0, -7.4, 2, 1, 4, 2)
  })
 }
 bone('tail', 0, 5.4, 4.6)
 within([0, 5.6, 4.4], {pitch: 12}, () => {
  box('quill', 0, 0, 1.6, 5, 1, 4)
  box('quill', 0, .5, 1.4, 3, 1, 5)
 })
}

const jet = ramp('0e1220 191f33 272f49 3a4564 536183 7886a8')
const {abs} = Math
const coats = {
 // A black back and collar, a white belly that ends in one clean line on each flank.
 coat: plumage((x, y, z, {side}) => {
  if (y > 12.6 || z > .2 + .1 * (y - 8) && y > 5 || side < 3 && side !== 1 && abs(x) > 4.4 && y > 10.6) return [jet, z > 4 || y > 12.6 ? 1.9 : 2.5]
  return ['fur', y < 6 ? 3.4 : 4.2]
 }, {seed: 4, wide: 3}),
 // A white disc on each side of a black crown, blaze and nape, with a dark line that runs back from the eye.
 face: fur((x, y, z, {side}) => {
  if (z > .3 || side === 1 && y > 17 && abs(x) < 1.7) return [jet, 2]
  if (abs(x) > 3 && z > -3.2 && abs(y - 17.7 + .5 * (z + 1.2)) < .7) return [jet, 1.4]
  return ['fur', y < 15.6 ? 3.4 : 4.4]
 }, {seed: 6, jag: 0, long: 4, crisp: .6}),
 wing: plumage((x, y, z, {side}) => [jet, side === (x < 0 ? 2 : 0) ? 3.4 : 3], {seed: 8, wide: 3}),
 quill: world(({side, x, y, W, H, at: [, , z]}) => tone(jet, side > 3 ? (x % 2 ? 1 : 2.4) + (side === 4 ? 1 : 0) : y === H - 1 ? 4 : (side % 2 ? x : Math.round(z)) % 2 ? 1 : 2.4)),
 // Yellow at the root, slate, a yellow ridge and a grooved red tip.
 bill: world(({side, x, y, H, at: [, , z]}) => {
  const lift = (side === 4 || y === 0 && side < 4 ? 1 : 0) - (side === 5 || y === H - 1 && H > 1 ? 1 : 0)
  if (z > -5.4) return tone('bill', 4 + lift)
  if (z > -7.3) return tone('slate', (z > -6.4 ? 1 : 2) + lift)
  if (z > -8.3) return tone('bill', 3 + lift)
  return tone(['8c2412', 'b23a16', 'd9521c', 'ee6a26', 'f98a3e', 'ffac62'], (z > -9.4 ? 2 : 3) + lift)
 }),
 gape: ({y}) => ramps.orange[y ? 2 : 5],
 // A red rim under a dark ball. The glint sits beside the black blaze in front and the eye line on the flank.
 eye: world(({side, x, y, W, H, at}) => {
  const inner = side === 0 ? x : side === 2 ? W - 1 - x : at[0] < 0 ? W - 1 - x : x
  return y === 0 && inner === 0 && side < 4 ? 'ffffff' : y === H - 1 && side < 4 ? ramps.red[4] : '15111b'
 }),
 knit: ({side, x, y, W, H}) => {
  const brim = W === 8 || H === 2 && W === 7 && side % 2 === 0, rib = x % 2
  if (side > 3) return ramps.navy[(side === 5 ? 0 : 2) + (x + y) % 2]
  return ramps.navy[(brim ? 3 : 2) + (rib ? 1 : -1) - (y === H - 1 && H > 1 ? 1 : 0)]
 },
 // The tail plate: a gold frame round red enamel with one cream stripe.
 plate: ({side, x, y, W, H}) => {
  if (side !== 0 && side !== 2 || y === 0 || y === H - 1) return ramps.gold[side === 4 || y === 0 ? 4 : side === 5 || y === H - 1 ? 1 : 3]
  return (side ? x : W - 1 - x) === 1 ? ramps.cream[y < 3 ? 5 : 3] : ramps.red[y < 2 ? 4 : 3]
 },
 scale: ({side, y}) => tone('orange', (y % 2 ? 1.4 : 3) - (side === 3 ? 1 : 0)),
 // Webs between raised toes with dark claws.
 web: ({side, x, y}) => tone('orange', side === 4 ? 1 + (x + y) % 2 * .6 : side === 5 ? (x + y) % 2 : 1),
 toe: ({side, x, y, W, H}) => side === 1 || side === 4 && y === H - 1 || side === 0 && x === W - 1 || side === 2 && x === 0 ? ramps.ink[2] : tone('orange', side === 4 ? 4 - y % 2 : 2)
}

const legs = biped({bend: -1}), reach = 4, duty = .6
// Holds the head at an offset from its rest spot in the world while the body rolls under it.
function steady(p, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0, roll = 0} = {}) {
 const {m, t} = frames(p.bones, p.pose).neck, {pivot} = p.bones.find(bone => bone.name === 'head')
 const shift = minus(plus(pivot, [x, y, z]), plus(apply(m, pivot), t))
 p.move('head', ...apply(flip(m), shift))
 level(p, 'head', pitch, yaw, roll)
}
// Opens the wings by degrees from the flank. `face` turns the flat of each to the front.
const wings = (p, right, left = right, face = [0, 0]) => {
 for (const s of sides) {
  const i = s < 0 ? 0 : 1, name = 'wing_' + side(s)
  p.turn(name, 0, -60 * s * face[i], s * (i ? left : right))
  p.move(name, .8 * s * face[i], .4 * face[i])
 }
}
const motion = {
 step: .05,
 trail: {tail: {hz: 4, fade: .4, limit: 10}},
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'waddle', length: .5, loop: true, travel: true, ...paced(.5, {reach, duty})},
  {key: 'forecast', length: 4, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  // A look to each side and one up at the vane, which drifts and answers a gust.
  const right = glance(u, .1, .13, .3, .36), left = glance(u, .4, .43, .56, .62), up = glance(u, .7, .74, .84, .9), shrug = hold(u, .9, .93, .95, .99)
  p.move('heart', .45 * wave(u, .05), .14 * wave(u, 0, 2) - .2)
  p.turn('heart', .8 * wave(u, .1, 2), 0, -1.6 * wave(u, .05))
  p.turn('neck', 0, 8 * right - 8 * left)
  steady(p, {y: .5 * up + .12 * wave(u, .1, 2), z: -.4 * right - .4 * left, pitch: 3 * right - 4 * left + 16 * up, yaw: 34 * right - 38 * left, roll: -9 * right + 11 * left - 7 * up})
  p.turn('vane', 0, 20 * wave(u, .1) + 7 * wave(u, .3, 2) + 34 * hold(u, .62, .68, .72, .95) * wave(u, .62, 6))
  wings(p, 2 + 2 * wave(u, .15, 2) + 16 * shrug * (.6 + .4 * wave(u, 0, 20)))
  p.turn('tail', 5 * shrug, 12 * shrug * wave(u, 0, 16))
  p.turn('jaw', -10 * strike(u, .79, .03) - 7 * strike(u, .84, .03))
  stand(p, legs)
  blink(p, 4 * u, [.44, 1.62, 2.44, 3.55])
 },
 waddle(p, u) {
  // The body rolls over the standing foot. The head stays level, waits in the air and darts ahead twice.
  const beat = 2 * u % 1, rest = .6
  p.move('heart', 1.2 * wave(u, .05), -.35 * Math.cos(4 * Math.PI * (u - .05)))
  p.turn('heart', -2, -9 * wave(u, .25), -10 * wave(u, .05))
  steady(p, {x: .5 * wave(u, .05), z: 1.5 * (beat < rest ? beat / rest - .5 : .5 - smooth((beat - rest) / (1 - rest))) - .3, pitch: 1, yaw: -2 * wave(u, .25), roll: -2 * wave(u, .05)})
  p.turn('vane', 0, 22 * wave(u, .35))
  wings(p, 15 - 9 * wave(u, .15), 15 + 9 * wave(u, .15))
  p.turn('tail', 0, 12 * wave(u, .3))
  walk(p, u, legs, {reach, duty, lift: 1.8, toe: 8, peel: 20})
 },
 forecast(p, u) {
  // Feels the wind with one wing, waits for the vane, then points the other wing where the arrow points and calls.
  const feel = hold(u, .06, .15, .46, .56), aim = hold(u, .61, .66, .87, .95), over = ring(4 * u, 2.62, 2.2, 6) * aim
  const calls = [.69, .76, .83], call = calls.reduce((sum, at) => sum + hold(u, at, at + .015, at + .035, at + .06), 0)
  const dip = strike(u, .05, .04) + strike(u, .6, .04), up = hold(u, .2, .26, .52, .6), flutter = wave(u, 0, 22)
  p.move('heart', .8 * feel - .5 * aim, -.7 * dip - .1 + .3 * call, .3 * aim)
  p.turn('heart', 3 * feel + 6 * call, -5 * aim, 5 * feel - 6 * aim)
  p.turn('neck', 0, 10 * feel - 14 * aim)
  steady(p, {
   y: .5 * up - .6 * dip + .5 * call, z: -.7 * call, pitch: 14 * up + 12 * call - 4 * dip,
   yaw: 30 * hold(u, .07, .11, .18, .22) - 48 * aim, roll: -9 * up + 4 * aim + 5 * up * wave(u, 0, 5)
  })
  p.turn('jaw', -30 * call)
  wings(p, (144 + 3 * flutter) * feel + 10 * aim + 6 * call, 92 * aim + 14 * over + 5 * call * flutter + 8 * feel, [feel, aim])
  p.turn('hand_right', 0, 0, -9 * feel * flutter)
  // Four turns less a quarter, a wobble to rest over the left shoulder, and the last quarter home.
  p.turn('vane', 0, -10 * strike(u, .14, .04) + 1350 * smooth((u - .14) / .44) ** .75 + 34 * ring(4 * u, 2.24, 1.3, 2.2) * (1 - smooth((u - .8) / .1)) + 90 * smooth((u - .88) / .1))
  p.turn('tail', 8 * call, 8 * feel * wave(u, 0, 8))
  stand(p, [legs[1]])
  place(p, legs[0].chain, {bend: -1, y: 1.2 * calls.reduce((sum, at) => sum + strike(u, at, .025), 0)})
  blink(p, 4 * u, [.26, 1, 2.36, 3.6], .6 * hold(u, .3, .34, .42, .46))
 },
 hit(p, u) {
  const k = flinch(p, u, legs, {back: 1, drop: .8, nod: 10, turn: 14}), open = Math.max(0, k)
  p.turn('jaw', -24 * open)
  p.turn('vane', 0, 70 * k)
  wings(p, 44 * open)
  p.turn('tail', -10 * k)
 },
 death(p, u) {
  const flap = hold(u, .02, .1, .2, .34), limp = smooth((u - .42) / .2)
  wings(p, 60 * flap * (.7 + .3 * wave(u, 0, 9)) + 4 * limp, 60 * flap * (.7 + .3 * wave(u, .2, 9)) + 12 * limp)
  p.turn('neck', -6 * limp, 0, 5 * limp)
  topple(p, u, legs, {height: 8, sag: 1.6, solid: /^(?!tail|vane)/})
  p.turn('jaw', -22 * hold(u, 0, .05, .1, .2) - 12 * limp)
  p.turn('vane', 0, 720 * smooth(u / .46) ** .8 + 16 * ring(1.8 * u, .83, 2.4, 6))
  p.turn('tail', 0, 6 * limp)
 }
}

export default {
 id: 'weather_puffin',
 story: 'A puffin wears a weather vane on its cap and reads the wind for the morning flights. It is right four days in five and loud on all five.',
 role: 'Creature', health: 8, collision: {width: .6, height: 1.2}, yaw: .72, pitch: .22,
 egg: ['#15111b', '#e48a34'], build, coats, motion
}
