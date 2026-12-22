// Moves shared by the vault machines.
import {TAU} from '../kit.mjs'
const {sin}=Math

export const bob=(u,phase=0,cycles=1)=>sin(TAU*(cycles*u+phase))
// Starmotes fall from a machine and shrink away, one after another.
export function motes(q,u,names,{cycles=1,fall=9,drift=[0,0]}){
 names.forEach((name,i)=>{
  const t=(u*cycles+i/names.length)%1,k=1-t
  q.move(name,drift[0]*t,-fall*t,drift[1]*t)
  q.size(name,k,k,k)
 })
}
// Starmotes return inside the case so the falling body, not a mote, meets the floor.
export const tuck=(p,names,y)=>names.forEach(n=>p.move(n,0,y,0))
