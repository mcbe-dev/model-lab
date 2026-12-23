import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {wave, hold, ramp, stops, accent, wobble, drop, strideLength, hit, death} from '../curves.mjs'
import {plant, pace, hang, blink} from '../limbs.mjs'

const {sin, asin, atan2, hypot, round, min, max, PI} = Math
export const id = 'topknot_shih_tzu'

const hem = ['.s..', 'svs.', '.s..']
export const paints = ({drawing, styles, ramps, flow, hash}) => ({
 // Combed strands: every column keeps its tone from root to tip, and `dip` texels at the uneven
 // end are brushed with glaze.
 tzu_lock(f, tone = 'marble', dip = 0, tip = 'cobalt') {
  const {side, x, y, W, H} = f, c = side % 2 ? x : flow(f)[side > 3 ? 1 : 0]
  const strand = [1, 0, -1, 0][(c + 2 * (side % 2)) % 4] + (hash(c, W, H) > .7 ? 1 : 0)
  const tint = (name, step) => {
   const [base, top] = {marble: [5, 7], petal: [3, 5]}[name] ?? [2, 5]
   return ramps[name][max(1, min(top, base + step))]
  }
  if (side > 3) return side === 5 && dip > 1 ? tint(tip, strand - 1) : tint(tone, strand + (side === 4 ? 1 : -1))
  if (H - 1 - y - [0, 1, -.6, .5][c % 4] * min(1, dip / 2) < dip) return tint(tip, strand + (y === H - 1 ? 1 : 0))
  return tint(tone, strand + (y === 0 ? 1 : 0))
 },
 // Combed hair that ends in a woven border: a white fringe, gold thread and cobalt brocade.
 // The blue saddle patch hangs over the middle panel and thins out on its neighbours.
 tzu_robe(f, panel) {
  const {x, y, W, H, side} = f, up = H - 1 - y, along = flow(f)[0]
  const patch = {fore: along - W + 3, mid: 5, hind: 2 - along}[side % 2 ? 'none' : panel] ?? 0
  const tone = patch > 0 && y < patch + 2.4 * hash(x >> 1, side, 3) - .6 ? 'petal' : 'marble'
  if (side > 3 || up > 4) return styles.locks({...f, H: side > 3 ? H : H + 4}, tone, tone, 0)
  if (up === 0) return ramps.marble[x % 2 ? 3 : 7]
  if (up === 1) return ramps.gold[(x + side) % 3 ? 3 : 4]
  const c = hem[up - 2][(x + side) % 4]
  return c === '.' ? ramps.cobalt[up === 4 ? 2 : 1] : ramps.petal[c === 'v' ? 4 : 3]
 },
 // Blue patches over the eyes, a white blaze between them and hair that fans out from the nose.
 tzu_back: f => styles.locks(f, f.side === 4 && Math.abs(flow(f)[0] - 7.2 + hash(f.x, 5) * 2) < 3.6 ? 'petal' : 'marble', 'petal', 12),
 tzu_face: drawing({base: 'coat', faces: {front: `
  rrs677776srr
  srrs6776srrs
  ssrr7777rrss
  rss777777ssr
  rs77766777sr
  rs77766777sr
  .rs765567sr.
  .6qr5555rq6.
  ..65544556..`, top: `
  ....6776....
  ....6776....
  ...667766...
  ..s667766s..
  .rs667766sr.
  rss667766ssr
  rss667766ssr`, sides: `
  srs5...
  rsr5...
  srs5...
  rsr5...
  srr5...
  rrs5...
  .r55...
  ..5....
  .......`}}),
 tzu_eye: drawing({base: 'coat:petal', faces: {front: `
  kkkk
  kLka
  kkab
  6bHc`}}),
 tzu_lip: drawing({base: 'coat', faces: {front: `
  776677
  77cc77
  676676`, top: `
  776677
  777777`}}),
 // The underbite: a dark mouth and one small tooth.
 tzu_bow: drawing({base: 'coat:cobalt', faces: {front: `
  edde
  daad
  cddc`}}),
 tzu_jaw: drawing({base: 'coat', faces: {front: `
  kk7k
  6mm6`}})
})

