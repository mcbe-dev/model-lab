import {sides, hand} from '../kit.mjs'
import {metal, noise, pick, rim, stamp} from '../brushes.mjs'
import {ramp, back, bump, ease, slow, wave, ring} from '../curves.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'void_hollow', color: '#272136', spot: '#ca39ec',
 story: 'Someone buried this casket to keep it from looking around. It has blinked at every digger since.',
 loot: 'a rift crystal cluster, an eye gem, a pewter chalice and a horned void skull', top: 'a tall rift crystal with three shards in orbit',
 key: {name: 'Rift Key', about: 'A slit eye in dark metal. The casket opens for whoever stares back.'}
}
// Ramps of the Hollow: basalt, beam metal, dusty enamel and horn. Ivory stays on tips and corners.
export const tones = {
 rock: list('0c0a14 151120 1e1829 272136 342a46 463655'),
 beam: list('181421 221b2d 30273f 413452 5a486e 7b6788'),
 enamel: list('32173d 51265d 6a3579 824596 a562bb c78ad6'),
 bone: list('3a2e4a 5b4a6c 82708f a491a9 c3afba dccdd3'),
 horn: list('815975 a87a92 cfa49f e9cbbb fff1cf fffbea'),
 coin: list('1f1230 3c2154 5c3580 8350a8 ad7ccc d8b4ea f1dcf8'),
 pewter: list('41365a 5d4f7b 7c6d9c 9d90bb bfb4d6 dfd6ec'),
 quartz: list('3a1250 5a1f78 7c2f9e 9d48c0 c077dc e2b2f2')
}
// The magenta light of the Watcher's eye.
export const glow = {rift: list('872798 a633bd ca39ec ec55ff fc97ff ffdcff')}
const {rock, beam, enamel, bone, horn, pewter, quartz} = tones, {rift} = glow
const pupil = '080411'

// Beams stay calm: crisp light upper edges, dark lower edges and few flecks.
const hewn = (tones, base, f) => {
 const {x, y, W, H, side} = f, n = noise(x, y, f, side)
 const fleck = n > .82 ? 1 : n < .14 ? -1 : 0
 // Thin trims and undersides show the joints of the planks.
 const joint = (x + (y >> 1) * 3) % 6 < 2 ? 1 : 0
 if (side === 5) return pick(tones, base - 1 - joint)
 if (side === 4) return pick(tones, base + 1 + (H === 1 ? 1 - joint : x === 0 || y === H - 1 ? 1 : fleck))
 if (H === 1) return pick(tones, base + 2 - joint)
 return pick(tones, y === 0 ? base + 2 : y === H - 1 && H > 2 ? base - 1 : base + fleck - (x === W - 1 && W > 4 ? 1 : 0))
}
// The rift broke through the back wall.
const fissure = `
.........kbq
.kq....kqmbk
kbmqkkqmlmk.
.kqmlmmbk...
..kbqkkk....`

