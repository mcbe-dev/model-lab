import {bake} from './rotor.mjs'
export function animate(p){
 const clips={}
 for(const [key,length,loop] of [['idle',2.4,true],['walk',p.action==='chime'?1.2:1,true],[p.action,1.6,false],['hit',.4,false]]){
  const bones={},moving=key==='walk',act=key===p.action
  clips['animation.modelling.'+p.id+'.'+key]={animation_length:length,loop,bones}
  function track(name,fn,channel='rotation'){
   if(!p.bones.some(b=>b.name===name))return
   const bone=bones[name]??={}
   bone[channel]=Object.fromEntries(Array.from({length:9},(_,n)=>{
    const a=n*Math.PI/4
    return [(n*length/8).toFixed(2),fn(Math.sin(a),(1-Math.cos(a))/2,a).map(v=>+v.toFixed(3))]
   }))
  }
  if(key==='hit'){
   track('heart',(_,u)=>[u*9,0,4*u])
   track('heart',(_,u)=>[0,u*1.5,u*2],'position')
   continue
  }
  track('heart',(s,u)=>[0,p.grounded?0:u*(act?3:1.6),0],'position')
  track('heart',(s,u)=>[moving&&!p.grounded?-7:0,0,act&&p.action==='bank'?s*24:0])
  track('mask',(s,u)=>[act&&p.action==='bow'?-35*u:3*s,act?0:s*9,0])
  track('tail',(s,u)=>[s*12,s*20,0])
  track('staff',(s,u)=>[act?-12*u:2*s,0,act?-12*u:1*s])
  track('parcel',(s,u)=>[0,act?u:0,act?-4*u:0],'position')
  for(const side of [1,3]){
   const r=side-2
   track('arm'+side,(s,u)=>p.action==='pinch'?[u*(act?17:4),r*s*6,0]:[act?u*(p.action==='chime'?25:side===1?-48:-10):s*r*4,0,r*(act?u*18:3*u)])
   track('claw'+side,(s,u)=>[0,-r*(act?30*s*s:6*u),0])
   track('censer'+side,(s,u)=>[s*14,0,r*s*(act?34:8)])
   track('ear'+side,(s,u)=>[s*9,0,-r*u*(act?38:9)])
   track('fin'+side,(s,u)=>[0,0,r*s*(moving?23:12)])
   track('tip'+side,(s,u,a)=>[0,0,r*Math.sin(a-.8)*18])
   for(let i=0;i<4;i++){
    const sign=p.action==='bow'?r*(i-2):r*(-1)**i
    if(moving){
     track('leg'+side+i,s=>[sign*s*(p.action==='bow'?20:13),0,0])
     track('leg'+side+i,(s,u,a)=>[0,Math.max(0,sign*Math.cos(a))*2,0],'position')
    }
   }
  }
 }
 bake(p.id,clips)
 return clips
}
