import {sides, hand} from '../kit.mjs'
import {metal, polish, noise, pick, rim, stamp} from '../brushes.mjs'
import {ramp, back, bump, ease, wave, ring as chime} from '../curves.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'treasure_trove', color: '#e87fa6', spot: '#f3b83e',
 story: 'A keepsake chest for letters that were never sent. It folds its wings around them and beats once for every secret it lets go.',
 loot: 'a sealed love letter, a red rose, a perfume bottle and a gold ring with a heart gem', top: 'a puffy heart that hovers on two tiny wings',
 key: {name: 'Heartwing Key', about: 'A gold heart with a rose core and a pair of small wings.'}
}
export const tones = {
 pink: list('7e2f4f a9486c cf6189 e87fa6 f29bb9 f8b9cd fddbe5'),
 heart: list('6f1034 9c1a48 c72f60 e4537e f47f9d fcb0c2'),
 crimson: list('3d0815 5e0d20 85152c ab213a cc3a4e e66a74'),
 lace: list('a47a76 c9a196 e6cab8 f6e6d4 fdf5e9 fffdf8'),
 plume: list('9a87a4 bcacc4 dacfdf eee7f0 faf6fb ffffff'),
 blush: list('b4587b d47c9a eca0b7 f7bfcd fcd9e1 ffeef2'),
 leaf: list('17361f 24532b 37763a 56994a 82bb62 b4dc8c')
}
const {pink, heart, crimson, lace, plume, blush} = tones

// A heart is a tilted square with one lobe on each upper side. Two boxes on one turned grid build it: a long one
// for the tip and the left lobe, a short one for the right lobe. They meet edge to edge, so the front stays flat.
// `x, y, z` is the tip. `flat` lays the heart down with the lobes at the back, `flip` points the tip up.
function plate(box, paint, x, y, z, s, e, deep, {flat, flip} = {}) {
 const about = [x, y, z], all = s + e, turn = flat ? {yaw: -45, about} : {roll: flip ? -135 : 45, about}
 for (const [u, v, w, h] of [[0, 0, s, all], [s, 0, e, s]]) {
  const style = [paint, u, all - v - h, all, flat ? 'flat' : flip ? 'flip' : 'up'].join(':')
  if (flat) box(style, x + u + w / 2, y, z + v + h / 2, w, deep, h, turn)
  else box(style, x + u + w / 2, y + v + h / 2, z, w, h, deep, turn)
 }
}

const emblem = `
...ggg.ggg.aaa
..gGGgggggg.wa
..gGgggggwww.a
..gggggwwggg..
...gwwwggg....
fwwwggggg.....
fw...ggg......
ff....g.......`
const mini = `
#.#
###
.#.`

// One light from the upper left over a whole heart. `left` and `top` place the face on the turned grid of the heart,
// where up on the screen is right and up, and left on the screen is left and up.
function bulge(tones, base, f, left, top, all, way, slope = 2.6) {
 const {side} = f, grain = (noise(f.x + left, f.y + top, {W: all, H: all}, side) - .5) * .6
 if (side === 5) return pick(tones, base - 1.6)
 if (way === 'flat' ? side !== 4 : side !== 1 && side !== 3) return pick(tones, base + (side === 4 ? 1.3 : side ? -1 : .6) - 1.2 * f.y / f.H + grain * 2)
 let u = (left + (side === 3 ? f.W - 1 - f.x : f.x) + .5) / all, v = 1 - (top + f.y + .5) / all
 if (way === 'flip') [u, v] = [1 - u, 1 - v]
 return pick(tones, base + slope * (.75 * v + .25 * u - .45) + grain)
}

