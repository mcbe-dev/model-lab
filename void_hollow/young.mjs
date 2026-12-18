import {side} from '../_build/sides.mjs'
// One block is 16 model units. The original rigs are retained at one third scale in Bedrock.
export function addYoung(product,products){
 const sides=[-1,1]
 {
  const bone=product('rift_wyrmling','A horned dragon with a segmented tail, swept obsidian wings and a furnace behind its lower jaw.',53,222,'**Nightfall breath** · The jaw drops and a charged lance of violet fire pours down the throat of the rift.')
  Object.assign(products.at(-1),{boss:true,young:true,family:'rift_wyrm',airborne:true,collision:{width:3.5,height:6.5},movement:'The wing spars rise together. The crest follows the chest and the tail flexes from base to tip.'})
  const body=bone('body',0,50,4)
  body(0,29,9,32,32,45,'armor')
  body(0,37,-8,38,31,28,'rock')
  body(0,43,-16,28,33,21,'armor')
  for(let i=0;i<4;i++){
   body(0,35+i*7,-23-i,23-i*2,5,6,'rib')
   body(0,60-i*2,4+7*i,5,13-i,5,'bone')
  }
  const head=bone('head',0,74,-21)
  head(0,64,-30,32,25,30,'armor')
  head(0,67,-44,26,20,7,'iris')
  head(0,61,-49,24,8,19,'armor')
  head(0,60,-58,26,6,4,'rib')
  const jaw=bone('jaw',0,61,-32)
  jaw(0,54,-44,22,6,28,'rock')
  jaw(0,60,-45,16,1,22,'amethyst')
  for(const s of sides){
   head(14*s,76,-27,8,14,16,'rock')
   for(let j=0;j<4;j++)head((14+j*2)*s,85+5*j,-25+6*j,8-j,8-j,10-j,j===3?'ivory':'bone')
   head(s*11,52,-57,3,10,3,'ivory')
   head(s*11,66,-54,3,4,5,'rock')
   for(let i=0;i<3;i++)jaw(s*10,59,-50+i*6,2,4,3,'bone')
   const wing=bone('wing_'+side(s),s*15,58,0)
   for(let i=0;i<9;i++){
    const y=i<4?60+i*8:90-(i-4)*6
    const x=(20+i*9)*s,z=i*3
    wing(x,y-6,z,11,9,11,'armor')
    wing(x,y-3,z,10,3,12,'rib')
    const drop=[20,26,34,39,49,30,26,24,29][i]
    wing(x,y-drop,z+3,10,drop-4,5,'sail')
    if(i%3===0)wing(x,y-drop-6,z-1,3,drop+4,4,'rock')
   }
   wing(56*s,92,12,5,8,5,'bone')
   wing(57*s,99,13,3,4,3,'ivory')
   const leg=bone('claw_'+side(s),s*14,43,6)
   for(const [z,y] of [[-12,23],[21,15]]){
    leg(s*15,y+6,z,11,18,12,'armor')
    leg(s*16,y,z-3,10,10,14,'rock')
    for(const k of [-3,0,3])leg(s*16+k,y-2,z-11,2,5,7,'bone')
   }
  }
  for(let j=0;j<5;j++){
   const z=29+j*12,y=41-4*j,x=3*j
   const tail=bone('spine_'+j,x,y,z)
   tail(x,y-10+j,z+5,20-3*j,20-3*j,16,'armor')
   tail(x,y+7-2*j,z+5,4,8,4,j===4?'crystal':'bone')
  }
 }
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
