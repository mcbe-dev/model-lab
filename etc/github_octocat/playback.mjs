// Offline sampler for this rig's linear tracks and controller transitions.
import fs from 'node:fs'
process.chdir(import.meta.dirname)
const read=p=>JSON.parse(fs.readFileSync(p))
const aliases=read('RP/entity/github_octocat_pet.entity.json')['minecraft:client_entity'].description.animations
const controllers=read('RP/animation_controllers/github_octocat.json').animation_controllers
const tracks=read('RP/animations/github_octocat.animation.json').animations
export const clips=Object.fromEntries(Object.entries(aliases).filter(([,id])=>tracks[id]).map(([key,id])=>[key,tracks[id]]))
const names=read('RP/models/entity/github_octocat.geo.json')['minecraft:geometry'][0].bones.map(b=>b.name)
const states=controllers[aliases.motion].states


const channels=['position','rotation','scale']
const pose=fn=>Object.fromEntries(names.map(b=>[b,Object.fromEntries(channels.map(c=>[c,fn(b,c)]))]))
function sample(track,t,def){
 if(!track)return [def,def,def]
 const keys=Object.keys(track).sort((a,b)=>a-b)
 let prev=keys[0]
 for(const k of keys){
  if(+k>=t){
   const f=k===prev?0:(t-prev)/(k-prev)
   return track[prev].map((v,i)=>v*(1-f)+track[k][i]*f)
  }
  prev=k
 }
 return track[prev]
}
export function single(type,t){
 const clip=clips[type]
 if(clip?.loop===true)t%=clip.animation_length
 return pose((b,c)=>sample(clip?.bones[b]?.[c],t,c==='scale'?1:0))
}
const mix=(a,b,f)=>pose((n,c)=>a[n][c].map((x,i)=>x*(1-f)+b[n][c][i]*f))

import Molang from 'molangjs'
const parser=new Molang()
export function simulate(ticks,inputs){
 let key=controllers[aliases.motion].initial_state,start=0
 const events=[[0,key]]
 for(let tick=1;tick<ticks;tick++){
 const vars={'query.is_on_ground':1,'query.is_in_water':0,'query.ground_speed':0,'query.is_alive':1,'query.is_delayed_attacking':0,'query.hurt_time':0,'query.all_animations_finished':Number(clips[key].loop!==true&&tick-start>=clips[key].animation_length*20),...inputs(tick)}
 for(const transition of states[key].transitions??[]){
 const [[dest,expr]]=Object.entries(transition)
 if(parser.parse(expr,vars)){
 key=dest
 start=tick
 events.push([tick/20,key])
 break
 }
 }
 }
 return events
}
export const duration=8.4
export const route=simulate(168,t=>({'query.is_alive':+(t<150),'query.hurt_time':t===126?1:0,'query.is_delayed_attacking':+(t>=96&&t<116)}))
export function frame(type,t){
 if(type!=='sequence')return single(type,t)
 const i=route.findLastIndex(([start])=>start<=t)
 const [start,state]=route[i],p=single(state,t-start)
 if(i){
 const [prev,k]=route[i-1],len=states[k].blend_transition
 if(t-start<len)return mix(single(k,start-prev),p,(t-start)/len)
 }
 return p
}
