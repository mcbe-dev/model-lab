import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, breath, hold, ramp, stops, accent, wobble, drop, hit, death} from '../curves.mjs'

const {sin, cos, PI} = Math
const rad = v => v * PI / 180
export const id = 'moon_moth'

// The right wings seen from above, front edge up and root on the left.
const foreWing = `
____________bbbb__
________bbbbcwwwb_
_____bbbcuuvvwwvwb
__bbbcuuuuvvvvwwvb
bbcuuuutttsuvvvvub
csssssssttbbbbuuc_
uuttttttsbJKJbuub_
utttttttsbKLKbuc__
uttttttusbJKJbub__
ussssssssubbbsuc__
_uttttuuuuuuusb___
__cuttttuuuuuc____
____cbbcbbcbbb____`
const hindWing = `
__bbbbbbbb___
bcuuvvvwvvbb_
uttuuuvvvwvwb
utttuuuuvvwvb
ussssbbbbsvub
utttsbJKJbuub
_utttbKLKbub_
_uttsbJKJbub_
__utusbbbuc__
__cuutsuuub__
___cuutsubc__
____uuttsb___`
const train = `
uutttb
cuttub
cuttrc
_cutub
_cutrc
_cruub
__cuub
__cuvc
_cuvvb
_bvwvb
__bbb_`
const lines = art => art.trim().split('\n')
// A wing lies flat, so its rows of texels run from the tip back to the root.
const span = (art, from, to) => Array.from({length: to - from}, (_, i) => lines(art).map(row => row[to - 1 - i]).join('')).join('\n')

export const paints = ({drawing, cutouts, shade, flow, hash}) => {
 const wing = (art, from, to) => drawing({faces: {sides: span(art, from, to)}})
 for (const name of ['fore_in', 'fore_out', 'hind', 'train', 'comb', 'comb_tip']) cutouts.add('moth_' + name)
 return {
  moth_fore_in: wing(foreWing, 0, 9), moth_fore_out: wing(foreWing, 9, 18),
  moth_hind: wing(hindWing, 0, 13), moth_train: wing(train, 0, 6),
  // A gilt stem with porcelain teeth, longest in the middle, so the comb stands out against blue wings.
  moth_comb: drawing({faces: {sides: '677E776\n___E___\n677E776\n___E___\n_67E76_\n___D___'}}),
  moth_comb_tip: drawing({faces: {sides: '___7___\n__7E7__\n___E___\n_67E76_\n___E___'}}),
  // A cobalt crescent on the brow.
  moth_brow: drawing({base: 'coat', faces: {top: '.......\n.b...b.\n.cb.bc.\n..ccc..\n.......'}}),
  moth_saddle: drawing({base: 'coat:cobalt', faces: {top: '.DE.\nD...\nE...\nD...\n.DE.\n....'}}),
  // Big wet eyes: almost black, one moonlit spark and a glaze glow along the lower rim.
  moth_eye: drawing({base: 'maw', faces: {front: 'kkk\nLkk\nkkb\nbdI', sides: 'kkk\nkkn\nkbn\nbcb', top: 'nkn\nknk\nknk'}}),
  // Fur rings on the abdomen, each darker towards its rear edge.
  moth_band(f) {
   const [along, across] = f.side === 1 || f.side === 3 ? [f.side === 3 ? 3 : 0, f.x] : flow(f)
   const cell = (along + (hash(across, f.side, f.W) > .7 ? 1 : 0)) % 4
   if (f.side === 5) return shade('marble', cell > 1 ? -1 : 0)
   return cell < 2 ? shade('marble', f.side === 4 || f.y === 0 ? 2 - cell : 1 - cell + (across % 3 ? 0 : 1)) : shade('cobalt', cell === 2 ? 2 : 1)
  }
 }
}

