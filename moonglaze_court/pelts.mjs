// Coats, hair, eyes and painted porcelain for the court animals, and a way to draw a face texel
// by texel. Like the `paints` of a creature module, both take the painting tools of paint.mjs.
export function pelts({ramps, styles, clamp, glaze, gilt, flow, hash}) {
 const ink = inks(ramps)
 const tones = {marble: [ramps.marble, 4, 7], cobalt: [ramps.cobalt, 1, 5], petal: [ramps.petal, 2, 4]}
 const soft = (tone, step) => {
  const [ramp, base, top] = tones[tone] ?? tones.marble
  return ramp[clamp(Math.min(top, base + step), ramp.length - 1)]
 }
 // Smooth fur: broad light from above that breaks into short clumps, and a shaded belly.
 function coat(f, tone = 'marble', ticks = 45) {
  const {x, y, W, H, side} = f, [along, across] = flow(f)
  if (side === 5) return soft(tone, hash(x >> 1, y >> 1, 5) > .7 ? 0 : -1)
  const cell = Math.floor((along + (across >> 2) % 2 * 3) / 6), tick = side > 3 || H > 4
   ? hash(cell, across >> 2, side + W) * 100 < ticks && (along + (across >> 2) % 2 * 3) % 6 < 2 && across % 4 === 1 + cell % 2 : false
  if (side === 4) return soft(tone, (across < 1 || across > W - 2 ? 1 : 2) + (hash(along >> 2, across >> 1, 3) > .72 ? 1 : 0) - (tick ? 1 : 0))
  const v = (y + (hash(x >> 1, side, W) - .5) * H * .22) / H
  let step = y === 0 ? 3 : v < .38 ? 2 : v < .74 ? 1 : 0
  if (y === H - 1 && H > 3) step = -1
  if (side === 3) step -= y ? 1 : 0
  return soft(tone, step - (tick && y > 0 && y < H - 2 ? 1 : 0))
 }
 // Long hair combed into locks three texels wide. The tips are dipped in glaze.
 function locks(f, tone = 'marble', tip = 'cobalt', dip = 22) {
  const {x, y, W, H, side} = f
  if (side > 3) {
   const [along, across] = flow(f), c = (across + (along >> 2) % 2) % 3
   return soft(tone, side === 5 ? (c === 2 ? -1 : 0) : [2, 3, 1][c])
  }
  const at = side === 0 ? W - 1 - x : x, sway = (y >> 2) % 2, lock = Math.floor((at + sway) / 3), c = (at + sway) % 3
  const end = H * (1 - dip / 100) + (hash(lock, side % 2, W) - .5) * Math.min(4, H * .3) + (c === 1 ? 1 : 0)
  if (y > end && Number(dip)) return soft(tip, y === H - 1 ? 0 : c === 0 ? 3 : c === 1 ? 2 : 1)
  if (Number(dip) && y > end - 1) return soft(tone, -1)
  return soft(tone, [2, 1, 0][c] + (y === 0 ? 1 : y > H * .7 ? -1 : 0) + (hash(lock, y >> 1, side) > .86 ? 1 : 0))
 }
 // Porcelain that broke once and was mended with gold.
 function kintsugi(f, base = 'coat', cracks = 1) {
  const {x, y, W, H, side} = f, wide = W >= H, [a, b, A, B] = wide ? [x, y, W, H] : [y, x, H, W]
  if (A >= 5 && B >= 4 && side !== 5) for (let i = 0; i < Number(cracks); i++) {
   let at = 1 + hash(i, side, W * 3 + H) * (B - 2)
   const branch = Math.floor(A * (.3 + .4 * hash(i, W, side)))
   for (let k = 0; k <= a; k++) {
    const step = hash(k >> 1, i * 7 + side, W + H) > .5 ? 1 : -1
    if (k % 2) at = Math.max(0, Math.min(B - 1, at + step))
    if (k === a && Math.round(at) === b) return ramps.gold[hash(k, i) > .6 ? 5 : 4]
    if (k === a && k % 3 && Math.round(at) === b - 1) return ramps.marble[2]
    if (k === branch && a - k < 4 && a >= k && b === Math.round(at) + (a - k) + 1) return ramps.gold[a === k ? 4 : 3]
   }
  }
  return styles[base](f)
 }
 const blossoms = ['.b.\nbob\n.b.', '.bb.\nbdob\nbodb\n.bb.'].map(a => a.split('\n'))
 // Small plum blossoms painted on a coat, in staggered rows.
 function blossom(f, base = 'coat', density = 60) {
  const {x, y, W, H, side} = f, [along, across] = flow(f)
  if (side !== 5) {
   const row = Math.floor((across - 1) / 5), shift = row % 2 * 3 + side, col = Math.floor((along - 1 + shift) / 6)
   const u = (along - 1 + shift) % 6, v = (across - 1) % 5, big = hash(col, row, 4) > .6, art = blossoms[big ? 1 : 0]
   const [L, C] = side < 4 ? [W, H] : [H, W], start = col * 6 - shift + 1
   if (hash(col, row, W + side) * 100 < density && start >= 1 && start + art[0].length < L && row * 5 + 1 + art.length < C + 1) {
    const c = art[v]?.[u]
    if (c === 'b') return ramps.cobalt[v ? 3 : 4]
    if (c === 'd') return ramps.cobalt[2]
    if (c === 'o') return ramps.gold[4]
   }
  }
  return styles[base](f)
 }
 // Eyes sit almost flush in the face: a dark lid, a deep glaze iris lit from below and one
 // sparkle on the upper left. `mood` picks the lid.
 const eyes = {
  round: {2: ['kk', 'Lb', 'HI'], 3: ['kkk', 'kLc', 'bcI', 'HIJ'], 4: ['kkkk', 'kLLc', 'kLcd', 'bcdI', 'HIIJ']},
  soft: {2: ['nn', 'kk', 'LI'], 3: ['nnn', 'kkk', 'kLc', 'HIJ'], 4: ['nnnn', 'kkkk', 'kLcd', 'bcdI', 'HIIJ']},
  sharp: {2: ['.k', 'kL', 'HI'], 3: ['..k', 'kkL', 'kcI', '.HJ'], 4: ['..kk', 'kkLL', 'kLcI', 'bcIJ', '.HIJ']}
 }
 function gaze(f, mood = 'round', hand = 0) {
  const {W, H, side} = f, X = hand === 'r' ? W - 1 - f.x : f.x
  if (side !== 1) return ramps.maw[side === 4 ? 2 : (f.x + f.y) % 2]
  // A short eye drops its middle rows and a tall one repeats them; the lid, sparkle and glow stay.
  let rows = [...eyes[mood][clamp(Math.max(2, W), 4)]]
  if (H < 3) rows = [rows.find(r => r.includes('k')), rows.find(r => r.includes('L'))]
  while (rows.length > H) rows.splice(mood === 'soft' ? 0 : rows.length - 2, 1)
  while (rows.length < H) rows.splice(rows.length - 1, 0, rows.at(-2))
  const c = rows[f.y][Math.min(X, rows[0].length - 1)]
  return c === '.' ? ramps.marble[5] : ink[c]
 }
 function nose({x, y, W, H, side}) {
  if (side === 4) return ramps.cobalt[y === H - 1 ? 5 : 3]
  if (side === 5) return ramps.maw[(x + y) % 2]
  if (y === 0) return ramps.cobalt[side === 1 && x === Math.floor((W - 1) / 2) ? 5 : 3]
  return ramps[side === 1 && W > 2 && (x === 0 || x === W - 1) ? 'maw' : 'cobalt'][side === 1 ? 0 : 1]
 }
 // Toes in pairs on the front edge, soft on the top and sides.
 function paw(f, tone = 'marble') {
  const {x, y, W, H, side} = f
  if (side === 5) return ramps.cobalt[(x >> 1) + (y >> 1) & 1 ? 1 : 2]
  if (side === 1 && (y > 0 || H < 3)) {
   const gap = W % 2 ? x % 2 === 1 : x % 2 === 1
   return soft(tone, gap ? (y === H - 1 ? -2 : -1) : y === H - 1 ? 2 : 3)
  }
  if (side === 4) return soft(tone, y === H - 1 && x % 2 === 1 ? 1 : hash(x, y >> 1) > .7 ? 3 : 2)
  return soft(tone, y === 0 ? 3 : y === H - 1 ? 0 : 1 + (hash(x >> 1, side) > .6 ? 1 : 0))
 }
 // A glazed hoof under a gilt coronet.
 const hoof = f => f.side < 4 && f.y === 0 ? gilt(f, 3) : f.side === 4 ? gilt(f, 2) : f.side === 1 && f.W > 2 && f.x === f.W >> 1 && f.y === f.H - 1 ? ramps.maw[0] : glaze({...f, y: f.y + 1, H: f.H + 1})
 // Paper lantern: a warm core behind glaze ribs.
 function lantern({x, y, W, H, side}) {
  if (side > 3) return gilt({x, y, W, H, side}, 3)
  if (y === 0 || y === H - 1) return gilt({x, y, W, H, side}, 3)
  if (y % 3 === 0) return ramps.cobalt[x % 3 === 0 ? 4 : 2]
  const far = Math.abs(x + .5 - W / 2) / (W / 2) + Math.abs(y + .5 - H / 2) / H
  return ramps.glow[clamp(5.2 - far * 3.4 + (hash(x >> 1, y, side) > .75 ? 1 : 0), 5)]
 }
 // Skin inside an ear, a mouth or under a chin.
 const blush = f => ramps.petal[clamp((f.side > 3 ? 2 : 4 - f.y * 2 / f.H) + (hash(f.x, f.y >> 1) > .7 ? 1 : 0), 4)]
 return {coat, locks, kintsugi, blossom, gaze, nose, paw, hoof, lantern, blush}
}

