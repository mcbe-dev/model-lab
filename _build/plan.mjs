import fs from 'node:fs'
import {PNG} from 'pngjs'
import path from 'node:path'
import {digest,hash,json} from './common.mjs'

const fingerprint=x=>digest(JSON.stringify(x))
export function snapshot(files){
 return Object.fromEntries(files.map(f=>[f,hash(f)]))
}
export function product(dir,files,metadata){
 const id=path.basename(dir),prefix=dir+'/previews/'+id+'-'
 const rp=files.filter(f=>f.startsWith(dir+'/RP/'))
 const clips={}
 for(const file of rp.filter(f=>f.endsWith('.animation.json'))){
  for(const [name,clip] of Object.entries(json(file).animations))clips[name.split('.').at(-1)]=fingerprint(clip)
 }
 const project=files.find(f=>f.startsWith(dir+'/')&&f.endsWith('.bbmodel'))
 const pixels=bytes=>{
  const {width,height,data}=PNG.sync.read(bytes)
  return [width,height,digest(data)]
 }
 const textures=project?json(project).textures.map(t=>t.source?.startsWith('data:image/png')?pixels(Buffer.from(t.source.split(',')[1],'base64')):t.source):null
 const base=fingerprint([metadata,textures,rp.filter(f=>!f.endsWith('.animation.json')).map(f=>[f,f.endsWith('.png')?pixels(fs.readFileSync(f)):hash(f)])])
 const previews=files.filter(f=>f.startsWith(dir+'/previews/')||f===dir+'/'+id+'.png')
 const outputs=snapshot(previews)
 return {base,clips,outputs,prefix}
}
export function changes(prev,next,owner){
 if(!prev||prev.base!==next.base)return ['*']
 const keys=new Set()
 const add=key=>{
  keys.add(key)
  if(key==='idle'||key==='reveal')keys.add('stills')
 }
 for(const [file,h] of Object.entries({...prev.outputs,...next.outputs})){
  if(h&&prev.outputs[file]===next.outputs[file])continue
  keys.add(file.endsWith('.gif')?file.slice(next.prefix.length,-4):'stills')
 }
 const before=Object.keys(prev.clips),after=Object.keys(next.clips)
 if(String(before)!==String(after))return ['*']
 for(const key of after)if(prev.clips[key]!==next.clips[key]){
  // A shared camera fitted to every pose can change every clip.
  if(next.frame!==prev.frame)return ['*']
  if(key==='idle'&&(owner.includes('/')||owner==='meridian_vault'))return ['*']
  add(key)
  keys.add('all')
  if(owner.includes('/')){
   keys.add('sequence')
   if(key.startsWith('defense'))keys.add('defense_cycle')
   if(key==='death')keys.add('closure')
  }
 }
 return [...keys]
}