const motes = Array.from({length: 8}, (_, i) => i), limbs = [0, 1, 2]
export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A moth that only flies when the moon sits in the pool. It fans the lanterns with four pale wings and never lands on a lit one.',
  role: 'Creature', health: 8, collision: {width: .8, height: .8}, yaw: .62, pitch: .68, floats: true
 })
 bone('heart', 0, 22, 0, null)
 box('locks:marble:cobalt:18', 0, 22.1, -.4, 7, 6, 6)
 // A deep blue collar makes the shoulders the widest part and sets off the pale head and combs.
 box('locks:cobalt:marble:26', 0, 22.8, -2.5, 8, 7, 3)
 box('moth_saddle', 0, 25.45, 1.6, 4, 1, 5)
 // A ruff of fur fans out behind the head, shorter below so the moth can lie flat.
 for (const [i, a] of [26, -26, 72, -72, 112, -112, 150, -150].entries()) {
  const z = -3.95 + i * .3, h = i < 2 ? 3 : 5
  box(i > 5 ? 'tuft:cobalt' : 'tuft:marble', 0, 22.4 - (i < 2 ? 3.4 : 5), z, 0, h, 5, {yaw: 90, roll: a, pivot: [0, 22.4, z]})
 }
 for (const s of sides) box('tuft:cobalt', s * 3.6, 25.2, -1.2, 0, 4, 6, {roll: -s * 124, pivot: [s * 2.6, 26.8, -1.2]})

 bone('head', 0, 22.4, -4)
 box('coat', 0, 22.4, -6.5, 6, 5, 4)
 box('moth_brow', 0, 24.9, -6.7, 7, 1, 5)
 box('ivory', 0, 21.2, -8.6, 1, 2, 2)
 box('glaze', 0, 19.7, -8.9, 1, 1, 1)
 for (const s of sides) {
  use('head')
  box('moth_eye', s * 2.3, 22.6, -7.9, 3, 4, 3)
  box('tuft:marble', s * .6, 26.4, -6.2, 0, 2, 3, {roll: s * 162})
  // Comb antennae lean outwards, turned mostly to the front, so both show at once.
  const root = [s * 1.6, 25, -7.9], lean = {yaw: s * 74, roll: -s * 40, pivot: root}
  bone('antenna_' + side(s), ...root, 'head')
  box('moth_comb', root[0], root[1] + 3, root[2], 0, 6, 7, lean)
  bone('comb_' + side(s), root[0] + s * 5.6 * sin(rad(40)), root[1] + 5.6 * cos(rad(40)), root[2], 'antenna_' + side(s))
  box('moth_comb_tip', root[0], root[1] + 8.5, root[2], 0, 5, 7, lean)
 }

 for (const s of sides) for (const [name, x, y, z, sweep, dihedral, tilt] of [['fore', 3, 24.8, -2, -5, 19, 13], ['hind', 3, 23.6, 2.7, 10, 10, 8]]) {
  // `tilt` lowers the front edge, which turns the painted side towards the viewer.
  const root = [s * x, y, z], turn = {pitch: sweep, yaw: -s * tilt, roll: -s * (90 - dihedral), pivot: root}
  // Planes are placed upright along the wing (`out` from the root) and then laid down.
  const plane = (paint, from, to, back, chord) => box(paint, root[0], y + (from + to) / 2, z + back, 0, to - from, chord, turn)
  const point = (out, back) => {
   const up = out * cos(rad(sweep)) - back * sin(rad(sweep)), far = back * cos(rad(sweep)) + out * sin(rad(sweep))
   const [c, d, rise] = [cos(rad(dihedral)), sin(rad(dihedral)), far * sin(rad(tilt))]
   return [root[0] + s * (up * c - rise * d), y + up * d + rise * c, z + far * cos(rad(tilt))]
  }
  bone('wing_' + name + '_' + side(s), ...root)
  if (name === 'fore') {
   plane('moth_fore_in', 0, 9, 1.5, 13)
   bone('tip_' + side(s), ...point(9, 0), 'wing_fore_' + side(s))
   plane('moth_fore_out', 9, 18, 1.5, 13)
  } else {
   plane('moth_hind', 0, 13, 4, 12)
   bone('train_' + side(s), ...point(7, 10), 'wing_hind_' + side(s))
   plane('moth_train', 4, 10, 15.5, 11)
  }
 }

 let [y, z] = [22, 2.4]
 for (const [i, [w, length, sag]] of [[6, 4, 3], [5, 4, 8], [4, 4, 14]].entries()) {
  bone('abdomen_' + i, 0, y, z, i ? 'abdomen_' + (i - 1) : 'heart')
  box('moth_band', 0, y - .2, z + length / 2, w, w, length, {pitch: sag, pivot: [0, y, z]})
  y -= .9 * length * sin(rad(sag))
  z += .9 * length * cos(rad(sag))
 }
 for (const s of sides) for (const i of limbs) {
  const at = [s * 1.9, 19.6, i * 2 - 3.6]
  bone('limb_' + side(s) + '_' + i, ...at)
  box('ivory', at[0], 18.4, at[2], 1, 3, 1, {pitch: 10 - i * 26, roll: -s * 26, pivot: at})
 }
 // Glowing dust waits inside the body until the wings shake it loose.
 for (const i of motes) {
  bone('mote_' + i, 0, 22, i % 2)
  box('pearl', 0, 22, i % 2, 1, 1, 1)
 }
}

