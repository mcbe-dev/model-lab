import {sides, hand} from '../kit.mjs'
import {metal, noise, pick, rim, rivet, shine, facet, stamp} from '../brushes.mjs'
import {ramp, back, bump, ease, slow, wave, ring} from '../curves.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'aurora_caravan', color: '#925a30', spot: '#d8eef5',
 story: 'An expedition trunk that slid off its sled and froze to the glacier. The northern lights still burn in its lock.',
 loot: 'a clear ice crystal, a brass lantern, a rolled blanket, an arctic char and gold coins', top: 'a six-armed snowflake with an aurora core',
 key: {name: 'Glacier Key', about: 'A frosted steel ice pick with a snowflake bow and a green core.'}
}
export const tones = {
 pine: list('3e2114 5c3219 7e4824 a06234 bd7f48 d8a068'),
 frost: list('27425e 41668a 5d87aa 7aa3c0 9cc0d5 d2e8f1'),
 leather: list('25130f 3a1d16 542b1e 703c29 8e5338 b07652'),
 snow: list('86b2c6 a6cad8 c4dfe8 deeef3 eff8fa fcfeff'),
 ice: list('4a98bc 6fb8d4 97d3e5 bae8f1 daf6f8 f6fefe'),
 cloth: list('7a2a10 a6400f cc5816 e67424 f4923e ffb56c'),
 fur: list('85766a a99788 c8b8a8 e0d2c2 f0e6d8 faf4ea'),
 night: list('0e1a30 152844 1e3a5c 2a4e76')
}
const {pine, frost, leather, snow, cloth, fur, night} = tones

