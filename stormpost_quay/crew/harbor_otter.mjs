import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, smooth, strike, hit, death} from '../curves.mjs'
import {quadruped, walk, stand, place, level, paced} from '../gait.mjs'
import {blink, blow, glance, flinch, topple} from './acts.mjs'
import {ramps, surface} from '../tones.mjs'
import {fur, eye, ramp, tone} from './coats.mjs'
import {limb} from './parts.mjs'

const ends = [['front', -4.4], ['rear', 11]]
const turn = (radius, angle) => [radius * Math.sin(angle * Math.PI / 180), radius * Math.cos(angle * Math.PI / 180)]
function build({bone, box, within}) {
 const beam = limb(box)
 bone('heart', 0, 10, 2.5, null)
 box('coat', 0, 9.6, 2.4, 8, 8, 7, {pitch: -5})
 bone('loin', 0, 10.4, 5)
 box('coat', 0, 10, 7, 7, 8, 6, {pitch: 6})
 bone('hips', 0, 10, 9, 'loin')
 box('coat', 0, 8.9, 11.4, 9, 8, 7, {pitch: 16})
 bone('chest', 0, 10, -.5)
 box('coat', 0, 8.7, -3.8, 9, 8, 8, {pitch: -10})
 // The mooring rope: two turns of a round coil on a saddle cloth.
 box('cloth', 0, 13.8, 2.5, 8, 1, 7)
 box('leather', 0, 9, 2.5, 9, 10, 2)
 box('gold', 4.4, 9.6, 2.5, 1, 3, 3)
 bone('coil', 0, 14.4, 2.5)
 for (const [radius, y, long] of [[4.6, 15.1, 5], [2.9, 16.6, 3]]) for (let i = 0; i < 8; i++) {
  const [x, z] = turn(radius, 45 * i)
  box('coil', x, y + i % 2 * .2, 2.5 + z, long, 2, 2, {yaw: 45 * i})
 }
 bone('strap_0', 4.8, 15.4, 3.4, 'coil')
 beam('line', [4.4, 16.4, 3.2], [5.6, 10, 3.6], 2, 2)
 bone('strap_1', 5.6, 10.2, 3.6, 'strap_0')
 beam('line', [5.6, 10.6, 3.6], [5.8, 6.6, 3.8], 2, 2)
 bone('strap_2', 5.8, 6.8, 3.8, 'strap_1')
 box('gold', 5.8, 6.4, 3.8, 2, 1, 2)
 box('gold', 5.8, 4.4, 4.2, 1, 3, 1)
 box('gold', 5.8, 2.6, 3, 1, 1, 3)
 box('gold', 5.8, 3.8, 1.8, 1, 2, 1)
 bone('neck', 0, 10, -6.4, 'chest')
 beam('coat', [0, 9.2, -5.6], [0, 12.4, -11.6], 7, 6)
 within([0, 10.6, -8.4], {pitch: 28}, () => {
  box('scarf', 0, 0, 0, 8, 7, 3)
  box('scarf', 0, 2.8, 3, 7, 1, 4)
  box('gold', 0, -2.4, -1.6, 2, 2, 1)
 })
 bone('scarf_tip', 0, 7.6, -9.2, 'neck')
 for (const s of sides) box('scarf', s * 1.4, 6, -9.4, 2, 4, 1, {roll: s * 16, pitch: 8})
 bone('head', 0, 12.2, -11.4, 'neck')
 box('coat', 0, 13, -14.4, 9, 6, 7)
 box('coat', 0, 12.6, -18.2, 4, 2, 3)
 for (const s of sides) box('coat:pad', s * 1.8, 11.2, -18.4, 3, 3, 4, {yaw: s * 14})
 box('ink', 0, 12.9, -19.9, 3, 2, 1)
 for (const s of sides) for (const e of [-1, 0, 1]) box('whisker', s * 5, 11.2 + e * .7, -19 + .4 * e, 4, 0, 1, {roll: -s * e * 13, yaw: s * 14})
 bone('jaw', 0, 10.2, -16.6, 'head')
 box('jaw', 0, 9.6, -18, 4, 1, 4)
 bone('eyes', 0, 13.9, -17.9, 'head')
 for (const s of sides) box('eye', s * 3, 13.9, -17.7, 2, 3, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.4, 14.4, -12.6, 'head')
  box('ear', s * 5, 15, -12.6, 2, 2, 1)
 }
 bone('cap', 0, 15.8, -14, 'head')
 within([0, 15.8, -13.8], {roll: 6, pitch: 4}, () => {
  box('band', 0, .6, 0, 8, 2, 7)
  box('navy', 0, 2.2, .2, 9, 2, 8)
  box('gold', 0, .8, -3.6, 2, 2, 1)
  box('red', 0, 3.6, .2, 2, 2, 2)
 })
 bone('strap_cap', 1.4, 16, -10.2, 'cap')
 box('band', 1.4, 14.4, -9.8, 2, 4, 0, {pitch: 12, roll: 8})
 for (const s of sides) for (const [name, z] of ends) {
  const x = s * 3.4, rear = name === 'rear', limbName = '_' + name + '_' + side(s)
  const hip = [x, rear ? 7.4 : 6.8, z], knee = rear ? [x, 4.4, z - 1.8] : [x, 4.2, z + 1.6], ankle = [x, 1.6, z + (rear ? .6 : -.2)]
  bone('leg' + limbName, ...hip, rear ? 'hips' : 'chest')
  beam('coat:leg', [x, 8.6, z + (rear ? .6 : -.4)], knee, rear ? 4 : 3, rear ? 5 : 4)
  bone('shin' + limbName, ...knee, 'leg' + limbName)
  beam('coat:leg', [x, knee[1] + .6, knee[2]], ankle, 3, 3)
  bone('foot' + limbName, ...ankle, 'shin' + limbName)
  box('coat:leg', x, 1.4, ankle[2], 3, 2, 3)
  box('web', x, .5, ankle[2] - 1.6, 5, 1, rear ? 6 : 5)
 }
 bone('tail_0', 0, 9, 14, 'hips')
 within([0, 9, 14], {pitch: 24}, () => box('coat', 0, 0, 2.4, 6, 6, 6))
 bone('tail_1', 0, 7, 18.4, 'tail_0')
 within([0, 7, 18.4], {pitch: 14}, () => box('coat', 0, 0, 2.6, 4, 4, 6))
 bone('tail_2', 0, 5.7, 23.4, 'tail_1')
 within([0, 5.7, 23.4], {pitch: 2}, () => box('coat', 0, 0, 2.4, 3, 3, 6))
 bone('tail_3', 0, 5.6, 28.2, 'tail_2')
 within([0, 5.6, 28.2], {pitch: -10}, () => box('coat', 0, 0, 1.8, 2, 2, 5))
}

