import {gifTicks} from '../_motion/gif-ticks.mjs'
import {effects} from './combat.mjs'
import {rotors,angle,rate,turned,settle} from './rotor.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {unzipSync} from 'fflate'
import {GifReader} from 'omggif'
import Molang from 'molangjs'
import {products} from './models.mjs'
import {spells,emitSpell,gem,shapes} from './spells.mjs'
import './simulate.mjs'
import {flames} from './fire.mjs'
import {dying,sensor} from './death.mjs'
import {frame,point,corners} from './joints.mjs'
import {karts,clips as kartClips,actions,actionIndex,nitroDeployed} from './karts.mjs'
process.chdir(import.meta.dirname)
const uuids=new Set()
function pack(file){
 const zip=unzipSync(fs.readFileSync(file+'.mcaddon'))
 const [bp,rp]=['BP','RP'].map(side=>JSON.parse(Buffer.from(zip[side+'/manifest.json'])))
 for(const manifest of [bp,rp])for(const {uuid} of [manifest.header,...manifest.modules]){
  assert(!uuids.has(uuid));uuids.add(uuid)
 }
 const ids=Object.keys(spells).filter(id=>zip['BP/entities/'+id+'.json'])
 assert.deepEqual(bp.dependencies,[{uuid:rp.header.uuid,version:rp.header.version},...ids.length?[{module_name:'@minecraft/server',version:'2.0.0'}]:[]])
 if(ids.length){
  assert.equal(bp.modules[1].entry,'scripts/main.js')
  assert(Buffer.from(zip['BP/scripts/main.js']).toString().includes('start('+JSON.stringify(ids)+')'))
  for(const key of ['runtime','spells'])assert(fs.readFileSync(key+'.mjs').equals(zip['BP/scripts/'+key+'.js']))
 }
 return zip
}
const all=pack('meridian_vault')
// Validate the packaged locator/effect graph and the deliberately late alpha fade.
function checkTires(id,bones,project,clips,client){
 // Turning is tested on the actual exported joints and their parent chains, not by clip names.
 const front=bones.filter(b=>/^wheel_f/.test(b.name)), bike=front.length===1
 const aliases=Object.fromEntries(Object.entries(client.particle_effects).filter(([name])=>name.startsWith('tire_')))
 assert.deepEqual(aliases,{tire_smoke:'minecraft:balloon_gas_particle',tire_dust:'minecraft:dust_plume',
  tire_spark:'minecraft:electric_spark_particle',tire_debris:'minecraft:basic_crit_particle'})
 const roots=bones.find(b=>b.name==='heart').locators
 const contacts=Object.entries(roots).filter(([name])=>name.startsWith('tire_'))
 assert.equal(contacts.length,bike?1:2)
 for(const [,point] of contacts)assert(point[1]>0&&point[1]<2)
 for(const [dir,sign] of [['left',-1],['right',1]]){
  const drift=clips[client.animations['drift_'+dir]]
  const width=clip=>front.map(b=>clip.bones[b.parent]?.rotation)
  const angle=(track,t,axis)=>Object.entries(track).reduce((best,entry)=>Math.abs(+entry[0]-t)<Math.abs(+best[0]-t)?entry:best)[1][axis]
  const steering={clip:clips[client.animations['steer_'+dir]],time:.45}
  for(const track of width(steering.clip))assert.equal(Math.sign(angle(track,steering.time,1)),sign)
  for(const track of width(drift)){
   const local=angle(track,1.5,1), root=angle(drift.bones.heart.rotation,1.5,1)
   assert.equal(Math.sign(local),sign,id+' front axle steers outward on '+dir)
   assert.equal(Math.sign(local+root),sign,id+' chassis cancels the steering on '+dir)
  }
  if(bike){
   assert(front.every(b=>b.parent==='fork'))
   const fork=bones.find(b=>b.name==='fork')
   assert(fork.cubes.some(c=>c.size[0]>=7&&c.origin[1]>fork.pivot[1]),id+' fork does not carry the full handlebar')
  }else{
   // The rim turns about its leaning column, the same way as the front wheels: its top moves to the inside of the turn.
   for(const [clip,time] of [[steering.clip,steering.time],[drift,1.5]]){
    assert.equal(Math.sign(angle(clip.bones.helm.rotation,time,1)),sign,id+' steering wheel wobbles off its column on '+dir)
    assert.equal(Math.sign(angle(clip.bones.helm.rotation,time,2)),-sign,id+' steering wheel turns against the front wheels on '+dir)
   }
  }
 }

 for(const key of ['start','slip','spin','death','drift_left','drift_right']){
  const clip=clips[client.animations[key]]
  const events=Object.values(clip.particle_effects).flat()
  assert(events.length>0&&events.every(e=>aliases[e.effect]?.startsWith('minecraft:')&&roots[e.locator]))
  assert.equal(project.animations.find(a=>a.name===client.animations[key]).animators.effects.keyframes.length,events.length)
 }
}

