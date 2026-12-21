import {makeVoxelThrust} from '../_motion/voxel-thrust.mjs'
import {transforms} from './rig.mjs'

const thrust = makeVoxelThrust({namespace: 'aurora_caravan', palette: {"boost":[[0.95,1,0.92],[0.38,0.9,0.83],[0.24,0.58,0.74]],"nitro":[[0.99,0.96,1],[0.62,0.75,1],[0.57,0.35,0.89]]}})
export const {thrustAssets, thrustAliases, thrustAlpha} = thrust

function events(key) {
 const lanes = key === 'boost' ? [[.42, 1.02, 'boost', ['boost_tail']]]
  : key === 'nitro' ? [[.42, .82, 'boost', ['boost_tail']], [.98, 2.16, 'nitro', ['nitro_left', 'nitro_right']]] : []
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
 add('booster', 'boost_tail', [0, 0, 3.12])
 const offset = p.bike ? 2 : 3
 for (const side of [-1, 1]) add('nitro', side < 0 ? 'nitro_left' : 'nitro_right', [side * offset, 0, 2.08])
 for (let i = bones.length - 1; i >= 0; i--) if (/^(flame|blast)_\d+$/.test(bones[i].name)) bones.splice(i, 1)
}
export function packThrust(id, clips, files) {
 for (const key of ['boost', 'nitro']) {
  const clip = clips['animation.modelling.' + id + '.' + key]
  for (const [t,list] of Object.entries(events(key))) (clip.particle_effects ??= {})[t] = [...clip.particle_effects[t] ?? [], ...list]
  clip.particle_effects = Object.fromEntries(Object.entries(clip.particle_effects).sort(([a],[b]) => a-b))
 }
 files['RP/entity/' + id + '.entity.json']['minecraft:client_entity'].description.particle_effects = thrustAliases
 Object.assign(files, thrustAssets())
}
export function editorEffects(name, clip, uuid) {
 if (!clip.particle_effects) return {}
 const keyframes = Object.entries(clip.particle_effects).flatMap(([time, items]) => items.map(({effect, locator, pre_effect_script}, i) => ({
  channel: 'particle', time: +time, uuid: uuid(name + time + ':' + i), interpolation: 'linear',
  data_points: [{effect, locator, file: '', script: pre_effect_script ?? ''}]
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
