import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, strike, ring, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, paced} from '../gait.mjs'
import {blink, glance, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {fur, eye, paw} from './coats.mjs'
import {limb} from './parts.mjs'

const ends = [['front', -5.5], ['rear', 7]]
function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 11, 1, null)
 box('coat', 0, 11.5, 1.5, 6, 6, 7)
 bone('hips', 0, 11, 4)
 box('coat', 0, 11.2, 7, 7, 7, 7)
 bone('chest', 0, 11, -1)
 box('coat', 0, 11, -4, 7, 8, 8)
 within([0, 10.4, -8.2], {pitch: -10}, () => box('coat', 0, 0, 0, 5, 6, 3))
 // Harness: a navy girth, a leather saddle and a red riveted socket for each mast.
 box('navy', 0, 11, -2.5, 8, 9, 3)
 box('leather', 0, 15.5, -1.5, 5, 1, 6)
 box('gold', 0, 15.6, -2.5, 3, 2, 3)
 for (const s of sides) box('guard', s * 4.2, 13.5, -1.5, 2, 5, 5)
 for (const s of sides) {
  bone('flag_' + side(s), s * 4.6, 15, -1.5, 'chest')
  within([s * 4.6, 15, -1.5], {roll: -14 * s}, () => {
   box('gold', 0, .5, 0, 2, 2, 2)
   box('ink', 0, 7.5, 0, 1, 13, 1)
   box('gold', 0, 14.5, 0, 2, 1, 2)
  })
  const at = [s * 4.6 + s * Math.sin(14 * Math.PI / 180) * 10.6, 15 + Math.cos(14 * Math.PI / 180) * 10.6, -1.5]
  bone('cloth_' + side(s), ...at, 'flag_' + side(s))
  within(at, {roll: -14 * s}, () => box('signal:' + s, s * 3.5, 0, 0, 6, 6, 0))
 }
 bone('neck', 0, 13, -6, 'chest')
 beam('coat', [0, 12, -5.5], [0, 18, -8.5], 5, 5)
 bone('head', 0, 17.5, -8.5, 'neck')
 box('coat', 0, 19.5, -11, 8, 6, 6)
 for (const s of sides) within([s * 4, 18, -10.6], {yaw: s * 24, roll: s * 12}, () => box('coat:cheek', 0, 0, 0, 2, 4, 4))
 box('coat:muzzle', 0, 18.4, -16, 4, 3, 5)
 box('ink', 0, 19.6, -18.4, 2, 1, 1)
 bone('jaw', 0, 17, -13.5, 'head')
 box('jaw', 0, 16.4, -15.5, 3, 1, 4)
 bone('eyes', 0, 20, -14, 'head')
 for (const s of sides) box('eye', s * 2.6, 20, -13.8, 2, 3, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.6, 22, -10.4, 'head')
  within([s * 2.7, 22, -10.4], {roll: -9 * s, yaw: s * 8}, () => {
   box('ear', 0, 1.6, 0, 3, 4, 2)
   box('ear', 0, 4.4, .2, 2, 2, 1)
  })
 }
 for (const s of sides) for (const [name, z] of ends) {
  const x = s * 2.5, rear = name === 'rear', limbName = '_' + name + '_' + side(s)
  const hip = [x, rear ? 11 : 9.5, z], knee = rear ? [x, 5.6, z + 2.6] : [x, 5.4, z - .5], ankle = rear ? [x, 1.5, z + .8] : [x, 1.5, z]
  bone('leg' + limbName, ...hip, rear ? 'hips' : 'chest')
  if (rear) beam('coat', [x, 11.6, z + .2], [x, 5.4, z + 2], 3, 5)
  else beam('coat', [x, 10.5, z], knee, 3, 4)
  bone('shin' + limbName, ...knee, 'leg' + limbName)
  beam('coat', [knee[0], knee[1] + .6, knee[2]], ankle, 2, 2)
  bone('foot' + limbName, ...ankle, 'shin' + limbName)
  box('sock', x, 1, ankle[2] - .8, 3, 2, 4)
 }
 bone('tail_0', 0, 13.4, 10, 'hips')
 within([0, 13.4, 10], {pitch: 24}, () => box('coat', 0, 0, 2, 3, 3, 5))
 bone('tail_1', 0, 11.8, 13.6, 'tail_0')
 within([0, 11.8, 13.6], {pitch: 6}, () => box('coat', 0, 0, 3, 5, 5, 7))
 bone('tail_2', 0, 11.2, 19.4, 'tail_1')
 within([0, 11.2, 19.4], {pitch: -14}, () => {
  box('coat:tip', 0, 0, 2, 4, 4, 5)
  box('coat:tip', 0, 0, 5, 2, 2, 2)
 })
}

