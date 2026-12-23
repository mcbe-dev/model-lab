import {sides} from '../kit.mjs'
import {metal, polish, noise, pick, rim, reach, rivet, shine, stamp} from '../brushes.mjs'
import {ramp, back, bump, ease, wave, ring} from '../curves.mjs'
import {compose} from '../rig.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'moonglaze_court', color: '#f3e7da', spot: '#2a3a9c',
 story: 'A court painter kept one full moon in this box. The lotus above it opens only for the hand that holds its petal.',
 loot: 'a jade bangle, a blue-and-white vase, a folding fan, a moon pearl on a gilt saucer and a cash coin', top: 'a two-tier lotus on a green pad, with a glowing seed pod',
 key: {name: 'Lotus Key', about: 'Five gilded petals around a drop of moonlight.'}
}
export const tones = {
 marble: list('6c5f74 8d7f8c a99a9f c2b3b3 d6c8c2 e6d8cc f3e7da fffaf0'),
 cobalt: list('101a54 18246c 222e84 2a3a9c 3649b6 4a62d8'),
 gold: list('5c3a1a 8a5a22 b88232 dcaa48 f2d070 fff0b0'),
 leaf: list('1c3a2e 2a5436 3f7040 5c8e4a 80ac58 a4c870'),
 jade: list('1e5a4a 2c7a5e 46a078 6cc096 9cdcb4 d2f4dc'),
 blush: list('a8486c c8648a e288a6 f2aebe fad0d2 fff0ec'),
 night: list('0a1038 121a4c 1c2660 28347c'),
 pearl: list('8c8aa8 b0b0c8 ccd0e0 e2e6f0 f2f4fa ffffff'),
 koi: list('a8381c d8582a f08a44 fcc48c')
}
const {marble, cobalt, gold, leaf, blush, night, koi, pearl} = tones

// Blue brushwork on white glaze: d and c are loaded strokes, l and p are thinned ones.
const ink = {d: cobalt[1], c: cobalt[3], l: cobalt[5], p: '94b4fe'}
const clouds = `
.ccc........ccc.
c..lc......cl..c
c.c.c......c.c.c
c.cc........cc.c
.c..ll....ll..c.
..ccc.l..l.ccc..
.pp..pp..pp..pp.`
// The rear wall has no lock, so a small lotus fills the middle.
const bud = `
..dd..
.dccd.
dcllcd
.dccd.`

