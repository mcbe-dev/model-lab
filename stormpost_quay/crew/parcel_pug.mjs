import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, strike, smooth, knots, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'
import {blink, glance, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {fur, eye, paw, ramp, tone, world} from './coats.mjs'
import {limb} from './parts.mjs'

const ends = [['front', -3.8], ['rear', 6.6]]
function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 9, 1, null)
 box('coat', 0, 9.6, 2, 7, 7, 6)
 bone('hips', 0, 9, 4)
 box('coat', 0, 9.6, 5.9, 8, 7, 6)
 bone('chest', 0, 9, -1)
 box('coat', 0, 9.9, -3, 9, 8, 8)
 within([0, 9.6, -7], {pitch: -10}, () => box('coat:bib', 0, 0, 0, 7, 7, 2))
 // Harness: a girth, a breast strap with a brass buckle and a padded tray for the parcel.
 box('navy', 0, 9.9, -1.4, 10, 9, 2)
 box('navy', 0, 10, -4.6, 10, 2, 8)
 box('buckle', 0, 10, -8.7, 3, 3, 1)
 for (const s of sides) box('buckle', s * 5.1, 10, -1.4, 1, 3, 3)
 box('tray', 0, 14, .4, 7, 1, 8)
 bone('parcel', 0, 14.4, .4, 'chest')
 box('paper', 0, 17, .4, 7, 5, 7)
 for (const s of sides) box('label:' + s, s * 3.4, 17.2, 1.7, 1, 3, 3, {pitch: 7 * s})
 box('red', 0, 20, .4, 2, 2, 2)
 for (const s of sides) {
  bone('bow_' + side(s), s * .8, 20.1, .4, 'parcel')
  within([s * .6, 20.1, .4], {roll: 24 * s}, () => box('bow', s * 1.9, .1, 0, 3, 2, 2))
  within([s * .6, 19.9, -.4], {yaw: s * 38}, () => box('bow', s * .4, -.1, -1.7, 1, 1, 3))
 }
 bone('neck', 0, 11, -5, 'chest')
 beam('coat', [0, 10.6, -4.6], [0, 15.4, -8.4], 7, 6)
 bone('head', 0, 14.4, -7.6, 'neck')
 box('coat', 0, 16, -9.6, 10, 9, 8)
 box('coat', 0, 15.2, -9.5, 12, 6, 5)
 for (const s of sides) box('fold', s * 2.5, 19.3, -13.75, 4, 1, 1, {roll: -15 * s})
 bone('snout', 0, 14.4, -13.4, 'head')
 box('coat:mask', 0, 14.7, -13.8, 4, 3, 2)
 for (const s of sides) box('coat:mask', s * 2.1, 13.1, -14.15, 3, 4, 2, {roll: 9 * s})
 box('fold', 0, 16.8, -13.8, 3, 1, 1)
 box('nose', 0, 15.7, -15, 3, 2, 1)
 bone('jaw', 0, 12, -11.6, 'head')
 box('jaw', 0, 11.1, -13, 5, 2, 5)
 bone('tongue', 0, 12, -14.6, 'jaw')
 box('tongue', 0, 11.2, -15.7, 2, 3, 1)
 bone('eyes', 0, 17.2, -13.5, 'head')
 for (const s of sides) box('eye', s * 3.2, 17.2, -13.45, 3, 3, 1)
 bone('cap', 0, 20.3, -9.6, 'head')
 within([0, 20.6, -9.6], {pitch: 5}, () => {
  box('navy', 0, 0, 0, 8, 1, 8)
  box('hat', 0, 1.4, .3, 7, 2, 7)
  box('peak', 0, -.1, -4.8, 6, 1, 3, {pitch: -12})
  box('gold', 0, 1.2, -3.6, 2, 2, 1)
 })
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.9, 19.4, -9.2, 'head')
  within([s * 5.2, 19.3, -9.4], {roll: 20 * s, yaw: -10 * s}, () => {
   box('ear', s * .4, -1.4, 0, 2, 3, 4)
   box('ear', s * .4, -3.4, -.6, 1, 2, 2)
  })
 }
 for (const s of sides) for (const [name, z] of ends) {
  const x = s * 2.9, rear = name === 'rear', limbName = '_' + name + '_' + side(s)
  const hip = [x, rear ? 9 : 8.6, z], knee = rear ? [x, 4.8, z + 1.5] : [x, 4.9, z - .8], ankle = [x, 1.5, rear ? z + .5 : z]
  bone('leg' + limbName, ...hip, rear ? 'hips' : 'chest')
  if (rear) beam('coat', [x, 10, z - .4], [x, 4.8, z + 1], 3, 5)
  else beam('coat', [x, 9.2, z + .2], knee, 3, 4)
  bone('shin' + limbName, ...knee, 'leg' + limbName)
  beam('coat', [knee[0], knee[1] + .4, knee[2]], ankle, 3, 3)
  bone('foot' + limbName, ...ankle, 'shin' + limbName)
  box('sock', x, 1, ankle[2] - .8, 3, 2, 4)
 }
 // The tail curls up, over and down again above the left hip.
 bone('tail_0', .6, 12.4, 8.2, 'hips')
 beam('coat:tail', [.6, 12.2, 7.9], [.8, 15, 9.8], 3, 3)
 bone('tail_1', .8, 14.8, 9.6, 'tail_0')
 beam('coat:tail', [.8, 14.4, 9.8], [1.2, 17.8, 8.6], 3, 3)
 bone('tail_2', 1.2, 17, 8.6, 'tail_1')
 beam('coat:tip', [1.2, 17, 9.2], [1.8, 16.8, 5.8], 2, 3)
 beam('coat:tip', [1.8, 17, 6.4], [2, 14.4, 6.2], 2, 2)
}

