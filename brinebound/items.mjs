import {PNG} from 'pngjs'
import {colors} from './paint.mjs'
import {title, pick, hash, blob, metal} from './blocks.mjs'

// Salvage items held in the hand. Each one is a small box model painted with the block styles plus
// the item styles below, so the props share the crew palette: copper and verdigris, wreck oak,
// coral pink, pearl and brass.
const {bronze, reef, dark, oak, pearl, pink, gold, cloth} = colors
const rad = Math.PI / 180

// Bedrock cube rotations turn about the cube center here. This matches the collection renderer.
export function orient([rx, ry, rz], [x, y, z]) {
 const a = -rx * rad, b = ry * rad, c = -rz * rad
 ;[y, z] = [Math.cos(a) * y - Math.sin(a) * z, Math.sin(a) * y + Math.cos(a) * z]
 ;[x, z] = [Math.cos(b) * x + Math.sin(b) * z, -Math.sin(b) * x + Math.cos(b) * z]
 return [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c), z]
}

export const styles = {
 // Rose cockle shell. Ridges fan across the outside, and the inside is pale nacre.
 shell_up: f => f.side === 4 ? nacre(f) : ridges(f),
 shell_down: f => f.side === 5 ? nacre(f) : ridges(f),
 pearl(f) {
  const {x, y, W, H, side} = f
  const u = (x + .5) / W, v = (y + .5) / H
  if (side === 5) return pick(pearl, 2.6 + (hash(x, y, 5) > .6 ? 1 : 0))
  if (side === 4) return pick(pearl, 5.4 - Math.hypot(u - .3, v - .3) * 2.2)
  if (x === 1 && y === 1 && W > 3) return pearl[5]
  return pick(pearl, 4.9 - v * 1.6 - (x === W - 1 ? .8 : 0))
 },
 // Gold with a worn edge and green spots where the coin lay in sea water.
 coin(f) {
  const {x, y, W, H, side} = f
  const edge = Math.min(x, y, W - 1 - x, H - 1 - y)
  const n = hash(x, y, side + W * 7 + H)
  if (n > (edge === 0 || W <= 2 || H <= 2 ? .8 : .97)) return reef[n > .93 ? 4 : 3]
  if (W <= 2 || H <= 2) return pick(gold, 2 + (side === 4 ? 1 : side === 5 ? -1 : 0) + (n > .6 ? -1 : 0))
  return pick(gold, 2.6 - (edge === 0 ? 1 : 0) + (n > .8 ? .8 : 0))
 },
 relief(f) {
  const {x, y, side} = f
  if (side === 4) return gold[5]
  if (side === 5) return gold[1]
  return pick(gold, 4 - (y > 0 ? 1 : 0) + (hash(x, y, side + 3) > .7 ? 1 : 0))
 },
 // Torn copper sheet. Verdigris spreads in soft patches and the torn edge stays bright.
 scrap(f) {
  const {x, y, W, H, side} = f
  if (side < 4) return pick(bronze, (x + y) % 3 === 0 ? 4 : 3)
  const green = blob(x + W, y * 2, side) + (x === 0 || y === H - 1 ? .12 : 0)
  if (green > .78) return pick(reef, 2 + (green > .9 ? 1 : 0) + (hash(x, y, 11) > .7 ? 1 : 0))
  if (green > .72) return reef[1]
  const n = hash(x, y, side + W)
  return pick(bronze, (side === 4 ? 2.6 : 1.6) + (n > .75 ? 1 : n < .2 ? -1 : 0) + (x === 0 || y === 0 ? .8 : 0))
 },
 rivet(f) {
  const {side} = f
  return side === 4 ? bronze[5] : side === 5 ? bronze[1] : bronze[3]
 },
 // Hemp twine. A darker step every other pixel reads as a twist.
 twine(f) {
  const {x, y, W, H, side} = f
  const along = W > H ? x : y, across = W > H ? y : x
  return pick(oak, ((along + across + side) % 2 ? 4 : 5) - (side === 5 ? 1 : 0))
 },
 // The same twist in a tarred cord, dark enough to stand out on pale biscuit.
 cord: ({x, y, side}) => pick(oak, ((x + y + side) % 2 ? 3 : 4) - (side === 5 ? 1 : 0)),
 // Long oak shaft grain with darker knots.
 shaft(f) {
  const {x, y, side} = f
  const n = hash(x, Math.floor(y / 3), side)
  if (side >= 4) return oak[3]
  return pick(oak, 3.2 - (x === 1 ? .8 : 0) + (n > .82 ? -1 : n < .15 ? .8 : 0))
 },
 brass: f => metal(gold, 2, f, .9),
 skin(f) {
  const {x, y, side} = f
  return pick(pearl, 3.4 - (side === 5 ? 1 : 0) + (side === 4 ? .6 : 0) - (y === 3 ? .5 : 0) + (hash(x, y, side) > .8 ? -.5 : 0))
 },
 sleeve(f) {
  const {x, y, side} = f
  if (y === 0 && side < 4) return cloth[5]
  return pick(cloth, 3 + (hash(x, y, side) > .7 ? -1 : 0) - (x === 0 ? 0 : .3))
 }
}
function ridges({x, y, W, side}) {
 const ridge = side >= 4 ? x % 3 : (x + (side % 2 ? 0 : 1)) % 3
 const n = hash(x, y, side + W)
 return pick(pink, (ridge === 0 ? 2 : ridge === 1 ? 4 : 3) + (n > .85 ? -1 : 0) - (side === 5 || side === 4 ? .4 : 0))
}
function nacre({x, y, W, H}) {
 const shine = (x + y) / (W + H)
 return pick(pearl, 4.6 - shine * 1.4 + (hash(x, y, 1) > .8 ? .6 : 0))
}

