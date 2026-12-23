import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, strike, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, paced} from '../gait.mjs'
import {blink, glance, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {fur, eye, paw, ramp, tone} from './coats.mjs'
import {limb} from './parts.mjs'

const ends = [['front', -4], ['rear', 10]]
// The plume climbs from the rump and curls forward over the back: [width, length, pitch] of each segment.
const plume = [[5, 5, -62], [7, 6, -112], [7, 6, -168], [5, 5, -222]]
function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 13, 2, null)
 box('coat', 0, 13.2, 2.5, 11, 9, 7)
 box('coat', 0, 8.2, 2.6, 7, 2, 11)
 bone('hips', 0, 13, 5)
 box('coat', 0, 13.2, 9, 12, 11, 7)
 within([0, 13.4, 13], {pitch: 12}, () => box('coat', 0, 0, 0, 9, 9, 3))
 bone('chest', 0, 13, -1)
 box('coat', 0, 14, -4, 13, 11, 9)
 within([0, 11.4, -9.4], {pitch: -10}, () => box('coat:bib', 0, 0, 0, 10, 9, 4))
 within([0, 8.4, -8.4], {pitch: -26}, () => box('coat:bib', 0, 0, 0, 6, 6, 4))

 // The satchel hangs on a leather girth.
 box('leather', 0, 13, 2.6, 12, 11, 2)
 box('gold', 0, 18.6, 2.6, 3, 1, 3)
 bone('bag', -6.2, 16.6, 2.6)
 box('satchel', -7, 12.8, 2.6, 2, 7, 7)
 box('leather', -7, 16.4, 2.6, 3, 2, 8)
 box('gold', -8.4, 15.4, 2.6, 1, 2, 2)

 bone('neck', 0, 16.5, -6, 'chest')
 beam('coat', [0, 14.5, -5], [0, 21, -10], 9, 9)
 within([0, 16.8, -7.8], {pitch: -28}, () => box('scarf', 0, 0, 0, 12, 4, 11))
 within([3.6, 13.8, -13.4], {pitch: -14, yaw: -16}, () => box('scarf', 0, 0, 0, 4, 4, 2))
 bone('scarf_front', 3.6, 12.8, -13.8, 'neck')
 within([3.6, 12.8, -13.8], {roll: -6}, () => {
  box('scarf', 0, -1.4, 0, 3, 4, 1)
  bone('scarf_front_tip', 0, -3, 0, 'scarf_front')
  box('scarf:end', 0, -5, 0, 3, 4, 1)
 })
 bone('scarf_side', 6.6, 16.6, -9, 'neck')
 within([6.9, 16.6, -8.6], {roll: 9, pitch: -26}, () => {
  box('scarf', .4, -2.6, 0, 1, 6, 4)
  bone('scarf_side_tip', .4, -5, 0, 'scarf_side')
  box('scarf:end', .4, -7.4, 0, 1, 5, 4)
 })

 bone('head', 0, 20, -9, 'neck')
 box('face', 0, 23, -12.5, 10, 8, 7)
 box('face', 0, 20.8, -18, 5, 4, 5)
 box('nose', 0, 22.3, -20.5, 3, 2, 1)
 for (const s of sides) {
  // The ruff fans out round the face in tufts.
  for (const [turn, z] of [[20, -10], [-16, -10.8], [-52, -11]]) {
   const a = turn * Math.PI / 180
   within([s * 5.8 * Math.cos(a), 21.4 + 5.8 * Math.sin(a), z], {yaw: s * 22 * Math.cos(a), roll: s * turn}, () => box('ruff', 0, 0, 0, 5, 5, 4))
  }
 }
 within([0, 15.8, -12.2], {pitch: -12}, () => box('ruff', 0, 0, 0, 5, 5, 4))
 box('coat', 0, 22.5, -8, 9, 8, 3)
 // The flying cap: a shell over the skull, a dark strap and two brass goggles on the forehead.
 box('cap', 0, 27.2, -12, 11, 3, 8)
 box('cap', 0, 24.4, -9.4, 11, 5, 4)
 box('cap', 0, 29, -11.8, 8, 1, 6)
 box('ink', 0, 27.4, -12, 12, 2, 9)
 within([0, 28.2, -16.4], {pitch: 16}, () => {
  for (const s of sides) box('goggle', s * 3, 0, 0, 5, 5, 2)
  box('gold', 0, .2, .2, 2, 1, 1)
 })
 bone('jaw', 0, 19, -15.5, 'head')
 box('jaw', 0, 18.2, -17.4, 4, 2, 4)
 bone('tongue', 0, 19, -17, 'jaw')
 box('tongue', 0, 19.4, -17.8, 2, 1, 4)
 bone('eyes', 0, 23.5, -16, 'head')
 for (const s of sides) box('eye', s * 3, 23.5, -15.8, 2, 3, 1)

 for (const s of sides) {
  bone('ear_' + side(s), s * 4, 28.4, -9.6, 'head')
  within([s * 4, 28.4, -9.6], {roll: -10 * s, yaw: s * 10}, () => {
   box('ear', 0, 1.2, 0, 5, 4, 3)
   box('ear', 0, 3.9, .2, 3, 2, 2)
   box('ear', 0, 5.2, .2, 1, 1, 1)
  })
 }

 for (const s of sides) for (const [name, z] of ends) {
  const x = s * 4, rear = name === 'rear', limbName = '_' + name + '_' + side(s)
  const hip = [x, rear ? 12 : 11, z], knee = rear ? [x, 6.4, z + 2.8] : [x, 6, z - .4], ankle = rear ? [x, 2, z + .8] : [x, 2, z]
  bone('leg' + limbName, ...hip, rear ? 'hips' : 'chest')
  if (rear) beam('coat', [x + s * .6, 13, z], [x + s * .4, 5.8, z + 2], 5, 7)
  else beam('coat', [x + s * .4, 12, z], [x, 6.6, z - .3], 5, 6)
  bone('shin' + limbName, ...knee, 'leg' + limbName)
  beam('coat', [knee[0], knee[1] + .6, knee[2]], ankle, 4, 4)
  // Feathers: a fringe of long hair down the back of the leg.
  beam('fringe', [x, knee[1] - (rear ? 0 : 1.9), knee[2] + (rear ? 2 : 1.6)], [x, 2.6, ankle[2] + (rear ? 2.4 : 2)], 2, 2)
  bone('foot' + limbName, ...ankle, 'shin' + limbName)
  box('paw', x, 1.5, ankle[2] - .8, 5, 3, 6)
 }
 let [y, z] = [17, 12.4]
 for (const [i, [w, long, pitch]] of plume.entries()) {
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'hips')
  within([0, y, z], {pitch}, () => box('plume', 0, 0, long / 2 - .5, w, w - 1, long + 1))
  y -= Math.sin(pitch * Math.PI / 180) * (long - 1)
  z += Math.cos(pitch * Math.PI / 180) * (long - 1)
 }
}

