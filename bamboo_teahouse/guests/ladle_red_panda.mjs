import {sides} from '../kit.mjs'
import {wave, breath, hold, hit, death, four, trot, flinch, topple, bow, hipsAt, earFlick} from '../beats.mjs'
import {ramps, rim, grain, shade, solid, ringed} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const redTail = ['tail_0', 'tail_1', 'tail_2']
function brush(p, u, amount, cycles = 1) {
 redTail.forEach((name, i) => p.turn(name, amount * wave(u, .1 * i, cycles), amount * (2 + i) * wave(u, .12 * i + .1, cycles)))
}
const redPandaHips = hipsAt(-3.5, 6)

export default {
 id: 'ladle_red_panda',
 story: 'A red panda who keeps the soup ladle strapped to its back like a sword. When anyone comes too close to the pot it rears up on its hind legs to look twice as big.',
 role: 'Creature', health: 16, collision: {width: .8, height: 1.2}, yaw: .62, pitch: .24,
 build({bone, box, drum, gaze}) {
  bone('heart', 0, 8, 1, null)
  box('redpanda', 0, 10.5, 1.5, 8, 6, 14)
  box('jade', 0, 10.5, 1, 9, 7, 2)
  bone('ladle', 0, 14, 2)
  box('chopstick', -1.5, 14.5, -1, 1, 1, 13, {pitch: -10})
  drum('ladlebowl', -1.5, 15, 7.5, 6, 2)
  bone('head', 0, 12, -5)
  box('redpandahead', 0, 13.5, -8.5, 9, 7, 6)
  box('redpandamuzzle', 0, 12, -12.5, 4, 3, 2)
  box('nose', 0, 13, -13.8, 2, 1, 1)
  gaze('head', 2.5, 14.5, -11.5, {eye: 'bead', lid: 'redpandahead', w: 1, h: 2})
  for (const s of sides) {
   bone('ear_' + side(s), s * 3.5, 17, -8.5, 'head')
   box('redpandaear', s * 3.8, 18, -8.5, 3, 3, 1, {roll: -s * 10})
  }
  for (const s of sides) for (const [name, z] of [['front', -3.5], ['rear', 6]]) {
   bone('leg_' + name + '_' + side(s), s * 2.8, 8, z)
   box('redpandaleg', s * 2.8, 4, z, 3, 8, 3)
  }
  let z = 8.5, y = 11
  ;[10, -5, -25].forEach((pitch, i) => {
   const a = pitch * Math.PI / 180, d = 5
   bone('tail_' + i, 0, y, z, i ? 'tail_' + (i - 1) : 'heart')
   box('ringtail', 0, y - Math.sin(a) * d / 2, z + Math.cos(a) * d / 2, 4, 4, d, {pitch})
   y -= Math.sin(a) * d
   z += Math.cos(a) * d
  })
 },
 coats: {
  redpanda(f) {
   if (f.side === 5) return grain('ink', 2, f, .25)
   if (f.side < 4 && f.y >= f.H - 2) return grain('ink', 2, f, .25)
   return shade('bay', 4, f, {grain: .22})
  },
  // Red panda face: white brows and cheeks, dark tear marks running down from the eyes.
  redpandahead(f) {
   const {x, y, W, H, side} = f
   if (side === 1) {
    if (y === 1 && (x === 1 || x === W - 2)) return ramps.linen[5]
    if (y >= H - 3 && (x < 2 || x > W - 3)) return grain('linen', 4, f, .2)
    if (y >= H - 3 && (x === 2 || x === W - 3)) return ramps.bay[1]
   }
   return shade('bay', 4, f, {grain: .2})
  },
  redpandamuzzle: solid('linen', 4, {grain: .2}),
  // Ears: russet backs, a white rim along the top and a dark inside.
  redpandaear: f => f.side === 1 && f.y === 0 ? ramps.linen[5] : f.side === 1 ? ramps.ink[f.x === 1 ? 1 : 2] : shade('bay', 4, f),
  redpandaleg: solid('ink', 2, {grain: .22}),
  ringtail: f => ringed(f, 'bay', 4, 'bay', 1),
  // Ladle bowl: polished iron with a bright rim and a darker hollow.
  ladlebowl(f) {
   if (f.side === 4) return rim(f) === 0 ? ramps.iron[4] : grain('iron', 1, f, .3)
   return f.y === 0 ? ramps.iron[4] : grain('iron', 3, f, .3)
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 3.6, loop: true}, {key: 'walk', length: .7, loop: true, settle: ['heart']},
   {key: 'rear', length: 3, gesture: true, settle: ['heart']}, hit(), death(2.4)
  ],
  idle(p, u, t) {
   p.squat(four, .3 * breath(u))
   p.turn('head', 2 * wave(u, .1), 9 * wave(u, .25), 3 * wave(u, .4))
   p.turn('ladle', 0, 0, 1.2 * wave(u, .3))
   brush(p, u, 2)
   earFlick(p, u, .35, 12)
   p.blink(t, 1.2, 3.1)
  },
  walk(p, u) {
   trot(p, u, {swing: 24, rise: 1.1})
   p.turn('heart', 1.2 * wave(u, .25, 2), 2 * wave(u), 1.5 * wave(u))
   p.turn('ladle', 2 * wave(u, .3, 2), 0, 2 * wave(u, .35))
   p.turn('head', 3 * wave(u, .1, 2), -3 * wave(u))
   brush(p, u, 3)
  },
  rear(p, u, t) {
   const up = hold(u, .08, .26, .64, .82), shake = up * wave(u, 0, 5)
   bow(p, 34 * up, redPandaHips)
   for (const s of sides) p.turn('leg_front_' + side(s), 30 * up + 6 * shake, 0, s * 34 * up)
   p.turn('head', -26 * up, 0, 6 * shake)
   p.turn('ladle', -4 * up)
   redTail.forEach((name, i) => p.turn(name, -10 * up * (i + 1)))
   for (const s of sides) p.turn('ear_' + side(s), 10 * up)
   p.blink(t, 2.5)
  },
  hit(p, u) {
   const k = flinch(p, u)
   p.turn('ladle', 5 * k, 0, 6 * k)
   redTail.forEach((name, i) => p.turn(name, -6 * k * (i + 1)))
  },
  death(p, u) {
   const {fall, limp} = topple(p, u)
   p.turn('ladle', 0, 0, 8 * fall)
   redTail.forEach((name, i) => p.turn(name, 6 * limp, 0, 0))
   for (const s of sides) p.turn('ear_' + side(s), -12 * limp)
  }
 }
}
