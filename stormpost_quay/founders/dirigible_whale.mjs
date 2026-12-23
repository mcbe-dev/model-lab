import {sides} from '../kit.mjs'
import {side} from '../../_build/sides.mjs'
import {ramps} from '../tones.mjs'
import {wave, breath, smooth, hold, knots, hit, death} from '../curves.mjs'

const {min, max, floor, round, hypot, abs, sin, cos, PI} = Math

// Paint. Tones run from 0 (darkest) to 1 (brightest) of a shared ramp.
const value = hex => parseInt(hex.slice(1, 3), 16) * .3 + parseInt(hex.slice(3, 5), 16) * .59 + parseInt(hex.slice(5, 7), 16) * .11
const tones = Object.fromEntries(Object.entries(ramps).map(([name, ramp]) => [name, Object.values(ramp).filter(c => typeof c === 'string').sort((a, b) => value(a) - value(b))]))
const pick = (name, k) => tones[name][max(0, min(tones[name].length - 1, round(k * (tones[name].length - 1))))]
const grain = (a, b = 0, c = 0) => {
 const n = sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453
 return n - floor(n)
}
const world = paint => Object.assign(paint, {world: true})
const light = f => [0, .02, 0, -.06, .12, -.16][f.side]
const rim = f => min(f.x, f.y, f.W - 1 - f.x, f.H - 1 - f.y)
const isFlank = f => f.side === 0 || f.side === 2
const speck = f => (grain(f.x, f.y, f.side) - .5) * .06
const weigh = t => t * t * (3 - 2 * t)
// Soft clouds of tone, some six texels wide, that run on from box to box.
const mottle = (a, b, size = 6) => {
 const x = a / size + 40, y = b / size + 40, i = floor(x), j = floor(y), u = weigh(x - i), v = weigh(y - j)
 return (grain(i, j) * (1 - u) + grain(i + 1, j) * u) * (1 - v) + (grain(i, j + 1) * (1 - u) + grain(i + 1, j + 1) * u) * v - .5
}
// Two quiet tones for faces that hide inside the hull.
const plain = (f, name, k) => pick(name, k + ((f.x + f.y) % 5 ? 0 : .2))

const boltRows = [
 '............', '.....####...', '....####....', '...####.....', '..####......', '.#########..', '.....####...',
 '....####....', '...####.....', '...###......', '..###.......', '..##........', '.##.........', '............'
]
const letters = ['###.###.###.###', '#.#.#.#.#....#.', '###.#.#.###..#.', '#...#.#...#..#.', '#...###.###..#.']
const letterRows = ['nnnnnnnnnnn', 'nn.......nn', 'n.n.....n.n', 'n..nn.nn..n', 'n....r....n', 'n.........n', 'nnnnnnnnnnn']

// The bolt panel: navy enamel in a brass frame on the shoulder.
function crest(s, y, z) {
 if (z < -23 || z > -9 || y < 59) return
 const px = floor(s > 0 ? z + 23 : -9 - z), py = floor(75 - y)
 if (py < 0) return
 const edge = min(px, 13 - px, py, 15 - py)
 if (edge === 0) return pick('gold', py === 0 ? .95 : py === 15 ? .3 : (px + py) % 5 ? .65 : .82)
 const row = boltRows[py - 1], c = px - 1
 if (row[c] === '#') return pick('bolt', row[c - 1] === '#' ? .62 : .95)
 if (row[c - 1] === '#') return pick('navy', .08)
 if (edge === 1 && (px === 1 || px === 12) && (py === 1 || py === 14)) return pick('gold', .9)
 return pick('navy', .5 - py * .016 + (edge === 1 ? py === 1 ? .22 : -.12 : 0) + (grain(px, py) - .5) * .12)
}

// The name of the line, painted straight on the canvas below the engine strut.
function lettering(s, y, z) {
 const col = s > 0 ? floor(z) - 5 : 19 - floor(z), line = floor(67 - y)
 const row = letters[line], above = letters[line - 1]
 if (row?.[col] === '#') return pick('cream', .86)
 if (above?.[col - 1] === '#') return pick('red', .12)
}

