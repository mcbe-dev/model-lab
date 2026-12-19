import assert from 'node:assert/strict'
// Fatal damage must start the scripted death, and nothing may hurt, attack or cast while dying.
export function dyingSafe(bp,guarded){
 const [fatal,dying]=bp.components['minecraft:damage_sensor'].triggers
 assert.equal(fatal.on_damage.event,'modelling:death')
 assert.equal(fatal.deals_damage,'no')
 assert(fatal.on_damage.filters.all_of.some(f=>f.test==='has_damage'&&f.value==='fatal'))
 assert(fatal.on_damage.filters.all_of.some(f=>f.domain==='modelling:dying'&&f.operator==='!='&&f.value===true))
 assert.deepEqual(dying,{on_damage:{filters:{test:'bool_property',domain:'modelling:dying',value:true}},deals_damage:'no'})
 assert.equal(bp.component_groups['modelling:fade']['minecraft:physics'].has_gravity,true)
 assert(!Object.keys(bp.components).some(k=>/movement|navigation|behavior|attack|shooter/.test(k)))
 for(const name of guarded){
  const [step,...rest]=bp.events[name].sequence
  assert.equal(rest.length,0)
  assert.deepEqual(step.filters,{test:'bool_property',domain:'modelling:dying',operator:'!=',value:true})
 }
 assert.equal(bp.events['modelling:death'].sequence[0].set_property['modelling:dying'],true)
}
