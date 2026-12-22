// Bodywork for the vault racers: round tires, the steering wheel, the engine bay with its rear gates and roof hatch, and the seat.
import {sides} from '../kit.mjs'
import {side} from './parts.mjs'
export {side,effects} from './parts.mjs'
const {sin,cos,PI}=Math

// A round tire: two crossed bars at full width and two diagonal ones a step narrower, so the tread steps
// like lugs and no side faces meet. The first bar is the core that hides the tire effects.
// The rim is drawn on the outer face, or on both faces when the wheel has no side. X is the face plane.
export function wheel(j,b,K,{name,x,z,r,w,s=0,parent='heart',rim=rims.disc}){
 const bar=r>3?3:2
 j(name,x,r,z,parent)
 b('ink',x,r,z,w,2*r,bar)
 b('ink',x,r,z,w,bar,2*r)
 for(const a of [-45,45])b('ink',x,r,z,w-1,2*r,bar,0,a)
 for(const f of s?[s]:sides)rim(b,x+f*w/2,r,z,f,r)
 // A plain bearing closes the inner face where the axle ends.
 if(s)b('bronze',x-s*w/2,r,z,1,bar+1,bar+1)
 K.wheels.push({bone:name,r})
}
// Rims sit half inside the tire. Each one has a mark away from the hub, so a turning wheel reads as turning.
export const rims={
 // A brass plate with a lit hub.
 disc(b,X,y,z,s,r){
  b('bronze',X,y,z,1,2*r-3,2*r-3)
  b('gold',X+s*.5,y,z,1,r-1,1)
  b('jade',X+s*.8,y,z,1,1,1)
 },
 // Five spokes on a pale ring.
 spokes(b,X,y,z,s,r){
  b('ivory',X,y,z,1,2*r-3,2*r-3)
  b('gold',X+s*.4,y,z,1,2*r-3,1)
  b('gold',X+s*.7,y,z,1,1,2*r-3)
  b('bronze',X+s,y,z,1,2,2)
 },
 // A toothed gear with a pin off its center.
 gear(b,X,y,z,s,r){
  b('gold',X,y,z,1,2*r-3,r>3?3:2)
  b('gold',X-s*.3,y,z,1,r>3?3:2,2*r-3)
  b('bronze',X+s*.5,y,z,1,2,2)
  b('ink',X+s*.5,y+r/2-.2,z,1,1,1)
 },
 // A planet pin that circles a glowing hub.
 orbit(b,X,y,z,s,r){
  b('bronze',X,y,z,1,2*r-3,2*r-3)
  b('jade',X+s*.6,y,z,1,2,2)
  b('gold',X+s*.6,y+r/2,z,1,1,1)
 }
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
// The rear gates: a brass frame on the engine wall with two doors that swing out before the booster slides through.
// Back is the wall plane. The opening is a square of the given size.
export function gates(j,b,K,{y,back,open=6,frame='bronze',door='enamel',swing=112}){
 K.gate={axis:'yaw',swing}
 const half=open/2
 j('stern',0,y,back,'body')
 b(frame,0,y+half+.2,back+.3,open+2,1,1)
 b(frame,0,y-half-.2,back+.3,open+2,1,1)
 for(const s of sides)b(frame,s*(half+.5),y,back+.05,1,open,1)
 for(const s of sides){
  j('gate_'+side(s),s*half,y,back+.9,'body')
  b(door,s*half/2,y,back+.6,half,open,1)
  b('ivory',s*(half-1),y+half-1.2,back+.9,1,1,1)
  b('gold',s*.8,y,back+1,1,2,1)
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
// A bucket seat with side bolsters and a rolled top edge. The cushion top is the driver's seat height.
export function bucket(b,{y=5.5,z,width=6,back=6,cloth='robe',shell='ivory',trim='gold'}){
 b(cloth,0,y,z,width,1,6)
 b(shell,0,y+back/2,z+3.5,width,back,1)
 b(cloth,0,y+back/2,z+3,width-2,back-2,1)
 b(trim,0,y+back+.3,z+3.5,width-2,1,1)
 for(const s of sides)b(shell,s*(width/2+.2),y+.8,z+.5,1,2,5)
}