// Doped red canvas in broad quiet panels with thin seams. Rivets stay on the hoops.
const seams = [-52, -15, 12, 24, 36, 58, 68]
const canvas = world((f, args = []) => {
 const [x, y, z] = f.at, part = args?.[0], s = x > 0 ? 1 : -1, flank = isFlank(f)
 if (f.side === 5) return part === 'head' ? pick('pink', .3 - (f.x % 4 === 0 ? .2 : 0) + speck(f)) : plain(f, 'red', .1)
 if (part === 'head') {
  if (flank && z > -42 && z < -33 && y < 58.6 + (z + 42) * .4) return pick('ink', .15)
 } else if (flank) {
  const art = crest(s, y, z) ?? lettering(s, y, z)
  if (art) return art
 }
 // A darned patch on top of the back.
 if (f.side === 4 && y > 79 && z > 7 && z < 17 && x > -9 && x < 3) {
  const edge = min(z - 7, 17 - z, x + 9, 3 - x)
  return edge < 1 ? pick('red', .15) : pick('red', .82 + mottle(x, z, 4) * .2)
 }
 if (part !== 'head' && (f.side === 1 || f.side === 3)) return plain(f, 'red', .34)
 const around = f.side === 4 ? x : y
 let k = .5 + (y - 68) * .012 + light(f) * .8 + mottle(f.side === 1 || f.side === 3 ? x : z, around) * .3
 if (f.side !== 1 && f.side !== 3) {
  for (const seam of seams) if (floor(z) === seam) k -= .2
  for (const [hoop, half] of [[-27, 3], [-3, 4], [45, 3]]) if (abs(abs(z - hoop) - half - .5) < .5) k -= .2
 } else if (part === 'head' && abs(abs(x) - 11.5) < .5) k -= .18
 if (f.side === 1 && f.y === 0) k += .16
 // Worn paint, only on the brow and the shoulders.
 if (f.side !== 3 && rim(f) === 0 && (z < -58 || abs(z + 12) < 5) && grain(floor(z / 3), floor(around / 3), 9) > .86) k = .95
 return f.side === 3 ? plain(f, 'red', .34) : pick('red', k)
})

// Cream belly: long throat pleats under one straight brass piping.
const pleats = world((f, args = []) => {
 const [x, y, z] = f.at, jaw = args?.[0] === 'jaw', flank = isFlank(f)
 if (f.side === 4) return jaw ? plain(f, 'pink', .22 + (abs(x) < 9 ? .1 : 0)) : plain(f, 'red', .1)
 if (flank && !jaw && f.y === 0 && f.H > 2 && y > 54) return pick('gold', .7)
 if (flank && !jaw && f.y === 1 && y > 53) return pick('cream', .2)
 if (jaw && f.y === 0 && (flank || f.side === 1) && y > 54) return pick('cream', .95)
 const g = (flank ? f.y : f.x) % 4
 return pick('cream', [.3, .6, .86, .74][g] + (y - 48) * .009 + light(f) * .7 + (g ? mottle(z, x + y, 7) * .22 : 0))
})

// The stem of the tail is one box: canvas above, pleats below.
const stem = world((f, args, styles) => {
 const [, y, z] = f.at, b = y - 75.8 - (z - 79.5) * .32
 if (f.side === 5 || b < -1.5) return pick('cream', [.3, .6, .85, .7][(isFlank(f) ? f.y : f.x) % 4] + light(f) * .6 + speck(f))
 if (b < -.5) return pick('gold', .7)
 return pick('red', .5 + b * .03 + light(f) + mottle(z, y) * .3)
})

// Hoops: brass lips around a navy band with a row of rivets, or plain brass.
const girdle = world((f, args = []) => {
 const y = f.at[1], shade = (y - 62) * .006 + light(f) * .8, flank = isFlank(f)
 if (f.side === 1 || f.side === 3) return pick('gold', (f.x === 0 || f.y === 0 ? .72 : .46) + shade)
 const deep = flank ? f.W : f.H, across = flank ? f.x : f.y, along = flank ? f.y : f.x, edge = min(across, deep - 1 - across)
 const gilt = args?.[0] === 'brass'
 if (edge === 0) return pick('gold', .8 + shade + speck(f))
 if (edge === 1 && deep > 6) return pick('gold', .4 + shade)
 const middle = floor(deep / 2)
 if (across === middle && along % 6 === 2) return pick('gold', .98)
 if (across === middle && along % 6 === 3) return pick(gilt ? 'gold' : 'navy', .15)
 return gilt ? pick('gold', .56 + shade + speck(f)) : pick('navy', .46 + shade + speck(f) + (across === middle - 1 ? .1 : 0))
})

