// Bodywork shared by the vault racers: tires, hidden effects, the engine bay with its cover and the seat.
import {sides} from '../kit.mjs'
export const side=s=>s>0?'l':'r'

// A tire is two crossed ink boxes with a bronze hub and a gold cap on the outer side.
export function tire(j,b,name,x,y,z,r,w,s,parent){
 j(name,x,y,z,parent)
 b('ink',x,y,z,w,2*r,2*r-2)
 b('ink',x,y,z,w,2*r-2,2*r)
 if(s){
  b('bronze',x+s*(w/2+.5),y,z,1,2*r-3,2*r-3)
  b('gold',x+s*(w/2+1.5),y,z,1,1,1)
 }else b('bronze',x,y,z,w+1,2*r-3,2*r-3)
}
// Smoke, teal sparks and starlight flares wait inside the rear tires until a drift or slide.
// Stage one sparks are teal, stage two flares are copper. Both fit inside the tire core at rest.
export function effects(j,b,x,y,z,wide=3){
 for(const s of sides){
  const n=side(s),X=s*x
  for(const i of ['','2']){j('smoke_'+n+i,X,y,z,'heart');b('ivory',X,y,z,2,2,2)}
  j('spark_'+n,X,y,z,'heart');b('teal',X,y,z,wide,1,2)
  j('flare_'+n,X,y,z,'heart');b('copper',X,y,z,wide,1,wide);b('star',X,y+.2,z,1,1,1)
 }
}
// The engine bay hides the booster nozzle with its flame, the nitro canisters with fins and jets
// and the item orb. Everything sits inside the engine block at rest.
export function bay(j,b,K,{y,back,center,nozzle,tankX,tankY,fin=1.5}){
 const zb=back-.5-nozzle/2,start=zb-nozzle/2+1
 j('booster',0,y,zb,'body')
 b('bronze',0,y,zb,nozzle,nozzle,nozzle)
 b('gold',0,y,zb+nozzle/2-.5,nozzle+1,nozzle+1,1)
 b('ink',0,y,zb+nozzle/2-.2,nozzle-2,nozzle-2,1)
 j('flame',0,y,start,'booster')
 b('star',0,y,start+.5,2,2,1)
 b('jade',0,y,start+1.5,2,2,1)
 if(nozzle>3)b('teal',0,y,start+2.5,1,1,1)
 for(const s of sides){
  const n=side(s),x=s*tankX,z=back-.5-2
  j('tank_'+n,x,tankY,z,'body')
  b('ivory',x,tankY,z,2,2,4)
  b('gold',x,tankY,z+1.5,2,2,1)
  j('fin_'+n,x+s*1,tankY+1,z,'tank_'+n)
  b('enamel',x+s*fin,tankY,z-.5,1,2,3)
  j('jet_'+n,x,tankY,z-1,'tank_'+n)
  b('jade',x,tankY,z,1,1,2)
 }
 j('orb',0,y+1,center,'body')
 b('star',0,y+1,center,2,2,2)
}
// An engine cover with an open slot above each canister and a hinged hatch between the slots.
// The hatch is hinged at its rear edge. Slots run from tankX - 1 to tankX + 2.
export function cover(j,b,{y,width,front,back,tankX}){
 const hatch=2*(tankX-1),outer=width/2-tankX-2,depth=back-front
 for(const s of sides){
  b('bronze',s*(width/2-outer/2),y,(front+back)/2,outer,1,depth)
  b('bronze',s*(tankX+.5),y,front+.5,3,1,1)
 }
 b('bronze',0,y,front+1,hatch,1,2)
 j('hatch',0,y+.5,back,'body')
 b('gold',0,y,(front+2+back)/2,hatch,1,depth-2)
 b('ivory',0,y+.6,back-1.5,1,1,1)
}
export function frontWheels(j,b,K,x,z){
 for(const s of sides){
  const n=side(s)
  j('hub_f'+n,s*x,3,z,'heart')
  tire(j,b,'wheel_f'+n,s*x,3,z,3,3,s,'hub_f'+n)
  K.wheels.push({bone:'wheel_f'+n,r:3})
 }
}
export function rearWheels(j,b,K,x,z){
 for(const s of sides){
  const n=side(s)
  tire(j,b,'wheel_r'+n,s*x,4,z,4,4,s,'heart')
  K.wheels.push({bone:'wheel_r'+n,r:4})
 }
}
export function bench(b,z,width=6){
 b('robe',0,5.5,z,width,1,6)
 b('ivory',0,8.5,z+3.5,width,6,1)
 b('gold',0,11.8,z+3.5,width-2,1,1)
}
