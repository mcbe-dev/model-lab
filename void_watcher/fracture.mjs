import {rock,gem} from './palette.mjs'
// Two wafer-thin inserts sit inside each eye. They cross the shell in sequence.
// The second covers the first, so no live iris can reappear during despawn.
export function fracturePixel(mode,x,y,w,h){
 const a=x-(w>>1),b=y-(h>>1)
 const seam=a===Math.round(b*.55)+(b<0?1:0)||b===Math.round(-a*.58)+(a>0?1:0)
 const shard=(a===-1&&b===-1)||(a===1&&b===-1)||(a===0&&b===1)
 const rim=Math.min(x,w-x-1,y,h-y-1)
 const n=(x+Math.floor(y/2)*3)%5
 if(mode==='flash')return seam?'080411':gem[shard?7:rim===0?3+n%2:5+n%3]
 if(seam)return '05030b'
 if(shard)return '794079'
 if(!rim)return rock[n<2?2:4]
 return Math.abs(a)+Math.abs(b)<=2?'0a0611':rock[n<3?1:3]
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
  const start=(dark?.25:.10)+(delayed?.05:0)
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