const glazed = f => f.side === 4 && f.H < 3 ? marble[noise(f.x, f.y, f) > .45 ? 7 : 6] : metal(marble, 5, f)
export const styles = {
 glaze: f => glazed(f),
 cobalt: (f, base = 3) => polish(cobalt, base, f),
 gold: (f, base = 2) => polish(gold, base, f),
 clouds: f => f.side === 3 && f.W > 12 && stamp(f, bud, ink, [5, 2]) || (f.side === 1 || f.side === 3) && stamp(f, clouds, ink, [0, 1]) || glazed(f),
 // Cloisonne: a white lotus on cobalt in a gilt frame.
 scene(f) {
  if (f.side !== 0 && f.side !== 2 || rim(f) === 0) return rivet(f, gold[5], gold[1], 0) ?? polish(gold, 2, f)
  return stamp(f, `
..ww..
w.ww.w
wwoovv
.wwvv.`, {w: marble[7], v: marble[4], o: gold[4]}, [2, 2]) ?? (f.y === 1 ? cobalt[1] : metal(cobalt, 3, {...f, y: 3}))
 },
 // The storey between the two roofs: gilt lattice windows on cobalt.
 lattice(f) {
  if (f.side > 3) return polish(cobalt, 2, f)
  const u = Math.floor(Math.abs(f.x + .5 - f.W / 2)) % 3
  return u === 1 ? gold[f.y ? 3 : 4] : cobalt[f.y ? 1 : 2]
 },
 // The roof plate: a gilt edge around blue enamel.
 dais(f) {
  if (f.side !== 4) return polish(gold, 2, f)
  return rim(f) === 0 ? polish(gold, 2, f) : polish(cobalt, 3, f)
 },
 // Cobalt eave with a white key fret.
 fret(f) {
  if (f.side > 3) return polish(cobalt, 3, f)
  if (f.y === 0) return marble[noise(f.x, 0, f) > .4 ? 7 : 6]
  const u = Math.floor(Math.abs(f.x + .5 - f.W / 2)) % 4
  return u === 1 ? marble[6] : cobalt[noise(f.x, f.y, f) > .6 ? 3 : 2]
 },
 drawer(f) {
  if (f.side === 4) return f.y < 2 || f.y > f.H - 2 || rim(f) === 0 ? polish(cobalt, 3, f) : pick(pearl, 2 + (f.x % 2 + f.y % 2) + (f.x % 4 < 2 ? 1 : 0))
  if (f.side !== 1) return polish(cobalt, 2, f)
  if (f.x === 0 || f.x === f.W - 1) return gold[f.y ? 3 : 4]
  return f.y === 0 ? cobalt[5] : cobalt[f.y === 2 ? 1 : noise(f.x, f.y, f) > .6 ? 4 : 3]
 },
 // The moon inside the gate, with a keyhole in the middle.
 moon(f) {
  if (f.side !== 1) return cobalt[noise(f.x, f.y, f) > .5 ? 2 : 1]
  const cx = f.x - f.W / 2 + .5, cy = f.y - f.H / 2 + .5
  if (Math.abs(cx) < 1 && cy > -2 && cy < 1) return night[0]
  return shine(f.tones('aqua'), 6, f, .85)
 },
 lining: f => pick(night, (f.side < 4 ? 2.6 - 2.4 * f.y / f.H : 1.3) + (noise(f.x, f.y, f, f.side) > .7 ? .8 : 0)),
 silk: f => pick(night, 2.2 + (noise(f.x, f.y, f, f.side) > .66 ? 1 : 0)),
 // A koi leaps over the moon as it rises from the water.
 moonpool(f) {
  if (f.side !== 5) return glazed(f)
  if (rim(f) === 0) return gold[(f.x + f.y) % 5 === 0 ? 5 : 4]
  const fish = stamp(f, `
....oowwoo..
..owwoooowo.
.owoo...oooe
.oo......oo.
wwo.........
w.w.........`, {o: koi[2], w: marble[7], e: koi[0]}, [1, 1])
  if (fish) return fish
  if (f.y > f.H - 4) return f.y === f.H - 3 && f.x % 4 < 2 ? ink.p : cobalt[(f.x + f.y * 2) % 5 < 2 ? 5 : 3]
  const r = reach(f, 7, 6)
  if (r < 2.8) return pearl[r > 2 ? 3 : 5]
  return noise(f.x, f.y, f, 5, 1) > .93 ? pearl[2] : night[r < 3.9 ? 3 : 1]
 },
 lip: f => marble[noise(f.x, f.y, f) > .5 ? 6 : 5],
 pad(f) {
  if (f.side === 5) return leaf[(f.x + f.y) % 4 === 0 || (f.x - f.y + 20) % 4 === 0 ? 2 : 1]
  if (f.side !== 4) return leaf[f.y || noise(f.x, 0, f) > .5 ? 2 : 3]
  const x = f.x + .5 - f.W / 2, y = f.y + .5 - f.H / 2, vein = Math.min(Math.abs(x), Math.abs(y), Math.abs(Math.abs(x) - Math.abs(y))) < .8
  return leaf[reach(f) > 4 ? 5 : vein ? 4 : noise(f.x, f.y, f) > .6 ? 3 : 2]
 },
 // White petals blush toward the tip.
 petal(f) {
  if (f.side > 3) return f.side === 4 ? blush[4] : marble[4]
  const edge = f.side === 0 || f.side === 2 ? 1 : 0
  if (f.y === 0) return blush[edge || f.x === 1 ? 3 : 5]
  return marble[(f.x === 1 ? 7 : 6) - edge - (f.y === f.H - 1 ? 1 : 0)]
 },
 tip: f => blush[f.side === 4 ? 3 : f.side === 5 ? 1 : 2],
 pod(f) {
  if (f.side !== 4) return gold[f.y === 0 ? 4 : 2]
  return rim(f) ? f.tones('aqua')[5] : (f.x + f.y) % 2 ? gold[4] : f.tones('aqua')[3]
 },
 jade: (f, base = 3) => polish(tones.jade, base, f),
 porcelain(f, art = 0) {
  if (art && f.side < 4) return stamp(f, `
....
.cl.
cddc
.cc.`, ink, [0, 0]) ?? marble[f.x === 0 ? 5 : f.x > 2 ? 6 : 7]
  return f.side < 4 && f.y === 0 ? marble[7] : glazed(f)
 },
 // A paper fan: gilt ribs, white paper and a cobalt hem.
 fan(f) {
  if (f.side < 4) return f.side === 1 ? cobalt[4] : marble[5]
  const y = f.side === 4 ? f.H - 1 - f.y : f.y
  if (y === f.H - 1) return cobalt[3]
  if (y === f.H - 2) return ink.p
  return y < 2 ? gold[3 + (f.x % 2)] : marble[f.x ? 7 : 5]
 },
 // Nacre: a white glint above and a blush where the light leaves the pearl.
 bead(f) {
  if (f.side > 3) return pearl[f.side === 5 ? 1 : rim(f) ? 5 : 4]
  if (f.y === 1 && f.x === 1) return pearl[5]
  return f.y === f.H - 2 && f.x > 1 ? blush[4] : pearl[Math.max(1, 4 - f.y)]
 },
 // A cash coin with a square hole.
 cash(f) {
  if (f.side < 4) return polish(gold, 2, f)
  const cx = Math.abs(f.x + .5 - f.W / 2), cy = Math.abs(f.y + .5 - f.H / 2), r = Math.max(cx, cy)
  if (r < 1) return night[0]
  return r < 2 ? gold[cx < cy ? 2 : 1] : gold[noise(f.x, f.y, f) > .6 ? 5 : 4]
 },
 // Key petals: white enamel that blushes toward the gilt tip, with gilt edges.
 enamel(f) {
  if (f.side !== 1 && f.side !== 3) return gold[f.side === 5 || f.y > f.H - 2 ? 2 : 4]
  if (f.y === f.H - 1) return blush[f.x === 1 ? 2 : 3]
  return f.x === 1 ? marble[7] : marble[f.y ? 6 : 5]
 }
}