const socks = 5.4
const pelt = fur((x, y, z, {side}, [part]) => {
 if (part === 'tip') return ['cream', z > 21 ? 4 : 3]
 if (part === 'cheek') return ['cream', 4]
 if (part === 'muzzle') return y < 18.6 ? ['cream', 4] : ['orange', 3]
 if (y < socks && z < 11) return ['ink', 2.4]
 if (y > 16.4 && z < -7.6) return y < 18 && Math.abs(x) > 1 ? ['cream', 4] : ['orange', 3.2]
 if (z < -6.4 && y < 16) return Math.abs(x) < 3.2 ? ['cream', 4] : ['orange', 3]
 if (y < 9 && z > -8 && z < 11 && side === 5) return ['cream', 3.4]
 return ['orange', y > 14 ? 3.4 : y < 9.6 ? 2.4 : 3]
}, {seed: 2})
const coats = {
 coat: pelt,
 sock: paw('ink', 3, 3),
 eye: eye('b8721a'),
 jaw: face => face.side === 4 ? ramps.pink[2 + (face.x + face.y) % 2] : surface(ramps.cream, face),
 // Black behind, cream inside an orange rim in front.
 ear: face => {
  const {side, x, y, W, H} = face
  if (side === 1 && x > 0 && x < W - 1 && y > 0) return ramps.cream[y === H - 1 ? 3 : 4 - (y + x) % 2]
  return side === 1 ? ramps.orange[y ? 3 : 4] : surface(ramps.ink, face, H < 3 ? 0 : 1)
 },
 // The signal flag O of the semaphore: red above the diagonal at the mast, yellow below it.
 signal: (face, [s]) => {
  const {side, x, y, W, H} = face, along = (side === 1) === (s > 0) ? x : W - 1 - x
  if (side !== 1 && side !== 3) return ramps.red[2]
  if (x === 0 || y === 0 || x === W - 1 || y === H - 1) return along + y < W - 1 ? ramps.red[2] : ramps.gold[2]
  return along + y < W - 1 ? ramps.red[4 - (x + y) % 2] : ramps.gold[4 - (x * y) % 2]
 }
}

