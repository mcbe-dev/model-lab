import {rotors,angle,rate} from './rotor.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {unzipSync} from 'fflate'
import {GifReader} from 'omggif'
import {products} from './models.mjs'
import {flames} from './fire.mjs'
process.chdir(import.meta.dirname)
const uuids=new Set()
function pack(file){
 const zip=unzipSync(fs.readFileSync(file+'.mcaddon'))
 const [bp,rp]=['BP','RP'].map(side=>JSON.parse(Buffer.from(zip[side+'/manifest.json'])))
 for(const manifest of [bp,rp])for(const {uuid} of [manifest.header,...manifest.modules]){
  assert(!uuids.has(uuid));uuids.add(uuid)
 }
 assert.deepEqual(bp.dependencies,[{uuid:rp.header.uuid,version:rp.header.version}])
 return zip
}
const all=pack('meridian_vault')
for(const {id,bones} of products){
 const file=id+'/'+id,zip=pack(file)
 const read=key=>JSON.parse(Buffer.from(zip[key]))
 for(const [key,bytes] of Object.entries(zip)){
  assert(fs.readFileSync(id+'/'+key).equals(bytes))
  if(!key.endsWith('manifest.json')&&!key.includes('/texts/'))assert.deepEqual(bytes,all[key])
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
 assert.equal(names.size,bones.length)
 function gif(key,count){
  const reader=new GifReader(fs.readFileSync(id+'/previews/'+id+'-'+key+'.gif'))
  assert.equal(reader.numFrames(),count)
  const buf=Buffer.alloc(reader.width*reader.height*4),frames=new Set()
  for(let i=0;i<count;i++){
   assert.equal(reader.frameInfo(i).delay,5)
   reader.decodeAndBlitFrameRGBA(i,buf)
   frames.add(buf.toString('base64'))
  }
  assert(frames.size>1)
 }
 const controllers=read('RP/animation_controllers/'+id+'.json').animation_controllers
 for(const alias of client.scripts.animate)assert(controllers[client.animations[alias]])
 const clips=read('RP/animations/'+id+'.animation.json').animations
 for(const [key,clip] of Object.entries(clips)){
  for(const bone in clip.bones)assert(names.has(bone))
  assert.equal(client.animations[key.split('.').pop()],key)
  gif(key.split('.').pop(),clip.animation_length*20)
 }
 const rotor=rotors[id]
 if(rotor){
  const states=controllers[client.animations.state].states
  assert.deepEqual(client.scripts.pre_animation,['v.phase = math.mod(v.phase + q.delta_time * v.rate, 360.0);'])
  let phase=0,wraps=0
  for(const key of ['idle','walk','ritual','hit','walk','idle']){
   const state=states[key],name=client.animations[state.animations[0]],clip=clips[name]
   assert.deepEqual(state.on_entry,['v.rate = '+rate(key)+';'])
   assert.deepEqual(clip.bones[rotor.bone].rotation,{'0.00':angle(rotor,'v.phase')})
   const project=model.animations.find(a=>a.name===name)
   const frames=Object.values(project.animators).find(a=>a.name===rotor.bone).keyframes
   let last=-1
   for(const frame of frames){
    const value=Number(frame.data_points[0]['xyz'[rotor.axis]])*rotor.sign
    assert(value>last&&Math.abs(value-rate(key)*frame.time)<1e-5)
    last=value
   }
   if(clip.loop)assert.equal(last,360)
   for(let n=0;n<clip.animation_length*20;n++){
    const next=(phase+rate(key)/20)%360
    if(next<phase)wraps++
    assert.equal((next-phase+360)%360,rate(key)/20)
    phase=next
   }
  }
  assert(wraps>=4)
 }
 if(id==='vigil_cantor'){
  const crown=geo.bones.find(b=>b.name==='crown').cubes
  for(const [dx,dz] of [[0,-1],[1,0],[0,1],[-1,0]]){
   for(const [radius,span,depth] of [[12,5,2],[13,4,1],[13.6,3,1],[14.2,2,1]]){
    const center=[dx*radius,32,dz*radius]
    const layers=crown.filter(c=>center.every((v,i)=>Math.abs(c.origin[i]+c.size[i]/2-v)<1e-6))
    assert.equal(layers.length,1)
    assert.deepEqual(layers[0].size,dx?[depth,span,span]:[span,span,depth])
    assert.equal(Math.abs(layers[0].rotation[dx?0:2]),45)
   }
  }
  const events=controllers[client.animations.fire].states.burning.particle_effects
  assert.equal(events.length,3)
  assert(!names.has('flame'))
  for(const {alias,bone,point} of flames){
   assert.deepEqual(geo.bones.find(b=>b.name===bone).locators[alias],point)
   const {effect}=events.find(e=>e.locator===alias)
   const fx=read('RP/particles/'+effect+'.particle.json').particle_effect
   assert.equal(client.particle_effects[effect],fx.description.identifier)
   const sheet=PNG.sync.read(Buffer.from(zip['RP/'+fx.description.basic_render_parameters.texture+'.png']))
   const {uv}=fx.components['minecraft:particle_appearance_billboard']
   assert.equal(sheet.width,uv.flipbook.max_frame*uv.flipbook.size_UV[0])
   assert.equal(sheet.height,uv.flipbook.size_UV[1])
  }
  for(const k of ['wick','ember'])gif(k,24)
 }
 console.log('PASS',id,names.size,'bones')
}
