// The vault racers: three kart-racer cars and one motorbike in the brass and ink of the vault machines.
// They are machines, not creatures. Every move is mechanical: suspension, steering, wheels, a spinning
// part and a booster unit that hides inside the engine until a boost deploys it.
// Base drive clips run in one state machine. Steering, acceleration and braking are weighted layers,
// drift is its own layer controller and every one-shot action is an entity property set by an event.
import {TAU,clamp,smooth,hump,hold,sides,recoil,sample} from './kit.mjs'
import {side} from './karts/parts.mjs'
import {moves,feel,wreck,deaths as wrecks} from './karts/moves.mjs'
import orrery_racer from './karts/orrery_racer.mjs'
import ledger_roadster from './karts/ledger_roadster.mjs'
import chronograph_kart from './karts/chronograph_kart.mjs'
import sextant_cycle from './karts/sextant_cycle.mjs'
const {sin,cos,PI,max,min,abs}=Math

// Clip order is the playback order in the reel and the gallery.
// kind: base = drive state, act = one-shot action state, layer = weighted overlay, drift = drift layer state.
export const clips=[
 ['idle',2,'base'],['walk',2,'base'],['reverse',4,'base'],['start',2.4,'act'],
 ['steer_left',.5,'layer'],['steer_right',.5,'layer'],['drift_left',3,'drift'],['drift_right',3,'drift'],
 ['squat',.4,'layer'],['dive',.4,'layer'],
 ['boost',1.6,'act'],['nitro',2.8,'act'],['ramp',1.6,'act'],['bump',1.2,'act'],['slip',1.6,'act'],['spin',1.6,'act'],
 ['launch',2,'act'],['respawn',1.6,'act'],['item',1.2,'act'],['show_off',2.4,'act'],['finish',2.4,'act'],['hit',.4,'hit']
].map(([key,length,kind])=>({key,length,kind,loop:kind==='base'}))
export const actions=clips.filter(c=>c.kind==='act').map(c=>c.key)
export const overlays=clips.filter(c=>c.kind==='layer'||c.kind==='drift').map(c=>c.key)
// Nitro picks up where boost leaves off: the booster is already out after this many seconds.
export const nitroDeployed=.34
export const reference=3

// Wheel speed per clip in degrees per second for a wheel of the reference radius.
// Loops close on whole turns for every wheel size in use (radius 3 and 4).
const rates={
 idle:()=>0,walk:()=>720,reverse:()=>-360,start:()=>0,
 boost:u=>720+720*hold(u,.1,.25,.6,.9),nitro:u=>720+1080*hold(u,.1,.3,.7,.9),
 ramp:()=>720,bump:u=>u<.12?720:u<.3?-240:0,slip:u=>720*(1-.35*hump(u,0,1)),
 spin:u=>720*(1-smooth(u)),launch:u=>720*(1-smooth(u/.7)),respawn:()=>0,item:()=>720,
 show_off:()=>0,finish:u=>720*(1-smooth(u/.85)),hit:()=>0,death:u=>360*(1-smooth(u/.4))
}
const table={}
export function wheelTurn(key,t){
 const clip=clips.find(c=>c.key===key),length=clip?.length??2.2
 if(clip?.loop)return rates[key](0)*t
 const steps=Math.round(length*20),rows=table[key]??=(()=>{
  const out=[0]
  for(let n=1;n<=steps;n++)out.push(out[n-1]+(rates[key]((n-.5)/steps)??0)/20)
  return out
 })()
 const x=clamp(t/length)*steps,n=Math.floor(x)
 return n>=steps?rows[steps]:rows[n]+(rows[n+1]-rows[n])*(x-n)
}

export const karts={}
const roll=(q,K,A)=>{for(const w of K.wheels)q.turn(w.bone,-A*reference/w.r)}
// Positive input means rider-left. The front wheel and handlebar share the bike's fork.
function steer(q,K,a){
 if(K.bike){q.turn('fork',0,-.72*a);return}
 for(const s of sides)q.turn('hub_f'+side(s),0,-a)
 q.turn('helm',0,0,1.8*a)
}
const spinner=(q,K,deg)=>K.spin==='yaw'?q.turn(K.spinner,0,deg):q.turn(K.spinner,0,0,deg)
function booster(q,K,d){q.move('booster',0,-.5*d,K.out*d)}
// Stage two of nitro: the twin canisters rise (cars) or slide out (bike), splay and open their fins.
function tanks(q,K,e,g,h){
 for(const s of sides){
  const n=side(s)
  q.move('tank_'+n,s*K.tank[0]*e,K.tank[1]*e,0)
  q.turn('tank_'+n,0,0,s*K.splay*g)
  q.turn('fin_'+n,0,0,s*80*h)
 }
}
const vibe=(q,u,cycles,amp)=>{q.move('body',0,amp*sin(TAU*cycles*u),0);q.turn('body',0,0,amp*1.5*sin(TAU*cycles*u+1.1))}

