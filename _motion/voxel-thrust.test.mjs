import assert from 'node:assert/strict'
import {makeVoxelThrust} from './voxel-thrust.mjs'
import * as brinebound from '../brinebound/kart-thrust.mjs'

const stock=makeVoxelThrust({namespace:'brinebound'})
assert.deepEqual(stock.thrustAssets(),brinebound.thrustAssets())
const origin=()=>[[12,3,8],[0,0,1],[1,0,0],[0,1,0]]
for(const clip of ['boost','nitro']){
 const events=brinebound.thrustEvents(clip)
 for(let i=0;i<120;i++)assert.deepEqual(stock.previewThrust(events,i/50,origin),brinebound.previewThrust(events,i/50,origin))
}

const custom=makeVoxelThrust({
 namespace:'test_ring',palette:{boost:[[1,0,0],[.7,0,0],[.4,0,0]]},
 profiles:{boost_plume:{count:1}}
})
const assets=custom.thrustAssets()
const path='RP/particles/test_ring_boost_plume.particle.json'
const {description,components}=assets[path].particle_effect
assert.equal(custom.thrustAliases.boost_plume,'modelling:test_ring_boost_plume')
assert.equal(description.identifier,custom.thrustAliases.boost_plume)
assert(assets['RP/'+description.basic_render_parameters.texture+'.png'])
assert.equal(components['minecraft:emitter_rate_instant'].num_particles,1)
const sample=time=>custom.previewThrust({0:[{effect:'boost_plume',locator:'nozzle'}]},time,origin)[0]
assert.deepEqual(sample(0).xyz,[12,3,8])
assert.deepEqual(sample(0).rgb,[255,0,0])
assert.equal(sample(.12).alpha,1)
assert(sample(.19).alpha>0&&sample(.19).alpha<1)
assert.equal(sample(.27),undefined)
assert.throws(()=>makeVoxelThrust({namespace:'Bad Value'}))
console.log('PASS voxel thrust namespace, palettes, late fade and Brinebound output parity')
