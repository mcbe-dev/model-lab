import {sides, hand} from '../kit.mjs'
import {ramps, facet, metal, noise, pick, polish, rim, stamp} from '../brushes.mjs'
import {bump, wave} from '../curves.mjs'

const list = text => text.split(' ')
const {gold} = ramps
export const info = {
 theme: 'treasure_trove', color: '#8e1f33', spot: '#f3b83e',
 story: 'The crown jewels travel in this casket. The crown never sleeps inside: it floats above the lid and keeps watch.',
 loot: 'a scepter, a globus cruciger, a signet ring, a sealed charter and coins', top: 'a jeweled crown with pearl points, a velvet cap and two arches',
 key: {name: 'Royal Key', depth: 5, about: 'A small gold crown with a ruby. Only one was ever struck.'}
}
export const tones = {
 crimson: list('2b0a12 4a101c 6b1626 8e1f33 b03146 cf5263'),
 purple: list('1b0c2a 2d1543 43205e 5c2e7b 784497 9861b2'),
 ermine: list('9c8f8c c2b6ac ddd2c5 efe7da fbf6ec ffffff'),
 ruby: list('4c0716 7c0e25 b31c38 dc3c54 f27d88 ffd3d0'),
 sapphire: list('111d57 1b2f85 2a4bb4 4672da 82a5f0 d3e2ff'),
 emerald: list('07402c 0d6242 18895a 35b07a 77d6a5 d2f7e1'),
 paper: list('8a6a45 b8976a d8bd8d ecd9ae f8ecca fffbe8')
}
const {crimson, purple, ermine, ruby} = tones
const wrap = v => (v % 6 + 6) % 6
const crown = 'L..LL..L\ng..gg..g\ngggggggg\ngrgssgrg\ndddddddd'

