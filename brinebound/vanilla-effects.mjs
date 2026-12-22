// The resource pack references stock Bedrock emitters. The GIF sampler is an offline visual approximation.
export const stockAliases={smoke:'minecraft:balloon_gas_particle',grit:'minecraft:balloon_gas_particle',spark:'minecraft:electric_spark_particle',water_drop:'minecraft:water_splash_particle',water_bubble:'minecraft:basic_bubble_particle'}
const octants=['pipe_a','pipe_b']
export function stockEvents(p,clip){
 const events={}
 const burst=(times,effect,points)=>{
  const direction=effect==='spark'?[.22,.35,.30]:[0,1,0]
  const pre_effect_script=direction.map((value,i)=>'variable.direction.'+'xyz'[i]+' = '+value+';').join(' ')
  for(const t of times)for(const locator of points)(events[t.toFixed(2)]??=[]).push({effect,locator,pre_effect_script})
 }
 if(p.kart){
  const pipes=p.kart.exhaust.map((_,i)=>octants[i]),k=p.kart
  const tires=k.rear.map((_,i)=>'tire_dust_'+i)
  const ex=times=>burst(times,'smoke',pipes)
  if(clip==='start')ex([.30,.92,1.52])
  if(clip==='drive')ex([.18,.68])
  if(clip==='reverse')ex([.32])
  if(clip==='accel')ex([.16,.71,1.35])
  if(clip==='show')ex([.42,.78,1.15,1.55])
  if(clip==='finish')ex([.74,1.23])
  if(clip==='death'){ex([.2,.5]);burst([.88,1.13,1.38],'smoke',['engine_well'])}
  if(clip==='drift_sparks'){
   burst([.17,.49,.83,1.16,1.48,1.81,2.14,2.48,2.67,2.92],'grit',tires)
   burst([1.12,1.58,1.96,2.24,2.58,2.84],'spark',tires)
  }
 }else if(p.stockEmitter){
  const times=p.stockEmitter.times?.[clip]??(clip==='idle'?[.40,1.45,2.23]:clip==='walk'?[.20,.69]:clip===p.action?[.28,.59,.94,1.18]:clip==='death'&&p.id==='paddle_tug'?[.18,.45]:[])
  burst(times,p.stockEmitter.effect,['outlet'])
 }
 return events
}
export function stockLocators(p){
 if(!p.kart)return p.stockEmitter?{[p.stockEmitter.bone??'body']:{outlet:p.stockEmitter.point}}:{}
 const {exhaust,rear,booster}=p.kart
 return {chassis:{...Object.fromEntries(exhaust.map((v,i)=>[octants[i],v])),engine_well:[booster.x,booster.top+1,booster.z],
 ...Object.fromEntries(rear.map((w,i)=>['tire_dust_'+i,[w.x,.65,w.z+w.r*.28]]))}}
}
const tuft=[
 ['00000000','00011000','00111100','01111110','01111110','00111100','00011000','00000000'],
 ['00011000','00111100','01111110','11111111','11111110','01111110','00111000','00000000'],
 ['00001100','00101110','01111110','11111111','11111111','01111110','00110100','00000000'],
 ['00001000','00101100','01011110','11111111','11111010','01011100','00110100','00000000'],
 ['00000000','00101100','01001010','10111101','11110010','01011000','00100100','00000000'],
 ['00000000','00100100','01000010','10011000','01100100','01001000','00100000','00000000']]
const ring=['00000000','00011000','00100100','01000010','01000010','00100100','00011000','00000000']
const splash=['00000000','00001000','00011000','00111010','00011100','00111010','00010100','00000000']
export const stockAlpha=(kind,u,v,frame)=>{
 if(u<0||v<0||u>=1||v>=1)return 0
 return +(kind==='smoke'||kind==='grit'?tuft[frame]:kind==='water_drop'||kind==='spark'?splash:ring)[Math.floor(v*8)][Math.floor(u*8)]
}
export function previewStock(events,time,origin,loop=0){
 const out=[]
 for(const [key,items] of Object.entries(events??{}))for(const [i,e] of items.entries()){
  if(!Object.hasOwn(stockAliases,e.effect))continue
  const spawn=Number(key),age=time-spawn
  const life=e.effect==='smoke'||e.effect==='grit'?.75+.15*((i+Math.round(spawn*100))%5)/4:e.effect==='spark'?.20:e.effect==='water_bubble'?.63:.38
  for(const dt of loop?[age,age+loop]:[age]){
   if(dt<0||dt>=life)continue
   const xyz=origin(e.locator,spawn)?.[0]?.slice()
   if(!xyz)continue
   const u=dt/life,dry=e.effect==='smoke'||e.effect==='grit'
   xyz[0]+=dt*(i%2===0?1.5:-1.4);xyz[1]+=dt*(e.effect==='water_drop'?-11:e.effect==='grit'?2:dry?6:13)
   xyz[2]+=dt*(dry?3:1)
   const shade=188+i%5*9
   out.push({xyz,forward:[1,0,0],stretch:1,screenFacing:true,stock:e.effect,frame:Math.min(5,Math.floor(u*6)),
    rgb:dry?[shade,shade,shade]:e.effect==='spark'?[250,232,248]:[149,218,230],alpha:dry?1-.60*Math.max(0,2*u-1):1-u**3,radius:dry?1.4+u*1.0:e.effect==='spark'?.9:1.15+u*.5})
  }
 }
 return out
}
