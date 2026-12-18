// Only vanilla Bedrock resources are referenced. The color is set on each
// emitter because variables on the client entity do not propagate to it.
const script='variable.color.r = 0.72; variable.color.g = 0.14; variable.color.b = 1.0;'
const ring=Array.from({length:12},(_,i)=>{
 const a=i*Math.PI/6
 return [Math.round(Math.cos(a)*19),Math.round(Math.sin(a)*14)+3,(i%3-1)*6]
})
const order=[2,6,11,4,8,1,5,10,3,7,0,9]
const timeline={
 summon:[[14,3],[17,1],[19,5],[21,4],[26,12],[28,13],[31,14],[33,15],[36,6],[39,0],[42,7],[45,11]],
 glide:order.map((n,i)=>[Math.floor(i*32/12),n]),
 idle:Array.from({length:24},(_,i)=>[Math.round(i*80/24),order[i%12]]),
 attack:[[0,4],[5,0],[9,12],[13,13],[17,14],[21,15],[25,12],[29,13],[33,14],[37,15],[39,12],[40,14],[41,13],[42,15],[46,3],[51,6]],
 hit:[[1,5],[2,1],[3,11],[4,7]],
 death:[[3,4],[5,1],[8,6],[9,0],[10,5],[11,11],[12,2],[13,8],[14,4],[15,10]]
}
export function installDust({bones,elements,groups,clips,animations,uuid}){
 // Bedrock locators are in model space. Blockbench stores the opposite X.
 const muzzle=[[-5,5,-17],[5,5,-17],[5,-5,-17],[-5,-5,-17]]
 const locators={}
 for(const [i,[x,y,z]] of [...ring,...muzzle].entries()){
  const name='dust_'+i
  locators[name]=[x,18+y,z]
  elements.push({type:'locator',name,position:[-x,18+y,z],uuid:uuid(name)})
  groups[0].children.push(uuid(name))
 }
 bones[0].locators=locators
 for(const clip of clips){
  const effects=animations[clip.name].particle_effects={}
  const animator=clip.animators.effects={name:'Effects',type:'effect',keyframes:[]}
  for(const [tick,index] of timeline[clip.name.split('.').at(-1)]){
   const time=tick/20,locator='dust_'+index,effect='purple_dust'
   effects[time.toFixed(2)]={effect,locator,pre_effect_script:script}
   animator.keyframes.push({channel:'particle',time,uuid:uuid(clip.name+'dust'+time),interpolation:'linear',
    data_points:[{effect,locator,script}]})
  }
 }
 return {purple_dust:'minecraft:falling_dust'}
}
