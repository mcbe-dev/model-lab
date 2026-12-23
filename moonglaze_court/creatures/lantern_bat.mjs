import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, ramp, stops, accent, wobble, drop, hit, death} from '../curves.mjs'
import {blink} from '../limbs.mjs'

const {sin, cos, PI} = Math
export const id = 'lantern_bat'

// The right wing from the front: shoulder on the left, wrist at the peak, a scallop between fingers.
const wing = `
_________________
_________cc______
_______crrrrc____
ccc___crrsrrssc__
rrrrrcrrssrssssst
rrsssrrsst5rsssst
rrsssrssst5srssst
rsssrsstts6srsstt
rsssrssttt6ssrstu
rsstrstttt5ssrst_
rstuuuttttrsttst_
rtu___uuttrtu_tt_
u________utc__u__`.trim().split('\n')

export const paints = ({drawing, cutouts, ramps, hash}) => {
 const cut = (from, to) => drawing({faces: {sides: wing.map(row => row.slice(from, to)).join('\n')}})
 for (const name of ['inner', 'mid', 'hand']) cutouts.add('bat_' + name)
 return {
  bat_inner: cut(0, 5), bat_mid: cut(5, 10), bat_hand: cut(10, 17),
  // A cobalt cap over a white face. The dark lines are closed lids, seen only in a blink.
  bat_face: drawing({base: 'coat:cobalt', faces: {
   front: '........\n...67...\n..6776..\nnkk67kkn\n56677665\n55666655',
   sides: '.....\n.....\n6....\n66...\n565..\n5655.'
  }}),
  // Wet dark eyes with one spark, so the lantern stays the brightest thing on it.
  bat_eye: drawing({base: 'maw', faces: {front: 'kkk\nkLb\nceI'}}),
  bat_muzzle: drawing({base: 'coat', faces: {front: '676\n7n7\nn7n'}}),
  bat_ear: drawing({base: 'coat:cobalt', faces: {front: '....\n.st.\n.tu.\n.tu.\n.st.\n.rs.'}}),
  // Finger bones are porcelain at the wrist and dipped in glaze at the tip.
  bat_bone: ({x, y, W, H, side}) => side > 3 ? ramps[side === 5 ? 'cobalt' : 'marble'][side === 5 ? 2 : 6]
   : y < H * .55 + (x + side) % 2 ? ramps.marble[(side === 1 ? 7 : side === 3 ? 4 : 5) - (hash(y >> 1, side) > .7 ? 1 : 0)] : ramps.cobalt[y > H - 3 ? 3 : 5 - (y & 1)],
  // A thin moon on the back, between the wings.
  bat_back: drawing({base: 'coat:cobalt', faces: {back: '..67...\n.67....\n.67....\n.676.6.\n..5665.\n.......'}}),
  // Oiled paper over bamboo hoops, brightest where the flame would sit.
  bat_lantern({side, x, y, W, H}) {
   if (side > 3) return ramps.glow[(side === 4 ? 2 : 1) + (hash(x, y) > .6 ? 1 : 0)]
   if (y % 3 === 2) return ramps.cobalt[x === 0 || x === W - 1 ? 3 : 4]
   const far = Math.abs(x + .5 - W / 2) / (W / 2) * .6 + Math.abs(y + .5 - H / 2) / H
   return ramps.glow[Math.max(0, Math.min(5, Math.round(5 - far * 3.6 + (hash(x, y, side) > .8 ? .6 : 0))))]
  }
 }
}

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A fruit bat that sleeps inside the paper lanterns and carries their glow out on its belly. Lantern keepers follow it to find the lamps that have gone dark.',
  role: 'Creature', health: 8, collision: {width: .8, height: .8}, yaw: .62, pitch: .2, floats: true
 })
 bone('heart', 0, 19, 0, null)
 box('bat_back', 0, 18.7, 1.4, 7, 6, 4)
 box('coat:cobalt', 0, 21.3, 1.1, 9, 3, 5)
 box('coat:cobalt', 0, 15.3, 2, 5, 3, 3)
 box('locks:marble:cobalt:0', 0, 22.9, -.1, 7, 2, 6)
 // The ruff fans out below the chin, short in front so the lantern stays in sight.
 for (const [i, a] of [24, -24, 62, -62, 98, -98].entries()) {
  const z = -3.45 + i * .6
  box('tuft:marble', 0, 23.3 - (i < 2 ? 3 : 4.6), z, 0, i < 2 ? 3 : 4, 5, {yaw: 90, roll: a, pivot: [0, 23.3, z]})
 }

 // The belly is a paper lantern that hangs from the chest.
 bone('lantern', 0, 22, -1.2)
 box('bat_lantern', 0, 18.7, -1.7, 4, 7, 3)
 box('bat_lantern', 0, 18.7, -1.7, 6, 5, 5)
 box('brass', 0, 22, -1.7, 5, 1, 4)
 box('brass', 0, 15.4, -1.7, 5, 1, 4)
 box('glaze', 0, 14.7, -1.7, 2, 1, 2)

 bone('head', 0, 23.6, -.4)
 box('bat_face', 0, 26.6, -1.8, 8, 6, 5)
 box('coat:cobalt', 0, 26.5, 1.4, 6, 5, 2)
 box('bat_muzzle', 0, 24.8, -5.3, 3, 3, 3)
 box('nose', 0, 26, -6.6, 2, 1, 1)
 for (const s of sides) {
  use('head')
  box('tuft:marble', s * 4.6, 24.6, -2, 0, 3, 4, {roll: s * 38})
  bone('eye_' + side(s), s * 2.2, 26.1, -4.15, 'head')
  box('bat_eye', s * 2.2, 27.3, -4.15, 3, 3, 1)
  const root = [s * 2.6, 29.2, -.6], lean = {yaw: -s * 14, roll: -s * 17, pivot: root}
  bone('ear_' + side(s), ...root, 'head')
  box('bat_ear', s * 2.7, 32, -.6, 4, 6, 1, lean)
  box('coat:cobalt', s * 3, 35.4, -.5, 2, 2, 1, lean)
  box('coat:cobalt', s * 4.5, 31, -.9, 1, 5, 2, lean)
 }

 for (const s of sides) {
  const z = 1.9, flat = (paint, from, to) => box(paint, s * (2.5 + (from + to) / 2), 19, z, 0, 13, to - from, {yaw: s * 90})
  // Upper arm, forearm and hand each own a strip of the membrane and hinge along its edge.
  bone('wing_' + side(s), s * 3, 21.6, z)
  box('coat:cobalt', s * 5, 21.5, z, 5, 2, 2)
  flat('bat_inner', 0, 5)
  bone('arm_' + side(s), s * 7.5, 21.4, z, 'wing_' + side(s))
  box('coat:cobalt', s * 9.8, 23, z, 7, 1, 1, {roll: s * 33})
  flat('bat_mid', 5, 10)
  bone('hand_' + side(s), s * 12.5, 24.4, z, 'arm_' + side(s))
  box('brass', s * 12.3, 26, z - .4, 1, 2, 1, {pitch: 16, roll: -s * 12})
  box('coat:cobalt', s * 16, 23, z, 8, 1, 1, {roll: -s * 26})
  box('bat_bone', s * 14.9, 18.7, z - .1, 1, 11, 1, {roll: s * 21})
  flat('bat_hand', 10, 17)

  bone('leg_' + side(s), s * 1.5, 14.8, 2)
  box('coat:cobalt', s * 1.5, 13.9, 2, 2, 2, 2)
  bone('claw_' + side(s), s * 1.5, 13.1, 2, 'leg_' + side(s))
  for (const i of sides) box('ivory', s * 1.5 + i * .65, 12.4, 1.6, 1, 1, 2, {pitch: -22, yaw: i * 12})
 }
}

