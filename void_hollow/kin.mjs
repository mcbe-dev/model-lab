import {side} from '../_build/sides.mjs'
import {addRig} from './rigs/kit.mjs'
import starJelly from './rigs/star_jelly.mjs'
import veilRay from './rigs/veil_ray.mjs'
import geodeCorgi from './rigs/geode_corgi.mjs'
import hollowBat from './rigs/hollow_bat.mjs'
import riftNewt from './rigs/rift_newt.mjs'
import basaltHound from './rigs/basalt_hound.mjs'
import gloomToad from './rigs/gloom_toad.mjs'
import prismBeetle from './rigs/prism_beetle.mjs'
// Ten newer garden residents. Each keeps the single eye on the front of its head
// and exaggerates one feature: ears, a geode back, a tail, a horn, a bell, wings,
// quills, a throat sac, a cape or a crest.
// Coordinates use the horizontal center and the bottom of each box.
export function addKin(product,products){
 const sides=[-1,1]
 function create(id,description,center,span,attack,movement,width,height,extra={}){
  const bone=product(id,description,center,span,attack)
  Object.assign(products.at(-1),{friend:true,airborne:false,collision:{width,height},movement,...extra})
  return bone
 }
 function paws(bone,x,z,w,h,d,paint='rock'){
  for(const s of sides)for(const i of [0,1]){
   const a=s*x,b=i?z:-z
   bone('foot_'+side(s)+'_'+i,a,h,b)(a,0,b,w,h,d,paint)
  }
 }
 addRig(product,products,basaltHound)
 addRig(product,products,geodeCorgi)
 addRig(product,products,riftNewt)
 addRig(product,products,prismBeetle)
 addRig(product,products,starJelly)
 addRig(product,products,hollowBat)
 {
  const bone=create('quill_hedgehog','A round hedgehog whose quills are basalt at the root and violet crystal at the tip.',8,30,
   'The hedgehog curls into a ball and rolls forward in one quick tumble.',
   'Tiny feet patter under the round body. The quills bounce a little behind every step.',.7,.75)
  const head=bone('head',0,5,-6)
  head(0,1,-8,10,10,6,'rock')
  head(0,2.5,-11.25,8,8,1,'iris')
  head(0,0.5,-12.5,3,2,2,'bone')
  head(0,1.5,-13.75,1,1,1,'pink')
  const body=bone('body',0,5,1)
  body(0,1,1,12,8,11,'rock')
  for(const [x,z,h] of [[-4,-3,2],[0,-3,3],[4,-3,2],[-4,1,3],[0,1,4],[4,1,3],[-2,5,2],[2,5,2]]){
   body(x,9,z,2,h,2,'rock')
   body(x+.5,9+h,z+.5,1,2,1,'crystal')
  }
  paws(bone,4,3,3,2,3)
 }
 addRig(product,products,gloomToad)
 addRig(product,products,veilRay)
 {
  const bone=create('shard_crow','A sharp-eyed crow with a crystal crest. It struts along the garden walls and pecks loose shards from the mortar.',12,36,
   'The crow hops twice, spreads its wings and stabs down with its beak.',
   'Two-legged strut. The head pushes forward and pulls back on every step while the wings stay folded.',.7,1.3,{bird:true})
  const head=bone('head',0,14,-3)
  head(0,10,-4,10,10,9,'armor')
  head(0,11,-8.75,8,8,1,'iris')
  head(0,9,-11,2,2,4,'tusk')
  head(0,9,-13.5,1,1,1,'ivory')
  head(0,19,-3,2,3,4,'crystal')
  const body=bone('body',0,8,1)
  body(0,4,1,9,8,10,'armor')
  const tail=bone('tail',0,6,6)
  tail(0,5,8.5,6,2,6,'plume')
  for(const s of sides){
   const wing=bone('wing_'+side(s),s*5,11,0)
   wing(s*6,5,1,2,7,9,'plume')
   const foot=bone('foot_'+side(s)+'_0',s*2,4,1)
   foot(s*2,1,1,1,3,1,'bone')
   foot(s*2,0,0,2,1,3,'ivory')
  }
 }
}
