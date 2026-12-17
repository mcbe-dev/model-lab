import {simulate} from './dust-preview.mjs'
import {composite,single,route,hits,duration} from './playback.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {unzipSync} from 'fflate'
import {GifReader} from 'omggif'
import {PNG} from 'pngjs'
process.chdir(import.meta.dirname)
const read=f=>JSON.parse(fs.readFileSync(f)),m=read('void_watcher.bbmodel')
const g=read('RP/models/entity/void_watcher.geo.json')['minecraft:geometry'][0]
const client=read('RP/entity/void_watcher.entity.json')['minecraft:client_entity'].description
const bp=read('BP/entities/void_watcher.json')['minecraft:entity']
const clips=read('RP/animations/void_watcher.animation.json').animations
const ctl=read('RP/animation_controllers/void_watcher.json').animation_controllers[client.animations.state]
assert.equal(client.identifier,bp.description.identifier)
assert.equal(client.geometry.default,g.description.identifier)
assert.equal(ctl.initial_state,'idle')
assert.equal(bp.component_groups['modelling:charge']['minecraft:timer'].time,clips[client.animations.attack].animation_length)
assert.deepEqual(Buffer.from(m.textures[0].source.split(',')[1],'base64'),fs.readFileSync('RP/'+client.textures.default+'.png'))
const pack=unzipSync(fs.readFileSync('void_watcher.mcaddon'))
for(const [file,bytes] of Object.entries(pack)){
 assert.deepEqual(Buffer.from(bytes),fs.readFileSync(file))
 if(file.endsWith('.json'))read(file)
}
assert.equal(read('BP/manifest.json').dependencies[0].uuid,read('RP/manifest.json').header.uuid)
assert.equal(g.bones.flatMap(b=>b.cubes).length,m.elements.filter(e=>e.type==="cube").length)
for(const bone of g.bones)for(const [index,cube] of bone.cubes.entries()){
 const group=m.outliner.find(x=>x.name===bone.name),e=m.elements.find(el=>el.uuid===group.children[index])
 const {origin:[x,y,z],size:[w,h,d],uv:[u,v]}=cube
 assert.deepEqual(e.from,[-x-w,y,z])
 assert.deepEqual(e.to,[-x,y+h,z+d])
 assert.deepEqual(e.uv_offset,[u,v])
 assert(u>=0&&v>=0&&u+2*(w+d)<=64&&v+d+h<=64)
}
const sheet=new PNG({width:960,height:960})
for(const type of ['idle','attack','hit','death','sequence']){
 const clip=type==='sequence'?{animation_length:duration,bones:{}}:clips[client.animations[type]],edit=m.animations.find(a=>a.name===client.animations[type])
 if(type!=='sequence'){
  assert(edit)
  assert.equal(clip.animation_length,edit.length)
  assert.equal(clip.loop===true?'loop':clip.loop?'hold':'once',edit.loop)
 }else assert.equal(type,'sequence')
 for(const [name,channels] of Object.entries(clip.bones)){
  const keys=edit.animators[m.outliner.find(g=>g.name===name).uuid].keyframes
  for(const [channel,track] of Object.entries(channels)){
   if(clip.loop===true)assert.deepEqual(Object.values(track)[0],Object.values(track).at(-1))
   for(const [time,v] of Object.entries(track)){
    const p=keys.find(k=>k.channel===channel&&k.time===Number(time)).data_points[0]
    assert.deepEqual([+p.x,+p.y,+p.z],v)
   }
  }
 }
 const gif=new GifReader(fs.readFileSync('previews/void_watcher-'+type+'.gif'))
 assert.equal(gif.numFrames(),20*clip.animation_length)
 const data=Buffer.alloc(gif.width*gif.height*4)
 for(let i=0;i<gif.numFrames();i++){
  assert.equal(gif.frameInfo(i).delay,5)
  gif.decodeAndBlitFrameRGBA(i,data)
  const frames={attack:[9,19,29,39,42,46],hit:[0,2,7],death:[3,8,11,13,15,17],sequence:[23,24,25,40,79,80,81,111,112]}
  const j=Object.values(frames).flatMap((list,k)=>list.map(n=>Object.keys(frames)[k]+'-'+n)).indexOf(type+'-'+i)
  if(process.argv.includes('--sheet')&&j>=0)for(let y=0;y<160;y++)for(let x=0;x<240;x++){
   const dx=120-(gif.width/gif.height*80)
   if(x<dx||x>=240-dx)continue
   const dst=((y+160*Math.floor(j/4))*960+x+j%4*240)*4
   const src=(Math.floor(y/160*gif.height)*gif.width+Math.floor((x-dx)/160*gif.height))*4
   sheet.data.writeUInt32BE(data.readUInt32BE(src),dst)
  }
 }
 console.log(type,gif.numFrames(),'frames',clip.animation_length,'seconds')
}
if(process.argv.includes('--sheet'))fs.writeFileSync('review.png',PNG.sync.write(sheet))
console.log('PASS',g.bones.length,'bones, embedded texture, UVs, animation channels, pack files and decoded GIFs')

