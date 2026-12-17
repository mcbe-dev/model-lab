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
assert.equal(g.bones.flatMap(b=>b.cubes).length,m.elements.length)
for(const bone of g.bones)for(const [index,cube] of bone.cubes.entries()){
 const group=m.outliner.find(x=>x.name===bone.name),e=m.elements.find(el=>el.uuid===group.children[index])
 const {origin:[x,y,z],size:[w,h,d],uv:[u,v]}=cube
 assert.deepEqual(e.from,[-x-w,y,z])
 assert.deepEqual(e.to,[-x,y+h,z+d])
 assert.deepEqual(e.uv_offset,[u,v])
 assert(u>=0&&v>=0&&u+2*(w+d)<=64&&v+d+h<=64)
}
const sheet=new PNG({width:672,height:672})
for(const type of ['idle','attack']){
 const clip=clips[client.animations[type]],edit=m.animations.find(a=>a.name===client.animations[type])
 assert.equal(clip.animation_length,edit.length)
 assert.equal(clip.loop,edit.loop==='loop')
 for(const [name,channels] of Object.entries(clip.bones)){
  const keys=edit.animators[m.outliner.find(g=>g.name===name).uuid].keyframes
  for(const [channel,track] of Object.entries(channels)){
   if(clip.loop)assert.deepEqual(Object.values(track)[0],Object.values(track).at(-1))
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
  const j=[0,11,16,19,23,28].indexOf(i)
  if(type==='attack'&&j>=0)for(let y=0;y<224;y++)for(let x=0;x<336;x++){
   const dst=((y+224*Math.floor(j/2))*672+x+j%2*336)*4
   sheet.data.writeUInt32BE(data.readUInt32BE(8*(y*672+x)),dst)
  }
 }
 console.log(type,gif.numFrames(),'frames',clip.animation_length,'seconds')
}
if(process.argv.includes('--sheet'))fs.writeFileSync('review.png',PNG.sync.write(sheet))
console.log('PASS',g.bones.length,'bones, embedded texture, UVs, animation channels, pack files and decoded GIFs')
