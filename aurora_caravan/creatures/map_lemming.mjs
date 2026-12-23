import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, toes, ramp, shade, hash} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, smooth, ramp as ease, hold, bump, arc, drop, settle, hit, death, blink, look} from '../moves.mjs'

const {abs, min, max, sin, cos, acos, PI} = Math
const ochre = ramp('5b3420 7c4a26 a0662e bd843c d3a052 e6bd72 f4d797')
const cream = ramp('a98864 c6a67e dfc49c f0dcb8 faeed2 fffaea')
const umber = ramp('1f1512 32211a 483024 604131 7b5740')
const pink = ramp('9a4a54 c26a74 e08e98 f3b4b6 fcd6d2')
const parchment = ramp('86643e ac8857 ccab79 e4ca9a f3e2bd fdf5df')
const ink = ramp('4a3026 6e4a36 947052')
const red = ramp('a8321c d23a22')
// Height and depth of the roll on the back.
const axis = [9.6, 2]

// A dark stripe from the nose to the rump, tawny flanks and a cream underside.
const stripe = (x, z) => abs(x) < (((Math.floor(z) >> 1) % 3 + 3) % 3 === 1 ? 2.2 : 1.3)
const back = coat((x, y, z) => {
 if (y > 6.9 && stripe(x, z)) return [umber, 2]
 if (y < 2.8) return [cream, 3.4]
 return [ochre, y > 7 ? 2.6 : y > 5 ? 3.4 : 4.2]
}, {length: 4, share: .75})
const bib = coat((x, y) => [cream, y < 2 ? 3 : 4.2], {length: 4, share: .6})
const haunch = coat((x, y) => [ochre, y > 4.4 ? 4.4 : 3.6], {length: 4, share: .7, rim: .8})
const limb = coat((x, y) => [ochre, y > 2.4 ? 3.4 : 4.6], {length: 3, share: .6})
const foot = toes(pink, 2.8, {gap: 2})
const stub = coat(() => [umber, 2.4], {length: 3, share: .7})
const skull = coat((x, y, z) => {
 if (y > 7.4 && stripe(x, z)) return [umber, 2]
 if (y < 5.2) return [cream, 4]
 return [ochre, y > 7.6 ? 3 : 4]
}, {length: 4, share: .7})
const face = drawn(skull, {1: `
 osdddso
 lssdssl
 sooooos
 ooocooo
 cccccco
 bcccccb`}, {d: [umber, 2], s: [ochre, 1.6], o: [ochre, 3.8], l: [ochre, 5], c: [cream, 4.4], b: [cream, 2.6]})
const crown = coat((x, y, z) => stripe(x, z) ? [umber, 2.2] : [ochre, 3], {length: 4, share: .7})
const muzzle = drawn(coat(() => [cream, 4.4], {length: 3, share: .3, edge: false}), {1: `
 cddc
 cppc
 pkkp`}, {d: [ochre, 3], c: [cream, 5], p: [cream, 4], k: [umber, 2]})
const cheek = coat((x, y) => y > 6 ? [ochre, 4.4] : [cream, y > 4 ? 4.6 : 3.6], {length: 3, share: .7})
const nose = drawn(coat(() => [pink, 2.4]), {1: `
 lp`, 4: `
 ll`}, {l: [pink, 4], p: [pink, 2]})
const teeth = drawn(coat(() => [cream, 4]), {1: `
 wt`}, {w: [cream, 5], t: [cream, 3]})
const ear = drawn(coat(() => [umber, 2.6]), {1: `
 oo
 pr`}, {o: [ochre, 3], p: [pink, 2.4], r: [pink, 1.4]})
const gem = drawn(coat((x, y) => ['black', y > 7 ? 1 : 0]), {1: `
 gk
 ks`}, {g: ['glow', 4], k: ['black', 0], s: ['black', 3]})
const whisk = ({side, x, y}) => side % 2 && side < 4 && y !== 1 ? shade(cream, 3 + (x + y) % 2) : undefined