// White fur that falls off into blue and violet shade.
const snow = ramp('7378b0 a0a9d6 c6d0ec dfe6f8 f0f4fd ffffff')
const pelt = fur((x, y, z, {side}, [part]) => {
 if (part === 'bib') return [snow, y > 13 ? 3 : y > 9 ? 4.4 : 3]
 return [snow, side === 4 ? 4.4 : y < 7 ? 2.4 : y < 9 ? 3.2 : y < 12 ? 3.9 : 4.6]
}, {seed: 4, long: 5, grain: .7, crisp: .8})
// The lips: a dark line round the muzzle that climbs at both corners.
const grin = ([x, y, z]) => z < -16.2 ? y < 19.8 : Math.abs(x) < 4 ? y < 20 && Math.abs(x) > 2 : y > 20 && y < 21 && Math.abs(x) < 5
const coats = {
 coat: pelt,
 face: fur((x, y, z, {side, at}) => {
  if (side === 1 ? grin(at) : side % 2 === 0 && z < -15.6 && at[1] < 19.8) return [ramps.ink, 2]
  if (side === 1 && z > -16.4) return [snow, y > 24.6 ? 3 : 4]
  return [snow, z < -15.6 ? (y > 22 ? 5 : 4) : 4]
 }, {seed: 6, jag: 0, grain: .7, crisp: .6}),
 ruff: fur((x, y) => [snow, Math.hypot(x, y - 22) < 6.4 ? 2.6 : y < 15.5 ? 3.4 : 4.4], {seed: 3, long: 4, jag: .5}),
 plume: fur((x, y, z) => [snow, Math.hypot(y - 20.5, z - 9) < 4.4 ? 2.6 : 4.6], {seed: 8, long: 4, grain: .9, crisp: .8}),
 fringe: ({x, y, H}) => tone(snow, x % 2 + (y < H - 2 ? 2 : 1)),
 paw: paw(snow, 4, 3),
 eye: eye('5e3a22'),
 nose: face => ramps.ink[face.side === 4 || face.y === 0 ? 4 : 1],
 jaw: ({side, x, y, W}) => side === 4 ? ramps.pink[x % 3 ? 1 : 0] : tone(snow, side === 5 ? (x % (W - 1) ? 2 : 1) : 3.4 - y),
 tongue: face => ramps.pink[face.side === 4 && face.x === 0 ? 2 : 3 - face.y % 2],
 ear: face => {
  const {side, x, y, W, H} = face
  if (side === 1 && W > 1 && x > 0 && x < W - 1) return ramps.pink[W < 4 || y < 2 ? 3 : 1 + x % 2]
  return tone(snow, side === 1 || side === 4 ? 4 : 3 - (y > 1) + (x === 1))
 },
 cap: face => {
  const {side, x, y, W, H} = face
  if (side < 4 && y === H - 1 && H > 1) return ramps.leather[5 - x % 2]
  if ((side === 4 || side === 3) && W > 4 && x === W >> 1) return ramps.leather[1]
  return surface(ramps.leather, face)
 },
 goggle: ({side, x, y, W, H}) => {
  if (side === 1 && x > 0 && y > 0 && x < W - 1 && y < H - 1) return x + y === 3 ? ramps.lens[5] : ramps.lens[x + y < 3 ? 3 : x + y > 5 ? 0 : 1]
  return ramps.gold[side === 4 || (side < 4 && y === 0) ? 5 : side === 5 || y === H - 1 ? 1 : side === 1 && x === 0 ? 4 : 3]
 },
 scarf: ({side, x, y, W, H}, [part]) => {
  if (part && side < 4 && y === H - 1) return x % 2 ? ramps.cream[2] : ramps.cream[4]
  if (part && side < 4 && y === H - 3) return ramps.cream[4 - x % 2]
  if (side > 3) return ramps.red[(side === 4 ? 4 : 0) + (x + (y >> 1)) % 2]
  return ramps.red[(x % 2 ? 2 : 4) - ((y + (x >> 1)) % 3 === 2 ? 1 : 0)]
 },
 satchel: face => {
  const {side, x, y, W, H} = face
  if (side === 0 && ['.......', '...bb..', '..bb...', '.bbbb..', '...bb..', '..bb...', '..b....'][y]?.[x] === 'b') return ramps.bolt[y < 4 ? 4 : 2]
  if (side === 0 && (x === 0 || x === W - 1 || y === H - 1)) return ramps.red[1]
  return surface(ramps.red, face)
 }
}

