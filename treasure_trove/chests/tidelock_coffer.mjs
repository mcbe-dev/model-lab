import {sides, hand} from '../kit.mjs'
import {metal, noise, pick, rim, reach, rivet, shine, slant, stamp} from '../brushes.mjs'
import {mix, ramp, back, bump, ease, slow, wave, ring} from '../curves.mjs'
import {beats} from '../motion.mjs'
import {compose, spun} from '../rig.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'brinebound', color: '#2f6f64', spot: '#c46a34',
 story: 'Salvagers sank it on purpose and marked the spot on the chart inside its lid. The scallop on top keeps the watch.',
 loot: 'a great conch, a golden goblet, a string of pearls and a sea king\'s trident', top: 'a coral scallop that opens around a glowing pearl',
 key: {name: 'Tidelock Key', about: 'A copper anchor with a bead of deep water in its crown.'}
}
export const tones = {
 reef: list('17343e 205052 31746b 509b7d 83c697 b5e1a5'),
 copper: list('542932 884134 b85a30 d06a34 e78039 ffb652 ffe195'),
 rose: list('741d40 a72449 d83356 f95266 ff8076 ffc497'),
 blush: list('a7364e cd5258 ee786b ffab80 ffd298 fff8d3'),
 dark: list('0d121f 121d27 192937 283943 384856 536364'),
 cream: list('8a5051 b37952 d7a871 f4d69c fff1c6 fffff3'),
 rope: list('422535 673937 96533c b98a58 d7a871 f4d69c')
}
const {reef, copper, rose, blush, dark, cream, rope} = tones

// The chart in the lid: a compass rose between a green coast and the dotted course to the wreck.
const chart = `
gg.....n...rr
ggg....n....r
gg....dnk...t
g..t..dnk..t.
...kkkkoddddt
g.t...kdd....
gg.t..kdd..g.
gg..t..d..ggg
ggg....d...gg
gg.........gg`
const inks = {g: reef[3], n: rose[2], d: dark[3], k: reef[1], o: copper[3], t: copper[1], r: rose[2]}

export const styles = {
 copper: (f, base = 2) => metal(copper, base, f),
 cream: (f, base = 3) => metal(cream, base, f),
 dark: (f, base = 2) => metal(dark, base, f),
 rose: (f, base = 2) => metal(rose, base, f),
 // Verdigris plate with a few warm spots where the copper still shows.
 hull(f, base = 2) {
  const worn = noise(f.x, f.y, f, f.side + 23)
  if (f.H === 1) return pick(reef, base + (f.x % 5 < 2 ? 2 : 1))
  return worn > .95 ? copper[f.y === 0 ? 3 : 2] : metal(reef, base, f)
 },
 plated: f => rivet(f, copper[5], reef[0]) ?? styles.hull(f),
 // Copper strap with a few bright rivets.
 strap(f, base = 2) {
  const flat = f.W >= f.H, long = Math.max(f.W, f.H), along = flat ? f.x : f.y, across = flat ? f.y : f.x
  const stud = f.side !== 5 && long > 4 && across === 0 && (long > 9 ? along % 5 === 1 : along === long >> 1)
  return stud ? copper[6] : metal(copper, base, f)
 },
 // The lid's belt: verdigris with copper studs.
 belt: f => f.side < 4 && f.y === 0 && f.x % 4 === 1 ? copper[5] : metal(reef, 1, f),
 // Thick glass over deep water, dark where it meets the rim.
 glass(f) {
  if (f.side !== 1) return metal(dark, 1, f)
  return shine(f.tones('aqua'), 4.6, f, .7)
 },
 keyplate(f) {
  if (f.side !== 1) return metal(copper, 3, f)
  const cx = f.x - (f.W - 1) / 2, cy = f.y - (f.H - 1) / 2
  if (Math.abs(cx) < 1 && Math.abs(cy) < 1.2) return dark[0]
  return pick(copper, 3 + (cx + cy < 0 ? 1 : 0))
 },
 cord: f => pick(rope, slant(f.x, f.side > 3 ? f.y : f.y + f.side, 1.5) ? 4 : 2),
 // The hold: tarred plates with a tide line of verdigris.
 lining(f) {
  const n = noise(f.x, f.y, f, f.side + 9)
  if (f.side < 4 && f.y === 2) return pick(reef, n > .5 ? 1 : 0)
  return pick(dark, (f.side < 4 ? 2.4 - 1.8 * f.y / f.H : 1) + (n > .7 ? .8 : n < .25 ? -.8 : 0))
 },
 chart(f) {
  if (f.side !== 5) return metal(dark, 1, f)
  return stamp(f, chart, inks) ?? pick(cream, 3 + (noise(f.x, f.y, f, 4) > .7 ? 1 : 0) - (rim(f) === 0 || noise(f.x, f.y, f, 4) < .2 ? 1 : 0))
 },
 // Scallop ribs: broad coral ridges over darker valleys, both pale at the lip.
 rib(f, valley = 0) {
  if (f.side > 3) return cream[valley ? 3 : 4]
  if (f.y === 0) return cream[valley ? 3 : 4]
  if (f.y === 1) return valley ? rose[3] : blush[3]
  return rose[(valley ? 1 : 3) - (f.y === 3 ? 1 : 0)]
 },
 nacre: (f, valley = 0) => valley ? blush[f.y === 0 ? 3 : f.y > 2 ? 0 : 1] : blush[f.y === 0 ? 5 : f.y > 2 ? 3 : 4],
 orb: f => pick(f.tones('aqua'), (f.side === 4 ? 4 : 3) + (f.x + f.y === 1 ? 1 : 0) - (f.x + f.y > (f.W + f.H) / 2 ? 1 : 0)),
 pearl: f => pick(cream, f.side === 5 ? 2 : f.x + f.y === 0 ? 5 : f.x + f.y > 1 ? 3 : 4),
 whorl: f => pick(blush, (f.side === 5 ? 1 : 2) + (f.x % 3 === 2 ? -1.4 : 0) + (f.side === 4 ? 1 : 0) + (noise(f.x, f.y, f, 5) > .7 ? .6 : 0)),
 // The conch mouth: a pale lip around a deep pink throat.
 mouth: f => f.side === 1 && f.y > 0 && f.x === 1 ? rose[f.y - 1] : f.side === 1 ? rose[f.y ? 3 : 4] : blush[4],
 bowl(f) {
  if (f.side === 4) return rim(f) ? rose[1] : pick(f.tones('gold'), 5)
  if (f.side < 4 && f.y === 1 && (f.x === 1 || f.x === 2)) return rose[f.x + 1]
  return metal(f.tones('gold'), 3, f)
 }
}

