// Bodywork shared by the vault racers: round tires with their hidden effects, the steering wheel and the engine bay with its roof hatch.
import {sides} from '../kit.mjs'
const {sin,cos,PI}=Math
export const side=s=>s>0?'l':'r'

// A round tire: two crossed bars at full width and two diagonal ones a step narrower, so the tread steps
// like lugs and no side faces meet. The first bar is the core that hides the tire effects.
// Each racer draws its own rim(b,X,y,z,s,r) on the outer face. X is the face plane.
function wheel(j,b,K,{name,x,z,r,w,s,parent,rim}){
 const bar=r>3?3:2
 j(name,x,r,z,parent)
 b('ink',x,r,z,w,2*r,bar)
 b('ink',x,r,z,w,bar,2*r)
 for(const a of [-45,45])b('ink',x,r,z,w-1,2*r,bar,0,a)
 rim(b,x+s*w/2,r,z,s,r)
 // A plain bearing closes the inner face where the axle ends.
 b('bronze',x-s*w/2,r,z,1,bar+1,bar+1)
 K.wheels.push({bone:name,r})
}
// Front wheels steer on hub bones. Rear wheels hang on the heart like the axles, below the sprung body.
export function axle(j,b,K,{front=false,x,z,r,w,rim}){
 if(front)K.front={x,z,r,w}
 for(const s of sides){
  const n=side(s),hub='hub_f'+n
  if(front)j(hub,s*x,r,z,'heart')
  wheel(j,b,K,{name:(front?'wheel_f':'wheel_r')+n,x:s*x,z,r,w,s,parent:front?hub:'heart',rim})
 }
}
// Turn an offset about X like a cube with the same pitch.
const tip=(dy,dz,pitch)=>[dy*cos(pitch*PI/180)-dz*sin(pitch*PI/180),dy*sin(pitch*PI/180)+dz*cos(pitch*PI/180)]
// A steering wheel of six by six: an open rim with cut corners, one spoke and a lit hub on a column.
// The rim leans away from the driver by the tilt. K.tilt lets the clips turn it about its own column.
export function helm(j,b,K,{y,z,tilt=24,rim='gold',spoke='bronze',hub='jade',column=3}){
 K.tilt=tilt
 j('helm',0,y,z,'body')
 const at=(paint,dx,dy,dz,w,h,d)=>{
  const [Y,Z]=tip(dy,dz,-tilt)
  b(paint,dx,y+Y,z+Z,w,h,d,0,-tilt)
 }
 for(const s of sides){
  at(rim,0,s*2.5,0,4,1,1)
  at(rim,s*2.5,0,-.3,1,4,1)
 }
 at(spoke,0,0,.3,4,1,1)
 at(hub,0,0,.6,2,2,1)
 if(column)at('ink',0,-.3,-column/2-.4,1,1,column)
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
// The engine bay. The booster, both canisters and the item orb rest inside the solid engine block:
// a telescoping bell on the center line, canisters under the roof slots and the orb below the hatch.
export function bay(j,b,K,{y,back,center,bell=4,tankX,tankY,tank=5,orbY=y+1}){
 const zb=back-.5-bell/2,start=zb-bell/2+1
 j('booster',0,y,zb,'body')
 b('bronze',0,y,zb,bell,bell,bell)
 b('gold',0,y,zb+bell/2-.5,bell+1,bell+1,1)
 b('ink',0,y,zb+bell/2-.2,bell-2,bell-2,1)
 j('flame',0,y,start,'booster')
 b('star',0,y,start+.5,2,2,1)
 b('jade',0,y,start+1.5,2,2,1)
 if(bell>3)b('teal',0,y,start+2.5,1,1,1)
 for(const s of sides){
  const n=side(s),x=s*tankX,z=back-.6-tank/2
  j('tank_'+n,x,tankY,z,'body')
  b('ivory',x,tankY,z,2,2,tank)
  b('gold',x,tankY,z+tank/2-1,2,2,1)
  j('fin_'+n,x+s*.9,tankY+.9,z,'tank_'+n)
  b('enamel',x+s*1.2,tankY,z-.5,1,2,3)
  j('jet_'+n,x,tankY,z-1,'tank_'+n)
  b('jade',x,tankY,z,1,1,2)
 }
 j('orb',0,orbY,center,'body')
 b('star',0,orbY,center,2,2,2)
}
// An engine roof with an open slot above each canister and a hinged hatch between the slots.
// The hatch is hinged at its rear edge. Slots run from tankX - 1 to tankX + 2.
export function roof(j,b,{y,width,front,back,tankX,plate='bronze',lid='gold'}){
 const hatch=2*(tankX-1),outer=width/2-tankX-2,depth=back-front
 for(const s of sides){
  b(plate,s*(width/2-outer/2),y,(front+back)/2,outer,1,depth)
  b(plate,s*(tankX+.5),y,front+.5,3,1,1)
 }
 b(plate,0,y,front+1,hatch,1,2)
 j('hatch',0,y+.5,back,'body')
 b(lid,0,y,(front+2+back)/2,hatch,1,depth-2)
 b('ivory',0,y+.6,back-1.5,1,1,1)
}
