import {sides,clamp,smooth,hump,hold,drop,bounce} from '../kit.mjs'
import {side,effects,helm,axle} from './bodywork.mjs'
import {shove,steer,body,droop,ring as swing,gates as doors} from './moves.mjs'
const {sin,cos,PI,abs,min,max}=Math

// The orrery stands in a slot between the seat and the engine. All three parts turn about this axle.
const sun={y:16.2,z:6.2}
// Rates close on whole turns: idle and walk last two seconds, reverse four.
const rate=(idle,walk,fast)=>({idle,walk,reverse:-idle/2,start:fast,boost:fast,nitro:fast*1.25,ramp:walk,bump:idle,slip:walk,spin:walk,
 launch:walk,respawn:idle,item:walk,show_off:fast*.75,finish:walk,hit:idle})

const star=(...v)=>v.reduce((n,k)=>(n*31+k*7919+11)%104729,17)
const paints={
 // Night-blue enamel: it darkens toward the floor and carries scattered stars.
 night:['robe',({x,y,w,h,i,j,side,patch,ramps})=>{
  const c=ramps.robe,flat=side==='top'||side==='bottom'
  if(y===0)return c[x%5<2?5:4]
  if(i===0)return c[flat?4:1]
  if(!flat&&y===h-1)return c[0]
  const a=x>>2,b=y>>1,k=star(a,b,w,h)
  if(i>0&&j>0&&w>3&&k%2===0&&x%4===1+k%2&&y%2===(k>>3)%2)return k%4===1?ramps.jade[4]:ramps.ivory[5]
  return c[(flat?3:y<h/2?3:2)-(patch%5===0?1:0)]
 }],
 // The headlamp: a gold bezel around starlight.
 lamp:['gold',({x,y,w,h,i,j,side,ramps})=>{
  if(side!=='front')return undefined
  if(i===0&&j===0)return ramps.bronze[2]
  if(i===0||j===0)return ramps.gold[y===0||x===0?5:2]
  const d=abs(x-(w-1)/2)+abs(y-(h-1)/2)
  return d<1.5?ramps.star[5]:d<2.5?ramps.star[1]:ramps.jade[3]
 }],
 // The outer planet: a teal sea under a pale band.
 world:['teal',({x,y,h,side,ramps})=>side==='top'?ramps.teal[(x+y)%2?5:4]:y===h>>1?ramps.ivory[x%3?4:3]:ramps.teal[y?2:4]]
}
// Rim: a brass plate with a lit hub and an ivory planet that circles it.
function orbit(b,X,y,z,s,r){
 b('bronze',X,y,z,1,2*r-3,2*r-3)
 if(r>3)b('gold',X+s*.35,y,z,1,3,3)
 b('jade',X+s*.7,y,z,1,2,2)
 const o=r>3?1.7:1.5
 b('ivory',X+s*(r>3?.9:.5),y+o,z+o,1,1,1)
}
// The engine bay rests inside the engine block: a round-mouthed booster on the center line, a canister
// under each roof slot and the item orb below the hatch.
function bay(j,b){
 const z=10.9,y=8
 j('booster',0,y,z,'body')
 b('bronze',0,y,z-.6,4,4,3)
 // An open bell: a gold rim around a dark mouth with a lit core.
 for(const s of sides){
  b('gold',0,y+s*2,z+1.5,5,1,1)
  b('gold',s*2,y,z+1.5,1,3,1)
 }
 b('ink',0,y,z+1.1,3,3,1)
 b('jade',0,y,z+1.35,1,1,1)
 j('flame',0,y,z-1,'booster')
 b('star',0,y,z-.5,2,2,1)
 for(const s of sides){
  const n=side(s),x=s*2.5,Y=9.5,Z=11.3
  j('tank_'+n,x,Y,Z,'body')
  b('ivory',x,Y,Z-.5,2,2,2)
  b('gold',x,Y,Z+1,2,2,1)
  b('jade',x,Y,Z+1.3,1,1,1)
  j('fin_'+n,x+s*.9,Y+.9,Z,'tank_'+n)
  b('teal',x+s*1.2,Y,Z-.5,1,2,3)
  j('jet_'+n,x,Y,Z-1,'tank_'+n)
  b('jade',x,Y,Z,1,1,2)
 }
 j('orb',0,9,11.2,'body')
 b('star',0,9,11.2,2,2,2)
}
// Light runs outward through the orrery: the sun flares first, then the inner planet, then the outer one.
function flare(q,u,at,amp=1){
 const wave=d=>amp*shove(u,at+d,.04,.16)
 const a=wave(0),b=wave(.045),c=wave(.09)
 q.size('sun',1+.1*a,1+.1*a,1+.25*a)
 q.size('inner',1+.2*b,1+.2*b,1+.2*b)
 q.size('outer',1+.2*c,1+.2*c,1+.2*c)
}

