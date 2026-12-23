import {addYoung} from './young.mjs'
import {addBosses} from './bosses.mjs'
import {addFriends} from './friends.mjs'
import {addKin} from './kin.mjs'
import {addKith} from './kith.mjs'
import {addMachines} from './machines.mjs'
import {addBlocks,spire} from './blocks.mjs'
import {addRig} from './rigs/kit.mjs'
import hollowSentinel from './rigs/hollow_sentinel.mjs'
import riftSkitter from './rigs/rift_skitter.mjs'
import gloomMoth from './rigs/gloom_moth.mjs'
export const products=[]
function product(id,description,center,span,attack,light=0){
 const bones=[]
 const p={id,title:id.split('_').map(x=>x[0].toUpperCase()+x.slice(1)).join(' '),description,center,span,attack,light,bones,mob:!!attack}
 products.push(p)
 // A bone may hang from an earlier one. Set `nested` on the product to animate it that way.
 return (name,x,y,z,parent)=>{
  const cubes=[]
  if(parent&&!bones.some(b=>b.name===parent))throw Error(id+' '+name+' needs '+parent+' first')
  bones.push({name,...parent&&{parent},pivot:[x,y,z],cubes})
  // Specify horizontal center, bottom and depth center in Bedrock coordinates.
  // Pass a finished cube object to keep its own rotation and pivot.
  return (x,y,z,w,h,d,paint='rock')=>cubes.push(typeof x==='object'?x:{origin:[x-w/2,y,z-d/2],size:[w,h,d],paint})
 }
}
const sides=[-1,1]
addRig(product,products,riftSkitter)
addRig(product,products,gloomMoth)
addRig(product,products,hollowSentinel)
{
 const b=product('rift_cluster','A vein of violet crystal opening through fractured basalt. Place clusters along cave edges to mark the skitter’s hunting grounds.',8,23,null,7)('base',0,0,0)
 // Broken basalt with a dark rift. Crystals fan out of it at different leans.
 b(0,0,0,14,2,12,'ashlar')
 b(-2,2,1,10,1,8,'ledge')
 for(const [x,z,y,w,h,lean,axis] of [[-2,2,3,5,9,-8,2],[4,1,2,4,6,22,2],[-5,-3,2,3,5,-25,0],[1,-4,2,3,4,18,0],[4,4,2,2,3,-15,0]]){
  const parts=[[w,h,'crystal'],[w-1,1,'pink']]
  if(w>2)parts.push([w-2,1,'spark'])
  spire(b,x,y,z,parts,lean,axis)
 }
 b(5,1,-4,3,2,3,'ashlar')
}
{
 const b=product('duskcap','A lantern fungus with a violet spotted cap, glowing gills and two young fruiting bodies. Its light attracts Gloom Moths in the folklore of the Hollow.',8,23,null,10)('base',0,0,0)
 b(0,0,0,12,1,10,'moss')
 b(-1,1,1,4,4,4,'stem')
 b(-2,5,1,3,3,3,'stem')
 b(-2,8,1,6,2,6,'pink')
 b(-2,9,1,10,2,10,'gills')
 b(-2,11,1,12,2,12,'cap')
 b(-2,13,1,10,2,10,'cap')
 b(-2,15,1,6,1,6,'cap')
 for(const [x,z,h] of [[5,-2,5],[2,-5,3]]){
  b(x,1,z,2,h-1,2,'stem');b(x,h,z,4,1,4,'pink');b(x,h+1,z,5,2,5,'cap');b(x,h+3,z,3,1,3,'cap')
 }
}
{
 // A shrine pedestal, not a creature: a full-footprint plinth, a carved die, a cornice with a
 // sunk dish and a resting star crystal. The Sentinel's eye is a symbol cut into the die.
 const b=product('eye_reliquary','A basalt shrine pedestal with the Sentinel’s eye carved into each face. A star crystal rests in the dish on top. It marks the boundary of a Sentinel’s watch.',8,23,null,5)('base',0,0,0)
 b(0,0,0,16,2,16,'ledge')
 b(0,2,0,12,8,12,'glyph')
 b(0,10,0,14,2,14,'ledge')
 for(const s of sides){
  b(0,12,4.5*s,10,1,1,'ashlar')
  b(4.5*s,12,0,1,1,8,'ashlar')
 }
 spire(b,-.5,12,.5,[[3,3,'crystal'],[2,1,'pink']],14,2)
 spire(b,2,12,-1.5,[[2,2,'crystal'],[1,1,'spark']],-24,0)
}

addFriends(product,products)
addKin(product,products)
addKith(product,products)
addMachines(product,products)
// Building blocks sit before the juveniles and bosses, which the scene finds from the end of the list.
addBlocks(product)
addYoung(product,products)
addBosses(product,products)
