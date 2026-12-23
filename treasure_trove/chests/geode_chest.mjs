import {sides, hand} from '../kit.mjs'
import {metal, noise, pick, polish, ramps, reach, rim, rivet} from '../brushes.mjs'
import {ramp, back, bump, ease, wave, ring} from '../curves.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'treasure_trove', color: '#3f424f', spot: '#a34cef',
 story: 'A miner split a boulder and found the lock already inside. The crystals grow a little whenever the lid is up.',
 loot: 'a raw crystal cluster, a cut sapphire, a cut ruby, a gold nugget and a gold bracelet', top: 'a brilliant-cut amethyst in a spinning gold ring',
 key: {name: 'Geode Key', about: 'A rough amethyst gripped by four gold prongs.'}
}
export const tones = {
 slate: list('1e1f29 2c2e3a 3f424f 555966 70757f 8f949b'),
 gold: ramps.gold,
 agate: list('45226e 6f3fa0 a274cc cfa9e6 f0dcc8 fdf3e0'),
 amethyst: list('25103f 43206f 6a35a6 9358cf bb8bea ddc2fa f5eaff'),
 sapphire: list('10275c 184794 2b72cc 58a5ec 9cd3fa e4f5ff'),
 ruby: list('560e2b 931941 ca2f5b ec5c83 fa9ab1 ffe0e6'),
 cavern: list('150b24 21113a 321a55 4a2878 653a9c')
}
const {slate, gold, agate, amethyst, cavern} = tones