// Texel drawings share one key: 0-7 marble, a-f cobalt, p-x petal, G-L glow, A-F gold, k m n maw.
// A dot keeps the base style, and an underscore leaves a texel of a zero-width plane clear; list
// such a style in `cutouts`.
const inks = ramps => Object.fromEntries([
 ...[...'01234567'].map((c, i) => [c, ramps.marble[i]]), ...[...'abcdef'].map((c, i) => [c, ramps.cobalt[i]]),
 ...[...'pqrstuvwx'].map((c, i) => [c, ramps.petal[i]]), ...[...'GHIJKL'].map((c, i) => [c, ramps.glow[i]]),
 ...[...'ABCDEF'].map((c, i) => [c, ramps.gold[i]]), ...[...'kmn'].map((c, i) => [c, ramps.maw[i]])
])
const places = {front: [1], back: [3], sides: [0, 2], top: [4], bottom: [5], right: [0], left: [2]}
// `faces` maps front, back, sides, top or bottom to rows of texels. On the sides each row runs
// from the front edge to the back; on the top the last row is the front edge. A drawing smaller
// than its face sits in the middle, or starts at `at: {front: [x, y]}`.
export const drawings = ({ramps, styles}) => ({base = 'coat', faces, at = {}}) => {
 const table = new Map(), ink = inks(ramps)
 for (const [place, art] of Object.entries(faces)) {
  const rows = art.trim().split('\n').map(r => r.trim())
  if (rows.some(r => r.length !== rows[0].length)) throw Error(place + ' drawing has uneven rows: ' + rows.map(r => r.length))
  for (const c of rows.join('')) if (!'._'.includes(c) && !ink[c]) throw Error('Unknown ink ' + c + ' in a drawing')
  for (const side of places[place]) table.set(side, {rows, at: at[place]})
 }
 const [ground, ...more] = base.split(':')
 return f => {
  const spot = table.get(f.side)
  if (spot) {
   const {rows} = spot, x = f.side === 0 ? f.W - 1 - f.x : f.x
   const [left, top] = spot.at ?? [Math.floor((f.W - rows[0].length) / 2), Math.floor((f.H - rows.length) / 2)]
   const c = rows[f.y - top]?.[x - left]
   if (c === '_') return
   if (c && c !== '.') return ink[c]
  }
  return styles[ground](f, ...more)
 }
}
