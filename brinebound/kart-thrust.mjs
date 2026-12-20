// Short-lived locator bursts create a feathered exhaust instead of opaque geometry.
import {PNG} from 'pngjs'

const textures={plume:'textures/particle/brinebound_thrust',ember:'textures/particle/brinebound_thrust_ember'}
// Hand-stepped, nearest-neighbor masks: clear pixel edges with actual partial alpha.
const masks={"plume":["0000000000000000","0000000000000000","0000001122000000","0000001122000000","0011223344331100","0011223344331100","1122335566772211","1122335566772211","1122446677883311","1122446677883311","0011224466662200","0011224466662200","0000112233441100","0000112233441100","0000001100000000","0000001100000000"],"ember":["00000000","00012000","00145300","01487620","02578620","00154300","00021000","00000000"]}
const alphaSteps=[0,.11,.20,.31,.43,.55,.68,.82,.96]
const profiles={
 boost_plume:{count:2,life:.23,speed:4.8,spread:.11,size:.11,alpha:.75,near:.11,colors:[[1,.90,.60],[1,.44,.15],[.8,.22,.16]]},
 nitro_plume:{count:2,life:.25,speed:5.4,spread:.12,size:.15,alpha:.76,near:.11,colors:[[.89,.94,1],[.35,.59,1],[.47,.29,.94]]},
 boost_embers:{count:2,life:.27,speed:4.4,spread:.27,size:.062,alpha:.90,colors:[[1,.88,.52],[1,.54,.20],[.9,.27,.14]]},
 nitro_embers:{count:2,life:.30,speed:4.9,spread:.30,size:.063,alpha:.91,colors:[[.82,.95,1],[.54,.67,1],[.67,.39,1]]}
}
const clamp=x=>Math.min(1,Math.max(0,x))
// Keep a short opaque core at the nozzle, then merge into the original translucent trail.
const coreHold=.08,coreEnd=.13
const coreBlend=seconds=>clamp((seconds-coreHold)/(coreEnd-coreHold))
const plumeFade=(alpha,seconds)=>1+coreBlend(seconds)*(alpha-1)
const fade=(age,alpha,near=0)=>{const r=1-clamp(age);return (alpha+near*r**3)*r**1.65}
export const thrustAlpha=(u,v,spark=false)=>{
 const mask=masks[spark?'ember':'plume']
 if(u<0||u>=1||v<0||v>=1)return 0
 const step=Number(mask[Math.floor(v*mask.length)][Math.floor(u*mask[0].length)])
 return !spark&&step===8?1:alphaSteps[step]
}
export const thrustAliases=Object.fromEntries(Object.keys(profiles).map(p=>[p,'modelling:brinebound_'+p]))
export function thrustLocators({x,y,z,nozzle,core=2.6}){
 return {booster:{boost_l:[x-1.5,y,z+nozzle[2]+.11],boost_r:[x+1.5,y,z+nozzle[2]+.11]},nitro:{nitro_tail:[x,y,z+core+.62]}}
}
export function thrustEvents(clip){
 const lanes=clip==='boost'?[[.45,1.05,'boost',['boost_l','boost_r']]]:
  clip==='nitro'?[[.45,.94,'boost',['boost_l','boost_r']],[.95,2.05,'nitro',['nitro_tail']]]:[]
 const out={}
 for(const [start,end,name,locators] of lanes)for(let i=0;start+i*.08<=end+.001;i++){
  const tick=(start+i*.08).toFixed(2),commands=out[tick]??=[]
  for(const locator of locators){
   commands.push({effect:name+'_plume',locator})
   if(i%2===0)commands.push({effect:name+'_embers',locator})
  }
 }
 return Object.fromEntries(Object.entries(out).sort(([a],[b])=>a-b))
}
export function thrustAssets(){
 const assets={}
 for(const [kind,mask] of Object.entries(masks)){
  const n=mask.length,spark=kind==='ember',png=new PNG({width:n,height:n})
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const i=4*(y*n+x);png.data.fill(255,i,i+3)
   png.data[i+3]=Math.round(255*thrustAlpha((x+.5)/n,(y+.5)/n,spark))
  }
  assets['RP/'+textures[kind]+'.png']=PNG.sync.write(png)
 }
 for(const [name,p] of Object.entries(profiles)){
  const spark=name.endsWith('_embers'),kind=spark?'ember':'plume',N=masks[kind].length,age='math.clamp(v.particle_age / v.particle_lifetime, 0, 1)'
  const trailOpacity=(p.near?'('+p.alpha+' + '+p.near+' * math.pow(1 - '+age+', 3))':String(p.alpha))+' * math.pow(1 - '+age+', 1.65)'
  const opacity=spark?trailOpacity:'math.lerp(1, '+trailOpacity+', math.clamp((v.particle_age - '+coreHold+') / '+(coreEnd-coreHold).toFixed(2)+', 0, 1))'
  const tint=(i)=>'math.lerp(math.lerp('+p.colors[0][i]+', '+p.colors[1][i]+', math.clamp(2 * '+age+', 0, 1)), '+p.colors[2][i]+', math.clamp(2 * '+age+' - 1, 0, 1))'
  const size=p.size+' * (0.83 + 0.34 * v.particle_random_2) * math.lerp(1, '+(spark?.48:1.72)+', '+age+')'
  assets['RP/particles/brinebound_'+name+'.particle.json']={format_version:'1.10.0',particle_effect:{
   description:{identifier:thrustAliases[name],basic_render_parameters:{material:'particles_blend',texture:textures[kind]}},
   components:{
    'minecraft:emitter_local_space':{position:false,rotation:false,velocity:false},
    'minecraft:emitter_rate_instant':{num_particles:p.count},
    'minecraft:emitter_lifetime_once':{active_time:.02},
    'minecraft:emitter_shape_point':{direction:[p.spread+' * (2 * v.particle_random_1 - 1)',p.spread+' * (2 * v.particle_random_2 - 1)',1]},
    'minecraft:particle_lifetime_expression':{max_lifetime:p.life+' * (0.84 + 0.22 * v.particle_random_3)'},
    'minecraft:particle_initial_speed':p.speed+' * (0.88 + 0.24 * v.particle_random_4)',
    'minecraft:particle_motion_dynamic':{linear_acceleration:[0,.25,0],linear_drag_coefficient:.8},
    'minecraft:particle_appearance_billboard':{size:[size,spark?size:'('+size+') * 1.65'],facing_camera_mode:spark?'lookat_xyz':'lookat_direction',...spark?{}:{direction:{mode:'derive_from_velocity',min_speed_threshold:.02}},uv:{texture_width:N,texture_height:N,uv:[0,0],uv_size:[N,N]}},
    'minecraft:particle_appearance_tinting':{color:[tint(0),tint(1),tint(2),opacity]}
   }
  }}
 }
 return assets
}
// Offline approximation uses the same emission keys, nozzle transforms, palette, size and lifetime curve.
// A deterministic seed keeps the short previews and continuous reel stable between builds.
export function previewThrust(events,time,origin){
 const out=[]
 const rnd=(seed,salt)=>{const x=Math.sin(seed*113.3+salt*47.7)*43758.5453;return x-Math.floor(x)}
 for(const [key,list] of Object.entries(events??{})){
  const age=time-Number(key)
  if(age<-.0001||age>.32)continue
  for(const [index,event] of list.entries()){
   const p=profiles[event.effect],ray=origin(event.locator,Math.max(0,+key))
   if(!p||!ray)continue
   const spark=event.effect.endsWith('_embers')
   for(let i=0;i<p.count;i++){
    const seed=+key*100+index*19+i*4.7
    const life=p.life*(.84+.22*rnd(seed,3)),u=Math.max(0,age)/life
    if(u>=1)continue
    const speed=p.speed*(.88+.24*rnd(seed,4))*16,distance=speed*(1-Math.exp(-.8*Math.max(0,age)))/.8
    const v=clamp(2*u),w=clamp(2*u-1)
    const rgb=p.colors[0].map((a,j)=>Math.round(255*((a*(1-v)+p.colors[1][j]*v)*(1-w)+p.colors[2][j]*w)))
    const dx=p.spread*(2*rnd(seed,1)-1),dy=p.spread*(2*rnd(seed,2)-1)
    const xyz=ray[0].map((coord,j)=>coord+distance*(ray[1][j]+dx*ray[2][j]+dy*ray[3][j])+(j===1?2*age*age:0))
    out.push({xyz,forward:ray[1],stretch:spark?1:1.65,spark,radius:p.size*16*(.83+.34*rnd(seed,2))*(1+((spark?.48:1.72)-1)*u),rgb,alpha:spark?fade(u,p.alpha,p.near):plumeFade(fade(u,p.alpha,p.near),Math.max(0,age))})
   }
  }
 }
 return out
}