// Ship's biscuit cut from a round-cornered plan. Docking holes keep one 3 px grid over all its slabs, the rim is
// browned and a bite shows the pale crumb.
const whole = ['.#######.', ...Array(7).fill('#########'), '.#######.']
const bitten = ['.#######.', ...Array(4).fill('#########'), '#######..', '######...', '#####....', '.####....']
const slabs = plan => plan.flatMap((row, z) => {
 if (row === plan[z - 1]) return []
 let depth = 1
 while (plan[z + depth] === row) depth++
 return [{x: row.indexOf('#'), z, w: row.lastIndexOf('#') + 1 - row.indexOf('#'), d: depth}]
})
function crust(plan, slab, {x, y, H, side}) {
 const n = hash(x + slab.x, y + slab.z, side)
 if (side < 4) return pick(pearl, 2.7 - y * 1.1 / (H - 1) + (n > .8 ? .7 : n < .15 ? -.7 : 0))
 // The far edge is row 0 of the top face, and the plan starts there as well.
 const u = x + slab.x, v = y + slab.z, solid = (a, b) => plan[b]?.[a] === '#'
 if (u % 3 === 1 && v % 3 === 1) return oak[side === 4 ? 3 : 2]
 const open = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !solid(u + a, v + b))
 if (open.some(([a, b]) => whole[v + b]?.[u + a] === '#')) return pearl[side === 4 ? 5 : 3]
 return pick(pearl, (side === 4 ? 3 : 2) - (open.length ? 1 : 0) + (n > .9 ? 1 : n < .14 ? -1 : 0))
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
 const box = item('sea_pearl', 'A cream pearl in a rose cockle from the clams on the gate. The keymaster takes them as toll.', 'Material', {},
  [0, 2, 7.5], {first: {position: [0, 0, 0], rotation: [-10, 20, 0]}, third: {position: [0, 0, 0], rotation: [10, 0, 0]}})
 box('shell_down', 0, .5, .5, 8, 1, 7)
 box('shell_up', 0, 2, 0, 12, 2, 10)
 box('pearl', 0, 6, -1, 4, 6, 4)
 box('pearl', 0, 6, -1, 6, 4, 4)
 box('pearl', 0, 6, -1, 4, 4, 6)
 const lid = tilted(box, [0, 3, 5], [-62, 0, 0])
 lid('shell_down', 0, .5, -5, 12, 1, 10)
 lid('shell_up', 0, 1.5, -4.5, 8, 1, 7)
 for (const x of [-1, 1]) box('shell_up', x * 1.5, 1.5, 5.5, 2, 1, 1)
 // Scalloped lips on the front edges of both valves.
 for (const x of [-4.5, -1.5, 1.5, 4.5]) {
  box('shell_up', x, 2.5, -5.5, 2, 1, 1)
  lid('shell_down', x, .5, -10.5, 2, 1, 1)
 }
}
{
 const box = item('tarnished_doubloon', 'A gold coin stamped with an anchor on both faces. Sea water left green spots around its rim.', 'Trinket', {},
  [0, 1, 2.5], {first: {position: [0, 0, 0], rotation: [0, 25, 0]}, third: {position: [0, 0, 0], rotation: [0, -30, 0]}}, {yaw: .38})
 box('coin', 0, 5, 0, 10, 6, 2)
 box('coin', 0, 5, 0, 8, 8, 2)
 box('coin', 0, 5, 0, 6, 10, 2)
 for (const z of [-1, 1]) {
  const s = z * 1.5
  box('relief', 0, 7.5, s, 1, 1, 1)
  box('relief', 0, 5, s, 1, 4, 1)
  box('relief', 0, 6.5, s, 3, 1, 1)
  box('relief', 0, 2.5, s, 3, 1, 1)
  for (const x of [-1, 1]) box('relief', x * 2, 3.5, s, 1, 1, 1)
 }
}
{
 const box = item('verdigris_scrap', 'A torn and buckled sheet of copper plating with two rivets left. Salvagers melt it down for patches.', 'Material', {},
  [-8.5, 1.5, 1], {first: {position: [0, 0, 0], rotation: [0, 70, -20]}, third: {position: [0, 0, 0], rotation: [0, 90, -15]}}, {yaw: .5, pitch: .5})
 box('scrap', -1, 1.5, 0, 8, 1, 9)
 box('scrap', -6, 1.5, 1, 2, 1, 5)
 box('scrap', 2, 1.5, -5, 4, 1, 1)
 const flap = tilted(box, [3, 2, 0], [0, 0, 32])
 flap('scrap', 3, -.5, .5, 6, 1, 8)
 flap('scrap', 6.5, -.5, -1.5, 1, 1, 4)
 flap('rivet', 3, .5, -2, 1, 1, 1)
 box('rivet', -3, 2.5, -2, 1, 1, 1)
 box('rivet', -3, 2.5, 2, 1, 1, 1)
 box('plating', -1, 2.5, 3.5, 8, 1, 2)
 // Torn teeth along the ripped front edge.
 for (const [x, z] of [[-4, -5], [-1.5, -5], [.5, -5.5]]) box('scrap', x, 1.5, z, 1, 1, 1)
}
{
 const box = item('hardtack', 'Two square ship\'s biscuits tied with twine, baked hard enough to survive a wreck. Someone has already bitten a corner off the top one.', 'Food', {
  'minecraft:food': {nutrition: 4, saturation_modifier: .6, can_always_eat: false},
  'minecraft:use_animation': 'eat',
  'minecraft:use_modifiers': {use_duration: 1.6, movement_modifier: .35}
 }, [0, 2, 6.5], {first: {position: [0, 0, 0], rotation: [-10, 15, 0]}, third: {position: [0, 0, 0], rotation: [10, 0, 0]}})
 const bake = (name, plan, put) => slabs(plan).forEach((slab, i) => {
  styles[name + i] = f => crust(plan, slab, f)
  put(name + i, slab.x + slab.w / 2 - 4.5, 0, 4.5 - slab.z - slab.d / 2, slab.w, 2, slab.d)
 })
 bake('biscuit', whole, tilted(box, [0, 1, 0], [0, 0, 0]))
 // The top one sits askew and is missing the corner that somebody tried.
 bake('bitten', bitten, tilted(box, [0, 3, 0], [0, 14, 0]))
 // One turn of twine, tied off on top with two short ends.
 box('cord', -1, 2, 0, 1, 5, 10)
 box('cord', -1, 4.75, .5, 2, 1, 2)
 box('cord', .75, 4.5, 1.75, 3, 1, 1, [0, 32, 0])
 box('cord', .75, 4.5, -.25, 3, 1, 1, [0, -24, 0])
}
{
 // A long oak shaft with a rope grip ends in a brass ferrule and a gaff hook. The hook is the one
 // exaggerated feature: a thick spine, a wide crook and a point that turns back towards the shaft.
 const box = item('salvage_hook', 'A brass gaff hook on an oak shaft with a rope grip. The salvagers drag wreck crates up the gate with it.', 'Tool', {
  'minecraft:hand_equipped': true
 }, [0, 3, 0], {first: {position: [0, 0, 0], rotation: [50, 10, 0]}, third: {position: [0, 0, 0], rotation: [45, 0, 0]}}, {yaw: .8, pitch: .3})
 box('bronze', 0, .5, 0, 3, 1, 3)
 box('shaft', 0, 5.5, 0, 2, 9, 2)
 box('rope', 0, 3, 0, 3, 4, 3)
 box('twine', 0, 5.5, 0, 3, 1, 3)
 box('patina', 0, 9.5, 0, 3, 1, 3)
 box('bronze', 0, 10.5, 0, 3, 1, 3)
 box('brass', 0, 12.5, 0, 2, 3, 2)
 box('brass', 0, 15, -3, 2, 2, 8)
 box('brass', 0, 12.5, -6, 2, 3, 2)
 box('brass', 0, 10, -6.5, 1, 2, 1)
}

