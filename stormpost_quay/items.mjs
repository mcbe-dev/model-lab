import {PNG} from 'pngjs'
import {ramps} from './tones.mjs'
import {product, sides} from './kit.mjs'

// Each icon is a 16 by 16 fill map. The painter adds the one-pixel outline
// around every filled pixel, so the maps only hold the material colors.
const tones = {
 A: ramps.gold[0], B: ramps.gold[1], C: ramps.gold[2], D: ramps.gold[3], E: ramps.gold[4], F: ramps.gold[5],
 q: ramps.red[0], r: ramps.red[2], R: ramps.red[4], s: ramps.red[5],
 k: ramps.cream[2], c: ramps.cream[4], K: ramps.cream[3], P: ramps.cream[5],
 m: ramps.navy[1], n: ramps.navy[2], N: ramps.navy[4],
 u: ramps.bolt[0], y: ramps.bolt[2], Y: ramps.bolt[5], z: ramps.glow[5],
 v: ramps.wood[1], w: ramps.wood[3], W: ramps.wood[5],
 h: ramps.leather[2], H: ramps.leather[4],
 b: '2f62a8',
 '~': ramps.cream[3]
}
// Steam stays soft: it gets no outline and casts none.
const bare = new Set(['.', '~'])
const outline = ramps.ink[1]

