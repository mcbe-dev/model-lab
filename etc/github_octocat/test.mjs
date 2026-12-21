import {gifTicks} from '../../_motion/gif-ticks.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {unzipSync} from 'fflate'
import {GifReader} from 'omggif'
import {clips,simulate,route,single,duration} from './playback.mjs'
const id='github_octocat',read=p=>JSON.parse(fs.readFileSync(p))
const archive=unzipSync(fs.readFileSync(id+'.mcaddon'))
for(const [path,bytes] of Object.entries(archive)){
 assert(fs.readFileSync(path).equals(bytes))
 if(path.endsWith('.json'))read(path)
}
assert.equal(read('BP/manifest.json').dependencies[0].uuid,read('RP/manifest.json').header.uuid)
const bb=read(id+'.bbmodel'),geo=read('RP/models/entity/'+id+'.geo.json')['minecraft:geometry'][0]
assert(Buffer.from(bb.textures[0].source.split(',')[1],'base64').equals(fs.readFileSync('RP/textures/entity/'+id+'.png')))
const occupied=new Set()
const arms=Array.from({length:8},(_,i)=>'arm'+i)
const props=['root_node','stem','tip_node','fork','fork_node','crate','lid']
for(const rig of [bb.outliner,geo.bones]){
 assert.deepEqual(rig.map(b=>b.name),['head','body',...arms,'branch','main','merge',...props])
}
for(const clip of Object.values(clips)){
 assert(!('tail' in clip.bones))
 for(const arm of arms)assert(clip.bones[arm])
}
assert.equal(new Set(arms.map(name=>JSON.stringify(clips.idle.bones[name].position))).size,8)
assert(Object.values(clips.idle.bones.body.position).every(v=>v.every(x=>x===0)))
for(const clip of ['walk','run'])for(const arm of arms){
 const t=clips[clip].bones[arm]
 assert(Object.entries(t.position).some(([k,p])=>p[1]===0&&t.rotation[k].every(v=>v===0)))
 assert(Object.values(t.position).some(p=>p[1]>.9))
}
for(const bone of geo.bones)for(const {size:[w,h,d],uv:[u,v]} of bone.cubes){
 for(let y=v;y<v+h+d;y++)for(let x=u;x<u+2*(w+d);x++){
 assert(x>=0&&y>=0&&x<128&&y<64&&!occupied.has(y*128+x))
 occupied.add(y*128+x)
 }
}
for(const role of ['pet','monster']){
 const key=id+'_'+role
 const client=read('RP/entity/'+key+'.entity.json')['minecraft:client_entity'].description
 const server=read('BP/entities/'+key+'.json')['minecraft:entity']
 assert.equal(server.description.identifier,client.identifier)
 assert.equal(client.geometry.default,geo.description.identifier)
 assert(archive['RP/'+client.textures.default+'.png'])
 const attack=server.component_groups['modelling:active']['minecraft:behavior.delayed_attack']
 assert.equal(server.component_groups['modelling:emerging']['minecraft:timer'].time,clips.summon.animation_length)
 assert(server.events['modelling:land'].add.component_groups.includes('modelling:active'))
 assert.equal(attack.attack_duration,clips.attack.animation_length)
 const at=single('attack',attack.attack_duration*attack.hit_delay_pct)
 assert.equal(2+at.main.position[0],2*at.main.scale[0])
 assert.equal(at.branch.position[0],-at.main.position[0])
 assert.deepEqual(client.animations,read('RP/entity/'+id+'_pet.entity.json')['minecraft:client_entity'].description.animations)
}
assert.deepEqual(route,[[0,'summon'],[3.4,'idle'],[4.8,'attack'],[5.8,'idle'],[6.3,'hit'],[6.7,'idle'],[7.5,'death']])
const summon=t=>single('summon',t)
assert.equal(summon(1).fork_node.scale[0],1)
assert.equal(summon(1).crate.scale[0],0)
assert.equal(summon(1.6).crate.scale[0],1)
assert.equal(summon(1.85).lid.rotation[0],0)
assert(summon(2.15).lid.rotation[0]<-90)
for(let f=0;f<=37;f++)assert.equal(summon(f/20).head.scale[0],0)
for(const name of ['head','body',...arms]){
 const p=summon(2.05)[name]
 for(const c of geo.bones.find(b=>b.name===name).cubes){
  for(let i=0;i<3;i++){
   const pivot=[0,6,0][i],min=pivot+p.position[i]+(c.origin[i]-pivot)*p.scale[i]
   assert(min>=[-7,16,-5][i]&&min+c.size[i]*p.scale[i]<=[7,24,5][i])
  }
 }
}
for(const name of props){
 assert.equal(summon(2.6)[name].scale[0],0)
 for(const clip of ['idle','attack','hit','death'])assert.equal(single(clip,0)[name].scale[0],0)
}
assert.deepEqual(simulate(70,t=>({'query.is_delayed_attacking':+(t>=68)})),[[0,'summon'],[3.4,'attack']])
const scenarios=(end=200)=>simulate(148,t=>({'query.is_alive':+(t<end),'variable.hurt':+(t===80),'query.is_delayed_attacking':+(t>=73&&t<93||t>=100&&t<120)}))
assert.deepEqual(scenarios().map(e=>e[1]),['summon','idle','attack','hit','idle','attack','idle'])
for(const t of [1,21,43,69,75,81,112]){
 const path=scenarios(t)
 assert.deepEqual(path.at(-1),[t/20,'death'])
}
for(const [name,clip] of Object.entries({...clips,sequence:{animation_length:duration}})){
 const gif=new GifReader(fs.readFileSync('previews/'+id+'-'+name+'.gif'))
 const timeline = gifTicks(gif, clip.animation_length*20)
 const pixels=Buffer.alloc(gif.width*gif.height*4)
 for(let i=0;i<timeline.length;i++){
 if (timeline[i] !== timeline[i-1]) gif.decodeAndBlitFrameRGBA(timeline[i],pixels)
 }
 for(const [bone,tracks] of Object.entries(clip.bones??{})){
 assert(geo.bones.some(b=>b.name===bone))
 if(clip.loop===true)for(const channel of Object.values(tracks))channel['0.00'].forEach((x,j)=>assert(Math.abs(x-channel[clip.animation_length.toFixed(2)][j])<1e-6))
 }
}
console.log('Archive, UVs, texture, aliases, contact, transitions, interrupts, death priority and GIF timing passed.',route)
