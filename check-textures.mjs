import {products} from './products.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const {PNG}=createRequire(new URL('./etc/github_octocat/package.json',import.meta.url))('pngjs')
process.chdir(import.meta.dirname)
let models=0,faces=0
const flat=[]
for(const id of products){
 for(const file of fs.readdirSync(id).filter(f=>f.endsWith('.bbmodel'))){
  const model=JSON.parse(fs.readFileSync(id+'/'+file))
  const atlas=PNG.sync.read(Buffer.from(model.textures[0].source.split(',')[1],'base64'))
  models++
  for(const cube of model.elements.filter(e=>e.type==='cube'&&e.uv_offset)){
   const [w,h,d]=cube.to.map((n,i)=>Math.round(n-cube.from[i])),[u,v]=cube.uv_offset
   for(const [a,b,W,H] of [[d,0,w,d],[w+d,0,w,d],[0,d,d,h],[d,d,w,h],[w+d,d,d,h],[w+2*d,d,w,h]]){
    if(W*H<16)continue
    const colors=new Set()
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
     const c=atlas.data.readUInt32BE(((y+v+b)*atlas.width+x+u+a)*4)
     if(c&255)colors.add(c)
    }
    if(!colors.size)continue
    faces++
    if(colors.size===1)flat.push([file,cube.name,u+a,v+b,W,H])
   }
  }
 }
}
assert(models&&faces)
console.log({models,faces,flat})
assert.equal(flat.length,0,'Review single-color surfaces in the atlas and on the rig')
