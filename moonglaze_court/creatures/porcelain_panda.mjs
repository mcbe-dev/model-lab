import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, ramp, stops, accent, wobble, drop, hold, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, hang, blink} from '../limbs.mjs'
import {transforms, vertices, bounds} from '../rig.mjs'

export const id = 'porcelain_panda'

export const paints = ({drawing, ramps, styles}) => ({
 // A running scroll on each flank and a plate rim on the back, like the court dishes.
 panda_flank: drawing({base: 'coat', faces: {sides: `
   .cdc..cdc.
   c...cc...c
   c.dc.c.dc.
   c..c.c..c.
   .cc...cc..
   ..........
   bcbcbcbcbc`}, at: {sides: [0, 1]}}),
 panda_plate: drawing({base: 'coat', faces: {top: `
   ..bcccccb..
   .c...b...c.
   c..c.d.c..c
   c...cdc...c
   cb.cdedc.bc
   c...bcb...c
   .c...b...c.
   ..bcccccb..`}}),
 // The belly faces the visitor when the cub sits, so it is lit like a chest and wears a roundel.
 panda_roundel: drawing({base: 'coat', faces: {top: `
   ...........
   ...ppppp...
   ..p..r..p..
   ..p.rsr.p..
   ..prsCsrp..
   ..p.rsr.p..
   ..p..r..p..
   ...ppppp...`}}),
 panda_back: (f, ...rest) => f.side === 5 ? styles.panda_roundel({...f, side: 4}, ...rest) : styles.panda_plate(f, ...rest),
 // The dark shoulder band ends in a gilt line and carries a pale cloud scroll.
 panda_band: drawing({base: 'coat:cobalt', faces: {sides: `
   ....C
   .rr.D
   r..rD
   r.r.D
   .r..C
   ...rD
   .rr.D
   ....B`}}),
 panda_yoke: drawing({base: 'coat:cobalt', faces: {top: `
   CDDCDDCDDCDDC
   .............
   ..rr..r..rr..
   .r..rrsrr..r.
   ...r.....r...
   .............`, front: `
   .............
   .............
   .............
   .............
   .C.........C.
   .7D.......D7.
   .77D.....D77.
   ..77DCDCD77..
   ...7777777...
   ....66666....
   .............`, bottom: `
   .............
   ...r.....r...
   .r..rrsrr..r.
   ..rr..r..rr..
   .............
   CDDCDDCDDCDDC`, sides: `
   .....C
   .....D
   .....D
   .....C
   .....D
   .....D
   .....D
   .....C
   .....D
   .....D
   .....B`}}),
 // The haunch is a stepped dome with a cloud scroll on its cap.
 panda_haunch: drawing({base: 'coat:cobalt', faces: {sides: `
   .rrr.
   r...r
   r.rr.
   r....
   .rrr.`}}),
 // Round eye patches that droop outwards.
 panda_face: drawing({base: 'coat', faces: {front: `
   .............
   .............
   ...eee.eee...
   ..eeee.eeee..
   .eeeee.eeeee.
   .deeee.eeeed.
   .ddddd.ddddd.
   .cddd...dddc.
   ..cc.....cc..
   .............`}}),
 panda_muzzle: drawing({base: 'coat', faces: {front: `
   ......
   ..kk..
   3kkkk3`}}),
 panda_jaw: drawing({base: 'coat', faces: {top: `
   qqqqq
   qrrrq
   .rrr.`}}),
 // Round and nearly black, with one sparkle and a little moonlight below.
 panda_eye: drawing({base: 'maw', faces: {front: `
   7kk
   kkk
   kHI`}}),
 panda_cheek: drawing({base: 'coat', faces: {front: `
   ....
   .tt.
   ....`}}),
 panda_paw: drawing({base: 'paw:cobalt', faces: {bottom: `
   .....
   t.t.t
   .....
   .ttt.
   .ttt.
   .....`}}),
 // A peeled lotus stem: pale and thin, with a dark joint every few texels.
 panda_stem: f => f.side % 2 === 0 && f.side < 4 ? ramps.marble[7] : ramps.petal[f.x % 4 === 3 ? 1 : f.y === 0 || f.side === 4 ? 6 : 4]
})

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A panda cub painted in blue and white like the court dishes. It steals lotus stems from the pool and chews them in the shade of the pavilion.',
  role: 'Creature', health: 20, collision: {width: .9, height: 1.4}, yaw: .7, pitch: .22
 })
 // Three crossed boxes make each ball: the bottom, the shoulders and the skull.
 bone('heart', 0, 10, 4, null)
 box('panda_flank', 0, 10.4, 4.7, 14, 10, 10)
 box('panda_back', 0, 10.5, 5, 11, 12, 8)
 box('coat', 0, 10.3, 6.6, 12, 9, 12)
 box('panda_yoke', 0, 11.25, -2.5, 13, 11, 6)
 box('panda_band', 0, 10.6, -2.7, 15, 8, 5)
 bone('tail', 0, 12, 12)
 box('coat', 0, 12.2, 13.2, 4, 4, 3)
 box('coat', 0, 12.5, 14.3, 3, 3, 2)

 bone('head', 0, 14.5, -5)
 box('panda_face', 0, 17.4, -9.5, 13, 10, 8)
 box('coat', 0, 17.6, -8.7, 10, 12, 7)
 box('coat', 0, 16.6, -8.75, 15, 7, 6)
 box('coat', 0, 17.2, -8.2, 11, 8, 9)
 box('panda_muzzle', 0, 15.3, -14.6, 6, 3, 3)
 box('nose', 0, 16.2, -15.9, 3, 2, 1)
 bone('eyes', 0, 17.9, -13.4, 'head')
 for (const s of sides) box('panda_eye', s * 3, 17.9, -13.4, 3, 3, 1)
 bone('jaw', 0, 13.4, -12.6, 'head')
 box('panda_jaw', 0, 12.3, -14.45, 5, 2, 3)
 for (const s of sides) {
  bone('cheek_' + side(s), s * 4.4, 13.8, -11.4, 'head')
  box('panda_cheek', s * 5, 13.8, -12.1, 4, 3, 4, {yaw: -s * 14})
  bone('ear_' + side(s), s * 5.2, 21.4, -8.4, 'head')
  box('coat:cobalt', s * 5.9, 23.1, -8.4, 5, 4, 2, {roll: -s * 22})
  box('coat:cobalt', s * 6.4, 24.4, -8.4, 3, 3, 1, {roll: -s * 22})
  box('blush', s * 5.8, 22.8, -9.2, 3, 2, 1, {roll: -s * 22})
 }

 // The stolen stem lies crosswise between the lips, its bud on the free side.
 bone('stem', 0, 13.55, -15.9, 'head')
 box('panda_stem', 0, 13.55, -15.9, 8, 1, 1)
 box('panda_stem', 6.2, 13.1, -15.8, 5, 1, 1, {roll: -9})
 box('petal:1:20:80', 3.9, 13.4, -15.6, 1, 2, 2)
 bone('bud', -3.7, 13.6, -15.9, 'stem')
 box('petal:1:20:80', -3.9, 13.7, -15.6, 1, 2, 2)
 box('panda_stem', -6.5, 14.4, -15.8, 6, 1, 1, {roll: -18})
 box('petal:0:0:80', -9.2, 15.5, -15.8, 3, 3, 3, {roll: 56})
 box('petal:2:20:100', -10.4, 16.3, -15.8, 2, 4, 2, {roll: 56})
 for (const s of sides) box('petal:1:0:100', -9.7 + s * .7, 15.8 + s * 1.1, -15.8, 1, 4, 2, {roll: 56 - s * 16})
 box('pearl', -12.4, 17.6, -15.8, 1, 1, 1, {roll: 56})

 for (const s of sides) {
  const n = side(s)
  // The front legs swing under the shoulder band and the hind legs under a round haunch.
  bone('leg_front_' + n, s * 4.9, 11, -3.2)
  box('coat:cobalt', s * 5.2, 8.2, -2.95, 4, 6, 4)
  bone('shin_front_' + n, s * 4.9, 6.4, -2.3, 'leg_front_' + n)
  box('coat:cobalt', s * 4.9, 4.1, -3.1, 4, 3, 3)
  bone('paw_front_' + n, s * 4.9, 2.4, -3.2, 'shin_front_' + n)
  box('panda_paw', s * 4.7, 1.5, -4.3, 5, 3, 6, {yaw: s * 12})
  bone('haunch_' + n, s * 4.6, 9, 8)
  box('coat:cobalt', s * 5.6, 7.6, 8.2, 5, 6, 8)
  box('coat:cobalt', s * 5.3, 7.6, 8.2, 5, 7, 6)
  box('panda_haunch', s * 6.1, 7.6, 8.2, 5, 5, 5)
  bone('leg_rear_' + n, s * 4.6, 9, 8, 'heart')
  box('coat:cobalt', s * 4.8, 7, 8.4, 4, 5, 4)
  bone('shin_rear_' + n, s * 4.7, 5.4, 9.2, 'leg_rear_' + n)
  box('coat:cobalt', s * 4.8, 4, 8.7, 4, 3, 4)
  bone('paw_rear_' + n, s * 4.7, 2.4, 8.4, 'shin_rear_' + n)
  box('panda_paw', s * 4.6, 1.5, 7.2, 5, 3, 6, {yaw: s * 14})
  use('heart')
 }
}

