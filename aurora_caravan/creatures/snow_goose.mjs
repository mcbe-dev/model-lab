import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, plumage, drawn, ramp, shade, hash} from '../coat.mjs'
import {gait, gaits, angles} from '../limbs.mjs'
import {rotate} from '../rig.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look, dart, plume, quiet, settle} from '../moves.mjs'

const {max, floor, hypot, sin, PI} = Math
const snowy = ramp('5d6a8a 7e8da9 a0adc4 bfc9da d8dfe9 eaeef4 f7f7f5 fffdf7')
const rust = ramp('8f4a22 ad6430 c98649 dfa670 eec696 f8e2c6')
const rose = ramp('6e2740 94405a b8586c d6747f ea969a f7bab6')
const ink = ramp('11131a 1a1d27 262b38 353c4c 49536a 66738a')
const yarn = ramp('86300f ad450e d05c13 e87422 f6903c ffb268')
const cream = ramp('b9a692 d3c3b0 e8dccb f6eee1')
const brass = ramp('7c4a16 a86c1e d0942e ecb848 fcdc84')
const light = ramp('14b48c 2edcae 66f2cc a6ffe6 eafff9')

const down = plumage((x, y) => [snowy, y < 6.6 ? 3.4 : y < 8.6 ? 4.6 : y < 12.4 ? 6 : 5.6, 1.5], {slant: .3})
const breast = plumage((x, y) => [snowy, y < 6.6 ? 3.6 : y < 8.6 ? 5 : 6.4, 1.2])
const thigh = coat((x, y) => [snowy, y < 4.8 ? 3.6 : 5.2], {rim: .8, length: 4, share: .7})
// Rust from the marsh mud: strong around the bill, gone behind the eye.
const stain = (x, y, z) => {
 const far = hypot(x * .7, y - 25, z + 13.4)
 return far < 2.6 ? [rust, 3] : far < 3.4 ? [rust, 4] : far < 4.2 ? [rust, 5] : [snowy, y < 25 ? 5.2 : 6.3]
}
const skin = coat(stain, {length: 4, share: .6})
const face = drawn(skin, {
 2: `
  .kkk..
  looo..
  looo..
  .oo...`,
 0: `
  ..kkk.
  ..oool
  ..oool
  ...oo.`
}, {o: [yarn, 3], l: [yarn, 4], k: [ink, 1.6]})
// Goose necks are furrowed: slanting grooves run around them.
const furrow = Object.assign(f => {
 const [x, y, z] = f.at, along = f.side % 2 || f.side > 3 ? x : z
 const part = floor(along + y * .7 + 300) % 3
 return shade(snowy, 5.8 + (part === 0 ? -1.9 : part === 1 ? .9 : 0) - (f.side === 5 ? 1 : 0))
}, {world: true})

// Wing feathers lie along the wing, from the shoulder to the tips at the back.
// Every layer ends in a shaded lower edge, so it stands off the one below.
const lay = ({side, x, y, W, H}) => side > 3 ? [H - 1 - y, x, H] : side === 1 ? [1, y, 9] : side === 3 ? [8, y, 9] : [side ? x : W - 1 - x, y, W]
const edge = f => shade(snowy, 5 - (f.y % 3 === 2 ? 1.4 : 0) - (f.y === f.H - 1 ? 1 : 0))
function covert(f) {
 if (f.side === 1) return edge(f)
 const [along, across] = lay(f), row = across >> 1, part = (along + row % 2 * 2) % 4
 if (f.side < 4 && across === f.H - 1) return shade(snowy, part > 1 ? 3 : 4.2)
 return shade(snowy, [6.4, 7, 6, 4][(part + across % 2) % 4] - (across % 2 && part > 1 ? .8 : 0) - (f.side === 5 ? 2 : 0))
}
function flight(f) {
 if (f.side === 1) return edge(f)
 const [along, across, length] = lay(f), gap = across % 2
 if (f.side < 4 && across === f.H - 1) return shade(snowy, along % 3 === 2 ? 3.8 : 2.8)
 if (length - along < 4 && f.side < 4) return shade(snowy, (gap ? 1.6 : 3) + (length - along > 2 ? .7 : 0))
 return shade(snowy, (gap ? 4.7 : 6.4) + (gap && hash(along >> 1, across) > .6 ? 1 : 0) - (f.side === 5 ? 1.6 : 0))
}
function primary(f) {
 const [along, across, length] = lay(f), gap = across % 2, tip = length - 1 - along
 return shade(ink, (gap ? .8 : 2.7) + (along < 2 ? 1.2 : 0) - (tip < 2 ? .8 : 0) + (!gap && along % 5 === 2 ? 1.2 : 0) - (f.side === 5 ? 1 : 0))
}
const plumes = ({side, x, y, H}) => side === 4 ? shade(snowy, (x % 2 ? 4.4 : 6.6) - (y < 1 ? 1 : 0)) : shade(snowy, (side === 5 ? 2.4 : 4) + (x % 2 ? 0 : 1))

