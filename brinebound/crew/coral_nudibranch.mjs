import {sculpt} from './kit.mjs'
import {ramps} from './paint.mjs'
import {wave,ramp,fade,pulse,key,ring,land,ease,bump} from './curves.mjs'

// Slug skin: milk white that shades into pink. The shared white shades into grey, which looks dead on wet skin.
ramps.petal='9c3a62 d9718f f7a9b9 ffd0d4 ffece8 fffbf7'.split(' ').map(h=>parseInt(h+'ff',16))
const rad=Math.PI/180
// White back, pink towards the foot. One rose line runs down the spine and one along each flank, where it sinks
// with the tail.
const coat=({x,y,z,n,normal:[,up]})=>{
 const line=4.4-Math.max(0,z-5)*.24
 if(up>.7?Math.abs(x)<.6:up>-.7&&Math.abs(y-line)<.5)return ['rose',up>.7?2:3,'hide']
 return ['petal',up>.7||y+.6*n>line?4:y+.6*n>line-1.6?3:2,'hide']
}
// The face stays plain. The spine line ends between the horns.
const face=({x,y,z,n,normal:[,up]})=>up>.7&&z>-12.3&&Math.abs(x)<.6?['rose',2,'hide']:['petal',y+.5*n<2.9?3:4,'hide']
// The mantle: gold hem, a white band, then a rose line where it meets the body.
const hem=({i,W,side,s})=>{
 if(side==='left'||side==='right')return ['gold',3,'flat']
 const edge=(side==='back'?-s:s)>0?W-1-i:i,top=side==='top'
 return edge<1?['gold',top?2:3,'flat']:edge===2?['rose',top?2:3,'hide']:['petal',4,'hide']
}
const bands=({j,side})=>side==='top'?['rose',3,'flat']:j%2?['rose',1,'hide']:['rose',3,'hide']
const stem=({j,H,side})=>['coral',side==='top'||!j?3:j===H-1?1:2,'hide']
const bud=({j,side})=>side==='top'||j<1?['gold',2,'hide']:['coral',3,'hide']
// A gill plume: a rose rib with pale barbs on both sides and a glowing tip.
const plume=({i,j,W,side})=>i===W>>1?j||side==='top'?['rose',2,'flat']:['light',3,'glow']:j%2?['pink',3,'flat']:['petal',5,'flat']
// Joints of the body from the neck to the end of the tail.
const nodes=[-9,-4.5,0,4.5,9,14],chain=['trunk','seg_0','seg_1','seg_2','seg_3']
const petals=[30,90,150,210,270,330].map(a=>[Math.sin(a*rad),Math.cos(a*rad)])
export const model=sculpt({id:'coral_nudibranch',action:'ripple',
 story:'A sea slug as bright as a reef flag glides over the hull on a rippling gold hem. Rows of coral tufts with gold tips stand up along its back and pass a wave from head to tail and back.',
 span:38,center:5.6,size:[.8,.7],color:'#f95266',yaw:.6,pitch:.34,
 paints:{coat,face,hem,horn:bands,stem,bud,plume,sole:['petal',2,'hide'],skin:['petal',3,'hide'],cap:['gold',3,'hide']},
 inks:{m:['rose',0],q:['pink',4]}},
({bone,box,within,eyes,sides,tag})=>{
 // Each plate of the mantle is [z, half width, tilt]. Neighbors tilt against each other, which makes the frill.
 const skirt=(k,link,z,plates)=>{
  for(const s of sides){
   bone('hem_'+tag(s)+k,[s*2.8,2.9,z],link)
   for(const [f,wide,tilt] of plates)box('hem',[s*(wide-1.75),2.3,z+f],[4,1,3],{roll:-s*20,pitch:tilt})
  }
 }
 const tuft=(k,link,y,z,tall,wide)=>{
  bone('tuft_'+k,[0,y-.4,z],link)
  for(const s of sides){
   within([s*wide,y,z],{roll:-s*12,pitch:14},()=>{
    box('stem',[0,tall/2-.8,0],[2,tall,2])
    box('cap',[0,tall-.15,.25],[2,2,2],{pitch:14,inflate:-.27})
   })
   within([s*(wide+1.75),y-1,z+.4],{roll:-s*42,pitch:14},()=>box('bud',[0,1.1,0],[2,3,2],{inflate:-.2}))
  }
 }
 // Every segment is a foot, a wide body and a narrower back, so that the outline is round from all sides.
 bone('trunk',[0,1.5,-9])
 box('sole',[0,1.75,-7.3],[6,3,6])
 box('coat',[0,4.4,-6.8],[8,3,6],{inflate:-.24})
 box('coat',[0,5.5,-7],[5,2,6],{inflate:.1})
 skirt(0,'trunk',-6.6,[[-1.15,4.9,-24],[1.15,5.5,24]])
 tuft(0,'trunk',6.3,-6.3,3,1.5)
 bone('head',[0,3.8,-8.8],'trunk')
 for(const s of sides)box('face',[s*3.55,4.25,-10.9],[2,4,5],{yaw:s*10})
 box('face',[0,4.35,-11.4],[8,6,6],{art:{front:['........','........','........','........','q.m..m.q','...mm...']}})
 box('face',[0,5.2,-9.7],[7,5,5])
 eyes([2.6,5.5,-14.4],'head',{w:2,h:3})
 for(const s of sides){
  bone('horn_'+tag(s),[s*2.3,7.1,-10.6],'head')
  within([s*2.3,7,-10.6],{roll:-s*17,pitch:8},()=>{
   box('horn',[0,1.8,0],[2,4,2])
   box('cap',[0,1.4,0],[3,1,3],{inflate:-.12})
   box('cap',[0,2.95,0],[3,1,3],{inflate:-.24})
   box('light',[0,4.2,0],[1,1,1])
  })
  bone('feeler_'+tag(s),[s*3.4,2.6,-13.2],'head')
  within([s*3.4,2.6,-13.2],{yaw:-s*40,pitch:6},()=>{
   box('skin',[0,0,-1],[2,2,3],{inflate:-.24})
   box('cap',[0,.2,-2.7],[1,1,2],{pitch:22})
  })
 }
 bone('seg_0',[0,1.5,-4.5],'trunk')
 box('sole',[0,1.5,-2.2],[7,3,6])
 box('coat',[0,4.4,-2.3],[9,3,6])
 box('coat',[0,5.8,-2.4],[7,2,5],{inflate:.05})
 skirt(1,'seg_0',-2.2,[[-1.15,6,-24],[1.15,6.4,24]])
 tuft(1,'seg_0',6.7,-3,4,1.7)
 bone('seg_1',[0,1.5,0],'seg_0')
 box('sole',[0,2.1,2.3],[7,3,5],{inflate:.3})
 box('coat',[0,4.5,2.4],[9,3,5],{inflate:.4})
 box('coat',[0,5.95,2],[7,2,5],{inflate:.4})
 skirt(2,'seg_1',2.3,[[-1.15,6.7,-24],[1.15,6.4,24]])
 tuft(2,'seg_1',7,.4,4,1.7)
 tuft(3,'seg_1',6.8,3.3,3,1.6)
 bone('seg_2',[0,1.5,4.5],'seg_1')
 box('sole',[0,1.5,6.8],[6,3,6])
 box('coat',[0,4.05,6.9],[8,3,6],{inflate:.1})
 box('coat',[0,5.5,7],[5,2,5],{inflate:.25})
 box('horn',[0,6.9,8],[3,1,3],{inflate:-.3})
 skirt(3,'seg_2',6.8,[[-1.15,6,-24],[1.15,5.5,24]])
 petals.forEach(([x,z],k)=>{
  bone('gill_'+k,[x*.8,6.4,8+z*.8],'seg_2')
  within([x*.9,6.4,8+z*.9],{yaw:Math.atan2(-x,-z)/rad},()=>within([0,0,0],{pitch:-26},()=>{
   box('horn',[0,1,0],[2,3,1])
   within([0,2.3,0],{pitch:-30},()=>box('plume',[0,1.4,0],[3,3,1],{inflate:.1}))
  }))
 })
 bone('seg_3',[0,1.5,9],'seg_2')
 box('sole',[0,1.3,10.9],[5,2,5])
 box('coat',[0,3.1,10.9],[6,3,5],{inflate:-.25})
 box('coat',[0,4.35,10.4],[3,1,4],{inflate:.1})
 box('coat',[0,1.35,13.7],[4,3,4],{inflate:-.2})
 skirt(4,'seg_3',10.5,[[-1.15,4.9,-24],[1.15,4.2,24]])
})
// Lay the body along a curve. `up` lifts each joint, `slide` shifts it along the body and `yaw` aims each link.
const lay=(q,{up=()=>0,slide=()=>0,yaw=()=>0})=>{
 let was=[0,0,0]
 chain.forEach((name,k)=>{
  const rest=nodes[k+1]-nodes[k],rise=up(k)-up(k+1),long=rest+slide(k+1)-slide(k)
  const pitch=Math.atan2(rise,long)/rad,turn=yaw(k)
  q.turn(name,pitch-was[0],turn-was[1])
  if(k)q.move(name,0,0,was[2])
  was=[pitch,turn,Math.hypot(rise,long)-rest]
 })
 q.move('trunk',0,up(0),slide(0))
 return Math.atan2(up(0)-up(1),nodes[1]-nodes[0]+slide(1)-slide(0))/rad
}
// Open (or close) the gill rosette by tilting every plume away from its middle.
const bloom=(q,at)=>petals.forEach(([x,z],k)=>{const a=typeof at==='function'?at(k):at;q.turn('gill_'+k,z*a,0,-x*a)})
const flare=(q,k,a)=>{q.turn('hem_l'+k,0,0,-a);q.turn('hem_r'+k,0,0,a)}
export const loose={horn_l:{hz:3.4,damp:.35,swing:.7,limit:20},horn_r:{hz:3.4,damp:.35,swing:.7,limit:20},
 ...Object.fromEntries([0,1,2,3].map(k=>['tuft_'+k,{hz:3.2,damp:.4,swing:.5,limit:16}]))}
