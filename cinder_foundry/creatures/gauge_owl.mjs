import {sides} from '../kit.mjs'
import {wave, breath, smooth, drop, hold, bounce, recoil, ring, hit, death} from '../curves.mjs'
import {biped, stand, level, walk, paced} from '../gait.mjs'
import {through} from '../poses.mjs'
import {beam} from '../limbs.mjs'
import {ramps, metal, noise, pick, rim} from '../brushes.mjs'
import {stove, strap, trim, joint} from '../finish.mjs'
import {side} from '../../_build/sides.mjs'

const {iron, steel, red, ivory, copper, gold} = ramps

// Pressure gauge: ivory with ink ticks around the rim, a red zone on the outer side and a dark hub that reads as
// the pupil. c marks the bezel corners and g the light on the glass.
const face = [
 'ct.t.c',
 't....-',
 '..Pg.R',
 't.PP.R',
 '-....R',
 'c-t-tc'
]
function owlDial(f, s) {
 const {x, y, W, side} = f
 if (side !== 1) return metal(iron, 1, f)
 const mark = face[y][s > 0 ? x : W - 1 - x]
 return {c: copper[1], t: iron[3], R: red[4], P: iron[0], g: iron[4], '-': ivory[3], '.': ivory[4]}[mark]
}
// Feather plate: enamel that ends in ivory and black bars.
const bars = [ivory[3], iron[1], iron[2], ivory[4], ivory[3]]
function owlPlume(f) {
 const {x, y, H, side} = f
 if (side > 3) return side === 5 ? ivory[2 + x % 2] : metal(red, 3, f)
 return y < H - bars.length ? metal(red, 3, {...f, H: H - bars.length}) : bars[y - H + bars.length]
}
// Needle with a red tip.
const owlNeedle = f => f.y === 0 && f.side < 5 ? red[f.side === 1 ? 5 : 4] : iron[f.side === 1 ? 1 : 2]
// Roller lid: slats that stay readable when the lid is drawn over the glass.
const owlLid = f => f.side === 1 ? red[f.x % 2 ? 2 : 3] : metal(red, 3, f)
// Lever grip of an ear tuft: ivory with one black band.
const owlGrip = f => f.side < 4 && f.y === f.H - 2 ? iron[1 + f.x % 2] : metal(ivory, 3, f)
// Toes in worn copper with a dark claw at the front end.
function owlTalon(f) {
 const {x, y, W, H, side} = f, front = [W - 1 - x, 0, x, W, H - 1 - y, y][side]
 return front < 2 ? iron[front + (side === 4 ? 2 : 1)] : metal(copper, 3, f)
}
// Breast plates cut into three-texel feathers with a dark split and a bright rounded edge.
function owlScale(f) {
 const {x, y, W, H, side} = f
 if (side > 3) return metal(steel, side === 4 ? 3 : 1, f)
 const at = (x + (W % 2 ? 1 : 0)) % 4
 if (at === 3) return iron[y === H - 1 ? 1 : 3]
 return y === H - 1 ? (at === 1 ? steel[4] : steel[2]) : pick(steel, 2 + (y ? 0 : -1) + (noise(x, y, f, side) > .6 ? 1 : 0))
}
function owlWheel(f) {
 const {x, y, W, H, side} = f
 if (side < 4) return metal(copper, 2, f)
 if (rim(f) === 0) return copper[(x + y) % 3 ? 3 : 4]
 return x === (W - 1) / 2 && y === (H - 1) / 2 ? ivory[4] : x === (W - 1) / 2 || y === (H - 1) / 2 ? copper[2] : iron[1]
}

export const styles = {stove, strap, trim, joint, owlDial, owlNeedle, owlLid, owlPlume, owlGrip, owlTalon, owlScale, owlWheel}

