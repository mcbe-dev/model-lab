import {wanted} from '../_build/select.mjs'
import {inks,header} from './header.mjs'
import fs from 'node:fs'
export const order='summon idle walk run jump fly glide attack defense defense_idle defense_attack defense_end healing hit death'.split(' ')
const blend=3,hold=6
export function playlist(clips){
 const rank=k=>order.includes(k)?order.indexOf(k):order.indexOf('hit')-.5
 let frames=0
 const entries=Object.keys(clips).sort((a,b)=>rank(a)-rank(b)).map((key,i)=>{
  const ticks=Math.round(20*clips[key].animation_length)
  if(!ticks)throw Error('Missing duration for '+key)
  const start=frames
  // Aim for 2.5 seconds of uninterrupted motion, with a single lead-in.
  const repeats=clips[key].loop===true&&ticks<40?Math.min(5,Math.max(2,Math.round(50/ticks))):1
  const lead=i?blend:0
  frames+=ticks*repeats+lead
  return {key,ticks,start,lead,repeats}
 })
 return {entries,frames:frames+hold}
}
function mix(a,b,u){
 for(const [bone,pose] of Object.entries(b))for(const channel of ['position','rotation','scale']){
  pose[channel]=pose[channel].map((v,j)=>a[bone][channel][j]*(1-u)+v*u)
 }
 return b
}
// Extra blend frames leave every original clip at its full duration.
export function renderReel(gifenc,file,clips,sample,draw){
 if(!wanted(file))return
 const {entries,frames}=playlist(clips)
 const gif=gifenc.GIFEncoder()
 const palette=gifenc.quantize(Buffer.concat(entries.flatMap(({key,ticks})=>
  [.25,.65].map(f=>draw(sample(key,ticks*f/20),key,ticks*f/20).data))),256-inks.length).concat(inks)
 for(let i=0;i<frames;i++){
  const index=entries.findLastIndex(e=>i>=e.start)
  const {start,key,ticks,lead,repeats}=entries[index]
  const local=i-start-lead
  const t=local>=ticks*repeats?ticks/20:Math.max(0,local)%ticks/20
  let pose=sample(key,t)
  if(local<0){
   const prev=entries[index-1]
   pose=mix(sample(prev.key,prev.ticks/20),pose,(local+blend)/blend)
  }
  const im=header(draw(pose,key,t,i),entries,i,frames)
  gif.writeFrame(gifenc.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
 }
 gif.finish()
 if(!fs.existsSync(file)||!fs.readFileSync(file).equals(gif.bytes()))fs.writeFileSync(file,gif.bytes())
 console.log(file,frames,'frames',entries.map(e=>e.key).join(' -> '))
}
