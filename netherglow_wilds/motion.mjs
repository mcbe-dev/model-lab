import {clips} from './rigs/kit.mjs'
import {levels} from './paint.mjs'
export const flame='minecraft:basic_flame_particle'
// The tail never goes out. Each clip drops a small flame at the tip on its own beat.
const beat={idle:.6,walk:.4,run:.3,attack:.3,settle:.5,sleep:1,wake:.5,hit:.4,death:.6}
export function animate(p){
 const own=clips(p)
 for(const action of p.actions){
  const clip=own['animation.modelling.'+p.id+'.'+action],events={}
  for(let t=.05;t<clip.animation_length-.02;t+=beat[action])events[t.toFixed(2)]=[{effect:'tail_flame',locator:'tail_fire'}]
  clip.particle_effects=events
 }
 return own
}
// Seconds the mane takes to burn down or flare up. The client keeps the same clock in v.dim.
export const fade=1.2
const last=levels.length-1,index=v=>Math.round(Math.min(1,Math.max(0,v))*last)
export function levelAt(clip,t,length){
 if(clip==='sleep')return last
 if(clip==='settle'||clip==='death')return index(t/fade)
 if(clip==='wake')return index(1-t/fade)
 return 0
}
export function sentences(p){
 const list=['attack','settle','sleep','wake','death'].map(clip=>[clip,p.notes?.[clip]])
 for(const [clip,text] of list)if(!text)throw Error(p.id+' needs a note for '+clip)
 return Object.fromEntries(list)
}