export const motions={
 idle(q,u,K){
  spinner(q,K,180*u*K.spinSign)
 },
 walk(q,u,K){
  spinner(q,K,720*u*K.spinSign)
 },
 reverse(q,u,K){
  spinner(q,K,-360*u*K.spinSign)
 },
 // Waiting on the grid: three throttle blips, each squatting the rear springs, then a hard launch.
 start(q,u,K){
  let blip=0
  for(const at of [.08,.32,.56])blip=max(blip,hump(u,at,at+.18))
  const go=hump(u,.8,1)
  q.turn('body',.9*blip+1.2*go)
  q.move('body',0,-.25*blip-.35*go,0)
  q.move('heart',0,0,-.8*go)
  spinner(q,K,K.spinSign*(1440*smooth(u)))

 },
 steer_left(q,u,K){
  const a=smooth(u/.8)
  steer(q,K,22*a)
  if(K.bike)q.turn('heart',0,0,-14*a)
  else q.turn('body',0,0,2.2*a)
 },
 steer_right(q,u,K){
  const a=smooth(u/.8)
  steer(q,K,-22*a)
  if(K.bike)q.turn('heart',0,0,14*a)
  else q.turn('body',0,0,-2.2*a)
 },
 // The rear swings out, the front counter-steers, smoke rolls off the rear tires and the sparks
 // build in two stages the longer the drift holds.
 drift_left(q,u,K){drift(q,u,K,1)},
 drift_right(q,u,K){drift(q,u,K,-1)},
 squat(q,u,K){
  const a=smooth(u/.8)
  q.turn('body',1.1*a)
  q.move('body',0,-.25*a,0)
 },
 dive(q,u,K){
  const a=smooth(u/.8)
  q.turn('body',-1.5*a)
  q.move('body',0,-.3*a,0)
 },
 boost(q,u,K){
  const d=hold(u,0,.2,.72,.92),kick=hump(u,.15,.55)
  booster(q,K,d)
  q.turn('body',1.4*kick)
  q.move('body',0,-.3*kick,0)
  q.move('heart',0,0,-.7*kick)
  spinner(q,K,K.spinSign*1080*smooth(u))
 },
 // Stage one matches boost. Stage two raises the canisters, splays them and opens the fins.
 nitro(q,u,K){
  const d=hold(u,0,.12,.8,.92),e=hold(u,.12,.22,.72,.8),g=hold(u,.2,.27,.66,.73),h=hold(u,.25,.32,.62,.68)
  const kick=hump(u,.08,.45)+.6*hump(u,.3,.7)
  booster(q,K,d)
  tanks(q,K,e,g,h)
  q.turn('body',1.6*min(1,kick))
  q.move('body',0,-.35*min(1,kick),0)
  q.move('heart',0,0,-1.1*min(1,kick))
  spinner(q,K,K.spinSign*1800*smooth(u))
 },
 // A ramp jump: the springs load, the kart flies level, lands on all wheels and the springs absorb it.
 ramp(q,u,K){
  const load=hump(u,.04,.18),air=sin(PI*clamp((u-.16)/.5)),land=hump(u,.64,.86)
  q.move('heart',0,9*air,0)
  q.turn('heart',3*air*cos(PI*clamp((u-.16)/.5)))
  q.move('body',0,-.6*load+.5*air-(K.bike?.4:1)*land,0)
  q.turn('body',-.8*land)
  if(K.bike)q.move('fork',0,-.6*land,0)
 },
 // Nose into a wall: the bumper compresses, the kart is pushed back and rocks on its springs.
 bump(q,u,K){
  const hitAt=hump(u,.08,.4),settle=sin(TAU*3*u)*max(0,1-u/.8)*(u>.12)
  q.move('heart',0,0,2.4*smooth(u/.25)*(1-smooth((u-.4)/.5)))
  q.turn('body',-3*hitAt+1.2*settle)
  q.turn('heart',0,4*sin(TAU*4*u)*max(0,1-u/.6),0)
  steer(q,K,10*sin(TAU*5*u)*max(0,1-u/.5))
  vibe(q,u,20,.15*max(0,1-u/.5))
 },
 // An oil slick: the tail fishtails twice and the steering catches it.
 slip(q,u,K){
  const decay=1-smooth(u)
  q.turn('heart',0,22*sin(TAU*2*u)*decay)
  steer(q,K,-16*sin(TAU*2*u-.5)*decay)
  if(K.bike)q.turn('heart',0,0,10*sin(TAU*2*u-.4)*decay)
  else q.turn('body',0,0,-2*sin(TAU*2*u-.3)*decay)

 },
 // A banana: two flat turns that slow down, with the springs rocking, then straight again.
 spin(q,u,K){
  const turn=1-(1-u)**2*(1+2*u)
  q.turn('heart',0,720*turn)
  if(K.bike)q.turn('heart',0,0,-8*hump(u,0,.9))
  else q.turn('body',0,0,-3*hump(u,0,.8))
  steer(q,K,18*hump(u,.05,.7))

 },
 // Hit by an item: popped into the air, one barrel roll, a hard landing and a small hop.
 launch(q,u,K){
  const air=sin(PI*clamp((u-.04)/.56)),hop=sin(PI*clamp((u-.62)/.16)),land=hump(u,.58,.7)+.6*hump(u,.78,.9)
  // Roll about the body center, not the floor line.
  const roll=360*smooth((u-.06)/.5),c=roll*PI/180,h=K.bike?8:6
  q.move('heart',h*sin(c),10*air+2.5*hop+h*(1-cos(c)),0)
  q.turn('heart',0,0,roll)
  q.move('body',0,-.9*land,0)
  spinner(q,K,K.spinSign*720*smooth(u))
 },
 // Dropped back onto the track from above. It sways once on the way down and settles on its springs.
 respawn(q,u,K){
  const fall=1-clamp(u/.4)**2,land=hump(u,.38,.55),bounce=sin(PI*clamp((u-.5)/.16))
  q.move('heart',0,14*fall+1.6*bounce,0)
  q.turn('heart',0,8*sin(TAU*u)*fall)
  q.move('body',0,.5*fall-(K.bike?.5:1.1)*land,0)
 },
 // Item: a hatch opens, an orb rises clear of the bodywork and flies off ahead, then the hatch shuts.
 item(q,u,K){
  const open=hold(u,0,.14,.62,.82),rise=smooth((u-.12)/.22),fly=smooth((u-.36)/.26),gone=u>.64&&u<.98
  q.turn('hatch',K.hatch*open)
  if(!gone){
   q.move('orb',0,K.orbRise*rise+3*fly,-16*fly)
   const k=(1+.7*rise)*(1-fly)
   q.size('orb',k,k,k)
  }else q.size('orb',u<.92?0:smooth((u-.92)/.06),u<.92?0:smooth((u-.92)/.06),u<.92?0:smooth((u-.92)/.06))
  q.turn('body',-.8*hump(u,.34,.6))
 },
 // Showing off in the pits: the suspension pumps side to side, the engine revs and the wheels wiggle.
 show_off(q,u,K){
  const w=hold(u,0,.14,.80,1)
  q.move('body',0,(K.bike?.45:.9)*w*sin(TAU*3*u),0)
  if(K.bike){q.turn('heart',0,0,6*w*sin(TAU*1.5*u))}
  else q.turn('body',1.5*w*sin(TAU*3*u+PI/2),0,3*w*sin(TAU*1.5*u))
  steer(q,K,14*w*sin(TAU*2*u))
  spinner(q,K,K.spinSign*1440*smooth(u))
  vibe(q,u,30,.08*w)
 },
 // Across the line: three backfire pops from a half-deployed booster as the kart rolls to a stop.
 finish(q,u,K){
  const d=.55*hold(u,.08,.18,.7,.86)
  booster(q,K,d)
  let pop=0
  for(const at of [.2,.36,.52])pop=max(pop,hump(u,at,at+.1))
  q.turn('body',-1.2*hump(u,.6,.95)+.6*pop)
  q.move('body',0,.4*sin(TAU*2*u)*hold(u,.2,.3,.6,.9),0)
  spinner(q,K,K.spinSign*1080*smooth(u))
 },
 hit(q,u,K){
  const k=recoil(u)
  q.turn('body',3*k,0,4*k)
  q.move('heart',0,.6*k,1*k)
  q.turn('heart',0,-5*k)
  steer(q,K,-10*k)
 }
}
function drift(q,u,K,s){
 const a=smooth(u/.12)
 q.turn('heart',0,s*20*a+s*2*sin(TAU*3*u)*a)
 steer(q,K,s*34*a)
 if(K.bike)q.turn('heart',0,0,-s*18*a)
 else q.turn('body',0,0,s*2.8*a)

}