export const styles = {
 velvet: (f, base = 3) => metal(crimson, base, f),
 // Diamond quilting: soft seams, a light upper left edge on every pad and a gold button where seams meet.
 quilt(f, base = 3) {
  if (f.side === 5 || Math.min(f.W, f.H) < 4) return metal(crimson, base, f)
  const cx = f.x - Math.floor(f.W / 2), cy = f.y - Math.floor(f.H / 2), a = wrap(cx + cy), b = wrap(cx - cy)
  if (a === 0 && b === 0) return gold[5]
  if (a === 0 || b === 0) return crimson[2]
  return pick(crimson, base + (a === 1 || b === 5 && a < 4 ? 1 : 0))
 },
 // Each quarter of the lid is one plump pad: a light crown, a dark seam along the straps.
 cushion(f) {
  if (f.side !== 4) return metal(crimson, 3, f)
  const dx = Math.abs(f.x + .5 - f.W / 2), dy = Math.abs(f.y + .5 - f.H / 2)
  if (dx < 2 || dy < 2) return crimson[2]
  if (dy < 3 && dx > 2.5 && dx < 5) return crimson[5]
  return crimson[rim(f) === 0 ? 3 : 4]
 },
 // Calm velvet behind the lock: a dark frame, a soft light from above.
 panel(f) {
  if (f.side !== 1) return metal(crimson, 2, f)
  return pick(crimson, f.y < 2 ? 1 : 2.6 - (f.y > f.H - 3 ? 1 : 0) + (noise(f.x, f.y, f) > .7 ? .5 : 0))
 },
 // White fur with black tails.
 fur(f) {
  const {x, y, W, H, side} = f
  if (side < 4 && W > 2) {
   const u = (x + (W % 4 >> 1) + 2) % 4, row = Math.floor((x + (W % 4 >> 1) + 2) / 4) % 2
   if (u === 1 && y === row) return '2a232c'
   if (u === 1 && y === row + 1) return '15111a'
  }
  const n = noise(x, y, f, side)
  return pick(ermine, 3.4 + (n > .6 ? 1 : n < .25 ? -1 : 0) + (side === 4 ? .6 : side === 5 ? -1.4 : y === H - 1 ? -1.6 : 0))
 },
 // Lion paws: dark slits part the toes.
 paw(f) {
  if (f.side === 1 && f.x % 2 && f.y > 0) return gold[1]
  return polish(gold, f.side === 1 && f.y === 0 ? 4 : 3, f)
 },
 // The keyhole sits in a glowing ruby: one even ring of light, brighter at the upper left.
 heart(f) {
  if (f.side !== 1) return polish(gold, 3, f)
  if (rim(f) > 0) return '1c0710'
  return pick(f.tones('rose'), f.x + f.y < 2 ? 4 : f.x + f.y > 4 ? 2 : 3)
 },
 gemstone: (f, tone = 'ruby') => facet(f.tones(tone), f),
 lining(f) {
  const n = noise(f.x, f.y, f, f.side + 4), deep = f.side < 4 ? f.y / f.H : f.side === 5 ? 0 : 1
  return pick(purple, 2.8 - 1.8 * deep + (n > .74 ? 1 : n < .24 ? -1 : 0))
 },
 // Purple silk with a gold cord and the crown monogram.
 monogram(f) {
  if (f.side !== 5) return metal(crimson, 3, f)
  if (rim(f) === 0) return gold[3]
  return stamp(f, crown, {L: gold[6], g: gold[4], d: gold[2], r: ruby[3], s: tones.sapphire[3]}) ?? pick(purple, 1 + (noise(f.x, f.y, f) > .75 ? 1 : 0))
 },
 // One link of the circlet, with a stone in the middle.
 circlet(f, tone) {
  if (f.side < 4 && f.W > 3 && f.y === 1 && (f.x === 1 || f.x === 2)) return pick(f.tones(tone), f.x === 1 ? 4 : 2)
  return polish(gold, 3, f)
 },
 pearl: f => pick(ermine, f.side === 5 ? 1 : f.side === 4 ? 5 : 4),
 parchment(f) {
  if (f.side === 0 || f.side === 2) return pick(tones.paper, rim(f) === 0 ? 4 : 1)
  return metal(tones.paper, 3, f)
 },
 fringe: f => f.side > 3 ? gold[2] : pick(f.y === 0 ? gold : crimson, f.y === 0 ? 5 : f.x % 2 ? 2 : 4)
}