const legs = sides.flatMap(s => [['front', s < 0 ? .75 : .25], ['rear', s < 0 ? 0 : .5]].map(([name, delay]) => ({
 bones: ['leg_', 'shin_', 'paw_'].map(part => part + name + '_' + side(s)), name, s, knee: -1, delay
})))
// A haunch moves along with its leg but turns only a share of its angle, so the round mass stays
// on the body while the lower leg does the stepping.
function ride(p, share = .25) {
 for (const s of sides) {
  const {rotation, position} = p.pose['leg_rear_' + side(s)] ?? {}
  p.pose['haunch_' + side(s)] = {...rotation && {rotation: rotation.map(v => v * share)}, ...position && {position: [...position]}}
 }
}
function stand(p) {
 for (const {bones, knee} of legs) plant(p, bones, {knee})
 ride(p)
}
const reach = 2.6, duty = .66
const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
// Lower the body until the lowest of the chosen bones touches the floor.
function ground(p, amount, only) {
 p.move('heart', 0, -amount * bounds(vertices(p.bones, p.pose, b => only.test(b.name))).low[1])
}
// Move a bone towards a place in the world, whatever its parent does.
function carry(p, name, target, amount) {
 const {pivot, parent} = p.bones.find(b => b.name === name), space = transforms(p.bones, p.pose)
 const away = space[name](pivot).map((v, i) => (target[i] - v) * amount)
 p.move(name, ...axes.map(axis => space[parent](axis, true).reduce((sum, v, i) => sum + v * away[i], 0)))
}

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.2, loop: true, stride: strideLength(reach, duty)},
  {key: 'munch', length: 3.2, gesture: true}, hit(), death(2.4)
 ],
 chew(p, k, u, rate) {
  // Jaw, cheeks and the free end of the stem all work together.
  const bite = .5 - .5 * Math.cos(2 * Math.PI * rate * u)
  p.turn('jaw', -9 * k * bite)
  for (const s of sides) p.grow('cheek_' + side(s), 1 + .14 * k * (1 - bite), 1 + .1 * k * (1 - bite), 1 + .1 * k * (1 - bite))
  p.turn('stem', 0, 0, 5 * k * bite)
  p.turn('bud', 0, 0, -7 * k * bite)
 },
 idle(p, u) {
  // Deep, slow breaths, a sleepy tilt of the big head and two lazy bites.
  const tilt = stops(u, [[.1, 0], [.24, 1], [.4, 1], [.54, -.3], [.62, 0]]), ear = accent(u, .34, .02, .06), other = accent(u, .84, .02, .06)
  motion.chew(p, hold(u, .64, .67, .78, .81), u, 10)
  p.move('heart', .6 * wave(u, .1), .35 * wave(u, 0, 2) - .3)
  p.turn('heart', .7 * wave(u, .04, 2), 0, 1.2 * wave(u, .12))
  p.turn('head', 1.6 * wave(u, .14, 2) - 2 * tilt, -7 * tilt, 9 * tilt)
  p.turn('stem', 0, 0, -3 * tilt)
  p.turn('bud', 0, 3 * wave(u, .3), -5 * tilt + 2 * wave(u, .25, 2))
  p.turn('ear_right', -10 * ear, 0, 16 * ear)
  p.turn('ear_left', -10 * other, 0, -16 * other)
  p.turn('tail', 0, 9 * wave(u, 0, 4) * hold(u, .42, .46, .58, .62))
  blink(p, ['eyes'], u, [.26, .3, .82], .02)
  stand(p)
 },
 walk(p, u) {
  // A pigeon-toed waddle: the weight falls onto each side and the bottom swings after it.
  p.move('heart', .9 * wave(u, .02), -.1 - .3 * wave(u, .04, 2))
  p.turn('heart', wave(u, .1, 2), 4.5 * wave(u, .1), 4.5 * wave(u, .02))
  p.turn('head', 2.4 * wave(u, .22, 2) - 2, -5 * wave(u, .12), -5.5 * wave(u, .04))
  p.turn('stem', 0, 0, 4 * wave(u, .18))
  p.turn('bud', 0, 5 * wave(u, .25), 7 * wave(u, .3, 2))
  p.turn('tail', 0, 14 * wave(u, .2))
  for (const s of sides) p.turn('ear_' + side(s), 4 * wave(u, .32, 2), 0, -s * 3 * wave(u, .32, 2))
  pace(p, u, legs, {duty, reach, raise: 1.1, roll: 6})
  ride(p)
 },
 munch(p, u) {
  // Down onto the bottom, both paws to the stem, a bite, a proud look at it, a second bite.
  const sit = stops(u, [[.04, 0], [.19, 1.06], [.24, .98], [.29, 1], [.8, 1], [.84, 1.05], [.96, 0]]), dip = accent(u, .05, .05, .06) + .6 * accent(u, .95, .05, .05)
  const grab = ramp(u, .12, .32) - ramp(u, .76, .96), look = hold(u, .45, .5, .55, .6)
  const plop = wobble(u, .19, 7, 12), sway = hold(u, .3, .36, .74, .8) * wave(u, .1, 3)
  motion.chew(p, hold(u, .3, .32, .42, .45) + hold(u, .61, .63, .73, .76), u, 8)
  p.turn('heart', 58 * sit - 5 * dip, 0, 3 * sway)
  p.move('heart', 0, -1.2 * dip, 1.5 * sit)
  ground(p, smooth(Math.min(1, Math.max(0, 1.4 * sit - .4))), /heart/)
  p.turn('head', -50 * sit - 4 * dip - 9 * look + 5 * plop, 0, 6 * sway + 5 * look)
  p.move('head', 0, 0, -1.4 * sit)
  p.move('stem', 0, -2 * look, -2.2 * look)
  p.turn('stem', 0, 0, 12 * look)
  p.turn('bud', 0, 0, 14 * plop + 6 * wobble(u, .5, 6, 8))
  for (const s of sides) p.turn('ear_' + side(s), -14 * plop, 0, -s * (10 * plop + 8 * accent(u, .68 + s * .03, .02, .05)))
  p.turn('tail', 16 * sit)
  blink(p, ['eyes'], u, [.36, .38, .67, .69], .03)
  // The feet kick up and forward as it drops, so the bottom lands behind them and the painted soles show.
  const feet = stops(u, [[.03, 0], [.15, 1], [.85, 1], [.97, 0]])
  for (const {bones, name, s} of legs) if (name === 'rear') {
   p.move(bones[0], s * 1.2 * feet, -2.8 * feet ** 3, -3.2 * feet)
   plant(p, bones, {x: s * 3 * feet, y: 6 * feet * (1 - feet), z: -11.8 * feet, toe: 56 * feet ** 3, turn: -s * 10 * feet, knee: -1})
  }
  const stem = transforms(p.bones, p.pose).stem
  for (const {bones, name, s} of legs) if (name === 'front') {
   // The paws carry the stem from below, one on each side of the chin.
   const [x, y, z] = stem([s * 6.5, 13.5, -15.9])
   p.move(bones[0], s * 1.6 * grab, -1.2 * grab, 2.8 * grab)
   plant(p, bones, {x: (x - s * 4.7) * grab, y: (y - 4.8) * grab + 6.2 * sit * (1 - grab), z: (z + 3.7) * grab - 1.5 * sit * (1 - grab), toe: 36 * grab + 14 * sit * (1 - grab), turn: s * 10 * grab, knee: -1})
  }
  ride(p, .25 + .75 * feet)
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .75), late = accent(u, .42, .35, .55)
  p.move('heart', 0, -.7 * k, 1.8 * k)
  p.turn('heart', 5 * k, 0, 4 * k)
  p.turn('head', 7 * k, 9 * k, 5 * k)
  p.turn('jaw', -12 * k)
  p.turn('stem', 0, 0, -14 * k)
  p.turn('bud', 0, 0, 18 * late)
  p.turn('tail', 0, 14 * late)
  for (const s of sides) p.turn('ear_' + side(s), -18 * k, 0, -s * 10 * late)
  p.grow('eyes', 1, 1 - .7 * k, 1)
  stand(p)
 },
 death(p, u) {
  // It sits back, topples over like a toy, and lets go: the stem first, then one leg after another.
  const back = stops(u, [[.02, 0], [.18, 1], [.22, 1]]), tip = drop(u, .2, .4), land = wobble(u, .4, 4.5, 11)
  const limp = at => ramp(u, at, at + .1) + .18 * wobble(u, at + .1, 7, 16)
  p.turn('heart', 46 * back * (1 - tip) + 14 * tip, 2 * tip, 87 * tip - 7 * Math.abs(land))
  p.move('heart', 4 * tip, 0, 2 * back)
  p.turn('head', -34 * back * (1 - tip) - 8 * tip, 6 * tip, -8 * tip * (1 - ramp(u, .44, .6)) + 6 * land)
  for (const [i, {bones: [leg, shin, paw], name}] of legs.entries()) {
   // Each leg goes limp in its own time and its own way: [when, leg, roll, shin, paw].
   const [at, swing, roll, bend, flop] = [[.5, 24, 0, -34, 14], [.44, -20, 0, 6, -24], [.62, -4, -13, -12, -22], [.56, 16, -11, 20, -6]][i]
   const loose = limp(at), front = name === 'front'
   p.turn(leg, (front ? 34 : 10) * back * (1 - loose) + swing * loose, 0, roll * loose)
   p.turn(shin, (front ? -30 : 8) * back * (1 - loose) + bend * loose)
   p.turn(paw, (front ? 10 : 12) * back * (1 - loose) + flop * loose)
  }
  ride(p, .6)
  p.turn('jaw', -10 * ramp(u, .2, .3) + 4 * ramp(u, .5, .6))
  for (const s of sides) p.turn('ear_' + side(s), 8 * land, 0, -s * 12 * ramp(u, .46, .58))
  p.turn('tail', 0, 12 * land)
  p.grow('eyes', 1, 1 - .85 * ramp(u, .5, .62), 1)
  ground(p, 1, /^(?!stem|bud)/)
  // The stem drops out of the open mouth and comes to rest in front of the face.
  const fall = drop(u, .22, .42), hop = .9 * accent(u, .47, .05, .05)
  if (fall > 0) {
   const at = transforms(p.bones, p.pose).stem([0, 13.55, -15.9])
   hang(p, 'stem', 0, 4 * fall)
   carry(p, 'stem', [at[0] + (-9 - at[0]) * fall, at[1] + (1.9 - at[1]) * fall + hop, at[2] + (-19 - at[2]) * fall], 1)
   p.turn('bud', 0, 0, -26 * fall)
  }
 }
}
