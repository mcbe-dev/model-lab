import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {drawn, ramp, shade, hash} from '../coat.mjs'
import {gait} from '../limbs.mjs'
import {wave, breath, ramp as ease, hold, bump, hit, death, blink, look, plume, quiet} from '../moves.mjs'

const {max, min, abs, sin, floor} = Math
const rose = ramp('3d2432 5c333f 7d4646 9c5a50 b8705e cf8c74 e0a88e eec6ae')
const pale = ramp('96665c b07f70 c99b87 deb7a0 efd1bb f9e6d5 fff6ea')
const ivory = ramp('9d8268 c1a888 dac7a6 ecdfc5 f8f1e0 fffcf4')
const wool = ramp('b3a69c cdc1b6 e2d8cd f1eae1 fbf8f3 ffffff')
const orange = 'cloth', brass = 'brass', iron = 'strap', fire = 'lamp'

// Smooth hide with folds that ring each segment: a short dark crease and a lit lip behind it.
function hide(region, {fold = 5, creases = .5, patch = 4, seed = 0} = {}) {
 return Object.assign(f => {
  const {side, x: column, y: row, W, H, at: [x, y, z]} = f
  const face = side % 2 && side < 4, along = side > 3 || face ? column : row
  const across = face ? row + abs(column - W / 2) * .3 : side > 3 ? H - 1 - row : side ? column : W - 1 - column
  const ragged = hash(floor((face ? x : z) / 2 + 50), side, seed) * 1.8 - .9
  const [tones, base] = region(x, side < 4 ? y + ragged : y, z, f)
  const place = across + 1.2 * sin(along * .35 + seed + side) + 100 + seed, ring = floor(place / fold), part = floor(place - ring * fold)
  const crease = hash(ring, floor((along + ring * 3) / 7), seed + W) < creases
  let level = base + (hash(floor((along + 60) / min(patch, max(2, W >> 2))), floor(place / 3), seed + 5) - .5) * 1.1
  if (crease && part === 0) level -= 1.5
  else if (crease && part === 1) level += .7
  if (side < 4 && H > 3 && row === 0) level += .6
  if (side < 4 && H > 3 && row === H - 1) level -= .8
  if (side === 5) level -= 1
  return shade(tones, level)
 }, {world: true})
}
// Dark along the back, cinnamon on the flanks, pale below.
const height = z => z < -4 ? 23 : z < 4 ? 20.5 - z * .6 : max(8, 20 - (z - 2) * .75)
const body = hide((x, y, z) => {
 const share = y / height(z)
 return share > .84 ? [rose, 2.9] : share > .3 ? [rose, share > .6 ? 4.2 : 4.8] : [pale, 1.6]
})
const breast = hide((x, y) => [pale, y > 15 ? 1.9 : y > 9 ? 2.8 : 2.2], {fold: 3.6, creases: .7})
const nape = hide((x, y) => y > 22 ? [rose, 2.8] : y > 15 ? [rose, 4.2] : [pale, 1.7], {fold: 3, creases: .75, seed: 2})
const skull = hide((x, y) => y > 26.4 ? [rose, 3.2] : [rose, y > 22 ? 4.6 : 5.2], {fold: 5, creases: .4, seed: 4})
const cheek = hide((x, y) => [rose, y > 22 ? 4.6 : 5.4], {fold: 3.4, creases: .5, seed: 7})
const brow = hide(() => [rose, 2.4], {creases: 0})
const arm = hide((x, y) => [rose, y > 8 ? 3.6 : 2.6], {fold: 3, creases: .6, seed: 3})
// Flippers: dark skin over long fingers with a pale nail at each tip.
const fin = way => Object.assign(f => {
 const {side, x, y, W, H, at} = f, out = way === 'back'
 if (side === 5) return shade(rose, 1 + hash(x >> 1, y >> 1, 4) * 1.6)
 if (side < 4) return shade(rose, (y ? 1.2 : 2.4) + (hash(x >> 1, side, 2) > .5 ? .8 : 0))
 const along = out ? H - 1 - y : at[0] > 0 ? x : W - 1 - x, length = out ? H : W, across = out ? x : y
 if (across % 2 && along > length * .3) return shade(rose, 1)
 if (along === length - 2 && across % 2 === 0) return shade(pale, 4)
 return shade(rose, 2.6 + (hash(across, along >> 1, 6) > .5 ? 1 : 0) + (along === length - 1 ? .8 : 0))
}, {world: true})

