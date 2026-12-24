import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {zipSync,unzipSync} from 'fflate'
import {tracked} from './_build/files.mjs'
import {boxKey,compactBoxes} from './_build/texture-atlas.mjs'

process.chdir(import.meta.dirname)
const args=process.argv.slice(2),write=args.includes('--write')
const scope=args.filter(a=>!a.startsWith('--'))
assert(args.every(a=>!a.startsWith('--')||a==='--write'),'Use --write and optional collection/product paths')
const files=tracked('*.geo.json','*.json','*.png','*.bbmodel','*.mcaddon')
const available=new Set(files), pending=new Map(), byCollection=new Map(), stats=[], skipped=[]
const read=f=>fs.readFileSync(f)
const json=f=>JSON.parse(read(f))
const isInScope=dir=>!scope.length||scope.some(s=>dir===s||dir.startsWith(s+'/'))
const decoded=b=>PNG.sync.read(b)
const same=(a,b)=>a.width===b.width&&a.height===b.height&&a.data.equals(b.data)
const encode=(data,pretty=false)=>Buffer.from((pretty?JSON.stringify(data,null,2):JSON.stringify(data).replace(/,(?=\{"(?:channel|origin|name|inflate|uuid)":|"\d+\.\d+":\[)/g,',\n'))+'\n')
function png(image){
 const bytes=PNG.sync.write(image)
 assert(same(decoded(bytes),image),'PNG must preserve the complete RGBA image')
 return bytes
}
function updateAtlasLabel(readme,before,after){
 // Leave icon and particle dimensions alone.
 const label=new RegExp('\\b'+before.width+'(\\s*[×x]\\s*)'+before.height+'(?= atlas\\b)','g')
 return readme.replace(label,(_,separator)=>after.width+separator+after.height)
}
function enlarge(image,scale){
 const enlarged=new PNG({width:image.width*scale,height:image.height*scale})
 for(let y=0;y<enlarged.height;y++)for(let x=0;x<enlarged.width;x++){
  const i=(Math.floor(y/scale)*image.width+Math.floor(x/scale))*4
  image.data.copy(enlarged.data,(y*enlarged.width+x)*4,i,i+4)
 }
 return enlarged
}
for(const file of files.filter(f=>/\/RP\/models\/entity\/[^/]+\.geo\.json$/.test(f)).sort()){
 const [dir,entry]=file.split('/RP/'),id=path.posix.basename(dir)
 if(!isInScope(dir))continue
 const bbFile=dir+'/'+id+'.bbmodel',clientDir=dir+'/RP/entity/'
 const clients=files.filter(f=>f.startsWith(clientDir)&&f.endsWith('.json'))
 if(!clients.length)continue // inventory/held models are a separate authoring workflow
 const skip=reason=>skipped.push([dir,reason])
 if(!available.has(bbFile)||clients.length!==1){skip('editor or client mapping');continue}
 const geo=json(file),shapes=geo['minecraft:geometry']
 // Packed time maps have signed, fractional and shared face UVs. Only
 // repack the base geometry and its 13 matching energy textures.
 const folded=shapes?.length===2&&shapes[1].description.identifier===shapes[0].description.identifier+'_event'
 if(!folded&&shapes?.length!==1){skip('geometry variants');continue}
 const {description:d,bones}=shapes[0]
 if(bones.some(b=>b.poly_mesh||b.texture_meshes)){skip('mesh UVs');continue}
 const cubes=bones.flatMap(b=>b.cubes??[])
 if(!cubes.length||!cubes.every(c=>Array.isArray(c.uv)&&c.uv.length===2)){skip('not entirely box UV');continue}
 const client=json(clients[0])['minecraft:client_entity']?.description
 if(folded&&client?.geometry?.clip_event!==shapes[1].description.identifier){skip('unknown mask geometry');continue}
 if(Object.entries(client?.geometry??{}).some(([k,x])=>!(folded&&k==='clip_event')&&x!==d.identifier)||!client?.textures?.default){skip('client geometry mapping');continue}
 const texFiles=[...new Set(Object.entries(client.textures).filter(([k])=>!folded||!['death_time','summon_time'].includes(k)).map(([,path])=>path))].map(x=>dir+'/RP/'+x+'.png')
 if(!texFiles.every(f=>available.has(f)&&f.startsWith(dir+'/RP/textures/entity/'))){skip('external texture');continue}
 const rp=files.filter(f=>f.startsWith(dir+'/RP/')&&(/\/render_controllers\//.test(f)||/\/particles\//.test(f))&&f.endsWith('.json'))
 if(rp.some(f=>{
  const raw=fs.readFileSync(f,'utf8')
  return /"uv_anim"/.test(raw)||Object.values(client.textures).some(t=>raw.includes('"'+t+'"'))
 })){skip('animated or reused atlas UVs');continue}
 const bb=json(bbFile)
 if(bb.textures.length!==1||!bb.textures[0].source?.startsWith('data:image/png;base64,')){skip('editor texture');continue}
 const elements=bb.elements.filter(e=>e.type==='cube')
 if(elements.length!==cubes.length||bb.elements.some(e=>!['cube','locator','null_object'].includes(e.type))){skip('editor geometry');continue}
 const old=decoded(Buffer.from(bb.textures[0].source.split(',')[1],'base64')), variants=texFiles.map(f=>decoded(read(f)))
 if(![old,...variants].every(p=>p.width===d.texture_width&&p.height===d.texture_height)||bb.resolution.width!==old.width||bb.resolution.height!==old.height){skip('UV resolution differs from image');continue}
 const permitted=new Set(cubes.map(c=>boxKey(c.uv,c.size)))
 const editorKeys=elements.map(e=>e.box_uv!==false&&e.uv_offset?.length===2&&boxKey(e.uv_offset,e.to.map((n,i)=>Math.round(n-e.from[i]))))
 if(editorKeys.some(k=>!permitted.has(k))){skip('editor box UV mapping');continue}
 const result=compactBoxes(cubes,[old,...variants])
 if(!result)continue
 const {width,height,images,offsets,merged,texels}=result
 stats.push({dir,from:[old.width,old.height],to:[width,height],merged,images:images.length,texels})
 if(!write)continue
 d.texture_width=width;d.texture_height=height
 for(const c of cubes)c.uv=offsets.get(boxKey(c.uv,c.size))
 for(const [i,e] of elements.entries())e.uv_offset=offsets.get(editorKeys[i])
 bb.resolution={...bb.resolution,width,height}
 const texture=bb.textures[0]
 for(const [key,val] of Object.entries({width,height,uv_width:width,uv_height:height}))if(Object.hasOwn(texture,key))texture[key]=val
 const current=png(images[0])
 texture.source='data:image/png;base64,'+current.toString('base64')
 pending.set(bbFile,encode(bb))
 const entries=new Map([[entry,encode(geo)]])
 for(const [i,f] of texFiles.entries())entries.set(f.slice(dir.length+4),png(images[i+1]))
 const collection=dir.split('/')[0]
 const collectionEntries=byCollection.get(collection)??new Map()
 byCollection.set(collection,collectionEntries)
 // Scope bulk pack replacement by collection. Standalone bundles keep every
 // original texture path, and no individual bundle depends on another one.
 for(const [entry,bytes] of entries){
  const file=dir+'/RP/'+entry,archiveEntry='RP/'+entry
  assert(!collectionEntries.has(archiveEntry),'Ambiguous asset path: '+archiveEntry)
  collectionEntries.set(archiveEntry,{file,before:read(file),after:bytes,hits:0})
  pending.set(file,bytes)
 }
 const preview=dir+'/previews/'+id+'-texture.png'
 if(available.has(preview)){
  const scale=Math.max(1,Math.min(8,Math.floor(768/Math.max(width,height))))
  pending.set(preview,png(enlarge(images[0],scale)))
 }
 const readme=dir+'/README.md'
 if(fs.existsSync(readme)){
  const before=read(readme).toString('utf8'),after=updateAtlasLabel(before,old,{width,height})
  if(before!==after)pending.set(readme,Buffer.from(after))
 }
 const loose=dir+'/'+id+'.png'
 if(available.has(loose)){
  const image=decoded(read(loose)),i=[old,...variants].findIndex(p=>same(p,image))
  if(i>=0)pending.set(loose,png(images[i]))
 }
}
if(write){
 for(const file of files.filter(f=>f.endsWith('.mcaddon'))){
  const collection=file.split('/')[0], replacements=byCollection.get(collection)
  if(!replacements)continue
  const raw=read(file), entries=unzipSync(raw)
  let changed=false
  for(const [name,after] of Object.entries(entries)){
   const asset=replacements.get(name)
   if(!asset)continue
   const input=Buffer.from(after)
   if(!input.equals(asset.before)){
    if(name.endsWith('.png'))assert(same(decoded(input),decoded(asset.before)),file+' '+name)
    else assert.deepEqual(JSON.parse(input),JSON.parse(asset.before),file+' '+name)
   }
   entries[name]=asset.after
   asset.hits++
   changed=true
  }
  if(!changed)continue
  const bytes=Buffer.from(zipSync(entries,{mtime:new Date(2026,0,1)}))
  const checked=unzipSync(bytes)
  assert.deepEqual(Object.keys(checked),Object.keys(entries),file)
  for(const [name,b] of Object.entries(entries))assert(Buffer.from(b).equals(checked[name]),file+' '+name)
  pending.set(file,bytes)
 }
 for(const replacements of byCollection.values())for(const a of replacements.values())assert(a.hits,a.file+' absent from bundles')
 for(const [file,bytes] of pending)if(!bytes.equals(read(file)))fs.writeFileSync(file,bytes)
}
const total=(rows,fn)=>rows.reduce((sum,row)=>sum+fn(row),0)
const summarize=rows=>({models:rows.length,merged:total(rows,r=>r.merged),sheets:total(rows,r=>r.images),before:total(rows,r=>r.from[0]*r.from[1]*r.images),after:total(rows,r=>r.to[0]*r.to[1]*r.images),verifiedSamples:total(rows,r=>r.texels)})
console.table(Object.fromEntries([...new Set(stats.map(r=>r.dir.split('/')[0]))].map(c=>[c,summarize(stats.filter(r=>r.dir.startsWith(c+'/')))])))
console.log(JSON.stringify({totals:summarize(stats),largest:stats.toSorted((a,b)=>(b.from[0]*b.from[1]-b.to[0]*b.to[1])-(a.from[0]*a.from[1]-a.to[0]*a.to[1])).slice(0,12),skipped,write}))
