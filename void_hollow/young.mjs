import {addRig} from './rigs/kit.mjs'
import riftWyrmling from './rigs/rift_wyrmling.mjs'
// One block is 16 model units. The original rigs are retained at one third scale in Bedrock.
export function addYoung(product,products){
 const sides=[-1,1]
 addRig(product,products,riftWyrmling)
 {
  const bone=product('eclipse_seed','A suspended mechanical sphere built around a shuttered violet lens. Twelve independent teeth form its outer escapement.',58,146,'**Meridian laser** · The outer teeth separate as the lens focuses. A white-hot beam burns through three violet collars.')
  Object.assign(products.at(-1),{boss:true,young:true,family:'eclipse_engine',airborne:true,collision:{width:5,height:6.7},movement:'The inner housing rises before the outer teeth. The governor turns faster during flight.'})
  const core=bone('body',0,58,0)
  // Crossed plates approximate a sphere with a stepped silhouette on all axes.
  for(const [w,h,d] of [[80,26,26],[26,80,26],[26,26,80],[74,40,36],[40,74,36],[36,40,74],[64,52,48],[52,64,48],[48,52,64],[56,56,56]]){
   core(0,58-h/2,0,w,h,d,'housing')
  }
  core(0,35,-32,40,46,9,'housing')
  core(0,38,-32,46,40,9,'housing')
  core(0,39,-38,38,38,6,'iris')
  core(0,43,36,30,30,7,'housing')
  for(const s of sides){
   core(s*26,43,-30,6,30,12,'rib')
   core(0,55+s*26,-30,30,6,12,'rib')
   for(const k of sides){
    core(s*21,54+21*k,-35,8,8,8,'armor')
    core(s*21,56+21*k,-40,4,4,3,'bone')
   }
  }
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6,x=Math.round(47*Math.sin(a)),y=58+Math.round(47*Math.cos(a))
   const tooth=bone('gear_'+i,x,y,0)
   tooth(x,y-8,0,16,16,22,'housing')
   tooth(x,y-6,-11,12,12,5,'rock')
   tooth(x,y-4,-14,8,8,3,'coil')
   tooth(x,y-3,12,6,6,5,'bone')
   if(i%3===0)tooth(x+Math.sin(a)*9,y-3+Math.cos(a)*9,0,6,6,12,'ivory')
  }
 }
}
