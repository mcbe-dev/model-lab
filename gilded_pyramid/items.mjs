import {PNG} from 'pngjs'
import {colors} from './paint.mjs'
import {title, pick, hash, metal, rim} from './blocks.mjs'

// Tomb goods held in the hand. Each one is a small box model painted with the block styles plus the
// item styles below, so the props share the guardians' palette: gold leaf, lapis, faience, alabaster
// and baked bread.
const {sand, gold, lapis, turq, dark, linen, red, hide, blaze} = colors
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
 inlay(f) {
  const {x, y, side} = f
  if (side === 4) return pick(lapis, 3.6 + (hash(x, y, 4) > .6 ? 1 : 0) - (rim(f) === 0 ? 1 : 0))
  return pick(lapis, 2.6 + (hash(x, y, side) > .7 ? 1 : 0) - (side === 5 ? 1 : 0))
 },
 faience(f) {
  const {x, y, side} = f
  return pick(turq, 3 + (side === 4 ? 1 : side === 5 ? -1 : 0) + ((x + y) % 3 === 0 ? .6 : 0))
 },
 // Banded alabaster: pale bands that run around the jar.
 alabaster(f) {
  const {x, y, side} = f
  if (side >= 4) return pick(linen, (side === 4 ? 4.4 : 2.6) - (rim(f) === 0 ? 1 : 0) + (hash(x, y, side) > .8 ? .6 : 0))
  const band = Math.sin(y * 1.3 + x * .25 + side) > .55
  return pick(linen, (band ? 3 : 4.4) - (x === 0 ? 0 : .3) + (hash(x, y, side) > .86 ? -1 : 0))
 },
 jackal(f) {
  const {x, y, side} = f
  if (side === 4) return pick(dark, 3 + (hash(x, y, 4) > .6 ? 1 : 0) - (rim(f) === 0 ? 1 : 0))
  return pick(dark, 2.6 + (hash(x, y, side) > .75 ? 1 : 0) - (side === 5 ? 1 : 0))
 },
 glow(f) {
  const {x, y, side} = f
  return pick(blaze, 3.6 + (side === 4 ? 1 : 0) + ((x + y) % 2 ? .5 : 0))
 },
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
 // Bronze blade with a bright honed edge on the outer curve.
 blade(f) {
  const {x, y, W, H, side} = f
  if (side >= 4) return gold[4]
  return pick(gold, 2.2 + (y === 0 || x === 0 ? 2 : 0) + (hash(x, y, side) > .82 ? -1 : 0))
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
 return (paint, x, y, z, w, h, d, rotation) => {
  cubes.push({paint, origin: [x - w / 2, y - h / 2, z - d / 2], size: [w, h, d], ...rotation ? {pivot: [x, y, z], rotation} : {}})
 }
}
// Place a box on a tilted plate: offsets are in the plate frame around its hinge.
const tilted = (box, hinge, rotation) => (paint, x, y, z, w, h, d) => {
 const [X, Y, Z] = orient(rotation, [x, y, z]).map((v, i) => v + hinge[i])
 box(paint, X, Y, Z, w, h, d, rotation)
}

