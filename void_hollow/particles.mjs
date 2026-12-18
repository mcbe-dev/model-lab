import fs from 'node:fs'
import {PNG} from 'pngjs'
const glow=['140528','380d50','69207b','ac5abb','ffcaff']
export const tint='variable.color.r = 0.72; variable.color.g = 0.14; variable.color.b = 1.0;'
const orb=fs.readFileSync(new URL('./orb.png',import.meta.url))
const disk=new PNG({width:16,height:16})
for(let y=0;y<16;y++)for(let x=0;x<16;x++){
 const r=Math.hypot(x-7.5,y-7.5)
 if(r>7.8)continue
 const tone=r<2.8?4:r<4?3:r<5?2:r<6.8?1:0
 disk.data.writeUInt32BE(parseInt(glow[tone]+'ff',16),4*(y*16+x))
}
const beam=PNG.sync.write(disk)
function sample(track,t){
 const keys=Object.entries(track)
 let [time,value]=keys[0]
 for(const [key,next] of keys.slice(1)){
  if(+key>=t)return value.map((v,i)=>v+(next[i]-v)*(t-time)/(key-time))
  time=key;value=next
 }
 return value
}
export function installParticles({id,bones,elements,groups,clips,animations,uuid,save,aliases={}}){
 const watch=id==='void_watcher',young=['rift_wyrmling','eclipse_seed'].includes(id)
 const scale=young?1/3:1
 const root=bones.find(b=>b.name==='body'||b.name==='head')??bones[0]
 aliases.purple_dust='minecraft:falling_dust'
 function locator(b,name,point){
  b.locators??={}
  if(b.locators[name])return
  b.locators[name]=point
  const key=uuid(id+'_'+name)
  elements.push({type:'locator',name,position:[-point[0],point[1],point[2]],uuid:key})
  groups.find(g=>g.name===b.name).children.push(key)
 }
 for(const clip of clips){
  const key=clip.name.split('.').at(-1),anim=animations[clip.name],end=clip.length
  const events=anim.particle_effects??={}
  const keys=(clip.animators.effects??={name:'Effects',type:'effect',keyframes:[]}).keyframes
  function add(time,effect,locator,script=''){
   const t=time.toFixed(2),event={effect,locator,...(script?{pre_effect_script:script}:{})}
   events[t]=events[t]?[].concat(events[t],event):event
   keys.push({channel:'particle',time:+t,uuid:uuid(id+clip.name+t+effect+locator),interpolation:'linear',data_points:[{effect,locator,file:'',script}]})
  }
  if(!watch){
   const portal=key==='summon'||key==='death'
   const radius=Math.max(6,Math.min(54,root.pivot[1]*.8))
   for(let i=0;i<8;i++){
    const angle=i*Math.PI/4
    locator(root,'aura_'+i,[root.pivot[0]+Math.round(radius*Math.cos(angle)),root.pivot[1]+Math.round(radius*Math.sin(angle)),root.pivot[2]-radius*.55])
   }
   const step=key==='idle'?4:3
   for(let tick=1;tick<Math.round(end*20);tick+=step){
    const t=tick/20
    if(portal){
     const r=sample(anim.bones.portal.scale,t)[0]
     if(r>.15){
      const i=tick%8,a=i*Math.PI/4
      const b=bones.find(b=>b.name==='portal')
      locator(b,'rim_'+i,[10*Math.cos(a),1.6,10*Math.sin(a)])
      add(t,'purple_dust','rim_'+i,tint)
     }
    }else add(t,'purple_dust','aura_'+((3*Math.floor(tick/step))%8),tint)
   }
  }
  if(!['attack','ranged'].includes(key))continue
  const definitions=new Map()
  for(const b of bones.filter(b=>/^bolt(?:$|_\d+$|_ray$|_fire_\d+$)/.test(b.name))){
   const track=anim.bones[b.name]
   if(!track?.position||!track.scale)continue
   const ray=b.name==='bolt_ray',fire=b.name.startsWith('bolt_fire_')
   const kind=ray?'ray':fire?'breath':'orb'
   const sizes=Array.from({length:Math.round(end*20)+1},(_,tick)=>sample(track.scale,tick/20)[0])
   const first=sizes.findIndex(v=>v>.001),last=sizes.findLastIndex(v=>v>.001)
   if(first<0)continue
   const start=Math.max(0,first-1),stop=Math.min(last+1,sizes.length-1)
   const nodes=sizes.slice(start,stop+1).map(v=>+(v*scale*(ray?2.5:fire?3.3:4.8)/16).toFixed(5))
   const signature=kind+JSON.stringify(nodes)
   if(!definitions.has(signature)){
    const alias=key+'_'+kind+'_'+definitions.size
    const name=id+'_'+alias,identifier='modelling:'+name
    definitions.set(signature,alias)
    aliases[alias]=identifier
    const texture='textures/particle/void_hollow_'+(ray?'ray':'orb')
    const duration=(stop-start)/20
    const uv=ray?{texture_width:16,texture_height:16,uv:[0,0],uv_size:[16,16]}:
     {texture_width:384,texture_height:32,flipbook:{base_UV:[0,0],size_UV:[32,32],step_UV:[32,0],frames_per_second:12,max_frame:12,loop:true}}
    const effect={format_version:'1.10.0',particle_effect:{
     description:{identifier,basic_render_parameters:{material:ray?'particles_add':'particles_alpha',texture}},
     curves:{'variable.radius':{type:'linear',input:'variable.particle_age',horizontal_range:duration,nodes}},
     components:{
      'minecraft:emitter_local_space':{position:true,rotation:true},
      'minecraft:emitter_rate_instant':{num_particles:1},
      'minecraft:emitter_lifetime_once':{active_time:duration},
      'minecraft:emitter_shape_point':{},
      'minecraft:particle_lifetime_expression':{max_lifetime:duration},
      'minecraft:particle_initial_speed':0,
      'minecraft:particle_appearance_billboard':{size:['variable.radius','variable.radius'],facing_camera_mode:'lookat_xyz',uv}
     }
    }}
    save('RP/particles/'+name+'.particle.json',Buffer.from(JSON.stringify(effect,null,2)+'\n'))
    save('RP/'+texture+'.png',ray?beam:orb)
   }
   const effect=definitions.get(signature)
   for(let j=0;j<(ray?33:1);j++){
    const name='cast_'+b.name+'_'+j
    locator(b,name,[b.pivot[0],b.pivot[1],b.pivot[2]-j])
    add(start/20,effect,name)
   }
   if(!ray&&!fire){
    const release=watch?1.95:end===4?2:1.4
    for(let tick=Math.round(release*20);tick<stop;tick+=3)add(tick/20,'purple_dust','cast_'+b.name+'_0',tint)
   }
  }
 }
 return aliases
}
