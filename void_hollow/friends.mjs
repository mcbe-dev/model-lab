import {side} from '../_build/sides.mjs'
import {addRig} from './rigs/kit.mjs'
import starfin from './rigs/starfin.mjs'
import duskcapBun from './rigs/duskcap_bun.mjs'
import moonOwlet from './rigs/moon_owlet.mjs'
import lanternKit from './rigs/lantern_kit.mjs'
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
 addRig(product,products,duskcapBun)
 addRig(product,products,lanternKit)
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
 addRig(product,products,starfin)
 addRig(product,products,moonOwlet)
}
