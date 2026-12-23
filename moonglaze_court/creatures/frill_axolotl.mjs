import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, hold, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {sin, cos, PI, floor, min} = Math
const rad = v => v * PI / 180
export const id = 'frill_axolotl'

// The whole tail fin from the root to the tip. Each tail bone takes seven columns of it.
const fin = `
_____uuuuuuuuuuu_____
uuuuutstsststsstuu___
stsstsstssstsststssu_
ssrssrstssrsstssstssu
rrsrrsrrsrrssrsstsstu
rrrrrrrrrrrrssrssstsu
rrsrrrsrrrsrsssstssu_
ssrsstssrsstsstssuu__
_____ustsststssuu____
_______uuuuuuu_______`.trim().split('\n')
const finPart = i => fin.slice(0, i ? 10 : 8).map(row => row.slice(i * 7, i * 7 + 7)).join('\n')

export const paints = ({drawing, cutouts, styles, ramps, clamp, flow, hash, shade}) => {
 for (const name of ['fin_0', 'fin_1', 'fin_2', 'crest', 'frill', 'frond']) cutouts.add('axolotl_' + name)
 const plane = art => drawing({faces: {sides: art}})
 return {
  // Porcelain skin under a cobalt glaze that was poured over the back and ran down in drops.
  axolotl_skin(f, depth = 2) {
   const {x, y, W, H, side} = f, [along, across] = flow(f)
   if (side === 5) return styles.coat(f)
   if (side === 4) {
    const n = hash(along >> 1, across >> 1, W + H), rim = min(across, W - 1 - across)
    if (hash(along, across, 5) > .93 && rim) return ramps.petal[4]
    return ramps.cobalt[clamp((rim ? 3 : 4) + (n > .72 ? 1 : n < .22 ? -1 : 0), 5)]
   }
   const a = side % 2 ? x : along, run = Number(depth) + floor(hash(a >> 1, side % 2, W) * 2.7)
   if (y < run) return ramps.cobalt[y === 0 ? 4 : y === run - 1 ? 2 : 3]
   if (y === run) return shade('marble', 0)
   return hash(a, y, W * 3) > .92 ? ramps.petal[3] : styles.coat(f, 'marble', 0)
  },
  axolotl_pale(f) {
   const [along, across] = flow(f), n = hash(along, across, f.W * 3 + f.side % 2)
   if (f.side === 1 || f.side === 5) return styles.coat(f, 'marble', 0)
   return n > .94 ? ramps.petal[3] : n > .9 ? ramps.cobalt[5] : styles.coat(f, 'marble', 0)
  },
  axolotl_face: drawing({base: 'axolotl_pale', faces: {
   front: `
   ............
   ............
   ....a..a....
   b.ts....st.b
   .bb......bb.`,
   bottom: 'kkkkkkkk\nkkkkkkkk\nkknnnnkk\nkknnnnkk\nkkkkkkkk\nkkkkkkkk'}, at: {front: [0, 0]}}),
  axolotl_jaw: drawing({base: 'coat', faces: {
   front: '...bbbb...\n..........',
   top: `
   kkkkkkkkkk
   kkkkkkkkkk
   kkqqqqqqkk
   kqrrrrrrqk
   kqrssssrqk
   kqrsttsrqk
   kqrsttsrqk
   .kqrssrqk.
   ..kkkkkk..`}}),
  // Small wet eyes: nearly black with one spark and a glow along the lower rim.
  axolotl_eye: drawing({base: 'maw', faces: {front: 'Lkk\nkkb\nbdI', sides: 'kkk\nLkb\nIcb', top: 'nkn\nknk\nkkk'}}),
  axolotl_fin_0: plane(finPart(0)), axolotl_fin_1: plane(finPart(1)), axolotl_fin_2: plane(finPart(2)),
  axolotl_crest: plane('____uuu\n_uuusts\nutstsst'),
  axolotl_frill: plane('vutuv\nwtttw\nutstu\n_tst_'),
  axolotl_frond: plane('___x___\n__wvw__\n_wvuvw_\n__vuv__\nwvuuuvw')
 }
}

