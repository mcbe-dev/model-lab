import {paint} from './paint.mjs'
import {poseAt} from './rig.mjs'
import {stage} from './stage.mjs'
import {sides} from './kit.mjs'

const tile = 16
const clouds = [
 [-132, 112, [[0, 0, 44], [6, 6, 26], [12, 12, 12]]], [130, 106, [[0, 0, 48], [8, 6, 30], [4, 12, 14]]],
 [-96, 46, [[0, 0, 34], [-4, 6, 18]]], [62, 40, [[0, 0, 40], [6, 6, 20]]]
]
function sky() {
 const cubes = clouds.flatMap(([x, y, rows]) => rows.map(([dx, dy, w]) => (
  {paint: 'cloud', inflate: 0, origin: [x + dx - w / 2, y + dy, 130], size: [w, 6, 4]})))
 return {bones: [{name: 'sky', pivot: [0, 0, 0], cubes}]}
}

export function renderScene(models) {
 const view = stage(1440, 960, {yaw: 0, pitch: .3, span: 326, center: [0, 63]}, {quality: 2})
 const backdrop = sky()
 view.place({...backdrop, texture: paint(backdrop)}, undefined, {shade: 1.05})
 const put = (id, x, y, z, turn = 0, time = 0, clip = 'idle') => {
  const model = models[id]
  view.place(model, model.mob ? poseAt(model.bones, model.clips[clip], time) : undefined, {at: [x, y, z], turn})
 }
 const reach = 8, near = -5, far = 4
 for (let i = -reach; i <= reach; i++) for (let j = near; j <= far; j++) put('quay_deck', i * tile, -tile, j * tile)
 const shade = (x, z, rx, rz, strength = .3) => view.shadow([x, 0, z], rx, rz, strength)
 const cast = [
  ['courier_stork', -108, -6, .95, .4, 13, 6], ['thunder_ram', -52, 18, .5, .9, 25, 10],
  ['copilot_corgi', -8, -46, .62, .55, 15, 6], ['postbox_strider', 48, 0, .42, .5, 17, 7],
  ['parcel_mouse', 78, -54, .72, .3, 12, 5]
 ]
 for (const [, x, z, , , rx, rz] of cast) shade(x, z, rx, rz)
 for (let i = -reach; i <= reach; i++) put('quay_railing', i * tile, 0, far * tile)
 for (const s of sides) {
  for (let j = -1; j < far; j++) put('quay_railing', s * reach * tile, 0, j * tile, Math.PI / 2)
  put('storm_lantern', s * reach * tile, 0, -4 * tile)
 }
 for (let i = 0; i < 4; i++) put('mooring_post', 112, i * tile, 48)
 put('windsock', 112, 4 * tile, 48)
 const cargo = [
  ['storm_crate', -84, 0, 30, .1], ['letter_stack', -84, 16, 30, -.2], ['airmail_parcel', -122, 0, -44, .2], ['letter_stack', -104, 0, -56, -.1],
  ['storm_crate', 88, 0, 16, 0], ['airmail_parcel', 88, 16, 16, .2], ['airmail_parcel', 108, 0, -4, -.15], ['storm_crate', 112, 0, -34, .1], ['letter_stack', 112, 16, -34, .3]
 ]
 for (const [, x, y, z] of cargo) if (!y) shade(x, z, 11, 5, .24)
 for (const [id, x, y, z, turn] of cargo) put(id, x, y, z, turn)
 for (const [id, x, z, turn, time] of cast) put(id, x, 0, z, turn, time)
 put('dirigible_whale', -4, 37, 60, 1.06, .6)
 put('letter_wren', -120, 88, 10, 1, .1, 'fly')
 put('spark_sprite', 100, 74, 20, .4, .5)
 view.halo(3.4, .45)
 return view.finish()
}