const choc = ramp('2b1712 40241a 583325 70442f 8a583c a5714e'), silver = ramps.fur
const pelt = fur((x, y, z, {side}, [part]) => {
 if (part === 'pad') return [silver, 4]
 if (part === 'leg') return [choc, y < 3 ? 1.6 : y > 7 ? 3 : 2.4]
 const edge = z < -10.8 ? 12.2 : z < -4 ? 6 - (z + 4) * .8 : z < 14 ? 6 : 0
 if (y < edge && (Math.abs(x) < 3.6 || z < -8 || z < 8 && y < edge - .6)) return [silver, y > edge - 1.4 ? 2.4 : 3.6]
 if (y < edge + 1.4) return [choc, 4]
 return [choc, y > 12.4 || z > 14 && y > 6 ? 3.4 : 2.6]
}, {seed: 4, long: 9, jag: 1, grain: .5})
// Laid rope: dark grooves slant between the strands.
const strands = (along, down, side) => ramps.hemp[side === 5 ? 1 : (along + down) % 4 ? side === 4 ? 5 - down % 2 : 4 : 2]
const coats = {
 coat: pelt,
 eye: eye('8a583c'),
 coil: ({side, x, y, H}) => side < 4 && y === H - 1 ? ramps.hemp[1] : strands(x, y, side),
 line: ({side, x, y}) => strands(y, x, side),
 jaw: face => face.side === 4 ? ramps.pink[2 + (face.x + face.y) % 2] : surface(silver, face),
 ear: face => face.side === 1 ? face.y ? ramps.pink[1] : choc[4] : surface(choc, face, -1),
 whisker: ({x}) => silver[x % 4 ? 5 : 4],
 // Pale toes with a dark web between them.
 web: ({side, x, y, W, H}) => side === 5 ? choc[x % 2] : side % 2 === 0 && side < 4 ? choc[x % 2 + 1] : x % 2 ? choc[1] : choc[side === 4 && y > H - 3 ? 3 : 4],
 cloth: face => face.side < 4 ? ramps.cream[4 - face.x % 3 % 2] : Math.min(face.x, face.y, face.W - 1 - face.x, face.H - 1 - face.y) ? surface(ramps.navy, face) : ramps.cream[4],
 scarf: face => face.side < 4 && face.y === face.H - 1 ? ramps.cream[4] : surface(ramps.navy, face),
 band: face => face.side < 4 && face.y === face.H - 1 ? ramps.cream[4] : surface(ramps.navy, face, -1)
}