// Deaths use the shared poser (turn, move, land). Nothing is scaled.
const drop=t=>clamp(t)**2
const shudder=(u,until,cycles)=>sin(TAU*cycles*u)*(1-smooth(u/until))
function carDeath(p,u,K){
 const cough=shudder(u,.4,6),sag=drop((u-.3)/.3),splay=smooth((u-.3)/.35)
 p.move('body',0,.4*cough-2.2*sag,0)
 p.turn('body',-2*sag,0,1.5*cough)
 for(const s of sides){
  const n=side(s)
  p.turn('hub_f'+n,0,0,s*14*splay)
  p.move('hub_f'+n,s*.8*splay,0,0)
  p.turn('wheel_r'+n,0,0,s*10*splay)
  p.move('wheel_r'+n,s*.8*splay,0,0)
 }
 p.move('booster',0,-.5*hump(u,.1,.5),2*hump(u,.1,.5))
 p.land()
}
export const deathNotes={
 car:'The engine coughs and dies. The booster sputters once, the springs give out and the chassis sinks onto the floor with its wheels splayed.',
 bike:'The engine coughs and dies. The bike wobbles, loses its balance and lies down on its side.'
}
function bikeDeath(p,u,K){
 const cough=shudder(u,.4,6),wobble=sin(TAU*2*u)*hump(u,.1,.45),fall=drop((u-.35)/.3)
 p.move('body',0,.3*cough,0)
 p.turn('heart',0,0,-6*wobble-80*fall+3*max(0,1-abs(u-.68)/.06)**2)
 p.turn('fork',0,24*smooth((u-.3)/.3))
 p.move('booster',0,0,1.5*hump(u,.1,.5))
 p.land()
}


