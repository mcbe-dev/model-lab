import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps} from '../tones.mjs'
import {wave, smooth, hold, strike, range, hit, death} from '../curves.mjs'

const clamp = (v, low = 0, high = 1) => Math.max(low, Math.min(high, v))
const grain = (a, b, c = 0) => {
 const n = Math.sin(Math.floor(a) * 127.1 + Math.floor(b) * 311.7 + c * 74.7) * 43758.5453
 return n - Math.floor(n)
}
const mix = (a, b, t) => a + (b - a) * t
function blotch(a, b, n, seed = 0) {
 const u = a / n, v = b / n, i = Math.floor(u), j = Math.floor(v), s = smooth(u - i), t = smooth(v - j)
 return mix(mix(grain(i, j, seed), grain(i + 1, j, seed), s), mix(grain(i, j + 1, seed), grain(i + 1, j + 1, seed), s), t)
}
const tone = (name, k) => ramps[name][Math.round(clamp(k) * (ramps[name].length - 1))]
const world = paint => Object.assign(paint, {world: true})
const picture = (rows, key, col, row) => {
 const line = rows[clamp(Math.floor(row + .02), 0, rows.length - 1)]
 const [name, k] = key[line[clamp(Math.floor(col + .02), 0, line.length - 1)]]
 return tone(name, k + .1 * (grain(col * 3, row * 3, 5) - .5))
}
const along = (x, points) => {
 const i = clamp(points.findIndex(point => point[0] > x), 1, points.length - 1)
 const [a, b] = [points[i - 1], points[i]]
 return mix(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0])))
}

// The planform in rest coordinates, so that the pale border runs on across all three segments.
const lead = x => along(x, [[11, -14], [33, -11], [51, -4], [58, 2], [62, 7], [65, 11], [68, 17]])
// One bolt per wing, [out from the body, back from the nose], drawn across the panels without a break.
const bolt = [[21, -11], [29, -11], [24.5, -2], [30, -2], [16, 14], [19.5, 2.5], [14, 2.5]]
function struck(x, z) {
 let inside = false, off = 99
 bolt.forEach(([ax, az], i) => {
  const [bx, bz] = bolt[(i + 1) % bolt.length], t = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2))
  if (az > z !== bz > z && x < ax + (bx - ax) * (z - az) / (bz - az)) inside = !inside
  off = Math.min(off, Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)))
 })
 return inside ? off : -off
}
const cloth = (far, z) => .5 + .3 * (blotch(far + 9, z + 90, 5) - .5) + .1 * (grain(far, z + 50) - .5)

function hide(f) {
 const [x, y, z] = f.at
 const light = f.side === 4 ? .6 : f.side === 5 ? .24 : .34 + .02 * (y - 24)
 const seam = Math.floor(z + 80) % 8, across = Math.floor(f.side === 4 || f.side === 5 ? x + 60 : y + 60)
 let k = light + .34 * (blotch(x + 90, z + y * .7 + 90, 4) - .5) + .1 * (grain(x + 50, z + 50, y) - .5)
 if (seam === 0) k -= .2
 if (seam === 1 && across % 3 === 0) k += .24
 if (f.side < 4 && f.y === 0) k += .12
 return tone('navy', k)
}
function pale(x, z, seed = 0) {
 return tone('cloud', .8 + .34 * (blotch(x + 90, z + 90, 5, seed) - .5) + .1 * (grain(x + 70, z + 70, seed) - .5))
}
function belly(f) {
 const [x, y, z] = f.at, far = Math.abs(x)
 if (f.side < 4 && y > 24.5 + 2 * blotch(z + 60, y + 60, 3)) return tone('navy', .4 + .4 * (grain(x + z + 90, y + 60) - .5))
 for (const i of range(5)) {
  const gap = z - (-12 + i * 4 + .11 * (far - 6) ** 2)
  if (far < 3.4 || far > 9.6) break
  if (Math.abs(gap) < .5) return tone('slate', far < 4.4 || far > 8.6 ? .62 : .42)
  if (gap >= .5 && gap < 1.5) return tone('cloud', 1)
 }
 if (grain(x + 40, z + 40, 9) > .95 && far > 2) return tone('slate', .66)
 return pale(x, z)
}
function wing(f) {
 const [x, , z] = f.at, far = Math.abs(x), rib = f.x === 0 || f.x === f.W - 1
 const ahead = z - lead(far), edge = Math.min(ahead, 19 - z, (68 - far) * .9)
 if (f.side === 4) {
  const slack = Math.sin(Math.PI * (f.x + .5) / f.W)
  let k = cloth(far, z) - .12 * slack
  if (rib) k += f.y % 3 ? .2 : .32
  if (ahead < 2.6) k -= .16
  const deep = struck(far, z)
  if (deep > 0) return tone('bolt', .86 - .022 * (z + 11) + (deep < 1 ? .2 : 0) + .08 * (grain(far, z + 50, 4) - .5))
  if (deep > -1.25) return tone('navy', .06)
  return tone('navy', k)
 }
 if (f.side === 5) {
  const cloudy = blotch(far + 9, z + 90, 3, 2)
  if (edge < 1.5 + 5 * cloudy) return tone('navy', .4 + .5 * (cloudy - .5) + .2 * grain(far, z + 50) + (rib ? .12 : 0))
  if (edge < 9 && grain(far, z + 50, 3) > .84) return tone('slate', .6)
  if (rib) return tone('cloud', .52)
  return pale(far, z, 1)
 }
 return tone('navy', .3 + (f.y === 0 ? .16 : 0) + .12 * (grain(f.x, f.y, far) - .5))
}