export function model(creature) {
 const {bone, box} = creature('gauge_owl', {
  story: 'Its eyes are a pair of pressure gauges and it reads the boilers all night from the top of the stack. When a needle climbs it turns its head right round to find the leak.',
  role: 'Creature', health: 16, collision: {width: .8, height: 1.8}, yaw: .55, pitch: .16
 })
 bone('heart', 0, 8, 1, null)
 box('iron', 0, 11, 1, 12, 7, 8)
 box('iron', 0, 11.9, 1, 8, 8, 11)
 box('slate', 0, 7.2, -3.2, 7, 2, 2)
 box('stove', 0, 7.8, -5, 7, 5, 1)
 box('guard', 0, 11, 6.8, 9, 7, 1)
 box('strap', 0, 15.7, .9, 12, 2, 10)

 bone('breast', 0, 14.6, -4.4)
 box('owlScale', 0, 13.4, -5.2, 9, 3, 1, {pitch: 12})
 box('owlScale', 0, 11.2, -5.4, 11, 3, 1, {pitch: 12})

 for (const s of sides) {
  bone('wing_' + side(s), s * 6, 14.4, 0)
  box('guard', s * 6.9, 12.6, .2, 2, 5, 8, {roll: s * 6})
  box('trim', s * 6.9, 9.4, 2, 2, 5, 8, {roll: s * 6})
  bone('plume_' + side(s), s * 6.6, 9, 3, 'wing_' + side(s))
  for (let i = 0; i < 3; i++) box('owlPlume', s * (6.3 + .3 * i), 6 - .2 * i, .6 + 2.8 * i, 1, 8, 3, {pitch: -14 - 6 * i})
 }
 bone('tail', 0, 7.5, 6)
 for (const e of [-1, 1, 0]) box('owlPlume', e * 2, 4.6, 7.6 + (e ? 0 : .4), 3, 8, 1, {pitch: -28, roll: -e * 10})

 // The head: a riveted boiler cap with a gauge for each eye. It turns on the collar.
 const X = 4.3, Y = 21.8
 bone('head', 0, 16.4, 0)
 box('iron', 0, 16.4, .5, 7, 2, 7)
 box('iron', 0, 22, .4, 13, 7, 8)
 box('iron', 0, 21.8, .5, 10, 10, 9)
 box('guard', 0, 27.1, .4, 8, 1, 7)
 box('steel', 0, 28, .4, 2, 1, 2)
 box('guard', 0, 22.2, 5.3, 9, 7, 1)
 box('copper', 0, 21.6, 6, 2, 10, 2)
 for (const s of sides) box('trim', s * 6.8, 21.9, 1, 1, 6, 6)
 for (const s of sides) {
  box('owlDial:' + s, s * X, Y, -5, 6, 6, 2)
  for (const e of [-1, 1]) {
   box('copper', s * X, Y + e * 3.5, -5.5, 4, 1, 3)
   box('copper', s * X + e * 3.5, Y, -5.5, 1, 4, 3)
  }
 }
 box('bill', 0, Y - 2.2, -7, 2, 3, 2, {pitch: -14})
 bone('jaw', 0, Y - 3.4, -6, 'head')
 box('copper', 0, Y - 4.1, -6.6, 1, 1, 2)
 for (const s of sides) {
  bone('needle_' + side(s), s * X, Y, -6, 'head')
  box('owlNeedle', s * X, Y + 1.9, -5.9, 1, 2, 1)
  bone('lid_' + side(s), s * X, Y + 3, -6.8, 'head')
  box('owlLid', s * X, Y + 2.5, -6.8, 6, 1, 1)
  bone('brow_' + side(s), s * 1.4, 25.4, -6, 'head')
  box('guard', s * 4.7, 26.6, -6.6, 8, 1, 4, {roll: -s * 4})
  bone('tuft_' + side(s), s * 6.4, 26, -1.4, 'head')
  box('joint', s * 6.6, 26, -1.4, 3, 3, 3)
  box('red', s * 7.3, 27.9, -1.2, 3, 4, 3, {roll: -s * 20, pitch: -12})
  box('owlGrip', s * 8.3, 30.7, -.6, 2, 3, 2, {roll: -s * 20, pitch: -12})
  bone('steam_' + side(s), s * 9.4, 26, -1.4, 'head')
  box('steam', s * 9.4, 26, -1.4, 2, 2, 2)
 }
 bone('valve', 0, 29, .4, 'head')
 box('owlWheel', 0, 29, .4, 5, 1, 5)
 for (const s of sides) {
  bone('leg_' + side(s), s * 2.8, 8, .4)
  beam(box, 'guard', s * 2.8, [8, .4], [4.4, 2.6], 4, 4)
  bone('shin_' + side(s), s * 2.8, 4.4, 2.6, 'leg_' + side(s))
  beam(box, 'steel', s * 2.8, [4.4, 2.6], [1, .8], 2, 2)
  bone('foot_' + side(s), s * 2.8, 1, .8, 'shin_' + side(s))
  box('owlTalon', s * 2.8, .8, -.4, 1, 1, 7)
  for (const e of [-1, 1]) box('owlTalon', s * 2.8 + e * 1.5, .5, -1.6, 1, 1, 5, {yaw: -e * 20})
 }
}