export function model(creature) {
 const {bone, box, use} = creature(id, {
  story: 'A lion dog of the inner court whose coat sweeps the terrace like a robe. A maid ties its topknot with a cobalt cord each morning and hangs a moon bead from the bow.',
  role: 'Companion', health: 12, collision: {width: .7, height: 1.2}, yaw: .72, pitch: .22
 })
 // One lock of hair from its root over any bends to its tip, thinner with every piece.
 const lock = (dip, tip, sizes, ...points) => {
  for (const [i, [w, d]] of sizes.entries()) {
   const last = i === sizes.length - 1, [x, y, z] = points[i], [X, Y, Z] = points[i + 1], v = [X - x, Y - y, Z - z], length = hypot(...v)
   const h = round(length + (i ? 1.4 : 0)), k = h / length / 2
   box(last ? 'tzu_lock:marble:' + dip + ':' + tip : 'tzu_lock', X - v[0] * k, Y - v[1] * k, Z - v[2] * k, w, h, d, {pitch: -asin(v[2] / length) * 180 / PI, roll: atan2(v[0], -v[1]) * 180 / PI})
  }
 }
 const mirror = (s, points) => points.map(([x, y, z]) => [s * x, y, z])
 // A slim dog inside a big robe. The hair is parted along the spine by one glazed line.
 bone('heart', 0, 8, 2, null)
 box('coat', 0, 8.6, -2, 9, 8, 7)
 box('coat', 0, 8.4, 4.2, 8, 7, 6)
 box('coat', 0, 8.8, 8.8, 9, 7, 5)
 box('coat:cobalt', 0, 12.4, 3.4, 1, 2, 14)
 for (const s of sides) box('tzu_back', s * 2.9, 12.3, 3.5, 5, 2, 15, {roll: s * 12})

 // The robe hangs in panels from the back, each a little out of step with the one ahead.
 for (const s of sides) for (const [name, z, d, y] of [['fore', -2.1, 6, 6.5], ['mid', 3.7, 5, 6.2], ['hind', 9.1, 5, 6.5]]) {
  bone('coat_' + name + '_' + side(s), s * 4.9, 11.6, z)
  box('tzu_robe:' + name, s * 5.9, y, z, 2, 11, d, {roll: s * 5})
 }
 bone('coat_front', 0, 11.4, -5.4)
 box('tzu_robe', 0, 6.3, -6.2, 10, 10, 2, {pitch: 3})
 bone('coat_rear', 0, 12, 11.3)
 box('tzu_robe', 0, 6.6, 12.3, 10, 11, 2, {pitch: -4})

 bone('head', 0, 13, -5.6)
 box('tzu_face', 0, 15.6, -8.6, 12, 9, 7)
 box('tzu_lock', 0, 19.7, -8.6, 9, 2, 6)
 box('tzu_lip', 0, 13.1, -12.8, 6, 3, 2)
 box('nose', 0, 14.9, -13.3, 2, 2, 2)
 bone('jaw', 0, 11.6, -11.8, 'head')
 box('tzu_jaw', 0, 10.9, -12.45, 4, 2, 2)
 box('tzu_lock:marble:1:petal', 0, 8.6, -12.1, 5, 4, 2)
 for (const s of sides) {
  // The moustache sweeps out from the lip in two locks.
  bone('whisker_' + side(s), s * 2.4, 13.4, -13, 'head')
  box('tzu_lock', s * 4.1, 11.9, -12.5, 3, 5, 2, {roll: s * 26})
  box('tzu_lock:marble:2', s * 5.4, 10.4, -12, 2, 5, 2, {roll: s * 14})
  bone('eye_' + side(s), s * 3.2, 15, -11.9, 'head')
  box('tzu_eye', s * 3.7, 15.5, -11.95, 4, 4, 1)
  // Ears hidden in long hair: a pale curtain at the temple over a darker fall behind it.
  bone('ear_' + side(s), s * 5, 19.2, -8.4, 'head')
  box('coat:petal', s * 5.6, 18.6, -7.9, 3, 3, 5, {roll: s * 34})
  box('locks:petal:cobalt:26', s * 7, 13.8, -7.7, 2, 10, 6, {roll: s * 7})
  box('locks:petal:cobalt:34', s * 8, 12.9, -7.5, 1, 8, 4, {roll: s * 11})
  box('tzu_lock:marble:2:petal', s * 6.9, 15.7, -11.8, 2, 7, 2, {roll: s * 9})
 }

 // The topknot: gathered hair, a cobalt cord with a bow, and strands that spring up and bend over.
 bone('topknot', 0, 20.4, -8.6, 'head')
 box('tzu_lock', 0, 21.4, -8.6, 4, 2, 4)
 box('glaze', 0, 22.9, -8.7, 5, 2, 5)
 for (const s of sides) {
  box('tzu_bow', s * 2.9, 23.3, -11.9, 4, 3, 1, {roll: -s * 16})
  box('glaze', s * 1.6, 21.7, -11.6, 1, 3, 1, {roll: s * 24})
 }
 box('brass', 0, 22.8, -12.2, 2, 2, 1)
 bone('bead', 0, 21.9, -11.8, 'topknot')
 box('pearl', 0, 20.7, -12.4, 2, 2, 2)
 bone('fountain', 0, 23.6, -8.7, 'topknot')
 lock(2, 'petal', [[3, 3]], [0, 23.4, -8.7], [0, 30, -8.3])
 lock(2, 'cobalt', [[4, 2], [2, 1]], [0, 24, -7.6], [0, 28, -5.2], [0, 25, -3.6])
 for (const s of sides) {
  lock(1, 'petal', [[2, 2]], ...mirror(s, [[1, 24, -9.8], [2.4, 28.8, -11]]))
  lock(2, 'petal', [[2, 3], [1, 2]], ...mirror(s, [[1.2, 24, -8.2], [4.2, 27.4, -7.6], [5.9, 23.6, -7.2]]))
 }

 // The tail is a fountain too: a tall stem, tied like the topknot, that bends forward at the top
 // and lets long strands fall all around, with air between them and the stem.
 bone('tail_0', 0, 12.4, 10.6)
 lock(0, 'petal', [[3, 3]], [0, 12, 10.6], [0, 20, 12.4])
 box('glaze', 0, 16.6, 11.6, 4, 2, 4, {pitch: -12})
 bone('tail_1', 0, 19.4, 12.2, 'tail_0')
 lock(0, 'petal', [[4, 4]], [0, 19, 12.8], [0, 24.6, 9.6])
 lock(3, 'cobalt', [[4, 3], [3, 2]], [0, 22.6, 11.8], [0, 20.6, 15.8], [0, 13.2, 17.8])
 for (const s of sides) {
  lock(3, 'petal', [[3, 4], [2, 3]], ...mirror(s, [[1, 22.8, 11.4], [3.6, 20.4, 14], [5, 15, 15.6]]))
  lock(3, 'cobalt', [[3, 4], [2, 3]], ...mirror(s, [[1.2, 24, 9.4], [4.6, 20.8, 9.6], [6, 14, 9.8]]))
 }
 bone('tail_2', 0, 22.8, 8.6, 'tail_1')
 lock(0, 'petal', [[4, 4]], [0, 24, 10], [0, 22.8, 4.8])
 for (const s of sides) lock(2, 'petal', [[3, 4], [2, 3]], ...mirror(s, [[1.2, 23.4, 6], [4, 20.6, 4.8], [5.2, 16, 4]]))
 lock(3, 'cobalt', [[4, 3], [3, 2]], [0, 22.8, 5.4], [0, 20.4, 1.8], [0, 15.2, .6])

 for (const s of sides) for (const [name, z, back] of [['front', -3, -.7], ['rear', 8.2, .8]]) {
  const n = name + '_' + side(s), x = s * 2.25
  bone('leg_' + n, x, 6, z)
  box('coat', x, 5.4, z - back * .15, 3, 4, 3)
  bone('shin_' + n, x + s * .2, 3.8, z + back, 'leg_' + n)
  box('coat', x + s * .2, 2.8, z + back * .9, 2, 3, 2)
  bone('paw_' + n, x + s * .2, 1.6, z, 'shin_' + n)
  box('paw', x, 1, z - 1.3, 4, 2, 5)
 }
 use('heart')
}

