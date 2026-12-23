import {sculpt} from './kit.mjs'
import {lowest,rigOf} from './motion.mjs'
import {wave,ramp,fade,pulse,key,ring} from './curves.mjs'

// Cream skin that blushes towards the sole, with a coral stripe from the brow over the back to the tail.
const skin=({x,y,n,normal})=>{
 if(normal[1]>.5&&Math.abs(x)<1.1+.5*n)return ['coral',2,'hide']
 return y+n<1.6?['blush',3,'hide']:['pearl',4,'hide']
}
// Spun bronze: every panel has one lit edge, and only the upright ones carry a few calm patches.
const spun=({n,i,normal})=>['bronze',3+(!i?1:normal[1]>.5?0:n>.6?1:n<-.66?-1:0),'flat']
const mid=3.4
export const model=sculpt({id:'bell_snail',action:'hide',
 story:'A sea snail wears a bronze diving bell for a shell and keeps the lamps behind its portholes lit. When startled it pulls in and lets the bell drop, then checks the quay with one eye at a time.',
 span:36,center:9.5,size:[.95,1.15],color:'#e78039',yaw:.75,pitch:.22,
 paints:{skin,spun,frill:['blush',3,'hide'],stalk:({y,n})=>[y+n>12?'blush':'pearl',4,'hide'],ball:['white',4,'hide'],lid:['coral',3,'hide'],
  trim:['gold',2,'cast'],band:['reef',2,'cast'],hook:['rose',3,'cast'],hose:['slate',2,'cast']}},
({bone,box,within,eyes,sides,tag})=>{
 // Eight panels around the upright axis: four wide ones and four on the corners, upright or leaning in.
 const around=(paint,y,r,[w,c,h,d=1],{art,...rest}={})=>{for(let i=0;i<8;i++){
  const corner=i%2,far=corner?(w/2+r+d/2)/Math.SQRT2-d/2:r
  within([0,y,0],{yaw:45*i},()=>box(paint,[0,0,-far],[corner?c:w,h,d],{inflate:corner?-.15:.12,...art?{art:{front:art[corner]}}:{},...rest}))
 }}
 bone('trunk',[0,.5,mid])
 // All soft parts hang on the foot, so they can draw in under the bell together.
 bone('foot',[0,.3,mid],'trunk')
 box('skin',[0,2.9,2.8],[6,4,9],{inflate:.3})
 box('skin',[0,1.65,-4.3],[6,3,6],{inflate:-.1})
 box('skin',[0,1.05,-7.6],[4,2,2],{inflate:.1})
 // The skirt ripples in four pairs, so a wave can run along the foot.
 for(const [i,z,y,w] of [[1,-5.2,.9,3.1],[2,-1.3,1.3,3.7],[3,2.7,.85,3.9],[4,6.6,1.25,3.3]]){
  bone('skirt_'+i,[0,.4,z],'foot')
  for(const s of sides)box('frill',[s*w,y,z],[3,1,4],{roll:-s*(i%2?-7:9),inflate:i%2?.12:0})
 }
 bone('tail_a',[0,1,6.6],'foot')
 box('skin',[0,1.6,8.8],[5,3,5],{inflate:-.2})
 bone('tail_b',[0,1,10.6],'tail_a')
 box('skin',[0,1.1,12.1],[3,2,3],{inflate:.05})
 bone('tail_c',[0,1,13.3],'tail_b')
 box('skin',[0,1.2,14.3],[2,1,3],{pitch:-16})
 // The bell is hollow: lip, flare, waist, band and shoulder are rings of panels, so the snail fits inside.
 bone('bell',[0,3.6,mid],'trunk')
 within([0,3.6,mid],{pitch:7},()=>{
  around('trim',.9,7,[8,5,2],{pitch:12})
  around('spun',2.9,6.1,[7,5,3],{pitch:36})
  around('spun',6.2,5.2,[6,4,6],{pitch:4})
  around('band',9.2,5.2,[6,4,2],{art:[['......','.g..g.'],['....','.gg.']]})
  around('spun',11.2,4,[5,3,4],{pitch:45})
  box('trim',[0,12.6,0],[6,1,6])
  // The hook that lowers the bell from the quay.
  within([0,13.4,0],{yaw:45},()=>{
   box('trim',[0,.3,.1],[3,1,3])
   box('hook',[0,1.9,1.3],[2,3,1],{pitch:10})
   box('hook',[0,3.6,-.1],[2,1,3],{inflate:.1,pitch:5})
   box('hook',[0,2.6,-1.8],[2,2,1],{pitch:-14,inflate:-.05})
  })
  // A lamp burns behind the porthole on each side.
  for(const s of sides)within([s*5.6,5.9,0],{roll:-s*90},()=>{
   within([0,.45,0],{pitch:90},()=>box('glass',[0,0,0],[5,5,1],{inflate:-.1,art:{front:['..K..','..K..','KKKKK','..K..','..K..']}}))
   around('trim',.6,2.9,[3,3,2])
  })
  // A stub of air hose trails from the shoulder.
  bone('hose',[0,11,5],'bell')
  box('trim',[0,11,5],[2,2,2],{pitch:-20})
  box('hose',[0,11,7.1],[2,2,3],{pitch:12,inflate:-.15})
  box('hose',[0,9.4,8.6],[2,3,2],{pitch:-8,inflate:-.1})
 })
 bone('neck',[0,2.4,-3.6],'foot')
 box('skin',[0,4.7,-6],[4,7,4],{pitch:-30})
 bone('head',[0,7,-7.6],'neck')
 box('skin',[0,8,-9.5],[6,6,5],{art:{front:['......','......','p....p','.o..o.','..oo..','......']}})
 box('skin',[0,8.1,-9.3],[8,4,4],{inflate:.05,art:{front:['........','p......p','........','........']}})
 for(const s of sides){
  bone('feel_'+tag(s),[s*2.7,6.2,-11.7],'head')
  box('lid',[s*3,5.6,-12.4],[1,1,3],{pitch:-32,yaw:-s*20})
  bone('stalk_'+tag(s),[s*1.7,10.4,-9.3],'head')
  box('stalk',[s*2.1,11.6,-9.3],[2,3,2],{roll:-s*16})
  bone('tip_'+tag(s),[s*2.5,12.9,-9.3],'stalk_'+tag(s))
  box('stalk',[s*2.9,14,-9.3],[2,3,2],{roll:-s*16,inflate:-.25})
  bone('eye_'+tag(s),[s*3.2,15.2,-9.3],'tip_'+tag(s))
  box('ball',[s*3.2,16.2,-9.3],[3,3,3])
  box('lid',[s*3.2,17.85,-9.3],[3,1,3],{inflate:.25,roll:-s*7})
  eyes([3.2,16.1,-10.8],'eye_'+tag(s),{only:s})
 }
})
export const loose={hose:{hz:3.4,damp:.35,swing:.5,limit:14}}
const both=['l','r']
// Everything soft draws in under the bell by k, the tail by its own amount.
const tuck=(q,k,tail=k)=>{
 q.size('foot',1-.5*k)
 q.move('neck',0,0,8*k)
 q.size('neck',1-.12*k)
 q.size('tail_a',1-.5*tail)
}
// Hold the lowest point of the bell on a height, as far as k says.
const rest=(q,height=0,k=1)=>q.move('bell',0,(height-lowest(rigOf(q.p),q.pose,['bell','hose']))*k,0)
export const acts={
 // The eyes wander off one by one and meet again, the feelers tap, and the bell settles with a breath.
 idle:[4,(q,t,u)=>{
  const breath=wave(u*2)
  q.size('neck',1+.012*breath)
  q.move('bell',0,.14*wave(u*2-.12))
  q.turn('head',1.6*breath,key(u,[0,0],[.3,0],[.4,-7],[.6,-7],[.7,0],[1,0]))
  const looks={l:key(u,[0,0],[.08,0],[.16,34],[.36,34],[.44,-12],[.6,-12],[.7,0],[1,0]),r:key(u,[0,0],[.2,0],[.28,-34],[.42,-34],[.5,-12],[.62,-12],[.72,0],[1,0])}
  for(const k of both){
   q.turn('eye_'+k,0,looks[k])
   q.turn('stalk_'+k,2*wave(u*2-.15),0,.22*looks[k])
   q.turn('tip_'+k,0,0,.2*looks[k])
  }
  q.turn('feel_l',-14*(pulse(u,.72,.75,.76,.79)+pulse(u,.8,.83,.84,.87)))
  q.turn('feel_r',-14*(pulse(u,.76,.79,.8,.83)+pulse(u,.84,.87,.88,.91)))
  q.turn('tail_c',-10*pulse(u,.5,.56,.64,.72))
  q.blink(t,.35,2.7)
 }],
 // A wave runs along the foot and the neck reaches out. The bell answers a moment late.
 walk:[1.6,(q,t,u)=>{
  const lag=d=>wave(2*u-d)
  for(const [i,d] of [[1,.75],[2,.5],[3,.25],[4,0]])q.move('skirt_'+i,0,.4+.4*lag(d),.4*lag(d-.2)),q.size('skirt_'+i,1+.05*lag(d),1,1)
  q.move('tail_a',0,0,.4*lag(.1))
  q.turn('tail_a',-2-2*lag(0))
  q.turn('tail_b',-3-3*lag(-.15))
  q.turn('tail_c',-5-5*lag(-.3))
  q.turn('neck',2.5*lag(.8))
  q.move('neck',0,.1,-.5*lag(.75))
  q.turn('head',-2.5*lag(.9),3*wave(u))
  q.turn('bell',2.4*lag(.05),0,3*wave(u-.12))
  q.move('bell',0,.25+.25*lag(.2),.4*lag(.3))
  for(const [k,s] of [['l',-1],['r',1]]){
   q.turn('stalk_'+k,5*lag(.1),0,2*wave(u-.2))
   q.turn('tip_'+k,4*lag(.2),0,2*wave(u-.3))
   q.turn('feel_'+k,-6-6*lag(s*.2))
  }
  q.blink(t,.9)
 },{travel:14}],
 // Startle, draw in, drop the bell, wait. Then one eye and the other come out from under the lifted rim.
 hide:[2.4,(q,t,u)=>{
  const start=pulse(t,0,.1,.12,.26),k=ramp(t,.14,.42)*fade(t,1.9,2.25),drop=ramp(t,.38,.5)*fade(t,1.84,2.2)
  const peek=pulse(t,1.1,1.3,1.8,2.05)
  tuck(q,k,ramp(t,.1,.38)*fade(t,1.92,2.3))
  q.turn('neck',7*start-34*peek*k)
  q.move('neck',0,0,-2*peek*k)
  q.turn('head',9*start)
  q.turn('bell',-7*drop+17*peek,0,5*ring(t-.5,3.4,5)*fade(t,1,1.1))
  if(drop>0)rest(q,3.4*(1-drop)+.5*Math.sin(Math.PI*ramp(t,.5,.66)))
  for(const [s,a] of [['r',1.2],['l',1.44]]){
   const out=pulse(t,a,a+.16,1.84,2.1)*k,shy=k-out
   q.size('stalk_'+s,(1+.12*start)*(1-.4*shy)*(1+.7*out))
   q.turn('stalk_'+s,-50*shy-62*out)
   q.turn('eye_'+s,96*out)
  }
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.25,1],[.5,.4],[1,0])
  q.move('trunk',0,0,1.2*jolt)
  q.move('neck',0,-.4*jolt,1.2*jolt)
  q.turn('head',12*jolt,8*jolt)
  q.turn('bell',6*jolt,0,-5*jolt)
  q.move('bell',0,.8*jolt)
  for(const [k,s] of [['l',-1],['r',1]])q.turn('stalk_'+k,-20*jolt,0,-s*8*jolt),q.turn('tip_'+k,-16*jolt),q.size('stalk_'+k,1-.2*jolt),q.turn('feel_'+k,20*jolt)
  q.turn('tail_b',-12*jolt)
  q.turn('tail_c',-14*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // The bell sways, slides off its back and rocks to rest on its side. The snail goes limp in front of it.
 death:[2.6,(q,t,u)=>{
  const tip=u<.26?0:u<.52?((u-.26)/.26)**2:1-.05*Math.sin(Math.PI*ramp(u,.52,.62)),limp=ramp(u,.5,.84),sway=fade(u,.18,.3)
  q.turn('bell',-7*tip,12*ring(t-1.4,1.3,2.6),-7*wave(2*u/.26)*ramp(u,0,.1)*sway+97*tip)
  q.move('bell',-5.5*tip)
  if(tip>0)rest(q,3.4*(1-tip))
  q.move('foot',1.5*ramp(u,.4,.6))
  q.size('foot',1+.06*limp,1-.22*limp,1)
  q.turn('neck',-34*limp,0,-10*limp)
  q.turn('head',26*limp,0,-14*limp)
  for(const [k,s] of [['l',-1],['r',1]])q.turn('stalk_'+k,-50*limp,0,-s*40*limp),q.turn('tip_'+k,-30*limp,0,-s*20*limp)
  q.shut(ramp(u,.66,.8))
 },{pin:.7,summary:'The death clip sways twice, tips the diving bell off the back onto its side and lets the neck, the foot and both eyestalks sink limp onto the floor.'}]
}