// A straight wedge: the ridge runs on from the forehead to a pale nail, and the
// black grin of a snow goose lies along the cutting edge.
const horn = f => shade(rose, (f.side === 4 ? 4.4 : f.side === 5 ? 1 : f.y ? 3 : 3.8) + (f.side === 4 && (f.x + f.y) % 3 === 0 ? .8 : 0))
const bill = drawn(horn, {
 0: `
  .d...
  .....`,
 2: `
  ...d.
  .....`
}, {d: [rose, 1]})
const grin = drawn(horn, {
 0: `
  ....
  kkkk`,
 2: `
  ....
  kkkk`
}, {k: [ink, .8]})
const nail = drawn(horn, {
 0: `k.n`, 1: `nn`, 2: `n.k`,
 4: `
  ..
  ..
  nn`
}, {k: [ink, .8], n: [cream, 2.2]})
const gape = f => f.side === 4 ? shade(rose, f.y > 0 ? 2 : .4) : shade(rose, f.side === 5 ? 1.4 + f.y % 2 : f.x % 3 ? 2 : 3)
const gaze = ({side, x, y, W}) => shade(light, side % 2 || side > 3 ? 2 : [4, 2, 2, 1][2 * y + (side ? x : W - 1 - x)])
const shin = f => shade(rose, (f.side === 1 ? 4 : f.side === 3 ? 2.2 : 3.2) - ((f.y + (f.side > 3 ? f.x : 0)) % 2 ? 1 : 0) - (f.side === 5 ? 1 : 0))
// A lit ridge with a claw at the tip; the outer toes carry the dark web on their inner half.
const toe = ({side, x, y, H}, inner) => {
 const webbed = x === Number(inner)
 if (side === 5) return shade(rose, y % 2)
 if (side === 4) return webbed ? shade(rose, y === H - 1 ? 2.4 : 1.4 + y % 2 * .6) : y === H - 1 ? shade(ink, 3) : shade(rose, 4.4 - y % 2 * .8)
 return shade(rose, side === 1 ? webbed ? 1.6 : 2.8 : side === 3 ? 1.6 : 2.4 + x % 2 * .8)
}
// Knitted wool: ribbed edges, slanting stitches and a row of cream lozenges.
const knit = ({side, x, y, H}) => {
 if (side > 3) return shade(yarn, (side === 4 ? 4 : 1.4) - (x + y >> 1) % 2)
 if (H > 2 && y === 1 && x % 3) return shade(cream, 1.6 + x % 3)
 if (y === H - 1) return shade(yarn, 1 + x % 2)
 return shade(yarn, 3 + (x + y) % 2)
}
const tassel = ({side, x, y, W, H}) => {
 if (side % 2 === 0) return
 if (y > H - 3 && (x + (side === 3 ? W - 1 : 0)) % 2) return
 if (y === H - 4 || y === 1) return shade(cream, y === 1 ? 2 : 2.8)
 return shade(yarn, (side === 1 ? 3.4 : 2.4) + (x + y) % 2 - (y > H - 3 ? 1 : 0))
}
const badge = ({side, x, y}) => shade(brass, side === 1 ? (x + y) % 2 ? 2.4 : 4 : side === 4 ? 4 : 1 + (x + y) % 2)