// Every racer lives in its own module. The heart sits on the floor so the bike leans about its tire line.
export const garage=[orrery_racer,ledger_roadster,chronograph_kart,sextant_cycle]
export function racers({make,tag,products}){
 for(const kart of garage){
  const {id,story,view,size,egg,seat,spec,build}=kart
  const {j,b}=make(id,'show_off',story,view.span,view.center,size.width,size.height,view.yaw,view.pitch)
  const K=karts[id]={id,wheels:[],rear:4,layers:new Set(overlays),spins:kart.spins,...wreck,...spec,feel:{...feel,...spec.feel}}
  build({j,b,K})
  // Racers on the second kit use the shared moves unless they bring their own.
  if(kart.spins)K.moves={...moves,...kart.moves}
  const p=products.find(p=>p.id===id)
  p.bones[0].pivot=[0,0,0]
  Object.assign(p,{kart:K,seat,spins:kart.spins,version:kart.version,...kart.paints&&{paints:kart.paints}})
  tag(id,egg)
 }
}
// Racers sample every clip from the shared motions. Drive and action clips roll the wheels too.
export function race(p){
 const K=p.kart,out={}
 for(const {key,length,kind,loop} of clips)out['animation.modelling.'+p.id+'.'+key]=sample(length,(q,u,t)=>{
  ;(K.moves??motions)[key](q,u,K,moves)
  if(kind!=='layer'&&kind!=='drift')for(const w of K.wheels)q.turn(w.bone,-wheelTurn(key,t)*reference/w.r)
 },loop||'hold_on_last_frame')
 return out
}

