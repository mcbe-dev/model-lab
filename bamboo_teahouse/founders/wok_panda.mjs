import {sides} from '../kit.mjs'
import {wave, lift, breath, unit, smooth, hold, arc, bounce, hit, death, two} from '../beats.mjs'
import {ramps, rim, shade, solid, clamp, cluster, center, gold, scarlet, linen} from '../pigments.mjs'
import {blossom, spiral, stamp, bun} from '../motifs.mjs'
import {stride} from '../limbs.mjs'
import {blow} from '../gait.mjs'
import {side} from '../../_build/sides.mjs'

const {sin, cos, exp, abs, min, max, floor, hypot, PI} = Math

const dice = Array.from({length: 8}, (_, i) => 'dice_' + i)
const lanes = [1, 4, 7, 0, 3, 6, 2, 5]
const wokAt = [28.5, 33, -25], gripRight = [-19.5, 22.5, -9], gripLeft = [26.5, 23.6, -18]

const food = [
 [-7, -6, 'carrot'], [1.5, -8.5, 'scallion'], [8.5, -3.5, 'carrot'], [-8.5, 2.5, 'scallion'],
 [0, -1, 'carrot'], [7, 5.5, 'scallion'], [-2, 8, 'carrot'], [3.4, 2.6, 'scallion']
].map(([x, z, paint]) => [wokAt[0] + x, wokAt[1] + 8, wokAt[2] + z, paint])

// Heavy cloth: soft vertical folds that wander a little, a lit upper edge and a dark lower one.
function cloth(name, base, f, {width = 7, seed = 0} = {}) {
 const {x, y, W, H, side} = f
 if (side > 3) return shade(name, base, f, {grain: .3})
 const drift = cluster(0, y, W, H, seed + side, 5) > .5 ? 1 : 0, fold = (x + drift + side * 3 + seed) % width
 let tone = base + (fold === 1 || fold === 2 ? 1 : fold === width - 1 || fold === width - 2 && y > H / 2 ? -1 : 0)
 if (y === 0) tone = base + 1
 if (y > H - 3) tone = min(tone, base) - 1
 return ramps[name][clamp(tone, 5)]
}
// Fur lies in short staggered tufts, lighter at the tip.
function pelt(name, base, f) {
 const {x, y, W, H, side} = f, n = cluster(x, floor(y / 3 + x % 2 / 2), W, H, side * 5, 1)
 let tone = base + (n > .82 ? 1 : n < .2 ? -1 : 0)
 if (side < 4 && y === 0) tone++
 if (side < 4 && y === H - 1) tone--
 if (side === 5) tone--
 return ramps[name][clamp(tone, 5)]
}
// A frog fastener: a flat gold cord over the piping with a round knot at its end.
function frog(box, y, z) {
 box('gold', -4.5, y, z, 7, 1, 1)
 box('gold', -7.6, y, z, 2, 3, 1)
 box('gold', -.6, y, z - .3, 3, 3, 2)
}
// The wok tilts toward the guests and the smile stays open; ribbons, cleaver, ears and hat swing by themselves.
function chef(p) {
 p.turn('wok', -8)
 p.move('jaw', 0, -1)
 for (const s of sides) p.turn('ribbon_' + side(s), -4)
}
const stand = p => two.forEach(leg => p.foot(leg))
// Runs through keys [u, value, ...]: it rests on a peak or a hold and keeps its speed through everything in between.
function track(u, ...keys) {
 const last = keys.length - 1, i = max(0, min(last - 1, keys.findLastIndex(([at]) => at <= u)))
 const [a, b] = [keys[i], keys[i + 1]], span = b[0] - a[0], t = unit((u - a[0]) / span)
 return a.slice(1).map((v, c) => {
  const slope = k => k < 0 || k >= last ? 0 : (keys[k + 1][c + 1] - keys[k][c + 1]) / (keys[k + 1][0] - keys[k][0])
  const pace = k => { const [m, n] = [slope(k - 1), slope(k)]; return m * n > 0 ? 2 * m * n / (m + n) : 0 }
  return v + (b[c + 1] - v) * smooth(t) + span * (pace(i) * t * (1 - t) ** 2 - pace(i + 1) * t * t * (1 - t))
 })
}
// The wrist goes to a world point and holds the wok at the given pitch, yaw and roll in the world.
function carry(p, [x, y, z, pitch, yaw, roll], bend = -1) {
 p.reach('arm_left', 'forearm_left', gripLeft, [x, y, z], {bend, yaw: true})
 p.level('hand_left', pitch, yaw, roll)
}
// Moves one piece of food by a world offset, wherever the wok is pointing.
function hop(p, i, [x, y, z]) {
 const at = food[i].slice(0, 3), [a, b, c] = p.world('wok', at)
 p.move('dice_' + i, ...p.local('wok', [a + x, b + y, c + z]).map((v, k) => v - at[k]))
}
// Sends one piece of food to a world point; at `k` 0 it still lies in the wok.
const fly = (p, i, spot, k) => hop(p, i, p.world('wok', food[i].slice(0, 3)).map((v, c) => (spot[c] - v) * k))
// Where the food ends up when the wok hits the floor for good.
const spilled = [[23, -58], [45, -69], [70, -55], [18, -41], [30, -72], [67, -24], [42, -13], [75, -38]]
const ring8 = (r, y, [x, , z]) => Array.from({length: 8}, (_, i) => [x + r * cos(i * PI / 4), y, z + r * sin(i * PI / 4)])
const wokHull = [[7.6, 0], [13, 4], [19, 12.2]].flatMap(([r, y]) => ring8(r, wokAt[1] + y, wokAt))
const hatHull = [[66, 11.5], [82, 12.5], [87, 11.5]].flatMap(([y, r]) => sides.flatMap(s => sides.map(t => [s * r, y, -2 + t * r])))
// Lets a part leave its parent for a place and a facing in the world. With a `hull` it lies on the floor, never in it.
function leave(p, name, parent, pivot, [x, y, z, pitch, yaw, roll], k, hull = []) {
 if (k <= 0) return
 const held = p.world(name, pivot), was = [...p.pose[name]?.rotation ?? [0, 0, 0]]
 p.level(name, pitch, yaw, roll)
 const free = p.pose[name].rotation, mix = (a, b) => a + (b - a) * k
 p.pose[name].rotation = was.map((v, i) => mix(v, free[i]))
 const put = lift => { p.pose[name].position = p.local(parent, [x, y, z].map((v, i) => mix(held[i], v) + (i === 1 ? lift : 0))).map((v, i) => v - pivot[i]) }
 put(0)
 if (hull.length) put(max(0, -min(...hull.map(at => p.world(name, at)[1]))))
}