export function model(creature) {
 const {bone, box} = creature('snow_goose', {
  story: 'A snow goose takes the roll call at every camp and honks at whoever is late. It wears the caravan scarf as a badge of office.',
  role: 'Creature', health: 14, collision: {width: .7, height: 1.6}, yaw: .62, pitch: .2,
  paints: {down, breast, face, skin, furrow, covert, flight, primary, plumes, bill, grin, nail, gape, gaze, shin, toe, knit, tassel, badge, thigh}
 })
 bone('heart', 0, 8.5, 1.4, 'root')
 box('down', 0, 9, 2.1, 8, 6, 9)
 box('down', 0, 5.8, .8, 5, 2, 8)
 box('down', 0, 12.2, 1.2, 7, 2, 9)
 box('down', 0, 10, 7.2, 6, 5, 6, {pitch: -10})
 box('down', 0, 7.6, 6.2, 5, 3, 6, {pitch: -25})
 bone('tail', 0, 11.4, 8.6)
 box('plumes', 0, 12.2, 11.2, 3, 1, 5, {pitch: -14})
 for (const s of sides) box('plumes', s * 1.9, 11.7, 10.6, 2, 1, 5, {pitch: -11, yaw: s * 14})

 bone('chest', 0, 8.6, -2)
 box('breast', 0, 9.6, -4.9, 9, 6, 5)
 box('breast', 0, 9.3, -7.2, 7, 6, 3)
 box('breast', 0, 6.4, -4.7, 7, 3, 5, {pitch: 18})
 box('breast', 0, 12.6, -5, 6, 3, 5, {pitch: -20})

 bone('neck_0', 0, 11.6, -5, 'chest')
 box('furrow', 0, 13, -6.4, 5, 6, 5, {pitch: -34})
 box('knit', 0, 14.2, -7.2, 7, 3, 7, {pitch: -22})
 box('knit', 1.7, 13.2, -10.8, 3, 3, 2, {pitch: -14, roll: 8})
 box('badge', 1.7, 13.3, -12, 2, 2, 1, {pitch: -14, roll: 8})
 bone('scarf_0', 2.5, 12, -11, 'neck_0')
 box('tassel', 2.9, 8.4, -11.1, 3, 7, 0, {roll: 5})
 bone('scarf_1', .9, 12, -10.6, 'neck_0')
 box('tassel', .3, 9.4, -10.6, 3, 5, 0, {roll: -8})
 bone('neck_1', 0, 15, -7.6, 'neck_0')
 box('furrow', 0, 17.2, -7.9, 4, 6, 4, {pitch: -10})
 box('knit', 0, 16.4, -7.8, 6, 2, 6, {pitch: -12})
 bone('neck_2', 0, 19.4, -8.2, 'neck_1')
 box('furrow', 0, 21, -7.9, 3, 6, 4, {pitch: 9})
 bone('neck_3', 0, 23, -7.6, 'neck_2')
 box('furrow', 0, 23.8, -7.4, 3, 3, 3, {pitch: 6})

 bone('head', 0, 24.6, -7.4, 'neck_3')
 box('face', 0, 26.3, -8.4, 5, 4, 6)
 box('skin', 0, 28.4, -8, 3, 1, 4)
 box('skin', 0, 24.3, -8.7, 4, 2, 4)
 box('skin', 0, 26.5, -11, 4, 2, 3, {pitch: -26})
 box('grin', 0, 24.3, -12.2, 3, 2, 4)
 box('bill', 0, 25.35, -12.8, 3, 2, 5, {pitch: -26})
 box('nail', 0, 24.4, -15.5, 2, 1, 3, {pitch: -26})
 bone('eyes', 0, 26.3, -9.4, 'head')
 for (const s of sides) box('gaze', s * 2.3, 26.3, -9.4, 1, 2, 2)
 bone('jaw', 0, 24, -10.6, 'head')
 box('gape', 0, 23.3, -13, 2, 1, 5, {pitch: -3})
 for (let i = 0; i < 3; i++) {
  bone('steam_' + i, 0, 23.6, -19.6, 'head')
  box('steam', 0, 23.6, -19.6, 3 - i, 3 - i, 3 - i)
 }

 for (const s of sides) {
  const name = side(s)
  bone('wing_' + name, s * 4.6, 12, -3.8, 'heart')
  box('covert', s * 5.4, 11, -.7, 1, 4, 8, {roll: s * 6, yaw: s * 7})
  box('flight', s * 4.9, 9.3, .9, 1, 7, 8, {roll: s * 3, yaw: s * 5})
  bone('fore_' + name, s * 4.5, 12, 2.6, 'wing_' + name)
  box('flight', s * 4.2, 9.9, 5, 1, 6, 8, {pitch: -6, yaw: -s * 5})
  bone('hand_' + name, s * 4, 12, 5.6, 'fore_' + name)
  // The black tips lie over the tail like a roof and cross at the end.
  box('primary', s * 3.2, 12.3 + s * .2, 8.8, 1, 3, 7, {pitch: -7, yaw: -s * 12, roll: s * 24})
  box('primary', s * 2, 13.1 + s * .2, 13.2, 1, 2, 6, {pitch: -7, yaw: -s * 15, roll: s * 24})
  // More of them hide against the rump and fan out below the others.
  bone('fan_' + name, s * 3.6, 11.6, 5.4, 'hand_' + name)
  box('primary', s * 3.1, 10.2, 8.4, 1, 4, 7, {pitch: -7, yaw: -s * 10})
 }
 for (const s of sides) {
  const name = side(s), x = s * 3.1
  bone('leg_' + name, x, 8.4, 1, 'heart')
  box('thigh', x + s * .2, 6.6, 1.6, 3, 4, 4, {pitch: -18})
  bone('shin_' + name, x, 4.6, 2.8, 'leg_' + name)
  box('shin', x, 4.1, 2.6, 2, 2, 2, {pitch: 20})
  box('shin', x, 2.6, 1.9, 1, 4, 2, {pitch: 24})
  bone('paw_' + name, x, 1.2, 1.2, 'shin_' + name)
  box('toe:2', x, .5, -1.1, 1, 1, 6)
  for (const e of sides) {
   bone('toe_' + (e * s > 0 ? 'out_' : 'in_') + name, x, .5, 1.2, 'paw_' + name)
   box('toe:' + (e > 0 ? 0 : 1), x + e * (e * s > 0 ? 1.5 : 1.3), .5, -.7, 2, 1, 4, {yaw: -e * (e * s > 0 ? 20 : 14)})
  }
 }
}