export const styles = {
 rock: (f, base = 2) => metal(rock, base, f),
 beam: (f, base = 2) => hewn(beam, base, f),
 bone: (f, base = 3) => metal(bone, base, f),
 horn: (f, base = 3) => metal(horn, base, f),
 enamel: (f, base = 3) => metal(enamel, base, f),
 // Violet plates with a dark seam and one ivory pin per corner.
 plate(f, base = 3) {
  const edge = rim(f)
  if (edge === 1 && f.W > 6 && f.H > 4) {
   if (Math.min(f.x, f.W - 1 - f.x) === 1 && Math.min(f.y, f.H - 1 - f.y) === 1) return horn[3]
   return enamel[f.y === 1 || f.x === 1 ? 1 : 2]
  }
  return metal(enamel, base, f)
 },
 // Basalt split by a glowing vein.
 vein: f => f.side === 3 && stamp(f, fissure, {k: rock[0], b: quartz[1], m: quartz[3], l: rift[3], q: quartz[2]}) || metal(rock, 2, f),
 // The lid rim carries a matte vein with one spark on each side of the middle.
 girder(f) {
  const X = Math.abs(f.x + .5 - f.W / 2) / f.W
  if (f.side > 3 || f.W < 8 || f.y !== 1 || X > .34 || X < .1) return hewn(beam, 2, f)
  return X < .16 ? rift[2] : quartz[X < .22 ? 3 : X < .28 ? 2 : 1]
 },
 // The socket: a beveled basalt frame around darkness.
 socket(f) {
  if (f.side !== 1) return metal(beam, 2, f)
  if (rim(f) === 0) return pick(beam, f.y === 0 || f.x === 0 ? 4 : 3)
  return rock[(f.x + f.y) % 2]
 },
 // Square rings of light around a slit pupil, which is the keyhole.
 iris(f) {
  if (f.side !== 1) return metal(beam, 1, f)
  const X = Math.abs(f.x + .5 - f.W / 2), Y = Math.abs(f.y + .5 - f.H / 2), edge = rim(f), lit = f.x + f.y < (f.W + f.H) / 2 - 1
  if (X < 1 && Y < f.H / 2 - 1) return pupil
  if (f.x === 1 && f.y === 1) return rift[5]
  return pick(rift, edge === 0 ? lit ? 2 : 1 : lit ? 4 : 3)
 },
 eyelid(f, up = 1) {
  if (f.side === 3) return rock[rim(f) === 0 ? 2 : 1]
  if (f.side === 1 && f.y === (up ? f.H - 1 : 0)) return beam[1]
  return metal(enamel, 3, f)
 },
 // Old stone inside, with a violet breath near the bottom.
 lining(f) {
  const n = noise(f.x, f.y, f, f.side + 4, 3), deep = f.side < 4 ? f.y / f.H : .5
  return pick(list('0c0a14 150f20 20162e 2e1c42 40235a'), 1.4 + 1.6 * deep + (n > .7 ? .8 : n < .25 ? -.8 : 0))
 },
 // A matte rune circle on the inside of the lid. Only the slit eye at its center burns.
 rune(f) {
  if (f.side !== 5) return metal(rock, 1, f)
  const dx = f.x + .5 - f.W / 2, dy = f.y + .5 - f.H / 2, X = Math.abs(dx), Y = Math.abs(dy), r = Math.hypot(dx, dy)
  if (X < 1 && Y < 2) return rift[Y < 1 ? 5 : 3]
  if (Math.abs(X + Y - 3) < .6) return quartz[4]
  if (Math.abs(r - 4.45) < .55) return quartz[X < 1 || Y < 1 || Math.abs(X - Y) < 1 ? 4 : 2]
  if (Y < 1 && (X > 5 && X < 7)) return quartz[1]
  if (r < 4) return rock[0]
  return pick(rock, 2 + (noise(f.x, f.y, f) > .7 ? 1 : 0) - (rim(f) === 0 ? 1 : 0))
 },
 // A ridge runs down the middle of every plane: light on its left, matte violet on its right.
 crystal(f, base = 2) {
  const {x, y, W, H, side} = f, dx = x + .5 - W / 2
  if (side === 4) return pick(rift, base + (x + y < (W + H) / 2 - 1 ? 1 : 0))
  if (side === 5) return quartz[rim(f) === 0 ? 1 : 2]
  const low = H > 2 && y > H * .6 ? 1 : 0
  if (Math.abs(dx) < .6 && W % 2) return pick(rift, base + 1 - low)
  if (dx > 0) return quartz[(dx > 1.6 ? 1 : 2) + (base > 1 ? 1 : 0) - low]
  if (W > 4 && x === 1 && y < 2) return rift[4 + y % 2]
  return pick(rift, base - low - (dx < -1.6 ? 1 : 0))
 },
 // Matte crystal: light left plane, dark right plane. Only the tip glows.
 shard(f) {
  if (f.side === 5) return quartz[1]
  if (f.H === 1 || f.y === 0 && f.W === 1 || f.side === 4 && f.W === 1) return rift[f.side === 4 ? 4 : 3]
  if (f.side === 4) return quartz[5]
  return f.x < f.W / 2 ? quartz[f.y === 0 ? 5 : 4] : quartz[f.y === f.H - 1 ? 2 : 3]
 },
 // A round pupil in a ring of light.
 gem(f) {
  if (f.side !== 1) return enamel[rim(f) === 0 ? 2 : 1]
  if (f.x === 1 && f.y === 1) return rift[5]
  if (rim(f) > 0) return pupil
  return rift[f.x + f.y < 3 ? 4 : 2]
 },
 pewter: (f, base = 3) => metal(pewter, base, f),
 // A bright lip and one spark in the middle of the belt.
 cup(f) {
  if (f.side > 3) return pewter[f.x === 0 || f.y === f.H - 1 ? 5 : 4]
  if (f.y === 0) return pewter[f.x < 2 ? 5 : 4]
  return f.W > 3 && Math.abs(f.x + .5 - f.W / 2) < 1 ? rift[3] : enamel[f.x === 0 ? 5 : 4]
 },
 // Dark horns with an ivory point, like the ones on the lid.
 spike: f => f.side === 4 || f.y === 0 ? horn[4] : beam[f.side === 2 ? 3 : 4],
 // Two deep sockets with a light at the bottom of each, and a nose.
 face(f) {
  if (f.side !== 1) return metal(bone, 3, f)
  const X = Math.abs(f.x + .5 - f.W / 2)
  if (f.y > 0 && f.y < 3 && X > .6 && X < 2.6) return f.y === 2 && X < 1.6 ? rift[3] : pupil
  if (f.y === 3 && X < .6) return bone[0]
  return metal(bone, 4, f)
 },
 teeth: f => f.side === 1 ? f.x % 2 ? bone[0] : bone[5] : metal(bone, 2, f)
}

