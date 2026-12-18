process.chdir(import.meta.dirname)
import assert from 'node:assert/strict'
import {readFileSync as read, readdirSync} from 'node:fs'
const json = path => JSON.parse(read(path, 'utf8'))
for (const dir of ['RP','BP']) {
  for (const file of readdirSync(dir,{recursive:true})) {
    if (file.endsWith('.json')) json(dir+'/'+file)
  }
}
const bp=json('BP/manifest.json'), rp=json('RP/manifest.json')
assert.deepEqual(bp.dependencies[0],{uuid:rp.header.uuid,version:rp.header.version})
const item=json('BP/items/tide.json')['minecraft:item']
const held=json('RP/attachables/tide.json')['minecraft:attachable'].description
const mob=json('RP/entity/tide.entity.json')['minecraft:client_entity'].description
assert.equal(held.identifier,item.description.identifier)
assert.equal(mob.identifier,json('BP/entities/tide.json')['minecraft:entity'].description.identifier)
const icon=json('RP/textures/item_texture.json').texture_data[item.components['minecraft:icon']].textures
function png(path,size){
  const data=read('RP/'+path+'.png')
  assert.equal(data.toString('hex',0,8),'89504e470d0a1a0a')
  for(const offset of [16,20]) assert.equal(data.readUInt32BE(offset),size)
  return data
}
png(icon,16)
const project=json('tide.bbmodel')
assert.equal(mob.textures.default,held.textures.default)
assert.deepEqual(png(mob.textures.default,64),Buffer.from(project.textures[0].source.split(',')[1],'base64'))
const model=suffix=>json('RP/models/entity/tide'+suffix+'.geo.json')['minecraft:geometry'][0]
const base=model(''), hand=model('_held')
assert.equal(base.description.identifier,mob.geometry.default)
assert.equal(hand.description.identifier,held.geometry.default)
const [root,...parts]=hand.bones
assert.equal(root.binding,'q.item_slot_to_bone_name(c.item_slot)')
assert.equal(parts[0].parent,root.name)
delete parts[0].parent
assert.deepEqual(parts,base.bones)
const anim=json('RP/animations/tide.animation.json').animations[held.animations[held.scripts.animate[0]]]
assert.ok(anim.bones[root.name])
const cubes=base.bones.flatMap(b=>b.cubes)
assert.equal(cubes.length,project.elements.length)
const used=new Set()
for(const [i,{origin:[x,y,z],size:[w,h,d],uv:[u,v]}] of cubes.entries()){
  const e=project.elements[i]
  assert.deepEqual(e.from,[-x-w,y,z])
  assert.deepEqual(e.to,[-x,y+h,z+d])
  assert.deepEqual(e.uv_offset,[u,v])
  assert.ok(u>=0 && v>=0 && u+2*(w+d)<=base.description.texture_width && v+h+d<=base.description.texture_height)
  for(let a=u;a<u+2*(w+d);a++) for(let b=v;b<v+h+d;b++){
    const key=a+','+b
    assert.ok(!used.has(key),'UV overlap '+key)
    used.add(key)
  }
}
console.log('PASS',cubes.length,'cubes, Box UV, PNGs, pack references and hold animation')
