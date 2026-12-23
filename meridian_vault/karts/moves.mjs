// The shared moves of the vault racers. Everything is mechanical: springs, steering, gates and a booster.
// A racer tunes them with feel:{roll,pitch,dip,kick} and may replace a clip through its own moves.
// Rules: idle, walk and reverse never move the body. Wheels stay on the floor unless the racer is in the air.
import {TAU,clamp,smooth,hump,hold,sides,recoil,drop,bounce,shudder} from '../kit.mjs'
import {side} from './bodywork.mjs'
const {sin,cos,PI,max,min,abs,atan2,asin}=Math

// Degrees per second for the part that turns while the engine runs. Loops close on whole turns.
export const revs={idle:180,walk:360,reverse:-180,start:1080,boost:1080,nitro:1440,ramp:720,bump:180,slip:540,spin:540,
 launch:720,respawn:180,item:360,show_off:900,finish:540,hit:180}
export const feel={roll:3,pitch:2,dip:.6,kick:1.6}
// Death of a car: how far the chassis drops to reach the floor and the pitch and roll toward the lost wheel.
export const wreck={sag:2,slump:[2.5,4]}

// A shove: full after the attack, then a slow release.
export const shove=(u,at,attack,release)=>u<=at?0:u<at+attack?smooth((u-at)/attack):1-smooth((u-at-attack)/release)
// Springs ringing out between a and b.
export const ring=(u,a,b,cycles)=>u<=a||u>=b?0:sin(TAU*cycles*(u-a)/(b-a))*(1-(u-a)/(b-a))**2

// Turn the wheel about its own leaning column.
function column(q,tilt,deg,bone='helm'){
 const t=tilt*PI/180,a=deg*PI/180,c=cos(a),s=sin(a),C=cos(t),S=sin(t)
 // Rotation about the axis (0,S,C) split into the X, Y and Z turns a bone applies in that order.
 const m=(i,k)=>[[c,-s*C,s*S],[s*C,C*C*c+S*S,C*S*(1-c)],[-s*S,C*S*(1-c),S*S*c+C*C]][i][k]
 const deg3=v=>v*180/PI
 q.turn(bone,deg3(atan2(m(2,1),m(2,2))),-deg3(asin(-m(2,0))),deg3(atan2(m(1,0),m(0,0))))
}
// Positive input means rider-left. The front wheel and handlebar share the bike's fork.
export function steer(q,K,a){
 // A raked fork turns about its own leaning axis.
 if(K.bike){K.rake?column(q,90-K.rake,.72*a,'fork'):q.turn('fork',0,-.72*a);return}
 for(const s of sides)q.turn('hub_f'+side(s),0,-a)
 if(K.tilt===undefined)q.turn('helm',0,0,1.8*a)
 else column(q,K.tilt,1.8*a)
}
// The gates swing first, then the booster slides out on its rail.
export function gates(q,K,open){
 if(!K.gate)return
 const {axis,swing}=K.gate
 if(axis==='yaw')for(const s of sides)q.turn('gate_'+side(s),0,s*swing*open)
 else q.turn('gate',swing*open)
}
export function booster(q,K,out){q.move('booster',0,-.5*out,K.out*out)}
// Stage two of nitro: the canisters rise (cars) or slide out (bike), splay and open their fins.
export function tanks(q,K,rise,splay,fins){
 for(const s of sides){
  const n=side(s)
  q.move('tank_'+n,s*K.tank[0]*rise,K.tank[1]*rise,0)
  q.turn('tank_'+n,0,0,s*K.splay*splay)
  q.turn('fin_'+n,0,0,s*80*fins)
 }
}
// Springs: the body leans, squats and drops over wheels that stay where they are.
export function body(q,K,{pitch=0,roll=0,dip=0}){
 if(K.ride)return K.ride.body(q,K,{pitch,roll,dip})
 q.turn('body',K.feel.pitch*pitch,0,K.feel.roll*roll)
 q.move('body',0,-K.feel.dip*dip,0)
}
// Free of the ground, the wheels hang on their springs.
export function droop(q,K,a){
 if(K.ride)return K.ride.droop(q,K,a)
 for(const n of K.bike?['wheel_f','wheel_r']:['hub_fl','hub_fr','wheel_rl','wheel_rr','axles'])q.move(n,0,-a,0)
}
// A bike banks about its own long axis, also while it is yawed, and rolls onto the edge of its tread.
export function bank(q,K,deg){
 q.turn(K.lean??'heart',0,0,deg)
 if(K.tread)q.move(K.lean??'heart',0,K.tread*abs(sin(deg*PI/180)),0)
}
const shake=(u,cycles)=>sin(TAU*cycles*u)

