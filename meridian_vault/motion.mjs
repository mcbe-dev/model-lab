import {spells} from './spells.mjs'
import {bake} from './rotor.mjs'
import {death} from './death.mjs'
import {perform} from './menagerie.mjs'
import {bakeSpins} from './spin.mjs'
import {perform as keep} from './custodians.mjs'
export function hover(t){
 const a=t*Math.PI*2/3
 return {position:[.8*Math.sin(a),1.6*Math.sin(a+.8),1.2*Math.cos(a)],
  rotation:[-2*Math.cos(a),6*Math.sin(a),-1.5*Math.sin(a+.5)]}
}
// The astrolabe staff floats on its own clock through every clip that leaves it alone.
function float(clips){
 for(const [name,clip] of Object.entries(clips)){
  if(clip.bones.staff)continue
  const period=name.endsWith('.idle')?3.2:3
  clip.bones.staff={}
  for(const channel of ['position','rotation']){
   clip.bones.staff[channel]=Object.fromEntries(Array.from({length:Math.round(clip.animation_length*20)+1},(_,i)=>
    [(i/20).toFixed(2),hover(i/20*3/period)[channel].map(x=>+x.toFixed(4))]))
  }
 }
}
export function animate(p){
 if(p.custodian){
  const clips=keep(p,p.id==='zenith_keeper'?{staff:hover(0)}:{})
  bake(p.id,clips)
  if(p.id==='zenith_keeper')float(clips)
  return bakeSpins(p,clips)
 }
 if(p.menagerie){
  const clips=bakeSpins(p,perform(p))
  if(clips['animation.modelling.'+p.id+'.death'])return clips
  const idle=clips['animation.modelling.'+p.id+'.idle'],fall=clips['animation.modelling.'+p.id+'.death']=death(p,idle)
  // Bones scaled at rest, such as a rolled sheet, keep that scale while the body falls.
  for(const [name,{scale}] of Object.entries(idle.bones))if(scale)(fall.bones[name]??={}).scale={'0.00':scale['0.00']}
  return clips
 }
 const clips={}
 const skills=spells[p.id]??[]
 const stride=({chime:1.2,bank:2.4,present:.8})[p.action]??1
 for(const [key,length,loop='hold_on_last_frame'] of [['idle',2.4,true],['walk',stride,true],[p.action,1.6],
  ...skills.map(s=>[s.key,(s.hits.at(-1)+16)/20]),['hit',.4]]){
  const skill=skills.find(s=>s.key===key)
  const bones={},moving=key==='walk',act=key===p.action
  clips['animation.modelling.'+p.id+'.'+key]={animation_length:length,loop,bones}
  if(p.action==='inscribe')bones.quill={scale:{'0.00':[.7,.7,.7]}}
  function track(name,fn,channel='rotation'){
   if(!p.bones.some(b=>b.name===name))return
   const bone=bones[name]??={}
   const steps=p.id==='escapement_crab'?8:Math.round(length*20)
   bone[channel]=Object.fromEntries(Array.from({length:steps+1},(_,n)=>{
    const a=n*2*Math.PI/steps
    const value=fn(Math.sin(a),(1-Math.cos(a))/2,a)
    return [(n*length/steps).toFixed(2),value.map((v,i)=>+(channel==='rotation'&&i!==1?-v:v).toFixed(3)||0)]
   }))
  }
  if(skill){
   const last=skill.hits.at(-1)
   const envelope=(bone,fn,channel='rotation')=>track(bone,(s,u,a)=>{
    const t=a*length*20/(2*Math.PI)
    const wind=Math.sin(Math.min(1,t/skill.hits[0])*Math.PI/2)**2
    const decay=Math.cos(Math.max(0,t-last)*Math.PI/32)**2
    const kick=Math.max(...skill.hits.map(h=>Math.max(0,1-Math.abs(t-h)/5)**2))
    return fn(wind*decay,kick,t)
   },channel)
   const slam=key==='pulse',fan=key==='trident',cross=key==='cross',slow=key==='stasis'
   envelope('heart',(w,k)=>[w*5-k*11,0,fan?w*5:0])
   envelope('heart',(w,k)=>[0,w*(slow?6:3)-k*2,0],'position')
   // Hold the gem on the beam axis for its nine visible ticks.
   if(key==='lance'||fan){
    for(const channel of ['rotation','position'])for(const [time,v] of Object.entries(bones.heart[channel])){
     const t=Number(time)*20
     const weight=Math.min(1,Math.max(0,skill.hits[0]-t-2,t-last-9)/5)
     bones.heart[channel][time]=v.map(n=>+(n*weight).toFixed(3))
    }
   }
   envelope('mask',(w,k)=>[-6*w+8*k,0,0])
   envelope('staff',(w,k,t)=>[0,(slam?11:5)*w-(slam?14:3)*k,-w*6-k*5],'position')
   envelope('staff',(w,k,t)=>[slam?0:-w*(fan?38:52)-13*k,0,fan?14*Math.sin(t/5)*w:-w*4])
   for(const r of [-1,1]){
    envelope('arm'+(r+2),(w,k,t)=>[-(cross?55:slow?12:32)*w+17*k,0,r*((cross?77:slow?48:fan?12:9)*w+6*k)])
    envelope('censer'+(r+2),(w,k,t)=>[-20*w+25*k,0,r*w*(slow?30*Math.sin(t/4):cross?-65:18)])
   }
   continue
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
  if(p.action==='bank'){
   const amplitude=moving?1:.65
   track('heart',(s,u,a)=>[3*Math.sin(a+.4),4*s,(act?19:4)*Math.sin(a-.6)])
   track('heart',(s,u,a)=>[1.5*s,1.4*Math.sin(a-.5),0],'position')
   for(const [i,name] of ['tail','tail_mid','tail_end'].entries())
    track(name,(s,u,a)=>[6*Math.sin(a-1-i*.65),amplitude*(14+i*5)*Math.sin(a-1.2-i*.75),0])
  }
  if(p.action==='weigh'){
   const tilt=(s,u)=>act?15*s*u*1.5:(moving?5:3)*s
   track('balance',(s,u)=>[0,0,tilt(s,u)])
   for(const k of [1,3])track('pan'+k,(s,u)=>[0,0,-tilt(s,u)])
  }
  if(p.action==='invert')track('glass',(s,u,a)=>[act?180*(a-Math.sin(a))/(2*Math.PI):0,0,0])
  if(p.action==='toll'){
   for(let i=0;i<7;i++)track('pipe'+i,(s,u,a)=>[0,(act?6:1.5)*Math.sin(a-i*.74),0],'position')
   if(act){
    // Contact at ticks 8 and 24. The bell swings away after each strike.
    track('bell',(s,u,a)=>{
     const t=32*a/(2*Math.PI)
     const swing=dt=>dt>0&&dt<8?Math.sin(Math.PI*dt/8)*Math.exp(-dt/6):0
     return [0,0,13*(swing(t-24)-swing(t-8))]
    })
    for(const k of [1,3])track('mallet'+k,s=>[0,0,(k-2)*39*Math.max(0,(k-2)*s)**3])
   }
  }
  if(p.action==='unseal'){
   track('pupil',s=>[0,0,act?78*s:(moving?32:22)*s])
   for(let i=0;i<6;i++){
    const t=(60*i+30)*Math.PI/180
    track('shutter'+i,(s,u,a)=>{
     const fold=act?35*(1-u):35+(moving?9:4)*Math.sin(a+i*Math.PI/3)
     return [fold*Math.cos(t),-fold*Math.sin(t),act?18*u:0]
    })
   }
  }
  if(p.action==='inscribe'){
   track('mask',(s,u)=>[act?18*u:5,6*s,0])
   track('codex',(s,u)=>[-18,0,0])
   for(const k of [1,3])track('page'+k,(s,u)=>[0,0,(k-2)*(act?27*(1-u):24+3*s)])
   track('quill',(s,u,a)=>[act?5*s:0,0,act?12*Math.sin(3*a)*u:6*s])
   track('quill',(s,u,a)=>[act?-8*u:s,(act?2+Math.abs(Math.sin(5*a))*1.5-4*u:2+u),act?2*Math.sin(4*a)*u:0],'position')
  }
  track('parcel',(s,u)=>[0,act?u:0,act?-4*u:0],'position')
  for(const side of [1,3]){
   const r=side-2
   track('arm'+side,(s,u)=>p.action==='pinch'?[u*(act?17:4),r*s*6,0]:[act?u*(p.action==='chime'?25:side===1?-48:-10):s*r*4,0,r*(act?u*18:3*u)])
   track('claw'+side,(s,u)=>[0,-r*(act?30*s*s:6*u),0])
   track('censer'+side,(s,u)=>[s*14,0,r*s*(act?34:8)])
   track('ear'+side,(s,u)=>[s*9,0,-r*u*(act?38:9)])
   if(moving){
    track('foot'+side,s=>[-r*s*8,0,0])
    track('foot'+side,(s,u,a)=>[0,1.15*Math.max(0,r*Math.cos(a))**2+.5*Math.abs(s),r*1.85*s],'position')
   }
   track('tip'+side,(s,u,a)=>[3*Math.sin(a-2),0,r*6*Math.sin(a-2.8)])
   for(let i=0;i<4;i++){
    track('fin'+side+'_'+i,(s,u,a)=>[
     (moving?5:3)*Math.cos(a-i*.6)/(i+1),0,r*(moving?6:4)*Math.sin(a-i*.72)])
    const sign=p.action==='bow'?r*(i-2):r*(-1)**i
    if(moving){
     track('leg'+side+i,s=>[sign*s*(p.action==='bow'?17:13),0,0])
     track('leg'+side+i,(s,u,a)=>[0,Math.max(0,sign*Math.cos(a))*(p.action==='bow'?.85:2),0],'position')
    }
   }
  }
 }
 const fall=clips['animation.modelling.'+p.id+'.death']=death(p,clips['animation.modelling.'+p.id+'.idle'])
 if(p.action==='inscribe')fall.bones.quill.scale={'0.00':[.7,.7,.7]}
 bake(p.id,clips)
 if(p.id==='zenith_keeper')float(clips)
 return clips
}