export const styles = {
 rim: (f, ...at) => bulge(f.tones('gold'), 3.4, f, ...at),
 // Two bright texels on the left lobe make the enamel look wet.
 puff(f, left, top, all, way) {
  if (f.side === 1 && !left && f.y === 1 && (f.x === 1 || f.x === 2)) return f.tones('rose')[5]
  return bulge(heart, 2.9, f, left, top, all, way)
 },
 wax: (f, ...at) => bulge(crimson, 3.2, f, ...at),
 jewel: (f, ...at) => bulge(f.tones('rose'), 2.8, f, ...at, 4),
 // Gingham in two close pinks, centered on every face so that the tiers line up.
 gingham(f, base = 3) {
  const {x, y, W, H, side} = f
  if (side < 4 && (y === H - 1 && H > 1)) return pick(pink, base - 1)
  if (side === 5) return pick(pink, base - 1.6 - (noise(x, y, f, side) < .3 ? 1 : 0))
  const a = Math.floor((x - W / 2 + 40) / 2) % 2, b = Math.floor((y - H / 2 + 40) / 2) % 2
  return pick(pink, base + a + b - 1 + (side === 4 ? .6 : 0) + (y === 0 && side < 4 ? 1 : 0) - (noise(x, y, f, side) < .12 ? 1 : 0))
 },
 // Enamel with rows of small raised hearts.
 hearts(f, base = 3) {
  const {x, y, W, H, side} = f
  if (side > 3 || H < 5) return polish(pink, base, f)
  const row = Math.floor((y - 1) / 3), cx = (x - W / 2 + 41.5 + (row % 2) * 3) % 6, cy = (y - 1) % 3
  const mark = y > 0 && y < H - 1 && cx < 3 && stamp({x: Math.floor(cx), y: cy, W: 3, H: 3}, mini, {'#': cy === 0 ? pink[5] : pink[4]})
  return mark || pick(pink, y === 0 ? base + 1 : y === H - 1 ? base - 2 : base - 1 + (noise(x, y, f, side) < .25 ? .6 : 0))
 },
 satin(f, base = 4) {
  const gold = f.tones('gold'), across = f.W < f.H ? f.x : f.y, wide = Math.min(f.W, f.H)
  if (wide > 2 && (across === 0 || across === wide - 1)) return pick(gold, base - 1)
  return polish(gold, base, f)
 },
 loop: (f, base = 4) => f.side === 0 || f.side === 2 ? rim(f) ? f.tones('gold')[1] : f.tones('gold')[4] : metal(f.tones('gold'), base, f),
 lace: (f, base = 4) => f.side < 4 && f.W > 3 && f.x % 3 === 1 ? blush[1] : metal(lace, base, f),
 // Feathers: two texels wide with a soft shadow between them and a shaded tip.
 plume(f, base = 4) {
  const {x, y, W, H, side} = f, along = side ? x : W - 1 - x
  if (side > 3) return pick(plume, base + (side === 4 ? 1 : -2))
  return pick(plume, base - (y === H - 1 ? 1.6 : 0) - (W > 1 && along % 2 ? 1 : 0))
 },
 blush(f, base = 3) {
  const {x, y, H, side} = f
  if (side > 3) return pick(blush, base + (side === 4 ? 1 : -2))
  return pick(blush, base + (y === 0 ? -1 : 0) + (x % 2 ? 0 : 1) - (y === H - 1 && x % 2 ? 1 : 0))
 },
 // Smooth down on the shoulder of a wing.
 down: (f, base = 4) => pick(plume, f.side === 4 ? 5 : f.side === 5 ? 2 : base + (f.y === 0 ? 1 : f.y === f.H - 1 ? -1 : 0) - (noise(f.x, f.y, f, f.side) < .25 ? 1 : 0)),
 keyhole(f) {
  if (f.side !== 1) return metal(f.tones('gold'), 3, f)
  if (f.x === 1 && f.y > 0 && f.y < f.H - 1) return '1f0713'
  return pick(f.tones('gold'), f.y === 0 || f.x === 0 ? 6 : 4)
 },
 // Red velvet, and under the lid a gold heart with an arrow.
 lining(f) {
  const {x, y, W, H, side} = f, n = noise(x, y, f, side + 9)
  const fall = side < 4 ? .8 - 1.6 * (y + .5) / H : side === 5 ? .6 : -.8
  return pick(crimson, 2 + fall + (n > .76 ? .7 : n < .22 ? -.7 : 0))
 },
 keepsake(f) {
  if (f.side !== 5) return styles.gingham(f)
  const gold = f.tones('gold')
  return stamp(f, emblem, {g: gold[4], G: gold[6], w: lace[4], a: lace[5], f: blush[3]}, [1, 2]) ?? styles.lining(f)
 },
 // Folded paper: a pointed flap over two side folds.
 letter(f) {
  if (f.side !== 4) return metal(lace, f.side === 5 ? 4 : 2, f)
  const d = Math.min(f.x, f.W - 1 - f.x), fold = Math.round(d * .8)
  if (f.y === fold) return lace[1]
  if (f.y > fold && f.y === f.H - 1 - Math.round(d * .5)) return lace[2]
  return f.y < fold ? lace[5] : lace[noise(f.x, f.y, f) > .7 ? 3 : 4]
 },
 petal: (f, base = 3) => f.side === 2 && f.W > 2 ? (rim(f) + f.x) % 2 ? crimson[2] : crimson[5] : metal(crimson, base, f),
 // Rose water under a clear shoulder, with one slanted reflection in the glass.
 scent(f) {
  const {x, y, side} = f
  if (side > 3) return pick(side === 4 ? blush : heart, (side === 4 ? 4 : 1) + (noise(x, y, f, side) < .4 ? -1 : 0))
  if (y === 0) return blush[x ? 4 : 5]
  return x + y === 3 && x < 2 ? blush[4] : pick(heart, 4 - y * .8 + (x === 0 ? 1 : 0))
 },
 pearl: f => pick(plume, f.side === 4 ? 5 : f.side === 5 ? 2 : 4)
}