const black = ramp('130f18 1f1a24 2d2630 3e343d 52444a 6a5757'), fawn = ramp('5f3f2a 8a6340 b88f5e cfa976 e0bf8f f2dcb6')
const pelt = fur((x, y, z, {side}, [part]) => {
 const wide = Math.abs(x)
 if (part === 'mask') return [black, 2]
 if (part === 'tail' || part === 'tip') return [fawn, part === 'tip' ? 4.2 : z > 10 ? 2 : 3.2]
 if (z < -5.6 && y > 11.6) {
  if (side === 1 && z < -12) return y < 16 && wide < 4.4 || y > 19.2 && wide < 1 ? [black, 2.4] : [fawn, 3.8]
  return [fawn, y > 18.4 ? 2.6 : 3.4]
 }
 if (y > 11.8 && wide < 1.6 && side !== 1) return [black, 3.2]
 if (part === 'bib' || side === 5 || y < 7 && wide < 2.4) return [fawn, 4.4]
 return [fawn, y > 11 ? 2.6 : y < 5 ? 3.8 : 3.3]
}, {seed: 6, wide: 3, long: 6, jag: .8, grain: .8})
const gaze = eye('6b4426')
const coats = {
 coat: pelt,
 sock: paw(black, 3, 3),
 eye: world(face => gaze(face.y === 2 && (face.at[0] < 0) === (face.x === 0) ? {...face, y: 1} : face)),
 ear: face => tone(black, 2 + (face.side === 4 || face.y === 0 ? 1 : 0) - (face.side === 5 || face.y === face.H - 1 ? 1 : 0)),
 // A roll of skin: lit along the crest, dark in the crease below.
 fold: face => face.side === 5 ? black[1] : face.side === 4 ? tone(fawn, 5) : tone(fawn, 3 + (face.x + 1) % 2),
 nose: face => face.side === 1 && face.y === 1 && face.x !== 1 ? ramps.ink[0] : surface(ramps.ink, face, 1),
 // The underbite shows two teeth.
 jaw: face => face.side === 4 ? ramps.pink[1 + (face.x + face.y) % 2] : face.side === 1 && face.y === 0 && (face.x === 1 || face.x === face.W - 2) ? ramps.cream[5] : tone(black, face.side === 5 ? 1 + (face.x + face.y) % 2 : 3 - face.y),
 tongue: face => surface(ramps.pink, face, face.x ? 1 : 0),
 hat: face => surface(ramps.leather, face, -1),
 peak: face => surface(ramps.leather, face),
 buckle: face => face.x === 1 && face.y === 1 && face.W === 3 && face.H === 3 ? ramps.navy[1] : surface(ramps.gold, face),
 tray: face => face.side < 4 ? ramps.gold[3 - face.x % 2] : surface(ramps.navy, face),
 bow: face => surface(ramps.red, face, 1),
 // Wrapping paper with a red string crossing on every side and creases at the corners.
 paper: face => {
  const {side, x, y, W, H} = face, mid = (W - 1) / 2
  if (x === mid || side > 3 && y === mid) return ramps.red[side === 4 || y < 2 ? 4 : 3]
  if (side === 5) return ramps.cream[2]
  const fold = side < 4 && (x === y || W - 1 - x === y) && y < 3
  return tone('cream', (side === 4 || y === 0 ? 5 : y === H - 1 ? 3 : 4) - (fold ? 1.4 : 0) - (x === 0 || x === W - 1 ? .6 : 0) - ((x * 3 + y * 5) % 7 === 0 ? .8 : 0))
 },
 // The address in two lines and a red stamp.
 label: (face, [s]) => face.side !== (s > 0 ? 2 : 0) ? ramps.cream[5] : face.x === 2 && face.y === 0 ? ramps.red[3] : face.y !== 1 && face.x < 2 ? ramps.navy[2 + face.x] : ramps.cream[5]
}

