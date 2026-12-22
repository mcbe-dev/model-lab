// Shared parts and motion curves for the garden machines.
//
// Signs in a pose match the game. Positive X rotation tips the front down and negative X tips
// it up. Positive Y turns the machine to its right, which is -X. Positive Z leans its top to
// the left, which is +X. Moving forward is negative Z.
export {side} from '../../_build/sides.mjs'
export {sides,turn,tire,finish} from '../parts.mjs'
import {sides} from '../parts.mjs'
export const {sin,cos,PI,min,max,abs,exp}=Math
export const tau=2*PI
export const clamp=x=>min(1,max(0,x))
export const smooth=x=>clamp(x)**2*(3-2*clamp(x))
// Rise over a..b, stay, fall over c..d.
export const hold=(u,a,b,c,d)=>smooth((u-a)/(b-a))*(1-smooth((u-c)/(d-c)))
export const bump=(u,at,width)=>max(0,1-((u-at)/width)**2)
// A whole number of cycles per loop, so the first and last frame match.
export const wave=(u,phase=0,cycles=1)=>sin(tau*(cycles*u+phase))
export const recoil=u=>sin(PI*clamp(u/.5))*(1-clamp(u/.5))*2.2
// A damped swing that starts at the moment of an impact. Fade it out before a clip ends.
export const ring=(u,at,cycles=3,damp=5)=>u<=at?0:sin(tau*cycles*(u-at))*exp(-damp*(u-at))
export const fade=(u,lead=.12)=>1-smooth((u-1+lead)/lead)
// The same curve a little later, for parts that follow the frame. Loops wrap around.
export const late=(curve,u,lag)=>curve(max(0,u-lag))
export const lateLoop=(curve,u,lag)=>curve((u-lag+1)%1)
// Degrees a wheel of radius r turns while its axle moves by z. Forward is negative Z.
export const roll=(z,r)=>-z/r*180/PI
// The eye sits one pixel behind a basalt bezel on a face at depth f.
export function window(add,y,f){
 add(0,y,f-.5,10,10,1,'iris')
 add(0,y+10,f-1,14,2,2,'rock')
 add(0,y-2,f-1,14,2,2,'rock')
 for(const s of sides){
  add(s*6,y,f-1,2,10,2,'rock')
  // Ivory only caps the four corners.
  for(const t of [y-2,y+10])add(s*6,t,f-2.5,2,2,1,'ivory')
 }
}
