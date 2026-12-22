import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, hit, death} from '../beats.mjs'
import {ramps, cluster, clamp, rim, shade} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

function flap(p, u, cycles, amount, base) {
 for (const s of sides) {
  p.turn('wing_' + side(s), 0, 0, s * (base + amount * wave(u, 0, cycles)))
  p.turn('tip_' + side(s), 0, 0, s * (4 + .7 * amount * wave(u, .18, cycles)))
 }
}
function silk(p, u, cycles, amount, droop) {
 for (const s of sides) for (let i = 0; i < 3; i++) {
  p.turn('streamer_' + side(s) + '_' + i, (i ? 0 : droop) + amount * wave(u, i * .18 + (s > 0 ? .1 : 0), cycles), i ? 0 : s * 5)
 }
}

export default {
 id: 'silk_magpie',
 story: 'A magpie folded from kitchen silk. It carries orders from the valley and returns with gossip.',
 role: 'Creature', health: 14, collision: {width: 1, height: 1.2}, yaw: .72, pitch: .3, floats: true,
 build({bone, box, sideGaze}) {
  bone('heart', 0, 24, 0, null)
  box('silk', 0, 24, 0, 9, 9, 14)
  box('silk', 0, 22.5, -5, 8, 8, 6, {pitch: 12})
  box('silk', 0, 25, 9.4, 6, 6, 7)
  box('scarlet', 0, 28.6, 2, 7, 2, 12)

  bone('head', 0, 26, -7)
  box('hood', 0, 28, -11.5, 9, 8, 8)
  box('scarlet', 0, 32.6, -11.2, 10, 3, 9)
  box('scarlet', 0, 34.6, -9, 6, 2, 7)
  box('beak', 0, 27, -17.4, 4, 3, 5)
  sideGaze('head', 4.5, 28.5, -12.5, {lid: 'iron'})

  for (const s of sides) {
   bone('wing_' + side(s), s * 4, 28, -2)
   box('scarlet', s * 11.5, 28.4, -4.4, 15, 2, 4)
   box('patchwork', s * 11.5, 28, 3.8, 15, 1, 14)
   bone('tip_' + side(s), s * 19, 28, -2, 'wing_' + side(s))
   box('silk', s * 27, 28.4, -4.4, 16, 2, 3)
   box('patchwork', s * 21.5, 28, 2.9, 5, 1, 12)
   box('patchwork', s * 26.5, 28, 1.4, 5, 1, 9)
   box('patchwork', s * 31.5, 28, -.1, 5, 1, 6)
   box('silk', s * 37, 28.2, -4, 5, 1, 3)
  }
  bone('tail', 0, 25.5, 12)
  box('scarlet', 0, 25.5, 19, 4, 1, 15)
  for (const s of sides) {
   box('silk', s * 4, 25, 20.5, 4, 1, 18, {yaw: s * 12})
   box('gold', s * 6.6, 24.6, 31, 3, 1, 6, {yaw: s * 12})
  }
  for (const s of sides) for (let i = 0; i < 3; i++) {
   bone('streamer_' + side(s) + '_' + i, s * 2.5, 20, 3 + i * 8, i ? 'streamer_' + side(s) + '_' + (i - 1) : 'heart')
   box('ribbon', s * 2.5, 20, 7 + i * 8, 0, 4, 8)
  }
 },
 coats: {
  hood: f => f.side === 5 ? shade('linen', 3, f) : shade('iron', 1, f),
  patchwork(f) {
   const {x, y, W, H, side} = f
   if (side < 4) return ramps.linen[(x + y) % 3 ? 3 : 4]
   const a = Math.floor(x / 3), b = Math.floor(y / 3), n = cluster(a * 2, b * 2, W, H, 4)
   if (a === 2 && b === 1) return ramps.scarlet[3 + (x + y) % 2]
   if (a === 3 && b === 2) return ramps.jade[4 - (x + y) % 2]
   if (a === 0 && b === 3 && W > 9) return ramps.gold[3 + (x + y) % 2]
   return ramps.linen[clamp(3 + n * 2.2 - (rim(f) ? 0 : 1), 5)]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 2, loop: true}, {key: 'fly', length: .8, loop: true, travel: true},
   {key: 'swoop', length: 2.4, gesture: true}, hit(), {...death(2), settle: undefined, land: true}
  ],
  idle(p, u, t) {
   p.move('heart', 0, 9 + 1.6 * wave(u, .3, 4) + 1.5 * wave(u))
   p.turn('heart', 8, 4 * wave(u))
   p.turn('head', -8, 8 * wave(u, .1))
   flap(p, u, 4, 26, 20)
   p.turn('tail', -6 + 4 * wave(u, .2, 2))
   silk(p, u, 2, 9, 22)
   p.blink(t, .7, 1.6)
  },
  fly(p, u) {
   p.move('heart', 0, 9 + 1.4 * wave(u, .3, 2))
   p.turn('heart', -5, 0, 4 * wave(u))
   p.turn('head', 5)
   flap(p, u, 2, 30, 16)
   p.turn('tail', 3 * wave(u, .2, 2))
   silk(p, u, 1, 8, 4)
  },
  swoop(p, u) {
   const rise = hold(u, 0, .16, .2, .34), dive = hold(u, .2, .34, .4, .52), climb = hold(u, .42, .56, .66, .95)
   p.move('heart', 0, 11 + 8 * rise - 9 * dive + 10 * climb, 5 * rise - 9 * dive)
   p.turn('heart', 18 * rise - 30 * dive + 20 * climb, 0, 360 * smooth((u - .46) / .34))
   p.turn('head', -8 * rise + 12 * dive - 8 * climb)
   const tuck = hold(u, .2, .3, .72, .84)
   for (const s of sides) {
    const beat = (1 - tuck) * wave(u, 0, 5)
    p.turn('wing_' + side(s), 0, s * -10 * tuck, s * (20 * (1 - tuck) + 30 * beat + 8 * tuck))
    p.turn('tip_' + side(s), 0, s * -12 * tuck, s * 18 * beat)
   }
   silk(p, u, 3, 10, 10)
  },
  hit(p, u) {
   const k = breath(u)
   p.move('heart', 0, 9)
   p.turn('heart', 10 * k, 0, 16 * k)
   p.turn('head', -6 * k)
   flap(p, u, 1, 30, 14)
   silk(p, u, 1, 12, 12)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const limp = smooth(u / .5)
   p.move('heart', 0, 9)
   p.turn('heart', -14 * hold(u, .05, .3, .5, .72), 160 * smooth(u / .72))
   p.turn('head', -14 * smooth((u - .55) / .3), 10 * limp)
   for (const s of sides) {
    p.turn('wing_' + side(s), 0, 0, s * (34 * hold(u, 0, .2, .4, .7) - 12 * smooth((u - .5) / .3)))
    p.turn('tip_' + side(s), 0, 0, s * (16 * hold(u, .05, .25, .45, .75) - 10 * smooth((u - .55) / .3)))
    for (let i = 0; i < 3; i++) p.turn('streamer_' + side(s) + '_' + i, i ? 0 : 6 * (1 - limp), i ? 0 : s * 14 * limp)
   }
   p.turn('tail', 3 * limp)
   p.shut(smooth((u - .4) / .14))
  }
 }
}
