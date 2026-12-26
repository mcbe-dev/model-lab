// The creatures of the Netherglow Wilds in catalog order. Bodies, clips and strike times live in rigs/<id>.mjs,
// the numbers of the fight live here.
import {rig} from './rigs/kit.mjs'
const pool=(item,min,max,chance=1)=>({rolls:1,entries:[{type:'item',name:item,weight:1,functions:[{function:'set_count',count:{min,max}}]}],...chance<1?{conditions:[{condition:'random_chance',chance}]}:{}})
const stats={
 // burn is the fire damage that follows a hit, rest the blocks it naps on.
 foxhound:{combat:{health:24,damage:4,burn:2,speed:.3,reach:1.5},rest:['minecraft:magma'],
  loot:[pool('minecraft:glowstone_dust',0,2),pool('minecraft:leather',0,1),pool('minecraft:coal',1,1,.25)]},
 glowcore_golem:{combat:{health:60,damage:9,burn:2,speed:.2,reach:1.8},rest:['minecraft:magma'],
  loot:[pool('minecraft:glowstone_dust',2,4),pool('minecraft:blackstone',1,3)]},
 coil_hermit:{combat:{health:20,damage:5,burn:1,speed:.26,reach:1.6},rest:['minecraft:magma'],
  loot:[pool('minecraft:magma_cream',0,1),pool('minecraft:blackstone',1,1)]},
 ember_gnasher:{combat:{health:18,damage:5,burn:3,speed:.32,reach:1.6},rest:['minecraft:magma'],
  loot:[pool('minecraft:bone',0,2),pool('minecraft:coal',0,1)]},
 cinder_wraith:{combat:{health:26,damage:6,burn:3,speed:.27,reach:1.8},rest:['minecraft:magma'],
  loot:[pool('minecraft:blaze_powder',0,1),pool('minecraft:netherrack',1,2)]},
 caldera_tortoise:{combat:{health:50,damage:7,burn:3,speed:.18,reach:1.7},rest:['minecraft:magma'],
  loot:[pool('minecraft:basalt',1,3),pool('minecraft:magma_cream',0,2)]},
 glowfuse_creeper:{combat:{health:22,damage:6,burn:1,speed:.24,reach:1.6},rest:['minecraft:magma'],
  loot:[pool('minecraft:gunpowder',0,2),pool('minecraft:glowstone_dust',0,2)]},
 slagfin_shark:{combat:{health:28,damage:7,burn:1,speed:.34,reach:1.7},rest:['minecraft:magma'],
  loot:[pool('minecraft:blackstone',1,2),pool('minecraft:magma_cream',0,1)]},
 emberhorn_ram:{combat:{health:30,damage:7,burn:1,speed:.28,reach:1.6},rest:['minecraft:magma'],
  loot:[pool('minecraft:leather',0,2),pool('minecraft:blackstone',1,2)]},
 blister_toad:{combat:{health:24,damage:5,burn:3,speed:.24,reach:1.8},rest:['minecraft:magma'],
  loot:[pool('minecraft:magma_cream',1,2)]},
 slagclaw_crab:{combat:{health:40,damage:8,burn:2,speed:.22,reach:1.7},rest:['minecraft:magma'],
  loot:[pool('minecraft:blackstone',1,2),pool('minecraft:gold_nugget',0,4)]},
 ashcrest_strutter:{combat:{health:18,damage:4,burn:1,speed:.32,reach:1.6},rest:['minecraft:magma'],
  loot:[pool('minecraft:feather',1,3),pool('minecraft:blaze_powder',0,1,.5)]},
 kiln_imp:{combat:{health:26,damage:6,burn:3,speed:.28,reach:1.6},rest:['minecraft:magma'],
  loot:[pool('minecraft:coal',0,2),pool('minecraft:gold_nugget',0,3)]},
 fissure_worm:{combat:{health:44,damage:8,burn:2,speed:.22,reach:1.9},rest:['minecraft:magma'],
  loot:[pool('minecraft:blackstone',1,3),pool('minecraft:bone',0,2)]},
 glowcap_shambler:{combat:{health:32,damage:6,burn:1,speed:.2,reach:1.7},rest:['minecraft:magma'],
  loot:[pool('minecraft:crimson_fungus',1,2),pool('minecraft:glowstone_dust',1,3)]},
 kiln_beetle:{combat:{health:28,damage:6,burn:2,speed:.26,reach:1.7},rest:['minecraft:magma'],
  loot:[pool('minecraft:charcoal',1,2),pool('minecraft:blackstone',0,1)]},
 cinderbell_jelly:{combat:{health:20,damage:5,burn:2,speed:.2,reach:1.8},rest:['minecraft:magma'],
  loot:[pool('minecraft:glowstone_dust',1,3)]},
 glowdust_moth:{combat:{health:16,damage:4,burn:2,speed:.28,reach:1.8},rest:['minecraft:magma'],
  loot:[pool('minecraft:glowstone_dust',1,2),pool('minecraft:string',0,2)]}
}
export const products=[]
for(const [id,numbers] of Object.entries(stats)){
 const {default:def}=await import('./rigs/'+id+'.mjs')
 products.push(Object.assign(rig(def),numbers))
}
