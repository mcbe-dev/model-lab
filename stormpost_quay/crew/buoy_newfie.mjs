import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, strike, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'
import {blink, glance, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {fur, paw, ramp, tone, hash, world} from './coats.mjs'
import {limb} from './parts.mjs'

const ends = [['front', -5.4], ['rear', 10.6]], ring = 7
function build({bone, box, within, drum}) {
 const beam = limb(box)
 bone('heart', 0, 15, 2, null)
 box('coat', 0, 15.6, 3, 12, 11, 9)
 box('coat:fringe', 0, 9.2, 3, 9, 2, 12)
 box('navy', 0, 15.6, 3.6, 13, 12, 3)
 for (const s of sides) {
  box('strap', s * 7, 20.6, 3.6, 1, 11, 3)
  box('buckle', s * 7.3, 18, 3.6, 1, 4, 4)
 }
 // A lifebuoy of eight sections leans back over the girth. Leather loops hold it at the sides, a rope runs around it.
 bone('buoy', 0, 21, 7.6)
 within([0, 26, 4], {pitch: 50}, () => {
  for (let i = 0; i < 8; i++) {
   const a = i * Math.PI / 4, yaw = i * 45, [x, z] = [Math.sin(a), Math.cos(a)]
   box(i % 2 ? 'red' : 'white', x * ring, 0, z * ring, i % 2 ? 7 : 8, 4, 4, {yaw})
   if (i % 2) box('rope', x * (ring + 2.3), 0, z * (ring + 2.3), 9, 1, 1, {yaw})
  }
  for (const s of sides) box('strap', s * ring, 0, 0, 5, 5, 3)
 })
 bone('hips', 0, 15, 7)
 box('coat', 0, 15.9, 10.4, 13, 11, 9)
 bone('chest', 0, 15, -2)
 box('coat', 0, 15.8, -4.6, 13, 12, 11)
 within([0, 15.6, -10.6], {pitch: -9}, () => box('coat', 0, 0, 0, 9, 8, 3))
 within([0, 11.4, -11.1], {pitch: -14}, () => box('coat:fringe', 0, 0, 0, 6, 7, 2))
 bone('neck', 0, 18, -7, 'chest')
 beam('coat', [0, 17.6, -6.6], [0, 24, -11.4], 9, 8)
 within([0, 19.6, -8.6], {pitch: -36}, () => box('coat:ruff', 0, 0, 0, 14, 5, 12))
 within([0, 22.2, -10.4], {pitch: -30}, () => box('coat:ruff', 0, 0, 0, 12, 4, 10))
 bone('head', 0, 22.6, -11, 'neck')
 box('coat:head', 0, 25, -15, 11, 10, 9)
 box('coat:head', 0, 22.8, -14.6, 13, 6, 6)
 box('coat:muzzle', 0, 22.6, -21.4, 7, 5, 5)
 for (const s of sides) within([s * 2.9, 21, -21.7], {roll: 8 * s}, () => box('coat:muzzle', 0, 0, 0, 3, 6, 5))
 box('nose', 0, 24.7, -24.2, 4, 2, 2)
 bone('jaw', 0, 20.4, -17, 'head')
 box('jaw', 0, 19.2, -20.4, 5, 2, 6)
 box('tongue', 0, 20.4, -20.6, 3, 1, 6)
 bone('eyes', 0, 26.5, -19.6, 'head')
 for (const s of sides) box('eye', s * 3.6, 26.5, -19.4, 3, 3, 1)
 for (const s of sides) box('coat:brow', s * 3.5, 28.7, -19.4, 4, 1, 2, {roll: -12 * s})
 // Sailor's cap: a white band with a brass badge under a round navy crown.
 bone('cap', 0, 29.6, -14.6, 'head')
 within([0, 30.3, -14.6], {pitch: 3, roll: -4}, () => {
  box('band', 0, 0, 0, 10, 2, 10)
  drum('crown', [0, 1.9, .2], 12, 2)
  box('badge', 0, .6, -5.4, 3, 3, 1)
 })
 for (const s of sides) {
  bone('ear_' + side(s), s * 5, 28.4, -13.6, 'head')
  within([s * 5.6, 28.6, -13.6], {roll: 9 * s}, () => {
   box('coat:ear', s * .5, -2.4, 0, 2, 5, 5)
   box('coat:ear', s * .5, -5.6, -.4, 1, 3, 4)
  })
 }
 for (const s of sides) for (const [name, z] of ends) {
  const x = s * 4.6, rear = name === 'rear', limbName = '_' + name + '_' + side(s)
  const hip = [x, rear ? 14 : 13.4, z], knee = rear ? [x, 7.4, z + 2.4] : [x, 7.6, z - 1.2], ankle = [x, 2.4, rear ? z + .6 : z]
  bone('leg' + limbName, ...hip, rear ? 'hips' : 'chest')
  if (rear) {
   beam('coat', [x, 15.6, z - .6], [x, 7.4, z + 1.6], 5, 8)
   box('coat:fringe', x, 9.4, z + 5, 3, 6, 2, {pitch: -16})
  } else beam('coat', [x, 15, z + .4], knee, 5, 5)
  bone('shin' + limbName, ...knee, 'leg' + limbName)
  beam('coat', [knee[0], knee[1] + .2, knee[2]], ankle, 4, rear ? 5 : 4)
  if (!rear) box('coat:fringe', x, 4.4, z + 2.4, 3, 3, 2, {pitch: 9})
  bone('foot' + limbName, ...ankle, 'shin' + limbName)
  box('sock', x + s * .2, 1.5, ankle[2] - 1, 6, 3, 7, {yaw: -5 * s})
 }
 bone('tail_0', 0, 19, 14.2, 'hips')
 within([0, 19, 14], {pitch: 24}, () => box('coat', 0, 0, 2.4, 4, 4, 6))
 bone('tail_1', 0, 17, 18.6, 'tail_0')
 within([0, 17, 18.6], {pitch: -8}, () => box('coat:tail', 0, 0, 2.8, 6, 6, 7))
 bone('tail_2', 0, 17.8, 24.2, 'tail_1')
 within([0, 17.8, 24.2], {pitch: -36}, () => {
  box('coat:tail', 0, 0, 2, 5, 5, 5)
  box('coat:tail', 0, 0, 5, 3, 3, 3)
 })
}

const black = ramp('0e0d16 181722 252433 363549 4c4b62 68677f'), snow = ramp('8a8392 b0a9b2 cec7ca e4deda f3efe7 fffdf6'), gum = ramp('2a1018 3c1722 54202f 6e2c3d 8a3c4d a65464')
const oval = (y, z, [cy, cz, h, d]) => ((y - cy) / h) ** 2 + ((z - cz) / d) ** 2 < 1
// White with a black head, a black saddle that reaches down the left flank, a patch on the right shoulder and a black rump.
const pelt = fur((x, y, z, {side}, [part]) => {
 const wide = Math.abs(x)
 if (part === 'tail') return z > 24.6 ? [snow, 4] : [black, 2.4]
 if (part === 'ear') return [black, y < 24.6 ? 1.4 : 2.4]
 if (part === 'brow') return [black, 3.6]
 if (part === 'muzzle' && (side === 5 || wide < 2.4 && side === (x > 0 ? 0 : 2))) return [gum, 2]
 if (part === 'muzzle') return hash(Math.floor(z), Math.floor(y), Math.round(x) + 3) > .93 ? [black, 4] : [snow, y < 19.6 ? 3 : 4]
 if (part === 'head') return wide < 1.6 + Math.max(0, 25 - y) * .3 && z < -14 ? [snow, 4] : [black, y > 27 ? 2.8 : 2.2]
 if (part === 'ruff') return [snow, y > 20 ? 4.2 : 3.6]
 if (part === 'fringe') return [snow, 2.4]
 const lean = x > 0 ? 0 : 2.4
 if (z > -3 && (oval(y, z, [20 + lean, 2.6 + lean, 9, 7]) || oval(y, z, [21 - lean, 15, 8, 5.4])) || x < -3 && oval(y, z, [15, -6.4, 5.4, 4.4])) return [black, y > 18 ? 2.8 : 2.2]
 return [snow, side === 5 ? 3 : y < 5 ? 3.4 : y > 14 ? 3.8 : 3.3]
}, {seed: 8, long: 6, jag: 2.4, slant: .5})
const coats = {
 coat: pelt,
 sock: paw(snow, 4, 3),
 // Brown eyes, so they stand out on the black face.
 eye: world(({side, x, y, W, at}) => {
  if (side !== 1) return black[0]
  const outer = at[0] < 0 ? x : W - 1 - x
  return y === 0 && outer === 0 ? 'ffffff' : x === 1 && y < 2 || y === 0 ? '120c10' : y === 2 ? 'b8763a' : '7c4a22'
 }),
 nose: face => face.side === 1 && face.y === 1 && (face.x === 0 || face.x === 3) ? ramps.ink[0] : surface(ramps.ink, face),
 // Black lips along the rim of the lower jaw.
 jaw: face => face.side < 4 && face.y === 0 || face.side === 4 ? black[2 + face.x % 2] : face.side === 5 ? snow[1 + (face.x + face.y) % 2] : surface(snow, face, -1),
 tongue: face => surface(ramps.pink, face, face.side === 4 && face.x !== 1 ? 1 : 0),
 // Canvas over cork: a lit crest, shaded seams at both ends of a section.
 red: face => surface(ramps.red, face, face.side < 4 && (face.x === 0 || face.x === face.W - 1) ? -1 : 0),
 white: face => tone(snow, (face.side === 4 || face.y === 0 ? 5 : face.side === 5 ? 2 : face.y === face.H - 1 ? 2.6 : 4) - (hash(face.x, face.y, face.side) < .2 ? 1 : 0)),
 strap: face => surface(ramps.leather, face, 1),
 buckle: face => (face.x === 1 || face.x === 2) && (face.y === 1 || face.y === 2) && face.W === 4 ? ramps.navy[face.x === 1 ? 1 : 2] : surface(ramps.gold, face),
 band: face => face.side < 4 && face.y === 1 ? ramps.navy[3 - face.x % 2] : tone(snow, 4 + (face.x + face.side) % 2),
 crown: face => surface(ramps.navy, face),
 badge: face => surface(ramps.gold, face, face.x === 1 && face.y === 1 ? 1 : 0)
}

const strides = quadruped({beat: 'walk'}), reach = 8, duty = .64
const tail = (p, pitch, yaw) => {
 p.turn('tail_0', pitch, yaw)
 p.turn('tail_1', pitch * .6, yaw * .8)
 p.turn('tail_2', pitch * .4, yaw * .6)
}
const ears = (p, pitch, out = 0) => sides.forEach(s => p.turn('ear_' + side(s), pitch, 0, s * out))
const ear = {hz: 3.6, fade: .24, limit: [26, 26, 14], hang: true}
const motion = {
 step: .05,
 trail: {
  ear_left: ear, ear_right: ear, buoy: {hz: 3.4, fade: .24, limit: 5},
  tail_1: {hz: 2, fade: .26, limit: 24}, tail_2: {hz: 2.4, fade: .22, limit: 26}
 },
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: 1.1, loop: true, travel: true, ...paced(1.1, {reach, duty})},
  {key: 'bark', length: 3.2, gesture: true}, hit(.5), death(2)
 ],
 idle(p, u) {
  // A watchman's calm: deep slow breaths, a long look along the quay and a lazy tail.
  const left = glance(u, .12, .19, .4, .5), right = glance(u, .62, .68, .82, .92)
  p.move('heart', .6 * wave(u, .1), .24 * wave(u, 0, 2) - .3)
  p.turn('heart', 0, 0, .8 * wave(u, .1))
  p.turn('chest', 1.1 * wave(u, .05, 2), 1.5 * left - 1.5 * right)
  p.turn('neck', 1.4 * wave(u, .1, 2) + 3 * left, 7 * left - 8 * right)
  p.turn('head', -2 * left + 3 * right, 14 * left - 15 * right, 6 * right)
  p.turn('jaw', -3 - 3 * wave(u, .1, 2))
  p.turn('ear_left', 0, 0, 10 * strike(u, .57, .025))
  tail(p, 2 * wave(u, .2, 2), 11 * wave(u, .1, 2))
  stand(p, strides)
  blink(p, 4.4 * u, [.6, 2.3, 2.55, 3.9])
 },
 walk(p, u) {
  // A heavy four-beat walk: the shoulder over the standing leg rises, the other one drops.
  p.move('heart', .8 * wave(u, .02), -.5 - .45 * Math.cos(4 * Math.PI * (u - .1)))
  p.turn('heart', 0, 0, -2 * wave(u, .02))
  p.turn('chest', 1.2 * wave(u, .06, 2), 2.4 * wave(u, .2), -4 * wave(u, .02))
  p.turn('hips', -1 * wave(u, .1, 2), -3 * wave(u, .2), 2.5 * wave(u, .1))
  p.turn('neck', -8 - 3 * wave(u, .12, 2), -2 * wave(u, .2), 3 * wave(u, .04))
  p.turn('head', 7 + 2.4 * wave(u, .2, 2), -1 * wave(u, .2), 2 * wave(u, .08))
  p.turn('jaw', -8 - 3 * wave(u, .1, 2))
  tail(p, 4 + 2 * wave(u, .15, 2), 12 * wave(u, .16))
  walk(p, u, strides, {reach, duty, lift: 2})
 },
 bark(p, u) {
  // Gathers itself, throws the chest forward for three deep barks and wags at the echo.
  const gather = hold(u, .03, .13, .17, .215), set = hold(u, .17, .22, .6, .7), proud = hold(u, .62, .72, .9, .98)
  const barks = [[.225, 1], [.36, .85], [.5, 1.15]], beat = (late, width) => barks.reduce((sum, [at, k]) => sum + k * strike(u, at + late, width), 0)
  const woof = beat(0, .052), jolt = beat(.022, .055)
  p.move('heart', 0, -1.3 * gather - .4 * set + .9 * woof, 2.4 * gather - .8 * set - 1.2 * woof)
  p.turn('heart', -3 * gather + 1.5 * set + 3 * woof + 1.5 * proud)
  p.turn('chest', 2 * set + 2 * woof)
  p.turn('neck', -14 * gather + 5 * set + 4 * woof + 6 * proud)
  p.turn('head', -8 * gather - 5 * set + 15 * woof + 5 * proud, 0, 7 * proud * wave(u, .1, 2))
  p.move('head', 0, 0, -.8 * woof)
  p.turn('jaw', -3 * set - 44 * woof - 14 * proud - 2.5 * proud * wave(u, 0, 13))
  ears(p, 6 * gather - 12 * woof, 9 * woof)
  p.move('buoy', 0, 1.5 * jolt)
  p.turn('buoy', -6 * jolt)
  p.move('cap', 0, .6 * jolt)
  p.turn('hips', 0, 4 * proud * wave(u, .03, 11))
  tail(p, -9 * gather - 7 * woof - 8 * proud, 24 * proud * wave(u, 0, 11))
  for (const {chain, bend, end} of strides) place(p, chain, {bend, y: end === 'front' ? .9 * woof : 0})
  blink(p, 3.2 * u, [.35], .5 * Math.min(1, woof) + .3 * proud)
 },
 hit(p, u) {
  const k = flinch(p, u, strides, {back: 1.8, drop: 1, nod: 10, turn: 10})
  p.turn('neck', 4 * k)
  ears(p, 8 * k, 10 * k)
  p.turn('jaw', -14 * k)
  p.turn('buoy', 5 * k)
  tail(p, 12 * k, 0)
 },
 death(p, u) {
  // Goes down like a tree on its right flank. The buoy slips in its loops and comes to rest on the edge of its ring.
  const {fall: drop, rest, shock, thud} = topple(p, u, strides, {height: 12, sag: 2.6, solid: /^(?!ear|tail|buoy)/})
  p.turn('neck', 5 * shock - 8 * rest)
  p.turn('jaw', -12 * shock - 14 * rest)
  p.move('buoy', 2.9 * drop + 1.2 * thud)
  p.turn('buoy', 0, 0, 4 * thud)
  p.turn('cap', 0, 0, 5 * rest)
  ears(p, 8 * shock)
  tail(p, -8 * shock + 6 * rest, -8 * rest)
 }
}

export default {
 id: 'buoy_newfie',
 story: 'A Newfoundland keeps a lifebuoy on its back in case a letter falls off the quay. It has jumped after eleven letters and one very surprised pigeon.',
 role: 'Creature', health: 30, collision: {width: 1.1, height: 1.9}, yaw: .7, pitch: .2,
 egg: ['#eae5e0', '#15111b'], build, coats, motion
}
