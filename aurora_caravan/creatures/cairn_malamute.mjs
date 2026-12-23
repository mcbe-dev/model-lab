import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {coat, drawn, toes, ramp, shade, hash} from '../coat.mjs'
import {gait, gaits} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, settle, hit, death, blink, look, arc, plume, quiet} from '../moves.mjs'

const {max, min, abs, floor, hypot} = Math
const coal = ramp('1b1d25 262933 343843 464b57 5b616d 747a87 9298a3 b4b9c1')
const white = ramp('8b8791 a7a2a8 c2bcbe d9d3cf e9e4dd f5f1e9 fefdf7')
const hide = ramp('26171a 3c2423 57342b 744a36 936343 b38357 cfa878')
const floe = ramp('2c5f78 3f7f94 5a9eae 7cbac4 a2d2d8 c6e6e8 e4f5f4 fafefd')
const gum = ramp('2a1820 4a2832 7a3f4e b0616f d8878f f0adac')

// A charcoal back, wolf-grey flanks and a white underside that runs from the chin to the tail.
const back = coat((x, y, z) => {
 const tuck = z > 1 && z < 7 ? 1 : 0
 // The front of the chest is white up to the ruff.
 if (z < -10.2 && y < 20) return [white, y < 13.8 ? 3.4 : 4.4]
 if (y < 13.8 + tuck) return [white, 4]
 if (y < 16 + tuck) return [coal, 6]
 return [coal, y > 21.6 ? 1.2 : y > 19 ? 2.4 : 4.2]
})
const nape = coat((x, y, z) => {
 const d = (y - 24.6) * .81 + (z + 11.4) * .59
 return d < -2.8 ? [white, 4.4] : d < -1 ? [coal, 6] : d < 2.2 ? [coal, 4] : [coal, 1.4]
}, {length: 5, share: .8})
const ruff = coat((x, y, z) => {
 const d = (y - 24.4) * .91 + (z + 11.8) * .41
 return d < -1.6 ? [white, 4.4] : d < .4 ? [coal, 6] : d < 2.6 ? [coal, 4.2] : [coal, 1.8]
}, {length: 5, share: .8, seed: 2})
const bib = coat((x, y) => [white, y < 11.4 ? 3.4 : 4.6], {length: 5, share: .7})
const arm = coat((x, y) => y < 12 ? [white, 4.2] : y < 14.4 ? [coal, 5.8] : [coal, 3.8], {rim: 1, share: .7})
const thigh = coat((x, y, z) => y < 11.4 || z > 12.4 && y < 15 ? [white, 4] : y < 13.6 ? [coal, 5.8] : [coal, y > 16.4 ? 3 : 4.2], {rim: 1, share: .7})
const leg = coat((x, y, z, f) => [white, f.side > 3 && (f.x + f.y) % 3 === 0 ? 3.4 : 4.4], {rim: .9, length: 4, share: .75})
const paw = toes(white, 4.8)
const brush = coat((x, y, z) => {
 if (y > 34.4 && z < 17) return [white, 4.8]
 const r = hypot(y - 29.5, z - 12)
 return r < 5.8 ? [coal, 1.8] : r < 7.4 ? [coal, 4.4] : [white, 4.6]
}, {length: 5, share: .8})

const skull = coat((x, y) => y < 29.4 ? [white, 4.6] : y < 31 ? [coal, 4] : [coal, 1.8], {length: 4})
const face = drawn(skull, {1: `
 dsdddddddddsd
 ddddwdddwdddd
 ddvwdddddwvdd
 ddddddddddddd
 ddddddddddddd
 cdddddddddddc
 ccddwdddwddcc
 cccccdddccccc
 bccccccccccc.
 bbbbbbbbbbbbb`}, {s: [coal, 3], d: [coal, 1.4], w: [white, 4.8], v: [white, 3], c: [white, 4.4], b: [white, 3]})
const snout = drawn(coat((x, y) => [white, y > 28 ? 5 : 4.4], {length: 4, share: .3, edge: false}), {
 0: `
  ......
  ......
  ......
  .kk...
  ..kkkk`,
 1: `
  ...k...
  ...k...
  ...k...
  .b.k.b.
  kkkkkkk`,
 2: `
  ......
  ......
  ......
  ...kk.
  kkkk..`,
 5: `
  knnnnnk
  kmnmnmk
  knnnnnk
  kmnmnmk
  knnnnnk
  kmmmmmk`
}, {k: [coal, .6], b: [white, 2.6], m: [gum, 1], n: [gum, 2]})
const bridge = drawn(coat(() => [white, 4.6], {length: 3, share: .4, edge: false}), {4: `
 sdddddds
 gdddg
 gdddg
 wdddw
 wdsdw
 wdddw`}, {s: [coal, 3], d: [coal, 1.6], g: [coal, 5], w: [white, 5]})
