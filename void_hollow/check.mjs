import {gifTicks} from '../_motion/gif-ticks.mjs'
import {ratio,speed} from './rotor.mjs'
import {editorArt} from './material.mjs'
import {seam} from './eyes.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {unzipSync} from 'fflate'
import {PNG} from 'pngjs'
import {GifReader} from 'omggif'
import {rock,gem,ivory,membrane} from './void_watcher/palette.mjs'
import {products} from './models.mjs'
import {items} from './blocks.mjs'
import {conflicts} from '../_build/depth.mjs'
import {clearance,lift} from './spacing.mjs'
import {dyingSafe} from './sensor-check.mjs'
import {turnAt} from './machines.mjs'
import {machinePanelPalette} from './surface.mjs'
import {groups} from './rig.mjs'
process.chdir(import.meta.dirname)
const zip=f=>unzipSync(fs.readFileSync(f)),json=f=>JSON.parse(fs.readFileSync(f))
const bundle=zip('void_hollow.mcaddon'),ids=new Set()
function pack(a){
 const bp=JSON.parse(Buffer.from(a['BP/manifest.json'])),rp=JSON.parse(Buffer.from(a['RP/manifest.json']))
 assert.deepEqual(bp.dependencies[0],{uuid:rp.header.uuid,version:rp.header.version})
 for(const id of [bp,rp].flatMap(x=>[x.header.uuid,x.modules[0].uuid])){
  assert(!ids.has(id));ids.add(id)
 }
 for(const [k,b] of Object.entries(a))if(k.endsWith('.json'))JSON.parse(Buffer.from(b))
}
pack(bundle)
const materialFile='RP/materials/entity.material'
const combined=JSON.parse(Buffer.from(bundle[materialFile])).materials
assert.equal(Object.keys(combined).length,1+39*2)
function checkEntry(k,b){
 if(k===materialFile){
  for(const [key,value] of Object.entries(JSON.parse(Buffer.from(b)).materials))assert.deepEqual(combined[key],value,key)
 }else assert.deepEqual(bundle[k],b,k)
}
const watcher=zip('void_watcher/void_watcher.mcaddon')
pack(watcher)
for(const [k,b] of Object.entries(watcher)){
 if(k.includes('manifest')||k.includes('texts/'))continue
 checkEntry(k,b)
 assert.deepEqual(fs.readFileSync('void_watcher/'+k),Buffer.from(b))
}
for(const side of ['BP','RP'])assert(Buffer.from(bundle[side+'/texts/en_US.lang']).toString().includes('entity.modelling:void_watcher.name=Void Watcher'))
assert.equal(Object.keys(bundle).filter(k=>k.startsWith('BP/entities/')).length,43)
// Compare every texture stage against the atlas used by the client.
for(const id of ['void_watcher',...products.filter(p=>p.mob).map(p=>p.id)]){
 const root=id+'/RP/',client=json(root+'entity/'+id+'.entity.json')['minecraft:client_entity'].description
 const {bones}=json(root+'models/entity/'+id+'.geo.json')['minecraft:geometry'][0]
 const actions=json(root+'animations/'+id+'.animation.json').animations
 const model=json(id+'/'+id+'.bbmodel')
 const locators=new Set(bones.flatMap(b=>Object.keys(b.locators??{})))
 assert.deepEqual(new Set(model.elements.filter(e=>e.type==='locator').map(e=>e.name)),locators)
 if(id==='eclipse_engine'){
  const horns=model.elements.filter(e=>e.name.startsWith('tusk_'))
  assert.equal(horns.length,10)
  const brow=model.outliner.find(g=>g.name==='body')
  assert(horns.every(e=>brow.children.includes(e.uuid)))
 }
 for(const b of bones.filter(b=>/^(portal|bolt($|_))/.test(b.name)&&!b.name.startsWith('bolt_seal_')))assert.equal(b.cubes.length,0,b.name)
 assert.equal(client.particle_effects.purple_dust,'minecraft:falling_dust')
 const used=new Set()
 for(const {name,animators} of model.animations){
  const events=actions[name].particle_effects??{}
  const keys=animators.effects?.keyframes??[]
  assert.equal(keys.length,Object.values(events).flat().length,name)
  for(const {time,data_points:[{effect,locator,script}]} of keys){
   assert(locators.has(locator)&&client.particle_effects[effect],name)
   assert([].concat(events[time.toFixed(2)]).some(e=>e?.effect===effect&&e.locator===locator&&(e.pre_effect_script??'')===(script??'')),name)
   used.add(effect)
  }
 }
 assert.deepEqual(used,new Set(Object.keys(client.particle_effects)))
 assert(used.size>=2,id)
 for(const alias of used){
  if(alias==='purple_dust')continue
  const key=client.particle_effects[alias]
  const fx=json(root+'particles/'+key.split(':')[1]+'.particle.json').particle_effect
  assert.equal(fx.description.identifier,key)
  assert(fs.existsSync(root+fx.description.basic_render_parameters.texture+'.png'))
  assert.equal(fx.components['minecraft:emitter_rate_instant'].num_particles,1)
  assert.equal(fx.components['minecraft:particle_appearance_billboard'].facing_camera_mode,'lookat_xyz')
  const {nodes,horizontal_range}=fx.curves['variable.radius']
  assert(nodes.every(n=>n>=0)&&Math.max(...nodes)>0)
  assert.equal(nodes.length,Math.round(horizontal_range*20)+1)
 }
 assert(bones.every(b=>/^\w+$/.test(b.name)))
 const eyelids=bones.filter(b=>b.name.startsWith('lid_')).map(b=>b.cubes[0].origin[2])
 assert(eyelids.slice(1).every(z=>z-eyelids[0]>2*lift(id)),id+' eye depth')
 const planes=bones.filter(b=>b.name.startsWith('fx_'))
 for(const key of ['attack','ranged','summon'])if(client.animations[key])assert.equal(actions[client.animations[key]].loop,'hold_on_last_frame')
 assert.equal(planes.length,24)
 for(const [name,clip] of Object.entries(actions)){
  const action=name.split('.').at(-1)
  if(action==='hit')continue
  const expected=['death','summon'].includes(action)?0:action==='ranged'||action==='attack'&&clip.bones.bolt_seal_0?.position||action==='attack'&&id==='void_watcher'?1:-1
  const active=new Set()
  for(const plane of planes){
   const raw=clip.bones[plane.name].scale
   const scale=Array.isArray(raw)?{'0.00':raw}:raw
   assert.deepEqual(Object.values(scale)[0],[0,0,0])
   assert.deepEqual(Object.values(scale).at(-1),[0,0,0])
   for(const [t,[size]] of Object.entries(scale))if(size>0){
    assert.equal(Math.floor(Number(plane.name.slice(3))/12),expected,name)
    assert(!active.has(t),name+' overlapping sprites at '+t)
    active.add(t)
   }
  }
  if(expected>=0)assert(active.size>=10,name+' missing sprite sequence')
 }
 if(id==='eclipse_engine'){
  const vanes=bones.filter(b=>b.parent==='rotor')
  assert.equal(vanes.length,12)
  for(const [i,b] of vanes.entries()){
   const next=vanes[(i+3)%12]
   assert.deepEqual(b.cubes.map(c=>[c.size,c.uv]),next.cubes.map(c=>[c.size,c.uv]))
   for(const [j,c] of b.cubes.entries()){
    const center=c=>c.origin.map((v,k)=>v+c.size[k]/2)
    const [x,y,z]=center(c),target=center(next.cubes[j])
    assert(Math.hypot(y-62-target[0],62-x-target[1],z-target[2])<.003)
   }
  }
 }
 const protectedUV=new Set(),lids=new Set(),effects=new Set()
 assert.deepEqual(client.materials,{default:'entity_emissive_alpha',clip_mask:id+'_clip_mask',clip_body:id+'_clip_body'})
 assert.deepEqual(combined[id+'_clip_mask:entity_dissolve_layer0'],{'+states':['DisableCulling']})
 assert.deepEqual(combined[id+'_clip_body:entity_emissive_alpha'],{depthFunc:'Equal'})
 const [base,mask,body,fx]=client.render_controllers.map(c=>Object.keys(c)[0])
 assert.deepEqual([mask,body,fx],['mask','body','fx'].map(k=>base+'.clip_'+k))
 const controls=json(root+'render_controllers/'+id+'.json').render_controllers
 const controller=controls[base]
 const event=json(root+'models/entity/'+id+'.geo.json')['minecraft:geometry'][1]
 assert.equal(event.description.identifier,client.geometry.clip_event)
 const strip=({uv,mirror,...cube})=>cube
 const solids=bones.filter(b=>!/^(fx_|portal)/.test(b.name))
 assert.equal(event.bones.length,solids.length)
 for(const [i,{cubes=[],...bone}] of event.bones.entries()){
  const {cubes:original=[],...source}=solids[i]
  assert.deepEqual(bone,source)
  assert.deepEqual(cubes.map(strip),original.map(strip))
  for(const cube of cubes)for(const {uv,uv_size} of Object.values(cube.uv)){
   for(const [axis,limit] of [event.description.texture_width,event.description.texture_height].entries())
    for(const p of [uv[axis],uv[axis]+uv_size[axis]])assert(p>=0&&p<=limit)
  }
 }
 for(const [key,clock] of [['death','v.void_fade'],['summon','v.void_wake']]){
  const crossing=actions[client.animations[key]]
  assert.equal(crossing.anim_time_update,clock)
  const planes=Object.entries(crossing.bones).filter(([name,b])=>name.startsWith('fx_')&&b.position)
  assert(planes.length>0)
  for(const [,sheet] of planes){
   const track=sheet.position
   for(const [at,pos] of Object.entries(track)){
    if(+at===0||+at===crossing.animation_length)continue
    assert.deepEqual(pos,[0,.08,0],id+' portal height')
   }
  }
  const image=PNG.sync.read(fs.readFileSync(root+client.textures[key+'_time']+'.png'))
  assert.deepEqual([image.width,image.height],[event.description.texture_width,event.description.texture_height])
  for(let i=3;i<image.data.length;i+=4)assert(!image.data[i]||image.data[i]>=128)
 }
 assert(client.scripts.pre_animation.some(s=>s.startsWith('v.hurt = v.void_wake >= 3.0 && !(')&&s.endsWith('v.hp = q.health;')),id+' crossing hit guard')
 assert(client.scripts.pre_animation.some(s=>s.includes('math.min('+actions[client.animations.death].animation_length+', v.void_fade')))
 assert.deepEqual(controls[mask].overlay_color,controls[mask].is_hurt_color)
 assert.deepEqual(controls[mask].overlay_color,controls[mask].on_fire_color)
 for(const pass of [body,fx])assert.deepEqual(controls[pass].textures,controller.textures)
 const {death_time,summon_time,...art}=client.textures
 assert.deepEqual(controller.materials,[{'*':'Material.default'}])
 assert.deepEqual(controller.arrays.textures['Array.energy'],Object.keys(art).map(k=>'Texture.'+k))
 const exports=Object.values(art).map(path=>PNG.sync.read(fs.readFileSync(root+path+'.png')))
 const images=exports.map(editorArt)
 assert.equal(images.length,13)
 PNG.sync.read(fs.readFileSync(id+'/previews/'+id+'-night.png'))
 const {width,data}=images[0]
 for(const b of bones.filter(b=>/^(lid_|portal|bolt|fx_|fx_)/.test(b.name))){
  for(const {size:[w,h,d],uv:[u,v]} of b.cubes){
   for(let j=0;j<h+d;j++)for(let i=0;i<2*(w+d);i++){
    const k=4*((v+j)*width+u+i)
    protectedUV.add(k)
    if(b.name.startsWith('lid_'))lids.add(k)
    else effects.add(k)
   }
  }
 }
 // Every visible column must share the same opening. The round lens
 // clips the ends of a row, so ignore pixels outside its silhouette.
 const colors=new Set(gem.map(c=>parseInt(c+'ff',16)))
 // Independent audit of all 13 exported alpha channels against the source art.
 const source=PNG.sync.read(Buffer.from(json(id+'/'+id+'.bbmodel').textures[0].source.split(',')[1],'base64'))
 assert.deepEqual(source.data,data)
 // Audit texels the mesh samples, not the edge gutters used for filtering.
 const sampled=new Set()
 for(const b of bones)for(const {size:[w,h,d],uv:[u,v]} of b.cubes??[]){
  for(let j=0;j<h+d;j++)for(let i=0;i<2*(w+d);i++)sampled.add(4*((v+j)*width+u+i))
 }
 let irisPixels=0,accentPixels=0
 for(const k of sampled){
  const painted=colors.has(source.data.readUInt32BE(k))&&!effects.has(k)
  const a=n=>exports[n].data[k+3]
  if(!painted){
   for(const frame of exports)assert.equal(frame.data[k+3],source.data[k+3],id+' stray glow at '+k)
   continue
  }
  assert(a(0)>0&&a(0)<255)
  if(lids.has(k)){
   irisPixels++
   for(let n=1;n<=5;n++)assert.equal(a(n),a(0))
  }else{
   accentPixels++
   for(let n=1;n<=5;n++)assert(a(n)>a(n-1))
   assert.equal(a(5),255)
  }
  if(!lids.has(k)||a(9)!==a(0)){
   const order=[9,8,7,6,0,10,11,12].map(a)
   assert(order.every((v,i)=>v>0&&(!i||v<=order[i-1])))
  }
 }
 assert(irisPixels&&accentPixels)
 if(id==='rift_wyrm'){
  const fabric=new Set(membrane.map(c=>parseInt(c+'ff',16)))
  let area=0
  for(let k=0;k<data.length;k+=4)if(fabric.has(data.readUInt32BE(k))){
   area++
   for(const frame of exports)assert.equal(frame.data.readUInt32BE(k),data.readUInt32BE(k))
  }
  assert(area>0)
 }
 let previous=Infinity
 for(const {name,cubes:[{size:[w,h],uv:[u,v]}]} of bones.filter(b=>/^lid_[1-9]$/.test(b.name))){
  const rows=[]
  for(let y=0;y<h;y++){
   const row=Array.from({length:w},(_,x)=>data.readUInt32BE(4*((v+y)*width+u+x))).filter(Boolean)
   if(row.some(c=>colors.has(c)))rows.push([y,row])
  }
  assert(rows.length>0&&rows.length<=previous,id+' '+name)
  previous=rows.length
  if(name==='lid_9')assert.deepEqual(rows.map(([y])=>y),[Math.floor(h/2)])
  else assert.equal(rows[0][0]+rows.at(-1)[0],h-1,id+' '+name)
  for(const [,row] of [rows[0],rows.at(-1)])
   assert(row.every(c=>colors.has(c)||c===0x080411ff||c===0x090810ff),id+' uneven lid '+name)
 }
 const open=bones.find(b=>b.name==='lid_0').cubes[0]
 const [ox,oy]=open.uv,[ow,oh]=open.size
 let livePixels=0
 for(const k of sampled){
  const x=k/4%width,y=Math.floor(k/4/width)
  const eye=x>=ox&&x<ox+2*ow&&y>=oy&&y<oy+oh
  const active=eye&&colors.has(data.readUInt32BE(k))||images[5].data.readUInt32BE(k)!==data.readUInt32BE(k)
  if(!active){
   for(let i=6;i<13;i++)assert.equal(images[i].data.readUInt32BE(k),data.readUInt32BE(k))
   continue
  }
  if(eye)livePixels++
  const intensity=i=>images[i].data[k]+images[i].data[k+1]+images[i].data[k+2]
  const order=[9,8,7,6,0,10,11,12].map(intensity)
  assert(order.every((v,i)=>!i||order[i-1]<=v),id+' live intensity')
 }
 assert(livePixels>0)
 let changed=0
 for(const k of sampled){
  const color=data.readUInt32BE(k),off=images[5].data.readUInt32BE(k)
  if(color===off)continue
  assert(!protectedUV.has(k),id+' effect or iris at '+k)
  assert(gem.includes(color.toString(16).padStart(8,'0').slice(0,6)))
  assert(rock.includes(off.toString(16).padStart(8,'0').slice(0,6)))
  for(let n=1;n<6;n++)assert(images[n].data[k+2]<images[n-1].data[k+2])
  changed++
 }
 assert(changed>0,id)
}
let frames=0
function validateGif(f,duration){
 const gif=new GifReader(fs.readFileSync(f)),rgba=Buffer.alloc(gif.width*gif.height*4)
 const timeline = gifTicks(gif, Math.round(duration*20))
 for(let i=0;i<timeline.length;i++){
  if (timeline[i] !== timeline[i-1]) gif.decodeAndBlitFrameRGBA(timeline[i],rgba)
  frames++
 }
}
const hollowColors=new Set(['10091b',...seam,...rock,...gem,...ivory,...membrane,'080411','05030b','794079','0a0611'].map(c=>parseInt(c+'ff',16)))
const panelColors=new Set(Object.values(machinePanelPalette).flat().map(c=>parseInt(c+'ff',16)))
const countBody=rig=>rig.bones.reduce((n,b)=>n+b.cubes.length,0)
for(const adult of products.filter(p=>p.adult)){
 const young=products.find(p=>p.family===adult.id)
 assert(young.young&&countBody(adult)>=3*countBody(young))
}
for(const {id,mob,friend,boss,young,adult,machine} of products){
 const r=id+'/',a=zip(r+id+'.mcaddon'),project=json(r+id+'.bbmodel')
 pack(a)
 for(const [k,b] of Object.entries(a)){
  assert.deepEqual(fs.readFileSync(r+k),Buffer.from(b))
  if(!k.includes('manifest')&&!k.includes('texts/')&&!k.includes('terrain_texture'))checkEntry(k,b)
 }
 const kind=mob?'entity':'blocks',g=json(r+'RP/models/'+kind+'/'+id+'.geo.json')['minecraft:geometry'][0]
 const tex=fs.readFileSync(r+'RP/textures/'+kind+'/'+id+'.png'),{width,height}=PNG.sync.read(tex)
 if(friend){
  const {data}=editorArt(PNG.sync.read(tex))
  const panel=!!machine
  let accents=0
  for(let i=0;i<data.length;i+=4)if(data[i+3]){
   const color=data.readUInt32BE(i)
   const local=panel&&panelColors.has(color)&&!hollowColors.has(color)
   assert(hollowColors.has(color)||local,id+' outside its palette')
   if(local)accents++
  }
  if(panel)assert(accents>=24,id+' lacks authored panel accents')
  assert.equal(project.elements.filter(c=>c.name.startsWith('iris_')).length,1)
 }
 assert.deepEqual(editorArt(PNG.sync.read(tex)).data,PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1],'base64')).data)
 assert.deepEqual([width,height],[g.description.texture_width,g.description.texture_height])
 const cubes=g.bones.flatMap(b=>b.cubes)
 assert.equal(cubes.length,project.elements.filter(e=>e.type==='cube').length)
 const solid=g.bones.filter(b=>!/^(portal|bolt|fx_|lid_)/.test(b.name)).flatMap(b=>b.cubes)
 assert.deepEqual(conflicts(solid,clearance(id)-.01),[],id+' overlapping faces')
 const used=new Map()
 for(const [i,c] of cubes.entries()){
  const e=project.elements[i],{origin:[x,y,z],size:[w,h,d],uv:[u,v]}=c
  assert.deepEqual(e.from,[-x-w,y,z]);assert.deepEqual(e.to,[-x||0,y+h,z+d])
  if(c.rotation){
   assert.deepEqual(c.pivot,c.origin.map((v,i)=>+(v+c.size[i]/2).toFixed(3)))
   assert.deepEqual(e.origin,[-c.pivot[0]||0,...c.pivot.slice(1)])
   assert.deepEqual(e.rotation,[-c.rotation[0]||0,-c.rotation[1]||0,c.rotation[2]])
  }
  assert.deepEqual(e.uv_offset,c.uv);assert.equal(e.inflate,c.inflate)
  assert(u>=0&&v>=0&&u+2*(w+d)<=width&&v+h+d<=height)
  const key=[u,v,w,h,d].join(',')
  for(let j=v;j<v+h+d;j++)for(let k=u;k<u+2*(w+d);k++){
   const addr=j*width+k
   if(used.has(addr))assert.equal(used.get(addr),key)
   used.set(addr,key)
  }
  if(!mob)for(let axis=0;axis<3;axis++){
   const lower=axis===1?0:-8
   assert(c.origin[axis]-(c.inflate||0)>=lower&&c.origin[axis]+c.size[axis]+(c.inflate||0)<=lower+16)
  }
 }
 for(const label of ['3d','front','back','left','right','top','bottom','texture','icon'])PNG.sync.read(fs.readFileSync(r+'previews/'+id+'-'+label+'.png'))
 if(mob){
  const client=json(r+'RP/entity/'+id+'.entity.json')['minecraft:client_entity'].description
  const bp=json(r+'BP/entities/'+id+'.json')['minecraft:entity']
  dyingSafe(bp,['modelling:attack','modelling:ranged','modelling:death'])
  if(young)assert.equal(bp.components['minecraft:scale'].value,1/3)
  if(adult)assert(!bp.components['minecraft:scale'])
  assert.equal(client.identifier,bp.description.identifier)
  assert.equal(client.geometry.default,g.description.identifier)
  const clips=json(r+'RP/animations/'+id+'.animation.json').animations
  const controllers=json(r+'RP/animation_controllers/'+id+'.json').animation_controllers
  for(const key of client.scripts.animate)assert(controllers[client.animations[key]])
  assert.equal(project.animations.length,{rift_skitter:9,hollow_sentinel:8,gloom_moth:7,duskcap_bun:9,lantern_kit:9,shardback:8,starfin:7,moon_owlet:7,basalt_hound:9,geode_corgi:9,rift_newt:9,prism_beetle:9,star_jelly:7,hollow_bat:7,quill_hedgehog:9,gloom_toad:9,veil_ray:7,shard_crow:9,crater_pug:9,dusk_dachshund:9,crystal_snail:8,moss_ram:9,void_mole:9,eclipse_lynx:9,basalt_crab:9,rift_heron:9,crystal_dragonfly:7,shard_stag:9,rift_wyrm:7,eclipse_engine:7,rift_wyrmling:7,eclipse_seed:7,lens_copter:7,halo_beacon:7,geode_auger:9,duskmoss_mower:9,lamp_unicycle:9,gyre_top:9}[id])
  const seconds=k=>clips[client.animations[k]].animation_length
  const tree=groups(project.outliner),{nested}=products.find(q=>q.id===id)
  // Editor keys of a nested rig mirror X like its cubes do.
  const exported=(channel,{x,y,z})=>nested&&channel!=='scale'?[-x||0,channel==='rotation'?-y||0:+y,+z]:[+x,+y,+z]
  for(const b of g.bones)assert.equal(tree.find(t=>t.children.some(c=>c.uuid===tree.find(o=>o.name===b.name).uuid))?.name,b.parent,id+' '+b.name+' parent')
  assert.equal(seconds('death'),boss?3.2:2.4)
  assert.equal(seconds('ranged'),bp.component_groups['modelling:cast']['minecraft:timer'].time)
  assert.equal(seconds('death')+.25,bp.component_groups['modelling:fade']['minecraft:timer'].time)
  assert.equal(seconds('attack'),boss?4:2.5)
  for(const type of boss?['ranged','attack']:['ranged']){
   const tracks=clips[client.animations[type]].bones
   const release=boss?'2.00':'1.40'
   assert(tracks.bolt_0.scale[release][0]>tracks.bolt_0.scale['0.65'][0]&&tracks.bolt_0.scale['0.65'][0]>0)
   assert(tracks.bolt_fire_0?.scale['2.20']?.[0]>0||tracks.bolt_ray?.scale['2.20']?.[0]>0||tracks.bolt_0.position['2.40'][2]<tracks.bolt_0.position[release][2])
  }
  for(const edit of project.animations){
   const clip=clips[edit.name],type=edit.name.split('.').pop()
   assert.equal(client.animations[type],edit.name)
   assert.equal(clip.animation_length,edit.length)
   if(type==='attack')assert.equal(edit.length,bp.component_groups['modelling:action']['minecraft:timer'].time)
   for(const [name,track] of Object.entries(clip.bones)){
    const group=tree.find(b=>b.name===name)
    const keys=edit.animators[group.uuid].keyframes
    for(const [channel,data] of Object.entries(track)){
     if(!['summon','death'].includes(type)&&id==='eclipse_engine'&&ratio[name]&&channel==='rotation'){
      assert.deepEqual(data,{'0.00':[0,0,ratio[name]+' * v.phase']})
      const angles=keys.filter(k=>k.channel==='rotation')
      for(const k of angles)assert(Math.abs(+k.data_points[0].z-ratio[name]*speed[type]*k.time)<.001)
      assert.equal(+angles.at(-1).data_points[0].z%90===0,true)
      continue
     }
     if(!['summon','death'].includes(type)&&machine?.spin[name]&&channel==='rotation'){
      const {axis}=machine.spin[name],angle=t=>turnAt({machine},name,type,t)
      assert.deepEqual(data,{'0.00':[0,1,2].map(i=>i===axis?'v.spin_'+name:0)})
      const angles=keys.filter(k=>k.channel==='rotation')
      assert(angles.length>=2)
      for(const k of angles){
       const v=exported('rotation',k.data_points[0])
       assert(v.every((a,i)=>Math.abs(a-(i===axis?angle(k.time):0))<.001),id+' '+name+' spin')
      }
      assert.equal(Math.abs(Math.round(angle(edit.length)*1000)%90000),0,id+' '+name+' spin ends on a quarter turn')
      continue
     }
     if(Array.isArray(data)){
      assert.equal(channel,'scale')
      assert.deepEqual(data,[0,0,0])
      const source=keys.filter(k=>k.channel===channel)
      assert(source.length>=2)
      for(const k of source){
       assert.equal(k.interpolation,'linear')
       assert.equal(k.data_points.length,1)
       const {x,y,z}=k.data_points[0]
       assert.deepEqual([+x,+y,+z],data)
      }
      continue
     }
     const entries=Object.entries(data)
     if(!['death','jump','summon'].includes(type))assert.deepEqual(entries[0][1],entries.at(-1)[1])
     for(const [t,v] of entries){
      const dp=keys.find(k=>k.time===+t&&k.channel===channel).data_points[0]
      assert.deepEqual(exported(channel,dp),v)
     }
    }
   }
   validateGif(r+'previews/'+id+'-'+type+'.gif',edit.length)
  }
 }else{
  const b=json(r+'BP/blocks/'+id+'.json')['minecraft:block']
  assert.equal(b.components['minecraft:geometry'],g.description.identifier)
  const key=b.components['minecraft:material_instances']['*'].texture
  for(const file of [a,bundle]){
   const atlas=JSON.parse(Buffer.from(file['RP/textures/terrain_texture.json']))
   assert(file['RP/'+atlas.texture_data[key].textures+'.png'])
  }
 }
 console.log('PASS',id,cubes.length,'cubes')
}
// Held items: an attachable binds one top-level grip bone, and the pack, project and previews agree.
for(const {id} of items){
 const r=id+'/',a=zip(r+id+'.mcaddon'),project=json(r+id+'.bbmodel'),ns='modelling:'+id,geo='geometry.modelling.'+id
 pack(a)
 for(const [k,b] of Object.entries(a)){
  assert.deepEqual(fs.readFileSync(r+k),Buffer.from(b))
  if(!k.includes('manifest')&&!k.includes('texts/')&&!k.endsWith('item_texture.json'))assert.deepEqual(bundle[k],b,k)
 }
 const item=json(r+'BP/items/'+id+'.json')['minecraft:item']
 assert.equal(item.description.identifier,ns)
 const icon=item.components['minecraft:icon']
 for(const file of [a,bundle]){
  const atlas=JSON.parse(Buffer.from(file['RP/textures/item_texture.json']))
  const im=PNG.sync.read(Buffer.from(file['RP/'+atlas.texture_data[icon].textures+'.png']))
  assert.deepEqual([im.width,im.height],[16,16])
 }
 const attachable=json(r+'RP/attachables/'+id+'.json')['minecraft:attachable'].description
 assert.equal(attachable.identifier,ns)
 assert.deepEqual(attachable.materials,{default:'entity_alphatest',enchanted:'entity_alphatest_glint'})
 assert.deepEqual(attachable.textures,{default:'textures/entity/'+id,enchanted:'textures/misc/enchanted_item_glint'})
 assert.deepEqual(attachable.geometry,{default:geo})
 assert.deepEqual(attachable.render_controllers,['controller.render.item_default'])
 assert.deepEqual(attachable.scripts.animate,['hold'])
 const clip=json(r+'RP/animations/'+id+'.animation.json').animations[attachable.animations.hold]
 assert(clip&&clip.loop===true&&Object.keys(clip.bones).join()==='grip_root',id+' hold pose')
 for(const track of Object.values(clip.bones.grip_root))for(const v of Object.values(track)[0])assert.match(v,/^c\.is_first_person \? -?[\d.]+ : -?[\d.]+$/)
 const g=json(r+'RP/models/entity/'+id+'.geo.json')
 assert.equal(g.format_version,'1.16.0')
 const {description,bones}=g['minecraft:geometry'][0]
 assert.equal(description.identifier,geo)
 const roots=bones.filter(b=>!b.parent)
 assert.equal(roots.length,1);assert.equal(roots[0].name,'grip_root')
 assert.equal(roots[0].binding,'q.item_slot_to_bone_name(c.item_slot)')
 assert(!roots[0].cubes&&bones.every(b=>b===roots[0]||bones.some(p=>p.name===b.parent)))
 const tex=fs.readFileSync(r+'RP/textures/entity/'+id+'.png'),im=PNG.sync.read(tex),{width,height}=im
 assert.deepEqual([width,height],[description.texture_width,description.texture_height])
 assert.deepEqual(im.data,PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1],'base64')).data)
 const cubes=bones.flatMap(b=>b.cubes??[])
 assert.equal(cubes.length,project.elements.length)
 assert.deepEqual(conflicts(cubes,clearance(id)-.01),[],id+' overlapping faces')
 const used=new Map()
 for(const [i,{origin:[x,y,z],size:[w,h,d],uv:[u,v]}] of cubes.entries()){
  const e=project.elements[i]
  assert.deepEqual([e.from,e.to,e.uv_offset],[[-x-w,y,z],[-x,y+h,z+d],[u,v]])
  assert(u>=0&&v>=0&&u+2*(w+d)<=width&&v+h+d<=height,id+' UV bounds')
  const key=[u,v,w,h,d].join(',')
  for(let j=v;j<v+h+d;j++)for(let k=u;k<u+2*(w+d);k++){
   const addr=j*width+k
   if(used.has(addr))assert.equal(used.get(addr),key)
   used.set(addr,key)
   if(j>=v+d||(k>=u+d&&k<u+d+2*w))assert(im.data[4*addr+3]===255,id+' hole in a painted face')
  }
 }
 for(const label of ['3d','front','back','left','right','top','bottom','texture','icon','hold-first','hold-third'])PNG.sync.read(fs.readFileSync(r+'previews/'+id+'-'+label+'.png'))
 console.log('PASS',id,cubes.length,'held cubes')
}
for(const file of fs.readdirSync('previews'))assert.equal(file,'void_hollow.png')
console.log('PASS',ids.size,'pack UUIDs,',frames,'decoded GIF frames')
