import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, lift, breath, ramp, stops, accent, wobble, hold, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {asin, atan2, hypot, round, max, min, PI} = Math
const clamp = v => max(-.25, min(.25, v)) // One half wave of `lift`, so a step rises once and lands.
export const id = 'lotus_deer'

// Paint a blue back strewn with white plum blossoms that fades into the pale belly.
export const paints = ({ramps, styles, flow, hash, drawing}) => {
 const flower = ['.w.', 'wow', '.w.']
 const dapple = (f, depth = 62) => {
  const {y, W, H, side} = f, [along, across] = flow(f)
  if (side === 5) return styles.coat(f)
  const edge = side < 4 ? H * depth / 100 + (hash(along >> 1, side, W) - .5) * 2.4 : Infinity
  if (y > edge) return styles.coat(f)
  if (y > edge - 1) return ramps.petal[(along + y) % 2 ? 4 : 3]
  const row = Math.floor(across / 4), u = along + row % 2 * 3 + 5, cell = hash(Math.floor(u / 6), row, W + side)
  const c = cell < .5 && flower[across % 4]?.[u % 6 - 1]
  if (c === 'w') return ramps.marble[across % 4 ? 6 : 7]
  if (c === 'o') return ramps.gold[4]
  if (u % 6 === 5 && across % 4 === 1 && cell > .3) return ramps.marble[6]
  return styles.coat(f, 'cobalt')
 }
 const bloom = (f, along, across, u, v) => ({w: ramps.marble[7], o: ramps.gold[4]})[flower[across - v + 1]?.[along - u + 1]]
 return {
  deer_coat: dapple,
  // The back pattern climbs the nape: a white throat, a pale brush edge, then one blossom at (u, v).
  deer_neck(f, u, v) {
   const {x, y, W, side} = f, [along] = flow(f)
   if (side === 1 || side === 5) return styles.coat(f)
   if (side === 3) return bloom(f, x, y, W >> 1, +v + 1) ?? styles.coat(f, 'cobalt')
   const edge = side === 4 ? 1 : 1.5 + hash(y >> 1, W) * 1.2
   if (along < edge) return styles.coat(f)
   if (along < edge + 1) return ramps.petal[y % 2 ? 4 : 3]
   return side < 4 && bloom(f, along, y, +u, +v) || styles.coat(f, 'cobalt')
  },
  // Seen from behind, white fur opens between cobalt edges like the heart on a deer's rump.
  deer_rump: f => f.side !== 3 ? dapple(f, 60) : Math.abs(f.x - 3) > 1.5 + f.y * .5 || !f.y ? styles.coat(f, 'cobalt') : styles.coat({...f, side: 1}),
  deer_haunch(f, hand) {
   const out = hand ? f.x : f.W - 1 - f.x
   if (f.side !== 3) return dapple(f, 54)
   return out < 1 && f.y < 6 || out < 2 && f.y < 3 ? styles.coat(f, 'cobalt') : out < 1 && f.y < 7 || out < 2 && f.y < 4 ? ramps.petal[4] : styles.coat({...f, side: 1})
  },
  deer_sock: f => f.side < 4 && f.y < 1 + hash(f.x, f.side) * 1.8 ? styles.coat(f) : styles.coat(f, 'cobalt'),
  deer_flag: f => f.side === 5 || f.y > f.H - 2 ? styles.coat({...f, side: 1}) : f.side < 4 && f.y > f.H - 3 ? ramps.petal[f.x % 2 ? 4 : 3] : styles.coat(f, 'cobalt'),
  // A dark, wet eye that wraps the corner of the skull, with moonlight caught in its lower rim.
  deer_glance(f, hand) {
   // The outer rim repeats the light, so the two plates of one eye read as a single eye.
   const row = ['ak', 'kL', 'bI'][f.y % 3], c = f.side === 1 ? row[hand ? f.W - 1 - f.x : f.x] : f.side === (hand ? 0 : 2) ? row[1] : 'k'
   return {k: ramps.maw[0], a: ramps.cobalt[0], b: ramps.cobalt[2], L: ramps.glow[5], I: ramps.glow[0]}[c]
  },
  // Soft white rims round the eyes and a cobalt blaze that narrows towards the muzzle.
  deer_face: drawing({base: 'coat:cobalt', faces: {
   front: `........
    777..777
    667..766
    667..766
    667ee766
    66666666
    56655665`,
   sides: `.......
    777....
    667....
    6677...
    66777..
    776667.
    5566566`,
   back: `........
    ...7....
    ..7E7...
    ...7..7.
    ........
    7......7
    667..766`,
   top: `........
    ........
    ...77...
    ..7EE7..
    ...77...
    ...ee...
    ........`}}),
  deer_ear: drawing({base: 'coat:cobalt', faces: {front: `eeee
    6tt6
    d66d`}}),
  deer_tip: drawing({base: 'coat:cobalt', faces: {front: `eee
    6t6`}}),
  deer_snout: drawing({base: 'coat', faces: {
   front: `777
    .5.
    4m4`,
   sides: `7777.
    .4...
    m4...`,
   top: `.d.
    ded
    .d.
    .d.
    ...`}}),
  deer_nose: f => f.side === 4 ? ramps.cobalt[f.x ? 2 : 5] : ramps.maw[f.side === 1 && !f.x ? 2 : 0]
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
  story: 'A fawn whose antlers grew as lotus stems. Buds open at the tips each spring, and it lowers its head to let the moths drink.',
  role: 'Creature', health: 20, collision: {width: .8, height: 2.1}, yaw: .74, pitch: .18
 })
 bone('heart', 0, 17, 2, null)
 box('deer_coat:58', 0, 17.7, -1.4, 7, 9, 8, {pitch: 4})
 box('deer_coat:66', 0, 18.4, 4.8, 6, 7, 8)
 box('deer_rump', 0, 18.7, 9.6, 7, 8, 6, {pitch: 8})
 box('coat', 0, 17.2, -5.4, 5, 7, 2, {pitch: -8})
 bone('tail', 0, 22, 12.2)
 box('deer_flag', 0, 19.8, 13.5, 3, 5, 2, {pitch: -24})
 box('tuft:marble', 0, 16.6, 14.8, 0, 3, 3, {pitch: -24})

 // The neck tapers through three joints: it leans out of the chest and rises under the skull.
 bone('neck', 0, 19.6, -3)
 box('deer_neck:4:3', 0, 21.6, -4.8, 6, 7, 6, {pitch: -38})
 box('collar', 0, 23.7, -6.5, 7, 1, 7, {pitch: -34})
 box('pearl', 0, 21.4, -10, 1, 1, 1)
 bone('crook', 0, 23.4, -6, 'neck')
 box('deer_neck:3:2', 0, 25.2, -6.8, 5, 6, 5, {pitch: -25})
 bone('nape', 0, 26.8, -7.4, 'crook')
 box('deer_neck:3:2', 0, 28.4, -7.8, 4, 6, 4, {pitch: -8})
 bone('head', 0, 30, -7.6, 'nape')
 box('deer_face', 0, 32.6, -9.2, 8, 7, 7)
 box('coat', 0, 29.7, -12.6, 6, 2, 3)
 box('deer_snout', 0, 31, -14.7, 3, 3, 5)
 box('deer_nose', 0, 32.2, -17, 2, 1, 1)
 for (const s of sides) {
  // Each eye wraps around the corner of the skull, so it shows from the front and the side.
  bone('eye_' + side(s), s * 3.4, 32.6, -11.8, 'head')
  box('deer_glance' + (s > 0 ? '' : ':r'), s * 3.26, 32.6, -12.48, 2, 3, 1)
  box('deer_glance' + (s > 0 ? ':r' : ''), s * 4.02, 32.6, -11.85, 2, 3, 1, {yaw: -s * 87, roll: 2})
  bone('ear_' + side(s), s * 3.4, 34.6, -7.4, 'head')
  const tilt = {roll: s * 16, pivot: [s * 3.4, 34.6, -7.4]}
  box('deer_ear', s * 5.6, 34.9, -7.1, 4, 3, 1, tilt)
  box('deer_tip', s * 8.6, 35, -6.8, 3, 2, 1, tilt)

  // Antlers grow like lotus branches: a thin stem that curves up, with a bud on every shoot.
  use('head')
  const root = [s * 1.9, 35.6, -8.4], fork = [s * 2.9, 38.4, -7.8], bend = [s * 5.6, 40.4, -6.6], tip = [s * 6.4, 42.4, -6.4]
  box('brass', s * 1.9, 36.3, -8.4, 2, 1, 2)
  strut(box, 'vine', root, fork, 1, 1)
  strut(box, 'vine', fork, bend, 1, 1)
  strut(box, 'vine', bend, tip, 1, 1, 0)
  strut(box, 'vine', fork, [s * 2.7, 40.2, -10.4], 1, 1, 0)
  strut(box, 'vine', [s * 4, 39.4, -7.2], [s * 3.6, 42.2, -6], 1, 1, 0)
  for (const [i, [x, y, z, w, h]] of [[6.5, 43.9, -6.4, 2, 3], [2.6, 41.2, -11, 2, 2], [3.5, 43.2, -5.7, 2, 2]].entries()) {
   bone('bud_' + side(s) + '_' + i, s * x, y - h / 2, z, 'head')
   box('petal:2:0:100', s * x, y, z, w, h, w)
   if (!i) {
    box('petal:0:0:60', s * x, y - 1.2, z, 3, 1, 3)
    box('pearl', s * x, y + 1.8, z, 1, 1, 1)
   }
   use('head')
  }
 }

 for (const s of sides) {
  const n = 'front_' + side(s), m = 'rear_' + side(s)
  bone('leg_' + n, s * 2.7, 16, -2.6)
  box('deer_coat:50', s * 2.8, 15.4, -2.9, 3, 7, 5, {pitch: -10})
  strut(box, 'coat', [s * 2.7, 13, -3.4], [s * 2.7, 8.5, -4.6], 2, 2)
  bone('shin_' + n, s * 2.7, 8.5, -4.6, 'leg_' + n)
  strut(box, 'deer_sock', [s * 2.7, 8.6, -4.5], [s * 2.7, 2, -3.5], 2, 2, .4)
  bone('hoof_' + n, s * 2.7, 2.2, -3.6, 'shin_' + n)
  box('hoof', s * 2.7, 1, -3.9, 3, 2, 3)

  bone('leg_' + m, s * 2.8, 18, 8.6)
  box('deer_haunch' + (s > 0 ? ':r' : ''), s * 3.1, 16.4, 9, 3, 8, 6, {pitch: -12})
  strut(box, 'coat', [s * 2.8, 13, 10], [s * 2.8, 8.5, 12], 2, 3)
  bone('shin_' + m, s * 2.8, 8.5, 12, 'leg_' + m)
  strut(box, 'deer_sock', [s * 2.8, 8.6, 11.9], [s * 2.8, 2, 10.1], 2, 2, .4)
  bone('hoof_' + m, s * 2.8, 2.2, 10, 'shin_' + m)
  box('hoof', s * 2.8, 1, 9.7, 3, 2, 3)
 }
}