const legs = [['rear', -1, 0], ['front', -1, .5], ['rear', 1, .5], ['front', 1, 0]].map(([end, s, delay]) => ({
 bones: ['leg_', 'shin_', 'paw_'].map(n => n + end + '_' + side(s)), delay, knee: end === 'front' ? 1 : -1, end, s
}))
const eyes = ['eye_right', 'eye_left'], panels = ['fore', 'mid', 'hind'], reach = 2.6, duty = .56

export const motion = {
 fine: true,
 clips: [
  {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true, stride: strideLength(reach, duty)},
  {key: 'shake', length: 2, gesture: true}, hit(), death(2)
 ],
 stand(p, move = () => ({})) {
  for (const leg of legs) plant(p, leg.bones, {knee: leg.knee, ...move(leg)})
 },
 // Swing the robe panels outwards. `out(s, i)` gives the angle of panel i, counted from the front.
 robe(p, out, front = 0, rear = front) {
  for (const s of sides) for (const [i, name] of panels.entries()) p.turn('coat_' + name + '_' + side(s), 0, 0, s * out(s, i))
  p.turn('coat_front', front)
  p.turn('coat_rear', -rear)
 },
 idle(p, u) {
  const look = hold(u, .28, .35, .52, .6), wag = hold(u, .7, .75, .86, .92)
  p.move('heart', .2 * wave(u, .2), .12 * wave(u, 0, 2))
  p.turn('heart', 0, 0, .7 * wave(u, .2))
  p.turn('head', 1 * wave(u, .1, 2) + 4 * look, 17 * look, 5 * look)
  p.turn('jaw', 2 * wave(u, .2, 2))
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * (1.5 + 1.5 * wave(u, .15)) + 4 * hold(u, .3, .4, .55, .64))
   p.turn('whisker_' + side(s), 0, 0, s * 1.5 * wave(u, .2, 2))
  }
  p.turn('topknot', 1.5 * wave(u, .25), 0, 2.5 * wave(u, .3) - 6 * hold(u, .29, .37, .54, .63))
  p.turn('fountain', 2 * wave(u, .35), 0, 3 * wave(u, .38) - 7 * hold(u, .31, .4, .56, .66))
  motion.robe(p, (s, i) => 1.4 + 1.4 * wave(u, .1 + i * .1 + (s > 0 ? 0 : .3)), 1.2 + 1.2 * wave(u, .3), 1.2 + 1.2 * wave(u, .5))
  p.turn('tail_0', 0, 4 * wave(u) + 12 * wag * wave(u, 0, 8))
  p.turn('tail_1', 0, 4 * wave(u, .1) + 10 * wag * wave(u, .08, 8), 4 * wave(u, .1))
  p.turn('tail_2', 0, 5 * wave(u, .18) + 8 * wag * wave(u, .16, 8), 4 * wave(u, .2))
  blink(p, eyes, u, [.24, .64], .028)
  hang(p, 'bead', 4 * wave(u, .1), 7 * wave(u, .15))
  motion.stand(p)
 },
 walk(p, u) {
  // Tiny quick steps out of sight, so the robe glides and ripples from front to back.
  p.move('heart', 0, .25 * wave(u, .1, 2) - .1)
  p.turn('heart', .6 * wave(u, .1, 2), 1.6 * wave(u, 0, 2), 1.6 * wave(u, .1, 2))
  p.turn('head', 1.2 * wave(u, .2, 2) + 2, -1.6 * wave(u, 0, 2), -1.5 * wave(u, .1, 2))
  p.turn('jaw', 2 * wave(u, .3, 2))
  for (const s of sides) {
   p.turn('ear_' + side(s), -4 + 3 * wave(u, .35, 2), 0, s * (5 + 4 * wave(u, .3, 2)))
   p.turn('whisker_' + side(s), -3, 0, s * (2 + 3 * wave(u, .3, 2)))
  }
  p.turn('topknot', -3 + 4 * wave(u, .3, 2), 0, 3 * wave(u, .1))
  p.turn('fountain', -5 + 7 * wave(u, .45, 2), 0, 5 * wave(u, .2))
  motion.robe(p, (s, i) => 6 + 5 * wave(u, i * .22 + (s > 0 ? 0 : .5), 2), 5 + 3 * wave(u, .1, 2), 9 + 5 * wave(u, .6, 2))
  p.turn('tail_0', 0, 8 * wave(u, 0, 1))
  p.turn('tail_1', -2, 7 * wave(u, .1), 5 * wave(u, .12))
  p.turn('tail_2', -3 + 3 * wave(u, .3, 2), 7 * wave(u, .2), 6 * wave(u, .22))
  hang(p, 'bead', -10 + 8 * wave(u, .4, 2), 9 * wave(u, .15))
  pace(p, u, legs, {duty, reach, raise: 1, roll: 7})
 },
 shake(p, u) {
  // A wet-dog shake: it starts at the nose, runs down the back and leaves by the tail.
  const from = .15, to = .72
  const twist = late => {
   const v = u - late * .16
   return v <= from || v >= to ? 0 : ramp(v, from, from + .08) * (1 - ramp(v, from + .2, to)) ** .8 * sin(2 * PI * 3 * (v - from) / (to - from))
  }
  const dip = hold(u, .01, .12, .16, .24), flare = late => hold(u, .16 + late * .1, .26 + late * .1, .4 + late * .1, .76 + late * .06)
  const proud = hold(u, .72, .8, .9, .98), settle = wobble(u, .74, 7, 13)
  p.move('heart', 0, -.7 * dip + .2 * proud - .25 * settle)
  p.turn('heart', -3 * dip + 1.5 * proud, 0, 9 * twist(.5))
  p.turn('head', -13 * dip + 11 * proud, 7 * twist(.1), 24 * twist(0))
  p.move('head', 0, 1.1 * twist(0) ** 2) // Clear of the robe while it rolls.
  p.turn('jaw', -5 * flare(0))
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * 34 * flare(0) + 16 * twist(.35) + s * 5 * settle)
   p.turn('whisker_' + side(s), 0, 0, s * 22 * flare(0) + 12 * twist(.3) + s * 4 * settle)
  }
  p.turn('topknot', -5 * dip + 4 * proud, 0, -20 * twist(.35))
  p.turn('fountain', -8 * dip + 5 * proud, 0, -32 * twist(.6) + 8 * settle)
  motion.robe(p, (s, i) => 26 * flare(.3 + i * .4) + s * 11 * twist(.7 + i * .3) + 5 * settle, 7 * flare(.4) + 3 * settle, 20 * flare(1.2) + 4 * settle)
  p.turn('tail_0', 0, 12 * twist(1.2), 8 * twist(1.1))
  p.turn('tail_1', 0, 13 * twist(1.4), 16 * twist(1.3))
  p.turn('tail_2', 3 * settle, 12 * twist(1.6), 12 * twist(1.5))
  blink(p, eyes, u, [.84], .05)
  hang(p, 'bead', 12 * dip - 8 * settle, 22 * twist(.6))
  motion.stand(p)
 },
 hit(p, u) {
  const k = stops(u, [[0, 0], [.25, 1], [.55, .35], [1, 0]]), late = stops(u, [[0, 0], [.4, 1], [.7, .3], [1, 0]])
  p.move('heart', 0, 0, 1.1 * k)
  p.turn('heart', 3 * k, 0, 2.5 * k)
  p.turn('head', 11 * k, -7 * k, -6 * k)
  for (const s of sides) {
   p.turn('ear_' + side(s), 0, 0, s * 18 * late)
   p.turn('whisker_' + side(s), 0, 0, s * 12 * late)
  }
  p.turn('topknot', 12 * late)
  p.turn('fountain', 14 * late)
  motion.robe(p, () => 13 * late, 12 * late, 2 * late)
  p.turn('tail_0', 7 * late)
  p.turn('tail_1', 6 * late)
  hang(p, 'bead', -20 * late)
  motion.stand(p)
 },
 death(p, u) {
  // The dog sinks inside its robe, the robe opens on the floor, and the topknot goes last.
  const sway = hold(u, .02, .13, .2, .32), fall = drop(u, .16, .42), k = ramp(u, .14, .44), bounce = accent(u, .47, .05, .1)
  const nod = drop(u, .4, .6), rest = accent(u, .65, .05, .09), flop = drop(u, .55, .74), tip = accent(u, .8, .05, .08)
  p.move('heart', -.6 * sway, -3.6 * fall + .45 * bounce)
  p.turn('heart', 2 * sway, 0, 4 * sway)
  p.turn('head', 6 * sway + 4 * k * (1 - nod) - 12 * nod + 4 * rest, -7 * nod, -4 * sway - 6 * nod)
  p.move('head', 0, -1.2 * nod, -1.8 * nod)
  p.grow('coat_front', 1, 1 - .27 * k, 1) // The front of the robe pools under the chin.
  for (const s of sides) {
   p.turn('ear_' + side(s), 4 * nod, 0, s * (10 * k + 12 * nod + 7 * bounce) + 6 * nod)
   p.turn('whisker_' + side(s), 0, 0, s * (6 * k + 12 * nod))
  }
  p.turn('jaw', 6 * nod)
  p.turn('topknot', -4 * nod, 0, -5 * sway + 16 * flop - 3 * tip)
  p.turn('fountain', -6 * nod, 0, 34 * flop - 7 * tip)
  motion.robe(p, (s, i) => 42 * ramp(u, .16 + i * .02, .42 + i * .03) + 6 * bounce, 12 * ramp(u, .17, .44) + 3 * bounce, 42 * ramp(u, .2, .48) + 5 * bounce)
  const dry = ramp(u, .4, .7) - .12 * tip // The fountain runs dry and tips over backwards.
  p.grow('tail_0', 1 + .06 * dry, 1 - .27 * dry, 1 + .06 * dry)
  p.turn('tail_0', 6 * k + 16 * dry, 0, 8 * dry)
  p.turn('tail_1', 3 * k - 8 * dry, 0, 6 * ramp(u, .46, .74))
  p.turn('tail_2', -4 * k - 14 * ramp(u, .5, .76))
  hang(p, 'bead', 10 * nod, 12 * wobble(u, .6, 5, 9))
  motion.stand(p, ({end, s}) => ({x: s * 1.6 * k, z: (end === 'front' ? -2.6 : 3.4) * k, turn: -s * 10 * k}))
 }
}