export const items = [
 {
  id: 'hull_cog', yaw: 1.05, category: 'items', stack: 64,
  hold: {third: {grip: [13, 0], pitch: 0}, first: {grip: [1, 0], pitch: 80}},
  model({box, within, round}) {
   // An eight-toothed gear standing on edge, its faces toward the player's sides: an open octagonal rim,
   // a tooth on every side of it, and four spokes to a hub with a navy axle.
   within([0, 7, 0], {roll: 90}, () => {
    for (let i = 0; i < 8; i++) within([0, 0, 0], {yaw: i * 45}, () => {
     box('gold', 0, 0, -4.2, 4, i % 2 ? 3 : 4, 2)
     box('gold', 0, 0, -6, 2, 2, 2)
    })
    for (const yaw of [0, 90]) box('gold', 0, 0, 0, 2, yaw ? 2 : 1, 7, {yaw})
    box('gold', 0, 0, 0, 4, 4, 4, {yaw: 45})
    box('navy', 0, 0, 0, 2, 6, 2)
   })
  },
  summary: 'In the hand it is an open brass gear with eight teeth, four spokes and a navy axle, carried on edge from its top tooth.',
  story: 'An eight-toothed brass cog from a propeller gearbox. The hull shop trades a sack of them for every crate.',
  art: `
................
......EEDD......
..EE..EEDD..DC..
..EEEFFEEDDDDC..
...EFFFEEDDDC...
...FFEEEDDDCC...
.EEFFEEDDDDCCBB.
.EEFEEDNnDCCCBB.
.DDEEDDnmCCCBAA.
.DDEDDDCCCCBBAA.
...DDDCCCCBBA...
...CDCCCBBBBA...
..CCCCBBBBBAAA..
..CC..CBBA..AA..
......CBBA......
................`
 },
 {
  id: 'storm_shard', yaw: 1.25, category: 'items', stack: 64, glint: true,
  hold: {third: {grip: [3, -0.6], pitch: 60}, first: {grip: [3, -0.6], pitch: 80}},
  model({box, within}) {
   // A zigzag splinter of lightning, flat side to the player's sides, with a leather
   // grip wound around the lower blade.
   within([0, 0, 0], {yaw: 90}, () => {
    within([1, 3.8, 0], {roll: -30}, () => {
     box('bolt', 0, .6, 0, 3, 7, 2)
     box('bolt', .3, -3.4, 0, 2, 2, 1)
     box('bolt', .7, -4.8, 0, 1, 1, 1)
     for (const y of [-2, 0]) box('leather', 0, y, 0, 4, 1, 3)
    })
    within([1.6, 8, 0], {roll: 14}, () => {
     box('bolt', 0, 0, 0, 7, 2, 3)
     box('glow', 0, 0, 0, 4, 1, 4)
    })
    within([2.7, 11.6, 0], {roll: -30}, () => {
     box('bolt', 0, 0, 0, 4, 6, 2)
     box('bolt', -.6, 3.3, 0, 2, 2, 1)
     box('glow', 0, -.2, 0, 1, 4, 3)
    })
   })
  },
  summary: 'In the hand it is a zigzag bolt with a leather grip around the lower blade, held out like a wand.',
  story: 'A splinter of lightning that the thunder ram shook loose. It stays warm in the hand and hums near the lamps.',
  art: `
................
.........YYYY...
........YYyyu...
.......YYyyu....
......YYyyu.....
.....YYzyu......
....YYzyyyyyu...
...YYyyyyyyu....
......YYyyu.....
.....YYyyu......
.....HhHh.......
....YYyu........
...HhHh.........
...Yyu..........
...Yu...........
................`
 },
 {
  id: 'airmail_letter', yaw: 1.05, category: 'items', stack: 16,
  hold: {third: {grip: [8, 4.5], pitch: 0}, first: {grip: [2, 4.5], pitch: 80}},
  model({box}) {
   // A fat express envelope with the flap and seal on the +X side.
   box('cream+envelope:2+airmail:02', 0, 5, 0, 2, 9, 13)
   box('red', 1.5, 5.2, 0, 1, 3, 3)
   box('gold', 2, 5.2, 0, 1, 1, 1)
   box('navy', -1.5, 8, -4, 1, 3, 3)
   box('ink', -1.5, 4, 1, 1, 1, 6)
   box('ink', -1.5, 2.5, 2, 1, 1, 4)
  },
  summary: 'In the hand it is a thick envelope with the striped border, a red seal on the flap and a navy stamp on the front, held by its back corner.',
  story: 'An express letter in the striped airmail border, sealed with red wax. The wren knows where it goes.',
  art: `
................
................
................
.RPbPRPbPRPbPRb.
.PPkcccccccckPP.
.bcPkccccccPkcR.
.PccPkccccPkccP.
.RcccPkRRkPcccb.
.PcccckRskccccP.
.bccccKRRKccccR.
.PcccKcKKcKcccP.
.RccKcccccKcccb.
.bRPbRPbRPbRPbR.
................
................
................`
 },
 {
  id: 'courier_cocoa', category: 'items', stack: 16,
  hold: {third: {grip: [5, 6], pitch: 0}, first: {grip: [5, 6], pitch: 80}},
  model({box, round}) {
   // A navy enamel flight mug with a red postal band and a cream rim around the cocoa.
   // The handle points back toward the player.
   round('cream', [0, .5, 0], 8, 1)
   round('navy', [0, 3, 0], 8, 4)
   round('red', [0, 6, 0], 8, 2)
   round('navy', [0, 8, 0], 8, 2)
   box('leather', 0, 9, 0, 6, 1, 6)
   for (const s of [-1, 1]) {
    box('cream', s * 3.5, 9.5, 0, 1, 1, 6)
    box('cream', 0, 9.5, s * 3.5, 6, 1, 1)
   }
   for (const y of [2.5, 7.5]) box('navy', 0, y, 4.5, 2, 1, 1)
   box('navy', 0, 5, 6, 2, 6, 2)
  },
  food: {nutrition: 4, saturation_modifier: .6, can_always_eat: true},
  summary: 'In the hand it is a navy enamel mug with a red band, a cream rim and a cream foot, held upright by the handle.',
  story: 'Hot cocoa in an enamel flight mug. Pilots drink it on the landing while the parcels are weighed.',
  art: `
................
................
................
..PPPPPPPPP.....
..PhHHHHHhP.....
..NNNnnnnnm.....
..NNnnnnnnmnnn..
..NNnnnnnnm..n..
..RRrrrrrrq..n..
..RRrrrrrrq..n..
..NNnnnnnnm..n..
..NNnnnnnnmnnn..
..NNnnnnnnm.....
..kccccccck.....
................
................`
 },
 {
  id: 'postmark_stamp', category: 'equipment', stack: 1, tool: true,
  hold: {third: {grip: [9.5, 0], pitch: 0}, first: {grip: [9.5, 0], pitch: 80}},
  model({box, round}) {
   // A red rubber pad on a timber block, a brass collar and a turned handle.
   box('red+bolt:5', 0, .5, 0, 8, 1, 8)
   box('timber', 0, 2, 0, 8, 2, 8)
   box('gold', 0, 3.5, 0, 6, 1, 6)
   box('timber', 0, 6, 0, 2, 4, 2)
   round('timber', [0, 9.5, 0], 5, 3)
   box('timber', 0, 11.5, 0, 3, 1, 3)
  },
  summary: 'In the hand it is a timber stamp with a brass collar and a red pad that carries the bolt, held by the knob with the pad down.',
  story: 'The quay master\'s rubber stamp on a turned timber handle. One press marks a parcel cleared for flight.',
  art: `
................
......vWWv......
.....vwWWwv.....
.....vwwwwv.....
......vwwv......
.......wv.......
.......wv.......
.....CDEEDC.....
....AABBBBAA....
....wWWWWWWwv...
....wwwwwwwwv...
....vvvvvvvvv...
...qrRRRRRRRrq..
................
................
................`
 }
].map(item => ({...item, title: item.id.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')}))

// Each item is also a held model. The grip_root bone binds to the hand and carries the prop.
export const grip = 'q.item_slot_to_bone_name(c.item_slot)'
export function heldModels() {
 const list = []
 for (const item of items) {
  const kit = product(list, item.id, {item: true, yaw: item.yaw ?? .62, pitch: .3})
  kit.bone('grip_root', 0, 0, 0, null)
  kit.bone('body', 0, 0, 0, 'grip_root')
  // A stepped round: a core with one-unit slabs on its sides, so its outline loses the
  // corners without any two boxes overlapping on a shared plane.
  const round = (paint, [x, y, z], W, h, cut = 1) => {
   kit.box(paint, x, y, z, W, h, W - 2 * cut)
   for (const s of sides) kit.box(paint, x, y, z + s * (W / 2 - cut / 2), W - 2 * cut, h, cut)
  }
  item.model({...kit, round})
 }
 return list
}
// The hold pose turns grip_root. Positions and rotations branch on the camera.
// Each camera names the grip point on the model (height, depth) and a pitch. The pose
// turns the model about the hand and moves that point into the fist at the bottom of
// the arm, so only pitch and the Y and Z offsets are used and the mirrored X never matters.
// The first-person pitch stands the prop up in view, since that arm points forward.
export const fist = [0, -1.5, -1]
function pose({grip: [y, z], pitch}) {
 const a = pitch * Math.PI / 180
 const turned = [0, Math.cos(a) * y + Math.sin(a) * z, -Math.sin(a) * y + Math.cos(a) * z]
 return {position: fist.map((v, i) => +(v - turned[i]).toFixed(2) || 0), rotation: [pitch, 0, 0]}
}
export function holdClip({id, hold}) {
 const [first, third] = [pose(hold.first), pose(hold.third)]
 const pick = key => first[key].map((v, k) => v === third[key][k] ? v : 'c.is_first_person ? ' + v + ' : ' + third[key][k])
 return {['animation.modelling.' + id + '.hold']: {loop: true, bones: {grip_root: {position: pick('position'), rotation: pick('rotation')}}}}
}
export function holdPose({hold}, first) {
 return {grip_root: {...pose(hold[first ? 'first' : 'third']), scale: [1, 1, 1]}}
}

export function icon({id, art}) {
 const rows = art.trim().split('\n')
 if (rows.length !== 16 || rows.some(r => r.length !== 16)) throw Error(id + ' icon must be 16 by 16')
 const filled = (x, y) => rows[y]?.[x] && !bare.has(rows[y][x])
 const image = new PNG({width: 16, height: 16})
 for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
  const key = rows[y][x]
  if (key !== '.' && !tones[key]) throw Error(id + ' uses unknown color ' + key)
  const hex = key !== '.' ? tones[key]
   : [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => filled(x + dx, y + dy)) ? outline : null
  if (hex) image.data.writeUInt32BE(parseInt(hex + 'ff', 16), 4 * (y * 16 + x))
 }
 return image
}

export function enlarge(source, n) {
 const image = new PNG({width: source.width * n, height: source.height * n})
 for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) {
  const value = source.data.readUInt32BE(4 * (Math.floor(y / n) * source.width + Math.floor(x / n)))
  const checker = (x >> 5 ^ y >> 5) & 1 ? 0xa8c8eeff : 0xb8d4f4ff
  image.data.writeUInt32BE(value & 255 ? value : checker, 4 * (y * image.width + x))
 }
 return image
}

export function itemFiles(item) {
 const {id, category, stack, food, tool, glint} = item, key = 'modelling:' + id
 const components = {
  'minecraft:icon': 'modelling_' + id,
  'minecraft:display_name': {value: 'item.' + key + '.name'},
  'minecraft:max_stack_size': stack,
  ...(tool ? {'minecraft:hand_equipped': true} : {}),
  ...(glint ? {'minecraft:glint': true} : {}),
  ...(food ? {
   'minecraft:food': food,
   'minecraft:use_animation': 'drink',
   'minecraft:use_modifiers': {use_duration: 1.6, movement_modifier: .35}
  } : {})
 }
 return {
  ['BP/items/' + id + '.json']: {format_version: '1.21.90', 'minecraft:item': {description: {identifier: key, menu_category: {category}}, components}},
  ['RP/textures/items/' + id + '.png']: PNG.sync.write(icon(item))
 }
}