const nose = f => shade('black', f.side === 4 ? 3.4 + (f.x === 1 ? 1 : 0) : f.side === 1 ? f.y ? f.x % 2 ? 2 : 0 : 3 : 1 + (f.x + f.y) % 2)
const iris = f => f.side !== 1 ? shade('black', 1 + (f.x + f.y) % 2) : shade('glow', f.y ? f.x > 1 ? 1 : 2 : f.x ? 3 : 4)
const chin = drawn(coat(() => [white, 4], {length: 3, share: .5}), {4: `
 kkkkkk
 kmppmk
 kmppmk
 kmppmk
 kmppmk
 kkkkkk`}, {k: [coal, .6], m: [gum, 2], p: [gum, 3.4]})
const tongue = f => shade(gum, (f.side === 4 ? 4.4 : 3.4) - (f.x === f.W >> 1 && f.side === 4 ? 1 : 0) - (f.side === 5 ? 1 : 0) + (f.side === 4 && f.y === f.H - 1 ? .6 : 0))
const cheek = coat((x, y, z) => y > 30.4 ? [coal, 3] : z > -14.4 ? [coal, y > 28 ? 4 : y > 25.4 ? 5.4 : 6.6] : [white, y > 25.4 ? 4.8 : 3.6], {length: 4, share: .8, jag: 1})
const ear = drawn(coat((x, y) => [coal, y > 36 ? 1 : 2.4]), {1: `
 sswss
 swbws`}, {s: [coal, 3], d: [coal, 1.4], w: [white, 3.4], b: [gum, 3.6]})
const point = drawn(coat(() => [coal, 1.2]), {1: `
 dsd
 sws`}, {d: [coal, 1.2], s: [coal, 3], w: [white, 3.4]})
const lid = coat((x, y, z, f) => [coal, f.side === 4 ? 2.4 : 1.2], {length: 3})

// Saddle leather with a worn rim, dark stitches and orange binding.
const leather = f => {
 const {side: s, x, y, W, H} = f, grain = hash(x >> 1, y >> 1, s + W), edge = min(x, y, W - 1 - x, H - 1 - y)
 return shade(hide, 2.6 + (s === 4 ? 1 : 0) - (s === 5 ? 1.4 : 0) + (grain > .72 ? 1 : grain < .22 ? -1 : 0) + (s < 4 && y === 0 ? 1 : 0) - (s < 4 && y === H - 1 && H > 2 ? 1 : 0) + (edge === 0 && s === 4 ? 1 : 0))
}
const panel = `
 dddSSddd
 lllSSlll
 lmlSSlml
 mmmSSmmm
 mdmSSmdm
 dmmSSmmd
 RooOOooR`
const bag = drawn(leather, {0: panel, 2: panel, 1: `
 dddd
 llll
 lmml
 mmdm
 mdmm
 dmmd
 RooR`, 3: `
 dddd
 lmll
 llml
 mmmd
 dmmm
 mddm
 RooR`}, {S: ['cloth', 2.4], l: [hide, 4], m: [hide, 3], d: [hide, 1.6], o: ['cloth', 3], O: ['cloth', 4], R: ['brass', 3]})