// A folded wing lies along the side wall. Three rows get thinner and longer toward the feather tips.
const shoulder = s => [s * 11.75, 6, -1]
function wing({bone, box}, s) {
 const [x, y, z] = shoulder(s), feather = (paint, dx, v, u, w, h, d) => box(paint, x - s * dx, y + v, z + u, w, h, d)
 bone('wing_' + hand(s), x, y, z)
 feather('down', 0, 1.5, 2.5, 3, 3, 5)
 feather('blush', .25, -1, 2.5, 2, 2, 5)
 feather('plume', .5, -3, 1, 1, 2, 2)
 feather('plume', .5, -3.5, 3.5, 1, 3, 3)
 bone('tip_' + hand(s), x, y + 2, z + 5, 'wing_' + hand(s))
 feather('down', .1, 2.5, 7, 3, 3, 4)
 feather('blush', .35, 0, 7, 2, 2, 4)
 feather('plume', .6, -2.5, 6, 1, 3, 2)
 feather('plume', .6, -2, 8, 1, 2, 2)
 feather('plume', .35, 3.5, 10, 2, 3, 2)
 feather('plume', .6, 1, 10, 1, 2, 2)
 feather('plume', .6, 5, 11.5, 1, 3, 1)
}

export function model(kit) {
 const {bone, box, band, tub, ring, lid, lock, loot, topper} = kit
 // Pink enamel in a gold frame on four ball feet.
 for (const s of sides) for (const z of [-4.5, 4.5]) {
  box('gold:4', s * 6.5, 1.5, z, 3, 3, 3)
  box('gold:4', s * 6.5, 1.4, z, 4, 2, 4)
 }
 tub('hearts', 2, 16, 8, 12, {inside: 'lining', top: 'gold'})
 band('gold', 2, 18, 1, 14, 1)
 for (const s of sides) for (const z of [-6, 6]) box('gold', s * 8, 6, z, 2, 6, 2)
 band('gold', 9, 18, 1, 14, 1)
 for (const s of sides) {
  box('gold:4', s * 9.5, 6, -1, 3, 3, 3)
  box('gold', s * 5, 9.7, 6.5, 3, 2, 2)
 }
 // Gold coins and a string of pearls on red velvet.
 box('coins', 0, 4.5, 0, 12, 3, 8)
 box('coins', 1, 6.5, .5, 9, 1, 6)
 for (const [x, y, z] of [[-5.3, 6.4, -1.6], [-4.7, 6.4, -2.8], [-3.4, 6.5, -3.3], [-2.1, 6.6, -3.2], [-.8, 6.5, -3.4], [.5, 6.4, -3.1]]) box('pearl', x, y, z, 1, 1, 1)

 // The heart: a gold rim, a puffy rose light and the escutcheon that turns with the key.
 plate(box, 'rim', 0, .8, -7.7, 5, 3, 2)
 plate(box, 'jewel', 0, 2.2, -8.7, 3, 3, 1)
 lock(0, 6, -9.2)
 box('keyhole', 0, 6, -9.2, 3, 4, 1)

 lid(10, 7)
 band('gold', 10, 20, 1, 15, 2, {z: -.5, inside: 'lining'})
 // Lace scallops hang over the rim and frame the lid once it is open.
 for (const s of sides) {
  box('lace', s * 7.5, 9.5, -7.5, 5, 1, 1)
  box('lace', s * 9, 8.5, -7.5, 2, 1, 1)
  box('lace', s * 6.5, 8.5, -7.5, 1, 1, 1)
  box('lace', s * 9.5, 9.5, 0, 1, 1, 14)
  for (const z of [-6, -3, 0, 3, 6]) box('lace', s * 9.5, 8.5, z, 1, 1, 2)
 }
 // A cushion with rounded corners.
 for (const z of sides) box('gingham', 0, 12.5, z * 6, 16, 3, 2, {skin: {[z < 0 ? 'back' : 'front']: 'lining'}})
 for (const s of sides) box('gingham', s * 8, 12.5, 0, 2, 3, 10, {skin: {[s < 0 ? 'right' : 'left']: 'lining'}})
 box('gingham', 0, 14.5, 0, 16, 1, 12, {skin: {bottom: 'keepsake'}})
 box('gingham', 0, 15.5, 0, 12, 1, 8)
 for (const z of sides) box('satin', 0, 12.75, z * 6.75, 3, 3, 1)
 box('satin', 0, 14.75, 0, 3, 1, 13)
 box('satin', 0, 15.75, 0, 3, 1, 9)
 // Each loop starts narrow at the knot and opens outward.
 for (const s of sides) {
  const turn = {roll: s * 6, about: [0, 17.8, 0]}
  box('satin:3', s * 2.2, 17.8, 0, 2, 2, 2, turn)
  box('loop', s * 4.2, 17.9, 0, 2, 4, 3, turn)
 }
 box('gold:4', 0, 17.75, 0, 3, 3, 4)
 for (const s of sides) {
  bone('bow_' + hand(s), s, 16.8, -1.5, 'lid')
  box('satin:3', s * 1.6, 16.7, -3.4, 2, 1, 5, {yaw: -s * 34, about: [s, 16.8, -1.5]})
 }

 for (const s of sides) wing(kit, s)

 // The letter stands in front, the bottle and the rose behind it and the ring below the rose. Each piece rises on
 // its own side: the bottle on the left, the letter in the middle, the rose and then the ring on the right. The last
 // piece in this list is the first to drop back, which keeps the wide letter clear of the rim.
 loot('perfume', -3.5, 10.2, .9, [-8.6, 19.4, -.6], {delay: .12, time: .7, turns: 1, toss: 1.2, grow: 1.12, amp: .6, phase: .3, swing: 12, tilt: [0, -12, 8]})
 box('scent', -3.5, 8.9, .9, 5, 4, 3)
 plate(box, 'rim', -3.5, 7.6, -.7, 1, 1, 1)
 box('gold', -3.5, 11.4, .9, 3, 1, 2)
 box('gem:rose', -3.5, 12.9, .9, 2, 2, 2)
 loot('rose', 2.6, 11.6, .9, [8.8, 23.7, -.6], {delay: .24, time: .7, turns: 1, toss: 1.2, grow: 1.12, amp: .6, phase: .62, swing: 12, tilt: [0, 0, 74]})
 box('leaf:2', 2.1, 11.6, .9, 6, 1, 1)
 box('leaf:3', 1.4, 11.9, -.4, 3, 1, 2)
 box('leaf:3', .4, 11.3, 2.2, 3, 1, 2)
 box('leaf:2', 4, 11.6, .9, 1, 2, 2)
 box('petal', 5.2, 11.6, .9, 2, 3, 3)
 box('petal:4', 6.3, 11.6, .9, 1, 2, 2)
 for (const k of sides) {
  box('petal:4', 5, 11.6 + k * 1.6, .9, 2, 1, 2, {roll: -k * 14})
  box('petal:4', 5, 11.6, .9 + k * 1.6, 2, 2, 1, {yaw: k * 14})
 }
 loot('ring', 2.8, 8.1, -.4, [8.2, 14.3, -1.4], {delay: .38, time: .7, turns: 0, toss: 1, grow: 1.15, amp: .5, phase: .72, swing: 12, tilt: [-84, 0, 0]})
 for (const s of sides) {
  box('gold:4', 2.8, 8.1, -.4 + s * 1.5, 2, 1, 1)
  box('gold:4', 2.8 + s * 1.5, 8.1, -.4, 1, 1, 2)
 }
 plate(box, 'jewel', 2.8, 8.1, .5, 2, 1, 2, {flat: true})
 loot('letter', .3, 10.6, -3, [-.4, 14.6, -4], {delay: 0, time: .7, turns: 0, toss: 1.4, grow: 1.1, amp: .4, swing: 6, tilt: [12, 0, 4]})
 box('letter', .3, 10.6, -3, 8, 5, 1)
 plate(box, 'wax', .3, 8.7, -3.4, 2, 1, 1)

 // The heart faces the player and beats its own small wings.
 topper(0, 25.4, 0, {to: [0, 31.8, -1], hover: .7, sway: 12, grow: 1.1, whirl: 1})
 plate(box, 'puff', 0, 21.4, 0, 5, 3, 2)
 plate(box, 'puff', 0, 22.8, 0, 3, 3, 4)
 for (const s of sides) {
  const joint = [s * 4.6, 26, 1.5], turn = {roll: s * 18, about: joint}
  bone('flit_' + hand(s), ...joint, 'topper')
  box('down', s * 6.1, 26.5, 1.5, 3, 3, 2, turn)
  box('plume', s * 9.1, 27, 1.5, 3, 2, 1, turn)
  box('plume', s * 8.6, 25, 1.5, 2, 2, 1, turn)
  box('blush', s * 6.4, 24.5, 1.5, 2, 1, 1, turn)
 }
}

