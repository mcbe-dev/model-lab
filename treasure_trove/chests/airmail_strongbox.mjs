import {sides, hand} from '../kit.mjs'
import {metal, polish, noise, pick, rim, reach, shine, stamp} from '../brushes.mjs'
import {ramp, back, bump, ease, slow, wave, ring} from '../curves.mjs'
import {beats} from '../motion.mjs'

const list = text => text.split(' ')
export const info = {
 theme: 'stormpost_quay', color: '#2f62b4', spot: '#f8f0e0',
 story: 'It flies the registered mail through every storm. Break the wax with the right key and it spreads its wings for you.',
 loot: 'wax-sealed letters, a parcel in red twine, a brass compass and a pilot\'s medal', top: 'a caged amber beacon under a striped propeller',
 key: {name: 'Airmail Key', about: 'Brass wings around a seal of red wax.'}
}
export const tones = {
 blue: list('14234e 1c3370 254896 2f62b4 4a82cc 7aaae4'),
 night: list('0b1024 111a36 18264c 213564 2c4680'),
 red: list('5c1620 7e1c26 9e242a b82e2e c93a35 d94e42'),
 cream: list('8c7768 b09a86 ccb8a0 dfcfb8 ece0cb f8f0e0'),
 brass: list('3a230e 5c3b16 86591f ae7a2a cf9b3a e6bd5c f7e09a'),
 plume: list('807f9a 9e9db8 b9b8ce cecde0 e2e2ef f5f5fc'),
 leather: list('2e1b18 45291f 5c3927 734b31 8c6040 a67850'),
 kraft: list('7a5c42 94734f ac8a60 c0a075 d0b48a dfc79e'),
 ink: list('15111b 1e1826 292132 352b3f 43384d 54485e')
}
const {blue, night, red, cream, brass, plume, kraft, ink} = tones

// Slanted airmail stripes: red, white, blue, white. They stay free of mottling, so the band reads from afar.
const airmail = (f, width = 3) => {
 const band = Math.floor((f.x + f.y) / width) % 4
 const shade = f.side < 4 && f.H > 1 ? f.y === 0 ? 1 : f.y === f.H - 1 ? -1 : 0 : 0
 return pick([red, cream, blue, cream][band], [4, 4, 3, 4][band] + shade)
}
// A closed envelope: a light flap over two folds. `seal` paints the wax as well.
const envelope = (f, seal) => {
 const {x, y, W, H} = f, side = Math.abs(x + .5 - W / 2), fold = Math.round((W / 2 - side) * H * .58 / (W / 2))
 if (seal && side < 1.1 && Math.abs(y + .5 - H * .56) < 1.1) return pick(red, x + y < (W + H) / 2 - 1 ? 5 : 3)
 if (y === fold) return cream[1]
 if (y > H * .55 && Math.abs(H - 1 - y - (W / 2 - side) * .5) < .5) return cream[2]
 return pick(cream, y < fold ? 5 : 4 - (noise(x, y, f) < .25 ? 1 : 0))
}

