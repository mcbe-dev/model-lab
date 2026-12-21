import {makeVoxelThrust} from '../_motion/voxel-thrust.mjs'
import {transforms} from './rig.mjs'

const thrust = makeVoxelThrust({namespace: 'cinder_foundry', palette: {"boost":[[1,0.96,0.76],[1,0.56,0.19],[0.91,0.28,0.16]],"nitro":[[1,1,0.86],[1,0.74,0.26],[1,0.35,0.13]]}})
export const {thrustAssets, thrustAliases, thrustAlpha} = thrust

function events(key) {
 const lanes = key === 'boost' ? [[.33, 1.09, 'boost', ['boost_tail']]]
  : key === 'nitro' ? [[.33, .49, 'boost', ['boost_tail']], [.69, 2.37, 'nitro', ['nitro_tail']]] : []
 const out = {}
 for (const [from, to, action, locators] of lanes) for (let i = 0; from + i * .08 <= to + .001; i++) {
  const at = (from + i * .08).toFixed(2), effects = out[at] ??= []
  for (const locator of locators) {
   effects.push({effect: action + '_plume', locator})
   if (i % 2 === 0) effects.push({effect: action + '_embers', locator})
  }
 }
 return out
}

// The existing physical nozzle owns the locator. Remove old solid effect
// geometry after baking UVs so the texels on every physical part stay unchanged.
export function rigThrust(p) {
 const {bones} = p
 const add = (bone, locator, offset) => {
  const part = bones.find(b => b.name === bone)
  ;(part.locators ??= {})[locator] = part.pivot.map((n, i) => n + offset[i])
 }
 add('booster', 'boost_tail', [0, 0, 2.65])
 add('booster_ext', 'nitro_tail', [0, 0, 1.15])
 for (let i = bones.length - 1; i >= 0; i--) if (/^ember_flame_\d+$/.test(bones[i].name)) bones.splice(i, 1)
}
export function packThrust(id, clips, files) {
 for (const key of ['boost', 'nitro']) clips['animation.modelling.' + id + '.' + key].particle_effects = events(key)
 files['RP/entity/' + id + '.entity.json']['minecraft:client_entity'].description.particle_effects = thrustAliases
 Object.assign(files, thrustAssets())
}
export function editorEffects(name, clip, uuid) {
 if (!clip.particle_effects) return {}
 const keyframes = Object.entries(clip.particle_effects).flatMap(([time, items]) => items.map(({effect, locator}, i) => ({
  channel: 'particle', time: +time, uuid: uuid(name + time + ':' + i), interpolation: 'linear',
  data_points: [{effect, locator, file: '', script: ''}]
 })))
 return {effects: {name: 'Effects', type: 'effect', keyframes}}
}
export function exhaustSprites(bones, clip, time, sample) {
 if (!clip?.particle_effects) return []
 const locators = new Map(bones.flatMap(b => Object.entries(b.locators ?? {}).map(([name, point]) => [name, [b.name, point]])))
 const frames = new Map()
 return thrust.previewThrust(clip.particle_effects, time, (name, birth) => {
  const [bone, point] = locators.get(name)
  if (!frames.has(birth)) frames.set(birth, transforms(bones, sample(birth)))
  const at = frames.get(birth)[bone]
  return [at(point), at([0, 0, 1], true), at([1, 0, 0], true), at([0, 1, 0], true)]
 })
}
