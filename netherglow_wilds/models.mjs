// The creatures of the Netherglow Wilds in catalog order. Bodies, clips and strike times live in rigs/<id>.mjs,
// the numbers of the fight live here.
import {rig} from './rigs/kit.mjs'
const pool=(item,min,max,chance=1)=>({rolls:1,entries:[{type:'item',name:item,weight:1,functions:[{function:'set_count',count:{min,max}}]}],...chance<1?{conditions:[{condition:'random_chance',chance}]}:{}})
const stats={
 // burn is the fire damage that follows a bite, rest the blocks it naps on.
 foxhound:{combat:{health:24,damage:4,burn:2,speed:.3,reach:1.5},rest:['minecraft:magma'],
  loot:[pool('minecraft:glowstone_dust',0,2),pool('minecraft:leather',0,1),pool('minecraft:coal',1,1,.25)]}
}
export const products=[]
for(const [id,numbers] of Object.entries(stats)){
 const {default:def}=await import('./rigs/'+id+'.mjs')
 products.push(Object.assign(rig(def),numbers))
}
