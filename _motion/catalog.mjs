import {products,productPath,previewStem} from '../products.mjs'
import {playlist,order} from './reel.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=path.resolve(import.meta.dirname,'..')
export function collectionPreview(stem,exists){
 return ['-all.gif','-working.gif'].map(suffix=>stem+suffix).find(exists)??stem+'-3d.png'
}
export function collectionTable(members){
 const lines=['| Name | Static image | Full animation GIF |','| --- | :---: | :---: |']
 for(const {id,title} of members){
  const dir=productPath(id)
  const stem=previewStem(id)
  const still=stem+'-3d.png'
  const motion=collectionPreview(stem,file=>fs.existsSync(path.join(root,path.dirname(dir),file)))
  const label=motion.endsWith('-working.gif')?' working loop':motion===still?'':' full animation'
  lines.push('| ['+title+']('+id+'/) | !['+title+']('+still+') | !['+title+label+']('+motion+') |')
 }
 return lines.join('\n')
}
export function gallery(id,prefix=''){
 const project=JSON.parse(fs.readFileSync(path.join(root,productPath(id),id+'.bbmodel')))
 const clips=project.animations.map(a=>({...a,key:a.name.split('.').pop()}))
 const rank=k=>order.includes(k)?order.indexOf(k):order.indexOf('hit')-.5
 clips.sort((a,b)=>rank(a.key)-rank(b.key))
 const reel=playlist(Object.fromEntries(clips.map(a=>[a.key,{animation_length:a.length,loop:a.loop==='loop'}])))
 const cards=clips.map(({key,length,loop})=>{
  const url=prefix+'previews/'+id+'-'+key+'.gif'
  const label=key.replaceAll('_',' ').replace(/^./,c=>c.toUpperCase())
  return ['['+label+']('+url+') · '+length+' s · '+loop,'!['+id+' '+key+']('+url+')']
 })
 const rows=[]
 for(let i=0;i<cards.length;i+=2){
  const pair=cards.slice(i,i+2)
  if(pair.length===1)rows.push(pair[0].join('\n\n'))
  else rows.push('| '+pair.map(c=>c[0]).join(' | ')+' |\n|:---:|:---:|\n| '+pair.map(c=>c[1]).join(' | ')+' |')
 }
 if(prefix)return rows.join('\n\n')
 return ['<!-- clips:start -->','## Animation gallery · '+clips.length+' clips',
  '### All animations · '+reel.frames/20+' s',
  '!['+id+' full animation reel]('+prefix+'previews/'+id+'-all.gif)',
  reel.entries.map(e=>e.key.replaceAll('_',' ')+(e.repeats>1?' ×'+e.repeats:'')).join(' → '),
  'The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.',
  '### Individual clips',
  'Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.',
  ...rows,'<!-- clips:end -->'].join('\n\n')
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 for(const folder of products){
  const id=path.basename(folder)
  const file=path.join(root,folder,'README.md')
  if(!fs.existsSync(file)||!fs.existsSync(path.join(root,folder,'RP/entity')))continue
  const source=fs.readFileSync(file,'utf8')
  if(source.includes('<!-- clips:start -->'))fs.writeFileSync(file,source.replace(/<!-- clips:start -->[\s\S]*?<!-- clips:end -->/,()=>gallery(id)))
 }
}