// The breast band: a lit edge over a dark one, a stud every four texels and a ring at the front.
const band = f => {
 const {side: s, x, y, W} = f, along = s === 1 ? floor(abs(x - (W - 1) / 2)) : x
 if (s > 3) return shade('cloth', 3 - (s === 5 ? 2 : 0) + (x + y >> 1) % 2)
 if (s === 1 && along < 2) return along < 1 && y ? shade(hide, 1) : shade('brass', y ? 2 : 4)
 if (y) return along % 4 === 1 ? shade('brass', 3) : shade('cloth', 2)
 return shade('cloth', along % 8 > 5 ? 3 : 4)
}
const clasp = f => {
 const {x, y, W, H} = f, edge = min(x, y, W - 1 - x, H - 1 - y)
 return edge ? shade(hide, 1) : shade('brass', x === 0 || y === 0 ? 4 : 2)
}
const flap = f => {
 const {side: s, x, y, W, H} = f
 if (s === 4) return shade('snow', 3 + (hash(x >> 1, y >> 1, 4) > .5 ? 1 : 0) - (x === 0 || x === W - 1 ? 1 : 0))
 if (s === 5) return shade('cloth', 1 + (x + y >> 1) % 2)
 if (y === 0 && hash(x >> 1, s, 7) > .35) return shade('snow', 2 + (x >> 1) % 2)
 if (y === H - 1 && x % 3 === 1) return shade('brass', 3)
 return shade('cloth', 3 + (y === 0 ? 1 : 0) - (y === H - 1 ? 1 : 0) + (hash(x >> 1, y, s) > .75 ? 1 : 0))
}
const stone = (f, n) => {
 const {side: s, x, y, W, H} = f, base = [2.2, 3.8, 2.8, 4.2, 3.4][n], chip = hash(x >> 1, y, s + Number(n) * 5)
 if (s === 4) return shade(floe, 6 + (hash(x >> 1, y >> 1, Number(n)) > .5 ? 1 : 0) - (chip > .8 ? 2 : 0))
 if (s === 5) return shade(floe, base - 1.6 + (chip > .6 ? 1 : 0))
 return shade(floe, base + (y === 0 ? 1.8 : 0) - (y === H - 1 ? 1.4 : 0) + (chip > .7 ? 1 : chip < .25 ? -1 : 0) + (x === 0 ? .8 : 0) - (x === W - 1 ? .6 : 0))
}