const lid = {n: ['navy', .42], L: ['navy', .74], k: ['ink', .1], g: ['glow', .5], G: ['glow', .78], w: ['cloud', 1]}
const eyes = {
 side: ['nnnnnnnn', 'nLLLLLLn', 'kkkkkkkk', 'kGwkkGgk', 'kGkkkGgk', 'nkGGGgkn', 'nnkkkknn'],
 front: ['nnnn', 'nLLL', 'kkkk', 'kkwG', 'kkGG', 'kkGG', 'nnkk']
}
const smile = ['NNNNNNNNN', 'nnnonnnnn', 'nnnnnnnnk', 'wwwwwwwkn', 'wwwwwkkcc', 'kkkkkwwcc', 'wwwwwwwwp']
const skin = {n: ['navy', .44], N: ['navy', .66], o: ['ink', .1], k: ['ink', .05], w: ['cloud', .96], p: ['cloud', .72], c: ['pink', .6]}

const coats = {
 hide: world(hide),
 belly: world(belly),
 wing: world(wing),
 lobe: world(f => {
  const [x, y, z] = f.at
  if (f.side === 5 || f.side < 4 && f.y >= f.H - 1 - 1.4 * grain(z + 60, x + 60)) return pale(x, z, 4)
  return hide(f)
 }),
 eye: world(f => {
  const [x, y, z] = f.at
  if (f.side === 0 || f.side === 2) return picture(eyes.side, lid, z + 25.5, 34.5 - y)
  if (f.side === 1) return picture(eyes.front, lid, Math.abs(x) - 10, 34.5 - y)
  return hide(f)
 }),
 face: world(f => {
  const [x, y] = f.at
  if (f.side === 1) return picture(smile, skin, Math.abs(x), 31 - y)
  if (f.side === 5) return belly(f)
  return f.side < 4 && y < 27 ? pale(f.x, f.y) : hide(f)
 }),
 plating: f => {
  const flat = f.side > 3, end = f.x === 0 || f.x === f.W - 1
  let k = f.side === 4 ? .74 : f.side === 5 ? .3 : .64 - .36 * f.y / f.H
  k += .18 * (grain(f.x + 3, f.y + 7, f.side) - .5)
  if (!flat && f.y === 0) k += .22
  if (end && f.W > 3) k -= .16
  if (f.W > 5 && (f.x === 1 || f.x === f.W - 2)) {
   const row = Math.floor(f.H / 2)
   if (f.y === row) k = 1
   if (f.y === row + 1) k -= .22
  }
  return tone('gold', k)
 },
 band: f => {
  const third = f.side === 0 || f.side === 2 ? 0 : Math.min(f.x, f.W - 1 - f.x)
  const k = .62 + .16 * (blotch(f.x + 9, f.y + 9, 3) - .5) + .12 * (grain(f.x, f.y, 2) - .5) - (f.side === 5 ? .1 : 0)
  return third < 2 ? tone('red', k - (third ? 0 : .12)) : tone('cream', k + .16)
 },
 hem: world(f => {
  const [x, , z] = f.at, stitch = f.side > 3 && f.y === Math.floor(f.H / 2) && f.x % 3 !== 2
  return tone('navy', cloth(Math.abs(x), z) + (stitch ? .24 : f.side === 5 ? -.12 : -.06))
 }),
 // Round lobes: the notch between two of them is shallow, and the rim catches the light.
 scallop: world((f, [period]) => {
  const [x, , z] = f.at, n = +period, i = f.y % n, notch = Math.round(2.3 * (1 - Math.sin(Math.PI * (i + .5) / n)) ** 1.3)
  const depth = Math.min(f.x, f.W - 1 - f.x) - notch
  if (depth < 0) return undefined
  return tone('navy', cloth(Math.abs(x), z) + (depth === 0 ? .2 : i === 0 || i === n - 1 ? -.2 : -.04))
 }),
 glass: f => {
  if (f.side !== 1) return tone('lens', .2 + .2 * (f.x % 2))
  const slant = f.x + f.y
  return tone('lens', slant === 3 || slant === 4 ? 1 : .66 - .4 * f.y / f.H + (f.x === 0 || f.x === f.W - 1 ? -.16 : 0))
 },
 strap: f => {
  const wide = f.W >= f.H, short = wide ? f.y : f.x, run = wide ? f.x : f.y, last = (wide ? f.H : f.W) - 1
  let k = (f.side === 4 ? .66 : f.side === 5 ? .3 : .52) + .16 * (blotch(f.x + 5, f.y + 5, 3) - .5) + .08 * (grain(f.x, f.y) - .5)
  if (last && (short === 0 || short === last)) k += run % 3 ? -.14 : .26
  if (!last) k += run % 3 ? -.06 : .2
  return tone('leather', k)
 },
 pad: f => {
  const rim = Math.min(f.x, f.y, f.W - 1 - f.x, f.H - 1 - f.y)
  if (f.side === 4 && rim === 0) return (f.x + f.y) % 3 ? tone('gold', .5) : tone('gold', .86)
  return tone('leather', .26 + .16 * (grain(f.x, f.y) - .5))
 },
 buckle: f => {
  if (f.side !== 4) return tone('gold', .56 - .2 * f.y / f.H + .1 * (f.x % 2))
  const rim = Math.min(f.x, f.y, f.W - 1 - f.x, f.H - 1 - f.y)
  if (!rim) return tone('gold', f.y === 0 || f.x === 0 ? .96 : .7)
  return f.y === 2 ? tone('gold', .84) : tone('leather', .2)
 },
 kraft: f => {
  const mid = Math.abs(f.x + .5 - f.W / 2) <= 1, rim = Math.min(f.x, f.y, f.W - 1 - f.x, f.H - 1 - f.y)
  let k = (f.side === 4 ? .68 : f.side === 5 ? .3 : .56 - .16 * f.y / f.H) + .2 * (blotch(f.x + 3, f.y + 3, 3) - .5)
  if (mid && f.side !== 5) return tone('red', f.y % 2 ? .66 : .46)
  if (rim === 0) k += f.y === 0 ? .14 : -.16
  if (f.side < 4 && f.y === 2 && f.x > f.W - 3) return tone('red', .6)
  return tone('hemp', k + .08 * (grain(f.x, f.y, 8) - .5))
 },
 post: f => {
  const rim = Math.min(f.x, f.y, f.W - 1 - f.x, f.H - 1 - f.y), beat = (f.x + f.y) % 6
  const k = (f.side === 4 ? .86 : .74 - .16 * f.y / f.H) + .14 * (blotch(f.x + 3, f.y + 8, 4) - .5)
  if (rim === 0) return beat < 2 ? tone('red', .6) : beat === 3 || beat === 4 ? tone('navy', .56) : tone('cream', k)
  if (f.x >= f.W - 4 && f.x < f.W - 1 && f.y > 0 && f.y < 4) return tone(f.x === f.W - 3 && f.y === 2 ? 'cream' : 'red', .7)
  if (f.x > 1 && f.x < f.W - 5 && f.y % 2 === 0 && f.y > 1 && f.y < 7) return tone('slate', .5)
  return tone('cream', k)
 },
 sack: f => {
  const fold = Math.sin(f.x * 1.1 + 2 * blotch(f.x + 2, f.y + 2, 3))
  let k = (f.side === 4 ? .66 : f.side === 5 ? .2 : .6 - .3 * f.y / f.H) + .1 * fold + .1 * (grain(f.x, f.y, 3) - .5)
  if (f.side < 4 && f.y === f.H - 2) return tone(f.x % 3 ? 'red' : 'cream', f.x % 3 ? k - .1 : .7)
  return tone('red', k)
 },
 letter: f => {
  const lap = Math.abs(f.x + .5 - f.W / 2)
  if (f.side < 4) return tone('cream', .6 + .1 * (f.x % 2))
  if (lap < 1 && f.y >= f.H / 2 - 1 && f.y < f.H / 2 + 1) return tone('red', .66)
  return tone('cream', Math.abs(lap - (f.W / 2 - f.y)) < .7 ? .5 : .92 - .08 * grain(f.x, f.y))
 },
 flag: f => {
  const inside = Math.min(f.x, f.W - 1 - f.x), k = .64 - .2 * f.y / f.H + .12 * (grain(f.x, f.y, 5) - .5)
  return f.side !== 1 && f.side < 4 && inside > 2 ? tone('cream', k + .2) : tone('red', k)
 },
 sleeve: (f, [color]) => {
  const k = (f.side === 4 ? .7 : f.side === 5 ? .32 : .66 - .34 * f.y / f.H) + ((f.x + f.y) % 2 ? .08 : -.06)
  return tone(color, k + .08 * (grain(f.x, f.y, 6) - .5))
 },
 iron: f => tone('ink', (f.side === 4 ? .6 : .4 - .2 * f.y / f.H) + (f.y === 0 ? .2 : 0) + .12 * (grain(f.x, f.y, 2) - .5)),
 flame: f => {
  if (f.side > 3) return tone('gold', .4 + .2 * grain(f.x, f.y))
  if (f.x === 0 || f.x === f.W - 1) return tone('ink', f.y % 2 ? .3 : .42)
  const off = Math.hypot(f.x + .5 - f.W / 2, (f.y + .2 - f.H * .55) * .8)
  return tone('glow', 1.05 - .24 * off)
 }
}

