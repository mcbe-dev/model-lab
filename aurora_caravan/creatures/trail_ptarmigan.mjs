import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {drawn, hash, shade, ramp} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look, dart} from '../moves.mjs'

const {max, min, abs, floor, cos, PI} = Math
const down = ramp('5f6488 7c82a6 9aa1c0 b5bcd5 ccd3e5 e0e5f1 f0f3fa fdfeff')
const jet = ramp('0d0f17 171a25 222736 30374a 434c62 5a657e')
const scarlet = ramp('6a0e1d 96162a c02433 e03c3c f4614e ff947a')
const paper = ramp('b39a6e d3bd92 ead9b4 f8ecd0 fffaea')
const canvas = ramp('8c3210 b4460e d65c14 ea7420 f68f38 ffb064')
const metal = ramp('7c4a16 a86c1e d0942e ecb848 fcdc84')

// Rounded feathers in staggered rows. They sit on the texels of a face, so every
// rim stays crisp, and run on round the corners. The color field is in model space.
function feathers(region, {seed = 0} = {}) {
 return Object.assign(f => {
  const {side, x, y, H, size: [w, , d]} = f, [tones, base, strength = 1] = region(...f.at, f)
  const fall = side === 4 ? H - 1 - y : y, row = floor(fall / 3), part = fall % 3
  const across = [0, d, d + w, 2 * d + w, d, d][side] + x + (row % 2) * 2, place = across % 4
  const edge = place === 0 || place === 3, shaded = hash(floor(across / 4), row + side * 3, seed) > .8
  const level = base - (shaded ? .7 * strength : 0) - (part === 2 ? edge ? 2 * strength : 0 : part === 1 && edge ? .6 * strength : 0) + (part === 2 && !edge ? .8 * strength : 0)
  return shade(tones, level - (side === 5 ? 1 : 0))
 }, {world: true})
}
// Flight feathers lie along the wing with a dark shaft each. The last texel of
// every second one is missing its light edge, which makes the hem ragged.
function quills(base, shaft, reach) {
 return f => {
  const {side, x, y, W, H} = f
  if (side > 3 || side % 2) return shade(down, base - (side === 5 ? 2 : 0) - (x + y) % 2)
  const along = side ? x : W - 1 - x, line = y % 2
  if (along === W - 1) return shade(down, line ? base - 1 : base - 2)
  if (line) return along >= W - 1 - reach ? shade(...shaft) : shade(down, base - 1)
  return shade(down, base + (y === 0 ? 1 : 0) + (along > W / 2 ? .6 : 0))
 }
}

