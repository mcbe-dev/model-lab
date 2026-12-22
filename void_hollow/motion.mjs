import {sign} from '../_build/sides.mjs'
import {cast,bossMotion} from './combat.mjs'
import {cycle} from '../_motion/gaits.mjs'
import {machineMotion} from './machines.mjs'
import {poseMotion} from './pose.mjs'
const zero=[0,0,0]
const keys=(times,values)=>Object.fromEntries(times.map((t,i)=>[t.toFixed(2),values[i].map(v=>+v.toFixed(3))]))
const line=(...values)=>keys([0,.35,.6,.8,.95,1.25,1.6],[zero,...values,zero])
export function animate(p){
 const idle={},attack={},hit={},death={},summon={}
 const rig=p.bones.filter(b=>!/^(portal|bolt_|fx_|lid_)/.test(b.name))
 const depth=Math.max(...rig.flatMap(b=>b.cubes.map(c=>c.origin[1]+c.size[1])))+2
 const moth=p.id==='gloom_moth',bug=p.id==='rift_skitter'
 const wave=f=>{const times=Array.from({length:33},(_,i)=>i/10);return keys(times,times.map(t=>f(t*2*Math.PI/3.2)))}
 for(const {name,pivot} of rig){
  const [part,side,idx]=name.split('_'),s=sign(side)||1
  const foot=part==='foot',leg=part==='leg',hand=part==='hand',wing=part==='wing',tail=part==='tail'
  const delta=t=>Math.sin(t*2)
  const lift=moth?1.3:foot||leg?0:hand?1:bug?.35:.65
  idle[name]={position:wave(t=>[0,lift*delta(t),0])}
  if(wing||tail)idle[name].rotation=wave(t=>[0,(wing?34:21)*s*Math.sin(t*4-(tail?.55:0)),s*(tail?4:7)*delta(t)])
  if(part==='jaw')idle[name].rotation=wave(t=>[0,-s*(6+6*delta(t)),0])
  if(hand)idle[name].rotation=wave(t=>[6*delta(t),0,4*s*delta(t)])
  if(part==='head')idle[name].rotation=wave(t=>[0,12*Math.sin(t),0])
  const a=attack[name]={}
  if(p.friend){
   const shell=p.id==='shardback'||p.heavy,fox=p.id==='lantern_kit',ear=part==='ear',owl=p.id==='moon_owlet'||p.flutter
   idle[name]={position:wave(t=>[0,foot?0:(p.airborne?1.2:shell?.2:.42)*delta(t),0])}
   if(wing)idle[name].rotation=wave(t=>[0,0,s*(owl?25:p.airborne?12:3)*Math.sin(t*(owl?6:2))])
   if(ear)idle[name].rotation=wave(t=>[5*delta(t),0,s*16*Math.max(0,Math.sin(t*s))**12])
   if(tail)idle[name].rotation=wave(t=>[p.airborne?13*delta(t):0,fox?19*Math.sin(t):8*delta(t),0])
   if(owl&&part==='head')idle[name].rotation=wave(t=>[0,14*Math.sin(t),8*Math.sin(2*t)])
   const crouch=foot?0:-1
   if(p.airborne)a.position=line([0,2,2],[0,4,3],[0,-1,-6],[0,-3,-8],[0,-1,-2])
   else if(shell){
    const h=part==='head'?1:0
    a.position=line([0,0,1+4*h],[0,0,2+6*h],[0,0,-6+5*h],[0,0,-7+4*h],[0,0,-2+h])
   }else a.position=line([0,crouch,1],[0,crouch,2],[0,fox?3:5,-5],[0,1,-7],[0,crouch,-2])
   if(ear)a.rotation=line([18,0,s*8],[38,0,s*18],[12,0,s*6],[-12,0,0],[7,0,0])
   if(tail)a.rotation=line([-10,0,0],[-20,fox?34:0,0],[14,0,0],[20,fox?-22:0,0],[-6,0,0])
   if(wing)a.rotation=line([0,0,s*23],[0,0,s*50],[0,-s*32,0],[0,-s*44,-s*20],[0,0,s*12])
   if(foot&&!shell)a.rotation=line(zero,[12,0,0],[idx==='0'?36:-26,0,0],[5,0,0],zero)
   if(p.airborne&&!wing&&!tail)a.rotation=line([6,0,0],[12,0,0],[owl?8:-14,0,0],[owl?12:-10,0,0],zero)
  }else if(bug){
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
  // Preserve the silhouette all the way through the surface.
  const folded=p.friend?(wing?[0,0,-s*54]:part==='ear'?[45,0,s*16]:tail?[28,0,0]:part==='head'?[-10,0,4]:zero):wing||tail?[0,s*40,-s*22]:hand?[0,0,12*s]:leg?[0,s*(idx-1)*12,-s*19]:
   part==='head'?[-22,0,10]:part==='jaw'?[0,-s*18,0]:part==='body'?[-9,0,5]:zero
  const sag=p.friend?(p.airborne?3:foot?0:1):hand?6:part==='head'?3:bug&&!leg?2:moth?3:0
  death[name]={
   position:keys([0,.1,.2,.3,.4,.5,.65,.8,.95],[zero,[0,1.4,0],[0,.2,0],[0,-sag*.6,0],[0,-sag,0],[0,-.10*depth-sag,0],[0,-.58*depth,0],[0,-depth,0],[0,-depth,0]]),
   rotation:keys([0,.15,.3,.5,.8,.95],[zero,zero,folded,folded,zero,zero])
  }
  if((p.family??p.id)==='eclipse_engine'&&part==='gear'){
   const a=Number(side)*Math.PI/6
   const offset=(r,fall)=>[r*Math.sin(a),r*Math.cos(a)-fall,0]
   death[name].position=keys([0,.1,.2,.3,.4,.5,.65,.8,.95],
    [zero,offset(1,-1),offset(6,1),offset(9,5),offset(6,10),offset(0,20),offset(-7,.62*depth),offset(-8,depth),offset(0,depth)])
   death[name].rotation=keys([0,.2,.5,.8,.95],[zero,zero,[15,0,Number(side)%2?32:-32],zero,zero])
  }
  if((p.family??p.id)==='rift_wyrm'&&part==='jaw'){
   death[name].position=death.head.position
   death[name].rotation=keys([0,.15,.3,.5,.8,.95],[zero,zero,[-13,0,6],[-17,0,7],zero,zero])
  }
  summon[name]={
   position:keys([0,.25,.45,.7,.9,1.05,1.2],[[0,-depth,0],[0,-depth,0],[0,-.78*depth,0],[0,-.15*depth,0],[0,2,0],[0,.3,0],zero]),
   rotation:keys([0,.45,.85,1.2],[zero,folded,zero,zero])
  }
 }
 const size=p.boss?p.span*.042:p.friend?p.span*.042:bug?1.7:moth?2.45:2.15
 const open=(times,values,angle)=>({
  scale:keys(times,values.map(n=>[n*size,n*size,n*size])),
  rotation:keys([0,times.at(-1)],[zero,[0,angle,0]])
 })
 death.portal=open([0,.25,.35,.5,.8,.9,.95],[0,0,.45,1,1,.5,0],-135)
 summon.portal=open([0,.1,.25,.8,.95,1.1,1.2],[0,.5,1,1,.8,.2,0],155)
 const clips={}
 for(const [mode,bones,length,loop] of [['idle',idle,3.2,true],['attack',attack,1.6,'hold_on_last_frame'],['hit',hit,.5,'hold_on_last_frame'],['death',death,.95,'hold_on_last_frame'],['summon',summon,1.2,'hold_on_last_frame']]){
  clips['animation.modelling.'+p.id+'.'+mode]={bones,animation_length:length,loop}
 }
 const actions=p.boss?[['fly',1.6]]:p.airborne?[['fly',p.id==='starfin'||p.slow?1.2:.6]]:p.friend&&p.id!=='shardback'&&!p.heavy?[['walk',.8],['run',.5],['jump',.5]]:moth?[['fly',.6]]:bug?[['walk',.6],['run',.4],['jump',.5]]:[['walk',1.2],['run',.8]]
 for(const [action,length] of actions){
  const bones={},fast=action==='run',jump=action==='jump'
  for(const {name} of rig){
   const [part,side,index]=name.split('_'),s=sign(side)||1
   const track=bones[name]={}
   const set=(channel,fn)=>{track[channel]=Object.fromEntries(cycle(length,fn).map(([t,v])=>[t.toFixed(2),v]))}
   if(p.friend){
    const owl=p.id==='moon_owlet'||p.flutter,bun=p.id==='duskcap_bun',shell=p.id==='shardback'||p.heavy
    const front=+index%2?-1:1,foot=part==='foot',ear=part==='ear',tail=part==='tail'
    if(p.airborne){
     set('position',a=>[0,1.1*Math.sin(a),0])
     if(part==='wing')set('rotation',a=>[0,-s*12,s*(owl?48*Math.sin(a+.32*Math.sin(a)):19*Math.cos(a))])
     if(tail)set('rotation',a=>[22*Math.cos(a),0,0])
    }else if(jump){
     track.position=keys([0,.1,.25,.5],[zero,[0,foot?1:.4,0],[0,foot?2:0,0],zero])
     track.rotation=keys([0,.1,.25,.5],[zero,[ear?24:0,0,0],[foot?front*32:ear?36:tail?-16:0,0,0],[ear?-8:0,0,0]])
    }else if(foot){
     const phase=front*(bun||fast&&!shell?1:s)
     set('position',a=>[0,(fast?1.9:1.2)*Math.max(0,phase*Math.sin(a)),(fast?2:1.3)*phase*Math.cos(a)])
    }else{
     set('position',a=>[0,(shell?.26:fast?1.4:.6)*Math.sin(a)**2,0])
     // Birds push the head forward on each step and pull it back while the foot is planted.
     if(p.bird&&part==='head')set('position',a=>[0,(fast?1.4:.6)*Math.sin(a)**2,-(fast?1.6:1.2)*Math.max(0,Math.sin(2*a))])
     if(ear||tail)set('rotation',a=>[ear?8+12*Math.sin(a):8*Math.cos(a),tail?16*Math.sin(a):0,0])
    }
   }else if(moth){
    const tail=part==='tail'
    set('position',a=>[0,1.1*Math.sin(a),0])
    if(part==='wing'||tail)set('rotation',a=>[12,s*(22+(tail?25:48)*Math.sin(a-(tail?.85:0))),s*8*Math.cos(a)])
    else set('rotation',a=>[15+4*Math.cos(a),0,0])
   }else if(jump){
    const leg=part==='leg'
    track.position=keys([0,.1,.25,.5],[zero,[0,leg?0:.6,0],[0,leg?2:.3,0],[0,leg?.8:0,0]])
    track.rotation=keys([0,.1,.25,.5],[zero,leg?[0,0,8*s]:[-9,0,0],leg?[0,s*(index-1)*22,-16*s]:zero,leg?[0,0,-6*s]:[10,0,0]])
   }else if(bug){
    // Alternating tripods keep three feet planted during the swing.
    const sign=s*(index==='1'?-1:1)
    if(part==='leg'){
     set('position',a=>[0,(fast?2:1.3)*Math.max(0,sign*Math.sin(a)),(fast?2.5:1.6)*sign*Math.cos(a)])
    }else{
     set('position',a=>[.4*Math.sin(a),(fast?.9:.45)*Math.sin(a)**2,0])
     set('rotation',a=>[fast?6:0,part==='jaw'?-s*(9+5*Math.sin(a)):0,3*Math.sin(a)])
    }
   }else{
    const stride=fast?4:2.8
    if(part==='foot'){
     set('position',a=>[0,(fast?3:2)*Math.max(0,s*Math.sin(a)),stride*s*Math.cos(a)])
    }else{
     const hand=part==='hand'
     set('position',a=>[1.1*Math.sin(a),(fast?1.8:1)*Math.sin(a)**2,hand?-stride*s*Math.cos(a):0])
     set('rotation',a=>[hand?s*15*Math.cos(a):fast?7:2,(part==='head'?-3:6)*Math.cos(a),4*Math.sin(a)])
    }
   }
  }
  clips['animation.modelling.'+p.id+'.'+action]={bones,animation_length:length,loop:jump?'hold_on_last_frame':true}
 }
 const key=type=>'animation.modelling.'+p.id+'.'+type
 const retime=(clip,duration,convert)=>{
  clip.animation_length=duration
  for(const bone of Object.values(clip.bones))for(const [channel,data] of Object.entries(bone)){
   bone[channel]=Object.fromEntries(Object.entries(data).map(([time,v])=>[convert(+time).toFixed(2),v]))
  }
 }
 // Extend anticipation, preserve the 0.2 second contact stroke, ease out on recovery.
 const timing=new Map([[0,0],[.35,.65],[.6,1.3],[.8,1.5],[.95,1.7],[1.25,2.05],[1.6,2.5]])
 if(p.boss){
  bossMotion(p,rig,idle,clips[key('fly')].bones)
  clips[key('attack')]=cast(p,rig,true)
 }else retime(clips[key('attack')],2.5,t=>timing.get(t))
 const duration=p.boss?3.2:2.4
 retime(clips[key('death')],duration,t=>Math.round(t*duration/.95*20)/20)
 if(p.boss)retime(clips[key('summon')],2.4,t=>2*t)
 clips[key('ranged')]=cast(p,rig)
 for(const clip of Object.values(clips)){
  if(clip.bones!==hit)for(const {name} of p.bones.filter(b=>b.name.startsWith('bolt_'))){
   clip.bones[name]??={scale:keys([0,clip.animation_length],[zero,zero])}
  }
  if(clip.bones!==hit&&!clip.bones.portal)clip.bones.portal={scale:keys([0,clip.animation_length],[zero,zero])}
 }
 if(p.id==='eclipse_engine'){
  for(const part of ['rotor','dial']){
   const sign=part==='rotor'?-1:2
   for(const mode of ['summon','death']){
    const clip=clips[key(mode)]
    clip.bones[part].rotation=keys([0,clip.animation_length],[zero,[0,0,90*sign]])
   }
   delete hit[part].rotation
  }
  for(let i=0;i<12;i++){
   const name='gear_'+i
   delete hit[name]
   summon[name]={position:{'0.00':zero,'2.40':zero}}
   const gear=death[name].position
   for(const [t,v] of Object.entries(gear))v[1]=+(v[1]-death.rotor.position[t][1]).toFixed(3)
  }
 }
 if(p.machine)machineMotion(p,clips,rig)
 if(p.pose)poseMotion(p,clips,rig)
 return clips
}
