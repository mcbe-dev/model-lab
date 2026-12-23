import {sides} from '../kit.mjs'
import {metal, noise, pick, polish, rim, stamp} from '../brushes.mjs'
import {ramp, back, bump, ease, hop, ring} from '../curves.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'treasure_trove', color: '#15803d', spot: '#f3b83e',
 story: 'The house always wins, so the house locked its winnings inside the machine. One key, one pull, three emeralds.',
 loot: 'a cut emerald, a stack of gold coins, a pair of dice and a lucky red seven', top: 'an eight-pointed gold star around an emerald',
 key: {name: 'Emerald Key', about: 'A gold clover that closes around a cut emerald.'}
}
export const tones = {
 green: list('05231a 08372a 0b5034 126b3c 1c8a4a 3fae66 84d698'),
 felt: list('041a15 06261d 093527 0e4732 155c3e'),
 cream: list('7a5f49 a88b68 d2b98e ead7b0 f8ebcd fffaea'),
 red: list('4a0f18 7a1622 a8202c d0373a ec6a5c fbb0a0'),
 ink: list('0b0f12 141b1d 20292a')
}
const {green, felt, cream, red, ink} = tones

// Reel symbols, four texels wide on a five texel face.
const signs = {
 gem: '.Hh.\nHhhg\nhggd\n.gd.', seven: 'rrrr\n..rq\n.rq.\n.r..', clover: 'gg.g\ngdgg\n.gd.\nggdg', coin: '.yY.\nyoyo\nyooo\n.oo.'
}
const inks = {H: 'd6f7d2', h: green[6], g: green[5], d: green[3], r: red[3], q: red[1], y: 'f3b83e', Y: 'fcd96c', o: 'ae661a'}
// The lid emblem, eight texels square.
const leaves = '.GG..GG.\nGGg..GGg\nGggyyggg\n..yyyy..\nGGgyyGGg\nGggy.ggg\n.gg.ygg.\n....yy..'.split('\n')
// Faces of three texels read best with one to three pips.
const pips = [[[1, 1]], [[0, 0], [2, 2]], [[2, 0], [1, 1], [0, 2]]]

export const styles = {
 green: (f, base = 3) => polish(green, base, f),
 // Enamel panel with a gold inlay line that steps in at the corners.
 cabinet(f) {
  const {x, y, W, H} = f, dx = Math.min(x, W - 1 - x), dy = Math.min(y, H - 1 - y)
  if (W < 7 || H < 6 || f.side > 3) return polish(green, 3, f)
  const line = dx === 1 && dy > 2 || dy === 1 && dx > 2 || dx === 2 && dy === 2 || dx === 1 && dy === 2 || dx === 2 && dy === 1
  if (line) return f.tones('gold')[y < H / 2 ? 4 : 3]
  return polish(green, 3, f)
 },
 // Fluted gold corner posts.
 post(f) {
  const gold = f.tones('gold')
  if (f.side > 3 || f.H < 5) return polish(gold, 3, f)
  if (f.y === 0 || f.y === f.H - 1) return gold[f.y ? 2 : 5]
  return pick(gold, (f.x % 2 ? 2 : 4) + (noise(f.x, f.y, f, f.side) > .75 ? 1 : 0))
 },
 // One reel face. The drum crosses two boxes, so the low face carries the middle rows of the same sign.
 reel(f, sign) {
  const row = f.y + (5 - f.H) / 2, ink = signs[sign].split('\n')[row]?.[f.x]
  return inks[ink] ?? pick(cream, row === 4 ? 2 : row === 0 ? 3 : 4)
 },
 reel_side: f => rim(f) ? ink[1] : metal(cream, 1, f),
 plate(f) {
  const gold = f.tones('gold'), cx = f.x - (f.W - 1) / 2, cy = f.y - (f.H - 1) / 2
  if (f.side !== 1) return polish(gold, 3, f)
  if (Math.abs(cx) < 1 && Math.abs(cy) < 1) return ink[0]
  return pick(gold, 4 - (cx + cy > 1.5 ? 1 : 0) + (cx + cy < -1.5 ? 1 : 0))
 },
 // The lit sign: three glowing sevens on dark enamel between gold ends.
 sign(f) {
  if (f.side !== 1 || f.x === 0 || f.x === f.W - 1) return polish(f.tones('gold'), 3, f)
  const glow = f.tones('ember')
  return stamp(f, '777.777.777\n..7...7...7\n.7...7...7.', {7: glow[f.y === 1 ? 4 : 3]}) ?? felt[rim(f) === 0 ? 0 : 1]
 },
 // A bright clover with a gold heart and stem on dark velvet, inside a thin gold frame.
 clover(f) {
  if (f.side !== 5) return polish(green, 2, f)
  const gold = f.tones('gold'), row = f.y - 1, mark = leaves[row]?.[f.x - 2]
  if (rim(f) === 0) return gold[f.y === 0 ? 3 : 2]
  if (mark && mark !== '.') return {G: green[6], g: green[5], y: gold[4]}[mark]
  return pick(felt, 1 + (noise(f.x, f.y, f) > .7 ? 1 : 0))
 },
 lining(f) {
  const n = noise(f.x, f.y, f, f.side + 9)
  return pick(felt, 2.4 - (f.side < 4 ? 1.8 * f.y / f.H : 0) + (n > .74 ? .7 : n < .24 ? -.7 : 0))
 },
 // Rows of a brilliant cut: light on the left, deep on the right.
 cut(f, row) {
  const third = Math.floor(f.x * 3 / f.W), tone = f.side === 4 ? 4 + (rim(f) && row > 3 ? 1 : 0) - (third === 2 ? 1 : 0) : f.side === 5 ? 1 + (noise(f.x, f.y, f) > .55 ? 1 : 0) : row + [1, 0, -1][third] - (f.side === 2 ? 1 : 0)
  return pick(f.tones('aurora'), tone)
 },
 bulb: f => f.side === 5 ? cream[2] : pick(cream, 4 + (f.x + f.y === 0 ? 1 : 0) - (f.x + f.y > 1 && f.side < 4 ? 1 : 0)),
 ball(f) {
  const lit = (f.W - f.x + f.H - f.y) / (f.W + f.H)
  if (f.x === 0 && f.y === 0 && f.side < 5) return red[4]
  return pick(red, 1.6 + 2 * lit - (f.side === 5 ? 1 : 0) + (f.side === 4 ? .6 : 0))
 },
 die(f) {
  const spots = pips[[1, 2, 0, 1, 0, 2][f.side]]
  if (spots.some(([x, y]) => x === f.x && y === f.y)) return f.side === 4 || f.side === 2 ? red[2] : ink[1]
  return pick(cream, f.side === 4 ? 5 : f.y === f.H - 1 ? 3 : 4)
 },
 // Red enamel with a light upper edge, so the seven stands out from all the gold.
 lucky: f => pick(red, f.side === 5 ? 2 : f.y === 0 && f.W > 3 ? 5 : f.x === 0 ? 4 : f.x === f.W - 1 && f.side === 4 ? 2 : 3)
}

