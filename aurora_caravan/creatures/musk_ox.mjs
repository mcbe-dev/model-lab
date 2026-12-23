import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, ramp, shade, hash} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look, settle} from '../moves.mjs'

const {max, min, floor, sin, cos, PI} = Math
const cocoa = ramp('1c1417 291c1d 3a2824 4d352b 624536 7a5a44 967256 b28e6c')
const straw = ramp('7d5a3c 9c764c b99360 d0ae78 e2c794 f0dcb2')
const cream = ramp('85776c a3948a c0b2a2 d8cab8 eadfcf f7f0e4')
const horn = ramp('2b2630 4d4148 7d6d68 ab9c8e d0c5b4 e8e0d2 f8f4ea')

// A straw saddle behind the hump, dark flanks everywhere else.
const back = coat((x, y, z) => {
 if (y > 23.4 && z > 1.5) return [straw, y > 25 ? 3 : 2]
 return [cocoa, y > 31 ? 4 : y > 27 ? 3.2 : 2.4]
}, {length: 7, share: .7, slant: .2, jag: 3})

// Guard hair: long locks with a shaded root, a lit middle and sunburnt ends.
const fringe = (f, variant = 0) => {
 const {side, x, y, W, H} = f
 if (side === 5) return shade(cocoa, 1 + x % 2)
 if (side === 4) return shade(cocoa, 3 + (x >> 1) % 2)
 const lock = (x + (H & 1)) >> 1, kind = hash(lock, side % 2, W * 3 + H + variant * 5), end = H - 1 - y
 const bleach = 1 + floor(kind * 3)
 if (end < bleach) return shade(straw, end ? 1.6 + kind : .6 + kind)
 if (end === bleach) return shade(cocoa, 5.4)
 const sheen = kind > .5 && x % 2 && y > 2 && y < H * .6 ? .8 : 0
 return shade(cocoa, y < 2 ? 1.6 : 1.9 + 2 * y / H + (kind > .62 ? 1 : kind < .3 ? -.9 : 0) + sheen)
}
const neck = coat((x, y) => [cocoa, y > 26 ? 3.4 : 2.4], {length: 7, share: .7, slant: .1})
const skull = f => {
 const {side, x, y, H} = f, kind = hash(x >> 1, side, 4)
 if (side === 5) return shade(cocoa, 1 + (x >> 1) % 2)
 return shade(cocoa, 2.6 + (kind > .6 ? 1 : kind < .25 ? -1 : 0) + (y > H - 3 ? .8 : 0))
}
// The muzzle pales toward the nose and carries a dark mouth line.
const muzzle = f => {
 const {side, x, y, W, H} = f
 if (side === 5 || side === 3) return shade(cream, 1 + (x >> 1) % 2)
 const fore = side === 1 ? 0 : side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : 9
 const reach = 3 + hash(side > 3 ? x >> 1 : y >> 1, side, 2) * 2
 if (side < 3 && y === H - 2 && fore < 4) return shade(cocoa, 1)
 if (fore < reach) return shade(cream, 3.6 + (y < 2 ? .8 : 0) - (side < 4 && y === H - 1 ? 1.4 : 0) + (hash(x >> 1, y >> 1, 8) > .7 ? .8 : 0))
 return shade(cocoa, fore < reach + 1 ? 5.4 : 3.6)
}
const nose = drawn(f => shade('black', f.side === 4 ? 4 : f.y === 0 ? 3 : 1.6), {1: `
 aaaaa
 kbbbk
 bbkbb`}, {a: ['black', 4], b: ['black', 2], k: ['black', 0]})
