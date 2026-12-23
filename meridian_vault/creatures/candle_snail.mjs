import {TAU,smooth,hump,hold,recoil,shut,sides} from '../kit.mjs'
import {keys,ring,tread} from '../rig.mjs'
const {sin,cos,min,max,PI,atan2,hypot,round}=Math
// The shell is a real spiral, one plate per eighth of a turn. The lip rests on the foot behind the neck.
// From there each coil runs up the front, over the top and down the back while its radius shrinks.
const heart=[10.25,4],spire=i=>9.25*2**(-i/9),turnAt=i=>225-45*i
// The flank between the ridges, drawn from the same spiral: every coil is a rounded tube.
const flank=[...Array(16).keys()].map(row=>[...Array(18).keys()].map(col=>{
 const z=col-8.5,y=7.5-row,r=hypot(z,y),i=((225-atan2(y,z)*180/PI)%360+360)%360/45
 let n=round(i)
 const d=r*cos((i-n)*PI/4)
 n%=8
 if(d>spire(n)-.4)return '_'
 while(n<14&&d<=spire(n+8)-.4)n+=8
 const f=(spire(n)-.8-d)/(spire(n)-spire(n+8))
 return f<.34?'4':f<.72?'3':'2'
}).join(''))
const none=(n,w)=>Array(n).fill('_'.repeat(w))
// The flame burns at two rates that never meet, so it does not pulse like a lamp.
const burn=(q,u,a,b,k=1)=>{
 const x=sin(TAU*a*u),y=sin(TAU*b*u)
 q.size('flame',1-.05*k*x,1+k*(.07*x+.05*y),1-.05*k*x)
 q.turn('tongue',4*k*y,0,5*k*x);q.size('tongue',1,1+k*(.12*y-.06*x))
 q.move('spark',0,k*(.35*y+.25*x),0)
}
// Slide the front and the tail tip along the floor. A gathered part grows taller.
const foot=(q,front,back,hump=0)=>{
 q.size('fore',1+.03*front,1+.09*front,1-front/9.5)
 q.size('aft',1-.03*back,1-.09*back,1+back/11)
 q.size('mid',1+.03*hump,1+.12*hump,1)
}
// The skin of the brow pulls down over the eyeball and leaves a dark line under it.
const lids=(q,right,left=right)=>{
 for(const [k,w] of [[1,right],[3,left]]){q.size('lid'+k,1,1+2.2*w,1);q.size('gaze'+k,1,1-.8*w);q.move('gaze'+k,0,-1.35*w,-.4*w)}
}
const blink=(u,length,...times)=>max(...times.map(t=>(1-shut(u,t,length))/.88))
// The eyes sink until they sit on the head.
const tuck=(q,w)=>{for(const k of [1,3]){q.move('stalk'+k,0,-4*w,0);q.move('peep'+k,0,-1.3*w,0)}}
// A flame of size 0 hides inside the wick.
const glow=(q,tall,wide=tall)=>q.size('flame',.12+.88*wide,.05+.95*tall,.12+.88*wide)
// Puffs climb from the wick one after another, thin out and sink back into the wax as invisible specks.
const smoke=(q,u,from,length)=>{
 for(let i=0;i<3;i++){
  const k=(u-from-.05*i)/length,n='smoke'+i,v=min(1,k),back=smooth((k-1)/.7)
  if(k<=0||k>1.76)continue
  const s=k<1?max(.02,.2+1.1*sin(PI*v**.7)-.25*v):k<1.71?.02:1
  q.size(n,s,s,s)
  q.move(n,(1-back)*1.4*sin(5*v+2*i)*v,(1-back)*(3.4+8.5*(1-(1-v)**1.6)),(1-back)*.9*sin(4*v+i)*v)
  q.turn(n,0,(1-back)*(i%2?-70:70)*v)
 }
}