export const styles = {
 frost: (f, base = 3) => metal(frost, base, f),
 snow: (f, base = 4) => pick(snow, base + (f.side === 4 ? 1 : f.side === 5 ? -2 : f.y === f.H - 1 && f.H > 1 ? -1 : 0) - (noise(f.x, f.y, f, f.side, f.side === 5 ? 1 : 2) < (f.side === 5 ? .4 : .24) ? 1 : 0)),
 ice: f => facet(tones.ice, f),
 // Pine boards with dark seams. Rime creeps in from the ends of the front boards.
 board(f, base = 3) {
  const {x, y, W, H, side} = f, long = W >= H, across = long ? y : x, along = long ? x : y
  const row = Math.floor(across / 3), n = noise(along, row * 2, f, side + 3, 3), tint = noise(row, 5, f, side, 1) > .5 ? 1 : 0
  if (across % 3 === 2 && across < Math.min(W, H) - 1) return pick(pine, base - 2)
  if ((along + row * 5) % 12 === 11) return pick(pine, base - 1)
  return pick(pine, base + (across % 3 === 0 && n > .4 ? 1 : 0) + tint * .5 - (n < .2 ? 1 : 0) + (side === 4 ? .5 : side === 5 ? -1 : 0))
 },
 // Corner caps carry one bright rivet per face.
 cap(f) {
  const cx = Math.floor(f.W / 2), cy = Math.floor(f.H / 2)
  if (f.side < 5 && f.x === cx && f.y === cy) return frost[5]
  if (f.side < 5 && f.x === cx && f.y === cy + 1 && f.H > 2) return frost[1]
  return metal(frost, 3, f)
 },
 // Two rows of pale thread along the strap.
 strap(f, base = 2) {
  const long = f.W >= f.H, across = long ? f.y : f.x, along = long ? f.x : f.y
  if (Math.min(f.W, f.H) > 1 && along % 3 === 1 && across === 0) return leather[5]
  return metal(leather, base, f)
 },
 buckle(f) {
  if (f.side === 1 && f.W > 3 && rim(f) > 0) return leather[0]
  return metal(f.tones('brass'), 4, f)
 },
 // The lock plate: riveted steel, a dark bezel and the aurora behind it.
 plate(f) {
  if (f.side !== 1) return metal(frost, 2, f)
  const edge = rim(f)
  if (edge === 0) return rivet(f, frost[5], frost[3], 0) ?? metal(frost, 3, f)
  if (edge === 1) return night[Math.floor((f.x + f.y) / 2) % 2]
  return shine(f.tones('aurora'), 3.4, f, .5)
 },
 // The keyhole sits in a pane of lit ice.
 pane(f) {
  if (f.side !== 1) return metal(tones.ice, 2, f)
  return stamp(f, ['kk', 'kk'], {k: night[0]}) ?? shine(f.tones('aurora'), 4.6, f, .5)
 },
 // Quilted orange felt with cream stitches where the seams cross.
 quilt(f) {
  const {x, y, side} = f, a = (x + y) % 4, b = (x - y + 40) % 4
  const base = side < 4 ? 2.4 - 1.4 * y / f.H : side === 5 ? 2 : 1
  if (a === 0 && b === 0) return pick(fur, base + .6)
  return pick(cloth, base + (a === 0 || b === 0 ? -1 : noise(x, y, f, side) > .7 ? 1 : 0))
 },
 // A tapestry of the northern lights over two peaks, edged with fur.
 tapestry(f) {
  if (f.side !== 5) return styles.board(f)
  const edge = rim(f), glow = f.tones('aurora')
  if (edge < 2) return pick(fur, 3 + (noise(f.x, f.y, f) > .5 ? 1 : -1))
  return stamp(f, `
.b.....abb..
.cb...bccdb.
..dcbbdd..cb
....dd..w..d
...w...wWw..
..wWw.wWssw.
.wWssWWsssSw
WsssSsssssSS`, {a: glow[1], b: glow[2], c: glow[3], d: glow[1], w: snow[3], W: snow[5], s: frost[3], S: frost[2]}) ?? pick(night, 1 + (noise(f.x, f.y, f) > .6 ? 1 : 0))
 },
 // Rolled felt: the ends show the cream lining as a spiral.
 roll(f) {
  if (f.side === 0 || f.side === 2) return rim(f) ? cloth[1] : f.x + f.y === 1 ? cloth[1] : fur[4]
  return metal(cloth, 3, f)
 },
 // The char lies on its side: steel back and a warm orange belly with a row of cream spots.
 // The orange stands out against the night sky of the tapestry.
 char(f) {
  if (f.side < 4) return f.side === 3 ? frost[2] : f.side === 1 ? cloth[2] : cloth[3]
  if (f.y === 0) return frost[2 - f.x % 2]
  if (f.y === f.H - 1) return cloth[3 - f.x % 2]
  return f.x % 3 === 1 ? fur[4] : cloth[4]
 },
 // A minted coin: bright rim, sunken field and a raised heart.
 coin(f) {
  const gold = f.tones('gold')
  if (f.side !== 1 && f.side !== 3) return metal(gold, 3, f)
  const far = Math.max(Math.abs(f.x - (f.W - 1) / 2), Math.abs(f.y - (f.H - 1) / 2))
  return pick(gold, far > 1.5 ? 4 + (f.x + f.y < 3 ? 1 : 0) : far > .5 ? 2 : 5)
 },
 gill(f) {
  if (f.side > 3 && f.y === 0) return f.x === f.W - 1 ? night[0] : frost[2]
  return f.y === 1 && f.side > 3 ? snow[3] : metal(frost, 3, f)
 }
}

