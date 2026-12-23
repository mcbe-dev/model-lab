import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, hold, bump, hit, death} from '../moves.mjs'
import {limbs, gaits} from '../gait.mjs'
import {tone, noise, cluster, tufts} from '../paint.mjs'

const {sin, cos, min, max, PI} = Math
// The tail as a chain of segments: elevation, width, height and length.
const curl = [[48, 4, 5, 4], [80, 6, 6, 5], [110, 7, 7, 5], [140, 7, 7, 5], [168, 6, 6, 4], [196, 4, 5, 3]]

export function model(creature) {
 const {bone, box, beam} = creature('pack_husky', {
  story: 'A husky carries the tea, the stove and every spare sock. It counts the party at each stop and howls when someone is missing.',
  role: 'Creature', health: 30, collision: {width: 1.1, height: 1.9}, yaw: .74, pitch: .2, runs: true, paints
 })
 bone('heart', 0, 18, 4, 'root')
 box('husky:51', 0, 19, 4.5, 8, 9, 10)

 bone('chest', 0, 20, 2)
 box('husky:62', 0, 18, -4.5, 10, 12, 13)
 box('tuft:fur5', 0, 12, -5, 7, 3, 11)
 box('tuft:fur5', 0, 17, -11.5, 11, 10, 5, {pitch: 12})
 box('tuft:fur52', 0, 13, -11.5, 7, 5, 5, {pitch: -14})
 box('girth', 0, 17.5, -1, 11, 15, 3)
 box('blanket', 0, 24.5, .5, 13, 2, 11)
 box('girth', 0, 17, -13.5, 13, 3, 3)
 box('clasp', 0, 17, -15, 5, 5, 1)
 for (const s of sides) beam('girth', [s * 6, 17.5, -12.5], [s * 6, 22.5, -4], 1, 3)

 bone('neck', 0, 20, -7, 'chest')
 beam('husky:43', [0, 19, -6], [0, 30, -13], 9, 9)
 box('husky:34', 0, 22.5, -9.5, 14, 11, 6, {pitch: 45})
 box('husky:35', 0, 26.5, -12, 13, 11, 5, {pitch: 55})

 bone('head', 0, 29.5, -12.5, 'neck')
 box('huskymask', 0, 33, -15, 12, 10, 9)
 box('huskychops', 0, 28.6, -20, 8, 6, 3)
 box('huskymuzzle', 0, 29.2, -23, 6, 4, 6)
 box('huskynose', 0, 30.8, -26, 4, 2, 2)
 for (const s of sides) {
  box('huskycheek', s * 6, 30, -13.5, 3, 8, 7, {yaw: s * 20, roll: s * 10})
  box('tuft:fur5', s * 5.5, 27.5, -15, 3, 5, 5, {yaw: s * 24, roll: s * 16})
 }
 bone('jaw', 0, 27.2, -20, 'head')
 box('huskyjaw', 0, 26, -22.5, 5, 2, 6, {pitch: -9, pivot: [0, 27.2, -20]})
 bone('tongue', .4, 27, -22.5, 'jaw')
 box('huskytongue', .4, 26.5, -24, 3, 1, 5, {pitch: -12})
 bone('tongue_tip', .4, 26, -26.2, 'tongue')
 box('huskytongue', .4, 24.8, -26.8, 3, 1, 3, {pitch: -66})
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.4, 37, -12, 'head')
  box('huskyear', s * 3.3, 40, -13.2, 2, 7, 2, {pitch: 14, roll: -s * 23.7})
  box('huskyear', s * 5.9, 40.2, -11.5, 2, 8, 2, {pitch: -11.5, roll: s * 16})
  box('huskyear:in', s * 4.5, 39.2, -12.2, 3, 4, 1, {yaw: -s * 28})
 }
 for (const s of sides) {
  bone('lid_' + side(s), s * 3.5, 32.5, -18.5, 'head')
  box('huskylid', s * 3.5, 32.5, -18.5, 3, 3, 1)
 }

 for (const s of sides) {
  bone('bag_' + side(s), s * 6.5, 23, .5, 'chest')
  box('satchel', s * 8.7, 16.5, .5, 5, 9, 9)
  box('livery', s * 8.8, 21, .5, 6, 3, 10)
  box('girth', s * 11.8, 20.5, .5, 1, 4, 3)
  box('clasp', s * 11.8, 17, .5, 1, 4, 4)
 }
 bone('bedroll', 0, 25.5, .5, 'chest')
 box('roll:x', 0, 29, .5, 18, 7, 5)
 box('roll:x', 0, 29, .5, 18, 5, 7)
 box('roll:x', 0, 29, .5, 20, 5, 5)
 for (const s of sides) {
  box('girth', s * 5, 29, .5, 2, 8, 6)
  box('girth', s * 5, 29, .5, 2, 6, 8)
 }

 bone('hips', 0, 20, 5)
 box('husky:63', 0, 18.6, 9.5, 10, 10, 8, {pitch: 6})
 let y = 22, z = 12.5
 for (const [i, [pitch, w, h, d]] of curl.entries()) {
  const a = pitch * PI / 180
  bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'hips')
  box(i < 5 ? 'husky:3' + i : 'tuft:fur5', 0, y + sin(a) * d / 2, z + cos(a) * d / 2, w, h, d + 2, {pitch: -pitch})
  y += sin(a) * d
  z += cos(a) * d
 }

 for (const s of sides) {
  const x = s * 3.7, at = '_' + side(s)
  bone('leg_front' + at, x, 16.5, -9.5, 'root')
  box('husky:52', s * 3.9, 13.2, -7.3, 4, 10, 6, {pitch: -34})
  bone('shin_front' + at, x, 9.8, -5, 'leg_front' + at)
  box('tuft:fur5', x, 6.4, -6, 3, 8, 3, {pitch: 15})
  bone('paw_front' + at, x, 3, -6.8, 'shin_front' + at)
  box('huskypaw', x, 1.5, -7.3, 5, 3, 5)
  box('huskypaw', x, 1, -10.3, 5, 2, 2)

  bone('leg_rear' + at, x, 16.5, 8.5, 'root')
  box('husky:63', s * 4.1, 15, 8.3, 4, 8, 8, {pitch: 14})
  box('husky:32', s * 3.9, 11.6, 6.4, 4, 7, 5, {pitch: 28})
  bone('shin_rear' + at, x, 10.3, 5.6, 'leg_rear' + at)
  box('tuft:fur5', x, 7.8, 8, 3, 8, 4, {pitch: -43})
  bone('paw_rear' + at, x, 5.2, 10.4, 'shin_rear' + at)
  box('tuft:fur5', x, 3.3, 10, 3, 5, 3)
  bone('toes_rear' + at, x, 1.5, 9.5, 'paw_rear' + at)
  box('huskypaw', x, 1.5, 8.5, 5, 3, 5)
  box('huskypaw', x, 1, 5.5, 5, 2, 2)
 }
}