export const moves={
 idle(){},walk(){},reverse(){},
 // On the grid: three throttle blips rock the body against the engine, the springs load, then a hard launch.
 start(q,u,K){
  let blip=0
  for(const at of [.05,.26,.47])blip=max(blip,shove(u,at,.035,.15))
  const load=hold(u,.68,.75,.79,.83),go=shove(u,.79,.05,.15)
  body(q,K,{pitch:.4*blip+.5*load+1.1*go,roll:.6*blip,dip:.5*blip+.9*load+1.1*go})
  q.move('heart',0,0,.6*load-K.feel.kick*1.3*go)
  steer(q,K,11*sin(TAU*2.5*u)*hold(u,.02,.1,.5,.64))
 },
 steer_left(q,u,K){lean(q,K,smooth(u/.8))},
 steer_right(q,u,K){lean(q,K,-smooth(u/.8))},
 // The rear swings out and the front counter-steers.
 drift_left(q,u,K){slide(q,u,K,1)},
 drift_right(q,u,K){slide(q,u,K,-1)},
 squat(q,u,K){const a=smooth(u/.8);body(q,K,{pitch:.9*a,dip:.6*a})},
 dive(q,u,K){const a=smooth(u/.8);body(q,K,{pitch:-1.1*a,dip:.5*a})},
 boost(q,u,K){
  const push=shove(u,.13,.06,.42),burn=hold(u,.14,.18,.7,.78)
  gates(q,K,hold(u,0,.08,.9,.99))
  booster(q,K,hold(u,.05,.19,.74,.88))
  body(q,K,{pitch:1.2*push,roll:.12*shake(u,14)*burn,dip:1.2*push})
  q.move('heart',0,0,-K.feel.kick*push)
 },
 // Stage one matches boost. Stage two raises the canisters, splays them, opens the fins and kicks again.
 nitro(q,u,K){
  const rise=hold(u,.12,.22,.74,.82),splay=hold(u,.2,.27,.68,.75),fins=hold(u,.25,.32,.64,.7)
  const push=max(shove(u,.08,.04,.2),1.3*shove(u,.3,.05,.45)),burn=hold(u,.1,.13,.64,.7)
  gates(q,K,hold(u,0,.05,.92,.99))
  booster(q,K,hold(u,.03,.115,.8,.91))
  tanks(q,K,rise,splay,fins)
  body(q,K,{pitch:1.1*push,roll:.14*shake(u,24)*burn,dip:1.2*push})
  q.move('heart',0,0,-K.feel.kick*1.1*push)
 },
 // A ramp jump: the springs load, the wheels hang in the air and all four take the landing.
 ramp(q,u,K){
  const load=hump(u,.02,.17),x=clamp((u-.14)/.48),air=sin(PI*x),land=shove(u,.62,.035,.17),again=hump(u,.84,.97)
  q.move('heart',0,10*air,0)
  q.turn('heart',4*air*cos(PI*x))
  droop(q,K,.9*hold(u,.15,.24,.56,.62))
  body(q,K,{pitch:-.5*land,dip:1.2*load+2*land+.5*again})
 },
 // Nose into a wall: the racer stops dead, is thrown back and rings on its springs.
 bump(q,u,K){
  const at=.1,stop=shove(u,at,.03,.3)
  q.move('heart',0,0,-1.4*hump(u,0,2*at)*(u<at)-1.4*(u>=at)*(1-smooth((u-at)/.06))+3.4*smooth((u-at)/.13)*(1-smooth((u-.5)/.42)))
  q.turn('heart',0,5*ring(u,at,.7,2))
  body(q,K,{pitch:-1.7*stop+1.2*ring(u,.22,.9,2.5),roll:.9*ring(u,at,.8,3),dip:.8*stop})
  steer(q,K,12*ring(u,at,.6,3))
 },
 // An oil slick: the tail swings twice and the steering catches it.
 slip(q,u,K){
  const decay=1-smooth(u),wave=sin(TAU*2*u)*decay
  q.turn('heart',0,24*wave)
  steer(q,K,-18*sin(TAU*2*u-.5)*decay)
  if(K.bike)bank(q,K,10*sin(TAU*2*u-.4)*decay)
  else body(q,K,{roll:-1.1*sin(TAU*2*u-.35)*decay})
 },
 // A banana: two flat turns that slow down, then the springs catch the stop.
 spin(q,u,K){
  const turn=whirl(u/.84)
  q.turn('heart',0,720*turn)
  const swing=hold(u,.02,.14,.55,.84)
  if(K.bike)bank(q,K,-9*swing)
  else body(q,K,{roll:-1.2*swing+.9*ring(u,.8,1,1.5),dip:.5*swing})
  steer(q,K,24*hold(u,.03,.14,.6,.84))
 },
 // Hit by an item: thrown up, one barrel roll, a hard landing and a small hop.
 launch(q,u,K){
  const air=sin(PI*clamp((u-.03)/.57)),hop=sin(PI*clamp((u-.64)/.16)),land=max(shove(u,.6,.03,.12),.6*shove(u,.8,.03,.14))
  // Roll about the middle of the body, not the floor line.
  const roll=360*smooth((u-.05)/.5),c=roll*PI/180,h=K.bike?8:6
  q.move('heart',h*sin(c),12*air+2.6*hop+h*(1-cos(c)),0)
  q.turn('heart',0,0,roll)
  droop(q,K,.9*max(hold(u,.05,.14,.54,.6),.5*hump(u,.64,.8)))
  body(q,K,{dip:2*land,pitch:.7*ring(u,.62,1,2)})
  steer(q,K,20*sin(TAU*1.5*u)*hold(u,.05,.15,.5,.6))
 },
 // Set down on the track from above. It sways on the way down, bounces once and settles.
 respawn(q,u,K){
  const fall=1-clamp(u/.36)**2,hop=sin(PI*clamp((u-.5)/.18)),land=max(shove(u,.36,.03,.13),.6*shove(u,.68,.03,.16))
  q.move('heart',0,16*fall+2*hop,0)
  q.turn('heart',3*sin(TAU*u*1.4)*fall,9*sin(TAU*u*1.4)*fall)
  droop(q,K,.9*max(1-smooth((u-.3)/.06),.5*hump(u,.5,.68)))
  body(q,K,{dip:2.1*land,pitch:.6*ring(u,.4,1,2)})
 },
 // The hatch snaps open, an orb rises clear of the bodywork and flies off ahead, then the hatch shuts.
 item(q,u,K){
  const open=hold(u,0,.11,.62,.8)+.09*hump(u,.09,.2),rise=smooth((u-.12)/.2),fly=smooth((u-.36)/.26),gone=u>.64&&u<.98
  q.turn('hatch',K.hatch*open)
  if(!gone){
   q.move('orb',0,K.orbRise*rise+3*fly,-16*fly)
   const k=(1+.7*rise)*(1-fly)
   q.size('orb',k,k,k)
  }else{const k=u<.92?0:smooth((u-.92)/.06);q.size('orb',k,k,k)}
  const kick=shove(u,.36,.05,.28)
  body(q,K,{pitch:.9*kick,dip:.5*hump(u,.04,.2)+.8*kick})
 },
 // In the pits: the springs lift one corner after another, then the racer hops twice.
 show_off(q,u,K){
  const round=hold(u,0,.1,.44,.56),a=TAU*4*u,hopA=sin(PI*clamp((u-.6)/.12)),hopB=sin(PI*clamp((u-.78)/.12))
  const press=hump(u,.52,.62)+hump(u,.7,.8)+hump(u,.89,.99)
  if(K.bike){
   bank(q,K,7*sin(TAU*2*u)*round)
   body(q,K,{dip:-.8*sin(a)*round+1.6*press})
  }else body(q,K,{pitch:1.2*cos(a)*round,roll:1.4*sin(a)*round,dip:1.6*press})
  q.move('heart',0,2.6*(hopA+hopB),0)
  droop(q,K,.7*(hopA+hopB))
  q.turn('hatch',.3*K.hatch*(hopA+hopB))
  steer(q,K,18*sin(TAU*2.5*u)*hold(u,0,.1,.86,.98))
 },
 // Across the line: three backfires from a half open booster, a braking slide and a stop.
 finish(q,u,K){
  let pop=0
  for(const at of [.14,.28,.42])pop=max(pop,shove(u,at,.02,.09))
  gates(q,K,hold(u,0,.06,.56,.66))
  booster(q,K,hold(u,.05,.13,.48,.58)*(.62-.22*pop))
  const brake=shove(u,.52,.1,.3),turn=hold(u,.46,.66,.76,.98)
  if(K.bike){q.turn('heart',0,16*turn);bank(q,K,-5*turn)}
  else q.turn('heart',0,20*turn)
  steer(q,K,20*turn)
  body(q,K,{pitch:.6*pop-1.3*brake+.7*ring(u,.72,1,1.5),roll:.9*turn,dip:.6*pop+.7*brake})
 },
 hit(q,u,K){
  const k=recoil(u)
  body(q,K,{pitch:1.5*k,roll:1.5*k,dip:.6*k})
  q.move('heart',0,.6*k,1.2*k)
  q.turn('heart',0,-6*k)
  steer(q,K,-12*k)
 }
}
// Share of the two turns done: fast after a short push, then slower and slower.
const speed=x=>smooth(x/.14)*(1-x)**1.15
const area=Array.from({length:101},(_,n)=>n).reduce((rows,n)=>(rows.push(n?rows[n-1]+speed((n-.5)/100):0),rows),[])
function whirl(x){
 const v=clamp(x)*100,n=min(99,Math.floor(v))
 return (area[n]+(area[n+1]-area[n])*(v-n))/area[100]
}
function lean(q,K,a){
 steer(q,K,22*a)
 if(K.bike)bank(q,K,-14*a)
 else body(q,K,{roll:a})
}
function slide(q,u,K,s){
 const a=smooth(u/.12)
 q.turn('heart',0,s*20*a+s*2*sin(TAU*3*u)*a)
 steer(q,K,s*34*a+s*2*sin(TAU*3*u-.6)*a)
 if(K.bike)bank(q,K,-s*18*a)
 else body(q,K,{roll:s*(1.15*a+.12*sin(TAU*3*u)*a),dip:.4*a})
}