export function model({bone, box, band, tub, ring, disc, spot, lid, lock, loot, topper}) {
 // Hull: green plates in copper straps on four squat mooring bollards.
 for (const s of sides) for (const z of [-5, 5]) {
  disc('dark:3', s * 6.5, .5, z, 5, {cut: 1})
  box('copper', s * 6.5, 1.5, z, 3, 1, 3)
 }
 tub('hull', 2, 16, 8, 12, {inside: 'lining', top: 'copper:3'})
 band('strap:3', 2, 18, 2, 14, 1)
 band('copper:3', 9, 18, 1, 14, 1)
 for (const s of sides) {
  for (const z of sides) box('strap', s * 6, 6.5, z * 6.5, 2, 5, 1)
  box('plated', s * 8, 6.5, 0, 1, 5, 9)
  for (const z of [-3, 3]) box('copper:3', s * 9, 7.5, z, 1, 2, 2)
  box('copper', s * 5, 10, 6.5, 3, 2, 2)
 }
 // The porthole fills the front: a rim of eight cast blocks, four of them bolted, over glowing glass.
 ring('copper:3', 0, 6, -7.5, 4, {axis: 'z', thick: 2, deep: 2, w: 4, n: 4})
 ring('copper:2', 0, 6, -7.2, 4, {axis: 'z', thick: 2, deep: 2, w: 4, n: 4, twist: 45})
 for (const s of sides) for (const u of sides) box('copper:5', s * 2.9, 6 + u * 2.9, -8.4, 1, 1, 1, {roll: 45})
 box('glass', 0, 6, -6.7, 6, 6, 1)
 box('coins', 0, 5, 0, 12, 4, 8)
 box('coins', 1, 7.5, .5, 9, 1, 6)

 lock(0, 6, -8)
 box('keyplate', 0, 6, -8, 3, 3, 1)
 for (const s of sides) {
  bone('handle_' + hand(s), s * 9.5, 7.5, 0)
  for (const z of [-3, 3]) box('cord', s * 9.8, 6, z, 1, 3, 1)
  box('cord', s * 9.8, 4.5, 0, 1, 1, 6)
 }

 // A barrel lid from five staves around an axis at y 12, closed by recessed ends.
 lid(10, 7)
 band('belt', 10, 18, 2, 14, 2, {inside: 'lining'})
 const stave = (paint, x, w, radius, long, skin) => {
  for (const a of [-90, -45, 0, 45, 90]) {
   const r = a * Math.PI / 180, low = Math.abs(a) === 90
   if (low) box(paint, x, 12 + long / 4, Math.sign(a) * radius, w, Math.ceil(long / 2), 1, {skin: skin && {[a < 0 ? 'back' : 'front']: skin}})
   else box(paint, x, 12 + radius * Math.cos(r), radius * Math.sin(r), a && w > 9 ? w - 1 : w, 1, long, {pitch: a, skin: skin && {bottom: skin}})
  }
 }
 stave('hull', 0, 16, 5.5, 5, 'lining')
 for (const s of sides) {
  stave('strap', s * 6, 2, 6, 5)
  box('hull', s * 7, 13, 0, 1, 4, 10)
  box('hull', s * 7, 14.5, 0, 1, 5, 6)
 }
 box('dark', 0, 14.5, 0, 13, 1, 10, {skin: {bottom: 'chart'}})
 // A starfish dozes on the front stave.
 const nap = ([x, y, z]) => { const [a, b, c] = spun([x, y, z], [45, 0, 0]); return [a + .4, b + 16.2, c - 4.2] }
 for (let i = 0; i < 5; i++) {
  const [a, b, c] = compose([0, i * 72, 0], [45, 0, 0])
  box('rose:1', ...nap(spun([0, 0, -1.7], [0, i * 72, 0])), 1, 1, 2, {pitch: -a, yaw: b, roll: -c})
 }
 box('rose:2', ...nap([0, .2, 0]), 2, 1, 2, {pitch: -45})
 bone('hasp', 0, 13, -7, 'lid')
 box('copper:3', 0, 12, -7.5, 4, 2, 1)

 // The loot hangs like a trophy wall: the trident upright in the middle, pearls left, goblet right, the conch low in front.
 // The trident lies on top of the pile, so it leaves first and clears the way.
 loot('trident', 0, 13.3, -1.6, [0, 20.4, 1.6], {delay: 0, time: .54, turns: 0, toss: .8, grow: 1.05, amp: .35, phase: .8, swing: 8, tilt: [-90, 0, -84]})
 box('copper:3', 2, 13.3, -1.6, 6, 1, 1)
 box('gold:4', -1.5, 13.3, -1.6, 1, 1, 5)
 box('gold:5', -3.5, 13.3, -1.6, 3, 1, 1)
 for (const s of sides) box('gold:5', -3, 13.3, -1.6 + s * 2, 2, 1, 1)
 loot('pearls', -3.5, 11, 1, [-7.9, 19.9, -2], {delay: .26, time: .62, turns: 1, toss: .3, grow: 1.1, amp: .5, phase: .62, swing: 12, tilt: [-78, 0, 0]})
 for (let i = 0; i < 7; i++) {
  const a = i * Math.PI * 2 / 7
  box(i ? 'pearl' : 'gold:4', -3.5 - 2.3 * Math.sin(a), 11, 1 - 2.3 * Math.cos(a), 2, 2, 2, {yaw: i * 360 / 7})
 }
 box('gem:rose', -3.5, 11, -2.6, 2, 2, 2, {yaw: 45})
 loot('goblet', 4, 11, 2.3, [7.8, 19.4, -.6], {delay: .38, time: .7, turns: 1, toss: 1.2, grow: 1.12, amp: .5, phase: .3, swing: 14, tilt: [10, 0, -10]})
 box('bowl', 4, 12.3, 2.3, 4, 3, 4)
 box('gold:2', 4, 10.4, 2.3, 2, 1, 2)
 box('gold:4', 4, 9.4, 2.3, 1, 1, 1)
 box('gold:3', 4, 8.4, 2.3, 3, 1, 3)
 // The conch lies on its side: a siphon, a fat whorl with knobs, a stepped spire and a flared pink mouth.
 loot('conch', 2.2, 10, -1.6, [.4, 14.6, -3], {delay: .48, time: .66, turns: 0, toss: .8, grow: 1.15, amp: .35, swing: 9, tilt: [6, 0, 20]})
 box('cream:3', -1, 9.2, -1.6, 2, 2, 2)
 box('whorl', 1.8, 10, -1.6, 4, 4, 4)
 box('cream:3', 4.3, 10, -1.6, 1, 3, 3)
 box('whorl', 5.3, 10, -1.6, 1, 2, 2)
 box('cream:4', 6.3, 10, -1.6, 1, 1, 1)
 box('mouth', 1.6, 9.9, -3.8, 3, 3, 1)
 for (const z of [-1, 1]) box('cream:4', 3, 12.3, -1.6 + z, 1, 1, 1)
 box('cream:4', 1, 12.3, -1.6, 1, 1, 1)

 // The scallop stands on its hinge like a jewel case: two fans of ribs with the pearl between them.
 topper(0, 23.5, 0, {to: [0, 33, -.5], hover: .6, sway: 14, grow: 1.1})
 for (const [name, u] of [['shell_back', 1], ['shell_front', -1]]) {
  bone(name, 0, 20.5, 0, 'topper')
  box('rose', 0, 21.5, u * 1.3, 4, 3, 2)
  box('rose:3', 0, 21.2, u * .8, 8, 2, 1)
  for (let i = -2; i <= 2; i++) {
   const roll = i * 20, a = roll * Math.PI / 180, valley = i % 2 ? 1 : 0
   box('rib:' + valley, -4.9 * Math.sin(a), 20.5 + 4.9 * Math.cos(a), u * (valley ? 1.7 : 2.1), valley ? 3 : 2, 5, 1, {roll, pitch: -u * 14, skin: {[u > 0 ? 'front' : 'back']: 'nacre:' + valley}})
  }
 }
 bone('pearl', 0, 24.5, 0, 'topper')
 box('orb', 0, 24.5, 0, 3, 2, 2)
 box('orb', 0, 24.5, 0, 2, 3, 2)
 box('orb', 0, 24.5, 0, 2, 2, 3)
 spot('fx_pearl', 0, 27.5, 0)
}