export default {
 id: 'wok_panda',
 story: 'The head chef of the teahouse keeps one paw on the hip and one under the wok. Nobody has ever seen a carrot hit the floor.',
 role: 'Boss', health: 320, collision: {width: 2.6, height: 4.8}, yaw: .34, pitch: .2,
 build({bone, box, drum, wall, gaze}) {
  bone('heart', 0, 19, 0, null)
  box('pelt', 0, 16.3, -12.2, 31, 6, 7)
  box('pelt', 0, 15, 1, 4, 9, 18)
  box('sash', 0, 21.5, -1.5, 36, 5, 30)
  box('gold', 0, 24.4, -1.5, 37, 1, 31)
  box('buckle', 0, 21.5, -17.2, 8, 7, 2)
  for (const s of sides) {
   box('coat', s * 18, 15.5, .5, 3, 11, 24, {roll: s * 9, pivot: [s * 17.6, 20, 1]})
   box('gold', s * 18, 10.4, .5, 4, 2, 25, {roll: s * 9, pivot: [s * 17.6, 20, 1]})
  }

  bone('belly', 0, 24, 0)
  box('jacket', 0, 30, -1.5, 34, 13, 28)
  box('jacket', 0, 29.8, -15.6, 27, 9, 3)
  for (const s of sides) box('jacket', s * 17, 29.8, -1.5, 3, 9, 21)
  box('seam', 0, 37, -.5, 31, 3, 24)
  box('placket', 1.5, 30, -16.8, 10, 11, 1)
  box('placket', 1.5, 37, -12.4, 10, 3, 1)
  for (const x of [-4, 7]) box('gold', x, 30.2, -17, 1, 11, 1)
  for (const y of [32.5, 27.5]) frog(box, y, -17.6)

  bone('chest', 0, 34, 0)
  box('jacket', 0, 39.5, .5, 29, 12, 21)
  box('seam', 0, 45.6, 1, 26, 2, 19)
  box('jacket', 0, 47, 1, 23, 3, 19)
  box('gold', 0, 48.2, 1, 25, 1, 21)
  box('placket', 1.5, 40, -10.4, 10, 11, 1)
  box('gold', 1.5, 45.6, -10.4, 12, 1, 3)
  for (const x of [-4, 7]) box('gold', x, 39.8, -10.6, 1, 11, 1)
  frog(box, 41, -11.2)
  box('crest', 0, 39.6, 12.2, 14, 9, 2)
  box('crest', 0, 39.6, 12.1, 9, 14, 2)

  bone('apron', 0, 20, -17)
  box('apron', 0, 13, -17.2, 20, 13, 1)
  box('gold', 0, 7, -17.3, 21, 2, 2)
  for (const s of sides) box('gold', s * 10, 13.5, -17.3, 1, 13, 2)

  for (const s of sides) {
   bone('coat_' + side(s), s * 11, 20, 12)
   box('coat', s * 11, 14, 13, 13, 13, 2)
   box('gold', s * 11, 7.8, 13, 14, 2, 3)
  }
  bone('tail', 0, 17, 10)
  box('panda', 0, 15.6, 14, 10, 7, 8)
  box('panda', 0, 15.6, 14, 7, 10, 7)
  box('panda', 0, 15.6, 17.6, 6, 6, 3)
  bone('bow', 0, 22, 13)
  box('gold', 0, 22, 14.6, 4, 4, 3)
  for (const s of sides) {
   box('sash', s * 6, 23.6, 14.4, 9, 5, 2, {roll: -s * 14})
   box('sash', s * 6.4, 16, 15, 4, 11, 1, {roll: s * 16})
  }
  bone('cleaver', -13.1, 23, 14)
  box('blade', -13.6, 13.6, 16, 10, 11, 1, {roll: 14, pivot: [-13.1, 23, 15]})
  box('bark', -13.1, 24.5, 15.6, 3, 11, 3, {roll: 14, pivot: [-13.1, 23, 15]})
  box('gold', -13.1, 30.5, 15.6, 4, 2, 4, {roll: 14, pivot: [-13.1, 23, 15]})

  for (const s of sides) {
   bone('leg_' + side(s), s * 9, 18, .5)
   box('pelt', s * 9.2, 9.9, .8, 13, 6, 13)
   box('pelt', s * 9.4, 4.9, .5, 7, 6, 7)
   bone('paw_' + side(s), s * 9.4, 4, .5, 'leg_' + side(s))
   box('sole', s * 9.6, 2.5, -2.6, 15, 5, 19)
   for (let i = -1; i < 2; i++) {
    box('toe', s * 9.6 + i * 4.8, 2, -13, 4, 4, 4)
    box('claw', s * 9.6 + i * 4.8, 1.5, -15.4, 2, 2, 2)
   }
  }

  bone('arm_right', -15.5, 42, 0, 'chest')
  box('sleeve', -20.5, 37.6, 0, 15, 12, 18, {roll: 14})
  box('gold', -21.9, 31.6, 0, 16, 2, 19, {roll: 14})
  box('pelt', -22.6, 28.6, 1, 10, 10, 13, {roll: -8})
  bone('forearm_right', -26, 27, 3, 'arm_right')
  box('pelt', -22.6, 23.6, -3, 11, 11, 18, {yaw: -32, pitch: -8})
  bone('hand_right', ...gripRight, 'forearm_right')
  box('gold', -20.4, 23, -7, 12, 12, 2, {yaw: -32, pitch: -8})
  box('palm', -18.6, 21.8, -11.4, 12, 10, 8, {yaw: -42})
  for (let i = -1; i < 2; i++) box('toe', -15, 21.8 + i * 3.3, -15.4, 5, 3, 3, {yaw: -42})

  bone('arm_left', 15.5, 42, 0, 'chest')
  box('sleeve', 20.5, 37.6, 0, 15, 12, 18, {roll: -14})
  box('gold', 21.9, 31.6, 0, 16, 2, 19, {roll: -14})
  box('pelt', 22, 29, .5, 10, 10, 13, {roll: 4})
  bone('forearm_left', 23.5, 26.5, 1, 'arm_left')
  box('pelt', 24.6, 25.8, -6.4, 11, 11, 20, {yaw: -10})
  box('pelt', 25.8, 26.4, -12.6, 12, 12, 7, {yaw: -10})
  box('gold', 26.6, 26.8, -17, 13, 12, 2, {yaw: -10})
  bone('hand_left', ...gripLeft, 'forearm_left')
  box('palm', 28.2, 27.4, -23.6, 14, 10, 12)
  for (let i = -1; i < 2; i++) {
   box('palm', 28.2 + i * 4.9, 28.6, -30.4, 4, 8, 3)
   box('claw', 28.2 + i * 4.9, 32.4, -31.6, 2, 2, 2)
  }

  const [X, Y, Z] = wokAt
  bone('wok', X, Y, Z, 'hand_left')
  drum('iron', X, Y + 1, Z, 14, 2)
  wall('iron', X, Y + 1, Z, 6, 8, 2, 58)
  wall('wok', X, Y + 5, Z, 12.6, 8, 2, 28)
  drum('hot', X, Y + 5, Z, 23, 1)
  wall('wokrim', X, Y + 11.2, Z, 16.6, 2, 3)
  for (const s of sides) {
   for (const t of sides) box('iron', X + s * 20, Y + 11, Z + t * 4, 5, 2, 2)
   box('cane', X + s * 22.6, Y + 11, Z, 2, 3, 11)
  }
  food.forEach(([x, y, z, paint], i) => {
   bone('dice_' + i, x, y, z, 'wok')
   if (paint === 'carrot') box(paint, x, y, z, 5, 5, 5, {yaw: i * 23})
   else box(paint, x, y, z, 4, 4, 7, {yaw: i * 31, pitch: 14})
  })

  bone('head', 0, 47, 0, 'chest')
  box('panda', 0, 57, -2, 24, 20, 20)
  box('panda', 0, 52.8, -2.5, 29, 11, 15)
  box('panda', 0, 55, 7.6, 20, 15, 4)
  box('panda', 0, 47.4, -3, 20, 3, 14)
  box('panda', 0, 63.4, -12, 21, 4, 2)
  for (const s of sides) {
   box('patch', s * 6.6, 58.6, -12.3, 8, 7, 2)
   box('patch', s * 8.4, 55.2, -12.5, 8, 6, 2)
  }
  box('muzzle', 0, 53, -14, 13, 7, 6)
  box('panda', 0, 56.6, -13, 6, 4, 3)
  box('nose', 0, 55, -17.4, 6, 3, 2)
  gaze('head', 6.6, 58, -14, {lid: 'pelt'})
  bone('jaw', 0, 50, -12, 'head')
  box('panda', 0, 48.2, -13.6, 9, 3, 5)
  box('tongue', 0, 49.4, -13.8, 7, 1, 5)
  for (const s of sides) {
   bone('ear_' + side(s), s * 11, 65, 0, 'head')
   box('ear', s * 15, 68.4, 0, 10, 7, 5)
   box('ear', s * 15, 68.4, 0, 7, 10, 4)
  }
  bone('hat', 0, 66, -2, 'head')
  box('scarlet', 0, 67, -2, 23, 2, 21)
  box('hatband', 0, 69.5, -2, 22, 4, 20)
  box('scarlet', 0, 72, -2, 23, 2, 21)
  box('brooch', 0, 69.6, -12.4, 6, 6, 2)
  box('gold', 0, 69.6, 9, 6, 5, 3)
  for (const s of sides) {
   bone('ribbon_' + side(s), s * 1.6, 68, 9.6, 'hat')
   box('streamer', s * 3.4, 60.6, 10.4, 4, 15, 1, {roll: s * 9})
  }
  bone('puff', 0, 73, -2, 'hat')
  box('pleat', 0, 75.5, -2, 19, 6, 17)
  for (const s of sides) for (const t of sides) box('toque', s * 6.4, 81.6, -2 + t * 5.6, 13, 9, 12, {roll: -s * 9, pitch: t * 7})
  box('toque', 0, 83.5, -2, 15, 11, 15)
 },
 coats: {
  pelt: f => pelt('ink', 2, f),
  panda: f => pelt('linen', 4, f),
  jacket: f => cloth('scarlet', 3, f),
  seam: f => cloth('scarlet', 3, {...f, y: f.y + 3, H: 13}),
  coat: f => cloth('scarlet', 2, f, {width: 5, seed: 2}),
  placket(f) {
   const {x, y, W} = f
   if (f.side !== 1) return linen(f)
   if (x === 0) return ramps.linen[2]
   return (x === W - 3 || x === W - 2) && y % 6 > 3 ? ramps.wood[y % 6 === 4 ? 4 : 2] : pelt('linen', 4, f)
  },
  sash(f) {
   const {x, y, side} = f
   if (side > 3) return side === 5 ? pelt('ink', 2, f) : shade('jade', 3, f)
   const wrap = (y + floor((x + side * 5) / 6)) % 3
   return ramps.jade[y === 4 ? 1 : wrap === 0 ? 4 : wrap === 1 ? 3 : 2]
  },
  buckle(f) {
   if (f.side !== 1) return gold(f)
   return rim(f) < 2 ? gold(f) : ramps.scarlet[f.y < 4 ? 4 : 3]
  },
  sleeve(f) {
   const {x, y, W, side} = f
   if (side < 4) {
    const X = floor(abs(x + .5 - W / 2)), top = y - 3
    return top >= 0 && top < 5 && (X + top) % 4 < 1 && X < 5 ? gold(f) : cloth('scarlet', 3, f)
   }
   return rim(f) === 0 ? gold(f) : cloth('scarlet', 3, f)
  },
  crest(f) {
   const {x, y, W, H, side} = f
   if (side !== 3 || (W > H ? x === 0 || x === W - 1 : y === 0 || y === H - 1)) return gold(f)
   const X = x + (14 - W) / 2, Y = y + (14 - H) / 2, far = hypot(X - 6.5, Y - 6.5)
   return far > 5.6 ? gold(f) : spiral(floor(X) - 4, floor(Y) - 4, 7) ? ramps.gold[Y < 7 ? 4 : 3] : ramps.scarlet[Y > 8 ? 1 : 2]
  },
  palm: f => pelt('ink', 3, f),
  apron(f) {
   const {x, y, W, side} = f
   if (side !== 1 && side !== 3) return gold(f)
   return side === 1 && stamp(bun, x, y, W, 2) ? shade('dough', 4, {...f, y: y + 2}) : cloth('scarlet', 3, f, {seed: 3})
  },
  sole(f) {
   const {x, y, W, H, side} = f
   if (side !== 5) return pelt('ink', 3, f)
   const heel = hypot((x + .5 - W / 2) * .8, y + .5 - H * .62) < 4, bean = y > 1 && y < 5 && x % 5 > 0 && x % 5 < 4
   return heel || bean ? ramps.pink[y % 5 ? 1 : 2] : pelt('ink', 1, f)
  },
  claw: solid('dough', 3),
  blade(f) {
   const {x, y, W, H, side} = f
   if (side !== 1 && side !== 3) return ramps.linen[3]
   if (y > H - 3) return ramps.linen[y === H - 1 ? 5 : 4]
   if (hypot(x - W + 2.5, y - 2) < 1) return ramps.ink[1]
   return ramps.iron[cluster(x, y, W, H, 3, 3) > .5 ? 4 : 3]
  },
  wok(f) {
   const {x, y, W, H, side} = f
   if (side === 1 && W > 6) {
    if (y === 0) return ramps.iron[4]
    if (y === H - 1) return x % 5 ? ramps.gold[1] : ramps.gold[2]
    const turn = floor(x / 7) % 2
    if (y < 6 && x % 7 < 5 && spiral(x % 7, y - 1, 5, turn)) return ramps.scarlet[y < 3 ? 4 : 3]
   }
   return solid('iron', side === 3 ? 1 : 2)(f)
  },
  wokrim: f => shade('gold', 3, f),
  hot(f) {
   const {x, y, W, H, side} = f
   if (side !== 4) return solid('iron', 2)(f)
   const far = hypot(x + .5 - W / 2, y + .5 - H / 2) + cluster(x, y, W, H, 4) * 2
   return far < 4 ? ramps.bay[3] : far < 7 ? ramps.bay[2] : far < 9 ? ramps.bay[1] : ramps.iron[2]
  },
  patch: f => pelt('ink', 1, f),
  muzzle(f) {
   const {x, y, W, side} = f
   if (side === 1 && (y === 6 && center(f) < 4 || y === 5 && center(f) > 3 && center(f) < 5 || y < 6 && center(f) < 1)) return ramps.ink[2]
   return pelt('linen', 5, f)
  },
  ear(f) {
   return f.side === 1 && rim(f) > 1 ? ramps.hide[1 + (f.x + f.y) % 3 % 2] : pelt('ink', 2, f)
  },
  hatband(f) {
   const {x, y, W, side} = f
   if (side > 3) return linen(f)
   const X = abs(x + .5 - W / 2)
   return X % 6 > 2 && X % 6 < 5 && y > 0 && y < 3 ? ramps.scarlet[3] : gold({...f, y: y + 1})
  },
  brooch(f) {
   if (f.side !== 1 || rim(f) === 0) return gold(f)
   return ramps.jade[f.x + f.y < 5 ? 5 : f.x + f.y < 7 ? 4 : 3]
  },
  streamer: f => cloth('scarlet', 3, f, {width: 4}),
  pleat: f => f.side < 4 ? ramps.linen[f.x % 3 === 2 ? 2 : f.y === f.H - 1 ? 3 : f.x % 3 ? 4 : 5] : linen(f),
  toque: f => pelt('linen', 4, f)
 },
 motion: {
  clips: [
   {key: 'idle', length: 4, loop: true}, {key: 'walk', length: 1.4, loop: true, pace: true},
   {key: 'slam', length: 1.8, trigger: true}, {key: 'fling', length: 2.4, trigger: true},
   {key: 'toss', length: 2.6, gesture: true}, hit(), death(2.8)
  ],
  dangles: {
   ribbon_left: {hz: 1.5, fade: .16, limit: [4, 30, 16]}, ribbon_right: {hz: 1.7, fade: .16, limit: [4, 30, 16]},
   ear_left: {hz: 4.2, fade: .3, limit: [14, 14, 9]}, ear_right: {hz: 3.7, fade: .3, limit: [14, 14, 9]},
   cleaver: {hz: 1.3, fade: .18, limit: [2, 14, 5]}, tail: {hz: 3, fade: .3, limit: 14},
   puff: {hz: 2.4, fade: .28, limit: 7}
  },
  // He breathes, shifts his weight, looks at his guests and once lets the food hop with a flick of the wrist.
  idle(p, u, t) {
   const air = breath((u * 2) % 1), lean = hold(u, .06, .2, .5, .66), look = hold(u, .1, .18, .4, .48)
   const dip = hold(u, .66, .71, .72, .77), flick = hold(u, .72, .755, .76, .84)
   chef(p)
   p.move('heart', 1.9 - 3.8 * lean, -.5 - .35 * air - .7 * hold(u, .06, .13, .13, .2) - .7 * hold(u, .5, .58, .58, .66) - .8 * dip)
   p.turn('heart', 0, 0, -2.4 + 4.8 * lean)
   p.turn('chest', .8 * air + 1.5 * flick, 2.5 * look - 2 * dip, 1.4 - 2.8 * lean)
   p.grow('belly', 1 + .012 * air, 1, 1 + .022 * air)
   p.turn('head', -1.2 * air - 3 * dip + 5 * flick, 17 * look - 13 * hold(u, .66, .7, .86, .94), 1 - 2 * lean - 4 * look)
   p.turn('apron', 2 + 1.5 * air + 3 * hold(u, .14, .22, .22, .34))
   for (const s of sides) p.turn('ear_' + side(s), 0, 0, -s * 13 * bounce(u, s > 0 ? .3 : .86, .02))
   p.turn('arm_right', 0, 0, -1.2 * air)
   p.turn('arm_left', -2.5 * dip + 3.5 * flick)
   p.turn('hand_left', -4 * dip + 7 * flick)
   dice.forEach((name, i) => {
    const t = unit((u - .742 - (lanes[i] % 4) * .004) / (.1 + (i % 3) * .012))
    p.move(name, 0, (6.5 + (i % 3) * 1.6) * arc(t))
    p.turn(name, -90 * smooth(t), 0)
   })
   p.blink(t, .5, 1.9, 2.05, 3.5)
   stand(p)
  },
  // The boss rolls over the standing leg and hikes the other hip, so the short legs swing almost straight. The wok
  // stays level while the shoulder passes over it.
  walk(p, u) {
   const over = wave(u, .05), hips = wave(u, -.25), vault = wave(u, .35, 2), swing = wave(u, -.21)
   chef(p)
   p.move('heart', 4.6 * over, 1.3 * vault - 1, -.6)
   p.turn('heart', -3, 6 * hips, -8 * over)
   p.turn('chest', 1.2 * wave(u, .2, 2), -9 * wave(u, -.2), 3 * wave(u, .09))
   p.turn('belly', 0, 0, 1.4 * wave(u, .16))
   p.turn('head', 3 + 2 * wave(u, .3, 2), 5 * wave(u, -.18), 5 * wave(u, .1))
   for (const s of sides) {
    const step = stride(u, s > 0 ? 0 : .5)
    p.foot('leg_' + side(s), {x: -1.2 * s, z: -5.9 * step.reach - 1, y: 2.5 * step.rise, pitch: -14 * step.peel + 9 * step.toe, yaw: -6 * s})
    p.turn('coat_' + side(s), -3 + 3 * wave(u, s > 0 ? .3 : .8))
   }
   p.turn('apron', 22 + 8 * wave(u, .72, 2), 0, 4 * wave(u, .18))
   p.move('arm_right', -1)
   p.turn('arm_right', 2 + 18 * swing, 0, -11 + 2 * swing)
   p.turn('forearm_right', -40 + 8 * wave(u, -.13), 28)
   const [x, y, z] = gripLeft
   p.reach('arm_left', 'forearm_left', gripLeft, [x + 6.4 * over, y - .6 + .9 * vault, z - 1], {bend: -1, yaw: true})
   p.level('hand_left', -2, 0, -2 * over)
   p.move('forearm_left', .2, -.2)
   dice.forEach((name, i) => p.move(name, 0, .9 * lift(u, .13 + i * .013, 2)))
  },
  // One: the wok goes up over the shoulder and the whole boss leans back under it. Two: a stomp, and it comes over and
  // down on the floor in front of him, open side first. The food jumps when he scoops it up again.
  slam(p, u) {
   const [x, y, z, pitch, yaw, roll] = track(u,
    [0, 0, 0, 0, 0, 0, 0], [.1, 0, -1.6, .6, -5, 3, 1], [.32, 1.5, .2, 2.8, 8, -15, -4], [.43, 1.8, .4, 3.2, 10, -18, -4.6],
    [.54, -.4, 2.5, -6.1, -20, 13, 2], [.6, -.4, 2.8, -6.1, -19, 12, 2], [.7, -.4, 2.4, -6.1, -20, 11, 2], [.86, 0, .2, .4, 3, -2, 0], [1, 0, 0, 0, 0, 0, 0])
   chef(p)
   p.move('heart', x, y, z)
   p.turn('heart', pitch, yaw, roll)
   p.turn('chest', (pitch < 0 ? .25 : .4) * pitch, .6 * yaw, .4 * roll)
   p.turn('head', ...track(u, [0, 0, 0, 0], [.1, -4, -3, 0], [.32, 0, 20, 5], [.43, 2, 24, 6], [.49, 4, 4, -3], [.54, 9, -14, 0], [.7, 9, -14, -3], [.86, 5, -4, -4], [1, 0, 0, 0]))
   p.turn('apron', track(u, [0, 2], [.32, 3], [.43, 4], [.53, 38], [.7, 30], [.86, 3], [1, 2])[0])
   p.move('head', 0, 1.6 * hold(u, .5, .62, .88, .97))
   const [step, high] = track(u, [0, 0, 0], [.38, 0, 0], [.47, -4, 3.6], [.535, -7, 0], [.75, -7, 0], [.81, -3.5, 1.8], [.88, 0, 0], [1, 0, 0])
   p.foot('leg_left')
   p.foot('leg_right', {x: .36 * step, y: high, z: step, pitch: 1.6 * high})
   p.turn('arm_right', ...track(u, [0, 0, 0, 0], [.12, 0, 0, -8], [.32, 8, 0, -18], [.43, 10, 0, -20], [.54, -8, 0, -24], [.7, -5, 0, -22], [.8, -2, 0, -10], [.93, 0, 0, 0], [1, 0, 0, 0]))
   carry(p, track(u,
    [0, ...gripLeft, 0, 0, 0], [.1, 27, 20.6, -19, -4, 0, 0], [.2, 34, 34, -26, 6, 0, -4], [.34, 36, 66, -4, 16, 0, -6], [.43, 36, 68, -1, 24, 0, -8],
    [.49, 37, 58, -34, -40, 0, -4], [.54, 24, 25.4, -41, -176, 0, 0], [.58, 24, 27, -41, -174, 0, 0], [.62, 24, 25.4, -41, -178, 0, 0], [.7, 24, 25.4, -41, -178, 0, 0],
    [.735, 25, 32, -45, -140, 0, 0], [.77, 26, 33, -46, -84, 0, 0], [.84, 27, 27, -26, 4, 0, 0], [.89, 26.6, 21.6, -19, -3, 0, 0], [1, ...gripLeft, 0, 0, 0]), u > .49 && u < .77 ? 1 : -1)
   p.move('arm_left', 3.6 * hold(u, .06, .16, .84, .95) - 1.2 * hold(u, .54, .6, .62, .7))
   p.move('forearm_left', 0, -.7 * hold(u, .43, .5, .74, .8))
   p.move('hand_left', 0, 0, -1.4 * hold(u, .43, .5, .72, .8))
   p.move('arm_right', -1.6 * hold(u, .06, .2, .75, .9))
   food.forEach((_, i) => {
    const t = unit((u - .79 - lanes[i] * .004) / (.11 + i % 3 * .015))
    hop(p, i, [0, (14 + i % 3 * 4) * arc(t), 0])
    p.turn('dice_' + i, -180 * smooth(t), 0)
   })
  },
  // He takes aim along the free arm with the wok drawn far back, steps in and whips it round. The food flies out in a low
  // fan, comes back in a high curve and drops into the waiting wok, piece by piece.
  fling(p, u) {
   const [x, y, z, pitch, yaw, roll] = track(u,
    [0, 0, 0, 0, 0, 0, 0], [.17, 1.1, -.5, 2, 3, -18, -2.8], [.28, 1.1, -.6, 2.5, 4, -21, -3.6], [.37, -1, -.4, -4, -7, 7, 2],
    [.43, -1.2, -.7, -4.2, -10, 16, 3], [.53, -1.2, -.6, -4, -9, 15, 3], [.67, .4, -.6, -.6, 2, -4, 0], [.86, .2, -.8, -.2, 1, -3, 0], [1, 0, 0, 0, 0, 0, 0])
   const land = i => .7 + lanes[i] * .021, give = dice.reduce((sum, _, i) => sum + bounce(u, land(i) + .016, .024), 0)
   chef(p)
   p.move('heart', x, y - .5 * give, z)
   p.turn('heart', pitch, yaw, roll)
   p.turn('belly', 0, .5 * yaw)
   p.turn('chest', .4 * pitch, yaw, .3 * roll)
   p.turn('head', ...track(u, [0, 0, 0, 0], [.17, 0, 32, 2], [.28, 0, 36, 3], [.37, 4, -8, -2], [.43, 6, -24, -3], [.53, 8, -22, -3], [.64, 13, -4, 0], [.72, 10, -9, 0], [.86, -5, -14, 2], [.93, 3, -4, 3], [1, 0, 0, 0]))
   p.turn('apron', track(u, [0, 2], [.2, 9], [.29, 8], [.43, 36], [.53, 30], [.67, 3], [1, 2])[0])
   const [step, high] = track(u, [0, 0, 0], [.26, 0, 0], [.31, -3.5, 2.8], [.36, -6.5, 0], [.55, -6.5, 0], [.6, -3, 1.6], [.65, 0, 0], [1, 0, 0])
   p.move('head', 0, 2.4 * hold(u, .04, .14, .28, .36) + 1.2 * hold(u, .5, .6, .7, .84))
   p.foot('leg_left', {yaw: .9 * yaw})
   p.foot('leg_right', {x: .25 * step, y: high, z: step, pitch: 1.6 * high, yaw: .5 * yaw})
   p.reach('arm_right', 'forearm_right', gripRight, track(u, [0, ...gripRight], [.07, -33, 28, -18], [.17, -20, 43, -36], [.28, -21, 45, -37], [.37, -37, 30, -10], [.43, -39, 27, -4],
    [.53, -38, 27, -4], [.67, -34, 25, -9], [.88, -33, 25, -9], [.94, -29, 23, -9], [1, ...gripRight]), {bend: -1, yaw: true})
   p.move('arm_right', -3.6 * hold(u, 0, .04, .95, 1))
   p.turn('arm_right', 0, 0, -11 * hold(u, 0, .03, .1, .2) - 13 * hold(u, .3, .38, .93, 1) - 9 * bounce(u, .945, .055))
   carry(p, track(u,
    [0, ...gripLeft, 0, 0, 0], [.08, 33, 21, -14, 2, -26, 0], [.18, 43, 24, 11, 8, -76, 0], [.28, 42, 25, 14, 10, -82, 0], [.325, 50, 30, -8, -14, -44, 0],
    [.365, 35, 39, -37, -66, 0, 0], [.42, 13, 42, -43, -84, 26, 0], [.53, 14, 40, -42, -78, 24, 0], [.63, 27, 28, -27, -6, 2, 0], [.86, 27, 26, -23, 0, 0, 0], [1, ...gripLeft, 0, 0, 0]))
   p.move('arm_left', 4 * hold(u, 0, .1, .84, 1))
   p.turn('arm_left', 0, 0, 13 * hold(u, .03, .14, .28, .35) + 5 * hold(u, .55, .65, .84, .97))
   p.move('forearm_left', 0, -.8 * hold(u, .33, .4, .54, .62))
   p.move('hand_left', 0, -.8 * give, -3.4 * hold(u, .33, .4, .54, .62))
   food.forEach(([a, b, c], i) => {
    const lane = lanes[i] - 3.5, from = .352, t = unit((u - from) / (land(i) - from))
    const [dx, dz] = [a - wokAt[0], c - wokAt[2]], home = smooth(t / .92), out = sin(PI * unit(t / .92) ** .8)
    fly(p, i, [
     34 + dx - 7 * home + (lane * 12 - 20) * out, 46 - dz * (1 - home) - 2 * home - 12 * out * (1 - home) + 46 * arc((t - .3) / .7), -50 + (18 + dz) * home - 76 * out
    ], smooth((u - from) / .02) * (1 - smooth((t - .94) / .06)))
    p.turn('dice_' + i, -720 * t)
   })
  },
  // The show-off: a dip in the knees, a snap of the wrist, and the food turns in a wreath high above the hat while the free
  // paw presents it. He catches it softly and closes his eyes, very pleased with himself.
  toss(p, u) {
   const [x, y, z, pitch, yaw, roll] = track(u,
    [0, 0, 0, 0, 0, 0, 0], [.13, .8, -2.2, -.8, -5, -7, -2], [.19, .9, -2.5, -.9, -6, -8, -2], [.255, 0, 1.6, 1, 6, -2, 1], [.38, -1.5, .2, 1.4, 6, 4, 4],
    [.56, -1.4, .1, 1.4, 6, 5, 4], [.64, .2, .3, 0, 1, -3, 0], [.71, .8, -2.6, -.6, -5, -6, -2], [.79, 0, .1, .4, 2, 0, 0], [.9, -.4, -.4, .4, 2, 3, 1], [1, 0, 0, 0, 0, 0, 0])
   const tiptoe = hold(u, .2, .255, .27, .36)
   chef(p)
   p.move('heart', x, y, z)
   p.turn('heart', pitch, yaw, roll)
   p.turn('chest', .5 * pitch, .6 * yaw, .4 * roll)
   p.turn('head', ...track(u, [0, 0, 0, 0], [.12, -6, -12, -3], [.19, -7, -14, -3], [.27, 8, -10, 0], [.36, 19, -8, 4], [.52, 19, -7, 4], [.62, 6, -13, 0], [.71, -8, -14, -2], [.79, 4, 2, 4], [.9, 5, 8, 8], [1, 0, 0, 0]))
   p.turn('apron', 2 + 7 * bounce(u, .19, .08) + 9 * bounce(u, .32, .07) + 9 * bounce(u, .73, .08))
   two.forEach(leg => p.foot(leg, {pitch: -9 * tiptoe}))
   p.reach('arm_right', 'forearm_right', gripRight, track(u, [0, ...gripRight], [.05, -26, 24, -11], [.1, -32, 27, -13], [.18, -35, 26, -10], [.28, -42, 42, -14], [.38, -43, 57, -12],
    [.55, -42, 58, -11], [.68, -37, 36, -13], [.8, -33, 28, -12], [.9, -31, 26, -11], [1, ...gripRight]), {bend: -1, yaw: true})
   p.move('arm_right', -3.6 * hold(u, 0, .05, .94, 1))
   p.turn('arm_right', 0, 0, -8 * hold(u, 0, .05, .92, 1) - 9 * bounce(u, .065, .055) - 8 * bounce(u, .95, .05))
   carry(p, track(u,
    [0, ...gripLeft, 0, 0, 0], [.12, 28, 19, -19, -6, 0, 0], [.19, 28, 18, -19, -9, 0, 0], [.235, 29, 31, -23, 16, 0, 0], [.27, 29, 36, -22, 20, 0, 0], [.36, 28, 27, -20, 0, 0, 0],
    [.56, 28, 27, -20, 0, 0, 0], [.63, 28, 32, -22, 2, 0, 0], [.72, 28, 19, -20, -4, 0, 0], [.8, 27, 25, -19, 2, 0, 0], [1, ...gripLeft, 0, 0, 0]))
   p.move('arm_left', 3.4 * hold(u, 0, .1, .86, 1))
   food.forEach(([a, , c], i) => {
    const t = unit((u - .245 - i % 3 * .004) / (.385 + lanes[i] * .009)), [dx, dz] = [a - wokAt[0], c - wokAt[2]]
    const turn = 2 * PI * smooth(t), wide = 1 + 1.1 * sin(PI * t)
    hop(p, i, [wide * (dx * cos(turn) - dz * sin(turn)) - dx, (56 + i % 3 * 10) * arc(t), wide * (dx * sin(turn) + dz * cos(turn)) - dz])
    p.turn('dice_' + i, -720 * t)
   })
   p.move('head', 0, 2 * hold(u, .02, .1, .2, .27) + 3 * hold(u, .26, .34, .54, .62) + 2 * hold(u, .59, .68, .73, .8) + 1.6 * hold(u, .74, .83, .93, 1), -1.6 * hold(u, .26, .34, .54, .62))
   p.shut(hold(u, .77, .81, .92, .96))
  },
  // The blow rocks him onto his heels. The wok dips a moment later and the food gets a jolt.
  hit(p, u) {
   const k = blow(u), late = blow(unit((u - .1) / .9)), [x, y, z] = gripLeft
   chef(p)
   p.move('heart', -1.4 * k, -1.3 * max(0, k), 3.4 * k)
   p.turn('heart', 7 * k, -7 * k, 3 * k)
   p.turn('chest', 4 * k, -7 * k, 2 * k)
   p.move('head', 0, 2.2 * max(0, k), .6 * k)
   p.turn('head', -8 * k, 18 * k, 4 * k)
   p.turn('apron', 2 + 16 * late)
   p.move('arm_right', -1.6 * k)
   p.turn('arm_right', -7 * k, 0, -17 * k)
   carry(p, [x - k, y - 1.2 * late, z + 2.6 * k, 5 * k, -4 * k, -6 * late])
   p.move('arm_left', 3.6 * max(0, k))
   p.move('hand_left', 0, 0, -1.6 * max(0, k))
   dice.forEach((name, i) => {
    p.move(name, 0, (3.4 + i % 3 * 1.3) * arc((u - .14 - lanes[i] * .012) / .5))
   })
   p.shut(hold(u, 0, .12, .6, .95))
   stand(p)
  },
  // He staggers and grabs after his wok, but it slides off the paw, rings on the floor and spills everything. Then the
  // knees go, the whole boss topples to the other side and the hat rolls off his head.
  death(p, u) {
   const shock = blow(unit(u / .14)), sink = smooth((u - .3) / .12), fall = unit((u - .38) / .2) ** 2.2
   const thud = bounce(u, .635, .055), limp = smooth((u - .54) / .2), grab = hold(u, .08, .19, .25, .38)
   const roll = -9 * grab + 77 * fall - 7 * thud
   chef(p)
   p.move('heart', 4 * grab - 7 * sin(max(0, roll) * PI / 180), -1.2 * grab - 1.6 * sink * (1 - fall), 2.4 * shock * (1 - fall))
   p.turn('heart', 6 * shock - 7 * grab - 5 * sink * (1 - fall), -8 * grab, roll)
   p.turn('chest', 4 * shock - 4 * grab, -8 * grab, -3 * grab + 5 * hold(u, .32, .44, .5, .6) - 3 * limp)
   p.turn('head', -9 * shock - 8 * grab - 5 * limp, -16 * grab + 6 * limp, -10 * hold(u, .42, .54, .57, .66) + 9 * limp)
   p.move('head', 0, 1.2 * grab + 2.6 * limp + 1.8 * hold(u, .42, .52, .56, .66), -1.2 * grab)
   p.turn('apron', 2 + 12 * grab + 5 * limp)
   for (const s of sides) {
    const leg = 'leg_' + side(s), slack = smooth((u - (s > 0 ? .42 : .45)) / .16)
    p.foot(leg)
    p.pose[leg].position = p.pose[leg].position.map(v => v * (1 - smooth(fall * 8)))
    p.ease(leg, slack, s > 0 ? 16 : -6, 0, s > 0 ? 2 : -8)
    p.ease('paw_' + side(s), slack, -12, 0, -10)
   }
   p.turn('arm_right', ...track(u, [0, 0, 0, 0], [.06, -8, 0, -10], [.2, 20, 0, -26], [.38, 30, 0, -34], [.56, 98, 0, -14], [.7, 130, 0, -8], [1, 130, 0, -8]))
   p.move('arm_right', -2 * smooth(u / .1) - 2 * smooth((u - .36) / .16))
   p.turn('forearm_right', -34 * hold(u, .1, .4, .5, .7), 26 * smooth((u - .1) / .3))
   const [x, y, z, pitch, tip] = track(u,
    [0, ...gripLeft, 0, 0], [.05, 26.5, 26, -20, 6, 6], [.13, 30, 26, -23, -6, -12], [.2, 32, 25, -26, -12, -26], [.29, 27, 25, -17, -6, -8], [.46, 25, 32, -26, 10, 0],
    [.58, 26, 44, -32, 0, 0], [.7, 27, 20, -15, 0, 0], [.75, 29.5, 21, -16, 0, 0], [.8, 27, 20, -15, 0, 0], [1, 27, 20, -15, 0, 0])
   carry(p, [...p.world('chest', [x, y, z]), pitch, 0, tip])
   p.move('arm_left', 5 * smooth(u / .1), limp)
   p.ease('hand_left', smooth((u - .44) / .14), -24)
   p.turn('hand_left', 10 * limp, 34 * limp)
   p.move('hand_left', -.8 * limp, 0, -1.6 * limp - 1.2 * grab)
   p.turn('ear_right', 0, 0, -13 * smooth((u - .64) / .12))
   p.land(1, /^(?!wok|dice|hat|puff|ribbon)/)

   const slip = unit((u - .17) / .15), ringing = 15 * exp(-9 * max(0, u - .32)) * (1 - smooth((u - .66) / .14)), spin = 46 * max(0, u - .32)
   leave(p, 'wok', 'hand_left', wokAt, u < .32
    ? [44 + 4 * slip, 20 * (1 - slip ** 2), -26 - 16 * slip * (2 - slip), -12 + 12 * slip, 0, -30 + 45 * slip]
    : [48, 0, -42, ringing * sin(spin), 0, ringing * cos(spin)], smooth((u - .16) / .05), wokHull)
   food.forEach(([a, b, c], i) => {
    const t = unit((u - .315 - lanes[i] * .005) / .13), again = arc((u - .445 - lanes[i] * .005) / .07), [far, near] = spilled[i]
    if (t > 0) leave(p, 'dice_' + i, 'wok', [a, b, c], [far, i % 2 ? 3 : 2.6, near, 0, 0, 0], t)
    if (t > 0) hop(p, i, [0, (15 + i % 3 * 5) * arc(t) + 2.5 * again, 0])
   })
   const off = unit((u - .575) / .14), rock = 18 * exp(-16 * max(0, u - .71)) * sin(40 * max(0, u - .71)) * (1 - smooth((u - .85) / .07))
   leave(p, 'hat', 'head', [0, 66, -2], [-56 - 16 * off ** .6, 46 * (1 - off ** 2.6), -4 - 6 * off, 24 * off ** 2, rock, 78 + 6 * off], smooth((u - .575) / .04), hatHull)
   for (const s of sides) {
    p.turn('ribbon_' + side(s), 0, 0, -78 * off)
    p.move('ribbon_' + side(s), 0, 0, 1.4 * unit(8 * off))
   }
   p.shut(smooth((u - .5) / .1))
  }
 }
}
