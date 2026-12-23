import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, smooth, hold, ramp, stops, accent, wobble, drop, hit, death} from '../curves.mjs'
import {blink} from '../limbs.mjs'

const {sin, cos, PI} = Math
export const id = 'lantern_bat'

// The right wing from the front: shoulder on the left, wrist at the peak. The membrane is dark along
// the bones, light where the lantern shines through, and its hem hangs in a scallop between fingers.
const wing = `
________qqrrqq______
______qrrrsrrrrqq___
qqqrrrrssrrssrrsrq__
rrrrsrssrsrrssrrssrq
ssrrrsstsrrssrsrstsr
tssrsstssrsrtsrrsttr
ttsstttsrstrstsrsttu
tttttttsrsttrsstsuvv
uttuuutsrsttsrsuuv__
uuuvvuusrtuutsrtv___
uvv__vvtruvvvtrsv___
v______vrv___vsrv___
________srv___vrv___
________wv_____w____`.trim().split('\n')
// Where each stretch of membrane starts, in columns: arm, forearm, hand and wing tip.
const folds = [0, 4, 9, 15, 20], root = 2.5
const bones = {shoulder: [3, 22.2], elbow: [7, 20.6], wrist: [11.6, 24.8], knuckle: [17.5, 23.5], tips: [[22, 18.4], [17.2, 12.4], [11.1, 12]]}

export const paints = ({drawing, cutouts, ramps, hash}) => {
 const skins = [0, 1, 2, 3].map(i => 'bat_skin_' + i)
 for (const name of skins) cutouts.add(name)
 const rib = ({x, y, side}, bare) => bare ? ramps.marble[(side === 1 ? 7 : side === 3 || side > 3 ? 5 : 6) - (hash(y >> 1, side) > .7 ? 1 : 0)]
  : ramps.cobalt[(side === 3 ? 2 : 3) - (hash(y >> 1, side) > .6 ? 1 : 0)]
 return {
  ...Object.fromEntries(skins.map((name, i) => [name, drawing({faces: {sides: wing.map(row => row.slice(folds[i], folds[i + 1])).join('\n')}})])),
  // A cobalt cap over a white face. The dark lines are closed lids, seen only in a blink.
  bat_face: drawing({base: 'coat:cobalt', faces: {
   front: '........\n..6776..\n.677776.\n66777766\n56677665\n55666655',
   sides: '.....\n.....\n6....\n66...\n565..\n5655.'
  }}),
  // A porcelain ring lifts each eye off the dark cap. The line across it is the closed lid of a blink.
  bat_rim: drawing({base: 'coat', faces: {sides: 'c\nc\n6\n5', top: 'cccc', front: 'd77d\n7667\n7nn7\n6776'}}),
  // Wet dark eyes with one spark, so the lantern stays the brightest thing on it.
  bat_eye: drawing({base: 'maw', faces: {front: 'kkk\nkLb\nceI'}}),
  bat_muzzle: drawing({base: 'coat', faces: {front: '676\n7n7\n565'}}),
  bat_ear: drawing({base: 'coat:cobalt', faces: {front: '....\n.st.\n.tu.\n.tu.\n.st.\n.rs.'}}),
  // The forearm is a painted porcelain pipe, with cobalt rings at both ends.
  bat_arm: drawing({base: 'coat', faces: {sides: 'cb\n66\n76\n75\n66\n65\ndc', front: 'dc\n77\n77\n76\n67\n66\ndc'}}),
  // The leading finger is porcelain and dipped at its tip. The two ribs behind it are glazed almost to
  // the wrist, with a pale joint halfway, so they draw lines on the light membrane.
  bat_bone: f => rib(f, f.H > 6 ? f.y < f.H - 3 : true),
  bat_rib: f => rib(f, f.y < 3 || f.y === 7),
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
  box('bat_rim', s * 2.25, 27.2, -4.05, 4, 4, 1)
  bone('eye_' + side(s), s * 2.25, 26.1, -4.4, 'head')
  box('bat_eye', s * 2.25, 27.2, -4.4, 3, 3, 1)
  const root = [s * 2.6, 29.2, -.6], lean = {yaw: -s * 14, roll: -s * 17, pivot: root}
  bone('ear_' + side(s), ...root, 'head')
  box('bat_ear', s * 2.7, 32, -.6, 4, 6, 1, lean)
  box('coat:cobalt', s * 3, 35.4, -.5, 2, 2, 1, lean)
  box('coat:cobalt', s * 4.5, 31, -.9, 1, 5, 2, lean)
 }

 for (const s of sides) {
  // Arm, forearm, hand and wing tip each own a strip of the membrane and hinge along its edge.
  const z = 1.9, {shoulder, elbow, wrist, knuckle, tips} = bones
  const skin = i => box('bat_skin_' + i, s * (root + (folds[i] + folds[i + 1]) / 2), 18, z, 0, 14, folds[i + 1] - folds[i], {yaw: s * 90})
  // A bone from one joint to the next, both given as [out, up].
  const rod = (paint, [a, b], [c, d], thick = 1, deep = 1, shift = 0) => box(paint, s * (a + c) / 2, (b + d) / 2, z + shift, thick, Math.round(Math.hypot(c - a, d - b)), deep, {roll: s * Math.atan2(a - c, b - d) * -180 / PI})
  bone('wing_' + side(s), s * 3, 21.6, z)
  rod('coat:cobalt', shoulder, elbow, 2, 3)
  skin(0)
  bone('arm_' + side(s), s * 6.5, 21, z, 'wing_' + side(s))
  rod('bat_arm', wrist, elbow, 2, 2)
  skin(1)
  bone('hand_' + side(s), s * 11.5, 24.5, z, 'arm_' + side(s))
  box('brass', s * 11.3, 24.6, z, 3, 1, 3, {roll: s * 48})
  box('ivory', s * 11.7, 26.6, z - .5, 1, 3, 1, {pitch: 14, roll: s * 4})
  rod('bat_bone', wrist, knuckle)
  rod('bat_rib', wrist, tips[1], 1, 1, -.25)
  rod('bat_rib', wrist, tips[2], 1, 1, .25)
  skin(2)
  bone('tip_' + side(s), s * 17.5, 23.6, z, 'hand_' + side(s))
  rod('bat_bone', knuckle, tips[0], 1, 1, .25)
  skin(3)

  bone('leg_' + side(s), s * 1.5, 14.8, 2)
  box('coat:cobalt', s * 1.5, 13.9, 2, 2, 2, 2)
  bone('claw_' + side(s), s * 1.5, 13.1, 2, 'leg_' + side(s))
  for (const i of sides) box('ivory', s * 1.5 + i * .65, 12.4, 1.6, 1, 1, 2, {pitch: -22, yaw: i * 12})
 }
}