const cheek = f => {
 const {side, x, y, H} = f, kind = hash(x >> 1, 2, 6)
 if (side > 3) return shade(cocoa, side === 4 ? 4 : 1)
 return H - 1 - y < 1 + floor(kind * 3) ? shade(straw, 1 + kind) : shade(cocoa, (y < 2 ? 4 : 3) + (kind > .6 ? .8 : -.4))
}
// The boss: two worn plates that roughen and darken toward the parting.
const boss = (f, right) => {
 const {side, x, y, W, H} = f, inner = right > 0 ? x : W - 1 - x
 if (side === 5) return shade(horn, 1.6 + (x >> 1) % 2)
 if (side === 0 || side === 2) return shade(horn, 3.4 - y)
 const worn = inner === 0 ? 1 : inner === 1 ? 3 : inner < 4 ? 4.4 : 5
 if (side === 4) return shade(horn, worn + (y > H - 3 ? .9 : y < 2 ? -1 : 0) + (hash(x >> 1, y >> 1, 3) > .72 ? -.7 : 0))
 return shade(horn, worn + (y === 0 ? .8 : y === H - 1 ? -1.6 : 0))
}
const spike = f => {
 const {side, x, y, W, H} = f
 if (side === 5) return shade(horn, 2.4 + (y >> 1) % 2 * .6)
 return shade(horn, 4.8 + (side === 4 ? .8 : 0) - (side < 4 && y === H - 1 ? 1.6 : 0) - (hash(x >> 1, y >> 1, W + side) > .7 ? .8 : 0))
}
const point = f => shade(horn, 1.4 + (f.side === 4 ? .9 : 0) - (f.side === 1 ? 1 : 0) + (f.side === 0 && f.x < 2 || f.side === 2 && f.x > f.W - 3 ? 1.6 : 0))
const ear = drawn(f => shade(cocoa, 3 + (f.x >> 1) % 2), {1: `
 dddddd
 dccccd
 dbbbbd`}, {d: [cocoa, 3], c: [cream, 3], b: [cream, 1]})

const thigh = f => shade(cocoa, 1.8 + (hash(f.x >> 1, f.side, 3) > .5 ? .9 : 0) + (f.y > f.H - 3 ? .8 : 0) - (f.side === 5 ? 1 : 0))
const sock = f => {
 const {side, x, y, W, H} = f, kind = hash(x >> 1, side, 9), top = 1 + floor(kind * 2.6)
 if (side > 3) return shade(cream, (side === 4 ? 3 : 1) + (x >> 1) % 2)
 if (y < top) return shade(cocoa, 4.6)
 return shade(cream, 3.4 + (kind > .6 ? .8 : -.2) + (side % 2 ? .4 : 0) - (y === H - 1 ? 1.4 : 0) - (y === top ? .8 : 0))
}
const hoof = f => {
 const {side, x, y, W, H} = f, split = x === W >> 1
 if (side === 4) return shade('black', split && y > H - 4 ? 0 : y === H - 1 ? 4 : 3)
 if (side === 1 && split) return shade('black', 0)
 return shade('black', side === 5 ? (x >> 1) % 2 : y === 0 ? 3 : 2)
}

const edge = ({x, y, W, H}) => min(x, y, W - 1 - x, H - 1 - y)
const bag = f => {
 const e = edge(f)
 if (f.side === 5) return shade('cloth', (f.x + f.y >> 1) % 2)
 if (e === 0) return shade('cloth', f.y === 0 ? 2 : .6)
 if (e === 1 && (f.W > 6 || f.y === 1 || f.y === f.H - 2)) return (f.x + f.y) % 2 ? shade('cloth', 2) : shade(cream, 4)
 return shade('cloth', 2.6 + (hash(f.x >> 1, f.y >> 1, 3) > .66 ? 1 : 0))
}
const flap = f => {
 if (f.side === 4) return shade('cloth', edge(f) ? 3.6 + (hash(f.x >> 1, f.y >> 1, 5) > .6 ? .8 : 0) : 3)
 if (f.side === 5) return shade('cloth', 1 + (f.x >> 1) % 2)
 return f.y === f.H - 1 ? shade('brass', (f.x >> 1) % 2 ? 3 : 1.6) : shade('cloth', 4)
}
const clasp = f => f.side % 2 === 0 && f.side < 4 && f.x === 1 && f.y === 1 ? shade('strap', 0) : shade('brass', f.side === 5 ? 1 : f.y === 0 || f.side === 4 ? 4 : 2.4)