export const styles = {
 blue: (f, base = 3) => polish(blue, base, f),
 // Long lid panels in broad two-tone strokes.
 panel: f => f.H > 1 || f.W < 9 ? polish(blue, 3, f) : blue[Math.floor(f.x / 3) % 3 ? 3 : 4],
 brass: (f, base = 3) => polish(brass, base, f),
 red: (f, base = 3) => metal(red, base, f),
 airmail: (f, width = 3) => airmail(f, width),
 // The lock plate is one large envelope, and the wax seal closes it.
 post: f => f.side === 1 ? envelope(f) : metal(cream, 3, f),
 wax: (f, base = 3) => pick(red, base + (f.side === 4 ? 1 : 0) + (rim(f) === 0 && f.x + f.y < (f.W + f.H) / 2 - 1 ? 2 : 0) - (f.x + f.y > (f.W + f.H) * .68 ? 1 : 0)),
 keyhole: f => f.side === 1 ? ink[0] : red[1],
 // Lamplight waits behind the letter slot.
 slot(f) {
  if (f.side !== 1 || rim(f) === 0) return metal(blue, 2, f)
  return shine(f.tones('ember'), 4, f, .5)
 },
 flap: f => f.side === 1 && f.y === f.H - 1 && Math.abs(f.x + .5 - f.W / 2) < 1 ? brass[1] : metal(brass, 4, f),
 strap: f => metal(tones.leather, 3, f),
 // Feathers: a white vane, a cool lower edge and a blue tip on the long ones. The root is at the front.
 feather(f, tip = 0) {
  const {x, y, W, H, side} = f
  if (side === 3) return tip ? blue[3] : plume[4]
  if (side === 1) return plume[2]
  const along = side === 0 ? W - 1 - x : side === 2 ? x : side === 4 ? H - 1 - y : y, length = side < 4 ? W : H
  if (length - along <= tip) return pick(blue, side === 5 ? 2 : y === 0 ? 4 : 3)
  if (side > 3) return plume[side === 4 ? 5 : 2]
  return pick(plume, (y === 0 ? 5 : y === H - 1 ? 2 : 4) + (noise(along, y, f) < .3 && y ? -1 : 0) + (along > length - 2 ? 1 : 0))
 },
 // Route map under the lid: a dotted flight from the red cross to the stamp.
 map(f) {
  if (f.side !== 5) return night[1]
  const land = kraft[noise(f.x, f.y, f) > .6 ? 3 : 2]
  return stamp(f, `
bbbbbbbbbbbbbb
blll.....wwwwb
bllll..r.wBBwb
blll.r...wBBwb
b.l......wwwwb
b..r.......l.b
b........llllb
bXr.....lllllb
b....l..llll.b
bbbbbbbbbbbbbb`, {b: brass[3 + (f.x + f.y) % 2], l: land, w: plume[5], B: blue[3], r: red[4], X: red[2]}) ?? pick(cream, 4 + (noise(f.x, f.y, f, 5) > .7 ? 1 : 0))
 },
 letter(f, border = 0) {
  if (f.side !== 4) return pick(cream, f.side === 5 && rim(f) ? 3 : 2)
  return border && rim(f) === 0 ? airmail(f, 2) : envelope(f, !border)
 },
 parcel(f) {
  const u = Math.floor(f.W / 2), v = Math.floor(f.H / 2)
  if (f.x === u || f.side > 3 && f.y === v) return pick(red, 4 - (f.side < 4 && f.y === f.H - 1 ? 1 : 0))
  return metal(kraft, 3, f)
 },
 dial(f) {
  const r = reach(f)
  if (f.side !== 4) return metal(brass, 4, f)
  if (f.W > f.H ? f.x % (f.W - 1) === 0 : f.y % (f.H - 1) === 0) return brass[4]
  return cream[r > 2 && r < 2.4 ? 2 : 5]
 },
 ribbon: f => pick([red, cream, blue][Math.min(2, Math.floor(f.x * 3 / f.W))], 4 - (f.side < 4 ? 1 : 0)),
 medal: f => f.side === 4 && reach(f) < 1.2 ? red[f.x + f.y < f.W / 2 + f.H / 2 - 1 ? 5 : 4] : polish(f.tones('gold'), 4, f),
 // Red and white propeller blades.
 blade: f => {
  const along = f.W >= f.H ? f.x : f.y
  return Math.floor(along / 2) % 2 ? metal(red, 4, {...f, W: 3}) : pick(cream, f.side === 5 ? 3 : 5 - (f.y ? 1 : 0))
 },
 fin: f => f.side > 3 || f.y < 2 ? metal(red, 4, f) : pick(cream, 4 + (noise(f.x, f.y, f) > .6 ? 1 : 0))
}

