import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, color} from '../paint.mjs'
import {coat, drawn, ramp, shade, hash} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look, settle} from '../moves.mjs'

const {max, abs} = Math
const honey = ramp('86583a ab7b50 cda271 e2c08d eed4a6 f6e5c0 fbf1da fffaec')
const ink = ramp('1a171f 29232b 3c333a 54484c 71625f')
const rose = ramp('b06a5c d18b78 ecb09a f6cbb4')
const {cloth, brass, strap, mint, fur: wool, glow} = ramps

// Sunlit cream on the back, honey on the flanks and warm tan where the belly sags.
const fur = coat((x, y) => [honey, y > 15.4 ? 6.2 : y > 11.4 ? 5.2 : y > 8 ? 4.2 : 3], {share: .6})
const bib = coat((x, y) => [honey, y < 8 ? 5 : 6.3], {length: 5, share: .5})
const haunch = coat((x, y) => [honey, y > 11 ? 5 : y > 7.6 ? 4.2 : 3.4], {rim: .9})
const leg = coat((x, y) => [honey, y > 5 ? 3.6 : 2.8], {rim: .9, length: 4})
const hair = coat((x, y) => [honey, y > 20.4 ? 6.4 : y > 16 ? 5.3 : 4.2], {length: 5, share: .5})
const face = drawn(hair, {1: `
 ....t....
 ..l...l..
 .kk...kk.
 k..t.t..k
 k..t.t..k
 p.......p
 pp.....pp`}, {l: [honey, 7], k: [ink, 1], t: [honey, 4], p: [rose, 2.6]})
const snout = drawn(coat((x, y) => [honey, y > 14 ? 7 : 6], {length: 4, share: .2, edge: false}), {
 1: `
  .......
  .......
  ...k...
  .kk.kk.`,
 4: `
  .......
  ..ttt..
  ..ttt..
  .......`
}, {k: [ink, 1.6], t: [honey, 5]})
const chin = coat(() => [honey, 4], {length: 3, share: .4})
const cheek = coat((x, y) => [honey, y > 16 ? 5.6 : y > 14 ? 4.8 : 4], {length: 4})
const ear = drawn(coat(() => [honey, 5]), {1: `
 .rr.
 rddr
 rddr`}, {r: [rose, 2], d: [rose, .8]})
const nose = f => f.side === 4 ? shade(ink, 3) : f.side === 1 && f.y === 0 ? shade(ink, f.x === 1 ? 4 : 2) : shade(ink, f.side === 5 ? 0 : 1)
const eye = f => f.side !== 1 ? shade(ink, 1 + (f.x + f.y) % 2) : shade(glow, f.y ? 1 : f.x ? 2 : 4)
// Three toes with a claw each on the front, dark pads underneath.
const paw = f => {
 const {side, x, y, W, H} = f
 if (side === 5) return y > 2 && x > 0 && x < W - 1 || y === 1 && x % 2 === 0 ? shade(ink, 2) : shade(honey, 2.6)
 if (side === 1) return y === H - 1 ? x % 2 ? shade(honey, 2) : shade(ink, 1) : shade(honey, x % 2 && y ? 2.6 : 5.6 + (y ? 0 : 1))
 if (side === 4) return shade(honey, (x % 2 && y > H - 3 ? 4.4 : 6) - (hash(x >> 1, y >> 1, 4) > .6 ? 1 : 0))
 return shade(honey, (y ? y === H - 1 ? 3.4 : 4.4 : 5.4) - (hash(x >> 1, y, 7) > .7 ? 1 : 0))
}

const webbing = f => color('webbing', f)
const star = drawn(f => shade(cloth, f.y ? 2 : 3), Object.fromEntries([0, 2].map(s => [s, `
 w.w.w
 ..w..
 wwbww
 ..w..
 w.w.w`])), {w: [wool, 6], b: [brass, 3]})