export default {
 id:'candle_snail',action:'snuff',
 story:'A snail that carries a marked candle clock on its shell. It snuffs the flame when it rests and lights it again to wake.',
 view:{span:47,center:15.8,yaw:.76,pitch:.2},size:{width:.9,height:1.6},egg:['#f0bf96','#5c3630'],
 pace:.22,crawl:true,
 springs:{
  stalk1:{hz:2.6,damp:.35,limit:22},stalk3:{hz:2.6,damp:.35,limit:22},
  peep1:{hz:2,damp:.28,limit:26},peep3:{hz:2,damp:.28,limit:26},
  tongue:{hz:2.6,damp:.4,limit:26,hang:.7},spark:{hz:3,damp:.35,limit:30,hang:.6}
 },
 ramps:{
  peach:'9a5a50 c17f66 e0a27e f3c399 fcdcb6 fff1d6',
  walnut:'22121a 3b2127 5a352f 7c4f39 a4724a cfa06a',
  wax:'a88a62 cbb084 e6d2a8 f5e7c4 fff6dc fffdf0'
 },
 surfaces:{
  // Soft skin: light on the back, a warm shade along the lower edge and a few broad freckles.
  skin({x,y,W,H,side,seed,hash}){
   const r=hash(x>>1,y>>1,seed)
   if(side==='bottom')return r<.4?1:2
   if(side==='top')return r<.16?3:4
   if(y===0&&H>1)return 4
   if(y===H-1&&H>2)return 2
   return r<.1?2:3
  },
  // The frilled edge of the sole.
  frill({x,y,W,H,side}){
   if(side==='top')return (x+y)%4===0?2:3
   if(side==='bottom')return min(x,W-1-x)<2?1:2
   return x%3===1?1:2
  },
  // The outside of a coil: walnut between two gold edges, with growth lines across.
  whorl({x,y,W,H,side}){
   const gold=['865134','b97940','e2a95a','f8d78c']
   if(side!=='top')return side==='bottom'?(x?1:0):gold[y===0?2:1+x%2]
   if(x===0||x===W-1)return gold[y?2:3]
   return y===0?1:x===(W>>1)?4:3
  },
  wax({x,y,W,H,side,seed,hash}){
   if(side==='top')return x===0||y===0||x===W-1||y===H-1?5:3
   if(side==='bottom')return x?1:2
   return x===W-1?2:x===0?4:3
  },
  // The flame is dark at the wick and white at its heart.
  blaze({x,y,W,H,side}){
   if(side==='top')return x===0||y===0?4:5
   if(side==='bottom')return x?1:2
   const i=min(x,W-1-x)
   return y===H-1&&H>2?2:i===0&&W>2?3:5
  }
 },
 inks:{l:'9a5a50'},
 marks:{
  coil:{side:flank,top:none(18,6),bottom:none(18,6),front:none(16,6),back:none(16,6)},
  knob:{side:['343','454','232']},
  hours:{front:['444444','444444','rrrrrr','......','......','rrrrrr','......'],side:['444444','444444','rrrrrr','......','......','rrrrrr','......'],back:['444444','444444','rrrrrr','......','......','rrrrrr','......']},
  face:{front:[
   '44444444',
   '33333333',
   '33333333',
   'p333333p',
   'pp3333pp',
   '23333332'],
   side:[
   '4444444',
   '3333333',
   '3333333',
   '3333333',
   '3333332',
   '3333322']},
  smile:{front:[
   '444444',
   'l4444l',
   '4llll4',
   '333333']},
  throat:{front:[
   '44444',
   '44444',
   '55555',
   '55555',
   '44444',
   '55555',
   '55555']}
 },
 build({j,b}){
  const [cy,cz]=heart
  j('torso',0,0,1)
  // Three soft pieces of foot. They carry nothing, so each one can stretch by itself.
  j('mid',0,0,1,'torso')
  b('frill:peach',0,.75,2,11,1,11)
  b('skin:peach',0,2.5,2,9,3,10)
  j('fore',0,0,-3,'torso')
  b('frill:peach',0,.5,-7.5,10,1,10)
  b('skin:peach',0,2.25,-7,8,3,9)
  j('aft',0,0,7,'torso')
  b('frill:peach',0,.5,10.5,9,1,9)
  b('skin:peach',0,2.2,9.5,7,3,9,0,8)
  b('skin:peach',0,1.45,15,5,2,6,0,8)
  j('neck',0,3,-6,'torso')
  b('skin:peach',0,5.5,-8,7,7,6,0,-20)
  b('plain:peach@throat',0,5.75,-8.7,5,7,5,0,-20)
  j('head',0,8,-9,'neck')
  b('skin:peach@face',0,10,-12,8,6,7)
  b('skin:peach',0,13.25,-11.75,6,1,5)
  b('plain:cream@smile',0,8.75,-15.75,6,4,2)
  for(const s of sides){
   j('feel'+(s+2),s*2.5,10.5,-16,'head')
   b('plain:peach',s*2.8,11.4,-16.1,1,2,1,-s*16,-20)
   j('stalk'+(s+2),s*2.2,13,-13,'head')
   b('skin:peach',s*2.55,15,-13,2,5,2,-s*8)
   j('peep'+(s+2),s*2.6,17,-13,'stalk'+(s+2))
   b('skin:peach',s*3,18,-12.75,2,3,2,-s*6)
   b('plain:wax',s*3.2,21,-13,4,4,3)
   j('gaze'+(s+2),s*3.2,21,-14.5,'peep'+(s+2))
   b('eye:ink',s*3,20.6,-14.3,2,2,1)
   j('lid'+(s+2),s*3.2,23.25,-13,'peep'+(s+2))
   b('skin:peach',s*3.2,22.9,-13,4,1,4,-s*7,-8)
  }
  j('shell',0,4,4,'torso')
  // The mantle fills the gap between the coils and the foot.
  b('skin:peach',0,4.75,2,5,3,9)
  b('plain:walnut@coil',0,cy,cz,6,16,18)
  for(let i=0;i<14;i++){
   // The lip is shorter, flares out and ends on the foot.
   const a=turnAt(i)*PI/180,r=spire(i)-.5,up=i?0:1.5
   b('whorl:walnut',i?i%2*.25-.125:.25,cy+r*sin(a)-up*cos(a),cz+r*cos(a)+up*sin(a),i?i<8?7:8:9,1,i?max(1,round(.83*spire(i))):5,0,90-turnAt(i))
  }
  b('plain:gold@knob',0,cy,cz,9,3,3)
  j('candle',0,18,4,'shell')
  b('plate:gold',0,18,4,5,2,5)
  b('plate:gold',0,19.25,4,10,1,10)
  b('wax:wax@hours',0,23,4,6,7,6)
  b('plain:wax',-1.5,24.75,1,2,4,1)
  b('plain:wax',3,24.25,3.5,1,5,2)
  // The finger ring of the candle holder.
  b('plain:gold',0,19.5,10,1,1,3)
  b('plain:gold',0,21,11,1,2,1)
  b('plain:gold',0,22.5,10,1,1,3)
  b('plain:ink',0,26.75,4,1,2,1)
  // Smoke waits inside the wax until the flame goes out.
  ;[3,2,2].forEach((n,i)=>{j('smoke'+i,0,23,4,'candle');b('plain:snow',[0,.5,-.5][i],23,[4,3.4,4.7][i],n,n,n)})
  j('flame',0,26.5,4,'candle')
  b('blaze:jade',0,27.75,4,3,1,3)
  b('blaze:jade',0,29.75,4,4,3,4)
  j('tongue',0,31,4,'flame')
  b('blaze:jade',0,32,4,3,2,3)
  j('spark',0,32.5,4,'tongue')
  b('blaze:star',0,33.5,4,1,2,1)
 },
 clips:{
  idle:[4,(q,u)=>{
   const breath=.5-.5*cos(TAU*2*u),w=hold(u,.55,.64,.73,.82),dip=hump(u,.48,.62)
   foot(q,-1.2*w+.6*dip,0,.35*breath)
   q.move('shell',0,.22*breath,0);q.turn('shell',.7*breath-1.2*w)
   q.move('neck',0,.12*breath,-1*w+.3*dip);q.turn('neck',1.2*breath-13*w+5*dip)
   q.turn('head',keys(u,[0,0],[.1,0],[.17,3],[.32,3],[.4,-3],[.5,-3],[.59,0],[1,0])+15*w-4*dip,keys(u,[0,0],[.1,0],[.18,4],[.32,4],[.42,-9],[.51,-9],[.6,0],[1,0]),8*hold(u,.6,.66,.72,.8))
   // Each eye looks its own way before both agree on something ahead.
   q.turn('stalk1',0,keys(u,[0,0],[.07,0],[.13,20,'back'],[.33,20],[.39,-10,'back'],[.51,-10],[.59,0],[1,0]),keys(u,[0,0],[.07,0],[.14,8],[.32,8],[.4,3],[.51,3],[.59,0],[1,0]))
   q.turn('stalk3',0,keys(u,[0,0],[.12,0],[.18,-14,'back'],[.36,-14],[.42,-34,'back'],[.51,-34],[.6,0],[1,0]),keys(u,[0,0],[.12,0],[.18,-3],[.36,-3],[.43,-9],[.51,-9],[.6,0],[1,0]))
   for(const s of sides){q.size('stalk'+(s+2),1,1+.2*w-.08*dip,1);q.turn('feel'+(s+2),10*hump(u,.64,.7)+10*hump(u,.7,.76))}
   lids(q,blink(u,4,.1,.37,.88),blink(u,4,.12,.39,.88))
   burn(q,u,13,17)
  }],
  // The front holds the floor while the tail closes up, then the tail holds while the front reaches out.
  walk:[1.7,(q,u)=>{
   const f=tread(u,.5),a=tread(u-.5,.5),c=cos(TAU*u),gather=.5-.5*cos(TAU*(u-.04))
   foot(q,1.5*f.z,1.5*a.z,gather)
   q.turn('fore',4.5*f.lift);q.turn('aft',-4*a.lift)
   q.move('shell',0,.45*gather,.6*c);q.turn('shell',2.2*cos(TAU*(u-.12)))
   q.move('neck',0,.35*gather,.5*f.z);q.turn('neck',-7*cos(TAU*(u-.02))+1)
   q.turn('head',7*cos(TAU*(u-.1))-1,2*sin(TAU*u))
   for(const s of sides)q.turn('stalk'+(s+2),-5*cos(TAU*(u-.16)),0,s*2*c)
   burn(q,u,5,8,.8);q.turn('flame',6+3*c)
  }],
  snuff:[3.2,(q,u)=>{
   const look=hold(u,.03,.12,.29,.43),air=hold(u,.13,.25,.27,.32),puff=hump(u,.26,.42),nap=hold(u,.37,.5,.79,.89)
   const doze=hump(u,.5,.64)+hump(u,.64,.78),jolt=ring(3.2*u,2.62,2.6,5)
   foot(q,.9*nap-.5*air,-.7*nap,.35*nap+.5*air+.4*doze)
   q.move('shell',0,.5*air-.35*nap+.3*doze+.5*jolt,.3*puff);q.turn('shell',2*air-1.5*puff+.8*doze+1.2*jolt)
   q.move('neck',0,.7*air-.7*nap+.25*doze,-1.5*look-.5*puff+.3*nap);q.turn('neck',-3*look+5*air-6*puff-2*nap+1.2*doze+2*jolt)
   q.turn('head',14*look+7*air-3*puff-3*nap+doze,-32*look,4*look-4*nap)
   for(const s of sides){
    q.turn('stalk'+(s+2),-4*look+2*air,0,s*4*nap);q.turn('peep'+(s+2),20*look,-8*look)
    q.turn('feel'+(s+2),14*air-10*puff-12*nap)
   }
   tuck(q,keys(u,[0,0],[.14,0],[.26,-.14],[.3,.12],[.37,.1],[.47,1.04],[.52,1],[.8,1],[.87,-.13],[.94,.03],[1,0]))
   q.firm(.75*hold(u,.27,.36,.84,.95),'stalk1','stalk3','peep1','peep3')
   lids(q,max(keys(u,[0,0],[.27,0],[.3,1],[.35,1],[.39,.25],[.46,.5],[.53,.5],[.6,1],[.77,1],[.8,.5],[.83,.5],[.86,0],[1,0]),blink(u,3.2,.11,.94)))
   const tall=keys(u,[0,1],[.14,1],[.26,1.16],[.29,.62],[.315,.85],[.355,0],[.75,0],[.77,.3],[.79,.08],[.84,1.3,'back'],[.9,.9],[.95,1.05],[1,1])
   burn(q,u,10,14,min(1,tall));glow(q,tall,tall+.25*hump(u,.27,.35)+.15*hump(u,.8,.9))
   q.turn('flame',-9*air+26*puff)
   smoke(q,u,.34,.31)
  }],
  hit:[.4,(q,u)=>{
   const k=recoil(u),shy=hold(u,0,.12,.4,.9)
   foot(q,1.5*k,-1.1*k,.6*k)
   q.move('shell',0,.3*k,.5*k);q.turn('shell',3.5*k,0,2.5*k)
   q.move('neck',0,-.7*k,1.5*k);q.turn('neck',5*k)
   q.turn('head',5*k,-9*k,6*k)
   q.firm(.5*shy,'stalk1','stalk3','peep1','peep3')
   tuck(q,.9*shy);lids(q,hold(u,0,.1,.55,.9))
   for(const s of sides)q.turn('feel'+(s+2),-20*k)
   q.turn('flame',-24*k,0,8*k);glow(q,1-.35*k,1+.1*k)
  }]
 },
 death:[2.4,'The flame gutters and goes out. The snail draws into its shell, and the shell tips over and rocks to rest on its side.',(q,u)=>{
  const shock=hold(u,0,.05,.09,.17),pull=smooth((u-.13)/.23),knock=ring(2.4*u,.86,3,7)
  const tall=keys(u,[0,1],[.04,1.2,'out'],[.1,.5],[.14,.85],[.19,.3],[.23,.5],[.29,0])
  burn(q,u,8,11,min(1,tall));glow(q,tall);q.turn('flame',14*shock-12*pull)
  smoke(q,u,.28,.24)
  lids(q,max(smooth(u/.03)*(1-smooth((u-.05)/.04)),smooth((u-.12)/.08)))
  tuck(q,-.12*shock+1.05*smooth((u-.1)/.13))
  q.firm(smooth((u-.1)/.08),'stalk1','stalk3','peep1','peep3')
  // It stands on its rim for a moment, then the heavy candle pulls it over.
  const roll=keys(u,[0,0],[.4,0],[.48,-6],[.68,91,'in'],[.735,79,'out'],[.79,87,'in'],[.83,83.5,'out'],[.87,86,'in'],[1,86])
  // The soft body shrinks to a plug in the mouth of the shell and sinks deeper during the fall.
  const deep=1.6*pull+1.7*smooth(roll/70)
  const to=(n,z,[w,h,d])=>{q.move(n,0,deep,z*pull);q.size(n,1+(w-1)*pull,1+(h-1)*pull,1+(d-1)*pull)}
  to('neck',7,[.42,.42,.42]);to('fore',4.5,[.42,.8,.2]);to('mid',1.6,[.42,.8,.72]);to('aft',-1,[.45,.8,.2])
  q.turn('neck',7*shock);q.turn('head',10*shock-8*pull)
  q.turn('shell',2*shock-3*hump(u,.16,.36)+2*knock)
  q.turn('heart',0,0,roll);q.move('heart',-4*max(0,roll)/86,0,0)
  q.land(1,'flame','tongue','spark','smoke0','smoke1','smoke2')
 }]
}
