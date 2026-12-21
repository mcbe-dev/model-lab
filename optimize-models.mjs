import {tracked} from './_build/files.mjs'
import {envelope} from './_build/bounds.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'

process.chdir(import.meta.dirname)
const require=createRequire(import.meta.url)
const {zipSync,unzipSync}=require('fflate')
const {PNG}=require('pngjs')
const files=tracked('*.bbmodel','*.geo.json','*.animation.json','*.mcaddon')
const read=f=>fs.readFileSync(f)
const hash=b=>createHash('sha256').update(b).digest('hex')
let constants=0,boxes=0
const handled=new Set()
const pending=new Map(),assets=new Map(),stats={}
function save(file,bytes,result){
 const type=file.split('/').pop().split('.').slice(1).join('.')
 const row=stats[type]??={files:0,changed:0,before:0,after:0}
 row.files++;row.before+=bytes.length;row.after+=result.length
 if(bytes.equals(result))return
 row.changed++
 pending.set(file,{original:hash(bytes),result})
 if(file.includes('/RP/')&&!file.startsWith('etc/tide_lantern/'))assets.set(file.slice(file.indexOf('/RP/')+1),{old:bytes,result,hits:0})
}

// Keep generated records on separate lines for readable diffs.
function encode(data){
 const text=JSON.stringify(data).replace(/,(?=\{"(?:channel|origin|name|inflate|uuid)":|"\d+\.\d+":\[)/g,',\n')+'\n'
 assert.deepEqual(JSON.parse(text),data)
 return Buffer.from(text)
}
let clips=0,tracks=0,keys=0,removed=0,samples=0,maxError=0,changedClips=0
const numeric=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)
function error(a,b,c){
 const f=(b.t-a.t)/(c.t-a.t)
 return Math.max(...a.v.map((x,i)=>Math.abs(x+(c.v[i]-x)*f-b.v[i])))
}
function reduce(track,animator,channel){
 const seq=Object.entries(track).map(([key,v])=>({key,t:Number(key),v})).sort((a,b)=>a.t-b.t)
 if(!seq.every(({v,t},i)=>numeric(v)&&Number.isFinite(t)&&(!i||t>seq[i-1].t)))return
 keys+=seq.length
 if(seq.length<3||!animator||animator.rotation_global||animator.quaternion_interpolation)return
 const editor=animator.keyframes.filter(k=>k.channel===channel).sort((a,b)=>a.time-b.time)
 if(editor.length!==seq.length||!editor.every((k,i)=>{
  if(k.time!==seq[i].t||k.interpolation!=='linear'||k.data_points?.length!==1)return false
  const {x,y,z}=k.data_points[0]
  return [channel==='scale'?+x:-x,channel==='rotation'?-y:+y,+z].every((n,j)=>n===seq[i].v[j])
 }))return
 const kept=[]
 for(const c of seq){
  while(kept.length>=2){
   const a=kept.at(-2),b=kept.at(-1)
   if(channel==='rotation'&&a.v.some((x,i)=>Math.abs(x-c.v[i])>90))break
   if(error(a,b,c)>1e-10)break
   kept.pop()
  }
  kept.push(c)
 }
 if(kept.length===seq.length)return
 // Both curves are piecewise linear. Every original breakpoint bounds the error.
 let j=1
 for(const [i,b] of seq.entries()){
  while(b.t>kept[j].t)j++
  const probe=p=>{
   const delta=error(kept[j-1],p,kept[j])
   assert(delta<=1e-9)
   maxError=Math.max(maxError,delta);samples++
  }
  probe(b)
  if(i)probe({t:(b.t+seq[i-1].t)/2,v:b.v.map((n,k)=>(n+seq[i-1].v[k])/2)})
 }
 const retained=new Set(kept)
 const drop=new Set()
 for(const [i,key] of seq.entries())if(!retained.has(key)){
  delete track[key.key]
  drop.add(editor[i])
 }
 animator.keyframes=animator.keyframes.filter(k=>!drop.has(k))
 removed+=drop.size;tracks++
}

// Preserve the painted atlas slot and stable UUIDs. Only this reviewed shell is eligible.
function trimMaw(bb,geo){
 const body=geo['minecraft:geometry'][0].bones.find(b=>b.name==='body')
 const index=body.cubes.findIndex(c=>String(c.uv)==='220,33'&&String(c.origin)==='-6,11,-7'&&String(c.size)==='12,8,2')
 if(index<0)return
 const [shell,inner]=[0,index].map(i=>({...body.cubes[i],inflate:undefined}))
 assert.deepEqual(shell,{origin:[-7.5,11,-9.5],size:[15,12,21],inflate:undefined,uv:[0,0]})
 assert.deepEqual(inner,{origin:[-6,11,-7],size:[12,8,2],inflate:undefined,uv:[220,33]})
 const tex=PNG.sync.read(read('brinebound/lantern_maw/RP/textures/entity/lantern_maw.png'))
 for(let y=0;y<33;y++)for(let x=0;x<72;x++)if(y>=21||(x>=21&&x<51))assert.equal(tex.data[4*(y*tex.width+x)+3],255)
 const group=bb.outliner[0].children.find(g=>g.name==='body')
 const element=bb.elements.find(e=>String(e.uv_offset)==='220,33')
 assert.equal(group.children[index],element.uuid)
 assert.deepEqual(element.from,[-6,11,-7])
 assert.deepEqual(element.to,[6,19,-5])
 assert(!element.rotation)
 group.children.splice(index,1)
 bb.elements.splice(bb.elements.indexOf(element),1)
 body.cubes.splice(index,1)

}
for(const file of files.filter(f=>f.endsWith('.bbmodel'))){
 const bytes=read(file),bb=JSON.parse(bytes)
 const anim=file.replace(/([^/]+)\.bbmodel$/,'RP/animations/$1.animation.json')
 if(files.includes(anim)){
  const raw=read(anim),data=JSON.parse(raw)
  for(const [name,clip] of Object.entries(data.animations)){
   const before=removed+constants
   clips++
   const source=bb.animations?.find(a=>a.name===name)
   for(const [bone,channels] of Object.entries(clip.bones??{})){
    const animator=Object.values(source?.animators??{}).find(a=>a.type==='bone'&&a.name===bone)
    for(const [channel,track] of Object.entries(channels)){
     if(!['position','rotation','scale'].includes(channel)||typeof track!=='object'||Array.isArray(track))continue
     // The beam emitter contract requires a key on every firing tick.
     const pinned=(file.startsWith('void_hollow/')&&bone.startsWith('bolt_'))||bone==='heart'&&/\.zenith_keeper\.(lance|trident)$/.test(name)
     // A constant zero scale hides inactive effect planes. Keep the channel
     // through blends and leave both editable timeline endpoints intact.
     const vs=Object.values(track)
     if(file.startsWith('void_hollow/')&&!file.startsWith('void_hollow/void_watcher/')&&
        /^(fx_|bolt_|portal$)/.test(bone)&&channel==='scale'&&vs.length>=2&&
        vs.every(v=>numeric(v)&&v.every(x=>x===0))){
      channels[channel]=[0,0,0]
      constants++
     }else reduce(track,pinned?null:animator,channel)
    }
   }
   if(before!==removed+constants)changedClips++
  }
  // Held item geometry has no client entity and no clip envelope.
  if(file.startsWith('brinebound/')&&fs.existsSync(file.replace(/[^/]+\.bbmodel$/,'RP/entity'))){
   const model=anim.replace('/animations/','/models/entity/').replace('.animation.json','.geo.json')
   const source=read(model),geo=JSON.parse(source)
   if(file.endsWith('/lantern_maw.bbmodel'))trimMaw(bb,geo)
   const {bones,description:d}=geo['minecraft:geometry'][0]
   const {diameter,center}=envelope(bones,data.animations)
   if(diameter<d.visible_bounds_width&&diameter<=d.visible_bounds_height){
    d.visible_bounds_width=d.visible_bounds_height=diameter
    d.visible_bounds_offset=[0,center,0]
    bb.visible_box=[diameter,diameter,center]
    boxes++
   }
   handled.add(model)
   save(model,source,encode(geo))
  }
  save(anim,raw,encode(data))
 }
 save(file,bytes,encode(bb))
}
for(const file of files.filter(f=>f.endsWith('.geo.json')&&!handled.has(f))){
 const bytes=read(file)
 save(file,bytes,encode(JSON.parse(bytes)))
}
for(const file of files.filter(f=>f.endsWith('.mcaddon'))){
 const bytes=read(file),entries=unzipSync(bytes)
 let changed=false
 for(const [name,b] of Object.entries(entries)){
  const asset=assets.get(name)
  if(!asset)continue
  assert.deepEqual(JSON.parse(Buffer.from(b)),JSON.parse(asset.old),file+' '+name)
  entries[name]=asset.result;asset.hits++;changed=true
 }
 const result=changed?Buffer.from(zipSync(entries,{mtime:new Date(2025,0,1)})):bytes
 if(changed){
  const check=unzipSync(result)
  for(const [name,b] of Object.entries(entries))assert(Buffer.from(b).equals(check[name]),name)
 }
 save(file,bytes,result)
}
for(const [name,a] of assets)assert(a.hits,name)
console.table(stats)
console.log({constants,boxes,clips,changedClips,tracks,keys,removed,samples,maxError})
if(process.argv.includes('--write')){
 for(const [file,{original}] of pending)assert.equal(hash(read(file)),original,file)
 for(const [file,{result}] of pending)fs.writeFileSync(file,result)
}else console.log('Dry run. Pass --write to update the files.')