const slopeAngle = 29.7
export function model({box, bone, band, tub, ring, disc, crystal, spot, spin, lid, lock, loot, topper}) {
 // Basalt walls between square beams, on four clawed feet.
 for (const s of sides) for (const z of sides) {
  box('beam', s * 7.5, 1.75, z * 5.5, 4, 3, 4)
  for (const x of [6.4, 8.6]) box('bone:2', s * x, .5, z * 7.9, 1, 1, 2)
  box('bone:2', s * 9.9, .5, z * 5.5, 2, 1, 1)
 }
 tub('rock', 2, 16, 8, 12, {inside: 'lining', top: 'beam:2'})
 band('beam', 2, 18, 2, 14, 1)
 for (const s of sides) for (const z of sides) box('beam', s * 7.5, 6.5, z * 5.5, 3, 5, 3)
 band('beam', 9, 18, 1, 14, 1)
 for (const s of sides) box('plate', s * 8, 6.5, 0, 1, 5, 8)
 box('vein', 0, 6.5, 6.3, 12, 5, 1)
 box('coins:coin:rift', 0, 5, 0, 12, 4, 8)
 box('coins:coin:rift', -.5, 7.5, .2, 8, 1, 6)

 // The eye lock: a dark socket with an ivory cap on each corner.
 box('socket', 0, 6, -7, 10, 8, 2)
 for (const s of sides) for (const y of [2, 10]) box('horn', s * 5, y, -8, 1, 1, 1)
 for (const s of sides) {
  bone('handle_' + hand(s), s * 9.5, 8, 0)
  for (const z of [-2.5, 2.5]) box('beam:4', s * 9.2, 7, z, 1, 3, 1)
  box('beam:4', s * 9.2, 5, 0, 1, 1, 6)
 }
 lock(0, 6, -8)
 box('iris', 0, 6, -8, 6, 6, 1)
 // Both eyelids fold on the socket frame. At zero pitch they would meet over the pupil.
 bone('eyelid_upper', 0, 9.2, -8.8)
 box('eyelid', 0, 7.7, -9.1, 8, 3, 1, {pitch: 84, about: [0, 9.2, -8.8]})
 bone('eyelid_lower', 0, 2.8, -8.8)
 box('eyelid:0', 0, 4.3, -9.1, 8, 3, 1, {pitch: -100, about: [0, 2.8, -8.8]})

 // A gabled coffin lid with violet slopes and a basalt ridge.
 lid(10, 7)
 band('girder', 10, 18, 3, 14, 2, {inside: 'lining'})
 box('rock', 0, 13.5, 0, 14, 1, 10, {skin: {bottom: 'rune'}})
 box('rock', 0, 14.5, 0, 14, 1, 6)
 box('rock', 0, 15.5, 0, 14, 1, 3)
 // Slabs lean from the eaves to a ridge line at y 17. \`raise\` lifts one above the others.
 const slope = (paint, x, w, thick, raise, s) => {
  const down = thick / 2 - raise
  box(paint, x, 17 - 4.3 * .496 - .868 * down, s * (4.3 * .868 - .496 * down), w, thick, 7, {pitch: s * slopeAngle})
 }
 for (const s of sides) {
  slope('plate:2', 0, 11, 1, 0, s)
  for (const x of sides) slope('beam', x * 6.5, 2, 2, .5, s)
 }
 box('beam', 0, 17, 0, 16, 2, 3)
 for (const s of sides) box('crystal', s * 7.2, 14.3, 0, 1, 2, 2, {pitch: 45})
 // Horns sweep out of the four corners and curl back up to small ivory points.
 for (const s of sides) for (const z of sides) {
  const x = s * 8.3, Z = z * 5.6
  box('beam:3', x, 14, Z, 2, 3, 2, {roll: -s * 30})
  box('beam:3', x + s * 1.1, 16.3, Z, 2, 2, 2, {roll: -s * 4})
  box('beam:4', x + s * 1, 18, Z, 1, 2, 1, {roll: s * 16})
  box('horn', x + s * .5, 19.4, Z, 1, 1, 1, {roll: s * 28})
 }

 // Skull and eye rest at the back and rise first. Cluster and chalice follow from the front.
 // They hover in the four corners around the rune, so its eye looks out between them.
 loot('skull', -3.4, 9.6, 2.3, [-7.4, 21.8, 0], {delay: 0, time: .75, turns: 1, toss: 1.2, grow: 1.08, amp: .4, phase: 0, swing: 10})
 box('face', -3.4, 9.2, 2.3, 7, 4, 4)
 box('bone:4', -3.4, 11.6, 2.5, 5, 1, 3)
 box('teeth', -3.4, 6.7, 2, 5, 1, 3)
 for (const s of sides) box('spike', -3.4 + s * 2.8, 11.8, 2.3, 1, 2, 1, {roll: -s * 14})
 loot('eye_gem', 3.6, 9.4, 2.8, [7.4, 22, .4], {delay: .12, time: .75, turns: 1, toss: 1.2, grow: 1.1, amp: .45, phase: .3, swing: 16})
 disc('horn:4', 3.6, 9.4, 3.1, 6, {axis: 'z', deep: 3, cut: 1})
 box('gem', 3.6, 9.4, 1.1, 4, 4, 1)
 loot('cluster', -3.6, 9, -2.6, [-6.4, 14.8, -2.6], {delay: .24, time: .7, turns: 1, toss: 1, grow: 1.12, amp: .35, phase: .55, swing: 10})
 box('pewter:2', -3.6, 7.3, -2.6, 5, 2, 4)
 crystal('shard', -3.6, 8, -2.4, 2, 3)
 crystal('shard', -5.1, 8, -2.7, 1, 3, {roll: 22})
 crystal('shard', -2.1, 8, -2.9, 1, 2, {roll: -26})
 loot('chalice', 3.6, 9.2, -2.3, [6.8, 13.9, -3.4], {delay: .36, time: .7, turns: 0, toss: 1, grow: 1.12, amp: .4, phase: .8, swing: 12, tilt: [-12, 0, -7]})
 box('pewter', 3.6, 6.75, -2.3, 3, 1, 3)
 box('pewter:4', 3.6, 8.25, -2.3, 1, 2, 1)
 box('pewter:2', 3.6, 9.75, -2.3, 3, 1, 3)
 band('cup', 10.25, 5, 2, 5, 1, {x: 3.6, z: -2.3})
 box('glow:rift:3', 3.6, 10.8, -2.3, 3, 1, 3)

 // One tall crystal floats over the ridge while three shards circle it.
 topper(0, 25.5, 0, {to: [0, 33, -1], hover: .7, sway: 22, grow: 1.1})
 box('crystal', 0, 25.5, 0, 5, 4, 5)
 for (const up of sides) for (const i of [1, 2, 3, 4]) box(up > 0 ? 'crystal:2' : 'crystal:1', 0, 25.5 + up * (1.5 + i), 0, 5 - i, 1, 5 - i)
 bone('shards', 0, 25.5, 0, 'topper')
 for (const i of [0, 1, 2]) {
  const a = i * 2 * Math.PI / 3 + .5, x = 6 * Math.sin(a), z = -6 * Math.cos(a), y = 25.5 + [1.6, -1.6, .2][i], yaw = -i * 120 - 28
  box('shard', x, y, z, 2, 2, 2, {yaw})
  box('shard', x, y + 1.5, z, 1, 1, 1, {yaw})
  box('shard', x, y - 1.5, z, 1, 1, 1, {yaw})
 }
 spin('y', 1)
 spot('fx_crystal', 0, 21, 0)
}

