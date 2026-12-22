import {sides} from '../kit.mjs'
import {wave, lift, breath, unit, smooth, hold, arc, bounce, hit, death, four, diagonal} from '../beats.mjs'
import {ramps, cluster, rim, shade, solid, gold, scarlet, jade} from '../pigments.mjs'
import {blossom} from '../motifs.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, max, PI} = Math

// Shar pei coat: an even tone with sparse flecks so the creases read.
function coat(f, base) {
 const {x, y, H, side} = f
 if (side === 5) return ramps.bamboo[base - ((x + y) % 3 ? 1 : 2)]
 const n = cluster(x, y, f.W, H, side * 5, 2)
 if (side < 4 && y === H - 1 && H > 2) return ramps.bamboo[base - 1]
 if (side === 4 && y === 0) return ramps.bamboo[base + 1]
 return ramps.bamboo[base + (n > .92 ? 1 : n < .06 ? -1 : 0)]
}
// Shar pei skin: wavy dark creases with a lit ridge below each one.
function crease(f, period, base) {
 const {x, y, side} = f
 if (side === 5) return coat(f, base)
 const k = ((y + Math.round(Math.sin(x * .9 + side * 2))) % period + period) % period
 if (k === 0) return ramps.bamboo[base - 1 - (x % 5 === 2 ? 1 : 0)]
 if (k === 1) return ramps.bamboo[base + 1]
 return coat(f, base)
}
const cups = ['cup_front', 'cup_rear']
const hipZ = leg => leg.includes('front') ? -4 : 6.5
// Pitch the body about the heart while the legs stay upright and the feet stay on the ground.
function lean(p, pitch) {
 const drop = k => hipZ(k) * sin(pitch * PI / 180), front = max(0, ...four.map(drop))
 p.turn('heart', pitch)
 p.move('heart', 0, front)
 for (const leg of four) {
  p.turn(leg, -pitch)
  p.move(leg, 0, drop(leg) - front)
 }
}
// The tray counters the body so the tea stays level.
function level(p, pitch, roll = 0) {
 p.turn('tray', -pitch, 0, -roll)
}
function floppy(p, pitch, roll = 0) {
 for (const s of sides) p.turn('ear_' + side(s), pitch, 0, s * roll)
}

