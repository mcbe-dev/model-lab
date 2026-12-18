import {side} from '../_build/sides.mjs'
// Coordinates use the horizontal center and the bottom of each box.
export function addFriends(product,products){
 const sides=[-1,1]
 function create(id,description,center,span,attack,movement,width,height,airborne=false){
  const bone=product(id,description,center,span,attack)
  Object.assign(products.at(-1),{friend:true,airborne,collision:{width,height},movement})
  return bone
 }
 function paws(bone,x,z,w,h,d){
  for(const s of sides)for(const i of [0,1]){
   const a=s*x,b=i?z:-z
   bone('foot_'+side(s)+'_'+i,a,h,b)(a,0,b,w,h,d,'rock')
  }
 }
 {
  const bone=create('duskcap_bun','A silent burrower with long, ivory-tipped ears. A Duskcap hardens into a shield of black stone above its single eye.',14,36,
   'The ears fold back as the bun crouches, then spring upright on a bounding headbutt.',
   'The front paws land together. The hind paws follow a half beat later, and the ears trail the jump.',.85,1.65)
  const head=bone('head',0,11,-2)
  head(0,7,-2,16,11,12,'iris')
  head(0,17,-2,20,2,15,'brim')
  head(0,19,-2,14,2,11,'brim')
  head(0,21,-2,8,1,7,'brim')
  for(const s of sides){
   const ear=bone('ear_'+side(s),s*5,19,-3)
   ear(s*5,19,-3,4,10,3,'petal')
   ear(s*5,29,-3,2,1,2,'bone')
  }
  bone('body',0,6,2)(0,2,2,13,9,12,'rock')
  bone('tail',0,6,8)(0,4,9,5,5,5,'armor')
  paws(bone,4,4,4,4,5)
 }
 {
  const bone=create('lantern_kit','An obsidian fox with a blade-like ruff. A violet ember burns at the tip of its brush.',10,35,
   'The kit leans back, lashes its brush and pounces with both front paws.',
   'Diagonal steps turn into a gallop. The tail swings wide to balance the landing.',.82,1.26)
  const head=bone('head',0,10,-5)
  head(0,6,-6,16,11,11,'iris')
  for(const s of sides){
   head(s*8,7,-6,3,3,7,'armor')
   const ear=bone('ear_'+side(s),s*5,16,-5)
   for(let j=0;j<3;j++)ear(s*(5+j*.5),16+j*2,-5,6-2*j,2,4-j,j===2?'bone':'petal')
  }
  const body=bone('body',0,7,0)
  body(0,3,1,11,9,14,'rock')
  body(0,4,-3,14,4,7,'armor')
  const tail=bone('tail',0,7,7)
  tail(2,5,9,6,6,6,'rock')
  tail(5,8,11,8,8,7,'rock')
  tail(6,15,11,7,5,6,'plume')
  tail(7,20,11,4,2,4,'crystal')
  paws(bone,3.5,4,4,5,4)
 }
 {
  const bone=create('shardback','A squat tortoise carrying a garden of amethyst on a tiled shell.',8,35,
   'The head tucks inside the shell before a low shoulder charge.',
   'The feet alternate in diagonal pairs. A shorter stride keeps the heavy shell nearly level at speed.',1.14,1)
  bone('head',0,6,-8)(0,2,-10,12,9,8,'iris')
  const body=bone('body',0,7,2)
  body(0,2,2,16,6,15,'rock')
  body(0,5,2,20,2,18,'armor')
  body(0,7,2,18,5,16,'tile')
  body(0,12,2,14,3,12,'tile')
  for(const [x,z,h] of [[-4,2,4],[0,4,7],[4,1,3]])body(x,15,z,3,h,3,'crystal')
  bone('tail',0,5,9)(0,3,11,4,3,5,'rock')
  paws(bone,7,5,5,5,5)
 }
 {
  const bone=create('starfin','A whale calf that swims through the dark. A crystal crowns its back and a violet seam traces each half of its fluke.',13,46,
   'The calf rises nose first, then sweeps both flippers back in a plunging ram.',
   'The flippers bank in opposite directions while the broad fluke beats up and down.',1.16,1.45,true)
  const head=bone('head',0,14,0)
  head(0,8,-3,18,13,19,'iris')
  head(0,6,-2,14,3,15,'armor')
  head(0,21,-3,4,2,5,'plume')
  head(0,23,-3,2,2,2,'crystal')
  const tail=bone('tail',0,14,5)
  tail(0,10,9,11,9,8,'rock')
  tail(0,13,14,6,6,5,'rock')
  for(const s of sides){
   tail(s*4,17,17,8,3,6,'plume')
   tail(s*7,18,20,4,2,3,'plume')
   const wing=bone('wing_'+side(s),s*8,12,-2)
   wing(s*11,10,0,7,3,7,'rock')
   wing(s*15,9,2,3,3,5,'plume')
  }
 }
 {
  const bone=create('moon_owlet','A small owl with an obsidian mask, ivory ear tufts and a single violet eye.',14,38,
   'The owlet lifts its wings, extends its talons and dives feet first.',
   'The wings sweep from the shoulders, with a slow upstroke and a quick downstroke.',.95,1.52,true)
  const head=bone('head',0,16,-1)
  head(0,11,-1,16,12,13,'iris')
  head(0,10,-8,2,2,2,'bone')
  const body=bone('body',0,11,0)
  body(0,6,1,13,10,11,'armor')
  for(const s of sides){
   head(6*s,22,-2,4,3,6,'rock')
   head(7*s,25,-2,2,2,4,'ivory')
   body(3*s,4,-2,3,3,4,'bone')
   const wing=bone('wing_'+side(s),6*s,14,0)
   wing(9*s,10,1,7,5,9,'rock')
   for(let j=0;j<3;j++)wing((13-j)*s,9-j,3*j-2,5,3,3,'plume')
  }
 }
}
