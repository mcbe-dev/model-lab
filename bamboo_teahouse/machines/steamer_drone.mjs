import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps, grain, shade, cluster, rim} from '../pigments.mjs'
import {wave, smooth, hold, bounce, unit, hit} from '../beats.mjs'
import {ring} from '../limbs.mjs'
import {steam} from './parts.mjs'
import {puffs, drop, shutdown} from './moves.mjs'

const {min, max, hypot, abs, sin, cos, exp, PI} = Math

// Heights of the winch axle, of the hooks and of the basket's underside. The cords run between axle and hooks.
const axle = 20.5, lug = 12.5, base = 4
// The skids reach a little lower than the basket, so the drone can stand over its cargo.
const hip = {x: 4.5, y: 26}, skid = {x: 11.5, y: 4.25}
// How bright each facet of the lying boiler is: its slabs are turned by 0, 45, 90 and 135 degrees.
const light = {4: [3, 3, 2, 1], 5: [1, 1, 2, 2]}
const center = f => hypot(f.x + .5 - f.W / 2, f.y + .5 - f.H / 2)

export default {
 id: 'steamer_drone',
 story: 'Two bamboo rotors and a charcoal stove between them. It flies steamer baskets from the kitchen to the far tables and lowers them on a cord so the buns never cool on the way.',
 role: 'Creature', health: 30, collision: {width: 1.4, height: 2.2}, yaw: .7, pitch: .24,
 coats: {
  // Thin lacquered board with worn brass edges.
  deck: f => f.side < 4 ? grain('gold', 3, f, .3, 1) : shade('scarlet', 3, f, {grain: .24}),
  // Boiler shell: hobnailed iron between two brass hoops. The ends are rings around a vent.
  boiler(f, slab) {
   const {x, y, H, side} = f
   if (side < 4) {
    const d = center(f)
    return d < 1.2 ? ramps.gold[4] : d < 3 ? ramps.lamp[y % 2 ? 1 : 2] : ramps.iron[d < 3.8 ? 0 : d < 4.6 ? 4 : 2]
   }
   const tone = light[side][slab], edge = min(y, H - 1 - y)
   if (edge === 1) return ramps.gold[tone + (x ? 0 : 1)]
   if (edge === 2) return ramps.iron[0]
   if (edge && y % 3 === 1 && x % 2) return ramps.iron[4]
   return grain('iron', tone, f, .24)
  },
  // Round fire door. Every slab paints by the distance from the middle, so the crossed slabs make one round picture.
  door(f) {
   if (f.side !== 1) return grain('gold', 3, f, .3, 1)
   const d = center(f), n = cluster(f.x, f.y, f.W, f.H, 31, 1)
   if (d > 5.4) return ramps.iron[3]
   if (d > 4.1) return ramps.gold[f.y < f.H / 2 ? 4 : 3]
   if (d > 3.4) return ramps.ink[0]
   return d < 1.1 ? ramps.ember[3] : d < 2.1 ? ramps.ember[n > .5 ? 2 : 1] : ramps.lamp[n > .5 ? 4 : 3]
  },
  // Bamboo pole along its longest side: a lit edge, a shadow edge and a raised node every eight texels.
  culm(f) {
   const {x, y, W, H, side} = f
   if (W < 5 && H < 5) return ramps.bamboo[rim(f) ? 1 : 5]
   const [along, across, span] = W > H ? [x, y, H] : [y, x, W]
   if (along % 8 === 6) return ramps.bamboo[1]
   if (along % 8 === 7) return ramps.bamboo[6]
   return grain('bamboo', (side === 4 ? 5 : side === 5 ? 3 : 4) + (across === 0 ? 1 : across === span - 1 ? -1 : 0), f, .2)
  },
  // The winch drum is a rolling pin with red cord wound around both ends. One facet is dark, so its turning shows.
  pin(f, slab) {
   const {x, y, W, side} = f
   if (side === 0 || side === 2) return ramps.gold[(x + y) % 2 ? 2 : 4]
   const edge = min(x, W - 1 - x)
   if (edge < 2) return ramps.scarlet[(x + y + side) % 2 ? 2 : 4]
   if (edge === 2) return ramps.gold[y ? 2 : 4]
   return slab === '0' ? ramps.wood[side === 4 ? 2 : 3] : grain('bamboo', slab === '2' ? 4 : 5, f, .25)
  },
  // Rotor blade: a split culm with ink bands that ends in red lacquer.
  sail(f, end) {
   const {x, y, W, H, side} = f
   if (W === 1 || side === 0 || side === 2) return ramps.scarlet[2]
   const out = end === 'left' ? (side === 3 ? W - 1 - x : x) : side === 3 ? x : W - 1 - x
   if (out > W - 4) return shade('scarlet', 3, f, {grain: .24})
   if (out === W - 4) return ramps.gold[4]
   if (out % 5 === 2) return ramps.ink[2]
   return grain('bamboo', side === 4 && y === H - 1 ? 3 : side === 4 ? 5 : 4, f, .24)
  },
  // The order slip: paper with two lines of ink and the red seal of the kitchen.
  slip(f) {
   const {x, y, W, side} = f
   if (side % 2 || side > 3) return ramps.linen[3]
   if (y === 0) return ramps.scarlet[3]
   if (y > 3 && x > W - 3) return ramps.scarlet[2]
   return x && y % 2 && y < 5 && x < W - 1 - y % 3 ? ramps.ink[3] : grain('linen', 4, f, .24, 1)
  }
 },
 build({bone, box, drum}) {
  bone('heart', 0, 28.5, 0, null)
  for (let i = 0; i < 4; i++) box('boiler:' + i, 0, 28.5, 0, 4, 10, 13, {roll: i * 45})
  for (let i = 0; i < 4; i++) box('door', 0, 28.5, -7, 5, 12, 2, {roll: i * 45})
  box('door', 0, 28.5, -7.5, 7, 7, 2)
  for (const s of sides) {
   box('culm', s * 5, 34, 0, 3, 3, 32, {pitch: -6, pivot: [s * 5, 34, 0]})
   for (const z of [-4.5, 4.5]) box('cord', s * 5, 34 + z * .1, z, 4, 4, 2, {pitch: -6})
   box('iron', s * 5, 23.5, 0, 1, 8, 3)
  }
  for (const [z, y] of [[-12.5, 32.75], [12.5, 35.25]]) {
   box('culm', 0, y, z, 15, 2, 2)
   for (const yaw of [0, 45]) box('enamel', 0, y + 2.5, z, 5, 4, 5, {yaw})
   box('iron', 0, y + 5.25, z, 2, 3, 2)
  }
  for (const [name, y, z] of [['rotor_front', 39, -12.5], ['rotor_rear', 42.5, 12.5]]) {
   bone(name, 0, y, z)
   box('brassplate', 0, y + .5, z, 4, 2, 4)
   for (const s of sides) box('sail:' + side(s), s * 7.5, y + .5, z, 12, 1, 4, {pitch: s * 9})
  }
  bone('valve', 0, 33, 2.5)
  box('brassplate', 0, 34.5, 2.5, 3, 3, 3)
  bone('spool', 0, axle, 0)
  for (let i = 0; i < 4; i++) box('pin:' + i, 0, axle, 0, 17, 2, 5, {pitch: i * 45})
  box('enamel', 0, axle, 0, 21, 2, 2)
  for (const s of sides) box('brassplate', s * 10.5, axle, 0, 1, 7, 2)
  bone('sling', 0, axle, 0)
  for (const s of sides) {
   bone('cord_' + side(s), s * 7.5, axle, 0, 'sling')
   box('cord', s * 7.5, axle - 4, 0, 1, 8, 1)
  }
  bone('cargo', 0, lug, 0, 'sling')
  box('deck', 0, 4.5, 0, 16, 1, 5)
  for (const s of sides) {
   box('brassplate', s * 7.25, 9, 0, 1, 9, 3)
   box('brassplate', s * 7.5, lug - .5, 0, 2, 2, 2)
  }
  for (const y of [7, 11]) drum('steamer', 0, y, 0, 13, 4)
  for (const [x, z] of [[-2.5, -1], [2.5, -1.5], [0, 2.5]]) box('bao', x, 13.5, z, 4, 2, 4)
  bone('lid', 0, 13, 6.5, 'cargo')
  drum('weave', 0, 14, 0, 14, 2)
  box('enamel', 0, 15.5, 0, 4, 2, 4)
  for (const s of sides) {
   bone('skid_' + side(s), s * hip.x, hip.y, 0)
   for (const z of [-5, 5]) {
    box('iron', s * (hip.x + skid.x) / 2, (hip.y + skid.y) / 2, z, 1, 23, 2, {roll: s * 17.8})
    box('cord', s * skid.x, skid.y + .5, z, 3, 3, 3)
   }
   box('culm', s * skid.x, skid.y, 0, 2, 2, 20)
  }
  bone('slip', 5, 34.5, 12)
  box('slip', 5, 30.5, 12, 1, 6, 4)
  steam(bone, box, 0, 11, 0, 'cargo')
 },
 motion: {
  clips: [
   {key: 'idle', length: 2, loop: true}, {key: 'fly', length: 1, loop: true, travel: true},
   {key: 'deliver', length: 3.4, gesture: true}, hit(.45), shutdown(2.4)
  ],
  spins: {
   front: {bones: ['rotor_front'], axis: 'yaw', rate: {idle: 540, fly: 720, deliver: 720, hit: 400}},
   rear: {bones: ['rotor_rear'], axis: 'yaw', rate: {idle: -540, fly: -720, deliver: -720, hit: -400}}
  },
  // The basket hangs from the winch. It has little room between the skids and a lot along them.
  // The death clip places it by itself, because it has to stand on the floor.
  dangles: {
   sling: {hz: 1.1, fade: .22, hang: true, limit: [26, 26, 7], deliver: {hz: 1.5, fade: .6}, death: {hang: false, limit: .01}},
   slip: {hz: 2.2, fade: .16, hang: true, limit: 55}
  },
  // Pays out cord: the winch turns, the cords grow and the basket sinks by the same length.
  pay(p, length) {
   p.turn('spool', -36 * length)
   for (const s of sides) p.grow('cord_' + side(s), 1, (axle - lug + length) / (axle - lug), 1)
   p.move('cargo', 0, -length)
  },
  // Lays a skid flat under a body of the given pitch and spreads its leg by at least `least` degrees, or as far as it
  // takes to keep the skid on the floor.
  stand(p, s, least, pitch) {
   const name = 'skid_' + side(s), {y} = skid
   const low = () => min(...[-10, 10].flatMap(z => [-1, 1].map(x => p.world(name, [s * skid.x + x, y - 1, z])[1])))
   p.turn(name, -pitch)
   let step = 32
   for (; step > .02; step /= 2) {
    p.turn(name, 0, 0, s * step)
    if (low() > 0) p.turn(name, 0, 0, -s * step)
   }
   const spread = abs(p.pose[name].rotation[2])
   if (spread < least) p.turn(name, 0, 0, s * (least - spread))
  },
  idle(p, u) {
   p.move('heart', 0, .9 * wave(u))
   p.turn('heart', wave(u, .5, 2), 2.5 * wave(u), 1.4 * wave(u, .5))
   p.turn('sling', 3 * wave(u, .15), 0, 2 * wave(u, .3))
   p.turn('lid', 5 * bounce(u, .3, .06) + 3 * bounce(u, .42, .05) + 4 * bounce(u, .8, .06))
   p.move('valve', 0, .5 * bounce(u, .24, .05) + .4 * bounce(u, .36, .05) + .5 * bounce(u, .74, .05))
   puffs(p, u, {cycles: 2, strength: .55, travel: [0, 6, -11]})
  },
  fly(p, u) {
   p.move('heart', 0, .7 * wave(u, 0, 2))
   p.turn('heart', -13 + 1.2 * wave(u, .2, 2), 0, 2.2 * wave(u))
   p.turn('sling', -21 + 2.5 * wave(u, .35, 2), 0, 1.5 * wave(u, .2))
   p.turn('slip', -29 + 6 * wave(u, 0, 3), 0, 6 * wave(u, .2, 2))
   p.turn('lid', 2 * bounce(u, .1, .08) + 2 * bounce(u, .6, .08))
   p.move('valve', 0, .5 * bounce(u, .3, .08) + .5 * bounce(u, .8, .08))
   puffs(p, u, {cycles: 2, strength: .7, travel: [0, 3, 17]})
  },
  deliver(p, u, t) {
   const climb = -1.1 * hold(t, 0, .18, .2, .45) + 6 * hold(t, .22, .75, 2.75, 3.3)
   const touch = ring(t, 1.32, 2.4, 6), stop = ring(t, 2.84, 3.4, 7)
   const height = climb + .8 * touch - .9 * hold(t, 2.15, 2.3, 2.35, 2.7) + 1.3 * stop
   p.move('heart', 0, height)
   p.turn('heart', -2.5 * hold(t, .05, .25, .4, .75) + 3 * stop, 0, 1.6 * ring(t, 2.84, 4.5, 6))
   for (const s of sides) p.turn('skid_' + side(s), 0, 0, s * (5 * hold(t, .1, .4, 2.75, 3.1) + 2.5 * touch + 3 * stop))
   // Out with a soft start and stop, back in with a pull that ends hard under the winch.
   const out = smooth((t - .68) / .64) - unit((t - 2.2) / .64) ** 1.7
   this.pay(p, (base + height) * out + .5 * bounce(t, 2.95, .09))
   const open = smooth((t - 1.44) / .17) - smooth((t - 1.9) / .2)
   p.turn('lid', 58 * open + 6 * ring(t, 1.6, 3.5, 6) * open + 6 * bounce(t, 2.17, .06) + 9 * bounce(t, 2.92, .07) + 4 * bounce(t, 3.05, .05))
   p.move('valve', 0, .5 * bounce(t, .2, .08) + .5 * bounce(t, 2.3, .08) + .5 * bounce(t, 2.88, .07))
   // The burst rises straight out of the open basket. Before and after it a little steam leaks out under the lid.
   const burst = hold(t, 1.4, 1.5, 1.95, 2.25)
   puffs(p, u, {cycles: 5, strength: .5 * (1 - hold(t, .6, .8, 1.3, 1.4)) + burst, travel: [0, 6 + 9 * burst, -11 + 6 * burst]})
  },
  hit(p, u, t) {
   const knock = ring(t, 0, 3.3, 8), late = ring(t, .05, 4, 8)
   p.move('heart', 0, 1.2 * knock, 2.4 * knock)
   p.turn('heart', 15 * knock, 5 * knock, 13 * knock)
   for (const s of sides) p.turn('skid_' + side(s), 0, 0, s * 7 * late)
   p.turn('sling', -12 * late, 0, 5 * late)
   p.turn('lid', 9 * bounce(t, .1, .08) + 5 * bounce(t, .24, .06))
   p.move('valve', 0, .5 * bounce(t, .08, .06) + .5 * bounce(t, .2, .06))
   puffs(p, u, {cycles: 1, strength: hold(u, 0, .2, .5, .9), travel: [0, 5, -11]})
  },
  // The front rotor stalls: the nose sinks, the body rolls and the brake of the winch slips. The basket lands first
  // and loses its lid, then the body drops over it, one skid before the other, and sags on spread legs.
  death(p, u, t) {
   const land = .82, since = max(0, t - land), swing = hz => cos(2 * PI * hz * since) * exp(-5.5 * since)
   const fall = drop((t - .42) / (land - .42)), cough = ring(t, 0, 5, 7)
   const down = t < land
   p.move('heart', 0, down ? 1.5 * smooth(t / .34) * (1 - fall) - 6.6 * fall : -5.9 - .7 * swing(3))
   const pitch = 3 * cough + (down ? -11 * smooth(t / .45) : -5 - 6 * swing(2))
   p.turn('heart', pitch, 28 * smooth(t / .5), 3 * cough + (down ? 10 * smooth(t / .6) : 5 + 5 * swing(1.8)))
   // The body turns about the winch, so the basket below it never slides over the floor.
   const [x, , z] = p.world('heart', [0, axle, 0])
   p.move('heart', -x, 0, -z)
   const top = p.world('heart', [0, axle, 0])[1]
   p.level('sling', 0, 28 * smooth(t / .5), 0)
   this.pay(p, min(top - axle + base, 13 * drop((t - .28) / .3)))
   for (const s of sides) this.stand(p, s, 7 * smooth((t - .1) / .3), pitch * smooth((t - .5) / .3))
   // The lid slides over the rim of the basket until its far edge meets the floor.
   const slide = unit((t - .5) / .36), along = 13.4 * (1 - (1 - slide) ** 1.5), tilt = 40.5 * slide ** 2 - 4 * abs(ring(t, .86, 3, 6))
   p.move('lid', 0, -along * sin(tilt * PI / 180), along * cos(tilt * PI / 180))
   p.turn('lid', tilt)
   p.turn('rotor_front', 0, 390 * (1 - (1 - unit(t / .95)) ** 2), 7 * smooth((t - land) / .08) + 4 * ring(t, land, 4, 5))
   p.turn('rotor_rear', 0, -745 * (1 - (1 - unit(t / 1.9)) ** 2))
   p.move('valve', 0, .5 * bounce(t, .1, .06) + .5 * bounce(t, .9, .07))
   puffs(p, u, {cycles: 3, strength: hold(t, .5, .6, 1, 1.7), travel: [0, 9, -8]})
  }
 }
}