// The arm used in hold previews. It is preview scenery and is not exported.
export const arm = {id: 'arm', bones: [{name: 'arm', pivot: [0, 0, 0], cubes: [
 {paint: 'skin', origin: [-2, -2, -2], size: [4, 4, 4]},
 {paint: 'sleeve', origin: [-2.25, 2, -2.25], size: [4, 9, 4], inflate: .25}
]}]}

// Inventory icons. Each row is 16 px; build.mjs adds the dark outline. Letters pick a ramp and a
// tone: 0-5 bronze, a-f reef, p-u pearl, g-l gold, A-F pink, O-T oak.
const ramps = {'0': bronze, a: reef, p: pearl, g: gold, A: pink, O: oak}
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

// A 1 px outline around every filled pixel keeps the silhouette readable at 16 px. It uses a dark tone
// of the neighboring material's own hue, halfway between that ramp's darkest step and the deep navy.
const outline = c => {
 const ramp = Object.values(ramps).find(r => r.includes(c)) ?? [dark[0]]
 const mix = i => Math.round(((ramp[0] >>> i) & 255) * .5 + ((dark[0] >>> i) & 255) * .5)
 return ((mix(24) << 24 | mix(16) << 16 | mix(8) << 8 | 255) >>> 0)
}
export function itemIcon({id}) {
 const draw = icons[id], im = new PNG({width: 16, height: 16}), fill = []
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) fill[y * 16 + x] = draw(x, y) || 0
 const at = (x, y) => x >= 0 && y >= 0 && x < 16 && y < 16 ? fill[y * 16 + x] : 0
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
  let c = fill[y * 16 + x]
  const near = [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].filter(Boolean)
  if (!c && near.length) c = outline(near.at(-1))
  im.data.writeUInt32BE(c >>> 0, 4 * (y * 16 + x))
 }
 return im
}

