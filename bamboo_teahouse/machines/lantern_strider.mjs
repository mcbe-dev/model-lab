import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, bounce, hit} from '../beats.mjs'
import {ring, stride} from '../limbs.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, grain, clamp} from '../pigments.mjs'
import {steam} from './parts.mjs'
import {puffs, drop, shutdown} from './moves.mjs'

const {abs, sin, cos, PI} = Math
const quarters = [0, 1, 2, 3]
// The stilts hang from a crossbar at hip height. The fork above it carries the lantern on two pins at its middle, so
// the lantern can rock without its frame.
const hip = 34, axle = hip + 14
// The sign for fire, painted on the front and the back of the paper.
const fire = ['...#...', '.#.#.#.', '...#...', '..#.#..', '##...##']

export default {
 id: 'lantern_strider',
 story: 'A paper lantern on two bamboo stilts. It walks the courtyard at dusk with a pinwheel turning on its roof, and late guests follow its glow down to the night market.',
 role: 'Creature', health: 30, collision: {width: 1, height: 3.4}, yaw: .6, pitch: .2,
 build({bone, box, drum}) {
  // Eight plates that lean from the belly to a ring: `way` 1 closes the lantern at the top, -1 at the bottom.
  const shoulder = (paint, way) => {
   for (let i = 0; i < 8; i++) {
    const a = i * PI / 4, y = axle + way * 2.5, x = -7.5 * sin(a), z = -7.5 * cos(a)
    box(paint, x, y + way * 2.3, z, 7, 5, 1, {pitch: way * 36, yaw: i * 45, pivot: [x, y, z]})
   }
  }
  bone('heart', 0, hip, 0, null)
  box('iron', 0, hip, 0, 5, 4, 5)
  box('iron', 0, hip, 0, 12, 2, 3)
  for (const [w, d] of [[11, 7], [7, 11]]) box('brassplate', 0, hip + 3, 0, w, 2, d)
  for (const s of sides) {
   box('iron', s * 6.6, hip + 4, 0, 2, 7, 3, {roll: -s * 50})
   box('iron', s * 9.5, hip + 9.3, 0, 2, 8, 3, {roll: -s * 8})
   box('brassplate', s * 9.8, axle, 0, 2, 4, 4)
  }
  box('iron', 0, hip + 2, 8.5, 2, 2, 8)
  box('iron', 0, hip + 5.5, 12, 2, 7, 2)
  box('iron', 0, axle - 3, 12, 4, 5, 4)
  box('brassplate', 0, axle, 12, 5, 1, 5)
  bone('flame_0', 0, hip + 4, 0)
  box('blaze', 0, hip + 5.5, 0, 5, 3, 5, {yaw: 45})
  bone('flame_1', 0, hip + 4, 0)
  box('core', 0, hip + 6, 0, 3, 4, 3)
  bone('lantern', 0, axle, 0)
  drum('hoop', 0, axle - 6.4, 0, 12, 2)
  shoulder('hearth', -1)
  for (const i of quarters) box(i ? 'belly' : 'belly:sign', 0, axle, 0, 7, 5, 16, {yaw: i * 45})
  shoulder('crown', 1)
  bone('roof', 0, axle + 6, 0, 'lantern')
  box('hoop', 0, axle + 6.5, 0, 11, 2, 11)
  for (const i of quarters) {
   const a = i * PI / 2, at = r => [-r * sin(a), -r * cos(a)], [x, z] = at(3.4), [X, Z] = at(7), [u, v] = [-10 * sin(a + PI / 4), -10 * cos(a + PI / 4)]
   box('tiles', x, axle + 10, z, 9, 1, 6, {pitch: -36, yaw: i * 90})
   box('tiles', X, axle + 8.2, Z, 17, 1, 5, {pitch: 6, yaw: i * 90})
   box('horn', u, axle + 9.4, v, 2, 1, 6, {pitch: 34, yaw: i * 90 + 45})
  }
  box('rod', 0, axle + 14, 0, 2, 7, 2)
  box('brassplate', 0, axle + 17, -2, 3, 3, 7)
  bone('pinwheel', 0, axle + 17, -6, 'roof')
  box('brassplate', 0, axle + 17, -6.5, 2, 2, 2)
  for (const i of quarters) {
   // A folded vane, wide at the hub and narrow at the tip: a flat blade and a flap that stands up beside it.
   const at = (a, b) => [[a, b], [-b, a], [-a, -b], [b, -a]][i], [x, y] = at(1.5, 4), [X, Y] = at(3.8, 2.5), paint = i % 2 ? 'sail:scarlet' : 'sail:dough'
   box(paint, x, axle + 17 + y, -6, 3, 7, 1, {roll: i * 90})
   box(paint, X, axle + 17 + Y, -6.6, 3, 4, 1, {yaw: -35, roll: i * 90})
  }
  for (const s of sides) {
   bone('tassel_' + side(s), s * 8.5, axle + 8, -8.5, 'roof')
   box('cord', s * 8.5, axle + 7, -8.5, 1, 3, 1)
   box('brassplate', s * 8.5, axle + 5, -8.5, 2, 2, 2)
   box('silk', s * 8.5, axle + 1.5, -8.5, 3, 6, 3)
  }
  bone('tag', 9, axle + 8, 6, 'roof')
  box('cord', 9, axle + 7, 6, 1, 3, 1)
  box('slip', 9, axle + 2.5, 6, 1, 7, 4)
  for (const s of sides) {
   const x = s * 7.5, name = side(s)
   bone('leg_' + name, x, hip, 0)
   box('iron', x, hip, 0, 4, 5, 4)
   box('brassplate', x, hip, 0, 5, 2, 2)
   box('rod', x, 26.5, 2.25, 3, 15, 3, {pitch: -17})
   for (const y of [23, 29]) box('lashing', x, y, (hip - y) * .3, 4, 1, 4, {pitch: -17})
   bone('shin_' + name, x, 19, 4.5, 'leg_' + name)
   box('iron', x, 19, 4.5, 3, 4, 4)
   box('brassplate', x, 19, 4.5, 5, 2, 2)
   box('rod', x, 11.5, 2.25, 2, 14, 2, {pitch: 17})
   box('lashing', x, 12, 2.4, 3, 1, 3, {pitch: 17})
   bone('foot_' + name, x, 4, 0, 'shin_' + name)
   box('iron', x, 4, 0, 3, 3, 3)
   box('plank', x, 2.5, -1, 5, 1, 9)
   for (const z of [-3.5, 1.5]) box('iron', x, 1, z, 5, 2, 2)
  }
  steam(bone, box, 0, axle - 3, 12, 'heart', 3)
 },
 coats: {
  // Glowing paper: a rib every third row, and the fire inside shines brightest low in the middle of each side.
  belly(f, sign) {
   const {x, y, side} = f, far = abs(x - 3)
   if (side > 3) return ramps.lamp[(x + y) % 3 ? 0 : 1]
   if (sign && fire[y]?.[x] === '#') return ramps.ink[1]
   if (y % 3 === 2) return ramps.lamp[far > 2 ? 0 : 1]
   return far < 2 ? ramps.ember[sign ? 1 : 0] : ramps.lamp[far < 3 ? 4 : 3]
  },
  hearth(f) {
   const far = abs(f.x - 3)
   if (f.side > 3) return ramps.lamp[1]
   if (f.y % 3 === 1) return ramps.lamp[far > 2 ? 0 : 1]
   return far < 2 ? ramps.lamp[f.y ? 5 : 4] : ramps.lamp[far < 3 ? 4 : 3]
  },
  crown(f) {
   const far = abs(f.x - 3)
   if (f.side > 3) return ramps.lamp[0]
   if (f.y % 3 === 1) return ramps.scarlet[1]
   return ramps.lamp[(f.y > 1 ? 3 : 2) - (far > 1 ? 1 : 0)]
  },
  hoop: f => f.side < 4 && f.y ? ramps.gold[f.x % 4 ? 3 : 5] : grain('ink', 1, f, .3, 1),
  tiles(f) {
   const {x, y, side} = f
   if (side < 4) return ramps.gold[x % 3 ? 3 : 5]
   if (side === 5) return ramps.scarlet[x % 3 ? 1 : 0]
   return ramps.jade[[1, 3, 4][x % 3] - (y % 5 === 4 ? 1 : 0)]
  },
  horn: f => ramps.gold[f.side === 4 ? 4 : f.side === 5 ? 1 : 3],
  blaze: f => ramps.lamp[clamp(5 - f.y * .8 - (f.x + f.y) % 2, 5)],
  core: f => ramps.ember[clamp(3 - f.y / 2 + (f.x + f.side) % 2, 3)],
  sail(f, name) {
   const last = ramps[name].length - 1
   return ramps[name][f.side % 2 === 0 || f.side > 3 ? last - 3 : f.x === 0 ? last : f.y === f.H - 1 ? last - 2 : last - 1]
  },
  silk: f => f.side > 3 ? ramps.jade[2] : f.y === 0 ? ramps.gold[3] : f.y === f.H - 1 && f.x % 2 ? ramps.jade[1] : ramps.jade[(f.x + f.side) % 2 ? 3 : 5],
  lashing: f => f.side > 3 ? ramps.scarlet[(f.x + f.y) % 3 ? 1 : 2] : ramps.scarlet[(f.x + f.side) % 2 ? 4 : 2],
  slip: f => f.y < 1 || f.side % 2 ? ramps.scarlet[3] : f.x > 0 && f.x < 3 && f.y % 2 ? ramps.ink[1] : ramps.dough[5]
 },
 motion: {
  clips: [
   {key: 'idle', length: 3, loop: true}, {key: 'walk', length: 1.5, loop: true, pace: true},
   {key: 'whirl', length: 3, gesture: true}, hit(.5), shutdown(2.5)
  ],
  spins: {pinwheel: {axis: 'roll', rate: {idle: 240, walk: 720, whirl: 900, hit: 300}}},
  dangles: {
   tassel_right: {hz: 1.5, fade: .16, hang: true, limit: [12, 8, 12], whirl: {limit: [12, 20, 24]}, death: {limit: [34, 8, 34]}},
   tassel_left: {hz: 1.6, fade: .16, hang: true, limit: [12, 8, 12], whirl: {limit: [12, 20, 24]}, death: {limit: 4}},
   tag: {hz: 2.1, fade: .14, hang: true, limit: [8, 12, 8], whirl: {limit: [8, 14, 18]}, death: {limit: 4}}
  },
  // Poses the frame over the stilts. The knees always keep a little bend, so no step ever pulls a stilt off its hip.
  frame(p, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0, roll = 0}) {
   p.move('heart', x, y - 1.2, z)
   p.turn('heart', pitch, yaw, roll)
  },
  // Two flames that flicker against each other. `n` is whole in a loop.
  burn(p, u, n, size = 1) {
   for (const i of [0, 1]) {
    const k = wave(u, i * .4, n) * .6 + wave(u, i * .3, 2 * n + 1) * .4
    p.grow('flame_' + i, size * (1 - .1 * k), size * (1 + .2 * k), size * (1 - .1 * k))
   }
  },
  // Balance: the weight wanders from stilt to stilt, the free heel comes up, and the lantern rocks against the frame.
  idle(p, u) {
   const sway = wave(u), over = s => unit(-s * sway)
   this.frame(p, {x: 3 * sway, y: -.8 * breath(2 * u), z: .8 * wave(u, 0, 2), pitch: 1.2 * wave(u, 0, 2), yaw: 3 * sway, roll: -2.6 * sway})
   p.turn('lantern', -3 * wave(u, .1, 2) - 3 * wave(.1), 0, 3 * sway)
   for (const s of sides) p.foot('leg_' + side(s), {pitch: -16 * smooth(over(s))})
   this.burn(p, u, 3)
   puffs(p, u, {cycles: 2, strength: 1.2, travel: [1.5, 11, 4]})
  },
  // Long strides of a stilt walker. The frame vaults over the planted stilt and sinks between two steps.
  walk(p, u) {
   const over = wave(u, .05), vault = -wave(u, -.075, 2)
   this.frame(p, {x: 3.4 * over, y: -1.4 + .9 * vault, pitch: -5 + 1.4 * wave(u, .02, 2), yaw: 6 * wave(u, -.25), roll: -3.4 * over})
   p.turn('lantern', 3 + 5 * wave(u, .16, 2), -3 * wave(u, -.17), -3 * wave(u, .15))
   for (const s of sides) {
    const {reach, rise, peel, toe} = stride(u, s > 0 ? 0 : .5)
    p.foot('leg_' + side(s), {x: s * (rise - 1.5), y: 4.5 * rise, z: -12 * reach, pitch: 20 * toe - 32 * peel})
   }
   this.burn(p, u, 2)
   puffs(p, u, {cycles: 2, strength: 1.3, travel: [0, 7, 15]})
  },
  // It braces one stilt behind it, ducks, and stands up into a gale from its own pinwheel.
  whirl(p, u, t) {
   const back = smooth((u - .04) / .1) * (1 - smooth((u - .8) / .12)), lifted = bounce(u, .09, .05) + bounce(u, .86, .06)
   const duck = hold(u, .04, .17, .2, .28), gale = hold(u, .2, .29, .64, .74), shake = gale * wave(t, 0, 7), rest = ring(t, 2.05, 1.6, 3.2)
   this.frame(p, {
    x: 1.2 * back, y: -8.5 * duck - .9 * back, z: 3.5 * duck + 1.5 * back - 2.5 * gale, yaw: -5 * back,
    pitch: 8 * duck - 9 * gale + .5 * shake + 3 * rest, roll: -.8 * shake
   })
   p.turn('lantern', 9 * duck - 11 * gale + 1.2 * shake + 11 * rest, 0, 1.6 * gale * wave(t, .2, 7))
   for (const s of sides) {
    p.turn('tassel_' + side(s), -20 * gale, 0, s * 22 * gale)
    p.foot('leg_' + side(s), s < 0 ? {x: -back, y: 2.5 * lifted, z: 9 * back} : {})
   }
   p.turn('tag', -12 * gale, 0, 16 * gale)
   this.burn(p, u, 9, 1 + .35 * gale - .25 * duck)
   puffs(p, u, {cycles: 6, strength: 1.2 + .9 * gale, travel: [1, 11 + 4 * gale, 4 + 9 * gale]})
  },
  // Knocked sideways, it throws one stilt out, catches itself on it and steps back in.
  hit(p, u, t) {
   const k = hold(u, 0, .2, .3, .95), out = hold(u, .02, .3, .55, .9), air = bounce(u, .17, .15) + .7 * bounce(u, .73, .17), rest = 1 - smooth((u - .6) / .4)
   this.frame(p, {x: 7 * k, y: -2.6 * out, z: 1.5 * k, pitch: 5 * k, yaw: -7 * k, roll: -12 * k})
   p.turn('lantern', 12 * rest * ring(t, 0, 3.2, 4), 0, 8 * rest * ring(t, .02, 3.6, 4))
   for (const s of sides) p.foot('leg_' + side(s), s > 0 ? {x: 10 * out, y: 2.6 * air} : {pitch: -16 * k})
   this.burn(p, u, 2, 1 - .4 * k)
   puffs(p, u, {cycles: 1, strength: 1.6 * k, travel: [-3, 9, 4]})
  },
  // One knee folds, the frame hangs over it for a moment and falls on its side, and the stilts drop after it.
  death(p, u, t) {
   const jolt = hold(u, 0, .05, .08, .2), sag = smooth((u - .06) / .2), fall = drop((u - .24) / .28), limp = smooth((u - .3) / .22)
   const thud = bounce(u, .59, .07) + .3 * bounce(u, .7, .045), after = ring(t, 1.3, 2.2, 3.4)
   this.frame(p, {x: 4 * sag - 10 * fall, y: -7 * sag, z: 2 * sag, pitch: 4 * jolt - 5 * sag * (1 - fall), yaw: -8 * sag * (1 - fall) + 10 * fall, roll: -12 * sag - 78 * fall + 5 * thud})
   p.turn('lantern', 6 * jolt - 7 * sag + 14 * after, 0, -2 * sag + 4 * after)
   for (const s of sides) {
    p.foot('leg_' + side(s), {})
    // The lower stilt stays folded behind, the upper one drops over it to the floor in front.
    p.ease('leg_' + side(s), limp, s > 0 ? -42 : 22, 0, s > 0 ? -3 : 38.4)
    p.ease('shin_' + side(s), limp, s > 0 ? 36 : 8)
    p.ease('foot_' + side(s), limp, s > 0 ? -20 : -14)
   }
   p.turn('tassel_right', 26 * fall)
   p.turn('pinwheel', 0, 0, 765 * (1 - (1 - unit(u / .75)) ** 2.4))
   this.burn(p, u, 6, 1 - .55 * smooth((u - .3) / .5))
   puffs(p, u, {cycles: 3, strength: 1.3 * (1 - smooth((u - .3) / .3)), travel: [1, 11, 4]})
   p.land()
   p.move('heart', 0, 1.7 * thud)
  }
 }
}
