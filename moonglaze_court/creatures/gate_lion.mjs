import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, hold, stops, accent, wobble, ramp, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

export const id = 'gate_lion'

// Carved knobs: the ridge of each spiral catches the light and the groove falls into shadow.
// 3 is the lit ridge, 2 the ridge in shade, 1 the slope and 0 the groove.
const knobs = {
 3: ['131', '302', '120'],
 4: ['1331', '3002', '3022', '1200'],
 5: ['13331', '30002', '30302', '20022', '12001'],
 6: ['133321', '300002', '303302', '302002', '200221', '120011'],
 7: ['1333321', '3000002', '3033302', '3030202', '2020022', '2002201', '1200011']
}

export function paints({ramps, styles, cutouts, clamp, hash, flow, gilt, drawing}) {
 const {marble, cobalt, petal, gold, maw} = ramps
 const relief = {
  marble: [marble[3], marble[5], marble[6], marble[7]],
  cobalt: [cobalt[0], cobalt[2], cobalt[3], cobalt[5]],
  china: [cobalt[3], marble[5], marble[6], marble[7]]
 }
 return {
  // One carved curl on every face. The last word mirrors the spiral for the left side.
  lion_curl(f, tone = 'cobalt', hand = 0) {
   const {y, W, H, side} = f, n = Math.max(3, Math.min(7, W, H)), art = knobs[n]
   const flip = (hand === 'l') !== (side === 0), X = flip ? W - 1 - f.x : f.x
   const col = clamp(X * n / W - .2, n - 1), row = clamp(y * n / H - .2, n - 1)
   let step = Number(art[row][col])
   if (side === 5) step = Math.max(0, step - 1)
   return relief[tone][step]
  },
  // Flame hair that rises from a glaze root to pale tips, three texels to a lock.
  lion_flame: (f, tone = 'cobalt', tip = 'marble', dip = 28) => f.side === 4 ? styles.locks({...f, side: 5}, tip, tip, 0)
   : f.side === 5 ? styles.locks({...f, side: 4}, tone, tip, 0) : styles.locks({...f, y: f.H - 1 - f.y}, tone, tip, dip),
  // A bulging eyeball: white of the eye, a lit iris and an upright pupil under a dark lid.
  // The first column is the inner corner, where the lid hangs lowest.
  lion_eye: (f, hand = 0) => {
   const {side, x, y, W, H} = f
   if (side === 4) return cobalt[(y > H - 2 ? 1 : 2) + (hash(x, y >> 1, 3) > .6 ? 1 : 0)]
   if (side === 5) return cobalt[hash(x >> 1, y >> 1) > .5 ? 1 : 2]
   if (side !== 1) return y === 0 ? maw[0] : y === H - 1 ? cobalt[2] : marble[side === (hand === 'l' ? 2 : 0) ? 6 : 4]
   const c = ['kkkkk', 'kkIL7', '7IkI7', '7JkJ7', 'b7J7b'][Math.min(4, y)][hand === 'l' ? x : W - 1 - x] ?? 'k'
   return {k: maw[0], b: cobalt[2], H: ramps.glow[0], I: ramps.glow[2], J: ramps.glow[1], L: ramps.glow[5], 7: marble[7]}[c]
  },
  // The whisker pad: a painted grin line that climbs to the cheek, and three whisker spots.
  lion_pad: drawing({base: 'coat', faces: {
   front: `
    .....
    ..c.c
    .....
    .....`, sides: `
    ......
    .c.c..
    ......
    ......`
  }}),
  // Teeth over the dark of the mouth.
  lion_teeth: drawing({base: 'maw', faces: {front: `
   kk67776kk
   kkn6n6nkk
   kkkkkkkkk`, sides: `
   kkkk
   kkkk
   kkkk`}}),
  // The corner of the grin: a row of small teeth over the dark.
  lion_grin: drawing({base: 'maw', faces: {front: `
   67676
   nknkn`, sides: `
   767676
   nknknk`}}),
  // A round bell in two boxes: the wide one wears a rib, the tall one ends in the slit.
  lion_bell: drawing({base: 'brass', faces: {front: `
   .E.
   ...
   FEE
   .k.
   kkk`}}),
  lion_rib: drawing({base: 'brass', faces: {front: `
   .....
   FEEEC
   D...B`, sides: `
   ...
   EEE
   ...`}}),
  lion_haunch: drawing({base: 'coat', faces: {sides: `
   ...ddd...
   ..d...d..
   .d..d..d.
   .d.d.d.d.
   .d.c...c.
   ..c...cc.
   ...ccc..c`}}),
  lion_shoulder: drawing({base: 'coat', faces: {sides: `
   ..ddd..
   .d...d.
   .d.d.d.
   .c.c.c.
   ..c..c.
   ....c.c`}})
 }
}

