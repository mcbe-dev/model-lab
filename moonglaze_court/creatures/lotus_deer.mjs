import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, ramp, stops, accent, wobble, hold, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {asin, atan2, hypot, round, PI} = Math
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
 return {
  deer_coat: dapple,
  deer_neck: f => f.side === 1 || f.side % 2 === 0 && f.side < 4 && flow(f)[0] < 1 + hash(f.y >> 1, f.side) * 1.4 ? styles.coat(f) : dapple(f, 200),
  deer_sock: f => f.side < 4 && f.y < 1 + hash(f.x, f.side) * 1.8 ? styles.coat(f) : styles.coat(f, 'cobalt'),
  deer_flag: f => f.side === 3 && f.x > 0 && f.x < f.W - 1 || f.side === 5 || f.y > f.H - 2 ? styles.coat(f) : styles.coat(f, 'cobalt'),
  // A dark, wet eye with a white lash line above and moonlight caught in its lower rim.
  deer_glance(f, hand) {
   if (f.side !== 1) return ramps.maw[(f.x + f.y) % 2]
   const c = ({2: ['kk', 'kL', 'bI'], 3: ['kkk', 'kLb', 'bIc']})[f.W][f.y][hand ? f.W - 1 - f.x : f.x]
   return {k: ramps.maw[0], b: ramps.cobalt[1], c: ramps.cobalt[4], L: ramps.glow[5], I: ramps.glow[0]}[c]
  },
  deer_face: drawing({base: 'coat', faces: {
   front: `ddecedd
    .deced.
    ..ded..
    ...d...
    .......
    .......`,
   sides: `.ddeded
    ..ddede
    ...eded
    ....ded
    .....dd
    .......`,
   back: `dededed
    ddededd
    dededed
    ddededd
    .ddedd.
    ..ddd..`,
   top: `dededed
    edededd
    ddd7ded
    ed7E7de
    ddd7ddd
    dedcded
    .dedded`}}),
  deer_ear: drawing({base: 'coat:cobalt', faces: {front: `eeee
    6tt6
    d66d`}}),
  deer_tip: drawing({base: 'coat:cobalt', faces: {front: `eee
    6t6`}}),
  deer_snout: drawing({base: 'coat', faces: {
   front: `....
    5..5
    3mm3`,
   sides: `.....
    ....5
    m4...`,
   top: `.de.
    .ed.
    .dd.
    ..d.
    ....`}})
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
 box('deer_coat:60', 0, 18.7, 9.6, 7, 8, 6, {pitch: 8})
 box('coat', 0, 17.2, -5.4, 5, 7, 2, {pitch: -8})
 bone('tail', 0, 22, 12.2)
 box('deer_flag', 0, 19.8, 13.5, 3, 5, 2, {pitch: -24})
 box('tuft:marble', 0, 16.6, 14.8, 0, 3, 3, {pitch: -24})

 // The neck leans forward in two joints so it can bow to the ground in a curve.
 bone('neck', 0, 20, -3.4)
 box('deer_neck', 0, 23, -5.1, 5, 8, 5, {pitch: -24})
 box('collar', 0, 21.7, -4.6, 6, 2, 6, {pitch: -24})
 box('pearl', 0, 20.4, -8, 1, 1, 1)
 bone('nape', 0, 26, -6.4, 'neck')
 box('deer_neck', 0, 28.6, -7.2, 4, 8, 4, {pitch: -12})
 bone('head', 0, 31, -7.6, 'nape')
 box('deer_face', 0, 33.1, -9.2, 7, 6, 7)
 box('deer_snout', 0, 31.6, -14.6, 4, 3, 5)
 box('nose', 0, 32.5, -16.9, 2, 1, 1)
 box('coat', 0, 30.6, -11.6, 5, 2, 3)
 for (const s of sides) {
  // Each eye wraps around the corner of the skull, so it shows from the front and the side.
  bone('eye_' + side(s), s * 3, 33, -11.6, 'head')
  box('deer_glance' + (s > 0 ? '' : ':r'), s * 2.7, 33.2, -12.5, 2, 3, 1)
  box('deer_glance', s * 3.3, 33.2, -11.25, 3, 3, 1, {yaw: -s * 90})
  bone('ear_' + side(s), s * 3, 34.6, -7.4, 'head')
  const tilt = {roll: s * 16, pivot: [s * 3, 34.6, -7.4]}
  box('deer_ear', s * 5.2, 34.9, -7.1, 4, 3, 1, tilt)
  box('deer_tip', s * 8.2, 35, -6.8, 3, 2, 1, tilt)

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
  box('deer_coat:50', s * 3.1, 16.4, 9, 3, 8, 6, {pitch: -12})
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
  p.turn('nape', 1.2 * wave(u, .2), 9 * look)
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
  p.turn('neck', -3 + 3 * wave(u, .22, 2), -1.2 * wave(u, .1))
  p.turn('nape', 2 * wave(u, .3, 2))
  p.turn('head', 3 - 4 * wave(u, .32, 2), 0, -1.4 * wave(u, .1))
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 7 * wave(u, .4, 2), -s * 5 * (1 + wave(u, .45, 2)) / 2)
  p.turn('tail', -5 + 5 * wave(u, .4, 2), 7 * wave(u, .15))
  pace(p, u, legs, {duty: .62, reach: 4.6, raise: 3, roll: 14})
 },
 graze(p, u) {
  // Bow to the grass, crop it twice, then snap up at a sound and listen.
  const down = stops(u, [[.03, 0], [.24, 1.05], [.29, 1], [.62, 1], [.71, -.12], [.76, .02], [.84, 0]])
  const wide = stops(u, [[.02, 0], [.16, 1], [.64, 1], [.76, 0]]), alert = hold(u, .66, .71, .85, .97)
  const bite = accent(u, .37, .05, .07) + accent(u, .51, .05, .07), chew = hold(u, .3, .36, .54, .6)
  p.move('heart', 0, -2.6 * wide * Math.max(0, down), .5 * wide)
  p.turn('heart', -13 * Math.max(0, down) + 2 * alert)
  p.turn('neck', -62 * down + 6 * alert - 3 * bite)
  p.turn('nape', -58 * down + 3 * alert)
  p.turn('head', 46 * down - 7 * bite + 4 * chew * wave(u, 0, 7), 5 * chew * wave(u, 0, 3) + 14 * hold(u, .76, .79, .88, .96), 0)
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, s * 22 * alert - s * 12 * down, s * 14 * alert - s * 10 * down)
   if (s > 0) p.turn('ear_right', 0, -30 * (accent(u, .44, .015, .03) + accent(u, .58, .015, .03)))
  }
  p.turn('tail', -40 * alert + 10 * down, 16 * wobble(u, .2, 6, 6))
  buds(p, i => 1 + .16 * hold(u, .3 + i * .03, .42 + i * .03, .62, .74))
  blink(p, eyes, u, [.2, .93], .025)
  for (const {bones, knee, front, s} of legs) {
   const lifted = front ? hold(u, .02, .07 + (s > 0 ? .03 : 0), .08 + (s > 0 ? .03 : 0), .16) + hold(u, .64, .69, .7, .76) : 0
   plant(p, bones, {knee, x: front ? s * 1.6 * wide : 0, z: front ? -1.6 * s * wide : 0, y: 1.2 * lifted})
  }
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .75), late = accent(u, .4, .35, .6)
  p.move('heart', 0, -.7 * k, 1.5 * k)
  p.turn('heart', 5 * k, 0, 3 * k)
  p.turn('neck', 13 * k)
  p.turn('nape', 9 * k)
  p.turn('head', -14 * late, 8 * late)
  for (const s of sides) p.turn('ear_' + side(s), 0, -s * 30 * k, -s * 16 * k)
  p.turn('tail', -34 * late)
  blink(p, eyes, u, [.3], .3)
  stand(p)
 },
 death(p, u) {
  // The front knees go first, the rump follows, the body leans over and the head sinks last.
  const start = accent(u, .07, .07, .1), kneel = ramp(u, .08, .32), sit = ramp(u, .27, .5), lean = ramp(u, .4, .6)
  const bow = stops(u, [[.12, 0], [.36, .3], [.5, .22], [.74, 1.03], [.79, .97], [.84, 1]])
  const jolt = accent(u, .5, .03, .08), rest = ramp(u, .58, .8)
  p.turn('heart', 5 * start - 19 * kneel * (1 - sit) - 1.5 * jolt, 0, 14 * lean)
  p.turn('neck', 10 * start - 74 * bow, -18 * rest)
  p.turn('nape', -36 * bow, 0, -16 * rest) // The neck lies level now, so a roll turns it sideways.
  p.turn('head', 8 * start + 102 * bow, 0, -18 * rest)
  for (const {bones: [leg, shin, hoof], front, s} of legs) {
   // The legs fold beside the body, so the belly itself comes to rest on the floor.
   if (front) {
    p.move(leg, 1.3 * s * sit)
    p.turn(leg, 20 * kneel + 42 * sit)
    p.turn(shin, -92 * kneel - 36 * sit)
    p.turn(hoof, -30 * kneel)
   } else {
    p.move(leg, 1.6 * s * sit, 0, -5.5 * sit)
    p.turn(leg, -54 * sit)
    p.turn(shin, 110 * sit)
    p.turn(hoof, -4 * sit)
   }
  }
  for (const s of sides) p.turn('ear_' + side(s), 0, -s * 14 * rest, -s * (18 * kneel + 4 * ramp(u, .72, .9)) + s * 8 * wobble(u, .76, 7, 12))
  p.turn('tail', 8 * sit - 14 * accent(u, .52, .04, .1), 14 * rest)
  buds(p, i => 1 - .3 * ramp(u, .55 + i * .06, .8 + i * .06))
  for (const name of eyes) p.grow(name, 1, 1 - .88 * ramp(u, .7, .8), 1)
  p.land(1, /heart|leg|shin|hoof/)
 }
}