const body = feathers((x, y, z) => [down, y < 6 ? 4 : y < 8.5 ? 5 : 6, .9])
const breast = feathers((x, y) => [down, y < 7 ? 5 : 6.4, 1])
const nape = feathers((x, y) => [down, y < 14.6 ? 5.6 : 6.4, .9], {seed: 2})
const fluff = feathers((x, y) => [down, y < 4 ? 5.4 : 5, .9], {seed: 1})
const covert = feathers(() => [down, 5, 1.2], {seed: 4})
const quill = quills(5, [down, 2], 5)
const primary = quills(4, [jet, 3], 5)
const fan = f => {
 const {side, x, y, H} = f
 if (side === 3) return shade(down, 6 - x % 2)
 if (side === 4 || side === 5) return y < 1 && side === 4 ? shade(down, 6 - x % 2) : shade(jet, (side === 4 ? 3 : 1) - (x % 3 === 1 ? 2 : 0) + (y > H - 3 ? -1 : 0))
 return shade(jet, 2 - (x >> 1) % 2)
}
// A black line runs from the bill through the eye.
const face = drawn(nape, {
 0: `
  ..
  ..
  kk
  .k`,
 1: `
  .....
  .....
  k...k
  kk.kk`,
 2: `
  ..
  ..
  kk
  k.`
}, {k: [jet, 1]})
const skull = drawn(nape, {
 0: `
  ......
  ......
  ...k..
  ......`,
 2: `
  ......
  ......
  ..k...
  ......`
}, {k: [jet, 2]})
const bill = f => shade(jet, (f.side === 4 ? 5 : f.side === 5 ? 0 : 3) - (f.y === f.H - 1 && f.H > 1 ? 2 : 0) - (f.x % 2 && f.side !== 5 ? 1 : 0))
const claw = f => shade(jet, f.side === 4 ? 4 - (f.y ? 0 : 1) : f.side === 5 ? 0 : 1 + (f.x + f.y) % 2)
const comb = f => shade(scarlet, (f.side === 4 ? 5 : f.side === 5 ? 1 : 3) - (f.x + f.y) % 2)
const iris = f => {
 const {side, x, y, W} = f, along = side ? x : W - 1 - x
 if (side === 1) return shade('glow', y ? 1 : 3)
 if (side !== 0 && side !== 2) return shade(jet, 1 + (x + y) % 2)
 if (along === W - 1) return shade(jet, 1 + y)
 return shade('glow', y ? 1 + along : along ? 2 : 4)
}
const foot = f => {
 const {side, x, y, H} = f
 if (side === 4) return shade(down, y > H - 3 ? 4 + 2 * (x % 2) : 7 - (hash(x, y >> 1, 4) > .6 ? 1 : 0))
 if (side === 5) return shade(down, 2 + (x + y >> 1) % 2)
 return shade(down, 5 - x % 2)
}
// Waxed canvas with a dark hem and light stitches.
const satchel = f => {
 const {side, x, y, W, H} = f, rim = min(x, y, W - 1 - x, H - 1 - y)
 if (side === 5) return shade(canvas, 1 - x % 2)
 if (side < 4 && y === H - 1) return shade(canvas, x % 2 ? 0 : 1)
 return shade(canvas, rim ? 2 : (x + y) % 2 ? 3 : 1)
}
const flap = f => {
 const {side, x, y, W, H} = f
 if (side === 4) return shade(canvas, min(x, y, W - 1 - x, H - 1 - y) ? 4 - (hash(x >> 1, y >> 1, 7) > .6 ? 1 : 0) : 5)
 if (side === 5) return shade(canvas, 1 + x % 2)
 return y === H - 1 && H > 1 ? shade(...x % 2 ? [canvas, 5] : [canvas, 2]) : shade(canvas, 3 + (x >> 1) % 2)
}
const strap = f => shade(canvas, f.side === 5 ? 1 + f.x % 2 : (f.side < 4 && f.y ? 2 : 4) + (f.x % 3 === 1 ? 1 : 0))
const buckle = f => {
 const {side, x, y, W, H} = f, rim = min(x, y, W - 1 - x, H - 1 - y) === 0
 if (side !== 1) return shade(metal, (side === 4 ? 4 : side === 5 ? 0 : 2) - (x + y) % 2)
 return rim ? shade(metal, y === 0 ? 4 : y === H - 1 ? 1 : 3 - (x ? 1 : 0)) : shade(canvas, x % 2 ? 1 : 3)
}
const clasp = f => shade(metal, (f.side === 4 ? 4 : 3) - (f.y && f.side < 4 ? 2 : 0) + (f.x % 2 ? 0 : 1) - (f.side === 5 ? 3 : 0))
const letter = drawn(f => shade(paper, 3 - (f.side === 5 ? 2 : 0) + (f.x + f.y >> 1) % 2), {
 1: `
  aaaa
  cssc
  cssc
  cccc`,
 3: `
  aaaa
  bccb
  cbbc
  cccc`
}, {a: [paper, 4], b: [paper, 1], c: [paper, 3], s: [scarlet, 3]})

