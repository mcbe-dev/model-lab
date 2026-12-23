import {sides} from '../kit.mjs'
import {wave, breath, unit, smooth, hold, arc, bounce, hit, four} from '../beats.mjs'
import {lateral, blow} from '../gait.mjs'
import {stride, ring} from '../limbs.mjs'
import {ramps, shade, grain, cluster, rim, center} from '../pigments.mjs'
import {side} from '../../_build/sides.mjs'

const axis = 2, facets = [0, 45, 90, 135, 180, 225, 270, 315]
// A spot around the pot axis: `angle` turns from the front toward -X.
const around = (angle, radius) => [-radius * Math.sin(angle * Math.PI / 180), axis - radius * Math.cos(angle * Math.PI / 180)]

// The lid rocks on its rim: whichever way it tips, the far edge keeps touching the shoulder.
function rattle(p, pitch, roll) {
 p.turn('lid', pitch, 0, roll)
 p.move('lid', 0, 10 * Math.sin(Math.hypot(pitch, roll) * Math.PI / 180))
}
// Stretches the neck by `far` units, shared by its three joints so that none of them opens.
function crane(p, far) {
 const [neck, nape, head] = far > 0 ? [.45, .3, .25] : [.36, .22, .42]
 p.move('neck', 0, .1 * far, -neck * far)
 p.move('nape', 0, 0, -nape * far)
 p.move('head', 0, 0, -head * far)
}

// Lays the loose lid at a spot of the world, facing as given, with its lowest edge `high` units above the floor.
const edge = [28, 30.7].flatMap(y => facets.map(angle => around(angle + 22.5, 11.6)).map(([x, z]) => [x, y, z]))
function toss(p, [x, high, z], pitch, yaw, roll) {
 p.level('lid', pitch, yaw, roll)
 const seat = [0, 29, axis], at = p.world('lid', seat), low = Math.min(...edge.map(point => p.world('lid', point)[1]))
 p.pose.lid.position = p.local('pot', [x, high + at[1] - low, z]).map((v, i) => v - seat[i])
}
// Puts a paw on its rest spot plus an offset. The leg is a short pillar, so the shoulder slides under the shell to
// stand over it and takes up part of the height, the pillar the rest. `lean` and `splay` tilt the pillar, the other
// turns tilt the paw. `slack` stretches both joints of a limp leg.
const sole = [[-4.5, -5.1], [4.5, -5.1], [-4.5, 3.9], [4.5, 3.9], [-4, -6.9], [4, -6.9]]
function plant(p, leg, {x = 0, y = 0, z = 0, pitch = 0, yaw = 0, roll = 0, lean = 0, splay = 0, slack = 0} = {}) {
 const [hip, paw] = ['hip', 'paw'].map(part => leg.replace('leg', part))
 const ankle = [leg.endsWith('left') ? 13.4 : -13.4, 4.2, leg.includes('front') ? -9 : 13]
 p.level(hip)
 p.level(leg, lean, 0, splay)
 p.level(paw, pitch, yaw, roll)
 p.move(leg, slack * Math.sin(splay * Math.PI / 180), -slack * Math.cos(splay * Math.PI / 180))
 p.move(paw, 0, -slack)
 const at = p.world(paw, ankle), low = Math.min(...sole.map(([w, d]) => p.world(paw, [ankle[0] + w, 0, ankle[2] + d])[1]))
 const share = .75 - .17 * slack, from = p.local('heart', at)
 const to = p.local('heart', [ankle[0] + x, at[1] + share * (y - low), ankle[2] + z])
 p.move(hip, ...to.map((v, i) => v - from[i]))
 p.move(leg, 0, (1 - share) * (y - low))
}
const stand = p => four.forEach(leg => plant(p, leg))
const mix = (from, to, k) => from.map((v, i) => v + (to[i] - v) * k)