export function model({bone, box, band, tub, spot, lid, lock, loot, topper}) {
 // Casket: quilted walls in a gold frame on four lion paws.
 for (const s of sides) for (const z of [-5.5, 5]) box('paw', s * 7, 1, z, 5, 2, 5)
 tub('panel', 2, 16, 8, 12, {inside: 'lining', top: 'gold:4', back: 'quilt', side: 'quilt'})
 band('gold:2', 2, 18, 1, 14, 1)
 band('gold', 9, 18, 1, 14, 1)
 // An inner lip closes the gap when the lid hops, so the loot stays a secret.
 band('velvet:2', 10, 14, 1, 10, 1, {inside: 'lining', top: 'gold:3'})
 for (const s of sides) for (const z of sides) {
  box('gold', s * 8, 6, z * 6, 2, 6, 2)
  box('gemstone:ruby', s * 8.4, 6, z * 6.4, 2, 2, 2)
 }
 box('coins:gold:ruby', 0, 5, 0, 12, 4, 8)
 box('coins:gold:sapphire', 1, 7.5, .5, 9, 1, 6)

 // The crest is a gold shield that narrows to a point below its glowing ruby.
 box('gold:4', 0, 8.5, -7.5, 8, 1, 1)
 box('gold:4', 0, 6, -7.4, 6, 4, 1)
 box('gold:4', 0, 3.5, -7.5, 4, 1, 1)
 box('gold:4', 0, 2.5, -7.6, 2, 1, 1)
 // One gold stud on each side keeps the velvet calm.
 for (const s of sides) box('gold:4', s * 5.5, 6, -6.2, 2, 2, 1)
 lock(0, 6, -8)
 box('heart', 0, 6, -8, 4, 4, 1)
 // Tassels hang under the fur.
 for (const s of sides) {
  bone('handle_' + hand(s), s * 9.5, 9, 0)
  box('gold:4', s * 9.6, 8, 0, 1, 2, 1)
  box('gold:4', s * 10, 6.5, 0, 2, 1, 2)
  box('fringe', s * 10, 4.5, 0, 2, 3, 2)
 }

 // Lid: a fur brim under a cushion with crossed gold bands.
 lid(10, 7)
 band('fur', 10, 20, 3, 15, 2, {z: -.5, inside: 'lining'})
 band('velvet:3', 13, 18, 2, 12, 2, {inside: 'lining', bottom: 'lining'})
 box('cushion', 0, 16, 0, 14, 2, 8, {skin: {bottom: 'monogram'}})
 // Each strap runs unbroken from the ruby over every step: the front one ends in the hasp, the side ones at the tassels.
 for (const s of sides) {
  box('gold', 0, 14.5, s * 5.5, 2, 2, 2)
  box('gold', s * 8.5, 14.5, 0, 2, 2, 2)
  box('gold', s * 9.4, 12.5, 0, 2, 2, 2)
 }
 box('gold', 0, 12.5, -7.25, 2, 2, 2)
 box('gold', 0, 13, 6.4, 2, 1, 1)
 box('gold', 0, 16.25, 0, 2, 2, 9)
 box('gold', 0, 16.35, 0, 15, 2, 2)
 box('gold:4', 0, 17.6, 0, 4, 1, 4)
 box('gemstone:ruby', 0, 18.2, 0, 2, 1, 2)
 bone('hasp', 0, 12.5, -8.5, 'lid')
 box('gold:4', 0, 11, -8.7, 4, 3, 1)

 // The regalia hover like a coat of arms: globus left, scepter right, ring above, charter below.
 // The scepter lies on top and leaves first, so nothing has to pass through it.
 loot('scepter', 0, 12.6, -2.4, [8.4, 19.6, -2], {delay: 0, time: .75, turns: 0, toss: 1, grow: 1.08, amp: .5, phase: .8, swing: 5, tilt: [0, 0, -98]})
 box('gold', 1.5, 12.6, -2.4, 8, 1, 1)
 box('gold:4', 5.6, 12.6, -2.4, 1, 2, 2)
 box('gold:4', -3, 12.6, -2.4, 1, 2, 2)
 box('gemstone:emerald', -5, 12.6, -2.4, 3, 3, 3)
 loot('globus', -3.4, 10.6, 1.4, [-8.2, 18, -1.5], {delay: .12, time: .75, turns: 1, toss: 1.4, grow: 1.12, amp: .6, phase: .3, orbit: 1})
 box('gemstone:sapphire', -3.4, 10.2, 1.4, 4, 4, 4)
 box('gold', -3.4, 10.2, 1.4, 5, 1, 5)
 box('gold', -3.4, 13, 1.4, 1, 2, 1)
 box('gold:4', -3.4, 13.3, 1.4, 3, 1, 1)
 loot('signet', 3.4, 11.3, 2.1, [0, 20.7, -1], {delay: .24, time: .75, turns: 1, toss: 1, grow: 1.12, amp: .4, phase: .62, swing: 16})
 for (const s of sides) box('gold', 3.4 + s * 2, 10.4, 2.1, 1, 3, 2)
 box('gold', 3.4, 8.4, 2.1, 3, 1, 2)
 box('gold:4', 3.4, 12.3, 2.1, 4, 1, 3)
 box('gemstone:ruby', 3.4, 13.5, 2.1, 3, 2, 2)
 loot('charter', 0, 9, -2.8, [0, 14.1, -3.4], {delay: .36, time: .7, turns: 0, toss: 1, grow: 1.12, amp: .4, swing: 7, tilt: [8, 0, -5]})
 box('parchment', 0, 9, -2.8, 8, 2, 2)
 for (const s of sides) box('gold:4', s * 4.5, 9, -2.8, 1, 1, 1)
 box('gemstone:ruby', 0, 9, -3.4, 2, 2, 1)

 // The crown: a jeweled circlet, eight pearl points, a velvet cap and two arches under an orb.
 topper(0, 25, 0, {to: [0, 32.4, -1], hover: .7, sway: 22, grow: 1.08})
 for (let i = 0; i < 8; i++) {
  const turn = {yaw: i * 45, about: [0, 22, 0]}, tall = i % 2 ? 2 : 3, y = 22 + i % 2 * .3
  box('circlet:' + (i % 2 ? 'sapphire' : 'ruby'), 0, y, -4.4, 4, 3, 1, turn)
  box('gold', 0, y + 2, -4.4, 2, 1, 1, turn)
  box('gold:4', 0, y + 1.5 + tall / 2, -4.65, 1, tall, 1, turn)
  box('pearl', 0, y + 2 + tall, -4.65, 1, 1, 1, {...turn, puff: .3})
 }
 box('velvet:3', 0, 23.5, 0, 6, 3, 6)
 box('velvet:4', 0, 25.5, 0, 4, 1, 4)
 for (const s of sides) {
  box('gold:4', s * 3.5, 24.5, 0, 1, 3, 1)
  box('gold:4', 0, 24.5, s * 3.5, 1, 3, 1)
 }
 box('gold:4', 0, 26.5, 0, 7, 1, 1)
 box('gold:4', 0, 26.5, 0, 1, 1, 7)
 box('gemstone:ruby', 0, 28, 0, 2, 2, 2)
 box('gold:4', 0, 30.4, 0, 1, 3, 1)
 box('gold:4', 0, 30.2, 0, 3, 1, 1)
 spot('fx_crown', 0, 22, -5)
}