export function model({bone, box, band, tub, ring, disc, crystal, spot, spin, lid, lock, loot, topper}) {
 // The trunk rides on two steel runners with curled tips.
 for (const s of sides) {
  box('frost:3', s * 7, .5, -.5, 2, 1, 17)
  box('frost:4', s * 7, 1.3, -9.8, 2, 1, 3, {pitch: 36})
  box('frost:4', s * 7, 3, -11, 2, 2, 1, {pitch: 12})
  for (const z of [-4, 4]) box('board:2', s * 7, 2, z, 2, 2, 3)
 }
 for (const z of [-4, 4]) box('board:2', 0, 2, z, 12, 1, 2)
 tub('board', 3, 18, 7, 12, {inside: 'quilt', top: 'frost:2'})
 band('frost', 9, 20, 1, 14, 1)
 for (const s of sides) for (const z of [-5.5, 5.5]) box('cap', s * 8.5, 4.5, z, 3, 3, 3)
 box('plate', 0, 5.7, -7, 8, 8, 2)
 for (const s of sides) {
  box('strap', s * 6, 6, -6.5, 2, 6, 1)
  box('strap', s * 6, 6, 6.5, 2, 6, 1)
  box('buckle', s * 6, 7.5, -7, 4, 3, 1)
 }
 // Rope-thick leather grips. They come after the straps, so nothing else swings with them.
 for (const s of sides) {
  bone('handle_' + hand(s), s * 9.5, 8.5, 0)
  for (const z of [-2.5, 2.5]) box('leather:3', s * 9.5, 7.5, z, 1, 2, 1)
  box('leather:4', s * 9.5, 6, 0, 1, 1, 6)
 }
 // Icicles hang from the rim beside the straps.
 for (const s of sides) {
  bone('icicle_' + hand(s), s * 9, 9, -6.5)
  box('ice', s * 9, 8, -6.5, 1, 2, 1)
  if (s > 0) box('ice', s * 9, 6.8, -6.5, 1, 1, 1, {puff: -.2})
 }
 bone('hoard', 0, 4, 0)
 box('coins', 0, 5.5, 0, 14, 3, 8)

 // A hexagon of clear ice turns around the lit keyhole.
 lock(0, 5.7, -8.5)
 box('pane', 0, 5.7, -8, 4, 4, 1)
 ring('ice', 0, 5.7, -8.5, 3, {axis: 'z', n: 6, w: 3, thick: 1, deep: 1})

 lid(10, 7)
 band('frost', 10, 20, 1, 14, 2, {inside: 'fur:3'})
 band('board', 11, 18, 3, 12, 1, {inside: 'quilt'})
 box('board', 0, 14.5, 0, 18, 1, 12, {skin: {bottom: 'tapestry'}})
 for (const s of sides) {
  for (const z of [-5.5, 5.5]) box('cap', s * 8.5, 14, z, 3, 3, 3)
  box('strap', s * 6, 15.7, 0, 2, 1, 14)
  box('strap', s * 6, 13, -6.5, 2, 5, 1)
  box('strap', s * 6, 13, 6.5, 2, 5, 1)
 }
 // The drift: a wide sheet between the straps, a mound on top and a lip that sags over the front.
 box('snow', 0, 15.5, .5, 10, 1, 12)
 box('snow', .5, 16.5, 1, 8, 1, 8)
 box('snow', 1, 17.5, 1.5, 5, 1, 5)
 box('snow', 0, 14.5, -6.5, 9, 1, 1)
 box('snow', -1, 13.5, -6.5, 5, 1, 1)
 box('snow:3', -1.5, 12.5, -6.5, 2, 1, 1)
 box('snow:3', 3, 13.5, -6.5, 1, 1, 1)
 for (const s of sides) box('snow', s * 8, 15.5, s * .5, 2, 1, 7)
 spot('fx_drift', 1, 15.5, -7)
 spot('fx_drift_left', -7, 15.5, -5)
 spot('fx_drift_right', 7, 15.5, -5)
 // Loose strap ends run through the buckles and flip up on the click.
 for (const s of sides) {
  bone('tongue_' + hand(s), s * 6, 11, -7.6, 'lid')
  box('strap:3', s * 6, 8.5, -7.6, 2, 5, 1)
 }

 // The hover targets frame the tapestry: char and crystal above, lantern and blanket below, the coin in front.
 // The char lies on top of the pile, so it leaves first and lands last.
 loot('char', -2, 12.9, -1.5, [7.1, 22.8, -.7], {delay: 0, time: .75, turns: 0, toss: 1.2, grow: 1.1, amp: .5, phase: .8, swing: 8, tilt: [-82, 0, 12]})
 box('char', -2, 12.9, -1.5, 5, 2, 3)
 box('gill', 1.5, 12.9, -1.5, 2, 1, 2)
 box('frost:3', -5, 12.9, -1.5, 1, 1, 1)
 for (const s of sides) box('cloth:4', -6, 12.9, -1.5 + s, 2, 1, 1)
 box('cloth:4', -2, 12.9, .5, 2, 1, 1)
 loot('crystal', -4, 10.3, 2.5, [-7, 22.3, 0], {delay: .12, time: .75, turns: 1, toss: 1.4, grow: 1.12, amp: .6, phase: .3, swing: 12})
 box('frost:3', -4, 8.2, 2.5, 5, 1, 3)
 crystal('ice', -4, 8.7, 2.5, 3, 3)
 crystal('ice', -5.5, 8.5, 2.5, 2, 1, {roll: 32})
 crystal('ice', -2.5, 8.5, 2.3, 2, 1, {roll: -34})
 loot('lantern', 4.3, 10.5, 1.6, [9.1, 16.6, .6], {delay: .24, time: .75, turns: 1, toss: 1.4, grow: 1.1, amp: .5, phase: .62, swing: 12, tilt: [0, 20, 6]})
 box('brass:3', 4.3, 8, 1.6, 4, 1, 4)
 box('glow:ember:3', 4.3, 10, 1.6, 3, 3, 3)
 for (const s of sides) for (const z of sides) box('brass:2', 4.3 + s * 1.5, 10, 1.6 + z * 1.5, 1, 3, 1)
 box('brass:3', 4.3, 12, 1.6, 4, 1, 4)
 box('brass:4', 4.3, 13, 1.6, 2, 1, 2)
 loot('blanket', -2.5, 9.3, -1.5, [-5.4, 15.2, -1.3], {delay: .36, time: .75, turns: 0, toss: 1.2, grow: 1.08, amp: .4, phase: .1, swing: 7, tilt: [8, 14, -8]})
 box('roll', -2.5, 9.3, -1.5, 8, 3, 3)
 box('cloth:3', -2.5, 9.3, -1.5, 7, 4, 2)
 box('cloth:3', -2.5, 9.3, -1.5, 7, 2, 4)
 for (const s of sides) disc('leather:3', -2.5 + s * 2, 9.3, -1.5, 5, {axis: 'x', deep: 1, cut: 1})
 // The coin stands on edge against the front wall and pops up last, right in front of the player.
 loot('coin', 4.1, 10, -3.1, [1.9, 15.8, -5.4], {delay: .48, time: .75, turns: 1, toss: 1.4, grow: 1.1, amp: .45, phase: .45, swing: 16, tilt: [6, -16, 0]})
 disc('coin', 4.1, 10, -3.1, 5, {axis: 'z', deep: 1, cut: 1})

 // A snowflake of clear ice on a frosted steel star. It faces the front and turns around its own axis.
 topper(0, 26.2, 0, {to: [0, 33.5, -1], hover: .7, sway: 16, grow: 1.05})
 bone('flake', 0, 26.2, 0, 'topper')
 for (let i = 0; i < 6; i++) {
  const roll = i * 60, a = roll * Math.PI / 180
  const arm = (paint, x, y, z, w, h, turn = 0) => box(paint, x * Math.cos(a) - y * Math.sin(a), 26.2 + y * Math.cos(a) + x * Math.sin(a), z, w, h, 1, {roll: roll + turn})
  arm('snow:5', 0, 4, -.3, 1, 5)
  arm('frost:3', 0, 3.3, .3, 2, 3)
  for (const s of sides) arm('snow:4', s * .95, 5, 0, 1, 2, -s * 52)
 }
 disc('frost:4', 0, 26.2, 0, 4, {axis: 'z', deep: 3, cut: 1})
 box('glow:aurora:3', 0, 26.2, 0, 2, 2, 4)
 spin('z', 1 / 6)
}

