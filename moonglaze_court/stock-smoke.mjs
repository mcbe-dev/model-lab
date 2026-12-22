// World-space stock smoke is triggered at real exhaust and contact points; no mesh is animated as debris.
export const stockAliases={stack:'minecraft:balloon_gas_particle',tire:'minecraft:balloon_gas_particle',skid_spark:'minecraft:balloon_gas_particle'}
// Karts vent from their exhaust mounts and tyres. A machine lists its own ports and puff times:
//   vents: {ports: {bone: [[x, y, z], ...]}, clips: {idle: [start, end, gap], ...}}
export const hasStockSmoke=p=>p.kart||p.vents
export function addStockSmoke({kart,vents,bones},clips){
 const bone=name=>bones.find(b=>b.name===name),stack=[],wheels=[]
 if(kart){
  const exhaust=bones.filter(b=>b.name.startsWith('exhaust_mount_'))
  exhaust.forEach((b,i)=>{b.locators={['stack_'+i]:b.pivot};stack.push('stack_'+i)})
  const tires=bones.filter(b=>b.name.startsWith('tire_rear'))
  const heart=bone('heart')
  heart.locators={...heart.locators}
  for(const [i,b] of tires.entries()){
   const name='tire_'+i,[x,r,z]=b.pivot
   // Match the trailing shoulder of the tyre, clear of its turning mesh.
   heart.locators[name]=[x+(x?Math.sign(x)*1.9:.65),.8,z+.79*r];wheels.push(name)
  }
 }else for(const [name,points] of Object.entries(vents.ports))for(const xyz of points){
  const port='stack_'+stack.length,host=bone(name)
  host.locators={...host.locators,[port]:xyz};stack.push(port)
 }
 const windows=kart?{idle:[[.13,Infinity,.60,'stack',stack]],death:[[.13,.78,.31,'stack',stack]]}
  :Object.fromEntries(Object.entries(vents.clips).map(([key,span])=>[key,[[...span,'stack',stack]]]))
 if(kart){
  windows.drive=[[.08,Infinity,.43,'stack',stack]]
  windows.reverse=[[.11,Infinity,.55,'stack',stack]]
  for(const key of ['drift_left','drift_right'])windows[key]=[[.07,.92,.19,'tire',wheels]]
  windows.sparks=[[.65,1.78,.18,'skid_spark',wheels],[1.85,2.95,.12,'skid_spark',wheels]]
  windows.land=[[.12,.34,.12,'tire',wheels]]
  windows.spin=[[.10,1.24,.20,'tire',wheels]]
  windows.launch=[[1.24,1.58,.14,'tire',wheels]]
  windows.slip=[[.09,1.15,.18,'tire',wheels]]
  windows.respawn=[[.78,1.29,.17,'tire',wheels]]
  for(const key of ['rev','bump','finish','showoff'])windows[key]=[[.18,Infinity,.40,'stack',stack]]
 }
 for(const [name,clip] of Object.entries(clips)){
  const lanes=windows[name.split('.').at(-1)];if(!lanes)continue
  const timeline={...clip.particle_effects}
  for(const [start,end,gap,effect,ports] of lanes)for(let t=start;t<=Math.min(end,clip.animation_length-.04)+.0001;t+=gap){
   const at=t.toFixed(2),events=timeline[at]??=[]
   for(const locator of ports)events.push({effect,locator})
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