// Check pose continuity from both sides of each controller switch.
const states=ctl.states
assert.deepEqual(states.idle.transitions.map(Object.keys),[['death'],['attack']])
assert.deepEqual(states.attack.transitions.map(Object.keys),[['death'],['idle']])
assert(!states.death.transitions)
assert.equal(clips[client.animations.death].loop,'hold_on_last_frame')
const boltAt=t=>single('attack',t).bolt
for(let i=0;i<=9;i++)assert.equal(boltAt(i/20).scale[0],0)
for(let i=10;i<=39;i++)assert(boltAt(i/20).scale[0]>boltAt((i-1)/20).scale[0])
assert.equal(boltAt(1.95).scale[0],1.75)
assert(boltAt(2.05).position[2]<boltAt(1.95).position[2]-5)
for(const b of Object.values(single('death',.95)))assert.equal(b.scale[0],0)
let boundaries=0,maxStep=0,maxTurn=0
function compare(a,b,epsilon=false){
 for(const name of Object.keys(a)){
  if(name==='bolt')continue
  for(const key of ['position','rotation','scale']){
   const delta=Math.hypot(...a[name][key].map((x,i)=>x-b[name][key][i]))
   assert(Number.isFinite(delta))
   if(epsilon)assert(delta<.001,name+' '+key+' discontinuity '+delta)
   else if(key==='position')maxStep=Math.max(maxStep,delta)
   else if(key==='rotation')maxTurn=Math.max(maxTurn,delta)
  }
 }
}
function verify(events,impacts,times){
 for(const t of times){
  const pose=x=>composite(x,events,impacts)
  compare(pose(t-1e-7),pose(t+1e-7),true)
  compare(pose(t-.05),pose(t))
  compare(pose(t),pose(t+.05))
  boundaries++
 }
}
verify(route,hits,[1.2,1.4,1.95,2.55,4,4.25,4.55,5.15,5.6,5.8,6.55])
for(let i=1;i<=16;i++){
 const start=i/4
 verify([[0,'idle'],[start,'attack'],[start+2.8,'idle']],[],[start,start+.2,start+2.8,start+3.05])
 verify([[0,'idle'],[start,'death']],[start-.1],[start,start+.1,start+.2])
}
for(const at of [.05,.45,1.35,1.95,2.1,2.6]){
 const t=1+at
 verify([[0,'idle'],[1,'attack'],[t,'death']],[t-.1],[t,t+.1,t+.25])
}
console.log('Controller samples',boundaries,'max adjacent 50ms core/satellite motion',maxStep.toFixed(2),'units',maxTurn.toFixed(2),'degrees')
assert(maxStep<8&&maxTurn<45)

for(const b of Object.values(single('hit',.6))){
  assert.deepEqual(b.position,[0,0,0])
  assert.deepEqual(b.rotation,[0,0,0])
}
const editor=unzipSync(fs.readFileSync('void_watcher-blockbench.zip'))
assert.deepEqual(Buffer.from(editor['void_watcher.bbmodel']),fs.readFileSync('void_watcher.bbmodel'))
assert.equal(g.bones.length,6)
assert.equal(g.bones.flatMap(b=>b.cubes).length,9)
const core=g.bones.find(b=>b.name==='core')
const aliases=new Set()
let events=0
for(const animation of m.animations){
 const exported=clips[animation.name]
 assert(!Object.keys(exported.bones).some(b=>b.startsWith('mote_')))
 const keys=animation.animators.effects.keyframes
 assert.equal(keys.length,Object.keys(exported.particle_effects).length)
 for(const {channel,time,data_points:[{locator,effect,file}]} of keys){
  assert.equal(channel,'particle')
  assert(time>=0&&time<animation.length)
  assert.deepEqual(exported.particle_effects[time.toFixed(2)],{locator,effect})
  const loc=m.elements.find(e=>e.name===locator&&e.type==='locator')
  assert(m.outliner.find(b=>b.name==='core').children.includes(loc.uuid))
  assert.deepEqual(loc.position,core.locators[locator])
  const {description,components}=read(file).particle_effect
  assert.equal(description.identifier,client.particle_effects[effect])
  for(const p of [file,'RP/'+description.basic_render_parameters.texture+'.png']){
   assert.deepEqual(Buffer.from(pack[p]),fs.readFileSync(p))
   assert.deepEqual(Buffer.from(editor[p]),fs.readFileSync(p))
  }
  const frames=simulate(effect,events++)
  assert.equal(frames[0].length,components['minecraft:emitter_rate_instant'].num_particles)
  assert(frames.length>1&&frames.length<20)
  const radius=row=>row.reduce((sum,p)=>sum+Math.hypot(...p.xyz),0)/row.length
  assert.equal(radius(frames.at(-1))<radius(frames[0]),effect==='dust_focus')
  assert(frames.flat().every(p=>p.half>0&&p.alpha>=0&&p.alpha<=1))
  assert(frames.at(-1)[0].alpha<frames[0][0].alpha)
  aliases.add(effect)
 }
}
assert.equal(aliases.size,5)
console.log('PASS',events,'particle keyframes, two locators, five Wintersky simulations and editor archive')