export function key({box}) {
 // The bow is a crown whose points face away from the bit.
 box('gold:4', 0, -2, 0, 7, 2, 2)
 box('velvet:3', 0, -4, 0, 5, 2, 1)
 for (const s of sides) {
  box('gold:4', s * 3, -4.5, 0, 1, 3, 1)
  box('pearl', s * 3, -6.5, 0, 1, 1, 1, {puff: .25})
 }
 box('gold', 0, -4.5, 0, 2, 3, 2)
 box('pearl', 0, -6.6, 0, 1, 1, 1, {puff: .3})
 box('gemstone:ruby', 0, -2.3, 0, 2, 2, 3)
 box('gold:4', 0, -.5, 0, 3, 1, 3)
 box('gold:4', 0, 3.5, 0, 2, 7, 1)
 box('gold:4', 2, 6, 0, 2, 2, 1)
 box('gold:4', 2, 3.5, 0, 2, 1, 1)
}
export const icon = {
 keys: {L: gold[6], g: gold[4], G: gold[5], d: gold[2], p: ermine[4], v: crimson[3], s: tones.sapphire[3], r: ruby[4], R: ruby[2]},
 rows: `
................
.p...p...p......
.G...G...d......
.Gv.vGv.vd......
.GgvgGgvgd......
.GsgrrRgsd......
.GggrRRggd......
..ddddddd.......
......Ggd.......
.......Ggd......
........Ggd.....
.........Ggd.G..
..........GggGd.
...........Ggd..
..........GdGgd.
...........d.d..`
}

export const motion = {
 lid: {stop: .5, over: 2.6, rebound: 1.6},
 fx: {idle: [[.6, 'spark', 'fx_crown'], [2.2, 'spark', 'fx_crown']]},
 // The tassels sway out of step while the crown bobs.
 idle(p, t, u) {
  for (const s of sides) p.turn('handle_' + hand(s), 7 * wave(u, 2) * (s < 0 ? 1 : -1), 0, s * 5 * bump(u, 0, 1))
 }
}
