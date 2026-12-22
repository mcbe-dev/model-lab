import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, arc, bounce, hit, death} from '../beats.mjs'
import {ramps, cream} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {cos, max, PI} = Math

function dumpling(f, i) {
 const {side, x, y, W} = f, X = Math.abs(x + .5 - W / 2)
 if (side === 1) {
  if (X > 5 && y > 5 && y < 8) return ramps.pink[3]
  if (i !== 0 && X < 2 && y === 6 || X < 1 && y === 7 && i !== 0) return ramps.scarlet[y === 6 ? 3 : 4]
  if (i === 0 && (y === 6 && X > 1 && X < 2 || y === 7 && X < 1)) return ramps.wood[1]
 }
 return cream(f)
}
const trio = [0, 1, 2]
function waveHands(p, i, amount) {
 for (const s of sides) p.turn('hand_' + i + '_' + side(s), 0, 0, s * amount)
}

export default {
 id: 'dumpling_trio',
 story: 'Three dumplings escaped the same basket and never agreed on a leader. They settle arguments by standing on each other.',
 role: 'Creature', health: 18, collision: {width: 1.4, height: 1.2}, yaw: .3, pitch: .3,
 build({bone, box, gaze}) {
  bone('heart', 0, 0, 0, null)
  for (const [i, [x, z]] of [[-14, 4], [14, 4], [0, -11]].entries()) {
   const sprite = 'sprite_' + i
   bone(sprite, x, 3, z)
   box('dumpling:' + i, x, 8.5, z, 15, 10, 11)
   box('dough', x, 8.5, z, 17, 6, 8)
   box('dough', x, 8.5, z + .2, 11, 12, 9)
   for (const [dx, dz, yaw] of [[-4, 0, 20], [4, 0, -20], [0, -3, 45], [0, 3, 45], [0, 0, 0]]) box('dough', x + dx, 15, z + dz, 4, 2, 4, {yaw})
   gaze(sprite, 4, 9.5, z - 5.5, {eye: 'bead', lid: 'dozing', w: 3, h: 3, at: x, name: 'lids_' + i, wink: i ? undefined : -1})
   bone('sprig_' + i, x, 15.5, z, sprite)
   for (const s of sides) box('scallion', x + s * 2.2, 18.5, z, 3, 6, 3, {roll: -s * 16})
   for (const s of sides) {
    bone('hand_' + i + '_' + side(s), x + s * 8, 8, z, sprite)
    box('dough', x + s * 10.4, 8, z, 4, 4, 4, {roll: s * 14})
    bone('foot_' + i + '_' + side(s), x + s * 3.6, 3, z, sprite)
    box('crust', x + s * 3.6, 1.5, z - .5, 3, 3, 4)
   }
  }
 },
 coats: {
  dumpling: (f, i) => dumpling(f, Number(i))
 },
 motion: {
  clips: [
   {key: 'idle', length: 2.4, loop: true}, {key: 'hop', length: .9, loop: true, travel: true},
   {key: 'tower', length: 4.4, gesture: true}, hit(), {...death(1.8), settle: trio.map(i => 'sprite_' + i)}
  ],
  idle(p, u, t) {
   for (const i of trio) {
    const skip = arc((u - .08 - i * .3) / .16)
    p.move('sprite_' + i, 0, 5 * skip)
    p.turn('sprite_' + i, 0, 8 * wave(u, i / 3), 3 * wave(u, i / 3 + .2) * (skip > 0 ? 1 : 0))
    waveHands(p, i, 8 * wave(u, i / 3, 2) + 22 * skip)
    for (const s of sides) p.turn('foot_' + i + '_' + side(s), 0, 0, s * 12 * skip)
    p.turn('sprig_' + i, 5 * wave(u, i / 3, 2), 0, 6 * wave(u, i / 3 + .2))
   }
   p.blink(t, .5, 1.9)
  },
  hop(p, u) {
   for (const i of trio) {
    const v = (u + i / 3) % 1, air = arc((v - .2) / .6)
    p.move('sprite_' + i, 0, 8 * air)
    p.turn('sprite_' + i, 10 * air * cos(PI * unit((v - .2) / .6)))
    waveHands(p, i, 30 * air)
    for (const s of sides) p.turn('foot_' + i + '_' + side(s), -24 * air)
    p.turn('sprig_' + i, -12 * wave(v, .1))
   }
  },
  tower(p, u, t) {
   const spots = [[14, 21.4, -15], [-14, 42.8, -15]]
   spots.forEach(([x, y, z], i) => {
    const up = [(u - .06) / .16, (u - .24) / .2][i], down = [(u - .8) / .14, (u - .68) / .16][i]
    const rise = smooth(up * 1.7) * (1 - smooth(down * 1.7 - .7)), over = smooth((up - .4) / .6) * (1 - smooth(down / .6))
    const leap = 5 * arc(up) + 4 * arc(down)
    p.move('sprite_' + i, x * over, y * rise + leap, z * over)
    waveHands(p, i, 34 * max(arc(up), arc(down)) + 12 * hold(u, .44, .48, .62, .68) * wave(u, i / 2, 8))
    for (const s of sides) p.turn('foot_' + i + '_' + side(s), -20 * max(arc(up), arc(down)))
   })
   const proud = hold(u, .2, .28, .78, .9)
   waveHands(p, 2, 20 * proud + 8 * proud * wave(u, 0, 6))
   p.blink(t, 1, 2.2, 2.5)
  },
  hit(p, u) {
   for (const i of trio) {
    p.move('sprite_' + i, 0, 4 * arc(u))
    p.turn('sprite_' + i, 0, 0, (i - 1) * 12 * breath(u))
    waveHands(p, i, 34 * breath(u))
   }
   p.shut(hold(u, 0, .2, .7, 1))
  },
  death(p, u) {
   const falls = [[0, 0, 1], [0, 0, -1], [1, 0, 0]]
   for (const i of trio) {
    const k = unit((u - .08 - i * .1) / .34) ** 2 * 92 - 8 * bounce(u, .52 + i * .1, .05)
    p.turn('sprite_' + i, ...falls[i].map(v => v * max(0, k)))
    waveHands(p, i, -14 * smooth((u - .3) / .3))
    p.turn('sprig_' + i, 0, 0, 8 * smooth((u - .4) / .3))
   }
   p.shut(smooth((u - .4) / .14))
  }
 }
}
