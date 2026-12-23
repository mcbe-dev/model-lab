import {sculpt,matrix} from './kit.mjs'
import {noise} from './paint.mjs'
import {wave,ramp,fade,pulse,key,ring,land} from './curves.mjs'

// The keg lies on its side with the bottom end raised. `inKeg` gives a texel's place across, up and along it.
const keg=[0,7.8,8],slope=-6,turn=matrix([slope,0,0])
const inKeg=(x,y,z)=>{const d=[x-keg[0],y-keg[1],z-keg[2]];return [0,1,2].map(i=>turn[0][i]*d[0]+turn[1][i]*d[1]+turn[2][i]*d[2])}
// Staves: two boards to a side, black inside, a worn rose band around the belly and weed where it drags.
const stave=({x,y,z,side,i,n})=>{
 const [a,b,c]=inKeg(x,y,z)
 if(side==='bottom')return ['dark',n>.3?2:1,'flat']
 if(side!=='top')return ['oak',1,'flat']
 const seam=i%3===2?-1:0,grain=noise(a*1.3,b*1.3,c/4,3),streak=grain>.63?1:grain<.36?-1:0
 if(Math.abs(c)<2.1&&n<.6)return ['rose',(b<-3?1:2)+seam+streak,'flat']
 if(b<-4.4&&n>.1)return ['reef',1+streak,'flat']
 return ['oak',(b>2?3:b<-4?1.6:2.5)+seam+streak,'flat']
}
const hoop=({n})=>n>.62?['reef',3,'cast']:['bronze',2,'cast']
// A strawberry hermit: red back, coral flanks, cream belly and a few round cream freckles.
const freckle=(x,y,z)=>noise(x/1.15,y/1.15,z/1.15,21)>.81
const shell=({x,y,z,normal,n})=>freckle(x,y,z)?['blush',4,'flat']:y+.6*n<4?['blush',3,'hide']:['coral',normal[1]>.6?1.4:2.8,'hide']
// Walking legs: deep red thighs, coral shins, cream tips.
const limb=({y,n})=>y+.4*n<2.5?['pearl',3,'hide']:['coral',y>5.4?1.6:3.2,'hide']
// Eyeballs are freckled coral cups with a plain deep red lid.
const ball=({x,y,z,normal})=>Math.abs(normal[0])>.6&&freckle(x,y,z)?['blush',4,'flat']:['coral',normal[1]>.6?1.3:3,'hide']
// The claws are deep red at the wrist and glow orange towards the fingers.
const claw=({x,y,z,n})=>freckle(x,y,z)?['blush',4,'flat']:['coral',y+n<9.6?1.5:y+n<12.4?3:4,'hide']
const nip=({z,n})=>z+.3*n<-14.2?['pearl',3,'hide']:['coral',z<-12.4?3.4:2,'hide']
export const model=sculpt({id:'keg_hermit',action:'hide',
 story:'A hermit crab has moved into a salvaged rum keg and drags it along the quay. When startled it slides back inside and shuts the door with its big claw.',
 span:48.5,center:8.8,size:[1.3,1],color:'#dd5650',yaw:.6,pitch:.26,
 paints:{stave,shell,limb,claw,nip,hoop,ball,lid:['oak',2,'plank'],brass:['gold',2,'cast'],soft:['rose',1,'hide'],stalk:['coral',2,'hide'],tip:['pearl',3,'hide'],feeler:['coral',3,'flat']},
 inks:{m:['coral',0],e:['coral',3],f:['blush',4]}},
({bone,box,bar,ring,within,eyes,sides,tag})=>{
 bone('trunk',[0,5,-5.4],'body')
 box('shell',[0,5.3,-5.4],[8,5,7])
 box('shell',[0,6.35,-5.2],[6,5,5])
 box('soft',[0,6,-.9],[5,5,5])
 bone('head',[0,6,-8],'trunk')
 box('shell',[0,5.75,-9.3],[6,5,2],{inflate:.15,art:{front:['......','e....e','em..me','eemmee','ffffff']}})
 // The left stalk is a little longer, so the eyes never sit in one line.
 for(const s of sides){
  const t=tag(s),up=s<0?.8:0,z=s<0?-8.7:-8.3
  bone('stalk_'+t,[s*2,7.6,-8.4],'head')
  box('stalk',[s*2.7,9.6+up/2,-8.4],[2,5,2],{roll:-s*16})
  bone('eye_'+t,[s*3.4,11.4+up,-8.5],'stalk_'+t)
  box('ball',[s*3.45,13+up,z-.5],[4,4,3],{inflate:.3})
  eyes([3.45,13+up,z-2.35],'eye_'+t,{w:4,h:4,only:s,rows:['eWWe','WWKW','WKKW','eKKe']})
  // The antennae rise behind the eyes, so they never cross the face.
  bone('feeler_'+t,[s*.9,8,-6.3],'head')
  within([s*.9,8,-6.3],{pitch:15,roll:-s*18},()=>{
   box('feeler',[0,3.4,0],[1,7,1],{inflate:-.12})
   bone('whip_'+t,[0,6.8,0],'feeler_'+t)
   within([0,6.8,0],{pitch:-14,roll:-s*30},()=>box('feeler',[0,2.3,0],[1,5,1],{inflate:-.2}))
  })
 }
 // The crusher claw is as wide as the keg mouth: it is the front door. It hangs from the trunk, not from the
 // arm, so that it can close the mouth from outside while the crab pulls back.
 const wrist=[-7.6,4.4,-12]
 bone('arm_l',[-3.4,5,-8.2],'trunk')
 bar('claw',[-3.2,5,-7.8],[-7.2,4.4,-11.6],3,3)
 bone('claw_l',wrist,'trunk')
 within(wrist,{pitch:-8,roll:10},()=>{
  box('claw',[0,2.7,0],[7,5,4])
  box('claw',[.1,3,.15],[5,7,5])
  box('claw',[-2.3,7.3,.1],[4,4,4],{inflate:-.1,roll:12})
  box('tip',[-2.2,10.6,0],[2,4,2],{inflate:.2,roll:-20})
  bone('pincer_l',[2,5.4,0],'claw_l')
  within([2,5.4,0],{roll:-20},()=>{
   box('claw',[.3,2,.1],[3,5,3],{inflate:.05})
   box('tip',[-.3,5.3,0],[2,4,2],{roll:26})
  })
 })
 bone('arm_r',[3.4,5,-8.2],'trunk')
 bar('stalk',[3.2,5,-7.8],[6.2,4.8,-9.8],2)
 bone('claw_r',[6.4,4.8,-10],'arm_r')
 within([6.4,4.8,-10],{yaw:14,pitch:12},()=>{
  box('nip',[0,0,-1.2],[3,4,3])
  box('nip',[0,-1.2,-3.9],[2,1,3],{inflate:.1})
  bone('pincer_r',[0,.6,-2.4],'claw_r')
  box('nip',[0,1.5,-4],[2,1,4],{inflate:.1,pitch:18})
 })
 for(const s of sides)[[-8,s<0?14:30],[-5.6,4],[-3.4,-13]].forEach(([z,a],i)=>{
  const k=tag(s)+i
  bone('leg_'+k,[s*3.5,5,z],'trunk')
  within([s*3.5,5,z],{yaw:s*a},()=>{
   bar('limb',[0,0,0],[s*3.2,1.9,0],2)
   bone('shin_'+k,[s*3.6,2,0],'leg_'+k)
   bar('limb',[s*3.7,2.4,0],[s*5.2,-1.6,0],2,2,0)
   bar('limb',[s*5.1,-1.4,0],[s*6.1,-4.5,0],1)
  })
 })
 bone('keg',[0,.4,8],'body')
 within(keg,{pitch:slope},()=>{
  for(let i=0;i<8;i++)within([0,0,0],{roll:-45*i},()=>{
   box('stave',[0,6.15,-4],[6,1,8],{pitch:-6.4})
   box('stave',[0,6.17,4],[6,1,8],{pitch:6.4})
  })
  ring('hoop',[0,0,-8],6.1,{wide:2,deep:2})
  ring('hoop',[0,0,-3.8],6.75,{wide:1,deep:1,inflate:.2})
  ring('hoop',[0,0,3.8],6.75,{wide:1,deep:1,inflate:.2})
  ring('hoop',[0,0,7.7],6.15,{wide:1,deep:2,inflate:.1})
  box('lid',[0,0,7.3],[11,7,1])
  box('lid',[0,0,7.35],[7,11,1],{inflate:.1})
  box('brass',[0,7.7,0],[2,2,2],{inflate:.15})
  box('brass',[0,9.2,0],[4,1,1],{inflate:.1,yaw:24})
 })
})
const feet=['l0','r0','l1','r1','l2','r2']
export const loose={feeler_l:{hz:2.6,limit:26},feeler_r:{hz:2.6,limit:26},whip_l:{hz:3,limit:30},whip_r:{hz:3,limit:30}}
export const acts={
 idle:[4,(q,t,u)=>{
  const breath=wave(u*2),pick=pulse(u,.34,.42,.6,.68)
  q.move('trunk',0,.16*breath)
  q.turn('stalk_l',3*breath,key(u,[0,0],[.1,0],[.17,26],[.34,26],[.42,0],[1,0]),4*breath)
  q.turn('stalk_r',3*breath,key(u,[0,0],[.18,0],[.26,-26],[.5,-26],[.58,0],[.76,0],[.82,20],[.92,20],[1,0]),-3*breath)
  q.turn('arm_r',4*pick,46*pick+5*pick*wave(u*12),0)
  q.turn('pincer_r',10*pick*(1+wave(u*12)))
  q.turn('claw_l',0,0,-2*breath)
  q.turn('pincer_l',0,0,14*pulse(u,.72,.76,.79,.86))
  q.turn('feeler_l',10*wave(u),12*wave(u+.1)),q.turn('feeler_r',10*wave(u+.35),-12*wave(u+.5))
  q.blink(t,.9,2.6)
 }],
 walk:[.8,(q,t,u)=>{
  q.walk(u,{l0:0,r1:.08,l2:.3,r0:.5,l1:.58,r2:.8},{stride:4,lift:1.6,duty:.62})
  q.move('trunk',.3*wave(u),.25*wave(2*u))
  q.turn('trunk',1.5*wave(2*u+.2),2*wave(u),2.5*wave(u+.2))
  q.move('claw_l',0,.4,-.5)
  for(const n of ['l','r'])q.turn('stalk_'+n,3*wave(2*u-.1),0,-2*wave(u+.1))
  const drag=key(u,[0,0],[.35,1.2],[.5,0],[.85,1.2],[1,0])
  q.move('keg',0,0,drag)
  q.turn('keg',1.5*wave(2*u),1.5*wave(u+.6),3*wave(u+.5))
 },{travel:6.45}],
 // A flinch, a dash into the dark, the claw slams shut, the keg rocks. Then two eyes check whether it is safe.
 hide:[2.4,(q,t,u)=>{
  const start=pulse(t,0,.08,.12,.24),slide=key(t,[0,0],[.14,0],[.42,1],[1.08,1],[1.24,.7],[1.6,.7],[1.98,0],[2.4,0])
  const deep=13*slide,rise=1.2*slide,fold=pulse(t,.08,.28,1.86,2.14)
  q.move('trunk',0,.9*start+rise,deep-start)
  // Legs, small claw and antennae fold up and shrink out of sight before they reach the mouth.
  q.free(...feet)
  for(const k of feet){const s=k[0]==='l'?-1:1;q.turn('leg_'+k,0,s*66*fold,s*24*fold);q.turn('shin_'+k,0,0,-s*60*fold);q.size('leg_'+k,1-.45*fold)}
  q.turn('arm_r',0,44*fold);q.size('arm_r',1-.6*fold)
  // The big claw turns across the mouth while it still stands outside, then slams home like a cork. It leaves
  // the same way. Its arm stretches after it, so the two never part.
  const door=pulse(t,.14,.34,1.72,1.96),out=key(t,[0,0],[.12,0],[.28,-1],[.42,4.6],[.48,7.8],[.54,7.4],[.6,7.8],[1.6,7.8],[1.8,-1.2],[1.98,0],[2.4,0])
  const dx=2.1*door,dz=out-deep
  q.move('claw_l',dx,door-rise,dz)
  q.turn('claw_l',8*door,0,-102*door);q.turn('pincer_l',0,0,14*door+16*pulse(t,1.96,2.06,2.1,2.2))
  q.size('arm_l',1-dx/4.2,1,1-dz/3.8)
  // The eyes squeeze shut and drop onto the head. Later they rise over the claw on stretched stalks.
  const tuck=pulse(t,.08,.26,1.08,1.22),small=pulse(t,.08,.26,1.16,1.3),nod=key(t,[0,0],[.08,12],[.22,0],[.9,0],[1.1,-84],[1.2,-84],[1.32,-60],[1.6,-60],[1.98,6],[2.14,0],[2.4,0])
  const peek=1.6*pulse(t,1.08,1.22,1.6,1.8),look=key(t,[0,0],[1.28,0],[1.36,1],[1.42,1],[1.52,-1],[1.58,-1],[1.7,0],[2.4,0])
  const reach=peek-3*tuck,lean=nod*Math.PI/180,close=20*pulse(t,.9,1.08,1.18,1.32)
  q.move('head',0,0,1.2*slide)
  for(const [n,s] of [['l',-1],['r',1]]){
   q.move('stalk_'+n,0,reach*Math.cos(lean),reach*Math.sin(lean))
   // The stalks draw together to pass under the hoop. A glance turns about the upright axis, not the leaning stalk.
   const face=24*look-s*close
   q.turn('stalk_'+n,nod,s*close,s*30*tuck);q.turn('eye_'+n,-.95*Math.min(0,nod),face*Math.cos(lean),-face*Math.sin(lean)-s*30*tuck)
   q.size('eye_'+n,1+.12*start-.35*small,1+.12*start-.45*small,1-.35*small)
   q.turn('feeler_'+n,80*fold);q.size('feeler_'+n,1-.55*fold)
  }
  q.shut(pulse(t,.14,.24,1.16,1.26));q.blink(t,1.42)
  q.turn('body',0,0,9*ring(t-.48,2,2.6))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.4],[1,0])
  q.move('trunk',0,-.6*jolt,2*jolt)
  q.turn('trunk',5*jolt)
  q.turn('keg',4*jolt,0,3*ring(t,3.5,7))
  for(const [n,s] of [['l',-1],['r',1]])q.turn('stalk_'+n,26*jolt,0,-s*8*jolt)
  for(const n of ['l','r'])q.turn('feeler_'+n,8*jolt)
  q.move('claw_l',0,.8*jolt,-.8*jolt);q.turn('claw_l',16*jolt,0,-8*jolt)
  q.turn('arm_r',0,24*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 death:[2.4,(q,t,u)=>{
  const sink=land(u,.36,.6,.74),flop=land(u,.5,.8,.94),droop=ramp(u,.46,.86)
  // Without the crab to hold it up, the raised end of the keg drops flat on the planks.
  q.turn('keg',key(u,[0,0],[.34,0],[.45,6],[.51,4.2],[.58,6],[1,6]),0,7*wave(2.5*u)*fade(u,.1,.55))
  q.move('trunk',0,-2.3*sink,-1.4*sink)
  q.turn('trunk',-7*sink)
  for(const k of feet){const s=k[0]==='l'?-1:1;q.turn('leg_'+k,0,0,s*19*sink);q.turn('shin_'+k,0,0,s*6*sink)}
  for(const [n,s] of [['l',-1],['r',1]]){
   q.move('stalk_'+n,0,-.5*flop,-1.9*flop)
   q.turn('stalk_'+n,-122*flop,0,(s<0?3:-20)*flop);q.turn('eye_'+n,116*flop)
   q.turn('feeler_'+n,-10*droop,0,-s*60*droop);q.turn('whip_'+n,0,0,-s*32*droop)
  }
  q.move('claw_l',-2*flop,.7*flop,1*flop);q.turn('claw_l',-78*flop,-3*flop,-3*flop);q.size('arm_l',1+.4*flop,1,1)
  q.move('arm_r',0,.7*flop,0);q.turn('arm_r',-12*flop,-20*flop)
  // The nearest leg slides back to make room for the small claw.
  q.turn('leg_r0',0,-24*flop)
  q.shut(ramp(u,.62,.76))
 },{pin:.6,summary:'The death clip rocks the keg until its raised end drops flat, lets the crab slump halfway out of the mouth and lays its claws and eyestalks on the planks.'}]
}
