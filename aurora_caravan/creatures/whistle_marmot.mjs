import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, toes, ramp, shade} from '../coat.mjs'
import {gait, gaits, whole} from '../limbs.mjs'
import {transforms} from '../rig.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look, settle, plume, quiet} from '../moves.mjs'

const {max, sin, cos, asin, atan2, hypot, PI} = Math
const frost = ramp('3d424d 5b616d 7d8490 9ea5af bdc3ca d7dbdf ebedef fafbfb')
const brown = ramp('2e1d16 472e20 62422c 7e5839 9a7450 b5936d cdb28d e4d1b3')
const soot = ramp('14110f 211b1a 2f2725 3f3532 52463f 685a50')
const rust = ramp('3f1d12 5e2d1a 7f4125 9d5832 b87546 cf9562 e4b98a')
const white = ramp('a39c98 c1bab4 dad5ce ebe7e1 f7f5f0 fffefb')
const horn = ramp('4a4038 7a6b5c a8988a cdc0b0')
const ivory = ramp('9c8052 cdb27a ead7a4 f6ebc6')

// A frosted mantle over the shoulders that breaks into brown toward the rump.
const pelt = coat((x, y, z) => {
 const past = z - 1 - (y - 9) * .6
 if (past < -2) return [frost, y > 13 ? 5.2 : y > 7.5 ? 4.6 : 3.4]
 if (past < .2) return [frost, 2.8]
 if (past < 2.6) return [brown, 5.2]
 return [brown, y > 12.8 ? 2.4 : y > 10 ? 3.2 : y > 7 ? 4 : 5]
}, {length: 6, share: .75, jag: 3})
const under = coat((x, y, z) => z < -.5 + x * x * .1 ? [frost, 4.6] : [brown, x * x < 7 ? 6.2 : 5], {length: 5, share: .6})
const mantle = coat(() => [frost, 5], {length: 4, share: .95, seed: 2})
const bib = coat((x, y) => [frost, y < 6.5 ? 4.6 : 5.8], {length: 5, share: .7})
const haunch = coat((x, y) => [brown, y > 9 ? 3.4 : y > 5.6 ? 4.4 : 3], {rim: 1, share: .75})
const arm = coat((x, y) => y > 4.6 ? [frost, 4.6] : [soot, 3.4], {rim: .9, length: 4, share: .7})
const shin = coat((x, y) => [soot, y > 3 ? 4 : 3], {rim: .6, length: 4})
const paw = toes(soot, 3)
const claw = f => {
 if (f.side === 0 || f.side === 2) return shade(horn, 2)
 return f.x % 2 ? shade(soot, 1) : shade(horn, f.side === 4 ? 3 : f.side === 5 ? 1 : 2)
}
const brush = coat(() => [rust, 3.4], {length: 4, share: .8})
const tuft = coat(() => [rust, 1.4], {length: 3, share: .8})

// A black cap that runs down around the eyes, with a white patch over the nose.
const skull = coat((x, y, z) => {
 if (y > 15.8) return [soot, 2.8]
 if (y > 13.4 && z < -11.6) return [soot, 2]
 return [frost, y > 12.6 ? 4.6 : 5.6]
}, {length: 4, share: .6})
const face = drawn(skull, {1: `
 ..........
 kkkkkkkkkk
 kddkkkkddk
 kkkkwwkkkk
 kkkwwwwkkk
 cccccccccc
 cccccccccc
 bbbbbbbbbb`}, {k: [soot, 1.2], d: [soot, 2.6], w: [white, 4.4], c: [white, 3], b: [white, 1.6]})
const cap = coat(() => [soot, 3], {length: 4, share: .7})
const brow = f => shade(soot, f.side === 4 ? 4.6 : f.side === 5 ? 0 : 3.4 - (f.x + f.W) % 2)
const muzzle = drawn(coat((x, y) => [white, y > 11.6 ? 4 : 3.2], {length: 3, share: .5, edge: false}), {1: `
 .....
 ..k..
 ..k..
 bkkkb`, 4: `
 dkkkd
 dkkkd
 .kkk.`}, {k: [soot, 1.6], d: [soot, 3], b: [white, 2]})