// Turned brass with a bright upper lip and a dark lower one.
const brass = f => {
 return pick('gold', .58 + light(f) + (f.y === 0 ? .26 : f.y === f.H - 1 ? -.26 : 0) + (f.x === 0 ? .1 : f.x === f.W - 1 ? -.12 : 0) + speck(f))
}

// Control surfaces: navy canvas over brass ribs with a cream trailing hem.
// The arguments give the middle line of the chord, z = a + b * |x| (or * y).
const fan = world((f, args = []) => {
 const [x, y, z] = f.at, [a, b, axis] = args, upright = axis === 'y', open = upright ? isFlank(f) : f.side > 3
 if (!open) return pick('navy', .3 + light(f) + (f.y === 0 || f.x === 0 ? .24 : 0))
 const chord = upright ? f.x : f.y, size = upright ? f.W : f.H, span = upright ? f.y : f.x
 const edge = min(chord, size - 1 - chord), rear = z > +a + b * (upright ? y : abs(x))
 if (rear && edge === 0) return pick('cream', .84)
 if (rear && edge === 1) return pick('navy', .15)
 if (!rear && edge === 0) return pick('navy', .78)
 if (span % 7 === 3) return pick('gold', .56 + light(f) * .8)
 if (span % 7 === 4) return pick('navy', .16)
 return pick('navy', .44 + (rear ? -.05 : .1) + light(f) * .8 + mottle(x, upright ? y : z, 5) * .2)
})

// A calm eye behind a porthole. Drawn around the center of the pane.
const eye = world(f => {
 if (!isFlank(f)) return plain(f, 'ink', .2)
 const a = f.at[2] + 44, b = f.at[1] - 68, r = hypot(a, b)
 if (r > 5.9) return pick('gold', .5 + b * .05)
 if (r > 5) return pick('ink', b > 0 ? .1 : .3)
 const lid = 2.8 - a * .14
 if (b > lid + .9) return pick('red', .42 + (b - lid) * .1)
 if (b > lid - .1) return pick('ink', .05)
 if (b < -3.6 + a * a * .06) return pick('red', .62)
 const i = hypot(a, b + .5)
 if (abs(a + 1) < .6 && abs(b - 1) < .6) return pick('cream', 1)
 if (i < 2.2) return pick('ink', .05)
 if (i < 2.6) return pick('glow', .62)
 if (i < 3.7) return pick('glow', b < 0 ? 1 : .82)
 return pick('cream', b > .5 ? .6 : .88)
})

const glass = f => {
 if (f.side !== 1) return plain(f, 'ink', .2)
 const a = f.x + .5 - f.W / 2, b = f.y + .5 - f.H / 2, r = hypot(a, b)
 if (r > 5.7) return pick('gold', .5 - b * .04)
 if (r > 4.7) return pick('ink', b < 0 ? .1 : .3)
 const d = a + b
 if (d > -5 && d < -2.4 && r < 4.2) return pick('lens', 1)
 if (d > -1.5 && d < -.4 && r < 4) return pick('lens', .85)
 return pick('lens', .5 + b * .06 + (r > 3.8 ? -.16 : 0))
}

const airscrew = f => {
 if (f.side !== 1 && f.side !== 3) return pick('leather', .4)
 const edge = f.x === 0 ? -.2 : f.x === f.W - 1 ? .08 : 0
 if (f.y < 2 || f.y === 4 || f.y === 5) return pick('red', .66 + edge)
 if (f.y < 6) return pick('cream', .9 + edge)
 if (f.y === 6) return pick('gold', .6)
 return pick('wood', .62 + edge + (f.x === 1 ? .16 : 0) + (grain(f.x, floor(f.y / 3)) - .5) * .16)
}

const nacelle = world(f => {
 const [, y, z] = f.at, k = .46 + (y - 72) * .03 + light(f) + speck(f)
 if (z > 18 && z < 19) return pick('gold', .7 + (y - 72) * .04)
 if (isFlank(f) && z > 11 && z < 17 && abs(y - 72) < 3) return floor(y) % 2 ? pick('ink', .1) : pick('navy', .75)
 if (rim(f) === 0) return pick('navy', k + (f.y === 0 ? .25 : -.12))
 if (z < 11 && z > 10 && floor(y) % 3 === 0) return pick('gold', .8)
 return pick('navy', k)
})

