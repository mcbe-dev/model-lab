import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {atlasPath} from './particle-samples.mjs'
import {owners,parallel,run,json,hash,digest} from './common.mjs'
import {product,changes,snapshot} from './plan.mjs'
import {products} from '../products.mjs'

const options=process.argv.slice(2)
const baseline=options.includes('--baseline'),force=options.includes('--force')
const selected=options.filter(s=>!s.startsWith('--'))
for(const option of options)assert(owners.includes(option)||['--baseline','--force'].includes(option),'Unknown target '+option)
assert(!(force&&baseline))
const targets=owners.filter(o=>!selected.length||selected.includes(o))
const cache='_build/.cache'
fs.mkdirSync(cache,{recursive:true})
const files=()=>execFileSync('git',['ls-files','-z','--cached','--others','--exclude-standard','--',...targets,'_motion','_build','package-lock.json','products.mjs','optimize-*.mjs'],{encoding:'utf8'}).split('\0').filter(f=>f&&!/\/package-lock\.json$/.test(f)).sort()
const initial=files()
const shared=initial.filter(f=>!f.includes('/')||f.startsWith('_build/')||f.startsWith('_motion/'))
const fingerprint=x=>digest(JSON.stringify(x))
const own=(file,owner)=>file.startsWith(owner+'/')
const scenes=owner=>owner+'/previews/'+owner+'.png'
const inputs=(list,owner)=>list.filter(f=>own(f,owner)&&(/\.(mjs|txt|py)$/.test(f)||/^(meridian_vault|void_hollow)\/[^/]+\.png$/.test(f)||f.includes('/textures/particle/')))
const assets=list=>list.filter(f=>/\.(gif|png|bbmodel|mcaddon)$/.test(f))
const allOutputs=(list,owner)=>list.filter(f=>own(f,owner)&&!f.endsWith('.md')&&!f.endsWith('.mjs'))
const before=baseline?{}:snapshot(assets(initial))
const sharedFiles=snapshot(shared.filter(f=>!f.endsWith('.md')))
const sampleUsers=new Set(['aurora_caravan','cinder_foundry','meridian_vault','stormpost_quay','void_hollow'])
const tasks=[]
async function optimize(kind,paths){
 if(!paths.length)return
 const manifest=path.resolve(cache,process.pid+'-'+kind+'.json')
 fs.writeFileSync(manifest,JSON.stringify(paths))
 const writer=['models','entity-atlases'].includes(kind)
 try{await run('optimize-'+kind+'.mjs',writer?['--write']:[],{MODEL_FILES:manifest})}
 finally{fs.unlinkSync(manifest)}
}
for(const owner of targets){
 const common=sampleUsers.has(owner)?{...sharedFiles,particleAtlas:hash(atlasPath)}:sharedFiles
 const state=cache+'/'+owner.replaceAll('/','-')+'.json'
 const prev=!force&&fs.existsSync(state)?json(state):{}
 const source=inputs(initial,owner)
 const signature=fingerprint([common,snapshot(source)])
 if(!baseline&&signature===prev.signature&&prev.files){
  const current=allOutputs(initial,owner)
  if(current.length===Object.keys(prev.files).length&&current.every(f=>prev.files[f]&&(before[f]??hash(f))===prev.files[f]))continue
 }
 const build=owner+'/build.mjs'
 const compile=fs.existsSync(build)&&(signature!==prev.signature||initial.some(f=>own(f,owner)&&!fs.existsSync(f)&&/\/(BP|RP)\/|\.(bbmodel|mcaddon)$/.test(f)))
 const dirty=initial.filter(f=>own(f,owner)&&!f.includes('/previews/')&&/\.(bbmodel|mcaddon|geo.json|animation.json)$/.test(f)&&hash(f)!==prev.exports?.[f])
 tasks.push({owner,state,prev,compile,source,common,dirty,build})
}
if(!tasks.length){console.log('Up to date, 0 render jobs');process.exit(0)}
if(!baseline){
 await parallel(tasks.filter(t=>t.compile).map(t=>()=>run(t.build)))
 const rebuilt=tasks.filter(t=>t.compile||t.dirty.length)
 const rebuiltFiles=files().filter(f=>rebuilt.some(t=>own(f,t.owner)))
 await optimize('models',rebuiltFiles.filter(f=>/\.(bbmodel|mcaddon|geo.json|animation.json)$/.test(f)))
 await optimize('entity-atlases',rebuiltFiles)
}
const current=files()
const jobs=[]
for(const task of tasks){
 const {owner,source,common,prev}=task
 const members=products.filter(p=>p===owner||own(p,owner))
 const metadata=fs.existsSync(owner+'/models.mjs')?(await import('../'+owner+'/models.mjs')).products:[]
 const renderer=fingerprint([common,snapshot(source.filter(f=>!/(build|docs|check|models|blocks|bosses|friends|young|watch)\.mjs$/.test(f)&&(!/\/motion\.mjs$|\/(creatures|founders|crew|machines|karts)\//.test(f)||owner==='meridian_vault')))])
 const plans={}
 const scene=scenes(owner)
 const sceneHash=owner.includes('/')?null:hash(scene)
 let refresh=!owner.includes('/')&&(!sceneHash||sceneHash!==prev.scene||task.compile&&source.some(f=>f.endsWith('/scene.mjs')&&prev.inputs?.[f]!==hash(f)))
 task.members=members
 task.details={}
 for(const dir of members){
  const id=path.basename(dir),entry=metadata.find(p=>p.id===id)
  const single=fs.existsSync(dir+'/render.mjs')||dir==='etc/tide_lantern'
  const worker=single?dir:owner
  const detail=[renderer,entry]
  const input=product(dir,current,detail),last=prev.products?.[dir]
  if(entry?.mob&&fs.existsSync(owner+'/stage.mjs')){
   const stamp=fingerprint([input.base,input.clips])
   if(last?.stamp===stamp)input.frame=last.frame
   else{
    const {vertices,poseAt}=await import('../'+owner+'/rig.mjs')
    const {fit}=await import('../'+owner+'/stage.mjs')
    const bones=json(dir+'/RP/models/entity/'+id+'.geo.json')['minecraft:geometry'][0].bones
    const clips=json(dir+'/RP/animations/'+id+'.animation.json').animations
    const steps=owner==='bamboo_teahouse'?32:8
    const points=Object.values(clips).flatMap(clip=>Array.from({length:steps+1},(_,i)=>
     vertices(bones,poseAt(bones,clip,clip.animation_length*i/steps)))).flat()
    input.frame=fingerprint(fit(points,entry.yaw,entry.pitch,1,1.06))
   }
   input.stamp=stamp
  }
  task.details[dir]={detail,frame:input.frame,stamp:input.stamp}
  const keys=changes(last,input,worker)
  if(!keys.length)continue
  if(keys.includes('*')||keys.includes('stills')||keys.includes('all'))refresh=true
  const plan=plans[worker]??={products:{},solo:single?id:null}
  plan.products[id]=keys
 }
 if(refresh&&!owner.includes('/'))(plans[owner]??={products:{}}).scene=true
 if(!baseline)for(const [worker,plan] of Object.entries(plans)){
  const render=worker+(worker==='etc/tide_lantern'?'/preview.mjs':'/render.mjs')
  console.log('Render',worker,JSON.stringify(plan))
  jobs.push(()=>run(render,[],{MODEL_RENDER:JSON.stringify(plan),HOLLOW_RIG:''}))
 }
 task.docs=!!Object.keys(plans).length||task.compile
}
if(!baseline){
 await parallel(jobs)
 const changed=assets(files()).filter(f=>{
  const task=tasks.find(t=>own(f,t.owner))
  if(!task)return false
  const current=hash(f)
  return current&&(current!==before[f]||current!==task.prev.files?.[f])
 })
 await optimize('png',changed.filter(f=>!f.endsWith('.gif')))
 await optimize('gif',changed.filter(f=>f.endsWith('.gif')))
 await parallel(tasks.filter(t=>t.docs&&fs.existsSync(t.owner+'/docs.mjs')).map(t=>()=>run(t.owner+'/docs.mjs')))
 await run('_build/test.mjs',tasks.map(t=>t.owner))
}
const final=files()
for(const {owner,state,members,details,common} of tasks){
 const inputsNow=snapshot(inputs(final,owner))
 const next={files:snapshot(allOutputs(final,owner)),signature:fingerprint([common,inputsNow]),inputs:inputsNow,scene:hash(scenes(owner)),
  exports:snapshot(final.filter(f=>own(f,owner)&&/\.(bbmodel|mcaddon|geo.json|animation.json)$/.test(f))),
  products:Object.fromEntries(members.map(dir=>[dir,{...product(dir,final,details[dir].detail),frame:details[dir].frame,stamp:details[dir].stamp}]))}
 const bytes=JSON.stringify(next)
 if(hash(state)!==digest(bytes))fs.writeFileSync(state,bytes)
}
console.log(baseline?'Indexed existing outputs':('Build complete, '+jobs.length+' render jobs'))