export default {
 id: 'oolong_shar_pei',
 story: 'A wrinkled shar pei who waits on every table and has never spilled a drop. It carries the teapot and two cups on a lacquer tray and bows to each guest it serves.',
 role: 'Creature', health: 20, collision: {width: .9, height: 1.5}, yaw: .62, pitch: .24,
 build({bone, box, gaze}) {
  bone('heart', 0, 11, 0, null)
  box('sharpei', 0, 13.5, 1, 12, 10, 18)
  box('skinfold', 0, 14, -5, 13, 11, 5)
  box('skinfold', 0, 16, -8.5, 11, 8, 3)
  box('saddle', 0, 17.5, 1.5, 13, 3, 12)
  box('collar', 0, 15, -9, 13, 3, 4)
  bone('bell', 0, 13.5, -11, 'heart')
  box('gold', 0, 12.5, -11.4, 2, 2, 2)

  bone('tray', 0, 19, 1, 'heart')
  box('tray', 0, 20, 1, 16, 2, 13)
  bone('teapot', -3.5, 21, 3, 'tray')
  box('pot', -3.5, 23, 3, 5, 4, 5)
  box('porcelain', -3.5, 25.5, 3, 3, 1, 3)
  box('gold', -3.5, 26.5, 3, 1, 1, 1)
  box('porcelain', -3.5, 24, -.2, 1, 1, 3, {pitch: 30})
  box('porcelain', -3.5, 23.5, 6, 1, 3, 1)
  for (const [name, z] of [['cup_front', -2], ['cup_rear', 4]]) {
   bone(name, 3.5, 21, z, 'tray')
   box('cup', 3.5, 22.5, z, 4, 3, 4)
  }

  bone('head', 0, 17, -8)
  box('sharhead', 0, 19.5, -12, 10, 9, 8)
  box('skinfold', 0, 23, -16.2, 10, 2, 1)
  box('muzzle', 0, 17, -18, 9, 6, 5)
  box('nose', 0, 19.5, -20.8, 4, 2, 1)
  for (const s of sides) box('muzzle', s * 4.6, 15.5, -17.6, 2, 4, 4)
  gaze('head', 2.8, 21, -16, {lid: 'skinfold', h: 2})
  bone('jaw', 0, 14.5, -15.5, 'head')
  box('chin', 0, 13.5, -18, 7, 2, 5)
  bone('tongue', 0, 14, -18.5, 'jaw')
  box('bluetongue', 0, 14.2, -18.6, 3, 1, 3)
  for (const s of sides) {
   bone('ear_' + side(s), s * 3.5, 24, -11, 'head')
   box('sharear', s * 3.8, 24.4, -12.4, 3, 2, 3, {pitch: -25, roll: -s * 12})
  }

  for (const s of sides) for (const [name, z] of [['front', -4], ['rear', 6.5]]) {
   bone('leg_' + name + '_' + side(s), s * 3.8, 10, z)
   box('sharleg', s * 3.8, 5, z, 4, 10, 4)
   box('sharpaw', s * 3.8, 1, z - .7, 5, 2, 5)
   if (name === 'rear') box('sharpei', s * 4.2, 10, z + .5, 5, 6, 6)
  }
  bone('tail', 0, 17, 9.5)
  box('sharpei', 0, 19.5, 10.5, 3, 5, 3, {pitch: 15})
  box('sharpei', 0, 22, 9.4, 3, 3, 3)
 },
 coats: {
  sharpei: f => crease(f, 5, 4),
  skinfold: f => crease(f, 3, 4),
  sharhead(f) {
   const {side, y} = f
   if (side === 1 && y < 4) return crease(f, 2, 4)
   if (side === 4) return crease(f, 3, 4)
   // The brow wrinkles wrap around to the sides of the head above the cheeks.
   if ((side === 0 || side === 2) && y < 4) return crease(f, 3, 4)
   return coat(f, 4)
  },
  muzzle(f) {
   const {x, y, W, H, side} = f, X = Math.abs(x + .5 - W / 2)
   if (side === 1 && y === H - 1) return ramps.bamboo[1]
   if (side === 1 && y > 1 && y < H - 1 && X > 1.5 && x % 2 === 0 && y % 2 === 0) return ramps.bamboo[3]
   if (side === 4 && y > 1) return crease({...f, y: y + 1}, 2, 5)
   return coat(f, 5)
  },
  chin: f => coat(f, 4),
  sharear: f => f.side === 4 ? ramps.bamboo[f.y ? 3 : 4] : shade('bamboo', 2, f),
  sharleg: f => f.side < 4 && (f.y === 1 || f.y === 4) ? ramps.bamboo[3] : coat(f, 4),
  sharpaw(f) {
   const {x, side} = f
   if (side === 1 && (x === 1 || x === 3)) return ramps.bamboo[3]
   return coat(f, 5)
  },
  bluetongue: solid('ink', 4, {grain: .3}),
  saddle(f) {
   const {side, y, H} = f
   if (side < 4) return y === H - 1 ? gold(f) : jade(f)
   return rim(f) === 0 ? gold(f) : jade(f)
  },
  tray(f) {
   const {x, y, W, H, side} = f
   if (side === 4) {
    if (rim(f) === 0) return gold(f)
    if (blossom(x - 1, y - 1, W - 2, H - 2, 6)) return ramps.gold[4]
    return rim(f) === 1 ? ramps.scarlet[2] : scarlet(f)
   }
   if (side === 5) return ramps.scarlet[(x + y) % 3 ? 1 : 0]
   return y === 0 ? ramps.gold[4] : ramps.scarlet[x % 4 === 3 ? 1 : 2]
  },
  cup(f) {
   const {side, y} = f
   if (side === 4) return rim(f) === 0 ? ramps.linen[5] : ramps.gold[1]
   if (side === 5) return ramps.linen[(f.x + f.y) % 3 ? 2 : 1]
   return y === 1 ? ramps.jade[3 + f.x % 2] : shade('linen', 4, f, {grain: .16})
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true, settle: ['heart']},
   {key: 'serve', length: 3.4, gesture: true, settle: ['heart']}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   p.squat(four, .4 * breath(u))
   p.turn('head', 2 * wave(u, .1), 8 * wave(u, .2), 2 * wave(u, .35))
   p.turn('jaw', -3 * breath(4 * u))
   p.move('tongue', 0, 0, -.4 * breath(4 * u))
   p.turn('tail', 0, 10 * wave(u, 0, 3))
   floppy(p, 2 * wave(u, .3), 10 * bounce(u, .46, .03))
   p.turn('bell', 4 * wave(u, .4))
   p.blink(t, .9, 2.6)
  },
  walk(p, u) {
   for (const leg of four) {
    p.turn(leg, 20 * wave(u, diagonal(leg)))
    p.move(leg, 0, 1.4 * lift(u, diagonal(leg)))
   }
   p.turn('heart', 1.5 * wave(u, .25, 2), 0, 1.5 * wave(u))
   level(p, 1.5 * wave(u, .3, 2), 1.5 * wave(u, .05))
   cups.forEach((cup, i) => p.move(cup, 0, .3 * lift(u, .15 + i * .2, 2)))
   p.turn('teapot', 0, 0, 1.5 * wave(u, .1, 2))
   p.turn('head', 3 * wave(u, .1, 2), 4 * wave(u))
   p.turn('jaw', -5 - 2 * wave(u, 0, 2))
   p.move('tongue', 0, 0, -.6)
   floppy(p, 8 * wave(u, .2, 2))
   p.turn('tail', 0, 14 * wave(u))
   p.turn('bell', 10 * wave(u, .2, 2))
  },
  serve(p, u, t) {
   const down = hold(u, .1, .3, .56, .74), clink = bounce(u, .31, .035)
   const paw = hold(u, .64, .72, .82, .9), proud = hold(u, .62, .72, .86, .98)
   lean(p, -14 * down)
   level(p, -14 * down)
   p.turn('head', -16 * down + 8 * proud, 0, 4 * proud)
   floppy(p, -10 * down + 6 * proud)
   cups.forEach((cup, i) => p.move(cup, 0, .9 * bounce(u, .31 + i * .02, .035)))
   p.turn('teapot', 0, 0, 3 * clink)
   p.turn('leg_front_right', 38 * paw)
   p.move('leg_front_right', 0, -.6 * paw, -1.8 * paw)
   p.turn('jaw', -10 * proud)
   p.move('tongue', 0, 0, -.8 * proud)
   p.turn('tail', 0, 20 * wave(u, 0, 10) * hold(u, .3, .4, .88, .98))
   p.turn('bell', 12 * bounce(u, .74, .06) * wave(u, 0, 8))
   p.shut(hold(u, .22, .28, .5, .56))
  },
  hit(p, u) {
   const k = breath(u)
   p.squat(four, .8 * k)
   p.turn('head', 6 * k, 10 * k)
   floppy(p, 14 * k, 6 * k)
   p.move('tray', 0, 1.2 * arc(u))
   cups.forEach((cup, i) => p.move(cup, 0, .8 * arc((u - .1 - i * .05) / .8)))
   p.turn('tail', 0, 0, 10 * k)
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const stagger = hold(u, 0, .1, .14, .26), fall = unit((u - .2) / .3) ** 2, thud = bounce(u, .52, .05), limp = smooth((u - .5) / .3)
   const tip = smooth((u - .52) / .12)
   p.turn('heart', -4 * fall + 3 * thud, 0, 4 * stagger * wave(u, 0, 4))
   for (const leg of four) {
    const front = leg.includes('front')
    p.turn(leg, front ? 78 * fall : -80 * fall, 0, (leg.endsWith('right') ? 1 : -1) * 6 * limp)
    p.move(leg, 0, -1.5 * fall, (front ? -2.4 : 2.4) * fall)
   }
   p.turn('head', -12 * limp - 4 * fall, 10 * limp, 8 * limp)
   p.move('head', 0, -.6 * limp, -1.4 * limp)
   floppy(p, -16 * limp, 8 * limp)
   p.turn('jaw', -5 * limp)
   p.move('tongue', 0, 0, -.6 * limp)
   p.turn('tail', 70 * limp)
   p.move('tray', 0, .8 * thud)
   p.turn('cup_front', 0, 0, -86 * tip)
   p.move('cup_front', 0, 2 * tip)
   p.turn('cup_rear', 0, 30 * tip, 0)
   p.turn('teapot', 0, 0, 6 * tip)
   p.turn('bell', 24 * thud)
   p.shut(smooth((u - .44) / .14))
  }
 }
}