export function key({box, disc}) {
 // An anchor hangs below the grip: the shank runs on into the bit.
 box('copper:3', 0, -4, 0, 2, 7, 1)
 for (const s of sides) {
  box('copper:3', s * 2, -7, 0, 4, 2, 1, {roll: s * 20})
  box('copper:3', s * 4, -5.4, 0, 2, 4, 1)
  box('copper:4', s * 4, -3.5, 0, 3, 1, 2)
 }
 disc('dark:4', 0, -7, 0, 4, {axis: 'z', deep: 2, cut: 1})
 box('orb', 0, -7, 0, 2, 2, 3)
 box('rope:4', 0, -.8, 0, 6, 1, 2)
 box('copper:3', 0, 3, 0, 1, 7, 1)
 box('copper:4', 1.5, 5.5, 0, 2, 2, 1)
 box('copper:4', 1.5, 2.5, 0, 2, 1, 1)
}
export const icon = {
 keys: {c: copper[3], C: copper[4], l: copper[5], d: copper[1], a: '60e9e3', A: 'e5fffa', r: cream[3], R: cream[1], k: dark[2]},
 rows: `
................
....CllCCc.C....
...Cdddddcccc...
..Cdkk...dcc....
.CdkAak...d.....
.ldkaak...r.....
.ldkkkcc.rR.....
.Cd...dccR......
.Cd....rcc......
.ccd..rRdcc.....
.cccdrR..dcc.C..
.Cc..R....dccc..
...........dccd.
..........Cc.cc.
...........d..d.
................`
}