export function key({box, disc, ring}) {
 // A slit eye for a bow, with two short lids and one ivory point.
 ring('beam:4', 0, -3.8, 0, 3.4, {axis: 'z', thick: 1, deep: 2})
 disc('glow:rift:3', 0, -3.8, 0, 5, {axis: 'z', deep: 1, cut: 1})
 box('rock:0', 0, -3.8, 0, 1, 4, 2)
 box('horn', 0, -7.9, 0, 1, 1, 1)
 box('enamel:4', 0, .5, 0, 3, 1, 3)
 box('beam:4', 0, 3.5, 0, 2, 5, 2)
 box('enamel:4', 2, 5, 0, 2, 2, 1)
 box('enamel:4', 2, 2.5, 0, 2, 1, 1)
}
export const icon = {
 keys: {d: beam[2], D: beam[4], L: beam[5], v: 'ca39ec', V: 'fc97ff', w: 'ffdcff', p: pupil, e: enamel[3], E: enamel[4], i: horn[4]},
 rows: `
................
.i..............
..LLLL..........
.LDvvDd.........
.LvwVpvd........
.LvVpvvd........
.DvpVvvd........
..dvvvdE........
...dddEeE.......
......eEDL......
.......dDDL.....
........dDDLE...
.........dDeE...
..........dDL.E.
...........dDeE.
............d...`
}

