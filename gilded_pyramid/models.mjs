// The guardians of the Gilded Pyramid in catalog order. Bodies, clips and strike times live in rigs/<id>.mjs,
// the numbers of the fight live here.
import {rig} from './rigs/kit.mjs'
const pool=(item,min,max,chance=1)=>({rolls:1,entries:[{type:'item',name:item,weight:1,functions:[{function:'set_count',count:{min,max}}]}],...chance<1?{conditions:[{condition:'random_chance',chance}]}:{}})
const stats={
 pharaoh_colossus:{combat:{health:320,damage:14,speed:.2,reach:2.2},summons:[['sha_stalker',3,3],['serket_scorpion',2,3],['babi_baboon',2,2],['apep_serpent',1,2],['ammit_devourer',1,2],['sekhmet_lioness',1,1]],
  loot:[pool('modelling:golden_ankh',1,1),pool('modelling:scarab_amulet',2,4),pool('minecraft:gold_ingot',4,8),pool('minecraft:lapis_lazuli',6,12)]},
 apep_serpent:{combat:{health:40,damage:6,speed:.24,reach:1.6},loot:[pool('modelling:scarab_amulet',1,1,.25),pool('minecraft:ender_pearl',0,1)]},
 sha_stalker:{combat:{health:22,damage:4,speed:.34,reach:1.3},loot:[pool('minecraft:bone',0,2),pool('modelling:scarab_amulet',1,1,.1)]},
 ammit_devourer:{combat:{health:46,damage:7,speed:.24,reach:1.5},loot:[pool('minecraft:leather',1,2),pool('modelling:canopic_jar',1,1,.25)]},
 sekhmet_lioness:{combat:{health:38,damage:7,speed:.3,reach:1.4},loot:[pool('modelling:bronze_khopesh',1,1,.08),pool('minecraft:gold_nugget',2,5)]},
 serket_scorpion:{combat:{health:28,damage:5,speed:.28,reach:1.4},loot:[pool('minecraft:spider_eye',0,1),pool('modelling:scarab_amulet',1,1,.1)]},
 babi_baboon:{combat:{health:34,damage:6,speed:.28,reach:1.3},loot:[pool('modelling:date_flatbread',1,2,.4),pool('minecraft:gold_nugget',1,3)]}
}
export const products=[]
for(const [id,numbers] of Object.entries(stats)){
 const {default:def}=await import('./rigs/'+id+'.mjs')
 products.push(Object.assign(rig(def),numbers))
}
