import {paint} from './paint.mjs'
import {poseAt} from './rig.mjs'
import {stage} from './stage.mjs'
import {sides} from './kit.mjs'

const tile = 16
const clouds = [
 [-160, 138, [[0, 0, 44], [6, 6, 26], [12, 12, 12]]], [158, 150, [[0, 0, 48], [8, 6, 30], [4, 12, 14]]],
 [-66, 58, [[0, 0, 34], [-4, 6, 18]]], [62, 60, [[0, 0, 40], [6, 6, 20]]]
]
function sky() {
 const cubes = clouds.flatMap(([x, y, rows]) => rows.map(([dx, dy, w]) => (
  {paint: 'cloud', inflate: 0, origin: [x + dx - w / 2, y + dy, 130], size: [w, 6, 4]})))
 return {bones: [{name: 'sky', pivot: [0, 0, 0], cubes}]}
}

export function renderScene(models) {
 const view = stage(1440, 960, {yaw: 0, pitch: .3, span: 400, center: [0, 80]}, {quality: 2})
 const backdrop = sky()
 view.place({...backdrop, texture: paint(backdrop)}, undefined, {shade: 1.05})
 const put = (id, x, y, z, turn = 0, time = 0, clip = 'idle') => {
  const model = models[id]
  view.place(model, model.mob ? poseAt(model.bones, model.clips[clip], time) : undefined, {at: [x, y, z], turn})
 }
 const reach = 10, near = -6, far = 4
 for (let i = -reach; i <= reach; i++) for (let j = near; j <= far; j++) put('quay_deck', i * tile, -tile, j * tile)
 const shade = (x, z, rx, rz, strength = .3) => view.shadow([x, 0, z], rx, rz, strength)
 const cast = [
  ['courier_stork', -132, -10, .95, .4, 13, 6], ['thunder_ram', -84, 16, .5, .9, 25, 10],
  ['copilot_corgi', -62, -50, .62, .55, 15, 6], ['postbox_strider', -22, 6, .42, .5, 17, 7],
  ['parcel_mouse', -8, -56, .72, .3, 12, 5], ['beacon_tortoise', 36, 22, .56, .4, 30, 12],
  ['dynamo_beetle', 88, -48, .86, .5, 30, 12],
  ['mailbag_basset', -104, -36, .7, .3, 14, 6], ['homing_pigeon', -36, -30, .9, .2, 6, 4],
  ['cloud_samoyed', 6, -14, .5, .5, 14, 6], ['stamp_frog', 18, -66, .6, .4, 9, 5],
  ['harbor_otter', 40, -72, .4, .6, 12, 5], ['semaphore_fox', -46, -74, .5, .2, 12, 5],
  ['anchor_crab', 124, -58, .8, .5, 16, 8], ['tally_raccoon', -150, -72, .8, .9, 10, 5],
  ['parcel_pug', -88, -70, .6, .4, 10, 5], ['buoy_newfie', 66, -12, .7, .6, 16, 8],
  ['weather_puffin', -72, -40, .8, .3, 6, 4], ['pouch_kangaroo', -148, 40, .9, .2, 9, 5],
  ['telegraph_mole', 70, -80, .5, .5, 9, 5], ['buoy_seal', 150, -80, .6, .6, 10, 5],
  ['courier_goose', 48, -40, .7, .1, 9, 5], ['glider_squirrel', 100, -80, .6, .2, 6, 4],
  ['inkquill_hedgehog', -122, -80, .7, .4, 7, 4],
  ['franking_trike', -20, -80, .7, .3, 12, 9], ['telegraph_stilts', 152, 8, -.6, .4, 9, 6],
  ['dynamo_monowheel', -68, -86, .5, .2, 8, 12], ['gauge_buoy', 118, 6, .4, .5, 8, 8],
  ['mail_kart', -128, -104, 1.2, .3, 17, 11], ['parcel_hauler', -44, -106, 1.2, .4, 18, 12],
  ['telegraph_roadster', 42, -104, 1.2, .5, 19, 11], ['dispatch_bike', 126, -104, 1.2, .5, 17, 7]
 ]
 for (const [, x, z, , , rx, rz] of cast) shade(x, z, rx, rz)
 for (let i = -reach; i <= reach; i++) put('quay_railing', i * tile, 0, far * tile)
 for (const s of sides) {
  for (let j = -1; j < far; j++) put('quay_railing', s * reach * tile, 0, j * tile, Math.PI / 2)
  put('storm_lantern', s * reach * tile, 0, -4 * tile)
 }
 for (let i = 0; i < 4; i++) put('mooring_post', 142, i * tile, 48)
 put('windsock', 142, 4 * tile, 48)
 const cargo = [
  ['storm_crate', -114, 0, 34, .1], ['letter_stack', -114, 16, 34, -.2], ['airmail_parcel', -146, 0, -46, .2], ['letter_stack', -124, 0, -58, -.1],
  ['storm_crate', 104, 0, 34, 0], ['airmail_parcel', 104, 16, 34, .2], ['airmail_parcel', 124, 0, 26, -.15], ['storm_crate', 136, 0, -14, .1], ['letter_stack', 136, 16, -14, .3]
 ]
 for (const [, x, y, z] of cargo) if (!y) shade(x, z, 11, 5, .24)
 for (const [id, x, y, z, turn] of cargo) put(id, x, y, z, turn)
 shade(-40, 52, 10, 5, .24)
 put('sorting_cabinet', -40, 0, 52)
 put('rope_bollard', 60, 0, -66, .3)
 put('lightning_rod', 64, 0, 52)
 for (const [id, x, z, turn, time] of cast) put(id, x, 0, z, turn, time)
 put('dirigible_whale', -22, 72, 60, 1.06, .6)
 put('letter_wren', -164, 62, 10, 1, .1, 'fly')
 put('balloon_octopus', -120, 98, 40, .5, .8)
 put('tempest_ray', 122, 84, 30, .62, 1)
 put('zeppelin_jelly', 92, 50, -40, .5, .4)
 put('rotor_dragonfly', -70, 44, -50, .9, .3)
 put('blimp_puffer', -60, 66, 10, .6, .5)
 put('pillar_copter', 66, 128, 0, .6, .5)
 put('airmail_glider', -112, 70, 20, .9, .3, 'fly')
 view.halo(3.4, .45)
 return view.finish()
}