export function key({box, disc}) {
 // The bow is the same snowflake, the bit is the head of an ice pick.
 for (let i = 0; i < 6; i++) {
  const a = i * Math.PI / 3, at = r => [-r * Math.sin(a), -3.7 + r * Math.cos(a)]
  box('snow:4', ...at(3), 0, 1, 3, 1, {roll: i * 60})
  if (i) box('frost:4', ...at(3.3), 0, 3, 1, 2, {roll: i * 60})
 }
 disc('frost:3', 0, -3.7, 0, 4, {axis: 'z', deep: 2, cut: 1})
 box('glow:aurora:3', 0, -3.7, 0, 2, 2, 3)
 box('strap:3', 0, .8, 0, 2, 2, 2)
 box('frost:3', 0, 4, 0, 2, 5, 1)
 box('ice', 0, 6.7, 0, 1, 1, 1)
 box('frost:4', 2.5, 5, 0, 3, 2, 1)
 box('ice', 3.5, 3.5, 0, 1, 1, 1)
 box('frost:4', 1.5, 2.6, 0, 1, 1, 1)
}
export const icon = {
 keys: {w: snow[5], s: frost[4], d: frost[2], g: '2dcb85', G: 'a7f9cb', l: leather[3], L: leather[5]},
 rows: `
................
.....w..........
..w..s..w.......
...s.s.s........
....sGs.........
.wssGggssw......
....sgs.........
...s.s.sd.......
..w..s..dl......
.....w..lLd.....
.........dsd....
..........dssw..
...........ds.s.
..........sdds..
............dd..
................`
}