const pad = drawn(coat((x, y) => [white, y > 11.6 ? 4 : 2.8], {length: 3, share: .5}), {1: `
 ...
 .s.
 ...`}, {s: [white, 1]})
const nose = f => shade(soot, f.side === 4 ? 5 : f.side === 1 && f.y === 0 ? f.x === 1 ? 4 : 3 : f.side === 1 && f.x === 1 ? 2 : .6)
const teeth = f => shade(ivory, f.side === 1 ? f.y ? 2 : 3 : f.side > 3 ? 1 : 0)
const chin = coat(() => [white, 2.2], {length: 3, share: .5})
const cheek = coat((x, y, z) => y > 13.8 ? [frost, 5.4] : z > -10.6 ? [frost, 4.4] : [white, y > 10.8 ? 3.6 : 2.4], {length: 4, share: .6})
const puff = coat((x, y) => y > 12 ? [white, 3.4] : [brown, 6.8], {length: 3, share: .5})
const ear = drawn(coat(() => [soot, 3], {length: 3}), {1: `
 kdk
 dtd
 ttt`}, {k: [soot, 2], d: [soot, 4], t: [brown, 5]})
const iris = f => f.side !== 1 ? shade(soot, 1 + (f.x + f.y) % 2) : shade('glow', f.y ? 1 - f.x : f.x ? 2 : 4)

const orange = f => {
 const {side: face, x, y, W, H} = f
 if (face > 3 ? y === 0 || y === H - 1 : face % 2 === 0 && (x === 0 || x === W - 1)) return shade('fur', 5 - (x + y) % 2)
 return shade('cloth', 3 + (face === 4 ? 1 : 0) - (face === 5 ? 1 : 0) + ((x >> 1) + (y >> 1)) % 3 * .5 - .4)
}
const drape = f => {
 const {side: face, x, y, W, H} = f
 if (face === 1 && (x === 0 || x === W - 1 || y === H - 1 && W < 5)) return shade('fur', 5 - (x + y) % 2)
 return shade('cloth', 3 + (y === 0 ? 1 : 0) - (face === 5 ? 2 : 0) - (face % 2 === 0 ? 1 : 0) + (x + y) % 3 * .4)
}
const tie = f => {
 const {side: face, y, H} = f
 if (y === 0 && face > 3 || face === 3) return shade('fur', 5)
 return shade('cloth', (face === 4 ? 4 : 2) - (y % 3 === 1 ? 1 : 0))
}
const brass = f => {
 const {side: face, x, y, W, H} = f
 return shade('brass', 2.6 + (face === 4 || y === 0 ? 1 : 0) - (face === 5 || y === H - 1 && H > 1 ? 1 : 0) + (x === 0 ? .5 : 0) - (x === W - 1 ? .5 : 0))
}
// The round chamber with its slot on top and the pea behind the hole.
const chamber = drawn(brass, {1: `
 bhb
 hkb
 bbd`, 4: `
 bkk
 bkk
 bbb`}, {b: ['brass', 3], h: ['brass', 4], k: ['strap', 0], d: ['brass', 1]})

// The spine is also what the clips measure from when the paws lift the whistle.
const spine = [
 {name: 'heart', pivot: [0, 7, 7]}, {name: 'chest', pivot: [0, 9, 1], parent: 'heart'},
 {name: 'neck', pivot: [0, 10.5, -4.6], parent: 'chest'}, {name: 'head', pivot: [0, 12, -7], parent: 'neck'}
]
const [heart, chest, neck, head] = spine.map(b => b.pivot)
const bead = [0, 8.3, -10.4], ring = [0, 7.2, -10.8], wrist = [3.7, 1.6, -3]

