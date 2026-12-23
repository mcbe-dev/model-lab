// The vault racers: three kart-racer cars and one motorbike in the brass and ink of the vault machines.
// They are machines, not creatures. Every move is mechanical: suspension, steering, wheels, a spinning
// part and a booster unit that hides inside the engine until a boost deploys it.
// Base drive clips run in one state machine. Steering, acceleration and braking are weighted layers,
// drift is its own layer controller and every one-shot action is an entity property set by an event.
import {clamp,smooth,hump,hold,sample} from './kit.mjs'
import {moves,feel,wreck} from './karts/moves.mjs'
import orrery_racer from './karts/orrery_racer.mjs'
import ledger_roadster from './karts/ledger_roadster.mjs'
import chronograph_kart from './karts/chronograph_kart.mjs'
import sextant_cycle from './karts/sextant_cycle.mjs'
const {PI}=Math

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
const overlays=clips.filter(c=>c.kind==='layer'||c.kind==='drift').map(c=>c.key)
// Nitro picks up where boost leaves off: the booster is already out after this many seconds.
export const nitroDeployed=.34
export const reference=3
export const karts={}

// Wheel speed per clip in degrees per second for a wheel of the reference radius.
// Loops close on whole turns for every wheel size in use (radius 3, 4 and 6).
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

// Every racer lives in its own module. The heart sits on the floor so the bike leans about its tire line.
const garage=[orrery_racer,ledger_roadster,chronograph_kart,sextant_cycle]
export function racers({make,tag,products}){
 for(const kart of garage){
  const {id,story,view,size,egg,seat,spec,build}=kart
  const {j,b}=make(id,'show_off',story,view.span,view.center,size.width,size.height,view.yaw,view.pitch)
  const K=karts[id]={id,wheels:[],layers:new Set(overlays),spins:kart.spins,...wreck,...spec,feel:{...feel,...spec.feel},moves:{...moves,...kart.moves}}
  build({j,b,K})
  const p=products.find(p=>p.id===id)
  p.bones[0].pivot=[0,0,0]
  Object.assign(p,{kart:K,seat,spins:kart.spins,version:kart.version,...kart.paints&&{paints:kart.paints}})
  tag(id,egg)
 }
}
// Racers use the shared moves unless they bring their own. Drive and action clips roll the wheels too.
export function race(p){
 const K=p.kart,out={}
 for(const {key,length,kind,loop} of clips)out['animation.modelling.'+p.id+'.'+key]=sample(length,(q,u,t)=>{
  K.moves[key](q,u,K,moves)
  if(kind!=='layer'&&kind!=='drift')for(const w of K.wheels)q.turn(w.bone,-wheelTurn(key,t)*reference/w.r)
 },loop||'hold_on_last_frame')
 return out
}

// Lengths and summaries are read when the death module loads, before the models are built.
export const deaths=Object.fromEntries(garage.map(({id,death:[length,summary,fall]})=>[id,[length,summary,(q,u)=>fall(q,u,karts[id])]]))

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