// One wing beat: a broad push down and forward, then the wing folds at elbow and wrist on its way
// up and back. `at` shifts the phase, so a beat can start with the wings raised.
function beat(p, u, {cycles, at = -.3, amp, mean = 0, sweep = 10, fold = 1}) {
 const a = wave(u, at, cycles), rise = wave(u, at - .25, cycles), late = wave(u, at - .15, cycles)
 const k = fold * smooth((rise + .25) / 1.25), tip = fold * smooth((late + .25) / 1.25)
 for (const s of sides) {
  p.turn('wing_' + side(s), 0, s * (-sweep * a - 24 * k), s * (mean + amp * a))
  p.turn('arm_' + side(s), 0, s * 54 * k, -s * amp * .3 * rise)
  p.turn('hand_' + side(s), 0, -s * 72 * tip, -s * amp * .45 * late)
 }
 return -a
}
// Hold the wings in one shape: `wrap` closes them around the front, `tuck` folds them back.
function pose(p, s, {angle = 0, sweep = 0, tuck = 0, wrap = 0}) {
 p.turn('wing_' + side(s), 0, s * (sweep - 30 * tuck + 62 * wrap), s * angle)
 p.turn('arm_' + side(s), 0, s * (66 * tuck + (s > 0 ? 58 : 64) * wrap), s * angle * .15)
 p.turn('hand_' + side(s), 0, s * (-96 * tuck + (s > 0 ? 40 : 52) * wrap), s * angle * .2)
}
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 2.4, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'loop', length: 2, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  // Three beats a cycle keep it in place while it drifts and listens.
  const up = beat(p, u, {cycles: 3, amp: 26, mean: 0, sweep: 12, fold: .8})
  p.move('heart', .7 * wave(u, .2), 1.1 * up + .6 * wave(u, .05), .4 * wave(u, .4))
  p.turn('heart', -6 + 2.5 * wave(u, .02, 3), 4 * wave(u, .3), 2.5 * wave(u, .2))
  p.turn('head', 5 - 2 * wave(u, .06, 3), 15 * (hold(u, .08, .14, .34, .42) - hold(u, .56, .62, .8, .9)), 7 * hold(u, .56, .62, .8, .9))
  p.turn('lantern', 5 * wave(u, .16, 3), 0, 3 * wave(u, .3))
  for (const s of sides) {
   const flick = accent(u, s > 0 ? .26 : .72, .03, .1)
   p.turn('ear_' + side(s), -14 * flick + 3 * wave(u, .2, 3), s * 12 * flick)
   p.turn('leg_' + side(s), 6 * wave(u, .22, 3) - 6)
   p.turn('claw_' + side(s), 10 * wave(u, .32, 3))
  }
  blink(p, ['eye_right', 'eye_left'], u, [.47], .045)
 },
 fly(p, u) {
  const up = beat(p, u, {cycles: 2, amp: 36, mean: 4, sweep: 24})
  p.move('heart', .8 * wave(u, .2), 1.7 * up, .5 * wave(u, .1, 2))
  p.turn('heart', -36 + 5 * wave(u, .02, 2), 3 * wave(u, .05), 6 * wave(u, .2))
  p.turn('head', 28 - 4 * wave(u, .08, 2), -2 * wave(u, .1), -4 * wave(u, .2))
  p.turn('lantern', 14 + 6 * wave(u, .2, 2))
  for (const s of sides) {
   p.turn('ear_' + side(s), 20 + 5 * wave(u, .2, 2), 0, -s * 6)
   p.turn('leg_' + side(s), -38 + 6 * wave(u, .2, 2))
   p.turn('claw_' + side(s), -34 + 8 * wave(u, .3, 2))
  }
 },
 loop(p, u) {
  // Rear back, dive for speed, sail over the top with the wings tucked, then brake on open wings.
  const round = 2 * PI * ramp(u, .27, .72), R = 5
  const pitch = stops(u, [[0, 0], [.12, 14], [.27, -34], [.72, 374], [.84, 353], [1, 360]])
  p.turn('heart', pitch)
  p.move('heart', 0, stops(u, [[0, 0], [.12, 2], [.28, -4], [.74, -1.5], [.84, .8], [1, 0]]) + R * (1 - cos(round)),
   stops(u, [[0, 0], [.12, 2.5], [.3, -1.5], [.74, -2], [1, 0]]) - R * sin(round))
  const angle = stops(u, [[0, 0], [.12, 36], [.22, -8], [.32, 8], [.4, -30], [.52, -8], [.64, 6], [.74, 34], [.82, -26], [.91, 14], [1, 0]])
  const tuck = hold(u, .16, .24, .3, .37) * .8 + hold(u, .42, .5, .6, .7) + .35 * hold(u, .82, .87, .88, .95)
  for (const s of sides) {
   pose(p, s, {angle, sweep: 24 * hold(u, .68, .76, .8, .9) - 8 * hold(u, 0, .12, .14, .24), tuck})
   p.turn('ear_' + side(s), 26 * hold(u, .16, .27, .64, .76) - 14 * wobble(u, .74, 5, 9), 0, -s * 8 * hold(u, .7, .76, .84, 1))
   p.turn('leg_' + side(s), -34 * hold(u, .14, .3, .62, .74) + 26 * hold(u, .68, .77, .82, .96))
   p.turn('claw_' + side(s), -24 * hold(u, .14, .3, .62, .74))
  }
  p.turn('head', stops(u, [[0, 0], [.12, -10], [.27, 24], [.46, 16], [.7, -12], [.84, 6], [1, 0]]))
  p.turn('lantern', 22 * hold(u, .66, .76, .77, .86) + 14 * wobble(u, .8, 6, 9) + 8 * hold(u, .06, .12, .14, .26))
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .75), late = accent(u, .42, .3, .58)
  for (const s of sides) {
   pose(p, s, {angle: 30 * k - 8 * late, sweep: 34 * k, tuck: .3 * late})
   p.turn('ear_' + side(s), 26 * k)
   p.turn('leg_' + side(s), 34 * k - 10 * late)
  }
  p.move('heart', 0, 1.2 * k, 2.8 * k)
  p.turn('heart', 18 * k, 0, 7 * k)
  p.turn('head', -14 * k, -10 * late)
  p.turn('lantern', 16 * k - 9 * late)
 },
 death(p, u) {
  // The light gutters, the wings close around it and it turns over onto its back. One wing slides open.
  const gasp = hold(u, 0, .07, .09, .18), shut = ramp(u, .1, .27), fall = drop(u, .16, .5), lie = ramp(u, .22, .5)
  const open = ramp(u, .6, .82), bump = wobble(u, .5, 3.4, 9), rest = ramp(u, .58, .84)
  pose(p, 1, {angle: 34 * gasp + 4 * shut * (1 - open), sweep: 10 * gasp - 9 * open, wrap: shut * (1 - open)})
  pose(p, -1, {angle: 34 * gasp + 2 * shut, sweep: 10 * gasp + 5 * open, wrap: shut * (1 - .1 * open)})
  p.turn('arm_right', 0, 5 * open)
  p.turn('hand_right', 0, 4 * open + 9 * wobble(u, .8, 4, 12))
  p.turn('heart', 7 * gasp + 86 * lie + 3 * bump, 76 * ramp(u, .18, .54), 10 * hold(u, .16, .32, .36, .52))
  p.move('heart', 0, 1.2 * gasp + 1.6 * Math.max(0, bump), -3 * lie)
  p.turn('head', -12 * hold(u, .1, .26, .4, .54) + 5 * bump, 34 * rest, 12 * rest)
  p.turn('lantern', 5 * bump)
  for (const s of sides) {
   p.turn('ear_' + side(s), 18 * hold(u, .1, .3, .44, .56) - 8 * rest + 6 * bump, 0, -s * 24 * rest)
   p.turn('leg_' + side(s), 40 * shut - (s > 0 ? 66 : 50) * rest, 0, -s * 14 * rest)
   p.turn('claw_' + side(s), -20 * rest)
  }
  p.land(fall)
 }
}