// Thick paper, lit from above and shaded toward the belly of the roll, with worn ends.
const paper = Object.assign(({side, x, y, W, at: [, h]}) => {
 const worn = x === 0 || x === W - 1 ? 1.4 : 0
 return shade(parchment, 4.6 - .7 * max(0, axis[0] + 2 - h) - worn - (hash(x >> 1, y, side) > .6 ? .8 : 0))
}, {world: true})
// Both ends show the paper winding in: a dark gap runs under the loose edge and around the rod.
const coil = drawn(paper, {0: `
 kkkl
 lwkl`, 2: `
 lkkk
 lkwl`, 3: `
 wkkkkkkkw
 mmmmmmmmm`}, {l: [parchment, 4.6], w: [parchment, 3], m: [parchment, 3], k: [parchment, 0]})
const lip = drawn(paper, {0: `
 lll`, 2: `
 lll`}, {l: [parchment, 4.6]})
const thin = f => shade(parchment, (f.x === 0 || f.x === f.W - 1 ? 2.4 : 3.6) + (f.side < 4 ? (f.y ? -.8 : .8) : 0))
// A mountain, a lake, a dotted route and a red cross. The ink shows through on the back.
const chart = `
 bppppppb
 bpmpxpxb
 bmMmpxpb
 bMMMxpxb
 bppppopb
 bppopwwb
 bopppWWb
 bppppppb`
const flipped = chart.split('\n').map(row => [...row.trim()].reverse().join('')).join('\n')
const sheet = drawn(f => shade(parchment, f.side > 3 ? 2 : 3), {1: chart, 3: flipped}, {
 p: [parchment, 4.4], b: [parchment, 2.6], m: [ink, 2], M: [ink, 0], x: [red, 1], o: [red, 0], w: ['glacier', 3], W: ['glacier', 1]
})
const pad = f => {
 const {side, x, y, W, H} = f, rim = side > 3 ? min(x, y, W - 1 - x, H - 1 - y) === 0 : true
 if (side === 5) return shade('cloth', 1 + (x + y) % 2)
 if (rim) return (x + y) % 2 ? shade(cream, side > 3 ? 5 : 3) : shade('cloth', 2)
 return shade('cloth', 3 + (hash(x >> 1, y >> 1, 3) > .6 ? 1 : 0))
}
// A brass frame with the webbing running through it.
const clasp = f => {
 const {side, x, y, W, H} = f
 if (side % 2 === 0 && side < 4 && y === 1 && x > 0 && x < W - 1) return shade('cloth', x === 1 ? 1 : 4)
 return shade('brass', side === 5 ? 0 : side === 4 ? 4 : 3 - y + (side % 2 === 0 && y === 0 && x === (side ? 0 : W - 1) ? 1 : 0))
}
// Webbing with a stitch across every third row.
const girth = ({side, x, y, W, H}) => {
 const [across, span, along] = W > H ? [y, H, x] : [x, W, y]
 const edge = span > 2 && (across === 0 || across === span - 1) ? 2 : 0
 return shade('cloth', 3.6 - edge + (along % 3 === 1 ? 1 : 0))
}
// The strap over the roll has a leather lining, which shows when it lies open.
const belt = f => f.side === 5 ? shade('wood', 2.6 + f.y % 2) : girth(f)