const gills = [0, 1, 2], tail = gills.map(i => 'tail_' + i), eyes = sides.map(s => 'eye_' + side(s))
export function model(creature) {
 const {bone, box} = creature(id, {
  story: 'An axolotl that lives under the lily pads and breathes through six glass petals. They glow brighter whenever someone drops a coin in the pool.',
  role: 'Creature', health: 12, collision: {width: .9, height: .6}, yaw: .74, pitch: .32
 })
 bone('heart', 0, 4.8, 0, null)
 box('axolotl_skin', 0, 5, -.4, 9, 6, 8)
 bone('waist', 0, 4.8, 3)
 box('axolotl_skin', 0, 4.8, 6.4, 8, 5, 8)
 box('axolotl_crest', 0, 8.5, 5.9, 0, 3, 7)

 bone('head', 0, 5.2, -3.6)
 box('axolotl_face', 0, 6.5, -8.5, 12, 5, 10)
 box('axolotl_pale', 0, 5.9, -7.9, 14, 5, 7)
 box('axolotl_skin', 0, 9.3, -8.2, 9, 1, 7)
 bone('jaw', 0, 4, -5, 'head')
 box('axolotl_jaw', 0, 3.3, -8.6, 10, 2, 9)
 for (const s of sides) {
  bone('eye_' + side(s), s * 4.9, 7.2, -12.4, 'head')
  box('axolotl_eye', s * 4.9, 7.2, -12.4, 3, 3, 3)
 }
 // Three gill stalks a side lean out and back. Each bends once and ends in a point of light.
 for (const s of sides) for (const [i, [lean, away]] of [[28, 48], [55, 62], [79, 72]].entries()) {
  const turn = {pitch: lean, yaw: s * away}, name = side(s) + '_' + i
  const [L, A] = [rad(lean), s * rad(away)]
  // A point `up` the stalk and a little `aside` of its plane.
  const at = (up, aside = 0) => [s * 6.4 + up * sin(L) * sin(A) + aside * cos(A), 8.5 - i * 1.4 + up * cos(L), -5.8 + i * .5 + up * sin(L) * cos(A) - aside * sin(A)]
  const along = (paint, from, w, h, d, aside) => box(paint, ...at(from + h / 2, aside), w, h, d, turn)
  bone('gill_' + name, ...at(0), 'head')
  along('glaze', -.8, 2, 2, 2)
  along('coat:cobalt', .9, 1, 3, 1)
  along('axolotl_frill', .3, 0, 4, 5)
  bone('frill_' + name, ...at(4), 'gill_' + name)
  along('coat:cobalt', 3.6, 1, 3, 1)
  along('axolotl_frond', 4.65, 0, 5, 7, .26)
  along('pearl', 9, 1, 1, 1)
 }

 for (const [i, [z, w, h, d]] of [[9.6, 5, 5, 8], [16.6, 3, 4, 7], [23.4, 2, 3, 4]].entries()) {
  bone('tail_' + i, 0, 5, z, i ? 'tail_' + (i - 1) : 'waist')
  box(i < 2 ? 'axolotl_skin:1' : 'coat:cobalt', 0, 5.1 - i * .15, z + d / 2 - .4, w, h, d)
  box('axolotl_fin_' + i, i % 2 * .26, i ? 5.4 : 6.4, z + 3.4, 0, i ? 10 : 8, 7)
 }

 // Sprawling legs: the elbow points back and the knee forward, both well out from the body.
 for (const s of sides) for (const [name, z, bend] of [['front', -2, 1], ['rear', 7, -1]]) {
  const key = name + '_' + side(s)
  bone('leg_' + key, s * 3.6, 4.4, z, bend > 0 ? 'heart' : 'waist')
  box('axolotl_skin:0', s * 5, 4.1, z + bend * .9, 4, 2, 2, {yaw: -s * bend * 31})
  bone('shin_' + key, s * 6.6, 3.8, z + bend * 1.8, 'leg_' + key)
  box('coat', s * 7, 2.7, z + bend * .9, 2, 4, 2, {pitch: bend * 35})
  bone('foot_' + key, s * 7.4, 1.2, z, 'shin_' + key)
  box('coat:petal', s * 7.8, .5, z - .3, 3, 1, 3)
  for (const a of [-1, 0, 1]) box('coat:petal', s * 7.8 + a * 1.4, .8, z - 2.1 + (a ? .4 : 0), 1, 1, 2, {yaw: -a * 28})
 }
 // Bubbles wait inside the head until it smiles.
 for (const i of gills) {
  bone('bubble_' + i, 0, 6.5, -8, 'head')
  box('pearl', 0, 6.5, -8, [2, 1, 2][i], [2, 1, 2][i], [2, 1, 2][i])
 }
}