const belt = f => {
 const across = f.W < f.H ? f.x : f.y, along = f.W < f.H ? f.y : f.x, wide = min(f.W, f.H), center = floor(max(f.W, f.H) / 2)
 if (f.side === 4 && abs(along - center) < 3) {
  const edge = abs(along - center) === 2 || across === 0 || across === wide - 1
  return edge ? pick('gold', .8) : along === center ? pick('gold', .95) : pick('leather', .15)
 }
 if (wide > 2 && (across === 0 || across === wide - 1)) return pick('leather', .22)
 return pick('leather', .52 + light(f) + speck(f))
}

// The gondola walls: red enamel panels in brass, an envelope amidships and a lit port at each end.
const carriage = world(f => {
 const [x, , z] = f.at, k = .56 - f.y * .03 + speck(f)
 if (f.side > 3) return pick('gold', .7 + speck(f))
 if (f.y === 0) return pick('gold', .85)
 if (f.y === f.H - 1) return pick('navy', .4 + speck(f))
 if (isFlank(f)) {
  const t = floor(z + 14), m = min(t, 43 - t)
  if (m === 0 || m === 10) return pick('gold', f.y % 3 === 1 ? .95 : .6)
  if (m === 11 || m === 1) return pick('red', .22)
  if (m < 10) {
   const r = hypot(m - 5.5, f.y - 4)
   if (r < 1.6) return pick('glow', f.y < 4 ? 1 : .7)
   if (r < 2.9) return pick('gold', f.y < 4 ? .85 : .45)
   return pick('red', k)
  }
  const mark = letterRows[f.y - 1]?.[t - 16]
  if (mark) return mark === 'n' ? pick('leather', .3) : mark === 'r' ? pick('red', .8) : pick('cream', .84)
  if (t === 15 || t === 27) return pick('red', .25)
  return pick('red', k + (f.y === 1 ? .14 : 0))
 }
 const t = abs(x)
 if (t < 6 && f.y > 2 && f.y < 6) return f.y === 4 && t < 5 ? pick('ink', .05) : pick('gold', f.y === 3 ? .9 : .5)
 if (t > 9 && t < 10) return pick('gold', .6)
 return pick('red', k)
})

const lantern = f => {
 if (f.side > 3) return pick('glow', rim(f) ? 1 : .6)
 if (f.x === 0 || f.x === f.W - 1) return pick('ink', f.y % 3 ? .3 : .55)
 return pick('glow', f.y < 1 ? .55 : f.y > 1 && f.y < 5 ? 1 : .75)
}

const baleen = f => f.side > 3 ? plain(f, 'pink', .3) : pick('cream', (f.W > f.H ? f.x : f.x) % 2 ? .3 : .8 - f.y * .04)

const lip = f => pick('red', .6 + light(f) + (f.y === 0 ? .2 : f.y === f.H - 1 ? -.32 : 0) + (f.x % 7 === 0 ? -.12 : 0) + speck(f))

const coats = {canvas, pleats, stem, girdle, brass, fan, eye, glass, airscrew, nacelle, belt, carriage, lantern, baleen, lip}

const skin = {upper: 'canvas', lower: 'pleats'}