export function model(creature) {
 const {bone, box} = creature('trail_ptarmigan', {
  story: 'A ptarmigan in its white winter coat carries the stamps for the caravan mail. It walks everywhere and flies only when somebody laughs at it.',
  role: 'Creature', health: 10, collision: {width: .7, height: 1}, yaw: .66, pitch: .2,
  paints: {body, breast, nape, fluff, covert, quill, primary, fan, face, skull, bill, claw, comb, iris, foot, satchel, flap, strap, buckle, clasp, letter}
 })
 bone('heart', 0, 7, 1.5, 'root')
 box('body', 0, 9.2, 1.6, 9, 8, 9, {pitch: 8})
 box('body', 0, 9.7, 6.9, 7, 6, 5, {pitch: 17})
 box('body', 0, 5.4, .8, 7, 2, 7)
 box('body', 0, 13.2, 1.8, 7, 1, 8, {pitch: 10})

 bone('chest', 0, 9, -1)
 box('breast', 0, 9.4, -3.2, 10, 7, 5)
 box('breast', 0, 9, -5.9, 8, 6, 3)
 box('breast', 0, 8.8, -7.2, 6, 4, 2)
 box('breast', 0, 5.9, -3.8, 7, 2, 5, {pitch: -14})
 // The mail strap climbs from the breast over the shoulders to the satchel.
 box('strap', 0, 11.8, -1.6, 11, 1, 8, {pitch: -30})
 box('strap', 0, 9.7, -5.95, 9, 1, 4, {pitch: -30})
 box('strap', 0, 8.2, -7.4, 7, 1, 3, {pitch: -30})
 box('buckle', 0, 7.7, -8.6, 3, 3, 1, {pitch: -20})

 bone('neck', 0, 11.5, -3.6, 'chest')
 box('nape', 0, 13.8, -4.2, 6, 6, 5, {pitch: -10})
 box('nape', 0, 12.6, -3.6, 8, 2, 6, {pitch: -18})

 bone('head', 0, 15, -4.6, 'neck')
 box('skull', 0, 16.6, -5.2, 7, 5, 6)
 box('nape', 0, 19.2, -5.2, 5, 1, 5)
 box('face', 0, 16.6, -8.9, 5, 4, 2)
 box('bill', 0, 15.8, -10.6, 3, 2, 2, {pitch: -10})
 box('bill', 0, 15.1, -11.6, 1, 2, 1, {pitch: -10})
 for (const s of sides) {
  box('comb', s * 3, 18.4, -8, 2, 1, 4, {roll: s * 8})
  box('comb', s * 3.1, 19, -7.8, 1, 1, 2, {roll: s * 8})
 }
 bone('eyes', 0, 17, -8, 'head')
 for (const s of sides) box('iris', s * 2.9, 17, -8, 2, 2, 3)
 bone('jaw', 0, 14.8, -9.4, 'head')
 box('bill', 0, 14.4, -10.3, 2, 1, 2)

 bone('tail', 0, 11.4, 7.4)
 box('body', 0, 11.2, 9, 5, 2, 5, {pitch: 14})
 box('fan', 0, 10.2, 11.4, 3, 1, 8, {pitch: 14})
 for (const s of sides) {
  bone('fan_' + side(s), s, 10.8, 8.4, 'tail')
  box('fan', s * 2.4, 10, 10.9, 3, 1, 7, {pitch: 14, yaw: s * 13, roll: -s * 9})
 }

 for (const s of sides) {
  bone('wing_' + side(s), s * 4.4, 10.8, -1.8)
  box('covert', s * 4.9, 10.2, .8, 2, 6, 6, {pitch: 8, roll: s * 4})
  box('quill', s * 4.9, 9.4, 5, 1, 5, 7, {pitch: 10, yaw: -s * 5, roll: s * 4})
  bone('hand_' + side(s), s * 4.6, 9.4, 4.4, 'wing_' + side(s))
  box('primary', s * 4.3, 8.5, 8.2, 1, 4, 7, {pitch: 13, yaw: -s * 8})
  box('primary', s * 3.5, 7.9, 12, 1, 2, 3, {pitch: 13, yaw: -s * 8})
 }
 for (const s of sides) {
  const x = s * 2.4
  bone('leg_' + side(s), x, 7, 1.4)
  box('fluff', x + s * .3, 6, 1.6, 4, 4, 5)
  bone('shin_' + side(s), x, 4.2, 3, 'leg_' + side(s))
  box('fluff', x, 3, 2.2, 3, 4, 3, {pitch: 20})
  bone('paw_' + side(s), x, 1.5, 1.2, 'shin_' + side(s))
  box('fluff', x, 1.6, 1, 3, 2, 3)
  box('foot', x, .5, -.4, 4, 1, 5)
  for (const i of [-1, 0, 1]) box('claw', x + i * 1.5, .8, -3.2, 1, 1, 2, {yaw: -i * 14})
 }

 bone('pouch', 0, 13.4, 3.8)
 box('satchel', 0, 15, 4.2, 6, 3, 5, {pitch: 9})
 box('flap', 0, 16.6, 4.2, 7, 1, 6, {pitch: 9})
 for (const s of sides) {
  box('flap', s * 3.3, 15.8, 4.2, 1, 2, 4, {pitch: 9})
  box('clasp', s * 3.8, 15, 4, 1, 2, 2, {pitch: 9})
 }
 box('snow', -.5, 17.2, 4.8, 4, 1, 4, {pitch: 9})
 bone('letter', 1, 15.4, 1.2, 'pouch')
 box('letter', 1, 17.2, 1.2, 4, 4, 1, {roll: -9, pitch: 6})
}

