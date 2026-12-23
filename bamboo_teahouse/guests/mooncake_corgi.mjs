import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death, four, wag} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob} from '../gait.mjs'
import {ramps, grain, pelt, jag, rim, center, hash} from '../pigments.mjs'
import {blossom} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, max, PI} = Math
// Corgi red: the strokes of the orange fur in a narrower ramp, so the coat stays apart from the gold of the box.
const fawn = ['94420f', 'bc6118', 'd87a22', 'ec9436', 'f9b254']
const fur = (base, f, options) => fawn[ramps.orange.indexOf(pelt('orange', base, f, options))]

export default {
 id: 'mooncake_corgi',
 story: 'A corgi who delivers mooncakes during the harvest festival. The gift box on its back is tied with gold ribbon, and one cake always rides on top as a sample.',
 role: 'Creature', health: 16, collision: {width: .8, height: 1.3}, yaw: .66, pitch: .24,
 build({bone, box}) {
  // A long low barrel: deep chest, slim loin, a rump that is widest halfway up.
  bone('heart', 0, 8, 1, null)
  box('chest', 0, 8.6, -3.4, 8, 8, 9)
  box('coat', 0, 8.7, 2.6, 7, 7, 8)
  box('coat', 0, 8.9, 7.3, 8, 8, 8)
  // White chest ruff that narrows downward in tufts, and a white collar that runs into the red coat behind it.
  box('ruff', 0, 9.2, -8, 7, 7, 3)
  box('ruff', 0, 10, -9.4, 5, 4, 2)
  box('ruff', 0, 8, -9.1, 3, 4, 2)
  box('collar', 0, 11.9, -6.1, 9, 6, 4)
  // A red neck ribbon with a gold bell parts the white muzzle from the white ruff.
  box('neckband', 0, 12.2, -7.2, 10, 1, 5)
  // Saddle cloth with a gold hem, held by a girth with a gold buckle on each side.
  box('girth', 0, 8.6, 2.3, 9, 9, 2)
  box('cloth', 0, 12.9, 2.3, 11, 1, 9)
  for (const s of sides) {
   box('flap', s * 5.3, 11.1, 2.3, 1, 4, 7)
   box('buckle', s * 4.6, 7.4, 2.3, 1, 2, 3)
  }
  bone('bell', 0, 11.9, -10.4)
  box('bell', 0, 10.5, -11.2, 2, 2, 2)
  bone('rump', 0, 9, 8)
  box('coat', 0, 8.9, 8, 10, 6, 6)
  for (const s of sides) box('fluff', s * 2.3, 8.2, 11.4, 4, 6, 3)
  bone('tail', 0, 11.6, 11)
  box('nub', 0, 12.4, 12, 3, 2, 3, {pitch: -24})

  // Two-tier lacquer box: gold bands around scarlet panels, wrapped in a gold ribbon that is tied at the front.
  bone('parcel', 0, 13.4, 2.4)
  box('panel', 0, 14.7, 2.4, 8, 3, 10)
  box('band', 0, 16.5, 2.4, 9, 1, 11)
  box('panel', 0, 18.3, 2.4, 8, 3, 10)
  box('lid', 0, 20.1, 2.4, 9, 1, 11)
  box('ribbon_z', 0, 16.9, 2.4, 2, 8, 12)
  box('ribbon_x', 0, 16.9, 2.4, 10, 8, 2)
  box('tray', 0, 21, 3.7, 8, 1, 8)
  bone('bow', 0, 20.8, -2.2, 'parcel')
  box('knot', 0, 21.8, -2.2, 2, 2, 2)
  for (const s of sides) box('loop', s * 2.3, 22.5, -2.1, 3, 3, 2, {yaw: -s * 20, roll: s * 22})
  for (const s of sides) {
   bone('streamer_' + side(s), s * .8, 21.4, -3.4, 'bow')
   box('streamer', s * 1.3, 19.4, -3.9, 1, 4, 1, {roll: s * 12})
  }
  // Mooncake: a round cake from crossed boxes with a pressed lid.
  bone('cake', 0, 21.4, 3.7, 'parcel')
  box('crust', 0, 22.2, 3.7, 7, 2, 5)
  box('crust', 0, 21.9, 3.7, 5, 2, 7)
  box('seal', 0, 23.2, 3.7, 5, 1, 5)

  // Fox face: broad skull, cheeks, a wedge between the eyes and a short muzzle.
  bone('head', 0, 11.8, -6)
  box('coat', 0, 12.8, -7, 6, 6, 6, {pitch: 32})
  box('face', 0, 16.7, -10, 8, 6, 6)
  box('cheek', 0, 14.9, -9.8, 10, 4, 4)
  box('wedge', 0, 14.3, -13.6, 6, 4, 2)
  box('muzzle', 0, 14.1, -15.7, 4, 3, 4)
  box('nose', 0, 15.4, -17.7, 2, 1, 1)
  for (const s of sides) box('bead', s * 2.6, 17.3, -12.8, 2, 2, 1)
  bone('lids', 0, 17.3, -12.8, 'head')
  for (const s of sides) box('lid_fur', s * 2.6, 17.3, -11.5, 2, 2, 1)
  bone('jaw', 0, 13, -13, 'head')
  box('chin', 0, 12.4, -14.9, 3, 1, 4)
  // Bat ears, wide at the base, thinner and narrower in two steps.
  for (const s of sides) {
   bone('ear_' + side(s), s * 3.6, 19, -9, 'head')
   box('ear', s * 4, 20.2, -9, 5, 3, 2, {pitch: 6, roll: -s * 14})
   bone('eartip_' + side(s), s * 4.4, 21.6, -9.1, 'ear_' + side(s))
   box('ear', s * 4.7, 22.6, -8.6, 4, 3, 2, {pitch: 10, roll: -s * 14})
   box('eartip', s * 5.2, 24.3, -8.2, 2, 2, 1, {pitch: 10, roll: -s * 14})
  }

  for (const s of sides) {
   // Very short legs stand beside the barrel and overlap it by one unit.
   const right = side(s)
   bone('leg_front_' + right, s * 4, 9.5, -4)
   box('coat', s * 4.4, 8.2, -3.8, 3, 6, 5)
   bone('shin_front_' + right, s * 4, 5.1, -3, 'leg_front_' + right)
   box('sock', s * 4.2, 4, -3.6, 3, 5, 3)
   bone('paw_front_' + right, s * 4.2, 1.7, -3.8, 'shin_front_' + right)
   box('paw', s * 4.3, 1, -4.9, 4, 2, 5)
   bone('leg_rear_' + right, s * 4.5, 9, 7)
   box('haunch', s * 5.1, 7.6, 7.6, 3, 6, 6)
   bone('shin_rear_' + right, s * 4.5, 4.9, 9, 'leg_rear_' + right)
   box('sock', s * 4.7, 3.8, 8.7, 3, 5, 3)
   bone('paw_rear_' + right, s * 4.7, 1.7, 8.4, 'shin_rear_' + right)
   box('paw', s * 4.8, 1, 7.3, 4, 2, 5)
  }
 },
 coats: {
  // Red coat with a cream belly and an uneven border.
  coat(f) {
   const {x, y, H, side} = f
   if (side === 5) return pelt('dough', 4, f)
   if (side < 4 && y >= H - 2 - jag(x, 1, side)) return pelt('dough', 4, f, {edges: false})
   return fur(2, f)
  },
  // The front of the chest is white and runs around the shoulder with a jagged edge.
  chest(f) {
   const {x, y, W, side} = f, back = side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? f.H - 1 - y : side === 1 ? 0 : 9
   return back < 2 + jag(side === 4 ? x : y, 1, side) ? pelt('dough', side === 1 ? 5 : 4, f, {edges: false}) : this.coat(f)
  },
  haunch: f => f.side < 4 && f.y >= f.H - 1 - jag(f.x, 1, f.side) ? pelt('dough', 4, f, {edges: false}) : fur(2, f),
  // Tufts: every second column of the hem lies in shadow.
  ruff: f => f.side < 4 && f.y >= f.H - 1 && f.x % 2 ? ramps.dough[2] : pelt('dough', 4, f, {strokes: .2}),
  neckband: f => grain('scarlet', f.side === 4 ? 4 : 3, f, .24),
  bell: f => ramps.gold[f.side === 4 ? 5 : f.side < 4 && f.y ? f.x ? 3 : 0 : 4],
  collar(f) {
   const {x, y, W, H, side} = f, back = side === 0 ? x : side === 2 ? W - 1 - x : side === 4 ? y : side === 3 ? 0 : 9
   return back < 1 + jag(side === 4 ? x : y, 1, side) ? fur(2, f) : pelt('dough', side === 1 ? 5 : 4, f, {strokes: .2, edges: false})
  },
  fluff(f) {
   const {x, y, H, side} = f
   if (side === 4 || side < 4 && y < 1 + jag(x, 1, side)) return fur(2, f)
   return side < 4 && y >= H - 1 && x % 2 ? ramps.dough[2] : pelt('dough', 4, f, {strokes: .16})
  },
  nub: f => f.side === 3 || f.side === 5 ? pelt('dough', 4, f) : fur(2, f),
  sock: f => pelt('dough', 4, f),
  paw(f) {
   if (f.side === 1 && f.y === f.H - 1 && (f.x === 1 || f.x === 2)) return ramps.dough[3]
   // Sole: two toe pads and one broad pad.
   if (f.side === 5) return f.x % 3 && f.y > 2 && f.y < f.H - 1 || f.y === 1 && f.x % 3 === 0 ? ramps.pink[1] : ramps.dough[3]
   return pelt('dough', 5, f, {strokes: .1})
  },
  // White blaze from the crown to the muzzle, orange on both sides.
  face(f) {
   const {x, y, W, H, side} = f
   if (center(f) < 1 && (side === 1 || side === 4 && y > 1)) return pelt('dough', 5, f, {edges: false})
   if (side === 1 && y === 0 && (x === 1 || x === W - 2)) return fawn[4]
   return fur(2, f)
  },
  lid_fur: f => fawn[f.y ? 1 : 2],
  cheek: f => f.side === 4 || f.side < 4 && f.y < 2 + jag(f.x, 1, f.side) ? fur(2, f) : pelt('dough', 4, f, {edges: false}),
  wedge(f) {
   const {x, y, W, side} = f
   if (side === 5 || side < 4 && y > 0 || (side === 1 || side === 4) && center(f) < 2) return pelt('dough', 5, f, {edges: false})
   return fur(2, f)
  },
  muzzle: f => pelt('dough', 5, f, {edges: false, strokes: .1}),
  nose: f => ramps.ink[f.side === 4 ? 2 : 0],
  chin: f => f.side === 4 ? ramps.pink[(f.x + f.y) % 3 ? 1 : 2] : ramps.dough[f.x % 2 ? 3 : 2],
  bead: f => f.side === 1 ? ramps.ink[f.y === 0 && f.x === 0 ? 5 : f.y === 0 ? 1 : 0] : ramps.ink[0],
  ear(f) {
   if (f.side === 1) return f.x > 0 && f.x < f.W - 1 ? ramps.pink[f.y > 1 ? 2 : 3] : fawn[2]
   return fur(f.side === 3 ? 1 : 2, f, {strokes: .06})
  },
  eartip: f => fawn[f.side === 4 ? 3 : f.side === 3 ? 1 : 2],
  girth: f => grain('jade', f.side === 5 ? 1 : 2, f, .24),
  buckle: f => rim(f) === 0 ? ramps.gold[4] : ramps.gold[1],
  cloth: f => f.side === 4 && rim(f) < 1 ? grain('gold', 3, f, .2) : grain('jade', 3, f, .24),
  flap(f) {
   if (f.side < 4 && f.y === f.H - 1) return ramps.gold[f.x % 2 ? 4 : 3]
   return grain('jade', f.side === 3 ? 2 : 3, f, .24)
  },
  // Enamel panel: dark lacquer corners, a scarlet field, a lit upper edge.
  panel(f) {
   if (f.side > 3) return grain('scarlet', 1, f, .2)
   if (f.x === 0 || f.x === f.W - 1) return ramps.scarlet[f.y ? 1 : 2]
   return grain('scarlet', f.y ? 3 : 4, f, .24)
  },
  band: f => grain('gold', f.side === 4 ? 3 : f.side === 5 ? 1 : 2, f, .2),
  lid(f) {
   if (f.side < 4) return grain('gold', 2, f, .2)
   if (f.side === 5) return grain('gold', 1, f, .2)
   return rim(f) === 0 && (f.x + f.y) % 4 === 0 ? ramps.gold[5] : grain('scarlet', 4, f, .24)
  },
  ribbon_z: f => ramps.gold[f.y % 4 === 3 ? 3 : 4],
  ribbon_x: f => ramps.gold[(f.side < 4 ? f.y : f.x) % 4 === 3 ? 3 : 4],
  knot: f => ramps.gold[f.y ? 2 : 3],
  // A puffed loop: lit crown, a fold toward the knot.
  loop: f => ramps.gold[f.y === 0 ? 5 : rim(f) ? 2 : f.y === f.H - 1 ? 3 : 4],
  streamer: f => ramps.gold[f.y % 3 ? 4 : 3],
  tray: f => f.side === 4 && rim(f) === 0 ? grain('gold', 3, f, .2) : grain('ink', f.side === 4 ? 1 : 3, f, .24),
  // Scalloped baked crust and a pressed blossom on the lid.
  crust(f) {
   if (f.side < 4) return ramps.bay[f.x % 2 ? 5 : f.y ? 3 : 4]
   return grain('bay', f.side === 4 ? 5 : 3, f, .24)
  },
  seal: f => f.side === 4 ? blossom(f.x, f.y, f.W, f.H) ? ramps.gold[4] : ramps.bay[5] : ramps.bay[f.x % 2 ? 5 : 4]
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .4, loop: true, pace: true},
   {key: 'beg', length: 3.2, gesture: true}, hit(.5), death(2.4)
  ],
  dangles: {
   ear_right: {hz: 4.2, fade: .26, limit: 24, gain: 1.5}, ear_left: {hz: 4.2, fade: .26, limit: 24, gain: 1.5},
   eartip_right: {hz: 5, fade: .26, limit: 20, gain: 1.4}, eartip_left: {hz: 5, fade: .26, limit: 20, gain: 1.4},
   tail: {hz: 4, fade: .3, limit: 24}, bell: {hz: 3, fade: .16, hang: true, limit: [24, 4, 24]},
   streamer_right: {hz: 3.2, fade: .2, limit: [22, 3, 16], gain: 1.4}, streamer_left: {hz: 2.9, fade: .2, limit: [22, 3, 16], gain: 1.4}
  },
  idle(p, u, t) {
   // Looks around, then checks over its shoulder that the cake is still there.
   const shift = wave(u, .1), look = hold(u, .06, .13, .34, .42), back = hold(u, .52, .6, .8, .88)
   p.move('heart', .4 * shift, -.25 * breath(2 * u) - .15)
   p.turn('heart', .5 * wave(u, .3), 1.2 * shift - 2 * back, .8 * shift)
   p.turn('head', 1.5 * wave(u, .05, 2) + 6 * back, 18 * look - 28 * back, 7 * hold(u, .16, .22, .3, .36) - 3 * back)
   p.move('head', 0, .7 * back)
   // The whole rump wags, because the tail alone is too short.
   const happy = hold(u, .56, .62, .8, .88)
   wag(p, u, 24 * happy, 14)
   p.turn('rump', 0, 4 * happy * wave(u, .1, 14))
   p.turn('ear_left', 0, 0, 14 * bounce(u, .24, .03))
   p.turn('ear_right', 0, 0, -14 * bounce(u, .46, .03))
   p.blink(t, .6, 2, 3.6)
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .3 * wave(u, .25), bob(u, .4) - .1)
   p.turn('heart', 1.2 * wave(u, .1, 2), 2.5 * wave(u, .2), 2.5 * wave(u, .25))
   p.turn('head', -1.6 * wave(u, .18, 2) + 2, -3 * wave(u, .25), -2 * wave(u, .3))
   p.turn('rump', 0, 5 * wave(u, .3), 5 * wave(u, .25))
   p.turn('parcel', 1.2 * wave(u, .2, 2), 0, 1.4 * wave(u, .35))
   p.move('cake', 0, .4 * breath(2 * u + .2))
   p.turn('tail', 0, 14 * wave(u, .1))
   p.turn('jaw', -8 - 3 * wave(u, .1, 2))
   gait(p, u, {travel: 4, rise: 1.1, duty: .5, peel: 16, toe: 8})
  },
  // Dips, sits back until the rump meets the floor, rolls up over it and paddles with the front paws, then drops onto four feet.
  beg(p, u, t) {
   const up = hold(u, .09, .25, .7, .79), over = bounce(u, .27, .05), dip = bounce(u, .06, .05), land = bounce(u, .82, .045)
   const paddle = hold(u, .26, .32, .62, .69) * wave(u, 0, 8), angle = 60 * up + 5 * over - 4 * dip - 4 * land
   // The lower edge of the rump lies 11.9 behind and 2.8 below the heart. Once it touches the floor it stays on its spot.
   const a = angle * PI / 180, touch = 11.9 * sin(a) + 2.8 * cos(a) - 8
   p.turn('heart', angle, 0, 2 * paddle)
   p.move('heart', 0, max(0, touch) - 1.1 * dip - 1.3 * land, max(0, 10 - 11.9 * cos(a) + 2.8 * sin(a)))
   p.turn('head', -46 * up - 4 * over + 5 * land, 0, 10 * hold(u, .36, .42, .5, .56) - 3 * paddle)
   p.move('head', 0, 1.2 * up, -1.7 * up)
   p.turn('parcel', -4 * up)
   p.move('cake', 0, 1.1 * bounce(u, .85, .035))
   p.turn('jaw', -12 * up)
   wag(p, u, 20 * up, 12)
   p.blink(t, 1.5, 2.65)
   // The hind feet shuffle forward and apart to make room for the belly.
   const apart = hold(u, .15, .23, .72, .8), step = bounce(u, .19, .04) + bounce(u, .76, .04)
   stand(p, four, Object.fromEntries(sides.map(s => ['leg_rear_' + side(s), {x: 1.4 * s * apart, y: .8 * step, z: -2.4 * apart}])))
   // The front paws leave the floor a moment after the chest rises and reach for it before the chest is down.
   const free = hold(u, .13, .25, .69, .765)
   for (const s of sides) {
    const right = side(s)
    p.ease('leg_front_' + right, free, 6 + 18 * s * paddle)
    p.ease('shin_front_' + right, free, -40 + 16 * s * paddle)
    p.ease('paw_front_' + right, free, -30)
   }
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.4, drop: 1.1})
   p.turn('parcel', -4 * k, 0, 4 * k)
   p.move('cake', 0, max(0, k))
   for (const s of sides) p.turn('ear_' + side(s), -22 * k)
   p.turn('tail', -20 * k)
   p.turn('jaw', -10 * k)
  },
  death(p, u) {
   const {shock, rest} = collapse(p, u, {height: 8, roll: 84, sag: 1.3})
   for (const s of sides) p.turn('ear_' + side(s), -18 * shock - 8 * rest)
   p.turn('tail', -10 * rest)
   // The hind leg under the body slips out sideways instead of folding into the rump.
   const slip = hold(u, .2, .3, .36, .47)
   p.turn('leg_rear_left', 0, 0, 14 * slip)
   p.turn('shin_rear_left', -12 * slip)
   p.turn('jaw', -12 * smooth((u - .46) / .1) + 4 * rest)
  }
 }
}