function build({bone, box, within, hull, hoop}) {
 bone('heart', 0, 62, 0, null)
 hull({z: -14, d: 26, y: 62, W: 21, H: 19, sag: 24, c: 6, ...skin})
 hull({z: 11, d: 26, y: 62, W: 20, H: 18, sag: 22, c: 6, ...skin})
 hoop({z: -3, d: 8, y: 62, W: 23, H: 21, sag: 25, c: 7}, 'girdle')
 hoop({z: -27, d: 6, y: 62, W: 23, H: 21, sag: 27, c: 7}, 'girdle:brass')
 box('brass', 0, 84, -3, 10, 3, 6)
 for (const s of sides) {
  box('brass', s * 29, 71.5, 14, 18, 3, 6)
  box('brass', s * 28, 78.2, 14, 24, 2, 4, {roll: -s * 10})
  box('nacelle', s * 41, 72, 13.5, 8, 8, 13)
  box('brass', s * 41, 72, 7.5, 10, 10, 3)
  box('brass', s * 41, 72, 21, 5, 5, 3)
  box('brass', s * 13, 38.7, -10.5, 6, 4, 5)
  box('brass', s * 13, 39.5, 21.5, 6, 5, 6)
 }

 bone('head', 0, 58, -27)
 hull({z: -41, d: 28, y: 62, W: 22, H: 20, c: 7, upper: 'canvas:head', lower: null})
 hull({z: -57, d: 8, y: 62, W: 20, H: 17, c: 7, upper: 'canvas:head', lower: null})
 box('lip', 0, 58.5, -48, 46, 3, 15)
 box('lip', 0, 58.5, -59, 42, 3, 9)
 box('canvas:head', 0, 69, -62, 24, 12, 4)
 box('pleats:jaw', 0, 49, -29.5, 38, 17, 3)
 box('baleen', 0, 55, -58, 28, 6, 2)
 for (const s of sides) {
  box('baleen', s * 15, 54.5, -43, 2, 7, 24)
  box('lip', s * 21.7, 60, -37.5, 3, 3, 9, {pitch: -22})
  box('eye', s * 22.2, 68, -44, 2, 10, 10)
  for (const e of sides) {
   box('brass', s * 22.7, 68 + e * 6.5, -44, 3, 3, 10)
   box('brass', s * 22.7, 68, -44 + e * 6.5, 3, 10, 3)
  }
  box('lip', s * 22.6, 77, -44, 4, 3, 17, {pitch: 6, roll: s * 12})
  box('belt', s * 13, 82.5, -41, 5, 2, 22)
  within([s * 10, 86, -55], {pitch: 24, yaw: -s * 6}, () => {
   box('leather', 0, 0, 3, 13, 13, 4)
   box('glass', 0, 0, 0, 10, 10, 2)
   for (const e of sides) {
    box('brass', 0, e * 6.5, -.5, 10, 3, 4)
    box('brass', e * 6.5, 0, -.5, 3, 10, 4)
   }
  })
 }
 box('leather', 0, 86, -54, 5, 4, 4, {pitch: 24})

 bone('jaw', 0, 38, -28, 'head')
 hull({z: -41, d: 27, y: 62, W: 22, H: 26, c: 8, upper: null, lower: 'pleats:jaw'})
 hull({z: -57, d: 7, y: 62, W: 20, H: 20, c: 8, upper: null, lower: 'pleats:jaw'})
 box('pleats:jaw', 0, 51, -62, 26, 12, 4)
 box('pink', 0, 57.5, -43, 14, 3, 16)

 for (const s of sides) {
  bone('fin_' + side(s), s * 20, 52, -17)
  within([s * 21, 52, -17], {roll: -s * 26, yaw: -s * 18}, () => {
   box('girdle', s * 2, 0, 0, 6, 9, 13)
   box('fan:-23.7:.32', s * 11, 0, 0, 13, 4, 16)
   box('fan:-23.7:.32', s * 23, 0, -.5, 12, 3, 13)
   box('fan:-23.7:.32', s * 31, 0, -1, 5, 2, 9)
   box('brass', s * 16, 0, -7.8, 24, 5, 2)
  })
  bone('prop_' + side(s), s * 41, 72, 4.5)
  box('brass', s * 41, 72, 4.5, 5, 5, 3)
  box('gold', s * 41, 72, 2, 3, 3, 2)
  for (let i = 0; i < 3; i++) within([s * 41, 72, 4.5], {roll: i * 120}, () => box('airscrew', 0, 9, 0, 4, 14, 1, {yaw: 24}))
 }

 bone('tail_0', 0, 63, 23)
 hull({z: 28, d: 12, y: 63, W: 18, H: 16, sag: 19, c: 5, pitch: -8, ...skin})
 hull({z: 38, d: 12, y: 65, W: 15, H: 14, sag: 16, c: 5, pitch: -10, ...skin})
 box('girdle', 0, 80, 31, 7, 4, 15, {pitch: -8})
 within([0, 81, 31], {pitch: 12}, () => {
  box('fan:-9.5:.5:y', 0, 5.5, 0, 4, 11, 14)
  within([0, 10, 1.5], {pitch: 16}, () => {
   box('fan:-9.5:.5:y', 0, 4, 0, 3, 9, 10)
   within([0, 8, 1], {pitch: 20}, () => box('fan:-9.5:.5:y', 0, 3.5, 0, 2, 8, 6))
  })
 })
 bone('tail_1', 0, 67, 43, 'tail_0')
 hoop({z: 45, d: 6, y: 67, W: 16, H: 15, sag: 17, c: 5, pitch: -12}, 'girdle')
 hull({z: 53, d: 18, y: 68.8, W: 12, H: 11, c: 4, split: 3, pitch: -13, ...skin})
 bone('tail_2', 0, 71, 62, 'tail_1')
 hull({z: 68, d: 14, y: 72.3, W: 9, H: 8, c: 3, split: 2, pitch: -16, ...skin})
 box('stem', 0, 75.8, 79.5, 12, 11, 12, {pitch: -18})
 bone('fluke', 0, 78, 85, 'tail_2')
 box('girdle:brass', 0, 78, 85.5, 14, 11, 4, {pitch: -14})
 // The flukes: a broad crescent, thick at the root, with a notch in the middle.
 within([0, 79.5, 89], {pitch: -20}, () => {
  box('girdle', 0, 0, 0, 13, 9, 11)
  for (const s of sides) within([s * 4, 0, -5], {yaw: -s * 12, roll: s * 8}, () => {
   box('fan:90:.42', s * 9, 0, 6.5, 18, 6, 13)
   box('brass', s * 9, 0, -.5, 18, 7, 3)
   within([s * 16.5, 0, 0], {yaw: -s * 14, roll: s * 8}, () => {
    box('fan:90:.42', s * 8, 0, 9, 17, 4, 18)
    box('brass', s * 8, 0, -.5, 17, 5, 2)
    within([s * 15, 0, .5], {yaw: -s * 16, roll: s * 6}, () => {
     box('fan:90:.42', s * 6.5, 0, 6.5, 14, 3, 13)
     box('brass', s * 6.5, 0, -.5, 14, 4, 2)
     within([s * 12.5, 0, 1], {yaw: -s * 14}, () => box('fan:90:.42', s * 3.5, 0, 3.5, 8, 2, 7))
    })
   })
  })
 })

 bone('gondola', 0, 44, 8)
 box('deck', 0, 10.5, 8, 24, 3, 42)
 for (const s of sides) {
  box('carriage', s * 13, 15.5, 8, 3, 9, 44)
  box('carriage', 0, 15.5, 8 + s * 21, 23, 9, 3)
  box('leather', s * 13, 24, 8, 2, 2, 38)
  box('leather', 0, 24, 8 + s * 21, 22, 2, 2)
  for (const e of sides) box('brass', s * 13, 18.5, 8 + e * 21, 4, 16, 4)
  box('rope', s * 13, 33.5, 25.2, 2, 18, 2, {pitch: -26})
  box('ink', s * 8, 24, 34.5, 2, 2, 9)
 }
 box('cream+airmail+string:4', -5, 18.5, -4, 12, 13, 12)
 box('red+bolt', 6, 17.5, -3, 9, 11, 10)
 box('cream+string:4+bolt', 5, 19.5, 10, 12, 15, 12)
 box('red+bolt', -6, 17.5, 10, 10, 11, 12)
 box('cream+airmail+string:4', -2, 19, 22, 15, 14, 10)
 for (const s of sides) {
  bone('rope_' + side(s), s * 13, 26, -13, 'gondola')
  box('rope', s * 13, 33, -11.7, 2, 15, 2, {pitch: 11})
 }

 for (const s of sides) {
  for (const [name, x, y, z, parent] of [['bow', s * 8, 40, -18.5, 'heart'], ['stern', s * 8, 23.5, 38, 'gondola']]) {
   bone('lamp_' + name + '_' + side(s), x, y, z, parent)
   box('ink', x, y - 2, z, 2, 4, 2)
   box('gold', x, y - 5, z, 6, 2, 6)
   box('lantern', x, y - 9, z, 4, 6, 4)
   box('ink', x, y - 13, z, 6, 2, 6)
  }
 }
}

