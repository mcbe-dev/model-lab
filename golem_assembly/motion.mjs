import {clips} from './rigs/kit.mjs'
import {levels} from './paint.mjs'
export const animate=p=>clips(p)
// Seconds the light takes to go out or to come back. The client keeps the same clock in v.dim.
export const fade=1
const last=levels.length-1,index=v=>Math.round(Math.min(1,Math.max(0,v))*last)
export function levelAt(clip,t){
 if(clip==='sleep')return last
 if(clip==='settle'||clip==='death')return index(t/fade)
 if(clip==='wake')return index(1-t/fade)
 return 0
}
