// Native portal color and lifetime. Randomize the initial displacement of
// each emission independently, including when a locator repeats.
const script='variable.direction.x = math.random(-0.46, 0.46); variable.direction.y = math.random(-0.25, 0.55); variable.direction.z = math.random(-0.45, 0.45);'
const ring=Array.from({length:12},(_,i)=>{
 const a=i*Math.PI/6
 return [Math.round(Math.cos(a)*16),Math.round(Math.sin(a)*12)+8,(i%3-1)*6]
})
const order=[2,6,11,4,8,1,5,10,3,7,0,9,4,0,7,2,10,6,1,8,3,11,5,9,0,3,10,6,2,9,4,11]
const timeline={
 idle:Array.from({length:32},(_,i)=>[Math.floor(i*2.5),order[i]]),
 attack:[[0,4],[3,0],[6,1],[9,12],[11,7],[13,13],[16,2],[17,14],[19,6],[21,15],[23,0],[25,12],[27,5],[29,13],[31,3],[33,14],[35,11],[37,15],[39,12],[40,14],[41,13],[42,15],[44,2],[46,3],[49,0],[51,6],[54,4]],
 hit:[[1,5],[2,1],[3,11],[4,7]],
 death:[[3,4],[5,1],[8,6],[9,0],[10,5],[11,11],[12,2],[13,8],[14,4],[15,10]]
}
export function installPortal({bones,elements,groups,clips,animations,uuid}){
 // Bedrock locators are in model space. Blockbench stores the opposite X.
 const muzzle=[[-5,5,-17],[5,5,-17],[5,-5,-17],[-5,-5,-17]]
 const locators={}
 for(const [i,[x,y,z]] of [...ring,...muzzle].entries()){
  const name='aura_'+i
  locators[name]=[x,18+y,z]
  elements.push({type:'locator',name,position:[-x,18+y,z],uuid:uuid(name)})
  groups[0].children.push(uuid(name))
 }
 bones[0].locators=locators
 for(const clip of clips){
  const effects=animations[clip.name].particle_effects={}
  const animator=clip.animators.effects={name:'Effects',type:'effect',keyframes:[]}
  for(const [tick,index] of timeline[clip.name.split('.').at(-1)]){
   const time=tick/20,locator='aura_'+index,effect='portal'
   effects[time.toFixed(2)]={effect,locator,pre_effect_script:script}
   animator.keyframes.push({channel:'particle',time,uuid:uuid(clip.name+'portal'+time),interpolation:'linear',
    data_points:[{effect,locator,script}]})
  }
 }
 return {portal:'minecraft:portal_directional'}
}