const {click, slam} = beats
const slack = s => 3.5 + 3.5 * wave(0, 2, s * .12)
const flaps = (p, angle) => { for (const s of sides) p.turn('tongue_' + hand(s), angle(s)) }
export const motion = {
 lid: {stop: .5, over: 2.6, rebound: 2.8},
 fx: {
  idle: [[.4, 'snow', 'fx_drift'], [1.5, 'snow', 'fx_drift_right'], [2.3, 'snow', 'fx_drift_left']],
  close: [[slam, 'snow', 'fx_rim_left'], [slam, 'snow', 'fx_rim_right'], [slam + .05, 'snow', 'fx_drift']]
 },
 idle(p, t) {
  const u = t / 3.2
  flaps(p, s => 3.5 + 3.5 * wave(u, 2, s * .12))
  for (const s of sides) p.turn('icicle_' + hand(s), 0, 0, 4 * wave(u, 3, s * .2))
 },
 // Both strap ends whip out of their buckles, one just after the other.
 unlock(p, t) {
  flaps(p, s => slack(s) + (140 - slack(s)) * back(ramp(t, click + (s > 0 ? .06 : 0), click + .34), 1.2))
  for (const s of sides) p.turn('icicle_' + hand(s), 0, 0, 4 * wave(0, 3, s * .2) * (1 - ease(ramp(t, 0, .4))) + 12 * ring(t, click, 4, 9))
 },
 // They fall flat on the lid as it swings back.
 open(p, t) { flaps(p, s => 140 + 38 * ease(ramp(t, .1, .5)) - 14 * bump(t, .5 + (s > 0 ? .05 : 0), .85)) },
 opened(p) { flaps(p, () => 178) },
 close(p, t) {
  flaps(p, s => slack(s) + (178 - slack(s)) * (1 - slow(ramp(t, .5, slam + .2), 2)) + 12 * bump(t, slam + .2, slam + .4))
  for (const s of sides) p.turn('icicle_' + hand(s), 0, 0, 10 * ring(t, slam, 4, 9) * (1 - ramp(t, 1, 1.2)) + 4 * wave(0, 3, s * .2) * ease(ramp(t, .9, 1.2)))
 },
 hit(p, t) {
  flaps(p, s => slack(s) + 16 * Math.abs(ring(t, .02, 3, 9)) * (1 - ramp(t, .4, .5)))
  for (const s of sides) p.turn('icicle_' + hand(s), 0, 0, 4 * wave(0, 3, s * .2) + 12 * ring(t, .02, 4, 9) * (1 - ramp(t, .4, .5)))
 }
}