icons.sea_pearl = grid([
 '',
 '',
 '.....CDEEDC',
 '....DEssssED',
 '...DEssttssED',
 '...DsstuuttsD',
 '...CstuuuutsEC',
 '...CstuuuutrEC',
 '....DsttutsrED',
 '..CDsrttrrDEDC',
 '..CEDsrrrsDEDC',
 '..BCttttttttCB',
 '...BCDCDCDCDB',
 '....BBBBBBBB'
])
icons.tarnished_doubloon = grid([
 '',
 '',
 '.....hiiih',
 '....hjjkjjh',
 '...hjjlkljjh',
 '...ijjjljjjc',
 '...ijllllljh',
 '..dijjjljjjhh',
 '...ijjjljjjh',
 '...ijljlljjc',
 '...hjjllljjh',
 '....hjjjjjh',
 '.....hhdhh',
 ''
])
icons.verdigris_scrap = grid([
 '',
 '',
 '',
 '.......3',
 '..344443',
 '..3dd3333',
 '..3cdc53333',
 '..33cc33334',
 '..3332333443',
 '..222b2253443',
 '...12bcd22443',
 '...1111b2.442',
 '....11....42',
 '...........1'
])
icons.hardtack = grid([
 '',
 '',
 '.......ssssss',
 '......ssRsRsRr',
 '......sssssssr',
 '......ssssssRr',
 '...ttStttqsssr',
 '..tRsTsRsrqsRr',
 '..tssSsssrqssr',
 '..tRsTsRsrqrr',
 '..tssSssr',
 '..tRsTsr',
 '...rrRr',
 '...qqQq'
])
icons.salvage_hook = grid([
 '',
 '',
 '.......ijkkj',
 '......ijl..kj',
 '......ij....kh',
 '......hi....jh',
 '.......h...jkh',
 '..........jkh',
 '.........c3',
 '........32',
 '.......QP',
 '......rs',
 '.....rsr',
 '....31'
])