// One wing from the shoulder to the tip: width, height, chord ahead of and behind the spar, then how far it turns from the panel before.
const panels = [
 {bone: 'wing_', w: 7, h: 6, front: 16, back: 16, roll: 5, yaw: 5},
 {w: 7, h: 5, front: 15, back: 15},
 {w: 7, h: 4, front: 15, back: 14},
 {bone: 'mid_', w: 6, h: 5, front: 14, back: 13, roll: 4, yaw: 8, lap: 1, paint: 'band'},
 {w: 6, h: 4, front: 13, back: 11},
 {w: 5, h: 3, front: 12, back: 9},
 {bone: 'tip_', w: 6, h: 3, front: 11, back: 7, roll: 5, yaw: 12, lap: 2},
 {w: 5, h: 2, front: 9, back: 5, roll: 5, yaw: 4, lap: 1},
 {w: 4, h: 2, front: 7, back: 3, roll: 5, yaw: 5, lap: 1},
 {w: 4, h: 1, front: 5, back: 1, roll: 6, yaw: 6, lap: 1}
]
const hems = {
 wing_: {w: 21, z: 16, yaw: 5, h: 2, d: 4, period: 7, length: 21},
 mid_: {w: 17, z: 11.5, yaw: 10, h: 2, d: 4, period: 6, length: 18},
 tip_: {w: 15, z: 5.5, yaw: 12, roll: 5, h: 1, d: 3, period: 6, length: 18}
}