export function model(creature) {
 const {bone, box, beam} = creature('cairn_malamute', {
  story: 'A malamute hauls the marker stones and builds a cairn at every turn of the trail. It digs each one a proper footing first.',
  role: 'Creature', health: 34, collision: {width: 1.2, height: 2}, yaw: .74, pitch: .2,
  paints: {back, nape, ruff, bib, arm, thigh, leg, paw, brush, face, snout, bridge, nose, iris, chin, tongue, cheek, ear, point, lid, leather, bag, band, clasp, flap, stone}
 })
 bone('heart', 0, 16, 9.5, 'root')
 box('back', 0, 18.6, 4.8, 10, 10, 9)
 box('back', 0, 17.7, 10.9, 13, 11, 7)

 bone('chest', 0, 17, 1)
 box('back', 0, 19, -4.6, 14, 10, 12)
 box('nape', 0, 24.3, -7, 10, 3, 8)
 box('bib', 0, 17.8, -11.4, 8, 9, 2)
 // The keel hangs between the elbows, so the forelegs fold beside it.
 box('bib', 0, 11.2, -6.2, 4, 5, 10)
 box('webbing', 0, 18.4, 2.6, 15, 12, 2)
 box('band', 0, 18.4, -6.7, 16, 2, 13, {pitch: -10})
 box('blanket', 0, 24.6, 2.6, 15, 1, 12)
 box('leather', 0, 26, -2.2, 10, 3, 2)
 box('leather', 0, 26, 7.5, 10, 3, 2)

 for (const s of sides) {
  bone('pannier_' + side(s), s * 7, 23.4, 2.6, 'chest')
  box('bag', s * 7.8, 16.4, 2.6, 4, 7, 8)
  box('flap', s * 7.9, 20.8, 2.6, 5, 3, 10)
  box('clasp', s * 9.9, 17.4, 2.6, 1, 3, 3)
 }

 bone('stone_0', 0, 25.2, 2.7, 'chest')
 box('stone:0', 0, 26.7, 2.7, 9, 3, 8)
 bone('stone_1', .3, 28.2, 2.6, 'stone_0')
 box('stone:1', .8, 29.2, 2.1, 7, 2, 7, {yaw: 18})
 bone('stone_2', 0, 30.2, 2.7, 'stone_1')
 box('stone:2', -.7, 31.6, 3.2, 6, 3, 5, {yaw: -14})
 bone('stone_3', 0, 33.1, 2.7, 'stone_2')
 box('stone:3', .5, 34, 2.4, 5, 2, 4, {yaw: 30})
 bone('stone_4', .2, 35, 2.7, 'stone_3')
 box('stone:4', 0, 36, 2.7, 3, 2, 3, {yaw: -8})
 box('shaft', 0, 39, 2.7, 1, 5, 1)
 bone('flag', 0, 40, 3.2, 'stone_4')
 box('tag', 0, 40, 5.7, 0, 3, 5)

 bone('neck', 0, 21.5, -8.5, 'chest')
 box('nape', 0, 24.6, -11.4, 11, 11, 9, {pitch: 36})
 box('ruff', 0, 24.4, -11.8, 14, 11, 5, {pitch: 24})

 bone('head', 0, 27, -13.5, 'neck')
 box('face', 0, 29.9, -17.3, 13, 10, 8)
 box('face', 0, 35, -16.8, 9, 1, 6)
 box('snout', 0, 26.8, -24.2, 7, 5, 6)
 box('bridge', 0, 29, -23.4, 5, 2, 6, {pitch: -14})
 box('nose', 0, 28.4, -27.2, 3, 2, 2)
 for (const s of sides) {
  // Heavy lids that slope outward give it a calm look.
  box('lid', s * 4.2, 31.2, -21.2, 4, 1, 2, {roll: -s * 6})
  box('cheek', s * 6.7, 27.2, -16.6, 3, 7, 6, {roll: s * 10})
  box('cheek', s * 7, 26.4, -12.8, 2, 7, 4, {roll: s * 16, yaw: -s * 14})
 }
 bone('eyes', 0, 29.9, -21, 'head')
 for (const s of sides) box('iris', s * 4, 29.9, -21.1, 3, 2, 1)
 for (const s of sides) {
  bone('ear_' + side(s), s * 5.2, 34.4, -15.4, 'head')
  const lean = {roll: -s * 14, pivot: [s * 5.2, 34.4, -15.4]}
  box('ear', s * 5, 35.4, -15.4, 5, 2, 3, lean)
  box('point', s * 5.2, 37.3, -15.3, 3, 2, 2, lean)
  box('point', s * 5.4, 38.8, -15.2, 1, 1, 1, lean)
 }
 bone('jaw', 0, 24.4, -20.8, 'head')
 box('chin', 0, 23.4, -23.6, 6, 2, 6)
 bone('tongue', 0, 24.6, -24, 'jaw')
 box('tongue', 0, 24.7, -25.8, 3, 1, 5, {pitch: -20, pivot: [0, 24.7, -24.6]})

 const curl = [[21.4, 13.2], [25.6, 17], [31, 18.4], [35.6, 15.8], [36.4, 11]], thick = [[5, 5], [7, 6], [7, 7], [5, 5]]
 thick.forEach(([w, h], i) => {
  bone('tail_' + i, 0, ...curl[i], i ? 'tail_' + (i - 1) : 'heart')
  beam('brush', [0, ...curl[i]], [0, ...curl[i + 1]], w, h, 1)
 })

 for (const s of sides) {
  const x = s * 4.3
  bone('leg_front_' + side(s), x, 16, -6, 'chest')
  box('arm', x + s * .5, 14.4, -5.4, 5, 10, 7)
  bone('shin_front_' + side(s), x, 10, -4.4, 'leg_front_' + side(s))
  box('leg', x, 6.9, -5.4, 4, 9, 4)
  bone('paw_front_' + side(s), x, 2.6, -5.5, 'shin_front_' + side(s))
  box('paw', x, 1.5, -7.4, 5, 3, 6)

  bone('leg_rear_' + side(s), x, 17, 10, 'heart')
  box('thigh', x + s * .5, 14.2, 9.8, 5, 9, 8)
  bone('shin_rear_' + side(s), x, 10.6, 7.4, 'leg_rear_' + side(s))
  beam('leg', [x, 10.6, 7.6], [x, 6.4, 12.8], 4, 4, 1)
  bone('hock_rear_' + side(s), x, 6.4, 12.8, 'shin_rear_' + side(s))
  box('leg', x, 4.5, 12.4, 4, 5, 4)
  bone('paw_rear_' + side(s), x, 2.6, 12.3, 'hock_rear_' + side(s))
  box('paw', x, 1.5, 10.6, 5, 3, 6)
 }

 // Snow thrown up by the digging paws.
 for (let i = 0; i < 3; i++) {
  bone('spray_' + i, 0, 2, -9, 'root')
  box('snow', [-3, 2, 0][i], 2, -9, 2, 2, 2)
 }
 // And the snow it sneezes out of its nose.
 for (let i = 0; i < 3; i++) {
  bone('spray_nose_' + i, 0, 27.4, -30, 'head')
  box('snow', [-1, 1, 0][i], 27.4, -30, 1, 1, 1)
 }
}