// The grip pivot sits where the palm or fingers close. Rotations and positions are Bedrock
// animation values on the grip_root, in degrees and pixels.
{
 const box = item('golden_ankh', 'The key of life in beaten gold with a lapis inlay. The colossus carries one inside its chest, and it drops when the sun goes out.', 'Trinket', {},
  [0, 1, 0], {first: {position: [0, 0, 0], rotation: [-10, 20, 0]}, third: {position: [0, 0, 0], rotation: [10, 0, 0]}}, {yaw: .4})
 box('gilt', 0, 3.5, 0, 2, 7, 2)
 box('gilt', 0, 8, 0, 8, 2, 2)
 box('inlay', 0, 8, -.6, 6, 1, 1)
 for (const s of [-1, 1]) box('gilt', s * 2, 11, 0, 1, 4, 2)
 box('gilt', 0, 13.5, 0, 3, 1, 2)
 for (const s of [-1, 1]) box('gilt', s * 1.5, 12.8, 0, 1, 1, 2)
 box('inlay', 0, 3.5, -.6, 1, 5, 1)
 box('gilt', 0, .5, 0, 3, 1, 3)
}
{
 const box = item('scarab_amulet', 'A lapis scarab with gilded wings pushing a little gold sun. Thieves wore them for luck and the tomb kept them anyway.', 'Material', {},
  [0, 1, 3], {first: {position: [0, 0, 0], rotation: [-20, 20, 0]}, third: {position: [0, 0, 0], rotation: [10, 0, 0]}}, {pitch: .55})
 box('inlay', 0, 2, 0, 5, 3, 7)
 box('inlay', 0, 2.5, -4.5, 3, 2, 2)
 box('faience', 0, 3.6, .5, 1, 1, 6)
 for (const s of [-1, 1]) {
  box('gilt', s * 4.5, 1.5, .5, 4, 1, 6)
  box('gilt', s * 6, 1.5, 1.5, 1, 1, 3)
 }
 box('gilt', 0, 3, -7, 4, 4, 1)
 box('glow', 0, 3, -7.6, 2, 2, 1)
}
{
 const box = item('canopic_jar', 'An alabaster jar with a jackal head lid, sealed with resin. Ammit keeps them, and nobody asks what is inside.', 'Material', {},
  [0, 3, 0], {first: {position: [0, 0, 0], rotation: [0, 20, 0]}, third: {position: [0, 0, 0], rotation: [0, -20, 0]}})
 box('alabaster', 0, .5, 0, 5, 1, 5)
 box('alabaster', 0, 4.5, 0, 6, 7, 6)
 box('gilt', 0, 8.5, 0, 6, 1, 6)
 box('jackal', 0, 10.5, 0, 4, 3, 4)
 box('jackal', 0, 10, -2.5, 2, 2, 2)
 box('jackal', 0, 9.5, -3.5, 1, 1, 1)
 for (const s of [-1, 1]) {
  box('jackal', s * 1.5, 13, .5, 1, 2, 1)
  box('glow', s * 1, 11, -2.1, 1, 1, 1)
 }
 box('gilt', 0, 10, 2.1, 4, 2, 1)
 box('inlay', 0, 5, -3.1, 2, 4, 1)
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
 box('gilt', 0, .5, 0, 2, 1, 2)
 box('grip', 0, 3, 0, 2, 4, 2)
 box('gilt', 0, 5.5, 0, 2, 1, 4)
 // The blade climbs from the guard and bends forward into a hook. Each piece spans two path points.
 const path = [[6, 0], [10, -.5], [12.5, -3], [13, -6], [11, -8.5]]
 for (let i = 0; i < path.length - 1; i++) {
  const [y, z] = path[i], [Y, Z] = path[i + 1], a = Math.atan2(Z - z, Y - y) * 180 / Math.PI
  box('blade', 0, (y + Y) / 2, (z + Z) / 2, 1, Math.round(Math.hypot(Y - y, Z - z)) + 1, 2, [-a, 0, 0])
 }
}

// The arm used in hold previews. It is preview scenery and is not exported.
export const arm = {id: 'arm', bones: [{name: 'arm', pivot: [0, 0, 0], cubes: [
 {paint: 'skin', origin: [-2, -2, -2], size: [4, 4, 4]},
 {paint: 'sleeve', origin: [-2.25, 2, -2.25], size: [4, 9, 4], inflate: .25}
]}]}

// Inventory icons. Each row is 16 px; build.mjs adds the dark outline. Letters pick a ramp and a
// tone: 0-5 sand, a-f lapis, g-l gold, p-u red, A-F turquoise, O-T linen.
const ramps = {'0': sand, a: lapis, g: gold, p: red, A: turq, O: linen}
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
 '......hjjh',
 '.....hk..jh',
 '.....j....j',
 '.....hj..jh',
 '......hjjh',
 '..hjjjjjjjjjh',
 '..ijcdddddcji',
 '..hhhhjjhhhhh',
 '.......jj',
 '.......jc',
 '.......jc',
 '......hjjh'
])
icons.scarab_amulet = grid([
 '',
 '',
 '......hjjh',
 '.......bb',
 '......cddc',
 '..hii.cedc.iih',
 '..jjjicddcijjj',
 '..hjjicddcijjh',
 '...hiicddciih',
 '......cdedc',
 '......bcdcb',
 '.......bcb',
 '........b'
])
icons.canopic_jar = grid([
 '',
 '',
 '.....O...O',
 '.....QPPPQ',
 '...PPPQhQP',
 '.....QQQQQ',
 '....hjjjjjjh',
 '....RSTdTSSR',
 '...RSSTdTSSSR',
 '...RSSTdTSSSR',
 '...RSSSSSSSSR',
 '....RSSSSSSR',
 '....QRRRRRRQ',
 '.....QQQQQQ'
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
 '......hjjj',
 '.....hk...jh',
 '.....jk....h',
 '......jk',
 '......jk',
 '......jk',
 '.....hjkh',
 '......Q',
 '......2',
 '......Q',
 '......2',
 '.....hjh'
])