// The arch: five slabs around a point below the rim.
const arch = {y: 8, step: 24}
const reels = [-5, 0, 5].map((x, i) => ({name: 'reel_' + ['left', 'middle', 'right'][i], x, turns: [1, 1, 2][i], start: [.92, .92, .84][i], stop: [1.3, 1.43, 1.56][i]}))
const bulbs = [-57, -38, -19, 0, 19, 38, 57].map((degrees, i) => ({name: 'bulb_' + i, i, x: Math.sin(degrees * Math.PI / 180), y: Math.cos(degrees * Math.PI / 180), degrees}))
const tokens = [[-3.6, .1], [3, .02], [-1.3, .2]].map(([x, wait], i) => ({name: 'token_' + i, x, wait}))

export function model({bone, box, band, disc, spot, lid, lock, loot, topper}) {
 // Cabinet: stepped gold feet, fluted posts and enamel walls.
 for (const s of sides) for (const z of sides) {
  box('gold', s * 7, .5, z * 5, 5, 1, 5)
  box('gold', s * 7, 1.5, z * 5, 4, 1, 4)
  box('post', s * 8, 6.5, z * 5.5, 2, 9, 3)
 }
 box('green', 0, 2.5, 0, 12, 1, 8, {skin: {top: 'lining'}})
 box('green', 0, 3.5, -5, 14, 3, 2)
 box('cabinet', 0, 6.5, 5.5, 14, 9, 1, {skin: {front: 'lining'}})
 for (const s of sides) box('cabinet', s * 7.5, 6.5, 0, 1, 9, 8, {skin: {[s < 0 ? 'right' : 'left']: 'lining'}})
 band('gold', 11, 18, 1, 14, 2)
 box('gold:2', 0, 1.2, -6.5, 9, 1, 2)
 // The window: a gold sill, a lintel and two bars in front of the reels.
 box('gold', 0, 5.5, -6, 14, 1, 2)
 box('gold:2', 0, 11, -5.75, 14, 1, 1)
 for (const s of sides) box('gold', s * 2.5, 8.5, -6.2, 1, 5, 1)
 // The payout tray.
 band('gold', 0, 12, 2, 4, 1, {z: -9.5})
 box('coins', 0, .6, -9.5, 10, 1, 2)
 // The hoard lies behind the deck that covers the reels.
 box('green', 0, 11.4, -2.5, 14, 1, 5, {skin: {top: 'felt:3'}})
 box('coins', 0, 6, 3, 14, 7, 4)
 box('coins', -2, 9.8, 3, 7, 1, 3)
 // The lever housing.
 box('gold', 9, 6, 0, 2, 4, 4)
 box('green:4', 10.5, 6, 0, 1, 3, 3)

 // Eight-sided drums turn freely between the sill, the deck and the hoard.
 for (const {name, x} of reels) {
  bone(name, x, 8, -2.7)
  for (const [h, d] of [[5, 3], [3, 5]]) box('reel_side', x, 8, -2.7, 4, h, d, {skin: {front: 'reel:gem', top: 'reel:seven', back: 'reel:clover', bottom: 'reel:coin'}})
 }
 bone('lever', 11.5, 6, 0)
 box('gold:4', 11.5, 6, 0, 1, 2, 2)
 box('steel:4', 11.5, 9.3, 0, 1, 6, 1)
 box('ball', 11.5, 13.5, 0, 3, 3, 3)
 box('ball', 11.5, 13.5, 0, 4, 2, 2)
 box('ball', 11.5, 13.5, 0, 2, 4, 2)
 box('ball', 11.5, 13.5, 0, 2, 2, 4)
 for (const {name, x} of tokens) {
  bone(name, x, 1.6, -9.5)
  box('coin', x, 1.6, -9.5, 2, 1, 2)
 }

 // A round plate in front of the sill, so it can turn with the key.
 lock(0, 4.25, -8)
 disc('plate', 0, 4.25, -8, 4, {axis: 'z', deep: 2, cut: 1})

 lid(12, 7)
 band('gold', 12, 18, 1, 14, 2, {inside: 'lining'})
 for (let i = -2; i <= 2; i++) {
  const turn = {roll: -i * arch.step, about: [0, arch.y, 0]}
  box('green', 0, arch.y + 9, 0, 5, 2, i % 2 ? 9 : 10, {...turn, skin: {bottom: 'lining'}})
  for (const s of sides) box('gold', 0, arch.y + 9.5, s * (i % 2 ? 5.9 : 5.6), 5, 2, 2, turn)
 }
 for (const s of sides) {
  box('green:2', 0, 14, s * 5.1, 14, 2, 1)
  box('green:2', 0, 15.5, s * 5.1, 10, 1, 1)
 }
 box('clover', 0, 15.25, 0, 12, 1, 10)
 box('sign', 0, 13.5, -7.5, 13, 5, 1)
 spot('fx_sign', 0, 14, -8.5)
 for (const {name, i, x, y, degrees} of bulbs) {
  bone(name, x * 11, arch.y + y * 11, -6.3, 'lid')
  box(i % 2 ? 'bulb' : 'glow:ember:4', x * 11, arch.y + y * 11, -6.3, 2, 2, 2, {roll: -degrees})
 }

 // The treasure fans out from its own slot: dice to the left, emerald in the middle, seven and coins to the right.
 loot('emerald', -1.4, 13, 2.3, [0, 17.4, -3], {delay: .18, time: .75, turns: 1, toss: 1.6, grow: 1.2, amp: .5, swing: 14})
 box('cut:4', -1.4, 14.2, 2.3, 4, 1, 3)
 box('cut:3', -1.4, 13.2, 2.3, 6, 1, 4)
 box('cut:2', -1.4, 12.2, 2.3, 4, 1, 3)
 box('cut:1', -1.4, 11.2, 2.3, 2, 1, 2)
 loot('seven', 4, 12.9, -1.9, [6.1, 23.9, -.3], {delay: 0, time: .75, turns: 0, toss: 1.2, grow: 1.15, amp: .45, phase: .15, swing: 12, tilt: [-86, 0, -6]})
 box('lucky', 4, 12.9, .1, 5, 1, 2)
 box('lucky', 5, 12.65, -1.6, 2, 1, 3, {yaw: 28})
 box('lucky', 3.9, 12.9, -3.6, 2, 1, 3, {yaw: 14})
 loot('stack', 4.6, 10.7, 2.7, [9, 17.3, -3.4], {delay: .3, time: .75, turns: 1, toss: 1.4, grow: 1.15, amp: .4, phase: .4, swing: 14, tilt: [14, 0, -10]})
 for (const [i, shift] of [0, .3, -.3].entries()) disc(i % 2 ? 'gold:2' : 'gold:4', 4.6 + shift, 9.7 + i, 2.7 - shift, 4, {deep: 1, cut: 1})
 for (const [name, x, to, options] of [
  ['die_low', -5, [-9, 16, -3], {delay: .12, phase: .6, tilt: [16, 24, 8]}],
  ['die_high', -1.2, [-6.4, 22.6, -1.5], {delay: .05, phase: .85, tilt: [20, -28, -14]}]
 ]) {
  loot(name, x, 13.3, -2.8, to, {time: .75, turns: 1, toss: 1.8, grow: 1.15, amp: .5, swing: 18, ...options})
  box('die', x, 13.3, -2.8, 3, 3, 3)
 }
 topper(0, 27, 0, {to: [0, 35, -1], hover: .7, sway: 22, grow: 1.1})
 star(box, 27)
}
// Four long points, four short ones and a cut stone.
function star(box, y) {
 for (let i = 0; i < 4; i++) {
  const long = {roll: i * 90, about: [0, y, 0]}, short = {roll: 45 + i * 90, about: [0, y, 0]}
  box('gold:4', 0, y + 2.5, 0, 3, 1, 2, long)
  box('gold:4', 0, y + 4, 0, 2, 2, 2, long)
  box('gold:5', 0, y + 6, 0, 1, 2, 1, long)
  box('gold:3', 0, y + 3, 0, 2, 2, 1, short)
  box('gold:4', 0, y + 4.5, 0, 1, 1, 1, short)
 }
 box('gem:aurora', 0, y, 0, 4, 4, 3)
}