export function model(creature) {
 const {bone, box, beam} = creature('map_lemming', {
  story: 'A lemming keeps the caravan’s oldest map rolled up on its back. It reads it upside down and still finds every shortcut.',
  role: 'Juvenile', health: 6, collision: {width: .5, height: .6}, yaw: .74, pitch: .26,
  paints: {back, bib, haunch, limb, foot, stub, face, crown, muzzle, cheek, nose, teeth, ear, gem, whisk, coil, lip, thin, sheet, pad, girth, clasp, belt}
 })
 const [cy, cz] = axis
 bone('heart', 0, 4.5, 3, 'root')
 box('back', 0, 4.3, 2.6, 9, 5, 6)
 box('back', 0, 4.6, 2.5, 7, 7, 7)
 box('back', 0, 4, 5.9, 6, 5, 2)
 box('girth', 0, 1.2, .9, 9, 1, 2)
 for (const s of sides) {
  box('haunch', s * 4.1, 3.4, 4.4, 2, 4, 4)
  box('girth', s * 4.7, 4.2, .9, 1, 5, 2)
  box('girth', s * 4.2, 7.2, .9, 2, 1, 2)
  box('clasp', s * 5, 4.6, .9, 1, 3, 4)
 }
 box('pad', 0, 8.1, 2.4, 6, 1, 6)
 // The strap is hinged on a tab behind the roll and buckles onto the pad in front of it.
 box('girth', 0, cy - .9, cz + 2.7, 3, 2, 1)
 bone('strap', 0, cy - .2, cz + 2.7)
 beam('belt', [0, cy - .3, cz + 2.7], [0, cy + 2.2, cz + 2.2], 2, 1)
 box('belt', 0, cy + 2.4, cz + .6, 2, 1, 4)
 bone('strap_end', 0, cy + 2.4, cz - 1.1, 'strap')
 beam('belt', [0, cy + 2.3, cz - 1.1], [0, cy + .2, cz - 2.5], 2, 1)
 box('brass', 0, cy, cz - 3, 3, 2, 1)

 bone('map', 0, cy, cz, 'heart')
 bone('roll', 0, cy, cz, 'map')
 box('coil', 0, cy, cz, 9, 2, 4)
 box('lip', 0, cy + 1.5, cz + .6, 9, 1, 3)
 box('lip', 0, cy - 1.5, cz + .1, 9, 1, 2)
 box('brass', 0, cy - .5, cz + .5, 11, 1, 1)
 bone('sheet', 0, cy, cz, 'map')
 box('sheet', 0, cy - 4, cz, 8, 8, 1)
 bone('lower', 0, cy, cz, 'map')
 box('thin', 0, cy, cz + .1, 8, 2, 2)
 box('wood', 0, cy, cz + .1, 10, 1, 1)

 bone('chest', 0, 4.5, 0, 'heart')
 box('back', 0, 4.7, -.9, 8, 5, 4)
 box('back', 0, 4.85, -2, 5, 7, 5)
 box('bib', 0, 2.5, -3.5, 4, 3, 3)

 bone('head', 0, 5, -3, 'chest')
 box('face', 0, 5.8, -5.5, 7, 6, 5)
 box('crown', 0, 8.9, -5.4, 5, 1, 4)
 box('muzzle', 0, 4.7, -8.5, 4, 3, 2)
 box('teeth', 0, 2.8, -8.7, 2, 1, 1)
 for (const s of sides) box('cheek', s * 3.4, 4.7, -5.6, 2, 4, 4, {roll: s * 12})
 for (const s of sides) {
  bone('ear_' + side(s), s * 2.8, 8.4, -4.2, 'head')
  box('ear', s * 3, 9.3, -4.2, 2, 2, 1, {roll: -s * 18, yaw: -s * 16})
 }
 bone('eyes', 0, 6.7, -7.6, 'head')
 for (const s of sides) box('gem', s * 2.2, 6.7, -7.9, 2, 2, 1)
 bone('nose', 0, 5.8, -9, 'head')
 box('nose', 0, 6.2, -9.4, 2, 1, 1)
 for (const s of sides) {
  bone('whisker_' + side(s), s * 1.8, 4.6, -8.9, 'head')
  box('whisk', s * 3.3, 4.6, -8.9, 3, 3, 0, {yaw: s * 12, pivot: [s * 1.8, 4.6, -8.9]})
 }

 bone('tail', 0, 4.6, 6)
 box('stub', 0, 4.7, 7.2, 2, 2, 2, {pitch: -14})

 for (const s of sides) {
  const f = s * 2.6, r = s * 3, inner = -s * .35, close = -s * .25
  bone('leg_front_' + side(s), f, 4.4, -2.2, 'chest')
  beam('limb', [f, 4.4, -2.2], [f, 2.9, .4], 2, 2, 0)
  bone('shin_front_' + side(s), f, 2.9, .4, 'leg_front_' + side(s))
  beam('limb', [f + inner, 2.9, .4], [f + inner, 1.4, -3], 2, 2, 0)
  bone('paw_front_' + side(s), f, 1.2, -3, 'shin_front_' + side(s))
  box('foot', f, .5, -3.7, 2, 1, 3)

  bone('leg_rear_' + side(s), r, 4.2, 3.6, 'heart')
  beam('limb', [r, 4.2, 3.6], [r, 2.8, .9], 2, 3, 0)
  bone('shin_rear_' + side(s), r, 2.8, .9, 'leg_rear_' + side(s))
  beam('limb', [r + close, 2.8, .9], [r + close, 1.4, 3.4], 2, 2, 0)
  bone('paw_rear_' + side(s), r, 1.2, 3.4, 'shin_rear_' + side(s))
  box('foot', r, .5, 2.2, 2, 1, 4)
 }
}