const pad = drawn(hide((x, y) => [pale, y > 21.5 ? 4.5 : y > 19 ? 3.8 : 2.8], {creases: 0, patch: 2}), {
 0: `
  ......
  .d.d..
  ......
  ..d.d.
  ......`,
 1: `
  ......
  .d..d.
  ......
  d..d..
  ......`,
 2: `
  ......
  ..d.d.
  ......
  .d.d..
  ......`
}, {d: [rose, 3]})
// Stiff whiskers stand out sideways in rows of uneven length.
const bristle = Object.assign(({x, y, W, at}) => {
 const out = at[0] > 0 ? x : W - 1 - x
 return y % 2 || out > 2 + hash(y, 4) * 3 ? undefined : shade(ivory, 4.6 - out * .5)
}, {world: true})
const nose = drawn(hide(() => [rose, 1.4], {creases: 0}), {
 1: `
  dddd
  kddk`,
 4: `
  dssd
  sssd
  swws
  swws`
}, {d: [rose, 1.4], k: [rose, 0], s: [rose, 2.6], w: [rose, 4.4]})
const jaw = drawn(hide(() => [pale, 2.4], {creases: 0}), {1: `
 kkkkkk
 ......`}, {k: [rose, .6]})
const tusk = f => shade(ivory, 3.6 + (f.x === 0 ? .9 : 0) - (f.x === f.W - 1 ? 1 : 0) - (f.side === 3 ? 1.2 : 0) - (hash(f.x, f.y >> 1, f.side) > .7 ? .8 : 0) - (f.side > 3 ? 1 : 0))

// Knitted hat: ribs of stitches in the crown and a turned-up white rim.
const knit = f => {
 const {side, x, y} = f
 if (side === 5) return shade(orange, x % 2)
 const rib = (x + (side === 4 ? y : 0)) % 3
 return shade(orange, (side === 4 ? 3.4 : 3) + (rib === 1 ? 1 : rib === 2 ? -1 : 0) - (y % 2 && rib === 0 ? .8 : 0))
}
const cuff = f => shade(wool, (f.side === 5 ? 1 : 3.2) + (f.x % 3 === 1 ? 1 : f.x % 3 === 2 ? -1.6 : 0) - (f.side < 4 && f.y === f.H - 1 ? 1 : 0))
const pom = f => shade(wool, 3.4 + (hash(f.x >> 1, f.y >> 1, f.side) - .5) * 2.4 - (f.side < 4 && f.y === f.H - 1 ? 1 : 0) - (f.side === 5 ? 1 : 0))

// Saddle cloth with a cream border, and brass and iron for the stove.
const edge = ({x, y, W, H}) => min(x, y, W - 1 - x, H - 1 - y)
const cloth = f => {
 const {side, x, y, W, H} = f, rim = edge(f), n = hash(x >> 1, (y + (x >> 1)) >> 1, side)
 if (min(W, H) > 4 && rim === 1) return shade(wool, 3.4 - (x + y) % 2 * 1.2)
 return shade(orange, (rim ? 3 : 2) + (n > .7 ? 1 : n < .25 ? -1 : 0) + (side === 4 ? .5 : 0) - (side === 5 ? 1 : 0))
}
const mirror = art => art.split('\n').map(row => [...row.trim()].reverse().join('')).join('\n')
const crest = `
 ............
 ............
 .......w....
 .....w.w.w..
 ......www...
 .....w.w.w..
 .......w....
 ............
 owowowowowow`