export function model(creature) {
 const {bone, box, beam} = creature('whistle_marmot', {
  story: 'A hoary marmot stands guard on the rocks by the trail. One whistle means snow is coming, and two mean somebody opened the cocoa.',
  role: 'Creature', health: 14, collision: {width: .8, height: 1}, yaw: .72, pitch: .22,
  paints: {pelt, under, mantle, bib, haunch, arm, shin, paw, claw, brush, tuft, face, cap, brow, muzzle, pad, nose, teeth, chin, cheek, puff, ear, iris, orange, drape, tie, brass, chamber}
 })
 bone('heart', ...heart, 'root')
 box('pelt', 0, 8, 7, 13, 7, 8)
 box('pelt', 0, 12, 6.8, 11, 4, 7)
 box('pelt', 0, 8.2, 11.5, 9, 6, 3)
 box('pelt', 0, 8.4, 1.4, 12, 7, 6)
 box('pelt', 0, 12.4, 1, 9, 4, 6)
 box('pelt', 0, 14, 6.6, 8, 2, 7, {pitch: 9})
 box('pelt', 0, 14.4, .4, 7, 2, 6, {pitch: -5})
 bone('belly', 0, 10, 4)
 box('under', 0, 5, 3.4, 9, 4, 11)
 box('under', 0, 3.4, 3.8, 7, 3, 8)

 bone('chest', ...chest)
 box('pelt', 0, 9.6, -2.6, 10, 9, 7)
 box('mantle', 0, 14.2, -3, 7, 2, 7, {pitch: 6})
 bone('bib', 0, 9, -5, 'chest')
 box('bib', 0, 8.4, -6.6, 7, 7, 2)

 bone('neck', ...neck, 'chest')
 box('mantle', 0, 12, -6.8, 8, 7, 5, {pitch: 14})
 box('orange', 0, 11.2, -5.8, 11, 9, 4, {pitch: 18})
 box('drape', 0, 7, -8.9, 7, 2, 1)
 box('drape', 0, 5.3, -9.2, 5, 2, 1)
 box('drape', 0, 4.1, -9.6, 3, 1, 1)
 box('orange', 0, 16, -4, 3, 2, 3, {pitch: 10})
 for (const s of sides) {
  bone('tie_' + side(s), s, 16.2, -3, 'neck')
  box('tie', s * 2.4, 16, -.6, 3, 1, 5, {yaw: s * -26, pitch: 6})
 }
 bone('cord', ...bead, 'neck')
 box('brass', 0, 7.8, -10.4, 2, 2, 2)
 // A length of cord waits inside the bead and pays out when the whistle goes up.
 bone('lanyard', ...bead, 'cord')
 box('strap', 0, 7.8, -10.4, 1, 1, 1)
 bone('whistle', ...ring, 'cord')
 box('strap', 0, 6.7, -10.4, 1, 1, 1)
 box('chamber', 1, 4.9, -10.8, 3, 3, 3)
 box('brass', -1.7, 5.1, -10.8, 3, 2, 2)

 bone('head', ...head, 'neck')
 box('face', 0, 14, -11.5, 10, 8, 7)
 box('cap', 0, 17.7, -10.9, 8, 2, 5)
 box('muzzle', 0, 11.6, -15.6, 5, 4, 3)
 box('nose', 0, 13.2, -16.8, 3, 2, 2)
 for (const s of sides) {
  box('teeth', s * 1.15, 9, -16.9, 2, 2, 1)
  box('brow', s * 3.2, 16.4, -15, 3, 1, 2, {roll: -s * 9})
 }
 bone('jaw', 0, 10.6, -12, 'head')
 box('chin', 0, 9.7, -13.9, 4, 1, 4)
 for (const s of sides) {
  bone('cheek_' + side(s), s * 4, 12, -11, 'head')
  box('cheek', s * 5, 12.1, -11.8, 3, 5, 5)
  box('puff', s * 6.1, 11.7, -11.9, 2, 3, 3)
  box('pad', s * 3.6, 11.4, -14.6, 3, 3, 3)
 }
 bone('eyes', 0, 15, -13, 'head')
 for (const s of sides) box('iris', s * 3, 15, -14.4, 2, 2, 2)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.4, 16, -8.8, 'head')
  box('ear', s * 5.2, 16.6, -8.8, 3, 3, 2, {roll: -s * 38})
 }
 for (const i of [0, 1, 2]) {
  bone('steam_' + i, 0, 11, -23, 'head')
  box('steam', 0, 11, -23, 2, 2, 2)
 }

 bone('tail_0', 0, 10, 12)
 box('brush', 0, 9.8, 13.8, 4, 4, 4, {pitch: -20})
 bone('tail_1', 0, 9, 15, 'tail_0')
 box('brush', 0, 8.2, 17, 5, 5, 4, {pitch: -28})
 bone('tail_2', 0, 7.2, 18.4, 'tail_1')
 box('tuft', 0, 6.6, 19.6, 4, 4, 3, {pitch: -34})

 for (const s of sides) {
  const x = s * 3.7, wide = s * 4.6
  bone('leg_front_' + side(s), x, 8, -3, 'chest')
  box('arm', x + s * .8, 6.8, -2.6, 4, 6, 5)
  bone('shin_front_' + side(s), x, 4.8, -.6, 'leg_front_' + side(s))
  box('arm', x + s * .3, 3.4, -2.4, 3, 4, 3)
  bone('paw_front_' + side(s), s * wrist[0], wrist[1], wrist[2], 'shin_front_' + side(s))
  box('paw', x + s * .3, 1, -4, 5, 2, 4)
  box('claw', x + s * .3, .5, -6.3, 5, 1, 1)

  bone('leg_rear_' + side(s), wide, 7.4, 7, 'heart')
  box('haunch', wide + s * .3, 7.2, 6.6, 4, 7, 8)
  box('haunch', wide + s * 1.2, 7.4, 6.4, 4, 5, 6)
  bone('shin_rear_' + side(s), wide, 5, 3.6, 'leg_rear_' + side(s))
  beam('shin', [wide, 5, 4], [wide, 1.8, 7], 3, 3, 1)
  bone('paw_rear_' + side(s), wide, 1.6, 7, 'shin_rear_' + side(s))
  box('paw', wide + s * .4, 1, 5.4, 5, 2, 6)
  box('claw', wide + s * .4, .5, 2.1, 5, 1, 1)
 }
}