const heart = [4.5, 3], long = 8, thickness = 1.1, lean = 20
// Holds the map at a height, a depth and a pitch in the world, whatever the body does.
function carryMap(p, [y, z], pitch, {tilt, up, back}) {
 const a = tilt * PI / 180, dy = y - heart[0] - up, dz = z - heart[1] - back
 p.move('map', 0, dy * cos(a) + dz * sin(a) + heart[0] - axis[0], dz * cos(a) - dy * sin(a) + heart[1] - axis[1])
 p.turn('map', pitch - tilt)
}
// Where the map rests on a tilted back.
const onBack = ({tilt, up, back}) => {
 const a = tilt * PI / 180, dy = axis[0] - heart[0], dz = axis[1] - heart[1]
 return [heart[0] + up + dy * cos(a) - dz * sin(a), heart[1] + back + dy * sin(a) + dz * cos(a)]
}
// Draws a length of sheet out of the roll, which thins as the lower roll takes the paper along.
function unroll(p, drawn = 0, turned = 0) {
 const slim = 1 - .4 * min(1, drawn / 5)
 p.grow('sheet', 1, max(.12, drawn / long), .4)
 p.grow('roll', 1, slim, slim)
 p.grow('lower', drawn ? 1 : .8, 1.3 - .5 * slim - (drawn ? 0 : .2))
 p.move('lower', 0, -drawn)
 p.turn('lower', turned)
 for (const s of sides) p.grow('whisker_' + side(s), 1, .45, 1)
}
// A burst of sniffing that dies away.
function sniff(p, t, times) {
 for (const at of times) {
  const k = bump(t, at + .2, .24) * wave((t - at) * 4)
  p.move('nose', 0, .3 * k)
  for (const s of sides) p.turn('whisker_' + side(s), 0, s * 9 * k, -s * 7 * k)
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'scurry', length: 1.2, loop: true, travel: true, rate: 1.38},
  {key: 'read', length: 5.8, gesture: true}, hit(), death(2)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 6, damp: .35, limit: 20, slack: .2}, ear_right: {freq: 6, damp: .35, limit: 20, slack: .2},
  tail: {freq: 4, damp: .4, limit: 30, thick: 1, slack: .4}
 },
 idle(p, u, t) {
  const glance = look(u, .14, .18, .36, .42), other = look(u, .5, .54, .6, .66), wash = hold(u, .66, .73, .87, .95)
  const rub = wash * wave(t * 2.5)
  unroll(p)
  p.move('chest', 0, .14 * wave(u, 0, 6))
  p.move('heart', .2 * wave(u, .1), -.2 * wash, .8 * wash)
  p.turn('heart', 24 * wash, 0, -.8 * wave(u, .1))
  p.turn('chest', .8 * wave(u, .1, 6) - 6 * wash, 3 * glance - 2 * other)
  p.turn('head', 7 * glance + 3 * other - 20 * wash - 2 * rub, 20 * glance - 18 * other, 7 * glance + 5 * rub)
  p.turn('map', 0, 0, .8 * wave(u, .16))
  for (const s of sides) {
   p.step('front_' + side(s), -s * 1 * wash, 3 * wash + .5 * s * rub, -4.5 * wash, 40 * wash)
   p.step('rear_' + side(s), 0, 0, -1 * wash)
  }
  sniff(p, t, [.05, .85, 1.95])
  p.turn('ear_right', 0, 16 * bump(u, .26, .02) + 12 * bump(u, .31, .02))
  p.turn('tail', 0, 14 * bump(u, .5, .03) - 14 * bump(u, .56, .03))
  blink(p, t, [.5, 1.7, 2.1], .55 * wash)
 },
 scurry(p, u, t) {
  const sweep = wave(u, .1)
  unroll(p)
  gait(p, u, {order: gaits.trot, cycles: 3, stride: 4.4, rise: .9, duty: .5, peel: 24, land: 6, tuck: 8})
  p.move('heart', .25 * wave(u, .05, 3), -.2)
  p.turn('heart', -2, 2.5 * wave(u, .3, 3), 1.6 * wave(u, .05, 3))
  p.turn('chest', 0, -4 * wave(u, .3, 3), -1 * wave(u, .1, 3))
  p.turn('head', 5 + 2 * wave(u, .2), 1.5 * wave(u, .3, 3) + 5 * sweep, -1 * wave(u, .1, 3))
  p.turn('map', 2.4 * wave(u, .3, 3), 1.2 * wave(u, .4, 3), -2 * wave(u, .22, 3))
  for (const s of sides) p.turn('ear_' + side(s), 16)
  sniff(p, t, [.1, .7])
  blink(p, t, [.6])
 },
 read(p, u, t) {
  const e = (from, to) => ease(t, from, to), h = (a, b, c, d) => hold(t, a, b, c, d)
  const crouch = h(.12, .36, .42, .56) + .8 * h(4.9, 5.04, 5.1, 5.38), rear = h(.42, .8, 4.58, 4.94)
  const caught = h(.9, 1, 1.04, 1.26)
  const body = {tilt: 58 * rear - 7 * crouch - 3 * caught, up: .7 * rear - .5 * crouch - .2 * caught, back: .8 * rear}
  p.move('heart', 0, body.up, body.back)
  p.turn('heart', body.tilt)
  p.turn('chest', -8 * rear)
  p.move('head', 0, .3 * rear, -.5 * rear)

  // The lower roll drops to the floor and rolls away; the sheet spans from the hands down to it.
  const fall = drop((t - 1.26) / .2), away = 1 - (1 - max(0, min(1, (t - 1.46) / .5))) ** 3, shut = e(4.06, 4.46)
  const hands = [5.6 - .7 * caught - .5 * h(4.26, 4.44, 4.48, 4.6) - .3 * bump(t, 1.5, .1), -7 + .3 * caught]
  const reachDown = hands[0] - thickness, touch = reachDown / cos(lean * PI / 180), length = (touch * fall + (long - touch) * away) * (1 - shut)
  const slope = max(lean * min(1, length / touch), acos(min(1, reachDown / max(length, .1))) * 180 / PI)

  // Two throws over the head, one turn each.
  const start = onBack(body), out = max(0, min(1, (t - .54) / .44)), home = max(0, min(1, (t - 4.54) / .44)), gone = out * (1 - home)
  const fly = arc(t, .54, .98) + arc(t, 4.54, 4.98)
  const at = [gone, smooth(out) - smooth(home * 1.3 - .3)].map((share, i) => start[i] + (hands[i] - start[i]) * share)
  // The roll clears the muzzle in front.
  const clear = 4 * (arc(out, .3, 1) + arc(home, 0, .55))
  if (gone) carryMap(p, [at[0] + 9.5 * fly, at[1] - clear], body.tilt * (1 - gone) - 360 * out + 360 * home + slope, body)
  unroll(p, length, -slope - 180 * away * (1 - shut))

  const latch = h(.14, .46, 4.98, 5.26)
  p.turn('strap', 165 * latch + 8 * settle(t, .46, {swings: 3, fade: .16}))
  p.turn('strap_end', 95 * latch - 60 * rear * latch)

  // The eyes follow the lines, look up puzzled, check again and nod.
  const line = h(1.75, 1.9, 2.7, 2.82), scan = -14 + 28 * (e(1.9, 2.2) - e(2.26, 2.36) + e(2.4, 2.68))
  const puzzled = h(2.74, 2.92, 3.36, 3.52), again = h(3.42, 3.56, 3.98, 4.12), nod = wave((t - 3.62) * 2.6) * h(3.6, 3.68, 3.94, 4.04)
  const track = out * 16 * h(.54, .7, .8, .98) + 6 * h(4.52, 4.64, 4.72, 4.92)
  p.turn('head', -44 * rear + 6 * crouch + track - 9 * line - 11 * again + 8 * puzzled - 6 * nod, scan * line - 14 * puzzled, 16 * puzzled)
  const reach = h(.66, .94, 4.54, 4.74), open = h(.62, .8, .94, 1.06) + h(4.5, 4.57, 4.64, 4.84), grip = 2 - .8 * min(1, length / 5)
  for (const s of sides) {
   p.step('front_' + side(s), s * (reach + 2 * open), rear * 4.5 * (1 - reach) + (hands[0] + grip - .3) * reach, -1.5 * rear * (1 - reach) + (hands[1] + 3.7 + 1.2 * open) * reach, 20 * rear * (1 - reach) - 20 * reach)
   p.step('rear_' + side(s), s * .8 * rear, 0, -2.4 * rear, 0, -s * 12 * rear)
   p.turn('ear_' + side(s), 14 * crouch - 12 * puzzled, 0, 0)
  }
  p.turn('tail', -40 * rear)
  sniff(p, t, [2, 3])
  blink(p, t, [.98, 2.8, 3.3, 4.1, 5.04])
 },
 hit(p, u) {
  const k = hold(u, 0, .2, .3, 1)
  unroll(p)
  p.move('heart', 0, -.6 * k, 1.2 * k)
  p.turn('heart', 6 * k, -4 * k)
  p.turn('head', 8 * k, 14 * k, 8 * k)
  p.turn('map', 7 * settle(u, .06, {swings: 2, fade: .3}))
  for (const s of sides) p.turn('ear_' + side(s), 34 * k, 0, s * 12 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  const gasp = hold(u, .02, .12, .2, .36), sag = hold(u, .16, .34, .42, .64), sink = ease(u, .42, .7), rest = ease(u, .56, .84)
  unroll(p)
  p.limp(ease(u, .4, .7))
  p.move('heart', 0, .3 * gasp - .5 * sag - .75 * sink)
  p.turn('heart', 8 * gasp + 16 * sag)
  p.turn('chest', -2 * rest)
  p.turn('head', 12 * gasp - 12 * sag - 8 * rest, 8 * rest, 5 * rest)
  for (const s of sides) {
   p.step('front_' + side(s), s * 1.6 * sink, 0, -1.4 * sink, 0, -s * 24 * sink)
   p.step('rear_' + side(s), s * 1.2 * sink, 0, 1.4 * sink - .8 * sag, 0, -s * 22 * sink)
   p.turn('ear_' + side(s), 26 * rest, 0, s * 16 * rest)
  }
  p.turn('map', -4 * rest, 0, 5 * rest + 5 * settle(u, .6, {swings: 5, fade: .1}))
  blink(p, 0, [], ease(u, .5, .7))
 }
}
