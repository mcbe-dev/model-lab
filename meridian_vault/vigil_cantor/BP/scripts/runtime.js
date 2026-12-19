import {MolangVariableMap,world,system,GameMode,EntityDamageCause,Difficulty} from '@minecraft/server'
import {spells,shapes,inside,emitSpell} from './spells.js'

const property='modelling:cast'
const eligible=p=>p.isValid&&[GameMode.Survival,GameMode.Adventure].includes(p.getGameMode())&&alive(p)
const alive=e=>e.getComponent('minecraft:health')?.currentValue>0
// The damage sensor turns fatal damage into the death event, so a dying caster keeps its health.
// Only the dying property marks it. It never starts, resumes or deals another hit.
// Spells damage players only and always through applyDamage, so the casters' own sensors stay in charge.
const standing=mob=>alive(mob)&&!mob.getProperty('modelling:dying')
function visible(dim,from,to){
 const delta={x:to.x-from.x,y:to.y-from.y,z:to.z-from.z}
 const range=Math.hypot(delta.x,delta.y,delta.z)
 if(range<.1)return true
 const direction={x:delta.x/range,y:delta.y/range,z:delta.z/range}
 return !dim.getBlockFromRay(from,direction,{maxDistance:range,includePassableBlocks:false})
}
function begin(mob,id,previous){
 const dim=mob.dimension,origin=mob.location
 const players=dim.getPlayers({location:origin,maxDistance:10}).filter(eligible)
 const distance=p=>Math.hypot(p.location.x-origin.x,p.location.z-origin.z)
 const target=players.sort((a,b)=>distance(a)-distance(b)).find(p=>
  Math.abs(p.location.y-origin.y)<=2&&visible(dim,mob.getHeadLocation(),p.getHeadLocation()))
 if(!target)return
 const range=distance(target),list=spells[id]
 let index=(previous+1)%list.length
 if(id==='zenith_keeper'){
  if(range<=3&&previous!==1)index=1
  else if(index===1)index=2
 }
 const yaw=Math.atan2(target.location.x-origin.x,target.location.z-origin.z)
 const spell=list[index]
 mob.triggerEvent('modelling:anchor')
 mob.setProperty(property,index+1)
 return {mob,id,index,spell,origin,dim,baseY:spell.key==='pulse'?origin.y:target.location.y,
  zones:shapes(spell.key,range),yaw,tick:0}
}
function advance(cast){
 const {mob,id,dim,zones,origin,baseY,spell,yaw,tick}=cast
 const sin=Math.sin(yaw),cos=Math.cos(yaw)
 mob.setRotation({x:0,y:-yaw*180/Math.PI})
 const impact=spell.hits.includes(tick)
 emitSpell(spell,zones,tick,(effect,x,z,h,dx,dz,half)=>{
  const point={x:origin.x+cos*x+sin*z,y:(id==='zenith_keeper'?origin.y:baseY)+h,z:origin.z-sin*x+cos*z}
  if(!dim.getBlock(point))return
  const name='modelling:'+id+'_'+effect
  if(dx===undefined)return dim.spawnParticle(name,point)
  const vars=new MolangVariableMap()
  vars.setFloat('variable.half_span',half)
  vars.setFloat('variable.axis_x',cos*dx+sin*dz)
  vars.setFloat('variable.axis_z',-sin*dx+cos*dz)
  dim.spawnParticle(name,point,vars)
 })
 if(impact){
  for(const player of dim.getPlayers({location:origin,maxDistance:16})){
   // Thorns on an earlier target can start the death event inside this loop.
   if(!standing(mob))break
   if(!eligible(player))continue
   const {x,y,z}=player.location,dx=x-origin.x,dz=z-origin.z
   if(Math.abs(y-baseY)>1.5||!inside(zones,dx*cos-dz*sin,dx*sin+dz*cos))continue
   if(!visible(dim,mob.getHeadLocation(),player.getHeadLocation()))continue
   const hit=player.applyDamage(spell.damage,{cause:EntityDamageCause.magic,damagingEntity:mob})
   if(hit&&spell.key==='stasis')player.addEffect('slowness',40,{amplifier:1})
  }
 }
 cast.tick++
 return cast.tick>=spell.hits.at(-1)+16
}

export function start(ids){
 const active=new Map(),history=new Map()
 function finish(key,cast){
  active.delete(key)
  if(cast.mob.isValid&&!cast.mob.getProperty('modelling:dying')){
   cast.mob.setProperty(property,0)
   cast.mob.triggerEvent('modelling:resume')
  }
 }
 system.runInterval(()=>{
  const now=system.currentTick,peaceful=world.getDifficulty()===Difficulty.Peaceful
  for(const [key,cast] of active){
   try{
    if(peaceful||!cast.mob.isValid||!standing(cast.mob)||cast.mob.dimension.id!==cast.dim.id||advance(cast)){
     finish(key,cast)
     history.set(key,{index:cast.index,ready:now+40})
    }
   }catch(error){
    finish(key,cast)
    console.warn('Meridian Vault cast interrupted: '+error)
   }
  }
  if(now%5)return
  for(const [key,last] of history)if(now-last.ready>600)history.delete(key)
  const seen=new Set()
  for(const player of world.getAllPlayers()){
   for(const id of ids){
    for(const mob of player.dimension.getEntities({type:'modelling:'+id,location:player.location,maxDistance:24})){
     const key=mob.id
     if(active.has(key)||seen.has(key)||!standing(mob))continue
     seen.add(key)
     if(mob.getProperty(property)!==0)finish(key,{mob})
     const last=history.get(key)
     if(peaceful||last?.ready>now)continue
     const cast=begin(mob,id,last?.index??-1)
     if(cast)active.set(key,cast)
    }
   }
  }
 },1)
}