const cup = f => color('livery', f)
const pad = f => shade(wool, 4 + (f.side === 4 ? 1.4 : 0) + ((f.x >> 1) + (f.y >> 1) & 1 ? .8 : -.8))
const belt = f => {
 const {x, y, W, H} = f, [across, along] = W < H ? [x, y] : [y, x]
 return along % 4 === 2 && across === 0 ? shade(brass, 3) : shade(strap, across ? 1 : 2 + along % 2)
}
const buckle = drawn(f => color('brass', f), {2: `
 bbb
 bkb
 bkb
 bbb`}, {b: [brass, 3], k: [strap, 0]})
// The blanket winds up in rings at both ends.
const blanket = Object.assign(f => {
 const {side, x, y, at} = f, ring = max(abs(at[1] - 18), abs(at[2] - 2))
 if (side === 0 || side === 2) return shade(mint, ring < .6 ? 0 : ring < 1.6 ? 4 : at[1] < 17.4 && at[2] > 2.4 ? 4 : 1)
 return shade(mint, (side === 4 ? 3 : side === 5 ? 1 : 2) + (hash(x >> 1, y, side) > .6 ? 1 : 0))
}, {world: true})

export function model(creature) {
 const {bone, box} = creature('polar_cub', {
  story: 'A polar bear cub follows the caravan for the cocoa. Somebody gave it orange earmuffs and now it thinks it is in charge.',
  role: 'Juvenile', health: 20, collision: {width: .9, height: 1.3}, yaw: .7, pitch: .22,
  paints: {fur, bib, haunch, leg, hair, face, snout, chin, cheek, ear, nose, eye, paw, star, webbing, cup, pad, belt, buckle, blanket}
 })
 bone('heart', 0, 10, 7, 'root')
 box('fur', 0, 11.4, 7.8, 12, 9, 9)
 box('fur', 0, 11.5, 7.6, 10, 12, 8)
 box('fur', 0, 11, 7.7, 14, 7, 7)
 box('fur', 0, 13.6, 12.4, 8, 6, 2)
 box('fur', 0, 10, 5.8, 11, 10, 9)
 box('fur', 0, 9.6, 5.9, 13, 7, 10)
 box('belt', 0, 10, 2, 12, 11, 2)
 box('belt', 0, 9.6, 2, 14, 8, 2)
 box('buckle', 7.1, 10.4, 2, 1, 4, 3)

 bone('roll', 0, 15.6, 2)
 box('blanket', 0, 18, 2, 10, 5, 3)
 box('blanket', 0, 18, 2, 10, 3, 5)
 for (const s of sides) {
  box('cup', s * 3, 18, 2, 2, 6, 4)
  box('cup', s * 3, 18, 2, 2, 4, 6)
 }
 box('snow', 0, 20.6, 1.8, 3, 1, 4)

 bone('chest', 0, 11, 0)
 box('fur', 0, 10.8, -3.2, 10, 10, 8)
 box('fur', 0, 11.2, -3.4, 12, 7, 6)
 box('fur', 0, 16, -3, 7, 1, 6)
 box('bib', 0, 9.8, -7.6, 7, 7, 2)

 bone('neck', 0, 13, -4, 'chest')
 box('hair', 0, 14.6, -5.6, 9, 8, 6, {pitch: 20})

 bone('head', 0, 15, -7, 'neck')
 box('hair', 0, 17.2, -11.4, 12, 7, 8)
 box('hair', 0, 17.5, -11.3, 10, 9, 7)
 box('hair', 0, 16.9, -11, 14, 5, 6)
 box('hair', 0, 22.2, -11.2, 8, 1, 5)
 box('face', 0, 17.7, -15.6, 9, 7, 2)
 for (const s of sides) box('cheek', s * 5.5, 14.4, -12.8, 3, 4, 5, {roll: s * 9})
 box('snout', 0, 14.2, -17.6, 7, 4, 4)
 box('hair', 0, 16.4, -17.2, 3, 1, 3, {pitch: -16})
 for (const s of sides) {
  box('pad', s * 7.3, 17.6, -10.4, 1, 6, 6)
  box('cup', s * 8, 17.6, -10.4, 1, 7, 5)
  box('cup', s * 8, 17.6, -10.4, 1, 5, 7)
  box('star', s * 8.7, 17.6, -10.4, 1, 5, 5)
  box('webbing', s * 6, 21.6, -10.4, 1, 4, 2, {roll: s * 48})
 }
 box('webbing', 0, 22.7, -10.4, 10, 1, 2)
 bone('nose', 0, 15.6, -19, 'head')
 box('nose', 0, 15.4, -19.7, 3, 2, 1)
 bone('eyes', 0, 17.4, -16.4, 'head')
 for (const s of sides) box('eye', s * 2.5, 17.2, -16.4, 2, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 4.2, 21.4, -13, 'head')
  box('ear', s * 4.9, 22.4, -13, 4, 3, 2, {roll: -s * 16, pivot: [s * 4.2, 21.4, -13]})
  box('ear', s * 4.9, 24.2, -13, 2, 1, 2, {roll: -s * 16, pivot: [s * 4.2, 21.4, -13]})
 }
 bone('jaw', 0, 12.4, -15.6, 'head')
 box('chin', 0, 12, -17, 4, 1, 3)

 bone('tail', 0, 14, 12.6)
 box('fur', 0, 14, 13.8, 3, 3, 3, {pitch: -16})

 for (const s of sides) {
  const f = s * 3.4, r = s * 3.8
  bone('leg_front_' + side(s), f, 13.4, -4.6, 'chest')
  box('haunch', s * 3.8, 10, -3.2, 5, 7, 5)
  bone('shin_front_' + side(s), f, 7, -2.6, 'leg_front_' + side(s))
  box('leg', f, 6, -3.6, 4, 8, 5)
  bone('paw_front_' + side(s), f, 2.4, -3.6, 'shin_front_' + side(s))
  box('paw', f + s * .4, 1.5, -4.8, 5, 3, 6, {yaw: s * 14})

  bone('leg_rear_' + side(s), r, 14, 7.6, 'heart')
  box('haunch', s * 4.8, 9.8, 7.4, 5, 8, 7)
  bone('shin_rear_' + side(s), r, 7.2, 5.2, 'leg_rear_' + side(s))
  box('leg', r, 6.2, 7, 4, 8, 5)
  bone('paw_rear_' + side(s), r, 2.4, 7.6, 'shin_rear_' + side(s))
  box('paw', r + s * .4, 1.5, 5.8, 5, 3, 7, {yaw: s * 10})
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: 1, loop: true, rate: .73},
  {key: 'stand', length: 4.8, gesture: true}, hit(), death(2.4)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 6, damp: .4, limit: 18, slack: .1}, ear_right: {freq: 6, damp: .4, limit: 18, slack: .1},
  tail: {freq: 4, damp: .4, limit: 20, slack: .3}
 },
 idle(p, u, t) {
  const up = hold(u, .3, .4, .62, .74), peek = look(u, .78, .83, .9, .98)
  const sniff = up * wave(u, 0, 13)
  p.move('heart', .7 * wave(u, .05), -.2 * breath(u))
  p.turn('heart', 0, 0, -1.4 * wave(u, .05))
  p.turn('chest', .8 * breath(u) + 2 * up, 0, 1 * wave(u, .05))
  p.turn('neck', 5 * up - 2 * peek, 3 * up - 5 * peek)
  p.turn('head', 11 * up - 3 * peek, 7 * up * wave(u, .25) - 10 * peek, 1.6 * wave(u, .1) - 5 * peek)
  p.move('nose', 0, .22 * sniff)
  p.turn('ear_left', 0, 0, 12 * bump(u, .16, .025) + 9 * bump(u, .22, .025))
  p.turn('ear_right', 0, 0, -11 * bump(u, .84, .025))
  p.turn('tail', 0, 9 * hold(u, .4, .44, .56, .62) * wave(u, 0, 9))
  blink(p, t, [.6, 3.5], .95 * hold(u, .44, .49, .56, .62))
 },
 walk(p, u) {
  gait(p, u, {order: gaits.amble, stride: 7.2, rise: 1.9, duty: .62, land: 8, peel: 16, front: {tuck: 14}, rear: {rise: 1.5, tuck: 8}})
  p.move('heart', .9 * wave(u, .1), -.1 + .3 * wave(u, .2, 2))
  p.turn('heart', .6 * wave(u, .1, 2), 3 * wave(u, .3), -3.4 * wave(u, .1))
  p.turn('chest', -1 * wave(u, .2, 2), -5.5 * wave(u, .3), 1.4 * wave(u, .1))
  p.turn('neck', -7 + 1.2 * wave(u, .3, 2), -2.5 * wave(u, .35))
  p.turn('head', 3 - 1.6 * wave(u, .4, 2), 5 * wave(u, .4), 3 * wave(u, .2))
  p.turn('tail', 0, 8 * wave(u, .45))
 },
 stand(p, u, t) {
  const gather = hold(u, .02, .1, .12, .2), up = hold(u, .12, .26, .83, .895), air = hold(u, .12, .23, .8, .885), thump = settle(u, .89, {swings: 9, fade: .045})
  const wobble = hold(u, .24, .3, .36, .5), proud = hold(u, .42, .48, .7, .76), tip = hold(u, .73, .79, .81, .88)
  const rock = wobble * wave(u, .02, 7), flail = tip * wave(u, 0, 14)
  p.move('heart', .8 * rock, -1.6 * gather + 2.6 * up - 1.6 * thump, 2 * gather - 1.6 * up + tip)
  p.turn('heart', -4 * gather + 58 * up + 5 * tip, 0, 5 * rock)
  p.turn('chest', 4 * up + 3 * proud, 4 * proud * wave(u, .1, 4), 3 * rock)
  p.turn('neck', -12 * gather - 20 * up + 4 * proud, 0, -3 * rock)
  p.turn('head', -26 * up + 10 * proud - 6 * tip - 8 * thump, 22 * proud * wave(u, .84, 3.5), -5 * rock)
  p.move('nose', 0, .22 * proud * wave(u, 0, 15))
  for (const s of sides) {
   p.loose('front_' + side(s), air, 10 + 4 * wobble - 4 * proud + 8 * tip + s * 9 * rock + s * 12 * flail, 34 - 14 * wobble - 14 * tip, -20, s * (8 + 40 * wobble + 44 * tip))
   p.step('front_' + side(s), 0, 12.5 * up, -2 * up)
   p.step('rear_' + side(s), s * .6 * up, 0, 0, 0, s * 8 * up)
   p.turn('ear_' + side(s), 0, 0, s * 10 * tip)
  }
  p.turn('jaw', -12 * tip)
  p.turn('tail', 20 * up, 10 * proud * wave(u, 0, 14))
  blink(p, t, [.35, 2.5], .5 * proud + .9 * hold(u, .87, .89, .92, .97))
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1.2 * k, 1.8 * k)
  p.turn('heart', 5 * k, 3 * k)
  p.turn('neck', 7 * k)
  p.turn('head', -8 * k, -15 * k, -9 * k)
  p.turn('jaw', -12 * k)
  for (const s of sides) p.turn('ear_' + side(s), 26 * k, 0, s * 12 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  const plop = ease(u, .06, .24), slump = ease(u, .34, .6), rest = ease(u, .5, .8), jolt = settle(u, .24, {swings: 7, fade: .06})
  p.limp(ease(u, .3, .7))
  p.move('heart', 0, -3.5 * plop - .5 * slump - .5 * jolt, 1 * plop)
  p.turn('heart', 20 * plop * (1 - slump) - 4 * slump)
  p.move('chest', 0, .5 * slump)
  p.turn('chest', -2 * slump)
  p.turn('neck', -8 * plop - 31 * rest)
  p.turn('head', 5 * plop * (1 - rest) + 31 * rest - 5 * jolt, 6 * rest, 5 * rest)
  for (const s of sides) {
   p.step('front_' + side(s), s * 3 * slump, 0, -3.6 * slump, 0, -s * 10 * slump)
   p.step('rear_' + side(s), s * (1.4 * plop + 1.2 * slump), 0, .6 * plop + .9 * slump, 0, -s * (8 * plop + 16 * slump))
   p.turn('ear_' + side(s), 16 * rest, 0, s * 12 * rest)
  }
  blink(p, 0, [], ease(u, .5, .72))
 }
}