// Every wing pose in degrees: `angle` lifts the wing, the rest fold it forward (+) or back (-) at
// shoulder, elbow, wrist and knuckle.
function flex(p, s, {angle = 0, lag = 0, sweep = 0, arm = 0, hand = 0, tip = 0}) {
 const n = side(s)
 p.turn('wing_' + n, 0, s * sweep, s * angle)
 p.turn('arm_' + n, 0, s * arm, s * lag * .3)
 p.turn('hand_' + n, 0, s * hand, s * lag * .5)
 p.turn('tip_' + n, 0, s * tip, s * lag * .5)
}
// One wing beat: a broad push down with the membrane cupped, then the wing folds like a fan on its way
// up, elbow first and wing tip last. `at` shifts the phase, so a beat can start with the wings raised.
function beat(p, u, {cycles, at = -.3, amp, mean = 0, sweep = 10, fold = 1}) {
 const a = wave(u, at, cycles), rise = wave(u, at - .25, cycles)
 const [k, l, m] = [.25, .17, .09].map(d => fold * (.5 + .5 * wave(u, at - d, cycles)))
 for (const s of sides) flex(p, s, {angle: mean + amp * a, lag: -amp * .3 * rise, sweep: -sweep * a - 22 * k, arm: 50 * k - 4, hand: 10 - 56 * l, tip: 12 - 46 * m})
 return -a
}
// Hold the wings in one shape: `wrap` closes them around the front, `tuck` folds them back.
function pose(p, s, {angle = 0, sweep = 0, tuck = 0, wrap = 0, lag = 0}) {
 const outer = s > 0 ? 0 : 6
 flex(p, s, {angle, lag, sweep: sweep - 30 * tuck + 62 * wrap, arm: 62 * tuck + (58 + outer) * wrap, hand: -54 * tuck + (26 + outer) * wrap, tip: -42 * tuck + (18 + outer) * wrap})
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
  // The light gutters and the wings close around it. It touches down upright in its own cloak, slumps
  // onto its chin with the face to the front, and one wing slides open flat across the floor.
  const gasp = hold(u, 0, .07, .09, .18), fall = drop(u, .1, .39), slump = ramp(u, .5, .71)
  const land = wobble(u, .39, 4, 11), chin = wobble(u, .69, 4, 12), rest = ramp(u, .64, .82)
  // The left wing closes last and lies outside, so it is also the first to slip away.
  const inner = ramp(u, .1, .27) * (1 - ramp(u, .44, .61)), outer = ramp(u, .13, .32) * (1 - ramp(u, .41, .58))
  const open = ramp(u, .6, .82), tuck = ramp(u, .58, .76)
  flex(p, 1, {angle: 34 * gasp - 14 * inner - 22 * tuck, sweep: 10 * gasp + 45 * inner + 20 * tuck, arm: 52 * inner + 4 * tuck, hand: 45 * inner - 6 * tuck, tip: 30 * inner})
  flex(p, -1, {angle: 34 * gasp - 14 * outer + 10 * open, sweep: 10 * gasp + 35 * outer + 17 * open, arm: 45 * outer, hand: 40 * outer + 4 * wobble(u, .8, 4, 12), tip: 42 * outer})
  p.turn('heart', 7 * gasp - 4 * land - 86 * slump, 0, 5 * hold(u, .37, .43, .46, .58) + 3 * chin)
  p.move('heart', 0, 1.2 * gasp + 1.2 * Math.max(0, land) + .8 * Math.max(0, chin), 0)
  p.turn('head', -10 * hold(u, .08, .2, .38, .48) + 72 * slump - 4 * chin, 0, 7 * rest)
  p.move('head', 0, 1.6 * slump, -.6 * slump)
  p.turn('lantern', 6 * land)
  for (const s of sides) {
   p.turn('ear_' + side(s), 14 * hold(u, .1, .25, .39, .47) + (s > 0 ? 44 : 34) * rest + 8 * chin, 0, -s * 12 * rest)
   p.grow('eye_' + side(s), 1, 1 - .9 * ramp(u, .66, .78), 1)
   p.turn('leg_' + side(s), 14 * land - 20 * slump)
   p.turn('claw_' + side(s), -30 * slump)
  }
  p.land(fall)
 }
}
