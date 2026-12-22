// Shared parts for the racing karts.
import {sides,turn,tire,finish} from '../parts.mjs'
export {sides,turn,tire,finish}
export const karts=[]
export const name=s=>s<0?'r':'l'
export function kart(id,description,lore,spec){
 const bones=[],housing=new Set()
 const k={id,title:id.split('_').map(x=>x[0].toUpperCase()+x.slice(1)).join(' '),description,lore,bones,housing,kart:true,mob:true,feel:{},loose:{},shocks:[],...spec}
 karts.push(k)
 // Every bone after the root names its parent. Cubes return themselves so a
 // housing that hides a deployable part can be marked.
 k.bone=(bone,parent,x,y,z)=>{
  const cubes=[]
  bones.push({name:bone,...(parent?{parent}:{}),pivot:[x,y,z],cubes})
  return (x,y,z,w,h,d,paint='rock')=>{
   const cube=typeof x==='object'?x:{origin:[x-w/2,y,z-d/2],size:[w,h,d],paint}
   cubes.push(cube)
   return cube
  }
 }
 k.mark=cube=>{housing.add(cube);return cube}
 return k
}
// The headlight eye sits in front of a face at depth f, framed by a basalt bezel.
// Ivory only caps the four corners.
export function headlight(add,y,f,w,h){
 add(0,y,f-.5,w,h,1,'lamp')
 add(0,y+h,f-1,w+2,1,2,'rock')
 add(0,y-1,f-1,w+2,1,2,'rock')
 for(const s of sides){
  add(s*(w/2+.5),y,f-1,1,h,2,'rock')
  for(const t of [y-1,y+h])add(s*(w/2+.5),t,f-2.5,1,1,1,'ivory')
 }
}
// Two axles with four wheels. An axle bone drops in the air and takes its wheels along. Each
// wheel turns on a knuckle that steers and splays, so the wheel bone itself only rolls.
// The function returns the front and the rear axle, so a kart can bolt arms onto them.
export function wheels(k,{bar=[2,2],paint='steel',...style}={}){
 const {bone}=k,axles={}
 for(const [end,knuckle,[x,y,z,r,w]] of [['f','steer_',k.wheels.front],['r','hub_',k.wheels.rear]]){
  const add=axles[end]=bone('axle_'+end,'root',0,y,z)
  // The bar ends at the inner boss of each wheel.
  if(bar)add(0,y-bar[0]/2,z,2*x-w-2,bar[0],bar[1],paint)
  for(const s of sides){
   bone(knuckle+name(s),'axle_'+end,s*x,y,z)
   tire(bone('wheel_'+end+name(s),knuckle+name(s),s*x,y,z),s*x,y,z,r,w,style)
  }
 }
 return axles
}
// A coil spring that stands on an axle at the height y and carries the frame at y + h.
// follow.mjs shortens and tilts it with the frame above it.
export function shock(k,id,x,y,z,h,{w=2,on='body',parent='root',axle=z<0?'axle_f':'axle_r',paint='spring'}={}){
 k.bone('shock_'+id,parent,x,y,z)(x,y,z,w,h,w,paint)
 k.shocks.push({bone:'shock_'+id,on,axle,x,y,z,h})
}
// A steering wheel facing the seat, turning about the column.
export function helm(k,y,z,r=3){
 const add=k.bone('helm','body',0,y,z)
 add(0,y+r-1,z,2*r,1,1,'rock')
 add(0,y-r,z,2*r,1,1,'rock')
 for(const s of sides)add(s*(r+.5),y-r,z,1,2*r,1,'rock')
 add(0,y-1,z,2,2,1,'crystal')
}
// A flywheel in the YZ plane for the side of an engine.
export function flywheel(add,x,y,z,span){
 add(x,y-2,z,1,4,4,'enamel')
 add(x+.5,y-span/2,z,1,span,2,'blade')
 add(x+.5,y-1,z,1,2,span,'blade')
 add(x+1.5,y-1,z,1,2,2,'crystal')
}
// The engine fan: a basalt cross with ivory tips over an enamel hub.
export function fan(add,x,y,z,span){
 add(x,y,z,4,1,4,'enamel')
 add(x,y+.5,z,span,1,2,'blade')
 add(x,y+.5,z,2,1,span,'blade')
 add(x,y+1.5,z,2,1,2,'crystal')
}
// A dark opening with a steel lip on the face at depth f. The booster slides out through it.
export function port(add,x,y,f,w,h){
 add(x,y-h/2,f,w,h,1,'bore')
 for(const t of [y-h/2-1,y+h/2])add(x,t,f+.5,w+2,1,2,'steel')
 for(const s of sides)add(x+s*(w/2+.5),y-h/2,f+.5,1,h,2,'steel')
}
// Shared effect rig. Each part rests inside a housing and only leaves it during its clip.
export function effects(k,a){
 const {bone}=k
 // Hidden booster in the engine bay: a steel sleeve, an enamel collar and a threaded nozzle
 // with a hot core. Locator particles draw the flame.
 const [bx,by,bz]=a.booster
 const boost=bone('booster','body',bx,by,bz)
 boost(bx,by-2,bz-3.5,5,4,4,'steel')
 boost(bx,by-2.5,bz-1.5,6,5,2,'enamel')
 boost(bx,by-2,bz,4,4,1,'auger')
 boost(bx,by-1,bz+.25,2,2,1,'flame')
 // The parked insert keeps the flame bone of earlier versions.
 bone('flame_b','booster',bx,by,bz-4)(bx,by-1,bz-3.5,2,2,2,'pink')
 // Two nitro canisters wait inside the side pods. They rise, then push their nozzles back.
 for(const s of sides){
  const [nx,ny,nz]=a.nitro,x=s*nx
  // A piston rod follows a canister that climbs straight up, so it never floats free of the pod.
  if(a.rod)bone('nitro_rod_'+name(s),'body',x,ny,nz)(x,ny-2,nz,1,4,1,'pipe')
  const tank=bone('nitro_'+name(s),'body',x,ny,nz)
  tank(x,ny-1.5,nz-1,2,3,6,'enamel')
  const tip=bone('nitro_tip_'+name(s),'nitro_'+name(s),x,ny,nz+2.5)
  tip(x,ny-1,nz+3,2,2,1,'steel')
  const fire=bone('flame_'+name(s),'nitro_tip_'+name(s),x,ny,nz-2)
  fire(x,ny-.5,nz-1,1,1,2,'flame')
 }
 // Item launcher: a hatch over the nose and a crystal orb inside it.
 const [hx,hy,hz,hw,hd]=a.hatch
 bone('hatch',a.front??'body',hx,hy,hz+hd/2)(hx,hy,hz,hw,1,hd,'plate')
 const [ox,oy,oz]=a.orb,size=a.orbSize??2
 bone('orb',a.front??'body',ox,oy+size/2,oz)(ox,oy,oz,size,size,size,'crystal')
 // Finish flag folded inside the seat back: a telescopic pole and a banner in two leaves.
 const [fx,fy,fz]=a.flag,mast=a.mast??8,[cw,ct,ch]=a.cloth??[4,3,5]
 bone('flag','body',fx,fy,fz)(fx,fy,fz,1,mast-1,1,'pipe')
 bone('flag_pole','flag',fx,fy,fz)(fx,fy,fz,1,mast,1,'rock')
 bone('cloth','flag_pole',fx+.5,fy+mast-ch/2,fz)(fx+.5+cw/2,fy+mast-ch,fz,cw,ch,1,'checker')
 bone('cloth_tip','cloth',fx+.5+cw,fy+mast-ch/2,fz)(fx+.5+cw+ct/2,fy+mast-ch,fz,ct,ch,1,'checker')
 // Particle locators are attached in kart-thrust.mjs; no smoke or debris boxes.
 k.anchor=a
}
