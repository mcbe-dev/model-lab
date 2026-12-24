import Molang from 'molangjs'

const parser=new Molang()
const full={q:'query',v:'variable',t:'temp'}
const expand=source=>String(source).replace(/\b([qvt])\./gi,(_,key)=>full[key.toLowerCase()]+'.')
export const tick=.05
const settle=5

export function evaluate(source,{queries={},variables={}}={}){
 if(typeof source!=='string')return +source
 parser.variables={...variables}
 return parser.parse(expand(source),queries)
}
function run(scripts,state){
 for(const script of [scripts??[]].flat()){
  parser.variables={...state.variables}
  parser.parse(expand(script),state.queries)
  state.variables={...parser.variables}
 }
}

// Replays the client entity's scripts for one isolated clip, so that a frame depends only on its time.
export function createState({scripts={},animations:aliases={}},controllers={},clips={}){
 const machines=Object.values(controllers).map(({states,initial_state='default'})=>({states,initial:states[initial_state]}))
 const plays=(state,name)=>(state?.animations??[]).some(entry=>(typeof entry==='string'?[entry]:Object.keys(entry)).some(alias=>aliases[alias]===name))
 let inputs,histories=new Map()

 function step(previous,delta,name,last){
  const time=previous.time+delta
  const queries={...previous.queries,'query.delta_time':delta,'query.life_time':previous.queries['query.life_time']+delta,'query.anim_time':time}
  const state={time,queries,variables:Object.fromEntries(Object.entries(previous.variables).filter(([key])=>!key.startsWith('temp.')))}
  run(scripts.pre_animation,state)
  for(const [at,events] of Object.entries(clips[name]?.timeline??{}).sort(([a],[b])=>a-b))if(+at>last&&+at<=time+1e-6)run(events,state)
  return state
 }
 function begin(name,extra){
  const dying=name?.split('.').pop()==='death'
  const state={time:0,variables:{},queries:{'query.life_time':0,'query.is_alive':1,'query.property':()=>0,...extra}}
  run(scripts.initialize,state)
  for(const {initial} of machines)run(initial?.on_entry,state)
  let current=state
  if(!machines.some(({initial})=>plays(initial,name))){
   for(let i=0;i<settle/tick;i++)current=step(current,tick)
   for(const {states,initial} of machines){
    const next=Object.values(states).find(s=>plays(s,name))
    if(!next)continue
    run(initial?.on_exit,current)
    run(next.on_entry,current)
   }
  }
  current.queries['query.is_alive']=dying?0:1
  // A drawn frame always follows an update, so clocks have already left zero.
  return step({...current,time:0},1e-4,name,-1)
 }
 return {
  at(name,time,extra={}){
   const key=JSON.stringify(extra)
   if(key!==inputs){inputs=key;histories=new Map()}
   if(!histories.has(name))histories.set(name,[begin(name,extra)])
   const history=histories.get(name),count=Math.floor(time/tick+1e-6)
   while(history.length<=count)history.push(step(history.at(-1),tick,name,history.at(-1).time+1e-6))
   const state=history[count],rest=time-count*tick
   return rest>1e-6?step(state,rest,name,state.time+1e-6):state
  }
 }
}
