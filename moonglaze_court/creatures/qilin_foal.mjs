import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, stops, accent, wobble, hold, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {asin, atan2, hypot, round, max, PI} = Math
export const id = 'qilin_foal'

export const paints = ({ramps, styles, cutouts, flow, hash, drawing}) => {
 for (const name of ['qilin_flame', 'qilin_whisker']) cutouts.add(name)
 // Glazed scales run down to a ragged hem over the soft foal belly.
 const hide = (f, depth = 64) => {
  const {y, W, H, side} = f, [along] = flow(f)
  if (side === 5) return styles.plates(f)
  const edge = side < 4 ? H * depth / 100 + (hash(along >> 1, side, W) - .5) * 1.8 : Infinity
  return y > edge ? styles.coat(f) : y > edge - 1 ? ramps.gold[(along + y) % 3 ? 3 : 4] : styles.scale(f, 'cobalt')
 }
 const mask = drawing({base: 'coat', faces: {
  front: `dcdeedcd
   .ddccdd.
   ..dccd..
   ...dd...
   ........
   ........`,
  sides: `.dedede
   ..dedde
   ...eded
   ....ded
   .....dd
   .......`}})
 return {
  qilin_hide: hide,
  qilin_neck: f => f.side === 1 ? styles.plates(f) : f.side < 3 && flow(f)[0] < 1 ? styles.coat(f) : styles.scale(f, 'cobalt'),
  qilin_face: f => f.side === 4 || f.side === 3 ? styles.scale(f, 'cobalt') : mask(f),
  // A white cloud scroll glazed over each shoulder and haunch.
  qilin_scroll: drawing({base: 'scale:cobalt', faces: {sides: `.666.
   6...7
   6.7.7
   6.77.
   .6...
   ..67.`}}),
  qilin_snout: drawing({base: 'coat', faces: {
   front: `.....
    5...5
    bbbbb`,
   sides: `.....
    ....b
    bbbb.`,
   top: `.ded.
    .ede.
    ..d..
    ..d..
    .....`}}),
  qilin_horn: f => f.side > 3 ? ramps.gold[4] : f.y % 3 === 2 ? ramps.gold[1] : ramps.gold[f.x ? 3 : 5],
  // Scales run down the shin from a gilt hem, so the white clouds stand out against it.
  qilin_shin: f => f.side > 3 || f.y > 1 ? styles.scale(f, 'cobalt') : f.y ? ramps.gold[f.x % 2 ? 4 : 3] : styles.coat(f),
  // Small clouds gather above each hoof; one brush stroke winds into the bigger one.
  qilin_curl: drawing({base: 'coat', faces: {sides: `6776
   7tt7
   77t6`, front: `77
   76
   v6`, back: `77
   76
   6v`}}),
  qilin_puff: drawing({base: 'coat', faces: {sides: `77
   v6`, front: `77
   6v`}}),
  // Moonfire: ragged licks that pale towards their tips.
  qilin_flame: drawing({base: 'coat', faces: {sides: `_____v_
   __v__vw
   __vv_vv
   _vuv_uv
   _uuvvuu
   tutuutu
   ttsttt_
   _sstt__`}}),
  qilin_whisker: drawing({base: 'coat', faces: {sides: `uu_____
   __vu__v
   ____uv_`}})
 }
}

