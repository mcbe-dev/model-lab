import {makeVoxelThrust} from '../_motion/voxel-thrust.mjs'
import {transforms} from './rig.mjs'

const thrust = makeVoxelThrust({namespace: 'cinder_foundry', palette: {"boost":[[1,0.96,0.76],[1,0.56,0.19],[0.91,0.28,0.16]],"nitro":[[1,1,0.86],[1,0.74,0.26],[1,0.35,0.13]]}})
export const {thrustAssets, thrustAliases, thrustAlpha} = thrust
const anvil = makeVoxelThrust({namespace: 'cinder_foundry_anvil',
 palette: {nitro: [[.98, 1, .96], [.37, .86, 1], [.22, .28, .95]]},
 profiles: {
  nitro_plume: {life: .26, speed: 6.15, spread: .072, size: .103},
  nitro_embers: {speed: 5.5, spread: .24}
 }
})
const isNitro = alias => alias.startsWith('nitro_')

function events(key, id) {
 const lanes = key === 'boost' ? [[.33, 1.09, 'boost', ['boost_tail']]]
  : key === 'nitro' ? [[.33, .49, 'boost', ['boost_tail']], [.69, 2.37, 'nitro', id === 'anvil_dragster' ? ['nitro_left', 'nitro_right'] : ['nitro_tail']]] : []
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
 if (p.id === 'anvil_dragster') {
  add('booster_ext', 'nitro_left', [1.23, 0, 1.15])
  add('booster_ext', 'nitro_right', [-1.23, 0, 1.15])
 } else add('booster_ext', 'nitro_tail', [0, 0, 1.15])
 for (let i = bones.length - 1; i >= 0; i--) if (/^ember_flame_\d+$/.test(bones[i].name)) bones.splice(i, 1)
}
export function packThrust(id, clips, files) {
 for (const key of ['boost', 'nitro']) {
  const clip = clips['animation.modelling.' + id + '.' + key]
  for (const [t,list] of Object.entries(events(key, id))) (clip.particle_effects ??= {})[t] = [...clip.particle_effects[t] ?? [], ...list]
  clip.particle_effects = Object.fromEntries(Object.entries(clip.particle_effects).sort(([a],[b]) => a-b))
 }
 const aliases = {...thrustAliases}
 Object.assign(files, thrustAssets())
 if (id === 'anvil_dragster') {
  for (const alias of Object.keys(aliases).filter(isNitro)) aliases[alias] = anvil.thrustAliases[alias]
  Object.assign(files, Object.fromEntries(Object.entries(anvil.thrustAssets()).filter(([file]) => file.includes('_nitro_') || file.endsWith('.png'))))
 }
 files['RP/entity/' + id + '.entity.json']['minecraft:client_entity'].description.particle_effects = aliases
}
export function editorEffects(name, clip, uuid) {
 if (!clip.particle_effects) return {}
 const keyframes = Object.entries(clip.particle_effects).flatMap(([time, items]) => items.map(({effect, locator, pre_effect_script}, i) => ({
  channel: 'particle', time: +time, uuid: uuid(name + time + ':' + i), interpolation: 'linear',
  data_points: [{effect, locator, file: '', script: pre_effect_script ?? ''}]
 })))
 return {effects: {name: 'Effects', type: 'effect', keyframes}}
}
export function exhaustSprites(bones, clip, time, sample, id) {
 if (!clip?.particle_effects) return []
 const locators = new Map(bones.flatMap(b => Object.entries(b.locators ?? {}).map(([name, point]) => [name, [b.name, point]])))
 const frames = new Map()
 const origin = (name, birth) => {
  const [bone, point] = locators.get(name)
  if (!frames.has(birth)) frames.set(birth, transforms(bones, sample(birth)))
  const at = frames.get(birth)[bone]
  return [at(point), at([0, 0, 1], true), at([1, 0, 0], true), at([0, 1, 0], true)]
 }
 const selected = predicate => Object.fromEntries(Object.entries(clip.particle_effects).map(([t, list]) => [t, list.filter(e => predicate(e.effect))]))
 if (id !== 'anvil_dragster') return thrust.previewThrust(clip.particle_effects, time, origin)
 return [
  ...thrust.previewThrust(selected(alias => !isNitro(alias)), time, origin),
  ...anvil.previewThrust(selected(isNitro), time, origin)
 ]
}
