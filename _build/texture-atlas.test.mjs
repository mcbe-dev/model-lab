import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {boxKey,compactBoxes} from './texture-atlas.mjs'

const original=new PNG({width:64,height:32}),variant=new PNG({width:64,height:32})
const cube=(x,y,size=[2,2,2])=>({uv:[x,y],size})
const [a,b,c]=[cube(0,0),cube(12,0),cube(24,0)]
const fill=(img,{uv:[u,v]},alpha)=>{
 for(let y=0;y<4;y++)for(let x=0;x<8;x++){
  img.data.set([41+x,62+y,99,alpha],4*((v+y)*img.width+u+x))
 }
}
for(const part of [a,b,c])fill(original,part,255)
for(const part of [a,b])fill(variant,part,32)
fill(variant,c,12)
const sample=(img,x,y)=>img.data.readUInt32BE(4*(y*img.width+x))
const result=compactBoxes([a,b,c,a],[original,variant])
const uv=tile=>result.offsets.get(boxKey(tile.uv,tile.size))
assert.deepEqual(uv(a),uv(b))
assert.notDeepEqual(uv(b),uv(c))
assert.equal(result.merged,1)
assert(result.width*result.height<original.width*original.height)
assert.deepEqual(compactBoxes([a,b,c,a],[original,variant]).offsets,result.offsets)
const [u,v]=uv(a),[x,y]=uv(c)
assert.equal(sample(result.images[0],u,v),sample(original,0,0))
assert.equal(sample(result.images[0],u-1,v-1),sample(original,0,0),'same-color guard')
assert.equal(sample(result.images[1],x+7,y+3),sample(variant,31,3))
assert.equal(compactBoxes([cube(0,0,[1.5,2,2])],[original]),undefined)
assert.equal(compactBoxes([cube(60,0)],[original]),undefined)
assert.equal(compactBoxes([cube(0,-1)],[original]),undefined)
assert.equal(compactBoxes([cube(0,0,[0,0,0])],[original]),undefined)
console.log('PASS exact atlas sharing, preserved alpha variants, edge gutters and rejected unsafe bounds')
