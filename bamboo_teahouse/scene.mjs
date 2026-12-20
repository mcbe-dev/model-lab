import {paint} from './paint.mjs'
import {poseAt} from './rig.mjs'
import {stage} from './stage.mjs'
import {sides} from './kit.mjs'

const tile = 16
function carpentry() {
 const cubes = []
 const beam = (style, x, y, z, w, h, d) => cubes.push({paint: style, inflate: 0, origin: [x - w / 2, y - h / 2, z - d / 2], size: [w, h, d]})
 for (let i = -4; i <= 4; i++) beam('cane', i * 36, 0, -93, 36, 5, 10)
 for (const s of sides) {
  for (let j = -2; j <= 2; j++) beam('cane', s * 157, 0, j * 32, 10, 5, 32)
  beam('cane', s * 132, 142, 46, 44, 6, 6)
 }
 for (let i = -3; i <= 3; i++) beam('cane', i * 20, 137, 76, 20, 6, 6)
 const model = {bones: [{name: 'carpentry', pivot: [0, 0, 0], cubes}]}
 model.texture = paint(model)
 return model
}

export function renderScene(models) {
 const view = stage(1536, 1024, {yaw: 0, pitch: .34, span: 344, center: [0, 58]}, {quality: 2})
 const put = (id, x, y, z, turn = 0, time = 0, clip = 'idle') => {
  const model = models[id]
  view.place(model, model.mob ? poseAt(model.bones, model.clips[clip], time) : undefined, {at: [x, y, z], turn, lit: !model.mob})
 }
 for (let i = -9; i <= 9; i++) for (let j = -5; j <= 5; j++) put('jade_tile', i * tile, -tile, j * tile)
 for (let i = -9; i <= 9; i++) put(i % 2 ? 'jade_panel' : 'lacquer_panel', i * tile, -tile - 2, -5.6 * tile)
 view.place(carpentry())

 const cast = [
  ['wok_panda', 2, 0, 22, -.12, .4, 34, 12], ['steamer_boar', -92, 0, 16, -.75, .4, 40, 16], ['noodle_sage', 96, 0, 8, .2, .6, 26, 9],
  ['chili_gecko', -98, 0, -62, -1.05, .5, 24, 8], ['bao_chick', -34, 0, -64, -.12, .3, 18, 7], ['teapot_tortoise', 40, 0, -54, .72, .5, 30, 12],
  ['oolong_shar_pei', 118, 0, -40, .55, .4, 18, 10], ['lotus_frog', 2, 0, -72, .15, .4, 20, 9],
  ['tea_horse', -50, 0, 46, -.5, .6, 30, 14], ['lantern_shiba', 52, 0, 44, .5, .3, 18, 8], ['tea_picker_cat', -12, 0, -36, .25, .9, 16, 8],
  ['tea_whisk_hedgehog', -136, 0, -64, -.7, .7, 12, 7], ['mandarin_duck', 82, 0, -72, .4, .2, 12, 7], ['sesame_hamster', -66, 0, -74, -.3, .5, 10, 6],
  ['teacup_piglet', 136, 0, -76, .6, .4, 10, 6], ['chopstick_mantis', -116, 0, -26, -1, .8, 14, 6], ['fan_pekingese', 140, 0, -14, .9, .5, 14, 7],
  ['paddy_buffalo', 98, 0, -30, .8, .5, 26, 12], ['mooncake_corgi', -60, 0, -30, -.5, .4, 12, 7], ['noodle_dachshund', 62, 0, -22, .5, .3, 14, 6],
  ['lion_dance_pup', -46, 0, 8, -.3, .6, 12, 7], ['ladle_red_panda', -140, 0, -34, -.9, .5, 12, 7], ['spoon_pangolin', 108, 0, -58, .6, .3, 10, 6],
  ['abacus_tanuki', -128, 0, 4, -.8, .5, 12, 7], ['herb_goat', -84, 0, -4, -.4, .5, 12, 7],
  ['roaster_cart', 70, 0, -46, .6, .4, 12, 14], ['lantern_strider', 122, 0, -2, .6, .5, 8, 8],
  ['cooker_hopper', -108, 0, -10, -.5, .6, 8, 8],
  ['kettle_kart', -138, 0, -96, -.6, .2, 13, 9], ['lacquer_roadster', 140, 0, -96, .6, .2, 14, 9],
  ['steamer_racer', -92, 0, -100, -.3, .2, 13, 9], ['lantern_bike', 96, 0, -100, .35, .2, 9, 8]
 ]
 for (const [, x, , z, , , rx, rz] of cast) view.shadow([x, 0, z], rx, rz, .5)
 for (const s of sides) view.shadow([s * 146, 0, 46], 14, 6, .5)

 for (const s of sides) {
  for (let i = 0; i < 10; i++) put('bamboo_stalk', s * 146, i * tile, 46, i % 2 ? 0 : Math.PI)
  put('flower_lantern', s * 116, 123, 46)
  for (let i = 0; i < 9; i++) put('bamboo_pole', s * 72, i * tile, 76)
  for (let i = 2; i <= 5; i++) put('tea_counter', s * i * tile, 0, 66)
  put('steamer_stack', s * 132, 0, -8)
  put('steamer_stack', s * 144, 0, 16, .3)
  put('steamer_stack', s * 144, 17, 16, .5)
 }
 for (const x of [-48, -32, 80]) put('steamer_stack', x, tile, 66)
 put('steamer_stack', -40, 33, 66, .4)
 for (const x of [52, 66]) put('scallion_pot', x, tile, 62)
 for (let i = -3; i <= 3; i++) put('blossom_banner', i * 18, 121, 76)
 for (const [id, x, y, z, turn, time] of cast) put(id, x, y, z, turn, time)
 put('silk_magpie', -62, 78, 10, -1.05, .05)
 put('lantern_moth', 104, 96, 34, .7, .6)
 put('dumpling_trio', 62, 78, 6, -.1, .3, 'hop')
 put('dawn_rooster', -72, 16, 64, -.3, .4)
 put('kite_swallow', -14, 100, 40, -.4, .5)
 put('kettle_copter', -40, 120, 20, .5, .3)
 put('steamer_drone', -106, 92, 4, -.9, .5)
 put('fan_sampan', 40, 104, 20, .9, .4)
 view.halo(3.6, .45)
 return view.finish()
}
