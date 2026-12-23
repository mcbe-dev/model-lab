import {sculpt,apply,matrix,angles} from './kit.mjs'
import {frame,rigOf,lowest} from './motion.mjs'
import {wave,ramp,pulse,key,ring,land} from './curves.mjs'

// Wet hide. Every body segment is laid along the spine, so its top face is the back and its bottom face
// the chest. The back shines wet up to the nape.
const pelt=({side,x,y,n,j})=>{
 if(side==='top')return y<21&&Math.abs(x+.7*n)<1.6+1.1*n?['slate',2,'hide']:['umber',3,'hide']
 if(side==='bottom')return ['umber',3,'hide']
 return ['umber',side==='front'||side==='back'?3:j<1+n?4:3,'hide']
}
const bib=({side,j,H,n,...at})=>side==='bottom'?['sand',4,'hide']:side!=='top'&&H-1-j<2+1.2*n?['sand',3,'hide']:pelt({side,j,H,n,...at})
// The face: tan around the eyes, so that they read, under a dark cap with a widow's peak.
const face=({side,x,j,n,...at})=>side==='front'?Math.abs(x)+.5*n<1.1&&j<4||j<1?['umber',3,'hide']:['sand',2,'hide']:pelt({side,x,j,n,...at})
// The forearm turns from pelt to bare dark skin towards the wrist.
const sleeve=({side,y,n})=>y+1.2*n>4.6?['umber',3,'hide']:['tar',3,'hide']
export const model=sculpt({id:'buoy_sea_lion',action:'balance',
 story:'A harbor sea lion performs for the dock crew with a lit marker buoy on its nose. It tosses the buoy into a full spin, claps once and catches it again.',
 span:48,center:19.5,size:[1.1,1.9],color:'#7d513c',yaw:.42,pitch:.2,
 paints:{pelt,bib,face,sleeve,fin:['tar',3,'hide'],cream:['sand',4,'hide'],lobe:['umber',2,'hide'],nose:['dark',1,'cast'],
  enamel:['rose',3,'cast'],chalk:['white',4,'cast'],brass:['bronze',3,'cast'],hair:['white',4,'flat']}},
({bone,box,within,eyes,sides,tag})=>within([0,0,-2],{},()=>{
 // One rounded length of body under the back line from a (rear) to b (front), both [z,y].
 const loin=(paint,a,b,w,h,more=2)=>{
  const d=Math.round(Math.hypot(a[0]-b[0],a[1]-b[1]))+more
  within([0,(a[1]+b[1])/2,(a[0]+b[0])/2],{pitch:Math.atan2(b[1]-a[1],a[0]-b[0])*180/Math.PI},()=>{
   box('pelt',[0,-h/2,0],[w,Math.max(2,h-4),d-1])
   box(paint,[0,-h/2,0],[w-2,h-1,d])
   box(paint,[0,-h/2,0],[w-4,h,d+1])
  })
 }
 const back=[[17,4],[12.6,5.9],[8.2,8.4],[3.9,11.7],[.2,15.6],[-2.4,19.6]]
 bone('trunk',[0,8.2,1])
 loin('bib',back[3],back[4],12,11)
 box('bib',[0,10.4,-7],[8,4,7],{pitch:76})
 box('bib',[0,10.7,-7.3],[6,4,5],{pitch:76})
 bone('rump',[0,6.8,4.5],'trunk')
 loin('pelt',back[2],back[3],10,9)
 box('pelt',[0,4.4,5.8],[8,5,9],{pitch:14})
 bone('hips',[0,5.2,8.6],'rump')
 loin('pelt',back[1],back[2],8,6)
 loin('pelt',back[0],back[1],6,4,1)
 for(const s of sides){
  bone('fin_'+tag(s),[s*2,1.9,14.6],'hips')
  box('fin',[s*2.6,1.4,15.8],[3,2,4],{yaw:s*24})
  box('fin',[s*4.3,.75,19],[4,1,5],{yaw:s*32,art:{top:['....','....','a.a.','a.a.','a.a.']}})
 }
 for(const s of sides){
  const k=tag(s)
  bone('leg_'+k,[s*4.4,9.8,-3.2],'trunk')
  box('pelt',[s*5.2,8.3,-1.9],[4,7,6],{roll:s*18,pitch:24})
  bone('shin_'+k,[s*6,6.4,-.4],'leg_'+k)
  box('sleeve',[s*7.1,5.1,-2.7],[3,7,4],{roll:s*22,pitch:42})
  bone('paw_'+k,[s*8,1.1,-5],'shin_'+k)
  box('fin',[s*8.2,1.5,-5.2],[4,2,3],{yaw:-s*40})
  bone('blade_'+k,[s*8,.7,-5],'paw_'+k)
  within([s*8,.75,-5],{yaw:-s*40},()=>{
   box('fin',[0,0,-3.2],[5,1,6])
   box('fin',[s*.2,-.25,-7],[4,1,4],{art:{top:['a.a.','a.a.','....','....']}})
  })
 }
 bone('neck',[0,14,-3.6],'trunk')
 loin('bib',back[4],back[5],9,9,3)
 bone('head',[0,18.8,-5.2],'neck')
 within([0,20.4,-6.6],{pitch:10},()=>{
  box('face',[0,-.2,.2],[10,6,6])
  box('face',[0,0,0],[8,8,7])
  box('pelt',[0,.4,.8],[6,8,8])
  eyes([3.85,1.7,-3.5],'head',{w:2,h:3,rows:['WK','KK','Kk']})
  within([0,-1.9,-3.2],{pitch:10},()=>{
   box('cream',[0,0,-2.1],[5,3,5])
   for(const s of sides)box('cream',[s*1.7,-.4,-3.4],[3,3,3],{roll:s*8})
   for(const s of sides){
    bone('whisker_'+tag(s),[s*3,-.5,-3.8],'head')
    for(const [y,r] of [[0,8],[-1.1,-14]])box('hair',[s*4.8,y,-3.6],[4,1,1],{roll:s*r,yaw:s*-14,inflate:-.25})
   }
   bone('jaw',[0,-1.6,-.4],'head')
   box('cream',[0,-2,-2.2],[4,2,4])
   bone('snout',[0,1.4,-3.6],'head')
   within([0,1.3,-3.6],{pitch:-20},()=>{
    box('nose',[0,0,0],[3,2,2])
    // The buoy stands on its foot, so the pivot is the point where it touches the nose.
    bone('buoy',[0,1,0],'head')
    box('brass',[0,1.4,0],[2,1,2],{inflate:-.1})
    box('steel',[0,3.3,0],[1,4,1])
    // Eight staves in turn red and white, so that a spin shows, under a bronze hoop and a caged lamp.
    bone('drum',[0,1,0],'buoy')
    box('enamel',[0,5.4,0],[5,1,5])
    for(let i=0;i<4;i++){
     const y=-.3*(i%2)
     box(i%2?'chalk':'enamel',[0,7.6+y,0],[8,4,3],{yaw:45*i,inflate:.05})
     box('brass',[0,7.6+y,0],[9,1,4],{yaw:45*i,inflate:-.15})
    }
    box('chalk',[0,9.7,0],[5,1,5])
    box('brass',[0,10.5,0],[4,1,4])
    box('light',[0,11.9,0],[2,2,2],{inflate:.2})
    for(const [x,z] of [[1,1],[-1,1],[1,-1],[-1,-1]])box('brass',[1.5*x,12,1.5*z],[1,3,1],{inflate:-.2})
    box('enamel',[0,13.5,0],[4,1,4],{inflate:.2})
    box('brass',[0,14.5,0],[2,1,2])
   })
  })
  for(const s of sides){
   bone('ear_'+tag(s),[s*4.6,.8,1.6],'head')
   box('lobe',[s*5.1,.2,2.4],[1,2,3],{roll:s*24,pitch:-20})
  }
 })
}))
const flip=m=>m.map((_,i)=>m.map(row=>row[i]))
const times=(a,b)=>flip(flip(b).map(v=>apply(a,v)))
const both=[['l',-1],['r',1]],belly=['trunk','rump','hips']
// Rest the belly on the floor, or `up` units above it, and lay the hind flippers flat.
const sit=(q,up=0)=>{
 const rig=rigOf(q.p),tilt=belly.reduce((sum,n)=>sum+(q.pose[n]?.rotation[0]??0),0)
 q.move('trunk',0,lowest(rig,{},belly)+up-lowest(rig,q.pose,belly))
 for(const [k] of both)q.turn('fin_'+k,-tilt)
}
// The point of the nose that carries the buoy, and a way to put the foot of the buoy anywhere with any turn.
const nose=q=>{const rig=rigOf(q.p),f=frame(rig,q.pose,'head');return apply(f.turn,rig.buoy.pivot).map((v,i)=>v+f.shift[i])}
const place=(q,at,turn)=>{
 const rig=rigOf(q.p),f=frame(rig,q.pose,'head'),level=flip(f.turn)
 q.move('buoy',...apply(level,at.map((v,i)=>v-f.shift[i])).map((v,i)=>v-rig.buoy.pivot[i]))
 q.turn('buoy',...angles(times(level,turn)))
}
// Hold the buoy on the nose, upright whatever the neck does and leaning by pitch and roll. `height` is a flight
// path: the nose carries the buoy until the path rises above it and again once it drops below.
const carry=(q,pitch=0,roll=0,height=-99)=>{
 const [x,y,z]=nose(q)
 place(q,[x,Math.max(y,rigOf(q.p).buoy.pivot[1]+height),z],matrix([pitch,0,roll]))
}
// Raise a front flipper off the floor, open to the side, and swing it in with its palm towards the other one.
const hand=(q,k,s,up,clap)=>{
 const mix=(open,shut)=>open*up+(shut-open)*clap
 q.free(k)
 q.turn('leg_'+k,mix(69,99),s*mix(7,27),s*mix(21,6))
 q.turn('shin_'+k,mix(-13,-42),s*mix(-9,-12))
 const palm=times(matrix([mix(24,38),s*(mix(14,54)-40),0]),matrix([0,0,-s*mix(50,90)]))
 q.turn('paw_'+k,...angles(times(flip(frame(rigOf(q.p),q.pose,'shin_'+k).turn),times(palm,matrix([0,s*40,0])))))
}
// The buoy leaves the nose at .45, drops, bounces twice and comes to rest on its hoop and its roof. The middle of its
// float glides from the nose to a spot on the floor while the lowest point follows the fall and the bounces.
const shed=(q,t)=>{
 const roll=key(t,[0,0],[.12,5],[.45,-32],[1,-84],[1.28,-112],[1.5,-97],[1.66,-100])
 const turn=times(matrix([0,34*ramp(t,.45,1.3),0]),matrix([0,0,roll])),[x,y,z]=nose(q)
 if(t<=.45)return place(q,[x,y,z],turn)
 const rig=rigOf(q.p),lean={buoy:{rotation:angles(turn),position:[0,0,0],scale:[1,1,1]}}
 const low=lowest(rig,lean,['buoy','drum'],'head')-rig.buoy.pivot[1],hub=apply(turn,[0,7.4,0])
 const go=1-Math.max(0,(1.66-t)/1.21)**1.9,fall=Math.max(0,1-((t-.45)/.55)**2)
 const hop=(a,b,h)=>t>a&&t<b?4*h*(t-a)*(b-t)/(b-a)**2:0
 place(q,[x+(13.5-x-hub[0])*go,(y+low)*fall+hop(1,1.3,2.6)+hop(1.3,1.46,.6)-low,z+(-20.5-z-hub[2])*go],turn)
}
export const loose={ear_l:{hz:3.6,limit:18},ear_r:{hz:3.6,limit:18},whisker_l:{hz:3.6,limit:9},whisker_r:{hz:3.6,limit:9}}
export const acts={
 // The buoy leans, the nose follows a moment later. In between it holds still, slaps a flipper and glances aside.
 idle:[4,(q,t,u)=>{
  const loop=v=>(v%1+1)%1
  const nod=v=>key(loop(v),[0,0],[.06,5.5],[.15,-4],[.23,2],[.3,0],[.56,0],[.63,-4.5],[.72,3],[.79,-1],[.85,0],[1,0])
  const lean=v=>key(loop(v),[0,0],[.03,0],[.11,-6],[.2,4],[.28,-1.4],[.35,0],[.53,0],[.6,6],[.69,-4],[.77,1.5],[.84,0],[1,0])
  const breath=wave(u*2),look=key(u,[0,0],[.46,0],[.55,-13],[.8,-13],[.92,0],[1,0]),slap=pulse(u,.34,.375,.385,.4)+pulse(u,.42,.455,.465,.48)
  q.turn('trunk',.7*breath)
  q.turn('rump',-.7*breath)
  q.turn('neck',.75*nod(u-.035),.6*look,.9*lean(u-.035))
  q.turn('head',-.5*nod(u-.05),.5*look,-.6*lean(u-.05))
  q.foot('r',{y:1.3*slap})
  q.turn('blade_r',14*slap)
  sit(q)
  for(const [k,s] of both)q.turn('fin_'+k,0,s*9*pulse(u,.3,.42,.6,.78))
  carry(q,nod(u),lean(u))
  q.blink(t,.5,1.75,3.3)
 }],
 // A gallop: both front flippers pull, the back arches and the hips are drawn up behind them, then the chest reaches on.
 walk:[.75,(q,t,u)=>{
  q.walk(u,{l:0,r:1/15},{stride:6.6,lift:2.6,duty:8/15,toe:3})
  const hunch=-Math.cos(2*Math.PI*(u-.06)),dive=wave(u-.18)
  q.turn('trunk',-1-5*dive)
  q.turn('rump',4+7*hunch)
  q.turn('hips',1+5*hunch)
  q.turn('neck',5*wave(u-.22))
  q.turn('head',2*wave(u-.28))
  sit(q,.4*pulse(u,.2,.4,.45,.65))
  carry(q,5*wave(u+.22),4*wave(u+.4))
 },{travel:12.375}],
 // Dip, toss, clap once while the buoy turns in the air, catch it with a give in the neck, then a small bow.
 // The body passes through its rest pose at .42 and 1.12, when the front flippers leave the floor and return.
 balance:[2.2,(q,t,u)=>{
  const dip=pulse(t,0,.26,.28,.42),rear=pulse(t,.42,.66,.86,1.12),give=pulse(t,1.12,1.26,1.28,1.5),bow=pulse(t,1.5,1.74,1.86,2.16)
  const s=(t-.42)/.7,settle=t-1.14
  q.turn('trunk',-6*dip+9*rear-4*give-9*bow)
  q.turn('rump',5*dip-7*rear+3*give+7*bow)
  q.turn('neck',-13*dip+6*pulse(t,.34,.46,.5,.7)-13*give-21*bow)
  q.turn('head',11*dip+6*rear+10*give+20*bow)
  sit(q)
  const up=pulse(t,.42,.62,.9,1.12),clap=pulse(t,.58,.74,.78,.92)
  if(t>.42&&t<1.12)for(const [k,s] of both)hand(q,k,s,up,clap)
  q.turn('jaw',-14*pulse(t,1.2,1.3,1.44,1.6))
  q.turn('drum',0,key(t,[.42,0],[.5,22],[1.04,338],[1.16,360]))
  carry(q,7*ring(settle,2.2,4),-6*ring(settle-.04,1.8,4),s<0||s>1?-99:37*s*(1-s))
  q.shut(.55*pulse(t,1.12,1.2,1.28,1.4)+.9*pulse(t,1.56,1.68,1.84,1.98))
 }],
 hit:[.35,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.turn('trunk',7*jolt)
  q.turn('rump',-6*jolt)
  q.turn('neck',9*jolt,0,5*jolt)
  q.turn('head',4*jolt,-6*jolt)
  sit(q)
  carry(q,-11*key(u,[0,0],[.32,1],[.62,-.35],[1,0]),9*key(u,[0,0],[.36,1],[.68,-.3],[1,0]))
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // The buoy tips off, bounces and rolls to rest. The head looks after it, sinks, and the body lies down flat.
 death:[2.4,(q,t,u)=>{
  const sway=pulse(t,.1,.38,.6,.95),drop=land(t,.75,1.4,1.75),rest=land(t,.95,1.65,1.95)
  q.turn('trunk',3*sway-27*drop,0,-3*sway)
  q.turn('rump',18.7*drop)
  q.turn('hips',11.2*drop)
  q.turn('neck',-58*rest,-8*sway,-6*sway)
  q.move('neck',0,-1.2*rest,-2.4*rest)
  q.turn('head',-5*sway+54*rest,-10*sway+9*rest,-3*rest)
  q.move('head',0,1.5*rest)
  sit(q)
  for(const [k,s] of both){
   q.foot(k,{x:s*3*drop,z:2*drop})
   q.turn('paw_'+k,0,-s*24*drop)
  }
  shed(q,t)
  q.shut(ramp(t,1.35,1.75))
 },{pin:.8,summary:'The death clip lets the buoy tip off the nose, bounce and roll to rest, then sinks the neck and lays the sea lion flat on its belly beside it.'}]
}
