import {sides} from '../kit.mjs'
import {wave, lift, breath, unit, smooth, hold, bounce, hit, death, four, diagonal} from '../beats.mjs'
import {ramps, cluster, rim, shade, gold, scarlet, linen, jade, hide} from '../pigments.mjs'
import {spiral} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

function socket(f, x0, x1, y0, y1, flare = 0) {
 const X = Math.abs(f.x + .5 - f.W / 2)
 const shift = Math.floor((f.y - y0) * flare)
 return X > x0 + shift && X < x1 + shift && f.y >= y0 && f.y <= y1
}
function luggage(p, u, sway = 1) {
 p.turn('stack', 0, 0, 1.2 * sway * wave(u, .15))
 p.turn('basket', 0, 0, 1.6 * sway * wave(u, .3))
 p.turn('bib', 5 * sway * wave(u, .2) + 5, 0, 2 * sway * wave(u, .35))
 p.turn('tail', -8, 0, 14 * sway * wave(u, .2, 2))
}

export default {
 id: 'steamer_boar',
 story: 'A boar hauls breakfast up the mountain before dawn. The top basket rattles when the buns are ready.',
 role: 'Creature', health: 90, collision: {width: 2.2, height: 3.2}, yaw: .68, pitch: .22,
 build({bone, box, drum, wall, gaze}) {
  bone('heart', 0, 20, 4, null)
  box('hide', 0, 27, 5, 26, 20, 34)
  box('hide', 0, 29, -9, 28, 24, 14)
  box('mane', 0, 41.5, -9, 10, 3, 13)
  box('hide', 0, 28, 22, 22, 15, 6)
  box('leather', 0, 37.5, 9, 29, 4, 24)
  for (const s of sides) {
   box('satchel', s * 15, 29, 9, 6, 13, 20)
   box('gold', s * 15, 36, 9, 7, 2, 22)
   box('jade', s * 18.5, 29.5, 9, 1, 19, 6)
   box('buckle', s * 19.3, 31, 9, 1, 9, 9)
   box('gold', s * 18.6, 20, 9, 2, 2, 8)
   box('jade', s * 14.2, 28, -9, 1, 23, 5, {pitch: -16})
  }
  box('gold', 0, 17.5, -16.4, 18, 3, 3)

  bone('stack', 0, 39.5, 9)
  drum('steamer', 0, 44, 9, 28, 9)
  drum('seam', 0, 49, 9, 26, 1)
  drum('steamer', 0, 54, 9, 28, 9)
  drum('weave', 0, 59, 9, 25, 1)
  for (const s of sides) box('jade', s * 14.5, 49.5, 9, 1, 20, 6)
  box('jade', 0, 59.8, 9, 30, 1, 6)

  bone('basket', 2, 60.5, 10, 'stack')
  drum('weave', 2, 61.5, 10, 20, 2)
  wall('steamer', 2, 60.5, 10, 11, 8, 2)
  for (let i = 0; i < 3; i++) {
   const a = i * 2 * Math.PI / 3
   box('bao', 2 + 5 * Math.sin(a), 64.5, 10 - 5 * Math.cos(a), 6, 4, 6, {yaw: i * 40})
  }
  bone('lid', 2, 68.5, 21, 'basket')
  drum('steamer', 2, 69.5, 10, 25, 2)
  drum('weave', 2, 71, 10, 20, 1)
  box('gold', 2, 72.5, 10, 7, 2, 5)

  bone('bib', 0, 17, -17.6)
  box('bib', 0, 11, -18, 13, 11, 0)

  bone('head', 0, 30, -15)
  box('boar', 0, 29, -24.5, 22, 19, 17)
  box('headband', 0, 36, -24.5, 24, 5, 19)
  box('hide', 0, 19.5, -27, 15, 3, 12)
  box('snout', 0, 24.5, -36, 12, 10, 8)
  for (const s of sides) {
   box('ivory', s * 8, 22.5, -35, 4, 4, 5)
   box('ivory', s * 9.8, 25.6, -36.5, 3, 7, 3, {roll: -s * 8})
   box('ivory', s * 5, 42, -21, 4, 8, 4, {pitch: 10, roll: -s * 6})
  }
  gaze('head', 7.5, 31, -33, {eye: 'ember', lid: 'hide'})
  for (const s of sides) {
   bone('ear_' + side(s), s * 9, 38.5, -18, 'head')
   box('boarear', s * 12, 42.5, -18, 7, 8, 4, {roll: -s * 16})
  }
  for (const s of sides) for (const [name, z] of [['front', -9], ['rear', 19]]) {
   bone('leg_' + name + '_' + side(s), s * 8.5, 17, z)
   box('boarleg', s * 9, 11, z, 10, 13, 11)
   box('shank', s * 9, 3, z, 9, 6, 10)
   for (const e of sides) box('ivory', s * 9 + e * 2.3, 1.5, z - 5.4, 4, 3, 3)
  }
  bone('tail', 0, 33, 25)
  box('hide', 0, 30, 26, 3, 8, 2)
  box('mane', 0, 25, 26, 4, 4, 3)
 },
 coats: {
  boar(f) {
   const {side, x, y} = f
   if (side === 1 && socket(f, 5, 9.2, 5, 10)) return ramps.hide[y === 5 ? 1 : 0]
   return hide(f)
  },
  headband(f) {
   const {x, y, W, side} = f
   if (side > 3) return scarlet(f)
   if (y === 0 || y === 4) return ramps.scarlet[y ? 1 : 4]
   if (side === 1) {
    const X = x - Math.floor(W / 2)
    if (X >= -3 && X < 3) return (y === 1 || y === 3 || X === -3 || X === 2) ? ramps.gold[3] : scarlet(f)
    if (Math.abs(x + .5 - W / 2) > 5 && Math.abs(x + .5 - W / 2) < 8 && y < 4) return ramps.gold[2]
   } else if (x % 6 > 2 && y === 2) return ramps.gold[2]
   return scarlet(f)
  },
  snout(f) {
   const {side, x, y, W} = f
   const X = Math.abs(x + .5 - W / 2)
   if (side === 1 && X > 1 && X < 3 && y > 2 && y < 7) return ramps.pink[0]
   return shade('pink', 2, f)
  },
  boarear: f => f.side === 1 && rim(f) > 0 ? ramps.pink[f.y < 3 ? 1 : 0] : shade('hide', 2, f),
  boarleg(f) {
   const edge = f.H - 4 - Math.floor(cluster(f.x, 0, f.W, 3, f.side) * 2)
   return f.side < 4 && f.y >= edge ? shade('dough', 3, {...f, H: 99}) : hide({...f, H: f.H + 4})
  },
  satchel(f) {
   if (f.side > 3) return shade('hide', 2, f)
   return f.y === 5 || f.y === 6 && f.x % 5 === 2 ? ramps.wood[4] : f.x < 2 || f.x > f.W - 3 ? shade('wood', 3, f) : shade('hide', f.y < 5 ? 2 : 1, f)
  },
  buckle(f) {
   if (f.side !== 0 && f.side !== 2) return gold(f)
   return rim(f) > 1 ? jade(f) : gold(f)
  },
  bib(f) {
   const {x, y, W, H} = f
   if (y > 2 && y < 10 && x > 2 && x < 10 && spiral(x - 3, y - 3, 7)) return ramps.scarlet[y < 6 ? 4 : 3]
   return rim(f) ? linen(f) : ramps.linen[2]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: 1.2, loop: true, settle: ['heart']},
   {key: 'charge', length: 2, trigger: true, settle: ['heart']}, {key: 'steam', length: 3.2, gesture: true}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   luggage(p, u)
   p.squat(four, .4 * breath(u))
   p.turn('head', 2 * wave(u, .1), 4 * wave(u, .25))
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 12 * bounce(u, s > 0 ? .3 : .7, .04))
   p.turn('lid', 3 * max(0, wave(u, 0, 9)) * hold(u, .5, .55, .6, .66))
   p.blink(t, .9, 2.7)
  },
  walk(p, u) {
   luggage(p, u, 1.6)
   p.turn('heart', 0, 1.5 * wave(u), 2 * wave(u, .25))
   p.turn('head', 3 * wave(u, .1, 2), -2 * wave(u))
   for (const leg of four) {
    p.turn(leg, 15 * wave(u, diagonal(leg)))
    p.move(leg, 0, 1.1 * lift(u, diagonal(leg)))
   }
   p.turn('lid', 2.5 * max(0, wave(u, .2, 2)))
  },
  charge(p, u) {
   const wind = hold(u, 0, .28, .4, .5), rush = hold(u, .4, .56, .64, 1), gallop = hold(u, .42, .5, .6, .72)
   luggage(p, u, .6)
   p.move('heart', 0, 0, 7 * wind - 26 * rush)
   p.turn('heart', -3 * wind + 4 * gallop)
   p.turn('head', -7 * wind + 8 * rush)
   p.move('head', 0, 0, -2.4 * rush)
   for (const leg of four) p.turn(leg, 3 * wind + 17 * gallop * (leg.includes('front') ? 1 : -1) * wave(u, 0, 6))
   p.turn('leg_front_left', 16 * max(0, wave(u, 0, 8)) * wind)
   p.turn('bib', -4 * wind - 5 * gallop)
   p.turn('lid', 12 * hold(u, .54, .6, .62, .74))
   for (const s of sides) p.turn('ear_' + side(s), 14 * (wind + rush))
  },
  steam(p, u, t) {
   const open = hold(u, .22, .36, .7, .84), rattle = hold(u, .04, .1, .18, .26)
   luggage(p, u, .5)
   p.turn('basket', 0, 0, 1.6 * rattle * wave(u, 0, 18))
   p.turn('lid', 4 * rattle * max(0, wave(u, 0, 20)) + 52 * open + 3 * open * wave(u, 0, 6))
   const look = hold(u, .1, .3, .72, .95)
   p.turn('head', 3 * look, 11 * look, 2 * look)
   p.move('head', 0, 0, -3 * look)
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 9 * open)
   p.blink(t, 1.5, 1.8)
  },
  hit(p, u) {
   const k = breath(u)
   luggage(p, 0)
   p.turn('head', 4 * k, 6 * k)
   p.move('head', 0, 0, -1.6 * k)
   p.squat(four, .8 * k)
   p.turn('basket', 0, 0, -3 * k)
   p.turn('lid', 9 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const kneel = hold(u, 0, .18, .24, .42), fall = unit((u - .22) / .34) ** 2, thud = bounce(u, .62, .06)
   luggage(p, 0)
   p.turn('heart', -5 * kneel, 0, 82 * fall - 4 * thud)
   p.turn('head', -5 * kneel, 4 * fall, -4 * smooth((u - .5) / .2))
   for (const leg of four) p.turn(leg, (leg.includes('front') ? 10 : -10) * fall)
   p.turn('lid', 16 * thud)
   p.turn('bib', -6 * fall)
   p.shut(smooth((u - .46) / .14))
  }
 }
}