// Turns the head by a level yaw when the neck under it is tilted back.
function gaze(p, tilt, yaw) {
 const a = tilt * PI / 180, b = yaw * PI / 180
 p.turn('head', ...[atan2(-sin(a), cos(a) * cos(b)), asin(cos(a) * sin(b)), atan2(-sin(a) * sin(b), cos(b))].map(v => v * 180 / PI))
}
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const minus = (a, b) => a.map((v, i) => v - b[i])
// Takes the whistle to a point in the world by a share. The cord pays out behind it.
// With some slack it dangles lower and `ahead` of the chest.
function carry(p, space, target, share, slack = 0, ahead = 0) {
 const from = space.neck(ring), hung = space.neck([0, ring[1] - slack, ring[2] - ahead]), held = mix(hung, target, share), way = minus(held, from)
 const shift = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(axis => space.neck(axis, true).reduce((n, v, i) => n + v * way[i], 0))
 const [x, y, z] = shift.map((v, i) => v + ring[i] - bead[i]), out = max(share, slack)
 p.move('whistle', ...shift)
 p.turn('lanyard', atan2(-z, -y) * 180 / PI * out, 0, -asin(x / hypot(x, y, z)) * 180 / PI * out)
 p.grow('lanyard', 1 - .4 * out, 1 + (hypot(x, y, z) - 1) * out, 1 - .4 * out)
 return held
}
// Lifts the forepaws by `off` and folds them on the chest until they `grab` the
// whistle and `lift` it to the lips. Call it after the spine is posed.
function raise(p, {off, grab, lift, fall}) {
 const space = transforms(spine, whole(p.pose)), [x, y, z] = carry(p, space, space.head([0, 10.4, -19.6]), lift, off, off + fall)
 p.turn('whistle', 0, 90 * lift)
 for (const s of sides) {
  const rest = [s * wrist[0], wrist[1], wrist[2]], fold = space.chest([s * 3.5, 3.4, .2]), hand = [x + s * 5.4, y - 4.4, z + .8 + 2.7 * lift]
  p.step('front_' + side(s), ...minus(mix(rest, mix(fold, hand, grab), off), rest), off * (-44 + 60 * grab), off * s * (12 + 40 * grab))
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4.2, loop: true}, {key: 'walk', length: .8, loop: true, rate: .68},
  {key: 'whistle', length: 5.2, gesture: true}, hit(), death(2.3)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 6, damp: .35, limit: 20, slack: .1}, ear_right: {freq: 6, damp: .35, limit: 20, slack: .1},
  tail_0: {freq: 3, damp: .5, limit: 26, thick: 2, slack: .3}, tail_1: {freq: 2.7, damp: .42, limit: 32, thick: 2.5, slack: .4},
  tail_2: {freq: 2.6, damp: .38, limit: 36, thick: 2, slack: .5},
  whistle: {freq: 3.4, damp: .36, hang: 1, limit: 170, thick: 1.5, slack: 1},
  tie_left: {freq: 3.6, damp: .4, limit: 30, slack: .3}, tie_right: {freq: 3.6, damp: .4, limit: 30, slack: .3},
  // It may sink through the resting height, because the clips lay it on the floor themselves.
  belly: {freq: 2.4, damp: .35, limit: 7, thick: -3, slack: 0}
 },
 idle(p, u, t) {
  // Nibbles, freezes, searches the sky and goes back to the crumbs with a flip of the tail.
  const eat = hold(u, 0, .06, .36, .42), chew = eat * breath(u * 12), sky = look(u, .42, .48, .7, .82), other = hold(u, .55, .6, .7, .8)
  p.move('heart', .3 * wave(u, .1))
  p.turn('heart', 0, 0, -.6 * wave(u, .1))
  p.turn('chest', .9 * breath(u * 2))
  p.turn('neck', -9 * eat + 8 * sky, 5 * sky - 8 * other)
  p.turn('head', -5 * eat + 1.5 * chew + 13 * sky, 12 * sky - 24 * other, 7 * sky - 10 * other)
  p.turn('jaw', -9 * chew)
  for (const s of sides) {
   p.grow('cheek_' + side(s), 1 + .09 * chew, 1 + .04 * chew, 1)
   p.turn('ear_' + side(s), 0, 0, -s * 12 * bump(u, s > 0 ? .47 : .61, .03))
  }
  const flip = hold(u, .8, .86, .87, .97)
  p.turn('tail_0', -30 * flip, 5 * wave(u, .2))
  p.turn('tail_1', -14 * flip)
  blink(p, t, [.5, 2, 3.45])
  quiet(p, 'steam')
 },
 walk(p, u) {
  gait(p, u, {order: gaits.amble, stride: 5.4, duty: .62, front: {rise: 1.4, peel: 18, tuck: 12}, rear: {rise: .9, peel: 12, tuck: 4, land: 5}})
  p.move('heart', .6 * wave(u, .02), -.2 + .3 * wave(u, .12, 2))
  p.turn('heart', .9 * wave(u, .05, 2), 4.5 * wave(u, .3), 4 * wave(u, .02))
  p.turn('chest', 0, -7 * wave(u, .3), -5 * wave(u, .06))
  p.turn('neck', -13 + 1.6 * wave(u, .3, 2), 2 * wave(u, .3))
  p.turn('head', 5 - 1.4 * wave(u, .4, 2), 2 * wave(u, .34), 1.4 * wave(u, .1))
  p.turn('tail_0', -8, -9 * wave(u, .4))
  p.turn('tail_1', -6, -8 * wave(u, .5))
  quiet(p, 'steam')
 },
 whistle(p, u, t) {
  // Up on its hind feet, a look to both sides, the whistle to the mouth, two blasts, and an ear for the answer.
  const crouch = hold(u, 0, .035, .045, .09) + .8 * hold(u, .93, .955, .96, 1), up = hold(u, .045, .14, .87, .955)
  const left = look(u, .17, .2, .26, .3), right = look(u, .28, .32, .38, .42), hear = look(u, .77, .8, .85, .89)
  const lift = hold(u, .4, .46, .76, .82), swell = hold(u, .44, .5, .72, .78)
  const blast = hold(u, .5, .515, .57, .6) + hold(u, .635, .65, .72, .75), jolt = bump(u, .515, .022) + bump(u, .65, .022)
  p.move('heart', 0, 2 * up - .9 * crouch + .4 * swell - .4 * jolt, -.6 * up)
  p.turn('heart', 72 * up - 3 * crouch - 2 * jolt + 3 * settle(u, .135, {swings: 7, fade: .05}), 9 * left - 9 * right)
  p.turn('chest', 12 * up + 3 * swell - 6 * jolt)
  p.turn('neck', -35.5 * up + 4 * crouch - 4 * blast)
  gaze(p, 37 * up, 19 * left - 19 * right + 9 * hear)
  p.turn('head', 3 * swell - 2 * blast, 0, 10 * hear)
  p.turn('jaw', -5 * lift)
  p.grow('bib', 1 + .12 * swell - .06 * blast)
  p.turn('tail_0', -66 * up + 24 * jolt)
  p.turn('tail_1', -14 * up + 22 * jolt)
  for (const s of sides) {
   p.grow('cheek_' + side(s), 1 + .24 * swell - .1 * jolt, 1 + .1 * swell, 1)
   p.turn('ear_' + side(s), 0, 0, -s * 10 * blast + s * 14 * hear)
  }
  raise(p, {off: hold(u, .05, .125, .89, .955), grab: hold(u, .35, .42, .79, .87), lift, fall: hold(u, .87, .91, .94, .99)})
  blink(p, t, [1.5, 4.5], .75 * blast)
  plume(p, 'steam', max(0, u - .5), {cycles: 7.4, strength: blast, travel: [0, 1.5, -9]})
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -.8 * k, 1.4 * k)
  p.turn('heart', 5 * k, -3 * k)
  p.turn('neck', 6 * k)
  p.turn('head', -8 * k, 13 * k, 7 * k)
  p.turn('jaw', -12 * k)
  p.turn('tail_0', -20 * k)
  for (const s of sides) p.turn('ear_' + side(s), 24 * k, 0, -s * 14 * k)
  blink(p, 0, [], k)
  quiet(p, 'steam')
 },
 death(p, u) {
  // Sits back, folds forward onto the belly and spreads out flat.
  const back = hold(u, .02, .2, .28, .5), sink = ease(u, .26, .54), rest = ease(u, .42, .74), lean = ease(u, .6, .9)
  p.limp(ease(u, .4, .7))
  p.move('heart', 0, -1.2 * back - 2 * sink, 1.4 * back)
  p.turn('heart', 13 * back)
  p.turn('chest', 4 * back - 4 * sink)
  p.move('belly', 0, .4 * sink)
  p.move('neck', 0, -.5 * rest)
  p.turn('neck', 6 * back - 8 * rest)
  p.move('head', 0, -3.3 * rest)
  p.turn('head', -6 * back + 10 * rest, 12 * lean, 8 * lean)
  p.turn('jaw', -9 * hold(u, .05, .2, .4, .7))
  for (const s of sides) {
   p.step('front_' + side(s), s * 1.6 * sink, .5 * sink, -4.5 * sink, 0, -s * 20 * sink)
   p.step('rear_' + side(s), s * (.6 * back + 2.8 * sink), 0, .5 * sink, 0, -s * 30 * sink)
   p.turn('ear_' + side(s), 14 * rest, 0, -s * 12 * rest)
  }
  carry(p, transforms(spine, whole(p.pose)), [2.6, 5 - 3.2 * ease(u, .46, .6), -20], ease(u, .3, .56))
  p.turn('whistle', 80 * sink)
  p.turn('tail_0', -12 * back + 6 * sink)
  blink(p, 0, [], ease(u, .5, .72))
  quiet(p, 'steam')
 }
}
