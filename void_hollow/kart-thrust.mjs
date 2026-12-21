import {makeVoxelThrust} from '../_motion/voxel-thrust.mjs'

// A hot pink-white crystal core cools to violet. Side jets are lighter and cooler.
export const {thrustAlpha,thrustAliases,thrustAssets,previewThrust}=makeVoxelThrust({
 namespace:'void_hollow_kart',palette:{
  boost:[[1,.88,1],[.93,.33,.98],[.43,.13,.66]],
  nitro:[[.89,.94,1],[.57,.36,1],[.33,.21,.84]]
 },profiles:{boost_plume:{size:.135},nitro_plume:{size:.13,speed:5},nitro_embers:{count:1}}
})

export function thrustEvents(clip){
 const lanes=clip==='boost'?[[.24,1.2,'boost',['boost_tail']]]:
  clip==='nitro'?[[.24,1.96,'boost',['boost_tail']],[.88,1.92,'nitro',['nitro_r','nitro_l']]]:[]
 const out={}
 for(const [first,last,style,nozzles] of lanes)for(let i=0;first+.08*i<=last+.001;i++){
  const list=out[(first+.08*i).toFixed(2)]??=[]
  for(const locator of nozzles){
   list.push({effect:style+'_plume',locator})
   if(i%2===0)list.push({effect:style+'_embers',locator})
  }
 }
 return Object.fromEntries(Object.entries(out).sort(([a],[b])=>a-b))
}

export const vanillaAliases={starter_vapor:'minecraft:balloon_gas_particle',tire_dust:'minecraft:falling_dust'}

export function driveEvents(k,clip){
 if(clip==='start'){
  const outlets=k.bike?['starter_outlet_r']:['starter_outlet_r','starter_outlet_l']
  return Object.fromEntries([.31,.91,1.51].map(t=>[t.toFixed(2),outlets.map(locator=>({effect:'starter_vapor',locator}))]))
 }
 if(clip!=='drift_fx')return {}
 const locators=k.bike?['tread_rear']:['tread_r','tread_l']
 const tint='variable.color.r = 0.58; variable.color.g = 0.48; variable.color.b = 0.61;'
 return Object.fromEntries(Array.from({length:9},(_,i)=>[(.1+i*.3).toFixed(2),locators.map(locator=>({effect:'tire_dust',locator,pre_effect_script:tint}))]))
}

export function bindThrustRig(k,bones,elements,groups,uuid){
 const [bx,by,bz]=k.anchor.booster,[nx,ny,nz]=k.anchor.nitro
 const [sx,sy,sz]=k.anchor.puff,[rx,,rz]=k.anchor.rear,halfTire=k.wheels.rear[4]/2
 const treads=k.bike?[['lean','tread_rear',[halfTire+.8,1.4,rz+3]]]:[
  ['root','tread_r',[-rx-halfTire-.8,1.4,rz+3]],['root','tread_l',[rx+halfTire+.8,1.4,rz+3]]
 ]
 const outlets=[['body','starter_outlet_r',[sx,sy+.5,sz+1.2]]]
 if(!k.bike)outlets.push(['body','starter_outlet_l',[-sx,sy+.5,sz+1.2]])
 for(const [part,name,point] of [
  ['booster','boost_tail',[bx,by,bz+.58]],
  ['nitro_tip_r','nitro_r',[-nx,ny,nz+3.58]],
  ['nitro_tip_l','nitro_l',[nx,ny,nz+3.58]],
  ...outlets,...treads
 ]){
  const bone=bones.find(b=>b.name===part),[x,y,z]=point,uid=uuid(k.id+':'+name)
  bone.locators={...bone.locators,[name]:point}
  elements.push({type:'locator',name,position:[-x||0,y,z],uuid:uid})
  groups[part].children.push(uid)
 }
}
