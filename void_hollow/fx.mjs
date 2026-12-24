import {PNG} from 'pngjs'
import fs from 'node:fs'
const sheet=PNG.sync.read(fs.readFileSync(new URL('./pixelfx.png',import.meta.url)))
const zero=[0,0,0]
export function sprites(bones){
 const fx=Array.from({length:24},(_,n)=>{
  const name='fx_'+n
  const slot=n<8?2+n%2+4*Math.floor(n/2):16+n-8
  const uv=[slot%4*64,Math.floor(slot/4)*32]
  return {name,pivot:zero,cubes:[{origin:[-16,-16,0],size:[32,32,0],uv,paint:name}]}
 })
 bones.push(...fx)
 return fx
}
export function paintFx(im,fx){
 for(const [n,{cubes:[{uv:[u,v]}]}] of fx.entries()){
  for(let j=0;j<32;j++)for(let i=0;i<32;i++){
   const src=4*((Math.floor(n/12)*32+j)*sheet.width+n%12*32+i)
   for(const x of [i,63-i])im.data.writeUInt32BE(sheet.data.readUInt32BE(src),4*((v+j)*im.width+u+x))
  }
 }
}
// The hit clip plays over another clip that hides the planes in game. Blockbench plays it alone.
export function hideInEditor(animators,uuid){
 for(let n=0;n<24;n++){
  const name='fx_'+n
  animators[uuid(name)]={name,type:'bone',keyframes:[{channel:'scale',time:0,uuid:uuid('hit'+name+'scale'),interpolation:'linear',data_points:[{x:'0',y:'0',z:'0'}]}]}
 }
}
function at(track,t){
 if(!track)return zero
 const keys=Object.entries(track)
 let [time,value]=keys[0]
 for(const [k,v] of keys.slice(1)){
  if(t<=+k)return v.map((x,i)=>value[i]+(x-value[i])*(t-time)/(k-time))
  time=k;value=v
 }
 return value
}
// Each cel has a pair of bookend keys so exactly one plane is visible per tick.
export function fxTracks(p,action,clip){
 const result={},end=clip.animation_length,watch=p.id==='void_watcher'
 if(action==='hit')return result
 const portal=action==='summon'||action==='death'
 const charge=action==='ranged'||action==='attack'&&(watch||p.boss)
 const release=watch?1.95:p.boss?2:1.4
 const path=clip.bones.portal,unit=p.span/45
 const round=v=>v.map(x=>+x.toFixed(4))
 for(let n=0;n<24;n++){
  const tracks=result['fx_'+n]={scale:{'0.00':zero,[end.toFixed(2)]:zero}}
  const add=(channel,t,v)=>(tracks[channel]??={})[t.toFixed(2)]=round(v)
  const visible=[]
  for(let f=1;f<Math.round(end*20);f++){
   const t=f/20
   if(portal&&n<12&&Math.floor(f/2)%12===n){
    const scale=at(path.scale,t)[0]
    // Keep the sprite just above the floor, independent of its radius and the sinking body.
    if(scale>0)visible.push([f,scale*(watch ? .565 : .86),[0,.08,0],[90,at(path.rotation,t)[1],0]])
   }
   if(charge&&n>=12){
    const start=watch ? .45 : .25,age=t-release
    if(t<start||age>=.35)continue
    const fraction=Math.min(1,(t-start)/(release-start))
    const cel=age<0?Math.floor(fraction*12):Math.floor(age*24+1e-6)%12
    if(cel!==n-12)continue
    const pos=watch?at(clip.bones.bolt.position,Math.min(t,release)):[0,p.cast.y,p.cast.z-6*unit]
    if(watch)pos[1]+=18
    const size=watch?25:p.span*.48
    const diameter=age<0?size*(.38+.62*fraction)*Math.min(1,(t-start)/.2):size*(1+age*3)*(1-age/.35)
    visible.push([f,diameter/32,pos,[0,0,age<0?0:age*180]])
   }
  }
  for(const [k,[f,scale,pos,rot]] of visible.entries()){
   const t=f/20
   if(visible[k-1]?.[0]!==f-1)add('scale',t-.01,zero)
   add('scale',t,[scale,scale,scale]);add('position',t,pos);add('rotation',t,rot)
   if(visible[k+1]?.[0]!==f+1){
    add('scale',t+.04,[scale,scale,scale]);add('position',t+.04,pos);add('rotation',t+.04,rot)
    add('scale',t+.05,zero)
   }
  }
  for(const [channel,track] of Object.entries(tracks)){
   if(channel!=='scale'){
    add(channel,0,zero);add(channel,end,zero)
   }
   tracks[channel]=Object.fromEntries(Object.entries(track).sort(([a],[b])=>a-b))
  }
 }
 return result
}
