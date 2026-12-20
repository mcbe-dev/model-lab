import {paint} from './paint.mjs'
import {poseAt} from './rig.mjs'
import {stage} from './stage.mjs'
import {sides} from './kit.mjs'

const tile = 16
function terrace() {
 const cubes = []
 const slab = (style, x, y, z, w, h, d) => cubes.push({paint: style, inflate: 0, origin: [x - w / 2, y - h / 2, z - d / 2], size: [w, h, d]})
 for (let i = -10; i <= 10; i++) for (let j = -7; j <= 5; j++) {
  const pool = Math.abs(i) <= 6 && (j === -3 || j === -2)
  if (pool) slab('pool', i * tile, -6, j * tile, tile, 4, tile)
  else slab('paver', i * tile, -3, j * tile, tile, 6, tile)
 }
 return {bones: [{name: 'terrace', pivot: [0, 0, 0], cubes}]}
}
function sky(view) {
 const {W, H} = view, u = W / 480
 for (let i = 0; i < 64; i++) {
  const x = (i * 197.3 % 479) * u, y = (i * 83.7 % 190) * u
  view.pixel(x, y, i % 5 ? u * .8 : u * 1.3, [150 + i % 3 * 40, 180 + i % 3 * 30, 250], .3)
 }
 const cx = 408 * u, cy = 27 * u
 for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) {
  if (Math.hypot(i, j) > 6.4) continue
  const crater = [[-2, -1], [-1, -1], [2, 2], [3, 2], [1, -3], [-3, 3]].some(([a, b]) => a === i && b === j)
  view.pixel(cx + i * 1.9 * u, cy + j * 1.9 * u, 1.95 * u, crater ? [196, 212, 238] : [238, 246, 255], 1)
 }
}

export function renderScene(models) {
 const view = stage(1440, 960, {yaw: 0, pitch: .37, span: 370, center: [0, 34]}, {quality: 2})
 sky(view)
 const ground = terrace()
 ground.texture = paint(ground)
 view.place(ground, undefined, {shade: .86})
 const put = (id, x, y, z, turn = 0, time = 0, clip = 'idle') => {
  const model = models[id]
  view.place(model, model.mob ? poseAt(model.bones, model.clips[clip], time) : undefined, {at: [x, y, z], turn, lit: !model.mob})
 }
 const shade = (x, z, rx, rz, strength = .5) => view.shadow([x, 0, z], rx, rz, strength)
 const cast = [
  ['ziggurat_maw', 6, 0, 34, .86, .9, 62, 22], ['tassel_crane', -76, 0, 24, -.6, .4, 18, 8],
  ['lotus_oracle', 92, 18, 20, .22, 1.2, 18, 8], ['lilypad_toad', -56, 0, -72, -.42, .5, 22, 9],
  ['kiln_hatchling', 8, 0, -72, .8, .4, 20, 7], ['scroll_snail', 62, 0, -70, .62, .8, 22, 9],
  ['gate_lion', -116, 0, -8, -.75, .6, 18, 9], ['mortar_hare', 100, 0, -12, .5, .9, 12, 6],
  ['lotus_pekingese', -150, 0, -100, -.5, .7, 10, 6], ['pool_terrapin', -88, 0, -110, -.3, 1.1, 14, 9],
  ['frill_axolotl', -24, 0, -112, .4, .6, 13, 7], ['pearl_otter', 34, 0, -110, .6, 1.4, 12, 6],
  ['vase_hopper', 90, 0, -108, .3, .4, 9, 8], ['moon_fox', 150, 0, -64, .9, 1.2, 12, 5],
  ['temple_chow', 150, 0, 50, .7, 1.4, 16, 9], ['lotus_deer', -46, 0, 74, -.4, 2.1, 14, 6],
  ['glaze_peacock', -154, 0, 52, -.8, 1.2, 16, 8],
  ['topknot_shih_tzu', -124, 0, -130, -.4, .7, 10, 6], ['tile_pangolin', -4, 0, -138, .2, 1.1, 12, 7],
  ['chime_pug', 60, 0, -136, .5, .9, 10, 6], ['beckon_cat', 124, 0, -124, .7, 1.4, 8, 5],
  ['porcelain_panda', 146, 0, -4, .8, .6, 15, 9], ['moon_saluki', -104, 0, 88, -.6, .9, 16, 6],
  ['qilin_foal', 98, 0, 86, .6, 1.4, 14, 6], ['cobalt_magpie', -92, 0, 58, -.3, .5, 6, 4],
  ['lotus_swan', 6, -3, -36, .9, 1.6, 12, 7],
  ['paddle_sampan', -56, 0, -140, 1.2, .4, 16, 8], ['teapot_buggy', -23, 0, -78, .7, .6, 11, 8],
  ['bell_hopper', -150, 0, -38, -.4, .9, 8, 7], ['pagoda_strider', 68, 0, -94, .3, 1.1, 8, 6],
  ['lotus_roadster', -118, 0, -168, -.9, .4, 14, 10], ['teacup_racer', -44, 0, -172, -.5, .9, 12, 10],
  ['lantern_hotrod', 40, 0, -172, .5, .6, 14, 10], ['crescent_cycle', 116, 0, -166, .9, 1.2, 10, 8]
 ]
 for (const [, x, , z, , , rx, rz] of cast) shade(x, z, rx, rz)
 for (const s of sides) {
  shade(s * 124, 44, 16, 7)
  shade(s * 120, -70, 12, 5)
 }

 for (const s of sides) {
  put('lotus_plinth', s * 124, 0, 44)
  const drums = s < 0 ? 5 : 4
  for (let i = 1; i <= drums; i++) put('fluted_shaft', s * 124, i * tile, 44, i % 2 ? 0 : Math.PI / 2)
  put('broken_capital', s * 124, (drums + 1) * tile, 44, s < 0 ? 0 : Math.PI)
  put('lotus_lantern', s * 120, 0, -70)
 }
 for (let i = -10; i <= 10; i++) put(i % 2 ? 'lotus_frieze' : 'lotus_plinth', i * tile, -tile - 6, -7 * tile)
 for (const [x, z] of [[-90, -40], [-22, -44], [36, -42], [90, -36]]) put('moon_lotus', x, -4, z, x / 40)
 for (const [id, x, y, z, turn, time] of cast) put(id, x, y, z, turn, time)
 put('ribbon_koi', -62, 82, 10, 1.1, .7)
 put('glaze_darter', 50, 88, 0, .85, .3)
 put('moon_moth', -6, 104, 40, .5, 1.1)
 put('lantern_bat', -150, 96, 10, -.4, .5)
 put('censer_rotor', 150, 66, 0, .5, .3)
 put('moon_gimbal', 100, 100, 30, .2, 1.2)
 view.halo(4.2, .5)
 return view.finish()
}
