// Offline sampler for this rig's linear tracks and two animation layers.
import fs from 'node:fs'
process.chdir(import.meta.dirname)
const read=p=>JSON.parse(fs.readFileSync(p))
const aliases=read('RP/entity/void_watcher.entity.json')['minecraft:client_entity'].description.animations
const controllers=read('RP/animation_controllers/void_watcher.json').animation_controllers
const tracks=read('RP/animations/void_watcher.animation.json').animations
export const clips=Object.fromEntries(Object.entries(aliases).filter(([,id])=>tracks[id]).map(([key,id])=>[key,tracks[id]]))
const names=read('RP/models/entity/void_watcher.geo.json')['minecraft:geometry'][0].bones.map(b=>b.name)
const states=controllers[aliases.state].states
export const route=[[0,'idle'],[1.2,'attack'],[4,'idle'],[5.6,'death']]
export const hits=[1.95,4.55],duration=8.25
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
 return pose((b,c)=>sample(clip?.bones[b]?.[c],t,c==='scale'&&b!=='portal'&&!b.startsWith('fx_')?1:0))
}
const mix=(a,b,f)=>pose((n,c)=>a[n][c].map((x,i)=>x*(1-f)+b[n][c][i]*f))
export function composite(t,events=route,impacts=hits){
 // Freeze the outgoing pose at the switch, then blend into the incoming clip.
 function layer(index,at){
  const [start,state]=events[index],local=at-start
  let p=single(state,local)
  if(index){
   const len=states[events[index-1][1]].blend_transition
   if(local<len)p=mix(layer(index-1,start),p,local/len)
  }
  if(state==='death')p.bolt.scale=[0,0,0]
  return p
 }
 const index=events.findLastIndex(([time])=>time<=t)
 const p=layer(index,t),[start,state]=events[index]
 const impact=impacts.findLast(x=>x<=t)
 const dying=state==='death'
 if(impact===undefined||impact>=start&&dying)return p
 const age=(dying?start:t)-impact
 const amount=dying?Math.max(0,1-(t-start)/controllers[aliases.flinch].states.hit.blend_transition):1
 if(age<clips.hit.animation_length&&amount){
  const delta=single('hit',age)
  for(const n of names)for(const c of ['position','rotation'])p[n][c]=p[n][c].map((x,i)=>x+delta[n][c][i]*amount)
 }
 return p
}
export function frame(type,t){
 if(type==='sequence')return composite(t)
 if(type==='hit'){
  const p=single('idle',0),delta=single('hit',t)
  for(const n of names)for(const c of ['position','rotation'])p[n][c]=p[n][c].map((x,i)=>x+delta[n][c][i])
  return p
 }
 return single(type,t)
}
