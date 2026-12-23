import {PNG} from 'pngjs'
import {colors} from './paint.mjs'
import {title, pick, hash, metal, rim} from './blocks.mjs'

// Tomb goods held in the hand. Each one is a small box model painted with the block styles plus the
// item styles below, so the props share the guardians' palette: gold leaf, lapis, faience, alabaster
// and baked bread.
const {gold, lapis, turq, dark, linen, red, hide, blaze} = colors
const rad = Math.PI / 180

// Bedrock cube rotations turn about the cube center here. This matches the collection renderer.
export function orient([rx, ry, rz], [x, y, z]) {
 const a = -rx * rad, b = ry * rad, c = -rz * rad
 ;[y, z] = [Math.cos(a) * y - Math.sin(a) * z, Math.sin(a) * y + Math.cos(a) * z]
 ;[x, z] = [Math.cos(b) * x + Math.sin(b) * z, -Math.sin(b) * x + Math.cos(b) * z]
 return [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c), z]
}

export const styles = {
 gilt: f => metal(gold, 2.6, f),
 // Flatbread with a browned rim and darker bake spots on top.
 bread(f) {
  const {x, y, W, H, side} = f
  const n = hash(x, y, side + W)
  if (side === 4) {
   const edge = Math.min(x, y, W - 1 - x, H - 1 - y)
   return pick(hide, 4.4 - (edge === 0 ? 1.2 : 0) + (n > .84 ? -1.4 : n < .14 ? .6 : 0))
  }
  return pick(hide, side === 5 ? 2.4 + (n > .6 ? .8 : 0) - (rim(f) === 0 ? .8 : 0) : 3.4 - (y === H - 1 ? 1 : 0))
 },
 date(f) {
  const {x, y, side} = f
  return pick(red, (side === 4 ? 3.4 : 2.4) + ((x + y) % 2 ? .6 : 0))
 },
 grip(f) {
  const {x, y, W, H} = f
  const along = W > H ? x : y
  return along % 2 ? dark[2] : linen[3]
 },
 // Bronze blade. A bright honed edge runs along the outer (-z) side and the flat behind it is dark.
 // On wide pieces a gold wire is laid between the edge and the spine.
 blade(f) {
  const {x, y, W, side} = f
  if (side === 1) return pick(gold, y % 4 === 2 ? 4 : 5)
  if (side === 3) return hide[y % 2 ? 1 : 2]
  if (side >= 4) return y === f.H - 1 ? gold[4] : hide[side === 4 ? 3 : 1]
  const back = side === 2 ? x : W - 1 - x
  if (back === 0) return pick(gold, y % 4 === 2 ? 4 : 5)
  if (W > 2 && back === 1) return hide[y % 3 === 1 ? 1 : 2]
  return W > 2 ? gold[y % 2 ? 2 : 3] : hide[y % 3 === 1 ? 1 : 2]
 },
 // The straight lower blade is blunt: dark bronze with one gold wire up the flat.
 shank(f) {
  const {x, y, W, side} = f
  if (side === 1 || side === 3) return hide[(side === 1 ? 3 : 1) - (y % 3 === 2 ? 1 : 0)]
  if (side >= 4) return hide[2]
  const back = side === 2 ? x : W - 1 - x
  return back === 0 ? hide[y % 3 === 2 ? 2 : 3] : gold[y % 2 ? 2 : 3]
 },
 // Beetle back: lapis with a gold line between the wing cases. The lower step stays dark at its rim,
 // so the crown on top of it reads as a dome.
 shell(f) {
  const {x, y, W, H, side} = f, mid = W >> 1
  if (side === 5) return lapis[x % 2]
  if (side === 4) return x === mid ? gold[4] : lapis[W > 5 ? (rim(f) ? 3 : 2) : x < mid ? (x && y ? 5 : 4) : 4 - (x === W - 1 ? 1 : 0)]
  if (side === 3 && x === mid) return gold[2]
  return lapis[y === H - 1 && H > 1 ? 1 : x === 0 ? 3 : 2]
 },
 // The plate behind the head: turquoise with a gold seam toward the wing cases.
 thorax(f) {
  const {x, y, W, side} = f
  if (side === 4) return y === 0 ? gold[4] : turq[x === W >> 1 ? 5 : x === 0 || x === W - 1 ? 3 : 4]
  return turq[side === 5 ? 1 : y === 0 ? 3 : 2]
 },
 // A small lapis head with two gold eyes.
 beetle(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return y === H - 1 && x !== W >> 1 ? gold[4] : lapis[4 - y]
  if (side === 1) return y === 0 && x !== W >> 1 ? gold[3] : lapis[2 - y]
  return lapis[side === 5 ? 1 : y ? 1 : 2]
 },
 // Wing feathers lie in bands behind the gold leading edge: lapis, a gold wire, then turquoise tips.
 // The top face counts from the back, so its last row is the leading edge.
 wing(f) {
  const {x, y, W, H, side} = f
  if (side === 5) return gold[y % 3 ? 2 : 1]
  if (side === 1) return gold[x ? 3 : 4]
  if (side === 3) return turq[2 + x % 2]
  const back = side === 4 ? y : side === 2 ? W - 1 - x : x, front = side === 4 ? H : W
  const shade = side === 4 ? 1 : 0
  if (back === front - 1) return gold[3 + shade]
  if (back === 2) return gold[2 + shade]
  return back > 2 ? lapis[2 + shade] : turq[2 + shade + (back === 0 && side === 4 ? x % 2 : 0)]
 },
 // The little sun: a warm middle that turns deep orange where the ball curves away.
 orb(f) {
  const {x, y, W, H, side} = f
  return pick(blaze, 5 - Math.hypot(x + .5 - W / 2, y + .5 - H / 2) * 1.35 + (side === 4 ? .5 : side === 5 ? -1 : 0))
 },
 // Polished gold for slim bars: bright upper end and front, shaded flanks.
 leaf(f) {
  const {x, y, W, H, side} = f, along = W > H ? x : y, end = Math.max(W, H) - 1
  if (side === 4) return gold[5 - along % 2]
  if (side === 5) return gold[1 + along % 2]
  if (side % 2 === 0) return gold[along === 0 ? 3 : along === end ? 1 : 2]
  return gold[(along === 0 ? 5 : along === end ? 3 : 4) - (side === 3 ? 1 : 0)]
 },
 // The lapis vein between the gold bars, closed with gold at its open ends.
 vein(f) {
  const {x, y, W, H, side} = f, arm = W > H, along = arm ? x : y, end = (arm ? W : H) - 1
  if (side >= 4) return (arm ? lapis : gold)[side === 4 ? 4 : 1]
  if (along === end || arm && x === 0 || end < 2) return gold[side === 3 ? 2 : 3]
  return lapis[(arm ? y : x) ? 2 : along % 3 === 1 ? 4 : 3]
 },
 // The knot where loop, arms and shaft meet: a turquoise bead in a gold setting.
 knot(f) {
  const {x, y, W, side} = f
  if (side === 1 || side === 3) return rim(f) ? turq[side === 1 ? 4 : 3] : gold[y === 0 ? 5 : x === W - 1 || y === f.H - 1 ? 2 : 4]
  return gold[side === 4 ? 5 - x % 2 : side === 5 ? 1 + x % 2 : y ? 2 : 3]
 },
 // Calm alabaster: pale stone, a lit upper row, one soft vein and a shaded foot.
 jar(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return linen[rim(f) ? 3 : 5]
  if (side === 5) return linen[rim(f) ? 1 : 2]
  if (y === H - 1) return linen[2]
  return linen[(y === 0 ? 5 : (x + y * 2 + side * 3) % 9 === 0 ? 3 : 4) - (x === W - 1 ? 1 : 0)]
 },
 // The shoulder carries the only paint on the jar: a lapis band over a gold line.
 shoulder(f) {
  const {x, y, W, side} = f
  if (side >= 4) return linen[side === 5 ? rim(f) ? 1 : 2 : rim(f) ? 4 : 5]
  return y === 0 ? linen[5] : y === 1 ? lapis[x % 3 === 1 ? 4 : 3] : gold[x === W - 1 ? 2 : 3]
 },
 // The jackal head: near-black with a lit crown and gold eyes on both sides of the snout.
 anubis(f) {
  const {x, y, W, H, side} = f
  if (side === 4) return dark[rim(f) ? 4 : 5]
  if (side === 5) return dark[rim(f) ? 0 : 1]
  if (side === 1 && y === 1 && (x === 0 || x === W - 1)) return gold[4]
  return dark[y === 0 ? 4 : y === H - 1 ? 2 : 3]
 },
 // The long snout ends in a black nose.
 snout(f) {
  const {x, y, side} = f
  if (side === 4) return dark[y === f.H - 1 ? 1 : 5 - x]
  if (side === 1) return dark[y ? 3 : 0]
  return dark[side === 5 ? 1 : y ? 2 : 4]
 },
 // Tall ears: brown inside, dark behind and at the tip.
 ear(f) {
  const {x, y, W, side} = f
  if (side === 1 && W > 1) return hide[y ? 1 : 2]
  return dark[side === 4 ? 5 : side === 5 ? 1 : side === 1 ? 4 : y ? 3 : 4]
 },
 // A short striped wig hangs down the back of the head.
 wig(f) {
  const {x, y, side} = f
  if (side === 4) return x % 2 ? gold[4] : lapis[4]
  if (side === 5) return lapis[1]
  return y % 2 ? gold[3] : lapis[x % 3 === 1 ? 3 : 2]
 },
 skin(f) {
  const {x, y, side} = f
  return pick(hide, 3.4 - (side === 5 ? 1 : 0) + (side === 4 ? .6 : 0) - (y === 3 ? .5 : 0) + (hash(x, y, side) > .8 ? -.5 : 0))
 },
 sleeve(f) {
  const {x, y, side} = f
  if (y === 0 && side < 4) return linen[5]
  return pick(linen, 3 + (hash(x, y, side) > .7 ? -1 : 0) - (x === 0 ? 0 : .3))
 }
}