// Lay a box from one joint to the next.
const strut = (box, paint, a, b, w, d, more = 1) => {
 if (a[1] > b[1]) [a, b] = [b, a]
 const [x, y, z] = b.map((v, i) => v - a[i]), long = hypot(x, y, z)
 box(paint, ...a.map((v, i) => (v + b[i]) / 2), w, round(long + more), d, {pitch: asin(z / long) * 180 / PI, roll: atan2(-x, y) * 180 / PI})
}
export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A young qilin born from the glaze kiln on the night the moon fell. Its single horn ends in a bud, and its hooves never crush the lotus it walks on.',
  role: 'Creature', health: 26, collision: {width: .8, height: 2}, yaw: .74, pitch: .18
 })
 bone('heart', 0, 16, 2, null)
 box('qilin_hide:62', 0, 16.8, -1.6, 8, 9, 8, {pitch: 5})
 box('qilin_hide:66', 0, 17.2, 4.7, 7, 8, 8)
 box('qilin_hide:64', 0, 17.4, 9.5, 8, 8, 6, {pitch: 8})
 box('plates', 0, 12.9, 3.6, 5, 2, 11)
 box('plates', 0, 16.3, -5.8, 6, 8, 2, {pitch: -8})
 for (const [i, z] of [-.6, 2.8, 6.2, 9.4].entries()) box('brass', 0, 21.4 + [.5, .2, .2, .7][i], z, 1, 2, 3, {pitch: 22})

 // The neck arches in two joints; every lick of the mane has its own bone.
 const lick = (name, parent, [x, y, z], lean, w, h) => {
  bone(name, x, y, z, parent)
  const at = (up, back) => [x, y + up * Math.cos(lean * PI / 180) - back * Math.sin(lean * PI / 180), z + up * Math.sin(lean * PI / 180) + back * Math.cos(lean * PI / 180)]
  box('petal:1:0:70', ...at(h / 2 - .6, 0), w, h, w, {pitch: lean})
  box('petal:2:40:100', ...at(h + .4, 1), w - 1, h - 1, w - 1, {pitch: lean + 22})
  box('qilin_flame', ...at(h / 2 + 1.4, 1.8), 0, 8, 7, {pitch: lean - 12})
 }
 bone('neck', 0, 19, -3.8)
 box('qilin_neck', 0, 22, -5.3, 5, 9, 6, {pitch: -20})
 box('collar', 0, 20, -4.8, 6, 2, 7, {pitch: -20})
 lick('mane_3', 'neck', [0, 21.6, -1.6], 62, 3, 4)
 lick('mane_2', 'neck', [0, 25, -3], 48, 3, 5)
 bone('nape', 0, 25.4, -6.6, 'neck')
 box('qilin_neck', 0, 27.6, -7.1, 4, 7, 5, {pitch: -8})
 lick('mane_1', 'nape', [0, 28.6, -4.8], 38, 3, 5)

 bone('head', 0, 29.8, -7.4, 'nape')
 box('qilin_face', 0, 32.5, -9.2, 8, 7, 7)
 box('qilin_snout', 0, 30.6, -14.6, 5, 3, 5)
 for (const s of sides) box('coat:cobalt', s * 1.6, 32.2, -16.2, 1, 1, 2)
 bone('jaw', 0, 29.4, -12.6, 'head')
 box('coat', 0, 28.7, -14.2, 4, 1, 5)
 box('petal:1:0:80', 0, 27.4, -15.4, 2, 3, 1, {pitch: 200})
 use('head')
 // One small gilt horn that ends in a bud.
 box('glaze', 0, 36.2, -10.6, 3, 1, 3)
 box('qilin_horn', 0, 38, -11, 2, 3, 2, {pitch: -10})
 box('qilin_horn', 0, 40.3, -11.4, 1, 3, 1, {pitch: -10})
 bone('bud', 0, 41.4, -11.6, 'head')
 box('petal:0:0:60', 0, 41.6, -11.7, 3, 1, 3, {pitch: -10})
 box('petal:2:0:100', 0, 43, -11.9, 2, 2, 2, {pitch: -10})
 box('pearl', 0, 44.3, -12.1, 1, 1, 1, {pitch: -10})
 lick('mane_0', 'head', [0, 34.6, -6.4], 34, 4, 5)
 for (const s of sides) {
  bone('eye_' + side(s), s * 3.4, 33, -12, 'head')
  box('gaze:round' + (s > 0 ? ':r' : ''), s * 3.25, 32.9, -12.5, 2, 3, 1)
  box('gaze:round' + (s > 0 ? '' : ':r'), s * 3.8, 32.9, -11.45, 2, 3, 1, {yaw: -s * 90})
  use('head')
  box('glaze', s * 3.1, 35.3, -12, 3, 1, 3, {roll: s * 14})
  bone('ear_' + side(s), s * 3.8, 34.4, -7.4, 'head')
  box('coat:cobalt', s * 5.4, 34.8, -6.9, 4, 2, 1, {roll: s * 24, yaw: -s * 20, pivot: [s * 3.8, 34.4, -7.4]})
  box('blush', s * 5.4, 34.8, -7.3, 3, 1, 1, {roll: s * 24, yaw: -s * 20, pivot: [s * 3.8, 34.4, -7.4]})
  bone('whisker_' + side(s), s * 2.7, 30.2, -16, 'head')
  box('qilin_whisker', s * 2.9, 29.4, -12.9, 0, 3, 7, {yaw: s * 30, pitch: 10, pivot: [s * 2.8, 30.2, -16]})
 }

 // The tail is one flame in four joints, curling up behind the rump.
 bone('tail_0', 0, 19.6, 11.6)
 box('scale:cobalt', 0, 20.6, 13.4, 3, 3, 5, {pitch: -32})
 bone('tail_1', 0, 22, 15, 'tail_0')
 box('petal:1:0:70', 0, 24, 16.4, 4, 6, 4, {pitch: 36})
 for (const s of sides) box('petal:2:10:90', s * 2.4, 24.8, 16.8, 1, 5, 2, {pitch: 44, roll: -s * 14})
 box('qilin_flame', 0, 25.6, 18.6, 0, 8, 7, {pitch: 14})
 bone('tail_2', 0, 26.2, 18.2, 'tail_1')
 box('petal:1:10:90', 0, 28.2, 18.9, 3, 5, 3, {pitch: 14})
 box('qilin_flame', 0, 29.8, 20.2, 0, 8, 7, {pitch: -8})
 bone('tail_3', 0, 30.4, 19.4, 'tail_2')
 box('petal:2:40:100', 0, 32, 19.2, 2, 4, 2, {pitch: -12})

 // A cloud cuff: a curl outside, a puff in front of it and a wisp that trails behind the heel.
 const cloud = (s, z) => {
  box('qilin_curl', s * 3.8, 4.1, z + .5, 2, 3, 4, {pitch: 10})
  box('qilin_puff', s * 2.6, 3.3, z - 1.1, 2, 2, 2, {pitch: -8})
  box('petal:2:20:100', s * 3.3, 6.2, z + 2.7, 1, 3, 1, {pitch: 38})
 }
 for (const s of sides) {
  const n = 'front_' + side(s), m = 'rear_' + side(s)
  bone('leg_' + n, s * 3, 15, -2.8)
  box('qilin_scroll', s * 3.2, 14.6, -3, 3, 7, 5, {pitch: -10})
  strut(box, 'coat', [s * 3, 12, -3.6], [s * 3, 8, -4.8], 3, 3)
  bone('shin_' + n, s * 3, 8, -4.8, 'leg_' + n)
  strut(box, 'qilin_shin', [s * 3, 8.2, -4.7], [s * 3, 2.4, -3.6], 2, 2, .4)
  cloud(s, -3.7)
  bone('hoof_' + n, s * 3, 2.3, -3.6, 'shin_' + n)
  box('hoof', s * 3, 1, -3.9, 3, 2, 3)

  bone('leg_' + m, s * 3, 17, 8.4)
  box('qilin_scroll', s * 3.4, 15.4, 8.8, 3, 8, 6, {pitch: -12})
  strut(box, 'coat', [s * 3, 12, 9.8], [s * 3, 8.2, 11.7], 3, 3)
  bone('shin_' + m, s * 3, 8.2, 11.7, 'leg_' + m)
  strut(box, 'qilin_shin', [s * 3, 8.4, 11.6], [s * 3, 2.4, 9.9], 2, 2, .2)
  cloud(s, 10.1)
  bone('hoof_' + m, s * 3, 2.3, 9.8, 'shin_' + m)
  box('hoof', s * 3, 1, 9.5, 3, 2, 3)
 }
}