const legs = sides.flatMap(s => [['front', 1], ['rear', -1]].map(([name, knee]) => ({
 s, knee, front: knee > 0, delay: (name === 'rear' ? 0 : .75) + (s < 0 ? 0 : .5),
 bones: ['leg_', 'shin_', 'hoof_'].map(part => part + name + '_' + side(s))
})))
const eyes = sides.map(s => 'eye_' + side(s))
const stand = p => { for (const {bones, knee} of legs) plant(p, bones, {knee}) }
const buds = (p, size) => { for (const s of sides) for (let i = 0; i < 3; i++) p.grow('bud_' + side(s) + '_' + i, size(i, s)) }

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true, stride: strideLength(4.6, .62)},
  {key: 'graze', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 idle(p, u) {
  // Shift the weight, glance to one side with both ears up, then rest again.
  const look = hold(u, .3, .36, .56, .66), flick = accent(u, .82, .02, .05) + .7 * accent(u, .9, .02, .05)
  p.move('heart', .3 * wave(u, .1), -.3 * breath(u))
  p.turn('heart', .6 * wave(u, .15), 0, .8 * wave(u, .1))
  p.turn('neck', 1.6 * wave(u, .12) + 5 * look, 8 * look)
  p.turn('crook', .8 * wave(u, .17), 5 * look)
  p.turn('nape', wave(u, .22), 6 * look)
  p.turn('head', 1.4 * wave(u, .28) - 5 * look, 11 * look, -5 * look)
  for (const s of sides) {
   const swivel = s > 0 ? hold(u, .7, .73, .77, .84) : hold(u, .1, .13, .2, .26)
   p.turn('ear_' + side(s), 0, s * (18 * look - 30 * swivel), s * 12 * look)
  }
  p.turn('tail', 3 * wave(u, .3) - 34 * flick, 12 * flick)
  buds(p, (i, s) => 1 + .07 * wave(u, i * .2 + (s > 0 ? .1 : 0)))
  blink(p, eyes, u, [.27, .75], .02)
  stand(p)
 },
 walk(p, u) {
  p.move('heart', .4 * wave(u, .02), -.75 + .3 * wave(u, .1, 2))
  p.turn('heart', .8 * wave(u, .2, 2), 1.6 * wave(u, .1), 1.8 * wave(u, .02))
  p.turn('neck', -5 + 2.4 * wave(u, .22, 2), -1.2 * wave(u, .1))
  p.turn('crook', -3 + 1.6 * wave(u, .26, 2))
  p.turn('nape', 1.6 * wave(u, .3, 2))
  p.turn('head', 8 - 4.4 * wave(u, .32, 2), 0, -1.4 * wave(u, .1))
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 7 * wave(u, .4, 2), -s * 5 * (1 + wave(u, .45, 2)) / 2)
  p.turn('tail', -5 + 5 * wave(u, .4, 2), 7 * wave(u, .15))
  pace(p, u, legs, {duty: .62, reach: 4.6, raise: 3, roll: 14})
 },
 graze(p, u) {
  // Ease down to the grass joint by joint, crop it twice, then snap up at a sound and listen.
  const dip = lag => stops(u, [[.03 + lag, 0], [.3 + lag, 1.04], [.36 + lag, 1], [.62 + lag / 2, 1], [.72 + lag / 2, -.1], [.78 + lag / 2, .02], [.86, 0]])
  const low = Math.max(0, dip(0)), alert = hold(u, .67, .73, .86, .97)
  const bite = accent(u, .42, .05, .07) + accent(u, .55, .05, .07), chew = hold(u, .35, .4, .57, .62)
  p.move('heart', 0, -2.8 * low, .5 * low)
  p.turn('heart', -13 * low + 2 * alert)
  p.turn('neck', -37 * dip(0) + 4 * alert - 4 * bite)
  p.turn('crook', -40 * dip(.012) + 3 * alert)
  p.turn('nape', -36 * dip(.024) + 2 * alert)
  p.turn('head', 44 * dip(.03) - 6 * bite + 4 * chew * wave(u, 0, 7), 5 * chew * wave(u, 0, 3) + 14 * hold(u, .77, .8, .89, .97), 0)
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, s * 22 * alert - s * 12 * low, s * 14 * alert - s * 10 * low)
   if (s > 0) p.turn('ear_right', 0, -30 * (accent(u, .48, .015, .03) + accent(u, .6, .015, .03)))
  }
  p.turn('tail', -40 * alert + 10 * low, 16 * wobble(u, .26, 6, 6))
  buds(p, i => 1 + .16 * hold(u, .32 + i * .03, .44 + i * .03, .62, .74))
  blink(p, eyes, u, [.24, .94], .025)
  for (const {bones, knee, front, s} of legs) {
   // One forefoot steps ahead and the other back, each only while it is in the air.
   const out = .05 + (s > 0 ? .06 : 0), back = .63 + (s > 0 ? .04 : 0)
   const wide = front ? hold(u, out, out + .09, back, back + .08) : 0, air = front ? lift(clamp((u - out - .045) / .18)) + lift(clamp((u - back - .04) / .16)) : 0
   plant(p, bones, {knee, x: s * 1.5 * wide, z: -1.8 * s * wide, y: 1.6 * air})
  }
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .75), late = accent(u, .4, .35, .6)
  p.move('heart', 0, -.7 * k, 1.5 * k)
  p.turn('heart', 5 * k, 0, 3 * k)
  p.turn('neck', 9 * k)
  p.turn('crook', 7 * k)
  p.turn('nape', 6 * k)
  p.turn('head', -14 * late, 8 * late)
  for (const s of sides) p.turn('ear_' + side(s), 0, -s * 30 * k, -s * 16 * k)
  p.turn('tail', -34 * late)
  blink(p, eyes, u, [.3], .3)
  stand(p)
 },
 death(p, u) {
  // The front knees go first, the rump follows, the body leans over and the head sinks last.
  const start = accent(u, .07, .07, .1), kneel = ramp(u, .08, .32), sit = ramp(u, .27, .5), lean = ramp(u, .4, .6)
  const bow = stops(u, [[.12, 0], [.36, .3], [.5, .22], [.74, 1], [.79, .95], [.84, 1]])
  const jolt = accent(u, .5, .03, .08), rest = ramp(u, .58, .8)
  p.turn('heart', 5 * start - 19 * kneel * (1 - sit) - 7 * sit - 1.5 * jolt, 0, 14 * lean)
  p.move('neck', 0, .8 * bow, -1.4 * bow)
  p.turn('neck', 8 * start - 74 * bow, -12 * rest)
  p.turn('crook', 4 * start - 30 * bow, 0, -14 * rest) // The neck lies level now, so a roll turns it sideways.
  p.turn('nape', 6 * bow, 0, -14 * rest)
  p.turn('head', 8 * start + 92 * bow, 0, -10 * rest)
  for (const {bones: [leg, shin, hoof], front, s} of legs) {
   // The legs fold beside the body, so the belly itself comes to rest on the floor.
   if (front) {
    p.move(leg, 1.3 * s * sit, 1.6 * sit)
    p.turn(leg, 20 * kneel + 49 * sit)
    p.move(shin, .9 * s * sit)
    p.turn(shin, -92 * kneel - 43 * sit)
    p.turn(hoof, -30 * kneel + 30 * sit)
   } else {
    p.move(leg, 1.6 * s * sit, 1.4 * sit, -5.5 * sit)
    p.turn(leg, -50 * sit)
    p.turn(shin, 114 * sit)
    p.turn(hoof, 10 * sit)
   }
  }
  for (const s of sides) p.turn('ear_' + side(s), 0, -s * 14 * rest, -s * (18 * kneel + 4 * ramp(u, .72, .9)) + s * 8 * wobble(u, .76, 7, 12))
  p.turn('tail', 8 * sit - 14 * accent(u, .52, .04, .1), 14 * rest)
  buds(p, i => 1 - .3 * ramp(u, .55 + i * .06, .8 + i * .06))
  for (const name of eyes) p.grow(name, 1, 1 - .88 * ramp(u, .7, .8), 1)
  p.land(1, /heart|leg|shin|hoof/)
 }
}