// One wing beat. The upper wings lead and the lower pair stays a little beneath them; the
// blades twist into the stroke and the tips and trains drag behind.
function beat(p, {angle, speed, drag = 1, spread = 0, only = sides}) {
 for (const s of only) {
  const n = side(s)
  p.turn('wing_fore_' + n, 9 * speed, s * spread, s * angle)
  p.turn('tip_' + n, 5 * speed, 0, -s * 20 * speed * drag)
  p.turn('wing_hind_' + n, 5 * speed, 0, s * (angle * .92 - 6 - 6 * speed))
  p.turn('train_' + n, -16 * speed * drag, s * 4 * speed)
 }
}
function trail(p, u, cycles, pitch, delay = .2) {
 for (const i of limbs) p.turn('abdomen_' + i, pitch * (1 + i * .4) * wave(u, delay + i * .1, cycles))
}
export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
  {key: 'dust', length: 2.4, gesture: true}, hit(), death(2)
 ],
 idle(p, u) {
  // Three slow beats, the middle one widest, so it seems to rest on the air in between.
  const depth = .4 + .6 * breath(u), speed = wave(u, -.25, 3) * depth
  beat(p, {angle: 28 * depth * wave(u, 0, 3) - 2 * depth, speed})
  p.move('heart', .8 * wave(u, .25), 1.1 * wave(u, -.18, 3) * depth + .9 * wave(u, .1))
  p.turn('heart', 2.5 * wave(u, -.1, 3) * depth, 5 * wave(u, .3), 2.5 * wave(u, .05))
  p.turn('head', -2 * wave(u, 0, 3) * depth, 9 * (hold(u, .1, .16, .34, .42) - hold(u, .58, .64, .8, .88)))
  trail(p, u, 3, 3 * depth)
  for (const s of sides) {
   const flick = 10 * accent(u, s > 0 ? .2 : .66, .03, .12)
   p.turn('antenna_' + side(s), 5 * wave(u, .3, 3) * depth - flick, 0, -s * 3 * wave(u, .2))
   p.turn('comb_' + side(s), 7 * wave(u, .42, 3) * depth - flick)
   for (const i of limbs) p.turn('limb_' + side(s) + '_' + i, 6 * wave(u, .15 + i * .12 + (s > 0 ? 0 : .3)))
  }
 },
 fly(p, u) {
  const speed = wave(u, -.25, 2)
  beat(p, {angle: 42 * wave(u, 0, 2), speed: 1.3 * speed})
  p.move('heart', .7 * wave(u, .2), 1.5 * wave(u, -.2, 2))
  p.turn('heart', -11 + 4 * wave(u, -.1, 2), 3 * wave(u, .1), 7 * wave(u, .15))
  p.turn('head', 7 - 3 * wave(u, 0, 2), -2 * wave(u, .1), -4 * wave(u, .15))
  trail(p, u, 2, 5)
  for (const s of sides) {
   p.turn('antenna_' + side(s), 5 * wave(u, .1, 2) - 4)
   p.turn('comb_' + side(s), 10 + 8 * wave(u, .22, 2))
   for (const i of limbs) p.turn('limb_' + side(s) + '_' + i, -34 + 5 * wave(u, .1 * i, 2))
  }
 },
 dust(p, u) {
  // Gather, throw the wings forward and up, hold them wide while the dust drifts down, shake off the rest.
  const raise = stops(u, [[0, 0], [.15, -24], [.34, 56], [.4, 47], [.64, 43], [.72, 14], [.78, 30], [.85, -8], [.91, 10], [1, 0]])
  const before = stops(u - .02, [[0, 0], [.15, -24], [.34, 56], [.4, 47], [.64, 43], [.72, 14], [.78, 30], [.85, -8], [.91, 10], [1, 0]])
  const open = hold(u, .16, .36, .62, .74), gather = hold(u, 0, .14, .16, .28)
  beat(p, {angle: raise + 2 * open * wave(u, 0, 5), speed: (raise - before) / 11, spread: 16 * open - 6 * gather, drag: .8})
  p.move('heart', 0, -1.8 * gather + 2.6 * open + .5 * wobble(u, .7, 7, 9), -.8 * open)
  p.turn('heart', -10 * gather + 15 * open - 3 * wobble(u, .7, 7, 9), 0, 3 * wobble(u, .66, 6, 8))
  p.turn('head', 8 * gather - 6 * open, 12 * (hold(u, .4, .46, .5, .55) - hold(u, .55, .6, .64, .7)))
  for (const i of limbs) p.turn('abdomen_' + i, -7 * open + 5 * gather + 3 * wobble(u, .36 + i * .03, 4, 5))
  for (const s of sides) {
   p.turn('antenna_' + side(s), 14 * gather - 10 * open + 5 * wobble(u, .7, 6, 7), 0, s * 8 * open)
   p.turn('comb_' + side(s), 14 * gather - 14 * open + 8 * wobble(u, .4, 4, 6))
   for (const i of limbs) p.turn('limb_' + side(s) + '_' + i, 12 * gather - 16 * open)
  }
  for (const i of motes) {
   // Each mote leaves the underside of a wing, drifts out a little and falls slower and slower.
   const s = i % 2 ? 1 : -1, at = .3 + i * .035, t = Math.max(0, Math.min(1, (u - at) / .42))
   const out = 5 + (i * 5 % 7) * 1.6, size = 1.5 * hold(t, 0, .18, .55, 1), hidden = 1 - ramp(u, .01, .06) + ramp(u, .94, .99)
   const away = ramp(u, .07, .1) * (1 - ramp(u, .9, .93))
   p.grow('mote_' + i, hidden + size)
   p.move('mote_' + i, away * s * (out + 3 * t + wave(t, i * .2)), away * (6 + out * .45 - 15 * (1 - (1 - t) ** 1.7)), away * ((i * 3 % 5) * 2 - 5 - 2 * t + wave(t, i * .3)))
  }
 },
 hit(p, u) {
  const k = accent(u, .25, .25, .75), late = accent(u, .4, .3, .6)
  beat(p, {angle: 23 * k, speed: 1.2 * (k - late), spread: -11 * k})
  p.move('heart', 0, 1.2 * k, 2.6 * k)
  p.turn('heart', 16 * k, 0, -8 * k)
  p.turn('head', -10 * late, 8 * k)
  for (const i of limbs) p.turn('abdomen_' + i, -9 * k + 6 * late)
  for (const s of sides) {
   p.turn('antenna_' + side(s), 20 * k)
   p.turn('comb_' + side(s), 18 * late)
  }
 },
 death(p, u) {
  // It sails down like a falling leaf: a long swing to one side, a shorter one back, each with a short
  // pause at its end. It lands on its feet and the wings sink to the floor one after another.
  const fall = stops(u, [[0, 0], [.08, 0], [.25, .34], [.43, .78], [.56, 1], [1, 1]])
  const sway = stops(u, [[0, 0], [.08, 0], [.25, 6], [.43, -4], [.56, 0], [1, 0]])
  const bank = stops(u, [[0, 0], [.08, 5], [.17, 13], [.27, -13], [.36, -12], [.45, 9], [.56, 0], [1, 0]])
  const gasp = hold(u, 0, .06, .08, .18), glide = ramp(u, .06, .2) * (1 - ramp(u, .5, .62)), down = ramp(u, .44, .6)
  const sit = wobble(u, .55, 4, 11), droop = ramp(u, .68, .88)
  for (const s of sides) {
   const late = s > 0 ? 0 : .1, flat = ramp(u, .57 + late, .73 + late), bounce = wobble(u, .72 + late, 5, 14)
   const flutter = 7 * wave(u, s > 0 ? 0 : .1, 6) * glide
   p.turn('wing_fore_' + side(s), 0, 0, s * (26 * gasp + 12 * glide + flutter + s * .4 * bank + 10 * down * (1 - flat) - 39 * flat + 3 * bounce))
   p.turn('tip_' + side(s), 0, 0, s * (10 * glide - .8 * flutter + 5 * flat - 5 * bounce))
   p.turn('wing_hind_' + side(s), 0, 0, s * (18 * gasp + 6 * glide + .8 * flutter + s * .3 * bank + 4 * down * (1 - flat) - 24 * flat + 2 * bounce))
   p.turn('train_' + side(s), 10 * glide - 3 * flat)
   p.turn('antenna_' + side(s), 10 * glide - 6 * sit - 34 * droop, 0, -s * 26 * droop)
   p.turn('comb_' + side(s), 14 * glide - 8 * sit - 16 * droop, 0, -s * 14 * droop)
   for (const i of limbs) p.turn('limb_' + side(s) + '_' + i, (i * 14 - 14) * glide, 0, -s * (18 * down + 22 * ramp(u, .58, .72)))
  }
  p.turn('heart', 8 * gasp - 9 * glide + 3 * sit, stops(u, [[0, 0], [.08, 0], [.27, 34], [.45, -20], [.6, 8], [1, 8]]), bank)
  p.move('heart', sway, 1.4 * gasp + .8 * Math.max(0, sit), -.4 * Math.abs(sway))
  p.turn('head', 6 * glide - 5 * sit - 7 * droop, 0, -.4 * bank + 5 * droop)
  for (const i of limbs) p.turn('abdomen_' + i, 5 * glide - 3 * down + 3 * sit)
  p.land(fall, /heart|head|abdomen|limb/)
 }
}
