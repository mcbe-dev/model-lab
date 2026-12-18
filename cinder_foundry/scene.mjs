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
  ['crucible_crab', 36, 0, -22, -.3, .3, 22, 9], ['hammer_heron', 124, 0, -50, .7, .4, 12, 6]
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
 view.halo(4, .45)
 return view.finish()
}
