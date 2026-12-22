import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, arc, bounce, hit, death, four} from '../beats.mjs'
import {ramps, cluster, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

function frog(f) {
 if (f.side === 5) return shade('dough', 3, f)
 const n = cluster(f.x, f.y, f.W, f.H, f.side * 7 + 2, 2)
 return n > .84 ? ramps.stalk[2] : shade('stalk', 4, f, {grain: .18})
}
function leafy(p, u, sway = 1) {
 p.turn('hat', 2 * sway * wave(u, .1), 0, 3 * sway * wave(u, .2))
 p.turn('parcel', 0, 3 * sway * wave(u, .3), 1.5 * sway * wave(u, .25))
}

export default {
 id: 'lotus_frog',
 story: 'A pond frog who wraps sticky rice in lotus leaves for the morning crowd. It wears the widest leaf as a hat and carries the day\'s parcel on its back.',
 role: 'Creature', health: 14, collision: {width: 1.1, height: 1.2}, yaw: .62, pitch: .26,
 build({bone, box, drum, sideGaze}) {
  bone('heart', 0, 6, 1, null)
  box('frog', 0, 9.5, 2, 16, 9, 18)
  box('frogbelly', 0, 7, -1, 14, 5, 15)
  bone('parcel', 0, 14, 4)
  box('parcel', 0, 17, 4.5, 12, 6, 11, {yaw: 8})
  box('gold', 0, 20.4, 4.5, 4, 1, 4, {yaw: 8})

  bone('head', 0, 11, -6)
  box('froghead', 0, 13.5, -12, 17, 7, 12)
  for (const s of sides) box('frog', s * 5.5, 18.5, -13, 5, 5, 5)
  sideGaze('head', 8, 19, -13, {eye: 'ember', lid: 'frog', h: 3, d: 4})
  bone('jaw', 0, 10, -7, 'head')
  box('frogbelly', 0, 9, -12.5, 16, 2, 11)
  // The tongue extends from its heel on the jaw; both blocky segments share that scale pivot.
  bone('tongue', 0, 10.4, -13.6, 'jaw')
  box('tongue', 0, 10.4, -15.1, 3, 1, 3)
  box('tongue', 0, 10.4, -17.1, 2, 1, 1)
  bone('hat', 0, 22, -12, 'head')
  drum('leaf', 0, 22.5, -12, 20, 1)
  box('scallion', 0, 24, -12, 2, 2, 2)
  box('lotus', 0, 26, -12, 3, 3, 3)
  for (const s of sides) box('lotus', s * 1.6, 26, -12, 2, 4, 2, {roll: -s * 24})
  for (const s of sides) box('lotus', 0, 26, -12 + s * 1.6, 2, 4, 2, {pitch: s * 24})

  for (const s of sides) {
   bone('leg_front_' + side(s), s * 6, 8, -6)
   box('frog', s * 7.5, 4.5, -7, 3, 7, 3)
   box('frog', s * 8, .5, -8.5, 5, 1, 5)
   bone('leg_rear_' + side(s), s * 7, 9, 6)
   box('frog', s * 9, 6, 6, 4, 8, 9)
   box('frog', s * 9.5, 1, 3, 5, 2, 9)
  }
 },
 coats: {
  frog,
  froghead(f) {
   const {x, y, W, H, side} = f, X = Math.abs(x + .5 - W / 2)
   if (side === 1 && y === H - 1 && X < 7) return ramps.stalk[0]
   if (side === 1 && y === H - 2 && X > 4.5 && X < 7) return ramps.pink[2]
   return frog(f)
  },
  frogbelly: solid('dough', 4, {grain: .16}),
  leaf(f) {
   const {x, y, W, H, side} = f
   if (side !== 4) return ramps.turtle[(side === 5 ? 1 : 2) + ((x + y) % 3 ? 0 : 1)]
   const X = x + .5 - W / 2, Y = y + .5 - H / 2
   if (Math.abs(X) < 1 && Math.abs(Y) < 1) return ramps.turtle[5]
   const vein = Math.abs(X) < .6 || Math.abs(Y) < .6 || Math.abs(Math.abs(X) - Math.abs(Y)) < .6
   return vein ? ramps.turtle[4] : shade('turtle', 3, f, {grain: .3})
  },
  lotus: f => ramps.pink[f.side === 4 ? 4 : f.y === 0 ? 4 : f.y < f.H - 1 ? 3 : 1],
  parcel(f) {
   const {x, y, W, H, side} = f
   const string = side === 4 ? x === W >> 1 || y === H >> 1 : side < 4 ? x === W >> 1 || y === H >> 1 : false
   if (string) return ramps.gold[3 + (x + y) % 2]
   return x % 4 === 0 ? ramps.turtle[1] : shade('turtle', 2, f, {grain: .3})
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'hop', length: 1.2, loop: true, travel: true},
   {key: 'catch', length: 2.4, gesture: true}, hit(), death(2.2)
  ],
  idle(p, u, t) {
   leafy(p, u)
   p.squat(four, .3 * breath(u))
   p.move('jaw', 0, -.5 * max(0, wave(u, 0, 3)))
   p.turn('head', 2 * wave(u, .1), 5 * wave(u, .25))
   p.blink(t, 1.2, 2.8, 3.05)
  },
  hop(p, u) {
   const coil = hold(u, 0, .16, .21, .28), air = unit((u - .25) / .51), height = arc(air)
   const land = hold(u, .72, .78, .85, .98)
   leafy(p, u, 1.1)
   p.squat(four, 1.1 * coil + .62 * land)
   p.turn('heart', -5 * coil - 10 * height * (1 - air) + 10 * height * air + 3 * land)
   p.turn('head', 5 * coil + 7 * height * (1 - 2 * air))
   for (const leg of four) {
    const rear = leg.includes('rear')
    p.turn(leg, (rear ? -28 : 18) * height + (rear ? 20 : -9) * coil)
    p.move(leg, 0, rear ? .9 * height * air : .6 * height, rear ? 1.2 * height : -.8 * height)
   }
   p.turn('hat', 6 * hold(u, .32, .49, .59, .7) - 5 * land)
   p.land(1, /^leg_/)
   p.move('heart', 0, 4.5 * height)
  },
  catch(p, u, t) {
   const aim = hold(u, .06, .27, .48, .72), shoot = hold(u, .35, .40, .43, .55), gulp = hold(u, .53, .62, .66, .82)
   const jaw = hold(u, .31, .38, .48, .57), settle = hold(u, .62, .71, .75, .91)
   leafy(p, u, .5)
   p.squat(four, .8 * aim)
   p.turn('head', 12 * aim - 6 * gulp, 6 * hold(u, .05, .2, .3, .4))
   p.turn('jaw', -16 * jaw)
   p.grow('tongue', 1, 1, 1 + 3.25 * shoot)
   p.move('jaw', 0, -.8 * gulp)
   p.move('hat', 0, .9 * settle)
   p.turn('hat', 0, 0, 4 * settle - 1.5 * hold(u, .78, .83, .86, .96))
   p.blink(t, .4, 1.9)
  },
  hit(p, u) {
   const k = breath(u)
   leafy(p, 0)
   p.squat(four, .8 * k)
   p.turn('head', 6 * k, 8 * k)
   p.move('hat', 0, 1.4 * arc(u))
   p.turn('hat', 0, 0, -8 * k)
   p.turn('parcel', 0, 0, 5 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const hop = hold(u, 0, .12, .16, .26), fall = unit((u - .18) / .34) ** 2, thud = bounce(u, .58, .06), limp = smooth((u - .45) / .3)
   leafy(p, 0)
   p.squat(four, 1 * hop)
   p.turn('heart', -6 * hop, 0, -88 * fall + 6 * thud)
   p.turn('head', -6 * limp, 0, 4 * limp)
   p.turn('jaw', -8 * limp)
   p.grow('tongue', 1, 1, 1 + .65 * limp)
   p.turn('hat', 0, 0, -14 * limp)
   for (const leg of four) p.turn(leg, (leg.includes('front') ? 14 : -14) * limp, 0, (leg.endsWith('right') ? 1 : -1) * 10 * limp)
   p.shut(smooth((u - .44) / .14))
  }
 }
}
