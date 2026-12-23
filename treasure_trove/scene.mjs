// The cover: all twelve chests on two rising steps of a round vault, some shut and some paying out.
import {builder} from './kit.mjs'
import {paint, emissive} from './paint.mjs'
import {poseAt, clock} from './rig.mjs'
import {stage} from './stage.mjs'

const {sin, cos, PI} = Math
const inner = {radius: 47, height: 6}, outer = {radius: 93, height: 21}
// id, tier, degrees from the middle, clip, seconds
const cast = [
 ['tidelock_coffer', outer, -75, 'idle', .4], ['astral_reliquary', outer, -50, 'opened', .3], ['lotus_jewel_box', outer, -25, 'idle', 1.1],
 ['rift_casket', outer, 0, 'opened', .6], ['glacier_chest', outer, 25, 'idle', .2], ['royal_regalia_chest', outer, 50, 'opened', .9],
 ['geode_chest', outer, 75, 'idle', .8], ['heartwing_chest', inner, -70, 'opened', 1.4], ['lacquer_treasure_box', inner, -35, 'idle', .5],
 ['forge_strongbox', inner, 0, 'idle', .2], ['airmail_strongbox', inner, 35, 'idle', 1.3], ['emerald_jackpot', inner, 70, 'opened', .7]
]
const spot = ({radius, height}, degrees) => [radius * sin(degrees * PI / 180), height, radius * cos(degrees * PI / 180)]

// Neighbors differ by a hair in height, so overlapping wedges never share a plane.
function vault() {
 const bones = [], kit = builder(bones)
 kit.bone('vault', 0, 0, 0, null)
 for (let i = -8; i <= 8; i++) for (let j = -4; j <= 2; j++) kit.box((i + j) % 2 ? 'stone:1' : 'stone:2', i * 16, -2, j * 16, 16, 4, 16)
 for (const [near, far, top, step] of [[30, 68, inner.height, 12], [68, 116, outer.height, 10]]) for (let a = -9; a <= 9; a++) {
  const degrees = a * step, r = (near + far) / 2, t = degrees * PI / 180, lift = a % 2 ? .06 : 0
  const w = Math.ceil(2 * far * Math.tan(step * PI / 360)) + 1, front = Math.ceil(2 * near * Math.tan(step * PI / 360)) + 1
  kit.box(a % 2 ? 'stone:2' : 'stone:3', r * sin(t), top / 2 - 1 + lift, r * cos(t), w, top, far - near, {yaw: degrees})
  // A gold nosing marks the edge of each step.
  kit.box('gold:3', near * sin(t), top - 1 + lift, near * cos(t), front, 2, 2, {yaw: degrees})
 }
 for (let a = -5; a <= 5; a++) {
  const degrees = a * 18, t = degrees * PI / 180, at = r => [r * sin(t), r * cos(t)], [x, z] = at(122)
  kit.box('panel:stone:2:velvet:2', x, 62, z, 40, 88, 6, {yaw: degrees})
  const edge = degrees + 9, e = edge * PI / 180
  if (a === 5) continue
  const post = (style, y, w, h, d, r = 117) => kit.box(style, r * sin(e), y, r * cos(e), w, h, d, {yaw: edge})
  post('stone:4', 58, 7, 76, 6)
  post('gold:3', 23, 10, 5, 9)
  post('gold:3', 78, 10, 3, 9)
  post('iron:2', 58, 5, 9, 4, 112)
  post('glow:ember:4', 58, 3, 6, 4, 111)
 }
 return bones
}
// Drifts of coins fill the gaps between the chests and spill over the steps.
function hoard() {
 const bones = [], kit = builder(bones)
 let seed = 91
 const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296)
 kit.bone('hoard', 0, 0, 0, null)
 const heap = (x, y, z, r, tall, count) => {
  for (let i = 0; i < tall; i++) {
   const w = Math.round(2 * r * (1 - i / (tall + .6)))
   kit.box('coins:gold:' + ['rose', 'aqua', 'aurora'][i % 3], x, y + i * 1.5 + .7, z, w, 2, Math.max(2, Math.round(w * .7)), {yaw: 31 * i + x})
  }
  for (let i = 0; i < count; i++) {
   const a = random() * 2 * PI, k = .5 + random() * .9
   kit.box('coin', x + r * k * cos(a), y + .5 + Math.max(0, 1 - k) * tall * 1.6, z + .8 * r * k * sin(a), 3, 1, 3, {yaw: random() * 90, pitch: k < 1 ? 18 * random() : 0})
  }
 }
 for (const degrees of [-62, -37, -12, 12, 37, 62]) heap(...spot({...outer, radius: 97}, degrees), 8, 3, 9)
 for (const degrees of [-52, -17, 17, 52]) heap(...spot({...inner, radius: 53}, degrees), 6, 2, 7)
 heap(0, 0, 4, 15, 5, 34)
 return bones
}

export function renderScene(models) {
 const view = stage(1720, 1000, {yaw: 0, pitch: .42, span: 222, center: [0, 42]}, {quality: 2})
 const put = (bones, shade) => view.place({bones, texture: emissive(paint({styles: {}}, bones))}, undefined, {shade})
 put(vault(), .82)
 const crew = cast.filter(([id]) => models[id])
 view.pool([0, 0, 8], 62, 26, .3, [255, 186, 92])
 for (const [, tier, degrees, clip] of crew) {
  const at = spot(tier, degrees)
  if (clip === 'opened') view.pool(at, 25, 12, .32, [255, 190, 96])
  view.shadow(at, 16, 7, .7)
 }
 put(hoard(), 1)
 for (const [id, tier, degrees, clip, time] of crew) {
  const p = models[id]
  // Each chest turns half way toward the middle and stays readable from the front.
  view.place(p, clock(p.spins, poseAt(p.bones, p.clips[clip], time), time), {at: spot(tier, degrees), turn: degrees * PI / 360, scale: 1.15})
 }
 view.halo(2.6, .42)
 return view.finish()
}
