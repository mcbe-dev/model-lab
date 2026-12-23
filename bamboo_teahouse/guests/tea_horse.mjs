import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death, four} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob, lateral} from '../gait.mjs'
import {ramps, grain, pelt, jag, center} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const tail = ['tail_0', 'tail_1', 'tail_2']
const resting = four.filter(leg => leg !== 'leg_front_right')

export default {
 id: 'tea_horse',
 story: 'A packhorse from the old tea road. It carries pressed tea cakes wrapped in bamboo leaves, and the bell under its neck tells the kitchen it is home.',
 role: 'Creature', health: 50, collision: {width: 1.3, height: 2.3}, yaw: .66, pitch: .2,
 build({bone, box}) {
  // An octagon that lies along the body. Its four slabs end at slightly different places, so no two end faces coincide.
  const tube = (paint, x, y, z, across, d) => [0, 45, 90, 135].forEach((roll, i) => box(paint, x, y, z + .3 * i - .45, Math.round(across * .414), across, d, {roll}))
  bone('heart', 0, 18, 2, null)
  box('coat', 0, 18.6, 2, 10, 10, 13)
  box('coat', 0, 19.5, -6.9, 9, 9, 6)
  box('coat', 0, 18.9, 11.3, 9, 8, 7)
  box('coat', 0, 22.5, 10.7, 7, 3, 7)
  box('belly', 0, 13.1, 2, 8, 2, 12)
  // Breast collar and crupper.
  box('strap', 0, 20.6, -7.5, 10, 2, 6)
  box('strap', 0, 22.3, 12, 10, 2, 7)
  bone('pack', 0, 24, 2)
  box('blanket', 0, 24.1, 1.6, 12, 1, 10)
  for (const s of sides) box('blanket', s * 5.8, 18.9, 2, 1, 10, 7)
  // Pack saddle: two crossed pairs of boards carry the load, and the rolled blanket lies in the forks.
  for (const z of [-.6, 6]) for (const s of sides) box('timber', 0, 26.8, z + s * .5, 2, 10, 1, {roll: s * 42})
  for (const s of sides) box('timber', s * 3.8, 25, 2.7, 2, 1, 10)
  tube('roll', 0, 30, 2.9, 5, 10)
  for (const s of sides) {
   bone('stack_' + side(s), s * 5, 26, 2, 'pack')
   for (const y of [19.6, 24.9]) {
    tube('tong', s * 8.5, y, 1.6, 5, 9)
    box('seal', s * 8.5, y, 1.6, 3, 3, 11)
   }
  }

  // The neck rises steeply from the withers and the crest bends forward over it. Narrow and wide tufts take turns in the mane.
  bone('neck', 0, 21, -7)
  box('coat', 0, 25.2, -8.9, 7, 10, 8, {pitch: -20})
  box('collar', 0, 25, -9, 8, 2, 9, {pitch: -20})
  for (const [y, z, w, d] of [[26, -4.4, 2, 2], [29, -5.2, 3, 3]]) box('mane', 0, y, z, w, 4, d, {pitch: -20})
  bone('bell', 0, 22.8, -13.2, 'neck')
  box('pompom', 0, 22, -13.6, 3, 3, 3)
  box('brass', 0, 19.2, -13.6, 4, 3, 4)
  box('brass', 0, 17.4, -13.6, 5, 1, 5)
  box('iron', 0, 16.5, -13.6, 1, 1, 1)
  bone('crest', 0, 28.6, -9.6, 'neck')
  box('coat', 0, 31.2, -12, 5, 8, 7, {pitch: -42})
  for (const [y, z, w] of [[31.9, -6.9, 2], [34.5, -9, 3], [36.8, -11.8, 2]]) box('mane', 0, y, z, w, 4, 4, {pitch: -42})

  // The head is drawn level around the poll, y up and z back, and tilted nose down from there.
  const poll = [34, -13.6], drop = 38, tilt = drop * Math.PI / 180
  const at = (y, z) => [poll[0] + y * Math.cos(tilt) + z * Math.sin(tilt), poll[1] + z * Math.cos(tilt) - y * Math.sin(tilt)]
  const head = (paint, x, y, z, w, h, d) => box(paint, x, ...at(y, z), w, h, d, {pitch: -drop})
  bone('head', 0, ...poll, 'crest')
  head('face', 0, 0, -2.6, 6, 6, 7)
  head('cheek', 0, -2.4, -2.2, 7, 6, 5)
  head('bridge', 0, 0, -8, 4, 5, 6)
  head('muzzle', 0, -1.2, -11.8, 5, 5, 4)
  head('forelock', 0, 3.3, -2, 3, 1, 4)
  for (const s of sides) head('bead', s * 2.3, .2, -5.4, 2, 3, 2)
  for (const s of sides) {
   bone('lid_' + side(s), s * 2.3, ...at(.2, -4.4), 'head')
   head('lid', s, .5, -5.2, 2, 3, 3)
  }
  bone('jaw', 0, ...at(-3.6, -4), 'head')
  head('lip', 0, -3.65, -8.7, 3, 3, 6)
  for (const s of sides) {
   bone('ear_' + side(s), s * 2, 36.6, -13.8, 'head')
   box('ear', s * 2.3, 37.6, -13.6, 3, 4, 2, {roll: -s * 12})
   box('eartip', s * 2.9, 40.2, -13.8, 2, 2, 1, {roll: -s * 12})
  }

  for (const s of sides) {
   // The knee sits in front of the line from shoulder to hoof and folds forward, the hock behind it and folds backward.
   const right = side(s)
   bone('leg_front_' + right, s * 4.9, 18.5, -5)
   box('shoulder', s * 5.25, 16.8, -6.5, 4, 8, 6)
   box('arm', s * 5.1, 11.4, -6.6, 3, 7, 4)
   bone('shin_front_' + right, s * 4.9, 9, -7, 'leg_front_' + right)
   box('knee', s * 4.9, 9, -7.3, 4, 3, 4)
   box('cannon', s * 4.7, 5.75, -6.5, 3, 8, 3)
   bone('paw_front_' + right, s * 4.9, 3.2, -6.4, 'shin_front_' + right)
   box('feather', s * 4.9, 3, -6.3, 5, 3, 5)
   box('hoof', s * 4.9, 1, -6.9, 4, 2, 5)
   bone('leg_rear_' + right, s * 4.9, 18, 10)
   box('haunch', s * 5.25, 15.8, 10.4, 4, 7, 8)
   box('arm', s * 5.1, 11.4, 11.4, 3, 7, 5, {pitch: -26})
   bone('shin_rear_' + right, s * 4.9, 9, 12.8, 'leg_rear_' + right)
   box('knee', s * 4.9, 8.8, 13.6, 4, 3, 4)
   box('cannon', s * 4.7, 5.75, 12.8, 3, 8, 3)
   bone('paw_rear_' + right, s * 4.9, 3.2, 12.7, 'shin_rear_' + right)
   box('feather', s * 4.9, 3, 12.7, 5, 3, 5)
   box('hoof', s * 4.9, 1, 12.1, 4, 2, 5)
   bone('tassel_front_' + right, s * 3.7, 20.6, -10.6)
   box('tassel', s * 3.7, 18.6, -10.9, 2, 4, 1)
   bone('tassel_rear_' + right, s * 3.3, 21.4, 15.6)
   box('tassel', s * 3.3, 19.4, 15.8, 2, 4, 1)
  }

  bone('tail_0', 0, 22.6, 14.6)
  box('mane', 0, 21.6, 16, 3, 5, 3, {pitch: 34})
  bone('tail_1', 0, 19.6, 17.2, 'tail_0')
  box('mane', 0, 16.6, 17.9, 4, 7, 4, {pitch: 6})
  bone('tail_2', 0, 13.6, 18.2, 'tail_1')
  box('mane', 0, 11.2, 18.2, 3, 6, 3)
 },
 coats: {
  coat(f) {
   const {x, y, H, side} = f
   if (side < 4 && y >= H - 2 - jag(x, 1, side)) return pelt('bay', 2, f, {edges: false, strokes: .1})
   return pelt('bay', 3, f, {strokes: .1})
  },
  belly: f => pelt('bay', f.side < 4 ? 1 : 2, f, {strokes: .25}),
  shoulder: f => f.side < 4 && f.y >= f.H - 1 - jag(f.x, 1, f.side) ? pelt('bay', 2, f, {edges: false}) : pelt('bay', 3, f, {strokes: .1}),
  haunch: f => f.side < 4 && f.y >= f.H - 1 - jag(f.x, 1, f.side) ? pelt('bay', 2, f, {edges: false}) : pelt('bay', 3, f, {strokes: .1}),
  // Dark points: the bay runs out unevenly above the knee and the hock.
  arm: f => f.side < 4 && f.y >= f.H - 2 - jag(f.x, 1, f.side) ? ramps.bay[1] : pelt('bay', 3, f, {edges: false, strokes: .1}),
  knee: f => pelt('bay', f.side === 4 || f.side < 4 && f.y === 0 ? 2 : 1, f, {edges: false, strokes: .25}),
  cannon: f => pelt('bay', 1, f, {edges: false}),
  // Long hair falls over the hoof in tufts.
  feather(f) {
   if (f.side > 3) return pelt('dough', 3, f)
   if (f.y === f.H - 1) return f.x % 2 ? ramps.ink[1] : ramps.dough[3]
   return pelt('dough', 4, f, {strokes: .2})
  },
  hoof: f => f.side < 4 ? ramps.ink[f.y ? 1 + (f.x + f.side) % 2 : 3] : grain('ink', 2, f, .2),
  face(f) {
   if (f.side === 1 && center(f) < 1 || f.side === 4 && center(f) < 1 && f.y > 2) return pelt('linen', 4, f, {edges: false})
   return pelt('bay', 3, f, {strokes: .1})
  },
  cheek: f => pelt('bay', f.side < 4 && f.y > 2 ? 2 : 3, f, {edges: false, strokes: .1}),
  bridge: f => f.side === 4 && center(f) < 1 ? pelt('linen', 4, f, {edges: false}) : pelt('bay', 3, f, {strokes: .1}),
  muzzle(f) {
   if (f.side === 1 && f.y === 1 && center(f) > 1) return ramps.ink[0]
   if (f.side === 4 && center(f) < 1 && f.y < 2) return ramps.linen[3]
   return pelt('hide', 1, f)
  },
  lip: f => pelt('hide', 1, f),
  // The light falls on the front upper corner of the eye.
  bead: f => f.y === 0 && (f.side === 0 && f.x === f.W - 1 || f.side === 2 && f.x === 0) ? ramps.linen[4] : ramps.ink[f.y === 0 ? 1 : 0],
  lid: f => f.side < 4 && f.y === f.H - 1 ? ramps.bay[0] : ramps.bay[f.y ? 2 : 3],
  ear: f => f.side === 1 && f.y > 0 && center(f) < 1 ? ramps.hide[f.y > 1 ? 3 : 4] : pelt('bay', 3, f),
  eartip: () => ramps.bay[1],
  // A stiff brush: strokes run outward and the tips catch the light.
  forelock: f => ramps.ink[f.side > 3 ? f.x % 2 ? 2 : 3 : 1 + f.x % 2],
  mane(f) {
   const {x, y, W, side} = f
   if (side === 3) return ramps.ink[y % 2 ? 3 : 4]
   const out = side === 0 ? W - 1 - x : x
   if (side === 0 || side === 2) return ramps.ink[out === W - 1 ? 3 : y % 2 ? 1 : 2]
   return ramps.ink[y % 2 ? 2 : 3]
  },
  strap: f => f.side < 4 && f.y ? ramps.scarlet[2] : f.side < 4 && f.x % 4 === 1 ? ramps.gold[4] : grain('scarlet', 3, f, .2),
  collar: f => f.side < 4 && f.x % 3 === 1 ? ramps.gold[f.y ? 3 : 4] : ramps.scarlet[f.y ? 2 : 3],
  pompom: f => grain('scarlet', f.side === 4 ? 4 : 3, f, .3),
  tassel: f => f.side < 4 ? f.y === 0 ? ramps.gold[4] : ramps.scarlet[f.y === f.H - 1 ? 2 : 3 + (f.x + f.side) % 2] : ramps.gold[3],
  brass: f => grain('gold', f.side === 4 ? 4 : f.side === 5 ? 1 : 3, f, .2),
  timber: f => grain('wood', f.side === 4 ? 4 : 3, f, .24),
  blanket(f) {
   const {x, y, W, H, side} = f
   if (side < 4 && y === H - 1) return ramps.scarlet[x % 2 ? 3 : 2]
   if (side < 4 && y === H - 2) return ramps.gold[3]
   if ((side === 0 || side === 2) && (x === 0 || x === W - 1)) return ramps.gold[y % 3 ? 3 : 4]
   if (side === 4 && (y === 0 || y === H - 1)) return ramps.gold[4]
   return grain('jade', 3, f, .22)
  },
  // Bamboo leaf wrapped around a row of round cakes and tied with two red cords.
  tong(f) {
   const {x, y, side} = f
   if (side === 1 || side === 3) return y === 0 || y === f.H - 1 ? ramps.bamboo[4] : ramps.wood[(x + y) % 3 ? 1 : 2]
   const along = side > 3 ? y : x
   if (along === 2 || along === 6) return ramps.scarlet[3]
   return ramps.bamboo[along % 2 ? 3 : 5]
  },
  seal: f => f.side === 1 || f.side === 3 ? f.x === 1 && f.y === 1 ? ramps.scarlet[3] : ramps.linen[(f.x + f.y) % 2 ? 4 : 5] : ramps.linen[f.side > 3 ? 3 + f.y % 2 : 3 + f.x % 2],
  // Rolled up: the ends show the layers.
  roll(f) {
   const {y, H, side} = f
   if (side === 1 || side === 3) return y === 2 ? ramps.scarlet[1] : y % 4 ? ramps.gold[4] : ramps.scarlet[3]
   return y === 2 || y === H - 3 ? ramps.gold[4] : grain('scarlet', 3, f, .2)
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4.6, loop: true}, {key: 'walk', length: 1.2, loop: true, pace: true},
   {key: 'stamp', length: 3.2, gesture: true}, hit(.5), death(2.8)
  ],
  dangles: {
   bell: {hz: 2, fade: .14, hang: true, limit: [30, 20, 26], gain: 1.3},
   ...Object.fromEntries(['front', 'rear'].flatMap(end => sides.map(s => ['tassel_' + end + '_' + side(s), {hz: 2.6, fade: .2, hang: true, limit: [30, 10, 24], gain: 1.4}]))),
   ear_left: {hz: 4, fade: .35, limit: 24}, ear_right: {hz: 4.3, fade: .35, limit: 24},
   tail_1: {hz: 2.2, fade: .28, limit: 30}, tail_2: {hz: 2.6, fade: .26, limit: 34, death: {limit: [20, 20, 8]}}
  },
  idle(p, u, t) {
   const shift = wave(u, .1), look = hold(u, .3, .37, .56, .64), sniff = hold(u, .7, .77, .86, .94)
   p.move('heart', .5 * shift, -.3 - .3 * breath(2 * u))
   p.turn('heart', .5 * wave(u, .3), .8 * shift, .7 * shift)
   p.turn('neck', 1.2 * wave(u, .05, 2) + 3 * look - 9 * sniff, 9 * look)
   p.turn('crest', 1 * wave(u, .1, 2) - 5 * sniff, 8 * look)
   p.turn('head', 1.4 * wave(u, .15, 2) - 4 * sniff, 8 * look, -3 * look)
   p.turn('jaw', -5 * sniff * (.5 + .5 * wave(u, 0, 14)))
   p.turn('tail_0', 0, 20 * hold(u, .08, .13, .2, .28) * wave(u, .05, 7))
   p.turn('ear_left', 0, 0, 18 * bounce(u, .22, .03))
   p.turn('ear_right', 0, 0, -18 * bounce(u, .52, .03))
   p.blink(t, .7, 2.4, 3.9)
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .5 * wave(u, .1), bob(u - .06, .5) - .8)
   p.turn('heart', 1.2 * wave(u, .1, 2), 1.6 * wave(u, .2), 1.6 * wave(u, .1))
   p.turn('neck', -3.4 * wave(u, .3, 2) - 2, -1.4 * wave(u, .2))
   p.turn('crest', -1.6 * wave(u, .36, 2))
   p.turn('head', 2.6 * wave(u, .4, 2), -.8 * wave(u, .2), -1.2 * wave(u, .15))
   p.turn('pack', .6 * wave(u, .25, 2), 0, 1.4 * wave(u, .28))
   for (const s of sides) p.turn('stack_' + side(s), 1.6 * wave(u, .4, 2), 0, 1.6 * wave(u, .36))
   p.turn('tail_0', 2 * wave(u, .1, 2), 9 * wave(u, .1))
   gait(p, u, {order: lateral, duty: .62, travel: 11.5, rise: 2.6, narrow: .4})
  },
  // Paws the floor twice, stamps twice so hard that the bell jumps, then throws its head up.
  stamp(p, u, t) {
   const cross = hold(u, .03, .1, .74, .86), paw = hold(u, .08, .13, .38, .44), scrape = wave(u, .13, 7)
   const stamps = Math.max(bounce(u, .5, .07), bounce(u, .64, .07)), blow = bounce(u, .58, .04) + bounce(u, .72, .04), toss = hold(u, .74, .8, .86, .95)
   p.move('heart', 1.1 * cross, -.3 - .4 * cross - .5 * blow, .6 * cross)
   p.turn('heart', -1.5 * cross + 1.5 * blow, -2 * cross, 2 * cross)
   p.turn('neck', -10 * cross + 9 * toss, -5 * cross)
   p.turn('crest', -5 * cross + 5 * toss)
   p.turn('head', -8 * cross + 24 * toss + 5 * blow, 0, 8 * toss * wave(u, 0, 9))
   for (const s of sides) p.turn('ear_' + side(s), 34 * cross)
   p.move('bell', 0, 1.6 * blow)
   for (const s of sides) p.turn('stack_' + side(s), 3 * blow - 2 * toss)
   p.turn('tail_0', 4 * cross, 16 * cross * wave(u, 0, 5))
   p.blink(t, .4, 2.6)
   stand(p, resting)
   p.foot('leg_front_right', {y: 1.4 * paw * Math.max(0, wave(u, .38, 7)) + 6 * stamps, z: -3.5 * paw * scrape - .5 * stamps, pitch: -10 * paw - 40 * stamps})
  },
  hit(p, u) {
   const k = jolt(p, u, {head: 'neck', back: 1.6, drop: 1.4})
   p.turn('head', -8 * k)
   for (const s of sides) p.turn('ear_' + side(s), 30 * k)
   p.turn('tail_0', -18 * k)
  },
  death(p, u) {
   const {shock, rest} = collapse(p, u, {head: 'neck', height: 18, roll: 74, sag: 4})
   // The load props the body up, so the slack neck bends down to the floor.
   p.turn('crest', 0, -28 * rest)
   p.turn('head', -10 * rest, -16 * rest)
   for (const name of tail) p.turn(name, -8 * rest, 0, 4 * rest)
   for (const s of sides) p.turn('ear_' + side(s), 20 * shock + 10 * rest)
   p.turn('jaw', -10 * smooth((u - .46) / .1) + 4 * rest)
  }
 }
}