// The engine part spins down and stops with the engine.
function windDown(p,K,u){
 for(const [name,{axis}] of Object.entries(K.spins)){const turn=[0,0,0];turn[axis]=180*(1-(1-min(1,u/.5))**2);p.turn(name,...turn)}
}
// Deaths use the shared poser (turn, move, land). Nothing is scaled and everything ends at rest on the floor.
export const deaths={
 car:[2.2,'The engine coughs twice and dies. The left front wheel pops off and falls flat, the springs give out and the chassis drops onto that corner with its hatch and gates hanging open.',
  (p,u,K)=>{
   const {x,r,w}=K.front,cough=max(shove(u,.02,.03,.11),shove(u,.18,.03,.11)),sag=drop((u-.36)/.12),F=K.feel
   // The body settles on the corner that lost its wheel. K.sag is the drop that brings the chassis to the floor.
   const thud=bounce(u,.5,.05)
   p.turn('body',F.pitch*1.1*cough-K.slump[0]*sag+1.2*thud,0,F.roll*1.2*cough*(u<.17?1:-1)-K.slump[1]*sag+1.5*thud)
   p.move('body',0,-F.dip*cough-K.sag*sag+.5*thud,0)
   gates(p,K,.8*max(shove(u,.02,.04,.13),shove(u,.18,.04,.14))+.55*smooth((u-.4)/.14))
   p.move('booster',0,-.2*cough,K.out*.45*cough)
   p.turn('hatch',K.hatch*(.55*smooth((u-.46)/.08)+.12*ring(u,.54,.8,2)))
   // The loose wheel hops out, tips with its rim up and rattles flat.
   const fly=clamp((u-.34)/.26),flat=smooth((u-.4)/.2),out=r+w/2+1.5
   const tip=90*flat-10*abs(sin(TAU*1.5*clamp((u-.6)/.22)))*(1-clamp((u-.6)/.22))
   const lean=tip*PI/180,low=r*cos(lean)+(w/2+.5)*sin(lean)
   p.move('hub_fl',out*smooth(fly),4*sin(PI*fly)*(fly<1)+low-r,-2*smooth(fly))
   p.turn('hub_fl',0,-30*smooth(fly),tip)
   // The other three wheels splay under the weight.
   const splay=smooth((u-.38)/.12)
   for(const n of ['hub_fr','wheel_rl','wheel_rr']){const s=n.endsWith('l')?1:-1;p.turn(n,0,0,-s*7*splay)}
   windDown(p,K,u)
   p.land()
  }],
 bike:[2.2,'The engine coughs twice and dies. The bike rocks, loses its balance, falls onto its side and slides to a stop.',
  (p,u,K)=>{
   const cough=max(shove(u,.02,.03,.11),shove(u,.17,.03,.11)),rock=ring(u,.14,.46,1.5),fall=drop((u-.38)/.2),knock=bounce(u,.62,.05)+.4*bounce(u,.72,.04)
   p.move('body',0,-K.feel.dip*cough,0)
   p.turn('body',K.feel.pitch*cough)
   p.turn('heart',0,6*smooth((u-.5)/.3),-9*rock-(K.fall??80)*fall+5*knock)
   p.turn('fork',0,24*smooth((u-.36)/.24))
   gates(p,K,.8*max(shove(u,.02,.04,.13),shove(u,.17,.04,.14)))
   p.move('booster',0,0,K.out*.45*cough)
   windDown(p,K,u)
   p.land()
  }]
}