export const styles = {
 // Rough slate in broad chips: large mottles, light broken upper edges and a dark foot.
 rock(f, base = 2) {
  const {x, y, W, H, side} = f, chip = noise(x + (y >> 1), y, f, side + 21, 3), n = noise(x, y, f, side + 4)
  let tone = base + (chip > .66 ? 1 : chip < .3 ? -1 : 0)
  if (side < 4) tone += y === 0 ? n > .5 ? 2 : 1 : y === H - 1 && n > .4 ? -1 : .4
  else tone += side === 4 ? rim(f) === 0 && n > .4 ? 2 : 1 : -1
  return pick(slate, tone)
 },
 // Broad straps: light rails on both edges and a warm sunken middle.
 strap(f, base = 3) {
  const {x, y, W, H, side} = f, across = side > 3 || W < H ? x : y, wide = side > 3 || W < H ? W : H
  if (wide === 1) return pick(gold, base + (noise(x, y, f, side, 2) > .55 ? 1 : 0))
  if (wide !== 3) return polish(gold, base, f)
  return across === 1 ? pick(gold, base - 1 + (noise(x, y, f, side) > .7 ? 1 : 0)) : pick(gold, base + 1 + (noise(x, y, f, side) > .6 ? 1 : 0) - (across === 2 ? 1 : 0))
 },
 // The cut through the stone. Each half carries two of the four rings, and the growth lines wander.
 agate(f, half) {
  const {x, y, side} = f, n = noise(x, 0, f, side + 8, 3)
  if (side > 3) return pick(agate, 3 + (noise(x, y, f, side) > .6 ? 1 : 0))
  const rows = half === 'body' ? [5, 1.2] : [.6, 3.2]
  return pick(agate, rows[y] + (n > .7 ? 1 : n < .2 ? -1 : 0) * (y ? 1 : .7))
 },
 // The sawn edge seen from above: cream at the bark, purple toward the hollow.
 sawn(f, out) {
  const {x, y, W, H} = f
  const deep = out === 'front' ? H - 1 - y : out === 'back' ? y : out === 'left' ? x : W - 1 - x
  return pick(agate, [4.6, 1.6, .6][deep] + (noise(x, y, f, 3) > .7 ? .8 : 0))
 },
 // The hollow is lined with small dark crystals.
 druse(f) {
  const {x, y, side} = f, n = noise(x, y, f, side + 6)
  const lit = (x + y) % 2 === 0 ? .6 : 0, deep = side === 5 ? 1 : 0
  return pick(cavern, 1 + deep + lit + (n > .72 ? 1.4 : n < .3 ? -1 : 0))
 },
 // A crystal point: one lit plane, one shaded plane and a pale tip.
 shard(f, base = 3) {
  const {x, y, W, H, side} = f
  if (side > 3) return pick(amethyst, base + (x + y < (W + H) / 2 - 1.5 ? 2 : x + y > (W + H) / 2 - .5 ? 0 : 1))
  return pick(amethyst, base + (x < W / 2 ? 1 : -1) + (y === 0 && H > 1 ? .6 : 0) - (y >= H - 1 && H > 2 ? 1 : 0))
 },
 // The keystone: an amethyst cut into four planes around the keyhole. It is painted from its center.
 keystone(f) {
  if (f.side !== 1) return metal(amethyst, 2, f)
  const cx = f.x - f.W / 2 + .5, cy = f.y - f.H / 2 + .5
  const plane = Math.abs(cy) > Math.abs(cx) ? cy < 0 ? 0 : 3 : Math.abs(cx) === Math.abs(cy) ? cy < 0 ? cx < 0 ? 0 : 1 : 2 : cx < 0 ? 1 : 2
  if (Math.abs(cx) < 1 && cy > -1 && cy < 2) return ramps.iron[0]
  return Math.max(Math.abs(cx), Math.abs(cy)) > 2 ? pick(amethyst, [5, 4, 2, 1][plane]) : pick(f.tones('violet'), [4, 3, 1, 1][plane])
 },
 // Facets of the great gem. Eight planes alternate around the crown, and every flank is one clean plane.
 brilliant(f, base = 3) {
  const {x, y, W, H, side} = f, cx = x + .5 - W / 2, cy = y + .5 - H / 2
  if (side < 4) return pick(amethyst, base)
  return pick(amethyst, base - (side === 5 ? 1.6 : .4) + (Math.floor((Math.atan2(cy, cx) / Math.PI + 1) * 4) % 2 ? 1.2 : 0))
 },
 // The flat table catches the light in one slanted flash. It is painted from its center, so both plates match.
 table(f) {
  if (f.side !== 4) return styles.brilliant(f, 4)
  const across = f.x + f.y - (f.W + f.H) / 2 + 1
  if (Math.max(Math.abs(f.x + .5 - f.W / 2), Math.abs(f.y + .5 - f.H / 2)) > 2) return pick(amethyst, across < 0 ? 6 : 4)
  return across === 0 || across === -1 ? pick(f.tones('violet'), 5) : pick(f.tones('violet'), across < 0 ? 3 : 2)
 },
 // Small cut stones: a bright table inside darker crown planes, lit from the upper left.
 cut(f, name, base = 2) {
  const {x, y, W, H, side} = f, cx = x + .5 - W / 2, cy = y + .5 - H / 2, stone = f.tones(name)
  if (side === 4) return pick(stone, base + (Math.abs(cy) > Math.abs(cx) ? cy < 0 ? 1.6 : 0 : cx < 0 ? 1 : -1))
  if (side === 5) return pick(stone, base - 2)
  return pick(stone, base + (x < W / 3 ? .6 : x < W / 1.5 ? 1.6 : -1))
 },
 facet: (f, name) => pick(f.tones(name), f.side === 4 ? f.x + f.y < 2 ? 5 : f.x + f.y > 2 ? 3 : 4 : f.x === 0 ? 4 : 3),
 nugget(f) {
  const n = noise(f.x, f.y, f, f.side + 2, 2)
  return pick(gold, 3.6 + (f.side === 4 ? 1 : f.side === 5 ? -1 : 0) + (n > .65 ? 1.4 : n < .25 ? -1 : 0) + (f.y === 0 && f.side < 4 ? 1 : 0))
 }
}

