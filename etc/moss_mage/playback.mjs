// Offline sampler for this rig's linear tracks and two animation layers.
import fs from 'node:fs'
process.chdir(import.meta.dirname)
const read=p=>JSON.parse(fs.readFileSync(p))
const aliases=read('RP/entity/moss_mage.entity.json')['minecraft:client_entity'].description.animations
const controllers=read('RP/animation_controllers/moss_mage.json').animation_controllers
const tracks=read('RP/animations/moss_mage.animation.json').animations
export const clips=Object.fromEntries(Object.entries(aliases).filter(([,id])=>tracks[id]).map(([key,id])=>[key,tracks[id]]))
const names=read('RP/models/entity/moss_mage.geo.json')['minecraft:geometry'][0].bones.map(b=>b.name)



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
