// One golem per themed collection, in the order of the root README. Bodies, clips and strike times live in
// rigs/<id>.mjs, the numbers of the fight live here.
import {rig} from './rigs/kit.mjs'
const pool=(item,min,max,chance=1)=>({rolls:1,entries:[{type:'item',name:'minecraft:'+item,weight:1,functions:[{function:'set_count',count:{min,max}}]}],...chance<1?{conditions:[{condition:'random_chance',chance}]}:{}})
const heavy={health:60,damage:9,speed:.2,reach:1.6},light={health:40,damage:6,speed:.24,reach:1.7}
const stats={
 tidewreck_golem:{combat:heavy,loot:[pool('prismarine_shard',1,3),pool('copper_ingot',1,2)]},
 orrery_golem:{combat:light,loot:[pool('gold_nugget',2,5),pool('paper',0,2)]},
 riftstone_golem:{combat:light,loot:[pool('amethyst_shard',1,3),pool('basalt',1,2)]},
 porcelain_golem:{combat:{...heavy,health:45},loot:[pool('clay_ball',2,4),pool('blue_dye',0,2)]},
 furnace_golem:{combat:heavy,loot:[pool('iron_nugget',3,6),pool('coal',1,2)]},
 glacier_golem:{combat:light,loot:[pool('snowball',2,4),pool('packed_ice',0,1)]},
 steamer_golem:{combat:{...heavy,health:50,damage:8},loot:[pool('bamboo',2,5),pool('bread',1,1)]},
 airmail_golem:{combat:{...light,speed:.28},loot:[pool('paper',1,3),pool('iron_nugget',1,3)]},
 sandstone_golem:{combat:heavy,loot:[pool('sandstone',1,3),pool('gold_nugget',1,3)]},
 glowstone_golem:{combat:light,loot:[pool('glowstone_dust',1,4),pool('netherrack',1,2)]}
}
export const products=[]
for(const [id,numbers] of Object.entries(stats)){
 const {default:def}=await import('./rigs/'+id+'.mjs')
 products.push(Object.assign(rig(def),numbers))
}