export function key({box}) {
 plate(box, 'rim', 0, -.6, 0, 5, 2, 2, {flip: true})
 plate(box, 'jewel', 0, -2, 0, 3, 2, 3, {flip: true})
 for (const s of sides) {
  box('down', s * 5.8, -6, 0, 3, 2, 1, {roll: s * 14})
  box('plume', s * 5.2, -4.4, 0, 2, 1, 1, {roll: s * 14})
 }
 box('gold:5', 0, -.2, 0, 3, 1, 3)
 box('gold:4', 0, 3.4, 0, 2, 7, 2)
 box('gold:5', 0, 1.4, 0, 3, 1, 3)
 box('gold:4', 2, 5.8, 0, 2, 2, 1)
 box('gold:4', 1.5, 3.6, 0, 1, 1, 1)
}
export const icon = {
 keys: {g: 'f3b83e', G: 'fcd96c', d: 'ae661a', r: 'ef5080', R: 'ffb3c5', w: plume[4], v: plume[2]},
 rows: `
................
...gg.gg........
..gGrgGrg.......
w.gRRrrrg.w.....
wwgRrrrrgww.....
vw.grrrg.wv.....
.v..grg..v......
.....gG.........
......dG........
.......dG.......
........dG......
.........dGg....
..........dGgg..
.........Gg.dG..
..........g..d..
................`
}

