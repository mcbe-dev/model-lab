import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, arc, hit, death, four, diagonal} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob, leap} from '../gait.mjs'
import {ramps, grain, pelt, jag, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

// Two ramps of its own: the grey-pink skin of the nose and the ears, and the horn.
const velvet = '6b5158 8a6c72 a88a8d c4a7a6 dcc4c0'.split(' '), horn = '2c2226 44363a 604d4e 7f6a66 a08a7e'.split(' ')
const skin = (base, {x, y, side}) => {
 const n = hash(x, y, side * 5)
 return velvet[Math.max(0, Math.min(4, base + (n > .8 ? 1 : n < .2 ? -1 : 0)))]
}
// The column of a face counted from the left end of a part that lies across the body.
const along = ({side, x, W}) => side === 1 || side > 3 ? W - 1 - x : x
// The column of a side face counted from its front edge.
const ahead = ({side, x, W}) => side === 0 ? W - 1 - x : x

export default {
 id: 'herb_goat',
 story: 'A goat who brings fresh herbs down from the terraces in two baskets. It carries one bunch of scallions in its mouth and does not share it.',
 role: 'Creature', health: 20, collision: {width: 1, height: 1.8}, yaw: .66, pitch: .22,
 cutouts: ['skirt', 'blade', 'dill', 'root'],
 build({bone, box, drum}) {
  bone('heart', 0, 12, 1, null)
  box('fleece', 0, 14.6, -3.4, 8, 9, 7)
  box('fleece', 0, 14.5, 3, 7, 8, 8)
  box('fleece', 0, 14.1, 7.7, 8, 8, 6)
  box('lock', 0, 12.8, -7.2, 6, 8, 2)
  box('lock', 0, 9.4, -6.8, 4, 4, 2)
  box('skirt', 0, 7, -7.4, 5, 5, 0)
  for (const s of sides) box('skirt', s * 3.2, 9.3, 1.4, 0, 5, 7)
  // Pack saddle: a jade cloth with a red girth, two wooden crosses on two bars, and a bamboo pole in their forks.
  box('cloth', 0, 16.2, 1.4, 9, 7, 7)
  box('girth', 0, 11, 1.4, 8, 3, 2)
  for (const s of sides) box('timber', s * 2.7, 19.9, 1.4, 2, 1, 9)
  for (const z of [-.9, 3.7]) for (const s of sides) box('timber', 0, 22, z + s * .3, 2, 7, 1, {roll: s * 40})
  box('pole', 0, 23.9, 1.4, 2, 2, 10)

  // One woven basket hangs from the pole on each side: long leaves, a mushroom and chilies on the left, dill and chilies on the right.
  for (const s of sides) {
   const right = side(s)
   bone('basket_' + right, s * 1.4, 24, 1.4)
   box('strap', s * 3, 22.6, 1.4, 5, 1, 2, {roll: -s * 42})
   drum('weave', s * 7.2, 17.7, 1.3, 6, 6)
   drum('hoop', s * 7.2, 20.9, 1.3, 7, 1)
   bone('herbs_' + right, s * 7.2, 21, 1.3, 'basket_' + right)
   box('greens', s * 7.2, 21.6, 1.3, 5, 1, 5)
   for (const [x, z, roll] of [[9.9, .1, 62], [10.1, 1.9, 74]]) box('chili', s * x, 21.6, z, 1, 4, 1, {roll: -s * roll})
  }
  bone('blades', 6.8, 21.5, 2.6, 'herbs_left')
  for (const [x, z, yaw, pitch] of [[5.8, 2.6, 20, 12], [7.8, 3, -50, 18], [6.6, 1.4, 75, -6]]) box('blade', x, 25.3, z, 3, 8, 0, {yaw, pitch, pivot: [x, 21.5, z]})
  bone('mushroom', 7.6, 21.5, -.7, 'herbs_left')
  box('stem', 7.6, 22.7, -.7, 2, 2, 2)
  box('cap', 7.6, 24.3, -.7, 4, 2, 4)
  for (const [i, x, z, h] of [[0, -7.6, -.2, 7], [1, -6.4, 2.8, 6]]) {
   bone('dill_' + i, x, 21.5, z, 'herbs_right')
   for (const yaw of [30, 120]) box('dill', x, 21.5 + h / 2, z, 5, h, 0, {yaw})
   box('umbel', x, 21.6 + h, z, 3, 1, 3, {yaw: 30})
  }

  bone('neck', 0, 16.5, -4.5)
  box('fleece', 0, 20.6, -7.2, 5, 10, 6, {pitch: -30})
  box('lock', 0, 18.4, -9.8, 4, 7, 2, {pitch: -24})
  // The head hangs a little: every box of it shares one slope, so forehead and nose stay one straight line.
  const drop = 20 * Math.PI / 180
  const sloped = (paint, x, y, z, w, h, d) => {
   const up = y - 25, back = z + 10
   box(paint, x, 25 + up * Math.cos(drop) + back * Math.sin(drop), -10 + back * Math.cos(drop) - up * Math.sin(drop), w, h, d, {pitch: -20})
  }
  bone('head', 0, 25, -9.5, 'neck')
  sloped('face', 0, 26, -11, 6, 5, 5)
  sloped('cheek', 0, 23.2, -10.1, 7, 3, 4)
  sloped('muzzle', 0, 26.1, -15.1, 4, 4, 4)
  sloped('nose', 0, 26.2, -17.2, 3, 3, 1)
  sloped('lock', 0, 28.8, -11.7, 3, 1, 5)
  for (const s of sides) {
   sloped('eye', s * 2.75, 26.1, -12.3, 1, 3, 3)
   // Each horn is one arc: every segment leans 30 degrees further back than the one below it and is slimmer.
   let y = 28, z = -9.6
   for (const [i, [x, w, h, d]] of [[1.7, 2, 3, 3], [2.45, 2, 3, 2], [2.95, 1, 3, 2], [3.65, 1, 3, 1]].entries()) {
    const lean = 8 + 30 * i, up = Math.cos(lean * Math.PI / 180), back = Math.sin(lean * Math.PI / 180)
    box('horn', s * x, y + 1.3 * up, z + 1.3 * back, w, h, d, {pitch: lean, roll: -s * 10})
    y += 2.5 * up
    z += 2.5 * back
   }
  }
  for (const s of sides) {
   bone('lid_' + side(s), s * 2.8, 26.4, -12.2, 'head')
   sloped('lid', s * 1.2, 26.35, -12.05, 1, 3, 4)
  }
  for (const s of sides) {
   bone('ear_' + side(s), s * 2.7, 26.2, -8.8, 'head')
   box('ear', s * 4.7, 26, -8.8, 4, 2, 1, {roll: s * 14})
   box('ear', s * 7, 25.2, -8.5, 2, 1, 1, {roll: s * 22})
  }
  bone('jaw', 0, 22.8, -11, 'head')
  sloped('chin', 0, 22.9, -14, 3, 1, 5)
  bone('beard', 0, 21.4, -13.4, 'jaw')
  box('lock', 0, 19.7, -13.4, 2, 4, 2)
  bone('beard_tip', 0, 18.2, -13.2, 'beard')
  box('lock', 0, 17, -13.2, 1, 3, 1)
  // Scallions across the mouth: bulbs fan out on the right side, leaves flop on the left.
  bone('bunch', 0, 21.9, -15.6, 'jaw')
  box('twine', -2.7, 21.9, -15.5, 1, 3, 3)
  box('twine', 2.9, 21.9, -15.5, 1, 3, 3)
  const stalks = [[22.6, -16.1, -9, 14, 5], [22.25, -14.9, 10, 26, 6], [21.4, -15.6, 1, 44, 4]]
  for (const [y, z, yaw] of stalks) for (const [paint, at, w, h, d] of [['scallion', 0, 9, 1, 1], ['bulb', -5, 2, 2, 2], ['root', -6.9, 2, 2, 0]]) {
   const turn = yaw * Math.PI / 180
   box(paint, at * Math.cos(turn), y, z - at * Math.sin(turn), w, h, d, {yaw})
  }
  for (const [i, [y, z, yaw, droop, h]] of stalks.entries()) {
   const green = i === 1 ? 'dark' : 'leaf', turn = 2 * yaw * Math.PI / 180, down = droop * Math.PI / 180, foot = z - 3.6 * Math.sin(turn / 2)
   const on = at => [3.6 + at * Math.cos(down) * Math.cos(turn), y - at * Math.sin(down), foot - at * Math.cos(down) * Math.sin(turn)]
   bone('leaf_' + i, 3.6, y, foot, 'bunch')
   box(green, ...on(1.8), 5, 1, 1, {yaw: 2 * yaw, roll: droop})
   const [x, low, aside] = on(3.6)
   bone('leaftip_' + i, x, low, aside, 'leaf_' + i)
   box(green, x + .2, low + .9 - h / 2, aside, 1, h, 1, {roll: 4 * i - 12})
  }

  for (const s of sides) {
   // The front knee folds forward and the hock folds backward, as on every hoofed animal.
   const right = side(s)
   bone('leg_front_' + right, s * 3.8, 14.5, -4.3)
   box('fleece', s * 4.1, 12.8, -4, 3, 7, 5)
   box('lock', s * 4.9, 9.2, -4, 2, 5, 4)
   box('skirt', s * 5.6, 5.8, -4, 0, 4, 4)
   box('fleece', s * 3.8, 8.2, -4.1, 3, 5, 3)
   bone('shin_front_' + right, s * 3.8, 7.2, -4.8, 'leg_front_' + right)
   box('shank', s * 3.8, 5, -4.2, 2, 7, 2)
   bone('paw_front_' + right, s * 3.8, 2, -4.3, 'shin_front_' + right)
   box('hoof', s * 3.8, 1, -4.4, 3, 2, 3)
   bone('leg_rear_' + right, s * 3.7, 14.5, 7)
   box('fleece', s * 3.9, 12.6, 7, 4, 7, 6)
   box('lock', s * 5.2, 9, 6.8, 2, 5, 5)
   box('skirt', s * 5.9, 5.5, 6.8, 0, 4, 5)
   box('fleece', s * 3.7, 8.6, 7.7, 3, 5, 3, {pitch: -22})
   bone('shin_rear_' + right, s * 3.7, 7, 9, 'leg_rear_' + right)
   box('shank', s * 3.7, 4.9, 8.6, 2, 7, 2)
   bone('paw_rear_' + right, s * 3.7, 2, 8.4, 'shin_rear_' + right)
   box('hoof', s * 3.7, 1, 8.4, 3, 2, 3)
  }
  bone('tail', 0, 17.4, 9.8)
  box('fleece', 0, 18.9, 10.9, 3, 4, 2, {pitch: 26})
  box('lock', 0, 21, 12.1, 2, 2, 1, {pitch: 38})
 },
 coats: {
  // White fleece whose ends turn cream.
  fleece(f) {
   const {x, y, H, side} = f
   if (side < 4 && H > 6 && y >= H - 1 - jag(x, 2, side)) return pelt('dough', 3, f, {edges: false})
   return pelt('linen', 4, f)
  },
  // Long cream hair: breast, beard, forelock and the locks over the knees.
  lock(f) {
   const {x, y, H, side} = f
   if (side < 4 && y >= H - 1 - jag(x, 1, side) && H > 1) return ramps.dough[1 + (x + side) % 2]
   return ramps.dough[side === 4 ? 3 + (x + jag(y, 1, 2)) % 2 : side === 5 ? 1 : hash(x, side, 3) > .5 ? 3 : 2]
  },
  // Every strand of the skirt is one or two texels wide and ends at its own height.
  skirt(f) {
   const end = f.H - 1 - Math.floor(3 * hash(ahead(f), f.W, 4))
   return f.y > end ? undefined : ramps.dough[f.y === end ? 1 : hash(ahead(f), f.W, 7) > .4 ? 3 : 2]
  },
  face: f => pelt('linen', 5, f, {strokes: .24}),
  lid: f => ramps.linen[f.y === f.H - 1 ? 2 : 4],
  cheek: f => pelt('linen', 4, f),
  muzzle(f) {
   if (f.side < 4 && f.side !== 1 && ahead(f) < 2 + jag(f.y, 1, 2)) return skin(3, f)
   return f.side === 1 ? skin(3, f) : pelt('linen', 5, f, {edges: false})
  },
  nose(f) {
   if (f.side === 1 && f.y === 1 && f.x !== 1 || f.side === 1 && f.y === 2 && f.x === 1) return velvet[0]
   return f.side === 4 ? velvet[3] : skin(f.y ? 2 : 3, f)
  },
  chin: f => skin(2, f),
  // Amber eye with a pupil that lies flat and runs around the corner.
  eye(f) {
   if (f.side > 3) return ramps.gold[1]
   if (f.y === 1) return f.side !== 1 && ahead(f) === 2 ? ramps.gold[2] : ramps.ink[0]
   return ramps.gold[f.y ? 2 : f.side !== 1 && ahead(f) === 0 ? 5 : 3]
  },
  ear(f) {
   if (f.side === 1) return f.y || f.W < 3 ? velvet[3] : ramps.linen[4]
   return pelt('linen', f.side === 3 ? 3 : 4, f)
  },
  horn: f => f.side < 4 ? horn[f.y % 2 ? 3 : 1] : horn[2 + (f.x + f.y) % 2],
  shank: f => f.side < 4 && f.y < 3 ? pelt('linen', 4, f, {edges: false}) : f.y > 4 ? skin(2, f) : pelt('linen', 3, f, {edges: false}),
  hoof(f) {
   if (f.side === 1 && f.x === 1 || f.side === 4 && f.x === 1 && f.y > 1) return ramps.ink[0]
   return f.side < 4 && f.y === 0 ? ramps.ink[5] : ramps.ink[f.side === 4 ? 4 : 2]
  },
  // Jade cloth with a gold hem and small coins.
  cloth(f) {
   const {x, y, H, W, side} = f
   if (side < 4 && y === H - 1) return ramps.gold[x % 2 ? 2 : 4]
   if (side < 4 && side % 2 === 0 && (x === 0 || x === W - 1)) return ramps.gold[3]
   return (x + 2 * y) % 5 === 0 && y % 2 ? ramps.jade[5] : grain('jade', side === 4 ? 4 : 3, f, .2)
  },
  girth: f => grain('scarlet', f.side === 5 ? 2 : 3, f, .25),
  timber: f => f.H > 5 && (f.y === 0 || f.y === f.H - 1) || f.side === 4 && f.W < 3 && f.H < 2 ? ramps.gold[3] : grain('wood', f.side === 4 ? 5 : 4, f, .3),
  // Bamboo pole with dark nodes and gold ends.
  pole(f) {
   const {x, y, side} = f, at = side > 3 ? y : x
   if (side === 1 || side === 3 || at === 0 || at === 9) return ramps.gold[side === 4 ? 4 : 3]
   return at === 3 || at === 6 ? ramps.wood[1] : grain('bamboo', side === 4 ? 5 : 4, f, .24)
  },
  strap: f => ramps.scarlet[f.side === 4 ? 4 : 3 - (f.x + f.y) % 2],
  // Over and under: light and dark strips take turns, and one red band runs around.
  weave(f) {
   const {x, y, H, side} = f
   if (side > 3) return grain('bamboo', 2, f, .3)
   if (y === H - 3) return ramps.scarlet[x % 2 ? 3 : 4]
   return ramps.bamboo[(x + y) % 2 ? 5 - (y === H - 1) : 3 - (y === H - 1)]
  },
  hoop: f => f.side < 4 && f.x === 1 ? ramps.wood[3] : ramps.bamboo[(f.side === 4 ? 5 : 4) + (f.x + f.y) % 2],
  greens: f => ramps.stalk[1 + Math.floor(hash(f.x, f.y, f.side) * 4)],
  blade(f) {
   const {x, y, H} = f
   if (x !== 1 && (y === 0 || y > H - 2)) return undefined
   return x === 1 ? ramps.turtle[5] : ramps.turtle[y < 3 ? 4 : 3]
  },
  dill(f) {
   const {x, y, H} = f, d = Math.abs(x - 2)
   if (d === 0) return ramps.jade[4]
   return (y + d) % 3 && y < H - 1 && d <= 1 + y / 2 ? ramps.jade[y < 3 ? 5 : 4] : undefined
  },
  umbel: f => ramps.orange[f.side === 4 ? 3 + (f.x + f.y) % 2 : 2],
  chili: f => f.side === 4 || f.y === 0 ? ramps.stalk[3] : ramps.scarlet[f.y === 1 ? 5 : f.y === f.H - 1 ? 3 : 4],
  stem: f => pelt('dough', 4, f),
  // A shiitake: brown cap with a pale star and a pale lower rim.
  cap(f) {
   if (f.side === 5) return ramps.dough[1 + (f.x + f.y) % 2]
   if (f.side === 4) return (f.x + f.y) % 3 === 0 ? ramps.dough[3] : ramps.bay[3]
   return f.y ? ramps.bay[f.x % 3 ? 2 : 1] : ramps.bay[f.x % 3 ? 3 : 4]
  },
  scallion(f) {
   const x = f.W - 1 - along(f)
   return x < 3 ? ramps.linen[5] : x < 5 ? ramps.turtle[5] : ramps.stalk[x > 6 ? 4 : 5]
  },
  bulb: f => f.side === 0 ? ramps.dough[(f.x + f.y) % 2 ? 2 : 4] : f.side < 4 && along(f) === 1 ? ramps.turtle[5] : ramps.linen[f.side === 5 ? 3 : f.y ? 4 : 5],
  root: f => (f.x + 2 * f.y) % 3 ? ramps.dough[along(f) ? 1 : 2] : undefined,
  twine: f => ramps.scarlet[(f.x + f.y) % 2 ? 4 : 3],
  leaf: f => ramps.stalk[f.side === 4 || f.side === 1 && f.x === 0 ? 5 : f.y % 3 ? 4 : 3],
  dark: f => ramps.stalk[f.side === 4 ? 4 : f.y % 3 ? 3 : 2]
 },
 motion: {
  clips: [
   {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: .65, loop: true, pace: true},
   {key: 'butt', length: 3.2, gesture: true}, hit(.5), death(2.6)
  ],
  dangles: {
   basket_right: {hz: 1.8, fade: .3, limit: 5}, basket_left: {hz: 1.8, fade: .3, limit: 5},
   blades: {hz: 2.2, fade: .2, limit: 14, gain: 1.4}, dill_0: {hz: 2.8, fade: .2, limit: 14, gain: 1.4}, dill_1: {hz: 3.1, fade: .2, limit: 14, gain: 1.4}, mushroom: {hz: 3, fade: .3, limit: 6},
   ear_right: {hz: 4, fade: .28, limit: 26, gain: 1.4}, ear_left: {hz: 4, fade: .28, limit: 26, gain: 1.4},
   beard: {hz: 2.4, fade: .25, limit: 20}, beard_tip: {hz: 3, fade: .22, limit: 26},
   leaf_0: {hz: 2.2, fade: .2, limit: 18}, leaf_1: {hz: 2.5, fade: .2, limit: 18}, leaf_2: {hz: 2.8, fade: .2, limit: 18},
   leaftip_0: {hz: 1.7, fade: .16, limit: 34}, leaftip_1: {hz: 1.9, fade: .16, limit: 34}, leaftip_2: {hz: 2.1, fade: .16, limit: 34}
  },
  idle(p, u, t) {
   // It chews on the bunch, looks over at a guest, thinks again and goes on chewing.
   const shift = wave(u, .12), look = hold(u, .3, .37, .56, .64), chew = hold(u, .02, .06, .24, .3) + hold(u, .68, .72, .92, .97)
   p.move('heart', .45 * shift, -.3 * breath(2 * u) - .15)
   p.turn('heart', .5 * wave(u, .3), 1 * shift, .8 * shift)
   p.turn('neck', 1.5 * wave(u, .1) - 2 * chew, 10 * look, 0)
   p.turn('head', 1.2 * wave(u, .2, 2) + 4 * look - 2 * chew, 14 * look, 6 * hold(u, .4, .45, .52, .58))
   p.turn('jaw', -3 * chew * (1 + wave(u, 0, 14)), 2.5 * chew * wave(u, .25, 14))
   p.turn('ear_left', 0, 0, 18 * bounce(u, .26, .025) + 18 * bounce(u, .82, .025))
   p.turn('ear_right', 0, 0, -18 * bounce(u, .6, .025))
   p.turn('tail', 0, 24 * hold(u, .74, .77, .84, .88) * wave(u, 0, 18))
   p.blink(t, .8, 2.7, 3.9)
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .25 * wave(u, .25), bob(u, .5) - .4)
   p.turn('heart', 1 * wave(u, .1, 2), 1.6 * wave(u, .2), 1.4 * wave(u, .25))
   p.turn('neck', -2 * wave(u, .15, 2), -1.6 * wave(u, .25))
   p.turn('head', 1.6 * wave(u, .25, 2) + 1, -1.4 * wave(u, .3), -1 * wave(u, .3))
   p.turn('tail', 3 * wave(u, .1, 2), 10 * wave(u, .05))
   gait(p, u, {travel: 6.2, rise: 2.8, duty: .5, peel: 34})
  },
  // It lifts its head, takes two steps back and lowers the horns, hops into the thrust, shakes its ears and walks back to its spot.
  butt(p, u, t) {
   const go = (from, to) => smooth((u - from) / (to - from))
   const proud = hold(u, .02, .07, .13, .22), low = hold(u, .19, .31, .5, .62), toss = hold(u, .48, .54, .56, .66), shake = hold(u, .6, .64, .76, .82)
   const {air, crouch} = leap(u, .39, .5)
   p.move('heart', .5 * shake * wave(u, .02, 14), -1.4 * crouch - 1.2 * low + 3 * air, 4 * go(.08, .24) - 7 * go(.37, .5) + 3 * go(.8, .95))
   p.turn('heart', -6 * low + 13 * air + 3 * toss, 0, 1.5 * shake * wave(u, .02, 14))
   p.turn('neck', 6 * proud - 38 * low + 12 * toss)
   p.turn('head', -4 * proud - 12 * low + 4 * toss, 0, 12 * shake * wave(u, 0, 14))
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, 16 * low * s + 20 * shake * wave(u, .1, 14))
   p.turn('beard', 14 * low)
   p.turn('tail', 14 * low - 8 * proud, 22 * shake * wave(u, 0, 16))
   p.blink(t, .3, 1.55, 2.75)
   for (const leg of four) {
    const late = diagonal(leg) ? .07 : 0, back = (u - .08 - late) / .08, home = (u - .8 - late) / .08
    p.foot(leg, {y: 2.6 * air + 1.6 * (arc(back) + arc(home)), z: 4 * smooth(back) - 7 * go(.4, .49) + 3 * smooth(home), pitch: -20 * air})
   }
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.5, drop: 1.2, nod: 9, turn: 10})
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, 22 * k * s)
   p.turn('neck', 5 * k)
   p.turn('tail', -20 * k)
   p.turn('jaw', -5 * k)
  },
  death(p, u) {
   const {rest, fall} = collapse(p, u, {height: 12, roll: 86})
   p.turn('neck', -10 * rest)
   p.turn('tail', -30 * rest)
   p.turn('basket_left', 0, 0, 80 * fall)
   p.turn('jaw', -6 * smooth((u - .5) / .1))
  }
 }
}
