import {paint} from './paint.mjs'
import {poseAt} from './rig.mjs'
import {stage} from './stage.mjs'

const tile = 16, wide = 9
const channelRow = -3
function floor() {
 const cubes = []
 for (let i = -wide; i <= wide; i++) for (let j = -4; j <= 4; j++) {
  if (j === channelRow && Math.abs(i) < wide || Math.abs(i) === wide - 1 && j > channelRow && j < 1) continue
  cubes.push({paint: 'tile', inflate: 0, origin: [(i - .5) * tile, -6, (j - .5) * tile], size: [tile, 6, tile]})
 }
 return {bones: [{name: 'floor', pivot: [0, 0, 0], cubes}]}
}
function sparks(view) {
 const {W, H} = view, u = W / 480
 for (let i = 0; i < 70; i++) {
  const x = (i * 197.3 % 479) * u, y = (12 + i * 83.7 % 190) * u, size = (i % 4 ? 1 : 1.8) * u
  view.pixel(x, y, size, i % 3 ? [238, 102, 12] : [253, 182, 38], .8)
 }
}

export function renderScene(models) {
 const view = stage(1440, 960, {yaw: 0, pitch: .34, span: 310, center: [0, 49]}, {quality: 2})
 sparks(view)
 const ground = floor()
 ground.texture = paint(ground)
 view.place(ground, undefined, {shade: .92})
 const put = (id, x, y, z, turn = 0, time = 0, clip = 'idle') => {
  const model = models[id]
  view.place(model, model.mob ? poseAt(model.bones, model.clips[clip], time) : undefined, {at: [x, y, z], turn, lit: !model.mob})
 }
 const cast = [
  ['furnace_titan', 4, 0, 30, .22, .6, 52, 18], ['rivet_boar', -84, 0, -6, -.72, .5, 34, 11],
  ['tongs_smith', 98, 0, -8, -.5, 1, 16, 7], ['ingot_armadillo', -40, 0, -64, .9, .4, 22, 8],
  ['coal_chick', 14, 0, -64, .25, 0, 12, 5], ['slag_snail', 74, 0, -66, .8, .8, 22, 8],
  ['crucible_crab', 36, 0, -22, -.3, .3, 22, 9], ['hammer_heron', 124, 0, -50, .7, .4, 12, 6],
  ['kiln_bear', -62, 0, 50, .5, .4, 22, 14], ['flywheel_tortoise', 80, 0, 46, -.6, .5, 16, 12],
  ['cinder_hound', -22, 0, -30, .35, .3, 14, 9], ['spark_pup', -54, 0, -36, .7, .2, 9, 6],
  ['ladle_pelican', -128, 0, -34, .9, .5, 10, 8], ['bolt_beetle', -76, 0, -68, .6, .3, 14, 9],
  ['tipper_cart', 132, 0, 34, -.9, .4, 12, 12], ['sprue_salamander', -126, 0, 6, .2, .5, 8, 20],
  ['mold_toad', -12, 0, -66, .2, .3, 10, 8],
  ['hoist_giraffe', -100, 0, 22, .55, .5, 12, 12], ['billet_rhino', 40, 0, 62, -.4, .3, 18, 16],
  ['bellows_bulldog', 100, 0, -34, -.6, .4, 12, 10], ['clinker_dachshund', -100, 0, -62, .8, .2, 8, 14],
  ['coke_ram', 104, 0, 66, -.7, .6, 14, 12], ['rivet_squirrel', 52, 0, -46, -.2, .5, 6, 6],
  ['spanner_crow', 6, 0, -40, .3, .3, 6, 6], ['gauge_owl', 140, 0, 6, -.9, .4, 8, 8],
  ['smelter_mole', -40, 0, -6, .4, .3, 10, 10], ['pipe_serpent', 100, 0, -70, -.9, .3, 8, 16],
  ['piston_hopper', -84, 0, -40, .5, .6, 8, 8], ['auger_buggy', 70, 0, -82, -.5, .4, 12, 14],
  ['fan_skiff', -140, 0, -76, .7, .5, 12, 14], ['stilt_boiler', 132, 0, -20, -.8, .5, 8, 8],
  ['ingot_kart', -30, 0, -96, .55, .2, 14, 18], ['crucible_coupe', 20, 0, -100, -.4, .6, 15, 18],
  ['anvil_dragster', 150, 0, -60, -1.1, .4, 15, 22], ['piston_cycle', -150, 0, -30, 1.0, .3, 6, 14]
 ]
 for (const [, x, , z, , , rx, rz] of cast) view.shadow([x, 0, z], rx, rz, .55)
 for (let i = -wide + 1; i < wide; i++) put('slag_channel', i * tile, -7, channelRow * tile, Math.PI / 2)
 for (const s of [-1, 1]) for (let j = channelRow + 1; j < 1; j++) put('slag_channel', s * (wide - 1) * tile, -7, j * tile)
 for (let i = -wide; i <= wide; i++) {
  const kind = ['hazard_plate', 'grate_plate', 'grate_plate'][(Math.abs(i) + 2) % 3]
  put(kind, i * tile, -tile - 6, -4 * tile)
 }
 for (let i = 0; i < 3; i++) for (let j = 0; j <= 3 - i; j++) put('forge_brick', -143 + j * tile, i * tile, 62)
 for (let i = 0; i < 6; i++) put('furnace_stack', -132, i * tile, 46)
 put('pouring_furnace', -112, 0, 40, .1)
 put('ingot_crate', -104, 0, -66, .12)
 put('foundry_anvil', 64, 0, 2, -.35)
 put('quench_barrel', 128, 0, -4)
 for (const [id, x, y, z, turn, time] of cast) put(id, x, y, z, turn, time)
 put('bellows_bat', -84, 74, 10, -.35, .25)
 put('ember_rotor', 92, 78, 10, .45, .3)
 put('ember_moth', -26, 84, 4, .3, .4)
 put('tandem_hauler', -36, 94, 44, 1.1, .5)
 put('gyro_lantern', 44, 96, 8, -.2, .2)
 view.halo(4, .45)
 return view.finish()
}