export const items = []
// Each item is a grip_root bone bound to the hand slot and one model bone under it. The grip point
// is the pivot both bones share. Hold poses rotate and shift the grip_root per camera perspective.
function item(id, story, kind, components, grip, hold, look = {}) {
 const cubes = []
 const p = {id, title: title(id), story, kind, components, grip, hold, mob: false, item: true, yaw: .62, pitch: .38, ...look,
  bones: [{name: 'grip_root', pivot: grip, cubes: []}, {name: 'model', parent: 'grip_root', pivot: grip, cubes}]}
 items.push(p)
 // Boxes are given by center and size. A rotation turns the box about its own center.
 return (paint, x, y, z, w, h, d, rotation, inflate) => {
  cubes.push({paint, origin: [x - w / 2, y - h / 2, z - d / 2], size: [w, h, d], ...inflate ? {inflate} : {}, ...rotation ? {pivot: [x, y, z], rotation} : {}})
 }
}
// Place a box on a tilted plate: offsets are in the plate frame around its hinge.
const tilted = (box, hinge, rotation) => (paint, x, y, z, w, h, d) => {
 const [X, Y, Z] = orient(rotation, [x, y, z]).map((v, i) => v + hinge[i])
 box(paint, X, Y, Z, w, h, d, rotation)
}