const tailBones = ['tail_0', 'tail_1', 'tail_2', 'fluke']
const lampNames = ['bow', 'stern'].flatMap(name => sides.map(s => 'lamp_' + name + '_' + side(s)))
const whale = {
 clips: [
  {key: 'idle', length: 4, loop: true}, {key: 'fly', length: 2.6, loop: true, travel: true},
  {key: 'bellow', length: 3.2, gesture: true}, {key: 'ram', length: 2.4, trigger: true}, {key: 'slap', length: 2.4, trigger: true},
  hit(), death(3.6)
 ],
 trail: {
  gondola: {hz: .8, fade: .9, limit: 6, death: {limit: 0}},
  ...Object.fromEntries(lampNames.map(name => [name, {hz: 1.5, fade: .8, limit: 14, death: {limit: 3}}]))
 },
 props(p, turns) {
  for (const s of sides) p.turn('prop_' + side(s), 0, 0, s * 360 * turns)
 },
 fins(p, roll, pitch = 0, yaw = 0) {
  for (const s of sides) p.turn('fin_' + side(s), pitch, s * yaw, s * roll)
 },
 // Hovers on the gas, breathes through the throat and glances aside once.
 idle(p, u) {
  const sway = (delay, cycles) => wave(u, delay, cycles) - wave(0, delay, cycles)
  p.move('heart', 0, 1.8 * wave(u))
  p.turn('heart', .8 * sway(.2), 0, .9 * sway(.1))
  p.turn('head', .9 * sway(.14), 3.5 * hold(u, .46, .58, .74, .88))
  p.turn('jaw', -1.8 * breath(u))
  whale.props(p, 2 * u)
  whale.fins(p, 5 * sway(.12), 4 * sway(.3))
  tailBones.forEach((name, i) => p.turn(name, [1.2, 1.8, 2.4, 4][i] * sway(.16 + i * .1), [.6, 1, 1.4, 1.6][i] * sway(.1 + i * .1)))
 },
 // One slow wave runs from the head to the flukes.
 fly(p, u) {
  p.move('heart', 0, 2.4 * wave(u, .05))
  p.turn('heart', 2.2 * wave(u, .1))
  p.turn('head', 2.6 * wave(u, -.04))
  p.turn('jaw', -.8 + .8 * wave(u, .1))
  whale.props(p, 4 * u)
  tailBones.forEach((name, i) => p.turn(name, [4, 6.5, 9.5, 17][i] * wave(u, .2 + i * .11)))
  whale.fins(p, 1 + 11 * wave(u, .08), 9 * wave(u, .33), 5 * wave(u, .2))
 },
 // Breathes in, lifts the head and sings until the lanterns shake.
 bellow(p, u) {
  const inhale = hold(u, 0, .16, .2, .34), rise = hold(u, .16, .38, .7, .98), song = hold(u, .27, .4, .68, .84)
  const tremble = song * wave(u, 0, 16)
  p.move('heart', 0, -2.5 * inhale + 4 * rise, 2 * inhale - 3 * song)
  p.turn('heart', -3 * inhale + 8 * rise + .3 * tremble, 0, .5 * tremble)
  p.turn('head', -2.5 * inhale + 4.5 * rise)
  p.turn('jaw', -25 * song + .9 * tremble)
  whale.props(p, 2 * u)
  whale.fins(p, -5 * inhale + 13 * rise, 6 * rise, -4 * rise)
  tailBones.forEach((name, i) => p.turn(name, [3, 4, 5, 8][i] * hold(u, .02 * i, .16 + .02 * i, .2 + .02 * i, .36) - [4, 5.5, 7, 10][i] * hold(u, .18 + .02 * i, .42 + .02 * i, .7, .99)))
  lampNames.forEach((name, i) => p.turn(name, 9 * song * wave(u, i * .25, 11), 0, 7 * song * wave(u, .1 + i * .2, 9)))
 },
 // Draws back against the propellers, drives forward and shoves with its whole mass.
 ram(p, u) {
  const wind = knots(u, [[0, 0], [.32, 1], [.42, 1.08], [.54, 0], [1, 0]])
  const rush = knots(u, [[0, 0], [.42, 0], [.56, 1], [.62, .86], [.7, .92], [1, 0]])
  const shock = hold(u, .53, .57, .59, .8)
  p.move('heart', 0, 4 * wind - 3 * rush, 15 * wind - 36 * rush)
  p.turn('heart', 7 * wind - 7 * rush + 3 * shock)
  p.turn('head', -3 * wind + 4 * rush - 4 * shock)
  p.turn('jaw', -2 * shock)
  whale.props(p, u + 7 * smooth(u))
  tailBones.forEach((name, i) => {
   const late = u - .025 * (i + 1)
   p.turn(name, [2.5, 4, 5, 7][i] * knots(late, [[0, 0], [.34, 1], [.44, 1], [.58, -1.2], [.72, .5], [.85, -.1], [.9, 0], [1, 0]]))
  })
  whale.fins(p, 13 * wind - 4 * rush, 5 * wind, -14 * rush)
 },
 // Winds the tail up joint by joint, brings it down hard and lets it swing out.
 slap(p, u) {
  const wind = hold(u, 0, .36, .44, .56), blow = hold(u, .46, .56, .6, .94)
  p.move('heart', 0, -2 * wind + 5 * blow, -3 * wind + 4 * blow)
  p.turn('heart', -9 * wind + 7 * blow)
  p.turn('head', 4 * wind - 4 * blow)
  whale.props(p, 2 * u)
  tailBones.forEach((name, i) => {
   const d = .022 * i, up = [-4.5, -7.5, -10, -20][i], down = [5, 7.5, 10, 18][i]
   p.turn(name, knots(u, [[0, 0], [.02 + d, 0], [.34 + d, up], [.43 + d, up * 1.05], [.53 + d, down], [.6 + d, down * .8], [.74 + d, -down * .3], [.86 + d, down * .08], [.94 + d, 0], [1, 0]]))
  })
  whale.fins(p, 12 * wind - 7 * blow, -6 * wind + 6 * blow)
 },
 hit(p, u) {
  const k = hold(u, 0, .22, .3, 1)
  p.move('heart', 0, -1 * k, 3 * k)
  p.turn('heart', 3.5 * k, 0, 3 * k)
  p.turn('head', -3 * k, 3 * k)
  p.turn('jaw', -5 * k)
  whale.props(p, u)
  whale.fins(p, 10 * k)
  tailBones.forEach((name, i) => p.turn(name, [2, 4, 6, 9][i] * hold(u, .04 * i, .26 + .07 * i, .34 + .07 * i, 1)))
 },
 // The gas goes: the nose drops, the gondola grounds, its bow ropes fall slack and the hull settles on it.
 death(p, u) {
  const sink = knots(u, [[0, 0], [.09, 1.5], [.26, -1], [.53, -12.95], [.58, -14.05], [.68, -12.65], [.78, -14.05], [1, -14.05]])
  const dive = knots(u, [[0, 0], [.09, 5], [.28, -6], [.56, -21.5], [.66, -19.6], [.78, -21.5], [1, -21.5]])
  const lean = knots(u, [[0, 0], [.28, -3], [.58, 5], [.75, 3.6], [1, 4]])
  const rest = smooth((u - .3) / .4), t = -dive * PI / 180
  p.move('heart', 0, sink)
  p.turn('heart', dive, 0, lean)
  p.turn('head', knots(u, [[0, 0], [.1, 3], [.4, -3], [.62, -4], [.7, -2], [.8, -4], [1, -4]]))
  p.turn('jaw', knots(u, [[0, 0], [.1, -6], [.3, -2], [.58, -3], [1, -4]]))
  const lift = max(0, 35 - (62 + sink - 18 * cos(t) + 8 * sin(t)))
  p.move('gondola', 0, lift * cos(t), lift * sin(t) + 6.2 * smooth((u - .34) / .2))
  p.turn('gondola', -dive, 0, -lean)
  for (const s of sides) {
   p.turn('rope_' + side(s), 0, 0, -s * 150 * smooth((u - .3) / .26))
   p.move('rope_' + side(s), s * 2.5 * smooth((u - .3) / .12), 0, 0)
   p.turn('lamp_bow_' + side(s), -dive, 0, -lean)
  }
  whale.props(p, 2 * (1 - (1 - min(1, u / .72)) ** 2))
  whale.fins(p, 10 * hold(u, 0, .1, .16, .4) - 12 * rest)
  tailBones.forEach((name, i) => p.turn(name, knots(u, [[0, 0], [.1 + .03 * i, -3], [.5 + .03 * i, [6.7, 10.1, 13.0, 20.2][i]], [.64 + .03 * i, [7.4, 11.1, 14.3, 22.3][i]], [.76 + .03 * i, [6.6, 9.9, 12.7, 19.7][i]], [1, [7, 10.5, 13.5, 21][i]]])))
 }
}

export default {
 id: 'dirigible_whale',
 story: 'The flagship of the sky mail. It carries a parcel gondola beneath its keel and reads storm fronts through two brass goggles.',
 role: 'Boss', health: 400, collision: {width: 3.6, height: 5}, yaw: .86, pitch: .14, floats: true,
 egg: ['#b82e2e', '#ece0cb'], build, coats, motion: whale
}
