import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, strike, knots, hit, death} from '../curves.mjs'
import {biped, walk, stand, place, level, paced} from '../gait.mjs'
import {frames, apply, flip, plus, minus} from '../matrix.mjs'
import {blink, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {plumage, ramp, tone, world} from './coats.mjs'
import {limb} from './parts.mjs'

const lie = 14
function build({bone, box, within}) {
 const beam = limb(box), trunk = part => within([0, 10, 1], {pitch: lie}, part)
 bone('heart', 0, 9, 1, null)
 trunk(() => {
  box('coat', 0, 0, .2, 8, 8, 8)
  box('coat', 0, 0, .4, 6, 10, 6)
  box('coat', 0, .6, 5.4, 6, 6, 4)
 })
 bone('crop', 0, 10.6, -3)
 trunk(() => {
  box('coat', 0, .3, -4.8, 7, 7, 3)
  box('coat', 0, .1, -6.5, 5, 5, 2)
  within([0, -3, -3.8], {pitch: -42}, () => box('coat', 0, 0, 0, 5, 3, 4))
 })
 bone('neck', 0, 12.8, -2.8)
 bone('ruff', 0, 13.6, -3.6, 'neck')
 beam('sheen', [0, 11.8, -2.9], [0, 16.4, -5], 6, 6)
 bone('throat', 0, 15.8, -4.8, 'neck')
 beam('sheen', [0, 14.8, -4.7], [0, 19, -4.9], 5, 5)
 bone('head', 0, 18, -4.8, 'throat')
 box('face', 0, 19.4, -5.6, 5, 5, 6)
 box('face', 0, 18.8, -8.6, 4, 3, 1)
 within([0, 18.9, -8.8], {pitch: -8}, () => {
  box('beak', 0, 0, -2, 2, 1, 4)
  box('beak', 0, -.6, -3.7, 1, 1, 1)
  box('cere', 0, .8, -.7, 2, 1, 2)
 })
 bone('jaw', 0, 18, -8.4, 'head')
 within([0, 18.1, -8.6], {pitch: -8}, () => box('beak', 0, -.1, -1.4, 2, 1, 3))
 bone('eyes', 0, 19.4, -6.2, 'head')
 for (const s of sides) box('eye', s * 2.4, 19.4, -6.2, 1, 3, 3)
 // The pilot's cap: a red crown on a dark band with a peak, brass wings and a button, tipped to one side.
 bone('cap', 0, 21, -5.4, 'head')
 within([0, 21.8, -5.4], {roll: 6, pitch: 4}, () => {
  box('cap', 0, 0, .2, 6, 2, 6)
  box('gold', 0, .9, .2, 2, 1, 2)
  within([0, -.6, -2.6], {pitch: -14}, () => box('ink', 0, 0, -.8, 5, 1, 2))
  box('wings', 0, .5, -2.8, 5, 2, 1)
 })
 for (const s of sides) {
  const x = s * 2, hip = [x, 7.4, 1], hock = [x, 3.9, 2.9], ankle = [x, 1, 1.4]
  bone('leg_' + side(s), ...hip)
  beam('coat', [x, 8.4, .6], [x, 3.8, 2.8], 3, 3)
  bone('shin_' + side(s), ...hock, 'leg_' + side(s))
  beam('scale', [x, 4.3, 3], ankle, 1, 1)
  if (s > 0) within([x, 2.7, 2.2], {pitch: 27}, () => {
   box('tube', 1.4, 0, 0, 2, 3, 2)
   box('red', 1.4, 1.8, 0, 2, 1, 2)
   box('leather', .6, -.1, 0, 4, 1, 3)
  })
  bone('foot_' + side(s), ...ankle, 'shin_' + side(s))
  box('toe', x, .5, ankle[2] - 1.7, 1, 1, 4)
  for (const yaw of [-34, 34]) within([x, .75, ankle[2]], {yaw, pitch: -4}, () => box('toe', 0, 0, -1.7, 1, 1, 3))
  within([x, .7, ankle[2]], {pitch: 5}, () => box('scale', 0, 0, 1.3, 1, 1, 2))
 }
 for (const s of sides) {
  const wing = part => within([s * 3.9, 13.2, -2.4], {pitch: lie, yaw: -4 * s}, part)
  bone('wing_' + side(s), s * 3.9, 13.4, -2.6)
  wing(() => {
   box('wing', s * .65, -2.6, 1.7, 2, 6, 8)
   box('wing', s * 1.6, -2.4, .5, 1, 4, 5)
   box('wing', s * .25, -2.4, 7.4, 2, 5, 6)
  })
  bone('hand_' + side(s), s * 4.2, 9.4, -4.4, 'wing_' + side(s))
  wing(() => {
   for (const i of [0, 1, 2]) within([s * (.5 - .25 * i), -1.4 - i * 1.4, 0], {pitch: 3 - 3 * i}, () => box('quill', 0, 0, 7.4 - i, 1, 2, 12))
  })
 }
 const fan = part => within([0, 10.6, 7], {pitch: lie + 4}, part)
 bone('tail', 0, 10.4, 6.4)
 fan(() => box('tail', 0, .3, 4, 3, 1, 10))
 for (const s of sides) for (const i of [0, 1]) {
  bone('fan_' + i + '_' + side(s), s * (.6 + .6 * i), 10.2, 6.8, 'tail')
  fan(() => within([s * (.6 + .6 * i), -.2 - .4 * i, 0], {yaw: s * (4 + 4 * i)}, () => box('tail', s * 1.1, 0, 3.8 - .4 * i, 3, 1, 9)))
 }
}

const dove = ramp('2f3a54 44536f 5c6e90 7b8fb0 9fb2cc c6d3e4')
const sheen = ramp('372858 57407f 7c5aa2 2f8479 43ab88 84d6a2')
const bars = (y, z) => { const along = z - .45 * (y - 10); return along > 1 && along < 3 || along > 5 && along < 7 }
const coats = {
 coat: plumage((x, y, z, {side}) => {
  if (z > 4.6 && y > 10.4 && side !== 5) return ['cream', 4.4]
  if (y < 7.4) return [dove, 3.6]
  return [dove, z < -3 ? 2 : 2.7]
 }, {seed: 3}),
 sheen: plumage((x, y) => [sheen, y > 15.6 ? 4 : y > 13.4 ? 3 : 1.6], {seed: 5, wide: 3, tall: 2}),
 face: plumage((x, y, z) => [dove, z < -8 ? 2.4 : 1.6], {seed: 7, wide: 3}),
 wing: plumage((x, y, z, {side}) => {
  if (side === (x < 0 ? 2 : 0)) return [dove, 4.6]
  return bars(y, z) ? ['ink', 1.4] : [dove, 4]
 }, {seed: 9}),
 quill: world(({side, y, H, at: [x, , z]}) => tone(side === (x < 0 ? 2 : 0) ? dove : 'ink', side > 3 ? 3 : (y ? 1 : 3) + (z > 9 ? 1 : 0))),
 tail: world(({side, x, W, at: [, , z]}) => {
  const rim = side > 3 && x === W - 1 ? -1 : 0
  return z > 15 ? tone(dove, 4 + rim) : z > 12.4 ? tone('ink', 2 + rim) : tone(dove, (side > 3 ? 3 : 2) + rim)
 }),
 // An orange iris around a dark pupil that looks ahead, with the glint at its upper back.
 eye: ({side, x, y, W}) => {
  const back = side === 0 ? W - 1 - x : side === 2 ? x : 0
  if (y === 0 && back === 1) return 'ffffff'
  return y < 2 && back < 2 ? '15111b' : ramps.orange[y === 2 ? 2 : 4]
 },
 cap: face => face.side < 4 && face.y === 1 ? ramps.ink[3 - face.x % 2] : surface(ramps.red, face, face.side === 4 ? 1 : 0),
 beak: face => ramps.ink[face.side === 4 ? 4 : face.side === 5 ? 0 : face.y ? 1 : 3],
 cere: ({side}) => ramps.fur[side === 4 ? 5 : 4],
 scale: ({side, x, y}) => tone('pink', (y % 2 ? 1 : 2.4) - (side === 3 ? 1 : 0) + (side === 4 ? 1 : 0)),
 toe: ({side, x, y, W, H}) => side === 1 || side === 4 && y === H - 1 || side === 0 && x === W - 1 || side === 2 && x === 0 ? ramps.ink[2] : tone('pink', side === 4 ? 3 - y % 2 : 1.6),
 tube: ({side, x, y, W, H}) => side > 3 ? ramps.gold[3] : y === 0 || y === H - 1 ? ramps.gold[1] : ramps.gold[x ? 3 : 5],
 // A round badge between two feathered wings.
 wings: ({side, x, y, W}) => side !== 1 ? ramps.gold[side === 4 ? 4 : 2] : Math.abs(x - 2) < 1 ? ramps.gold[y ? 2 : 5] : ramps.gold[y ? 1 : 4 - (x % 2)]
}

const legs = biped({bend: -1}), reach = 5, duty = .6
const {atan2, sin, cos, PI} = Math
const turned = ([x, y, z], yaw) => {
 const a = yaw * PI / 180
 return [x * cos(a) + z * sin(a), y, z * cos(a) - x * sin(a)]
}
// Holds the head at an offset from its rest spot in the world while the body moves under it: the neck leans toward
// that spot and slides in its feathers. `turn` carries the spot round with a body that has turned on its feet.
function steady(p, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0, roll = 0} = {}, turn = 0) {
 const bones = Object.fromEntries(p.bones.map(bone => [bone.name, bone])), {head, heart} = bones
 const goal = plus(heart.pivot, turned(plus(minus(head.pivot, heart.pivot), [x, y, z]), turn))
 const seen = name => {
  const space = frames(p.bones, p.pose), at = joint => plus(apply(space[joint].m, bones[joint].pivot), space[joint].t)
  return [goal, at('head')].map(spot => apply(flip(space[bones[name].parent].m), minus(spot, at(name))))
 }
 for (const [name, share] of [['neck', 1], ['throat', .5], ['neck', 1]]) {
  const [to, from] = seen(name).map(v => [atan2(v[2], v[1]), atan2(v[0], v[1])].map(a => a * 180 / PI * share))
  p.turn(name, to[0] - from[0], 0, from[1] - to[1])
 }
 for (const [name, share] of [['throat', .5], ['head', 1]]) {
  const [to, from] = seen(name)
  p.move(name, ...minus(to, from).map(v => v * share))
 }
 level(p, 'head', pitch, yaw + turn, roll)
 // Two triples of angles give one direction. A head that looks backward keeps the one it came from.
 const [a, b, c] = p.pose.head.rotation
 if (Math.abs(yaw) > 60 && Math.abs(a) > 90) p.pose.head.rotation = [a - 180 * Math.sign(a), Math.sign(b) * 180 - b, c - 180 * Math.sign(c)]
}
// Values that snap from one to the next within a tenth of a second, the way a bird looks about.
const snap = (u, list, width = .025) => list.reduce((sum, [at, v], i) => sum + (v - (list[i - 1]?.[1] ?? 0)) * smooth((u - at) / width), 0)
const wings = (p, open, spread = 0, out = 0) => {
 for (const s of sides) {
  p.turn('wing_' + side(s), 0, s * out, s * open)
  p.turn('hand_' + side(s), spread)
 }
}
const fan = (p, open) => {
 for (const s of sides) for (const i of [0, 1]) p.turn('fan_' + i + '_' + side(s), 0, s * open * (i + 1))
}
const motion = {
 step: .05,
 trail: {tail: {hz: 3, fade: .4, limit: 12, coo: {hz: 5, fade: .5, limit: 6}, death: {limit: 30}}},
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .6, loop: true, travel: true, ...paced(.6, {reach, duty})},
  {key: 'coo', length: 3.6, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  // Three quick looks, then the left wing opens a little and the bill combs its shoulder.
  const preen = hold(u, .48, .57, .75, .83), nibble = preen * wave(u, 0, 18), shrug = hold(u, .83, .86, .88, .93)
  p.move('heart', .4 * wave(u, .1), .16 * wave(u, 0, 2) - .3)
  p.turn('heart', -2 * preen, 0, -1.2 * wave(u, .1))
  p.grow('crop', 1 + .03 * wave(u, .05, 2), 1, 1 + .03 * wave(u, .05, 2))
  wings(p, 5 * shrug)
  p.turn('wing_left', 4 * preen, 0, 12 * preen)
  p.turn('tail', 0, 12 * shrug * wave(u, 0, 14))
  fan(p, 5 * shrug + 2 * preen)
  steady(p, {
   x: 3.4 * preen, y: -1.2 * preen + .3 * nibble, z: 1.4 * preen,
   pitch: snap(u, [[.1, 6], [.2, -8], [.31, 0]]) - 34 * preen + 5 * nibble, yaw: snap(u, [[.1, 34], [.2, -12], [.31, -40], [.43, 0], [.9, 16], [.96, 0]]) - 132 * preen,
   roll: snap(u, [[.1, -10], [.2, 0], [.31, 12], [.43, 0]]) + 6 * preen
  })
  p.turn('jaw', -9 * Math.max(0, nibble))
  stand(p, legs)
  blink(p, 4 * u, [.38, 1.24, 1.72, 3.32], .55 * preen)
 },
 walk(p, u) {
  // The head rests in the air while the ground carries the body forward, then darts ahead as the next foot swings.
  const beat = 2 * u % 1, rest = .6, stride = rest * reach / duty / 2
  p.move('heart', .8 * wave(u, .05), -.1 - .35 * Math.cos(4 * PI * (u - .05)))
  p.turn('heart', 1.5 * wave(u, .1, 2), -5 * wave(u, .25), -5 * wave(u, .05))
  p.turn('tail', 5 * wave(u, .1, 2), 6 * wave(u, .3))
  wings(p, 5 + 1.5 * wave(u, .1, 2), 0, 3)
  steady(p, {y: -.4, z: stride * (beat < rest ? beat / rest - .5 : .5 - smooth((beat - rest) / (1 - rest))) - .4})
  walk(p, u, legs, {reach, duty, lift: 2, toe: 6})
 },
 coo(p, u) {
  const tall = hold(u, .01, .07, .09, .18) + hold(u, .7, .78, .8, .88), show = hold(u, .1, .22, .64, .74), pulse = show * Math.abs(wave(u, 0, 5))
  const turn = knots(u, [[.18, 0], [.33, 38], [.42, 38], [.64, -34], [.67, -34], [.79, 0]]), shake = hold(u, .78, .82, .9, .98) * wave(u, 0, 17)
  p.move('heart', 0, .4 * tall - .9 * show)
  p.turn('heart', 11 * show, turn, 5 * shake)
  p.grow('ruff', ...[1, 1, 1].map(v => v + .12 * show + .07 * pulse))
  p.grow('crop', 1 + .08 * show + .08 * pulse, 1, 1 + .08 * show + .08 * pulse)
  p.turn('tail', 32 * show, 12 * shake)
  fan(p, 16 * show + 5 * Math.abs(shake))
  wings(p, 13 * show + 10 * Math.abs(shake), 0, 8 * show)
  const nod = show * wave(u, .05, 5)
  steady(p, {y: .8 * tall - 2.4 * show + .6 * nod, z: -2.2 * show - .4 * tall, pitch: 5 * tall - 26 * show + 7 * nod, yaw: 10 * shake, roll: -16 * shake}, turn)
  // The feet follow the turn in quick little steps, one after the other.
  const steps = {
   right: [[.18, 26], [.29, 38], [.44, 8], [.56, -34], [.69, 0]], left: [[.235, 38], [.5, -16], [.61, -34], [.745, 0]]
  }
  for (const {s, chain, bend} of legs) {
   const list = steps[side(s)], yaw = snap(u, list, .05), heel = [2 * s, 0, 2.7], [x, , z] = minus(turned(heel, yaw), heel)
   place(p, chain, {bend, x, z, yaw, y: 1.3 * Math.max(...list.map(([at]) => hold(u, at, at + .025, at + .025, at + .05)))})
  }
  blink(p, 3.6 * u, [.3, 2.7], .6 * show * hold(u, .24, .3, .56, .62))
 },
 hit(p, u) {
  const k = flinch(p, u, legs, {back: 1.2, nod: 10, turn: 16})
  p.turn('neck', 14 * k)
  p.turn('jaw', -22 * Math.max(0, k))
  wings(p, 34 * Math.max(0, k), 14 * Math.max(0, k))
  p.turn('tail', -14 * k)
  fan(p, 10 * Math.max(0, k))
 },
 death(p, u) {
  const flap = hold(u, .02, .1, .2, .34)
  wings(p, 46 * flap * (.75 + .25 * wave(u, 0, 9)), 20 * flap)
  // The neck goes slack last and lays the head on the floor.
  const limp = smooth((u - .4) / .22), jolt = hold(u, 0, .05, .08, .2)
  p.turn('neck', 12 * jolt - 8 * limp, 0, 11 * limp)
  p.turn('throat', -12 * limp, 0, 5 * limp)
  const {rest} = topple(p, u, legs, {height: 9, sag: 2, solid: /^(?!tail|fan)/})
  p.turn('jaw', -20 * jolt - 10 * rest)
  p.turn('tail', 0, -10 * rest)
  fan(p, 9 * rest)
 }
}

export default {
 id: 'homing_pigeon',
 story: 'A pigeon flies the same route between two islands every day. It brings the reply back in a brass tube on its ankle.',
 role: 'Creature', health: 8, collision: {width: .6, height: .9}, yaw: .78, pitch: .24,
 egg: ['#6e7789', '#467d36'], build, coats, motion
}