// The lotus: two tiers of petals hinged at the heart. `lean` is the tilt from upright while the chest is shut.
const tiers = [
 {name: 'outer', count: 8, radius: 1.5, tall: 4, lean: 30, spread: 36, turn: 0},
 {name: 'inner', count: 5, radius: .9, tall: 5, lean: 7, spread: 30, turn: 36}
]
const petals = tiers.flatMap(tier => Array.from({length: tier.count}, (_, i) => ({...tier, name: tier.name + '_' + (i + 1), i, yaw: tier.turn + i * 360 / tier.count})))

export function model({bone, box, band, tub, ring, disc, spot, lid, lock, loot, topper}) {
 // Curved gold feet: a knee under the sill and a toe that turns outward.
 for (const s of sides) for (const z of sides) {
  box('gold', s * 7, 1.5, z * 5, 4, 1, 4)
  box('gold:3', s * 8, .5, z * 6, 3, 1, 3)
 }
 tub('clouds', 2, 16, 8, 12, {inside: 'lining', top: 'gold'})
 band('gold', 2, 18, 1, 14, 1)
 band('gold', 9, 18, 1, 14, 1)
 for (const s of sides) {
  for (const z of sides) box('gold:3', s * 7.5, 4.35, z * 5.5, 2, 2, 2, {puff: .3})
  box('scene', s * 8, 6, 0, 1, 7, 10)
 }
 box('cobalt', 0, 7, -6, 5, 5, 2)
 // Silk and a low heap of coins.
 box('silk', 0, 4.5, 0, 12, 3, 8)
 box('coins:gold:jade', -3, 6.5, 0, 6, 1, 7)
 box('coins', -3, 7.5, .5, 5, 1, 5)

 // Moon gate: the whole gilt ring turns with the key.
 lock(0, 8, -8)
 disc('moon', 0, 8, -7.9, 6, {axis: 'z', deep: 1, cut: 1})
 for (const n of [0, 1]) ring(n ? 'gold' : 'gold:3', 0, 8, -9 + n * .3, 3.4, {axis: 'z', w: 3, thick: 1, deep: 2, n: 4, twist: n * 45})

 bone('drawer', 0, 3, -7)
 box('drawer', 0, 3, -5.5, 12, 3, 4)
 for (const s of sides) box('gold:3', s * 3.5, 3, -8, 2, 1, 1)

 lid(10, 7)
 band('fret', 10, 18, 2, 14, 2, {inside: 'lining', bottom: 'lip'})
 band('glaze', 12, 16, 2, 12, 1, {inside: 'lining'})
 box('glaze', 0, 14.5, 0, 14, 1, 10, {skin: {bottom: 'moonpool'}})
 // A second, smaller roof on a lattice storey makes the lid a pagoda.
 box('lattice', 0, 16, 0, 10, 2, 6)
 box('cobalt:4', 0, 17.5, 0, 12, 1, 8, {skin: {top: 'glaze'}})
 box('dais', 0, 18.5, 0, 8, 1, 4)
 for (const s of sides) for (const z of sides) {
  box('cobalt:4', s * 8, 12.5, z < 0 ? -6 : 5.5, 3, 1, 3)
  box('gold:3', s * 9, 13.5, z < 0 ? -7 : 6, 2, 1, 2)
  box('gold:3', s * 6, 18.2, z * 4, 2, 1, 2)
 }

 // Each piece flies to the side it rests on. The fan lies on top and leaves first, the vase in the back corner last.
 loot('fan', 0, 13, .8, [0, 23.6, 0], {delay: 0, time: .7, turns: 0, toss: 1, grow: 1.12, amp: .4, phase: .85, swing: 8, tilt: [-78, 0, 0]})
 for (const i of [-2, -1, 0, 1, 2]) box('fan', 0, 13 + i * .24, .8, 2, 1, 6, {yaw: i * 27, about: [0, 13, -2.2]})
 loot('pearl', 2.7, 8.4, -2.2, [4, 14.4, -3.6], {delay: .22, time: .65, turns: 0, toss: 1.4, grow: 1.1, amp: .5, phase: .15})
 for (const [w, h, d] of [[4, 3, 3], [3, 4, 3], [3, 3, 4]]) box('bead', 2.7, 8.4, -2.2, w, h, d)
 box('gold:3', 2.7, 6.1, -2.2, 4, 1, 4)
 box('gold:2', 2.7, 5.3, -2.2, 2, 1, 2)
 loot('cash', -2.8, 10.4, -.4, [-8.4, 19.6, -.6], {delay: .12, time: .7, turns: 1, toss: 1.2, grow: 1.1, amp: .5, phase: .7, swing: 16, tilt: [-82, 14, 0]})
 disc('cash', -2.8, 10.4, -.4, 6, {deep: 1, cut: 1})
 loot('bangle', -2.8, 8.6, -.4, [-4.4, 14.4, -3.2], {delay: .36, time: .75, turns: 1, toss: 1.2, grow: 1.08, amp: .5, phase: .4, swing: 14, tilt: [-74, 12, 0]})
 ring('jade:2', -2.8, 8.6, -.4, 2.4, {w: 2, thick: 1, deep: 1})
 for (const s of sides) box('gold:3', -2.8 + s * 2.4, 8.6, -.4, 2, 2, 1)
 loot('vase', 3.4, 8.6, 1.9, [9, 18.6, 0], {delay: .48, time: .75, turns: 1, toss: .6, grow: 1.1, amp: .5, phase: .3, swing: 12})
 box('porcelain', 3.4, 5.9, 1.9, 3, 1, 3)
 box('porcelain:1', 3.4, 8.4, 1.9, 4, 4, 4)
 box('gold:3', 3.4, 10.8, 1.9, 2, 1, 2)
 box('porcelain', 3.4, 11.5, 1.9, 3, 1, 3)

 // The flower is a tall bud while shut and spreads wide only above the treasure.
 topper(0, 24, 0, {to: [0, 33.2, -1], hover: .6, sway: 16, grow: 1.1})
 disc('pad', 0, 20.9, 0, 8, {cut: 2})
 bone('pod', 0, 21.9, 0, 'topper')
 box('pod', 0, 22.7, 0, 3, 3, 3)
 spot('fx_pod', 0, 24.9, 0)
 for (const {name, radius, tall, lean, yaw} of petals) {
  const a = yaw * Math.PI / 180, x = -radius * Math.sin(a), z = -radius * Math.cos(a), turn = {pitch: -lean, yaw, about: [x, 21.5, z]}
  bone(name, x, 21.5, z, 'topper')
  box('petal', x, 21.5 + tall / 2, z, 3, tall, 1, turn)
  box('tip', x, 21.9 + tall, z, 1, 1, 1, turn)
 }
}