// Lay bars along an outline in the y-z plane so their front edges join without gaps. A step is
// [lean toward -z in degrees, length, width, tuck]. The width lies behind the outline and the tuck
// reaches back into the bar before. Every second bar is .24 slimmer, so crossing flats never share a plane.
const sweep = (box, paint, [y, z], steps) => {
 steps.forEach(([lean, length, width, tuck = 0], i) => {
  const c = Math.cos(lean * rad), s = Math.sin(lean * rad), slim = i % 2 ? 0 : -.24
  const along = (length - tuck) / 2, back = width / 2 + slim
  box(paint, 0, y + c * along + s * back, z - s * along + c * back, 1, length + tuck, width, [lean, 0, 0], slim)
  y += c * length
  z -= s * length
 })
}

// The grip pivot sits where the palm or fingers close. Rotations and positions are Bedrock
// animation values on the grip_root, in degrees and pixels.
{
 const box = item('golden_ankh', 'The key of life in beaten gold with a lapis inlay. The colossus carries one inside its chest, and it drops when the sun goes out.', 'Trinket', {},
  [0, 1, 0], {first: {position: [0, 0, 0], rotation: [-10, 20, 0]}, third: {position: [0, 0, 0], rotation: [10, 0, 0]}}, {yaw: .4})
 // The loop is a teardrop: two long bars rise from the knot, then it rounds off at the top. Every
 // second bar is a little thicker, so the overlapping faces never share a plane.
 for (const s of [-1, 1]) {
  for (const [x, y, length, lean, thick] of [[1.24, 10.8, 4, 28, .24], [2.39, 13.2, 2, 0], [1.7, 14.4, 2, -45, .24]]) box('leaf', s * x, y, 0, 1, length, 2, [0, 0, s * lean], thick)
  // Two splayed bars each for the shaft and the arms, so both widen toward their ends.
  box('leaf', s * 1.05, 3.55, 0, 1, 7, 2, [0, 0, -s * 7])
  for (const t of [-1, 1]) box('leaf', s * 3.2, 8 + t * .92, 0, 4, 1, 2, [0, 0, -s * t * 8])
 }
 box('leaf', 0, 15.2, 0, 3, 1, 2)
 // Lapis lies sunk between the bars, on both faces.
 box('vein', 0, 8, 0, 10, 2, 1)
 box('vein', 0, 3.6, 0, 2, 7, 1)
 box('knot', 0, 8, 0, 3, 3, 3)
}
{
 const box = item('scarab_amulet', 'A lapis scarab with gilded wings pushing a little gold sun. Thieves wore them for luck and the tomb kept them anyway.', 'Material', {},
  [0, 1, 3], {first: {position: [0, 0, 0], rotation: [-20, 20, 0]}, third: {position: [0, 0, 0], rotation: [10, 0, 0]}}, {pitch: .55})
 // The beetle lies on a gold frame in the palm. Its wing cases rise in two steps to a dome.
 box('gilt', 0, 1.5, 1, 9, 1, 8)
 box('shell', 0, 3, 1.5, 7, 2, 6)
 box('shell', 0, 4.5, 1.5, 5, 1, 4)
 box('thorax', 0, 3, -2.5, 5, 2, 2)
 box('beetle', 0, 2.8, -4.3, 3, 2, 2)
 // Two stepped wings, the outer part a little higher.
 for (const s of [-1, 1]) {
  box('wing', s * 5, 2.6, .5, 3, 1, 6)
  box('wing', s * 7, 3.2, -.5, 2, 1, 5)
 }
 // The front legs reach ahead and lift a small round sun.
 for (const s of [-1, 1]) box('gilt', s * 2.5, 3.3, -5.1, 1, 1, 5, [-16, 0, 0])
 box('orb', 0, 4.6, -6.9, 4, 4, 2)
 box('orb', 0, 4.6, -6.9, 4, 2, 4)
 box('orb', 0, 4.6, -6.9, 2, 4, 4)
}
{
 const box = item('canopic_jar', 'An alabaster jar with a jackal head lid, sealed with resin. Ammit keeps them, and nobody asks what is inside.', 'Material', {},
  [0, 3, 0], {first: {position: [0, 0, 0], rotation: [0, 20, 0]}, third: {position: [0, 0, 0], rotation: [0, -20, 0]}})
 // The jar widens in three steps from the foot to the shoulder.
 box('jar', 0, .5, 0, 5, 1, 5)
 box('jar', 0, 3, 0, 6, 4, 6)
 box('shoulder', 0, 6.5, 0, 7, 3, 7)
 box('gilt', 0, 8.5, 0, 5, 1, 5)
 // The lid: a jackal with a long snout, tall ears and a striped wig.
 box('anubis', 0, 11, 0, 4, 4, 4)
 box('snout', 0, 10.7, -3.5, 2, 2, 3)
 for (const s of [-1, 1]) {
  box('ear', s * 1.3, 14, 0, 2, 2, 1)
  box('ear', s * 1.6, 15.5, 0, 1, 1, 1)
 }
 box('wig', 0, 11, 2, 5, 3, 1)
}
{
 const box = item('date_flatbread', 'Two rounds of emmer flatbread baked on the brazier stones and pressed with dates. Babi steals them from the offering tables.', 'Food', {
  'minecraft:food': {nutrition: 5, saturation_modifier: .6, can_always_eat: false},
  'minecraft:use_animation': 'eat',
  'minecraft:use_modifiers': {use_duration: 1.6, movement_modifier: .35}
 }, [0, 1, 5], {first: {position: [0, 0, 0], rotation: [-10, 15, 0]}, third: {position: [0, 0, 0], rotation: [10, 0, 0]}}, {pitch: .55})
 box('bread', 0, 1, 0, 10, 2, 8)
 box('bread', 0, 1, 0, 8, 2, 10)
 box('bread', .5, 3, -.5, 8, 2, 7)
 box('bread', .5, 3, -.5, 6, 2, 9)
 for (const [x, z] of [[-2.5, -1.5], [2.5, -3], [0, 1.5], [3, 1.5], [-1.5, 2.5]]) box('date', x, 4.5, z, 2, 1, 1)
}
{
 const box = item('bronze_khopesh', 'A bronze sickle sword with a linen-wrapped grip. Sekhmet\'s shadows carry them and drop one now and then.', 'Tool', {
  'minecraft:hand_equipped': true
 }, [0, 3, 0], {first: {position: [0, 0, 0], rotation: [40, 10, 0]}, third: {position: [0, 0, 0], rotation: [40, 0, 0]}}, {yaw: .9, pitch: .3})
 box('gilt', 0, .5, 0, 3, 1, 3)
 box('grip', 0, 3, 0, 2, 4, 2)
 box('gilt', 0, 5.5, 0, 3, 1, 5)
 box('gilt', 0, 5.9, 0, 2, 1, 3)
 // A short straight shank, then the sickle: it swings out, runs around the belly and hooks back.
 box('shank', 0, 7.4, 0, 1, 4, 2)
 sweep(box, 'blade', [8.65, -.9], [[52, 3, 2, 2], [10, 3, 2], [-36, 2, 2], [-78, 3, 2], [-120, 2, 2]])
}