const legs = quadruped({knee: -1, hock: 1})
const gallop = legs.map(leg => ({...leg, at: (leg.end === 'rear' ? .47 : 0) + (leg.s > 0 ? .07 : 0)}))
const gait = {reach: 8, duty: .42}
const tail = (p, pitch, yaw) => {
 for (const [i, share] of [.7, .8, .7, .6].entries()) p.turn('tail_' + i, pitch * share, yaw * share)
}
// An arm folded on the chest of a body that stands upright. `salute` 1 lifts the paw to the brow instead.
const arm = (p, s, k, salute = 0) => {
 const to = (a, b) => (a + (b - a) * salute) * k, end = '_front_' + side(s)
 p.move('leg' + end, s * to(1.5, 1.9), to(0, .4), to(-1.4, -3))
 p.turn('leg' + end, to(-37, 48), 0, s * to(14, 16))
 p.turn('shin' + end, to(70, 42), 0, s * to(-23, 18))
 p.turn('foot' + end, to(-91, -78), 0, s * to(-18, 21))
}
const motion = {
 step: .05,
 trail: {
  tail_1: {hz: 2, fade: .3, limit: 30, death: {hang: true, limit: 44}}, tail_2: {hz: 2.4, fade: .26, limit: 30, death: {hang: true, limit: 50}},
  tail_3: {hz: 2.8, fade: .22, limit: 34, death: {hang: true, limit: 60}},
  scarf_tip: {hz: 3.4, fade: .25, limit: [30, 14, 24], lookout: {hang: true, limit: [80, 14, 20]}},
  strap_0: {hz: 2.6, fade: .3, limit: [8, 8, 3], lookout: {hang: true, limit: [70, 70, 4]}},
  strap_1: {hz: 2.6, fade: .22, limit: [40, 40, 8]}, strap_2: {hz: 3.2, fade: .2, limit: [44, 44, 12]},
  strap_cap: {hz: 4, fade: .24, limit: [12, 40, 30]}
 },
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'lope', length: .65, loop: true, travel: true, ...paced(.65, gait)},
  {key: 'lookout', length: 3.8, gesture: true}, hit(), death(1.8)
 ],
 idle(p, u) {
  // Sways like a boat, sniffs the wind and looks along the quay.
  const left = glance(u, .1, .15, .3, .4), right = glance(u, .56, .62, .78, .88), sniff = hold(u, .4, .44, .5, .55)
  p.move('heart', .4 * wave(u, .1), .16 * wave(u, 0, 2) - .16)
  p.turn('chest', .8 * wave(u, .05, 2), 2 * right - 2 * left)
  p.turn('loin', -.8 * wave(u, .05, 2), 1.4 * wave(u, .1))
  p.turn('neck', 1.4 * wave(u, .1, 2) + 6 * sniff, 9 * right - 8 * left)
  p.turn('head', 5 * sniff + 1.6 * sniff * Math.sin(50 * u), 17 * right - 15 * left, 7 * right - 3 * left)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, 16 * s * strike(u, s > 0 ? .47 : .93, .03))
  p.turn('jaw', -5 * right * Math.max(0, wave(u, 0, 8)))
  tail(p, 1.6 * wave(u, .2, 2), 8 * wave(u, -.06))
  stand(p, legs)
  blink(p, 4 * u, [.42, 1.7, 2.3, 3.56])
 },
 lope(p, u) {
  // The spine folds while the hind feet land under the chest and stretches as they push off.
  const fold = -wave(u, .7), sprung = Math.max(0, fold), pitch = 6 * wave(u, .52)
  p.move('heart', 0, 1.5 * sprung + .8 * Math.max(0, -fold) - .5, -.6 * fold)
  p.turn('heart', pitch)
  p.turn('chest', -11 * fold + 2)
  p.turn('loin', 9 * fold - 1)
  p.turn('hips', 9 * fold - 1)
  p.turn('neck', 5 * fold - .5 * pitch)
  level(p, 'head', -2 + 3 * wave(u, .1), 0, 1.5 * wave(u, .3))
  for (const s of sides) p.turn('ear_' + side(s), -14)
  p.turn('coil', -3 * fold)
  p.move('coil', 0, .3 * Math.max(0, wave(u, .5)))
  level(p, 'tail_0', -8 - 8 * fold)
  walk(p, u, gallop, {...gait, lift: 1.8, peel: 24, curl: 18})
 },
 lookout(p, u) {
  // Crouches, springs upright on the hind legs and tail, shades its eyes, then drops back onto all fours.
  const crouch = hold(u, 0, .06, .08, .14), up = smooth((u - .08) / .12) * (1 - smooth((u - .84) / .1)), land = strike(u, .95, .05)
  const over = strike(u, .21, .05), shade = hold(u, .3, .37, .7, .77), fold = smooth((u - .1) / .12) * (1 - smooth((u - .8) / .1))
  const look = 18 * hold(u, .37, .42, .5, .55) - 30 * hold(u, .53, .58, .68, .73)
  p.move('heart', 0, 6 * up - 1.6 * crouch - 1.4 * land, 5.4 * up + 1.2 * crouch)
  p.turn('heart', 66 * up + 5 * over - 3 * crouch - 3 * land, 0)
  p.turn('loin', -5 * up)
  p.turn('hips', -7 * up)
  p.turn('chest', 6 * up - 3 * over, 0, -.2 * look * up)
  p.turn('neck', -26 * up)
  level(p, 'head', 4 * over - 6 * land - 5 * crouch - 3 * shade, look, .12 * look + 3 * shade)
  for (const s of sides) p.turn('ear_' + side(s), 0, 0, 12 * s * strike(u, .5 + .03 * s, .03))
  level(p, 'tail_0', -2 * up, 5 * up * wave(u, 0, 2))
  for (const leg of legs) if (leg.end === 'rear') place(p, leg.chain, {bend: leg.bend, x: leg.s * 1.2 * up})
  for (const leg of legs) if (leg.end === 'front') {
   place(p, leg.chain, {bend: leg.bend})
   if (fold) {
    const planted = leg.chain.map(name => p.pose[name])
    for (const name of leg.chain) delete p.pose[name]
    arm(p, leg.s, 1, leg.s < 0 ? shade : 0)
    for (const [i, name] of leg.chain.entries()) for (const channel of ['rotation', 'position'])
     p.pose[name][channel] = [0, 1, 2].map(c => (planted[i][channel]?.[c] ?? 0) * (1 - fold) + (p.pose[name][channel]?.[c] ?? 0) * fold)
   }
  }
  blink(p, 3.8 * u, [.34, 1.95, 3.1])
 },
 hit(p, u) {
  p.turn('loin', 6 * blow(u))
  const k = flinch(p, u, legs, {pitch: 4, nod: 12})
  for (const s of sides) p.turn('ear_' + side(s), -20 * k)
  p.turn('jaw', -16 * k)
  tail(p, -9 * k, 0)
 },
 death(p, u) {
  const curl = smooth((u - .42) / .22)
  p.turn('loin', 8 * curl)
  p.turn('chest', -6 * curl)
  const {fall, rest, shock} = topple(p, u, legs, {height: 8})
  p.turn('jaw', -12 * rest)
  for (const s of sides) p.turn('ear_' + side(s), -20 * shock)
  tail(p, 0, 6 * fall)
 }
}

export default {
 id: 'harbor_otter',
 story: 'An otter ties every airship to the quay with a knot from its grandmother. Nobody else can untie it, including the otter.',
 role: 'Creature', health: 14, collision: {width: .8, height: .9}, yaw: .66, pitch: .26,
 egg: ['#6d4428', '#1f475e'], build, coats, motion
}
