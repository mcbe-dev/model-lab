import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death, four, wag} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob, leap} from '../gait.mjs'
import {ramps, grain, pelt, jag, rim, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const tail = ['tail_0', 'tail_1', 'tail_2']

export default {
 id: 'lantern_shiba',
 story: 'A shiba who walks the night guests down the mountain path. The lantern on its harness swings a little behind every step, so the light never quite stays put.',
 role: 'Creature', health: 20, collision: {width: .8, height: 1.4}, yaw: .62, pitch: .22,
 build({bone, box, drum}) {
  bone('heart', 0, 11, 1, null)
  box('coat', 0, 13, -2.5, 7, 8, 8)
  box('coat', 0, 13.5, 5, 8, 7, 9)
  box('bib', 0, 13, -6.6, 6, 7, 2)
  // Harness: a lacquer strap behind the elbows and a pack saddle with a gold rim.
  box('strap', 0, 13, 1, 8, 9, 2)
  box('rim', 0, 17.8, 2, 13, 1, 6)
  box('plate', 0, 18.6, 2, 11, 1, 4)
  // Lantern gate: two bamboo posts and a red beam with raised gold ends.
  bone('gate', 0, 18, 2)
  for (const s of sides) {
   box('cane', s * 5.5, 25, 2, 2, 13, 2)
   box('gold', s * 5.5, 19.5, 2, 3, 1, 3)
   box('gold', s * 7.7, 33.2, 2, 2, 2, 3)
  }
  box('beam', 0, 32.4, 2, 14, 2, 2)
  bone('lantern', 0, 31.6, 2, 'gate')
  box('iron', 0, 30.8, 2, 1, 2, 1)
  box('gold', 0, 29.6, 2, 4, 1, 4)
  drum('silk', 0, 26, 2, 8, 7)
  box('gold', 0, 22.4, 2, 4, 1, 4)
  bone('tassel', 0, 22, 2, 'lantern')
  box('fringe', 0, 21.1, 2, 3, 2, 0)

  bone('head', 0, 16, -4)
  box('coat', 0, 17.5, -5.5, 6, 7, 6, {pitch: 35})
  box('bib', 0, 15.8, -7.4, 5, 5, 3, {pitch: -20})
  box('face', 0, 21, -9, 8, 7, 7)
  box('cheek', 0, 19, -8.5, 10, 4, 4)
  box('muzzle', 0, 18.5, -13.5, 4, 3, 4)
  box('nose', 0, 19.7, -15.6, 2, 1, 1)
  for (const s of sides) box('bead', s * 2.5, 21.5, -12.5, 2, 2, 1)
  bone('lids', 0, 21.5, -12.5, 'head')
  for (const s of sides) box('face', s * 2.5, 21.5, -11.2, 2, 2, 1)
  bone('jaw', 0, 17.4, -11.5, 'head')
  box('chin', 0, 16.7, -13, 3, 1, 4)
  for (const s of sides) {
   bone('ear_' + side(s), s * 2.5, 24, -9, 'head')
   box('ear', s * 2.7, 25.5, -9, 3, 3, 2, {roll: -s * 8})
   box('eartip', s * 3, 27.3, -9, 2, 1, 2, {roll: -s * 8})
  }

  for (const s of sides) {
   // The legs stand beside the body and overlap it by one unit, so no swing can sink them deeper into it.
   // The elbow and the hock both sit behind the line from hip to foot and fold backward.
   const right = side(s)
   bone('leg_front_' + right, s * 3.6, 13.5, -4)
   box('coat', s * 4, 11.5, -3.4, 3, 7, 4)
   bone('shin_front_' + right, s * 3.6, 8.8, -2.6, 'leg_front_' + right)
   box('sock', s * 3.6, 5.5, -3.2, 3, 8, 3)
   bone('paw_front_' + right, s * 3.6, 1.8, -3.4, 'shin_front_' + right)
   box('paw', s * 3.6, 1, -4.2, 4, 2, 4)
   bone('leg_rear_' + right, s * 3.4, 13.5, 6)
   box('haunch', s * 3.7, 11.2, 5.7, 4, 8, 6)
   bone('shin_rear_' + right, s * 3.4, 7, 7.9, 'leg_rear_' + right)
   box('sock', s * 3.4, 4.8, 7.7, 3, 7, 3)
   bone('paw_rear_' + right, s * 3.4, 1.8, 7.3, 'shin_rear_' + right)
   box('paw', s * 3.4, 1, 6.8, 4, 2, 4)
  }

  // The tail curls up and forward; its underside shows cream.
  bone('tail_0', 0, 16, 9.2)
  box('plume', 0, 18.1, 10.6, 3, 5, 3, {pitch: -18})
  bone('tail_1', 0, 20.2, 11.2, 'tail_0')
  box('plume', 0, 21.8, 11.2, 4, 4, 4, {pitch: -4})
  bone('tail_2', 0, 23, 10, 'tail_1')
  box('tip', 0, 22.4, 8.7, 3, 3, 2)
 },
 coats: {
  // Red sesame coat: orange saddle, cream belly with an uneven border.
  coat(f) {
   const {x, y, H, side} = f
   if (side === 5) return pelt('dough', 4, f)
   if (side < 4 && y >= H - 2 - jag(x, 1, side)) return pelt('dough', 4, f, {edges: false})
   return pelt('orange', 1, f)
  },
  haunch(f) {
   const {x, y, H, side} = f
   if (side === 3 && y > 1 && y < 5 || side < 4 && y >= H - 1 - jag(x, 1, side)) return pelt('dough', 4, f, {edges: false})
   return pelt('orange', 1, f)
  },
  bib: f => f.side < 4 && f.y >= f.H - 1 && f.x % 2 ? ramps.dough[2] : pelt('dough', 4, f, {strokes: .2}),
  sock: f => f.side < 4 && f.y < 1 + jag(f.x, 1, f.side) ? ramps.orange[1] : pelt('dough', 4, f),
  paw(f) {
   if (f.side === 1 && f.y === f.H - 1 && (f.x === 1 || f.x === 2)) return ramps.dough[1]
   return f.side === 5 ? ramps.hide[2 + (f.x + f.y) % 2] : pelt('dough', 5, f, {strokes: .1})
  },
  // Face: two pale brow dots over the eyes, cream around the muzzle, a darker crown.
  face(f) {
   const {x, y, W, H, side} = f
   if (side === 1) {
    if (y === 1 && (x === 1 || x === W - 2)) return ramps.dough[5]
    if (y >= H - 2 || center(f) < 1 && y > 3) return pelt('dough', 4, f, {edges: false})
   }
   if ((side === 0 || side === 2) && y >= H - 1) return ramps.dough[3]
   if (side === 4 && center(f) < 1) return ramps.orange[0]
   return pelt('orange', 1, f)
  },
  cheek: f => f.side === 4 ? pelt('orange', 1, f) : f.side < 4 && f.y === 0 && f.side !== 1 ? ramps.orange[1] : f.side < 4 && f.y === f.H - 1 && f.x % 2 ? ramps.dough[2] : pelt('dough', 4, f, {edges: false}),
  muzzle: f => f.side === 4 && f.y < 2 ? pelt('dough', 4, f) : f.side === 1 && f.y === f.H - 1 && center(f) < 1 ? ramps.dough[1] : pelt('dough', 4, f, {edges: false, strokes: .1}),
  chin: f => f.side === 4 ? ramps.pink[(f.x + f.y) % 3 ? 1 : 2] : ramps.dough[f.x % 2 ? 3 : 2],
  bead: f => f.side === 1 ? ramps.ink[f.y === 0 && f.x === 0 ? 5 : f.y === 0 ? 1 : 0] : ramps.ink[0],
  ear(f) {
   if (f.side === 1) return f.x === 1 && f.y > 0 ? ramps.pink[f.y > 1 ? 2 : 3] : ramps.orange[f.y ? 1 : 2]
   return pelt('orange', f.side === 3 ? 0 : 1, f)
  },
  eartip: f => ramps.orange[f.side === 3 ? 0 : 1],
  plume(f) {
   if (f.side === 1 || f.side < 4 && f.side !== 3 && f.x < 1 + jag(f.y, 1, f.side)) return pelt('dough', 4, f)
   return pelt('orange', 1, f)
  },
  tip: f => pelt('dough', 4, f, {strokes: .2}),
  // Lacquer strap with a stitched gold edge and a buckle on the chest.
  strap(f) {
   const {x, W, side} = f
   if (side === 1) return grain('scarlet', 3, f, .2)
   if (side === 0 || side === 2 || side === 4) return x === 0 || side === 4 && f.y === 0 ? ramps.scarlet[4] : grain('scarlet', 3, f, .2)
   return grain('scarlet', side === 5 ? 1 : 2, f, .3)
  },
  rim: f => grain('gold', f.side === 4 ? 4 : 3, f, .2),
  plate: f => f.side === 4 && rim(f) === 0 && (f.x + f.y) % 4 === 0 ? ramps.gold[5] : grain('scarlet', f.side === 4 ? 4 : 3, f, .24),
  beam: f => f.side < 4 && f.y === f.H - 1 ? ramps.gold[3] : grain('scarlet', f.side === 4 ? 4 : 3, f, .22),
  // Culm with ink node bands, like the vanes of the teahouse machines.
  cane(f) {
   const along = f.H > 4 ? f.y : f.D ?? f.x
   if (f.H > 4 && along % 5 === 3) return ramps.wood[2]
   return grain('bamboo', f.side === 4 ? 5 : f.side === 5 ? 3 : 4, f, .24)
  },
  // Paper lantern: the flame shows through the middle, hoops cross it every second row.
  silk(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return ramps.lamp[(x + y) % 3 ? 1 : 0]
   if (side === 0 || side === 2) return ramps.lamp[y % 2]
   const d = Math.abs(y + .5 - H / 2)
   if (d < 1 && center(f) < 1) return ramps.ember[hash(x, y, 3) > .5 ? 3 : 2]
   if (d < 1) return ramps.lamp[5]
   return ramps.lamp[d < 2 ? 4 : y === 0 ? 1 : 2]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .6, loop: true, pace: true},
   {key: 'bow', length: 3, gesture: true}, hit(.5), death(2.6)
  ],
  dangles: {
   lantern: {hz: 1.15, fade: .12, hang: true, limit: [30, 24, 9], gain: 1.5, bow: {limit: [9, 24, 9]}}, tassel: {hz: 2.4, fade: .16, hang: true, limit: 50, gain: 1.4},
   ear_right: {hz: 4.5, fade: .3, limit: 26, gain: 1.5}, ear_left: {hz: 4.5, fade: .3, limit: 26, gain: 1.5},
   tail_1: {hz: 3.2, fade: .3, limit: 28}, tail_2: {hz: 3.6, fade: .28, limit: 32}
  },
  idle(p, u, t) {
   // Weight goes from one side to the other while the head follows something down the path.
   const shift = wave(u, .1), look = hold(u, .08, .14, .4, .47), back = hold(u, .55, .61, .82, .9), happy = hold(u, .58, .64, .78, .86)
   p.move('heart', .55 * shift, -.35 * breath(2 * u) - .2)
   p.turn('heart', .5 * wave(u, .3), 1.2 * shift, .8 * shift)
   p.turn('head', 1.5 * wave(u, .05, 2) + 3 * look, 20 * look - 14 * back, 7 * hold(u, .2, .26, .36, .43) - 4 * back)
   wag(p, u, 26 * happy, 14, 'tail_0')
   p.turn('jaw', -9 * happy * (.7 + .3 * wave(u, 0, 14)))
   p.turn('ear_left', 0, 0, 16 * bounce(u, .3, .03))
   p.turn('ear_right', 0, 0, -16 * bounce(u, .5, .03))
   p.blink(t, .5, 2.2, 3.5)
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .3 * wave(u, .25), bob(u, .55) - .5)
   p.turn('heart', 1.1 * wave(u, .1, 2), 2 * wave(u, .2), 1.6 * wave(u, .25))
   p.turn('head', -1.6 * wave(u, .18, 2) + 2, -2.5 * wave(u, .25), -1.4 * wave(u, .3))
   p.turn('gate', .8 * wave(u, .2, 2), 0, 1.2 * wave(u, .3))
   p.turn('tail_0', 3 * wave(u, .1, 2), 12 * wave(u, .05))
   p.turn('jaw', -8 - 3 * wave(u, .1, 2))
   for (const s of sides) p.turn('ear_' + side(s), -7)
   gait(p, u, {travel: 6, rise: 2.4, duty: .5})
  },
  // Play bow: the elbows go down, the hips stay up and the tail takes over, then a hop back onto four feet.
  bow(p, u, t) {
   const down = hold(u, .07, .17, .56, .64), happy = hold(u, .16, .22, .66, .8), tilt = hold(u, .28, .33, .44, .49) - hold(u, .47, .52, .57, .62)
   const {air, crouch} = leap(u, .68, .8), wiggle = down * wave(u, 0, 9)
   p.move('heart', .5 * wiggle, -4.2 * down - 1.4 * crouch + 3 * air, 2.4 * down)
   p.turn('heart', -18 * down + 6 * air - 2 * crouch, 2 * wiggle, 1.5 * wiggle)
   p.turn('head', 17 * down - 6 * air, 0, 13 * tilt)
   p.turn('jaw', -14 * happy)
   wag(p, u, 34 * happy, 13, 'tail_0')
   p.turn('tail_0', -8 * down)
   for (const s of sides) p.turn('ear_' + side(s), 8 * down - 16 * air)
   p.blink(t, 1.05, 2.5)
   for (const leg of four) {
    const front = leg.includes('front')
    p.foot(leg, {z: front ? -5 * down : 0, y: 3 * air * (front ? 1.15 : .9), pitch: -14 * air})
   }
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.6, drop: 1.4})
   for (const s of sides) p.turn('ear_' + side(s), -26 * k)
   p.turn('tail_0', -24 * k)
   p.turn('jaw', -10 * k)
  },
  death(p, u) {
   const {shock, rest} = collapse(p, u, {height: 11, roll: 84})
   for (const name of tail) p.turn(name, -10 * rest, 0, 4 * rest)
   for (const s of sides) p.turn('ear_' + side(s), -20 * shock - 10 * rest)
   p.turn('jaw', -12 * smooth((u - .46) / .1) + 4 * rest)
  }
 }
}
