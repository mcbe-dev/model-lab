import {PNG} from 'pngjs'
import {lighting} from '../void_hollow/eyes.mjs'
import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

export const base=path.resolve(import.meta.dirname,'..')
export const dist=path.join(base,'_build/.cache/playground')
// Keep list thumbnails independent of the animated asset and the full-size render.
function thumbnail(file){
 const source=path.join(base,file)
 const thumb=file.replace(/-3d\.png$/,'-thumb.png'),dest=path.join(dist,thumb)
 if(fs.existsSync(dest)&&fs.statSync(dest).mtimeMs>=fs.statSync(source).mtimeMs)return thumb
 const src=PNG.sync.read(fs.readFileSync(source))
 const ratio=Math.min(1,112/Math.max(src.width,src.height))
 const width=Math.round(src.width*ratio),height=Math.round(src.height*ratio)
 const image=new PNG({width,height})
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const offset=(Math.floor((y+.5)*src.height/height)*src.width+Math.floor((x+.5)*src.width/width))*4
  image.data.writeUInt32BE(src.data.readUInt32BE(offset),4*(x+y*width))
 }
 fs.mkdirSync(path.dirname(dest),{recursive:true})
 fs.writeFileSync(dest,PNG.sync.write(image))
 return thumb
}
export async function bundle() {
 fs.mkdirSync(dist,{recursive:true})
 await build({entryPoints:[path.join(import.meta.dirname,'app.mjs')],bundle:true,format:'esm',outfile:path.join(dist,'app.js'),minify:true})
 for(const f of ['index.html','style.css'])fs.copyFileSync(path.join(import.meta.dirname,f),path.join(dist,f))
 const codecs=path.join(dist,'codecs')
 fs.mkdirSync(codecs,{recursive:true})
 for(const [file,name] of [
  ['_viewer/particlefx/optimizer.js'],
  ['_viewer/particlefx/LICENSE','particlefx-license.txt'],
  ['_viewer/particlefx/codecs.txt','NOTICE.txt'],
  ['node_modules/@jsquash/oxipng/LICENSE','oxipng-license.txt'],
  ['node_modules/@jsquash/oxipng/codec/pkg/squoosh_oxipng.js'],
  ['node_modules/@jsquash/oxipng/codec/pkg/squoosh_oxipng_bg.wasm'],
  ['node_modules/gifsicle-wasm-browser/LICENSE','gifsicle-wrapper-license.txt'],
  ['node_modules/gifsicle-wasm-browser/dist/gifsicle.min.js'],
  ['node_modules/omggif/omggif.js']
 ])fs.copyFileSync(path.join(base,file),path.join(codecs,name??path.basename(file)))
 const files=execFileSync('git',['ls-files','--','*.bbmodel'],{cwd:base,encoding:'utf8'}).trim().split(/\r?\n/)
 const catalog=[]
 function copy(file) {
  const target=path.join(dist,file)
  fs.mkdirSync(path.dirname(target),{recursive:true})
  fs.copyFileSync(path.join(base,file),target)
  return file
 }
 for(const file of files){
  if(!fs.existsSync(path.join(base,file)))continue
  const dir=path.posix.dirname(file),id=path.posix.basename(dir),stem=path.posix.basename(file,'.bbmodel')
  const idle=dir+'/previews/'+stem+'-idle.gif'
  const preview=[stem+'-3d.png',id+'-3d.png'].map(s=>dir+'/previews/'+s).find(f=>fs.existsSync(path.join(base,f)))
  const bp=path.join(base,dir,'BP/entities')
  let seats=[]
  if(fs.existsSync(bp))for(const f of fs.readdirSync(bp).filter(f=>f.endsWith('.json'))){
   const entity=JSON.parse(fs.readFileSync(path.join(bp,f)))['minecraft:entity']
   const ride=entity?.components?.['minecraft:rideable']
   if(ride?.seats) seats=[ride.seats].flat().map(s=>s.position)
  }
  const filesAt=sub=>{
   const folder=path.join(base,dir,'RP',sub)
   return fs.existsSync(folder)?fs.readdirSync(folder).filter(n=>n.endsWith('.json')).map(n=>JSON.parse(fs.readFileSync(path.join(folder,n)))):[]
  }
  const effects={},custom=new Map()
  let energy,portal
  for(const file of filesAt('particles')){
   const {identifier,basic_render_parameters:params}=file.particle_effect.description
   params.texture=copy(dir+'/RP/'+params.texture+'.png')
   custom.set(identifier,file)
  }
  for(const entity of filesAt('entity')){
   const description=entity['minecraft:client_entity']?.description
   if(description?.geometry?.clip_event){
    const controls=Object.assign({},...filesAt('render_controllers').map(f=>f.render_controllers))
    const key=Object.keys(description.render_controllers[1])[0]
    const motion=Object.assign({},...filesAt('animations').map(f=>f.animations))
    const paths=Object.fromEntries(['summon','death'].map(k=>[k,copy(dir+'/RP/'+description.textures[k+'_time']+'.png')]))
    portal={paths,geometry:copy(dir+'/RP/models/entity/'+stem+'.geo.json'),identifier:description.geometry.clip_event,
     alpha:controls[key].overlay_color.a,wake:motion[description.animations.summon].animation_length}
   }
   const aliases=description?.particle_effects??{}
   if(description?.materials?.default==='entity_emissive_alpha'&&description.textures?.default&&!description.textures.light12){
    const skin=dir+'/RP/'+description.textures.default+'.png'
    if(fs.existsSync(path.join(base,skin)))energy={maps:[copy(skin)],levels:{}}
   }
   if(description?.textures?.light12 && description.materials.default==='entity_emissive_alpha'){
    const maps=Array.from({length:13},(_,n)=>copy(dir+'/RP/'+description.textures[n>5?'light'+n:n?'fade'+n:'default']+'.png'))
    const clips=Object.fromEntries(filesAt('animations').flatMap(d=>Object.entries(d.animations).map(([name,a])=>[name.split('.').pop(),a])))
    const levels={}
    for(const [name,clip] of Object.entries(clips)){
     levels[name]=[]
     for(let i=0;i<=Math.round(clip.animation_length*100);i++){
      const value=lighting(id,name,i/100,clips)
      if(value!==levels[name].at(-1)?.[1])levels[name].push([i/100,value])
     }
    }
    energy={maps,levels}
   }
   for(const [alias,key] of Object.entries(aliases)){
    const fx=custom.get(key)??(key.startsWith('minecraft:')?key:null)
    if(!fx)throw Error('Missing effect '+key+' in '+dir)
    effects[alias]=fx
   }
  }
  const fx=Object.keys(effects).length?file+'.effects.json':undefined
  if(fx){
   fs.mkdirSync(path.dirname(path.join(dist,fx)),{recursive:true})
   fs.writeFileSync(path.join(dist,fx),JSON.stringify(effects))
  }
  const folder=dir+'/RP/animations/'
  const keys=fs.existsSync(path.join(base,folder))?fs.readdirSync(path.join(base,folder)).filter(n=>n.endsWith('.json')):[]
  const motion=folder+(keys.length===1?keys[0]:stem+'.animation.json')
  const skin=dir+'/RP/textures/entity/'+stem+'.png'
  const pack=fs.existsSync(path.join(base,motion))&&fs.existsSync(path.join(base,skin))
   ? {motion:copy(motion),skin:copy(skin)} : undefined
  catalog.push({pack,energy,portal,fx,file:copy(file),id:stem,theme:file.split('/')[0],preview:preview&&thumbnail(preview),idle:fs.existsSync(path.join(base,idle))?copy(idle):undefined,seats})
 }
 fs.writeFileSync(path.join(dist,'catalog.json'),JSON.stringify(catalog))
 console.log('Built',catalog.length,'projects in',dist)
}
if (process.argv[1]===fileURLToPath(import.meta.url)) await bundle()
