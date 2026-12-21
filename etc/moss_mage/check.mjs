import {gifTicks} from '../../_motion/gif-ticks.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {unzipSync} from 'fflate'
import {PNG} from 'pngjs'
import {GifReader} from 'omggif'
import {clips,single} from './playback.mjs'
process.chdir(import.meta.dirname)
const read=f=>fs.readFileSync(f),json=f=>JSON.parse(read(f))
const archive=unzipSync(read('moss_mage.mcaddon'))
for(const [f,data] of Object.entries(archive)){
 assert.deepEqual(Buffer.from(data),read(f))
 if(f.endsWith('.json'))json(f)
}
assert.equal(json('BP/manifest.json').dependencies[0].uuid,json('RP/manifest.json').header.uuid)
const client=json('RP/entity/moss_mage.entity.json')['minecraft:client_entity'].description
assert.equal(client.identifier,json('BP/entities/moss_mage.json')['minecraft:entity'].description.identifier)
const model=json('moss_mage.bbmodel'),geo=json('RP/models/entity/moss_mage.geo.json')['minecraft:geometry'][0]
assert.equal(geo.description.identifier,client.geometry.default)
assert.deepEqual(Buffer.from(model.textures[0].source.split(',')[1],'base64'),read('RP/'+client.textures.default+'.png'))
const atlas=PNG.sync.read(read('RP/'+client.textures.default+'.png'))
assert.equal(atlas.width,geo.description.texture_width)
assert.equal(atlas.height,geo.description.texture_height)
for(const b of geo.bones)for(const {uv:[u,v],size:[w,h,d]} of b.cubes){
 for(let y=0;y<h+d;y++)for(let x=0;x<2*(w+d);x++){
  if(y<d&&(x<d||x>=d+2*w))continue
  assert.equal(atlas.data[4*((v+y)*atlas.width+u+x)+3],255,b.name)
 }
}
for(const pack of ['RP','BP'])assert.deepEqual(read(pack+'/pack_icon.png'),read('moss_mage.png'))
assert.deepEqual(model.animations.map(a=>a.name),Object.keys(clips).map(k=>client.animations[k]))
const gallery=new PNG({width:640,height:160})
for(const [key,clip] of Object.entries(clips)){
 for(const bone in clip.bones)assert(geo.bones.some(b=>b.name===bone))
 const gif=new GifReader(read('previews/moss_mage-'+key+'.gif'))
 const timeline = gifTicks(gif, clip.animation_length*20)
 assert.equal(gif.loopCount(),0)
 const pixels=Buffer.alloc(gif.width*gif.height*4)
 for(let i=0;i<timeline.length;i++){
  if (timeline[i] !== timeline[i-1]) gif.decodeAndBlitFrameRGBA(timeline[i],pixels)
  const pose=single(key,i/20)
  for(const b of geo.bones)for(const c of b.cubes){
   const r=Math.hypot(...c.size.map((w,j)=>Math.abs(c.origin[j]+w/2-b.pivot[j])+w/2+(c.inflate||0)))*pose[b.name].scale[0]
   b.pivot.forEach((v,j)=>assert(Math.abs(v+pose[b.name].position[j]-[0,16,-12][j])+r<=[48,24,48][j],b.name))
  }
  const idx=['attack','defense','healing','walk'].indexOf(key)
  if(idx>=0&&i===(idx===0?16:idx===3?4:21))for(let y=0;y<160;y++)for(let x=0;x<160;x++){
   gallery.data.writeUInt32BE(pixels.readUInt32BE(4*(Math.floor(y*gif.height/160)*gif.width+Math.floor(x*gif.width/160))),4*(640*y+160*idx+x))
  }
 }
}
if(process.argv.includes('--sample'))fs.writeFileSync('../bridge/mage-sample.png',PNG.sync.write(gallery))
let run,blocked=false
const transitions=[]
const log=[],hp={currentValue:20,effectiveMax:28,setCurrentValue(n){this.currentValue=n;log.push(n)}}
const base={location:{x:0,y:0,z:0},getComponent:()=>hp,getHeadLocation(){return this.location}}
const player={...base,id:'p',location:{x:2,y:1,z:0},applyDamage:n=>log.push(n)}
const mage={...base,id:'m',dimension:{getPlayers:()=>[player],getBlockFromRay:()=>blocked},setRotation(){},setProperty(_,id){transitions.push([system.currentTick,id])},addEffect:(name,t)=>log.push([name,t])}
const system={runInterval(fn){run=fn}},world={getDimension:d=>({getEntities:()=>d==='overworld'?[mage]:[]})}
function reset(){vm.runInNewContext(read('BP/scripts/main.js').toString().replace(/^import .*$/m,''),{world,system,GameMode:{},EntityDamageCause:{}})}
reset()
for(let t=0;t<=340;t+=4){system.currentTick=t;blocked=t>=300;run()}
assert.deepEqual(log,[5,['resistance',100],5,26])
assert.deepEqual(transitions,[[0,0],[0,1],[40,0],[72,2],[112,4],[152,5],[192,6],[208,0],[224,3],[264,0],[296,1],[336,0]])
for(const cutoff of [100,160]){
 log.length=transitions.length=0
 reset()
 for(let t=0;t<=220;t+=4){system.currentTick=t;blocked=t>=cutoff;run()}
 assert.deepEqual(log,[5,['resistance',100]])
 assert.equal(transitions.some(([,id])=>id===5),cutoff===160)
 assert.deepEqual(transitions.slice(-2),[[192,6],[208,0]])
}
for(const state of ['idle','defense_idle']){
 const orb=clips[state].bones.orb
 assert.deepEqual(orb.position['0.00'],orb.position['2.00'])
 assert(Object.values(orb.position).every(([x,y,z])=>Math.abs(x)<=.22&&y>=0&&y<=.62&&Math.abs(z)<=.22))
}
for(const state of ['attack','defense_attack']){
 const orb=clips[state].bones.orb
 assert(orb.position['0.40'][2]>0&&orb.position['0.80'][2]<-4)
 assert.deepEqual(orb.position['2.00'],[0,0,0])
 assert.deepEqual(orb.scale['2.00'],[1,1,1])
}
const sequence=['defense','defense_idle','defense_attack','defense_end']
assert.equal(clips.defense_idle.loop,true)
for(const name of ['ward0','ward1','ward2']){
 const bone=geo.bones.find(b=>b.name===name)
 const low=Math.min(...bone.cubes.map(c=>c.origin[1]))
 const high=Math.max(...bone.cubes.map(c=>c.origin[1]+c.size[1]))
 assert.equal(bone.pivot[1],(low+high)/2)
 const start=single('defense_idle',0)[name]
 const track=clips.defense_idle.bones[name]
 assert.deepEqual(track.position['2.00'],start.position)
 assert.equal(track.rotation['2.00'][1]-start.rotation[1],-360)
 for(let f=0;f<40;f++){
  const pose=single('defense_idle',f/20)[name]
  const a=(start.rotation[1]-f*9)*Math.PI/180
  assert(Math.abs(pose.position[0]+13*Math.sin(a))<.0001)
  assert(Math.abs(pose.position[2]+13*Math.cos(a))<.0001)
 }
 for(const key of ['defense','defense_end']){
  for(let f=0;f<=clips[key].animation_length*20;f++){
   const pose=single(key,f/20)[name]
   assert(pose.position.every((v,i)=>Math.abs(v-start.position[i])<1e-10))
   assert(pose.rotation.every((v,i)=>Math.abs(v-start.rotation[i])<1e-10))
   const size=key==='defense'?Math.min(1,Math.max(0,(f-8)/12)):1-f/16
   assert(pose.scale.every(s=>Math.abs(s-size)<.0001))
  }
 }
}
const cycle=new GifReader(read('previews/moss_mage-defense_cycle.gif'))
const cycleTicks = gifTicks(cycle, 136)
assert.equal(cycle.loopCount(),0)
const canvas=Buffer.alloc(4*cycle.width*cycle.height)
const strip=new PNG({width:800,height:400})
const samples=[8,14,20,45,95,124,129,134]
for(let f=0;f<136;f++){
 if (cycleTicks[f] !== cycleTicks[f-1]) cycle.decodeAndBlitFrameRGBA(cycleTicks[f],canvas)
 const idx=samples.indexOf(f)
 if(idx>=0)for(let y=0;y<200;y++)for(let x=0;x<200;x++){
  const k=Math.floor(y*cycle.height/200)*cycle.width+Math.floor(x*cycle.width/200)
  strip.data.writeUInt32BE(canvas.readUInt32BE(4*k),4*(800*(y+200*Math.floor(idx/4))+x+200*(idx%4)))
 }
 const pose=single(sequence[Math.floor(f/40)],(f%40)/20)
 if(f>=20&&f<=120)for(let i=0;i<3;i++){
  const a=pose['ward'+i],b=pose['ward'+(i+1)%3]
  assert(a.scale[0]>=1)
  const angle=p=>Math.atan2(p.position[0],-p.position[2])
  assert(Math.abs(Math.cos(angle(a)-angle(b))+.5)<.0001)
 }
}
for(const [a,b] of [['defense','defense_idle'],['defense_idle','defense_attack'],['defense_attack','defense_end'],['defense_idle','defense_end']]){
 for(const name of ['ward0','ward1','ward2'])assert.deepEqual(single(a,2)[name],single(b,0)[name])
}
for(const name of ['ward0','ward1','ward2'])assert.equal(single('defense_end',.8)[name].scale[0],0)
if(process.argv.includes('--sample'))fs.writeFileSync('../bridge/mage-wards.png',PNG.sync.write(strip))
console.log('Validated pack, '+(Object.keys(clips).length+1)+' GIFs, ward spacing, transitions, target loss and spell timing')
