import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death, four} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob} from '../gait.mjs'
import {ramps, grain, pelt, jag, rim, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, asin, atan2, PI} = Math
const matcha = ['3f5a22', '5c7a2c', '7c983a', '9cb44c', 'bacc6a', 'd4e08e']
const rad = degrees => degrees * PI / 180
// Eight groups of tines around the bell. Group 0 lies on the brow and the rest follow around the creature's right side.
const ring = [0, 1, 2, 3, 4, 5, 6, 7]
const spin = i => i * 45
// Lifts one group of tines away from the body, or with a negative amount presses it on.
const lift = (p, i, amount) => p.turn('tines_' + i, amount * cos(rad(spin(i))), 0, -amount * sin(rad(spin(i))))

export default {
 id: 'tea_whisk_hedgehog',
 story: 'A hedgehog whose spines grew in like the tines of a bamboo tea whisk. It froths a bowl of matcha by shaking itself, and nobody else is allowed to try.',
 role: 'Creature', health: 12, collision: {width: .9, height: 1.2}, yaw: .62, pitch: .22,
 build({bone, box}) {
  bone('heart', 0, 5, 2, null)
  box('belly', 0, 5.4, 1.5, 7, 6, 10)
  box('belly', 0, 5.1, 1.6, 5, 5, 12)
  bone('tail', 0, 5, 7)
  box('stub', 0, 4.8, 8, 2, 2, 2, {pitch: -20})

  // The whisk stands on its tines over the back. The slats leave the waist, flare out and curl back in at the dyed tip.
  // Over the face they rise like a fringe, so the rim of the bell runs up from the rump to the brow.
  // A small step sideways keeps the flanks of a tip off the flanks of its slat.
  const slat = (paint, angle, radius, y, tilt, h, step = 0) => {
   const [c, k] = [cos(rad(angle)), sin(rad(angle))], out = sin(rad(tilt)) * h, down = cos(rad(tilt)) * h, r = radius + out / 2
   box(paint, step * c - r * k, y - down / 2, 2 - step * k - r * c, 2, h, 1, {pitch: tilt, yaw: angle})
   return [radius + out * .95, y - down * .95]
  }
  // An octagon that leans back with the culm. Its four boxes end at four heights, so no two cut faces share a plane.
  const tilt = rad(7), [c, k] = [cos(tilt), sin(tilt)]
  const culm = (paint, y, across, h) => {
   for (const [i, yaw] of [0, 90, 45, 135].entries()) {
    const a = rad(yaw), up = y - 12.4 + i * .25
    box(paint, 0, 12 + up * c, 2 + up * k, Math.round(across * .414), h, across, {
     pitch: atan2(k, c * cos(a)) / rad(1), yaw: asin(c * sin(a)) / rad(1), roll: atan2(k * sin(a), cos(a)) / rad(1)
    })
   }
  }
  bone('whisk', 0, 11, 2)
  culm('band', 12.9, 7, 3)
  for (const yaw of [0, 45]) box('core', 0, 7.9 + yaw / 150, 2, 7, 5, 7, {yaw})
  for (let i = 2; i < 15; i++) slat('inner', i * 22.5, 6.6, 9.2, -14, 4)
  for (const i of ring) {
   bone('tines_' + i, -3 * sin(rad(spin(i))), 11.8, 2 - 3 * cos(rad(spin(i))), 'whisk')
   for (const s of sides) {
    const angle = spin(i) + s * 11.25, rise = Math.max(0, cos(rad(angle))) ** 2
    slat('tip', angle, ...slat('tine', angle, 2.2, 13, 43 + 27 * rise, 7), -14 + 70 * rise ** 2, 2, .25)
   }
  }
  bone('handle', 0, 14, 2.2, 'whisk')
  culm('cane', 17, 5, 6)
  culm('node', 16.6, 6, 1)
  box('cut', 0, 20.5, 3.1, 3, 1, 3, {pitch: 7})

  // The face narrows in three steps from the skull to the upturned nose. The eyes sit on the corners of the middle step.
  bone('head', 0, 7, -3)
  box('face', 0, 7.1, -5.2, 9, 6, 5)
  box('cheek', 0, 5.3, -6, 10, 3, 4)
  box('mask', 0, 6.9, -8.2, 7, 5, 2)
  for (const s of sides) box('bead', s * 2.8, 7.6, -9.2, 2, 2, 1)
  bone('lids', 0, 7.6, -9.2, 'head')
  for (const s of sides) box('lid', s * 2.6, 7.6, -7.9, 3, 3, 1)
  bone('snout', 0, 5.6, -9, 'head')
  box('muzzle', 0, 5.4, -10.1, 4, 3, 2)
  box('muzzle', 0, 5.6, -11.8, 3, 2, 2)
  box('nose', 0, 6.4, -12.9, 2, 1, 1)
  bone('jaw', 0, 4.4, -9, 'head')
  box('chin', 0, 3.8, -10.2, 3, 1, 3)
  for (const s of sides) {
   bone('ear_' + side(s), s * 3.6, 9, -6.6, 'head')
   box('ear', s * 4.4, 9.7, -6.6, 3, 2, 1, {roll: -s * 25})
   box('eartip', s * 4.9, 10.9, -6.6, 2, 1, 1, {roll: -s * 25})
  }

  // The legs stand beside the belly, so no step can sink them deeper into it. The hips sit high under the tines:
  // a long lever keeps the short legs upright while the paws patter.
  for (const s of sides) for (const [name, z] of [['front', -1.8], ['rear', 5.6]]) {
   const leg = name + '_' + side(s)
   bone('leg_' + leg, s * 4, 6, z)
   box('stub', s * 4.3, 2.6, z, 3, 4, 3)
   bone('paw_' + leg, s * 4, 1.4, z, 'leg_' + leg)
   box('paw', s * 4.6, .5, z - .8, 3, 1, 4)
  }
 },
 coats: {
  // Pale belly below, brown fur where the body goes in under the tines.
  belly(f) {
   if (f.side === 4 || f.side < 4 && f.y < 2 + jag(f.x, 1, f.side)) return pelt('wood', 2, f)
   return pelt('dough', 3, f)
  },
  // The dark hollow of the bell behind the slats.
  core: f => ramps.wood[f.side < 4 && f.x % 2 ? 0 : (f.x + f.y) % 2],
  // One tine: a lit edge, a darker edge, and dark flanks that draw the gap to its neighbor. The dye starts at its end.
  tine(f) {
   const {x, y, H, side} = f
   if (side === 3) return ramps.wood[1 + y % 2]
   if (side === 5) return matcha[2]
   if (side === 0 || side === 2) return y === H - 1 ? matcha[1] : ramps.bamboo[y < 2 ? 0 : 1]
   if (side === 4) return ramps.bamboo[2]
   if (y === H - 1) return matcha[x ? 4 : 3]
   if (y === 0) return ramps.bamboo[x ? 3 : 2]
   return ramps.bamboo[(x ? 6 : 4) - (hash(x, y, 2) > .8 ? 1 : 0)]
  },
  tip(f) {
   const {x, y, side} = f
   if (side === 3) return matcha[0]
   if (side === 0 || side === 2) return matcha[1]
   return matcha[(x ? 5 : 3) - (y ? 1 : 0)]
  },
  inner(f) {
   const {x, y, H, side} = f, dyed = y >= H - 1
   if (side === 3) return ramps.wood[1 + y % 2]
   if (side === 0 || side === 2) return dyed ? matcha[0] : ramps.bamboo[0]
   if (side > 3) return matcha[1]
   return dyed ? matcha[x ? 3 : 2] : ramps.bamboo[x ? 5 : 3]
  },
  // A red cord wound between two rows of dark thread.
  band(f) {
   const {x, y, side} = f
   if (side > 3) return ramps.ink[1 + (x + y) % 2]
   if (y === 1) return ramps.scarlet[4 - x % 2]
   return ramps.ink[y ? x % 2 : 2 + x % 2]
  },
  cane(f) {
   const {x, y, H, side} = f
   if (side < 4 && (y === 3 || y === H - 1)) return ramps.bamboo[2]
   return grain('bamboo', x === 0 ? 5 : 4, f, .2)
  },
  // The cut end of the culm with its hollow.
  cut: f => f.side === 4 ? rim(f) ? ramps.wood[1 + (f.x + f.y) % 2] : ramps.bamboo[6 - f.y % 2] : ramps.bamboo[4],
  node: f => ramps.wood[f.side === 4 ? 4 : f.side === 5 ? 1 : f.x % 2 ? 2 : 3],
  face(f) {
   const {x, y, H, side} = f
   if (side < 4 && side !== 3 && y >= H - 1 - jag(x, 1, side)) return pelt('dough', 3, f, {edges: false})
   return pelt('wood', 3, f)
  },
  // Brown fur down to the eyes, cream below them and up the bridge of the nose.
  mask(f) {
   const {x, y, H, side} = f, brown = side === 1 ? center(f) < 1 ? 1 : center(f) < 2 ? 2 : 3 : 2
   if (side === 5 || side < 4 && y >= Math.min(brown, H - 1)) return pelt('dough', 4, f, {edges: false, strokes: 0})
   return ramps.wood[side === 4 ? 4 - f.x % 2 : y ? 3 : 4]
  },
  lid: f => ramps.wood[f.side === 1 && f.y === f.H - 1 ? 0 : f.side < 4 && f.y ? 3 : 4],
  cheek(f) {
   const {x, y, W, H, side} = f
   if (side === 4) return pelt('wood', 4, f)
   if (side === 1 && y === 1 && (x === 1 || x === W - 2)) return ramps.pink[4]
   if (side < 4 && y === H - 1 && x % 2) return ramps.dough[2]
   return pelt('dough', 4, f, {edges: false, strokes: .1})
  },
  muzzle: f => f.side === 4 && center(f) < 1 ? ramps.dough[3] : pelt('dough', 5, f, {strokes: .1}),
  chin: f => f.side === 4 ? ramps.pink[1 + (f.x + f.y) % 2] : ramps.dough[f.x % 2 ? 3 : 2],
  nose: f => ramps.ink[f.side === 4 || f.side === 1 && f.x === 0 ? 4 : 0],
  bead: f => f.side === 1 ? ramps.ink[f.y === 0 && f.x === 0 ? 5 : f.y === 0 ? 1 : 0] : ramps.ink[0],
  ear(f) {
   if (f.side === 1) return f.x === 1 ? ramps.pink[f.y ? 2 : 3] : ramps.wood[f.y ? 3 : 4]
   return pelt('wood', f.side === 3 ? 2 : 3, f)
  },
  stub: f => ramps.wood[f.side === 5 ? 1 : f.side === 4 || f.y === 0 ? 4 : f.y === f.H - 1 ? 2 : hash(f.x, f.y, f.side) > .75 ? 2 : 3],
  eartip: f => ramps.wood[f.side === 3 ? 3 : 4],
  paw(f) {
   if (f.side === 1) return ramps.pink[f.x === 1 ? 4 : 3]
   return ramps.pink[f.side === 5 ? 1 : f.side === 4 && f.y === 0 ? 4 : 3 - (hash(f.x, f.y, f.side) > .7 ? 1 : 0)]
  }
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: .4, loop: true, pace: true},
   {key: 'whisk', length: 3.2, gesture: true}, hit(.5), death(2.4)
  ],
  dangles: {
   ...Object.fromEntries(ring.map(i => ['tines_' + i, {hz: 4.5 + i % 3 * .4, fade: .16, limit: 9, gain: 1.6}])),
   handle: {hz: 3.4, fade: .2, limit: 7, gain: 1.4},
   ear_right: {hz: 5, fade: .3, limit: 18}, ear_left: {hz: 5, fade: .3, limit: 18}
  },
  idle(p, u, t) {
   // It sniffs the air to one side, then to the other, and the tines rise and fall with its breath.
   const look = hold(u, .1, .17, .4, .48), back = hold(u, .56, .63, .84, .92), sniff = hold(u, .18, .2, .34, .38) + hold(u, .64, .66, .78, .82)
   p.move('heart', .14 * wave(u, .1), -.25 * breath(2 * u))
   p.turn('heart', .5 * wave(u, .3), wave(u, .1), .5 * wave(u, .1))
   p.turn('head', 5 * look + 2 * back + wave(u, .1, 2), 15 * look - 13 * back, 4 * look - 3 * back)
   p.turn('snout', sniff * (4 + 5 * wave(u, 0, 14)))
   for (const i of ring) lift(p, i, 3.5 * breath(2 * u - i * .02))
   p.turn('ear_left', 0, 0, 14 * bounce(u, .3, .03))
   p.turn('ear_right', 0, 0, -14 * bounce(u, .52, .03))
   p.blink(t, .4, 2.1, 3.5)
   stand(p)
  },
  walk(p, u) {
   p.move('heart', .2 * wave(u, .25), bob(u, .25) - .15)
   p.turn('heart', 1.4 * wave(u, .1, 2), 2.5 * wave(u, .2), 1.8 * wave(u, .25))
   p.turn('head', -1.6 * wave(u, .18, 2) + 2, -2.5 * wave(u, .25), -1.8 * wave(u, .3))
   p.turn('snout', 3 * wave(u, .3, 2))
   p.turn('whisk', 1.5 * wave(u, .2, 2), 3 * wave(u, .3), 2 * wave(u, .35))
   gait(p, u, {travel: 3.2, rise: 1.1, duty: .5, peel: 18, toe: 8})
  },
  // Down on the nose and the front paws, a fast zigzag of the whole bell, then a sneeze.
  whisk(p, u, t) {
   const down = hold(u, .06, .16, .56, .64), go = hold(u, .17, .22, .5, .56), beat = go * wave(t, 0, 4), late = go * wave(t, .05, 4)
   const gasp = hold(u, .64, .73, .75, .78), sneeze = hold(u, .76, .79, .8, .9)
   p.move('heart', .8 * beat, .3 * down - .5 * sneeze + .3 * gasp, -1.2 * down + .8 * gasp - .8 * sneeze)
   p.turn('heart', -13 * down + 4 * gasp - 5 * sneeze, -3 * beat, -2.5 * beat)
   p.turn('head', -4 * down + 13 * gasp - 10 * sneeze, 3 * beat, 2.5 * beat)
   p.turn('jaw', -16 * gasp - 6 * sneeze)
   // The bell is round, so a twist alone would not show: it tips from side to side and the handle whips after it.
   p.move('whisk', .6 * late)
   p.turn('whisk', 0, 12 * late, -12 * late)
   p.turn('handle', 0, 0, -7 * late)
   for (const i of ring) lift(p, i, 12 * go + 4 * gasp + 10 * sneeze)
   p.shut(hold(u, .14, .19, .55, .61) + hold(u, .7, .75, .84, .9))
   p.blink(t, 3)
   stand(p)
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.2, drop: .8})
   for (const i of ring) lift(p, i, 16 * k)
   for (const s of sides) p.turn('ear_' + side(s), -18 * k)
   p.turn('jaw', -10 * k)
  },
  death(p, u) {
   const {shock, rest} = collapse(p, u, {height: 6, roll: 104, sag: 1})
   // Its legs are too short to stay on the floor under the roll, so they tuck in as soon as it starts.
   const tuck = smooth((u - .17) / .07)
   for (const leg of four) {
    const front = leg.includes('front')
    p.ease(leg, tuck, front ? 14 : -12, 0, leg.endsWith('right') ? 8 : -3)
    p.ease(leg.replace('leg', 'paw'), tuck, front ? 20 : -16)
   }
   for (const i of ring) lift(p, i, 12 * shock - 5 * rest)
   p.turn('jaw', -10 * smooth((u - .46) / .1) + 4 * rest)
  }
 }
}
