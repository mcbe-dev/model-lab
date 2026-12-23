import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, bounce, hit, death} from '../beats.mjs'
import {ramps, clamp, cluster, rim, gold, scarlet} from '../pigments.mjs'
import {blossom} from '../motifs.mjs'
import {stride, ring} from '../limbs.mjs'
import {bob, blow} from '../gait.mjs'
import {side} from '../../_build/sides.mjs'

const legs = sides.map(s => 'leg_' + side(s))
// A bird holds still while the floor runs back under it, then darts ahead: 1 is behind, -1 in front.
const darting = u => {
 const n = (u % 1 + 1) % 1
 return n < .36 ? 1 - 2 * smooth(n / .36) : (n - .36) / .32 - 1
}
const dough = tone => ramps.dough[clamp(tone, 5)]

// The pleats of the gathered top: a crease, two or three light texels, and the shaded turn into the next crease.
function pleat(at, gap) {
 const n = (at / gap % 1 + 1) % 1 * gap
 return n < 1 ? 2 : n > gap - 1 ? 4 : 5
}
// Four pleats a side run from the tip outward over the top face and down the flank below it. `turn` moves them a little
// further around on every layer, which makes the swirl.
function swirl({side, x, y, W, H}, turn) {
 const u = x + .5 - W / 2, v = y + .5 - H / 2
 const along = side < 4 ? u : Math.abs(u) > Math.abs(v) ? -v / Math.abs(u) * Math.sign(u) * W / 2 : u / v * W / 2
 return pleat(along + turn * W / 4, W / 4)
}

// Feet under a body that has left the floor by `height`: they stay down on tiptoe at first, then hang and paddle.
function paddle(p, height, swing) {
 const hang = smooth(height / 5)
 for (const s of sides) {
  const kick = s * swing * hang
  p.foot('leg_' + side(s), {y: Math.max(0, height - 4 * hang + 1.4 * Math.max(0, kick)), z: -2.6 * kick, pitch: -38 * hang + 16 * kick})
 }
}

