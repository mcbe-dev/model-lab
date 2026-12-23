import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, ramp, stops, accent, wobble, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'

const {sin, cos, PI, max, min} = Math
export const id = 'moon_fox'

// Cobalt back over a white belly, a mask, and the phases of the moon along the brush.
export const paints = ({drawing, styles, ramps, cutouts, flow, hash}) => ({
 fox_coat(f, line = 55) {
  if (f.side > 3) return styles.coat(f, f.side === 4 ? 'cobalt' : 'marble')
  const edge = f.H * line / 100 + (hash(f.x >> 1, f.side, f.W + f.H) - .5) * 2.6
  if (f.y > edge) return styles.coat(f, 'marble')
  return f.y > edge - 1 ? ramps.petal[2] : styles.coat(f, 'cobalt')
 },
 // The brush pales towards its tip in ragged locks.
 fox_tip(f) {
  const [along, across] = flow(f), edge = 1 + (across % 3 === 1 ? 1.4 : 0) + hash(across >> 1, f.side) * 1.2
  return along < edge ? styles.coat(f, 'cobalt') : along < edge + 1 ? ramps.petal[4] : styles.coat(f, 'marble')
 },
 fox_face: drawing({
  base: 'coat:cobalt',
  faces: {
   front: `
    dd7ee7dd
    deeeeeed
    ceeddeec
    7cdeedc7
    67ceec76
    667cc766
    56666665`,
   sides: `
    eeddddd
    ddddddc
    dddcddc
    ddccccc
    7dcccdb
    67ddccb
    5667ddb`
  }
 }),
 fox_snout: drawing({base: 'coat', faces: {
  top: `
   deed
   dccd
   7cc7`,
  sides: `
   cdd
   7cc
   677
   566`
 }}),
 fox_muzzle: drawing({base: 'coat', faces: {
  top: `
   7c7
   7c7
   7b7`,
  sides: `
   777
   k66`,
  front: `
   777
   kbk`
 }}),
 fox_ear: drawing({base: 'coat', faces: {front: `
   ds
   7v
   67
   67
   56`}}),
 fox_eye_r: drawing({base: 'coat:cobalt', faces: {front: `
   dkk
   LkI
   dIJ`}}),
 fox_eye_l: drawing({base: 'coat:cobalt', faces: {front: `
   kkd
   ILk
   JId`}}),
 // The phases are porcelain white, so only the stolen light at the tip glows.
 fox_crescent: drawing({base: 'coat:cobalt', faces: {sides: `
   ........
   ..677...
   .67...s.
   .67.....
   ..677...
   ......s.`, top: `
   ......
   .s....
   ..77..
   .76...
   .76...
   ..77..
   ....s.
   ......`}}),
 fox_full: drawing({base: 'coat:cobalt', faces: {sides: `
   ........
   ..5777..
   .577677.
   .776777.
   .577767.
   ..5777..
   .s......`, top: `
   .......
   .......
   ..777..
   .77677.
   .76777.
   .77767.
   ..777..
   .......`}})
})

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A fox that stole a drop of moonlight from the pool and hid it in the tip of its tail. The court has let it keep the light.',
  role: 'Creature', health: 16, collision: {width: .7, height: 1.2}, yaw: .8, pitch: .22
 })
 bone('heart', 0, 12.4, 1, null)
 box('fox_coat:56', 0, 12, -2.4, 6, 7, 7)
 box('fox_coat:64', 0, 12.4, 3.4, 5, 5, 8)
 // White bib with loose locks over the breast.
 box('locks:marble:marble:0', 0, 11, -5.8, 4, 6, 2, {pitch: -14})
 box('tuft:marble', 0, 8.6, -5.9, 0, 3, 4, {yaw: 90})
 bone('rump', 0, 12.6, 5)
 box('fox_coat:62', 0, 12.3, 8.3, 6, 6, 7, {pitch: 4})

 bone('neck', 0, 14.2, -4.5)
 box('fox_coat:60', 0, 16, -6.4, 4, 5, 6, {pitch: 36})
 bone('head', 0, 18, -8, 'neck')
 box('fox_face', 0, 19.8, -9.8, 8, 7, 7)
 box('fox_snout', 0, 18, -14.2, 4, 4, 3)
 box('fox_muzzle', 0, 18.1, -16.7, 3, 2, 3)
 box('coat', 0, 16.6, -15.4, 2, 1, 4)
 box('nose', 0, 18.9, -18, 2, 1, 1)
 for (const s of sides) {
  // Cheek ruffs flare out and back behind the jaw.
  box('coat', s * 3.5, 17.4, -9.4, 2, 3, 4, {yaw: s * 20, roll: s * 16})
  box('coat', s * 4.3, 17, -7.4, 1, 2, 3, {yaw: s * 32, roll: s * 20})
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.3, 20.4, -13.2, 'head')
  box(s > 0 ? 'fox_eye_r' : 'fox_eye_l', s * 2.3, 20.7, -13.1, 3, 3, 1)
 }
 for (const s of sides) {
  // Each step leans a little further, so no two faces of an ear share a plane.
  const tilt = more => ({roll: -s * (13 + more), pivot: [s * 2.4, 22.6, -8.6]})
  bone('ear_' + side(s), s * 2.4, 22.6, -8.6, 'head')
  box('coat:cobalt', s * 2.4, 24.2, -8.6, 4, 4, 2, tilt(0))
  box('coat:cobalt', s * 2.6, 27, -8.2, 3, 3, 2, tilt(2))
  box('glaze', s * 2.9, 29, -8.2, 2, 2, 1, tilt(4))
  box('fox_ear', s * 2.5, 25, -9.35, 2, 5, 1, tilt(1))
 }

 // The brush: each segment starts inside the last, swells, then tapers to the light.
 let at = [13.6, 10.4], parent = 'rump'
 for (const [i, [length, w, d, rise, paint]] of [
  [4, 4, 6, 6, 'coat:cobalt'], [6, 6, 8, 30, 'fox_crescent'], [6, 7, 8, 54, 'fox_full'], [4, 5, 5, 70, 'fox_tip']
 ].entries()) {
  const a = rise * PI / 180, dy = sin(a), dz = cos(a), on = far => [at[0] + dy * far, at[1] + dz * far]
  bone('tail_' + i, 0, ...at, parent)
  parent = 'tail_' + i
  const [y, z] = on(length / 2)
  box(paint, 0, y, z, w, w, d, {pitch: -rise})
  if (i === 3) box('pearl', 0, ...on(length + 1.4), 4, 4, 4, {pitch: -rise})
  at = on(length)
 }

 for (const s of sides) {
  const n = side(s)
  bone('leg_front_' + n, s * 2.3, 12.4, -4.2)
  box('coat:cobalt', s * 2.6, 10, -3, 3, 6, 4, {pitch: -20})
  bone('shin_front_' + n, s * 2.3, 7.6, -2, 'leg_front_' + n)
  box('coat:cobalt', s * 2.4, 4.9, -2.7, 2, 7, 2, {pitch: 13})
  bone('paw_front_' + n, s * 2.3, 2.1, -3.4, 'shin_front_' + n)
  box('paw:cobalt', s * 2.4, 1, -4, 3, 2, 4)
  bone('leg_rear_' + n, s * 2.4, 12.4, 8, 'rump')
  box('coat:cobalt', s * 2.7, 10.3, 9, 3, 6, 6, {pitch: -14})
  box('coat:cobalt', s * 2.6, 7.2, 10.3, 2, 4, 3, {pitch: -26})
  bone('shin_rear_' + n, s * 2.4, 6.2, 11, 'leg_rear_' + n)
  box('coat:cobalt', s * 2.4, 4.3, 10, 2, 6, 2, {pitch: 28})
  bone('paw_rear_' + n, s * 2.4, 2.1, 8.8, 'shin_rear_' + n)
  box('paw:cobalt', s * 2.4, 1, 8.2, 3, 2, 4)
 }
}