// The arm used in hold previews. It is preview scenery and is not exported.
export const arm = {id: 'arm', bones: [{name: 'arm', pivot: [0, 0, 0], cubes: [
 {paint: 'skin', origin: [-2, -2, -2], size: [4, 4, 4]},
 {paint: 'sleeve', origin: [-2.25, 2, -2.25], size: [4, 9, 4], inflate: .25}
]}]}

// Inventory icons. Each row is 16 px; build.mjs adds the dark outline. Letters pick a ramp and a
// tone: 0-5 dark, a-f lapis, g-l gold, p-u red, A-F turquoise, O-T linen, U-Z bronze, G-L glow.
const ramps = {'0': dark, a: lapis, g: gold, p: red, A: turq, O: linen, U: hide, G: blaze}
export function grid(rows) {
 return (x, y) => {
  const c = (rows[y] ?? '').padEnd(16, '.')[x]
  if (!c || c === '.') return 0
  for (const [key, ramp] of Object.entries(ramps)) {
   const i = c.charCodeAt(0) - key.charCodeAt(0)
   if (i >= 0 && i < 6) return ramp[i]
  }
  throw Error('Unknown icon color ' + c)
 }
}
export const icons = {}

// A 1 px dark outline around every filled pixel keeps the silhouette readable at 16 px.
export function itemIcon({id}) {
 const draw = icons[id], im = new PNG({width: 16, height: 16}), fill = []
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) fill[y * 16 + x] = draw(x, y) || 0
 const at = (x, y) => x >= 0 && y >= 0 && x < 16 && y < 16 ? fill[y * 16 + x] : 0
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
  let c = fill[y * 16 + x]
  if (!c && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1))) c = dark[0]
  im.data.writeUInt32BE(c >>> 0, 4 * (y * 16 + x))
 }
 return im
}