const trotting = quadruped({beat: 'trot'}), reach = 5
const wag = (p, k) => {
 p.turn('tail_0', 0, 16 * k, 10 * k)
 p.turn('tail_1', 0, 9 * k, 6 * k)
}
const ears = (p, pitch, out = 0) => sides.forEach(s => p.turn('ear_' + side(s), pitch, 0, s * out))
const ear = {hz: 5, fade: .24, limit: [26, 20, 12]}, bow = {hz: 5, fade: .22, limit: 18}
const motion = {
 step: .05,
 trail: {
  ear_left: ear, ear_right: ear, bow_left: bow, bow_right: bow,
  tongue: {hz: 4.5, fade: .2, limit: [22, 10, 16]}, tail_2: {hz: 4, fade: .26, limit: 12}
 },
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'trot', length: .5, loop: true, travel: true, ...paced(.5, {reach, duty: .5})},
  {key: 'snort', length: 3.6, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  // Snuffles, tips its head at a sound and wiggles its curl.
  const tilt = glance(u, .3, .36, .56, .64), look = glance(u, .7, .75, .86, .95), snuffle = strike(u, .12, .02) + strike(u, .17, .02)
  p.move('heart', .3 * wave(u, .1), .14 * wave(u, 0, 3) - .15)
  p.turn('chest', 1 * wave(u, .04, 3))
  p.turn('neck', 1.2 * wave(u, .1, 3) + 3 * tilt, -6 * look)
  p.turn('head', 2 * tilt + 3 * snuffle, 5 * tilt - 13 * look, 15 * tilt - 3 * look)
  p.move('snout', 0, .35 * snuffle)
  p.turn('jaw', -3 - 2 * wave(u, .06, 3))
  p.turn('ear_left', 0, 0, 12 * strike(u, .68, .025) + 6 * tilt)
  p.turn('ear_right', 0, 0, -12 * strike(u, .27, .025) - 6 * tilt)
  p.turn('parcel', 0, 0, .8 * wave(u, .2))
  wag(p, .7 * hold(u, .38, .42, .56, .62) * wave(u, 0, 11))
  stand(p, trotting)
  blink(p, 3.6 * u, [.45, 1.9, 3.2])
 },
 trot(p, u) {
  // Short quick steps: the whole barrel bounces and the parcel lands a beat later.
  const bob = -Math.cos(4 * Math.PI * (u - .25))
  p.move('heart', 0, .7 * bob + .1)
  p.turn('heart', 1.6 * wave(u, .14, 2), 0, 2.6 * wave(u, .25))
  p.turn('chest', 0, 2.5 * wave(u, .25))
  p.turn('hips', 0, -4 * wave(u, .25), -1.5 * wave(u, .25))
  p.turn('neck', -3 - 1.6 * wave(u, .2, 2))
  p.turn('head', 3 - 2.6 * wave(u, .26, 2), -2 * wave(u, .25), -3 * wave(u, .3))
  p.turn('jaw', -9 - 4 * wave(u, .1, 2))
  ears(p, 0, 5 * wave(u, .3, 2))
  p.move('parcel', 0, .15 + .15 * Math.cos(4 * Math.PI * (u - .36)))
  p.turn('parcel', 0, 0, -2 * wave(u, .34))
  wag(p, .55 * wave(u, .3))
  walk(p, u, trotting, {reach, duty: .5, lift: 1.6, curl: 10})
 },
 snort(p, u) {
  // Three short sniffs fill the chest, the sneeze throws paws and parcel up, a shake and a happy pant follow.
  const fill = knots(u, [[.03, 0], [.09, .35], [.12, .3], [.18, .7], [.21, .62], [.29, 1], [.33, 1.1], [.355, 0]])
  const blast = hold(u, .335, .36, .39, .5), hop = strike(u, .385, .042), thrown = strike(u, .41, .055) + .3 * strike(u, .49, .03)
  const shake = hold(u, .52, .56, .64, .72), joy = hold(u, .7, .77, .91, .98), pant = joy * wave(u, 0, 18)
  p.move('heart', 0, .5 * fill + 1.7 * hop - .7 * blast, .8 * fill - 1.3 * blast)
  p.turn('heart', 3 * fill - 5 * blast + 2 * joy, 0, 4 * shake * wave(u, .02, 14))
  p.turn('chest', 3 * fill - 4 * blast)
  p.turn('neck', 9 * fill - 20 * blast + 4 * joy, 0, 6 * shake * wave(u, 0, 14))
  p.turn('head', 13 * fill - 20 * blast - 6 * shake + 7 * joy + 1.5 * pant, 0, 17 * shake * wave(u, 0, 14) - 7 * joy)
  p.move('head', 0, .6 * fill, -.3 * fill - 1.2 * blast)
  p.move('snout', 0, .7 * fill - .4 * blast, .4 * fill - .5 * blast)
  p.turn('snout', 6 * fill)
  p.turn('jaw', -6 * fill - 20 * blast * hold(u, .335, .35, .4, .44) - 15 * joy - 4 * pant)
  p.turn('tongue', 12 * joy + 5 * pant)
  ears(p, 14 * blast, 6 * fill + 16 * blast)
  p.move('parcel', 0, 1.7 * thrown)
  p.turn('parcel', -7 * thrown, 0, -5 * shake * wave(u, .02, 14))
  p.turn('cap', 7 * thrown)
  p.move('cap', 0, .8 * thrown)
  wag(p, 1.1 * joy * wave(u, 0, 15))
  for (const {chain, bend, end} of trotting) place(p, chain, {bend, y: (end === 'front' ? 2.2 : 1.1) * hop})
  blink(p, 0, [], Math.max(hold(u, .24, .31, .43, .5), .8 * shake, .35 * joy))
 },
 hit(p, u) {
  const k = flinch(p, u, trotting, {back: 1.2, drop: .9, nod: 12})
  ears(p, 10 * k, 14 * k)
  p.turn('jaw', -16 * k)
  p.turn('parcel', 6 * k, 0, 4 * k)
  wag(p, -k)
 },
 death(p, u) {
  const {fall, rest, shock, thud} = topple(p, u, trotting, {height: 7, sag: 1.4})
  ears(p, 10 * shock)
  p.turn('ear_left', 0, 0, -14 * rest)
  p.turn('ear_right', 0, 0, -145 * fall)
  p.turn('jaw', -14 * rest - 8 * shock)
  p.turn('tongue', 0, 0, 14 * rest)
  p.turn('parcel', 0, 0, 3 * thud + 5 * fall)
  p.turn('tail_1', 0, 0, -10 * smooth((u - .5) / .3))
 }
}

export default {
 id: 'parcel_pug',
 story: 'A pug delivers the small parcels within snorting distance of the quay. It snorts at every doorstep, so nobody can say it did not knock.',
 role: 'Creature', health: 14, collision: {width: .7, height: 1.1}, yaw: .66, pitch: .22,
 egg: ['#c0a075', '#15111b'], build, coats, motion
}