const brush = ['tail_0', 'tail_1', 'tail_2', 'tail_3'], eyes = ['eye_right', 'eye_left']
const leg = (name, s) => ({
 bones: ['leg_', 'shin_', 'paw_'].map(part => part + name + '_' + side(s)), knee: -1, s, rear: name === 'rear',
 delay: (name === 'rear') === s > 0 ? 0 : .5, x: -s
})
const legs = sides.flatMap(s => [leg('front', s), leg('rear', s)])
const stand = (p, front = {}, rear = front) => {
 for (const l of legs) plant(p, l.bones, {knee: -1, ...(l.rear ? rear : front)})
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true, stride: strideLength(4.2, .5)},
  {key: 'pounce', length: 2, gesture: true}, hit(), death(2.2)
 ],
 idle(p, u) {
  // Weight drifts over planted paws. The fox steals one long look over its shoulder.
  const glance = hold(u, .34, .42, .6, .7)
  p.move('heart', .35 * wave(u, .1), -.25 + .22 * wave(u, 0, 2), 0)
  p.turn('heart', .8 * wave(u, .05, 2), 0, 1.2 * wave(u, .1))
  p.turn('rump', 0, 3 * wave(u, .2))
  p.turn('neck', -2 * wave(u, .1, 2) - 4 * glance, -22 * glance)
  p.turn('head', 1.5 * wave(u, .18, 2) + 3 * glance, -34 * glance, -9 * glance)
  p.turn('ear_right', -14 * accent(u, .16, .03, .07), 26 * accent(u, .16, .03, .1))
  p.turn('ear_left', -14 * accent(u, .82, .03, .07), -26 * accent(u, .82, .03, .1))
  for (const s of sides) p.turn('ear_' + side(s), 0, -8 * glance)
  brush.forEach((name, i) => p.turn(name, 2.5 * wave(u, .1 + i * .1), (4 + 2.5 * i) * wave(u, i * .1)))
  blink(p, eyes, u, [.33, .64, .95], .025)
  stand(p)
 },
 walk(p, u) {
  // A stealthy trot on one line: low steady head, the brush streaming behind.
  p.move('heart', 0, -.8 + .45 * wave(u, .12, 2), 0)
  p.turn('heart', 1.2 * wave(u, .3, 2), 3 * wave(u, .02), 2 * wave(u, .1))
  p.turn('rump', 0, -6 * wave(u, .02), -2 * wave(u, .1))
  p.turn('neck', -20 - 2 * wave(u, .2, 2), -2 * wave(u, .02))
  p.turn('head', 17 + 2 * wave(u, .32, 2), -1.5 * wave(u, .02))
  for (const s of sides) p.turn('ear_' + side(s), 9 + 4 * wave(u, .4, 2))
  brush.forEach((name, i) => p.turn(name, [16, 7, 4, 2][i] + 3.5 * wave(u, .2 + i * .13, 2), (3 + 2.5 * i) * wave(u, .1 + i * .13)))
  pace(p, u, legs, {duty: .5, reach: 4.2, raise: 1.8, roll: 14})
 },
 pounce(p, u) {
  // The mouse jump: freeze, wiggle, a high arc, a nose dive that holds, and a hop back.
  const air = max(0, min(1, (u - .35) / .23)), arc = 4 * air * (1 - air)
  const back = max(0, min(1, (u - .77) / .13)), hop = 4 * back * (1 - back)
  const crouch = ramp(u, .06, .22) * (1 - ramp(u, .33, .38)), dive = ramp(u, .5, .59) * (1 - ramp(u, .75, .85))
  const wiggle = hold(u, .13, .17, .28, .33) * wave(u, .02, 5), away = air - smooth(back)
  const fly = ramp(u, .35, .4) * (1 - ramp(u, .52, .58))
  p.move('heart', 0, -3 * crouch + 9.5 * arc - 1.6 * dive + 2.6 * hop - .7 * accent(u, .92, .03, .08), -7 * away)
  p.turn('heart', -9 * crouch + 26 * fly * (1 - ramp(u, .43, .5)) - 34 * dive + 8 * hop, 2 * wiggle)
  p.turn('rump', 4 * crouch, 13 * wiggle, 8 * wiggle)
  p.turn('neck', -14 * crouch - 13 * dive + 6 * fly, -2 * wiggle)
  p.turn('head', 20 * crouch - 4 * dive + 5 * accent(u, .66, .03, .06), -6 * wiggle)
  for (const s of sides) p.turn('ear_' + side(s), 10 * crouch - 26 * fly - 12 * dive - 30 * hop + 14 * wobble(u, .9, 9, 30), s * 16 * accent(u, .7, .02, .05))
  const up = ramp(u, .52, .62) * (1 - ramp(u, .74, .86))
  brush.forEach((name, i) => p.turn(name, [22, 10, 4, 0][i] * crouch + [10, 9, 8, 6][i] * fly - [6, 12, 9, 4][i] * up + 6 * hop + 9 * wobble(u, .6 + i * .015, 7, 16) + 5 * wobble(u, .9 + i * .015, 8, 26), (3 + 2 * i) * wiggle))
  const front = ramp(u, .32, .43), late = ramp(u, .38, .5)
  const step = max(0, min(1, (u - .75) / .13)), hindStep = max(0, min(1, (u - .79) / .13)), hill = t => 4 * t * (1 - t)
  stand(p,
   {y: front * (9.5 * arc + .6 * (1 - ramp(u, .48, .58))) + 2.4 * hill(step), z: -9.5 * air * front - 1.5 * front * (1 - ramp(u, .5, .58)) + 9.5 * smooth(step), toe: -34 * front * (1 - ramp(u, .5, .57)) - 20 * hill(step)},
   {y: late * (9 * arc + 4 * (1 - ramp(u, .54, .64))) + 2.6 * hill(hindStep), z: 3 * hill(ramp(u, .36, .54)) - 7 * ramp(u, .38, .64) + 7 * smooth(hindStep), toe: -30 * ramp(u, .33, .38) * (1 - ramp(u, .54, .62)) - 22 * hill(hindStep)})
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .7)
  p.move('heart', 0, -.8 * k, 1.5 * k)
  p.turn('heart', 5 * k, 3 * k, 5 * k)
  p.turn('neck', 6 * k, 8 * k)
  p.turn('head', 10 * k, 12 * k, 6 * k)
  for (const s of sides) p.turn('ear_' + side(s), -28 * accent(u, .3, .3, .7), 0, -s * 8 * k)
  brush.forEach((name, i) => p.turn(name, 5 * k, (6 + 3 * i) * accent(u, .3 + i * .05, .3, .6)))
  stand(p)
 },
 death(p, u) {
  // Knees give, then the fox curls up on the floor and lays the brush around its nose.
  const buckle = ramp(u, 0, .18), sink = ramp(u, .1, .38), curl = ramp(u, .22, .62), rest = ramp(u, .4, .7)
  const land = wobble(u, .38, 5, 16)
  p.move('heart', 0, -1.6 * buckle - 5.8 * sink + .5 * land, 0)
  p.turn('heart', -5 * buckle * (1 - sink), -10 * curl, 3 * buckle * (1 - sink))
  p.turn('rump', 0, 44 * curl)
  p.turn('neck', -22 * sink - 12 * rest, -34 * curl)
  p.turn('head', 14 * sink - 2 * rest + 3 * wobble(u, .7, 5, 20), -40 * rest, -10 * rest)
  for (const s of sides) p.turn('ear_' + side(s), -24 * rest - 8 * wobble(u, .68, 5, 18), 0, -s * 6 * rest)
  brush.forEach((name, i) => {
   const wrap = ramp(u, .26 + i * .05, .62 + i * .05)
   p.turn(name, [24, 14, 14, 10][i] * wrap, [30, 40, 40, 30][i] * wrap)
  })
  const turn = 34 * curl, a = turn * PI / 180
  for (const l of legs) {
   const [x, z] = [l.s * 2.7, 3.8], swung = l.rear ? [cos(a) * x + sin(a) * z - x, cos(a) * z - sin(a) * x - z] : [0, 0]
   // Folded legs slide up beside the body, as they do on a lying dog.
   p.move(l.bones[0], l.s * (l.rear ? 1 : .3) * sink, (l.rear ? 1.8 : 1.7) * sink, l.rear ? -1.6 * sink : 0)
   plant(p, l.bones, {knee: -1, x: swung[0] + l.s * (l.rear ? 1.6 : .6) * sink, z: swung[1] - (l.rear ? 3 : 5.5) * sink, turn: l.rear ? turn : -10 * curl})
  }
 }
}
