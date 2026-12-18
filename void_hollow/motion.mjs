const zero=[0,0,0]
const keys=(times,values)=>Object.fromEntries(times.map((t,i)=>[t.toFixed(2),values[i].map(v=>+v.toFixed(3))]))
const line=(...values)=>keys([0,.35,.6,.8,.95,1.25,1.6],[zero,...values,zero])
export function animate(p){
 const idle={},attack={},hit={},death={}
 const moth=p.id==='gloom_moth',bug=p.id==='rift_skitter'
 const wave=f=>{const times=Array.from({length:33},(_,i)=>i/10);return keys(times,times.map(t=>f(t*2*Math.PI/3.2)))}
 for(const {name,pivot} of p.bones){
  const [part,side,idx]=name.split('_'),s=+side||1
  const foot=part==='foot',leg=part==='leg',hand=part==='hand',wing=part==='wing',tail=part==='tail'
  const delta=t=>Math.sin(t*2)
  const lift=moth?1.3:foot||leg?0:hand?1:bug?.35:.65
  idle[name]={position:wave(t=>[0,lift*delta(t),0])}
  if(wing||tail)idle[name].rotation=wave(t=>[0,(wing?34:21)*s*Math.sin(t*4-(tail?.55:0)),s*(tail?4:7)*delta(t)])
  if(part==='jaw')idle[name].rotation=wave(t=>[0,-s*(6+6*delta(t)),0])
  if(hand)idle[name].rotation=wave(t=>[6*delta(t),0,4*s*delta(t)])
  if(part==='head')idle[name].rotation=wave(t=>[0,12*Math.sin(t),0])
  const a=attack[name]={}
  if(bug){
   a.position=line([0,leg?0:-1,2],[0,leg?0:-1,3],[0,2,-6],[0,leg?0:-.8,-5],[0,leg?0:.4,-1])
   if(part==='jaw')a.rotation=line([0,-s*22,0],[0,-s*38,0],[0,-s*27,0],[0,s*14,0],[0,s*6,0])
   if(leg)a.rotation=line([0,0,0],[0,s*(+idx-1)*14,0],[0,s*(+idx-1)*-14,s*7],zero,zero)
  }else if(moth){
   a.position=line([0,3,2],[0,4,3],[0,-3,-7],[0,-5,-9],[0,-1,-3])
   if(wing||tail)a.rotation=line([0,s*34,s*10],[0,s*62,s*12],[0,s*72,0],[0,s*52,-s*4],[0,-s*28,0])
   else a.rotation=line([-8,0,0],[-14,0,0],[-25,0,0],[-18,0,0],[7,0,0])
  }else if(hand){
   a.position=line([s*1,10,1],[s*1,18,3],[0,14,-3],[-s*2,-7,-10],[-s*2,-6,-10])
   a.rotation=line([15,0,s*18],[35,0,s*26],[14,0,s*8],zero,zero)
  }else if(!foot){
   a.position=line([0,1,1],[0,2,2],[0,0,0],[0,-3,-3],[0,-1,-1])
   if(part==='head')a.rotation=line([7,0,0],[12,0,0],zero,[-18,0,0],[-10,0,0])
  }else a.position=keys([0,1.6],[zero,zero])
  const push=foot?0:leg?1:hand?3:2
  hit[name]={position:keys([0,.1,.2,.35,.5],[zero,[0,push*.35,push],[0,0,push*.6],[0,0,-push*.2],zero])}
  if(!foot&&!leg)hit[name].rotation=keys([0,.1,.35,.5],[zero,[9,5,hand?s*15:-7],[-2,-1,2],zero])
  const fall=foot?0:Math.min(pivot[1]*.6,bug?4:11)
  death[name]={
   position:keys([0,.2,.45,.7,.95],[zero,[0,foot?0:1,0],[0,-fall*.35,0],[pivot[0]*.26,-fall*.65,1],[pivot[0]*.52,-fall,2]]),
   rotation:keys([0,.35,.65,.95],[zero,[0,0,-s*13],[25,s*22,s*36],[45,s*45,s*90]]),
   scale:keys([0,.25,.5,.75,.95],[1,1.03,.78,.32,0].map(a=>[a,a,a]))
  }
 }
 const clips={}
 for(const [mode,bones,length,loop] of [['idle',idle,3.2,true],['attack',attack,1.6,false],['hit',hit,.5,false],['death',death,.95,'hold_on_last_frame']]){
  clips['animation.modelling.'+p.id+'.'+mode]={bones,animation_length:length,loop}
 }
 return clips
}