const mask = `
223322223322
111211112111
1ggg1111ggg1
1kkkg11gkkk1
krsrk11krsrk
krrqk11krrqk
kqqpkggkqqpk
gkkkgggggkkg
gfggggggggfg
ffffffffffff
`.trim().split('\n')
const inks = {k: ['black', 1], f: ['fur', 5], g: ['fur', 6], p: ['glow', 1], q: ['glow', 2], r: ['glow', 3], s: ['glow', 4]}

const grey = tufts('pelt', 2, 4), white = tufts('fur', 5, 7)
// The dark saddle ends in pointed locks over a pale band, then the white underside begins.
const coat = (f, rows, seed) => {
 const {x, y, side} = f
 if (side === 4) return tufts('pelt', 2, seed + 7)(f)
 if (side === 5) return white({...f, side: 1})
 const pair = Math.floor((x + side) / 2), edge = rows + Math.floor(noise(pair, side, seed) * 3) - (x + side) % 2
 return y < edge ? grey(f) : y === edge ? tone('pelt', 4) : white(f)
}
const paints = {
 husky: (f, part) => coat(f, Number(part[0]), Number(part.slice(1))),
 huskymask(f) {
  const {x, y, side} = f
  if (side === 1) {
   const ink = mask[y][x]
   return inks[ink] ? tone(...inks[ink]) : tone('pelt', Number(ink))
  }
  return side === 3 ? grey(f) : coat(f, 6, 2)
 },
 huskycheek: f => coat(f, 2, 5),
 huskychops: f => white(f),
 huskymuzzle(f) {
  const {y, H, side} = f
  if (side < 4 && y === H - 1) return tone('pelt', 1)
  return white(f)
 },
 huskyjaw(f) {
  if (f.side === 4) return tone('blush', cluster(f) > .5 ? 1 : 0)
  return white(f)
 },
 huskytongue(f) {
  const {x, W, side} = f
  return tone('blush', side === 5 ? 1 : side === 4 && x === (W - 1) / 2 ? 1 : 2 + (cluster(f) > .7 ? 1 : 0))
 },
 huskynose: f => tone('black', f.side === 4 ? 3 : f.side === 1 && f.y === 0 && f.x === 0 ? 4 : 1),
 huskyear(f, part) {
  const {y, H, side} = f
  if (part && side === 1) return tone('blush', y < 2 ? 1 : 2 + (cluster(f) > .6 ? 1 : 0))
  return side < 4 && y < 2 ? tone('pelt', 0) : grey(f)
 },
 huskylid: f => tone(f.y === f.H - 1 ? 'black' : 'pelt', f.y === f.H - 1 ? 0 : 2 - f.y % 2),
 huskypaw(f) {
  const {x, y, H, side} = f
  if (side === 1 && x % 2 && y > 0) return tone('fur', 1 + (y === H - 1 ? 0 : 1))
  return white(f)
 }
}

