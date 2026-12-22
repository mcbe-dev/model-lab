import {sides} from '../kit.mjs'
import {wave, breath, hold, hit, death, four, trot, flinch, topple, bow, hipsAt} from '../beats.mjs'
import {ramps, rim, grain, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math

const spoonRows = Array.from({length: 5}, (_, i) => 'scale_' + i), spoonTail = ['tail_0', 'tail_1', 'tail_2']
function rattle(p, u, amount, cycles) {
 spoonRows.forEach((name, i) => p.turn(name, amount * max(0, wave(u, i * .12, cycles))))
}
const pangolinHips = hipsAt(-3, 6)

export default {
 id: 'spoon_pangolin',
 story: 'A pangolin whose scales are porcelain soup spoons. It rolls into a ball when startled, and the spoons rattle like a drawer full of cutlery.',
 role: 'Creature', health: 18, collision: {width: .8, height: .9}, yaw: .7, pitch: .26,
 build({bone, box, gaze}) {
  bone('heart', 0, 7, 1, null)
  box('pangolinskin', 0, 8, 1, 7, 5, 14)
  ;[[-4.5, 10.5, 8], [-1.5, 11.2, 9], [1.5, 11.5, 10], [4.5, 11.2, 9], [7.5, 10.5, 8]].forEach(([z, y, w], i) => {
   bone('scale_' + i, 0, 10, z)
   box('spoonscale', 0, y, z + .5, w, 2, 4, {pitch: -12})
  })
  let z = 8, y = 9
  ;[[15, 6], [25, 5], [35, 4]].forEach(([pitch, w], i) => {
   const a = pitch * Math.PI / 180, d = 4
   bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
   box('spoonscale', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, w, 3, d + 1, {pitch})
   y -= Math.sin(a) * d
   z += Math.cos(a) * d
  })
  bone('head', 0, 8.5, -6)
  box('pangolinskin', 0, 8.5, -8.5, 5, 4, 5)
  box('pangolinskin', 0, 7.5, -12, 3, 2, 3)
  box('nose', 0, 7.5, -13.8, 1, 1, 1)
  box('spoonscale', 0, 11, -8, 5, 1, 4)
  gaze('head', 1.5, 9.5, -11, {eye: 'bead', lid: 'pangolinskin', w: 1, h: 1})
  for (const s of sides) for (const [name, zz] of [['front', -3], ['rear', 6]]) {
   bone('leg_' + name + '_' + side(s), s * 3, 7, zz)
   box('pangolinleg', s * 3, 3.5, zz, 2, 7, 3)
  }
 },
 coats: {
  pangolinskin: solid('hide', 4, {grain: .22}),
  pangolinleg: f => f.y >= f.H - 1 ? ramps.hide[1] : shade('hide', 3, f, {grain: .22}),
  // Porcelain spoon scale: white glaze with a jade rim and a pale highlight on the bowl.
  spoonscale(f) {
   const {x, y, side} = f
   if (side === 5) return grain('linen', 2, f, .2)
   if (side === 4) {
    if (rim(f) === 0) return ramps.jade[(x + y) % 3 ? 3 : 4]
    if (rim(f) === 1 && x < f.W / 2 && y === 1) return ramps.linen[5]
    return grain('linen', 4, f, .25)
   }
   return y === 0 ? ramps.linen[4] : grain('linen', 3, f, .25)
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.4, loop: true}, {key: 'walk', length: .9, loop: true, settle: ['heart']},
   {key: 'curl', length: 3.4, gesture: true, settle: ['heart']}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   p.squat(four, .25 * breath(u))
   p.turn('head', 2 * wave(u, .1) - 6 * hold(u, .4, .46, .56, .62), 8 * wave(u, .25))
   rattle(p, u, 2 * breath(u), 1)
   spoonTail.forEach((name, i) => p.turn(name, 0, 3 * wave(u, .1 * i)))
   p.blink(t, .9, 2.5)
  },
  walk(p, u) {
   trot(p, u, {swing: 22, rise: 1})
   p.turn('heart', 1.2 * wave(u, .25, 2), 2 * wave(u), 2 * wave(u, .25))
   p.turn('head', 2 * wave(u, .1, 2), -4 * wave(u))
   rattle(p, u, 3, 2)
   spoonTail.forEach((name, i) => p.turn(name, 2 * wave(u, .1 * i, 2), 6 * wave(u, .15 * i)))
  },
  curl(p, u, t) {
   const roll = hold(u, .08, .3, .62, .84), peek = hold(u, .4, .46, .54, .6)
   bow(p, -14 * roll, pangolinHips)
   p.turn('head', -18 * roll + 12 * peek)
   spoonTail.forEach((name, i) => p.turn(name, 12 * roll, 0, 0))
   spoonRows.forEach((name, i) => p.turn(name, (i - 2) * -4 * roll))
   rattle(p, u, 4 * hold(u, .84, .88, .92, .98), 8)
   p.shut(roll * (1 - peek))
  },
  hit(p, u) {
   const k = flinch(p, u)
   rattle(p, u, 6 * k, 3)
   spoonTail.forEach(name => p.turn(name, 6 * k))
  },
  death(p, u) {
   const {limp} = topple(p, u)
   spoonTail.forEach(name => p.turn(name, 0, 8 * limp))
   rattle(p, u, 5 * hold(u, .55, .6, .64, .72), 6)
  }
 }
}
