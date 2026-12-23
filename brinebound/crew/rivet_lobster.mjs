import {sculpt,sides as both,tag,matrix,angles} from './kit.mjs'
import {wave,ramp,pulse,key,ring,land} from './curves.mjs'

// Boiled red plate: a dark mottled back, clear red flanks and an orange hem along the belly.
const shell=({y,n,normal})=>normal[1]>.6?['rose',n>.5?-.4:.3,'hide']:['rose',2,'hide']
// Claws are the brightest red in two even tones, so that they stand out from body and legs.
const nipper=({n,normal})=>['rose',(n<-.05?2:3)-(normal[1]>.7?1:0),'flat']
// Legs and arms stay quiet: deep wine down to the knee, orange shins and dark tips.
const limb=({y,n,normal})=>y<1.5?['rose',0,'flat']:y<4.4?['bronze',Math.abs(normal[2])>.7?2:3,'flat']:['rose',n>.6?2:1,'flat']
// Orange shows wherever two plates hinge.
const joint=({normal})=>['bronze',normal[1]>.7?2:3,'hide']
// The tail fan pales to orange along its fringe.
const fin=({x,z,n})=>Math.hypot(x,z-15.4)+n*.6>5.4?['bronze',3,'hide']:['rose',2,'hide']
const rivets=(w,d)=>[...Array(d)].map((_,j)=>[...Array(w)].map((_,i)=>(j===0||j===d-1)&&(i===0||i===w-1)?'y':'.').join(''))
// Bend, length, width and height of the abdomen plates from the carapace back. The fan kicks up behind them.
const abdomen=[[-6,3,9,7],[17,2.8,8,6],[21,2.5,7,5],[21,2.2,6,4]],flare=-94
const spread=[31,1,-32]
// How each claw is held, turned about its own length by roll. The crusher is raised like a fist, the cutter
// reaches forward to the seam it is testing.
const hold={l:[56,20,36],r:[10,29,-50]}
export const model=sculpt({id:'rivet_lobster',action:'snip',
 story:'A lobster in riveted brass plate inspects the hull welds. It tests every seam with a heavy crusher claw and a slim cutter, and snips at the ones that fail.',
 span:49,center:10,size:[1.5,1.3],color:'#d83356',yaw:.75,pitch:.4,
 paints:{shell,nipper,limb,fin,joint,rim:['rose',2.4,'hide'],brass:['gold',1.2,'cast'],tip:['blush',4,'hide'],feeler:['bronze',2,'hide']}},
({bone,box,bar,within,eyes,sides})=>{
 bone('trunk',[0,9,1])
 within([0,10,0],{pitch:5},()=>{
  box('shell',[0,.3,1.9],[8,8,8],{inflate:.3})
  box('shell',[0,-.45,1.5],[10,5,8],{inflate:.3})
  box('shell',[0,4.75,1.9],[5,1,7])
  box('joint',[0,-4.1,.4],[7,2,10])
  // A boiler strap closes the seam between chest and head. Its rivets run over the back.
  box('brass',[0,.35,-3],[9,9,1],{inflate:.35,art:{top:['y.y.y.y.y']}})
  box('brass',[0,-.1,-3.05],[11,5,2],{inflate:.2,art:{left:['y.','..','y.','..','y.'],right:['.y','..','.y','..','.y']}})
  box('brass',[0,5.2,2.3],[3,1,5],{inflate:.1,art:{top:['y.y','...','...','...','y.y']}})
  for(const s of sides)box('brass',[s*5.2,-.4,2.2],[1,4,5],{art:{left:rivets(5,4),right:rivets(5,4)}})
 })
 bone('head',[0,10.6,-4],'trunk')
 within([0,10,0],{pitch:5},()=>{
  box('shell',[0,.1,-5.7],[8,7,4])
  box('shell',[0,-.5,-8.3],[6,5,3])
  box('joint',[0,-3.2,-6.6],[5,2,5])
  // The rostrum: a pointed beak of plate between the eyes.
  within([0,3.3,-6],{pitch:-9},()=>{
   box('shell',[0,.1,-.8],[4,2,6])
   box('shell',[0,.55,-4.9],[2,2,4],{inflate:.1})
   box('brass',[0,.7,-8],[1,1,4],{inflate:.15})
  })
 })
 for(const s of sides){
  bone('stalk_'+tag(s),[s*3.4,13.4,-7.4],'head')
  box('joint',[s*3.6,14.2,-7.8],[2,3,2],{roll:-s*14})
  box('joint',[s*4.35,17,-7.9],[5,5,3])
  // The lid sits well back on the eyeball and leaves the whole eye free.
  box('shell',[s*4.5,19.75,-7.1],[4,1,3],{roll:-s*7,pitch:9})
  eyes([4.35,17,-9.45],'stalk_'+tag(s),{w:4,h:4,only:s,rows:['WWKK','WKKK','KKKK','KKKk']})
  bone('mouth_'+tag(s),[s*1.5,8.6,-9.4],'head')
  box('joint',[s*1.6,7.5,-9.9],[2,3,2],{pitch:14,roll:s*8})
  bone('feeler_'+tag(s),[s*2.6,11,-10],'head')
  bar('feeler',[s*2.4,10.8,-9.6],[s*7.6,13.4,-6.6],1)
  bone('whip_'+tag(s),[s*7.6,13.4,-6.6],'feeler_'+tag(s))
  bar('feeler',[s*7.6,13.4,-6.6],[s*10.8,22.6,5],1)
 }
 for(const s of sides){
  const t=tag(s),heavy=s<0,wrist=heavy?[-11,9.6,-7]:[10.4,7.7,-7.4],[pitch,yaw,roll]=hold[t]
  bone('arm_'+t,[s*3.8,8.6,-5],'trunk')
  bar('limb',[s*3.6,8.4,-5],heavy?[-8.8,8.6,-5.6]:[8.2,7.6,-5.8],3)
  box('joint',wrist.map((v,i)=>v+[-s*.9,-.5,1.1][i]),[4,3,4],{yaw:s*24,roll:s*12})
  bone('claw_'+t,wrist,'arm_'+t)
  within(wrist,{pitch,yaw},()=>within([0,0,0],{roll},()=>{
   if(heavy){
    box('nipper',[s*.1,0,-1.8],[5,4,3])
    box('nipper',[s*.35,.05,-5],[8,5,5],{inflate:.1})
    box('brass',[s*.6,0,-5],[5,6,4],{art:{top:rivets(5,4),bottom:rivets(5,4)}})
    box('nipper',[s*3,.1,-8.9],[3,4,5],{yaw:-s*8})
    box('nipper',[s*3.3,.15,-12.1],[3,3,3],{yaw:s*14})
    box('tip',[s*2.5,.1,-14],[2,2,2],{yaw:s*34})
    box('tip',[s*1.4,.1,-9.4],[1,2,3],{yaw:-s*4})
   }else{
    box('nipper',[0,0,-1.5],[4,3,3],{inflate:-.1})
    box('nipper',[s*.15,.05,-4],[6,3,4],{inflate:.2})
    box('brass',[0,0,-4],[4,4,3],{inflate:.3,art:{top:rivets(4,3),bottom:rivets(4,3)}})
    box('nipper',[s*2.1,.1,-8],[2,3,6],{yaw:-s*6,inflate:-.15})
    box('tip',[s*2.1,.15,-12],[1,2,4],{yaw:s*12})
   }
   const hinge=heavy?[-s*2.6,.1,-6.8]:[-s*1.9,.1,-5.6]
   bone('thumb_'+t,hinge,'claw_'+t)
   within(hinge,{yaw:s*(heavy?24:26)},()=>{
    box('joint',[0,heavy?-.1:0,-.3],heavy?[3,4,2]:[2,3,2],{inflate:heavy?.1:-.15})
    if(heavy){
     box('nipper',[-s*.4,.05,-3],[3,3,4],{inflate:.2})
     box('tip',[s*.4,.1,-6],[2,2,3],{yaw:-s*24})
    }else{
     box('nipper',[0,0,-3.1],[2,2,5],{inflate:.1})
     box('tip',[s*.4,0,-6.7],[1,2,3],{yaw:-s*16,inflate:-.15})
    }
   })
  }))
 }
 for(const s of sides)spread.forEach((a,i)=>{
  const at=[s*4,7.6,-1.6+i*3]
  bone('leg_'+tag(s)+i,at,'trunk')
  within(at,{yaw:s*a},()=>{
   bar('limb',[0,0,0],[s*4.6,1.6,0],2)
   bar('limb',[s*4.4,1.9,.3],[s*7,-3.4,.3],2)
   bar('limb',[s*6.8,-3,.3],[s*8.2,-7.02,.3],1)
  })
 })
 // Overlapping plates. Each one ends in an orange rim and wears a skirt that hangs over the flanks.
 const plate=(i,at)=>{
  const [bend,long,w,h]=abdomen[i]
  bone('tail_'+i,at,i?'tail_'+(i-1):'trunk')
  within(at,{pitch:bend},()=>{
   box('shell',[0,-.1,long-1.8],[w-1,h-1,4])
   box('rim',[0,.05,long+.2],[w,h,1],{inflate:.25})
   box('joint',[0,.5-h/2,long-1.9],[w+1,2,2])
   if(abdomen[i+1])return plate(i+1,[0,0,long])
   bone('telson',[0,0,long],'tail_'+i)
   within([0,0,long],{pitch:flare},()=>{
    box('fin',[0,.4,2.7],[3,1,6],{inflate:.1})
    for(const s of sides){
     bone('fan_'+tag(s),[s*.8,0,.4],'telson')
     within([s*.9,0,.4],{yaw:s*25},()=>box('fin',[s*1,-.1,2.8],[4,1,6],{roll:-s*5}))
     within([s*1.1,-.3,.4],{yaw:s*54},()=>box('fin',[s*1.4,-.4,2.5],[4,1,5],{roll:-s*9}))
    }
   })
  })
 }
 plate(0,[0,10.6,5.6])
})
const times=(a,b)=>a.map(r=>[0,1,2].map(j=>r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j]))
const flip=m=>[0,1,2].map(i=>m.map(r=>r[i]))
const grip=([pitch,yaw,roll])=>times(matrix([pitch,yaw,0]),matrix([0,0,roll]))
// Swing a claw away from its hold and open its thumb, which turns on a pin across the claw.
const claw=(q,k,[pitch=0,yaw=0,roll=0],open=0)=>{
 const rest=grip(hold[k]),now=grip(hold[k].map((v,i)=>v+[pitch,yaw,roll][i])),back=flip(rest)
 q.turn('claw_'+k,...angles(times(now,back)))
 q.turn('thumb_'+k,...angles(times(times(rest,matrix([0,k==='l'?-open:open,0])),back)))
}
// Bend the abdomen plate by plate: positive curls it under, negative lifts it. The fan opens in its own plane.
const curl=(q,f)=>{for(let i=0;i<4;i++)q.turn('tail_'+i,f(i))}
const fan=(q,open)=>{for(const s of both)q.turn('fan_'+tag(s),0,.75*s*open,-.66*s*open)}
const gait={l0:0,r1:.09,l2:.18,r0:.5,l1:.59,r2:.68}
export const loose={feeler_l:{hz:3.2,limit:16},feeler_r:{hz:3.2,limit:16},whip_l:{hz:2.6,limit:26},whip_r:{hz:2.6,limit:26}}
export const acts={
 // It breathes with the tail fan, looks around on its stalks and tries first the cutter, then the crusher.
 idle:[4,(q,t,u)=>{
  const breath=wave(u*2),look=key(u,[0,0],[.1,0],[.17,24],[.36,24],[.44,-20],[.6,-20],[.68,0],[1,0])
  const test=pulse(u,.08,.2,.4,.54),flex=pulse(u,.55,.68,.8,.95)
  q.move('trunk',0,.2*breath)
  q.turn('trunk',.7*breath)
  q.turn('head',1.5*test,.25*look)
  for(const s of both)q.turn('stalk_'+tag(s),-5*pulse(u,.1,.17,.36,.44),look*(s*look<0?1:.7),-.12*look)
  curl(q,i=>1.6*wave(u*2-.09*i))
  q.turn('telson',2.4*wave(u*2-.36))
  fan(q,5*wave(u*2-.3)+3)
  q.turn('arm_r',2*test+.6*breath,0,-2*test)
  claw(q,'r',[7*test+1.4*wave(u*2-.12),-4*test,0],key(u,[0,0],[.12,0],[.22,18],[.29,-34],[.36,16],[.43,-34],[.54,0],[1,0]))
  q.turn('arm_l',.8*wave(u*2-.1),0,-3*flex)
  claw(q,'l',[1.6*wave(u*2-.15)-4*flex,5*flex,0],key(u,[0,0],[.56,0],[.7,20],[.77,20],[.86,-30],[.9,-30],[1,0]))
  const chew=pulse(u,.44,.48,.6,.64)+pulse(u,.88,.91,.97,1)
  for(const s of both)q.turn('mouth_'+tag(s),0,0,s*(9*chew*wave(u*12+(s>0?.5:0))-4*chew))
  q.blink(t,.55,1.7,3.05)
 }],
 // Two alternating sets of three legs, each rippling from front to back. The claws ride along with weight.
 // The legs swing on an arc, so a cycle covers a little less ground than stride over duty.
 walk:[.8,(q,t,u)=>{
  q.walk(u,gait,{stride:4.6,lift:2,duty:.625})
  q.move('trunk',.35*wave(u+.1),.15+.2*wave(2*u+.1))
  q.turn('trunk',1.1*wave(2*u+.3),2*wave(u+.05),1.5*wave(u+.2))
  q.turn('head',-.8*wave(2*u+.35),-1.8*wave(u+.05),-1.4*wave(u+.2))
  for(const s of both){
   const k=tag(s)
   q.turn('stalk_'+k,3*wave(2*u+.1),0,-1.5*wave(u+.1))
   q.turn('arm_'+k,1.6*wave(2*u+.05),0,s*2.2*wave(2*u-.02))
   claw(q,k,[3.6*wave(2*u-.18),2*wave(u-.1),0],-6+4*wave(2*u-.3))
  }
  curl(q,i=>-1.5+2.4*wave(2*u-.11*i))
  for(let i=0;i<4;i++)q.turn('tail_'+i,0,2.6*wave(u-.12*i-.1))
  q.turn('telson',4*wave(2*u-.5),3*wave(u-.6))
  fan(q,4+4*wave(2*u-.55))
 },{travel:6.45}],
 // It crouches, rises with both claws spread high, snips left, right and then both at once.
 snip:[2.4,(q,t,u)=>{
  const coil=pulse(t,0,.24,.3,.46),up=key(t,[0,0],[.26,0],[.54,1.08],[.68,1],[1.86,1],[2.3,0],[2.4,0])
  const jab=(at,k=1)=>k*key(t,[at-.12,0],[at-.02,-.35],[at+.05,1],[at+.22,.25],[at+.36,0])
  const L=jab(.84),R=jab(1.16),B=jab(1.56)
  // Thumb angle: wide open, a snap within a twentieth of a second, a slower release.
  const bite=(...at)=>{
   let a=24*pulse(t,.2,.5,1.86,2.2)
   for(const [m,held] of at)a-=68*pulse(t,m-.02,m+.05,m+.1+held,m+.26+held)
   return a
  }
  q.move('trunk',.5*(R-L),-1.1*coil+1.25*up+.35*B,.5*coil-.7*B)
  q.turn('trunk',-3*coil+6*up-5*B,3*(L-R),2*(L-R))
  q.turn('head',2*coil-3*up+3*B,7*(L-R),0)
  for(const s of both){
   q.turn('stalk_'+tag(s),-4*up,12*(L-R),s*4*up)
   // The antennae fold back out of the reach of the claws.
   q.turn('feeler_'+tag(s),4*up,-s*13*up,s*4*up)
  }
  // Raised, both claws turn their jaws to the front. The cutter arm also swings back to clear the face.
  q.turn('arm_l',-5*L-7*B,0,6*coil-22*up)
  q.move('arm_r',0,.8*up)
  q.turn('arm_r',-5*R-7*B,-28*up,-6*coil+42*up)
  q.turn('claw_l',-6*coil+18*up-20*L-18*B,0,32*up-10*B)
  q.turn('claw_r',-6*coil+58*up-20*R-18*B,-52*up,-57*up+10*B)
  claw(q,'l',[],bite([.84,.02],[1.56,.12]))
  claw(q,'r',[],bite([1.16,.02],[1.56,.12]))
  curl(q,i=>(6*coil-5*up+4*B)*(1-.1*i))
  q.turn('telson',8*coil-9*up+5*B)
  fan(q,-6*coil+18*up+8*B)
  q.shut(.8*pulse(t,1.5,1.58,1.66,1.78))
 }],
 // The jolt throws the claws up, folds the eyes back and snaps the tail under.
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.4],[1,0]),late=key(u,[0,0],[.34,1],[.62,.35],[1,0])
  q.move('trunk',0,-.9*jolt,1.7*jolt)
  q.turn('trunk',7*jolt,0,-3*jolt+2.4*ring(t,3.6,9))
  q.turn('head',5*jolt,0,3*jolt)
  for(const s of both){
   q.turn('stalk_'+tag(s),14*jolt,0,s*5*jolt)
   q.turn('feeler_'+tag(s),0,-s*14*jolt)
  }
  q.turn('arm_l',8*jolt,-8*jolt,-4*jolt)
  q.turn('arm_r',10*jolt,8*jolt,8*jolt)
  claw(q,'l',[10*late,6*late,0],-34*jolt)
  claw(q,'r',[26*late,6*late,0],-34*jolt)
  curl(q,i=>8*(i<2?jolt:late))
  q.turn('telson',22*late)
  fan(q,-12*late)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // A last tail flick, then the legs slide apart, the claws fall open and the abdomen unrolls.
 death:[2.4,(q,t,u)=>{
  const flick=key(u,[0,0],[.07,-.35],[.14,1],[.22,.1],[.29,.55],[.4,0]),sag=ramp(u,.24,.44),drop=land(u,.4,.56,.7),heavy=land(u,.46,.64,.76),slim=land(u,.43,.6,.72),flat=ramp(u,.5,.82)
  q.move('trunk',0,-1.4*sag-3.5*drop,-.8*flick)
  q.turn('trunk',3*flick-4*sag+2.5*drop,0,3*pulse(u,.24,.36,.46,.6))
  for(const k in gait){
   const s=k[0]==='l'?-1:1
   q.foot(k,{x:s*(.8*sag+2.2*drop),z:[.7,.3,1.2][k[1]]*drop})
  }
  q.turn('head',6*flick+4*sag-4*drop,0,0)
  for(const s of both){
   const k=tag(s)
   q.turn('stalk_'+k,-10*flat,0,-s*40*flat)
   q.turn('mouth_'+k,-26*drop)
   q.turn('feeler_'+k,0,0,-s*14*flat)
   q.turn('whip_'+k,44*flat,s*6*flat)
  }
  q.turn('arm_l',-6*sag,0,-5*heavy)
  q.turn('arm_r',-6*sag,0,20*slim)
  claw(q,'l',[8*flick-60*heavy,-34*heavy,-20*heavy],-20*flick+22*flat)
  claw(q,'r',[12*flick-14*slim,-12*slim,30*slim],-20*flick+20*flat)
  const lie=[30,-17,-27,-17]
  curl(q,i=>14*flick+lie[i]*flat)
  q.move('telson',0,-.8*flat,.6*flat)
  q.turn('telson',24*flick+80*flat)
  fan(q,-8*flick+10*flat)
  q.shut(ramp(u,.6,.74))
 },{pin:.6,summary:'The death clip gives one last tail flick, lets the legs slide apart, drops both claws open on the planks and unrolls the abdomen flat behind it.'}]
}