const drape = drawn(cloth, {0: mirror(crest), 2: crest}, {w: [wool, 4], o: [orange, 2]})
const plate = f => {
 const {side, x, y, W, H} = f, corner = (x < 2 || x > W - 3) && (side < 4 || y < 2 || y > H - 3)
 if (corner) return shade(brass, side === 4 ? 3.4 - (x + y) % 2 : 2.6 + (y === 0 ? .6 : 0))
 return shade(iron, (side === 4 ? 2.6 : 2) + (edge(f) === 0 ? 1.2 : 0) - (hash(x >> 1, y >> 1, side) > .7 ? 1 : 0) - (side === 5 ? 1 : 0))
}
const oven = drawn(plate, Object.fromEntries([0, 2].map(s => [s, `
 iiiiiiii
 bifififi
 bigigigi
 bbbbbbbb`])), {i: [iron, 1], b: [brass, 2], f: [fire, 2], g: [fire, 1]})
const pot = f => {
 const {side, x, y, W, H} = f
 if (side === 4) return shade(brass, edge(f) ? 2 + (hash(x >> 1, y >> 1, 3) > .6 ? 1 : 0) : 3.4)
 if (side === 5) return shade(brass, (x + y) % 3 ? 1 : 0)
 const shine = x === 1 || x === 2 && y < H - 2, dent = hash(x >> 1, y >> 1, side + 4)
 return shade(brass, 2 + (shine ? 2 : x > W - 3 ? -1 : 0) + (y === 0 ? .8 : y === H - 1 ? -1.2 : 0) + (dent > .8 ? .6 : 0))
}
const belt = f => {
 const {x, y, W, H, side} = f, long = max(W, H), along = W > H ? x : y, across = W > H ? y : x
 if (min(W, H) > 2 && across === 1 && along % 3 === 1 && long > 5) return shade(brass, 3)
 return shade(iron, 1.4 + (across === 0 ? 1.4 : 0) + (hash(along >> 1, across, side) > .6 ? .8 : 0))
}
const clasp = drawn(pot, Object.fromEntries([0, 2].map(s => [s, `
 llll
 lkkm
 lkkm
 mmmd`])), {l: [brass, 4], m: [brass, 2], d: [brass, 1], k: [iron, 0]})
const mug = f => f.side === 4 ? shade(edge(f) ? iron : orange, edge(f) ? 0 : 4) : shade(f.y === 0 ? orange : wool, f.y === 0 ? 3 : 3.6 - (f.x === f.W - 1 ? 1.4 : 0) - (f.y === f.H - 1 ? 1 : 0))

