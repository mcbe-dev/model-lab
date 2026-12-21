// Validates the racing karts: packs, rig, texture, clips, controllers, behavior and previews.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {unzipSync} from 'fflate'
import {PNG} from 'pngjs'
import {GifReader} from 'omggif'
import {gifTicks} from '../_motion/gif-ticks.mjs'
import {conflicts} from '../_build/depth.mjs'
import {clearance} from './spacing.mjs'
import {editorArt} from './material.mjs'
import {karts,clips,actions,spinning,clipPose,driftSteer} from './karts.mjs'
import {thrustAliases,thrustEvents,driveEvents,vanillaAliases} from './kart-thrust.mjs'
import {products} from './models.mjs'
import {review} from './kart-motion.mjs'
import {boneMatrices} from './kart-render.mjs'
process.chdir(import.meta.dirname)
const zip=f=>unzipSync(fs.readFileSync(f)),json=f=>JSON.parse(fs.readFileSync(f))
const bundle=zip('void_hollow.mcaddon')
const deploy=/^(booster|flame_|nitro_|hatch|orb|flag|cloth)/
// The wheels and tool can animate while the chassis stays planted.
for(const id of ['geode_auger','duskmoss_mower']){
 const {machine}=products.find(p=>p.id===id)
 const clips=json(id+'/RP/animations/'+id+'.animation.json').animations
 for(const action of ['idle','walk','run']){
  const rest=machine.pose(action,0).body
  for(let i=0;i<=20;i++)assert.deepEqual(machine.pose(action,i/20).body,rest,id+' steady '+action)
  const tracks=clips['animation.modelling.'+id+'.'+action].bones.body
  for(const channel of ['position','rotation'])assert(Object.values(tracks[channel]).every(p=>p.every((v,i)=>v===rest[channel][i])),id+' exported '+action)
 }
}
for(const k of karts){
 const {id}=k,r=id+'/',a=zip(r+id+'.mcaddon'),project=json(r+id+'.bbmodel')
 for(const [key,b] of Object.entries(a)){
  assert.deepEqual(fs.readFileSync(r+key),Buffer.from(b),key)
  if(!key.includes('manifest')&&!key.includes('texts/'))assert.deepEqual(bundle[key],b,key)
 }
 for(const side of ['BP','RP'])assert(Buffer.from(bundle[side+'/texts/en_US.lang']).toString().includes('entity.modelling:'+id+'.name='+k.title))
 // Rig and texture.
 const g=json(r+'RP/models/entity/'+id+'.geo.json')['minecraft:geometry'][0]
 const tex=PNG.sync.read(fs.readFileSync(r+'RP/textures/entity/'+id+'.png'))
 assert.deepEqual([tex.width,tex.height],[g.description.texture_width,g.description.texture_height])
 assert.deepEqual(editorArt(tex).data,PNG.sync.read(Buffer.from(project.textures[0].source.split(',')[1],'base64')).data)
 assert(g.bones.every(b=>/^\w+$/.test(b.name)&&(!b.parent||g.bones.some(p=>p.name===b.parent))))
 for(const part of ['root','body','rotor','booster','flame_b','nitro_l','nitro_r','hatch','orb','flag','cloth',...Object.keys(spinning(k))])assert(g.bones.some(b=>b.name===part),id+' '+part)
 const cubes=g.bones.flatMap(b=>b.cubes)
 assert.equal(cubes.length,project.elements.filter(e=>e.type==='cube').length)
 const used=new Map()
 for(const c of cubes){
  const {size:[w,h,d],uv:[u,v]}=c
  assert(c.size.every(Number.isInteger),id+' whole-number box sizes')
  assert(u>=0&&v>=0&&u+2*(w+d)<=tex.width&&v+h+d<=tex.height,id+' UV bounds')
  const key=[u,v,w,h,d].join(',')
  for(let j=v;j<v+h+d;j++)for(let i=u;i<u+2*(w+d);i++){
   const addr=j*tex.width+i
   if(used.has(addr))assert.equal(used.get(addr),key,id+' shared UV')
   used.set(addr,key)
  }
  if(c.rotation)assert.deepEqual(c.pivot,c.origin.map((o,i)=>+(o+c.size[i]/2).toFixed(3)))
 }
 const solid=g.bones.filter(b=>!deploy.test(b.name)).flatMap(b=>b.cubes)
 assert.deepEqual(conflicts(solid,clearance(id)-.01),[],id+' overlapping faces')
 // Clips: every clip is exported, editable and previewed at full length.
 const pack=json(r+'RP/animations/'+id+'.animation.json').animations
 const client=json(r+'RP/entity/'+id+'.entity.json')['minecraft:client_entity'].description
 const controllers=json(r+'RP/animation_controllers/'+id+'.json').animation_controllers
 assert.deepEqual(client.particle_effects,{...thrustAliases,...vanillaAliases})
 assert(!g.bones.some(b=>/^(puff$|smoke_|spark_)/.test(b.name)),id+' contains legacy dust meshes')
 if(id==='geode_buggy'){
  const body=g.bones.find(b=>b.name==='body').cubes
  assert(body.some(c=>String(c.origin)==='-4,7,1'&&String(c.size)==='8,2,6'),'seat bottom missing')
  assert(body.some(c=>String(c.origin)==='-4.5,9,7'&&String(c.size)==='9,9,2'),'seat back missing')
  assert(!body.some(c=>c.origin[1]>=19),'old roll cage caps or overhead bars remain')
  assert(!body.some(c=>c.size[0]===1&&c.size[1]>=12&&c.size[2]===1),'old roll cage uprights remain')
 }
 const bearings=k.bike?['fork']:['steer_r','steer_l']
 for(const s of [-1,1]){
  const turn=clipPose(k,'steer',.9+.9*s),frames=boneMatrices(g.bones,turn)
  for(const part of bearings)assert(Math.sign(-frames[part][2])===-s,id+' actual wheel yaw has wrong sign: '+part)
  if(!k.bike){
   assert(Math.sign(frames.helm[1])===-s,id+' control wheel has wrong sign')
   const [inward,outward]=s>0?bearings:bearings.toReversed()
   assert(Math.abs(turn[inward].rotation[1])>Math.abs(turn[outward].rotation[1]),id+' outside wheel exceeds inside yaw')
  }else assert(Math.sign(frames.lean[1])===-s,id+' cycle leans out of steering input')
  assert(Math.sign(clipPose(k,'drift',.45+.45*s).root.rotation[1])===s,id+' drift yaw sign')
  const opposite=clipPose(k,'steer',.9+.9*driftSteer(.55*s,s))
  for(const part of bearings)assert(Math.sign(opposite[part].rotation[1])===-s,id+' drift must counter-steer')
  if(!k.bike)assert(Math.sign(opposite.helm.rotation[2])===s,id+' control wheel must counter-steer')
 }
 const locators=Object.fromEntries(g.bones.flatMap(b=>Object.entries(b.locators??{})))
 for(const [name,pos] of Object.entries(locators)){
  const locator=project.elements.find(e=>e.type==='locator'&&e.name===name)
  assert.deepEqual(locator?.position,[-pos[0]||0,pos[1],pos[2]])
 }
 for(const [alias,identifier] of Object.entries(thrustAliases)){
  const file='RP/particles/'+identifier.split(':')[1]+'.particle.json'
  const def=json(r+file).particle_effect
  assert.equal(def.description.identifier,identifier)
  const {material,texture}=def.description.basic_render_parameters
  assert.equal(material,'particles_blend')
  const im=PNG.sync.read(fs.readFileSync(r+'RP/'+texture+'.png'))
  const alpha=new Set(Array.from({length:im.width*im.height},(_,i)=>im.data[i*4+3]))
  assert(alpha.has(0)&&[...alpha].some(v=>v>0&&v<255))
  assert.equal(alpha.has(255),alias.endsWith('_plume'))
  if(alias.endsWith('_plume'))assert.match(def.components['minecraft:particle_appearance_tinting'].color[3],/particle_lifetime - 0\.68\) \/ 0\.32/)
 }
 assert.equal(project.animations.length,Object.keys(clips).length)
 for(const [clip,c] of Object.entries(clips)){
  const name='animation.modelling.'+id+'.'+clip,out=pack[name],edit=project.animations.find(x=>x.name===name)
  assert(out&&edit,name)
  assert.equal(client.animations[clip],name)
  assert.equal(out.animation_length,c.length);assert.equal(edit.length,c.length)
  assert.equal(out.loop,c.loop?true:'hold_on_last_frame')
  if(c.base){
   for(let i=0;i<=c.length*20;i++)assert.deepEqual(clipPose(k,clip,i/20),{},id+' stable '+clip)
   assert(!out.bones.body,'exported base loop shakes '+name)
  }
  const effects={...thrustEvents(clip),...driveEvents(k,clip)}
  if(Object.keys(effects).length){
   assert.deepEqual(out.particle_effects,effects)
   const expected=Object.entries(effects).flatMap(([t,list])=>list.map(({effect,locator,pre_effect_script})=>[+t,effect,locator,pre_effect_script??'']))
   assert(expected.every(([t,effect,locator])=>t>0&&t<c.length&&locators[locator]&&client.particle_effects[effect]))
   assert.deepEqual(edit.animators.effects.keyframes.map(({time,data_points:[{effect,locator,script}]})=>[time,effect,locator,script]),expected)
   if(clip==='boost'||clip==='nitro')assert(!Object.keys(out.bones).some(b=>b.startsWith('flame_')),name+' exposed a legacy flame cube')
  }else assert(!out.particle_effects,name+' emitted outside an effect clip')
  if(c.layer==='time')assert.equal(out.anim_time_update,c.time)
  // Only the base loops turn the wheels and the fan, so stacked clips never add turns.
  for(const part of Object.keys(spinning(k))){
   const rot=out.bones[part]?.rotation
   if(c.base)assert.match(JSON.stringify(rot),new RegExp('v\\.spin_'+part),name)
   else assert(!rot,name+' '+part)
  }
  if(c.loop)for(const [bone,channels] of Object.entries(out.bones))for(const [channel,track] of Object.entries(channels)){
   if(typeof track['0.00']?.[0]==='string'||track['0.00']?.some?.(v=>typeof v==='string'))continue
   assert.deepEqual(track['0.00'],track[c.length.toFixed(2)],name+' '+bone+' '+channel+' loops')
  }
  const gif=new GifReader(fs.readFileSync(r+'previews/'+id+'-'+clip+'.gif'))
  assert.equal(gifTicks(gif,Math.round(c.length*20)).length,Math.round(c.length*20))
 }
 for(const key of client.scripts.animate)assert(typeof key==='string'?client.animations[key]:client.animations[Object.keys(key)[0]])
 assert.deepEqual(Object.keys(controllers[client.animations.action].states).sort(),['none',...actions].sort())
 assert.deepEqual(controllers[client.animations.tire_fx].states.on,{animations:['drift_fx'],transitions:[{off:'!v.drifting'}]})
 assert(client.scripts.animate.includes('drift')&&client.scripts.animate.includes('tire_fx'))
 assert(!client.scripts.animate.includes('drift_fx'),'dust must not be an always-active clip')
 for(const state of Object.values({...controllers[client.animations.motion].states,...controllers[client.animations.action].states}))if(state.blend_transition)assert.equal(state.blend_via_shortest_path,true)
 // Behavior: a rideable, player-steered kart with timed actions and speed groups.
 const bp=json(r+'BP/entities/'+id+'.json')['minecraft:entity']
 assert.equal(bp.description.identifier,client.identifier)
 assert.equal(bp.components['minecraft:rideable'].seat_count,1)
 assert(bp.components['minecraft:input_ground_controlled'])
 assert.deepEqual(bp.description.properties['modelling:action'].values,['none',...actions])
 for(const action of actions){
  assert(bp.events['modelling:'+action],action)
  assert.equal(bp.component_groups['modelling:'+action+'_timer']['minecraft:timer'].time,+(clips[action].length-.1).toFixed(2))
 }
 assert(bp.component_groups['modelling:nitro']['minecraft:movement'].value>bp.component_groups['modelling:boost']['minecraft:movement'].value)
 for(const label of ['3d','night','front','back','left','right','top','bottom','texture','icon'])PNG.sync.read(fs.readFileSync(r+'previews/'+id+'-'+label+'.png'))
 PNG.sync.read(fs.readFileSync(r+id+'.png'))
 assert(fs.readFileSync(r+'README.md','utf8').includes('](previews/'+id+'-all.gif)'))
 // Motion review: no parts cutting into each other, nothing in the floor, clean ends.
 assert.deepEqual(review(k),[],id+' motion review')
 console.log('PASS',id,cubes.length,'cubes',Object.keys(clips).length,'clips')
}