const {click, slam} = beats
// Both eyelids answer together: a positive angle opens the eye wide, a negative one shuts it.
const gaze = (p, k) => {
 p.turn('eyelid_upper', k > 0 ? 34 * k : 84 * k)
 p.turn('eyelid_lower', k > 0 ? -34 * k : -100 * k)
}
export const motion = {
 lid: {stop: .52, over: 2.6, rebound: 2.6},
 fx: {
  idle: [[.7, 'static', 'fx_crystal'], [2.4, 'static', 'fx_crystal']],
  unlock: [[beats.seat, 'static', 'fx_lock'], [click, 'static', 'fx_lock'], [click + .05, 'spark', 'fx_lock']],
  opened: [[.3, 'static', 'fx_mouth_left'], [1.1, 'static', 'fx_mouth_right'], [1.9, 'static', 'fx_mouth'], [2.6, 'static', 'fx_mouth_left']]
 },
 // The eye glances to both sides, then blinks twice.
 idle(p, t) {
  p.move('lock', .55 * (ease(ramp(t, .5, .65)) - 2 * ease(ramp(t, 1.15, 1.3)) + ease(ramp(t, 1.8, 1.95))))
  gaze(p, -bump(t, 1.75, 2) - bump(t, 2.05, 2.3))
 },
 unlock(p, t) {
  gaze(p, back(ramp(t, .22, .56), 1.8))
 },
 open(p, t) {
  gaze(p, 1 + .2 * ring(t, .1, 3, 5) * (1 - ramp(t, 1.3, 1.6)))
 },
 opened(p, t, u) {
  gaze(p, 1 + .12 * wave(u, 2))
 },
 close(p, t) {
  gaze(p, 1 - slow(ramp(t, .2, slam)) - bump(t, slam - .04, slam + .3))
 },
 hit(p, t) {
  gaze(p, -bump(t, 0, .4))
 }
}
