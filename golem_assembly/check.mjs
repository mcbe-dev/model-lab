import {gifTicks} from '../_motion/gif-ticks.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {unzipSync} from 'fflate'
import {PNG} from 'pngjs'
import omggif from 'omggif'
import {products} from './models.mjs'
import {emissive,levels} from './paint.mjs'
import {boneMatrices,corners,cubeMatrix,effect,isLoop} from './rigs/kit.mjs'
import {apply,mul} from './rigs/matrix.mjs'
import {load} from './rig-look.mjs'
import {inspect,review} from './rig-motion.mjs'
process.chdir(import.meta.dirname)
const read=f=>JSON.parse(fs.readFileSync(f))
const ids=new Set()
function archive(file){
 const zip=unzipSync(fs.readFileSync(file))
 for(const f in zip)if(f.endsWith('.json'))JSON.parse(Buffer.from(zip[f]))
 const [bp,rp]=['BP','RP'].map(side=>JSON.parse(Buffer.from(zip[side+'/manifest.json'])))
 assert.deepEqual(bp.dependencies,[{uuid:rp.header.uuid,version:rp.header.version}])
 for(const pack of [bp,rp])for(const {uuid} of [pack.header,...pack.modules]){
  assert(!ids.has(uuid));ids.add(uuid)
 }
 return zip
}
const at=(track,t,rest=0)=>{
 const keys=Object.entries(track??{}).map(([time,v])=>[+time,v]).sort((a,b)=>a[0]-b[0])
 if(!keys.length)return [rest,rest,rest]
 const next=keys.findIndex(([time])=>time>=t)
 if(next<1)return keys.at(next)[1]
 const [[a,v],[b,w]]=keys.slice(next-1,next+1)
 return v.map((x,i)=>x+(w[i]-x)*(t-a)/(b-a))
}
// The promises of a creature on the jointed kit, measured on the saved clips.
async function jointed(p,{clips,client,bb,bp,roam}){
 // The same rig as in the build, with its faces set apart.
 const ready=await load(p.id)
 const {id,bones}=ready,ticks=clip=>Array.from({length:Math.round(clip.animation_length*20)+1},(_,i)=>i/20)
 const posed=(clip,t)=>Object.fromEntries(bones.map(({name})=>{const b=clip.bones[name];return [name,{position:at(b?.position,t),rotation:at(b?.rotation,t),scale:at(b?.scale,t,1)}]}))
 const frames=Object.fromEntries(Object.entries(clips).map(([key,clip])=>[key,ticks(clip).map(t=>posed(clip,t))]))
 const span=(list,i)=>Math.max(...list.map(v=>v[i]))-Math.min(...list.map(v=>v[i]))
 assert.deepEqual(Object.keys(clips).sort(),[...p.actions].sort())
 for(const [key,clip] of Object.entries(clips)){
  assert.equal(clip.animation_length,p.lengths[key])
  assert.equal(clip.loop,isLoop(key)?true:'hold_on_last_frame')
  assert(!clip.bones.root,id+' '+key+' must not move the simulation root')
  // The review below reads the posed rig, so the saved keys have to show the same motion.
  frames[key].forEach((pose,i)=>{
   const [saved,meant]=[pose,ready.pose(key,i/20)].map(q=>boneMatrices(bones,q))
   for(const {name,cubes} of bones)for(const cube of cubes){
    const [a,b]=[saved,meant].map(m=>corners(cube,mul(m[name],cubeMatrix(cube))))
    a.forEach((v,k)=>assert(Math.hypot(...v.map((x,j)=>x-b[k][j]))<.3,id+' '+key+' @ '+i/20+' '+name+' drifts from the reviewed pose'))
   }
  })
  // Eyelids stay hidden except while a clip needs them. Asleep and dead they are shut.
  for(const {name} of bones)if(effect(name)){
   const track=clip.bones[name]?.scale
   // A clip that keeps the eyes shut all the way needs no key.
   assert(track||key==='sleep',id+' '+key+' shows '+name+' at full size')
   const gone=t=>at(track,t,1).every(v=>Math.abs(v)<1e-6)
   const shut={settle:[false,true],sleep:[true,true],wake:[true,false],death:[false,true]}[key]??[false,false]
   assert.deepEqual([!gone(0),!gone(clip.animation_length)],shut,id+' '+key+' '+name)
  }
 }
 // A standing creature breathes and shifts its weight. It never bounces and never slides a foot.
 const trunk=key=>frames[key].map(pose=>pose.body)
 assert(span(trunk('idle').map(b=>b.position),1)<1.2&&[0,2].every(i=>span(trunk('idle').map(b=>b.position),i)<1),id+' idle body must stay in place')
 assert([0,2].every(i=>span(trunk('idle').map(b=>b.rotation),i)<3),id+' idle body must stay level')
 const legs=Object.entries(p.rig.legs??{}).map(([name,{hip,knee,foot,tip}])=>{const bone=foot??knee??hip;return {name,bone,point:tip??bones.find(b=>b.name===bone).pivot}})
 const track=(key,{bone,point})=>frames[key].map(pose=>apply(boneMatrices(bones,pose)[bone],point))
 // A stomper may knock with its left fist. The other one stays where it is.
 for(const leg of legs)for(const key of ['idle','sleep'])if(key==='sleep'||leg.name==='right')
  assert([0,1,2].every(i=>span(track(key,leg),i)<.8),id+' '+key+' must keep '+leg.name+' planted')
 // Walk and run play by the distance covered, at the pace at which the planted feet travel under the body.
 for(const [key,{distance,most=3}] of Object.entries(p.rig.pace??{})){
  const clip=clips[key]
  assert.equal(clip.anim_time_update,'q.anim_time + q.delta_time * math.min(q.ground_speed, '+most.toFixed(1)+') * '+ +(16*clip.animation_length/distance).toFixed(4))
  assert.equal(bb.animations.find(a=>a.name===client.animations[key]).anim_time_update,clip.anim_time_update)
  for(const leg of legs){
   // A foot rolls over heel and toe at both ends of its stance, so only the middle travels at exactly that pace.
   const pace=distance/(20*clip.animation_length),z=track(key,leg).map(v=>v[2]),back=z.slice(1).map((v,i)=>v-z[i])
   const even=back.filter(v=>Math.abs(v-pace)<.12*pace+.05).length
   assert(even>=2&&even>.2*back.length&&Math.max(...back)<1.2*pace+.1,id+' '+key+' '+leg.name+' slides against the ground')
  }
  assert(new Set(trunk(key).map(b=>b.position[1].toFixed(2))).size>3,id+' '+key+' support curve must vary across the stride')
 }
 assert.equal(roam['minecraft:behavior.delayed_attack'].hit_delay_pct,p.strike)
 assert.equal(bp.component_groups['modelling:fading']['minecraft:timer'].time,clips.death.animation_length+.5)
 assert.equal(Object.keys(client.textures).length,levels.length)
 // Overlaps, open joints, sliding or sinking parts, loop seams and blends between the clips.
 assert.deepEqual([...inspect(ready).problems,...review(ready).problems],[],id+' motion review')
}
const all=archive('golem_assembly.mcaddon')
assert(products.length)
// Every golem comes from a collection of its own.
assert.equal(new Set(products.map(p=>p.rig.theme)).size,products.length)
for(const p of products)assert(fs.existsSync('../'+p.rig.theme+'/README.md'))
for(const {id} of products){
 const zip=archive(id+'/'+id+'.mcaddon')
 for(const f in zip){
  assert(fs.readFileSync(id+'/'+f).equals(zip[f]))
  if(!f.includes('texts/')&&!f.endsWith('manifest.json'))assert.deepEqual(zip[f],all[f])
 }
 const bb=read(id+'/'+id+'.bbmodel')
 const load=f=>read(id+'/RP/'+f+'/'+id+'.json')
 const client=read(id+'/RP/entity/'+id+'.entity.json')['minecraft:client_entity'].description
 const bp=read(id+'/BP/entities/'+id+'.json')['minecraft:entity']
 assert.equal(bp.description.identifier,'modelling:'+id)
 assert.equal(client.identifier,bp.description.identifier)
 // A fatal blow must start the death event instead of killing the rig, and a dying rig takes no damage.
 const [fatal,dying]=bp.components['minecraft:damage_sensor'].triggers
 assert.deepEqual(fatal.on_damage.filters.all_of[0],{test:'has_damage',value:'fatal'})
 assert.equal(fatal.on_damage.event,'modelling:death')
 assert.equal(fatal.deals_damage,'no')
 assert.equal(dying.on_damage.filters.domain,'modelling:dying')
 assert.equal(dying.deals_damage,'no')
 const death=bp.events['modelling:death']
 assert.deepEqual(death.remove.component_groups,['modelling:roaming','modelling:resting'])
 for(const c of ['minecraft:behavior.random_stroll','minecraft:behavior.random_look_around','minecraft:movement'])
  assert(!bp.components[c]&&bp.component_groups['modelling:roaming'][c])
 assert.equal(bp.component_groups['modelling:fading']['minecraft:movement'].value,0)
 const geo=read(id+'/RP/models/entity/'+id+'.geo.json')['minecraft:geometry'][0]
 assert.equal(geo.description.identifier,client.geometry.default)
 assert(load('render_controllers').render_controllers[client.render_controllers[0]])
 const ctl=load('animation_controllers').animation_controllers[client.animations.state]
 assert(ctl.states[ctl.initial_state])
 const atlas=PNG.sync.read(Buffer.from(bb.textures[0].source.split(',')[1],'base64'))
 const texture=PNG.sync.read(fs.readFileSync(id+'/RP/'+client.textures.default+'.png'))
 assert.deepEqual([texture.width,texture.height],[atlas.width,atlas.height])
 // The sheet in the project is the exported one without its light.
 for(let i=0;i<atlas.data.length;i+=4)if(atlas.data[i+3]){
  assert(texture.data.subarray(i,i+3).equals(atlas.data.subarray(i,i+3)))
  assert([32,255].includes(texture.data[i+3]))
 }
 // The faded sheets differ from the first one only where the golem glows. The last one has no light at all.
 const [,...faded]=Object.values(client.textures).map(f=>PNG.sync.read(fs.readFileSync(id+'/RP/'+f+'.png')))
 for(const sheet of faded){
  assert.deepEqual([sheet.width,sheet.height],[atlas.width,atlas.height])
  let changed=0
  for(let i=0;i<sheet.data.length;i+=4)if(sheet.data.readUInt32BE(i)!==texture.data.readUInt32BE(i)){assert.equal(texture.data[i+3],32);changed++}
  assert(changed>12)
 }
 for(let i=3;i<texture.data.length;i+=4)assert(faded.at(-1).data[i]===0||faded.at(-1).data[i]===255)
 assert.equal(atlas.width,geo.description.texture_width)
 assert.equal(atlas.height,geo.description.texture_height)
 const used=new Map(),names=new Set(),groups=new Map(),locators=new Map()
 const cubesInEditor=bb.elements.filter(e=>e.type==='cube')
 function visit(list){
  for(const g of list)if(typeof g==='object'){groups.set(g.name,g);visit(g.children)}
 }
 visit(bb.outliner)
 let i=0
 for(const {name,parent,cubes,pivot,locators:anchors} of geo.bones){
  assert(!names.has(name)&&(!parent||names.has(parent)))
  names.add(name)
  const group=groups.get(name)
  assert.deepEqual(group.origin,[-pivot[0]||0,pivot[1],pivot[2]])
  for(const [id,[x,y,z]] of Object.entries(anchors??{})){
   const e=bb.elements.find(e=>e.type==='locator'&&e.name===id)
   assert(e&&group.children.includes(e.uuid),id+' must be under its bone')
   assert.deepEqual(e.position,[-x||0,y,z])
   locators.set(id,name)
  }
  for(const c of cubes){
   const e=cubesInEditor[i++]
   assert(group.children.includes(e.uuid))
   assert.deepEqual(e.uv_offset,c.uv)
   assert(c.size.every(n=>n>0&&Number.isInteger(n)))
   const [u,v]=c.uv,[w,h,d]=c.size
   assert(u>=0&&v>=0&&u+2*(w+d)<=atlas.width&&v+h+d<=atlas.height)
   for(let y=v;y<v+h+d;y++)for(let x=u;x<u+2*(w+d);x++){
    const k=y*atlas.width+x
    const island=[u,v,w,h,d].join(',')
    if(used.has(k))assert.equal(used.get(k),island)
    used.set(k,island)
    if(y>=v+d||x>=u+d&&x<u+d+2*w)assert.equal(atlas.data[4*k+3],255)
   }
  }
 }
 assert.equal(i,cubesInEditor.length)
 assert.equal(locators.size,bb.elements.length-i)
 const clips=read(id+'/RP/animations/'+id+'.animation.json').animations
 // The delayed attack lasts exactly as long as the attack clip and targets monsters, never players.
 const p=products.find(q=>q.id===id),roam=bp.component_groups['modelling:roaming']
 await jointed(p,{clips:Object.fromEntries(Object.entries(client.animations).filter(([k])=>k!=='state').map(([k,name])=>[k,clips[name]])),client,bb,bp,roam})
 const strike=roam['minecraft:behavior.delayed_attack']
 assert.equal(strike.attack_duration,clips[client.animations.attack].animation_length)
 assert(strike.hit_delay_pct>.3&&strike.hit_delay_pct<.6)
 assert(bp.components['minecraft:type_family'].family.includes('golem_assembly'))
 assert.equal(ctl.states.idle.transitions.find(t=>t.attack).attack,'q.is_delayed_attacking')
 const state=ctl.states
 assert.equal(state.sleep.transitions.find(t=>t.wake).wake,"!q.property('modelling:resting')")
 // It fights monsters, never players on its own account.
 const prey=roam['minecraft:behavior.nearest_attackable_target'].entity_types
 assert.deepEqual(prey.map(e=>e.filters.all_of[0].value),['monster'])
 // Powering down takes the will to move away, waking up and a hit give it back.
 const [off,on]=bp.components['minecraft:interact'].interactions.map(x=>x.on_interact)
 for(const [trigger,want] of [[off,true],[on,false],[{event:'modelling:death'},false]])
  assert.equal(bp.events[trigger.event].set_property['modelling:resting'],want)
 assert.notDeepEqual(off.filters.all_of[1],on.filters.all_of[1])
 assert(bp.events[off.event].remove.component_groups.includes('modelling:roaming')&&bp.events[on.event].add.component_groups.includes('modelling:roaming'))
 assert.equal(bp.components['minecraft:damage_sensor'].triggers.at(-1).on_damage.event,'modelling:wake')
 for(const events of Object.values(bp.events))for(const group of [...events.add?.component_groups??[],...events.remove?.component_groups??[]])assert(bp.component_groups[group],group)
 assert.deepEqual(read(id+'/BP/loot_tables/entities/'+id+'.json').pools,p.loot)
 assert(bp.events['modelling:remove'].queue_command.command[0].includes('entities/'+id))
 const played=new Set()
 for(const state of Object.values(ctl.states)){
  for(const key of state.animations){assert(clips[client.animations[key]]);played.add(client.animations[key])}
  for(const next of state.transitions??[])assert(ctl.states[Object.keys(next)[0]])
 }
 assert.deepEqual(played,new Set(Object.keys(clips)))
 for(const [name,clip] of Object.entries(clips)){
  const anim=bb.animations.find(a=>a.name===name)
  assert.equal(clip.animation_length,anim.length)
  if(clip.particle_effects){
   const keys=anim.animators.effects.keyframes
   assert.equal(keys.length,Object.keys(clip.particle_effects).length)
   for(const [t,events] of Object.entries(clip.particle_effects))for(const event of events){
    assert(client.particle_effects[event.effect]&&locators.has(event.locator))
    assert(keys.some(k=>k.channel==='particle'&&k.time===+t&&k.data_points[0].effect===event.effect&&k.data_points[0].locator===event.locator))
   }
  }
  for(const [bone,tracks] of Object.entries(clip.bones)){
   assert(names.has(bone))
   const keys=anim.animators[groups.get(bone).uuid].keyframes
   for(const [channel,track] of Object.entries(tracks)){
    assert.equal(keys.filter(k=>k.channel===channel).length,Object.keys(track).length)
    // A loop closes on the same pose. A wheel may finish whole turns away from where it started.
    if(clip.loop===true)Object.values(track)[0].forEach((v,j)=>{
     const d=Object.values(track).at(-1)[j]-v
     assert(channel==='rotation'&&bone.startsWith('wheel')?d%360===0:d===0)
    })
   }
  }
  const gif=new omggif.GifReader(fs.readFileSync(id+'/previews/'+id+'-'+name.split('.').pop()+'.gif'))
  const timeline = gifTicks(gif, 20*anim.length)
  assert.equal(gif.loopCount(),0)
  const pixels=Buffer.alloc(gif.width*gif.height*4)
  for(let j=0;j<timeline.length;j++){
   if (timeline[j] !== timeline[j-1]) gif.decodeAndBlitFrameRGBA(timeline[j],pixels)
  }
 }
 console.log('PASS',id,i,'cubes',names.size,'bones')
}
for(const args of [['render.mjs','--audit'],['../_motion/reels.mjs','--check',...products.map(p=>p.id)],['../check-docs.mjs']])
 execFileSync(process.execPath,args,{stdio:'inherit'})
