import {side} from '../_build/sides.mjs'
import {addYoung} from './young.mjs'
import {addBosses} from './bosses.mjs'
import {addFriends} from './friends.mjs'
import {addKin} from './kin.mjs'
import {addKith} from './kith.mjs'
import {addMachines} from './machines.mjs'
import {addBlocks,spire} from './blocks.mjs'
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
{
 const bone=product('rift_skitter','A low, six-legged hunter that hides under the crystal shelves. Its ivory mandibles frame a single square pupil.',8,38,'The legs brace and the jaws open before a short forward bite.')
 const body=bone('body',0,7,0)
 body(0,4,3.5,11,9,11,'armor')
 body(0,12,3,8,2,8,'crest')
 body(0,5,-5,12,8,6,'eye')
 body(0,4,-4,9,1,6,'amethyst')
 body(0,6,9.5,6,5,1,'sigil')
 for(const s of sides){
  body(s*5,11,-5,3,3,4,'armor')
  body(s*6,13,-4,2,3,2,'bone')
  body(s*6.5,15,-3.5,1,2,1,'ivory')
  const jaw=bone('jaw_'+side(s),4*s,6,-7)
  jaw(4*s,3,-8.5,3,4,3,'armor')
  jaw(4*s,2,-10,2,4,2,'bone')
  jaw(3*s,2,-11.5,2,2,1,'ivory')
  jaw(2*s,2,-12,1,1,2,'ivory')
  for(let j=0;j<3;j++){
   const z=(j-1)*7,reach=j===1?14:12
   const leg=bone('leg_'+side(s)+'_'+j,5*s,7,z*.65)
   leg(7*s,6,z*.72,5,3,3,'rock')
   leg(9*s,8,z*.87,3,3,3,'amethyst')
   leg((reach+9)/2*s,8,z,reach-7,4,4,'armor')
   leg(reach*s,5,z,3,4,3,'rock')
   leg((reach+.5)*s,2,z+.4*(j-1),2,4,2,'bone')
   leg((reach+1)*s,0,z+(j-1),1,3,2,'ivory')
  }
 }
}
{
 const bone=product('gloom_moth','A nocturnal pollinator drawn to the luminous gills of Duskcap. Four spotted wings fold around its violet face.',18,55,'The wings lift, fold into a narrow dive and flare on recovery.')
 const body=bone('body',0,18,0)
 body(0,13,2,6,11,6,'armor')
 body(0,11,3,4,4,4,'amethyst')
 body(0,9,3,2,3,2,'pink')
 body(0,17,-2,9,8,6,'eye')
 body(0,15,-1,8,2,6,'bone')
 for(const s of sides){
  body(s*3,24,-2,2,3,2,'bone')
  body(s*4.5,26,-2,2,2,2,'ivory')
  body(s*6,27,-2,2,2,2,'pink')
  const wing=bone('wing_'+side(s),3*s,20,1)
  wing(s*7,18,1,8,8,2,'wing')
  wing(s*11,21,1,4,8,2,'wing')
  wing(s*16,18,1,10,12,2,'wingmark')
  wing(s*17,30,1,10,2,2,'trim')
  wing(s*21,31,1,4,3,2,'bone')
  wing(s*23,33,1,2,3,2,'ivory')
  wing(s*21,22,1,2,8,2,'rock')
  wing(s*19,16,1,4,3,2,'trim')
  for(let j=0;j<3;j++)wing(s*(6+j*2),25+j*2,1,2,3,2,'trim')
  const tail=bone('tail_'+side(s),s*3,17,2)
  tail(s*7,10,2.5,8,8,2,'wing')
  tail(s*13,9,2.5,6,8,2,'wingmark')
  tail(s*16,11,2.5,2,6,2,'trim')
  tail(s*9,7,2.5,6,3,2,'trim')
  tail(s*10,4,2.5,3,4,2,'amethyst')
  tail(s*11,1,2.5,2,4,2,'pink')
 }
}
{
 const bone=product('hollow_sentinel','A towering guardian assembled from the same stone as the Eye Reliquary. Its paired fists float free of the shoulder plates.',22,54,'Both fists rise above the mask and slam into the floor together.')
 const body=bone('body',0,20,0)
 body(0,9,0,6,5,6,'rock')
 body(0,12,0,10,6,8,'armor')
 body(0,15,0,14,3,10,'trim')
 body(0,17,0,16,10,10,'armor')
 body(0,17,-5.5,10,10,1,'sigil')
 body(0,21,5.5,8,4,1,'crest')
 body(0,27,0,8,2,7,'amethyst')
 const head=bone('head',0,29,0)
 head(0,28,-1,12,10,10,'eye')
 head(0,37,-1,14,2,11,'trim')
 head(0,26,-4,5,3,3,'bone')
 for(const s of sides){
  head(6*s,36,0,3,6,3,'bone')
  head(7*s,41,0,2,3,2,'ivory')
  body(s*10,22,0,7,7,11,'armor')
  body(s*10,28,0,8,2,12,'trim')
  body(s*11,30,0,4,2,7,'rock')
  body(s*6,13,-5,2,7,2,'bone')
  const hand=bone('hand_'+side(s),s*15,15,-2)
  hand(15*s,10,-2,9,10,10,'armor')
  hand(15*s,18,-2,10,3,11,'trim')
  hand(15*s,11,-7.5,7,7,1,'sigil')
  for(let j=-1;j<=1;j++)hand((15+j*3)*s,7,-4,2,4,5,'bone')
  hand(11*s,9,-6,3,5,4,'rock')
  const foot=bone('foot_'+side(s),s*5,10,0)
  foot(5*s,4,0,6,7,6,'armor')
  foot(5*s,3,0,7,2,7,'amethyst')
  foot(5*s,0,-1,8,4,10,'rock')
  foot(5*s,0,-6,6,2,2,'bone')
 }
}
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