export function model({bone, box, disc, ring, crystal, spot, spin, lid, lock, loot, topper}) {
 // A course of the boulder: four walls with stepped corners around a hollow of 14 x 8.
 function course(paint, y, w, h, d, {wall = 2, inside = 'druse', top} = {}) {
  const at = y + h / 2, skin = (inner, out) => ({skin: {[inner]: inside, ...(top ? {top: top + ':' + out} : {})}})
  for (const s of sides) {
   box(paint, 0, at, s * (d - wall) / 2, w - 4, h, wall, skin(s < 0 ? 'back' : 'front', s < 0 ? 'front' : 'back'))
   box(paint, s * (w - wall) / 2, at, 0, wall, h, d - 6, skin(s < 0 ? 'right' : 'left', hand(s)))
   for (const z of sides) box(paint, s * (w - 3) / 2, at, z * (d / 2 - 2), 1, h, 2, skin(s < 0 ? 'right' : 'left', hand(s)))
  }
 }
 // A cluster breaks through the bark. Each row reads x, z, width, height, pitch, roll.
 const cluster = (x, y, z, rows) => { for (const [dx, dz, w, h, pitch, roll, tone = 3] of rows) crystal('shard:' + tone, x + dx, y, z + dz, w, h, {pitch, roll}) }

 // Lower half: stubby feet, a tapered belly, a gold rim and the sawn agate edge.
 for (const s of sides) for (const z of [-3.5, 3.5]) box('rock:1', s * 5.5, 1, z, 4, 2, 4)
 box('rock:1', 0, 2.5, 0, 14, 1, 10, {skin: {top: 'druse'}})
 course('rock', 3, 18, 4, 12)
 course('strap:3', 7, 20, 1, 14, {wall: 3})
 course('agate:body', 8, 18, 2, 12, {top: 'sawn'})
 for (const s of sides) {
  box('strap', s * 6, 6, -6.5, 3, 8, 2)
  box('strap', s * 6, 4.5, 6.5, 3, 5, 1)
  box('gold', s * 5.7, 9.3, 6.7, 3, 2, 2)
 }
 // The hoard, with points growing out of the wall around it.
 box('coins:gold:violet', 0, 5, 0, 14, 4, 8)
 box('coins', .5, 7.5, 0, 10, 1, 6)
 for (const [x, z, w, h, pitch, roll] of [[-6.4, 2.6, 2, 2, 0, -16], [6.4, 2.6, 2, 1, 0, 16]]) crystal('shard', x, 7, z, w, h, {pitch, roll})

 // A gold plate frames the keystone.
 disc('gold:4', 0, 5.7, -7.3, 8, {axis: 'z', deep: 2, cut: 2})
 lock(0, 5.7, -8.8)
 disc('keystone', 0, 5.7, -8.7, 6, {axis: 'z', deep: 1, cut: 1})

 bone('cluster_left', -8, 4, -3)
 cluster(-8, 3.5, -3, [[0, 0, 3, 3, 14, 42], [.6, -1.6, 2, 2, -30, 22, 4]])
 spot('fx_left', -11.5, 8, -4)
 bone('cluster_right', 8, 5, 3)
 cluster(8, 4, 3, [[0, 0, 2, 3, 16, -48], [0, -2, 2, 1, -10, -62, 2]])
 spot('fx_right', 11.5, 7, 3)

 // Upper half: the same boulder closes in two steps.
 lid(10, 7)
 course('agate:lid', 10, 18, 2, 12)
 course('rock', 12, 18, 3, 12)
 box('rock', 0, 16, 0, 10, 2, 10, {skin: {bottom: 'druse'}})
 for (const s of sides) box('rock', s * 5.75, 15.7, 0, 3, 2, 8, {skin: {bottom: 'druse'}})
 box('rock:3', -.5, 17.5, .5, 7, 1, 6)
 for (const s of sides) {
  box('strap', s * 6, 13, -6.5, 3, 6, 1)
  box('strap', s * 6, 16.5, 0, 3, 2, 12)
  box('strap', s * 6, 13.5, 6.5, 3, 5, 1)
 }
 // The points hang from the ceiling in two heights and reach full length once the lid is up.
 const drop = (x, z, w, h, yaw = 0) => {
  const turn = {yaw, about: [x, 15, z]}
  for (let i = 0; i < w; i++) box('shard:' + (i === w - 1 ? 5 : 2 + i), x, 15 - (i ? h + i - .5 : h / 2), z, w - i, i ? 1 : h, w - i, turn)
 }
 bone('druse_tall', 0, 15, 0, 'lid')
 for (const [x, z, yaw] of [[-4.4, -1.4, 38], [.2, 1.6, 45], [4.6, -1.2, 52]]) drop(x, z, 3, 2, yaw)
 bone('druse_short', 0, 15, 0, 'lid')
 for (const [x, z, w, yaw] of [[-3.6, 2.4, 2, 30], [2, -2.4, 2, 45]]) drop(x, z, w, 1, yaw)

 bone('cluster_crest', 6, 16, -2, 'lid')
 cluster(7.4, 15, -3.4, [[0, 0, 3, 3, 12, -24], [1.2, 2.4, 2, 2, -14, -42, 2]])
 spot('fx_crest', 9.5, 20.5, -4.5)

 // The heap is packed without contact: the ruby sits in the bracelet and the nugget rests above the gap.
 loot('ruby', -3.6, 10.2, .6, [-9, 15.6, -3], {delay: 0, time: .6, turns: 1, toss: 1.4, grow: 1.12, amp: .6, phase: .6, swing: 16, tilt: [-14, 0, 0]})
 box('facet:ruby', -3.6, 11.6, .6, 3, 1, 3)
 disc('cut:ruby', -3.6, 10.6, .6, 5, {cut: 1})
 box('cut:ruby:1', -3.6, 9.6, .6, 3, 1, 3)
 box('cut:ruby:1', -3.6, 8.6, .6, 1, 1, 1)
 loot('sapphire', 4.5, 9.5, -1.5, [8.6, 15.6, -2], {delay: .08, time: .6, turns: 1, toss: 1.4, grow: 1.12, amp: .6, phase: .3, swing: 16, tilt: [-66, 0, 0]})
 disc('cut:sapphire', 4.5, 9.5, -1.5, 5, {cut: 1})
 box('facet:sapphire', 4.5, 10.5, -1.5, 3, 1, 3)
 box('cut:sapphire', 4.5, 8.6, -1.5, 3, 1, 3)
 loot('nugget', .2, 11, -2.7, [5, 22.6, -.5], {delay: .34, time: .7, turns: 1, toss: 1.2, grow: 1.15, amp: .5, phase: .8, swing: 16, tilt: [10, 30, 8]})
 box('nugget', .1, 10.8, -2.7, 3, 2, 2, {yaw: 24, roll: -10})
 box('nugget', .8, 11.7, -2.4, 2, 1, 2, {yaw: -22, roll: 20})
 box('nugget', -1, 10.8, -2.5, 2, 1, 1, {roll: 32, yaw: 12})
 loot('bracelet', -3.6, 8.8, .6, [-4, 22.8, 1.4], {delay: .6, time: .74, turns: 1, toss: 1, grow: 1.05, amp: .5, phase: .45, swing: 14, tilt: [-58, 0, 0]})
 ring('gold:3', -3.6, 8.8, .6, 2.8, {deep: 2, thick: 1})
 box('facet:amethyst', -3.6, 8.8, -3.1, 2, 1, 1)
 loot('cluster', 3.4, 9, 2.4, [.2, 14.2, -3.2], {delay: .24, time: .7, turns: 1, toss: 1.2, grow: 1.15, amp: .4, swing: 12, tilt: [8, 14, 0]})
 box('rock:3', 3.4, 8.5, 2.4, 4, 1, 3)
 crystal('shard', 3.4, 9, 2.5, 2, 2)
 crystal('shard:4', 2, 8.8, 2, 1, 2, {roll: 24})
 crystal('shard:2', 4.8, 8.8, 2.2, 1, 2, {roll: -28})

 // The great amethyst: table, crown, girdle and a pavilion that narrows by even steps to a point.
 topper(0, 23.5, 0, {to: [0, 30.5, -1], hover: .7, sway: 12, grow: 1.08})
 bone('gem', 0, 23.5, 0, 'topper')
 // Two crossed bars and two diagonal ones close a true octagon. The diagonals are a tone darker, so the same
 // eight planes run from the table to the point.
 const octagon = (tone, y, size, w) => {
  for (const [yaw, drop] of [[0, 0], [45, .25]]) for (const [a, b] of [[size, w], [w, size]]) box('brilliant:' + (tone - yaw / 45), 0, y - drop, 0, a, 1, b, {yaw})
 }
 disc('table', 0, 27, 0, 6, {cut: 1})
 octagon(4, 26, 8, 3)
 octagon(5, 25, 10, 4)
 octagon(3, 24, 8, 3)
 disc('brilliant:3', 0, 23, 0, 6, {cut: 1})
 disc('brilliant:4', 0, 22, 0, 4, {cut: 1})
 box('brilliant:5', 0, 21, 0, 2, 1, 2)
 spin('y', .5)
 // The ring floats clear of the girdle, so it can turn against the stone. Four studs show the motion.
 bone('setting', 0, 25, 0, 'topper')
 ring('gold:3', 0, 25, 0, 6.4, {w: 5, deep: 1, thick: 1})
 for (const s of sides) {
  box('gold:4', s * 6.8, 25, 0, 1, 2, 2)
  box('gold:4', 0, 25, s * 6.8, 2, 2, 1)
 }
 spin('y', -1)
 spot('fx_gem', 0, 28, -3)
}