export function model(creature) {
 const {bone, box, beam} = creature('kettle_walrus', {
  story: 'A walrus in a knitted hat carries the camp kettle on its back. Tea is ready whenever it stops, and it stops often.',
  role: 'Creature', health: 36, collision: {width: 1.6, height: 1.6}, yaw: .62, pitch: .24,
  paints: {
   body, breast, nape, skull, cheek, brow, arm, hand: fin('side'), foot: fin('back'), pad, bristle, nose, jaw, tusk,
   knit, cuff, pom, cloth, drape, plate, oven, pot, belt, clasp, mug
  }
 })
 bone('heart', 0, 6, 6, 'root')
 box('body', 0, 10, 5, 17, 16, 11, {pitch: 9})
 bone('flank', 0, 5, 5)
 box('body', 0, 6, 5.4, 21, 10, 10, {pitch: 4})

 bone('loin', 0, 7, 10)
 box('body', 0, 7.8, 12.4, 14, 12, 8, {pitch: 15})
 box('body', 0, 4.8, 12.6, 17, 8, 7, {pitch: 5})
 bone('rump', 0, 5, 16, 'loin')
 box('body', 0, 5.2, 17.8, 11, 8, 7, {pitch: 17})
 box('arm', 0, 4, 21.6, 5, 4, 4, {pitch: 14})

 bone('chest', 0, 8, 0)
 box('body', 0, 13.2, -4, 17, 17, 11, {pitch: 18})
 bone('bulk', 0, 8, -4, 'chest')
 box('body', 0, 8.8, -3.4, 21, 11, 10, {pitch: 13})
 box('breast', 0, 10.6, -9.4, 15, 12, 5, {pitch: 14})

 bone('neck', 0, 17, -5, 'chest')
 box('nape', 0, 17.6, -7, 16, 14, 6, {pitch: 30})
 box('nape', 0, 20, -10.4, 14, 13, 5, {pitch: 22})

 bone('head', 0, 22, -11, 'neck')
 box('skull', 0, 24, -14.6, 12, 10, 9)
 box('nose', 0, 23.6, -21.4, 4, 2, 4)
 for (const s of sides) {
  box('cheek', s * 5.7, 21.8, -14.8, 3, 7, 7, {yaw: -s * 8})
  box('brow', s * 3.7, 27.1, -19, 5, 2, 2, {roll: -s * 9})
 }
 bone('eyes', 0, 25, -19, 'head')
 for (const s of sides) box('eye', s * 4, 25, -18.9, 3, 2, 1)
 bone('jaw', 0, 18.6, -17, 'head')
 box('jaw', 0, 17.4, -19, 6, 2, 6)
 for (const s of sides) {
  bone('pad_' + side(s), s * 2.6, 21, -18, 'head')
  box('pad', s * 3.2, 20.7, -20.4, 6, 5, 6, {yaw: -s * 7})
  box('bristle', s * 8.2, 19.8, -21, 5, 5, 0, {roll: s * 10, yaw: -s * 12})
  bone('tusk_' + side(s), s * 3.4, 18.5, -21.2, 'head')
  box('tusk', s * 3.4, 15.8, -21.2, 3, 6, 3, {pitch: -4})
  box('tusk', s * 3.3, 11, -20.8, 2, 6, 2, {pitch: -9, roll: -s * 3})
  box('tusk', s * 3.1, 7.4, -20.2, 1, 3, 1, {pitch: -14, roll: -s * 3})
 }
 bone('hat', 0, 28.4, -14, 'head')
 box('cuff', 0, 29.2, -14, 14, 3, 11, {pitch: 7, roll: -4})
 box('knit', 0, 31.6, -13.6, 12, 3, 9, {pitch: 7, roll: -4})
 box('knit', 0, 33.3, -13.2, 9, 2, 7, {pitch: 7, roll: -4})
 bone('pompom', 0, 34, -13, 'hat')
 box('pom', 0, 35.6, -12.8, 4, 4, 4, {yaw: 20})

 // Saddle cloth, stove and kettle.
 bone('saddle', 0, 18, 4.6)
 box('cloth', 0, 18, 5.8, 15, 2, 12, {pitch: 6})
 for (const s of sides) {
  box('drape', s * 9.4, 14, 5.8, 2, 9, 12, {roll: s * 13})
  box('belt', s * 10.8, 13.6, 2.4, 1, 10, 3, {roll: s * 13})
  box('belt', s * 10.9, 5.4, 2.4, 1, 9, 3)
  box('clasp', s * 11.7, 9.8, 2.4, 1, 4, 4)
 }
 box('oven', 0, 21, 4.8, 9, 4, 8)
 box('plate', 0, 23.4, 4.8, 11, 1, 10)
 bone('mug', 5.6, 23.2, 10.4, 'saddle')
 box('iron', 5.6, 22.6, 10.4, 1, 2, 1)
 box('mug', 5.6, 20.4, 10.4, 3, 3, 3)
 bone('kettle', 0, 24, 4.8, 'saddle')
 box('pot', 0, 26, 4.8, 8, 4, 8)
 box('pot', 0, 28.4, 4.8, 6, 1, 6)
 beam('pot', [3.4, 25.6, 5.6], [6.8, 28.6, 7], 2, 2)
 for (const e of sides) box('iron', 0, 29.8, 4.8 + e * 3.6, 1, 4, 1)
 box('iron', 0, 32.4, 4.8, 1, 1, 8)
 bone('lid', 0, 28.8, 4.8, 'kettle')
 box('pot', 0, 29.4, 4.8, 5, 1, 5)
 box('iron', 0, 30.4, 4.8, 2, 1, 2)
 for (let i = 0; i < 3; i++) {
  bone('steam_' + i, 7.2, 29.4, 7.2, 'kettle')
  box('steam', 7.2, 29.4, 7.2, 3, 3, 3)
 }

 for (const s of sides) {
  const x = s * 9.6, front = 'front_' + side(s), rear = 'rear_' + side(s)
  bone('leg_' + front, x, 11, -6, 'chest')
  box('arm', x, 9, -4.4, 6, 8, 7, {pitch: -14})
  bone('shin_' + front, x, 7.4, -2.6, 'leg_' + front)
  box('arm', x + s * .6, 5, -4.2, 5, 6, 5, {pitch: 22})
  bone('paw_' + front, x, 2, -6, 'shin_' + front)
  box('hand', x + s * 3.4, 1.1, -5.4, 9, 2, 7, {yaw: -s * 14})
  bone('tip_' + front, x + s * 7, 1, -4.6, 'paw_' + front)
  box('hand', x + s * 8.4, .8, -3.6, 5, 1, 6, {yaw: -s * 22})

  bone('leg_' + rear, s * 3.6, 3.6, 19, 'rump')
  box('arm', s * 4, 2.8, 20.6, 5, 4, 5)
  bone('paw_' + rear, s * 3.6, 1.6, 22, 'leg_' + rear)
  box('foot', s * 4.8, 1.2, 25.4, 5, 2, 7, {yaw: s * 14})
  bone('fan_' + side(s), s * 5, 1.4, 22.4, 'paw_' + rear)
  box('foot', s * 7.4, .9, 26, 3, 1, 8, {yaw: s * 30})
 }
}

