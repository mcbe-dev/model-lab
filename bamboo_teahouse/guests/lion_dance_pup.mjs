import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death, four, wag} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob, leap} from '../gait.mjs'
import {ramps, grain, pelt, jag, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math
const panels = [.35, 4.3, 8.1]
const glass = ['7f9fb4', 'b4d0da']
// Cloud swirl on the temples, read from the front edge backward: gold line, jade filling.
const swirl = ['..gggg.', '.gjjjjg', 'gjjggjg', 'gjg.gjg', 'gjjgjjg', '.gggggg']

// One texel of a row of scallops, each four texels wide and four deep: a solid band that ends in round gold edges.
// Null leaves the cloth bare.
function scallop(x, y, name, edge) {
 const inner = x % 4 === 1 || x % 4 === 2
 if (y > 3 || y === 3 && !inner) return null
 return y === 3 || y === 2 && !inner ? edge : ramps[name][y ? 3 : 4]
}
// White costume fur: short strokes and a broken, darker hem.
const fur = f => f.side < 4 && f.y === f.H - 1 && f.H > 1 ? ramps.linen[hash(f.x, f.side, f.W) > .55 ? 2 : 3] : pelt('linen', 4, f, {strokes: .12})
const silk = f => grain('scarlet', f.side === 4 ? 4 : 3, f, .16)
const stripe = n => n % 4 < 2 ? 'gold' : 'jade'

// The lids are jade visors that swing down over the goggles.
function shut(p, left, right = left) {
 p.turn('eyelid_left', -88 * left)
 p.turn('eyelid_right', -88 * right)
}

const blinks = (t, ...seconds) => seconds.reduce((sum, at) => max(sum, bounce(t, at, .09)), 0)

export default {
 id: 'lion_dance_pup',
 story: 'A puppy who found the lion dance head after the new year parade and never gave it back. It shakes the mane, snaps the jaw and expects applause.',
 role: 'Juvenile', health: 12, collision: {width: .85, height: 1.6}, yaw: .55, pitch: .2,
 build({bone, box}) {
  // The pup itself: a small cream body that shows only below the cape.
  bone('heart', 0, 8, 2.6, null)
  box('pup', 0, 8.7, -.9, 5, 4, 6)
  box('pup', 0, 8, 5, 4, 4, 7)
  // Cape: three humps of red cloth, fur hoops over the seams and a scaled ridge along the spine.
  box('cape', 0, 11, -.6, 10, 3, 5)
  box('hoop', 0, 10.9, 2.1, 11, 4, 1)
  box('cape', 0, 10.7, 4.5, 9, 3, 5)
  box('hoop', 0, 10.5, 6.2, 11, 4, 1)
  box('cape', 0, 10.2, 8.2, 8, 3, 4, {pitch: -10})
  box('ridge', 0, 12.8, 3.4, 2, 1, 12, {pitch: -4})
  for (const [i, z] of panels.entries()) for (const s of sides) {
   bone('hem_' + side(s) + '_' + i, s * 5, 10.8, z)
   box('panel', s * (i === 1 ? 6.2 : 5.9), 7.6, z, 1, 7, 4, {roll: s * 13})
  }
  bone('hem_rear', 0, 10.4, 10.2)
  box('panel', 0, 7.4, 11, 8, 7, 1, {pitch: 12})

  // Lion head: papier-mache shell with a domed forehead, open at the mouth.
  bone('head', 0, 11.5, -3.4)
  box('mask', 0, 17.7, -7.8, 12, 8, 9)
  box('dome', 0, 22.6, -7.6, 10, 3, 8)
  box('dome', 0, 24.5, -7.3, 7, 1, 5)
  box('brow', 0, 21.4, -12.5, 9, 4, 2)
  box('nape', 0, 17.4, -2.9, 10, 9, 3, {pitch: -6})
  box('nape', 0, 13, -1.9, 9, 5, 3, {pitch: -20})
  // Mirror: gold frame with stepped corners.
  box('mirror', 0, 22.3, -13.4, 5, 3, 2)
  box('mirror', 0, 22.3, -13.05, 3, 5, 2)
  // Goggle eyes in stepped gold rings.
  for (const s of sides) {
   box('goggle', s * 3.5, 17, -12.7, 6, 4, 3)
   box('goggle', s * 3.5, 17, -12.35, 4, 6, 3)
  }
  // Nose: a ridge between the eyes that ends in a broad tip with two round nostrils.
  box('bridge', 0, 17.3, -13.6, 2, 4, 2)
  box('nose', 0, 14, -14.6, 4, 3, 3)
  for (const s of sides) box('nostril', s * 2.8, 14.1, -14.2, 2, 2, 3)
  box('lip', 0, 12.3, -12.9, 11, 2, 3)
  // Fur in tufts: brows, a band over the mouth, cheeks and a mane that stands off the back edge of the shell.
  for (const s of sides) {
   box('wall', s * 4.7, 11.4, -6.3, 2, 5, 5)
   box('fluff', s * 4.8, 21.9, -13, 4, 2, 2, {roll: s * 24})
   box('lip', s * 5.5, 12.9, -8.6, 2, 2, 7, {pitch: 6})
   box('cheek', s * 6, 14, -11.1, 3, 3, 3, {roll: s * 18})
   box('mane', s * 5.6, 22.8, -4, 4, 3, 3, {yaw: s * 14, roll: s * 48})
   box('mane', s * 6.8, 18.8, -3.8, 4, 3, 3, {yaw: s * 18, roll: s * 16})
   box('mane', s * 6.7, 15.2, -3.5, 4, 3, 3, {yaw: s * 22, roll: -s * 8})
   box('mane', s * 5.9, 11.9, -3.2, 3, 3, 3, {yaw: s * 24, roll: -s * 30})
  }
  box('mane', 0, 24, -4, 5, 3, 3, {pitch: 14})
  box('gold', 0, 25.2, -7, 3, 1, 3)
  box('horn', 0, 26.4, -6.8, 2, 2, 2)
  box('horn', 0, 27.7, -6.6, 1, 1, 1)
  // The pup looks out through the mouth.
  bone('pup', 0, 11, -5, 'head')
  box('face', 0, 10.2, -6.4, 7, 6, 3)
  box('muzzle', 0, 9.4, -10.1, 4, 3, 4)
  box('snout', 0, 10.3, -12.3, 2, 1, 1)
  box('tongue', 0, 8.4, -12.4, 2, 1, 2, {pitch: -14})
  for (const s of sides) {
   const right = side(s)
   bone('eyelid_' + right, s * 3.5, 17, -12.4, 'head')
   box('lid', s * 3.7, 20.1, -12.6, 6, 2, 5, {roll: -s * 5})
   bone('ear_' + right, s * 5, 21.4, -7.2, 'head')
   box('ear', s * 6.5, 23, -7.2, 3, 4, 2, {roll: -s * 40})
   bone('pompom_' + right, s * 3.8, 23.4, -9.8, 'head')
   box('spring', s * 4.2, 24.6, -9.9, 1, 2, 1, {roll: -s * 14})
   box('pompom', s * 4.7, 26.4, -10.1, 3, 3, 3)
   box('pompom', s * 4.7, 26.4, -10.1, 3, 3, 3, {pitch: 45, roll: 45})
  }
  // Hinged jaw with a fur lip and a beard. It stands ajar at rest.
  bone('jaw', 0, 10, -5.2, 'head')
  box('jaw', 0, 7.7, -9, 8, 2, 8, {pitch: -10})
  box('jawlip', 0, 7.4, -13, 10, 2, 2, {pitch: -10})
  bone('beard', 0, 6.8, -13, 'jaw')
  box('beard', 0, 5.4, -13.3, 6, 3, 2)
  box('beard', 0, 3.6, -13.2, 3, 2, 1)

  for (const s of sides) {
   // The legs stand beside the body, so no swing can sink them deeper into it. Elbow and hock fold backward.
   const right = side(s)
   bone('leg_front_' + right, s * 3.4, 8.6, -1.4)
   box('trouser', s * 3.8, 7.4, -1.4, 3, 4, 4)
   bone('shin_front_' + right, s * 3.4, 5.8, -.7, 'leg_front_' + right)
   box('stocking', s * 3.4, 4.6, -1.3, 3, 4, 3)
   box('cuff', s * 3.6, 2.6, -1.5, 4, 2, 4)
   bone('paw_front_' + right, s * 3.4, 1.7, -1.7, 'shin_front_' + right)
   box('paw', s * 3.4, 1, -2.4, 3, 2, 4)
   bone('leg_rear_' + right, s * 3.4, 8.4, 6.4)
   box('trouser', s * 3.75, 7.55, 6.8, 3, 4, 5)
   bone('shin_rear_' + right, s * 3.4, 5.7, 7.8, 'leg_rear_' + right)
   box('stocking', s * 3.4, 4.6, 7.5, 3, 4, 3)
   box('cuff', s * 3.6, 2.6, 7.3, 4, 2, 4)
   bone('paw_rear_' + right, s * 3.4, 1.7, 7, 'shin_rear_' + right)
   box('paw', s * 3.4, 1, 6.3, 3, 2, 4)
  }

  // Costume tail: a red sleeve that ends in a brush of fur, white at the root and jade at the tip.
  bone('tail_0', 0, 11, 9.6)
  box('sleeve', 0, 12.6, 10.6, 3, 4, 3, {pitch: -24})
  bone('tail_1', 0, 14.2, 11.4, 'tail_0')
  box('brush', 0, 15.6, 11.6, 4, 4, 4, {pitch: -8})
  bone('tail_2', 0, 17.4, 11.6, 'tail_1')
  box('tuft', 0, 18.6, 11.4, 3, 4, 3, {pitch: 16})
 },
 coats: {
  pup: f => pelt('dough', 3, f),
  face: f => f.side < 4 && f.y < 1 + jag(f.x, 1, f.side) || f.side === 3 ? ramps.dough[f.x % 3 ? 1 : 0] : pelt('dough', 3, f),
  // Cream sides, a light blaze in the middle and a dark line from the nose down to the tongue.
  muzzle: f => f.side === 1 && f.y && center(f) < 1 ? ramps.dough[f.y > 1 ? 0 : 5] : pelt('dough', f.side === 4 && center(f) < 1 ? 4 : 3, f, {strokes: .1}),
  snout: f => ramps.ink[f.side === 4 ? 2 : 0],
  tongue: f => ramps.pink[f.side === 4 ? 3 : 2],
  // Cape: gold scallops along the shoulders, a gold cord where the cloth turns down.
  cape(f) {
   const {x, W, side} = f
   if (side === 5) return grain('scarlet', 1, f, .2)
   if (side === 4) return x === 0 || x === W - 1 ? ramps.gold[3] : silk(f)
   return f.y && scallop(x, f.y + 1, 'gold', ramps.scarlet[1]) || silk(f)
  },
  nape(f) {
   const {y, side} = f
   if (side !== 3) return silk(f)
   if (center(f) < 1) return ramps[stripe(y)][y % 2 ? 3 : 4]
   return y && scallop(Math.floor(center(f)) + 3, (y - 1) % 5, 'jade', ramps.gold[3]) || silk(f)
  },
  ridge: f => ramps[stripe(f.side === 0 || f.side === 2 ? f.x : f.y)][f.side === 4 ? 4 : 3],
  // Every panel of the hem carries one big jade scallop and ends in a gold fringe.
  panel(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return ramps.gold[1]
   if (y >= H - 2) return ramps.gold[(x % 2 ? 2 : 4) - (y === H - 1 ? 1 : 0)]
   if (side === 4 || y === 0) return ramps.scarlet[4]
   return W > 1 && scallop(x, y - 1, 'jade', ramps.gold[4]) || ramps.scarlet[W > 1 ? 1 : 3]
  },
  hoop: f => fur(f),
  mask(f) {
   const {x, y, W, side} = f
   const mark = (side === 0 || side === 2) && swirl[y - 1]?.[(side ? x : W - 1 - x) - 1]
   return mark === 'g' ? ramps.gold[4] : mark === 'j' ? ramps.jade[y < 3 ? 4 : 3] : silk(f)
  },
  dome(f) {
   const {x, y, H, side} = f
   if (side === 4 && center(f) < 1) return ramps[stripe(y)][4]
   if (side < 4 && y === H - 1 && H > 1) return ramps.gold[x % 3 ? 3 : 4]
   return silk(f)
  },
  brow: silk,
  gold: f => grain('gold', f.side === 4 ? 4 : f.side === 5 ? 2 : 3, f, .2),
  mirror(f) {
   const {x, y, W, H, side} = f, across = W > H ? x - 1 : x, down = W > H ? y : y - 1
   if (side !== 1 || across < 0 || across > 2 || down < 0 || down > 2) return grain('gold', side === 4 ? 5 : 4, f, .16)
   return across + down === 2 ? ramps.linen[5] : glass[across + down < 2 ? 1 : 0]
  },
  // Painted goggles: gold ring, white ball, black pupil with one light.
  goggle(f) {
   const {x, y, W, H, side} = f, across = W > H ? x - 1 : x, down = W > H ? y : y - 1
   if (side !== 1 || across < 0 || across > 3 || down < 0 || down > 3) return grain('gold', side === 4 ? 4 : side === 5 ? 2 : 3, f, .16)
   if (across > 0 && across < 3 && down > 0 && down < 3) return ramps.ink[across === 1 && down === 1 ? 5 : down === 1 ? 1 : 0]
   return ramps.linen[down ? 5 : 3]
  },
  lid(f) {
   if (f.side === 5 || f.side < 4 && f.y === f.H - 1) return f.side === 5 ? grain('gold', 2, f) : ramps.gold[4]
   return grain('jade', f.side === 4 ? 5 : 4, f, .2)
  },
  bridge: f => f.side === 1 ? ramps.gold[f.y % 2 ? 3 : 4] : silk(f),
  nose: f => f.side === 1 && f.y === 0 ? ramps.jade[5] : grain('jade', f.side === 4 ? 5 : 3, f, .2),
  nostril: f => f.side === 1 ? f.y ? ramps.ink[1] : ramps.jade[4] : grain('jade', f.side === 4 ? 4 : 2, f, .2),
  lip: fur,
  cheek: fur,
  mane: fur,
  fluff: fur,
  beard: fur,
  // Fur ring on a gold cord.
  cuff: f => f.side < 4 && !f.y ? ramps.gold[f.x % 3 ? 3 : 4] : fur(f),
  // The lower lip: fur on a lacquered edge with a gold cord.
  jawlip: f => f.side === 5 ? grain('scarlet', 1, f) : f.side < 4 && f.y ? ramps.gold[f.x % 3 ? 3 : 4] : fur(f),
  wall: f => grain('scarlet', 2, f, .2),
  horn: f => ramps.gold[f.side === 4 ? 5 : f.y % 2 ? 3 : 4],
  ear: f => f.side === 1 && f.x === 1 && f.y ? ramps.pink[f.y > 1 ? 2 : 3] : fur(f),
  spring: f => f.side < 4 ? ramps.iron[f.y % 2 ? 1 : 3] : ramps.iron[3],
  pompom: f => pelt('jade', 4, f, {strokes: .4, long: 2}),
  jaw: f => f.side === 4 ? ramps.pink[(f.x + f.y) % 3 ? 1 : 2] : grain('scarlet', 2, f, .3),
  trouser: f => grain('scarlet', 2, f, .2),
  stocking: f => f.side < 4 && f.y % 2 ? ramps.gold[2] : grain('scarlet', 3, f, .2),
  paw(f) {
   if (f.side === 1 && f.y === f.H - 1 && f.x === 1) return ramps.dough[1]
   return f.side === 5 ? ramps.hide[2 + (f.x + f.y) % 2] : pelt('dough', 3, f, {strokes: .1})
  },
  sleeve: f => f.y % 3 === 1 ? ramps.gold[3] : grain('scarlet', 3, f, .2),
  brush: f => f.side === 4 || f.side < 4 && f.y < 1 + jag(f.x, 1, f.side) ? pelt('jade', 4, f) : fur(f),
  tuft: f => pelt('jade', 4, f, {strokes: .4, long: 2})
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .6, loop: true, pace: true},
   {key: 'shake', length: 3.6, gesture: true}, hit(.5), death(2.6)
  ],
  dangles: {
   pompom_left: {hz: 3.2, fade: .14, limit: 30, gain: 1.6}, pompom_right: {hz: 3.5, fade: .14, limit: 30, gain: 1.6},
   beard: {hz: 2, fade: .22, limit: [24, 16, 18], gain: 1.3},
   ear_left: {hz: 4.4, fade: .28, limit: 24, gain: 1.4}, ear_right: {hz: 4.1, fade: .28, limit: 24, gain: 1.4},
   ...Object.fromEntries(panels.flatMap((z, i) => sides.map(s => ['hem_' + side(s) + '_' + i, {hz: 2.1 + .2 * i, fade: .24, limit: [16, 16, 12], gain: 1.3}]))),
   hem_rear: {hz: 2.2, fade: .24, limit: [12, 16, 12], gain: 1.3},
   tail_1: {hz: 2.8, fade: .26, limit: 26}, tail_2: {hz: 3.2, fade: .24, limit: 30}
  },
  idle(p, u, t) {
   const shift = wave(u, .1), look = hold(u, .08, .15, .36, .44), back = hold(u, .56, .63, .82, .9), peek = hold(u, .2, .26, .34, .4) + .8 * hold(u, .66, .7, .76, .82)
   p.move('heart', .45 * shift, -.3 * breath(2 * u) - .2)
   p.turn('heart', .5 * wave(u, .3), 1.2 * shift, .9 * shift)
   p.turn('head', 1.5 * wave(u, .05, 2) + 3 * peek, 12 * look - 10 * back, 6 * hold(u, .16, .24, .34, .42) - 7 * hold(u, .62, .68, .8, .88))
   p.turn('jaw', 3 - 19 * peek)
   p.move('pup', 0, 0, -1.2 * peek)
   wag(p, u, 20 * hold(u, .62, .68, .8, .88), 12, 'tail_0')
   shut(p, blinks(t, .5, 2.05, 3.6), blinks(t, .5, 2.05, 2.3, 3.6))
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .3 * wave(u, .25), bob(u, 1.15) + .1)
   p.turn('heart', 2 * wave(u, .1, 2), 2 * wave(u, .2), 2 * wave(u, .25))
   p.turn('head', -3.6 * wave(u, .2, 2) + 2, -3 * wave(u, .25), -2.4 * wave(u, .3))
   p.turn('jaw', 2 - 8 * breath(2 * u))
   p.turn('tail_0', 4 * wave(u, .1, 2), 14 * wave(u, .05))
   for (const [name, rise] of [['front', 2.3], ['rear', 1.7]]) gait(p, u, {legs: four.filter(leg => leg.includes(name)), travel: 5.4, rise, duty: .46})
  },
  // Head up, mane shaken, three snaps of the jaw with fluttering lids, a hop, then a tilted head that waits for applause.
  shake(p, u, t) {
   const lift = hold(u, .06, .16, .5, .6), mane = hold(u, .1, .16, .28, .34), wait = hold(u, .74, .8, .93, .99)
   const {air, crouch} = leap(u, .58, .7), snap = bounce(u, .36, .035) + bounce(u, .43, .035) + bounce(u, .5, .035)
   p.move('heart', .4 * mane * wave(u, 0, 14), -.8 * bounce(u, .06, .06) + .5 * lift - 1.3 * crouch + 4 * air)
   p.turn('heart', 7 * lift + 5 * air, 0, 2 * mane * wave(u, .02, 14))
   p.turn('head', -8 * bounce(u, .05, .05) + 12 * lift - 4 * air, 0, 15 * mane * wave(u, 0, 14) + 14 * wait)
   p.turn('jaw', 6 - 32 * snap - 16 * wait - 8 * air)
   p.move('pup', 0, 0, -1.2 * max(snap, wait))
   p.turn('tail_0', -10 * lift)
   wag(p, u, 26 * (lift + wait), 16, 'tail_0')
   const flutter = hold(u, .3, .33, .52, .56) * breath(u * 24)
   shut(p, max(.85 * flutter, blinks(t, 3)))
   for (const leg of four) p.foot(leg, {y: 4 * air * (leg.includes('front') ? 1.15 : .9), pitch: -14 * air})
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.6, drop: 1.2})
   p.turn('jaw', -16 * k)
   shut(p, max(0, k))
   for (const s of sides) p.turn('ear_' + side(s), -20 * k)
   p.turn('tail_0', -20 * k)
  },
  death(p, u) {
   const {shock, rest} = collapse(p, u, {height: 8, roll: 84})
   p.turn('jaw', -14 * shock - 10 * rest)
   shut(p, .85 * smooth((u - .4) / .12))
   for (const name of ['tail_0', 'tail_1']) p.turn(name, -10 * rest)
   // The hem drapes over the flank on top and lies flat under the one below.
   for (const s of sides) for (const i of panels.keys()) p.turn('hem_' + side(s) + '_' + i, 0, 0, -s * 11 * rest)
  }
 }
}