function build({bone, box, within, hull, hoop}) {
 const back = {upper: 'hide', lower: 'belly', split: 1, c: 3}
 bone('heart', 0, 28, 0, null)
 hull({z: -4, d: 24, y: 28, W: 13, H: 8, sag: 7, ...back})
 hoop({z: -16.2, d: 2, y: 28.3, W: 14.5, H: 9, c: 3, drop: 1}, 'strap')
 box('hide', 0, 29.7, 14, 21, 6, 14)
 box('hide', 0, 34, 14, 15, 3, 14)
 box('belly', 0, 24.6, 14, 17, 5, 14)
 box('hide', 0, 29.5, 23.5, 12, 6, 8)
 box('belly', 0, 25.8, 23.5, 10, 3, 8)

 box('pad', 0, 36.3, -1, 21, 1, 24)
 box('post', 4, 40.5, -6.5, 12, 7, 11)
 box('kraft', -6.2, 40, -6.5, 8, 6, 11)
 box('letter', -5.6, 43.5, -7, 7, 1, 9, {yaw: 9})
 box('sack', 0, 39.5, 5.5, 19, 5, 10)
 box('sack', 0, 42.5, 5.5, 17, 3, 8)
 box('letter', 0, 40.4, 10.4, 7, 5, 2)
 for (const z of [-6.5, 5.5]) {
  box('strap', 0, 44.6, z, 24, 1, 3)
  for (const s of sides) {
   box('strap', s * 11.2, 39.6, z, 2, 10, 3)
   box('plating', s * 11.6, 34.8, z, 3, 2, 5)
  }
  box('buckle', z < 0 ? -5 : 5, 45, z, 5, 2, 5)
 }
 within([0, 34.5, 17.5], {pitch: 22}, () => {
  box('hide', 0, 2, 0, 3, 5, 12)
  box('flag', 0, 6.5, 1.2, 2, 5, 9)
  box('plating', 0, 9.8, 2.4, 3, 2, 7)
 })

 bone('head', 0, 28, -14)
 hull({z: -20.8, d: 10, y: 28.2, W: 12, H: 7, ...back, lower: null})
 box('belly', 0, 26, -20.8, 22, 3, 10)
 box('belly', 0, 24, -20.9, 18, 4, 10)
 box('face', 0, 27.5, -27, 18, 7, 4)
 box('hide', 0, 31.6, -26.2, 17, 3, 5, {pitch: -30})
 for (const s of sides) {
  box('eye', s * 12, 31, -21.5, 4, 7, 8)
  box('hide', s * 12.3, 34.8, -22.2, 5, 2, 8, {roll: -s * 10})
 }
 for (const s of sides) {
  within([s * 5, 37.6, -20.6], {pitch: 28}, () => {
   box('strap', 0, 0, 1.6, 7, 6, 2)
   box('plating', 0, 0, 0, 8, 7, 2)
   box('glass', 0, 0, -1, 6, 5, 2)
  })
 }
 within([0, 37.6, -20.6], {pitch: 28}, () => box('plating', 0, 0, .2, 3, 2, 2))

 for (const s of sides) {
  within([s * 11.4, 26.8, -25], {yaw: -s * 6, pitch: -6}, () => {
   bone('horn_' + side(s), 0, 0, 0, 'head')
   box('lobe', 0, 0, -3, 5, 6, 8)
   within([0, 0, -7], {yaw: s * 14, pitch: 12}, () => {
    bone('curl_' + side(s), 0, 0, 0, 'horn_' + side(s))
    box('sleeve:red', 0, 0, -.4, 6, 6, 2)
    box('lobe', 0, 0, -3, 4, 5, 6)
    within([0, .3, -5.6], {yaw: s * 22, pitch: 20}, () => {
     box('lobe', 0, 0, -1.6, 3, 4, 5)
     box('plating', 0, .2, -4.6, 4, 3, 3)
    })
   })
  })
 }

 for (const s of sides) {
  const segment = (i, x, y, z, parent) => {
   const {bone: name, w, h, front, back: rear, roll = 0, yaw = 0, lap = 0, paint = 'wing'} = panels[i]
   within([x, y, z], {roll: s * roll, yaw: -s * yaw}, () => {
    const mid = s * (w - lap) / 2
    if (name) {
     bone(name + side(s), 0, 0, 0, parent)
     const hem = hems[name]
     within([s * hem.w / 2, 0, hem.z], {yaw: s * hem.yaw, roll: s * (hem.roll ?? 0)}, () => {
      box('hem', 0, 0, 0, hem.w, hem.h, hem.d)
      box('scallop:' + hem.period, 0, 0, 1.7, 0, hem.length, 7, {roll: 90})
     })
    }
    box(paint, mid, 0, (rear - front) / 2, w + lap, h, front + rear)
    box('plating', mid, 0, -front - .5, w + lap, h + 1, 3, {yaw: i > 6 ? -s * 12 : 0})
    if (panels[i + 1]) segment(i + 1, s * w, 0, 0, name ? name + side(s) : parent)
    else box('plating', s * (w + .5), 0, -1.6, 3, 2, 5, {yaw: -s * 14})
   })
  }
  segment(0, s * 11, 28, 2, 'heart')
 }

 const links = [['hide', 6], ['sleeve:red', 5], ['sleeve:cream', 4], ['sleeve:red', 4], ['sleeve:cream', 3]]
 links.forEach(([paint, n], i) => {
  const z = 26 + 7 * i
  bone('tail_' + i, 0, 28, z, i ? 'tail_' + (i - 1) : 'heart')
  box(paint, 0, 28, z + 3.5, n, n, 8)
  box('plating', 0, 28, z + .6, n + 1, n + 1, 2)
 })
 box('plating', 0, 28.4, 61.4, 4, 5, 2)
 box('iron', 0, 30, 65, 2, 1, 8)
 box('iron', 0, 28.4, 63.6, 1, 1, 5, {pitch: -40})
 bone('lamp', 0, 29.6, 67.4, 'tail_4')
 box('plating', 0, 28.4, 67.4, 1, 3, 2)
 box('plating', 0, 26.6, 67.4, 4, 1, 4)
 box('iron', 0, 25.4, 67.4, 7, 2, 7)
 box('flame', 0, 21.6, 67.4, 6, 6, 6)
 box('iron', 0, 18, 67.4, 7, 2, 7)
 box('plating', 0, 16.6, 67.4, 3, 1, 3)
}

