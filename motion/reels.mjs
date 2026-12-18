import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createRequire} from 'node:module'
import {products} from '../products.mjs'
import {playlist} from './reel.mjs'
import {header} from './header.mjs'

process.chdir(path.join(import.meta.dirname,'..'))
const args=process.argv.slice(2),check=args.includes('--check')
const names=new Set(args.filter(s=>s!=='--check'))
const scripts=new Set(),targets=[]
for(const dir of products){
 const id=path.basename(dir),file=dir+'/'+id+'.bbmodel'
 if(!fs.existsSync(file)||names.size&&!names.has(id))continue
 const model=JSON.parse(fs.readFileSync(file))
 if(!model.animations?.length)continue
 const owner=fs.existsSync(dir+'/render.mjs')?dir:path.dirname(dir)
 assert(fs.existsSync(owner+'/render.mjs'),'Missing renderer for '+id)
 scripts.add(owner+'/render.mjs')
 targets.push({id,dir,owner,model})
}
assert(targets.length&&(!names.size||names.size===targets.length),'Expected animated product names')
const run=(...args)=>execFileSync(process.execPath,args,{stdio:'inherit'})
if(!check){
 for(const file of scripts)run(file,'--reels-only')
 run('motion/catalog.mjs')
 if(targets.some(t=>t.dir.startsWith('void_hollow/')))run('void_hollow/docs.mjs')
}
for(const {id,dir,owner,model} of targets){
 const {GifReader}=createRequire(path.resolve(owner,'package.json'))('omggif')
 const clips={}
 for(const name of fs.readdirSync(dir+'/RP/animations').filter(f=>f.endsWith('.json'))){
  Object.assign(clips,JSON.parse(fs.readFileSync(dir+'/RP/animations/'+name)).animations)
 }
 assert.deepEqual(Object.keys(clips).sort(),model.animations.map(a=>a.name).sort())
 const byKey=Object.fromEntries(Object.entries(clips).map(([name,c])=>[name.split('.').pop(),c]))
 const {entries,frames}=playlist(byKey)
 assert.equal(entries.length,model.animations.length)
 const file='previews/'+id+'-all.gif'
 assert(fs.readFileSync(dir+'/README.md','utf8').includes(']('+file+')'))
 const reader=new GifReader(fs.readFileSync(dir+'/'+file))
 assert.equal(reader.numFrames(),frames)
 assert.equal(reader.loopCount(),0)
 const pixels=Buffer.alloc(reader.width*reader.height*4)
 for(let i=0;i<frames;i++){
  assert.equal(reader.frameInfo(i).delay,5)
  reader.decodeAndBlitFrameRGBA(i,pixels)
  const expected=header({width:reader.width,height:0,data:Buffer.alloc(0)},entries,i,frames)
  assert(pixels.subarray(0,expected.data.length).equals(expected.data),id+' header at '+i)
 }
 console.log('PASS',id,entries.length,'clips',frames,'timed frames')
}
