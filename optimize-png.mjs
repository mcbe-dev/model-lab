import {tracked} from './_build/files.mjs'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {createRequire} from 'node:module'

process.chdir(import.meta.dirname)
const require=createRequire(import.meta.url)
const {PNG}=require('pngjs')
const {zipSync,unzipSync}=require('fflate')
const files=tracked('*.png','*.bbmodel','*.mcaddon')
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'model-png-'))
const unique=new Map(),sources=new Map(),stats={}
const embedded=/data:image\/png;base64,([A-Za-z0-9+/=]+)/g

// Share one encoding across loose files, embedded textures and add-on entries.
function collect(bytes){
 const key=digest(bytes)
 if(!unique.has(key)){
  const file=path.join(temp,key+'.png')
  fs.writeFileSync(file,bytes)
  unique.set(key,{file,original:Buffer.from(bytes)})
 }
}
function optimized(bytes){
 return unique.get(digest(bytes)).result
}
// A scoped build can replace the collection archive without rebuilding every
// standalone member. Do not recompress an untouched member in the archive alone.
const selectedPNGs=new Set()
function repack(bytes){
 const entries=unzipSync(bytes)
 let changed=false
 for(const [name,data] of Object.entries(entries)){
  if(!name.endsWith('.png'))continue
  if(process.env.MODEL_FILES&&!selectedPNGs.has(digest(data)))continue
  const result=optimized(data)
  if(result.length<data.length){
   entries[name]=result
   changed=true
  }
 }
 if(!changed)return bytes
 const archive=Buffer.from(zipSync(entries,{mtime:new Date(2025,0,1)}))
 const verified=unzipSync(archive)
 assert.deepEqual(Object.keys(verified),Object.keys(entries))
 for(const [name,data] of Object.entries(entries))assert(Buffer.from(data).equals(verified[name]),name)
 return archive
}
try{
 console.log(execFileSync('oxipng',['--version'],{encoding:'utf8'}).trim())
 for(const file of files){
  const bytes=fs.readFileSync(file)
  sources.set(file,digest(bytes))
  if(file.endsWith('.png')){
   selectedPNGs.add(sources.get(file))
   collect(bytes)
  }
  else if(file.endsWith('.bbmodel')){
   for(const [,data] of bytes.toString().matchAll(embedded))collect(Buffer.from(data,'base64'))
  }else for(const [name,data] of Object.entries(unzipSync(bytes)))if(name.endsWith('.png'))collect(data)
 }
 console.log('Unique PNGs:',unique.size)
 execFileSync('oxipng',['-o','3','-r','-q',temp],{stdio:'inherit'})
 const pending=new Map()
 for(const entry of unique.values()){
  const bytes=fs.readFileSync(entry.file)
  entry.result=entry.original
  if(bytes.length>=entry.original.length)continue
  const a=PNG.sync.read(entry.original),b=PNG.sync.read(bytes)
  assert(a.width===b.width&&a.height===b.height&&a.data.equals(b.data),'Pixel mismatch: '+entry.file)
  entry.result=bytes
 }
 for(const [file,hash] of sources){
  const bytes=fs.readFileSync(file)
  assert.equal(digest(bytes),hash,'Changed during compression: '+file)
  const ext=path.extname(file)
  const result=ext==='.png'?optimized(bytes):ext==='.mcaddon'?repack(bytes):
   Buffer.from(bytes.toString().replace(embedded,(_,data)=>'data:image/png;base64,'+optimized(Buffer.from(data,'base64')).toString('base64')))
  const row=stats[ext]??={files:0,changed:0,before:0,after:0}
  row.files++;row.before+=bytes.length;row.after+=result.length
  if(!bytes.equals(result)){
   pending.set(file,result)
   row.changed++
  }
 }
 console.table(stats)
 for(const [file,result] of pending)fs.writeFileSync(file,result)
}finally{
 fs.rmSync(temp,{recursive:true,force:true})
}
