import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'

const here=import.meta.dirname
const clocks={summon:'v.void_wake',death:'v.void_fade'}
const material='RP/materials/entity.material'
export function mergeMaterials(target,source){
 if(!source)return
 const out=(target[material]??={materials:{version:'1.0.0'}}).materials
 for(const [key,value] of Object.entries(source.materials)){
  if(key==='version')continue
  if(key in out&&JSON.stringify(out[key])!==JSON.stringify(value))throw Error('Duplicate material '+key)
  out[key]=value
 }
}

export function installPortal(id,files){
 const desc=files['RP/entity/'+id+'.entity.json']['minecraft:client_entity'].description
 const model=files['RP/models/entity/'+id+'.geo.json']
 const anim=files['RP/animations/'+id+'.animation.json'].animations
 const rc=files['RP/render_controllers/'+id+'.json'].render_controllers
 const [base]=desc.render_controllers, body=rc[base]
 const clips={}
 for(const [key,clock] of Object.entries(clocks)){
  const clip=anim[desc.animations[key]]
  clip.anim_time_update=clock
  // The depth pass excludes the portal sheets. Editing them never changes a crossing.
  clips[key]={...clip,bones:Object.fromEntries(Object.entries(clip.bones).filter(([name])=>!/^(fx_|portal)/.test(name)))}
 }
 const density=['eclipse_engine','eclipse_seed','rift_wyrm','rift_wyrmling'].includes(id)?1:2
 const inputs={'art.png':files['RP/'+desc.textures.default+'.png'],'body.json':JSON.stringify(model),'clips.json':JSON.stringify(clips)}
 const hash=createHash('sha256').update(String(density))
 for(const f of ['compact.py','model.py'])hash.update(fs.readFileSync(path.join(here,'_portal',f)))
 for(const bytes of Object.values(inputs))hash.update(bytes)
 const dir=path.join(here,'../_build/.cache/portal',id,hash.digest('hex'))
 if(!fs.existsSync(path.join(dir,'mask.json'))){
  fs.mkdirSync(dir,{recursive:true})
  for(const [f,bytes] of Object.entries(inputs))fs.writeFileSync(path.join(dir,f),bytes)
  execFileSync(process.env.PYTHON||'python',['-B',path.join(here,'_portal/compact.py'),dir,String(density)],{stdio:'inherit'})
 }
 const {geometry,alpha}=JSON.parse(fs.readFileSync(path.join(dir,'mask.json')))
 model['minecraft:geometry'].push(geometry)
 desc.geometry.clip_event=geometry.description.identifier
 for(const key of Object.keys(clocks)){
  const file='textures/entity/'+id+'_'+key+'_time'
  desc.textures[key+'_time']=file
  files['RP/'+file+'.png']=fs.readFileSync(path.join(dir,key+'.png'))
 }
 const mask=id+'_clip_mask',equal=id+'_clip_body'
 Object.assign(desc.materials,{clip_mask:mask,clip_body:equal})
 mergeMaterials(files,{materials:{
  [mask+':entity_dissolve_layer0']:{'+states':['DisableCulling']},
  [equal+':entity_emissive_alpha']:{depthFunc:'Equal'}
 }})
 const tint={r:'0.0',g:'0.0',b:'0.0',a:alpha}
 rc[base+'.clip_mask']={geometry:'Geometry.clip_event',materials:[{'*':'Material.clip_mask'}],
  textures:['v.void_fade > 0.0 ? Texture.death_time : Texture.summon_time'],
  overlay_color:tint,is_hurt_color:tint,on_fire_color:tint}
 rc[base+'.clip_body']={...body,materials:[{'*':'Material.clip_body'}],part_visibility:[{'*':true},{'fx_*':false},{'portal*':false}]}
 rc[base+'.clip_fx']={...body,part_visibility:[{'*':false},{'fx_*':true},{'portal*':true}]}
 const active='v.void_wake < '+clips.summon.animation_length+' || v.void_fade > 0.0'
 desc.render_controllers=[{[base]:'!('+active+')'},...['mask','body','fx'].map(k=>({[base+'.clip_'+k]:active}))]
}
