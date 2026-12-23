import {sculpt} from './kit.mjs'
import {ramp,pulse,key} from './curves.mjs'

// Both valves are one fan of nine ribs around a hinge at the back: broad teal crests with cream grooves between.
const hinge=[0,5.6,8.4],ajar=25,heart=[0,8.1,.7]
const crests=[-80,-40,0,40,80],grooves=[-60,-20,20,60]
const reach=a=>1-.2*(a/80)**2,rad=Math.PI/180
// How far a texel lies from the hinge, as a share of the rib: 0 at the hinge and about 15 at the lip.
const along=({x,y,z})=>Math.hypot(x,y-hinge[1],z-hinge[2])/reach(Math.max(-84,Math.min(84,Math.atan2(x,hinge[2]-z)/rad)))
// A rib is rounded by light: bright along the crest, dark down both flanks and into the groove. Two darker lines
// mark the years it stopped growing.
const rib=(ramp,[deep,edge,lit],inner)=>p=>{
 const {side,i,j,W,H,n,normal}=p,s=along(p)
 // The flanks of a groove only show from inside, behind the crests.
 if(side===inner||(side==='left'||side==='right')&&(ramp==='sand'||normal[2]<.3&&j===(inner==='top'?0:H-1)))return lining(s+.25*n)
 if(side==='front')return ['sand',inner==='top'?3:4,'flat']
 if(side!=='top'&&side!=='bottom')return [ramp,deep,'hide']
 if(Math.abs(s-9.8+.2*n)<.5||Math.abs(s-13.4+.2*n)<.5)return [ramp,edge-1,'flat']
 if(i===0||i===W-1)return [ramp,edge,'flat']
 return [ramp,lit+(Math.abs(i-(W-1)/2)<.6?1:0)+(n>.8?1:n<-.8?-1:0),'flat']
}
// The hollow side: deep magenta where the flesh grips the shell, then mother-of-pearl up to the lip.
const lining=s=>s<8?['pink',0,'flat']:s<10.8?['pink',1,'flat']:s<12.2?['pink',2,'flat']:s<13.2?['violet',4,'flat']:s<14.2?['azure',4,'flat']:['pearl',5,'flat']
const flesh=({y,n})=>['pink',y+.4*n>6.4?3:2,'hide']
// Light falls on the pearl from above the front. A small white shine sits in pale lilac, a peach band turns with the
// ball, and sky blue shimmers up from below.
const nacre=({x,y,z,n})=>{
 const v=[x-heart[0],y-heart[1],z-heart[2]],len=Math.hypot(...v),d=(-.16*v[0]+.7*v[1]-.7*v[2])/len+.02*n
 return d>.955?['shine',3,'flat']:d>.72?['violet',5,'flat']:d>.42?['violet',4,'flat']:d>.2?['pink',5,'flat']:d>-.2?['violet',4,'flat']:d>-.55?['violet',3,'flat']:['azure',3,'flat']
}
export const model=sculpt({id:'pearl_clam',action:'reveal',
 story:'A giant clam hops along the seabed by clapping its shell. Two shy eyes peek through the gap, and when the lid lifts it shows off one great lustrous pearl on a ruffled magenta mantle.',
 span:40,center:9,size:[1.3,.9],color:'#509b7d',yaw:.5,pitch:.36,
 paints:{flesh,nacre,lidteal:rib('reef',[1,1,2],'bottom'),lidcream:rib('sand',[2,2,3],'bottom'),teal:rib('reef',[1,2,3],'top'),cream:rib('sand',[2,3,4],'top'),
  frill:({y,n,side,i,j})=>side==='front'&&i===1&&j===1?['gold',3,'flat']:side==='top'||y+.4*n>7.6?['pink',4,'hide']:['pink',2,'hide'],
  umbo:({side,s})=>['reef',side==='top'?2:1,'hide'],roof:({side})=>side==='bottom'||side==='front'?['pink',0,'flat']:['reef',1,'hide'],
  barnacle:({side,i})=>['white',side==='top'?3:i%2?3:1,'flat']}},
({bone,box,bar,within,eyes,sides})=>{
 bone('trunk',[0,0,0])
 box('umbo',[0,1.7,2.4],[13,2,11])
 box('umbo',[0,3.55,7.7],[19,4,4])
 box('umbo',[0,2.9,9.2],[10,4,3],{pitch:-14})
 // The wall of the lower half. Its crests stand higher at the lip than its grooves, and the lid answers them.
 for(const a of crests){
  const k=reach(a)
  within([0,0,hinge[2]],{yaw:-a},()=>{
   bar('teal',[0,1.4,-6*k],[0,1.9,-12.2*k],5,2)
   bar('teal',[0,1.5,-12.2*k],[0,6.4,-14.8*k],a?5:6,2)
  })
 }
 for(const a of grooves){
  const k=reach(a)
  within([0,0,hinge[2]],{yaw:-a},()=>bar('cream',[0,1.4,-11.8*k],[0,4.3,-13.7*k],5,2))
 }
 within([0,0,hinge[2]],{yaw:-60},()=>within([0,2.6,-12.4],{pitch:-52},()=>{
  box('barnacle',[0,.2,0],[3,1,3],{yaw:12,inflate:.2})
  box('barnacle',[0,1.1,0],[3,1,3],{yaw:12,inflate:-.3,art:{top:['...','.z.','...']}})
 }))
 bone('mantle',[0,3,2],'trunk')
 box('flesh',[0,4,1.7],[11,3,9])
 box('flesh',[0,3.7,2.9],[17,3,7])
 box('flesh',[0,5.3,-4],[6,2,3])
 for(const [name,a,h] of [['frill_l2',-76,3],['frill_l1',-49,4],['frill_r1',49,4],['frill_r2',76,3]]){
  const k=reach(a),s=Math.sign(a)
  bone(name,[9*k*Math.sin(a*rad),4.4,hinge[2]-9*k*Math.cos(a*rad)],'mantle')
  within([0,0,hinge[2]],{yaw:-a},()=>{
   box('frill',[-s*2.1,6.6,-11.3*k],[4,h,3],{pitch:-18,yaw:s*16})
   box('frill',[s*2,6.9,-11.7*k],[4,h,3],{pitch:-22,yaw:-s*16})
  })
 }
 // The pillow under the pearl. It swells with it, so the pearl never hangs in the air.
 bone('pillow',[0,4,1],'mantle')
 box('flesh',[0,4.6,1.3],[10,4,9])
 for(const s of sides)box('frill',[s*4.6,7.1,4.4],[4,4,4],{roll:-s*14,yaw:-s*38})
 bone('pearl',heart,'trunk')
 // A ball of eighteen facets: one bar through each pair of opposite faces, and a core for the corners.
 for(const size of [[9,4,4],[4,9,4],[4,4,9]])box('nacre',heart,size)
 for(const size of [[9,4,4],[4,9,4]])box('nacre',heart,size,{roll:45})
 for(const size of [[4,9,4],[4,4,9]])box('nacre',heart,size,{pitch:45})
 for(const size of [[9,4,4],[4,4,9]])box('nacre',heart,size,{yaw:45})
 box('nacre',heart,[5,5,5])
 // A glint that waits inside the pearl until it is shown off.
 bone('glint',heart,'pearl')
 within(heart,{pitch:45},()=>{
  box('shine',[0,0,-1],[5,1,1])
  box('shine',[0,0,-1.1],[1,5,1])
 })
 bone('head',[0,5,-1.6],'mantle')
 for(const s of sides){
  box('flesh',[s*5.2,7.8,-3.3],[5,5,5],{roll:-s*6})
  box('frill',[s*5.5,10.4,-3.1],[4,1,4],{roll:-s*9})
 }
 eyes([5,8.4,-5.9],'head',{w:3,h:3})
 bone('lid',hinge,'trunk')
 within(hinge,{pitch:ajar},()=>{
  box('roof',[0,2,.4],[10,4,4],{pitch:22})
  for(const s of sides)box('roof',[s*6.3,1.5,.1],[6,3,4],{roll:-s*16,pitch:9})
  for(const a of crests){
   const k=reach(a),h=.7+.3*k
   within([0,0,0],{yaw:-a},()=>{
    bar('lidteal',[0,1.8*h,-1.4],[0,5.6*h,-5.8*k],4,2)
    bar('lidteal',[0,5.7*h,-5.4*k],[0,6*h,-10.9*k],5,2)
    bar('lidteal',[0,5.8*h,-10.6*k],[0,2.3*h,-15*k],a?5:6,2)
   })
  }
  for(const a of grooves){
   const k=reach(a),h=.7+.3*k
   within([0,0,0],{yaw:-a},()=>{
    bar('lidcream',[0,4.4*h,-5*k],[0,4.6*h,-10.6*k],4,2)
    bar('lidcream',[0,4.5*h,-10*k],[0,.9*h,-14*k],5,2)
   })
  }
  within([0,0,0],{yaw:80},()=>within([.3,5.9,-6.4],{pitch:3},()=>{
   box('barnacle',[0,.2,0],[3,1,3],{yaw:14,inflate:.2})
   box('barnacle',[0,1.1,0],[3,1,3],{yaw:14,inflate:-.3,art:{top:['...','.z.','...']}})
  }))
 })
})
// Drawing in: the flesh sinks into the shell and takes the eyes and the pearl with it.
const tuck=(q,k)=>{
 q.size('mantle',1-.06*k,1-.2*k,1-.06*k)
 q.move('head',0,-1.3*k,1.5*k)
 q.move('pearl',0,-1.5*k,.3*k)
}
// A ripple that runs around the ruffles from left to right.
const ruffle=(q,t,size,hz=1)=>['frill_l2','frill_l1','frill_r1','frill_r2'].forEach((name,i)=>{
 const s=i<2?-1:1,w=Math.sin(2*Math.PI*(hz*t-.16*i))
 q.turn(name,size*w,0,-s*size*w)
})
// The glint slides out through the shine on the pearl.
const glint=(q,k)=>q.move('glint',0,2.36*k,-2.36*k)
// The floor passes at an even pace while the shell sits on it, and the hop catches up.
const stand=[.76,.22],stride=15
const drift=u=>{
 const [down,up]=stand,half=stride*(1-down+up)/2,h=down-up
 if(u>=down)return stride*(u-down)-half
 if(u<=up)return stride*(u-up)+half
 const s=(u-up)/h
 return half*(1-2*s*s*(3-2*s))+h*stride*(s*(1-s)**2+s*s*(s-1))
}
export const acts={
 // It breathes through the gap, looks to both sides and ducks a little with every blink.
 idle:[4,(q,t,u)=>{
  const breath=key(u,[0,0],[.16,1],[.34,0],[.5,0],[.68,1],[.86,0],[1,0]),look=key(u,[0,0],[.1,0],[.17,1],[.38,1],[.46,-1],[.68,-1],[.76,0],[1,0])
  const duck=[.3,1.66,3.2].reduce((s,m)=>s+pulse(t,m,m+.1,m+.16,m+.4),0)
  q.turn('lid',4*breath-1.5*duck)
  q.size('mantle',1,1+.03*breath,1)
  q.move('head',.9*look,.3*breath-.9*duck)
  q.turn('head',0,-8*look)
  ruffle(q,t,3*breath,.75)
  glint(q,pulse(t,2.3,2.42,2.54,2.72))
  q.blink(t,.34,1.7,3.24)
 }],
 // It crouches with a gape, claps, and the jet throws it forward. The shell sinks into a second, softer squash as it
 // lands and only then opens for the next clap.
 walk:[1,(q,t,u)=>{
  const shut=key(u,[0,0],[.13,0],[.25,1],[.5,.8],[.72,.1],[.84,.6],[.95,0],[1,0]),squash=key(u,[0,.45],[.1,1],[.17,.7],[.25,-.55],[.36,-.5],[.7,-.15],[.76,0],[.83,.85],[.93,.1],[1,.45])
  const air=Math.max(0,Math.min(1,(u-stand[1])/(stand[0]-stand[1])))
  q.move('body',0,18*air*(1-air),drift(u))
  q.turn('body',key(u,[0,-1],[.1,-4],[.3,10],[.5,4],[.72,-6],[.84,2],[.93,0],[1,-1]))
  q.size('trunk',1+.08*squash,1-.16*squash,1+.08*squash)
  q.turn('lid',key(u,[0,14],[.12,27],[.24,-15],[.34,-12],[.5,-13],[.74,-3],[.84,-6],[.93,4],[1,14]))
  tuck(q,shut)
  ruffle(q,t,5)
  q.shut(pulse(u,.16,.24,.38,.5)+.5*pulse(u,.76,.82,.86,.94))
 },{travel:stride}],
 // The lid swings up, the pearl rises on its pillow and turns its shine to the light. Then it notices the audience.
 reveal:[2.4,(q,t)=>{
  const up=pulse(t,.24,.66,1.6,1.8),shut=pulse(t,.02,.16,.22,.36)*.5+pulse(t,1.68,1.8,1.92,2.12)
  q.turn('lid',key(t,[0,0],[.2,-7],[.62,67],[.78,61],[1.5,62],[1.6,65],[1.82,-15],[1.94,5],[2.08,-3],[2.24,0],[2.4,0]))
  q.turn('body',key(t,[0,0],[.2,-1],[.6,2],[.8,0],[1.62,0],[1.84,-3],[2,1],[2.2,0]))
  q.move('body',0,key(t,[1.8,0],[1.92,1.1],[2.06,0]))
  q.size('trunk',1,key(t,[0,1],[.18,.95],[.5,1.03],[.8,1],[1.6,1],[1.84,1.02],[2.08,.95],[2.3,1]),1)
  q.move('pearl',0,4.3*up)
  q.size('pearl',1+.08*up)
  q.move('pillow',0,3.4*up)
  q.turn('pearl',0,key(t,[.1,0],[.36,60],[.8,0],[1.2,-14],[1.5,0]))
  glint(q,pulse(t,.66,.78,.94,1.12)+pulse(t,1.16,1.26,1.32,1.46))
  tuck(q,shut)
  q.move('head',key(t,[1.1,0],[1.2,-.9],[1.32,-.9],[1.42,.8],[1.54,.8],[1.66,0]),.5*pulse(t,.4,.7,1.05,1.2)+.8*pulse(t,1.46,1.54,1.62,1.72))
  q.turn('head',0,key(t,[1.1,0],[1.2,8],[1.32,8],[1.42,-8],[1.54,-8],[1.66,0]))
  ruffle(q,t,9*pulse(t,.3,.6,1.4,1.7),1.6)
  q.blink(t,1.0)
  q.shut(pulse(t,1.7,1.8,2,2.14))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.move('body',0,1.2*jolt,2.2*jolt)
  q.turn('body',8*jolt,0,-4*jolt)
  q.turn('lid',key(u,[0,0],[.22,-14],[.5,5],[.78,-2],[1,0]))
  tuck(q,key(u,[0,0],[.22,1],[.5,.4],[1,0]))
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // It rocks and gapes for water. The mantle heaves the pearl up and over the lip, the shell tips after it and rocks
 // back, the eyes follow it to where it stops, and the lid sinks shut behind it.
 death:[2.6,(q,t)=>{
  const slack=ramp(t,1.2,2),heave=pulse(t,.62,.95,1.2,1.5)
  // Over the lip the pearl turns around the edge of the shell. After that it falls, bounces once and rolls out.
  const [y,z,x,spin]=key(t,[.6,[0,0,0,0]],[.85,[3.6,-.8,0,-14]],[1.05,[5.7,-4.2,0,-62]],[1.2,[5.4,-7,0,-104]],[1.32,[3.2,-10.6,-.2,-156]],[1.45,[-3.2,-12.9,-.5,-212]],[1.53,[-2.2,-14,-.7,-238]],[1.62,[-3.1,-15,-.9,-262]],[2,[-3.2,-18.3,-1.5,-366]],[2.25,[-3.3,-17.8,-1.4,-358]],[2.4,[-3.3,-17.9,-1.4,-360]],[2.6,[-3.3,-17.9,-1.4,-360]])
  q.turn('body',key(t,[.6,0],[.8,3],[1.18,-5],[1.4,3],[1.6,-1],[1.8,0]),0,key(t,[0,0],[.16,7],[.36,-6],[.54,2],[.66,0]))
  q.turn('lid',key(t,[0,0],[.14,-8],[.3,8],[.46,-8],[.56,-5],[.88,62],[1,56],[1.45,58],[1.86,-12],[1.98,-4],[2.12,-11],[2.6,-11]))
  q.size('mantle',1+.04*slack,1-.24*slack,1)
  tuck(q,pulse(t,.02,.12,.5,.7)*.8)
  q.move('head',0,-.9*heave-1.3*slack,.8*slack)
  q.turn('head',-7*pulse(t,1.25,1.5,1.95,2.25))
  q.move('pillow',0,3.2*heave)
  q.move('pearl',x,y,z)
  q.turn('pearl',spin)
  ruffle(q,t,6*pulse(t,.6,.9,1.2,1.7),1.4)
  q.shut(pulse(t,.1,.16,.4,.5)*.6+ramp(t,1.95,2.25))
 },{pin:.7,summary:'The death clip rocks the shell, throws the lid open, heaves the pearl over the lip onto the seabed and lets the lid sink shut over the closed eyes.'}]
}