const legs = biped({bend: -1})
const gait = {reach: 5.6, duty: .58, lift: 1.9, peel: 20, curl: 8, toe: 6}
const long = {idle: 4.6, walk: .7, swivel: 3.4, death: 2.6}
// Needle angles, measured outward from the top of the dial.
const zero = -138, calm = -24, high = 92

export const motion = {
 clips: [
  {key: 'idle', length: long.idle, loop: true}, {key: 'walk', length: long.walk, loop: true, extra: paced(long.walk, gait)},
  {key: 'swivel', length: long.swivel, gesture: true}, hit, death(long.death)
 ],
 needles(p, left, right = left) {
  p.turn('needle_left', 0, 0, -left)
  p.turn('needle_right', 0, 0, right)
 },
 // The lids roll down over the glass. `shut` runs from 0 to 1.
 lids(p, shut) {
  for (const s of sides) p.grow('lid_' + side(s), 1, 1 + 5 * shut, 1)
 },
 brows(p, raise, tilt = 0) {
  for (const s of sides) {
   p.move('brow_' + side(s), 0, raise)
   p.turn('brow_' + side(s), 0, 0, s * tilt)
  }
 },
 // The plumes hang from the wing plates and the tuft levers from their pins, so both answer late.
 wings(p, open, late = open, swing = 0) {
  for (const s of sides) {
   p.turn('wing_' + side(s), swing, 0, s * open)
   p.turn('plume_' + side(s), swing * .6, 0, s * late * .5)
  }
 },
 tufts(p, pitch, spread = 0) {
  for (const s of sides) p.turn('tuft_' + side(s), pitch, 0, -s * spread)
 },
 idle(p, u) {
  const t = u * long.idle, sway = wave(u)
  const look = through(u, [[0, 0], [.06, 0], [.11, 1], [.29, 1], [.35, -.8], [.5, -.8], [.56, 0], [1, 0]])
  const tilt = through(u, [[0, 0], [.6, 0], [.66, 1], [.84, 1], [.91, 0], [1, 0]])
  const fluff = hold(t, 1.55, 1.8, 2.05, 2.5), shiver = fluff * wave(t * 5)
  p.move('heart', .4 * sway, -.5 - .3 * breath(2 * u) + .35 * fluff)
  p.turn('heart', .8 * wave(2 * u, .1) + 2 * fluff, 2 * look, -1.4 * sway + 1.5 * shiver)
  p.move('breast', 0, .15 * fluff, -.25 * breath(2 * u) - .6 * fluff)
  p.turn('breast', 3 * fluff)
  p.move('head', -.5 * tilt, 1 * tilt)
  p.turn('head', 1.5 * wave(2 * u, .3) - 3 * Math.abs(look), 40 * look - 8 * tilt, 17 * tilt + 1.4 * sway)
  motion.wings(p, 1.5 + 1.5 * wave(2 * u, .3) + 11 * fluff + 3 * shiver, 2 * wave(2 * u, .45) + 12 * fluff - 4 * shiver)
  p.turn('tail', -3 * fluff + 1.5 * wave(2 * u, .4), 0, 3 * wave(u, .15) + 7 * fluff * wave(t * 5, .3))
  motion.tufts(p, 2 * wave(2 * u, .45) - 8 * Math.abs(look), 2 * wave(u, .3) + 9 * tilt + 4 * shiver)
  motion.brows(p, .4 * tilt + .25 * Math.abs(look), 5 * tilt)
  const twitch = 16 * ring(t, .65, 4, 5) + 12 * ring(t, 3.1, 5, 6)
  motion.needles(p, calm + 7 * wave(u, .1) + 14 * look + twitch + 5 * shiver, calm + 7 * wave(u, .4) - 9 * look + 12 * tilt - .7 * twitch - 5 * shiver)
  motion.lids(p, Math.max(hold(t, .35, .45, .45, .6), hold(t, 1.5, 1.7, 2, 2.3), hold(t, 3.4, 3.5, 3.5, 3.65)))
  stand(p, legs)
 },
 walk(p, u) {
  const sway = wave(u, .05)
  p.move('heart', 1.1 * sway, -.4 + .35 * wave(2 * u, .35))
  p.turn('heart', -3 + 1.2 * wave(2 * u, .1), 5 * wave(u, .3), -6.5 * sway)
  p.move('head', -.3 * sway, 0, .5 * wave(2 * u, .1))
  level(p, 'head', 1.5 * wave(2 * u, .2), 0, 2.5 * wave(u, .15))
  motion.wings(p, 9 + 3 * wave(2 * u, .3), 6 + 6 * wave(2 * u, .5))
  for (const s of sides) p.turn('wing_' + side(s), 4 * wave(u, .3) * s, 0, 5 * wave(u, .1))
  p.turn('tail', 3 * wave(2 * u, .35), 0, 8 * wave(u, .15))
  motion.tufts(p, 4 * wave(2 * u, .3), 2 + 3 * wave(2 * u, .45))
  motion.needles(p, calm + 9 * wave(2 * u, .2), calm + 9 * wave(2 * u, .45))
  walk(p, u, legs, gait)
 },
 swivel(p, u) {
  // Five clicks carry the face round to the back while the needles climb, the whistle blows, then it all unwinds.
  const t = u * long.swivel, clicks = [.35, .55, .75, .95, 1.15], brace = hold(t, .05, .3, 2.55, 3.1)
  const turned = clicks.reduce((sum, at) => sum + smooth((t - at) / .15) + .14 * bounce(t, at + .15, .08), 0) / clicks.length
  const back = smooth((t - 2.05) / .65), blow = hold(t, 1.35, 1.5, 1.9, 2.1), shake = blow * wave(t * 9)
  const knock = clicks.reduce((sum, at) => sum + bounce(t, at + .15, .1), 0), late = ring(t, 2.62, 1.8, 4.5)
  p.move('heart', 0, -.5 - .9 * bounce(t, .25, .25) - .5 * brace + .5 * blow)
  p.turn('heart', -2 * brace + 3 * blow, 9 * turned * (1 - back) - 5 * bounce(t, .25, .25) - 6 * late, 1.2 * shake)
  p.move('breast', 0, 0, -.5 * blow)
  p.move('head', 0, .5 * blow + .25 * knock)
  p.turn('head', 5 * blow, -10 * bounce(t, .25, .22) + 196 * turned * (1 - back) - 24 * late, 1.5 * shake)
  p.turn('valve', 0, -300 * smooth((t - 1.1) / .8) + 300 * smooth((t - 2.2) / 1.1))
  p.turn('jaw', -22 * blow)
  const heat = smooth((t - .35) / 1.1) * (1 - smooth((t - 2) / .7))
  motion.needles(p, calm + (high - calm) * heat + 5 * knock + 6 * shake + 22 * ring(t, 2.6, 2.6, 4), calm + (high - calm) * heat - 5 * knock - 6 * shake - 22 * ring(t, 2.6, 2.6, 4))
  motion.brows(p, .7 * blow + .3 * knock, 6 * blow - 4 * brace * (1 - blow))
  motion.tufts(p, -6 * knock - 10 * blow + 12 * late, 14 * blow + 6 * shake)
  motion.wings(p, 5 * brace + 13 * blow + 3 * shake + 5 * late, 4 * brace + 16 * blow - 4 * shake + 9 * late)
  p.turn('tail', -8 * blow - 5 * brace - 12 * bounce(t, .25, .25), 0, 4 * shake - 8 * late)
  motion.lids(p, Math.max(.35 * hold(t, .1, .25, .3, .45), hold(t, 2.2, 2.35, 2.5, 2.7)))
  for (const s of sides) p.grow('steam_' + side(s), hold(t, 1.32, 1.36, 2.05, 2.1))
  stand(p, legs)
 },
 hit(p, u) {
  const t = u * hit.length, k = recoil(u), late = recoil(Math.max(0, u - .1))
  p.move('heart', 0, -.5 - 1.3 * k, 1.2 * k)
  p.turn('heart', 6 * k, 6 * k, 3 * k)
  p.turn('head', -5 * k + 4 * late, -14 * k, -10 * k)
  motion.wings(p, 40 * k, 34 * late)
  motion.tufts(p, -20 * late, 14 * k)
  p.turn('tail', -24 * k - 6 * late)
  p.turn('jaw', -20 * k)
  motion.brows(p, -.3 * k, -6 * k)
  motion.needles(p, calm + 40 * k + 34 * ring(t, .1, 5, 9), calm + 30 * k - 34 * ring(t, .1, 5, 9))
  motion.lids(p, .95 * k)
  stand(p, legs)
 },
 death(p, u) {
  // The pressure drops: it sways, sits down on its feet, the wings slide out to the floor and the head nods off.
  const t = u * long.death, sway = hold(t, 0, .25, .35, .7), sit = drop((t - .45) / .4)
  const thud = t > .8 ? bounce(t, .95, .16) : 0, slide = smooth((t - .75) / .55), nod = drop((t - 1.05) / .45)
  const settle = t > 1.45 ? bounce(t, 1.62, .18) : 0, lean = smooth((t - 1.2) / .7)
  p.move('heart', 0, -.5 - .5 * sway, .8 * sit)
  p.turn('heart', 6 * sway - 3 * sit - 4 * lean, 0, 4 * sway - 4 * lean)
  p.move('breast', 0, 0, .3 * sit)
  p.move('head', 0, 1.1 * nod, -1.6 * nod)
  p.turn('head', -8 * sway + 8 * sit * (1 - nod) - 22 * nod + 4 * settle, 14 * nod, -6 * sway - 16 * nod + 3 * settle)
  for (const s of sides) {
   p.turn('wing_' + side(s), 0, 0, s * (16 * sway * (1 - sit) + 30 * sit + 2 * slide - 7.5 * lean + 6 * thud) + 6.5 * lean)
   p.turn('plume_' + side(s), 0, 0, s * (10 * sit + 3 * slide))
  }
  p.turn('tail', -20 * sway - 30 * sit + 7 * lean)
  motion.tufts(p, 8 * sit - 14 * nod, 10 * thud + 34 * smooth((t - 1.2) / .6))
  motion.brows(p, -.5 * nod, -4 * nod)
  p.turn('jaw', -14 * smooth((t - 1.3) / .4))
  p.turn('valve', 0, 260 * smooth(t / 2.2))
  const fall = smooth((t - .3) / 1.4), flick = 14 * ring(t, .8, 3, 3)
  motion.needles(p, calm + (zero - calm) * fall + flick, calm + (zero - calm) * smooth((t - .15) / 1.5) - flick)
  motion.lids(p, Math.max(.4 * sway, smooth((t - 1.1) / .7)))
  const rest = {z: -1.1 * sit}
  p.land(sit, /heart/)
  p.move('heart', 0, .8 * sit)
  stand(p, legs, rest)
  p.land(smooth(4 * sit), /heart|leg|shin/)
  p.move('heart', 0, .25 * sit + .5 * thud)
  stand(p, legs, rest)
 }
}
