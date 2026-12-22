import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death} from '../beats.mjs'
import {ramps, rim, grain, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

function flap(p, u, cycles, amount, base) {
 for (const s of sides) p.turn('wing_' + side(s), 0, s * 3 * wave(u, .2, cycles), s * (base + amount * wave(u, 0, cycles)))
}
function trail(p, u, amount, cycles = 1) {
 p.turn('tail', amount * .4 * wave(u, .1, cycles), amount * .3 * wave(u, .25, cycles))
 p.turn('streamer', amount * wave(u, .3, cycles), amount * .6 * wave(u, .45, cycles))
}

export default {
 id: 'kite_swallow',
 story: 'A swallow who learned to fly from the paper kites over the courtyard. It hovers on the wind with a red ribbon trailing from its tail.',
 role: 'Creature', health: 8, collision: {width: .8, height: .9}, yaw: .5, pitch: .34, floats: true,
 build({bone, box, sideGaze}) {
  bone('heart', 0, 12, 0, null)
  box('swallowback', 0, 12, 1, 4, 3, 8)
  bone('head', 0, 13, -3)
  box('swallowhead', 0, 13.5, -4.5, 4, 3, 3)
  box('roosterbeak', 0, 13, -6.5, 1, 1, 1)
  sideGaze('head', 2, 14, -4.5, {eye: 'bead', lid: 'swallowhead', h: 1, d: 1})
  for (const s of sides) {
   bone('wing_' + side(s), s * 2, 12.5, -1)
   box('kitewing', s * 7, 12.5, 0, 10, 1, 6, {yaw: s * 12, pivot: [s * 2, 12.5, -1]})
  }
  bone('tail', 0, 12, 5)
  for (const s of sides) box('swallowtail', s * 1.3, 12, 8.5, 1, 1, 7, {yaw: -s * 14, pivot: [0, 12, 5]})
  bone('streamer', 0, 12, 9, 'tail')
  box('tailribbon', 0, 12, 14, 2, 0, 10)
 },
 coats: {
  swallowback: f => f.side === 5 ? grain('linen', 4, f, .2) : shade('iron', 3, f, {grain: .25}),
  swallowhead: f => f.side === 1 && f.y >= 1 ? grain('scarlet', 3, f, .2) : f.side === 5 ? ramps.linen[4] : shade('iron', 3, f, {grain: .25}),
  // Kite wing: a bamboo spar along the middle, gold binding on the edge and red paper.
  kitewing(f) {
   const {y, H, side} = f
   if (side < 4) return grain('bamboo', 4, f, .2)
   if (side === 5) return grain('linen', 3, f, .25)
   if (rim(f) === 0) return ramps.gold[3]
   if (y === H >> 1) return ramps.bamboo[5]
   return grain('scarlet', 3, f, .25)
  },
  swallowtail: solid('iron', 2, {grain: .25}),
  tailribbon: f => ramps.scarlet[f.y % 3 ? 3 : 4 - f.x % 2]
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.4, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
   {key: 'loop', length: 2.8, gesture: true}, hit(), {...death(2.2), settle: undefined, land: true}
  ],
  idle(p, u, t) {
   p.move('heart', 0, 10 + 1.2 * wave(u, .3, 2) + wave(u))
   p.turn('heart', 2, 5 * wave(u, .1))
   flap(p, u, 2, 12, 6)
   trail(p, u, 10, 2)
   p.turn('head', 2 * wave(u, .2), 10 * hold(u, .3, .34, .5, .54))
   p.blink(t, .7, 1.9)
  },
  fly(p, u) {
   p.move('heart', 0, 10 + wave(u, .3, 2))
   p.turn('heart', -8, 0, 5 * wave(u))
   flap(p, u, 2, 24, 4)
   trail(p, u, 16, 2)
  },
  loop(p, u) {
   const go = smooth((u - .2) / .5), rise = hold(u, .06, .22, .72, .9)
   p.move('heart', 0, 10 + 6 * rise)
   p.turn('heart', 6 * rise, 0, 360 * go)
   flap(p, u, 6, 20, 8)
   trail(p, u, 24 * rise, 3)
  },
  hit(p, u) {
   const k = breath(u)
   p.move('heart', 0, 10 - 2 * k)
   p.turn('heart', 12 * k, 0, 14 * k)
   flap(p, u, 1, 20, 6)
   trail(p, u, 18 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const limp = smooth(u / .5), fold = smooth((u - .45) / .3)
   p.move('heart', 0, 10)
   p.turn('heart', -12 * hold(u, .05, .3, .5, .72), 90 * smooth(u / .72), 10 * limp + 62 * smooth((u - .62) / .16) - 6 * bounce(u, .8, .05))
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (26 * hold(u, 0, .2, .4, .7) - 6 * fold))
   p.turn('streamer', 30 * limp)
   p.shut(smooth((u - .4) / .14))
  }
 }
}
