import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, toes, ramp, shade, hash} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look} from '../moves.mjs'

const {max, floor, cos, PI} = Math
const white = ramp('5f6f92 8395b5 a6b6ce c6d1e0 dde5ee eff3f8 fdfeff')
const butter = ramp('9a8558 bda878 d9c596 ebdcb2 f5ecd0 fbf7e8')
const soot = ramp('0e1017 161922 20242f 2e3341 434a5b 5d6577')
const rose = ramp('87465a b0637b d18a9b e8b0ba f5d1d5')

// Snow white with cool shadows and a butter belly that runs from the chin to the tail.
const fur = coat((x, y, z) => y < 6.4 && z < 9 ? [butter, 4.2] : y < 8.6 ? [white, 4.1, 1.2] : [white, 5.3, 1.2], {length: 6, share: .7})
const throat = coat((x, y) => [butter, y < 9 ? 3.8 : 4.4], {length: 5, share: .7})
const haunch = coat((x, y) => [white, y < 5.4 ? 4 : 4.8, 1.2], {rim: 1.2, length: 5, share: .7})
const leg = coat((x, y) => [white, y < 2.6 ? 3.6 : 4.4], {rim: 1, length: 4, share: .6})
const paw = toes(white, 5)
const brush = coat((x, y) => [white, 4.6, 1.2], {length: 4, share: .7})
const ink = coat(() => [soot, 1.9, 1.2], {length: 4, share: .8})
const skull = coat((x, y) => [white, y > 14.6 ? 5.3 : 4.4, 1.2], {length: 4, share: .6})
const mask = drawn(skull, {1: `
 .....
 .....
 g...g`}, {g: [white, 3.8]})
const muzzle = coat((x, y) => [white, y > 13 ? 5.4 : 4.4], {length: 4, share: .4, edge: false})
const snout = drawn(muzzle, {
 0: `
  ..
  .d`,
 1: `
  ...
  d.d`,
 2: `
  ..
  d.`
}, {d: [white, 2]})
const nose = drawn(() => soot[1], {4: `l`}, {l: [soot, 4]})
const cheek = coat((x, y) => [white, y > 13 ? 5.2 : 4], {length: 4, share: .6})
const ear = drawn(coat(() => [white, 5]), {1: `
 ..
 rr`}, {r: [rose, 2.8]})
// A round black bead: the cube stands on its edge, so the front face shines and the lower one is dark.
const bead = drawn(() => soot[0], {1: `g`}, {g: [soot, 2.4]})
// Orange felt over a dark hem with brass studs.
const cape = f => {
 const {side: s, x, y, W, H} = f, fold = hash(floor(x / 2), s, 4)
 const level = 3 + (fold > .66 ? 1 : fold < .3 ? -1 : 0)
 if (s < 4 && H > 2) {
  if (y === H - 1) return x % 3 === 1 ? shade('brass', 3) : shade('strap', 1 + x % 2)
  return shade('cloth', level + (y === 0 ? 1 : 0))
 }
 if (s === 4) return shade('cloth', x === 0 || x === W - 1 ? 5 : level + .6)
 return shade('cloth', level - (s === 5 ? 2 : 0))
}

// Iron plates of the lantern with a brass stud on every corner.
const plate = f => {
 const {side: s, x, y, W, H} = f, end = x === 0 || x === W - 1
 if (s < 4) return end ? shade('brass', 3 + (x ? 0 : 1)) : shade(soot, 2.4 - x % 2)
 return shade(soot, end || y === 0 || y === H - 1 ? 3.6 : 1.6 - (s === 5 ? 1 : 0))
}
// A wooden grip with brass ends, worn pale where the teeth hold it.
const grip = ({side: s, x, W}) => s % 2 === 0 && s < 4 || x === 0 || x === W - 1 ? shade('brass', s === 4 ? 4 : 3) : shade('wood', (x === 2 ? 4 : 3) - (s === 5 ? 1 : 0))

