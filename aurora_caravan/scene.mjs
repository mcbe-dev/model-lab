import {poseAt} from './rig.mjs'
import {stage} from './stage.mjs'
import {sides} from './kit.mjs'

const tile = 16
const fissures = new Set(['-4,-5', '-4,-4', '-3,-4', '-3,-3', '4,-5', '4,-4', '5,-4', '5,-3'])
const snowy = (i, j) => Math.abs(i) > 10 || j === 5 || j === -6 && i % 5 !== 3 || [[-7, 0], [-7, 1], [7, 1], [7, -1], [1, -4], [-2, -2], [6, 3]].some(([a, b]) => a === i && b === j)
const missing =(i, j) => Math.abs(i) === 12 && (j === -6 || j === 5) || j === -6 && [-9, -6, -1, 2, 7, 10].includes(i)

function aurora(view) {
 const {W, H} = view, u = W / 480
 const curtains = [[60, 70, 1.3, 0], [215, 46, 1.7, 2], [330, 62, 1.1, 4]]
 for (let x = 0; x < W; x += 4 * u) for (const [from, base, rate, phase] of curtains) {
  const t = x / u - from
  if (t < -60 || t > 170) continue
  const edge = Math.sin((t + 60) / 230 * Math.PI)
  const foot = base + 16 * Math.sin(t / 26 * rate + phase), height = 34 + 20 * Math.sin(t / 9 + phase)
  view.veil(x, (foot - height) * u, 4 * u, height * u, [38, 196, 132], .34 * edge)
 }
 for (let i = 0; i < 56; i++) {
  view.pixel(i * 197.3 % 479 * u, i * 83.7 % 150 * u, (i % 5 ? .7 : 1.2) * u, [190, 236, 222], .2)
 }
}

export function renderScene(models) {
 const view = stage(1440, 960, {yaw: 0, pitch: .3, span: 430, center: [0, 44]}, {quality: 2})
 aurora(view)
 const put = (id, x, y, z, turn = 0, time = 0, clip = 'idle') => {
  const model = models[id]
  view.place(model, model.mob ? poseAt(model.bones, model.clips[clip], time) : undefined, {at: [x, y, z], turn})
 }
 for (let i = -12; i <= 12; i++) for (let j = -6; j <= 5; j++) {
  if (!missing(i, j)) put(fissures.has(i + ',' + j) ? 'glacier_fissure' : snowy(i, j) ? 'glacier_ice' : 'trail_ice', i * tile, -tile, j * tile)
 }
 const cast = [
  ['summit_mammoth', 24, 0, 26, .7, .9, 62, 24], ['trail_calf', -94, 0, -40, -.55, .4, 22, 9],
  ['pathfinder_penguin', -44, 0, -60, .12, .8, 20, 8], ['pack_husky', 40, 0, -54, -.62, .5, 20, 8],
  ['scarf_seal', 106, 0, -56, .3, .6, 26, 9], ['marker_hare', 0, 0, -74, -.3, .4, 14, 6],
  ['musk_ox', -170, 0, 34, .8, .5, 26, 14], ['kettle_walrus', -166, 0, -44, .5, .9, 26, 12],
  ['bell_reindeer', 172, 0, 36, -.8, .6, 20, 10], ['sledge_strider', 168, 0, -40, -.6, .4, 18, 10],
  ['frost_fox', -126, 0, -94, .5, .7, 12, 6], ['polar_cub', -72, 0, -96, .2, .5, 14, 8],
  ['trail_ptarmigan', -28, 0, -100, .4, .3, 8, 5], ['lamp_ermine', 52, 0, -98, -.5, .6, 12, 5],
  ['sled_samoyed', 120, 0, -94, -.4, .5, 16, 8],
  ['cairn_malamute', -62, 0, 66, .6, .4, 20, 9], ['tundra_wolf', 104, 0, 66, -.7, .6, 18, 8],
  ['goggle_lynx', -150, 0, 66, .5, .3, 16, 7], ['whistle_marmot', 150, 0, 70, -.4, .5, 12, 6],
  ['parka_corgi', -52, 0, -26, .4, .3, 12, 6], ['ration_wolverine', 72, 0, -24, -.5, .5, 12, 6],
  ['map_lemming', -10, 0, -34, .3, .4, 6, 3], ['beacon_puffin', -84, 0, -70, .2, .6, 6, 4],
  ['snow_goose', 82, 0, -70, -.3, .4, 8, 5],
  ['snow_blower', -6, 0, 68, .5, .3, 14, 12], ['snow_crawler', -108, 0, 62, .6, .5, 14, 12],
  ['aero_sled', 58, 0, 66, -.6, .4, 10, 16], ['kettle_hopper', 12, 0, -92, -.3, .5, 8, 7],
  ['sled_racer', -176, 0, -88, .6, .2, 18, 12], ['kettle_rod', 184, 0, -6, -.95, .6, 18, 12],
  ['lantern_buggy', -186, 0, 62, .7, .4, 16, 12], ['aurora_moto', 160, 0, -72, -.6, .3, 10, 14]
 ]
 for (const [, x, , z, , , rx, rz] of cast) view.shadow([x, 0, z], rx, rz, .5)
 for (const [x, z] of [[-138, 4], [-98, 24], [112, 24], [138, 4]]) {
  view.shadow([x, 0, z], 9, 4, .5)
  for (const y of [0, 1, 2]) put('camp_post', x, y * tile, z)
 }
 for (const [x, z, turn] of [[-126, 10, -.46], [-111, 17, -.46], [119, 19, .62], [131, 10, .62]]) put('pennant_line', x, 30, z, turn)
 for (const s of sides) {
  view.shadow([s * 124, 0, -12], 26, 9, .5)
  put('supply_crate', s * 118, 0, -2, s * .2)
  put('crystal_crate', s * 135, 0, -22, -s * .16)
 }
 put('supply_crate', 118, 16, -2, .5)
 put('camp_lantern', -114, 0, -66, .3)
 for (const [id, x, y, z, turn, time] of cast) put(id, x, y, z, turn, time)
 put('courier_owl', -92, 84, 10, -.2, .05)
 put('antler_wisp', -126, 40, 30, -.3, .6)
 put('balloon_scout', 122, 64, 20, .16, .5)
 put('drift_narwhal', -8, 106, 10, -1.2, .7)
 put('signal_tern', 70, 118, 6, -.5, .3)
 put('lantern_beluga', 34, 136, 50, -1.4, .4)
 put('beacon_copter', -158, 100, 10, .5, .3)
 put('vane_lantern', 168, 96, 6, -.5, .6)
 view.halo(4.2, .45)
 return view.finish()
}
