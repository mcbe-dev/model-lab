import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death} from '../beats.mjs'
import {ramps, rim, shade, solid} from '../pigments.mjs'
import {blossom} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

function flap(p, u, cycles, amount, base) {
 for (const s of sides) p.turn('wing_' + side(s), 0, s * 4 * wave(u, .2, cycles), s * (base + amount * wave(u, 0, cycles)))
}
function feel(p, u, amount) {
 for (const s of sides) p.turn('antenna_' + side(s), amount * wave(u, s > 0 ? .1 : .3), 0, s * amount * .6 * wave(u, .2))
}

export default {
 id: 'lantern_moth',
 story: 'A moth that sleeps folded inside the paper lanterns and wakes when they are lit. It hums around the eaves until the last guest leaves.',
 role: 'Creature', health: 8, collision: {width: .8, height: .9}, yaw: .5, pitch: .3, floats: true,
 build({bone, box, gaze}) {
  bone('heart', 0, 12, 0, null)
  box('lantern', 0, 12, 0, 6, 7, 6)
  box('iron', 0, 16, 0, 4, 1, 4)
  box('iron', 0, 8, 0, 4, 1, 4)
  bone('head', 0, 16.5, -1)
  box('mothfur', 0, 18.5, -1.5, 5, 4, 5)
  gaze('head', 1.5, 18.5, -4, {eye: 'eye', lid: 'mothfur', w: 2, h: 2})
  for (const s of sides) {
   bone('antenna_' + side(s), s * 1.5, 20.5, -2, 'head')
   box('antenna', s * 2.6, 23, -2.5, 1, 5, 1, {roll: -s * 25, pivot: [s * 1.5, 20.5, -2.5]})
   box('feather', s * 3.6, 23.5, -2.5, 3, 4, 0, {roll: -s * 25, pivot: [s * 1.5, 20.5, -2.5]})
  }
  for (const s of sides) {
   bone('wing_' + side(s), s * 3, 13.5, -.5)
   box('mothwing', s * 9, 14, -1, 12, 1, 9)
   box('hindwing', s * 7.5, 13, 5, 9, 1, 6, {yaw: -s * 15})
  }
  bone('tassel', 0, 7.5, 0)
  box('fringe', 0, 5.5, 0, 3, 4, 0)
  box('fringe', 0, 5.5, 0, 0, 4, 3)
 },
 coats: {
  mothfur: solid('linen', 4, {grain: .35}),
  // Silk wings: scarlet margin, a pale field and a gold blossom eyespot on the upper face.
  mothwing(f) {
   const {x, y, W, H, side} = f
   if (side < 4) return ramps.scarlet[2]
   if (rim(f) === 0) return ramps.scarlet[side === 4 ? 3 : 2]
   if (side === 4 && blossom(x, y, W, H, 5)) return ramps.gold[4]
   return shade('linen', side === 4 ? 4 : 3, f, {grain: .26})
  },
  hindwing(f) {
   if (f.side < 4 || rim(f) === 0) return ramps.scarlet[2]
   return shade('gold', f.side === 4 ? 4 : 3, f, {grain: .26})
  },
  antenna: solid('gold', 2),
  feather: f => ramps.gold[f.y % 2 ? 4 : 3]
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.4, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
   {key: 'twirl', length: 2.6, gesture: true}, hit(), {...death(2.2), settle: undefined, land: true}
  ],
  idle(p, u, t) {
   p.move('heart', 0, 10 + 1.4 * wave(u, .3, 2) + wave(u))
   p.turn('heart', 4, 6 * wave(u, .1))
   flap(p, u, 3, 20, 14)
   feel(p, u, 8)
   p.turn('tassel', 6 * wave(u, .2, 2), 0, 5 * wave(u, .4))
   p.blink(t, .6, 1.8)
  },
  fly(p, u) {
   p.move('heart', 0, 10 + 1.2 * wave(u, .3, 2))
   p.turn('heart', -6, 0, 4 * wave(u))
   flap(p, u, 2, 30, 10)
   feel(p, u, -10)
   p.turn('tassel', 14 + 6 * wave(u, .2, 2))
  },
  twirl(p, u) {
   const rise = hold(u, .06, .24, .7, .9), turn = smooth((u - .22) / .5)
   p.move('heart', 0, 10 + 7 * rise)
   p.turn('heart', 6 * rise, 360 * turn, 8 * rise * wave(u, 0, 2))
   flap(p, u, 7, 30, 12)
   feel(p, u, 10)
   p.turn('tassel', 26 * rise * wave(u, .1, 2))
  },
  hit(p, u) {
   const k = breath(u)
   p.move('heart', 0, 10 - 2 * k)
   p.turn('heart', 12 * k, 0, 14 * k)
   flap(p, u, 1, 26, 8)
   p.turn('tassel', 20 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const limp = smooth(u / .5), fold = smooth((u - .45) / .3)
   p.move('heart', 0, 10)
   p.turn('heart', -12 * hold(u, .05, .3, .5, .72), 120 * smooth(u / .72), 10 * limp + 62 * smooth((u - .62) / .16) - 6 * bounce(u, .8, .05))
   for (const s of sides) p.turn('wing_' + side(s), 0, 0, s * (30 * hold(u, 0, .2, .4, .7) - 6 * fold))
   feel(p, 0, 0)
   for (const s of sides) p.turn('antenna_' + side(s), -20 * fold)
   p.turn('tassel', 40 * limp)
   p.shut(smooth((u - .4) / .14))
  }
 }
}