const {click, drop, slam} = beats
// Wing pose: `open` 0 is folded, 1 is spread, `lift` raises the wings and `flick` bends the tips.
function wings(p, open, lift = 0, flick = 0) {
 for (const s of sides) {
  p.turn('wing_' + hand(s), -8 * (1 - open), s * (26 + 46 * open), s * lift)
  p.turn('tip_' + hand(s), 0, -s * (16 - 24 * open - flick), s * lift * .5)
 }
}
const flit = (p, t, cycles, k = 1) => { for (const s of sides) p.turn('flit_' + hand(s), 0, s * (24 * k * wave(t / 3.2, cycles, 0) - 10), s * 8 * k * wave(t / 3.2, cycles, 0)) }
const bow = (p, a) => { for (const s of sides) p.turn('bow_' + hand(s), 0, -s * a, 0) }

const ready = .3, spread = .82
export const motion = {
 lid: {stop: .52, over: 3, rebound: 2.4},
 idle(p, t, u) {
  // A shiver runs through the wing tips, then the bow settles.
  wings(p, .05 * bump(t, .5, 2), 2 * wave(u), 13 * bump(t, .7, 1.7) * wave(t - .7, 4))
  flit(p, t, 8)
  bow(p, 5 * wave(u, 2) * (.4 + .6 * bump(t, .9, 2.9)))
 },
 unlock(p, t) {
  wings(p, ready * back(ramp(t, click, click + .36), 1.8), -5 * bump(t, .6, click), 12 * chime(t, click, 4, 7) * (1 - ramp(t, 1.4, 1.6)))
  flit(p, t, 8)
  bow(p, 8 * chime(t, click, 3, 7) * (1 - ramp(t, 1.4, 1.6)))
 },
 // Two strong beats throw the lid open. The third one is soft.
 open(p, t) {
  const k = ready + (spread - ready) * back(ramp(t, 0, .4), 1.6)
  wings(p, k, 26 * bump(t, 0, .3) - 16 * bump(t, .2, .56) + 20 * bump(t, .46, .86) - 10 * bump(t, .76, 1.16) + 8 * bump(t, 1.06, 1.5), 14 * bump(t, .24, .6) + 10 * bump(t, .8, 1.2))
  flit(p, t, 8)
  bow(p, 14 * chime(t, .3, 2.4, 4) * (1 - ramp(t, 1.3, 1.6)))
 },
 opened(p, t, u) {
  wings(p, spread, 7 * wave(u, 2), 6 * (wave(u, 2, -.16) - wave(0, 2, -.16)))
  flit(p, t, 8)
  bow(p, 3 * wave(u, 2))
 },
 close(p, t) {
  const fold = ease(ramp(t, drop, slam + .12))
  wings(p, spread * (1 - fold) - .12 * bump(t, slam + .1, slam + .34), 22 * bump(t, .02, .4) - 12 * bump(t, .32, slam + .06), 12 * chime(t, slam, 4, 8) * (1 - ramp(t, 1, 1.2)))
  flit(p, t, 8)
  bow(p, 12 * chime(t, slam, 3, 7) * (1 - ramp(t, 1, 1.2)))
 },
 hit(p, t) {
  wings(p, .4 * bump(t, 0, .34), 12 * bump(t, .02, .26), 12 * chime(t, .04, 5, 9) * (1 - ramp(t, .36, .5)))
  flit(p, 0, 8)
  bow(p, 12 * chime(t, .02, 4, 9) * (1 - ramp(t, .36, .5)))
 }
}