function checkExhaust(id, bones, project, clips, client, assets, steady, oldFlame) {
 const locators = new Set(bones.flatMap(b => Object.keys(b.locators ?? {})))
 assert.equal(locators.size, id==='sextant_cycle'?4:5,id)
 assert.deepEqual([...locators].sort(), project.elements.filter(e => e.type === 'locator').map(e => e.name).sort(), id)
 assert(bones.filter(b => oldFlame.test(b.name)).every(b => !b.cubes.length), id)
 checkTires(id,bones,project,clips,client)
 for (const key of steady) {
  const clip = clips[client.animations[key]]
  assert(!clip.particle_effects && !clip.bones.body?.position && !clip.bones.body?.rotation, id + ' should not vibrate in ' + key)
 }
 for (const key of ['boost', 'nitro']) {
  const clip = clips[client.animations[key]]
  assert(Object.keys(clip.particle_effects).length > 3, id)
  const editor = project.animations.find(a => a.name === client.animations[key]).animators.effects
  assert.equal(editor.keyframes.length, Object.values(clip.particle_effects).flat().length)
  for (const {effect, locator} of Object.values(clip.particle_effects).flat()) {
   assert(locators.has(locator), id + ' unknown locator: ' + locator)
   const match = client.particle_effects[effect]
   const def = JSON.parse(Buffer.from(assets['RP/particles/' + match.split(':')[1] + '.particle.json'])).particle_effect
   assert.equal(def.description.identifier, match)
   const render = def.description.basic_render_parameters
   assert.equal(render.material, 'particles_blend')
   const png = PNG.sync.read(Buffer.from(assets['RP/' + render.texture + '.png']))
   const alpha = new Set(Array.from(png.data).filter((_, i) => i % 4 === 3))
   assert(alpha.has(0) && [...alpha].filter(a => a > 0 && a < 255).length >= 7)
   assert.equal(alpha.has(255), effect.endsWith('_plume'))
   if (effect.endsWith('_plume')) assert(def.components['minecraft:particle_appearance_tinting'].color[3].includes('v.particle_lifetime - 0.68) / 0.32'))
  }
 }
}