const {click, slam} = beats
// Degrees between the shells: a watchful gap, shut tight, and wide open.
const watch = 20, tight = 2, wide = 96
const gape = (p, angle) => { p.turn('shell_front', -angle * .8); p.turn('shell_back', angle * .2) }
export const motion = {
 lid: {stop: .52, over: 2.6, rebound: 2.6},
 fx: {idle: [[1.1, 'dust', 'fx_pearl']]},
 idle(p, t) {
  gape(p, watch + 9 * bump(t, .3, 1.7) - 5 * bump(t, 1.7, 2.2) + 3 * bump(t, 2.2, 2.8))
  p.grow('pearl', 1 + .07 * bump(t, .4, 1.8))
 },
 unlock(p, t) {
  gape(p, mix(watch, tight, back(ramp(t, click - .04, click + .12), 1.1)) + 6 * bump(t, .3, .9))
 },
 open(p, t) {
  gape(p, mix(tight, wide, back(ramp(t, .5, 1.05), 1.5)))
  p.grow('pearl', 1 + .25 * back(ramp(t, .6, 1.15), 2))
 },
 opened(p, t) {
  gape(p, wide + 3 * wave(t / 3.2, 2))
  p.grow('pearl', 1.25 + .05 * wave(t / 3.2, 2))
 },
 close(p, t) {
  gape(p, mix(wide, tight, slow(ramp(t, .1, .42), 2)) + (watch - tight) * ease(ramp(t, slam + .1, 1.16)))
  p.grow('pearl', mix(1.25, 1, ease(ramp(t, .1, .4))))
 },
 hit(p, t) {
  gape(p, watch - 13 * bump(t, 0, .3) + 3 * bump(t, .3, .5))
 }
}
