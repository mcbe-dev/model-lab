import {clips} from './rigs/kit.mjs'
export const dustParticle='minecraft:falling_dust_sand_particle'
// Dust rises under both fists of the boss just before, at and after the slam.
const impactDust=at=>Object.fromEntries([-.05,0,.1].map(lag=>[(at+lag).toFixed(2),['right','left'].map(side=>({effect:'fist_dust',locator:'fist_dust_'+side}))]))
export function animate(p){
 const own=clips(p)
 if(p.boss)own['animation.modelling.'+p.id+'.attack'].particle_effects=impactDust(p.strike*p.lengths.attack)
 return own
}
// README sentences about the attacks and the death, by clip.
export function sentences(p){
 const list=['attack',...p.boss?['summon']:[],'death'].map(clip=>[clip,p.notes?.[clip]])
 for(const [clip,text] of list)if(!text)throw Error(p.id+' needs a note for '+clip)
 return Object.fromEntries(list)
}