export default {
 id: 'teapot_tortoise',
 story: 'The oldest guest of the house. The tea under the shell never cools and the lid rattles when company arrives.',
 role: 'Creature', health: 40, collision: {width: 1.9, height: 2.2}, speed: .085, yaw: .62, pitch: .28,
 build({bone, box, gaze}) {
  // An eight-sided slab. The diagonal pair sits a hair lower, so no two of its faces share a plane.
  const slab = (paint, y, across, h, z = axis) => {
   for (let i = 0; i < 4; i++) box(paint, 0, y - i % 2 * .25, z, Math.round(across * (Math.SQRT2 - 1)), h, across, {yaw: i * 45})
  }
  // A plate on the pot wall, `lean` degrees toward the axis from its lower edge.
  const plate = (paint, angle, radius, y, w, h, d, lean = 0) => {
   const [x, z] = around(angle, radius)
   box(paint, x, y + h / 2, z, w, h, d, {pitch: lean, yaw: angle, pivot: [x, y, z]})
  }
  bone('heart', 0, 10, 0, null)
  box('skin', 0, 8.2, 2, 21, 6, 27)
  box('plastron', 0, 4.8, 2, 17, 2, 24)

  bone('pot', 0, 11, axis)
  slab('lacquer', 17.9, 29, 11)
  for (const angle of facets) {
   if (angle) plate('gilt:studs', angle, 15.5, angle % 90 ? 9.75 : 10, 14, 3, 3)
   plate('post', angle + 22.5, 15.2, 13, 3, 10, 2)
   plate('shoulder', angle, 13.8, 24.4, 10, 6, 2, 52)
   plate('rib', angle + 22.5, 15.1, 24.6, 2, 6, 2, 54)
   if (angle % 180) {
    plate('petal', angle, 14.4, 17, 6, 2, 1)
    plate('petal', angle, 14.7, 15, 2, 6, 1)
   }
  }
  slab('gilt', 24, 31, 2)
  box('hollow', 0, 16.6, -12.7, 10, 8, 1)
  box('gilt', 0, 20.8, -12.8, 10, 2, 3)
  box('tea', 0, 26, axis, 14, 3, 14)
  box('tea', 0, 25.75, axis, 14, 3, 14, {yaw: 45})
  for (const s of sides) box('lug', s * 15.2, 25.4, axis, 3, 5, 5)
  box('gilt', 0, 17, 17, 8, 8, 2, {pitch: -10})
  box('spout', 0, 17.6, 20, 6, 6, 7, {pitch: -22})
  box('spout', 0, 20.6, 24.2, 5, 5, 7, {pitch: -56})
  box('gilt', 0, 23.6, 25.9, 5, 2, 5, {pitch: 12})
  box('spout', 0, 26, 26.2, 4, 5, 4, {pitch: 4})
  box('lip', 0, 29, 27.2, 5, 3, 6, {pitch: -20})

  bone('lid', 0, 29, axis, 'pot')
  box('dome', 0, 28.6, axis, 13, 1, 13)
  slab('gilt', 30, 22, 2)
  slab('dome', 32, 17, 2)
  slab('dome', 33.8, 12, 2)
  box('gilt', 0, 35, axis, 8, 1, 8)
  box('knob', 0, 37, axis, 6, 3, 6)
  box('cap', 0, 38.8, axis, 4, 1, 4)

  bone('handle', 0, 26, axis, 'pot')
  for (const s of sides) {
   box('culm', s * 15.8, 33, axis, 3, 14, 3)
   box('node', s * 15.8, 40, axis, 4, 2, 4)
   box('culm', s * 12.6, 43.4, axis, 3, 10, 3, {roll: s * 48})
   box('node', s * 8.8, 46.8, axis, 2, 4, 4)
  }
  box('culm', 0, 46.8, axis, 18, 3, 3)
  box('grip', 0, 46.8, axis, 10, 4, 4)

  bone('neck', 0, 13, -10)
  box('throat', 0, 13.5, -12.5, 9, 8, 8, {pitch: 8})
  bone('nape', 0, 14.5, -15.5, 'neck')
  box('throat', 0, 15.3, -18, 8, 8, 7, {pitch: 18})
  bone('head', 0, 16.5, -20, 'nape')
  box('face', 0, 19, -25, 12, 9, 11)
  box('cheek', 0, 16.6, -23.6, 14, 4, 6)
  box('snout', 0, 17.7, -31.3, 6, 2, 3, {pitch: -8})
  box('beak', 0, 15.8, -31.9, 4, 3, 2, {pitch: -8})
  gaze('head', 3.5, 20.4, -30.6, {lid: 'lid'})
  for (const s of sides) box('brow', s * 4.4, 22.4, -31, 5, 2, 2, {roll: s * -14})
  bone('jaw', 0, 15, -24, 'head')
  box('jaw', 0, 14.2, -27.6, 8, 2, 8)
  bone('hat', 0, 24, -25, 'head')
  slab('straw', 24, 17, 1, -25)
  box('straw', 0, 25.2, -25, 12, 2, 12)
  box('cap', 0, 27.4, -25, 8, 3, 8)
  box('gilt', 0, 29.4, -25, 3, 2, 3)

  for (const s of sides) for (const [name, z] of [['front', -9], ['rear', 13]]) {
   const leg = name + '_' + side(s)
   bone('hip_' + leg, s * 11.4, 9.4, z)
   box('skin', s * 12.3, 6.2, z, 9, 5, 8, {roll: s * 7})
   bone('leg_' + leg, s * 12.4, 7.4, z, 'hip_' + leg)
   box('skin', s * 13.2, 4.4, z, 7, 5, 6)
   bone('paw_' + leg, s * 13.4, 4.2, z, 'leg_' + leg)
   box('sole', s * 13.4, 3.5, z, 7, 3, 7)
   box('sole', s * 13.4, 1.5, z - .6, 9, 3, 9)
   box('claws', s * 13.4, 1.3, z - 5.4, 8, 2, 3)
  }
  bone('tail', 0, 7, 15)
  box('skin', 0, 6.4, 17.4, 4, 4, 5, {pitch: 18})
  box('skin', 0, 4.8, 20.4, 3, 3, 4, {pitch: 26})
 },
 coats: {
  // Gold trim: a bright upper edge, a worn field and a deep lower edge; `studs` adds a rivet near both ends.
  gilt(f, option) {
   const {x, y, W, H, side} = f
   if (side === 5) return grain('gold', 1, f, .3)
   if (side === 4) return grain('gold', rim(f) ? 2 : 4, f, .24)
   if (option && y === 1) {
    if (x === 1 || x === W - 2) return ramps.gold[5]
    if (x === 2 || x === W - 1) return ramps.gold[0]
   }
   if (y === 0) return grain('gold', 4, f, .2)
   return y === H - 1 ? grain('gold', 0, f, .24) : grain('gold', 2, f, .24)
  },
  post(f) {
   const {x, y, H, side} = f
   if (side > 3) return ramps.gold[2]
   if (y === 1 || y === H - 2) return ramps.gold[x === 1 ? 5 : 1]
   if (y === 0 || y === H - 1) return ramps.gold[x === 2 ? 0 : 2]
   return x === 0 ? grain('gold', 4, f, .2) : ramps.gold[x === 1 ? 2 : 1]
  },
  rib(f) {
   const {x, y, side} = f
   if (side === 1) return ramps.gold[y > 3 && x ? 1 : x ? 2 : y % 4 === 1 ? 5 : 4]
   return grain('gold', side === 5 ? 0 : 1, f, .3)
  },
  // Lacquer field: the frame's shadow along the top and the sides, a gloss streak across the middle.
  lacquer(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return grain('scarlet', 1, f, .3)
   if (y === 0 || x < 2 || x > W - 3) return ramps.scarlet[0]
   if (y === 1 || x === 2 || y === H - 1) return grain('scarlet', 1, f, .24)
   const gloss = (x + y) % 10
   return grain('scarlet', gloss === 0 ? 4 : gloss === 9 ? 3 : 2, f, .16)
  },
  petal(f) {
   const {x, y, W, H, side} = f
   if (side !== 1) return ramps.gold[side === 4 ? 4 : (x + y) % 3 ? 1 : 0]
   const u = W > H ? x : y, v = W > H ? y : x
   if (u === 2 || u === 3) return ramps.scarlet[(u + v) % 2 ? 4 : 5]
   return ramps.gold[u % 5 ? v ? 2 : 3 : v ? 4 : 5]
  },
  shoulder(f) {
   const {x, y, W, side} = f
   if (side === 3 || side === 5) return grain('scarlet', 0, f, .24)
   const edge = Math.min(x, W - 1 - x)
   if (y > 3) return grain('scarlet', 2, f, .24)
   return grain('scarlet', edge < 2 ? 3 : y < 2 ? 4 : 3, f, .24, 3)
  },
  // The dark opening the neck slides into.
  hollow: f => rim(f) && f.side === 1 ? grain('hide', 0, f, .2) : ramps.scarlet[f.y ? 0 : 1],
  tea(f) {
   if (f.side < 4) return grain('hide', 0, f, .3)
   return rim(f) < 2 ? grain('hide', 0, f, .24) : grain('jade', rim(f) === 2 ? 2 : 3, f, .24, 3)
  },
  dome(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return grain('scarlet', 1, f, .3)
   if (side === 4) return grain('scarlet', Math.min(y, H - 1 - y) ? 3 : 4, f, .2, 3)
   return ramps.scarlet[y ? x === W - 1 ? 1 : 2 + (cluster(x, y, W, H, side) > .5 ? 1 : 0) : x ? 4 : 5]
  },
  knob(f) {
   const {x, y, H, side} = f
   if (side === 5) return grain('gold', 1, f, .3)
   if (side === 4) return ramps.gold[rim(f) ? 2 : 4]
   return y === 0 ? ramps.gold[x === 0 ? 5 : 4] : y === H - 1 ? grain('gold', 1, f, .3) : grain('gold', x < 2 ? 3 : 2, f, .2)
  },
  lug(f) {
   const {x, y, side} = f
   if (side === 0 || side === 2) {
    if (x === 2 && y === 2) return ramps.gold[5]
    if (rim(f) === 1) return ramps.gold[0]
   }
   return grain('gold', side === 5 ? 1 : y ? 2 : 4, f, .24)
  },
  // Round pipe: a lit ridge along the middle of every face, darker toward its edges.
  spout(f) {
   const {x, W, side} = f
   if (side === 0 || side === 2) return grain('scarlet', f.y === 0 ? 4 : f.y === f.H - 1 ? 1 : 3, f, .2)
   const edge = Math.min(x, W - 1 - x)
   return grain('scarlet', (edge ? 3 : 2) - (side === 5 ? 1 : 0) + (x === 1 ? 1 : 0), {...f, x: x >> 1}, .16)
  },
  lip(f) {
   const {y, H, side} = f
   if (side === 4) return rim(f) ? grain('hide', 0, f, .2) : ramps.gold[4]
   if (side === 5) return grain('gold', 0, f, .3)
   return ramps.gold[y === 0 ? 4 : y === H - 1 ? 0 : 2]
  },
  culm(f) {
   const {x, y, W, H, side} = f
   const upright = H > W, across = upright ? x : side > 3 ? H - 1 - y : y
   if (upright && side > 3) return ramps.bamboo[4]
   return grain('bamboo', across === 0 ? 6 : across === 1 ? 5 : 3, {...f, x: across, y: (upright ? y : x) >> 1}, .2)
  },
  node(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return grain('bamboo', side === 4 ? 4 : 1, f, .3)
   const along = W < H ? x : y
   return grain('bamboo', along === 0 ? 3 : 1, f, .2)
  },
  // Red cord wound around the grip between two gold rings.
  grip(f) {
   const {x, y, W, side} = f
   if (side === 0 || side === 2) return grain('gold', 1, f, .3)
   if (x === 0 || x === W - 1) return ramps.gold[y === 0 || side === 4 ? 4 : 2]
   return ramps.scarlet[(x % 2 ? 1 : 3) + (y === 0 || side === 4 ? 1 : 0)]
  },
  // Hide with raised scutes here and there, each lit above and shaded below.
  skin(f) {
   const {x, y, W, H, side} = f
   if (side === 5) return grain('turtle', 1, f, .3)
   const row = Math.floor(y / 4), u = (x + row % 2 * 2) % 5, v = y % 4
   if (u < 3 && v < 3 && cluster(Math.floor((x + row % 2 * 2) / 5), row, W, H, side, 1) > .3) {
    return ramps.turtle[v === 2 ? 1 : v ? u ? 3 : 4 : u < 2 ? 5 : 4]
   }
   return grain('turtle', side < 4 && y > H - 3 ? 2 : 3, f, .2, 3)
  },
  sole(f) {
   const {y, H, side} = f
   if (side === 5) return grain('turtle', 1, f, .3)
   return grain('turtle', side === 4 || y === 0 ? 3 : y === H - 1 ? 1 : 2, f, .26)
  },
  plastron(f) {
   const {y, side} = f
   if (side < 4) return grain('bamboo', y ? 2 : 4, f, .24)
   if (side === 4) return grain('bamboo', 1, f, .24)
   if (center(f) < .6 || y % 6 === 5) return ramps.bamboo[1]
   return rim(f) ? grain('bamboo', 5, f, .26) : ramps.bamboo[3]
  },
  throat(f) {
   const {x, y, side} = f
   if (side === 1 || side === 3) return grain('turtle', 2, f, .3)
   const along = side > 3 ? y : x
   if (along % 3 === 2) return ramps.turtle[1]
   if (side < 4 && (y === 2 || y === 5)) return ramps.turtle[5]
   return grain('turtle', side === 5 ? 4 : along % 3 ? 3 : 4, f, .2)
  },
  face(f) {
   const {x, y, W, side} = f
   if (side === 1 && y > 0 && y < 6) return ramps.iron[y === 1 ? 2 : (x + y) % 5 ? 0 : 1]
   const back = side === 0 ? W - 1 - x : x
   if ((side === 0 || side === 2) && y > 0 && back < 7 && y > back / 3 && y < 6 - back / 3) return ramps.iron[y === 1 ? 2 : 0]
   return shade('turtle', 3, f, {grain: .28})
  },
  cheek(f) {
   if (f.side < 4 && f.y === 1) return ramps.turtle[5]
   return shade('turtle', 3, f, {grain: .24})
  },
  snout(f) {
   const {x, y, W, side} = f
   if (side === 1 && y === 0 && (x === 1 || x === W - 2)) return ramps.turtle[0]
   if (side === 4) return ramps.turtle[x % (W - 1) && y ? 5 : 4]
   return grain('turtle', side === 5 ? 1 : y ? 3 : 5, f, .2)
  },
  // A horn hook over the lower jaw, lit along its ridge and notched at the corners.
  beak(f) {
   const {x, y, W, H, side} = f
   if (side > 3) return ramps.bamboo[side === 4 ? 5 : 1]
   if (side !== 1) return ramps.bamboo[y === H - 1 ? 1 : y ? 2 : 3]
   if (y === H - 1) return x % (W - 1) ? ramps.bamboo[3] : ramps.turtle[0]
   return ramps.bamboo[[4, 6, 5, 3][x] - (y ? 1 : 0)]
  },
  jaw(f) {
   if (f.side < 4) return f.y ? grain('turtle', 3, f, .2) : ramps.turtle[0]
   return grain('turtle', f.side === 4 ? 1 : 4, f, .24)
  },
  lid: f => ramps.turtle[f.y === f.H - 1 ? 0 : f.y ? 3 : 4],
  brow: f => ramps.linen[f.side === 5 ? 2 : f.y ? 3 : 5],
  // Three claws with dark gaps between them.
  claws: f => f.side !== 0 && f.side !== 2 && f.x % 3 === 2 ? ramps.turtle[0] : ramps.dough[f.side === 4 ? 5 : f.y ? 3 : 4],
  straw(f) {
   const {x, y, W, H, side} = f
   if (side < 4) return ramps.bamboo[(x + y * 2 >> 1) % 2 + (y ? 2 : 4)]
   if (side === 5) return grain('bamboo', 2, f, .3)
   const edge = W === H ? rim(f) : Math.min(y, H - 1 - y)
   return grain('bamboo', edge === 0 ? 3 : edge % 2 ? 5 : 6, f, .16)
  },
  cap(f) {
   const {x, y, H, side} = f
   if (side === 5) return grain('scarlet', 1, f, .3)
   if (side === 4) return grain('scarlet', rim(f) ? 4 : 5, f, .24)
   if (y === H - 1 && H > 1) return ramps.gold[x % 2 ? 2 : 4]
   return grain('scarlet', y ? 3 : 4, f, .24)
  }
 },
 motion: {
  dangles: {
   handle: {hz: 1.7, fade: .16, limit: [10, 10, 1], death: {hz: 1.5, fade: .3, limit: [16, 16, 1]}}, tail: {hz: 2.2, fade: .3, limit: 18}, hat: {hz: 3.2, fade: .3, limit: [5, 5, 3]}
  },
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.6, loop: true, pace: true},
   {key: 'brew', length: 3, gesture: true}, hit(), {key: 'death', length: 2.8}
  ],
  // A deep breath lifts the lid a hair, it clicks shut, and he takes a slow look at whoever came in.
  idle(p, u, t) {
   const air = breath(u), look = hold(u, .4, .56, .72, .9), click = 4 * (u - .36)
   p.move('heart', .5 * look, .35 * air - .15 * look)
   p.turn('heart', .8 * air, 0, 1.2 * look)
   crane(p, .8 * air + 1.4 * look)
   p.turn('neck', -2 * air, 5 * look)
   p.turn('nape', 2 * air, 10 * look)
   p.turn('head', -air, 15 * look, -5 * look)
   rattle(p, 1.6 * ring(click, 0, 3.6, 7), 1.6 * ring(click, .05, 3.6, 7))
   p.move('lid', 0, .8 * hold(u, .1, .3, .32, .37))
   p.turn('tail', 0, 9 * bounce(u, .3, .06) - 7 * bounce(u, .39, .05))
   stand(p)
   p.shut(hold(u, .575, .6, .625, .655))
  },
  // One foot at a time. The body leans away from the foot in the air and drops onto it when it lands.
  walk(p, u) {
   const lean = wave(u, -.25), pull = 2 * u % 1, reach = smooth(pull / .42) * (1 - smooth((pull - .5) / .5))
   p.move('heart', -1 * lean, -.1 - .25 * wave(u, .05, 4), .5 * wave(u, .1, 2))
   p.turn('heart', 2 * wave(u, -.01, 2), 3.6 * wave(u, -.02), 2 * lean)
   crane(p, 4 * reach - 1.2)
   p.turn('neck', 3 - 7 * reach, -3 * wave(u, .02))
   p.turn('nape', 4 * reach)
   p.level('head', 3 - 5 * reach, 3 * wave(u, .1), 1.2 * lean)
   let pitch = 0, roll = 0
   for (const leg of four) {
    const at = lateral(leg), s = stride(u, at, .72), out = leg.endsWith('left') ? 1 : -1
    plant(p, leg, {x: .3 * out * s.rise, y: 1.3 * s.rise, z: -5.8 * s.reach, pitch: -12 * s.peel + 8 * s.toe, lean: 11 * s.reach})
    const knock = ring((u - at + 1) % 1 * 1.6, 0, 3.4, 7)
    pitch += (leg.includes('front') ? 2.4 : -1.4) * knock
    roll += 2 * out * knock
   }
   rattle(p, pitch, roll)
  },
  // The tea boils: the lid dances harder and harder, he cranes his neck in alarm, one big pop, and relief.
  brew(p, u, t) {
   const boil = smooth((u - .06) / .5) * (1 - smooth((u - .62) / .03)), alarm = hold(u, .22, .4, .64, .72)
   const brace = hold(u, .52, .61, .64, .68), pop = unit((u - .64) / .15), relief = hold(u, .8, .87, .92, 1)
   const kick = bounce(u, .67, .035), thud = ring(t, .79 * 3, 2.6, 6)
   p.move('heart', 0, .5 * alarm - .9 * brace - .7 * kick - .5 * relief - .4 * thud)
   p.turn('heart', 2.5 * alarm - 2.2 * brace + 1.6 * kick - relief)
   crane(p, 3.6 * alarm - 5 * brace + relief)
   p.turn('neck', 13 * alarm - 9 * brace - 5 * relief)
   p.turn('nape', 11 * alarm - 7 * brace - 4 * relief, 7 * hold(u, .1, .2, .28, .38))
   p.turn('head', -15 * alarm + 12 * brace + 9 * relief, 16 * hold(u, .1, .2, .28, .38), 6 * relief)
   const spin = t * 5
   rattle(p, 6.5 * boil * wave(spin) + 7 * Math.sin(Math.PI * pop) + 5 * thud, 6.5 * boil * wave(spin, .25) + 4 * ring(t, .81 * 3, 2.6, 6))
   p.move('lid', 0, .9 * boil * Math.abs(wave(spin, .1)) + 3.9 * arc(pop))
   p.turn('handle', 5 * boil * wave(t * 1.25) - 7 * kick)
   p.turn('tail', -16 * alarm)
   p.turn('jaw', -9 * hold(u, .3, .4, .56, .62) - 7 * hold(u, .81, .86, .9, .95))
   stand(p)
   p.shut(Math.max(hold(u, .54, .58, .65, .69), hold(u, .8, .84, .93, .97), hold(u, .07, .085, .09, .11)))
  },
  // He pulls in: the shell drops, head, neck and paws slide back under it and come out again more slowly.
  hit(p, u, t) {
   const k = blow(u), late = blow(unit(u - .1))
   p.move('heart', 0, -1.7 * Math.max(0, k), 1.2 * k)
   p.turn('heart', 1.6 * k)
   crane(p, -3.6 * k)
   p.turn('head', 5 * k, 0, 4 * k)
   rattle(p, 7 * late, -4 * late)
   p.move('lid', 0, 2.2 * Math.max(0, late))
   p.turn('handle', -8 * k)
   p.turn('tail', -14 * k)
   for (const leg of four) plant(p, leg, {x: (leg.endsWith('left') ? -1.3 : 1.3) * k, z: (leg.includes('front') ? 1.8 : -1) * k})
   p.shut(hold(u, 0, .12, .6, .95))
  },
  // The legs give way one after the other, the pot thuds down and rocks, the lid leaps off and rolls out,
  // the handle falls back, and at last the head sinks to the floor.
  death(p, u, t) {
   const shock = blow(unit(u / .1)), fail = Object.fromEntries(four.map((leg, i) => [leg, smooth((u - [.05, .11, .08, .14][i]) / .11)]))
   const drop = leg => fail['leg_' + leg], down = (drop('front_left') + drop('front_right') + drop('rear_left') + drop('rear_right')) / 4
   const landed = unit((u - .13) / .19) ** 2, rock = ring(t, .32 * 2.8, 1.9, 3.4)
   p.turn('heart', 4 * shock + 3 * (drop('rear_left') + drop('rear_right') - drop('front_left') - drop('front_right')) * (1 - landed) + 1.5 * rock,
    0, 3.5 * (drop('front_left') + drop('rear_left') - drop('front_right') - drop('rear_right')) * (1 - landed) + 4 * rock)
   p.land(landed, /^heart$/)
   p.move('heart', 0, .9 * bounce(u, .36, .035) - .8 * down * (1 - landed))
   for (const leg of four) {
    const out = leg.endsWith('left') ? 1 : -1, k = fail[leg], front = leg.includes('front')
    plant(p, leg, {
     x: 5.2 * out * k, z: (front ? -2 : 2) * k, splay: 52 * out * k, slack: k, yaw: (front ? -24 : -40) * out * k, roll: (front ? 9 : 13) * out * k
    })
   }
   const sink = smooth((u - .4) / .26), gasp = hold(u, .02, .12, .34, .44)
   crane(p, 2.4 * gasp)
   p.turn('neck', 14 * gasp)
   p.turn('nape', 8 * gasp)
   p.turn('head', -10 * gasp)
   if (sink) {
    const mouth = [0, 16.5, -20]
    p.reach('neck', 'nape', mouth, mix(p.world('head', mouth), [-3, 4.2, -21], sink), {yaw: true})
    p.level('head', 5 * bounce(u, .69, .04), 14 * sink, 4 * sink)
   }
   p.turn('jaw', -10 * gasp)
   p.turn('hat', -5 * sink, 0, 5 * sink)
   p.turn('tail', -15 * landed)
   p.turn('handle', 64 * unit((u - .46) / .16) ** 2 - 9 * bounce(u, .67, .05))
   const free = unit((u - .33) / .2)
   if (free) {
    const seat = p.world('lid', [0, 28, axis]), roll = smooth((u - .53) / .16), flop = unit((u - .66) / .1) ** 2, spin = ring(t, .76 * 2.8, 3, 5)
    const [x, z] = [21 * free ** 1.1 + 8 * roll, axis - 33 * free + 4 * flop]
    toss(p, [x, seat[1] * (1 - free * free) + 7 * arc(free), z], -84 * smooth(free) * (1 - flop) + 9 * spin, 0, 45 * smooth(free) * (1 - roll) + 6 * ring(t, .78 * 2.8, 3, 5))
   } else rattle(p, 5 * shock, 3 * shock)
   p.shut(Math.max(hold(u, .02, .04, .08, .12), smooth((u - .36) / .16)))
  }
 }
}
