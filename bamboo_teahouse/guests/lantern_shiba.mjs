import {sides} from '../kit.mjs'
import {wave, breath, hold, arc, bounce, hit, death, four, trot, flinch, topple, bow, hipsAt} from '../beats.mjs'
import {ramps, rim, shade, solid} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const shibaHips = hipsAt(-3.5, 6.5)
function swing(p, u, amount, cycles = 1, delay = .25) {
 p.turn('lantern', amount * wave(u, delay, cycles), 0, .6 * amount * wave(u, delay + .3, cycles))
}

export default {
 id: 'lantern_shiba',
 story: 'A shiba who walks the night guests down the mountain path. The lantern on its harness swings a little behind every step, so the light never quite stays put.',
 role: 'Creature', health: 20, collision: {width: .8, height: 1.4}, yaw: .62, pitch: .22,
 build({bone, box, gaze}) {
  bone('heart', 0, 10, 0, null)
  box('shiba', 0, 13, 1.5, 9, 8, 16)
  box('shibacream', 0, 12, -7, 7, 6, 1)
  box('collar', 0, 13.5, -3, 10, 9, 2)
  bone('pole', 0, 17, -2)
  box('chopstick', 0, 24.5, -1.5, 2, 15, 2, {pitch: 8})
  box('chopstick', 0, 32.5, 2, 2, 2, 7)
  bone('lantern', 0, 31.5, 3.5, 'pole')
  box('iron', 0, 30.5, 3.5, 1, 2, 1)
  box('iron', 0, 29, 3.5, 4, 1, 4)
  box('lantern', 0, 25.5, 3.5, 6, 6, 6)
  box('iron', 0, 22, 3.5, 4, 1, 4)
  box('fringe', 0, 19.5, 3.5, 3, 4, 0)

  bone('head', 0, 16, -6)
  box('shibahead', 0, 18, -10, 9, 8, 7)
  box('shibacream', 0, 16, -15, 5, 4, 3)
  box('nose', 0, 17.5, -16.9, 2, 1, 1)
  gaze('head', 2.5, 19, -13.5, {eye: 'bead', lid: 'shibahead', w: 1, h: 2})
  for (const s of sides) {
   bone('ear_' + side(s), s * 2.8, 22, -10, 'head')
   box('shibaear', s * 2.8, 23.5, -10, 3, 3, 2, {roll: -s * 8, pivot: [s * 2.8, 22, -10]})
   box('shibaear', s * 2.8, 25.5, -10, 1, 1, 2, {roll: -s * 8, pivot: [s * 2.8, 22, -10]})
  }
  for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 6.5]]) {
   bone('leg_' + name + '_' + side(s), s * 2.6, 10, z)
   box('shibaleg', s * 2.6, 5, z, 3, 10, 3)
  }
  bone('tail', 0, 16, 9)
  box('shiba', 0, 18.5, 9.5, 3, 5, 3, {pitch: -15})
  box('shibacream', 0, 21.5, 8.5, 3, 3, 3)
 },
 coats: {
  shiba: solid('orange', 1, {grain: .18}),
  shibacream: solid('dough', 4, {grain: .15}),
  // Shiba face: cream cheeks below the eyes and the two pale brow spots.
  shibahead(f) {
   const {x, y, W, H, side} = f
   if (side === 1) {
    if (y >= H - 3 && (x < 2 || x > W - 3)) return ramps.dough[4]
    if (y === 1 && (x === 2 || x === W - 3)) return ramps.dough[5]
   }
   if ((side === 0 || side === 2) && y >= H - 2) return ramps.dough[3]
   return shade('orange', 1, f, {grain: .18})
  },
  shibaear: f => f.side === 1 && rim(f) > 0 ? ramps.pink[3] : f.side === 1 && f.y === f.H - 1 ? ramps.dough[4] : shade('orange', 1, f),
  shibaleg: f => f.side < 4 && f.y >= f.H - 3 || f.side === 5 ? shade('dough', 4, {...f, H: 99}) : shade('orange', 1, f, {grain: .18})
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .8, loop: true, settle: ['heart']},
   {key: 'bow', length: 2.8, gesture: true, settle: ['heart']}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   p.squat(four, .35 * breath(u))
   p.turn('head', 2 * wave(u, .1), 7 * wave(u, .2), 2 * wave(u, .35))
   swing(p, u, 3, 1, .3)
   p.turn('tail', 0, 14 * hold(u, .5, .54, .7, .74) * wave(u, 0, 12))
   p.turn('ear_left', 0, 0, 10 * bounce(u, .3, .03))
   p.turn('ear_right', 0, 0, -10 * bounce(u, .82, .03))
   p.blink(t, .9, 2.5)
  },
  walk(p, u) {
   trot(p, u, {swing: 24, rise: 1.4})
   p.turn('heart', 1.5 * wave(u, .25, 2), 0, 1.2 * wave(u))
   p.turn('head', 3 * wave(u, .1, 2), 4 * wave(u))
   p.turn('pole', 0, 0, 2 * wave(u, .1))
   p.turn('lantern', 10 + 5 * wave(u, .3, 2), 0, 6 * wave(u, .35))
   p.turn('tail', 0, 16 * wave(u, 0, 2))
   for (const s of sides) p.turn('ear_' + side(s), -8)
  },
  bow(p, u, t) {
   const down = hold(u, .08, .22, .58, .72), wag = hold(u, .2, .26, .7, .8), hop = arc((u - .74) / .14)
   bow(p, -13 * down, shibaHips)
   p.move('heart', 0, 2.2 * hop)
   p.turn('head', 16 * down, 0, 8 * hold(u, .3, .38, .5, .58))
   p.turn('tail', 0, 22 * wag * wave(u, 0, 14))
   p.turn('lantern', -14 * down + 8 * hop + 4 * wag * wave(u, .2, 3))
   for (const s of sides) p.turn('ear_' + side(s), 10 * down)
   p.blink(t, 1.9)
  },
  hit(p, u) {
   const k = flinch(p, u)
   swing(p, u, 12 * k, 2)
   for (const s of sides) p.turn('ear_' + side(s), -14 * k)
   p.turn('tail', -20 * k)
  },
  death(p, u) {
   const {fall, limp} = topple(p, u)
   p.turn('pole', 0, 0, -20 * limp)
   p.turn('lantern', 0, 0, -60 * fall + 8 * bounce(u, .66, .08))
   p.turn('tail', -30 * limp)
   for (const s of sides) p.turn('ear_' + side(s), -18 * limp)
  }
 }
}
