// The eleven custodians of the two watches. Every one lives in its own module with its geometry, surfaces,
// clips and death. This file builds them, samples the clips at 20 fps and lets loose parts lag behind.
import {spells} from './spells.mjs'
import {poser,settle} from './joints.mjs'
import zenith_keeper from './creatures/zenith_keeper.mjs'
import solstice_hart from './creatures/solstice_hart.mjs'
import escapement_crab from './creatures/escapement_crab.mjs'
import equinox_ray from './creatures/equinox_ray.mjs'
import vellum_hare from './creatures/vellum_hare.mjs'
import vigil_cantor from './creatures/vigil_cantor.mjs'
import vesper_arbiter from './creatures/vesper_arbiter.mjs'
import aeon_spindle from './creatures/aeon_spindle.mjs'
import brass_carillon from './creatures/brass_carillon.mjs'
import seraph_lens from './creatures/seraph_lens.mjs'
import archive_scribe from './creatures/archive_scribe.mjs'

export const custodians=[
 zenith_keeper,solstice_hart,escapement_crab,equinox_ray,vellum_hare,vigil_cantor,
 vesper_arbiter,aeon_spindle,brass_carillon,seraph_lens,archive_scribe
]
export const deaths=Object.fromEntries(custodians.map(c=>[c.id,c.death]))

// Add a custodian to the collection in place of a rig written elsewhere.
export function install(rig,products,id){
 const c=custodians.find(c=>c.id===id)
 if(!c)return false
 const {action,story,view,size,egg,paints,spins,build}=c
 const [j,b,d]=rig(id,story,view.span,view.center,size.width,size.height,view.yaw,view.pitch,action)
 // A bar from one point to another. Its length is rounded to whole pixels.
 function beam(paint,from,to,w,d=w){
  const v=to.map((n,i)=>n-from[i]),l=Math.hypot(...v),deg=180/Math.PI
  b(paint,...from.map((n,i)=>n+v[i]/2),w,Math.max(1,Math.round(l)),d,Math.atan2(-v[0],v[1])*deg,Math.asin(v[2]/l)*deg)
 }
 const p=products.at(-1)
 p.bones.length=0
 build({j,b,d,beam})
 Object.assign(p,{custodian:c,egg,paints,...spins&&{spins}})
 return true
}

// Keep turns continuous, then drop the keys that a straight line already covers.
const slack={rotation:.03,position:.006,scale:.002}
function track(values,key){
 if(key==='rotation')for(let n=1;n<values.length;n++)values[n]=values[n].map((v,i)=>v-360*Math.round((v-values[n-1][i])/360))
 const keep=new Set([0,values.length-1])
 ;(function split(a,b){
  let worst=slack[key],at=-1
  for(let n=a+1;n<b;n++){
   const k=(n-a)/(b-a),off=Math.max(...values[n].map((v,i)=>Math.abs(v-values[a][i]-(values[b][i]-values[a][i])*k)))
   if(off>worst){worst=off;at=n}
  }
  if(at>0){keep.add(at);split(a,at);split(at,b)}
 })(0,values.length-1)
 return Object.fromEntries([...keep].sort((a,b)=>a-b).map(n=>[(n/20).toFixed(2),values[n].map(v=>+v.toFixed(3)||0)]))
}
function encode(length,loop,frames){
 const bones={}
 for(const name of new Set(frames.flatMap(Object.keys)))for(const key of ['rotation','position','scale']){
  const rest=key==='scale'?1:0,values=frames.map(f=>[...f[name]?.[key]??[rest,rest,rest]])
  if(values.every(v=>v.every(x=>Math.abs(x-rest)<.0005)))continue
  ;(bones[name]??={})[key]=track(values,key)
 }
 return {animation_length:length,loop,bones}
}

// `base` holds what a clip starts from: the first idle frame for a death.
export function perform(p,base={}){
 const {custodian:c,id}=p,clips={},name=k=>'animation.modelling.'+id+'.'+k
 const list=[['idle',...c.clips.idle,true],['walk',...c.clips.walk,true],[p.action,...c.clips[p.action]],
  ...(spells[id]??[]).map(s=>[s.key,(s.hits.at(-1)+16)/20,c.clips[s.key]]),
  ['hit',...typeof c.clips.hit==='function'?[.4,c.clips.hit]:c.clips.hit],['death',c.death[0],c.death[2]]]
 let first
 for(const [key,length,fn,loop='hold_on_last_frame'] of list){
  const steps=Math.round(length*20),frames=[]
  for(let n=0;n<=steps;n++){
   const q=poser(p)
   if(key==='death')for(const [bone,channels] of Object.entries({...first,...base}))for(const [k,v] of Object.entries(channels))(q.pose[bone]??={})[k]=[...v]
   else c.stance?.(q)
   fn(q,n/steps,n/20)
   frames.push(q.pose)
  }
  const loose=c.loose&&Object.fromEntries(Object.entries(c.loose).filter(([,o])=>!o.except?.includes(key)))
  const eased=loose?settle(p,loose,frames,loop===true,{wind:key==='walk'?20:0,ease:key==='death'?0:5}):frames
  if(key==='idle')first=structuredClone(eased[0])
  clips[name(key)]=encode(length,loop,eased)
 }
 // A creature with feet walks by the distance it covers. `pace` is the ground speed of its stride in pixels per second.
 if(c.pace)clips[name('walk')].anim_time_update='q.anim_time + q.delta_time * math.min(q.ground_speed, 3) * '+ +(16/c.pace).toFixed(4)
 return clips
}