const thorax = ['chest', [0, 20, 2]], pelvis = ['hips', [0, 20, 5]], body = ['heart', [0, 18, 4]]
const put = limbs([body], {
 front: {x: 3.7, hip: [16.5, -9.5], knee: [9.8, -5], ankle: [3, -6.8], bend: -1, chain: [body, thorax]},
 rear: {x: 3.7, hip: [16.5, 8.5], knee: [10.3, 5.6], ankle: [5.2, 10.4], bend: 1, chain: [body, pelvis]}
})
const swing = (u, delay = 0, cycles = 1) => cos(2 * PI * (cycles * u - delay))
// A paw rolls over its toes: they keep their place while the ankle rides the arc.
const ball = {front: [-3, -3], rear: [-3.7, -.9]}
const tread = (p, name, s, {x = 0, y = 0, z = 0, tilt = 0, toes = 0} = {}) => {
 const [down, out] = ball[name], a = tilt * PI / 180
 put(p, name, s, {
  x: s * x, y: y + down - down * cos(a) + out * sin(a), z: z + out - down * sin(a) - out * cos(a), tilt
 })
 if (name === 'rear') p.turn('toes_rear_' + side(s), toes - tilt)
}
const stand = p => {
 for (const s of sides) for (const name of ['front', 'rear']) tread(p, name, s)
}
// The floor carries the paw back, the heel peels off, and the swing leaves and lands at floor speed.
const stride = (u, {length, rise, duty, land, peel, tuck, at = 0, x = 0, snap = 1.3}) => {
 const t = (u % 1 + 1) % 1
 if (t < duty) {
  const v = t / duty
  return {x, y: 0, z: at + length * (v - .5), tilt: land * (1 - ramp(v, 0, .4)) - peel * ramp(v, .45, 1.15)}
 }
 const v = (t - duty) / (1 - duty), m = .55 * length * (1 - duty) / duty, off = peel * ramp(1, .45, 1.15)
 const air = sin(PI * v ** .85) ** snap
 return {
  x, y: rise * air, z: at + length * (.5 - ramp(v, 0, 1)) + m * v * (1 - v) * (1 - 2 * v),
  tilt: land * ramp(v, .45, 1) - off * (1 - ramp(v, .2, .9)) - tuck * sin(PI * min(1, v * 1.35)) ** 2, toes: -.4 * tuck * air
 }
}
export const motion = {
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'walk', length: .9, loop: true, rate: .9}, {key: 'run', length: .6, loop: true, rate: 4.5},
  {key: 'howl', length: 2.8, gesture: true}, hit(), death(2)
 ],
 // The base leads and every joint after it follows later.
 wag(p, u, cycles, amount) {
  for (let i = 0; i < 6; i++) {
   const a = amount * (i ? .34 : 1) * wave(u, i * .07, cycles)
   p.turn('tail_' + i, 0, .5 * a, -a)
  }
 },
 pant(p, u, cycles, amount = 1) {
  p.turn('jaw', -amount * 9 * breath(cycles * u))
  p.turn('tongue', amount * 5 * wave(u, .1, cycles))
  p.turn('tongue_tip', amount * 12 * wave(u, .22, cycles))
 },
 blink(p, k) {
  for (const s of sides) p.move('lid_' + side(s), 0, 0, -.75 * k)
 },
 ears(p, pitch, spread = 0) {
  for (const s of sides) p.turn('ear_' + side(s), pitch, 0, -s * spread)
 },
 idle(p, u) {
  const look = hold(u, .08, .2, .4, .54), perk = hold(u, .58, .66, .84, .97)
  p.move('heart', .5 * wave(u), -.35 + .3 * wave(u, 0, 2))
  p.turn('heart', 0, 0, -1.2 * wave(u))
  p.turn('chest', 1 * wave(u, .06, 2), 1.5 * look)
  p.turn('hips', 0, -1.6 * wave(u, .05, 4), 1.4 * wave(u, 0, 4))
  p.turn('neck', 1.6 * wave(u, .16, 2) + 4 * perk, -8 * look + 5 * perk)
  p.turn('head', -1.4 * wave(u, .22, 2) - 2 * perk, -10 * look + 8 * perk, 13 * look - 3 * perk)
  motion.pant(p, u, 8, 1 - .85 * perk)
  p.turn('jaw', 6 * perk)
  motion.wag(p, u, 4, 22)
  motion.ears(p, -4 * perk + 1.5 * wave(u, .2, 2), -5 * perk)
  p.turn('ear_left', 20 * bump(u, .3, .05), 0, 8 * bump(u, .3, .05))
  p.turn('ear_right', 22 * bump(u, .74, .05) + 12 * bump(u, .83, .05), 0, -8 * bump(u, .74, .05))
  motion.blink(p, min(1, 1.6 * bump(u, .56, .06)))
  for (const s of sides) p.turn('bag_' + side(s), 0, 0, s * (1.2 + 1.2 * wave(u, .15, 2)))
  stand(p)
 },
 walk(p, t) {
  const u = t + .18
  const nod = swing(u, .2, 2)
  p.move('heart', .5 * swing(u, .4), -.75 + .35 * swing(u, .05, 2))
  p.turn('heart', .8 * swing(u, .3, 2))
  p.turn('chest', 0, 2.6 * swing(u, .25), 2.6 * swing(u, .57))
  p.turn('hips', 0, 3 * swing(u), 3.4 * swing(u, .32))
  p.turn('neck', -5 + 3 * nod, -1.4 * swing(u, .25), -1.6 * swing(u, .57))
  p.turn('head', 4 - 2.4 * swing(u, .3, 2), -1.2 * swing(u, .3), -1.4 * swing(u, .6))
  motion.pant(p, u, 3, .7)
  motion.wag(p, u - .1, 1, 13)
  p.turn('tail_0', 4 * swing(u, .3, 2))
  motion.ears(p, 5 + 4 * swing(u, .5, 2))
  for (const s of sides) p.turn('bag_' + side(s), 2.5 * swing(u, .4, 2), 0, s * 3.4 + 3 * swing(u, .72) * (s > 0 ? 1 : 1))
  p.turn('bedroll', 1.4 * swing(u, .45, 2), 0, 1.6 * swing(u, .72))
  for (const s of sides) for (const name of ['front', 'rear']) tread(p, name, s, stride(u - gaits.walk[name + '_' + side(s)], name === 'front'
   ? {length: 7.6, rise: 2, duty: .6, land: 3, peel: 18, tuck: 8, at: -.9}
   : {length: 7.6, rise: 1.7, duty: .6, land: 7, peel: 22, tuck: 6, at: .5}))
 },
 run(p, t) {
  const u = t + .22
  const gather = swing(u, .92), rock = 3.2 * swing(u, .36), air = swing(u, .405, 2)
  p.move('heart', 0, -.9 + 1.5 * air, .7 * gather)
  p.turn('heart', rock)
  p.turn('chest', -4.5 * gather)
  p.turn('hips', 11 * gather)
  p.move('neck', 0, .9, -1.4)
  p.turn('neck', -19 + 3 * gather - .5 * rock)
  p.turn('head', 16 + 2.5 * swing(u, .98) - .5 * rock)
  p.turn('jaw', -7 - 4 * air)
  p.turn('tongue', 4 + 6 * swing(u, .5, 2), 20)
  p.turn('tongue_tip', -16 + 16 * swing(u, .62, 2), 14)
  motion.ears(p, 38 + 9 * swing(u, .55, 2), 6)
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, [40, 16, 14, 10, 8, 6][i] + (i ? 5 : 8) * swing(u, .62 + i * .07), 0, (i ? 2 : 4) * wave(u, i * .07))
  for (const s of sides) {
   p.move('bag_' + side(s), 0, .5 * swing(u, .62, 2))
   p.turn('bag_' + side(s), 5 * swing(u, .5), 0, s * (8 + 6 * swing(u, .62, 2)))
  }
  p.move('bedroll', 0, .4 + .4 * swing(u, .6, 2))
  p.turn('bedroll', 3 * swing(u, .5))
  const beat = {rear_left: 0, rear_right: .07, front_left: .47, front_right: .55}
  for (const s of sides) for (const name of ['front', 'rear']) tread(p, name, s, stride(u - beat[name + '_' + side(s)], name === 'front'
   ? {length: 11.4, rise: 2, duty: .28, land: 4, peel: 22, tuck: 10, at: -4.1, x: -.8, snap: 1.1}
   : {length: 13, rise: 2.5, duty: .28, land: 8, peel: 30, tuck: 10, at: .5, x: 1.2, snap: 1.2}))
 },
 howl(p, u) {
  const crouch = hold(u, .01, .1, .12, .24), k = hold(u, .1, .27, .7, .84), swell = hold(u, .36, .48, .6, .72)
  const note = hold(u, .24, .3, .68, .76), tremble = note * wave(u, 0, 14), glad = hold(u, .76, .84, .94, 1)
  p.move('heart', 0, -1 * crouch - 2.9 * k - .5 * glad, 1 * crouch + 1.5 * k)
  p.turn('heart', -3 * crouch + 12 * k + .8 * swell)
  p.turn('chest', 3 * k + .4 * tremble)
  p.turn('hips', -4 * k, -3 * glad * wave(u, .1, 7))
  p.turn('neck', -12 * crouch + 14 * k + 3 * swell - 4 * glad)
  p.turn('head', -8 * crouch + 32 * k + 5 * swell + 1.1 * tremble + 3 * glad, 0, 7 * glad)
  p.turn('jaw', 5 * crouch - 19 * note - 4 * swell - 1.2 * tremble - 6 * glad * breath(8 * u))
  p.move('tongue', 0, .3 * k, 1.9 * k)
  p.turn('tongue', 8 * k)
  p.turn('tongue_tip', 40 * k)
  motion.ears(p, -4 * crouch + 34 * k + 2 * tremble, 8 * k)
  motion.blink(p, max(note, min(1, 1.6 * bump(u, .88, .05))))
  p.turn('tail_0', 14 * k)
  p.turn('tail_1', 8 * k)
  motion.wag(p, u, 7, 26 * glad)
  for (const s of sides) p.turn('bag_' + side(s), -8 * hold(u, .16, .34, .72, .92), 0, s * 3 * hold(u, .1, .3, .8, .98))
  stand(p)
 },
 hit(p, u) {
  const k = ramp(u, 0, .25) * (1 - ramp(u, .3, .92)), late = ramp(u, .1, .42) * (1 - ramp(u, .5, 1))
  p.move('heart', .8 * k, -2 * k, 1.8 * k)
  p.turn('heart', 3 * k, 0, -4 * k)
  p.turn('chest', -3 * k, 5 * k)
  p.turn('hips', 7 * k)
  p.turn('neck', 8 * k - 5 * late, 8 * k)
  p.turn('head', 14 * k - 6 * late, 9 * k, -10 * k)
  p.turn('jaw', -17 * k)
  p.turn('tongue', 6 * k)
  motion.ears(p, 42 * k, 10 * k)
  motion.blink(p, min(1, 1.5 * k))
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, (i ? 7 : 26) * (i > 2 ? late : k), 0, 5 * late)
  for (const s of sides) p.turn('bag_' + side(s), -6 * late, 0, s * 11 * late)
  p.turn('bedroll', -5 * late)
  stand(p)
 },
 death(p, u) {
  const flinch = hold(u, 0, .08, .12, .3), front = ramp(u, .1, .36), rear = ramp(u, .18, .46), chin = ramp(u, .42, .68)
  const land = bump(u, .5, .05), thud = bump(u, .73, .04), limp = ramp(u, .5, .86), out = ramp(u, .74, .9)
  p.move('heart', 0, -5 * front - 4.7 * rear + .5 * land - .25 * out, flinch)
  p.turn('heart', 5 * flinch - 9 * front + 9 * rear)
  p.turn('chest', -2 * chin)
  p.move('neck', 0, 3 * chin, -2.6 * chin)
  p.turn('neck', 8 * flinch - 12 * front - 48 * chin + 2 * thud, 0, 4 * chin)
  p.turn('head', 14 * flinch + 8 * front + 48 * chin - 2 * thud, 14 * chin, 5 * chin)
  p.turn('jaw', -14 * flinch + 6 * chin)
  p.turn('tongue_tip', 40 * chin)
  motion.ears(p, 30 * flinch + 22 * limp, 14 * limp)
  motion.blink(p, max(hold(u, .02, .08, .16, .24), out))
  for (let i = 0; i < 6; i++) p.turn('tail_' + i, [92, 34, 8, 6, 18, 14][i] * ramp(u, .4 + i * .03, .82 + i * .03), 0, [8, 6, 5, 4, 3, 2][i] * limp)
  for (const s of sides) p.turn('bag_' + side(s), 0, 0, s * (9 * ramp(u, .3, .5) + 8 * bump(u, .56, .07)))
  p.move('bedroll', 0, .7 * bump(u, .54, .05))
  p.turn('bedroll', 0, 0, 3 * limp)
  for (const s of sides) {
   tread(p, 'front', s, {x: 2.4 * front, z: -2.6 * front, y: .8 * hold(u, .14, .22, .26, .36)})
   tread(p, 'rear', s, {x: 1.4 * rear, y: .5 * rear, z: -5.8 * rear, tilt: 72 * rear})
  }
  return ramp(u, .3, .5)
 }
}