// Lengths and summaries are read when the death module loads, before the models are built.
export const deaths=Object.fromEntries(garage.map(({id,spins,death,spec:{bike}})=>{
 if(!spins)return [id,[2.2,bike?deathNotes.bike:deathNotes.car,(q,u)=>(bike?bikeDeath:carDeath)(q,u,karts[id])]]
 const [length,summary,fall]=death??wrecks[bike?'bike':'car']
 return [id,[length,summary,(q,u)=>fall(q,u,karts[id])]]
}))

// Client wiring. Drive, actions, hit and death share one state machine. Every state clip reads the
// same wheel angle from v.roll_<radius>, so wheels never jump or wind backward between states.
const act="q.property('modelling:act')"
const dyingNow="(!q.is_alive || q.property('modelling:dying'))"
export const actionIndex=key=>actions.indexOf(key)+1
export function wire({p,client,states,clips:anim,ctl,files}){
 const K=p.kart,name=k=>'animation.modelling.'+p.id+'.'+k
 const radii=[...new Set(K.wheels.map(w=>w.r))]
 const hurt={hit:'v.hurt'}
 const enter=actions.map(key=>({[key]:act+' == '+actionIndex(key)+' && v.done != '+actionIndex(key)}))
 const leave=[{walk:'q.all_animations_finished && v.vel > 0.4'},{reverse:'q.all_animations_finished && v.vel < -0.4'},{idle:'q.all_animations_finished'}]
 const base=(anims,moves)=>({animations:anims,blend_transition:.2,blend_via_shortest_path:true,on_entry:['v.nitro_start = 0.0;'],transitions:[hurt,...enter,...moves]})
 for(const key of Object.keys(states))delete states[key]
 Object.assign(states,{
  idle:base(['idle'],[{walk:'v.vel > 0.4'},{reverse:'v.vel < -0.4'},{show_off:'math.mod(q.life_time, 12) > 10.4 && !q.has_rider'}]),
  walk:base(['walk'],[{idle:'math.abs(v.vel) < 0.2'},{reverse:'v.vel < -0.4'}]),
  reverse:base(['reverse'],[{idle:'math.abs(v.vel) < 0.2'},{walk:'v.vel > 0.4'}])
 })
 for(const key of actions){
  const n=actionIndex(key)
  states[key]={animations:[key],blend_transition:.15,blend_via_shortest_path:true,on_entry:['v.done = '+n+';'],
   transitions:[hurt,...key==='boost'?[{nitro:act+' == '+actionIndex('nitro')}]:[],...leave]}
 }
 // Nitro fired during boost skips the deploy it shares with boost.
 states.boost.on_exit=["v.nitro_start = "+act+" == "+actionIndex('nitro')+" ? "+nitroDeployed+" : 0.0;"]
 states.nitro.on_entry.push('v.nitro_start = v.nitro_start;')
 anim[name('nitro')].anim_time_update='math.max(q.anim_time + q.delta_time, v.nitro_start)'
 states.hit={animations:['hit'],blend_transition:.12,blend_via_shortest_path:true,transitions:leave}
 // The drift layer restarts its clip on every drift so the spark stages build from zero.
 const drift='controller.animation.modelling.'+p.id+'.drift'
 const into=s=>act+' == 0 && v.turn '+(s<0?'< -':'> ')+'0.55 && q.ground_speed > 3.0 && !'+dyingNow
 const out=s=>'v.turn '+(s<0?'> -':'< ')+'0.3 || q.ground_speed < 2.0 || '+act+' != 0 || '+dyingNow
 files['RP/animation_controllers/'+p.id+'.json'].animation_controllers[drift]={initial_state:'grip',states:{
  grip:{on_entry:['v.drift_active = 0.0;'],blend_transition:.3,blend_via_shortest_path:true,transitions:[{drift_left:into(-1)},{drift_right:into(1)}]},
  drift_left:{on_entry:['v.drift_active = 1.0;'],animations:['drift_left'],blend_transition:.3,blend_via_shortest_path:true,transitions:[{grip:out(-1)}]},
  drift_right:{on_entry:['v.drift_active = 1.0;'],animations:['drift_right'],blend_transition:.3,blend_via_shortest_path:true,transitions:[{grip:out(1)}]}
 }}
 client.animations.drift=drift
 client.scripts.animate=['state','drift',
  {steer_left:'math.max(0.0, -v.turn) * v.free * (1 - v.drift_steer)'},{steer_right:'math.max(0.0, v.turn) * v.free * (1 - v.drift_steer)'},
  {squat:'math.max(0.0, v.accel) * v.free'},{dive:'math.max(0.0, -v.accel) * v.free'}]
 client.scripts.pre_animation=[
  'v.fwd = -math.sin(q.body_y_rotation) * q.position_delta(0) + math.cos(q.body_y_rotation) * q.position_delta(2);',
  'v.vel = math.lerp(v.vel ?? 0.0, (v.fwd < -0.002 ? -1.0 : 1.0) * q.ground_speed, 0.2);',
  'v.dyaw = math.mod(q.body_y_rotation - (v.yaw ?? q.body_y_rotation) + 540.0, 360.0) - 180.0;',
  'v.yaw = q.body_y_rotation;',
  'v.turn = math.lerp(v.turn ?? 0.0, math.clamp(v.dyaw / math.max(q.delta_time, 0.01) / 90.0, -1.0, 1.0) * math.min(1.0, q.ground_speed / 2.0), 0.15);',
  'v.accel = math.lerp(v.accel ?? 0.0, math.clamp((q.ground_speed - (v.speed ?? 0.0)) / math.max(q.delta_time, 0.01) / 6.0, -1.0, 1.0), 0.1);',
  'v.speed = q.ground_speed;',
  'v.drift_steer = math.lerp(v.drift_steer ?? 0.0, v.drift_active ?? 0.0, math.min(1.0, q.delta_time * 7.0));',
  'v.free = math.lerp(v.free ?? 1.0, '+act+' == 0 && !'+dyingNow+' ? 1.0 : 0.0, 0.2);',
  'v.done = '+act+' == 0 ? 0 : (v.done ?? 0);',
  ...radii.map(r=>'v.roll_'+r+' = math.mod((v.roll_'+r+' ?? 0.0) + q.delta_time * v.vel * '+(360*16/(2*PI*r)).toFixed(3)+', 360.0);')
 ]
 // Game clips read the shared wheel angle. The editor copies keep the sampled angles.
 for(const [key,clip] of Object.entries(anim)){
  const kind=clips.find(c=>name(c.key)===key)?.kind
  if(kind==='layer'||kind==='drift')continue
  for(const w of K.wheels){
   const track=clip.bones[w.bone]?.rotation
   // Clips with parked wheels still read the shared angle, or the wheels would snap back to zero.
   if(!track){(clip.bones[w.bone]??={}).rotation={'0.00':['v.roll_'+w.r,0,0]};continue}
   const rest=Object.values(track).every(v=>!v[1]&&!v[2])
   if(rest)clip.bones[w.bone].rotation={'0.00':['v.roll_'+w.r,0,0]}
   else for(const v of Object.values(track))v[0]='v.roll_'+w.r
  }
 }
}
// Behavior wiring after the death setup: a rideable seat, player steering and the action events.
export function ride({p,files}){
 const bp=files['BP/entities/'+p.id+'.json']['minecraft:entity'],living={test:'bool_property',domain:'modelling:dying',operator:'!=',value:true}
 const groups=actions.map(k=>'modelling:act_'+k)
 bp.description.properties['modelling:act']={type:'int',range:[0,actions.length],default:0,client_sync:true}
 bp.components['minecraft:movement']={value:.3}
 delete bp.components['minecraft:navigation.walk']
 bp.component_groups['modelling:roam']={
  'minecraft:rideable':{seat_count:1,family_types:['player'],interact_text:'action.interact.ride.horse',seats:[{position:p.seat.map(v=>+(v/16).toFixed(3))}]},
  'minecraft:input_ground_controlled':{}
 }
 for(const {key,length} of clips.filter(c=>c.kind==='act')){
  bp.component_groups['modelling:act_'+key]={'minecraft:timer':{time:length,looping:false,time_down_event:{event:'modelling:act_end',target:'self'}}}
  bp.events['modelling:'+key]={sequence:[{filters:living,remove:{component_groups:groups.filter(g=>g!=='modelling:act_'+key)},add:{component_groups:['modelling:act_'+key]},set_property:{'modelling:act':actionIndex(key)}}]}
 }
 bp.events['modelling:act_end']={remove:{component_groups:groups},set_property:{'modelling:act':0}}
 const death=bp.events['modelling:death']
 death.remove.component_groups.push(...groups)
 death.set_property['modelling:act']=0
}