// Diagonal legs step together, as salamanders do.
const legs = sides.flatMap(s => ['front', 'rear'].map(name => ({
 s, front: name === 'front', bones: ['leg_', 'shin_', 'foot_'].map(b => b + name + '_' + side(s)),
 knee: name === 'front' ? -1 : 1, delay: s > 0 === (name === 'front') ? 0 : .5
})))
const reach = 3, duty = .6
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.2, loop: true, stride: strideLength(reach, duty)},
  {key: 'smile', length: 2.4, gesture: true}, hit(), death(2)
 ],
 stand(p, place = () => ({})) {
  for (const leg of legs) plant(p, leg.bones, {knee: leg.knee, ...place(leg)})
 },
 // `out` opens a stalk like a fan, `back` sweeps it towards the tail and `curl` bends its tip.
 gills(p, pose) {
  for (const s of sides) for (const i of gills) {
   const {out = 0, back = 0, curl = out} = pose(i, s)
   p.turn('gill_' + side(s) + '_' + i, 0, -s * back, -s * out)
   p.turn('frill_' + side(s) + '_' + i, 0, -s * back * .7, -s * curl)
  }
 },
 idle(p, u) {
  const glance = hold(u, .5, .6, .76, .9)
  p.move('heart', 0, .3 * breath(u))
  p.turn('heart', .8 * wave(u, .15), 1.5 * wave(u, .3))
  p.turn('waist', 0, -2.5 * wave(u, .4))
  p.turn('head', 1.5 * wave(u, .2) + 4 * glance, 10 * glance, 5 * glance)
  // The gills breathe one after another, from the lowest stalk up.
  motion.gills(p, (i, s) => {
   const t = u - (2 - i) * .13 - (s > 0 ? 0 : .06)
   return {out: 11 * breath(t) ** 2 - 3, back: -8 * breath(t - .05), curl: 13 * breath(t - .1) ** 2 - 4}
  })
  tail.forEach((name, i) => p.turn(name, 0, [4, 7, 10][i] * wave(u, .45 + i * .13)))
  blink(p, eyes, u, [.44], .04)
  motion.stand(p)
 },
 walk(p, u) {
  // The spine bends in an S: the shoulder of the reaching foot leads and the hips answer.
  const bend = wave(u, -.25)
  p.move('heart', .5 * wave(u, -.1), .25 * wave(u, .1, 2))
  p.turn('heart', 0, 9 * bend, 2 * wave(u))
  p.turn('waist', 0, -17 * bend, -2 * wave(u))
  p.turn('head', 1.5 * wave(u, .1, 2), -8 * wave(u, -.18))
  tail.forEach((name, i) => p.turn(name, 0, [11, 15, 18][i] * wave(u, .02 + i * .14)))
  motion.gills(p, (i, s) => ({out: 5 * wave(u, .1 + i * .08, 2), back: 9 + s * 6 * wave(u, .08 + i * .05), curl: 7 * wave(u, .2 + i * .08, 2)}))
  pace(p, u, legs, {duty, reach, raise: .8, roll: 6})
 },
 smile(p, u) {
  const look = stops(u, [[0, 0], [.12, -7], [.27, 19], [.35, 15], [.7, 15], [.88, 0]])
  const grin = stops(u, [[.12, 0], [.27, 27], [.35, 21], [.68, 21], [.8, 0]])
  const flare = stops(u, [[0, 0], [.12, -15], [.27, 24], [.36, 16], [.68, 16], [.84, -5], [.95, 0]])
  const wag = hold(u, .3, .4, .62, .74), up = hold(u, .12, .27, .7, .88), dip = hold(u, 0, .12, .14, .24)
  p.move('heart', 0, .9 * up - .5 * dip, .5 * dip)
  p.turn('heart', 5 * up - 2 * dip, 4 * wag * wave(u, 0, 5))
  p.turn('waist', -3 * up, -6 * wag * wave(u, .1, 5))
  p.turn('head', look, 0, 5 * wag * wave(u, -.08, 2.5))
  p.turn('jaw', -grin)
  tail.forEach((name, i) => p.turn(name, -3 * up, 11 * wag * wave(u, .22 + i * .13, 5)))
  motion.gills(p, i => ({out: flare + 5 * wag * wave(u, .1 + i * .12, 5), back: -flare * .7, curl: flare * .8 + 6 * wag * wave(u, .2 + i * .12, 5)}))
  // Bubbles leave the mouth, swell on the way up and pop. Out of sight they shrink to nothing.
  for (const i of gills) {
   const t = (u - .32 - i * .1) / .3, name = 'bubble_' + i, calm = u < .02 || u > .98
   if (t > 0 && t < 1) {
    p.move(name, [-2.5, 3, .5][i] * t + .8 * sin(8 * t + i), -2 + 11 * t * t + 2 * t, -7.5 - 2 * sin(PI * t))
    p.grow(name, .5 + .7 * t + .5 * ramp(t, .86, 1))
   } else {
    p.move(name)
    p.grow(name, calm ? 1 : .02)
   }
  }
  blink(p, eyes, u, [.13], .04)
  motion.stand(p)
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .7), late = accent(u, .4, .3, .6)
  p.move('heart', 0, .5 * k, 1.2 * k)
  p.turn('heart', 4 * k, 5 * k, 3 * k)
  p.turn('waist', -4 * k, -7 * k)
  p.turn('head', 8 * k, 8 * k)
  p.turn('jaw', -10 * k)
  motion.gills(p, i => ({out: -8 * late, back: 24 * late - i * 3, curl: -6 * late}))
  tail.forEach((name, i) => p.turn(name, 0, -[8, 11, 14][i] * late))
  motion.stand(p)
 },
 death(p, u) {
  // The legs slide away, the belly lands, then the gills droop one by one.
  const slide = ramp(u, .06, .36), fall = drop(u, .12, .36), bump = wobble(u, .36, 3.5, 11)
  const roll = ramp(u, .1, .42), limp = ramp(u, .3, .62)
  p.move('heart', 0, .5 * accent(u, .1, .1, .1) - 1.75 * fall + .35 * Math.abs(bump))
  p.turn('heart', -.4 * fall, 0, 1.5 * fall + 2 * bump)
  p.turn('waist', 0, 7 * limp, 1 * roll)
  p.turn('head', 7 * hold(u, .06, .2, .24, .42) - .5 * limp, 11 * limp, limp + 4 * wobble(u, .42, 3, 10))
  p.turn('jaw', -5 * hold(u, .08, .2, .4, .56))
  tail.forEach((name, i) => p.turn(name, [2, 7, 9][i] * roll, [10, -1, -6][i] * limp, [22, 32, 24][i] * roll + 6 * wobble(u, .56 + i * .03, 3, 12)))
  motion.gills(p, (i, s) => {
   const from = .36 + (2 - i) * .1 + (s > 0 ? 0 : .05), k = drop(u, from, from + .2), after = wobble(u, from + .2, 4, 14)
   return {out: [62, 30, 2][i] * k + 8 * after, back: [2, -5, -12][i] * k, curl: [20, 12, -2][i] * k + 7 * after}
  })
  for (const name of eyes) p.grow(name, 1, 1 - .88 * ramp(u, .5, .62), 1)
  motion.stand(p, ({s, front}) => ({x: s * 1.8 * slide, z: (front ? 1.2 : 1.8) * slide, turn: s * 18 * slide}))
 }
}