const rad = PI / 180, unit = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const necks = ['neck_0', 'neck_1', 'neck_2', 'neck_3', 'head']
// Leans the four neck segments and the head, measured from rest and from the body,
// so the head stays level unless its own lean says otherwise.
function crane(p, leans, turns = []) {
 necks.forEach((name, i) => p.turn(name, leans[i] - (leans[i - 1] ?? 0), turns[i] ?? 0))
}
// A wing swings out from the shoulder like a gate, tilts until its feathers trail
// behind it and lifts its tip, while forearm and hand slide out to full length.
function spread(p, s, {open = 0, tilt = 0, lift = 0, reach = 0, fan = 0, flex = 0, splay = reach}) {
 const name = side(s), raised = max(0, lift) / 45
 // The shoulder sinks into the body as the wing goes up, so no gap opens below it.
 p.move('wing_' + name, -s * 1.3 * raised, -.6 * raised)
 p.turn('wing_' + name, ...angles(unit.map(v => rotate(rotate(rotate(v, [0, s * open * rad, 0]), [-tilt * rad, 0, 0]), [0, 0, s * lift * rad]))))
 p.move('fore_' + name, 0, 0, 2.5 * reach)
 p.turn('fore_' + name, fan * .4, s * flex)
 p.move('hand_' + name, 0, 0, 2 * reach)
 p.turn('hand_' + name, fan * .6, s * (flex + 12 * reach), -s * 24 * reach)
 p.turn('fan_' + name, 18 * splay)
}
// The webs fold together while a foot is in the air.
function furl(p, s, share) {
 p.turn('toe_out_' + side(s), 0, s * 14 * share)
 p.turn('toe_in_' + side(s), 0, -s * 14 * share)
}