// The bow is an open lotus seen from the side, hung from a cobalt collar.
export function key({box}) {
 const root = [0, -1.4, 0]
 for (const s of sides) for (const [turn, h, z] of [[98, 3, .3], [50, 4, 0]]) {
  box('enamel', 0, -2 - h / 2, z, 3, h, 1, {roll: s * turn, about: root})
  box('gold:3', 0, -2.5 - h, z, 1, 1, 1, {roll: s * turn, about: root})
 }
 box('enamel', 0, -3.9, 0, 3, 5, 2)
 box('gold:3', 0, -6.9, 0, 1, 1, 1)
 box('glow:aqua:3', 0, -2.9, 0, 2, 2, 3)
 box('gold:3', 0, -.5, 0, 4, 1, 3)
 box('cobalt:4', 0, .7, 0, 3, 2, 2)
 box('gold:3', 0, 4, 0, 2, 5, 1)
 box('gold:3', 2, 5.8, 0, 2, 1, 1)
 box('gold:3', 2, 3.7, 0, 2, 1, 1)
}
export const icon = {
 keys: {g: gold[3], G: gold[5], d: gold[1], w: marble[7], p: blush[3], a: '60e9e3', A: 'e5fffa', c: cobalt[4], k: cobalt[2]},
 rows: `
................
.....GG.........
....GwwG........
..GGGwwgGG......
.GwwGwpgwwg.....
.GwwpAagwwg.....
..GGwaagpgd.....
.Gwwggggcd......
.GwwwpgcckG.....
..ggggdckGgg....
.......dGgdgg...
.........ggdg...
..........dgg.G.
...........dggg.
............dgd.
................`
}