export function key({box, crystal}) {
 // The rough bow hangs below a gold collar, and four prongs hold it.
 crystal('shard', 0, -2, 0, 3, 4, {roll: 180})
 crystal('shard:4', 1.2, -2, 0, 2, 2, {roll: 214})
 crystal('shard:2', -1.2, -2, 0, 2, 2, {roll: 146})
 box('gold:3', 0, -1.5, 0, 5, 1, 4)
 for (const s of sides) box('gold:4', 0, -3, s * 2, 2, 3, 1)
 box('gold:4', 0, -.5, 0, 3, 1, 3)
 box('gold:3', 0, 3.5, 0, 2, 7, 1)
 box('gold:4', 0, 1, 0, 3, 1, 2)
 box('gold:4', 2, 6, 0, 2, 2, 1)
 box('gold:4', 2, 3.5, 0, 2, 1, 1)
}
export const icon = {
 keys: {v: amethyst[3], V: amethyst[5], p: amethyst[2], P: amethyst[1], w: amethyst[6], g: gold[4], G: gold[5], d: gold[3], D: gold[2]},
 rows: `
................
.wV..Vv.........
.VvvVvvp........
..vvVvpP........
.VVVvvpGg.......
.vvvvpGgd.......
..vppGgd........
..pPGgdGg.......
....gd.gGd......
........dGd.....
.........dGgG...
..........dGdg..
.........gGdGd..
..........g.dGg.
.............dd.
................`
}