export function bindThrustRig(p,bones,editor,uid){
 for(const [name,points] of Object.entries(thrustLocators(p.kart.booster))){
  const bone=bones.find(b=>b.name===name),group=findGroup(editor.outliner,name)
  bone.locators={...bone.locators,...points}
  for(const [locator,[x,y,z]] of Object.entries(points)){
   const uuid=uid(p.id+locator)
   if(!editor.elements.some(e=>e.uuid===uuid)){
    editor.elements.push({name:locator,uuid,type:'locator',position:[-x,y,z]})
    group.children.push(uuid)
   }
  }
 }
 for(const anim of editor.animations){
  const events=thrustEvents(anim.name.split('.').at(-1))
  if(!Object.keys(events).length)continue
  anim.animators.effects={name:'Effects',type:'effect',keyframes:Object.entries(events).flatMap(([time,items])=>items.map(({effect,locator},i)=>({
   channel:'particle',time:+time,uuid:uid(anim.name+':particle:'+time+':'+i),interpolation:'linear',data_points:[{effect,locator,file:'',script:''}]
  })))}
 }
}
function findGroup(groups,name){
 for(const group of groups.filter(x=>typeof x==='object')){
  if(group.name===name)return group
  const found=findGroup(group.children??[],name)
  if(found)return found
 }
}