const {click, drop} = beats
// k opens the flower from its half-shut pose, u is the breathing phase of the clip that owns it.
function bloom(p, k, u = 0) {
 for (const {name, i, count, yaw, spread} of petals) {
  const breath = 9 * Math.max(0, wave(u, 1, .25 - i / count)) ** 3
  const [x, y, z] = compose(compose([0, -yaw, 0], [spread * (typeof k === 'function' ? k(i / count) : k) + breath, 0, 0]), [0, yaw, 0])
  p.turn(name, -x, y, -z)
 }
}
export const motion = {
 lid: {stop: .6, over: 2, rebound: 2},
 fx: {idle: [[1.2, 'static', 'fx_pod']]},
 idle(p, t, u) { bloom(p, 0, u) },
 // The flower tightens before the click.
 unlock(p, t) { bloom(p, -.35 * ease(ramp(t, .6, click)) * (1 - ease(ramp(t, click, 1.4)))) },
 open(p, t) {
  bloom(p, lag => back(ramp(t, .25 + lag * .25, .95 + lag * .25), 1.8))
  p.move('drawer', 0, 0, -2.5 * back(ramp(t, .5, .95), 1.2))
 },
 opened(p, t, u) {
  bloom(p, 1, u)
  p.move('drawer', 0, 0, -2.5)
 },
 close(p, t) {
  bloom(p, lag => 1 - back(ramp(t, .1 + lag * .15, .75 + lag * .15), 1.2))
  p.move('drawer', 0, 0, -2.5 * (1 - ease(ramp(t, .1, drop + .2))))
 },
 hit(p, t) { bloom(p, .5 * bump(t, 0, .26) - .2 * bump(t, .26, .48)) }
}
