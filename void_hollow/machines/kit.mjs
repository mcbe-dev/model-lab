// Shared parts and motion curves for the garden machines.
//
// Signs in a pose match the game. Positive X rotation tips the front down and negative X tips
// it up. Positive Y turns the machine to its right, which is -X. Positive Z leans its top to
// the left, which is +X. Moving forward is negative Z.
export {side} from '../../_build/sides.mjs'
export {sides,turn,tire,finish} from '../parts.mjs'
import {sides} from '../parts.mjs'
export * from '../curves.mjs'
import {sin,PI,clamp} from '../curves.mjs'
export const recoil=u=>sin(PI*clamp(u/.5))*(1-clamp(u/.5))*2.2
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