const chain = ['wing_', 'mid_', 'tip_'], lags = [0, .17, .34]
// How far the trailing parts lag behind the idle pose at u = 0, measured from the built clip.
const drift = {
 horn_right: [1, .1, 0], horn_left: [1, -.1, 0], curl_right: [2.3, .1, .5], curl_left: [2.4, .5, -.4], tail_0: [-.4, -.5, -.1],
 tail_1: [-.1, -.7, -.1], tail_2: [.6, -.1, 0], tail_3: [1.9, 1.3, .6], tail_4: [4.3, 3.9, 2.5], lamp: [.4, 0, 6.4]
}
const loose = (hz, fade, limit) => ({hz, fade, limit})

const ray = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'glide', length: 2, loop: true, travel: true},
  {key: 'roll', length: 2.6, gesture: true, step: .05}, {key: 'dive', length: 2.2, trigger: true}, hit(), death(2.8)
 ],
 trail: {
  ...Object.fromEntries(range(5).map(i => ['tail_' + i, loose(1.5 - i * .1, .5, 14)])),
  lamp: loose(1.1, .35, 26),
  horn_left: loose(2.2, .5, 10), horn_right: loose(2.2, .5, 10), curl_left: loose(1.8, .45, 14), curl_right: loose(1.8, .45, 14)
 },
 // One wave runs from the shoulder out; each segment dips its leading edge while it presses down.
 flap(p, u, amount) {
  for (const s of sides) chain.forEach((name, i) => p.turn(
   name + side(s), amount * .2 * wave(u, lags[i] - .25), 0, s * amount * [.8, .85, 1.1][i] * wave(u, lags[i])
  ))
  p.move('heart', 0, -amount * .17 * wave(u, .06))
  p.turn('heart', amount * .1 * wave(u, .3))
 },
 tail(p, u, yaw, pitch = 0) {
  for (const i of range(5)) p.turn('tail_' + i, pitch * wave(u, .3 + i * .1), yaw * wave(u, .1 + i * .14))
 },
 spread(p, fold) {
  for (const s of sides) chain.forEach((name, i) => {
   const [pitch, yaw, roll] = fold[i]
   p.turn(name + side(s), pitch, -s * yaw, s * roll)
  })
 },
 // `k` fades the pose: the one-shots lie over the pose that idle has at u = 0, so they start and end in it.
 idle(p, u, k = 1) {
  ray.flap(p, u, 9 * k)
  ray.tail(p, u, 4 * k, 1.5 * k)
  const glance = hold(u, .46, .56, .7, .84)
  p.turn('head', 1.5 * k * wave(u, .2) + 2 * glance, 7 * glance, 3 * glance)
  for (const s of sides) {
   p.turn('horn_' + side(s), 4 * k * wave(u, .25), s * 3 * k * wave(u, .2))
   p.turn('curl_' + side(s), 5 * k * wave(u, .4), s * 6 * k * wave(u, .35))
  }
 },
 rest(p, k = 1) {
  ray.idle(p, 0, k)
  for (const [name, turns] of Object.entries(drift)) p.turn(name, ...turns.map(v => v * k))
 },
 glide(p, u) {
  ray.flap(p, u, 20)
  ray.tail(p, u, 8, 2.5)
  p.turn('heart', -3)
  p.turn('head', 3 - 2 * wave(u, .36))
  for (const s of sides) p.turn('curl_' + side(s), 4 * wave(u, .4), s * 3 * wave(u, .3))
 },
 roll(p, u) {
  ray.rest(p)
  const turn = smooth((u - .15) / .66), tuck = hold(u, .06, .28, .62, .92)
  const windup = hold(u, 0, .13, .17, .34), settle = hold(u, .7, .8, .82, 1)
  p.move('heart', 0, 28 * hold(u, .06, .34, .56, .96) - 3 * windup)
  p.turn('heart', 4 * windup, 0, 360 * turn - 9 * windup + 5 * settle)
  ray.spread(p, [[0, 4, 14], [0, 8, 28], [0, 10, 32]].map(turns => turns.map(v => v * tuck)))
  for (const s of sides) p.turn('curl_' + side(s), 6 * tuck, s * 14 * tuck)
 },
 dive(p, u) {
  ray.rest(p)
  const wind = hold(u, 0, .28, .34, .5), stoop = hold(u, .36, .5, .58, .7), flare = hold(u, .58, .72, .76, 1)
  p.move('heart', 0, 14 * wind + 7 * stoop + 3 * flare, 9 * wind - 26 * hold(u, .4, .6, .7, 1))
  p.turn('heart', 22 * wind - 30 * stoop + 15 * flare)
  p.turn('head', -8 * wind + 10 * stoop - 5 * flare)
  const poses = [[[2, 0, 11], [3, 0, 14], [2, 0, 15]], [[0, 3, 12], [0, 15, -14], [0, 20, -12]], [[6, -2, -10], [6, -2, 10], [4, 0, 16]]]
  poses.forEach((pose, i) => ray.spread(p, pose.map(turns => turns.map(v => v * [wind, stoop, flare][i]))))
  for (const s of sides) p.turn('curl_' + side(s), 8 * wind - 10 * stoop, s * (14 * stoop - 4 * flare))
 },
 hit(p, u) {
  ray.rest(p)
  const k = hold(u, 0, .3, .36, 1)
  p.move('heart', 0, 1.5 * k, 3 * k)
  p.turn('heart', 8 * k, 0, 7 * k)
  p.turn('head', 4 * k, -5 * k)
  ray.spread(p, [[0, 0, 9 * k], [0, 0, 6 * k], [0, 0, 8 * k]])
 },
 death(p, u) {
  ray.rest(p, 1 - smooth(u / .3))
  const stall = hold(u, 0, .16, .2, .4), slip = hold(u, .16, .36, .42, .56), down = clamp((u - .2) / .34) ** 2
  const flutter = wave(u, 0, 5) * (1 - smooth(u / .4))
  p.move('heart', -7 * smooth((u - .16) / .42), 5 * stall, 5 * stall - 15 * smooth((u - .22) / .62))
  p.turn('heart', 18 * stall - 5 * hold(u, .34, .44, .48, .56), 6 * smooth((u - .2) / .5), 18 * slip)
  p.turn('head', 5 * stall, 7 * smooth((u - .6) / .2))
  for (const s of sides) {
   const at = s < 0 ? .52 : .64, air = 18 * hold(u, .18, .38, at, at + .16), flat = smooth((u - at) / .16)
   p.turn('wing_' + side(s), 0, 0, s * (8 * flutter + air - 17 * flat))
   p.turn('mid_' + side(s), 0, 0, s * (9 * flutter + .7 * air + 9 * flat))
   p.turn('tip_' + side(s), 0, 0, s * (12 * flutter + air - 7 * flat + 7 * strike(u, at + .19, .06)))
   p.turn('horn_' + side(s), -7 * smooth((u - .5) / .2))
  }
  const rest = smooth((u - .4) / .3)
  range(5).forEach(i => p.turn('tail_' + i, [7, 1, -1, -3, -4][i] * rest, [4, 7, 8, 7, 5][i] * rest))
  p.turn('lamp', 0, 0, 87 * smooth((u - .72) / .13))
  p.land(down, /^(heart|head|wing|mid|tip)/)
  p.move('heart', 0, .9 * strike(u, .6, .05))
 }
}

export default {
 id: 'tempest_ray',
 story: 'A ray rides the front edge of every storm with the overnight mail on its back. The lamp on its tail warns whoever flies behind.',
 role: 'Creature', health: 48, collision: {width: 2, height: 1.6}, yaw: .62, pitch: .5, floats: true,
 egg: ['#29596f', '#eeb02e'], build, coats, motion: ray
}