export const motion = {
 clips: [
  {key: 'idle', length: 4.4, loop: true}, {key: 'scoot', length: 1.3, loop: true, travel: true, rate: .63},
  {key: 'brew', length: 4.6, gesture: true}, hit(), death(2.4)
 ],
 limbs: {front: -1, rear: -1},
 soft: {
  pompom: {freq: 2.6, damp: .28, limit: 34, slack: .5},
  mug: {freq: 1.7, damp: .25, hang: .9, limit: 26, slack: .3}
 },
 idle(p, u) {
  const glance = look(u, .3, .36, .52, .64), lean = wave(u, .1)
  p.move('heart', .5 * lean)
  p.turn('heart', 0, 0, -.6 * lean)
  p.turn('chest', .9 * breath(2 * u), 0, -.6 * lean)
  p.grow('bulk', 1 + .02 * breath(2 * u))
  p.turn('neck', 0, 7 * glance, .8 * lean)
  p.turn('head', 2 * glance - 1.2 * breath(2 * u), 12 * glance, 4 * glance)
  p.turn('rump', 0, 2 * wave(u, .2))
  for (const s of sides) {
   const twitch = bump(u, .7 + s * .012, .022) + .8 * bump(u, .76, .022)
   p.turn('pad_' + side(s), 5 * twitch, -s * 7 * twitch)
   p.turn('fan_' + side(s), 0, s * 20 * hold(u, .12, .2, .28, .4))
   p.turn('tip_front_' + side(s), 0, 0, s * 9 * bump(u, .5 + s * .2, .05))
  }
  plume(p, 'steam', u, {cycles: 2, strength: .55, travel: [1.5, 9, 2]})
  blink(p, u * 4.4, [1.2, 3.1, 3.4])
 },
 scoot(p, u) {
  // Fore flippers reach and plant, the chest heaves over them, the bulk follows.
  gait(p, u, {
   order: {front_left: .28, front_right: .32, rear_left: .92, rear_right: .96}, peel: 14, land: 8, tuck: 6,
   front: {stride: 8.5, rise: 1.8, duty: .65}, rear: {stride: 5.2, rise: 1.2, duty: .4, peel: 6, land: 0, tuck: 0}
  })
  const heave = breath(u - .08)
  p.move('heart', 0, 1.1 * breath(u - .16), 2.1 * wave(u, .9))
  p.turn('heart', 5 * wave(u, .4))
  p.turn('chest', 9 * heave - 3)
  p.move('chest', 0, 1.2 * heave, -1.2 * wave(u, .5))
  p.turn('loin', -5 * wave(u, .5))
  p.turn('rump', -7 * wave(u, .6))
  p.turn('neck', -3 * wave(u, .3))
  p.turn('head', -5 * wave(u, .36))
  p.turn('lid', 0, 0, 5 * bump(u, .9, .1))
  for (const s of sides) {
   p.step('front_' + side(s), s * 1.8 * breath(u - .6) ** 2)
   p.turn('fan_' + side(s), 0, s * 14 * breath(u - .4))
  }
  plume(p, 'steam', u, {cycles: 1, strength: .6, travel: [1, 6, 9]})
 },
 brew(p, u, t) {
  const hark = hold(u, .03, .1, .22, .32), boil = hold(u, .08, .2, .62, .74), bliss = hold(u, .26, .4, .66, .8), sigh = hold(u, .72, .8, .86, .98)
  const hop = boil * abs(sin(Math.PI * 3.5 * t))
  p.turn('kettle', 1.4 * boil * sin(2 * Math.PI * 3.5 * t), 0, 1.8 * boil * sin(2 * Math.PI * 3.5 * t + 1))
  p.move('lid', 0, 1.3 * hop)
  p.turn('lid', 9 * boil * sin(2 * Math.PI * 1.75 * t), 0, 9 * hop)
  p.turn('neck', -3 * hark + 9 * bliss - 5 * sigh, -12 * hark)
  p.turn('head', 3 * hark + 17 * bliss - 8 * sigh, -20 * hark, -7 * hark + 6 * bliss * wave(u, .3, 3))
  p.turn('chest', 6 * bliss - 3 * sigh, 0, 2 * bliss * wave(u, .26, 3))
  p.grow('bulk', 1 + .035 * bliss - .01 * sigh)
  p.move('heart', .9 * bliss * wave(u, .26, 3), .6 * bliss - .3 * sigh)
  p.turn('jaw', -12 * hold(u, .74, .8, .86, .94))
  for (const s of sides) {
   p.turn('pad_' + side(s), 7 * bliss * breath(4 * u), -s * 6 * bliss)
   p.turn('fan_' + side(s), 0, s * 24 * bliss)
   p.turn('tip_front_' + side(s), 0, 0, s * 16 * bliss * breath(3 * u))
  }
  plume(p, 'steam', u, {cycles: 5, strength: .4 + .9 * boil, travel: [2, 13, 3]})
  blink(p, t, [.3], bliss)
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, 0, 1.2 * k)
  p.turn('chest', 5 * k, -3 * k)
  p.turn('neck', 5 * k)
  p.turn('head', 8 * k, 13 * k, 7 * k)
  p.turn('jaw', -10 * k)
  p.move('lid', 0, 1.6 * k)
  p.turn('lid', 0, 0, 14 * k)
  p.turn('kettle', -4 * k)
  for (const s of sides) {
   p.turn('pad_' + side(s), 8 * k, -s * 8 * k)
   p.turn('fan_' + side(s), 0, s * 26 * k)
  }
  quiet(p, 'steam')
  blink(p, 0, [], k)
 },
 death(p, u) {
  const slip = ease(u, .06, .4), sink = ease(u, .16, .5), drop = ease(u, .36, .66), rest = ease(u, .56, .88)
  p.limp(ease(u, .3, .7))
  p.move('heart', 0, -.2 * sink, 0)
  p.turn('chest', 5 * hold(u, 0, .08, .12, .3) - 9 * sink, 0, 2 * rest)
  p.move('chest', 0, -.6 * sink, -1 * sink)
  p.turn('neck', -17 * drop, 5 * rest)
  p.turn('head', 8 * sink * (1 - drop) + 26 * drop, 10 * rest, 16 * rest)
  p.turn('jaw', -8 * hold(u, .1, .2, .5, .8))
  p.turn('rump', 3 * sink, -5 * rest)
  p.turn('kettle', 0, 0, -6 * rest)
  p.turn('lid', 0, 0, 7 * rest)
  for (const s of sides) {
   p.step('front_' + side(s), s * 2.6 * slip, 0, -2 * slip, 0, -s * 14 * slip)
   p.turn('fan_' + side(s), 0, s * 16 * rest)
  }
  plume(p, 'steam', u, {cycles: 2, strength: .6 * (1 - ease(u, .2, .5)), travel: [1.5, 9, 2]})
  blink(p, 0, [], ease(u, .44, .68))
 }
}