export default {
 id: 'bao_chick',
 story: 'This chick hatched inside a warm steamer and still thinks it is a bun. The apron was a gift from the chef.',
 role: 'Juvenile', health: 10, collision: {width: .9, height: 1.5}, yaw: .42, pitch: .24,
 build({bone, box}) {
  bone('heart', 0, 6, 0, null)
  bone('bun', 0, 5, .5)
  box('bao:17.5', 0, 12, .8, 17, 11, 20)
  box('bao:16', 0, 12, .5, 22, 8, 13)
  box('bao:17', 0, 13.4, .6, 20, 7, 17)
  box('bao:7', 0, 6, .7, 15, 3, 15)
  box('fold:0', 0, 18, .7, 17, 2, 13)
  box('fold:0', 0, 18, .7, 13, 2, 17)
  box('fold:0', 0, 19.7, .7, 13, 2, 13, {yaw: 14})
  box('sash', 0, 9, .5, 23, 2, 14)
  box('sash', 0, 9, .8, 18, 2, 21)
  box('beak', 0, 14, -10.2, 4, 2, 4)
  for (const s of sides) box('pupil', s * 6, 15, -8.9, 3, 4, 1)
  bone('lids', 0, 15, -8.9, 'bun')
  for (const s of sides) box('lid', s * 6, 15, -7.7, 4, 5, 1)
  bone('jaw', 0, 13, -8.7, 'bun')
  box('beak', 0, 12.6, -9.9, 2, 1, 3)
  bone('bib', 0, 11.4, -9.4, 'bun')
  box('smock:top', 0, 8.4, -9.6, 11, 6, 1)
  box('smock:hem', 0, 4.4, -9.6, 7, 2, 1)
  bone('bow', 0, 9, 11, 'bun')
  box('ribbon', 0, 9, 11.6, 3, 3, 2)
  for (const s of sides) box('ribbon', s * 3.4, 10, 11.6, 5, 3, 2, {roll: s * -20})
  for (const s of sides) {
   bone('ribbon_' + side(s), s * .8, 8.4, 11.7, 'bow')
   box('ribbon', s * 1.6, 6, 11.7, 2, 5, 1, {roll: s * 14})
  }
  bone('knot', 0, 20.4, .7, 'bun')
  box('fold:0', 0, 21.3, .7, 8, 2, 8, {yaw: 36})
  bone('curl', 0, 22, .7, 'knot')
  box('twist', .2, 23, .7, 4, 3, 4, {yaw: 62, roll: -8})
  box('twist', 1.1, 25, .7, 2, 2, 2, {yaw: 20, roll: -34})
  bone('tail', 0, 15, 10, 'bun')
  box('plume', 0, 16.6, 11, 3, 5, 2, {pitch: 26})
  for (const s of sides) box('plume', s * 2.4, 15.6, 11.4, 3, 4, 2, {pitch: 46, roll: s * -28})
  for (const s of sides) {
   const name = side(s), pivot = [s * 9.5, 15, 0]
   bone('wing_' + name, ...pivot, 'bun')
   box('wing', s * 10.4, 13, 0, 3, 5, 7, {pitch: -24, roll: s * 15, pivot})
   bone('tip_' + name, s * 11.6, 11, 1, 'wing_' + name)
   box('plume', s * 10.5, 9.8, -1.7, 2, 4, 3, {pitch: -24, roll: s * 18, pivot})
   box('plume', s * 10.5, 9, 1.3, 2, 5, 3, {pitch: -24, roll: s * 18, pivot})
   // The hip and the fluffy thigh stay inside the belly. The hock behind them folds the shank when the foot comes up.
   bone('leg_' + name, s * 4.5, 7.5, 0)
   box('thigh', s * 4.5, 6, .6, 3, 4, 3)
   bone('shin_' + name, s * 4.5, 4.6, 1.4, 'leg_' + name)
   box('shank', s * 4.5, 3.3, .85, 2, 5, 2, {pitch: -10})
   bone('foot_' + name, s * 4.5, 1, .5, 'shin_' + name)
   box('toe', s * 4.5, .5, -1, 2, 1, 9)
   for (const t of sides) box('toe', s * 4.5 + t * 1.9, .5, -2, 2, 1, 5, {yaw: t * -28})
  }
 },
 coats: {
  // `top` is the height of the upper edge of the box, so that the warm shade below runs on from layer to layer.
  bao(f, top) {
   const {x, y, W, H, side} = f, n = cluster(x, y, W, H, side * 3, 3), u = x + .5 - W / 2, X = Math.abs(u)
   if (side === 4) return dough(n > .7 ? 4 : 5)
   if (side === 5) return dough(rim(f) < 2 ? 3 : x % 4 === 1 || y % 4 === 1 ? 2 : 4)
   if (side === 1 && W === 17 && X > 5 && (y === 5 || y === 6)) return ramps.pink[X > 7 ? 4 : 3]
   const h = top - y, crease = pleat(u, 17 / 4)
   if (crease < 5 && h > (side === 1 ? 16.6 : 15.4 - 3 * cluster(x / 4, 0, W, side))) return dough(crease + 1)
   return dough((h < 7 ? 3 : h < 9 ? 4 : 5) - (n < .2 ? 1 : 0))
  },
  fold: (f, turn) => dough(f.side === 5 ? rim(f) < 1 ? 2 : 3 : swirl(f, +turn)),
  twist({x, y, H, side}) {
   if (side === 5) return dough(x < 2 ? 2 : 3)
   if (side === 4) return dough(x + y < 3 ? 4 : 5)
   return dough((x + y) % 4 === 3 ? 3 : y === H - 1 ? 4 : 5)
  },
  // Two rows of round feathers, set off against each other, end above the long quills of the tip.
  wing({x, y, side}) {
   if (side === 4) return dough(x === 1 ? 5 : 4)
   if (side === 5) return dough(y % 3 ? 3 : 2)
   if (y === 2) return dough(x % 3 ? 4 : 3)
   return dough(y < 4 ? 5 : x % 3 === 1 ? 3 : 4)
  },
  plume({x, y, W, H, side}) {
   if (side === 5) return ramps.gold[4]
   return y === H - 1 ? ramps.gold[4] : y === H - 2 ? ramps.gold[5] : dough(x === W - 1 ? 4 : 5)
  },
  // Two boxes make one bib with round lower corners: the gold hem follows the outline over both.
  smock(f, part) {
   const {x, y, W, H, side} = f, hem = part === 'hem'
   if (side !== 1) return gold(f)
   if (x === 0 || x === W - 1 || (hem ? y === H - 1 : y === 0 || y === H - 1 && (x < 2 || x > W - 3))) return gold(f)
   return blossom(x, hem ? y + 4 : y - 2, W, 5) ? ramps.dough[5] : scarlet(f)
  },
  sash: scarlet,
  ribbon: f => f.side === 3 && f.H > 3 && f.y === f.H - 1 ? gold(f) : scarlet(f),
  pupil({x, y, W, H}) {
   if (y === 0 && x === W - 1) return ramps.linen[5]
   return ramps.ink[y === H - 1 ? 3 : x === 0 && y === H - 2 ? 2 : 0]
  },
  // One row of lashes that hangs in the middle: a chick that sleeps, or one that squeezes its eyes shut.
  lid({x, y, side}) {
   if (side !== 1) return dough(y ? 4 : 3)
   return y === (x % 3 ? 3 : 2) ? ramps.ink[1] : dough(y ? 5 : 4)
  },
  beak: ({x, y, side}) => ramps.orange[side === 4 ? (x === 1 ? 4 : 3) : side === 5 ? x % 2 : y === 0 ? 3 : 2],
  thigh: ({x, y}) => dough(y < 2 || x === 1 ? 4 : 3),
  shank: ({y}) => ramps.orange[y % 2 ? 1 : 2],
  toe({x, y, side}) {
   if (side > 3) return ramps.orange[y % 3 === 2 ? 1 : side === 5 ? 0 : 3]
   return ramps.orange[side === 1 ? 1 : 2]
  }
 },
 motion: {
  dangles: {
   knot: {hz: 3.4, fade: .25, limit: 9}, curl: {hz: 4.5, fade: .2, limit: 26}, tail: {hz: 5, fade: .35, limit: 18},
   bib: {hz: 2.6, fade: .4, hang: true, limit: [28, 1, 6]},
   ribbon_right: {hz: 2.3, fade: .25, hang: true, limit: [2, 40, 16]}, ribbon_left: {hz: 2.8, fade: .25, hang: true, limit: [2, 40, 16]}
  },
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .6, loop: true, pace: true},
   {key: 'flutter', length: 2.2, gesture: true}, hit(), death(2.4)
  ],
  // It cocks its head and lifts a foot, looks the other way and peeps, then fluffs itself up. In between it only breathes.
  idle(p, u, t) {
   const air = breath(2 * u), cock = hold(t, .5, .64, 1.2, 1.32), look = hold(t, 1.2, 1.34, 1.95, 2.1)
   const fluff = hold(t, 2.4, 2.55, 2.8, 3.1), shiver = hold(t, 2.42, 2.5, 2.75, 2.92) * wave(t, 2.42 * 6, 6)
   const peep = bounce(t, 1.52, .1) + bounce(t, 1.74, .1)
   p.move('heart', -1.1 * cock + .5 * look, .6 * peep - .5 * hold(t, 2.25, 2.4, 2.45, 2.55))
   p.turn('heart', 5 * peep - 3 * cock, 9 * cock - 17 * look + 4 * shiver, 12 * cock - 6 * look)
   p.grow('bun', 1 + .014 * air + .05 * fluff, 1 + .018 * air + .03 * fluff, 1 + .014 * air + .05 * fluff)
   for (const s of sides) {
    p.turn('wing_' + side(s), 0, 0, s * (3 * air + 12 * fluff + 18 * shiver) + 14 * (s > 0 ? cock : 0) - 6 * (s < 0 ? look : 0))
    p.turn('tip_' + side(s), 0, 0, s * 12 * shiver)
   }
   p.turn('tail', 10 * fluff + 12 * peep, 14 * shiver)
   p.turn('jaw', -22 * peep)
   p.foot('leg_left', {y: 1.3 * cock, pitch: -12 * cock})
   p.foot('leg_right')
   p.blink(t, .55, 1.25, 2.45, 3.3)
  },
  // The left foot lands at 0, the right one half a cycle later. The body waits, then darts after the foot that landed.
  walk(p, u) {
   const lean = wave(u, .03), dart = darting(2 * u + .2)
   p.move('heart', .9 * lean, .9 + bob(u - .06, .6), 1.9 * dart)
   p.turn('heart', -4 - 4 * dart, 6 * wave(u, -.25), -8 * lean)
   p.grow('bun', 1 - .012 * bob(u - .1, 1), 1 + .025 * bob(u - .1, 1), 1 - .012 * bob(u - .1, 1))
   for (const s of sides) {
    const name = side(s), step = stride(u, s > 0 ? 0 : .5, .56), flap = 26 - 8 * s * lean + 15 * wave(2 * u, .2)
    p.turn('wing_' + name, 0, -s * 8, s * flap)
    p.turn('tip_' + name, 0, 0, s * 14 * wave(2 * u, .4))
    p.foot('leg_' + name, {x: -s * .7, z: -3.7 * step.reach, y: 1.7 * step.rise, pitch: -12 * step.peel + 14 * step.toe})
   }
   p.turn('jaw', -4 + 4 * dart)
  },
  // It crouches, springs up and flaps like mad, looks down at the floor in surprise, drops, and shakes itself proudly.
  flutter(p, u, t) {
   const crouch = hold(t, .05, .28, .34, .42), up = smooth((t - .36) / .3), down = unit((t - 1.2) / .24) ** 2
   const air = up * (1 - down), squash = hold(t, 1.4, 1.46, 1.5, 1.72), gulp = hold(t, .82, .92, 1.1, 1.24)
   const flying = hold(t, .36, .44, 1.2, 1.34), flap = wave(t, .4 * 5, 5), kick = wave(t, .4 * 2.5, 2.5)
   const shake = hold(t, 1.78, 1.86, 2.02, 2.16) * wave(t, 1.78 * 5, 5)
   p.move('heart', 0, 11 * air - 1.4 * crouch - 1.1 * squash + .7 * flying * wave(t, .3, 5), -1.5 * flying)
   p.turn('heart', -8 * crouch + 10 * hold(t, .36, .5, .7, .86) - 20 * gulp - 5 * squash, 7 * shake, 5 * flying * wave(t, .1, 1.25) + 4 * shake)
   const tall = 1 - .13 * crouch + .07 * hold(t, .36, .42, .5, .64) - .15 * squash + .05 * hold(t, 1.2, 1.3, 1.36, 1.42), wide = 2 - tall ** .7
   p.grow('bun', wide, tall, wide)
   for (const s of sides) {
    const name = side(s)
    p.move('wing_' + name, s * flying, .4 * flying)
    p.turn('wing_' + name, 0, s * 10 * flying, s * (flying * (62 + 44 * flap) + 42 * squash + 16 * Math.abs(shake)))
    p.turn('tip_' + name, 0, 0, s * (24 * flying * wave(t, .4 * 5 + .2, 5) + 10 * squash))
   }
   paddle(p, 11 * air, kick * flying)
   p.turn('tail', 14 * flying * flap + 16 * squash, 20 * shake)
   p.turn('jaw', -20 * hold(t, .38, .5, .7, .84) - 16 * gulp - 20 * squash)
   p.blink(t, 1.46, 1.5, 1.86)
  },
  // Squashed and knocked off its feet in one snap, wings and tail thrown up, then it lands and springs back to size.
  hit(p, u, t) {
   const k = blow(u), flat = hold(t, 0, .05, .08, .2), spring = hold(t, .16, .22, .25, .36), hop = hold(t, .02, .08, .1, .22)
   p.move('heart', 0, 2.6 * hop - .3 * spring, 2.6 * k)
   p.turn('heart', 11 * k, 6 * k, -5 * k)
   p.grow('bun', 1 + .09 * flat - .03 * spring, 1 - .15 * flat + .05 * spring, 1 + .05 * flat - .03 * spring)
   for (const s of sides) {
    p.turn('wing_' + side(s), 0, 0, s * 82 * hold(t, 0, .05, .14, .34))
    p.turn('tip_' + side(s), 0, 0, s * 26 * hold(t, .03, .1, .18, .34))
    p.foot('leg_' + side(s), {y: (s > 0 ? 1.8 : 1.2) * hop, z: 2.4 * hop, pitch: 20 * hop})
   }
   p.turn('tail', 34 * hold(t, 0, .06, .14, .32))
   p.turn('jaw', -24 * hold(t, 0, .05, .16, .3))
   p.shut(hold(t, 0, .05, .24, .32))
  },
  // Dizzy from foot to foot, then over on its side like a dropped bun: it rolls on, rolls back, kicks once and goes limp.
  death(p, u, t) {
   const sway = wave(t, .105, 1.75) * hold(t, .04, .2, .6, .8), fall = unit((t - .7) / .36) ** 2, land = 1.06
   const roll = 90 * fall + 34 * ring(t, land, 1.2, 3.4), thud = bounce(t, land + .03, .1), kick = hold(t, 1.5, 1.57, 1.62, 1.8)
   p.move('heart', -1.5 * sway - .2 * (roll - 90 * fall) + fall, .9 * Math.abs(sway) + 5 * Math.sin(Math.PI * fall) + .9 * bounce(t, land + .13, .08))
   p.turn('heart', 9 * hold(t, 0, .06, .12, .3) + 6 * wave(t, .355, 1.75) * hold(t, .1, .3, .6, .8), -3 * fall, 10 * sway + roll)
   p.grow('bun', 1 - .1 * thud, 1 + .05 * thud, 1 + .05 * thud)
   for (const s of sides) {
    const name = side(s), upper = s > 0, slack = smooth((t - (upper ? .72 : .82)) / .14), limp = smooth((t - 1.72) / .22)
    const alarm = hold(t, 0, .08, .66, 1), flop = upper ? hold(t, .8, 1.02, 1.12, 1.46) : 0
    p.move('wing_' + name, flop, .4 * flop)
    p.turn('wing_' + name, upper ? 14 * limp : 0, 0, s * (alarm * (38 + 20 * s * sway + 16 * wave(t, 0, 5)) + 80 * flop - (upper ? 8 : 4) * fall))
    p.turn('tip_' + name, 0, 0, upper ? 22 * hold(t, 1.02, 1.12, 1.3, 1.6) - 6 * limp : 0)
    p.foot('leg_' + name, {y: 1.8 * Math.max(0, s * sway), pitch: -14 * Math.max(0, s * sway)})
    p.ease('leg_' + name, slack, (upper ? 34 : -16) * kick + (upper ? -10 : 14) * limp, 0, -12 - 30 * limp)
    p.ease('shin_' + name, slack, -24 + (upper ? 26 : 10) * kick)
    p.ease('foot_' + name, slack, -34 + 40 * kick, 0, -8 * limp)
   }
   p.turn('jaw', -20 * hold(t, .02, .08, .2, .3) - 14 * hold(t, land, land + .05, land + .15, 1.5))
   p.turn('tail', 24 * thud, 0, 12 * thud)
   p.shut(smooth((t - land + .06) / .08))
  }
 }
}
