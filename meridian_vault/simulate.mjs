import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import {spells,shapes,inside,emitSpell} from './spells.mjs'

// Run the shipped tick loop with a deterministic world and two viewing players.
const source=fs.readFileSync(new URL('./runtime.mjs',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace('export function start','function start')
function simulate(id,range,mode='Survival',difficulty='Normal',thorns=false){
 let timer,blocked=false,cast=0,dying=false
 const log=[],events=[],particles=[],slows=[],triggers=[],late=[]
 const system={currentTick:0,runInterval:fn=>timer=fn}
 const dim={
  id:'test',getBlockFromRay:()=>blocked,getBlock:()=>({}),
  getEntities:()=>[mob],getPlayers:()=>thorns?[target,bystander]:[target,observer],
  spawnParticle:name=>particles.push(name)
 }
 const base={dimension:dim,isValid:true,getComponent:()=>({currentValue:100}),getHeadLocation(){return {...this.location,y:1.5}}}
 const mob={...base,id:'caster',location:{x:0,y:0,z:0},getProperty:name=>name==='modelling:dying'?dying:cast,
  setProperty:(_,value)=>{cast=value;events.push([system.currentTick,value])},setRotation:()=>{},triggerEvent:name=>triggers.push([name,dying])}
 const target={...base,location:{x:range,y:0,z:0},getGameMode:()=>mode,
  applyDamage:n=>{log.push([cast,n,system.currentTick]);if(thorns){dying=true;cast=0};return true},addEffect:key=>slows.push(key)}
 const observer={...target,getGameMode:()=>'Creative',applyDamage:()=>assert.fail('Hit a creative player')}
 // Thorns on the first target kill the caster. The second player stands in the same zone.
 const bystander={...target,applyDamage:()=>{late.push(system.currentTick);return true}}
 const world={getDifficulty:()=>difficulty,getAllPlayers:()=>[target,observer]}
 vm.runInNewContext(source+'\nstart(ids)',{ids:[id],world,system,shapes,emitSpell,inside,spells,
  MolangVariableMap:class {setFloat(name,value){assert(Number.isFinite(value))}},
  GameMode:{Survival:'Survival',Adventure:'Adventure'},EntityDamageCause:{magic:'magic'},
  Difficulty:{Peaceful:'Peaceful'},console})
 return {log,events,slows,particles,triggers,late,target,cover:()=>blocked=true,die:()=>{dying=true;cast=0},run:n=>{while(n--){timer();system.currentTick++}}}
}
for(const [id,skills] of Object.entries(spells)){
 for(const [mode,difficulty] of [['Creative','Normal'],['Spectator','Normal'],['Survival','Peaceful']]){
  const sim=simulate(id,6,mode,difficulty)
  sim.run(90);assert.equal(sim.events.length,0)
 }
 for(const dodge of [true,false]){
  const sim=simulate(id,6)
  sim.run(8)
  if(dodge)sim.target.location.z=5
  else sim.cover()
  sim.run(40)
  assert.equal(sim.log.length,0)
 }
 for(const range of [2,7]){
  const sim=simulate(id,range,'Adventure')
  sim.run(310)
  assert(sim.particles.length<=sim.events.filter(([,cast])=>cast).length*6)
  assert(sim.particles.every(name=>!/_mark$|_flash$/.test(name)))
  let last=-40
  for(const [time,cast] of sim.events){
   if(!cast){last=time;continue}
   assert(time-last>=40)
   const skill=skills[cast-1]
   if(time+skill.hits[0]+1<310)assert(sim.particles.includes('modelling:'+id+'_'+skill.key))
   for(const t of skill.hits)if(time+t+1<310)
    assert(sim.log.some(([c,d,n])=>c===cast&&d===skill.damage&&n===time+t+1))
  }
  if(id==='vigil_cantor')assert(sim.slows.includes('slowness'))
  else assert(sim.log.some(e=>e[0]===(range===2?2:3)))
 }
}
// A caster that receives the death event mid-cast stops at once and never casts again.
for(const id of Object.keys(spells)){
 const sim=simulate(id,6)
 sim.run(8)
 assert.equal(sim.events.length,1)
 sim.die()
 sim.run(200)
 assert.equal(sim.log.length,0)
 assert.equal(sim.events.length,1)
}
// Thorns can end the caster inside one impact. The rest of that impact and every later spell stop.
for(const id of Object.keys(spells)){
 const sim=simulate(id,6,'Survival','Normal',true)
 sim.run(200)
 assert.equal(sim.log.length,1)
 assert.equal(sim.late.length,0)
 assert.equal(sim.events.length,1)
 assert(sim.triggers.every(([,dead])=>!dead))
}
assert(!inside(shapes('cross',6),2,8))
assert(inside(shapes('trident',8),3.76,7.06))
assert(!inside(shapes('pulse',2),3.1,0))
console.log('PASS six attacks, timing, cooldown, cover, dodging, death and exclusions')
