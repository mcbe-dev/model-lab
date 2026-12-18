// Ticks and block distances are shared by the server, the rig and offline previews.
export const spells={
 zenith_keeper:[
  {key:'lance',hits:[22],damage:7,description:'A straight beam strikes a lane up to ten blocks away.'},
  {key:'pulse',hits:[18],damage:5,description:'A staff slam hits a three-block circle around the keeper.'},
  {key:'trident',hits:[24],damage:5,description:'Three rays diverge at 28 degrees. Overlapping lanes hit once.'}
 ],
 vigil_cantor:[
  {key:'echo',hits:[16,30],damage:4,description:'Two delayed detonations strike the same targeted spot.'},
  {key:'stasis',hits:[20,32,44],damage:2,description:'A persistent field slows players for two seconds on each pulse.'},
  {key:'cross',hits:[24],damage:6,description:'Two perpendicular lines strike through the targeted position.'}
 ]
}
export function shapes(key,distance){
 switch(key){
  case 'pulse':return [[0,0,0,0,3]]
  case 'echo':return [[0,distance,0,distance,1.65]]
  case 'stasis':return [[0,distance,0,distance,2.5]]
  case 'cross':return [[-4,distance,4,distance,.65],[0,distance-4,0,distance+4,.65]]
  case 'lance':return [[0,0,0,10,.72]]
  case 'trident':return [-1,0,1].map(s=>[0,0,Math.sin(.49*s)*10,Math.cos(.49*s)*10,.55])
  default:throw Error(key)
 }
}
export function inside(zones,x,z){
 return zones.some(([a,b,c,d,r])=>{
  const dx=c-a,dz=d-b
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
  return Math.hypot(x-a-t*dx,z-b-t*dz)<=r
 })
}
export const gem={height:26/16,forward:8.75/16}
// One continuous ribbon per lane.
export function emitSpell({key,hits},zones,tick,emit){
 if(!hits.includes(tick))return
 const distance=zones[0][1]
 if(key==='pulse')return emit(key,0,0,1.4)
 if(key==='echo')return emit(key,0,distance,1.75)
 if(key==='stasis'){
  if(tick===hits[0])emit(key,0,distance,1.65)
  return
 }
 const cross=key==='cross'
 if(cross)emit(key,0,distance,1.6)
 for(const [a,start,x,z] of zones){
  const b=cross?start:gem.forward
  const len=Math.hypot(x-a,z-b)
  const ray=key==='trident'?'fork':'ray'
  emit(ray,(a+x)/2,(b+z)/2,cross?.45:gem.height,(x-a)/len,(z-b)/len,len/2)
  if(!cross)emit(key,x,z,gem.height)
 }
}
