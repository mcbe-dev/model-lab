import {wanted} from '../_build/select.mjs'
import {inks,reelHeader} from './header.mjs'
import fs from 'node:fs'
import {playlist,sampleReel} from './playlist.mjs'
export {playlist,order} from './playlist.mjs'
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
  const {entry:{key},time:t,previous,blend}=sampleReel({entries,frames},i)
  let pose=sample(key,t)
  if(previous)pose=mix(sample(previous.key,previous.ticks/20),pose,blend)
  const im=reelHeader(draw(pose,key,t,i),entries,i,frames)
  gif.writeFrame(gifenc.applyPalette(im.data,palette),im.width,im.height,{palette,delay:50,repeat:0})
 }
 gif.finish()
 if(!fs.existsSync(file)||!fs.readFileSync(file).equals(gif.bytes()))fs.writeFileSync(file,gif.bytes())
 console.log(file,frames,'frames',entries.map(e=>e.key).join(' -> '))
}
