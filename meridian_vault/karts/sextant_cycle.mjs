import {TAU,clamp,smooth,hump,hold,sides,recoil,drop,bounce} from '../kit.mjs'
import {side,effects,bay} from './bodywork.mjs'
import {revs,shove,ring,gates,booster,body,droop,steer,bank} from './moves.mjs'
const {sin,cos,tan,PI,atan2,floor,max,abs}=Math
const rad=v=>v*PI/180

// Wheels of radius six, a fork raked by 22 degrees and a swingarm that pivots behind the engine.
const R=6,front=-14.5,rear=12,rake=22,mid=[7,0],arm=[7,4]
// The apex of the sextant frame. The index arm rests at the forward end of the arc.
const apex=[12.6,-1],limb=9.5,zero=22
// A point on the fork at a distance from the front axle.
const leg=d=>[R+d*cos(rad(rake)),front+d*sin(rad(rake))]
// A point on the sextant at a radius and an angle from straight down. Positive angles lie toward the rear.
const ray=(r,deg)=>[apex[0]-r*cos(rad(deg)),apex[1]+r*sin(rad(deg))]

// An open wheel: twelve tread blocks of alternating width, a brass rim and laced spokes that run through the hub.
function spoked(j,b,K,name,z,parent){
 j(name,0,R,z,parent)
 for(let i=0;i<12;i++){const a=rad(i*30);b('ink',0,R+5*cos(a),z+5*sin(a),i%2?3:4,2,3,0,i*30)}
 for(let i=0;i<8;i++){const a=rad(i*45+22.5);b(i?'gold':'jade',0,R+3.3*cos(a),z+3.3*sin(a),3,1,2,0,i*45+22.5)}
 for(let i=0;i<3;i++)b('ivory',(i-1)*.4,R,z,1,7,1,0,i*60)
 b('bronze',0,R,z,4,2,2)
 K.wheels.push({bone:name,r:R})
}

// The springs of the bike. The body moves, the fork slides on its legs and the swingarm turns about its pivot,
// so both tires keep their place on the road.
const ride={
 body(q,K,{pitch=0,roll=0,dip=0}){
  const f=rad(K.feel.pitch*pitch),d=K.feel.dip*dip,C=cos(f),S=sin(f)
  q.turn('body',K.feel.pitch*pitch)
  q.move('body',0,-d,0)
  if(roll)bank(q,K,K.feel.roll*roll)
  const y=mid[0]+(R-mid[0])*C-(front-mid[1])*S-d
  slide(q,(R-y)/cos(rad(rake)+f))
  // The rear axle seen from the moving body.
  const Y=R+d-mid[0],Z=rear-mid[1]
  aim(q,mid[0]+Y*C+Z*S,mid[1]-Y*S+Z*C)
 },
 droop(q,K,a){
  slide(q,-a)
  q.move('wheel_r',0,-a,0)
  aim(q,R-a,rear)
 }
}
const slide=(q,c)=>{for(const n of ['slider','wheel_f'])q.move(n,0,c*cos(rad(rake)),c*sin(rad(rake)))}
const aim=(q,y,z)=>q.turn('swing',(atan2(R-arm[0],rear-arm[1])-atan2(y-arm[0],z-arm[1]))*180/PI)
// The index arm in degrees along the arc, from its rest at the front toward the rear.
const index=(q,deg)=>q.turn('index',-deg)
// A ratchet: whole steps with a quick move between them.
const click=(x,quick=.45)=>floor(x)+smooth((x-floor(x))/quick)
const flaps=(q,open)=>{for(const s of sides)q.turn('flap_'+side(s),0,0,s*98*open)}