export function model({bone, box, band, tub, disc, spot, spin, lid, lock, loot, topper}) {
 // Landing skids with raised tips carry the box.
 for (const s of sides) {
  box('red:4', s * 6, .5, .5, 2, 1, 15)
  box('red:4', s * 6, .5, -8.5, 2, 1, 3, {pitch: 38, about: [s * 6, 1, -7], puff: -.12})
  for (const z of [-4, 4]) box('brass:3', s * 6, 2, z, 2, 2, 2)
 }
 tub('blue', 3, 16, 7, 12, {inside: 'lining:night:2', top: 'brass:4'})
 band('blue:2', 2.5, 18, 1, 14, 1)
 band('brass', 9, 18, 1, 14, 1)
 box('post', 0, 6.5, -6.9, 10, 6, 2)
 box('coins', 0, 5.4, 0, 12, 3, 8)
 box('coins', 4.2, 6.8, -.4, 3, 1, 7)

 // The wax seal is the lock.
 lock(0, 6.5, -8.3)
 disc('wax:4', 0, 6.5, -8.3, 4, {axis: 'z', deep: 2, cut: 1})
 box('keyhole', 0, 6.5, -9.1, 1, 2, 1)

 // Three feather rows lie flat against each wall. The long ones turn on a second joint.
 for (const s of sides) {
  const feather = (paint, x, y, z, length, h, rise) => box(paint, s * x, y, z + length / 2, 1, h, length, {pitch: -rise, about: [s * x, y, z]})
  bone('wing_' + hand(s), s * 10, 7.5, -4.5)
  feather('feather', 10.4, 9, -3.5, 7, 3, 26)
  feather('feather', 10.15, 7, -3.5, 7, 3, 14)
  feather('feather', 10.4, 5.2, -3, 6, 2, 2)
  feather('feather', 10.9, 8.6, -4, 4, 3, 32)
  feather('feather', 10.65, 6.6, -4, 4, 3, 12)
  box('brass', s * 10.2, 7.5, -4.5, 3, 3, 2)
  bone('wingtip_' + hand(s), s * 10, 9, 1, 'wing_' + hand(s))
  feather('feather:2', 9.65, 10.8, 0, 10, 2, 36)
  feather('feather:2', 9.9, 9, 0, 9, 2, 25)
  feather('feather:2', 9.65, 7.2, 0, 8, 2, 14)
 }

 lid(10, 7)
 band('airmail', 10, 18, 3, 14, 2, {inside: 'lining:night:3', bottom: 'brass:3'})
 band('panel', 13, 16, 1, 12, 1, {inside: 'lining:night:3'})
 // Two slopes and a flat crown make the round top.
 for (const z of sides) box('blue', 0, 15.15, z * 4.15, 15, 1, 4, {pitch: z * 45})
 for (const s of sides) box('blue:2', s * 6.75, 15, 0, 1, 2, 7)
 box('panel', 0, 16.6, 0, 16, 1, 6)
 box('blue', 0, 14, 0, 14, 1, 10, {skin: {bottom: 'map'}})
 for (const s of sides) {
  for (const z of sides) box('strap', s * 5.5, 15.5, z * 4.5, 2, 1, 4, {pitch: z * 45})
  box('strap', s * 5.5, 17.1, 0, 2, 1, 7)
  box('brass:4', s * 5.5, 13.6, -6.1, 2, 1, 1)
 }
 // The letter slot sits on the front slope with its flap down.
 box('slot', 0, 14.75, -5.9, 8, 3, 2)
 bone('flap', 0, 15.7, -6.9, 'lid')
 box('flap', 0, 14.7, -7.1, 6, 2, 1)

 // The pieces leave from the top of the pile: the highest target first, the letters last and nearest.
 loot('medal', -2.3, 12.6, 0, [0, 22.2, .4], {delay: 0, time: .7, turns: 0, toss: .8, grow: 1.12, amp: .3, phase: .8, swing: 10, tilt: [-80, 0, 0]})
 box('ribbon', -2.3, 12.6, 2.3, 3, 1, 2)
 disc('medal', -2.3, 12.6, -1.2, 5, {cut: 1})
 for (const s of sides) box('brass:5', -2.3 + s * 2.9, 12.3, .3, 3, 1, 2)
 loot('parcel', -3.3, 9, .4, [-8.8, 17.2, -1.2], {delay: .14, time: .7, turns: 1, toss: 1.4, grow: 1.12, amp: .5, phase: .3, swing: 14, tilt: [-14, 24, 0]})
 box('parcel', -3.3, 9, .4, 5, 4, 5)
 for (const s of sides) box('red:4', -3.3 + s * 1.2, 11.4, .4, 2, 1, 1, {yaw: s * 28})
 loot('compass', 3, 10.4, 0, [8.9, 17.4, -.6], {delay: .2, time: .6, turns: 0, toss: 1.6, grow: 1.12, amp: .5, phase: .62, swing: 12, tilt: [-70, 14, 0]})
 disc('dial', 3, 10.4, -.2, 6, {deep: 2, cut: 1})
 box('brass:4', 3, 10.4, 3.2, 2, 1, 1)
 loot('letters', 3, 8, 0, [-.3, 13.9, -4.6], {delay: .54, time: .75, turns: 0, toss: .2, grow: 1.1, amp: .3, swing: 7, tilt: [-72, -6, 0]})
 box('letter:1', 3.4, 7.9, 1.2, 7, 1, 5, {yaw: 9})
 box('letter', 3, 8.9, -.4, 7, 1, 5, {yaw: -5})
 bone('needle', 3, 11.6, -.2, 'compass')
 box('red:4', 3, 11.5, .9, 1, 1, 2)
 box('blue:3', 3, 11.5, -1.3, 1, 1, 2)

 // The beacon flies like a small helicopter: lamp, tail boom and propeller.
 topper(0, 23.25, 0, {to: [0, 32.8, -1], hover: .5, sway: 18, grow: 1.1})
 box('brass', 0, 20.25, 0, 6, 1, 6)
 box('brass:3', 0, 19.25, 0, 3, 1, 3)
 box('glow:ember:5', 0, 22.75, 0, 4, 4, 4)
 for (const s of sides) for (const z of sides) box('brass:3', s * 2.5, 22.75, z * 2.5, 1, 4, 1)
 box('brass', 0, 25.25, 0, 6, 1, 6)
 box('blue', 0, 26.25, 0, 4, 1, 4)
 box('brass:3', 0, 23.25, 4.5, 1, 1, 4)
 box('fin', 0, 24.75, 7.5, 1, 5, 4)
 box('red:4', 0, 22.85, 7.5, 8, 1, 2)
 bone('propeller', 0, 27.75, 0, 'topper')
 box('brass:4', 0, 27.75, 0, 2, 2, 2)
 for (const s of sides) box('blade', s * 4.5, 27.85, 0, 7, 1, 2, {pitch: s * 14})
 spin('y', 2)
}