const trotting = quadruped({beat: 'trot'})
const tail = (p, pitch, yaw, roll = 0) => {
 p.turn('tail_0', pitch, yaw, roll)
 for (const i of [1, 2, 3]) p.turn('tail_' + i, pitch * .4, yaw * .5)
}
const ears = (p, pitch, roll = 0) => {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
}
// Opens the mouth into a smile, with the tongue over the lower lip.
const smile = (p, open, pant = 0) => {
 p.turn('jaw', -20 * open - 5 * pant)
 p.move('tongue', 0, .2 * open, -2.4 * open)
 p.turn('tongue', -14 * open - 6 * pant)
}
const [reach, duty] = [9, .4]
const flying = {hz: 2.6, fade: .22, limit: [70, 8, 40], death: {hang: true, limit: [90, 8, 90]}}
const beside = {hz: 2.6, fade: .22, limit: [40, 40, 7], death: {limit: [40, 40, 3]}}
const motion = {
 step: .05,
 trail: {
  ear_left: {hz: 5, fade: .3, limit: 24, death: {limit: 40}}, ear_right: {hz: 5, fade: .3, limit: 24, death: {limit: 40}},
  tail_1: {hz: 2.4, fade: .3, limit: 14}, tail_2: {hz: 2.4, fade: .3, limit: 14}, tail_3: {hz: 2.8, fade: .3, limit: 18},
  scarf_front: flying, scarf_front_tip: flying, scarf_side: beside, scarf_side_tip: beside
 },
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'run', length: .5, loop: true, travel: true, ...paced(.5, {reach, duty})},
  {key: 'shake', length: 3.2, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  const t = 4 * u, look = glance(u, .1, .15, .3, .38), tilt = glance(u, .5, .55, .74, .82), pant = hold(u, .5, .56, .8, .88)
  p.move('heart', .4 * wave(u, .15), .16 * wave(u, 0, 2) - .16)
  p.turn('chest', .8 * wave(u, .05, 2), -2 * look)
  p.turn('neck', 1.4 * wave(u, .1, 2), -8 * look + 3 * tilt)
  p.turn('head', 2 * look, -16 * look + 5 * tilt, 13 * tilt)
  p.turn('ear_left', 0, 16 * strike(u, .44, .03))
  p.turn('ear_right', 0, -16 * strike(u, .9, .03))
  smile(p, pant, pant * wave(u, 0, 12))
  tail(p, 1.5 * wave(u, .2, 2), 0, 9 * hold(u, .48, .58, .8, .95) * wave(u, 0, 6) + 3 * wave(u, .1))
  stand(p, trotting)
  blink(p, t, [.5, 1.7, 3.5, 3.7])
 },
 run(p, u) {
  const beat = u - duty / 2, bob = -Math.cos(4 * Math.PI * beat)
  p.move('heart', 0, 1 * bob + .5)
  p.turn('heart', 1.4 * Math.sin(4 * Math.PI * beat), 0, 1.6 * wave(u, .2))
  p.turn('chest', -1.6 * bob, 3 * wave(u, .2))
  p.turn('hips', 2 * bob, -3 * wave(u, .2))
  p.turn('neck', -8 + 1.6 * bob)
  p.turn('head', 7 - 1.4 * Math.sin(4 * Math.PI * beat), -3 * wave(u, .2), -1.6 * wave(u, .2))
  ears(p, -10 - 5 * Math.sin(4 * Math.PI * beat), 3)
  smile(p, .8, .5 * wave(u, .1, 2))
  p.turn('scarf_front', -44 + 6 * wave(u, .1, 2), 46)
  p.turn('scarf_side', -36 + 8 * wave(u, .3, 2), 10)
  p.turn('scarf_side_tip', -12 + 12 * wave(u, .5, 2))
  p.turn('bag', 0, 0, -5 - 4 * bob)
  tail(p, 5 * wave(u, .3, 2), 0, 5 * wave(u, .35))
  walk(p, u, trotting, {reach, duty, lift: 2.4, peel: 26})
 },
 shake(p, u) {
  // Ducks, then a twist travels from the nose to the tail. It ends tall, with a grin.
  const t = 3.2 * u, brace = hold(u, .02, .12, .5, .58), proud = hold(u, .56, .64, .86, .96)
  const twist = (late, angle) => angle * hold(t - late, .36, .6, 1.3, 1.7) * Math.sin(8 * Math.PI * (t - late))
  const belly = twist(.1, 11), chest = twist(.06, 15), neck = twist(.03, 18), hips = twist(.14, 13)
  p.move('heart', 0, -1 * brace + .5 * proud, .6 * brace)
  p.turn('heart', -2 * brace + 3 * proud, 0, belly)
  p.turn('chest', 2 * proud, 0, chest - belly)
  p.turn('neck', -5 * brace + 5 * proud, 0, neck - chest)
  p.turn('head', -8 * brace - 2 * proud, 6 * proud * wave(u, .1, 2), twist(0, 27) - neck + 5 * proud)
  p.turn('hips', 0, 0, hips - belly)
  tail(p, 8 * brace - 6 * proud, 0, twist(.2, 26) - hips + 11 * proud * Math.sin(6 * Math.PI * t))
  p.turn('scarf_front', 14 * brace, 0, twist(.05, 40))
  p.turn('scarf_side', -8 * brace, 0, 12 * brace + Math.abs(twist(.08, 40)))
  for (const s of sides) p.turn('ear_' + side(s), -8 * brace + 3 * proud, 0, twist(.04, 24) + s * 4 * brace)
  p.turn('bag', 0, 0, -9 * Math.abs(twist(.1, 1)))
  smile(p, proud, proud * Math.sin(8 * Math.PI * t))
  stand(p, trotting)
  blink(p, t, [2.5], hold(u, .08, .13, .48, .56))
 },
 hit(p, u) {
  const k = flinch(p, u, trotting)
  ears(p, -26 * k, 6 * k)
  tail(p, 14 * k, 0)
  p.turn('jaw', -12 * k)
  p.turn('bag', 0, 0, -8 * Math.max(0, k))
 },
 death(p, u) {
  const {rest, shock, thud} = topple(p, u, trotting, {to: -1, height: 9, sag: 2.1, solid: /^(?!ear|tail|scarf_front|jaw|tongue)/})
  ears(p, -22 * shock - 8 * rest)
  smile(p, .6 * smooth(rest))
  tail(p, 16 * rest, 0, -10 * rest)
  p.turn('bag', 0, 0, -14 * thud)
 }
}

export default {
 id: 'cloud_samoyed',
 story: 'A samoyed flies weather reconnaissance in a leather cap. Pilots trust its reports because it only smiles at good ones.',
 role: 'Creature', health: 22, collision: {width: 1, height: 1.9}, yaw: .66, pitch: .2,
 egg: ['#eae5e0', '#c93a35'], build, coats, motion
}