export default {
 id:'sextant_cycle',version:[1,1,0],
 story:'A vault motorbike built around a navigator\'s sextant. The graduated arc cradles the engine, the index arm reads the speed and a brass telescope rides beside the tank. Its booster slides out of the tail cowl.',
 view:{span:49,center:10,yaw:1.05,pitch:.3},size:{width:.8,height:1.2},egg:['#1e192e','#e2a95a'],seat:[0,12,4.5],
 spins:{gyro:{axis:0,rate:revs}},
 spec:{bike:true,out:3.4,tank:[4,.5],splay:-12,hatch:105,orbRise:9,spinner:'gyro',spin:'pitch',spinSign:1,
  rake,ride,lean:'lean',tread:2,gate:{axis:'pitch',swing:-112},feel:{dip:.36,roll:1.6,pitch:1.6}},
 build({j,b,K}){
  j('lean',0,0,0,'heart')
  j('body',0,mid[0],mid[1],'lean')
  // Engine: crankcase, two finned cylinders in a V and the frame backbone.
  b('ink',0,6.4,-.8,4,4,8)
  b('bronze',0,4.1,-.8,3,1,6)
  for(const a of [-24,24]){
   const at=d=>[0,7.6+d*cos(rad(a)),-.8+Math.sign(a)+d*sin(rad(a))]
   b('bronze',...at(1.4),3,4,2,0,a)
   b('ink',...at(1.1),5,1,3,0,a)
   b('ink',...at(2.5),5,1,3,0,a)
   b('enamel',...at(3.6),4,1,3,0,a)
  }
  b('ink',0,12.8,-5,3,1,8)
  b('bronze',0,14.7,-10,3,3,2)
  b('ink',0,8.8,-6.3,2,9,1,0,-15)
  // The sextant frame: two legs and a graduated limb with a brass rim on each side, below one apex.
  // It is the only bright metal between the wheels. The tubes and the engine behind it stay dark.
  for(const s of sides){
   for(const a of [-36,36]){const [y,z]=ray(4.4,a);b('brass',s*3.45,y,z,1,9,1,0,-a)}
   for(let i=-3;i<=3;i++){const [y,z]=ray(limb,i*11.5);b(i%2?'scale':'scale@long',s*(i%2?3.75:4.1),y,z,1,3,2,0,-i*11.5)}
   b('brass',s*3.3,...apex,2,2,3)
  }
  // Tank with a filler neck, knee panels and a tapered tail.
  b('enamel',0,15,-3.8,6,4,7)
  b('enamel',0,14.4,-7.7,4,2,2)
  b('gold',0,17,-4.3,3,1,7)
  b('ink',0,17.4,-3,2,1,2)
  b('enamel',0,14.7,.9,4,3,2)
  for(const s of sides)b('bronze',s*2.9,14.4,-3.2,1,2,5)
  // Saddle and tail cowl. The dark core holds the booster and the canisters.
  b('ink',0,12.5,4.2,4,1,8)
  b('copper',0,13.7,5,5,2,7)
  b('ink',0,15.4,13.05,6,5,9)
  b('enamel',0,18,13.2,4,1,7)
  b('gold',0,18.35,13.2,1,1,6)
  b('enamel',0,17,8.9,5,1,4,0,-40)
  b('copper',0,15.6,8.2,3,2,1)
  for(const s of sides){
   // Rear subframe, upper shock and foot peg.
   b('ink',s*3.3,9.6,6.6,1,8,1,0,42)
   b('ivory',s*3.5,11.4,12,2,3,2)
   b('ink',s*4.8,6.9,5,3,1,1)
  }
  // Exhaust along the right side.
  b('copper',-5.2,7.2,-5.4,1,5,1,0,20)
  b('copper',-5.2,4.7,0,1,1,11)
  b('bronze',-5.5,5,10,2,2,9)
  b('gold',-5.5,5,14.8,1,1,1)
  j('hatch',0,17.9,-1.4,'body')
  b('ivory',0,18.1,-3,3,1,3)
  b('gold',0,18.5,-3.4,1,1,1)
  j('gate',0,17.6,17.8,'body')
  b('bronze',0,15.5,18.1,5,4,1)
  b('copper',0,15.5,18.5,3,2,1)
  for(const s of sides){
   j('flap_'+side(s),s*3.2,17.4,13,'body')
   b('enamel',s*3.4,15.4,13.2,1,4,7)
   b('gold',s*3.8,14.4,13.2,1,1,4)
  }
  bay(j,b,K,{y:15.4,back:17.5,center:-4,bell:3,tankX:1.3,tankY:15.4,orbY:15})
  j('gyro',0,7.5,-1,'body')
  for(const s of sides){
   b('ink',s*2.8,7.5,-1,1,4,4,0,45)
   b('bronze',s*3.2,7.5,-1,1,4,4)
   b('ink',s*3.55,7.5,-1,1,2,2)
   b('gold',s*3.55,9.25,-1,1,1,1)
  }
  j('index',0,...apex,'body')
  {const [y,z]=ray(4.2,-zero);b('arm',5.35,y,z,1,8,1,0,zero)}
  {const [y,z]=ray(limb-.4,-zero);b('jade',5.65,y,z,1,3,2,0,zero)}
  b('gold',5.35,...apex,2,2,2)
  j('scope',4.8,15.2,0,'body')
  b('gold',4.8,15.2,-1.1,2,2,6)
  b('bronze',4.8,15.2,-.3,3,3,1)
  b('ink',4.8,15.2,-4.2,3,3,1)
  b('ink',4.8,15.2,2.7,1,1,2)
  j('lens',4.8,15.2,-4.5,'scope')
  b('jade',4.8,15.2,-4.5,2,2,1)
  // Swingarm with the lower shocks and a hugger behind the tire.
  j('swing',0,...arm,'body')
  for(const s of sides){
   b('bronze',s*2.9,6.5,8.4,1,2,10)
   b('gold',s*3.8,6,rear,1,2,2)
   b('gold',s*3.5,8.8,12,1,4,1)
  }
  b('ink',0,7,4.4,4,2,2)
  for(const a of [62,92]){const t=rad(a);b('enamel',0,R+7*cos(t),rear+7*sin(t),5,1,3,0,a)}
  for(const s of sides)b('bronze',s*2.6,7.9,15.6,1,1,7,0,-32)
  spoked(j,b,K,'wheel_r',rear,'lean')
  b('gold',1.76,R,rear,1,4,4)
  // The fork carries the lamp, the bars and the front wheel. Its lower legs slide with the wheel.
  j('fork',0,...leg(9.7),'body')
  for(const s of sides)b('gold',s*3.3,...leg(8),1,9,1,0,rake)
  for(const d of [8.6,11.4])b('bronze',0,...leg(d),9,1,2,0,rake)
  b('ink',0,15.6,-12.6,3,3,3)
  b('gold',0,15.6,-14,5,4,2)
  b('gold',0,15.6,-13.7,4,5,2)
  b('jade',0,15.6,-14.8,3,3,1)
  b('gold',0,...leg(13),9,1,1)
  for(const s of sides){
   b('ink',s*5.9,18.1,-9.1,4,2,2,0,0,s*-14)
   b('ivory',s*7.9,18.1,-8.6,1,1,1,0,0,s*-14)
  }
  j('slider',0,...leg(0),'fork')
  for(const s of sides){
   b('bronze',s*3.5,...leg(2.2),2,6,2,0,rake)
   b('gold',s*4.3,...leg(0),1,3,3,0,rake)
  }
  {const t=rad(45);b('enamel',0,R+7*cos(t),front+7*sin(t),5,1,3,0,45)}
  spoked(j,b,K,'wheel_f',front,'fork')
  effects(j,b,.5,15.4,rear,2)
 },
 paints:{
  // Polished brass keeps its light on narrow bars. Only the ends are dark.
  brass:['gold',({x,y,w,h,side,patch,ramps})=>ramps.gold[side==='bottom'?1:side==='top'?5:h>2&&y===h-1?1:(x+y*3+patch)%5<2?3:4]],
  // A pale limb with a brass rim. Long and short graduations take turns.
  scale:['ivory',({x,y,side,mark,ramps})=>side!=='left'&&side!=='right'?undefined:y===2?ramps.gold[x?4:3]:!x&&(y||mark)?ramps.ink[1]:ramps.ivory[y?4:5]],
  // The index arm.
  arm:['jade',({x,y,w,h,side,ramps})=>ramps.jade[y===0||y===h-1?1:x?3:4]]
 },
 moves:{
  // The index arm ticks three marks along the arc and glides home.
  idle(q,u){index(q,4*(u<.62?click(clamp(u/.6)*3,.3):3*(1-smooth((u-.62)/.34))))},
  // The arm reads the speed.
  walk(q,u){index(q,22+3*sin(TAU*u))},
  reverse(q,u){index(q,-6+2*sin(TAU*u))},
  start(q,u,K,kit){
   kit.start(q,u,K)
   let blip=0
   for(const at of [.05,.26,.47])blip=max(blip,shove(u,at,.04,.17))
   index(q,16*blip+34*hold(u,.79,.86,.9,1))
  },
  steer_left(q,u,K,kit){kit.steer_left(q,u,K);index(q,8*smooth(u/.8))},
  steer_right(q,u,K,kit){kit.steer_right(q,u,K);index(q,-8*smooth(u/.8))},
  boost(q,u,K,kit){kit.boost(q,u,K);index(q,40*hold(u,.12,.24,.74,.96)+2*ring(u,.24,.6,3))},
  // Two side flaps lift first, then the canisters slide out below them.
  nitro(q,u,K,kit){
   kit.nitro(q,u,K)
   flaps(q,hold(u,.05,.12,.83,.92))
   index(q,30*hold(u,.08,.15,.8,.96)+14*hold(u,.3,.36,.66,.74)+2*ring(u,.36,.62,3))
  },
  ramp(q,u,K,kit){kit.ramp(q,u,K);index(q,16*hump(u,.05,.62)+8*ring(u,.62,.98,2))},
  bump(q,u,K,kit){kit.bump(q,u,K);index(q,-8*shove(u,.1,.03,.2)+12*ring(u,.2,.9,2.5))},
  // The tail swings twice. The lean and the steering follow a little later and catch it.
  slip(q,u,K){
   const late=(1-smooth(u))*smooth(u/.1),wave=lag=>sin(TAU*2*u-lag)
   q.turn('heart',0,24*wave(0)*(1-smooth(u)))
   bank(q,K,11*wave(.4)*late)
   steer(q,K,-18*wave(.5)*late)
   index(q,14*wave(.9)*late)
  },
  spin(q,u,K,kit){kit.spin(q,u,K);index(q,34*hold(u,.03,.2,.5,.9)+4*ring(u,.8,1,1.5))},
  launch(q,u,K,kit){kit.launch(q,u,K);index(q,24*hold(u,.04,.18,.4,.6)+10*ring(u,.62,.98,2))},
  respawn(q,u,K,kit){kit.respawn(q,u,K);index(q,12*(1-smooth(u/.3))*smooth(u/.08)+10*ring(u,.36,.95,2.5))},
  item(q,u,K,kit){kit.item(q,u,K);index(q,8*hump(u,.3,.75))},
  // A sighting: the telescope swings up to a star, the index arm steps along the arc until the star sits on the
  // horizon, then the lens flares, the clamp snaps and the bike answers with a dip on its springs.
  show_off(q,u,K){
   const look=hold(u,.02,.15,.74,.88),seek=click(clamp((u-.16)/.4)*7,.5)/7,home=1-smooth((u-.74)/.14)
   const lock=shove(u,.56,.03,.16),nod=max(.8*lock,shove(u,.87,.03,.12))
   q.turn('scope',42*look+3*ring(u,.15,.34,1.5)-4*ring(u,.87,.99,1))
   index(q,(42*seek-3*ring(u,.55,.68,1))*home)
   const flare=1+.7*lock
   q.size('lens',flare,flare,1)
   body(q,K,{dip:1.7*nod,pitch:-.5*nod})
   bank(q,K,-6*hold(u,.04,.18,.72,.88))
   steer(q,K,-16*hold(u,.04,.2,.7,.84))
  },
  finish(q,u,K,kit){kit.finish(q,u,K);index(q,24*(1-smooth((u-.44)/.4))*smooth(u/.08)+3*ring(u,.8,1,1.5))},
  hit(q,u,K,kit){kit.hit(q,u,K);index(q,12*recoil(u))}
 },
 death:[2.2,'The engine coughs twice and dies. The index arm drops, the bike rocks, loses its balance, falls onto its left side, slides forward and comes to rest.',
  (p,u,K)=>{
   const cough=max(shove(u,.02,.03,.11),shove(u,.17,.03,.11)),rock=ring(u,.14,.44,1.5),fall=drop((u-.36)/.22),knock=bounce(u,.65,.06)+.35*bounce(u,.76,.04)
   ride.body(p,K,{pitch:cough,dip:.8*cough})
   bank(p,K,-7*rock-86*fall+6*knock)
   p.turn('heart',0,-8*smooth((u-.5)/.32))
   p.move('heart',smooth((u-.54)/.28),0,-6*smooth((u-.4)/.42))
   // The bars flop to their lock, so the edge of the front tire comes to rest near the floor.
   steer(p,K,36*smooth((u-.38)/.24)-3*ring(u,.62,.84,1.5))
   gates(p,K,.8*max(shove(u,.02,.04,.13),shove(u,.17,.04,.14)))
   booster(p,K,.45*cough)
   index(p,14*cough+30*smooth((u-.4)/.2)+5*ring(u,.58,.84,2))
   p.turn('gyro',180*(1-(1-clamp(u/.5))**2))
   p.land()
  }]
}