export function model(creature) {
 const {bone, box, beam} = creature('lamp_ermine', {
  story: 'An ermine carries a tiny aurora lantern in its teeth and squeezes through snow tunnels to check the path from below.',
  role: 'Creature', health: 10, collision: {width: .6, height: .8}, yaw: .8, pitch: .22,
  paints: {fur, throat, haunch, leg, paw, brush, ink, skull, mask, muzzle, snout, nose, cheek, ear, bead, cape, plate, grip}
 })
 bone('heart', 0, 7.6, 7.4, 'root')
 box('fur', 0, 7.5, 7.8, 6, 6, 6, {pitch: 20})
 box('fur', 0, 6.5, 10.6, 4, 4, 3, {pitch: 30})

 bone('loin', 0, 8.4, 4.6)
 box('fur', 0, 8.8, 2.6, 5, 6, 6, {pitch: 3})

 bone('ribs', 0, 8.4, -.2, 'loin')
 box('fur', 0, 8.9, -2, 5, 5, 6, {pitch: -8})

 bone('chest', 0, 7.8, -4.4, 'ribs')
 box('fur', 0, 7.6, -7, 5, 6, 6, {pitch: 4})
 box('throat', 0, 7.4, -10.4, 4, 4, 2, {pitch: 24})
 box('strap', 0, 7.7, -3.6, 6, 7, 1, {pitch: -4})
 box('cape', 0, 10.9, -7, 7, 1, 6, {pitch: 6})
 for (const s of sides) {
  box('cape', s * 3.6, 8.8, -7, 1, 5, 6, {pitch: 6, roll: s * 7})
  box('brass', s * 3.2, 8.4, -3.6, 1, 2, 2, {pitch: -4})
 }

 bone('neck', 0, 8.8, -8.8, 'chest')
 box('fur', 0, 11.2, -11, 4, 5, 8, {pitch: 52})
 box('scarf', 0, 10, -10.4, 6, 6, 2, {pitch: 50})
 box('brass', 0, 8, -12.6, 2, 2, 1, {pitch: 40})

 bone('head', 0, 13.4, -12.8, 'neck')
 box('skull', 0, 14.3, -13.6, 6, 4, 3, {pitch: -5})
 box('mask', 0, 14, -16, 5, 3, 3, {pitch: -8})
 box('muzzle', 0, 12.7, -17.8, 4, 2, 2)
 box('snout', 0, 12.9, -19.3, 3, 2, 2)
 box('muzzle', 0, 14.1, -18.2, 2, 1, 4, {pitch: -20})
 box('nose', 0, 13.4, -20.6, 1, 1, 1)
 for (const s of sides) box('cheek', s * 3.1, 13.3, -13.6, 1, 3, 4, {roll: s * 12, yaw: s * 12})
 bone('eyes', 0, 14.1, -17.5, 'head')
 for (const s of sides) box('bead', s * 1.9, 14.1, -17.75, 1, 1, 1, {pitch: 45})
 for (const s of sides) {
  const pivot = [s * 2.9, 14.2, -12.8]
  bone('ear_' + side(s), ...pivot, 'head')
  box('ear', s * 3.1, 15.6, -12.8, 2, 2, 1, {roll: -s * 34, yaw: -s * 14, pivot})
 }
 bone('jaw', 0, 12, -16, 'head')
 box('cheek', 0, 10.8, -17.6, 3, 1, 4, {pitch: -10})

 bone('lantern', 0, 11.3, -19.4, 'head')
 box('grip', 0, 11.3, -19.4, 5, 1, 1)
 for (const s of sides) box('iron', s * 1.7, 10, -19.4, 1, 3, 1)
 box('brass', 0, 9, -19.4, 3, 1, 3)
 box('plate', 0, 8.2, -19.4, 5, 1, 5)
 box('aurora', 0, 6.3, -19.4, 3, 3, 3)
 for (const s of sides) for (const e of sides) box('iron', s * 1.7, 6.3, -19.4 + e * 1.7, 1, 3, 1)
 box('plate', 0, 4.4, -19.4, 5, 1, 5)

 bone('tail_0', 0, 7, 11.4)
 box('brush', 0, 6.6, 13, 2, 2, 5, {pitch: 14})
 bone('tail_1', 0, 6, 15, 'tail_0')
 box('brush', 0, 5.9, 16.6, 2, 2, 4)
 bone('tail_2', 0, 5.9, 18.2, 'tail_1')
 box('ink', 0, 6.1, 19.6, 3, 3, 4, {pitch: -8})
 bone('tail_3', 0, 6.4, 21.4, 'tail_2')
 box('ink', 0, 6.8, 22.4, 2, 2, 4, {pitch: -18})

 for (const s of sides) {
  const x = s * 2.2
  bone('leg_front_' + side(s), x, 7.8, -7.2, 'chest')
  box('haunch', x + s * .1, 6, -6.5, 3, 5, 4)
  bone('shin_front_' + side(s), x, 4.6, -5.2, 'leg_front_' + side(s))
  beam('leg', [x, 4.8, -5.6], [x, 1.2, -7.6], 2, 2, 1)
  bone('paw_front_' + side(s), x, 1.1, -7.6, 'shin_front_' + side(s))
  box('paw', x, .5, -8.4, 3, 1, 3)

  bone('leg_rear_' + side(s), x, 7.8, 7.8, 'heart')
  box('haunch', x + s * .5, 6, 7.4, 3, 6, 5, {pitch: 14})
  bone('shin_rear_' + side(s), x, 4.8, 5.4, 'leg_rear_' + side(s))
  beam('leg', [x, 4.6, 6], [x, 3, 9.4], 2, 2, 1)
  bone('hock_rear_' + side(s), x, 3, 9.6, 'shin_rear_' + side(s))
  box('leg', x, 2.2, 9.2, 2, 3, 2)
  bone('paw_rear_' + side(s), x, 1, 8.8, 'hock_rear_' + side(s))
  box('paw', x, .5, 7.8, 3, 1, 4)
 }
}