export function model(creature) {
 const {bone, box, petal, ring, use} = creature(id, {
  story: 'Two lions once flanked the court gate. One still stands, and it guards every doorway it finds with a lotus on its brow.',
  role: 'Creature', health: 40, collision: {width: 1.2, height: 2.4}, yaw: .7, pitch: .22
 })
 // Tight waist and a round rump under one enamel saddle.
 bone('heart', 0, 15, 6, null)
 box('coat', 0, 16.6, 4, 10, 9, 13)
 box('plates', 0, 11.8, 3.5, 8, 2, 12)
 box('coat', 0, 16.2, 11.8, 12, 8, 8)
 box('coat', 0, 17, 12, 10, 11, 8)
 box('coat', 0, 17, 16.6, 6, 8, 2)
 box('inlay', 0, 21.3, 4, 9, 1, 9)
 for (const s of sides) {
  box('coat', s * 5.2, 18.2, 12, 4, 4, 8, {roll: -s * 30})
  box('coat', s * 4.4, 16.4, 15.8, 4, 7, 3, {yaw: s * 34})
  box('inlay', s * 5.7, 17.4, 4, 1, 8, 9, {roll: s * 7})
  box('brass', s * 6.3, 13, 4, 1, 1, 9, {roll: s * 7})
 }

 // A deep round chest: a bevel over each shoulder, a prow of a breast with turned flanks,
 // and one carved curl on each side of the bell.
 bone('chest', 0, 17, 0)
 box('coat', 0, 17.2, -5.3, 12, 12, 8)
 box('coat', 0, 16.4, -5, 14, 7, 8)
 box('coat', 0, 16.8, -9.8, 9, 9, 3)
 box('coat', 0, 16.4, -11.4, 6, 7, 2)
 box('plates', 0, 11, -6, 8, 2, 8)
 box('collar', 0, 20.4, -11.4, 11, 3, 2)
 for (const s of sides) {
  box('coat', s * 6.2, 18.4, -5.2, 3, 4, 7, {roll: -s * 34})
  box('coat', s * 4.4, 16.6, -9.6, 4, 8, 3, {yaw: -s * 34})
  box('lion_curl:cobalt' + (s > 0 ? ':l' : ''), s * 3.6, 15.4, -12.3, 4, 4, 2, {yaw: -s * 16, roll: s * 14})
  box('collar', s * 6.4, 20.8, -7.6, 2, 3, 9, {pitch: -8, yaw: s * 8})
 }

 // The bell lies flat on the breast, above the chest line.
 bone('bell', 0, 18.4, -12.2, 'chest')
 box('brass', 0, 17.2, -12.7, 2, 3, 1)
 box('lion_rib', 0, 13.7, -13.4, 5, 3, 3)
 box('lion_bell', 0, 13.7, -13.8, 3, 5, 3)

 // Tiers of curls: small and dark around the face, large and pale behind it, dark again down the nape.
 bone('neck', 0, 21, -5, 'chest')
 box('glaze', 0, 25.5, -6.5, 12, 12, 7)
 box('lion_curl:cobalt', 0, 27.4, 1.4, 5, 5, 4)
 box('lion_curl:cobalt', 0, 23.4, 1.8, 4, 4, 3)
 curls(5, -1.3, 7.4, 6.9, 26.5, [-105, -63, -21, 21, 63, 105], 'cobalt')

 bone('head', 0, 25, -9, 'neck')
 box('coat', 0, 28.4, -14, 12, 10, 9)
 box('coat', 0, 26.4, -14, 14, 6, 7)
 // Broad nose with nostril wings on a short bridge.
 box('coat', 0, 28, -19.4, 4, 5, 3)
 box('nose', 0, 26.2, -22.6, 5, 3, 3)
 for (const s of sides) box('nose', s * 3, 25.6, -22, 2, 2, 3, {roll: s * 12})
 // Whisker pads over a wide grin that turns up into the cheeks.
 box('lion_teeth', 0, 21.4, -20.8, 9, 3, 4)
 box('nose', 0, 24.3, -23.4, 1, 3, 1)
 for (const s of sides) {
  const hand = s > 0 ? ':l' : ''
  box('lion_pad', s * 3, 24.4, -20.6, 5, 4, 6, {roll: s * 10, yaw: -s * 8})
  box('lion_grin', s * 5.7, 23, -18.9, 5, 2, 6, {roll: s * 38, yaw: -s * 12})
  box('ivory', s * 3.5, 21.4, -23, 1, 3, 1, {roll: s * 6})
  box('coat', s * 6.6, 25.4, -16.6, 3, 4, 4, {roll: s * 14})
  box('lion_curl:cobalt' + hand, s * 7.4, 22.4, -15.6, 4, 4, 4, {roll: s * 20})
 }
 // The lotus stands in a gilt cup on the crown.
 box('brass', 0, 33.6, -15.4, 6, 2, 5)
 box('glaze', 0, 34.8, -15.4, 4, 1, 4)
 bone('lotus', 0, 35, -15.4, 'head')
 ring(0, 35, -15.4, 1.4, 6, 0, 46, 4, 4, 0)
 ring(0, 35, -15.4, .9, 5, 30, 20, 3, 5, 2)
 box('pearl', 0, 37.4, -15.4, 2, 5, 2, {yaw: 45})
 for (const s of sides) {
  const n = side(s), hand = s > 0 ? ':l' : ''
  bone('eye_' + n, s * 4, 28.4, -18.6, 'head')
  box('lion_eye' + hand, s * 4.2, 28.2, -19.2, 5, 5, 4, {yaw: -s * 16})
  bone('brow_' + n, s * 3.4, 31, -18.6, 'head')
  box('locks:cobalt:marble:0', s * 3.9, 31.6, -19, 6, 2, 4, {roll: s * 15, yaw: -s * 14})
  box('lion_curl:cobalt' + hand, s * 6.8, 33.4, -17.6, 4, 4, 3, {roll: s * 15, yaw: -s * 14})
  bone('ear_' + n, s * 6.6, 33, -12.4, 'head')
  box('coat', s * 8.6, 34.4, -12.6, 5, 4, 2, {roll: s * -24})
  box('blush', s * 8.7, 34.2, -13.5, 3, 2, 1, {roll: s * -24})
 }
 bone('jaw', 0, 21.4, -15, 'head')
 box('coat', 0, 19.6, -18.8, 9, 2, 6)
 box('coat', 0, 19, -18.4, 7, 2, 7)
 box('blush', 0, 20.8, -18.6, 5, 1, 5)
 for (const s of sides) {
  box('ivory', s * 2.1, 21.2, -22.4, 1, 2, 1)
  box('lion_curl:cobalt' + (s > 0 ? ':l' : ''), s * 3.2, 17.7, -18.4, 3, 3, 4, {roll: s * 14})
 }
 box('lion_curl:marble', 0, 17.6, -19.4, 3, 3, 4)

 bone('mane', 0, 27, -9, 'head')
 curls(4, -10.8, 8, 7.9, 27.4, [-116, -87, -58, -29, 0, 29, 58, 87, 116], 'cobalt')
 curls(6, -6.8, 10.5, 10, 27.2, [-108, -54, 0, 54, 108], 'china')
 curls(5, -6.4, 9.9, 9.2, 27.2, [-81, -27, 27, 81], 'china')

 for (const s of sides) {
  const n = side(s), hand = s > 0 ? ':l' : ''
  bone('leg_front_' + n, s * 6, 16, -6, 'chest')
  box('coat', s * 6.3, 13.2, -6.2, 5, 9, 6)
  box('lion_shoulder', s * 6.7, 14.4, -6.2, 6, 7, 8, {roll: -s * 6})
  box('coat', s * 6.3, 9.3, -6.6, 5, 4, 5)
  box('lion_curl:cobalt' + hand, s * 6.6, 11.2, -2.6, 3, 4, 3)
  bone('shin_front_' + n, s * 6.2, 8.5, -7, 'leg_front_' + n)
  box('coat', s * 6.2, 5.5, -6.8, 4, 6, 4)
  box('collar', s * 6.2, 4.4, -6.8, 5, 2, 5)
  bone('foot_front_' + n, s * 6.2, 2.5, -6.4, 'shin_front_' + n)
  paw(s * 6.2, -7)

  bone('leg_rear_' + n, s * 5.6, 15, 12)
  box('coat', s * 6, 14, 12.6, 5, 10, 6)
  box('lion_haunch', s * 6.5, 14.2, 12, 6, 8, 10, {roll: -s * 5})
  box('coat', s * 6, 9.2, 13.8, 4, 3, 4)
  bone('shin_rear_' + n, s * 6, 8, 14, 'leg_rear_' + n)
  box('coat', s * 6, 5.5, 13.6, 4, 6, 4)
  box('collar', s * 6, 4.4, 13.6, 5, 2, 5)
  box('lion_curl:cobalt' + hand, s * 6, 7, 16.4, 3, 3, 2)
  bone('foot_rear_' + n, s * 6, 2.5, 12.8, 'shin_rear_' + n)
  paw(s * 6, 12.2)
 }
 function paw(x, z) {
  box('coat', x, 1.6, z, 6, 3, 6)
  for (const i of [-1, 0, 1]) box('paw', x + i * 2.2, 1.1, z - 3.5 + Math.abs(i) * .5, 2, 2, 3)
 }

 // A flame of curls on a jointed tail.
 bone('tail_0', 0, 19.5, 15.5)
 box('coat', 0, 21, 17.4, 4, 4, 5, {pitch: -40})
 for (const s of sides) box('lion_curl:cobalt' + (s > 0 ? ':l' : ''), s * 3, 22, 15.4, 4, 4, 4, {roll: s * -16})
 bone('tail_1', 0, 22.6, 19, 'tail_0')
 box('coat', 0, 24.8, 19.8, 3, 5, 4, {pitch: 8})
 bone('tail_2', 0, 26.8, 19.6, 'tail_1')
 box('lion_flame', 0, 30, 19.8, 5, 7, 5)
 for (const s of sides) {
  box('lion_curl:cobalt' + (s > 0 ? ':l' : ''), s * 3.8, 29, 19.8, 4, 4, 4, {roll: -s * 14})
  box('lion_flame', s * 3.8, 32.6, 19.8, 3, 5, 3, {roll: -s * 18})
 }
 box('lion_curl:cobalt', 0, 28.6, 22.6, 4, 4, 3)
 bone('tail_3', 0, 33, 19.6, 'tail_2')
 box('lion_flame', 0, 34.6, 19.4, 4, 5, 4, {pitch: 6})
 box('lion_flame:marble:marble:0', 0, 38, 18.8, 2, 3, 2, {pitch: 14})

 function curls(size, z, rx, ry, cy, angles, tone, lean = 1.4) {
  for (const angle of angles) {
   const a = angle * Math.PI / 180, hand = angle > 0 ? ':l' : ''
   box('lion_curl:' + tone + hand, rx * Math.sin(a), cy + ry * Math.cos(a), z + lean * Math.cos(a), size, size, size - 1, {roll: -angle, pitch: lean * 5})
  }
 }
}