export const motion = {
 clips: [
  {key: 'idle', length: 4.6, loop: true}, {key: 'walk', length: 1.05, loop: true, rate: .56},
  {key: 'honk', length: 4.6, gesture: true}, hit(), death(2.4)
 ],
 limbs: {left: -1, right: -1},
 soft: {
  tail: {freq: 5, damp: .4, limit: 16, slack: .2},
  scarf_0: {freq: 1.8, damp: .3, hang: .8, limit: 60, slack: .4}, scarf_1: {freq: 2, damp: .32, hang: .8, limit: 60, slack: .6}
 },
 idle(p, u, t) {
  const back = look(u, .2, .28, .46, .58), tilt = look(u, .72, .76, .84, .92), lift = bump(u, .66, .05)
  const lean = .5 * wave(u, .1)
  p.move('heart', lean + .5 * bump(u, .66, .1), 0)
  p.turn('heart', 0, -2 * back, -1.4 * lean)
  p.turn('chest', .8 * breath(u), 2 * back)
  // It turns its head all the way back and counts who is following.
  crane(p, [2 * wave(u, .1) + 5 * back, 3 * wave(u, .16) + 9 * back, 2 * wave(u, .22) + 4 * back, 0, 3 * tilt], [14 * back, 24 * back, 26 * back, 24 * back, 40 * back - 14 * tilt])
  p.turn('head', 0, 0, 10 * tilt)
  p.turn('tail', 0, 15 * settle(u, .5, {swings: 14, fade: .06}))
  p.step('right', -.3 * lift, 1.3 * lift, 0, -14 * lift)
  furl(p, -1, lift)
  for (const s of sides) spread(p, s, {open: 3 * bump(u, .53, .05), lift: 2 * breath(u)})
  quiet(p, 'steam')
  blink(p, t, [.7, 1.4, 3.2])
 },
 walk(p, u) {
  gait(p, u, {order: gaits.waddle, stride: 5.8, rise: 1.8, duty: .62, tuck: 10})
  // The weight falls onto the planted foot, and the neck keeps the head upright.
  p.move('heart', .8 * wave(u, .05), -.2 + .2 * wave(u, .15, 2))
  p.turn('heart', 1, 5 * wave(u, .3), -5.5 * wave(u, .05))
  p.turn('chest', 0, -3 * wave(u, .3), 2 * wave(u, .05))
  const nod = dart(u)
  crane(p, [16 * nod - 3, 22 * nod - 2, 10 * nod, 0, 0], [-2 * wave(u, .3)])
  p.turn('neck_1', 0, 0, 3 * wave(u, .05))
  p.turn('tail', 3 * wave(u, .1, 2), -9 * wave(u, .1))
  for (const s of sides) {
   const swing = (u - (s > 0 ? 0 : .5) + 1) % 1
   furl(p, s, swing < .62 ? 0 : sin(PI * (swing - .62) / .38))
   spread(p, s, {open: 1.5 + 1.5 * wave(u, .1, 2), lift: 1.5})
  }
  quiet(p, 'steam')
 },
 honk(p, u, t) {
  // Draws back, opens up, honks twice at the late ones, beats its wings and tidies up.
  const coil = hold(u, .03, .13, .2, .26), reach = hold(u, .2, .26, .47, .56), cry = hold(u, .24, .265, .33, .36) + hold(u, .385, .41, .47, .5)
  const tall = hold(u, .48, .56, .7, .8), beat = hold(u, .5, .54, .68, .72), flap = wave(u, .52, 1 / .09) * beat
  crane(p,
   [18 * coil - 12 * reach + 12 * tall, 25 * coil - 28 * reach - 8 * cry + 8 * tall, 10 * coil - 42 * reach - 10 * cry - 8 * tall, -22 * coil - 42 * reach - 8 * cry - 8 * tall, -6 * coil + 10 * reach - 4 * cry],
   [0, 0, 0, 0, 0])
  p.move('heart', 0, -.8 * coil + .4 * tall + .35 * flap, .9 * coil - .8 * reach)
  p.turn('heart', 3 * coil + 5 * reach + 12 * tall)
  p.turn('jaw', -26 * cry)
  p.turn('tail', -14 * reach - 8 * tall, 14 * settle(u, .86, {swings: 14, fade: .05}))
  for (const s of sides) {
   const late = s > 0 ? 0 : .012
   const open = hold(u, .1 + late, .23 + late, .74 + late, .87 + late), out = hold(u, .15 + late, .26 + late, .7 + late, .82 + late)
   const shuffle = bump(u, s > 0 ? .9 : .94, .03)
   spread(p, s, {open: 74 * open + 7 * shuffle, tilt: 34 * open + 20 * tall * open, lift: (20 * reach + 7 * cry + 10 * tall) * open + 29 * flap + 5 * shuffle, reach: out, fan: -14 * out, flex: -10 * flap})
  }
  plume(p, 'steam', u, {cycles: 7, strength: cry, travel: [0, 2, -9]})
  blink(p, t, [.35, 3.9], .55 * coil + .4 * cry)
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -.7 * k, 1.5 * k)
  p.turn('heart', 7 * k, -4 * k)
  crane(p, [16 * k, 24 * k, 14 * k, -8 * k, 8 * k], [0, 6 * k, 6 * k, 0, 10 * k])
  p.turn('jaw', -22 * k)
  p.turn('tail', -14 * k)
  for (const s of sides) spread(p, s, {open: 26 * k, tilt: 10 * k, lift: 14 * k, reach: .3 * k})
  quiet(p, 'steam')
  blink(p, 0, [], k)
 },
 death(p, u) {
  const sway = hold(u, 0, .12, .16, .4), sink = ease(u, .14, .5), droop = ease(u, .3, .66), lie = ease(u, .42, .84)
  p.limp(ease(u, .2, .6))
  p.move('heart', .8 * sway, -3.8 * sink + .5 * lie)
  p.turn('heart', 5 * sway * (1 - sink) - 3 * sink - 3 * lie, 0, -5 * sway + 3 * sink)
  p.turn('chest', -8 * lie)
  crane(p,
   [10 * sway - 34 * lie, 20 * sway - 92 * lie, -114 * lie, -100 * lie, -8 * sway + 12 * lie],
   [22 * lie, 16 * lie, 10 * lie, 6 * lie, 10 * lie])
  p.turn('jaw', -14 * hold(u, .02, .12, .3, .6))
  p.turn('tail', 14 * lie)
  for (const s of sides) {
   p.step(side(s), s * .8 * sink, 0, .3 * sink, 0, -s * 12 * sink)
   spread(p, s, {open: 20 * sway + 36 * droop, tilt: 8 * sway - 8 * droop, lift: 10 * sway - 17 * droop, reach: .4 * droop, fan: 12 * droop, splay: 0})
  }
  quiet(p, 'steam')
  blink(p, 0, [], ease(u, .56, .76))
 }
}
