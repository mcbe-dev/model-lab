import {sculpt,matrix,angles,apply,tag} from './kit.mjs'
import {ramps} from './paint.mjs'
import {rigOf,frame,lowest} from './motion.mjs'
import {clamp,wave,ramp,fade,pulse,key,ring,land,bump,strut} from './curves.mjs'

// The orange-red of beak and feet. The shared coral is too pink and the bronze too brown for it.
ramps.ember='7d2417 b63a1c e2531f f8782c ffa04a ffcf8a'.split(' ').map(h=>parseInt(h+'ff',16))
const black=(y,n,up)=>up||y+n>10.4?['tar',3,'feather']:n>.25?['navy',2,'feather']:['tar',2,'feather']
// Plumage: the white belly reaches back under the wings and stops at the dark collar.
const coat=({y,z,n,normal:[,up]})=>z+.8*n<1.4-.46*(y-3.4)&&y+.5*n<11.4?['white',3,'feather']:black(y,n,up>.7)
// The head is white in front, with a dark crown, nape and chin and a dark wedge down to the beak.
const face=({x,y,z,n,normal:[,up]})=>z>-4.2+.5*n||y>17.2+.4*n||y<11.2||Math.abs(x)<1.6&&y>15?['tar',up>.7?3:2,'feather']:['white',4,'fur']
// Wings: navy quills, a pale underside and the white trailing edge.
const wing=({y,z,s,normal:[side]})=>z>3.1||y<3.6?['white',4,'flat']:s*side<-.7?['slate',3,'feather']:['navy',z<-2?3:2,'feather']
const knit=({i,j,H,side})=>['rose',(i%3===2?1:3)-(side!=='top'&&j===H-1?1:0),'flat']
const rib=({i})=>['sand',i%2?4:3,'flat']
// Silver fish: a blue back, a bright flank and a white belly.
const sprat=({j,H,side})=>side==='top'?['reef',2,'flat']:side==='bottom'?['white',4,'flat']:H>1&&!j?['reef',3,'flat']:['slate',5,'flat']
// Grooves across the orange part of the beak.
const ridge=Object.fromEntries(['left','right'].map(f=>[f,['..','Oo','Oo','Oo','..'].map(r=>f==='left'?[...r].reverse().join(''):r)]))
// The three sprats: place along the beak, droop and fan of each half.
const haul=[[-7,64,20],[-9.15,43,0],[-10.8,20,-18]]
export const model=sculpt({id:'deckhand_puffin',action:'flap',
 story:'A puffin deckhand in a red knit cap runs errands along the rail with three silver sprats across its striped beak. When it is proud of a delivery it whirs its stubby wings and lifts off the planks for a moment.',
 span:38,center:13.2,size:[.75,1.5],color:'#f8782c',yaw:.56,pitch:.2,
 paints:{coat,face,wing,sprat,knit,rib,cheek:['white',4,'fur'],thigh:['white',3,'fur'],collar:['tar',2,'feather'],quill:['tar',2,'feather'],
  base:['navy',4,'cast'],line:['gold',3,'cast'],tip:['ember',2,'cast'],gape:['gold',2,'cast'],lid:['ember',2,'flat'],leg:['ember',3,'hide'],puff:['sand',4,'fur']},
 inks:{o:['ember',4],c:['white',4],h:['white',1],e:['ember',1],E:['ember',2],O:['ember',3],i:['slate',5]}},
({bone,box,within,eyes,sides,tag})=>{
 bone('trunk',[0,6,.4])
 box('coat',[0,7.8,.2],[9,8,8])
 box('coat',[0,6.8,.05],[11,5,6],{inflate:-.1})
 box('coat',[0,6.3,-.2],[7,6,10])
 box('coat',[0,5.7,-.3],[5,4,11])
 box('coat',[0,3.1,.1],[6,1,7])
 for(const s of sides){
  const k=tag(s)
  bone('leg_'+k,[s*2.6,6.4,0],'trunk')
  box('thigh',[s*2.6,4.4,.5],[3,3,4],{inflate:-.1})
  bone('shin_'+k,[s*2.6,3.1,2.2],'leg_'+k)
  box('leg',[s*2.6,2.1,.8],[2,3,2],{inflate:-.1})
  bone('paw_'+k,[s*2.6,1,.5],'shin_'+k)
  box('leg',[s*2.6,.5,-.4],[3,1,3],{art:{top:['...','.O.','OEO']}})
  box('leg',[s*2.6,.5,-2.9],[5,1,2],{art:{top:['OEOEO','OEOEO'],front:['OEOEO']}})
  for(const f of [-1,0,1])box('leg',[s*2.6+f*2,.5,-4.4],[1,1,1],{art:{top:['o']}})
  bone('wing_'+k,[s*5.1,10.8,-.2],'trunk')
  box('wing',[s*5,10,.2],[2,3,5],{roll:s*10})
  box('wing',[s*5.8,7.9,.4],[1,5,7],{roll:s*8})
  bone('quill_'+k,[s*6.2,5.6,.8],'wing_'+k)
  box('wing',[s*6.3,4.6,1.1],[1,3,5],{roll:s*12,inflate:-.05})
 }
 bone('tail',[0,5.4,4.4],'trunk')
 box('quill',[0,5.1,6.4],[6,1,4],{pitch:16})
 box('quill',[0,6.1,5.6],[4,1,3],{pitch:26})
 bone('neck',[0,10.8,0],'trunk')
 box('collar',[0,10.9,0],[9,2,9],{inflate:.3})
 bone('head',[0,12,-.4],'neck')
 box('face',[0,14.2,-1.2],[9,7,8])
 box('face',[0,14.1,0],[7,6,8])
 for(const s of sides){
  box('cheek',[s*4.65,13.8,-1.7],[1,6,4])
  box('cheek',[s*4.95,13.9,-1.5],[1,4,6],{art:{[s>0?'right':'left']:['hhh...','...hh.','......','......'].map(r=>s>0?r:[...r].reverse().join(''))}})
  // The sad eye: an orange rim that peaks over the eye and runs down and outwards.
  box('lid',[s*3.4,16,-5.05],[3,4,1],{quiet:true,inflate:.15,art:{front:['cEc','OEE','EOE','cEO'].map(r=>s>0?r:[...r].reverse().join(''))}})
 }
 eyes([3.4,15.95,-5.9],'head',{w:3,h:3,rows:['WWK','WKK','KKK'],inflate:-.25})
 // The beak: tall, narrow and banded, slate blue, yellow, then orange-red down to the hooked tip.
 box('base',[0,13.4,-6.2],[3,6,2],{inflate:.15})
 box('gape',[0,11.6,-6],[4,2,1],{inflate:.1})
 box('line',[0,13.2,-7.8],[4,6,1],{inflate:-.1})
 box('tip',[0,13.05,-9.15],[3,5,2],{inflate:-.05,art:ridge})
 box('tip',[0,12.7,-10.8],[3,4,2],{inflate:-.3})
 box('tip',[0,11.9,-11.9],[2,3,1],{inflate:-.1})
 // Three sprats lie across the beak. Heads and tails alternate from side to side.
 for(const [k,[z,droop,fan]] of haul.entries())for(const s of sides){
  bone('sprat_'+k+tag(s),[s*1.2,11.4,z],'head')
  within([s*1.2,11.4,z],{roll:-s*droop,yaw:-s*fan},()=>{
   if(s<0===(k===1)){
    box('sprat',[s*2.2,0,0],[4,2,1],{inflate:.13,art:Object.fromEntries(['front','back'].map(f=>[f,(f==='front')===(s>0)?['..Ki','...i']:['iK..','i...']]))})
    box('sprat',[s*4.6,-.1,0],[1,1,1],{inflate:-.12})
   }else{
    box('sprat',[s*1.7,0,0],[3,2,1],{inflate:.13})
    box('sprat',[s*3.6,0,0],[1,1,1],{inflate:-.12})
    box('sprat',[s*4.4,0,0],[1,3,1],{inflate:.13})
   }
  })
 }
 bone('cap',[0,17.8,.4],'head')
 within([0,18.4,-1],{pitch:6},()=>{
  box('rib',[0,0,0],[11,2,8])
  box('rib',[0,0,0],[9,2,10],{inflate:-.3})
  box('knit',[0,1.8,.2],[9,2,7])
  box('knit',[.3,3.5,.6],[7,2,5],{pitch:4,roll:-5})
  bone('puff',[.4,4.4,1],'cap')
  box('puff',[.5,5.5,1.1],[3,3,3],{inflate:.1})
  box('puff',[.5,5.5,1.1],[4,2,2])
  box('puff',[.5,5.5,1.1],[2,2,4])
 })
})
const fish=[0,1,2].flatMap(k=>['l','r'].map(s=>'sprat_'+k+s))
export const loose={...Object.fromEntries(fish.map(n=>[n,{hz:3.3,damp:.24,swing:.7,limit:25}])),puff:{hz:3.4,damp:.3,limit:30},cap:{hz:3.5,damp:.5,swing:.2,limit:5},tail:{hz:3.5,damp:.4,swing:.25,limit:9}}
const times=(a,b)=>a.map(r=>[0,1,2].map(j=>r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j])),flip=m=>m.map((_,i)=>m.map(r=>r[i]))
// Halfway between two orientations.
const blend=(a,b,k)=>{
 const unit=v=>v.map(x=>x/Math.hypot(...v)),[x,y]=flip(a.map((r,i)=>r.map((v,j)=>v+(b[i][j]-v)*k))),X=unit(x),d=X.reduce((s,v,i)=>s+v*y[i],0),Y=unit(y.map((v,i)=>v-d*X[i]))
 return flip([X,Y,[X[1]*Y[2]-X[2]*Y[1],X[2]*Y[0]-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]]])
}
// Throw one sprat out of the beak. Its halves close up in the air and it slaps down at [x,z],
// on its side and tilted enough to show the bright flank.
const spill=(q,rig,k,[x,z,heading],fly)=>{
 if(!fly)return
 const [at,droop,fan]=haul[k],head=frame(rig,q.pose,'head'),shut=ramp(fly,0,.4),drop=clamp(fly)
 const turn=blend(head.turn,matrix([-110,heading,0]),ramp(fly,0,1)),from=apply(head.turn,[0,11.4,at]).map((v,i)=>v+head.shift[i])
 const mid=[from[0]+(x-from[0])*drop,from[1]+(1.15-from[1])*drop**2+5*drop*(1-drop)+.9*bump(fly,1,1.4),from[2]+(z-from[2])*drop]
 for(const s of [-1,1]){
  const rest=matrix([0,-s*fan,-s*droop]),bent=matrix([0,-s*fan*(1-shut),-s*droop*(1-shut)]),place=apply(turn,[s*(1.2-1.3*shut),0,0]).map((v,i)=>v+mid[i]-head.shift[i])
  q.turn('sprat_'+k+tag(s),...angles(times(flip(head.turn),times(turn,times(bent,flip(rest))))))
  q.move('sprat_'+k+tag(s),...apply(flip(head.turn),place).map((v,i)=>v-[s*1.2,11.4,at][i]))
 }
}
const wings=(q,up,tip=0,sweep=0)=>{for(const [k,s] of [['l',-1],['r',1]])q.turn('wing_'+k,sweep,0,s*up),q.turn('quill_'+k,0,0,s*tip)}
// Where the sprats end up on the planks: x, z and heading.
const spots=[[.8,-15,-12],[9.6,-10.2,-78],[16.8,-1.8,-24]]
export const acts={
 // Quick glances with long holds, a shift from foot to foot and one shake of the catch.
 idle:[3.6,(q,t,u)=>{
  const breath=wave(3*u),look=key(u,[0,0],[.08,0],[.12,26],[.3,26],[.34,-8],[.44,-8],[.48,-30],[.62,-30],[.67,0],[1,0])
  const lean=key(u,[0,0],[.1,0],[.2,1],[.42,1],[.56,-1],[.74,-1],[.86,0],[1,0]),shake=pulse(t,2.55,2.65,3,3.15)*wave(3.6*(t-2.55))
  q.move('trunk',-.7*lean,.12*breath)
  q.turn('trunk',.8*breath,0,3*lean)
  q.turn('head',4*pulse(u,.1,.14,.3,.36)-5*pulse(u,.46,.5,.62,.68),look+16*shake,-3*lean+7*pulse(u,.34,.38,.44,.48)+5*shake)
  wings(q,2*breath+12*pulse(t,2.95,3.05,3.1,3.3))
  q.blink(t,.45,1.7,2.6)
 }],
 // An upright waddle. The body rolls over the standing foot and the head thrusts and holds on every step.
 walk:[.6,(q,t,u)=>{
  const sway=wave(u-.05),bob=strut(u+.04)
  q.walk(u,{l:0,r:.5},{stride:6,lift:1.5,duty:.6,toe:13})
  q.move('trunk',-1*sway,-.05+.35*wave(2*u-.35))
  q.turn('trunk',-3,-7*wave(u+.25),8*sway)
  // The collar goes along with the head, so that it never shows through the white chin.
  q.move('neck',0,0,1.15*bob)
  q.turn('neck',0,0,-4*sway)
  q.move('head',.9*sway,-.25*wave(2*u-.35),.35*bob)
  q.turn('head',3+bob,7*wave(u+.25),-3.5*sway)
  wings(q,7+4*wave(2*u))
 },{travel:10}],
 flap:[2.2,(q,t,u)=>{
  const dip=pulse(t,0,.26,.32,.5),tall=pulse(t,.32,.52,1.36,1.5),beat=pulse(t,.42,.58,1.3,1.5),air=key(t,[.56,0],[.88,4.7],[1.14,5.3])*clamp(1-Math.max(0,t-1.14)**2/.0676),squash=pulse(t,1.38,1.46,1.5,1.7)
  const proud=pulse(t,1.55,1.7,1.95,2.15),shake=pulse(t,1.55,1.65,1.85,2.05)*wave(3.6*(t-1.55))
  q.move('body',0,air+.3*beat*wave(4*t))
  q.move('trunk',0,-1.5*dip+.8*tall-1.4*squash)
  q.turn('trunk',-7*dip+7*tall-5*squash+3*proud,0,7*shake)
  q.turn('head',-6*dip+4*tall-6*squash+8*proud,10*shake,-10*shake)
  wings(q,-4*dip+beat*(78-52*wave(4*(t-.42)+.25))+16*squash+10*proud,beat*-24*wave(4*(t-.42)+.05))
  // Off the floor the feet dangle from the trunk and paddle a little.
  if(air>.2)for(const [k,s] of [['l',-1],['r',1]]){
   const hang=ramp(air,1.2,4),paddle=s*wave(2.5*(t-.7))*hang
   q.free(k)
   q.turn('leg_'+k,-8*hang+13*paddle)
   q.turn('shin_'+k,8*hang-6*paddle)
   q.turn('paw_'+k,-30*hang+9*paddle)
  }
  q.shut(pulse(t,1.36,1.44,1.5,1.62)+.6*pulse(t,1.7,1.78,1.95,2.1))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.4],[1,0])
  q.move('trunk',0,-.6*jolt,1.2*jolt)
  q.turn('trunk',11*jolt,0,-5*jolt+3*ring(t,3.6,9))
  q.turn('head',9*jolt,-12*jolt,6*jolt)
  wings(q,46*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // It reels round, sits down hard, topples over backwards with its feet in the air, loses the sprats in the thump
 // and goes limp part by part.
 death:[2.4,(q,t,u)=>{
  const reel=wave(2.5*t)*fade(t,.3,.72),sit=land(u,.25,.4,.52),fall=ramp(u,.5,.7)**1.5,jar=ring(t-1.68,3.2,7),limp=ramp(u,.72,.9),loll=land(u,.72,.88,.98)
  q.turn('body',93*fall+5*jar,46*ramp(u,.05,.34))
  q.move('body',-7.5*fall,0,-7*fall)
  q.turn('trunk',5*sit-5*fall,0,9*reel)
  q.move('trunk',0,-3.2*sit)
  for(const [k,s] of [['l',-1],['r',1]]){
   q.turn('leg_'+k,56*sit-12*fall-16*limp,0,s*(13*sit+9*limp))
   q.turn('shin_'+k,10*sit-6*limp)
   q.turn('paw_'+k,-10*sit-26*limp)
   q.turn('wing_'+k,-14*limp,0,s*(44*pulse(u,.04,.12,.3,.42)+74*pulse(u,.52,.6,.68,.82)+16*limp))
  }
  q.turn('tail',-85*fall)
  q.turn('head',12*pulse(u,0,.1,.2,.32)-14*pulse(u,.34,.44,.5,.62)+7*pulse(u,.54,.64,.7,.8),-96*loll,-6*reel)
  q.move('head',0,0,-.6*loll)
  q.turn('cap',-5*limp,0,-9*limp);q.move('cap',0,2.6*limp)
  q.shut(.5*pulse(u,.36,.42,.5,.56)+ramp(u,.66,.74))
  // Set the bird on the floor first, so that the sprats land beside it at the right height.
  const rig=rigOf(q.p),low=lowest(rig,q.pose,Object.keys(rig).filter(n=>!/sprat/.test(n)))
  q.move('body',0,-low*ramp(u,.64,.72)-Math.min(0,low)*fade(u,.64,.72))
  spots.forEach((spot,k)=>spill(q,rig,k,spot,clamp((t-1.62-.05*k)/.4,0,1.4)))
 },{pin:.72,summary:'The death clip makes the puffin reel, sit down hard and topple over backwards, which throws the three sprats out of its beak and onto the planks beside it, before its head lolls to the side and the cap slides off.'}]
}