const still = p => {
 quiet(p, 'spray')
 quiet(p, 'spray_nose')
}

export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: 1.2, loop: true, rate: .79},
  {key: 'dig', length: 5.6, gesture: true}, hit(), death(2.4)
 ],
 limbs: {front: -1, rear: 1},
 soft: {
  ear_left: {freq: 6, damp: .35, limit: 20, slack: .1}, ear_right: {freq: 6, damp: .35, limit: 20, slack: .1},
  tail_0: {freq: 2.4, damp: .5, limit: 24, thick: 3, slack: .3}, tail_1: {freq: 2.1, damp: .42, limit: 24, thick: 4, slack: .3},
  tail_2: {freq: 2, damp: .38, limit: 24, thick: 4, slack: .3}, tail_3: {freq: 2.2, damp: .5, limit: 18, thick: 4, slack: .3},
  pannier_left: {freq: 2.6, damp: .4, limit: 8, slack: 0}, pannier_right: {freq: 2.6, damp: .4, limit: 8, slack: 0},
  stone_0: {freq: 4, damp: .3, limit: 2, slack: 0}, stone_1: {freq: 3.4, damp: .26, limit: 3, slack: 0},
  stone_2: {freq: 3.2, damp: .24, limit: 4, slack: 0}, stone_3: {freq: 3, damp: .22, limit: 5, slack: 0}, stone_4: {freq: 2.8, damp: .22, limit: 6, slack: 0},
  flag: {freq: 4.5, damp: .8, limit: 26, slack: .3}
 },
 idle(p, u, t) {
  const check = look(u, .3, .42, .62, .76)
  p.move('heart', .35 * wave(u, .1), -.2 * breath(u))
  p.turn('heart', 0, 0, -.6 * wave(u, .1))
  p.turn('chest', .8 * breath(u), -7 * check)
  p.move('neck', 0, 0, -1.4 * check)
  p.turn('neck', 3 * check, -27 * check)
  p.move('head', 0, 0, -.8 * check)
  p.turn('head', 5 * check - 1.2 * breath(u), -29 * check, -7 * check)
  p.turn('jaw', -9 - 3 * wave(u, 0, 8) + 8 * check)
  p.turn('ear_right', 0, 0, -9 * bump(u, .16, .025) - 7 * bump(u, .22, .025))
  p.turn('ear_left', -10 * check)
  p.turn('tail_0', 0, 0, 6 * wave(u, 0, 2))
  p.turn('tail_2', 0, 0, 5 * wave(u, .15, 2))
  blink(p, t, [.7, 1.45, 3.5])
  still(p)
 },
 walk(p, u) {
  gait(p, u, {order: gaits.walk, stride: 10, rise: 2, duty: .66, front: {tuck: 26}})
  p.move('heart', .6 * wave(u, .05), -.4 + .25 * wave(u, .2, 2))
  p.turn('heart', .6 * wave(u, .08, 2), 2 * wave(u, .3), 1.8 * wave(u, .05))
  p.turn('chest', -1 * wave(u, .2, 2), -3.6 * wave(u, .3), -2.6 * wave(u, .1))
  p.turn('neck', -17 + 1.6 * wave(u, .3, 2), 1.2 * wave(u, .3))
  p.turn('head', 12 - 1.4 * wave(u, .38, 2), 1.4 * wave(u, .3))
  p.turn('jaw', -8 - 2 * wave(u, 0, 2))
  p.turn('tail_0', 0, 0, 6 * wave(u, .3))
  still(p)
 },
 dig(p, u, t) {
  // Sniff, tilt the head, dig, push the nose in, sneeze and look up.
  const down = hold(u, .02, .12, .74, .78), tilt = hold(u, .13, .18, .23, .27), rump = hold(u, .22, .3, .7, .8)
  const scrape = hold(u, .27, .31, .53, .57), nose = hold(u, .58, .64, .7, .75)
  const gasp = hold(u, .75, .79, .8, .82), sneeze = hold(u, .8, .82, .835, .88), proud = hold(u, .85, .9, .92, 1)
  const strokes = 14, sniff = hold(u, .08, .1, .13, .15) * wave(t, 0, 2.5)
  p.move('heart', 0, -1 * rump, -.6 * rump + 1.2 * gasp)
  p.turn('heart', -14 * rump)
  p.turn('chest', -3 * rump + 3 * gasp - 4 * sneeze, 0, scrape * 2.2 * wave(u, 0, strokes))
  p.turn('neck', -39 * down + 7 * scrape - 1 * nose + 12 * gasp - 22 * sneeze + 8 * proud, 8 * tilt)
  p.turn('head', -12 * down + 26 * tilt + 12 * scrape - 1 * nose + 3 * sniff + 14 * gasp - 16 * sneeze + 12 * proud, 0, 20 * tilt - 6 * proud)
  p.move('tongue', 0, .3 * down, 2.6 * down)
  p.turn('jaw', -12 * gasp - 9 * proud * (1 + .3 * wave(u, 0, 14)))
  for (const s of sides) {
   const phase = s > 0 ? 0 : .5
   p.step('front_' + side(s), -.4 * s * scrape, 3.2 * scrape * max(0, wave(u, phase + .25, strokes)), -3.8 * rump + 3.6 * scrape * wave(u, phase, strokes), 14 * scrape * wave(u, phase, strokes))
   p.turn('ear_' + side(s), -10 * tilt + 24 * sneeze)
  }
  p.turn('tail_0', 0, 0, 7 * wave(u, 0, 6) * hold(u, .24, .3, .7, .76) + 11 * proud * wave(u, .1, 11))
  blink(p, t, [.4, 1.5], max(.9 * nose, sneeze, .5 * scrape))
  plume(p, 'spray', u, {cycles: 14, strength: 1.2 * scrape, travel: [0, 7, 16]})
  plume(p, 'spray_nose', u, {cycles: 14, strength: 1.4 * sneeze, travel: [0, -5, -9]})
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1.2 * k, 1.6 * k)
  p.turn('heart', 4 * k, -3 * k)
  p.turn('neck', 6 * k)
  p.turn('head', -7 * k, 13 * k, 8 * k)
  p.turn('jaw', -12 * k)
  for (const s of sides) p.turn('ear_' + side(s), 28 * k, 0, s * 12 * k)
  blink(p, 0, [], k)
  still(p)
 },
 death(p, u) {
  // One forepaw after the other steps out, the chest drops, the rump follows and the head comes down last.
  const kneel = ease(u, .08, .34), sink = ease(u, .22, .56), rest = ease(u, .5, .84), slide = ease(u, .36, .62)
  p.limp(ease(u, .2, .6))
  p.move('heart', 0, -7.8 * sink, 1.2 * sink)
  p.turn('heart', -13 * kneel * (1 - sink), 0, 1.4 * sink)
  p.move('neck', 0, -rest, -2.9 * rest)
  p.turn('neck', -8 * kneel * (1 - rest) - 48 * rest, rest)
  p.turn('head', 12 * kneel * (1 - rest) + 15 * rest, 8 * rest, 7 * rest)
  p.turn('jaw', -10 * hold(u, .05, .2, .4, .7))
  for (const s of sides) {
   const from = s > 0 ? .02 : .14, out = ease(u, from, from + .14)
   p.step('front_' + side(s), s * (.8 * out + 3.8 * sink), 1.8 * arc(u, from, from + .14), -5.4 * out - 5.8 * sink, 0, -s * 10 * sink)
   p.step('rear_' + side(s), s * 5 * sink, 0, -5.8 * sink, 0, -s * 18 * sink)
   p.turn('pannier_' + side(s), 0, 0, s * 16 * sink)
   p.turn('ear_' + side(s), 26 * rest, 0, s * 20 * rest)
  }
  // The stones slip on each other and stay put.
  p.move('stone_1', .7 * slide, 0, -.5 * slide)
  p.move('stone_2', -1.1 * slide, 0, -.4 * slide)
  p.turn('stone_2', 0, 14 * slide)
  p.move('stone_3', .9 * slide, 0, -.3 * slide)
  p.turn('stone_4', 0, -20 * slide, 3 * slide)
  p.turn('tail_0', 86 * sink, 16 * sink)
  p.turn('tail_1', 4 * sink, 12 * sink)
  p.turn('tail_2', 14 * sink, 12 * sink)
  p.turn('tail_3', 40 * sink, 10 * sink)
  blink(p, 0, [], ease(u, .4, .62))
  still(p)
 }
}
