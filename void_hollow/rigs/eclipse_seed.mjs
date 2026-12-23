// Eclipse Seed: a clockwork bud. Eight shell petals close around a sunk lens, a ratchet ring carries twelve teeth.
import {beat,clamp,hold,key,mix,smooth,wave} from './kit.mjs'
import {mul,rotation,euler,linear,turnBack} from './matrix.mjs'
import {gem,ivory,rock,violet} from './paints.mjs'
const {sin,cos,PI}=Math
const C=58,eight=[0,1,2,3,4,5,6,7],twelve=[...Array(12).keys()]
// Bold patches of four texels. The seed is shown at one third of its size.
const stone=(f,seed,lit=0)=>{
 const n=f.noise(seed,4)
 return rock[Math.min(5,(n>.72?4:n>.3?3:2)+lit)]
}
// A dressed plate: lit upper rim, dark foot and a sunk line inside the frame.
const plate=(seed,inset=true)=>f=>{
 const lit=f.side<4?f.y<2:f.side===4&&f.edge<2
 if(lit)return rock[f.noise(seed+3,4)>.75?6:5]
 if(f.side<4&&f.y>=f.h-1)return rock[1]
 if(f.side===5)return rock[f.edge<1?3:f.noise(seed,4)>.55?2:1]
 if(inset&&f.edge===3&&Math.min(f.w,f.h)>14)return rock[1]
 return stone(f,seed)
}
const enamel=(seed,low=0)=>f=>{
 const n=f.noise(seed,4),lit=f.side<4?f.y===0:f.edge===0&&(f.x===0||f.y===0)
 if(lit)return violet[4-low]
 if(f.edge===0)return violet[1]
 if(f.side===5)return violet[n>.5?1:0]
 return violet[n>.7?3-low:n>.28?2:1]
}
const paints={
 seed_plate:plate(3),
 seed_back:plate(8),
 seed_band:plate(5,false),
 seed_panel:enamel(11),
 // The straps between the petals carry a thin lit slot.
 seed_strap:f=>{
  if(f.side===4&&f.X<1&&f.y>4&&f.y<f.h-6)return gem[f.y%6<2?5:3]
  if(f.side===4&&f.X<3)return violet[f.X<2?0:1]
  return enamel(17,1)(f)
 },
 // Sunk violet shows in the seams and lights up where the petals open.
 seed_core:f=>f.side<4&&f.Y<3?gem[f.noise(6,4)>.5?3:2]:violet[f.noise(2,4)>.62?1:0],
 seed_hollow:f=>f.edge<2?rock[1]:f.noise(4,4)>.5?gem[1]:gem[0],
 seed_bezel:f=>f.side===1&&f.edge>1&&f.X<3?rock[1]:plate(21,false)(f),
 seed_collar:f=>f.side===1&&f.X<1?violet[0]:enamel(23)(f),
 seed_ring:f=>f.side!==5&&f.X<2?violet[2]:f.edge===0?rock[5]:stone(f,31),
 seed_root:f=>rock[f.edge===0?2:f.noise(9,3)>.5?1:0],
 seed_tooth:plate(13,false),
 seed_tip:f=>f.edge===0?rock[f.side<4&&f.y===f.h-1?2:6]:stone(f,14,1),
 seed_bar:f=>f.side===1&&f.X<1&&f.Y<3?violet[0]:enamel(29)(f),
 // The four long teeth carry a cut stone.
 seed_gem:f=>f.side!==1?violet[f.noise(8,3)>.5?2:1]:f.edge===0?violet[f.x===0||f.y===0?4:1]:f.edge===1?violet[0]:gem[f.x+f.y<f.w-1?6:4],
 seed_point:f=>ivory[f.side===4?(f.edge===0?4:5):f.y===0?5:f.y===f.h-1?2:f.noise(1,3)>.5?4:3],
 seed_hub:plate(27),
 seed_glow:f=>f.side!==3?rock[(f.x>>1)+(f.y>>1)&1?2:1]:f.edge<2?rock[2]:gem[f.edge<4?2:f.edge<6?4:6],
 seed_key:enamel(33)
}
// Places a box on the clock face: angle in degrees from twelve o'clock, distance of its center, depth.
const dial=(put,a,r,z,w,h,d,paint,rx=0)=>put(r*sin(a*PI/180),C+r*cos(a*PI/180)-h/2,z,w,h,d,paint,[rx,0,a])
// Turn about the tangent of the clock face. Positive opens the front edge outward.
const open=(a,degrees)=>euler(mul(mul(rotation([0,0,a]),rotation([-degrees,0,0])),rotation([0,0,-a])))
// One step of the escapement: it jumps, passes the mark by a hair and drops back.
const click=(t,at,w=.2)=>{const x=clamp((t-at)/w);return 1-(1-x)**3*cos(x*PI*1.5)}
const clicks=(t,list)=>list.reduce((n,at)=>n+click(t,at),0)
// A quick rise and a slower fall that both reach zero.
const kick=(t,at,rise,fall)=>t<at?0:t<at+rise?smooth((t-at)/rise):1-smooth((t-at-rise)/fall)
const petal=(q,i,degrees)=>q.turn('petal_'+i,...open(i*45,degrees))
// Moves a tooth away from the ring, folds its tip back and leans it along the ring.
const tooth=(q,i,out=0,fold=0,lean=0)=>{
 const a=i*30*PI/180
 q.move('gear_'+i,out*sin(a),out*cos(a),0)
 q.turn('gear_'+i,...euler(mul(rotation(open(i*30,fold)),rotation([0,0,lean]))))
}
// The housing answers every step of the ring.
const ticking=(q,t,list,turn=-30,ripple=1.6)=>{
 q.turn('ring',0,0,turn*clicks(t,list))
 for(const at of list){
  q.turn('body',0,0,-Math.sign(turn)*1.3*beat(t,at+.08,.14))
  for(const i of twelve)tooth(q,i,ripple*beat(t,at+.1+.03*i,.12))
 }
}
const clips={
 // Four steps like a watch, then the spring is wound again.
 idle(q,t,u){
  q.drift(0,2.5+2.2*wave(u),0)
  q.turn('body',1.5*wave(u,.3),3*wave(u,.1),0)
  ticking(q,t,[.25,.8,1.35,1.9])
  const wind=smooth((t-2.65)/1.1)
  q.turn('ring',0,0,120*wind)
  q.turn('key',0,0,-22.5*clicks(t,[.25,.8,1.35,1.9])+90*wind)
  q.turn('body',0,0,-2*hold(t,2.6,2.9,3.4,3.85))
  for(const i of eight)petal(q,i,4.5+4.5*wave(u,-i/8))
  q.move('bezel',0,0,-.8-.8*wave(u,.4))
  q.move('collar',0,0,-.8-.8*wave(u,.25))
 },
 fly(q,t,u){
  q.drift(0,1.6*wave(u,0,2),0)
  q.turn('body',15+1.5*wave(u,.1,2),2*wave(u),4*wave(u,.2))
  ticking(q,t,[.05,.33,.61],-30,1.2)
  const wind=smooth((t-.93)/.55)
  q.turn('ring',0,0,90*wind)
  q.turn('key',0,0,-30*clicks(t,[.05,.33,.61])+90*wind)
  for(const i of eight)petal(q,i,2+2*wave(u,-i/8,2))
  // The teeth sweep back in the wind and flutter one after another.
  for(const i of twelve)tooth(q,i,.8,16+5*wave(u,-i/6))
  q.move('bezel',0,0,-1)
 },
 attack(q,t){
  const brace=hold(t,.05,.4,1.4,1.9),burn=hold(t,1.5,1.95,3.3,3.6),shot=kick(t,2,.1,.45)
  q.turn('body',-6*brace+2*burn-3*shot,0,0)
  q.drift(0,6*hold(t,.35,1,3.35,3.85),3*brace+5*shot+1.5*burn)
  ticking(q,t,[.45,.75,1.05,1.35])
  q.turn('ring',0,0,120*key(t,[[3.3,0],[3.78,1.04,'smooth'],[3.92,1]]))
  q.turn('key',0,0,-22.5*clicks(t,[.45,.75,1.05,1.35])+90*key(t,[[3.3,0],[3.85,1]]))
  for(const i of eight){
   const k=i*3%8
   petal(q,i,key(t,[[.05,0],[.3,-2],[.4+.12*k,-2],[.68+.12*k,24,'settle'],[3.3+.045*k,24],[3.42+.045*k,-2,'in'],[3.52+.045*k,0]]))
  }
  for(const i of twelve){
   const k=i*5%12
   tooth(q,i,key(t,[[.5+.07*k,0],[.75+.07*k,6,'settle'],[3.32+.025*k,6],[3.47+.025*k,-.4,'in'],[3.56+.025*k,0]]),
    key(t,[[.5+.07*k,0],[.8+.07*k,-12],[3.32+.025*k,-12],[3.5+.025*k,0]]))
  }
  q.move('bezel',0,0,key(t,[[.05,0],[.45,1.5],[1.4,1.5],[1.75,-7,'settle'],[3.34,-7],[3.5,.8,'in'],[3.65,0]]))
  q.move('collar',0,0,key(t,[[1.55,0],[1.95,-6,'settle'],[3.3,-6],[3.46,0,'in']]))
 },
 // The ring is wound against its spring and lets go in one turn.
 ranged(q,t){
  const load=hold(t,.1,1.6,1.95,2.08),shot=kick(t,2,.1,.6)
  q.turn('body',-7*load+7*shot,0,5*load-5*kick(t,2.05,.15,.5))
  q.drift(0,-load+5*hold(t,2,2.2,2.7,3.3),4*load+3*kick(t,2.03,.12,.8))
  const list=[.25,.5,.75,1,1.25,1.5]
  q.turn('ring',0,0,30*clicks(t,list)+180*key(t,[[1.95,0],[2.42,-1.06],[2.58,-.98],[2.72,-1]]))
  for(const at of list)q.turn('body',0,0,-1.3*beat(t,at+.08,.14))
  q.turn('key',0,0,30*clicks(t,list)+180*key(t,[[1.95,0],[2.55,-1.04],[2.75,-1]]))
  for(const i of eight)petal(q,i,-2.5*load+key(t,[[2+.02*(i*3%8),0],[2.12+.02*(i*3%8),17,'out'],[2.55+.09*(i*3%8),17],[2.7+.09*(i*3%8),-1.5,'in'],[2.8+.09*(i*3%8),0]]))
  for(const i of twelve){
   const k=i*5%12,g=smooth((t-.3-.09*k)/.35)*(1-smooth((t-1.98)/.1))
   const f=key(t,[[2,0],[2.12,1,'out'],[2.4+.05*k,1],[2.7+.05*k,0,'settle']])
   tooth(q,i,2*g+4.5*f,-28*g+20*f,-9*g+10*f)
  }
  q.move('bezel',0,0,-4*load-3*kick(t,2,.08,.6))
  q.move('collar',0,0,-4*kick(t,2,.08,.5))
 },
 hit(q,t){
  const k=kick(t,0,.08,.4)
  q.drift(1.5*k,3.5*k,7*k)
  q.turn('body',-11*k,5*k,-7*kick(t,.02,.09,.36))
  q.turn('ring',0,0,key(t,[[0,0],[.12,17],[.3,-5],[.45,0]]))
  for(const i of eight)petal(q,i,key(t,[[0,0],[.08,11,'out'],[.12+.015*(i*3%8),11],[.2+.015*(i*3%8),-2.5,'in'],[.34+.015*(i*3%8),0]]))
  for(const i of twelve)tooth(q,i,3.5*kick(t,.01*(i*5%12),.09,.28),-14*kick(t,.012*(i*7%12),.09,.27))
  q.move('bezel',0,0,1.6*kick(t,.02,.08,.35))
 },
 death(q,t){
  // The steps come late, then one fails and drops back.
  const spin=-30*(click(t,.1)+click(t,.36,.26)+click(t,.78,.34))+key(t,[[1.12,0],[1.22,-13,'out'],[1.4,4,'in'],[1.52,0]])
  const drop=key(t,[[0,0],[.12,2],[.55,-1],[.95,-3],[1.36,-13,'in'],[1.44,-11.6,'out'],[1.54,-13,'in']])
  const tilt=[key(t,[[0,0],[.15,-7],[.6,3],[1,-2],[1.38,-9,'in'],[1.6,-8]]),0,key(t,[[.1,0],[.5,-4],[.95,3],[1.38,10,'in'],[1.5,8.5],[1.62,9]])]
  q.drift(0,drop,0)
  q.turn('body',...tilt)
  q.turn('ring',0,0,spin)
  q.turn('key',key(t,[[1.3,0],[1.5,9]]),0,spin*.75)
  q.move('bezel',0,key(t,[[1.34,0],[1.46,-2]]),key(t,[[.5,0],[.9,-1.5],[1.34,-1.5],[1.48,-4,'settle']]))
  q.turn('bezel',key(t,[[1.34,0],[1.5,5,'settle']]),0,0)
  for(const i of eight){
   const k=i*3%8
   petal(q,i,key(t,[[.05,0],[.2+.02*k,6],[.45+.03*k,1],[1.33+.02*k,3],[1.47+.025*k,13+i*5%11,'settle'],[1.95+.03*k,17+i*5%11]]))
  }
  const housing=rotation(tilt),turned=rotation([0,0,spin])
  for(const i of twelve){
   const a=i*30-90,k=[4,7,1,9,3,6,10,2,5,8,0,11][i],at=.22+.075*k
   const away={8:[31,8,-33,-84],9:[-3,8,-54,-88],10:[-41,8,32,84]}[i]
   if(away){
    // These three fall to the floor and stay where they land.
    const fall=clamp((t-at)/.34),bounce=5*beat(t,at+.42,.09),g=fall*fall
    const rest=[43*sin(i*PI/6),43*cos(i*PI/6),-1]
    const from=linear(housing,linear(turned,rest).map((v,n)=>v+(n===2?7:0)))
    const to=[mix(from[0],away[0],smooth(fall)),mix(from[1]+C+drop,away[1],g)+bounce,mix(from[2],away[2],smooth(fall))]
    const local=linear(turnBack(turned),linear(turnBack(housing),[to[0],to[1]-C-drop,to[2]]).map((v,n)=>v-(n===2?7:0)))
    q.move('gear_'+i,...local.map((v,n)=>v-rest[n]))
    q.turn('gear_'+i,...open(i*30,away[3]*smooth(fall)))
   }else{
    // The others lose their seat and hang from the ring.
    const down=sin(a*PI/180),lean=(Math.abs(down)<.2?1:down)*(26+k),s=key(t,[[at,0],[at+.3,1,'settle']])
    tooth(q,i,2.5*s,(k%2?13:-11)*s,lean*s+4*Math.sign(lean)*kick(t,1.36,.08,.3))
   }
  }
 },
 // The housing rises as a closed bud. Then the teeth stand up one after another.
 summon(q,t){
  q.drift(0,key(t,[[1.5,0],[1.85,4],[2.3,0]]),0)
  q.turn('body',key(t,[[0,12],[1.2,8],[1.7,-5],[2.25,0]]),key(t,[[0,-28],[1.75,4],[2.2,0]]),0)
  const list=[1.3,1.62,1.94]
  q.turn('ring',0,0,90-30*clicks(t,list))
  q.turn('key',0,0,90-90*smooth((t-1.2)/.95))
  for(const at of list)q.turn('body',0,0,1.3*beat(t,at+.08,.14))
  for(const i of eight){
   const k=i*3%8
   petal(q,i,key(t,[[0,-2],[1+.05*k,-2],[1.25+.05*k,17,'out'],[1.72+.05*k,15],[1.86+.05*k,-1.5,'in'],[1.98+.05*k,0]]))
  }
  for(const i of twelve){
   const k=i*5%12,s=1-key(t,[[1.2+.065*k,0],[1.45+.065*k,1,'settle']])
   tooth(q,i,2.5*s,62*s)
  }
  q.move('bezel',0,0,key(t,[[0,1.5],[1.3,1.5],[1.6,-4,'settle'],[2.2,0]]))
  q.move('collar',0,0,key(t,[[1.4,0],[1.7,-3],[2.25,0]]))
 }
}
export default {
 id:'eclipse_seed',center:58,span:140,paints,
 description:'A suspended mechanical sphere built around a shuttered violet lens. Twelve independent teeth form its outer escapement.',
 attack:'**Meridian laser** · The outer teeth separate as the lens focuses. A white-hot beam burns through three violet collars.',
 props:{boss:true,young:true,family:'eclipse_engine',airborne:true,collision:{width:5,height:6.7},movement:'The inner housing rises before the outer teeth. The governor turns faster during flight.'},
 build(part){
  const b=part('body',null,[0,C,0])
  for(const [i,a] of [0,45,90,135].entries())dial(b,a,0,1+i,60,25,29,'seed_core')
  for(const a of [0,45])dial(b,a,0,a?-22:-23,34,34,32,'seed_core')
  b(0,C-19,-38,38,38,6,'iris')
  // The rear half of the shell stays closed.
  for(const i of eight){
   const a=i*45,o=i&1?1.25:0
   dial(b,a,33.25-o,i&1?9:8,i&1?25:28,6,11,'seed_band')
   dial(b,a,26-o,21.5,i&1?18:21,6,28,i&1?'seed_panel':'seed_back',-32)
  }
  dial(b,0,0,33,34,34,8,'seed_hub')
  dial(b,45,0,32,34,34,8,'seed_hub')
  b(0,C-9,38,18,18,4,'seed_glow')
  const k=part('key','body',[0,C,38])
  k(0,C-3,43,6,6,8,'seed_root')
  k(0,C-5,48,10,10,4,'seed_tooth')
  for(const s of [-1,1])k(s*9.5,C-7,48.75,11,14,4,'seed_key')
  const z=part('bezel','body',[0,C,-32])
  for(const i of eight)dial(z,i*45,26.5,-37.5+(i&1),i&1?22:24,7,11,'seed_bezel')
  const c=part('collar','bezel',[0,C,-38])
  for(const i of eight)dial(c,i*45,21.5,-42+(i&1),i&1?17:19,4,8,'seed_collar')
  for(const i of eight){
   const a=i*45,odd=i&1,o=odd?1.5:0,r=33-o
   const p=part('petal_'+i,'body',[r*sin(a*PI/180),C+r*cos(a*PI/180),1])
   dial(p,a,33.5-o,-3,odd?23:28,6,11,odd?'seed_strap':'seed_band')
   dial(p,a,28.5-o,odd?-16.5:-17.5,odd?15:21,6,odd?24:26,odd?'seed_strap':'seed_plate',18)
   if(!odd)dial(p,a,31.5,-18.5,13,2,18,'seed_panel',18)
  }
  const g=part('ring','body',[0,C,7])
  for(const i of twelve)dial(g,i*30+15,41,7+(i&1),22,4,7,'seed_ring')
  for(const i of twelve){
   const a=i*30,long=i%3===0,t=part('gear_'+i,'ring',[43*sin(a*PI/180),C+43*cos(a*PI/180),6])
   dial(t,a,45,7,18,5,12,'seed_root')
   dial(t,a,48.5,5,13,6,14,'seed_tooth')
   if(long){
    dial(t,a,52.5,5,8,6,11,'seed_tip')
    t(48.5*sin(a*PI/180),C+48.5*cos(a*PI/180)-4,-3,8,8,3,'seed_gem',[0,0,a+45])
    dial(t,a,56,5,5,4,6,'seed_point')
   }else{
    dial(t,a,52,5,8,5,11,'seed_tip')
    dial(t,a,48.5,-3,5,9,3,'seed_bar')
   }
  }
 },
 follow:[],
 pose:q=>clips[q.action]?.(q,q.t,q.u)
}