export function key({box, disc, ring}) {
 ring('brass:5', 0, -4, 0, 2.9, {axis: 'z', w: 2, thick: 1, deep: 2})
 disc('wax:4', 0, -4, 0, 5, {axis: 'z', deep: 3, cut: 1})
 for (const s of sides) {
  box('brass:5', s * 4.1, -2.7, 0, 4, 2, 1, {roll: s * 28})
  box('brass:4', s * 4, -4.3, 0, 4, 2, 1, {roll: s * 14, puff: -.1})
  box('brass:3', s * 3.6, -5.8, 0, 3, 1, 1)
 }
 box('brass:5', 0, 0, 0, 3, 1, 3)
 box('airmail:1', 0, 1.5, 0, 2, 2, 2)
 box('brass', 0, 5, 0, 2, 5, 1)
 box('brass:5', 2, 6.5, 0, 2, 2, 1)
 box('brass:5', 2, 4, 0, 2, 1, 1)
}
export const icon = {
 keys: {g: brass[4], G: brass[6], d: brass[2], r: red[4], R: red[5], q: red[2], c: cream[5], b: blue[3]},
 rows: `
................
.......ggGG.....
.....ggGGg......
....rrdgg.......
...rRrrdgg......
..grrrrqd.......
..Gdrrqd........
.gGgdqdcr.......
.Gggd.cbcd......
.Gg.g..rcgd.....
.g.......ggd....
..........ggdG..
...........ggGg.
............ggd.
..........gGgd..
...........gd...`
}

const {click, clear, drop, slam} = beats
// `spread` runs from folded to wide open, `lift` raises the wing and `tip` bends its outer half up.
function wings(p, spread, lift = 0, tip = 0) {
 for (const s of sides) {
  p.turn('wing_' + hand(s), 0, s * 78 * spread, s * lift)
  p.turn('wingtip_' + hand(s), -tip, s * 8 * spread, 0)
 }
}
export const motion = {
 idle(p, t) {
  for (const s of sides) p.turn('wingtip_' + hand(s), -5 * (bump(t, 1.1 + s * .06, 1.35 + s * .06) + .7 * bump(t, 1.35 + s * .06, 1.6 + s * .06)), s * 5 * bump(t, 1.1 + s * .06, 1.6 + s * .06))
  p.turn('flap', 62 * bump(t, 2, 2.6) + 9 * bump(t, 2.6, 2.8))
 },
 // The click wakes the box: the flap jumps and the wings loosen.
 unlock(p, t) {
  p.move('key', 0, 0, -2.5 * (1 - ease(ramp(t, .2, .5))))
  p.turn('flap', 50 * bump(t, click, click + .3))
  wings(p, .2 * back(ramp(t, click + .04, 1.56), 1.4), 4 * bump(t, click, 1.5), 5 * bump(t, click + .06, 1.5))
 },
 // Two strong wingbeats throw the lid open.
 open(p, t) {
  const beat = 26 * bump(t, .02, .42) + 16 * bump(t, .5, .86) + 8 * bump(t, .92, 1.24)
  wings(p, .2 + .72 * back(ramp(t, 0, .44), 1.2), beat + 6 * ease(ramp(t, .1, .8)), .6 * (26 * bump(t, .1, .5) + 16 * bump(t, .58, .94)))
 },
 opened(p, t) {
  const u = t / 3.2
  wings(p, .92, 6 + 7 * wave(u, 2) , 5 * (wave(u, 2, -.12) - wave(0, 2, -.12)))
 },
 close(p, t) {
  const fold = ease(ramp(t, .5, 1.02))
  wings(p, .92 * (1 - fold) + .05 * bump(t, 1.02, 1.18), 6 * (1 - fold) + 22 * bump(t, .02, .34) + 14 * bump(t, .34, .64), 12 * bump(t, .08, .42) + 8 * bump(t, .42, .72))
  p.turn('flap', 34 * bump(t, slam, slam + .24))
 },
 hit(p, t) {
  wings(p, .16 * bump(t, 0, .34), 0, 7 * bump(t, .05, .42))
  p.turn('flap', 30 * bump(t, .02, .3))
 }
}