export default {
 id:'orrery_racer',version:[1,1,0],
 story:'An open-wheel vault racer with a starlight headlamp in its nose. Behind the seat the engine turns a brass orrery: a sun, an inner planet on an arm and an outer planet that rides the great ring. Its booster hides inside the engine until a boost slides it out.',
 view:{span:49,center:11.5,yaw:.9,pitch:.32},size:{width:1.4,height:1},egg:['#2b243b','#16c7aa'],seat:[0,7,1],
 spins:{ring:{axis:2,rate:rate(180,360,900)},arm:{axis:2,rate:rate(-360,-720,-1440)},sun:{axis:2,rate:rate(-180,-180,-540)}},
 spec:{out:4.4,tank:[0,4],splay:22,hatch:96,orbRise:17,spinner:'ring',spin:'roll',spinSign:1,sag:.3,slump:[3,4.5]},paints,
 build({j,b,K}){
  j('body',0,5,0,'heart')
  // Floor pan and the tapered nose around the headlamp.
  b('ink',0,4,-5,6,1,14)
  b('ink',0,4.3,7,8,1,12)
  b('lamp',0,6.3,-18.6,7,5,2)
  b('bronze',0,6.2,-16.9,5,4,2)
  b('ink',0,6.1,-12,4,3,9)
  for(const s of sides)b('night',s*3.1,6,-11.3,1,4,11,0,0,-s*5)
  b('night',0,8.5,-11.3,6,1,11,0,-9)
  b('gold',0,9.1,-11.4,2,1,10,0,-9)
  b('ivory',0,9.5,-14,1,1,2,0,-9)
  // Front wing: a banded blade, end plates and an upper flap on each side of the nose.
  b('blade',0,3,-19.6,18,1,3)
  for(const s of sides){
   b('night',s*9.4,4.2,-19.3,1,4,5)
   b('gold',s*9.1,6.4,-19.3,1,1,4)
   b('gold',s*6,4.8,-17.9,6,1,2,0,-18)
   b('bronze',s*1.6,3.6,-18.2,1,1,2)
  }
  // Dash and wind deflector.
  b('ink',0,8,-5.8,8,4,2)
  b('bronze',0,10.2,-6.2,7,1,2)
  b('teal',0,11.2,-6.8,6,2,1,0,-35)
  b('jade',-2.4,9.2,-5,1,1,1)
  b('jade',2.4,9.2,-5,1,1,1)
  // Side pods: a dark intake, enamel flank, pale deck and a brass rail that runs to the engine.
  for(const s of sides){
   b('night',s*6,6.3,-.4,4,4,9)
   b('bronze',s*6,6.5,-4.8,5,5,1)
   b('ink',s*6,6.5,-5.2,3,3,1)
   b('jade',s*6,6.5,-5.5,1,2,1)
   b('ivory',s*6,8.6,-.2,3,1,8)
   b('gold',s*8.1,6.2,-.2,1,1,8)
   b('ink',s*6.25,3.9,.1,4,1,9)
   // A solid fairing climbs from the deck toward the engine.
   b('night',s*5.9,9.7,2,2,1,5,0,-24)
   b('night',s*5.9,9.5,3.1,2,1,2)
  }
  // Bucket seat with a rolled edge and side bolsters.
  b('robe',0,5.5,.6,6,1,6)
  b('ivory',0,8.5,4.3,6,6,1)
  b('robe',0,8.5,3.9,4,4,1)
  b('gold',0,11.7,4.6,4,1,1)
  for(const s of sides)b('ivory',s*3.2,6.3,.8,1,2,5)
  // Engine block with fins, exhaust pipes and the orrery cradle in front of it.
  b('ink',0,8,10.9,10,6,5)
  b('ink',0,6.4,6.7,7,3,3)
  for(const s of sides){
   for(const z of [11,12.6])b('bronze',s*5.1,7.6,z,1,4,1)
   b('copper',s*6,9.6,11.6,1,1,5)
   b('ink',s*6,9.6,14.4,2,2,1)
   b('gold',s*6,9.6,9.25,2,2,1)
   b('bronze',s*1.55,14,9.3,1,5,1,s*20)
  }
  b('gold',0,sun.y,9,2,2,1)
  b('bronze',0,sun.y,7.9,1,1,2)
  // Roof: a front beam, two rails, open slots for the canisters and the hatch between them.
  b('bronze',0,11.6,8.85,9,1,1)
  for(const s of sides)b('bronze',s*5.1,11.7,10.9,1,1,5)
  j('hatch',0,11.6,13.3,'body')
  b('gold',0,11.7,11.4,3,1,4)
  b('ivory',0,12.4,12,1,1,1)
  // Rear wing on raked struts above the gates.
  j('wing',0,11,13,'body')
  for(const s of sides){
   b('ink',s*4.2,14,14,1,7,1,0,20)
   b('night',s*8.4,16.6,15.6,1,4,5)
   b('gold',s*8.1,18.8,15.6,1,1,4)
  }
  b('blade',0,17,15.4,16,1,3)
  b('gold',0,17.9,16.8,16,1,1)
  b('bronze',0,3.5,13.9,11,1,2)
  for(const s of sides)b('jade',s*4.7,4.3,14.7,1,1,1)
  helm(j,b,K,{y:11,z:-2.5})
  // The great ring carries the outer planet and a small moon as its counterweight.
  j('ring',0,sun.y,sun.z,'body')
  for(let i=0;i<12;i++){
   const a=i*PI/6,odd=i%2
   b(odd?'bronze':'gold',6.2*sin(a),sun.y+6.2*cos(a),sun.z+(odd?.25:-.2),odd?4:3,odd?1:2,1,-i*30)
  }
  const at=(r,deg)=>[r*sin(deg*PI/180),sun.y+r*cos(deg*PI/180)]
  const [ox,oy]=at(6.2,45),[mx,my]=at(6.2,225)
  b('bronze',0,sun.y,sun.z+1.75,1,10,1,-45)
  j('outer',ox,oy,sun.z,'ring')
  b('world',ox,oy,sun.z+.5,3,3,3,-45)
  j('moon',mx,my,sun.z,'ring')
  b('ivory',mx,my,sun.z+.5,2,2,3,-45)
  j('arm',0,sun.y,sun.z,'body')
  const [ix,iy]=at(3.5,-60),[cx,cy]=at(2,-60)
  b('gold',cx,cy,sun.z,1,2,1,60)
  j('inner',ix,iy,sun.z,'arm')
  b('copper',ix,iy,sun.z,2,2,2,60)
  j('sun',0,sun.y,sun.z,'body')
  b('star',0,sun.y,sun.z,3,3,2)
  b('gold',0,sun.y,sun.z,3,3,1,45)
  // The rear gates: a brass frame and two doors that swing out before the booster slides through.
  K.gate={axis:'yaw',swing:112}
  j('stern',0,7.6,13.4,'body')
  b('bronze',0,10.9,13.7,8,1,1)
  b('bronze',0,4.4,13.7,8,1,1)
  for(const s of sides)b('gold',s*3.75,7.6,13.2,1,6,1)
  for(const s of sides){
   j('gate_'+(s>0?'l':'r'),s*3.1,7.6,13.8,'body')
   b('night',s*1.55,7.6,14.1,3,6,1)
   b('gold',s*.9,7.6,14.5,1,2,1)
   for(const y of [5.8,9.4])b('bronze',s*1.7,y,14.4,2,1,1)
  }
  bay(j,b)
  axle(j,b,K,{front:true,x:8.5,z:-10,r:3,w:3,rim:orbit})
  axle(j,b,K,{x:9,z:9,r:4,w:4,rim:orbit})
  // Wishbones reach from the hubs into the nose and the engine. They stay with the wheels.
  j('axles',0,3,0,'heart')
  for(const s of sides){
   for(const f of sides)b(f>0?'bronze':'gold',s*4.7,4.3+f*.15,-10+f*.6,4,1,1,-s*20,0,s*f*12)
   b('bronze',s*4.65,6.1,-10,1,4,1,s*48)
   b('bronze',s*5.8,4.8,9.5,3,1,1,-s*30)
  }
  effects(j,b,9,4,9)
 },
 death:[2.2,'The engine coughs twice and seizes. The left front wheel pops off and falls flat, the chassis drops onto that corner, and the great ring swings to and fro until its planet hangs at the bottom.',(p,u,K)=>{
  const {r,w}=K.front,F=K.feel,cough=max(shove(u,.03,.03,.11),shove(u,.19,.03,.11)),sag=drop((u-.36)/.12),thud=bounce(u,.5,.05)
  p.turn('body',F.pitch*1.1*cough-K.slump[0]*sag+1.2*thud,0,F.roll*1.2*cough*(u<.18?1:-1)-K.slump[1]*sag+1.5*thud)
  p.move('body',0,-F.dip*cough-K.sag*sag+.5*thud,0)
  p.turn('axles',-.6*K.slump[0]*sag,0,-.6*K.slump[1]*sag)
  // The gates swing first. The booster only peeks out while they are open.
  doors(p,K,.85*max(shove(u,0,.05,.17),shove(u,.16,.05,.17))+.55*smooth((u-.42)/.14))
  p.move('booster',0,-.15*cough,1.7*cough)
  p.turn('hatch',K.hatch*(.6*smooth((u-.46)/.08)+.12*swing(u,.54,.8,2)))
  // The loose wheel hops out, tips with its rim up and rattles flat.
  const fly=clamp((u-.34)/.26),flat=smooth((u-.4)/.2),out=r+w/2+2.5
  const tip=90*flat-10*abs(sin(2*PI*1.5*clamp((u-.6)/.22)))*(1-clamp((u-.6)/.22)),lean=tip*PI/180
  p.move('hub_fl',out*smooth(fly),4*sin(PI*fly)*(fly<1)+r*cos(lean)+(w/2+.5)*sin(lean)-r,-2*smooth(fly))
  p.turn('hub_fl',0,-30*smooth(fly)*(1-flat),tip)
  // The other three wheels splay under the weight.
  for(const n of ['hub_fr','wheel_rl','wheel_rr'])p.turn(n,0,0,(n.endsWith('l')?-7:7)*smooth((u-.38)/.12))
  // Without drive the planets are pendulums: the ring runs down and swings, the short arm swings faster.
  const hang=(end,at,width,beat)=>{
   const x=clamp(u/at),v=u-at
   return u<at?end*(.6*x+.4*x*x):end+width*Math.exp(-5*v)*sin(beat*v)*(1-smooth((u-.62)/.22))
  }
  p.turn('ring',0,0,hang(225+K.slump[1],.34,48,19.3))
  p.turn('arm',0,0,-hang(240-K.slump[1],.26,46,28))
  p.turn('sun',0,0,-180*(1-(1-min(1,u/.5))**2))
  p.land()
 }],
 moves:{
  idle(q,u){const k=1+.1*sin(PI*u)**2;q.size('sun',k,k,k)},
  boost(q,u,K,base){base.boost(q,u,K);flare(q,u,.13)},
  // The canisters rise through the roof, then slide out onto its rails, clear of the wing struts.
  nitro(q,u,K,base){
   base.nitro(q,u,K)
   const out=hold(u,.19,.27,.68,.76)
   for(const s of sides)q.move('tank_'+side(s),s*3.5*out,0,-.3*out)
   if(u<.29)flare(q,u,.08);else flare(q,u,.3)
  },
  start(q,u,K,base){base.start(q,u,K);flare(q,u,u<.25?.05:u<.46?.26:u<.75?.47:.75)},
  // An oil slick: the tail swings twice and the steering answers a moment later.
  slip(q,u,K){
   const fade=1-smooth(u),lag=a=>sin(4*PI*u-a)*fade*smooth(u/.08)
   q.turn('heart',0,24*sin(4*PI*u)*fade)
   steer(q,K,-18*lag(.5))
   body(q,K,{roll:-1.1*lag(.35)})
  },
  // Set down from above: it sways on the way, lands on all four, hops once and settles.
  respawn(q,u,K){
   const fall=1-clamp(u/.34)**2,hop=sin(PI*clamp((u-.48)/.18)),land=max(shove(u,.34,.03,.13),.6*shove(u,.66,.03,.16))
   q.move('heart',0,9*fall+1.6*hop,0)
   q.turn('heart',2.5*sin(9*u)*fall,8*sin(9*u)*fall)
   droop(q,K,.9*max(1-smooth((u-.28)/.06),.5*hump(u,.48,.66)))
   body(q,K,{dip:2*land,pitch:.6*swing(u,.38,1,2)})
   flare(q,u,.36,.9)
  },
  // The orb leaves with a flare. The shared clip parks it out ahead on its last frame, so hold the frame before.
  item(q,u,K,base){base.item(q,min(u,.979),K);flare(q,u,.36)},
  finish(q,u,K,base){base.finish(q,u,K);flare(q,u,u<.27?.14:u<.41?.28:.42)},
  show_off(q,u,K,base){
   base.show_off(q,u,K)
   const round=hold(u,0,.1,.44,.56),a=8*PI*u
   body(q,K,{pitch:.6*cos(a)*round,roll:.6*sin(a)*round,dip:-.8*round})
   flare(q,u,u<.59?.3:u<.76?.6:.78,1.2)
  }
 }
}