const {click, slam} = beats
const clusters = ['cluster_left', 'cluster_right', 'cluster_crest'], points = ['druse_tall', 'druse_short'], bud = .7
const sleep = p => { for (const name of points) p.grow(name, 1, bud, 1) }
export const motion = {
 lid: {stop: .52, over: 3, rebound: 2.6},
 fx: {idle: [[.45, 'spark', 'fx_crest'], [1.35, 'spark', 'fx_left'], [2.1, 'spark', 'fx_right'], [2.75, 'spark', 'fx_gem']]},
 // One glint after another travels around the stone.
 idle(p, t) {
  sleep(p)
  for (const [name, at] of [['cluster_crest', .35], ['cluster_left', 1.25], ['cluster_right', 2]]) p.grow(name, 1 + .1 * bump(t, at, at + .5))
 },
 unlock(p, t) {
  sleep(p)
  clusters.forEach((name, i) => p.grow(name, 1 + .14 * bump(t, click + i * .06, click + .3 + i * .06)))
 },
 // The hollow wakes up: the points shoot out behind the rising loot.
 open(p, t) {
  points.forEach((name, i) => p.grow(name, 1, bud + (1 - bud) * back(ramp(t, .4 + i * .12, .85 + i * .12), 2.4), 1))
 },
 opened(p, t, u) {
  points.forEach((name, i) => p.grow(name, 1, 1 + .06 * (1 - Math.cos(2 * Math.PI * u)) / 2 * (i ? 1 : -1), 1))
 },
 close(p, t) {
  for (const name of points) p.grow(name, 1, 1 - (1 - bud) * ease(ramp(t, .05, .45)), 1)
  clusters.forEach((name, i) => p.grow(name, 1 + .1 * bump(t, slam + i * .05, slam + .3 + i * .05)))
 },
 hit(p, t) {
  sleep(p)
  clusters.forEach((name, i) => p.turn(name, 0, 0, 5 * ring(t, .02 + i * .02, 4, 9) * (1 - ramp(t, .36, .5))))
 }
}