// Folded wings lie along the flanks. Opening turns the tips out and slides the
// hands from under the coverts; `rise` lifts the tips and `bend` curls the hands up.
function spread(p, open, rise = 0, bend = 0) {
 for (const s of sides) {
  p.turn('wing_' + side(s), 90 * open, 0, s * (90 * open + 140 * open * (1 - open) + rise))
  p.move('wing_' + side(s), 0, open, 2 * open)
  p.turn('hand_' + side(s), 0, s * bend)
  p.move('hand_' + side(s), 0, 0, 4 * open)
 }
}
const flare = (p, angle) => { for (const s of sides) p.turn('fan_' + side(s), 0, s * angle) }

export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: .8, loop: true, rate: .72},
  {key: 'flutter', length: 4.8, gesture: true}, hit(), death(2.2)
 ],
 limbs: {left: -1, right: -1},
 soft: {
  tail: {freq: 4, damp: .4, limit: 20, thick: 1, slack: .3},
  pouch: {freq: 4, damp: .4, limit: 5, slack: .1}, letter: {freq: 3.4, damp: .3, limit: 14, slack: .2}
 },
 // It checks the mail over its shoulder, then shuffles its wings and flicks the tail.
 idle(p, u, t) {
  const mail = look(u, .1, .14, .34, .4), side = look(u, .56, .59, .74, .8), puff = hold(u, .8, .84, .87, .93)
  p.move('heart', .4 * wave(u, .1))
  p.turn('heart', 0, 0, -.9 * wave(u, .1))
  p.turn('chest', .9 * breath(u * 2) + 1.4 * puff, -3 * mail)
  p.turn('neck', -3 * mail + 3 * side, -24 * mail + 8 * side)
  p.turn('head', -8 * mail + 4 * side, -44 * mail + 22 * side, -8 * mail + 9 * side)
  spread(p, .05 * puff, 6 * puff, 5 * puff)
  p.turn('tail', -9 * bump(u, .9, .03) - 6 * bump(u, .97, .025))
  flare(p, 8 * bump(u, .9, .04))
  blink(p, t, [.44, 1.75, 3.55])
 },
 walk(p, u) {
  gait(p, u, {order: gaits.waddle, stride: 5.6, rise: 1.3, duty: .6, peel: 18, tuck: 8, land: 8})
  p.move('heart', .55 * wave(u, .04), -.1 + .22 * wave(u, .2, 2))
  p.turn('heart', -1 + .8 * wave(u, .1, 2), 3 * wave(u, .3), -3 * wave(u, .04))
  p.turn('chest', 0, -3 * wave(u, .3), 1.2 * wave(u, .04))
  // The head stays over its spot while the body walks under it, then darts ahead.
  const reach = -dart(u, 2, .1)
  p.turn('neck', -9 * reach - 3, 0, 1 * wave(u, .04))
  p.turn('head', 9 * reach + 3, 0, .8 * wave(u, .04))
  p.move('head', 0, 0, -1.3 * reach)
  p.turn('tail', -3 + 3 * wave(u, .3, 2), 5 * wave(u, .2))
 },
 // Laughed at, it crouches, takes off, hangs in the air on whirring wings, glides
 // down, shakes itself and looks around as if nothing had happened.
 flutter(p, u, t) {
  const crouch = hold(u, .05, .13, .17, .21), air = hold(u, .18, .29, .5, .67), up = 9 * air
  const open = hold(u, .13, .19, .66, .75), beat = hold(u, .17, .2, .5, .54), glide = hold(u, .5, .55, .63, .68)
  const land = bump(u, .69, .045) + .35 * bump(u, .765, .03), dangle = hold(u, .19, .25, .58, .66)
  const phase = max(0, u - .18) / .068, stroke = cos(2 * PI * phase), late = cos(2 * PI * (phase - .2))
  const shake = hold(u, .775, .79, .84, .88) * wave(t, 0, 3.8), proud = hold(u, .86, .9, .93, .985)
  const lift = up + .7 * beat * cos(2 * PI * (phase - .45))
  p.move('heart', 0, lift - 1.5 * crouch - 1.7 * land, .5 * crouch)
  p.turn('heart', -7 * crouch + 9 * beat - 3 * glide - 5 * land, 0, 4 * shake)
  p.turn('chest', 4 * crouch, 0, 3 * shake)
  p.turn('neck', 16 * crouch - 4 * beat - 3 * glide + 8 * land + 5 * proud, 8 * proud, -5 * shake)
  p.turn('head', 14 * crouch - 6 * beat - 12 * glide - 4 * land + 5 * proud, 20 * look(u, .86, .88, .93, .985) - 18 * look(u, .02, .04, .08, .12), -8 * shake)
  p.turn('jaw', -16 * hold(u, .16, .19, .3, .36))
  spread(p, open, 48 * hold(u, .13, .18, .19, .2) + beat * (8 + 44 * stroke) + 16 * glide - 6 * bump(u, .7, .04), beat * -26 * late + 6 * glide)
  p.turn('tail', 10 * beat - 14 * glide - 10 * land + 5 * shake, 6 * shake)
  flare(p, 16 * hold(u, .17, .22, .66, .76))
  for (const s of sides) {
   p.step(side(s), 0, up)
   p.loose(side(s), dangle, -18 + 34 * glide + s * 5 * wave(t, 0, 1.4), -20 - 10 * glide, -34 + 44 * glide, 0)
  }
  blink(p, t, [.35, 3.45, 4.5], .5 * land)
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -.9 * k, 1.5 * k)
  p.turn('heart', 7 * k, -4 * k)
  p.turn('neck', 6 * k)
  p.turn('head', -12 * k, 18 * k, 10 * k)
  p.turn('jaw', -18 * k)
  spread(p, .24 * k, 12 * k, 8 * k)
  p.turn('tail', -10 * k)
  flare(p, 12 * k)
  blink(p, 0, [], k)
 },
 // The legs fold, the breast settles on the snow, the wings slip open and the
 // head comes down last.
 death(p, u) {
  const sway = hold(u, .02, .14, .2, .36), sink = ease(u, .14, .48), slip = ease(u, .4, .7), rest = ease(u, .5, .84)
  p.limp(ease(u, .2, .6))
  p.move('heart', 0, -3.1 * sink, -.6 * sink)
  p.turn('heart', 5 * sway - 8 * sink, 0, 4 * sway)
  p.turn('neck', 8 * sway - 30 * rest)
  p.turn('head', 6 * sway - 4 * rest, 22 * rest, 8 * rest)
  p.turn('jaw', -14 * hold(u, .05, .2, .4, .7) - 5 * rest)
  spread(p, .2 * slip, 4 * slip, 4 * slip)
  flare(p, 8 * slip)
  for (const s of sides) p.step(side(s), s * 3.4 * sink, 0, .5 * sink, 0, -s * 18 * sink)
  blink(p, 0, [], ease(u, .44, .66))
 }
}
