// World-space stock smoke is triggered at real exhaust and contact points; no mesh is animated as debris.
export const stockAliases={stack:'minecraft:balloon_gas_particle',tire:'minecraft:balloon_gas_particle',skid_spark:'minecraft:balloon_gas_particle'}
export const hasStockSmoke=p=>p.kart||p.id==='roaster_cart'
// A member can name its own outlets: `vent` is the chimney mouth of the roaster or the basket lid of the steamer racer.
export function addStockSmoke({id,kart,bones,vent},clips){
 const bone=name=>bones.find(b=>b.name===name),stack=[],wheels=[]
 if(kart){
  const exhaust=bone('exhaust_mount'), whistle=bone('whistle')
  exhaust.locators={stack_0:exhaust.pivot};stack.push('stack_0')
  if(id==='steamer_racer'){
   bone('trim').locators={basket_vent:vent??[0,21.63,13.5]}
   stack.push('basket_vent')
  }
  whistle.locators={whistle_smoke:[whistle.pivot[0],whistle.pivot[1]+2.6,whistle.pivot[2]]}
  const tires=bones.filter(b=>b.name.startsWith('wheel_rear'))
  const heart=bone('heart')
  heart.locators={...heart.locators}
  for(const [i,b] of tires.entries()){
   const name='tire_'+i,[x,r,z]=b.pivot
   // Match the trailing shoulder of the tyre, clear of its turning mesh.
   heart.locators[name]=[x+(x?Math.sign(x)*1.9:.65),.8,z+.79*r];wheels.push(name)
  }
 }else{
  // A small ascending train of stock puffs along the chimney centerline.
  const [x,y,z]=vent??[3,25.1,-2]
  bone('heart').locators={stack_0:[x,y,z],stack_1:[x,y+1.9,z],stack_2:[x,y+3.9,z]}
  stack.push('stack_0')
 }
 const windows={idle:[[.13,Infinity,.67,'stack',stack]],death:[[.13,.78,.31,'stack',stack]]}
 if(kart){
  windows.drive=[[.08,Infinity,.43,'stack',stack]]
  windows.reverse=[[.11,Infinity,.55,'stack',stack]]
  for(const key of ['drift_left','drift_right'])windows[key]=[[.10,1.90,.24,'tire',wheels]]
  windows.spark_1=[[.07,1.91,.28,'tire',wheels],[.18,1.90,.25,'skid_spark',wheels]]
  windows.spark_2=[[.08,1.91,.19,'skid_spark',wheels]]
  const valve=['whistle_smoke']
  windows.rev=[[.17,1.9,.28,'stack',valve]]
  windows.bump=[[.10,.45,.19,'stack',valve]]
  windows.respawn=[[.59,1.15,.22,'stack',valve]]
  windows.finish=[[.23,2.15,.31,'stack',valve]]
  windows.death.push([.86,1.70,.36,'stack',valve])
 }else{
  windows.roll=[[.13,Infinity,.53,'stack',stack]]
  windows.roast=[[.26,2.62,.31,'stack',stack]]
  windows.hit=[[.11,.40,.22,'stack',stack]]
 }
 for(const [name,clip] of Object.entries(clips)){
  const lanes=windows[name.split('.').at(-1)];if(!lanes)continue
  const timeline={...clip.particle_effects}
  for(const [start,end,gap,effect,ports] of lanes)for(let t=start;t<=Math.min(end,clip.animation_length-.04)+.0001;t+=gap){
   const at=t.toFixed(2),events=timeline[at]??=[]
   for(const locator of ports)events.push({effect,locator})
   if(!kart&&ports.includes('stack_0'))for(const [j,locator] of ['stack_1','stack_2'].entries()){
    const rise=t+.11*(j+1)
    if(rise<clip.animation_length){
     const later=timeline[rise.toFixed(2)]??=[]
     later.push({effect,locator})
    }
   }
  }
  if(Object.keys(timeline).length)clip.particle_effects=Object.fromEntries(Object.entries(timeline).sort(([a],[b])=>Number(a)-Number(b)))
 }
}

// Offline smoke samples the alpha flipbook of the Mojang Bedrock Samples atlas
// v1.21.90.3 (d2c831e6028b60bb6bf19bc45de10b77df6eb8f0), x=56 to x=0, y=88.
// Motion is an approximation; no duplicate stock particle or texture enters the add-on.
const cells=[["00000000","0000f000","000fff00","00fffff0","0fffffff","00fffff0","000fff00","0000f000"],["00000000","00000000","000fff00","00fffff0","00fffff0","00fffff0","000fff00","00000000"],["00000000","0000f000","000fff00","00fffff0","0fffffff","00fffff0","000fff00","0000f000"],["00000000","00000000","000fff00","00fffff0","00fffff0","00fffff0","000fff00","00000000"],["00000000","00000000","0000f000","000fff00","00fffff0","000fff00","0000f000","00000000"],["00000000","00000000","00000000","000fff00","000fff00","000fff00","00000000","00000000"],["00000000","00000000","00000000","0000f000","000fff00","0000f000","00000000","00000000"],["00000000","00000000","00000000","00000000","0000f000","00000000","00000000","00000000"]]
export function stockAlpha(u,v,frame){
 if(u<0||u>=1||v<0||v>=1)return 0
 return parseInt(cells[frame][Math.floor(v*8)][Math.floor(u*8)],16)/15
}
export function stockSprites(events,time,origin){
 const sprites=[]
 for(const [at,list] of Object.entries(events??{})){
  const age=time-Number(at)
  if(age<0||age>.88)continue
  for(const [i,p] of list.entries()){
   if(!stockAliases[p.effect])continue
   const ray=origin(p.locator,Number(at));if(!ray)continue
   const [x,y,z]=ray[0],rise=p.effect==='stack'?6.5:3.8,k=age/.88
   const phase=Math.sin((+at+i*.37)*133),size=p.effect==='skid_spark'?.7:1.1
   const c=Math.round(205-32*k)
   sprites.push({xyz:[x+phase*age*1.4,y+rise*age,z+(p.effect==='stack'?0:5.2*age)],forward:[1,0,0],radius:size*(.75+1.2*k),stretch:1,stock:true,frame:Math.min(7,Math.floor(k*8)),alpha:.68*(1-k*k),rgb:[c,c,c]})
  }
 }
 return sprites
}
