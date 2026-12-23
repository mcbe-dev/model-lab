import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, smooth, hold, ramp, stops, accent, wobble, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, blink} from '../limbs.mjs'
import {rotate} from '../rig.mjs'

const {sin, cos, asin, atan2, PI, max, min} = Math
export const id = 'moon_fox'
const clear = '_____\n'.repeat(7)

// Cobalt back over a white belly, a mask, and the phases of the moon along the brush.
export const paints = ({drawing, styles, ramps, cutouts, flow, hash}) => (cutouts.add('fox_ear').add('fox_nape'), {
 // Moonlight catches the edges of the back, so the body reads against a night sky.
 fox_night(f) {
  const [along, across] = flow(f), rim = f.side > 3 ? min(across, f.W - 1 - across) : f.y
  if (f.side === 5) return ramps.cobalt[rim ? hash(along >> 1, across >> 1, 5) > .6 ? 2 : 1 : 3]
  if (rim > 1 || f.side === 3 && rim) return styles.coat(f, 'cobalt')
  return ramps.cobalt[(rim ? 3 : 5) + (hash(along >> 1, f.side, f.W) > .7 ? rim ? 1 : -1 : 0)]
 },
 fox_coat(f, line = 45) {
  if (f.side > 3) return f.side === 4 ? styles.fox_night(f) : styles.coat(f)
  const edge = f.H * line / 100 + (hash(f.x >> 1, f.side, f.W + f.H) - .5) * 2.4
  if (f.y > edge) return styles.coat(f)
  return f.y > edge - 1 && f.y ? ramps.petal[2] : styles.fox_night(f)
 },
 // Haunch and shoulder: a rounded, moonlit muscle outside, white fur inside and below the edge.
 fox_haunch(f, out) {
  const [along] = flow(f), end = f.side % 2 ? 9 : f.W - 1 - along
  if (f.side === 5 || f.side === Number(out)) return styles.coat(f)
  if (f.side === 4) return ramps.cobalt[hash(f.x, f.y >> 1) > .7 ? 4 : 5]
  const low = f.H - 1.4 - hash(along >> 1, f.side, f.H) * 1.6
  if (f.y > low) return styles.coat(f)
  if (f.side % 2) return ramps.cobalt[f.y ? 3 : 5]
  const rim = min(along, f.y, end + 1)
  if (along + f.y === 0) return ramps.cobalt[3]
  return ramps.cobalt[rim === 0 ? 5 : rim === 1 ? 4 : hash(along >> 1, f.y >> 1, 6) > .6 ? 4 : 3]
 },
 fox_rim: f => ramps.cobalt[f.side === 4 || f.y < 1 ? 5 : f.y < 3 ? 4 : hash(f.x, f.y >> 1, f.side) > .6 ? 2 : 3],
 // White leg above, one crisp step, then the stocking.
 fox_sock(f, line = 50) {
  if (f.side > 3) return styles.coat(f, f.side === 5 ? 'cobalt' : 'marble')
  const edge = Math.round(f.H * line / 100) + (f.x + f.side) % 2
  if (f.y < edge) return styles.coat(f)
  return f.y === edge ? ramps.cobalt[5] : ramps.cobalt[f.side === 3 ? 2 : f.y > edge + 2 ? 3 : 4]
 },
 // The brush pales towards its tip in ragged locks.
 fox_tip(f) {
  const [along, across] = flow(f), edge = (across % 3 === 1 ? 1.4 : 0) + hash(across >> 1, f.side) * 1.2
  return along < edge ? ramps.cobalt[4] : styles.locks({...f, side: 1, x: across, y: along + 2, W: 5, H: 8}, 'marble', 'marble', 0)
 },
 // Stolen moonlight soaks into the last locks and is brightest at the point.
 fox_light(f) {
  const [along, across] = flow(f), wet = f.side === 3 ? 4 : along - (across % 2 ? .5 : 1.5)
  return wet < 0 ? ramps.marble[7] : wet < 1 ? ramps.petal[7] : ramps.glow[min(5, 1 + Math.floor(wet) + (across % 2))]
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
   666`,
  front: `
   777
   6k6`
 }}),
 fox_nose: drawing({base: 'nose', faces: {front: 'an', top: 'ec'}}),
 // Front and back sheet of an ear. The sides that face each other stay clear.
 fox_ear: drawing({base: 'coat', faces: {
  left: `
   __f__
   __e__
   _e7e_
   _d7d_
   d7t7d
   d7t7d
   c7t7c`,
  right: clear
 }}),
 fox_nape: drawing({base: 'coat', faces: {
  left: clear,
  right: `
   __f__
   __f__
   _fef_
   _eee_
   eedee
   eddde
   ddddd`
 }}),
 fox_eye_r: drawing({base: 'coat:cobalt', faces: {front: `
   dkk
   LkH
   777`}}),
 fox_eye_l: drawing({base: 'coat:cobalt', faces: {front: `
   kkd
   HkL
   777`}}),
 // The phases are porcelain white, so only the stolen light at the tip glows.
 fox_crescent: drawing({base: 'fox_night', faces: {sides: `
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
   ......`, bottom: `
   ..66..
   .65...
   .65...
   ..66..`}}),
 fox_full: drawing({base: 'fox_night', faces: {sides: `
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
   .......`, bottom: `
   ..666..
   .66566.
   .65666.
   .66656.
   ..666..`}})
})

// Euler angles of a box that makes several turns, each about the axes of the model.
const rad = v => v * PI / 180
const turned = (v, turns) => turns.reduce((at, turn) => rotate(at, turn.map(rad)), v)
const angles = (...turns) => {
 const [x, y, z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => turned(axis, turns))
 return Object.fromEntries([['pitch', atan2(y[2], z[2])], ['yaw', asin(-x[2])], ['roll', atan2(x[1], x[0])]].map(([k, v]) => [k, v * 180 / PI]))
}

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A fox that stole a drop of moonlight from the pool and hid it in the tip of its tail. The court has let it keep the light.',
  role: 'Creature', health: 16, collision: {width: .7, height: 1.2}, yaw: .8, pitch: .22
 })
 bone('heart', 0, 12.4, 1, null)
 box('fox_coat:40', 0, 12, -2.4, 6, 7, 7)
 box('fox_coat:46', 0, 12.4, 3.4, 5, 5, 8)
 // White bib with loose locks over the breast.
 box('locks:marble:marble:0', 0, 11.4, -5.9, 5, 7, 2, {pitch: -14})
 box('locks:marble:marble:0', 0, 10.4, -6.9, 3, 5, 1, {pitch: -20})
 box('tuft:marble', 0, 8.3, -5.6, 0, 3, 5, {yaw: 90})
 bone('rump', 0, 12.6, 5)
 box('fox_coat:50', 0, 12.3, 8.3, 6, 6, 7, {pitch: 4})

 bone('neck', 0, 14.2, -4.5)
 box('fox_coat:40', 0, 16, -6.4, 4, 5, 6, {pitch: 36})
 bone('head', 0, 18, -8, 'neck')
 box('fox_face', 0, 19.8, -9.8, 8, 7, 7)
 box('fox_snout', 0, 18, -14.2, 4, 4, 3)
 box('fox_muzzle', 0, 18.1, -16.7, 3, 2, 3)
 box('coat', 0, 16.8, -15.4, 2, 1, 4)
 box('fox_nose', 0, 18.9, -18, 2, 1, 1)
 for (const s of sides) {
  // Cheek ruffs flare out and back behind the jaw.
  box('locks:marble:marble:0', s * 3.5, 17.4, -9.4, 2, 3, 4, {yaw: s * 20, roll: s * 16})
  box('locks:marble:marble:0', s * 4.3, 17, -7.4, 1, 2, 3, {yaw: s * 32, roll: s * 20})
 }
 for (const s of sides) {
  bone('eye_' + side(s), s * 2.2, 20.4, -13.2, 'head')
  box(s > 0 ? 'fox_eye_r' : 'fox_eye_l', s * 2.2, 20.7, -13.1, 3, 3, 1)
 }
 for (const s of sides) {
  // A drawn triangle in front and behind, closed by two slim rims. It faces outward, so it tapers in the side view too.
  const root = [s * 2.1, 22.7, -8.4], set = [[0, 0, -s * 10], [0, -s * 20, 0]]
  const part = (paint, x, y, z, w, h, d, roll = 0, yaw = 0) => {
   const at = turned([s * x, y, z], set)
   box(paint, ...at.map((v, i) => v + root[i]), w, h, d, angles([0, yaw, s * roll], ...set))
  }
  bone('ear_' + side(s), ...root, 'head')
  part('fox_ear', 0, 3.5, -.92, 0, 7, 5, 0, 90)
  part('fox_nape', 0, 3.5, .92, 0, 7, 5, 0, 90)
  for (const e of sides) part('fox_rim', e, 3.4 - e * .15, e * .15, 1, 8, 1, e * 16)
 }

 // The brush: each segment starts inside the last, swells, then tapers to the light.
 let at = [13.6, 10.4], parent = 'rump'
 for (const [i, [length, w, d, rise, paint]] of [
  [4, 4, 6, 6, 'fox_night'], [6, 6, 8, 30, 'fox_crescent'], [6, 7, 8, 54, 'fox_full'], [4, 5, 5, 70, 'fox_tip']
 ].entries()) {
  const a = rise * PI / 180, dy = sin(a), dz = cos(a), on = (far, up = 0) => [at[0] + dy * far + dz * up, at[1] + dz * far - dy * up]
  bone('tail_' + i, 0, ...at, parent)
  parent = 'tail_' + i
  const [y, z] = on(length / 2)
  box(paint, 0, y, z, w, w, d, {pitch: -rise})
  if (i === 3) {
   // Four locks close into a point around the stolen light.
   box('pearl', 0, ...on(length + 4.4), 1, 1, 2, {pitch: -rise})
   for (const s of sides) {
    box('fox_light', s * .15, ...on(length + 2, s), 3, 2, 5, {pitch: s * 14 - rise})
    box('fox_light', s, ...on(length + 1.9, s * .15), 2, 3, 5, angles([0, -s * 14, 0], [-rise, 0, 0]))
   }
  }
  at = on(length)
 }

 for (const s of sides) {
  const n = side(s)
  bone('leg_front_' + n, s * 2.3, 12.4, -4.2)
  box('fox_haunch:' + (s > 0 ? 0 : 2), s * 2.7, 10, -3, 3, 6, 4, {pitch: -20})
  bone('shin_front_' + n, s * 2.3, 7.6, -2, 'leg_front_' + n)
  box('fox_sock:45', s * 2.5, 4.9, -2.7, 2, 7, 2, {pitch: 13})
  bone('paw_front_' + n, s * 2.3, 2.1, -3.4, 'shin_front_' + n)
  box('paw:cobalt', s * 2.4, 1, -4, 3, 2, 4)
  bone('leg_rear_' + n, s * 2.4, 12.4, 8, 'rump')
  box('fox_haunch:' + (s > 0 ? 0 : 2), s * 2.8, 10.3, 9, 3, 6, 6, {pitch: -14})
  box('coat', s * 2.6, 7.2, 10.3, 2, 4, 3, {pitch: -26})
  bone('shin_rear_' + n, s * 2.4, 6.2, 11, 'leg_rear_' + n)
  box('fox_sock:40', s * 2.3, 4.3, 10, 2, 6, 2, {pitch: 28})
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

// The sleeping pose, bone by bone.
const curled = {
 rump: [6, 62, 0],
 neck: [-40.2, -27.1, 0],
 head: [5.7, -46.5, -11.2],
 tail_0: [3.3, 18.9, -6.3],
 tail_1: [17.4, 33.8, -18.5],
 tail_2: [8.8, 41.6, -28.3],
 tail_3: [3.4, 25.5, -24.6]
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
  // Knees give, then the fox curls up on the floor and lays the brush over its nose, eyes shut.
  const buckle = ramp(u, 0, .18), sink = ramp(u, .1, .38), curl = ramp(u, .22, .62), rest = ramp(u, .4, .7)
  const land = wobble(u, .38, 5, 16), nod = wobble(u, .7, 5, 20)
  p.move('heart', 0, -1.6 * buckle - 5.2 * sink + .5 * land, 0)
  p.turn('heart', -5 * buckle * (1 - sink), 0, 3 * buckle * (1 - sink))
  const pose = (name, k) => p.turn(name, ...curled[name].map(v => v * k))
  pose('rump', curl)
  pose('neck', rest)
  pose('head', rest)
  p.turn('head', 10 * sink * (1 - rest) + 3 * nod)
  for (const s of sides) {
   p.turn('ear_' + side(s), -16 * rest - 8 * wobble(u, .68, 5, 18), 0, -s * 8 * rest)
   p.grow('eye_' + side(s), 1, 1 - .85 * ramp(u, .5, .64), 1)
  }
  brush.forEach((name, i) => pose(name, ramp(u, .26 + i * .05, .62 + i * .05)))
  const turn = curled.rump[1] * curl, a = turn * PI / 180
  for (const l of legs) {
   const [x, z] = [l.s * 2.7, 3.8], swung = l.rear ? [cos(a) * x + sin(a) * z - x, cos(a) * z - sin(a) * x - z] : [0, 0]
   // Folded legs slide up beside the body, as they do on a lying dog.
   p.move(l.bones[0], l.s * (l.rear ? 1 : .3) * sink, (l.rear ? 1.8 : 1.7) * sink, l.rear ? -1.6 * sink : 0)
   plant(p, l.bones, {knee: -1, x: swung[0] + l.s * (l.rear ? 1.6 : .6) * sink, z: swung[1] - (l.rear ? 3 : 5.5) * sink, turn: l.rear ? turn : -10 * curl})
  }
 }
}
