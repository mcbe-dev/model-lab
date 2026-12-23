import {sides} from '../kit.mjs'
import {wave, breath, smooth, hold, bounce, hit, death, wag} from '../beats.mjs'
import {gait, stand, jolt, collapse, bob} from '../gait.mjs'
import {ramps, grain, pelt, jag, rim, center, hash} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const {max} = Math
const tail = ['tail_0', 'tail_1', 'tail_2']

// Food and glaze that no shared ramp has.
const glaze = '8ea0aa b3c2c8 d2dcde e8eeec f8fbf7'.split(' ')
const soup = '9c4a18 b8601e d07c2c e69c44 f6be66'.split(' ')
const weed = '0c1a14 142a1e 1e3c2a 2c5438'.split(' ')
const yolk = 'd8680e f08c1a ffb23c'.split(' ')
const tone = (colors, base, f, spread = .2) => {
 const n = hash(f.x >> 1, f.y >> 1, f.side * 7 + f.W)
 return colors[max(0, Math.min(colors.length - 1, base + (n > 1 - spread ? 1 : n < spread ? -1 : 0)))]
}
// One turn of the key pattern is as wide as one wall of the bowl, so the band closes around it.
const key = ['###.', '#.#.', '#.##']

export default {
 id: 'noodle_dachshund',
 story: 'A dachshund long enough to carry a full bowl of noodles on its back without tipping it. The chopsticks rest on the rim in case anyone is hungry on the way.',
 role: 'Creature', health: 14, collision: {width: .8, height: 1.1}, yaw: .72, pitch: .24,
 build({bone, box, drum, wall}) {
  // The spine has three parts: a slim waist that carries the bowl, a deep chest and a rounded rump.
  bone('heart', 0, 7.3, 1, null)
  box('coat', 0, 7.3, 1, 5, 4, 12)
  box('strap', 0, 7.2, 1, 6, 5, 2)
  box('cloth', 0, 9.6, 1, 7, 1, 8)
  for (const s of sides) box('flap', s * 3.3, 8.2, 1, 1, 3, 6)
  box('fold', 0, 10.15, 1, 6, 1, 6)

  bone('bowl', 0, 10.5, 1)
  drum('foot', 0, 10.9, 1, 5, 1)
  drum('belly', 0, 12.2, 1, 8, 2)
  wall('meander', 0, 12.9, 1, 3.9, 4, 1, 10)
  // The noodles rise in the middle and spill over the front of the rim, the toppings lean around them.
  bone('soup', 0, 13, 1, 'bowl')
  drum('broth', 0, 15.3, 1, 8, 1)
  box('noodles', .2, 16.7, .4, 6, 2, 6, {yaw: -38})
  box('noodles', .3, 18, .2, 4, 1, 5, {yaw: -20})
  box('noodles', 0, 18.8, .6, 3, 1, 3, {yaw: -56})
  box('egg', 3.2, 17.4, .6, 4, 2, 4, {pitch: -20, yaw: -48, roll: 0})
  box('cake', -2.4, 18.5, -.8, 5, 3, 1, {pitch: 16, yaw: 12})
  box('naruto', -2.46, 18.6, -1.1, 3, 5, 1, {pitch: 16, yaw: 12})
  box('nori', -1.4, 18.9, 4.3, 5, 5, 1, {pitch: 14, yaw: 10})
  box('scallion', 1.4, 18.8, -1.4, 2, 1, 2, {yaw: 20})
  box('scallion', -.8, 19.6, 1.4, 2, 1, 2, {yaw: 48})
  for (const [i, yaw] of [[0, 36], [1, 50]]) {
   const x = Math.sin(yaw * Math.PI / 180), z = Math.cos(yaw * Math.PI / 180)
   bone('stick_' + i, 5 * x, 17.4, 1 + 5 * z, 'bowl')
   box('stick', 4.1 * x, 17.3, 1 + 4.1 * z, 1, 1, 13, {pitch: -13, yaw})
  }
  bone('strand', 2.6, 17, -3, 'bowl')
  box('strand', 2.7, 17.5, -2.4, 1, 1, 4, {yaw: -32})
  box('strand', 4, 15.2, -3.1, 1, 5, 1, {yaw: -45, roll: 5})
  box('strand', .9, 17.3, -3.2, 1, 1, 4, {yaw: -4})
  box('strand', .9, 15.7, -4.8, 1, 3, 1, {roll: -5})

  bone('chest', 0, 7, -3.6)
  box('coat', 0, 6.7, -7.4, 6, 6, 8)
  box('coat', 0, 9.9, -7.6, 4, 1, 6)
  box('keel', 0, 3.4, -7.6, 4, 2, 6)
  box('bib', 0, 6.6, -11.5, 5, 5, 2)
  bone('neck', 0, 8.6, -9.8, 'chest')
  box('coat', 0, 11.2, -11, 4, 7, 5, {pitch: -26})
  box('collar', 0, 10.3, -10.6, 5, 1, 6, {pitch: -26})
  // The head tapers in five steps from the skull to the nose.
  bone('head', 0, 13.4, -12.2, 'neck')
  box('skull', 0, 15, -13.2, 6, 4, 5)
  box('crown', 0, 17.2, -13, 4, 1, 4)
  box('cheek', 0, 13.1, -15.6, 5, 3, 3)
  box('muzzle', 0, 13.2, -18.2, 4, 2, 4)
  box('snout', 0, 12.9, -20.8, 3, 2, 2)
  box('nose', 0, 13.9, -21.7, 2, 1, 1)
  for (const s of sides) box('bead', s * 2.3, 15.5, -15.5, 2, 2, 1)
  bone('lids', 0, 15.5, -15.5, 'head')
  for (const s of sides) box('skull', s * 2.3, 15.5, -14.2, 2, 2, 1)
  bone('jaw', 0, 12, -15.4, 'head')
  box('chin', 0, 11.5, -18.2, 2, 1, 5)
  for (const s of sides) {
   bone('ear_' + side(s), s * 2.9, 16.4, -12.6, 'head')
   box('ear', s * 3.6, 14.9, -12.6, 1, 3, 3, {roll: s * 10})
   bone('lobe_' + side(s), s * 3.7, 13.6, -12.6, 'ear_' + side(s))
   box('lobe', s * 4, 11.9, -12.8, 1, 4, 4, {roll: s * 6})
   box('lobe', s * 4.55, 9.6, -12.8, 1, 1, 2, {roll: s * 6})
  }

  for (const s of sides) {
   // The legs stand beside the body and overlap it by one unit, so no swing can sink them deeper into it.
   const right = side(s)
   bone('leg_front_' + right, s * 3.5, 7.4, -7.4, 'chest')
   box('coat', s * 3.6, 6.5, -7.2, 3, 5, 4)
   bone('shin_front_' + right, s * 3.4, 4.9, -6.4, 'leg_front_' + right)
   box('sock', s * 3.25, 3.1, -7, 3, 4, 3)
   bone('paw_front_' + right, s * 3.3, 1.4, -7.4, 'shin_front_' + right)
   box('paw', s * 3.5, 1, -8, 4, 2, 4)
  }
  bone('rump', 0, 7.2, 6)
  box('coat', 0, 7.1, 9, 6, 5, 7)
  box('coat', 0, 9.8, 8.6, 4, 1, 5)
  box('breech', 0, 7.2, 12.8, 4, 4, 1)
  for (const s of sides) {
   const right = side(s)
   bone('leg_rear_' + right, s * 3.5, 7.4, 8.8, 'rump')
   box('coat', s * 3.6, 6.7, 9, 3, 5, 5)
   bone('shin_rear_' + right, s * 3.4, 4.2, 10.6, 'leg_rear_' + right)
   box('sock', s * 3.25, 3, 10.5, 3, 4, 3)
   bone('paw_rear_' + right, s * 3.3, 1.4, 9.8, 'shin_rear_' + right)
   box('paw', s * 3.5, 1, 9.2, 4, 2, 4)
  }
  // Whip tail, carried in a rising curve behind the back.
  bone('tail_0', 0, 8.8, 12.2, 'rump')
  box('coat', 0, 10, 13.4, 2, 2, 4, {pitch: -45})
  bone('tail_1', 0, 11.2, 14.6, 'tail_0')
  box('whip', 0, 12.7, 15.4, 1, 1, 4, {pitch: -62})
  bone('tail_2', 0, 14.2, 16.2, 'tail_1')
  box('whip', 0, 15.8, 16.6, 1, 1, 4, {pitch: -76})
 },
 coats: {
  coat: f => pelt('ink', 2, f),
  keel: f => pelt('ink', 2, f),
  // The black coat ends in tan under the tail.
  breech: f => f.side === 3 && f.y > 0 ? pelt('gold', 1, f, {edges: false}) : pelt('ink', 2, f),
  // Two tan patches on the chest with the black stripe between them.
  bib: f => f.side === 1 && f.y > 0 && f.y < 4 && center(f) >= (f.y > 1 ? 1 : 2) ? pelt('gold', 1, f, {edges: false}) : pelt('ink', 2, f),
  sock: f => f.side < 4 && f.y < 1 + jag(f.x, 1, f.side) ? ramps.ink[2] : pelt('gold', 1, f),
  paw(f) {
   if (f.side === 1 && f.y === f.H - 1 && center(f) < 1) return ramps.hide[1]
   return f.side === 5 ? rim(f) ? ramps.hide[2] : ramps.gold[f.y ? 0 : 1] : pelt('gold', f.side === 4 ? 2 : 1, f)
  },
  // Tan brow dots over the eyes and tan cheeks under them, so that the black eyes stand out on the black face.
  skull(f) {
   const {x, y, W, H, side} = f
   if (side === 1 && center(f) > 1) return y === 0 ? ramps.gold[x === 1 || x === W - 2 ? 3 : 2] : ramps.gold[y === H - 1 ? 1 : 0]
   if ((side === 0 || side === 2) && y >= H - 1) return ramps.gold[1]
   return pelt('ink', 2, f)
  },
  crown: f => pelt('ink', 3, f),
  cheek: f => f.side < 4 && f.y === 0 ? ramps.ink[2] : pelt('gold', 1, f, {edges: false}),
  muzzle: f => f.side === 4 || f.side < 4 && f.y === 0 ? pelt('ink', 2, f, {edges: false}) : pelt('gold', 1, f, {edges: false}),
  snout: f => f.side === 4 ? pelt('ink', 2, f, {edges: false}) : pelt('gold', 1, f, {edges: false}),
  nose: f => ramps.ink[f.side === 4 ? 3 : 0],
  chin: f => ramps.gold[f.side === 4 ? 0 : 1],
  bead: f => f.side === 1 && f.x === 0 && f.y === 0 ? ramps.linen[4] : ramps.ink[0],
  ear: f => pelt('hide', 1, f),
  lobe: f => pelt('hide', 1, f),
  whip: f => pelt('ink', 2, f),
  collar: f => grain('scarlet', 3, f, .2),

  strap: f => grain('hide', 2, f, .2),
  cloth: f => rim(f) === 0 ? ramps.gold[f.side === 4 ? 4 : 3] : grain('scarlet', 3, f, .2),
  flap: f => f.side < 4 && f.y === f.H - 1 ? ramps.gold[3 + f.x % 2] : grain('scarlet', 3, f, .2),
  fold: f => rim(f) === 0 ? ramps.jade[4] : grain('jade', 3, f, .2),
  foot: f => ramps.jade[2],
  belly: f => f.side < 4 && f.y === f.H - 1 ? glaze[1] : tone(glaze, 3, f),
  meander(f) {
   const {x, y, side} = f
   if (side === 4 || side < 4 && y === 0) return ramps.gold[side === 4 ? 4 : 3]
   if (side === 1 && key[y - 1]?.[x] === '#') return ramps.jade[3]
   return tone(glaze, side === 3 ? 2 : 3, f)
  },
  broth: f => hash(f.x, f.y, 4) > .9 ? ramps.stalk[4] : tone(soup, 2, f),
  // Strands lie side by side, wander one texel now and then, and hang down over the edge of the pile.
  noodles(f) {
   const {x, y, W, H, side} = f
   const line = side > 3 ? x + jag(y >> 1, 1, 3) : x + jag(y, 1, side)
   if (side < 4 && y === H - 1) return ramps.gold[line % 2 ? 2 : 3]
   return ramps.gold[line % 2 ? hash(line, y >> 1, W) > .8 ? 2 : 3 : 5]
  },
  strand: f => ramps.gold[f.side === 4 ? 5 : 4 - (f.x + f.y) % 2],
  egg: f => f.side === 4 ? rim(f) > 0 ? yolk[f.x === 1 && f.y === 1 ? 2 : 1] : ramps.dough[5] : f.side === 5 ? tone(ramps.dough, 3, f) : ramps.dough[f.y ? 3 : 5],
  // Round fish cake from two crossed slabs with a pink spiral on the front one.
  cake: f => ramps.linen[f.side % 2 && f.side < 4 ? 5 : 3 + (f.x + f.y) % 2],
  naruto(f) {
   if (f.side % 2 === 0 || f.side === 5) return ramps.linen[3 + (f.x + f.y) % 2]
   return ['...', '###', '#.#', '#..', '...'][f.y][f.x] === '#' ? ramps.pink[2] : ramps.linen[5]
  },
  nori: f => tone(weed, 1, f, .3),
  scallion: f => ramps.stalk[f.side === 4 ? 4 + (f.x + f.y) % 2 : 3],
  stick: f => f.side < 4 && f.side % 2 === 0 && f.x > f.W - 3 ? ramps.gold[3] : grain('scarlet', 3, f, .2)
 },
 motion: {
  clips: [
   {key: 'idle', length: 4.4, loop: true}, {key: 'walk', length: .5, loop: true, pace: true},
   {key: 'sniff', length: 4.2, gesture: true}, hit(.5), death(2.6)
  ],
  dangles: {
   bowl: {hz: 2, fade: .3, hang: true, limit: 12}, soup: {hz: 2.4, fade: .16, hang: true, limit: 4},
   stick_0: {hz: 4, fade: .24, limit: 4, death: {limit: 2}}, stick_1: {hz: 3.4, fade: .24, limit: 4, death: {limit: 2}},
   strand: {hz: 2.6, fade: .2, hang: true, limit: 14},
   ear_right: {hz: 3.4, fade: .24, hang: true, limit: [32, 32, 14], death: {limit: [30, 30, 6]}}, ear_left: {hz: 3.4, fade: .24, hang: true, limit: [32, 32, 14], death: {limit: [30, 30, 6]}},
   lobe_right: {hz: 4, fade: .24, hang: true, limit: [24, 24, 12], death: {limit: [24, 24, 6]}}, lobe_left: {hz: 4, fade: .24, hang: true, limit: [24, 24, 12], death: {limit: [24, 24, 6]}},
   tail_1: {hz: 3, fade: .3, limit: 30}, tail_2: {hz: 3.4, fade: .28, limit: 34}
  },
  idle(p, u, t) {
   // It noses the air, then looks back over its shoulder to check on the bowl.
   const shift = wave(u, .1), air = hold(u, .08, .15, .3, .38), back = hold(u, .5, .57, .76, .85)
   p.move('heart', .4 * shift, -.25 * breath(2 * u) - .1)
   p.turn('heart', 0, .8 * shift, .7 * shift)
   p.turn('chest', .8 * wave(u, .2, 2), -1.5 * shift + 4 * back)
   p.turn('rump', .5 * wave(u, .45, 2), 1.5 * wave(u, .2) + 2 * back)
   p.turn('neck', 6 * air + 1.5 * wave(u, .05, 2), -10 * air + 26 * back)
   p.turn('head', 10 * air + 1.2 * air * wave(u, 0, 26), -6 * air + 34 * back, -8 * back)
   p.turn('ear_right', 0, 0, -14 * back)
   wag(p, u, 5 * wave(u, .3) + 22 * back, 13, 'tail_0')
   p.turn('ear_left', 0, 0, -10 * bounce(u, .44, .03))
   p.blink(t, .4, 2.1, 3.9)
   stand(p)
  },
  walk(p, u) {
   // One small wave runs along the spine from the shoulders to the tail.
   p.move('heart', .35 * wave(u, .25), bob(u, .3) - .4)
   p.turn('heart', 0, 2 * wave(u, .3), 1.4 * wave(u, .25))
   p.turn('chest', 1.8 * wave(u, .1, 2), -4 * wave(u, .2), .8 * wave(u, .2))
   p.turn('rump', 1.8 * wave(u, .35, 2), 4 * wave(u, .4), .8 * wave(u, .35))
   p.turn('neck', -1.5 * wave(u, .1, 2), 1.5 * wave(u, .2))
   p.turn('head', -1.2 * wave(u, .2, 2), 1.2 * wave(u, .2), -1.4 * wave(u, .3))
   p.turn('jaw', -5 - 2 * wave(u, .1, 2))
   p.turn('tail_0', -4 + 3 * wave(u, .1, 2), 16 * wave(u, .5))
   gait(p, u, {travel: 5, rise: 1.8, duty: .5, peel: 18})
  },
  // The nose follows a trail over the floor while one paw comes up like a pointer's, then the dog looks up and shakes itself.
  sniff(p, u, t) {
   const down = hold(u, .05, .15, .55, .64), trail = down * wave(u, .1, 2.2), quick = down * wave(u, 0, 19)
   const up = hold(u, .58, .66, .72, .8), shake = hold(u, .74, .78, .86, .95) * wave(u, 0, 19)
   p.move('heart', .4 * trail, -.8 * down, -.6 * down)
   p.turn('heart', -4 * down, 2 * trail)
   p.turn('chest', -7 * down, 6 * trail, 2 * shake)
   p.turn('rump', 4 * down, -3 * trail, -2 * shake)
   p.turn('neck', -33 * down + 1.2 * quick + 5 * up, 12 * trail, 7 * shake)
   p.turn('head', 6 * down + 2.4 * quick + 9 * up, 12 * trail, 13 * shake)
   wag(p, u, 20 * hold(u, .1, .2, .9, .98), 14, 'tail_0')
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 30 * Math.abs(shake) * (s * shake > 0 ? 1 : .6))
   p.shut(hold(u, .73, .76, .87, .92))
   p.blink(t, 1.3)
   const point = hold(u, .34, .39, .5, .56)
   stand(p, undefined, {leg_front_right: {y: 1.2 * point, z: -1.4 * point, pitch: -24 * point}})
  },
  hit(p, u) {
   const k = jolt(p, u, {back: 1.4, drop: 1})
   p.move('bowl', 0, .7 * bounce(u, .22, .2))
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, s * 16 * k)
   p.turn('tail_0', 18 * k)
  },
  death(p, u) {
   const {shock, rest} = collapse(p, u, {height: 8, roll: 86, sag: 1.2})
   for (const name of tail) p.turn(name, 8 * rest, 9 * rest)
   for (const s of sides) p.turn('ear_' + side(s), -16 * shock)
   p.turn('jaw', -8 * smooth((u - .46) / .1) + 3 * rest)
  }
 }
}