icons.golden_ankh = grid([
 '',
 '',
 '.....lkkkj',
 '....l.....j',
 '....k.....i',
 '....k.....i',
 '.....k...i',
 '..l...kjj...j',
 '..keeekEjdddi',
 '..j...jji...h',
 '......kei',
 '......kei',
 '.....keeei',
 '.....jjiih'
])
icons.scarab_amulet = grid([
 '',
 '',
 '......JKJ',
 '.....kKLJi',
 '.....jIJIi',
 '......ede',
 '..kkkDDEDCjji',
 '..eddeekdcddc',
 '..jjjefkdcjii',
 '..DDCefkdcCCB',
 '...DCdekccCB',
 '.....cdjcb',
 '......kji'
])
icons.canopic_jar = grid([
 '',
 '',
 '.......5',
 '.......54',
 '......5543',
 '...554k43d',
 '...333433j',
 '.....kjjji',
 '...TTTTTTTS',
 '...eddedded',
 '...jjjjjjji',
 '....TSSSSR',
 '....TSSRSR',
 '.....SRRQ'
])
icons.date_flatbread = grid([
 '',
 '',
 '',
 '',
 '.....hhhhhh',
 '...hjjjjjjjjh',
 '..hjjrsjjjrsjh',
 '..hjjqrjjjqrjh',
 '..hjjjjjrsjjjh',
 '..hjrsjjqrjjjh',
 '..ihjqrjjjjjhi',
 '...iihhhhhhii',
 '.....iiiiii',
 '',
 '',
 ''
])
icons.bronze_khopesh = grid([
 '',
 '',
 '.....llllk',
 '....lkVWVWk',
 '...lkV...lj',
 '...lV',
 '...lW',
 '...lkV',
 '....lkV',
 '......Xj',
 '....kjjjjh',
 '......SR',
 '......VU',
 '.....kjjh'
])