const paws = sides.flatMap(s => [['front', 1, s > 0 ? .25 : .75], ['rear', -1, s > 0 ? 0 : .5]].map(([name, knee, delay]) => (
 {key: name + '_' + side(s), bones: ['leg', 'shin', 'foot'].map(part => part + '_' + name + '_' + side(s)), delay, knee})))
const eyes = sides.map(s => 'eye_' + side(s))
// Put every paw on its place, with offsets such as {front_left: {y: 2, z: -3}}. Call it last.
function stand(p, moves = {}) {
 for (const {key, bones, knee} of paws) plant(p, bones, {knee, ...moves[key]})
}
// The tail bends as one plume: each joint follows the one below it a beat later.
function plume(p, bend, sway) {
 for (let i = 0; i < 4; i++) p.turn('tail_' + i, bend(i * .05) * [1, .8, .7, .8][i], 0, sway(i * .07) * [.6, .8, 1, 1.2][i])
}
const crouch = -.3 // Knees stay a little bent.

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'walk', length: 1.05, loop: true, stride: strideLength(5.6, .64)},
  {key: 'rear', length: 2.8, gesture: true}, {key: 'pounce', length: 2, trigger: true}, hit(), death(2.6)
 ],
 // A statue that is awake: it holds still, looks over one shoulder, flicks an ear and faces the gate again.
 idle(p, u) {
  const look = t => stops(t, [[.12, 0], [.3, 1], [.54, 1], [.7, -.3], [.82, -.3], [.98, 0]])
  const chest = breath(u), turn = look(u), late = look(u - .035) - turn
  p.move('heart', .3 * turn, crouch - .1 + .15 * chest)
  p.move('chest', 0, .3 * chest)
  p.turn('neck', 1.2 * chest, 7 * turn, 1.5 * turn)
  p.turn('head', -1.5 * chest + 2 * Math.abs(turn), 13 * turn, -3 * turn)
  p.turn('mane', 0, 5 * late, 6 * late)
  p.grow('mane', 1 + .015 * chest, 1 + .015 * chest, 1)
  p.turn('lotus', 0, 0, 5 * late)
  p.turn('ear_left', 0, 0, -16 * accent(u, .42, .025, .07) - 10 * accent(u, .52, .02, .06))
  p.turn('ear_right', 0, 0, 14 * accent(u, .78, .025, .07))
  for (const n of ['left', 'right']) p.move('brow_' + n, 0, .4 * hold(u, .3, .36, .5, .58))
  p.turn('bell', 1.5 * chest, 0, 2 * wave(u, .1))
  plume(p, d => 5 * (wave(u, d) - wave(0, d)) - 4 * hold(u - d, .5, .62, .7, .9), d => 7 * (wave(u, d) - wave(0, d)))
  blink(p, eyes, u, [.2, .62])
  stand(p)
 },
 // A slow strut: the shoulders roll over the standing foreleg and the head stays level.
 walk(p, u) {
  const beat = wave(u, .16, 2), sway = wave(u, .05)
  p.move('heart', .7 * sway, -1.1 + .4 * beat)
  p.turn('heart', 1.2 * wave(u, .1, 2), 2.5 * wave(u, .1), 2 * sway)
  p.turn('chest', -1 * wave(u, .1, 2), -3.5 * wave(u, .12), 3 * wave(u, .08))
  p.turn('neck', 4 + 1.6 * wave(u, .24, 2), .8 * wave(u, .12), -3 * wave(u, .1))
  p.turn('head', -2 - 1.6 * wave(u, .2, 2), 0, -2 * wave(u, .12))
  p.turn('mane', 2 * wave(u, .36, 2), 0, 1.6 * wave(u, .3))
  p.turn('lotus', 2 * wave(u, .4, 2), 0, 2 * wave(u, .36))
  p.turn('bell', 5 + 6 * wave(u, .34, 2), 0, 7 * wave(u, .26))
  plume(p, d => -6 + 5 * wave(u, .3 + d, 2), d => 9 * wave(u, .2 + d))
  for (const {bones: [hip], delay} of paws) p.move(hip, 0, .5 * wave(u + delay, .07))
  pace(p, u, paws, {duty: .64, reach: 5.6, raise: 1.7, roll: 15})
 },
 // It gathers, rises on its hind legs, roars at the top and comes down with its whole weight.
 rear(p, u) {
  const gather = hold(u, 0, .11, .14, .24), up = u < .6 ? stops(u, [[.13, 0], [.31, 1.05], [.38, 1]]) : 1 - drop(u, .6, .69)
  const roar = hold(u, .3, .36, .54, .62), slam = accent(u, .72, .035, .2), beat = roar * wave(u, .36, 9)
  const tilt = 43 * up - 5 * gather - 4 * slam, a = tilt * Math.PI / 180
  p.turn('heart', tilt)
  p.move('heart', 0, crouch - 1.4 * gather + (6 * Math.sin(a) - .9) * up - 1.5 * slam, 1.4 * gather + 3.2 * up - .6 * slam)
  p.turn('neck', -8 * up - 6 * gather + 6 * roar - 8 * slam)
  p.turn('head', -20 * up + 9 * gather + 8 * roar + 5 * slam, 5 * beat, 4 * beat)
  p.turn('jaw', -22 * roar - 6 * accent(u, .7, .02, .1))
  p.turn('mane', 5 * roar - 9 * accent(u, .73, .04, .16) + 7 * wobble(u, .69, 5, 9), 0, 4 * roar * wave(u, .4, 9))
  p.grow('mane', 1 + .05 * roar, 1 + .05 * roar, 1)
  p.turn('lotus', -8 * accent(u, .73, .03, .14) + 6 * wobble(u, .7, 6, 9))
  for (const s of sides) {
   p.move('brow_' + side(s), 0, .7 * roar - .4 * gather)
   p.turn('ear_' + side(s), 0, 0, s * (14 * roar + 10 * slam))
  }
  p.turn('bell', 1.5 * gather - 5 * up + 22 * accent(u, .73, .04, .12) + 12 * wobble(u, .74, 6, 8))
  plume(p, d => 7 * hold(u - d, .02, .12, .16, .26) - 12 * hold(u - d, .16, .34, .56, .7) + 9 * accent(u - d, .74, .05, .11), d => 11 * roar * wave(u, .1 + d, 4))
  const paw = s => ({y: Math.max(0, (13 + (s > 0 ? 2.6 : 0) + 1.2 * roar * wave(u, s > 0 ? .1 : .16, 5)) * up), z: (s > 0 ? -2.6 : -.6) * up, toe: -34 * up, x: -s * .5 * up})
  stand(p, {front_left: paw(1), front_right: paw(-1)})
 },
 // Low stalk, two shifts of the haunches, a stretched leap onto the forepaws, then it backs into place.
 pounce(p, u) {
  const sink = hold(u, 0, .16, .3, .37), wag = hold(u, .14, .18, .28, .32) * wave(u, .15, 7)
  const land = accent(u, .57, .04, .16), air = hold(u, .32, .43, .47, .56)
  const far = stops(u, [[.02, 0], [.16, 1.2], [.29, 1.5], [.31, 1.5]]) + (u > .31 ? -13.5 * ramp(u, .31, .56) : 0) + 12 * ramp(u, .66, .97)
  p.move('heart', 1.1 * wag, crouch - 2.3 * sink + 8.4 * air - 2.05 * land - .3 * hold(u, .62, .7, .9, 1), far)
  p.turn('heart', stops(u, [[0, 0], [.16, -7], [.3, -8], [.39, 20], [.47, 2], [.56, -14], [.68, 2], [.78, 0]]), 4 * wag, -3 * wag)
  p.turn('neck', stops(u, [[0, 0], [.16, -8], [.3, -9], [.4, 4], [.5, 2], [.58, -8], [.7, 2], [.84, 0]]))
  p.turn('head', stops(u, [[0, 0], [.16, 13], [.3, 14], [.4, -9], [.5, 2], [.58, 11], [.7, -2], [.84, 0]]), -3 * wag)
  p.turn('jaw', -24 * hold(u, .33, .4, .54, .62))
  p.turn('mane', -8 * hold(u, .34, .42, .5, .57) + 5 * accent(u, .6, .04, .14) + 4 * wobble(u, .62, 6, 9), 0, 4 * wag)
  p.turn('lotus', 7 * air - 9 * accent(u, .6, .03, .12))
  for (const s of sides) {
   p.move('brow_' + side(s), 0, -.4 * sink)
   p.turn('ear_' + side(s), 0, 0, s * (12 * sink + 16 * air))
  }
  p.turn('bell', 8 * sink - 4 * air + 26 * accent(u, .59, .03, .12) + 10 * wobble(u, .62, 6, 8))
  plume(p, d => 8 * hold(u - d, .02, .16, .28, .36) - 5 * hold(u - d, .3, .42, .48, .58) + 13 * hold(u - d, .5, .6, .64, .8), d => 9 * hold(u - d, .12, .18, .28, .34) * wave(u, .15 + d, 7))
  // Each paw leaves, flies and lands on its own time, then steps back in diagonal pairs.
  const step = (from, to) => Math.sin(Math.PI * Math.max(0, Math.min(1, (u - from) / (to - from)))) ** 2
  const foot = (fore, first, s) => {
   const [off, on] = fore ? [.32, .55 + s * .008] : [.41, .65 + s * .008]
   const back = first ? 6.5 * ramp(u, .68, .77) + 5.5 * ramp(u, .87, .96) : 12 * ramp(u, .775, .87)
   const hop = first ? step(.68, .77) + step(.87, .96) : step(.775, .87)
   return {z: -12 * ramp(u, off, on) + back + (fore ? -8 * step(off, on - .03) : 9 * step(off, .58)), y: (fore ? 11.5 * step(off, on) : 8 * step(off, .58) + 2.6 * step(.5, on)) + 1.6 * hop, toe: (fore ? 8 : -56) * step(off, on - .02) - 10 * hop}
  }
  stand(p, {front_left: foot(1, 1, 1), rear_right: foot(0, 1, -1), front_right: foot(1, 0, -1), rear_left: foot(0, 0, 1)})
 },
 hit(p, u) {
  const k = accent(u, .2, .2, .75), late = accent(u, .38, .24, .6)
  p.move('heart', .8 * k, crouch - .8 * k, 1.6 * k)
  p.turn('heart', 3 * k, -3 * k, 3 * k)
  p.turn('neck', 5 * k, 6 * k, -4 * k)
  p.turn('head', 7 * k, 12 * k, -7 * k)
  p.turn('jaw', -15 * k)
  p.turn('mane', 6 * late - 4 * k, 0, 6 * late)
  p.turn('lotus', 7 * late, 0, -6 * late)
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * 18 * k)
   p.move('brow_' + side(s), 0, -.5 * k)
   p.grow('eye_' + side(s), 1, 1 - .45 * k, 1)
  }
  p.turn('bell', 12 * late, 0, -8 * late)
  plume(p, d => 9 * accent(u - d, .35, .25, .55), d => -8 * accent(u - d, .35, .25, .55))
  stand(p, {front_right: {y: 1.4 * k, z: 1.2 * k, toe: -12 * k}})
 },
 // It becomes a statue again: a stagger, the forelegs give way, the haunches follow, and the head
 // comes to rest on the paws like a guardian that lies before its gate.
 death(p, u) {
  const jolt = accent(u, .05, .05, .14), swerve = stops(u, [[0, 0], [.1, -1.3], [.24, .9], [.38, 0]])
  const front = .45 * ramp(u, .12, .24) + .55 * drop(u, .28, .42), rear = drop(u, .4, .56), thud = accent(u, .57, .015, .1)
  const rest = ramp(u, .6, .8), tilt = -16 * (front - rear) + 5 * jolt
  p.turn('heart', tilt, 0, -1.8 * swerve)
  p.move('heart', swerve, crouch * (1 - rear) - 2.9 * front - 5.1 * rear + .5 * accent(u, .61, .03, .05), .8 * jolt)
  p.turn('neck', 6 * jolt + 8 * front * (1 - rest) - 15 * rest, 0, 2 * swerve)
  p.turn('head', 8 * jolt + 6 * front * (1 - rest) + 6 * rest - 5 * thud * (1 - rest) + 2 * accent(u, .82, .03, .08), 0, 3 * swerve)
  p.turn('jaw', -14 * jolt - 7 * thud)
  p.turn('mane', -6 * jolt - 7 * thud + 4 * wobble(u, .57, 5, 9) - 3 * rest)
  p.turn('lotus', -7 * thud + 5 * wobble(u, .57, 5, 9))
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * (16 * jolt + 14 * rest))
   p.move('brow_' + side(s), 0, -.8 * ramp(u, .72, .84))
   p.grow('eye_' + side(s), 1, 1 - .3 * jolt - .85 * ramp(u, .72, .84), 1)
  }
  p.turn('bell', 10 * jolt + 16 * front)
  plume(p, d => 8 * accent(u - d, .06, .05, .16) , d => 5 * ramp(u - d, .5, .8))
  // The plume wilts from the root and drapes behind the haunches.
  for (const [i, bend] of [50, 50, 24, -4].entries()) p.turn('tail_' + i, bend * (ramp(u, .5 + i * .03, .76 + i * .03) + .07 * wobble(u, .76 + i * .03, 6, 14)))
  for (const s of sides) {
   p.move('leg_front_' + side(s), s * 1.2 * front)
   p.move('leg_rear_' + side(s), s * 1.4 * rear)
  }
  const fore = s => {
   const go = ramp(u, .1 + (s > 0 ? .06 : 0), .4)
   return {z: -11.5 * go, x: s * 2 * go, y: .9 * Math.sin(Math.PI * go) ** 2}
  }
  // The hind paws slide out just fast enough to keep the legs long under the sinking haunches.
  const tall = 12.2 - 1.25 * front - 6.75 * rear, long = 12.4 - 1.2 * front * (1 - rear) + .2 * rear
  const out = Math.sqrt(Math.max(0, long * long - tall * tall)) + .8
  const hind = s => {
   const go = ramp(u, .3 + (s > 0 ? .02 : 0), .44 + (s > 0 ? .02 : 0))
   return {z: -out * go, x: s * 2.4 * go, y: .9 * Math.sin(Math.PI * go) ** 2, turn: -s * 10 * rear}
  }
  stand(p, {front_left: fore(1), front_right: fore(-1), rear_left: hind(1), rear_right: hind(-1)})
 }
}
