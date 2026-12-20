// Enter and leave each speed band at different thresholds to prevent chatter.
export function locomotion(id,idle){
 const flight={void_watcher:'glide',gloom_moth:'fly',starfin:'fly',moon_owlet:'fly',star_jelly:'fly',hollow_bat:'fly',veil_ray:'fly',crystal_dragonfly:'fly',rift_wyrmling:'fly',eclipse_seed:'fly',rift_wyrm:'fly',eclipse_engine:'fly',lens_copter:'fly',halo_beacon:'fly'}[id]
 const speed='query.ground_speed'
 const priority=idle.transitions??[]
 const states={idle}
 const jump=!flight&&!['hollow_sentinel','shardback','crystal_snail'].includes(id)
 const airborne='!query.is_on_ground && !query.is_in_water'
 const actions=flight?[flight]:['walk','run',...(jump?['jump']:[])]
 for(const key of actions)states[key]={animations:[key]}
 for(const [key,state] of Object.entries(states)){
  const next=state.transitions=[...priority]
  state.blend_transition=flight?.18:.1
  state.blend_via_shortest_path=true
  if(flight){
   next.push(key==='idle'?{[flight]:speed+' > 0.08 || math.abs(query.vertical_speed) > 0.12'}:
    {idle:speed+' < 0.04 && math.abs(query.vertical_speed) < 0.06'})
   continue
  }
  if(jump&&key!=='jump')next.push({jump:airborne})
  const ground=key==='jump'?'('+airborne+') == 0 && ':''
  if(key!=='run')next.push({run:ground+speed+' >= 3.8'})
  if(key!=='idle')next.push({idle:ground+speed+' < 0.04'})
  if(key!=='walk')next.push({walk:ground+speed+(key==='run'?' < 3.2':key==='jump'?' >= 0.04':' > 0.08')})
 }
 return states
}

// One sample per client tick, with an identical closing key.
export const cycle=(seconds,fn)=>Array.from({length:seconds*20+1},(_,i)=>
 [i/20,fn(2*Math.PI*(i%(seconds*20))/(seconds*20)).map(n=>+n.toFixed(3))])