export function key({box, disc}) {
 for (const x of sides) for (const y of sides) disc('gold:4', x * 2, -4.5 + y * 2, 0, 4, {axis: 'z', deep: 2, cut: 1})
 box('gem:aurora', 0, -4.5, 0, 3, 3, 3, {roll: 45})
 box('gold:4', 0, .5, 0, 3, 1, 3)
 box('green:4', 0, 1.5, 0, 2, 1, 2)
 box('gold:4', 0, 5, 0, 2, 6, 1)
 box('gold:4', 2, 7, 0, 2, 2, 1)
 box('gold:4', 2, 4.5, 0, 2, 1, 1)
}
export const icon = {
 keys: {g: 'f3b83e', G: 'fcd96c', d: 'ae661a', w: 'fff3ae', e: green[4], E: green[6], q: green[2]},
 rows: `
................
..GG.GG.........
.GwgGwgg........
.GggGggd........
..GgEegd........
.GGEeeqgg.......
.Gwgeqggd.......
.Gggdggd........
..gd.dGe........
.......eGg......
........gGg.....
.........gGgGg..
..........gGgd..
.........GggGg..
..........d.gd..
................`
}

const {slam} = beats
// Odd and even bulbs hop in turn while the chest is open.
const chase = (p, t, k = 1) => {
 for (const {name, i, x, y} of bulbs) {
  const hopUp = .5 * k * (.5 - .5 * Math.cos(2 * Math.PI * (t / .8 + i / 2)))
  p.move(name, hopUp * x, hopUp * y)
 }
}
export const motion = {
 lid: {stop: .52, over: 2.6, rebound: 2.6},
 fx: {},
 // The bulbs hop in turn along the arch while the lever ball trembles.
 idle(p, t) {
  for (const {name, i, x, y} of bulbs) {
   const k = bump(t, .2 + i * .22, .55 + i * .22)
   p.move(name, .7 * k * x, .7 * k * y)
  }
  p.turn('lever', 5 * ring(t, 2.1, 5, 5) * (1 - ramp(t, 2.9, 3.2)))
 },
 unlock(p, t) {
  p.turn('lever', -78 * ease(ramp(t, .86, 1.08)) * (1 - back(ramp(t, 1.2, 1.5), 1.4)))
  // The falling lever starts the reels. They stop from left to right with a small kick.
  for (const {name, turns, start, stop} of reels) p.turn(name, -360 * turns * ease(ramp(t, start, stop)) - 7 * bump(t, stop - .04, stop + .12) * (stop < 1.5))
  for (const {name, i, x, y} of bulbs) {
   const k = bump(t, 1.1 + Math.abs(i - 3) * .06, 1.34 + Math.abs(i - 3) * .06)
   p.move(name, .9 * k * x, .9 * k * y)
  }
 },
 open(p, t) {
  // The middle token lands under the lock, so only the outer two bounce.
  for (const {name, x, wait} of tokens) {
   const u = ramp(t, .3 + wait, .95 + wait)
   p.move(name, Math.sign(x) * .6 * Math.sin(Math.PI * u), 7 * hop(u) + (Math.abs(x) > 2 ? .8 : 0) * bump(t, .95 + wait, 1.15 + wait), -1.5 * Math.sin(Math.PI * u))
   p.turn(name, 720 * u)
  }
  chase(p, t, ease(ramp(t, 1, 1.6)))
 },
 opened(p, t) {
  chase(p, t)
 },
 close(p, t) {
  chase(p, t, 1 - ease(ramp(t, 0, .4)))
  p.turn('lever', -16 * bump(t, slam, slam + .3))
 },
 hit(p, t) {
  p.turn('lever', -14 * ring(t, .02, 4, 8) * (1 - ramp(t, .36, .5)))
 }
}