// The head is laid out level and then hangs from the neck, nose down.
const collar = [0, 22, -13], sag = 22
const low = (x, y, z) => {
 const a = sag * PI / 180, dy = y - collar[1], dz = z + 12
 return [x, collar[1] + dy * cos(a) + dz * sin(a), collar[2] + dz * cos(a) - dy * sin(a)]
}

export function model(creature) {
 const {bone, box, beam} = creature('musk_ox', {
  story: 'A musk ox walks at the back of the caravan and breaks the wind for everyone in front. Its saddlebags hold the spare tent pegs.',
  role: 'Creature', health: 40, collision: {width: 1.6, height: 2}, yaw: .7, pitch: .22,
  paints: {back, fringe, neck, skull, muzzle, nose, cheek, boss, spike, point, ear, thigh, sock, hoof, bag, flap, clasp}
 })
 const tilted = (paint, x, y, z, w, h, d, {pitch = 0, ...turn} = {}) => box(paint, ...low(x, y, z), w, h, d, {pitch: pitch - sag, ...turn})
 // A lock hangs from its top edge and flares away from the body.
 const flank = (s, x, top, z, long, wide, flare, variant = 0) => box('fringe:' + variant, s * x, top - long / 2, z, 2, long, wide, {roll: s * flare, pivot: [s * x, top, z]})
 const apron = (x, top, z, long, wide, flare) => box('fringe:0', x, top - long / 2, z, wide, long, 2, {pitch: flare, pivot: [x, top, z]})

 bone('heart', 0, 16, 9, 'root')
 box('back', 0, 18, 7.2, 15, 15, 12)
 box('back', 0, 18, 15, 14, 13, 6)
 for (const s of sides) {
  flank(s, 8.7, 23, 4.2, 12, 6, 7)
  flank(s, 8.4, 24.2, 9.8, 12, 6, 8, 1)
  flank(s, 7.9, 22, 15.4, 12, 6, 7)
 }
 apron(-3.6, 23, 17.8, 12, 7, -8)
 apron(3.4, 22, 17.4, 12, 7, -7)

 bone('chest', 0, 17, 1)
 box('back', 0, 20.5, -5, 17, 16, 12)
 box('back', 0, 29, -5.3, 14, 4, 11, {pitch: 7})
 box('back', 0, 32, -5, 9, 3, 8, {pitch: 7})
 for (const s of sides) {
  flank(s, 9.2, 25.2, -8.8, 14, 7, 6)
  flank(s, 8.9, 26.2, -2.4, 14, 7, 7, 1)
 }

 // The long skirt hangs in panels that part at the legs and swing late.
 for (const s of sides) {
  bone('skirt_front_' + side(s), s * 9.4, 12.6, -10, 'chest')
  flank(s, 8.4, 13, -10.4, 7, 5, 4)
  bone('skirt_side_' + side(s), s * 9.4, 12.4, 2)
  flank(s, 8.6, 13.4, -1, 9, 5, 4)
  flank(s, 8.4, 12.8, 4.2, 9, 5, 5)
  bone('skirt_rear_' + side(s), s * 8.8, 11.6, 15.4)
  flank(s, 7.8, 12, 15.4, 7, 5, 4)
 }
 bone('skirt_back', 0, 11.8, 17.4)
 apron(-3.2, 12, 17.5, 7, 6, -5)
 apron(3.2, 11.4, 17.1, 7, 6, -4)
 bone('bib', 0, 17, -14, 'chest')
 apron(-3.2, 17.6, -12.8, 8, 6, 6)
 apron(3, 16.4, -13.2, 8, 6, 5)

 // Saddle cloth, bags and bedroll.
 bone('pack', 0, 25, 8)
 box('blanket', 0, 25.8, 8, 19, 1, 10)
 box('roll:x', 0, 29, 8, 17, 5, 5)
 for (const s of sides) box('webbing', s * 5, 29, 8, 2, 6, 6)
 box('snow', .4, 31.8, 8.2, 6, 1, 4)
 for (const s of sides) {
  bone('bag_' + side(s), s * 9.5, 25, 8, 'pack')
  box('bag', s * 12.4, 19.6, 8, 5, 9, 9)
  box('flap', s * 12.6, 24, 8, 6, 3, 10)
  box('clasp', s * 15.4, 21.4, 8, 1, 3, 3)
  box('snow', s * 12.4, 25.9, 8.4, 5, 1, 7)
 }

 bone('neck', 0, 22, -7, 'chest')
 box('neck', 0, 22.2, -12, 12, 12, 5, {pitch: -10})

 bone('head', ...collar, 'neck')
 tilted('skull', 0, 20.5, -18.5, 11, 10, 8)
 tilted('muzzle', 0, 18.4, -25.3, 8, 6, 7)
 tilted('skull', 0, 21.6, -24.4, 5, 2, 7, {pitch: -6})
 tilted('nose', 0, 19.7, -29, 5, 3, 1)
 for (const s of sides) {
  tilted('cheek', s * 6, 18.6, -16.4, 2, 9, 6, {roll: s * 8})
  tilted('boss:' + s, s * 3.8, 26.2, -18.4, 7, 3, 9, {roll: s * 11})
 }
 for (const s of sides) {
  const path = [[7, 25.6, -18.4], [10, 22.2, -18.2], [10.6, 17.2, -18.8], [12, 15, -22.4], [13.6, 19.6, -25]].map(([x, y, z]) => low(s * x, y, z))
  beam('spike', path[0], path[1], 5, 5, 2)
  beam('spike', path[1], path[2], 4, 4, 2)
  beam('spike', path[2], path[3], 3, 3, 2)
  beam('point', path[3], path[4], 2, 2, 1)
 }
 bone('eyes', ...low(0, 22.4, -22.6), 'head')
 for (const s of sides) tilted('eye', s * 4, 22.4, -22.6, 3, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), ...low(s * 8.4, 22.4, -14.6), 'head')
  tilted('ear', s * 11.6, 21.8, -14.5, 6, 3, 2, {roll: -s * 12})
 }
 bone('jaw', ...low(0, 15.4, -20.4), 'head')
 tilted('muzzle', 0, 14.6, -24.6, 6, 2, 7)
 bone('beard', ...low(0, 14.4, -20.8), 'jaw')
 box('cheek', ...low(0, 11.8, -21), 5, 5, 2)

 for (const s of sides) {
  const x = s * 5.2, w = s * 5.7
  bone('leg_front_' + side(s), x, 15, -5, 'chest')
  box('thigh', x, 12, -5.2, 5, 9, 6)
  bone('shin_front_' + side(s), x, 8, -5.8, 'leg_front_' + side(s))
  box('sock', x, 5.5, -5.4, 4, 8, 4)
  bone('paw_front_' + side(s), x, 2.4, -5.2, 'shin_front_' + side(s))
  box('hoof', x, 1, -5.8, 5, 2, 6)

  bone('leg_rear_' + side(s), w, 15, 10, 'heart')
  box('thigh', w, 12.6, 9.4, 5, 9, 6)
  bone('shin_rear_' + side(s), w, 10, 8, 'leg_rear_' + side(s))
  beam('thigh', [w, 10, 8.4], [w, 7, 12.4], 4, 4, 2)
  bone('hock_rear_' + side(s), w, 7, 12.6, 'shin_rear_' + side(s))
  box('sock', w, 4.6, 11.7, 4, 6, 4)
  bone('paw_rear_' + side(s), w, 2.4, 11.2, 'hock_rear_' + side(s))
  box('hoof', w, 1, 10.8, 5, 2, 6)
 }

 bone('spray_0', 5.2, 1.5, -2, 'chest')
 box('snow', 5.2, 1.5, -2, 2, 2, 2)
 for (const s of sides) {
  bone('steam_' + side(s) + '_0', ...low(s * 2, 19, -29.4), 'head')
  box('steam', ...low(s * 2, 19, -29.4), 2, 2, 2)
 }
}