// Bends the long back: a positive share rounds it upward, a negative one hollows it.
function arch(p, angle) {
 p.turn('heart', angle)
 p.turn('loin', -.7 * angle)
 p.turn('ribs', -.7 * angle)
 p.turn('chest', -.6 * angle)
 p.turn('neck', .6 * angle)
 p.turn('head', .4 * angle)
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'bound', length: .6, loop: true, travel: true, rate: 2.74},
  {key: 'periscope', length: 4.4, gesture: true}, hit(), death(2.4)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 7, damp: .4, limit: 18, slack: .1}, ear_right: {freq: 7, damp: .4, limit: 18, slack: .1},
  lantern: {freq: 2, damp: .42, hang: 1, limit: 30, thick: 2.5, slack: .6},
  tail_0: {freq: 3.4, damp: .85, limit: 14, thick: 1, slack: .3}, tail_1: {freq: 3.2, damp: .75, limit: 15, thick: 1, slack: .4},
  tail_2: {freq: 3, damp: .7, limit: 16, thick: 2, slack: .5}, tail_3: {freq: 3, damp: .7, limit: 16, thick: 1, slack: .5}
 },
 // Short bursts with pauses between them: a look left, a sniff, a look right, a flick of the tail.
 idle(p, u, t) {
  const left = look(u, .1, .18, .3, .39), right = look(u, .56, .64, .76, .86)
  const sniff = hold(u, .4, .43, .5, .54), flick = hold(u, .66, .69, .7, .76) - .7 * hold(u, .72, .75, .76, .84)
  p.move('heart', .3 * wave(u, .2), 0, -.4 * sniff)
  p.turn('heart', 0, 0, -1 * wave(u, .2))
  p.turn('loin', 1.4 * breath((2 * u) % 1))
  p.turn('ribs', -1.8 * breath((2 * u) % 1))
  p.turn('chest', 1 * breath((2 * u) % 1), 5 * left - 4 * right)
  p.turn('neck', 5 * left - 8 * sniff + 3 * right, 14 * left - 12 * right)
  p.turn('head', -3 * left + 12 * sniff + 2 * sniff * wave(u, 0, 12), 24 * left - 22 * right, 7 * left - 9 * right)
  p.turn('ear_right', 0, 0, -12 * bump(u, .2, .02) - 9 * bump(u, .26, .02))
  p.turn('ear_left', 0, 0, 12 * bump(u, .64, .02))
  p.turn('tail_0', -4 * flick, 8 * wave(u, .1))
  p.turn('tail_1', -8 * flick, 6 * wave(u, .2) + 10 * flick)
  p.turn('tail_2', -14 * flick, 16 * flick)
  p.turn('tail_3', -16 * flick, 18 * flick)
  blink(p, t, [.4, 2.25, 2.5])
 },
 // The hind feet land where the front feet stood: the back closes and opens like a spring.
 bound(p, u) {
  const close = cos(2 * PI * (u - .02)), air = cos(4 * PI * (u - .44))
  gait(p, u, {order: gaits.bound, stride: 10, rise: 2.4, duty: .38, tuck: 16, front: {stride: 8.4, duty: .32}, rear: {rise: 1.7}})
  p.move('heart', 0, .8 + 1.1 * air + .3 * close, -1.8 * close)
  arch(p, 9 + 27 * close)
  p.turn('heart', -5 * wave(u, .25))
  p.turn('head', -6 - 4 * air)
  p.turn('tail_0', -12 - 20 * close)
  p.turn('tail_1', 5 + 5 * wave(u, .1))
  for (const s of sides) p.turn('ear_' + side(s), 14)
 },
 // Rises vertebra by vertebra, scans the horizon with the lantern and drops back on its paws.
 periscope(p, u, t) {
  const crouch = hold(u, 0, .06, .08, .15), land = hold(u, .89, .925, .935, 1)
  const up = (from, to, back) => ease(u, from, to) * (1 - ease(u, back, back + .13))
  const hips = up(.08, .22, .8), waist = up(.12, .26, .785), chest = up(.15, .29, .775), neck = up(.17, .31, .79)
  const free = ease(u, .09, .16) * (1 - ease(u, .86, .92))
  const left = look(u, .33, .38, .46, .5), right = look(u, .48, .54, .62, .67), sky = hold(u, .66, .7, .76, .8)
  const low = crouch + land
  p.move('heart', 0, -1.6 * low - .5 * hips + .8 * sky, 1.2 * crouch - .4 * hips)
  p.turn('heart', -3 * low + 58 * hips + 4 * sky)
  p.turn('loin', 24 * waist)
  p.turn('ribs', 10 * waist)
  p.turn('chest', 2 * low - 12 * chest, 0, 5 * right - 5 * left)
  // The chest points at the sky here, so its roll swings the neck around the horizon.
  p.turn('neck', -8 * low - 47 * neck + 6 * sky, 0, 24 * right - 24 * left)
  p.turn('head', 9 * low - 30 * neck + 16 * sky, 24 * left - 24 * right, 14 * right - 14 * left)
  // The forelegs dangle in front of the chest with drooping paws and tuck up as they leave and meet the snow.
  for (const s of sides) {
   p.step('front_' + side(s), 0, 7 * free * (1 - free))
   p.loose('front_' + side(s), free, -58 + 5 * wave(u, s * .1, 3), 14, -78, -s * 3)
   p.turn('ear_' + side(s), 0, 0, -s * 8 * (left + right + sky))
  }
  p.turn('tail_0', -54 * hips)
  p.turn('tail_1', -4 * hips, 10 * (left - right))
  p.turn('tail_2', -4 * hips, 12 * (left - right))
  blink(p, t, [1.4, 2.12, 3.6])
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -.8 * k, 1.8 * k)
  arch(p, 14 * k)
  p.turn('neck', 6 * k, -6 * k)
  p.turn('head', 8 * k, -16 * k, 9 * k)
  for (const s of sides) p.turn('ear_' + side(s), 24 * k, 0, s * 14 * k)
  p.turn('tail_0', -20 * k)
  p.turn('tail_1', -12 * k)
  blink(p, 0, [], k)
 },
 // The lantern goes down first and topples forward. Chest, ribs, loin and rump
 // lie down after it one by one, and the chin comes to rest behind the grip.
 death(p, u) {
  const kneel = ease(u, .06, .3), chest = ease(u, .2, .46), rump = ease(u, .36, .66), head = ease(u, .32, .7), rest = ease(u, .56, .9)
  p.limp(ease(u, .3, .7))
  p.move('heart', 2.2 * rest, -.7 * chest - 2.4 * rump, .8 * rump)
  p.turn('heart', -11 * kneel * (1 - rump) - 7 * rump, 4 * rest, 5 * rest)
  p.turn('loin', -5 * kneel * (1 - rump) + 2 * rump, 4 * rest)
  p.turn('ribs', 5 * rump, 5 * rest)
  p.turn('chest', 6 * kneel * (1 - chest) + 3 * chest, 4 * rest, -4 * rest)
  p.turn('neck', -12 * kneel * (1 - head) - 47 * head, 4 * rest)
  p.turn('head', 10 * kneel * (1 - head) + 43 * head, 12 * rest, 5 * rest)
  p.turn('lantern', 88 * ease(u, .02, .32))
  for (const s of sides) {
   p.step('front_' + side(s), s * (1.8 * kneel + 1.4 * chest), 0, -2.6 * kneel - 1.4 * chest, 0, -s * 16 * chest)
   p.step('rear_' + side(s), 1.4 * rest + s * 2.2 * rump, 0, 5.4 * rump, 0, -s * 24 * rump)
   p.turn('ear_' + side(s), 14 * rest, 0, s * 14 * rest)
  }
  p.turn('tail_0', 0, 10 * rest)
  p.turn('tail_1', 0, 14 * rest)
  p.turn('tail_2', 0, 16 * rest)
  blink(p, 0, [], ease(u, .42, .64))
 }
}