const trotting = quadruped({beat: 'trot'})
// Raises both flags from the shoulder: 0 straight up, 90 level with the ground.
const flags = (p, left, right) => {
 p.turn('flag_left', 0, 0, 14 - left)
 p.turn('flag_right', 0, 0, right - 14)
}
const tail = (p, pitch, yaw) => {
 p.turn('tail_0', pitch, yaw)
 p.turn('tail_1', pitch * .6, yaw * .8)
 p.turn('tail_2', pitch * .3, yaw * .6)
}
const reach = 8
const motion = {
 step: .05,
 trail: {
  ear_left: {hz: 5, fade: .3, limit: 24, death: {limit: 50}}, ear_right: {hz: 5, fade: .3, limit: 24, death: {limit: 50}},
  tail_1: {hz: 2, fade: .28, limit: 34, death: {hang: true, limit: 50}}, tail_2: {hz: 2.6, fade: .24, limit: 34, death: {hang: true, limit: 60}},
  cloth_left: {hz: 3, fade: .16, limit: [50, 50, 34]}, cloth_right: {hz: 3, fade: .16, limit: [50, 50, 34]},
  flag_left: {hz: 6, fade: .3, limit: 16, death: {limit: 90}}, flag_right: {hz: 6, fade: .3, limit: 16, death: {limit: 90}}
 },
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'trot', length: .6, loop: true, travel: true, ...paced(.6, {reach, duty: .5})},
  {key: 'signal', length: 3.6, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  const t = 4 * u, left = glance(u, .14, .2, .38, .46), right = glance(u, .54, .6, .76, .84)
  p.move('heart', .35 * wave(u, .1), .16 * wave(u, 0, 2) - .16)
  p.turn('chest', .8 * wave(u, .05, 2), 2 * left - 2 * right)
  p.turn('neck', 1.5 * wave(u, .1, 2) + 4 * left, 10 * left - 12 * right)
  p.turn('head', -3 * left + 2 * right, 16 * left - 18 * right, 5 * right)
  p.turn('ear_left', 0, -18 * strike(u, .5, .03) + 14 * right, 0)
  p.turn('ear_right', 0, 18 * strike(u, .88, .03) - 14 * left, 0)
  tail(p, 2 * wave(u, .2, 2), 9 * wave(u, .1))
  stand(p, trotting)
  blink(p, t, [.62, 2.1, 2.3, 3.5])
 },
 trot(p, u) {
  const bob = -Math.cos(4 * Math.PI * (u - .25))
  p.move('heart', 0, .5 * bob - .2)
  p.turn('heart', 0, 0, 1.4 * wave(u, .25))
  p.turn('chest', 1.6 * wave(u, .1, 2), 2.5 * wave(u, .25))
  p.turn('hips', -1.4 * wave(u, .1, 2), -2.5 * wave(u, .25))
  p.turn('neck', -8 - 2 * wave(u, .2, 2))
  p.turn('head', 6 + 2 * wave(u, .28, 2), -2.5 * wave(u, .25))
  for (const s of sides) p.turn('ear_' + side(s), -12)
  p.turn('tail_0', 12, 5 * wave(u, .35))
  flags(p, 30, 30)
  for (const s of sides) p.turn('flag_' + side(s), 26)
  walk(p, u, trotting, {reach, duty: .5, lift: 2.8})
 },
 signal(p, u) {
  // Sits down, snaps through three letters and ends with a yip.
  const sit = hold(u, .03, .13, .87, .97), yip = hold(u, .74, .78, .83, .87)
  const snap = list => list.reduce((sum, [at, angle], i) => sum + (angle - (list[i - 1]?.[1] ?? 14)) * (1 - Math.exp(-Math.max(0, u - at) * 60) * Math.cos(Math.max(0, u - at) * 95)), 14)
  flags(p, snap([[.12, 90], [.3, 8], [.48, 125], [.68, 45], [.88, 14]]), snap([[.14, 90], [.32, 90], [.5, 45], [.68, 45], [.88, 14]]))
  p.move('heart', 0, -2.4 * sit, .8 * sit)
  p.turn('heart', 15 * sit)
  p.turn('neck', -4 * sit + 10 * yip)
  p.turn('head', -9 * sit + 12 * yip, 9 * hold(u, .28, .31, .44, .48) - 9 * hold(u, .48, .51, .62, .66), 3 * sit * wave(u, 0, 2))
  p.turn('jaw', -26 * yip)
  for (const s of sides) p.turn('ear_' + side(s), 6 * sit - 16 * yip)
  tail(p, -10 * sit, 14 * sit * wave(u, 0, 4))
  for (const leg of trotting) place(p, leg.chain, {bend: leg.bend, z: leg.end === 'rear' ? -4.4 * sit : 0, x: leg.end === 'rear' ? leg.s * .8 * sit : 0})
  blink(p, 3.6 * u, [.5, 1.9], .5 * yip)
 },
 hit(p, u) {
  const k = flinch(p, u, trotting)
  for (const s of sides) p.turn('ear_' + side(s), -30 * k)
  tail(p, -14 * k, 0)
  p.turn('jaw', -14 * k)
  flags(p, 14 + 16 * k, 14 + 16 * k)
 },
 death(p, u) {
  const {fall, rest, shock} = topple(p, u, trotting)
  for (const s of sides) p.turn('ear_' + side(s), -26 * shock - 14 * rest)
  p.turn('jaw', -12 * rest)
  tail(p, 0, -10 * rest)
  flags(p, 14 + 10 * fall, 14 - 16 * fall)
  p.turn('flag_left', 62 * fall + 8 * ring(1.8 * u, .85, 3, 6))
  p.turn('flag_right', 84 * fall)
 }
}

export default {
 id: 'semaphore_fox',
 story: 'A fox signals the incoming airships with two flags on its harness. It also signals the cook when lunch is late.',
 role: 'Creature', health: 16, collision: {width: .8, height: 1.4}, yaw: .64, pitch: .22,
 egg: ['#e48a34', '#fcc01c'], build, coats, motion
}