const puff = (p, name, share) => p.grow(name + '_0', max(0, share))
const calm = p => { for (const name of ['spray', 'steam_left', 'steam_right']) puff(p, name, 0) }
const panel = {freq: 1.5, damp: .3, hang: .5, limit: 26, thick: 1, slack: 0}

export const motion = {
 clips: [
  {key: 'idle', length: 4.6, loop: true}, {key: 'walk', length: 1.4, loop: true, rate: .78},
  {key: 'snort', length: 4.4, gesture: true}, hit(), death(2.6)
 ],
 limbs: {front: 1, rear: 1},
 soft: {
  skirt_front_left: panel, skirt_front_right: panel, skirt_side_left: {...panel, freq: 1.3}, skirt_side_right: {...panel, freq: 1.3},
  skirt_rear_left: panel, skirt_rear_right: panel, skirt_back: {...panel, freq: 1.4}, bib: {...panel, freq: 1.6, slack: .3}, beard: {...panel, freq: 2},
  ear_left: {freq: 5, damp: .4, limit: 20, slack: .2}, ear_right: {freq: 5, damp: .4, limit: 20, slack: .2}
 },
 idle(p, u, t) {
  calm(p)
  const glance = look(u, .14, .22, .44, .54), chew = hold(u, .56, .62, .86, .94)
  p.move('heart', .5 * wave(u, .1), -.3 + .15 * wave(u, .1, 1))
  p.turn('heart', 0, 0, -.8 * wave(u, .1))
  p.turn('chest', .7 * breath(u), 1.2 * glance, .4 * wave(u, .1))
  p.turn('neck', 1.5 * glance - 3 * chew, 6 * glance)
  p.turn('head', -1.2 * breath(u) + 3 * glance, 12 * glance - 5 * chew, 4 * glance - 2 * chew)
  p.turn('jaw', -5 * chew * breath(u * 5 % 1), 5 * chew * wave(u, 0, 5))
  p.turn('ear_right', 0, 0, -16 * bump(u, .3, .03) - 12 * bump(u, .37, .03))
  p.turn('ear_left', 0, 0, 16 * bump(u, .7, .03))
  blink(p, t, [.7, 2.5, 3.9])
 },
 walk(p, u) {
  calm(p)
  gait(p, u, {order: gaits.walk, stride: 11.5, rise: 2.2, duty: .66, peel: 18, land: 8, front: {tuck: 26}, rear: {rise: 1.6, peel: 12, tuck: 0}})
  p.move('heart', .8 * wave(u, .05), -.9 + .4 * wave(u, .2, 2))
  p.turn('heart', .8 * wave(u, .1, 2), 2.2 * wave(u, .3), 2.4 * wave(u, .05))
  p.turn('chest', -1.2 * wave(u, .22, 2), -3.6 * wave(u, .3), -2.8 * wave(u, .12))
  p.turn('neck', -2 - 3 * wave(u, .35, 2), 1.4 * wave(u, .3), .8 * wave(u, .1))
  p.turn('head', -1 - 2.4 * wave(u, .45, 2), 1.4 * wave(u, .3), -1.4 * wave(u, .15))
  p.turn('jaw', -1.5 + 1.5 * wave(u, .5, 2))
  p.turn('pack', 0, 0, -1.2 * wave(u, .15))
 },
 snort(p, u, t) {
  calm(p)
  const bow = hold(u, .03, .15, .54, .66), stare = hold(u, .1, .19, .44, .52)
  const blow = hold(u, .5, .54, .58, .64), swell = hold(u, .43, .5, .51, .56)
  const toss = hold(u, .62, .7, .74, .84), sway = hold(u, .68, .77, .8, .94)
  p.move('heart', -1 * hold(u, .1, .18, .46, .56), -1 * bow, 1.2 * bow - 1.4 * blow)
  p.turn('heart', -2.6 * bow + 1.6 * toss)
  p.turn('chest', -2 * bow + 2 * swell - 1.5 * blow + 2 * toss, 0, 1.5 * bow)
  p.turn('neck', -7 * bow + 5 * swell - 3 * blow + 8 * toss)
  p.move('head', 0, 1.6 * toss + .6 * swell, -1.6 * bow - 1.4 * blow - 2.4 * toss)
  p.turn('head', -3 * bow + 9 * stare - 3 * blow + 11 * toss, 10 * bow + 5 * toss - 14 * sway, 11 * toss - 13 * sway)
  p.turn('jaw', -8 * blow)
  // The hoof reaches out, drags back through the snow, and does it once more.
  const up = hold(u, .18, .215, .22, .255) + hold(u, .325, .36, .365, .4) + .5 * hold(u, .475, .5, .505, .54)
  const pull = ease(u, .25, .33) - ease(u, .33, .395) + ease(u, .4, .48)
  p.step('front_left', 0, 2.6 * up, -3 * ease(u, .18, .25) + 5.4 * pull - 2.4 * ease(u, .48, .54), -16 * up - 9 * hold(u, .25, .32, .46, .52))
  puff(p, 'spray', hold(u, .255, .28, .3, .335) + hold(u, .405, .43, .45, .485))
  for (const s of sides) {
   puff(p, 'steam_' + side(s), blow)
   p.turn('ear_' + side(s), 12 * stare, 0, -s * 10 * stare + s * 14 * toss)
  }
  blink(p, t, [.3, 2.3, 4.1], .55 * blow + .3 * stare)
 },
 hit(p, u) {
  calm(p)
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1.2 * k, 1.6 * k)
  p.turn('heart', 3 * k, -2 * k, 2 * k)
  p.turn('neck', 7 * k)
  p.turn('head', 5 * k, 11 * k, 7 * k)
  p.turn('jaw', -12 * k)
  for (const s of sides) p.turn('ear_' + side(s), 0, s * 14 * k, s * 20 * k)
  blink(p, 0, [], k)
 },
 death(p, u) {
  calm(p)
  const kneel = ease(u, .06, .3), part = ease(u, .2, .42), sink = ease(u, .28, .54), rest = ease(u, .56, .86), jolt = settle(u, .54, {swings: 5, fade: .07})
  p.limp(ease(u, .3, .7))
  p.move('heart', .3 * rest, -3.2 * kneel - 3 * sink + .4 * jolt)
  p.turn('heart', -8 * kneel * (1 - sink), 0, .8 * rest)
  p.turn('neck', 7 * kneel * (1 - rest) - rest, 4 * rest)
  p.turn('head', 8 * kneel * (1 - rest) + rest, 8 * rest, 5 * rest)
  p.turn('jaw', -9 * hold(u, .08, .2, .5, .8))
  for (const s of sides) {
   p.step('front_' + side(s), s * 2.4 * kneel, .6 * kneel, 1.4 * kneel)
   p.step('rear_' + side(s), s * 3 * part, .1 * sink, -9.4 * sink, 12 * sink)
   // The guard hair spreads over the folded legs.
   p.turn('skirt_front_' + side(s), 0, 0, s * 42 * kneel)
   p.turn('skirt_side_' + side(s), 0, 0, s * 56 * max(kneel * .7, sink))
   p.turn('skirt_rear_' + side(s), 0, 0, s * 50 * sink)
   p.turn('ear_' + side(s), 0, 0, s * 18 * rest)
  }
  p.turn('skirt_back', -56 * ease(u, .12, .42))
  p.turn('bib', 14 * kneel * (1 - rest))
  blink(p, 0, [], ease(u, .5, .76))
 }
}