// Racers: wheels read one shared angle in every state clip, layers never touch the wheels, hidden parts
// rest inside the bodywork, actions are property states and the drift layer restarts per drift.
function racer(id,K,{client,controllers,clips,entity,model,geo}){
 const name=k=>'animation.modelling.'+id+'.'+k,states=controllers[client.animations.state].states
 assert.deepEqual(Object.keys(clips).map(k=>k.split('.').pop()).sort(),[...kartClips.map(c=>c.key),'death'].sort())
 for(const {key,kind,loop,length} of [...kartClips,{key:'death',kind:'death',length:2.2}]){
  const clip=clips[name(key)]
  assert.equal(clip.animation_length,length)
  assert.equal(clip.loop,loop?true:'hold_on_last_frame')
  for(const w of K.wheels){
   const track=clip.bones[w.bone]?.rotation
   if(kind==='layer'||kind==='drift'){assert(!track,key+' turns '+w.bone);continue}
   assert(track,key+' misses '+w.bone)
   for(const v of Object.values(track))assert.equal(v[0],'v.roll_'+w.r)
  }
  // Editor loops close on whole wheel turns.
  if(loop){
   const edit=model.animations.find(a=>a.name===name(key))
   for(const w of K.wheels){
    const keys=Object.values(edit.animators).find(a=>a.name===w.bone)?.keyframes??[]
    const end=keys.find(k=>Math.abs(k.time-length)<1e-6)
    if(end)assert.equal(Math.abs(Number(end.data_points[0].x))%360,0,key+' '+w.bone)
   }
  }
 }
 for(const [key,n] of actions.map(a=>[a,actionIndex(a)])){
  assert.deepEqual(states[key].animations,[key])
  assert(states[key].on_entry.includes('v.done = '+n+';'))
  assert(states.idle.transitions.some(t=>t[key]?.includes("q.property('modelling:act') == "+n)))
  const event=entity.events['modelling:'+key].sequence[0]
  assert.equal(event.set_property['modelling:act'],n)
  assert.equal(entity.component_groups['modelling:act_'+key]['minecraft:timer'].time,clips[name(key)].animation_length)
 }
 assert(states.boost.transitions.some(t=>t.nitro))
 assert.equal(clips[name('nitro')].anim_time_update,'math.max(q.anim_time + q.delta_time, v.nitro_start)')
 assert(states.boost.on_exit[0].includes(String(nitroDeployed)))
 assert.equal(entity.description.properties['modelling:act'].client_sync,true)
 assert(entity.events['modelling:death'].remove.component_groups.includes('modelling:act_boost'))
 assert.equal(entity.events['modelling:death'].set_property['modelling:act'],0)
 const drift=controllers[client.animations.drift].states
 assert.deepEqual(Object.keys(drift),['grip','drift_left','drift_right'])
 for(const s of ['drift_left','drift_right'])assert.deepEqual(drift[s].animations,[s])
 assert(entity.component_groups['modelling:roam']['minecraft:input_ground_controlled'])
 for(const r of new Set(K.wheels.map(w=>w.r)))assert(client.scripts.pre_animation.some(l=>l.startsWith('v.roll_'+r+' = math.mod(')))
 // Hidden parts rest fully inside other cubes of the bodywork.
 const bones=Object.fromEntries(geo.bones.map(b=>[b.name,b]))
 const world=b=>b.cubes.map(c=>({lo:c.origin,hi:c.origin.map((v,i)=>v+c.size[i])}))
 const solid=geo.bones.filter(b=>!/^(booster|flame|tank_|fin_|jet_|orb|smoke|spark|flare)/.test(b.name)).flatMap(world)
 for(const b of geo.bones.filter(b=>/^(booster|flame|tank_|fin_|jet_|orb|smoke|spark|flare)/.test(b.name)))for(const c of world(b)){
  assert(solid.some(s=>s.lo.every((v,i)=>v<=c.lo[i]+1e-6)&&s.hi.every((v,i)=>v>=c.hi[i]-1e-6))||
   // Inside the round core of a tire: within its width and the inscribed circle.
   geo.bones.some(t=>t.name.startsWith('wheel_')&&(()=>{const [x,y,z]=t.pivot,core=t.cubes[0],w=core.size[0]/2,r=core.size[1]/2-1
    return Math.abs(c.lo[0]-x)<=w+1e-6&&Math.abs(c.hi[0]-x)<=w+1e-6&&[[c.lo[1],c.lo[2]],[c.hi[1],c.hi[2]],[c.lo[1],c.hi[2]],[c.hi[1],c.lo[2]]].every(([Y,Z])=>Math.hypot(Y-y,Z-z)<=r+1e-6)})()),
   id+' '+b.name+' shows at rest')
 }
}
// Endless parts read one running angle in every clip but death, and every state sets their speed.
function turning(id,spins,layers,{client,states,clips,model}){
 const {initialize,pre_animation}=client.scripts
 for(const [name,s] of Object.entries(spins)){
  assert(initialize.includes('v.spin_'+name+' = 0.0;'))
  assert(pre_animation.some(l=>l.startsWith('v.spin_'+name+' = math.mod(')))
  if(!s.radius)for(const [key,state] of Object.entries(states))if(key!=='death')assert(state.on_entry.some(l=>l.startsWith('v.goal_'+name+' = ')),key)
  for(const bone of s.bones??[name])for(const [title,clip] of Object.entries(clips)){
   const key=title.split('.').at(-1),track=clip.bones[bone]?.rotation
   if(key==='death'){if(track)assert(Object.values(track).flat().every(Number.isFinite));continue}
   if(layers?.has(key)){assert(!track,key+' turns '+bone);continue}
   assert.deepEqual(Object.keys(track),['0.00'])
   assert.deepEqual(track['0.00'].map(v=>typeof v==='string'?v.replace('-',''):v),[0,1,2].map(i=>i===s.axis?'v.spin_'+name:0))
   if(clip.loop!==true)continue
   const keys=Object.values(model.animations.find(a=>a.name===title).animators).find(a=>a.name===bone)?.keyframes.filter(k=>k.channel==='rotation')??[]
   for(const k of keys)if(Math.abs(k.time-clip.animation_length)<1e-6)assert.equal(Math.abs(Number(k.data_points[0]['xyz'[s.axis]]))%360,0,key+' '+bone)
  }
 }
}
// A track at any time, straight between its keys. MoLang tracks count as resting.
const value=(track,t,rest)=>{
 const seq=Object.entries(track??{}).map(([k,v])=>[+k,v]).sort((a,b)=>a[0]-b[0])
 if(!seq.length||seq.flat(2).some(v=>typeof v==='string'))return [rest,rest,rest]
 const n=Math.max(1,seq.findIndex(([k])=>k>=t)),[a,b]=[seq[n-1],seq[n]??seq.at(-1)]
 return a[1].map((v,i)=>v+(b[1][i]-v)*(b[0]>a[0]?Math.min(1,(t-a[0])/(b[0]-a[0])):0))
}
// Reworked custodians: nothing sinks into the floor, a body ends at rest on it, short clips leave from and
// return to the idle pose, and planted feet are carried back at the pace the walk is timed for.
function grounded(custodian,geo,clips,client){
 const rig={bones:geo.bones},of=key=>clips[client.animations[key]]
 const idle=of('idle').bones
 const pose=(clip,t)=>Object.fromEntries(geo.bones.map(({name})=>{
  const c=clip.bones[name]
  return [name,{rotation:value(c?.rotation,t,0),position:value(c?.position,t,0),scale:value(c?.scale??idle[name]?.scale,t,1)}]
 }))
 const drawn=geo.bones.filter(b=>b.cubes?.length&&!b.name.includes('_frame_'))
 const points=q=>drawn.flatMap(b=>{const f=frame(rig,q,b.name);return b.cubes.flatMap(corners).map(v=>point(f,v))})
 const home=points(pose(of('idle'),0))
 for(const key of ['idle','walk',custodian.action,'hit','death',...Object.keys(custodian.clips).filter(k=>spells[custodian.id]?.some(s=>s.key===k))]){
  const clip=of(key),length=clip.animation_length
  for(let n=0;n<=Math.round(length*10);n++)assert(Math.min(...points(pose(clip,n/10)).map(v=>v[1]))>-.4,key+' sinks into the floor at '+n/10)
  if(clip.loop===true||key==='death')continue
  for(const t of [0,length])points(pose(clip,t)).forEach((v,i)=>assert(Math.hypot(...v.map((n,k)=>n-home[i][k]))<2,key+' leaves the idle pose at '+t))
 }
 const rest=Math.min(...points(pose(of('death'),of('death').animation_length)).map(v=>v[1]))
 assert(Math.abs(rest)<.4,'the body does not rest on the floor: '+rest)
 const {pace,review}=custodian,walk=of('walk')
 if(!pace)return
 assert(walk.anim_time_update.endsWith('* '+ +(16/pace).toFixed(4)))
 for(const [bone,sole] of Object.entries(review.feet)){
  const at=n=>point(frame(rig,pose(walk,n/20),bone),sole),speeds=[]
  for(let n=0;n<Math.round(walk.animation_length*20);n++){
   const [a,b]=[at(n),at(n+1)]
   if(Math.max(a[1],b[1])<.05)speeds.push((b[2]-a[2])*20)
  }
  assert(speeds.length>3,bone+' never stands')
  for(const v of speeds)assert(Math.abs(v-pace)<pace*.2,bone+' slides at '+v)
 }
}
for(const {id,bones,spins,custodian} of products){
 const file=id+'/'+id,zip=pack(file)
 const read=key=>JSON.parse(Buffer.from(zip[key]))
 for(const [key,bytes] of Object.entries(zip)){
  assert(fs.readFileSync(id+'/'+key).equals(bytes))
  if(key!=='BP/scripts/main.js'&&!key.endsWith('manifest.json')&&!key.includes('/texts/'))assert.deepEqual(bytes,all[key])
 }
 const client=read('RP/entity/'+id+'.entity.json')['minecraft:client_entity'].description
 const server=read('BP/entities/'+id+'.json')['minecraft:entity'].description
 assert.equal(client.identifier,server.identifier)
 assert.equal(server.identifier,'modelling:'+id)
 const geo=read('RP/models/entity/'+id+'.geo.json')['minecraft:geometry'][0]
 assert.equal(client.geometry.default,geo.description.identifier)
 assert(read('RP/render_controllers/'+id+'.json').render_controllers[client.render_controllers[0]])
 const model=JSON.parse(fs.readFileSync(file+'.bbmodel'))
 const embedded=PNG.sync.read(Buffer.from(model.textures[0].source.split(',')[1],'base64'))
 const tex=PNG.sync.read(Buffer.from(zip['RP/'+client.textures.default+'.png']))
 assert.equal(tex.width,model.resolution.width)
 assert.equal(tex.height,model.resolution.height)
 for(let i=3;i<tex.data.length;i+=4)if(tex.data[i]===32)tex.data[i]=255
 assert.deepEqual(tex.data,embedded.data)
 const names=new Set(),pixels=new Map()
 for(const b of geo.bones){
  if(b.parent)assert(names.has(b.parent))
  names.add(b.name)
  if(b.name.includes('_frame_'))continue
  for(const {size:[w,h,d],uv:[u,v]} of b.cubes){
   assert(u>=0&&v>=0&&u+2*(w+d)<=tex.width&&v+h+d<=tex.height)
   const tile=[w,h,d,u,v].join()
   for(let y=v;y<v+h+d;y++)for(let x=u;x<u+2*(w+d);x++){
    const k=y*tex.width+x
    if(pixels.has(k))assert.equal(pixels.get(k),tile)
    pixels.set(k,tile)
   }
  }
 }
 assert.equal(names.size,bones.length+(id==='vigil_cantor'?flames.length*13:0))
 function gif(key,count){
  const reader=new GifReader(fs.readFileSync(id+'/previews/'+id+'-'+key+'.gif'))
  const readerTicks = gifTicks(reader, count)
  const buf=Buffer.alloc(reader.width*reader.height*4),frames=new Set()
  for(let i=0;i<count;i++){
   if (readerTicks[i] !== readerTicks[i-1]) reader.decodeAndBlitFrameRGBA(readerTicks[i],buf)
   frames.add(buf.toString('base64'))
  }
  assert(frames.size>1)
 }
 const controllers=read('RP/animation_controllers/'+id+'.json').animation_controllers
 for(const entry of client.scripts.animate){
  if(typeof entry==='string'){assert(controllers[client.animations[entry]]);continue}
  // Weighted layers name a clip and a weight expression.
  const [alias,weight]=Object.entries(entry)[0]
  assert(client.animations[alias]&&/v\.free(?: \* \(1 - v\.drift_steer\))?$/.test(weight),alias)
 }
 const clips=read('RP/animations/'+id+'.animation.json').animations
 for(const [key,clip] of Object.entries(clips)){
  for(const bone in clip.bones)assert(names.has(bone))
  assert.equal(client.animations[key.split('.').pop()],key)
  gif(key.split('.').pop(),clip.animation_length*20)
 }
 // Death overrides every state, holds its last pose and lasts until the entity is removed.
 const fall=clips[client.animations.death],stateList=controllers[client.animations.state].states
 assert.equal(fall.loop,'hold_on_last_frame')
 assert(fall.animation_length>=2&&fall.animation_length<=2.4)
 assert.deepEqual(stateList.death.animations,['death'])
 assert.equal(stateList.death.blend_via_shortest_path,true)
 assert(!stateList.death.transitions?.length)
 for(const [name,state] of Object.entries(stateList))if(name!=='death')assert.deepEqual(state.transitions[0],{death:dying},name)
 const entity=read('BP/entities/'+id+'.json')['minecraft:entity']
 assert.equal(entity.description.properties['modelling:dying'].client_sync,true)
 assert.equal(entity.events['modelling:death'].set_property['modelling:dying'],true)
 assert.equal(entity.component_groups['modelling:fading']['minecraft:timer'].time,fall.animation_length+.5)
 assert.equal(entity.events['modelling:remove'].add.component_groups[0],'modelling:gone')
 assert.deepEqual(entity.events['modelling:death'].remove.component_groups.slice(0,spells[id]?2:1),spells[id]?['modelling:roam','modelling:locked']:['modelling:roam'])
 // Fatal damage starts the death event and a dying body takes no damage, so vanilla death never runs.
 assert.deepEqual(entity.components['minecraft:damage_sensor'].triggers.slice(0,2),sensor)
 assert.equal(sensor[0].on_damage.event,'modelling:death')
 assert(sensor.every(t=>t.deals_damage==='no'))
 // Nothing that moves, wanders or casts stays on a dying body or can be added back.
 for(const key of ['minecraft:behavior.random_stroll','minecraft:behavior.random_look_around','minecraft:behavior.nearest_attackable_target','minecraft:behavior.melee_attack'])
  assert(!entity.components[key],key)
 if(karts[id])assert(entity.component_groups['modelling:roam']['minecraft:rideable'].seats.length===1)
 else assert(entity.component_groups['modelling:roam']['minecraft:behavior.random_stroll'])
 assert.equal(entity.component_groups['modelling:fading']['minecraft:movement'].value,0)
 for(const [name,event] of Object.entries(entity.events))if(event.sequence||name==='minecraft:entity_spawned'){
  assert.deepEqual(event.sequence[0].filters,{test:'bool_property',domain:'modelling:dying',operator:'!=',value:true},name)
 }
 for(const event of ['modelling:resume','modelling:anchor'])if(spells[id])assert(entity.events[event].sequence,event)
 const walk=clips[client.animations.walk].bones
 const ritual=karts[id]?'show_off':controllers[client.animations.state].states.ritual.animations[0]
 const action=clips[client.animations[ritual]].bones
 if(karts[id]){
  racer(id,karts[id],{client,controllers,clips,entity,model,geo})
  checkExhaust(id,geo.bones,model,clips,client,zip,['idle','walk','reverse'],/^(flame$|jet_|smoke_|spark_|flare_)/)
 }
 if(spins)turning(id,spins,karts[id]?.layers,{client,states:stateList,clips,model})
 if(custodian)grounded(custodian,geo,clips,client)
 if(id==='vesper_arbiter'){
  // The pans hang from the beam: whatever tips above them, they stay near level.
  const roll=(track,t)=>{
   const seq=Object.entries(track??{}).map(([k,v])=>[+k,v[2]]).sort((a,b)=>a[0]-b[0]),n=seq.findIndex(([k])=>k>=t)
   if(n<1)return seq.at(n)?.[1]??0
   return seq[n-1][1]+(seq[n][1]-seq[n-1][1])*(t-seq[n-1][0])/(seq[n][0]-seq[n-1][0])
  }
  for(const name of ['idle','walk','weigh','hit']){
   const {bones,animation_length}=clips[client.animations[name]]
   for(let t=0;t<=animation_length;t+=.1)for(const pan of ['pan1','pan3']){
    const tilt=['heart','balance',pan].reduce((sum,bone)=>sum+roll(bones[bone]?.rotation,t),0)
    assert(Math.abs(tilt)<6,name+' tips '+pan+' by '+tilt)
   }
  }
 }
 if(id==='aeon_spindle'){
  const {initialize,pre_animation}=client.scripts
  assert.deepEqual(initialize.slice(2),['v.flip_time = 1.6;','v.flip_base = -180.0;','v.sand = 0.5;','v.flow = 1.0;'])
  assert.deepEqual(controllers[client.animations.state].states.ritual.on_entry.slice(1),
   ['v.flip_base = math.mod(v.flip_base + 180.0, 360.0);','v.flip_time = 0.0;'])
  assert(pre_animation[1].includes('math.min(1.6, v.flip_time + q.delta_time)'))
  assert(pre_animation[2].includes('112.5 * v.flip_time'))
  for(const clip of Object.values(clips))assert.deepEqual(clip.bones.glass.rotation,{'0.00':['-v.flip_angle',0,0]})
  // Run three minutes of inversions: the sand is never lost, never jumps and has run through before the next one.
  const vm=new Molang(),memory={},read=v=>vm.parse(String(v),{...memory,'query.delta_time':.05})
  const run=lines=>lines.forEach(line=>{const [,name,value]=line.match(/^v\.(\w+) = (.+);$/);memory['variable.'+name]=read(value)})
  run(initialize)
  let last
  for(let n=0;n<3600;n++){
   if(n%160===132){
    if(n>160)assert(Math.abs(memory['variable.sand']-.5)>.49,'the upper bulb still holds sand')
    run(controllers[client.animations.state].states.ritual.on_entry)
   }
   run(pre_animation.filter(line=>/^v\.(flip_|sand)/.test(line)))
   const size=['a_top','a_low','b_top','b_low','a_neck','b_neck','a_fall','b_fall'].map(b=>clips[client.animations.idle].bones[b].scale['0.00'].map(read))
   assert(size.flat().every(v=>v>=0&&v<=1+1e-9))
   const held=size.slice(0,4).map(v=>v[1]),above=Math.cos(memory['variable.flip_angle']*Math.PI/180)
   assert(Math.abs(held.reduce((a,b)=>a+b)-1)<1e-9)
   if(Math.abs(above)>.6)assert(above>0?held[1]+held[2]<1e-9:held[0]+held[3]<1e-9,'sand hangs from the upper cap')
   if(last)held.forEach((v,i)=>assert(Math.abs(v-last[i])<.2,'the sand jumps'))
   last=held
  }
  const invert=model.animations.find(a=>a.name===client.animations.invert)
  const keys=Object.values(invert.animators).find(a=>a.name==='glass').keyframes
  for(const frame of keys){
   const t=frame.time
   assert(Math.abs(Number(frame.data_points[0].x)-(112.5*t-28.64788976*Math.sin(225*t*Math.PI/180)))<.001)
  }
 }
 if(id==='archive_scribe')for(const clip of Object.values(clips))
  // The quill keeps its size and the book lies open and tilted at the start of every clip.
  {assert(!clip.bones.quill?.scale);assert.deepEqual(['page1','page3'].map(n=>Object.values(clip.bones[n].rotation)[0][2]),[12,-12])}
 if(id==='seraph_lens'){
  // The gaze stays inside the dial, both lids blink and all six wings fold before the lens.
  assert.equal(geo.bones.find(b=>b.name==='pupil').parent,'socket')
  for(const clip of Object.values(clips))for(const [x,y] of Object.values(clip.bones.socket?.position??{}))assert(Math.hypot(x,y)<1.5)
  for(const lid of ['lid_up','lid_low'])for(const key of ['idle','hit','death'])assert(clips[client.animations[key]].bones[lid],key+' '+lid)
  for(let i=0;i<6;i++)assert(Object.values(action['shutter'+i].rotation).some(v=>Math.hypot(...v)>45),'wing '+i+' stays open')
 }
 if(id==='seraph_lens')assert.equal(Object.keys(action).filter(k=>k.startsWith('shutter')).length,6)
 if(id==='brass_carillon'){
  assert.equal(Object.keys(action).filter(k=>k.startsWith('pipe')).length,7)
  // The posts and the roof never leave the case. The felt meets the lip of the bell at every strike.
  assert.equal(geo.bones.find(b=>b.name==='gable').parent,'heart')
  assert(Object.values(clips).every(clip=>!clip.bones.gable))
  assert(action.mallet1&&action.mallet3&&walk.foot1&&walk.foot3)
 }
 if(id==='archive_scribe')assert(action.page1&&action.page3&&action.quill&&action.codex&&action.leaf&&action.hand1)
 if(id==='vellum_hare'){
  // The courier hops with both feet together, and each long ear bends at its tip.
  const rise=Object.values(walk.heart.position).map(v=>v[1])
  assert(walk.foot1&&walk.foot3&&Math.max(...rise)-Math.min(...rise)>2)
  for(const n of [1,3])assert.equal(geo.bones.find(b=>b.name==='eartip'+n).parent,'ear'+n)
  // The almanac leaves the paws only in death.
  for(const [name,clip] of Object.entries(clips))if(name!==client.animations.death)assert(clip.bones.hand1&&clip.bones.hand3&&clip.bones.parcel,name+' lets go of the almanac')
 }
 if(id==='equinox_ray'){
  assert(walk.tail_mid&&walk.tail_end)
  assert.equal(Object.keys(walk).filter(k=>k.startsWith('fin')).length,8)
  // The beat starts at the shoulder and reaches the tip later.
  const crest=bone=>Object.entries(walk[bone].rotation).reduce((a,b)=>b[1][2]<a[1][2]?b:a)[0]
  assert(+crest('fin3_0')<+crest('fin3_2')&&+crest('fin3_2')<+crest('tip3'))
 }
 if(id==='zenith_keeper')assert(!geo.bones.find(b=>b.name==='staff').parent)
 if(spells[id]){
  const states=controllers[client.animations.state].states
  for(const [index,spell] of spells[id].entries()){
   assert.equal(states[spell.key].animations[0],spell.key)
   assert(states.idle.transitions[index+1][spell.key].endsWith('== '+(index+1)))
   const clip=clips[client.animations[spell.key]]
   if(['lance','trident'].includes(spell.key)){
    const tick=spell.hits[0]
    // The trunk stands still while the beam leaves the gem.
    for(let i=0;i<9;i++)for(const track of Object.values(clip.bones.heart))
     assert(value(track,(tick+i)/20,0).every(n=>Math.abs(n)<.05))
    emitSpell(spell,shapes(spell.key,4),tick,(effect,x,z,h,dx,dz,half)=>{
     if(!half)return
     assert(Math.abs(x-half*dx)<1e-6&&Math.abs(z-half*dz-gem.forward)<1e-6)
     assert.equal(h,gem.height)
    })
   }
   for(const tick of spell.hits)assert(clip.particle_effects[(tick/20).toFixed(2)].every(e=>e.effect===spell.key+'_cast'))
   for(const events of Object.values(clip.particle_effects))for(const {effect,locator} of events){
    assert(geo.bones.some(b=>b.locators?.[locator]))
    assert.equal(client.particle_effects[effect],'modelling:'+id+'_'+effect)
   }
  }
  for(const [k,{art,ticks}] of Object.entries(effects(id))){
   const fx=read('RP/particles/'+id+'_'+k+'.particle.json').particle_effect
   assert.equal(fx.description.identifier,'modelling:'+id+'_'+k)
   const texture=fx.description.basic_render_parameters.texture
   assert.equal(texture,'textures/particle/'+id+'_'+art)
   const {width,height,data}=PNG.sync.read(Buffer.from(zip['RP/'+texture+'.png']))
   const {uv}=fx.components['minecraft:particle_appearance_billboard']
   assert.deepEqual([uv.texture_width,uv.texture_height],[width,height])
   const count=width/height
   assert.equal(uv.flipbook.max_frame,count)
   assert.equal(uv.flipbook.frames_per_second,count/((ticks??count)/20))
   if(!ticks||k.endsWith('_charge')){
    gif('fx-'+art,count)
    for(let i=0;i<count;i++){
     let ink=0
     for(let y=0;y<height;y++)for(let x=0;x<height;x++)
      if(data[4*(width*y+i*height+x)+3])ink++
     assert(ink>0&&ink<height*height,art)
    }
   }
  }
 }
 const rotor=rotors[id]
 if(rotor){
  const states=controllers[client.animations.state].states
  assert.equal(client.scripts.pre_animation[0],'v.phase = math.mod(v.phase + q.delta_time * v.rate, 360.0);')
  let phase=0,wraps=0
  for(const key of ['idle','walk','ritual','hit','walk','idle']){
   const state=states[key],name=client.animations[state.animations[0]],clip=clips[name]
   assert.equal(state.on_entry[0],'v.rate = '+rate(key)+';')
   assert.deepEqual(clip.bones[rotor.bone].rotation,{'0.00':angle(rotor,'v.phase')})
   const project=model.animations.find(a=>a.name===name)
   const frames=Object.values(project.animators).find(a=>a.name===rotor.bone).keyframes
   let last=-1
   for(const frame of frames){
    const value=Number(frame.data_points[0]['xyz'[rotor.axis]])*-rotor.sign
    assert(value>last&&Math.abs(value-rate(key)*frame.time)<1e-5)
    last=value
   }
   if(clip.loop===true)assert.equal(last,360)
   for(let n=0;n<clip.animation_length*20;n++){
    const next=(phase+rate(key)/20)%360
    if(next<phase)wraps++
    assert.equal((next-phase+360)%360,rate(key)/20)
    phase=next
   }
  }
  assert(wraps>=4)
  // The rotor slows to a stop during the death clip.
  assert.equal(states.death.on_entry[0],'v.rate_drop = v.rate / '+settle+';')
  assert(client.scripts.pre_animation.includes('v.rate = math.max(0.0, v.rate - q.delta_time * v.rate_drop);'))
  const name=client.animations.death
  const frames=Object.values(model.animations.find(a=>a.name===name).animators).find(a=>a.name===rotor.bone).keyframes
  for(const frame of frames){
   const value=Number(frame.data_points[0]['xyz'[rotor.axis]])*-rotor.sign
   assert(Math.abs(value-turned('death',frame.time))<1e-5)
  }
  assert(Math.abs(turned('death',fall.animation_length)-rate('death')*settle/2)<1e-9)
 }
 if(id==='vigil_cantor'){
  // Four equal dials face outward and the turning crown stays clear of the candle at every angle.
  const crown=geo.bones.find(b=>b.name==='crown'),head=geo.bones.find(b=>b.name==='mask')
  assert.equal(crown.parent,'mask')
  const middle=c=>c.origin.map((v,i)=>v+c.size[i]/2),dials=[[0,-1],[1,0],[0,1],[-1,0]].map(([dx,dz])=>
   crown.cubes.filter(c=>{const [x,,z]=middle(c);return Math.abs(x*dz-z*dx)<1e-6&&x*dx+z*dz>0&&c.rotation?.some(v=>Math.abs(v)===45)}).map(c=>[...c.size].sort().join()).sort())
  for(const dial of dials){assert.equal(dial.length,2);assert.deepEqual(dial,dials[0])}
  const span=c=>corners(c).map(([x,,z])=>Math.hypot(x,z))
  const low=Math.min(...crown.cubes.flatMap(corners).map(v=>v[1]))
  const candle=Math.max(...head.cubes.filter(c=>Math.max(...corners(c).map(v=>v[1]))>low).flatMap(span))
  assert(Math.min(...crown.cubes.map(c=>Math.hypot(middle(c)[0],middle(c)[2])-Math.min(...c.size)/2))>candle+.5)
  const tracks=clips[client.animations.idle].bones
  for(const clip of Object.values(clips))for(const {alias} of flames)assert.deepEqual(clip.bones[alias],tracks[alias])
  const visibility=read('RP/render_controllers/'+id+'.json').render_controllers[client.render_controllers[0]].part_visibility
  assert.equal(visibility.length,36)
  assert(controllers[client.animations.state].states.death.on_entry.includes('v.dying_at = q.life_time;'))
  assert(!client.animations.fire)
  for(const {alias,bone} of flames){
   assert.equal(geo.bones.find(b=>b.name===alias).parent,bone)
   assert.equal(tracks[alias].relative_to.rotation,'entity')
   assert(geo.bones.find(b=>b.name===alias+'_frame_0').cubes[0].uv.north.uv_size.every(v=>v>0),alias+' burns upside down')
   for(let i=0;i<12;i++){
    const name=alias+'_frame_'+i
    const frame=geo.bones.find(b=>b.name===name)
    assert.equal(frame.parent,alias)
    const face=frame.cubes[0]
    assert.equal(face.size[2],0)
    assert(face.uv.north&&face.uv.south)
    assert(visibility.some(v=>v[name]?.endsWith('== '+i)&&v[name].includes('q.life_time - v.dying_at < ')))
   }
  }
  assert.deepEqual(zip['RP/textures/particle/vigil_cantor_lance.png'],all['RP/textures/particle/zenith_keeper_lance.png'])
  for(const k of ['wick','ember'])gif(k,24)
 }
 console.log('PASS',id,names.size,'bones')
}
// Blocks and items: exports match the archives, atlases resolve and previews exist.
{
 const {blocks}=await import('./blocks.mjs')
 const {items}=await import('./items.mjs')
 const json=(zip,key)=>JSON.parse(Buffer.from(zip[key]))
 const terrain=json(all,'RP/textures/terrain_texture.json').texture_data,atlas=json(all,'RP/textures/item_texture.json').texture_data
 const lang=Buffer.from(all['RP/texts/en_US.lang']).toString()
 for(const {id,title,light,solid} of blocks){
  const zip=pack(id+'/'+id)
  for(const [key,bytes] of Object.entries(zip)){
   assert(fs.readFileSync(id+'/'+key).equals(bytes),key)
   if(!key.endsWith('manifest.json')&&!key.includes('/texts/')&&!key.endsWith('terrain_texture.json'))assert.deepEqual(bytes,all[key],key)
  }
  const block=json(zip,'BP/blocks/'+id+'.json')['minecraft:block'],c=block.components
  assert.equal(block.description.identifier,'modelling:'+id)
  assert.equal(c['minecraft:material_instances']['*'].texture,'modelling_'+id)
  assert.equal(terrain['modelling_'+id].textures,'textures/blocks/'+id)
  assert.equal(c['minecraft:light_emission'],light)
  assert.deepEqual(c['minecraft:collision_box'],solid)
  assert(lang.includes('tile.modelling:'+id+'.name='+title))
  const geo=json(zip,'RP/models/blocks/'+id+'.geo.json')['minecraft:geometry'][0]
  assert.equal(c['minecraft:geometry'],geo.description.identifier)
  assert.equal(geo.bones.length,1)
  const tex=PNG.sync.read(Buffer.from(zip['RP/textures/blocks/'+id+'.png']))
  const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel'))
  assert.deepEqual(PNG.sync.read(Buffer.from(model.textures[0].source.split(',')[1],'base64')).data,tex.data)
  assert.deepEqual([geo.description.texture_width,geo.description.texture_height],[tex.width,tex.height])
  for(const {origin,size:[w,h,d],uv:[u,v],inflate=0} of geo.bones[0].cubes){
   assert(u+2*(w+d)<=tex.width&&v+h+d<=tex.height)
   // Every block stays inside its own cell.
   assert(origin.every((o,i)=>o-inflate>=(i===1?0:-8)-1e-6&&o+[w,h,d][i]+inflate<=(i===1?16:8)+1e-6),id)
  }
  for(const k of ['3d','front','back','left','right','top','bottom','texture','icon'])assert(fs.existsSync(id+'/previews/'+id+'-'+k+'.png'),k)
  console.log('PASS',id,'block')
 }
 for(const {id,title,kind,stack,category} of items){
  const zip=pack(id+'/'+id)
  for(const [key,bytes] of Object.entries(zip)){
   assert(fs.readFileSync(id+'/'+key).equals(bytes),key)
   if(!key.endsWith('manifest.json')&&!key.includes('/texts/')&&!key.endsWith('item_texture.json'))assert.deepEqual(bytes,all[key],key)
  }
  const item=json(zip,'BP/items/'+id+'.json')['minecraft:item'],c=item.components
  assert.equal(item.description.identifier,'modelling:'+id)
  assert.equal(item.description.menu_category.category,category)
  assert.equal(c['minecraft:icon'],'modelling_'+id)
  assert.equal(atlas['modelling_'+id].textures,'textures/items/'+id)
  assert.equal(c['minecraft:max_stack_size'],stack)
  assert(lang.includes('item.modelling:'+id+'.name='+title))
  if(kind==='drink')assert(c['minecraft:food'].can_always_eat&&c['minecraft:use_animation']==='drink'&&c['minecraft:use_modifiers'].use_duration>0)
  if(kind==='trinket')assert(c['minecraft:hand_equipped']&&stack===1)
  const icon=PNG.sync.read(Buffer.from(zip['RP/textures/items/'+id+'.png']))
  assert.deepEqual([icon.width,icon.height],[16,16])
  let opaque=0
  for(let i=3;i<icon.data.length;i+=4){assert([0,255].includes(icon.data[i]));if(icon.data[i])opaque++}
  assert(opaque>60&&opaque<256,id)
  const big=PNG.sync.read(fs.readFileSync(id+'/previews/'+id+'-icon.png'))
  assert.equal(big.width,256)
  // The held model: attachable -> geometry, texture, hold pose and the hand binding.
  const held=json(zip,'RP/attachables/'+id+'.json')['minecraft:attachable'].description
  assert.equal(held.identifier,'modelling:'+id)
  assert.deepEqual(held.materials,{default:'entity_alphatest',enchanted:'entity_alphatest_glint'})
  assert.deepEqual(held.textures,{default:'textures/entity/'+id,enchanted:'textures/misc/enchanted_item_glint'})
  assert.deepEqual(held.render_controllers,['controller.render.item_default'])
  assert.deepEqual(held.scripts.animate,['hold'])
  const geo=json(zip,'RP/models/entity/'+id+'.geo.json')['minecraft:geometry'][0]
  assert.equal(held.geometry.default,geo.description.identifier)
  assert.equal(geo.description.identifier,'geometry.modelling.'+id)
  const [root,...rest]=geo.bones
  assert.deepEqual([root.name,root.binding,root.parent],['grip_root','q.item_slot_to_bone_name(c.item_slot)',undefined])
  const names=new Set([root.name])
  for(const b of rest){assert(names.has(b.parent),b.name);assert(!b.binding);names.add(b.name)}
  const clip=json(zip,'RP/animations/'+id+'.animation.json').animations[held.animations.hold]
  assert.equal(held.animations.hold,'animation.modelling.'+id+'.hold')
  assert.deepEqual(Object.keys(clip.bones),['grip_root'])
  for(const track of Object.values(clip.bones.grip_root)){
   assert.equal(track.length,3)
   for(const v of track)assert.match(v,/^c\.is_first_person \? -?[\d.]+ : -?[\d.]+$/)
  }
  const tex=PNG.sync.read(Buffer.from(zip['RP/textures/entity/'+id+'.png']))
  assert.deepEqual([geo.description.texture_width,geo.description.texture_height],[tex.width,tex.height])
  const model=JSON.parse(fs.readFileSync(id+'/'+id+'.bbmodel'))
  assert.deepEqual(PNG.sync.read(Buffer.from(model.textures[0].source.split(',')[1],'base64')).data,tex.data)
  assert.equal(model.outliner[0].bedrock_binding,root.binding)
  const cubes=rest.flatMap(b=>b.cubes),pixels=new Map()
  assert(cubes.length>=5)
  for(const {size:[w,h,d],uv:[u,v]} of cubes){
   assert(u>=0&&v>=0&&u+2*(w+d)<=tex.width&&v+h+d<=tex.height)
   const tile=[w,h,d,u,v].join()
   for(let y=v;y<v+h+d;y++)for(let x=u;x<u+2*(w+d);x++){
    const k=y*tex.width+x
    if(pixels.has(k))assert.equal(pixels.get(k),tile)
    pixels.set(k,tile)
   }
  }
  // Hand-held scale: between 4 and 14 units tall before inflation, with the grip inside the reach of the model.
  const low=Math.min(...cubes.map(c=>c.origin[1])),high=Math.max(...cubes.map(c=>c.origin[1]+c.size[1]))
  assert(high-low>=4&&high-low<=15.5,id+' height '+(high-low))
  assert(low<=0&&high>=0,id+' grip outside the model')
  for(const k of ['3d','front','back','left','right','top','bottom','texture','icon','hold-first','hold-third'])assert(fs.existsSync(id+'/previews/'+id+'-'+k+'.png'),k)
  console.log('PASS',id,'item')
 }
}