const legs = sides.flatMap(s => [['front', 1], ['rear', -1]].map(([name, knee]) => ({
 s, knee, front: knee > 0, delay: s * knee > 0 ? 0 : .5, reach: knee > 0 ? 4.2 : 4, raise: knee > 0 ? 4.2 : 3,
 bones: ['leg_', 'shin_', 'hoof_'].map(part => part + name + '_' + side(s))
})))
const eyes = sides.map(s => 'eye_' + side(s))
const manes = ['mane_0', 'mane_1', 'mane_2', 'mane_3'], tails = ['tail_1', 'tail_2', 'tail_3']
// Every flame flickers a beat after the one before it. `back` lays them flat in the wind.
function burn(p, u, cycles, size, back = 0) {
 manes.forEach((name, i) => p.turn(name, back * .8 + size * wave(u, .14 * i, cycles), .7 * size * wave(u, .3 + .17 * i, cycles)))
 tails.forEach((name, i) => p.turn(name, back * [.5, .7, .6][i] + size * wave(u, .2 + .16 * i, cycles), size * wave(u, .1 + .16 * i, cycles)))
 for (const s of sides) p.turn('whisker_' + side(s), .5 * size * wave(u, .4, cycles), s * (2 + .8 * size * wave(u, .15, cycles)))
}
const flames = (p, size) => { for (const name of [...manes, ...tails.slice(1)]) p.grow(name, .4 + .6 * size, size, .4 + .6 * size) }

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1, loop: true, stride: strideLength(4.2, .48)},
  {key: 'prance', length: 2.4, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  // Paw the floor once, toss the head, then stand quietly while the flames lick.
  const scrape = stops(u, [[.3, 0], [.35, 1], [.4, .3], [.44, 0]]), drag = stops(u, [[.3, 0], [.36, 1], [.44, -.5], [.5, -.5], [.56, 0]])
  const toss = accent(u, .62, .05, .12), look = hold(u, .72, .77, .86, .94)
  p.move('heart', .3 * wave(u, .1) - .35 * hold(u, .26, .31, .52, .6), -.3 * breath(u))
  p.turn('heart', .5 * wave(u, .2), 0, .8 * wave(u, .1))
  p.turn('neck', 1.5 * wave(u, .15) + 7 * toss, -5 * look)
  p.turn('nape', 1.2 * wave(u, .22) + 5 * toss, -6 * look)
  p.turn('head', 1.4 * wave(u, .3) - 6 * hold(u, .26, .33, .44, .54) + 9 * accent(u, .6, .05, .1) - 5 * accent(u, .68, .04, .08), -9 * look, 4 * look)
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 24 * hold(u, s > 0 ? .1 : .14, s > 0 ? .13 : .17, .2, .26), s * (8 * toss - 6 * accent(u, .9, .02, .05)))
  p.turn('tail_0', 2 * wave(u, .2, 2), 4 * wave(u, .1))
  burn(p, u, 3, 5)
  p.grow('bud', 1 + .08 * wave(u, .3))
  blink(p, eyes, u, [.24, .7], .02)
  for (const {bones, knee, front, s} of legs) {
   const own = front && s > 0
   plant(p, bones, {knee, y: own ? 2.2 * scrape : 0, z: own ? -2.6 * drag : 0, toe: own ? -16 * scrape : 0})
  }
 },
 walk(p, u) {
  // A proud trot on diagonal pairs with a moment in the air between them.
  p.move('heart', 0, -.5 + .8 * wave(u, .71, 2))
  p.turn('heart', 1.4 + 1.2 * wave(u, .9, 2), 1.4 * wave(u, .1), 1.6 * wave(u))
  p.turn('neck', 3 + 2.4 * wave(u, .95, 2), -wave(u, .1))
  p.turn('nape', 2 * wave(u, .02, 2))
  p.turn('head', -4 - 3.4 * wave(u, .02, 2), 0, -1.4 * wave(u))
  for (const s of sides) p.turn('ear_' + side(s), 0, -s * 8, -s * 5 * wave(u, .1, 2))
  p.turn('tail_0', -4 + 4 * wave(u, .1, 2), 5 * wave(u, .1))
  burn(p, u, 2, 7, 12)
  pace(p, u, legs, {duty: .48, roll: 14})
 },
 prance(p, u) {
  // Gather, rear up and paw the moonlight, land softly, two dancing steps and a proud nod.
  const gather = hold(u, .02, .13, .15, .23), up = stops(u, [[.13, 0], [.27, 1.08], [.33, 1], [.52, 1], [.63, -.06], [.69, 0]])
  const high = max(0, up), paw = hold(u, .26, .32, .48, .56), flare = hold(u, .15, .28, .55, .75)
  const land = accent(u, .645, .03, .08), nod = accent(u, .9, .04, .07)
  const step = at => stops(u, [[at, 0], [at + .045, 1], [at + .09, 0]])
  p.move('heart', 0, -1.6 * gather + 1.6 * high - 1.1 * land + .5 * (step(.7) + step(.79)), 1 * gather + 2.6 * high)
  p.turn('heart', -3 * gather + 36 * up - 2 * land, 0, 1.6 * (step(.7) - step(.79)))
  p.turn('neck', -8 * gather - 10 * high + 5 * hold(u, .68, .72, .84, .92) - 9 * nod)
  p.turn('nape', -9 * gather - 4 * high - 6 * nod)
  p.turn('head', -8 * gather - 12 * high + 5 * paw * wave(u, .1, 6) - 7 * nod)
  p.turn('jaw', -16 * hold(u, .24, .3, .46, .54))
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 20 * gather - s * 18 * high, s * 10 * flare)
  p.turn('tail_0', 10 * gather - 22 * high + 6 * wobble(u, .64, 5, 8))
  burn(p, u, 6, 5 + 3 * flare, 10 * flare)
  for (const s of sides) p.turn('whisker_' + side(s), -14 * high)
  flames(p, 1 + .22 * flare)
  p.grow('bud', 1 + .3 * flare)
  blink(p, eyes, u, [.65, .92], .03)
  for (const {bones, knee, front, s} of legs) {
   if (front) {
    const beat = paw * wave(u, s > 0 ? 0 : .5, 6)
    const dance = 2.6 * (s > 0 ? step(.7) : step(.79))
    plant(p, bones, {knee, y: 13.5 * high + 2.4 * beat + dance, z: -4.4 * high - 2 * beat, toe: -34 * high - 10 * beat - 5 * dance})
   } else {
    const dance = 2.2 * (s < 0 ? step(.7) : step(.79))
    plant(p, bones, {knee, y: dance, toe: -5 * dance, z: -.6 * high})
   }
  }
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .75), late = accent(u, .4, .35, .6)
  p.move('heart', 0, -.7 * k, 1.5 * k)
  p.turn('heart', 5 * k, 0, -3 * k)
  p.turn('neck', 11 * k)
  p.turn('nape', 7 * k)
  p.turn('head', -13 * late, -9 * late)
  p.turn('jaw', -14 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, -s * 30 * k, -s * 14 * k)
  p.turn('tail_0', -12 * late)
  manes.forEach((name, i) => p.turn(name, -(16 - 2 * i) * late))
  flames(p, 1 - .25 * k)
  blink(p, eyes, u, [.3], .3)
  for (const {bones, knee} of legs) plant(p, bones, {knee})
 },
 death(p, u) {
  // The rump sinks first, it sits and looks up once more, then the forelegs slide out and the flames die.
  const sit = ramp(u, .04, .28), look = hold(u, .22, .32, .38, .48), slide = ramp(u, .36, .58)
  const bow = stops(u, [[.4, 0], [.66, 1.02], [.71, .97], [.76, 1]]), out = ramp(u, .45, .85), jolt = accent(u, .58, .02, .07)
  p.turn('heart', 47 * sit * (1 - slide) - 1.5 * jolt, 0, -5 * ramp(u, .5, .68))
  p.move('neck', 0, .8 * bow, -1.6 * bow)
  p.turn('neck', -24 * sit * (1 - slide) + 12 * look - 80 * bow)
  p.turn('nape', 6 * look - 22 * bow, 0, 8 * out)
  p.turn('head', -12 * sit * (1 - slide) + 8 * look + 94 * bow, 0, 14 * ramp(u, .62, .78))
  for (const {bones: [leg, shin, hoof], front, s} of legs) {
   if (front) {
    p.move(leg, .9 * s * slide, .8 * slide)
    p.turn(leg, -36 * sit * (1 - slide) + 80 * slide, -16 * s * slide)
    p.turn(shin, 14 * slide + 22 * hold(u, .36, .44, .48, .58) * -1)
    p.turn(hoof, -40 * slide)
   } else {
    p.move(leg, 1.6 * s * sit, -2 * sit * (1 - slide) + 2 * slide, -5 * sit)
    p.turn(leg, -(54 + 22 * (1 - slide)) * sit)
    p.move(shin, 1.2 * s * sit)
    p.turn(shin, 98 * sit + 12 * slide)
    p.turn(hoof, (-4 - 26 * (1 - slide)) * sit)
   }
  }
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, s * 14 * look, -s * 24 * out)
   p.turn('whisker_' + side(s), -8 * out, -s * 6 * out)
  }
  burn(p, u, 5, 5 * (1 - ramp(u, .3, .7)))
  p.turn('tail_0', -14 * sit * (1 - slide) + 56 * ramp(u, .5, .8))
  tails.forEach((name, i) => p.turn(name, [18, 10, 10][i] * ramp(u, .52 + i * .05, .82 + i * .03), 8 * out))
  manes.forEach((name, i) => p.turn(name, [-34, 62, 32, 20][i] * ramp(u, .42 + i * .015, .64 + i * .03)))
  p.move('mane_1', 0, -2 * bow, 1.1 * bow) // The crest slides down the nape as the head tips back.
  flames(p, 1 + .12 * look - .5 * out)
  p.grow('bud', 1 - .3 * out)
  for (const name of eyes) p.grow(name, 1, 1 - .88 * ramp(u, .7, .8), 1)
  p.land(1, /heart|leg|shin|hoof/)
 }
}
