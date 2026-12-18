import {rock,gem} from './palette.mjs'
// Two wafer-thin inserts sit inside each eye. They cross the shell in sequence.
// The second covers the first, so no live iris can reappear during despawn.
export function fracturePixel(mode,x,y,w,h){
 // The upper and lower eyelids meet around a single, broken horizontal slit.
 const n=Math.min(w,h),u=x-Math.floor((w-n)/2),v=y-Math.floor((h-n)/2)
 if(u<0||u>=n||v<0||v>=n)return rock[1]
 const rim=Math.min(u,v,n-1-u,n-1-v)
 const mid=Math.floor(n/2),step=Math.max(1,Math.floor(n/9))
 // Preserve the aperture and its metal rim after the large lenses go dark.
 if(n>=16){
  const round=n===36,X=u+.5-mid,Y=v+.5-mid
  const r=(round?Math.hypot(X,Y):Math.max(Math.abs(X),Math.abs(Y)))/mid
  const lit=X+Y<0
  if(r>.97)return rock[2]
  if(r>.84)return rock[lit?6:3]
  if(r>.73)return rock[1]
  const seam=Math.floor(X/step)*-1+(X>0?step:0)
  const gap=Math.abs(v-mid-seam)
  if(gap<=Math.ceil(step/3))return rock[0]
  if(gap===Math.ceil(step/3)+1)return gem[mode==='flash'?7:1]
  if(mode==='flash')return gem[r<.35?7:lit?6:4]
  if(r<.33)return rock[0]
  if(r<.46)return rock[lit?5:3]
  if(r>.63)return rock[lit?4:2]
  return rock[1]
 }
 const left=u<mid
 const split=mid+(left?-step:0)
 const crack=Math.abs(v-split)<step||Math.abs(u-mid)<step&&v>=mid-step&&v<=mid
 const bevel=u+v<n
 if(mode==='flash'){
  if(crack)return rock[0]
  if(rim===0)return gem[bevel?4:2]
  if(Math.abs(v-split)<=step*2)return gem[7]
  return gem[bevel?6:5]
 }
 if(crack)return rock[0]
 if(rim===0)return rock[bevel?5:2]
 if(rim===1&&n>=7)return rock[1]
 if(v===split+step&&u>=step&&u<n-step)return gem[0]
 return rock[v<split?3:2]
}
export function inserts(bones,select){
 const added=[]
 for(const bone of bones){
  for(const cube of bone.cubes){
   const target=select(bone,cube)
   if(!target)continue
   const [x,y,z]=cube.origin,[w,h,d]=cube.size
   const pad=target.pad??1
   const W=w-2*pad,H=h-2*pad
   for(const sign of target.sides??[-1])for(const mode of ['flash','spent']){
    const name=mode+'_'+(sign<0?'front':'back')+'_'+bone.name
    const depth=mode==='flash'?.12:.24
    const face=z+(sign<0?0:d)+sign*((cube.inflate||0)-depth)
    const plane={origin:[x+pad,y+pad,face],size:[W,H,0],paint:mode}
    added.push({name,pivot:bone.pivot,cubes:[plane]})
   }
  }
 }
 return added
}
export function insertTracks(bones,action,length,tracks){
 for(const {name} of bones){
  const match=/^(spent|flash)_(front|back)_(.+)$/.exec(name)
  if(!match)continue
  const [,mode,side,source]=match
  const original=tracks[source]??{}
  if(action!=='death'){
   if(tracks[source])tracks[name]=original
   continue
  }
  const dark=mode==='spent',sign=side==='front'?-1:1
  const delayed=/satellite|wing|hand|tail/.test(source)
  const start=(dark?.60:.20)+(delayed?.10:0)
  const position={}
  const keys=Object.entries(original.position)
  for(let i=0;i<=Math.round(length*20);i++){
   const t=i/20
   let [at,p]=keys[0]
   for(const [end,q] of keys.slice(1)){
    if(+end>=t){
     const f=(t-at)/(end-at)
     p=p.map((v,j)=>v+(q[j]-v)*f)
     break
    }
    at=end;p=q
   }
   const push=t+1e-6>=start?sign*(dark?.53:.22):0
   position[t.toFixed(2)]=p.map((v,j)=>+(v+(j===2?push:0)).toFixed(4))
  }
  tracks[name]={...original,position}
 }
}