export const acts={
 idle:[4,(q,t,u)=>{
  const breath=wave(2*u),look=key(u,[0,0],[.1,0],[.18,14],[.36,14],[.46,-16],[.66,-16],[.78,0],[1,0])
  q.size('trunk',1+.012*breath,1+.02*breath,1)
  q.turn('head',2*breath,look,look*.2)
  q.turn('horn_l',key(u,[0,0],[.08,-16],[.16,10],[.3,10],[.4,-4],[.62,0],[1,0]),0,key(u,[0,0],[.1,12],[.2,-6],[.34,0],[1,0]))
  q.turn('horn_r',key(u,[0,0],[.4,0],[.5,-18],[.6,8],[.72,12],[.84,0],[1,0]),0,key(u,[0,0],[.42,0],[.52,-12],[.64,6],[.8,0],[1,0]))
  for(let k=0;k<4;k++)q.turn('tuft_'+k,-18*bump(u,.58+.06*k,.76+.06*k)+1.5*breath)
  for(let k=0;k<5;k++)flare(q,k,3*wave(2*u-.12*k))
  bloom(q,k=>7*wave(3*u-.05*k))
  q.turn('feeler_l',10*bump(u,.2,.3)+8*bump(u,.3,.4));q.turn('feeler_r',10*bump(u,.5,.6)+8*bump(u,.6,.7))
  q.blink(t,.5,1.9,3.5)
 },{pin:0}],
 walk:[1,(q,t,u)=>{
  const at=k=>u+nodes[k]/26
  const step=c=>{c=(c%1+1)%1;const s=Math.max(0,(c-.55)/.45);return [c<.55?c/.55-.5:.5-s*s*(3-2*s),Math.sin(Math.PI*s)**1.5]}
  const nod=lay(q,{up:k=>.8*step(at(k))[1],slide:k=>.7*step(at(k))[0],yaw:k=>3*wave(u-.12*k)})
  // The head stays level while the neck rides over the wave.
  q.turn('head',-.7*nod+1.5*wave(u+.1),-3*wave(u),0)
  for(let k=0;k<5;k++)flare(q,k,12*wave(at(k)+.25))
  bloom(q,k=>6*wave(u+.3))
 },{travel:9,pin:0}],
 ripple:[2.2,(q,t,u)=>{
  const tight=pulse(t,0,.36,.44,.7),proud=pulse(t,.44,.72,1.7,2.1),open=pulse(t,.95,1.15,1.4,1.8)
  // Where the wave is: it leaves the head, reaches the tail at 1.1 s and is back at the head at 1.8 s.
  const crest=k=>bump(t,.42+.16*k,.86+.16*k)+bump(t,1.6-.14*k,2.04-.14*k)
  lay(q,{slide:k=>(k<3?1:-1)*[1.5,.9,.2,.6,1.2,1.8][k]*tight,up:k=>.9*(k<5?crest(k-.5):0)})
  q.size('trunk',1+.05*tight,1+.08*tight,1)
  q.turn('head',-7*tight+8*proud)
  for(let k=0;k<5;k++)flare(q,k,-6*tight+36*crest(k))
  // Between crests the tufts lie back, so the row that stands up is easy to see.
  for(let k=0;k<4;k++){
   const lift=crest(k)
   q.turn('tuft_'+k,34*pulse(t,.05,.36,1.7,2.1)*(1-lift)-(k?16:4)*lift)
   q.size('tuft_'+k,1+.12*lift,1+.45*lift,1+.12*lift)
  }
  bloom(q,-18*tight+30*open)
  q.shut(pulse(t,.1,.2,.4,.5))
 },{pin:0}],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  lay(q,{slide:k=>[2.4,1.5,.7,.2,0,0][k]*jolt,up:k=>[0,.8,1.3,.8,0,0][k]*jolt})
  q.turn('head',10*jolt,-8*jolt,6*jolt)
  for(let k=0;k<5;k++)flare(q,k,18*jolt)
  bloom(q,-20*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 },{pin:0}],
 death:[2.4,(q,t,u)=>{
  const curl=ramp(u,.05,.34)*fade(u,.46,.74),limp=land(u,.5,.8,.94)
  lay(q,{yaw:k=>[-36,0,36,74,114][k]*curl+[0,-6,-2,8,16][k]*limp})
  q.turn('head',-3*curl-3*limp,-22*curl+10*limp,-6*limp)
  q.size('trunk',1+.06*limp,1+.1*curl-.24*limp,1)
  for(let k=0;k<4;k++)q.turn('tuft_'+k,-14*curl+46*ramp(u,.56+.04*k,.8+.04*k))
  for(let k=0;k<5;k++)flare(q,k,-14*curl-4*limp)
  bloom(q,-20*curl+44*limp)
  q.turn('horn_l',40*limp,0,20*limp);q.turn('horn_r',46*limp,0,-24*limp)
  q.shut(ramp(u,.1,.2))
 },{pin:0,summary:'The death clip curls the slug up tightly around its tail, then lets it unroll limp and flat on the floor with its tufts lying down and its eyes shut.'}]
}
