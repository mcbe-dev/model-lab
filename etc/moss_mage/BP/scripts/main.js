import {world,system,GameMode,EntityDamageCause} from '@minecraft/server'

const active=new Map()
function visible(mage,player){
 const a=mage.getHeadLocation(),b=player.getHeadLocation()
 const x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,d=Math.hypot(x,y,z)
 return d<.1||!mage.dimension.getBlockFromRay(a,{x:x/d,y:y/d,z:z/d},{maxDistance:d,includePassableBlocks:false})
}
function update(mage,tick){
 const hp=mage.getComponent('minecraft:health')
 if(!hp||hp.currentValue<=0)return
 let state=active.get(mage.id)
 if(!state){
  mage.setProperty('modelling:spell',0)
  state={next:tick,phase:0}
  active.set(mage.id,state)
 }
 const target=mage.dimension.getPlayers({location:mage.location,maxDistance:12,excludeGameModes:[GameMode.Creative,GameMode.Spectator],closest:8})
  .find(p=>p.getComponent('minecraft:health')?.currentValue>0&&visible(mage,p))
 if(target){
  const a=mage.location,b=target.location
  mage.setRotation({x:0,y:-Math.atan2(b.x-a.x,b.z-a.z)*180/Math.PI})
 }
 // The shield timeline runs independently of target visibility.
 function show(id){
  if(state.visual===id)return
  state.visual=id
  mage.setProperty('modelling:spell',id)
 }
 if(state.cast===2){
  const age=tick-state.start
  if(age>=136){
   state.cast=0
   show(0)
  }else if(age>=120)show(6)
  else{
   if(age>=20&&!state.fired){
    state.fired=true
    mage.addEffect('resistance',100,{amplifier:1})
   }
   if(age>=80){
    if(!state.decided){
     state.decided=true
     state.aim=target?.id
    }
    show(state.aim?5:4)
    if(age>=96&&!state.struck){
     state.struck=true
     if(state.aim&&target?.id===state.aim)target.applyDamage(5,{cause:EntityDamageCause.magic,damagingEntity:mage})
    }
   }else if(age>=40)show(4)
  }
 }else if(state.cast){
  const elapsed=tick-state.start
  if(elapsed>=40){
   show(0)
   state.cast=0
  }else if(elapsed>=16&&!state.fired){
   state.fired=true
   if(state.cast===1&&target?.id===state.target)target.applyDamage(5,{cause:EntityDamageCause.magic,damagingEntity:mage})
   if(state.cast===3)hp.setCurrentValue(Math.min(hp.effectiveMax,hp.currentValue+6))
  }
 }else if(target&&tick>=state.next){
  const cast=[1,2,3][state.phase++%3]
  state.cast=cast===3&&hp.currentValue>=hp.effectiveMax?1:cast
  state.target=target.id
  state.start=tick
  state.next=tick+(cast===2?152:72)
  state.decided=state.struck=state.fired=false
  show(state.cast)
 }
}
system.runInterval(()=>{
 const seen=new Set()
 for(const dim of ['overworld','nether','the_end']){
  for(const mage of world.getDimension(dim).getEntities({type:'modelling:moss_mage'})){
   seen.add(mage.id)
   update(mage,system.currentTick)
  }
 }
 for(const id of active.keys())if(!seen.has(id))active.delete(id)
},4)
