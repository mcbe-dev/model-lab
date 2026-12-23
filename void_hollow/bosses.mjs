import {side} from '../_build/sides.mjs'
import {addRig} from './rigs/kit.mjs'
import eclipseEngine from './rigs/eclipse_engine.mjs'
// Angles below use the preview's right-handed model space. Box UVs stay integral.
const sides=[-1,1]
const rad=Math.PI/180
const round=n=>Math.round(n*1000)/1000
function joint(p,bone,name,...pivot){
 const put=bone(name,...pivot),group=p.bones.at(-1)
 return (x,y,z,w,h,d,paint='rock',rz=0,rx=0,ry=0)=>{
  const mid=[x,y,z].map(round)
  put(mid[0],mid[1]-h/2,mid[2],w,h,d,paint)
  if(rx||ry||rz)Object.assign(group.cubes.at(-1),{pivot:mid,rotation:[-rx,ry,-rz].map(round)})
 }
}
export function addBosses(product,products){
 {
  const bone=product('rift_wyrm','An adult Rift Wyrm carries a crown of swept horns, a hinged furnace jaw and two ribbed wings veined with violet fire.',60,248,'**Nightfall breath** · The wings brace and the jaw opens. A widening torrent of violet fire rolls out between the fangs.')
  const p=products.at(-1)
  Object.assign(p,{adult:true,boss:true,airborne:true,muzzle:[59,-84],collision:{width:3.8,height:7},movement:'The shoulders lift before the wing tips. The neck steadies the eye while a wave runs along eleven tail joints to the split blade.'})
  const body=joint(p,bone,'body',0,49,0)
  // Taper the ribcage into the waist and climb forward into an arched neck.
  for(const [z,y,w,h] of [[30,42,23,22],[21,43,29,26],[11,45,31,29],[1,48,36,34],[-9,51,39,36],[-18,54,34,35],[-25,58,26,29],[-31,64,23,25],[-37,69,24,22]]){
   body(0,y,z,w,h,13,'scalehide',0,-8)
   body(0,y-h/2,z,w-8,5,10,'mail',0,-12)
   body(0,y+h/2+2,z,5,11,6,'quill',0,32)
   for(const s of sides){
    body(s*w*.46,y,z,6,h-7,10,'mail',s*13,-18)
    body(s*w*.41,y+h*.34,z,6,13,8,'scalehide',-s*35,32)
   }
  }
  for(let i=0;i<5;i++){
   const w=14-i
   for(const s of sides)body(s*(w/2-1),35+i*5,-25-i*2,w,4,6,'mail',s*21)
  }
  body(0,47,-32,7,9,4,'coil',45)
  const head=joint(p,bone,'head',0,72,-44)
  const jaw=joint(p,bone,'jaw',0,61,-50)
  head(0,74,-51,31,25,25,'scalehide')
  head(0,76,-62,27,21,8,'mail')
  head(0,75,-66,20,18,4,'iris')
  head(0,67,-68,23,8,19,'scalehide',0,-6)
  head(0,65,-78,20,7,10,'mail')
  head(0,63,-81,16,4,6,'rock')
  head(0,87,-52,9,7,19,'mail',0,12)
  head(0,90,-56,4,11,5,'quill',0,27)
  jaw(0,54,-64,19,6,30,'scalehide',0,5)
  jaw(0,54,-78,16,5,10,'mail')
  jaw(0,57,-66,15,2,26,'vein')
  for(const s of sides){
   head(s*10,66,-76,4,6,13,'scalehide',-s*22,0,s*8)
   head(s*13,71,-66,5,8,12,'mail',s*27)
   head(6*s,69,-79,5,3,6,'rock',s*12)
   head(6*s,70,-81,2,2,3,'vein')
   head(12*s,82,-65,13,5,8,'mail',s*27)
   head(15*s,76,-60,6,11,12,'scalehide',-s*12)
   for(let i=0;i<4;i++){
    head(s*(15+i*1.6),77-i*5,-49+i,6,5,21-i*2,'mail',s*18,-23,-s*23)
    head(s*(20+i*1.6),81-i*5,-40+i,3,3,11,'quill',0,-28,-s*23)
   }
   // Dark root, fluted ivory shaft and a second hooked tine.
   for(let j=0;j<8;j++){
    const width=10-j
    head(s*(12+3*j-.18*j*j),85+j*2.4+.22*j*j,-50+5*j-.16*j*j,width,8,width+1,j<2?'mail':'tusk',-s*(28-j*2),54-4*j)
    if(j===3||j===5)head(s*(14+3*j-.18*j*j),91+j*2.4+.22*j*j,-50+5*j-.16*j*j,3,10,4,'tusk',-s*18,15)
   }
   for(let i=0;i<5;i++){
    const z=-78+5*i
    head(s*(9+i*.55),61,z,3,i===0?11:5,3,'tusk',s*9,10)
    jaw(s*(8+i*.45),58,z+2,2,5,2,'bone',-s*7)
   }
   jaw(s*10,54,-64,4,6,25,'mail',0,4)
   jaw(s*6,50,-74,3,10,4,'quill',s*16,-20)
   // Raised leading edge and four concave bays between the wing fingers.
   const shoulder=joint(p,bone,'wing_'+side(s),s*16,60,0)
   const wrist=joint(p,bone,'wing_'+side(s)+'_tip',s*16,60,0)
   for(let j=0;j<24;j++){
    const wing=j<9?shoulder:wrist
    const x=18+4*j,z=-6+j*.86
    const y=j<=8?64+5*j:104-1.35*(j-8)-.145*(j-8)**2
    const base=[38,43,47,50,51,50,47,42,36,29,41,49,53,54,52,45,36,26,38,42,41,35,29,24][j]
    const h=Math.round(y-base)
    const web=['web',j,s,base].join('_')
    wing(s*x,base+h/2,z+2,5,h,3,web)
    // A second layer on the wrist covers the wedge that opens as the tip rises.
    if(j>4&&j<9)wrist(s*x,base+h/2-3,z+5.3,5,h-6,3,web)
    wing(s*x,y,z,6,j<9?8:5,7,'mail',s*(j<8?48:-24))
    if(j%2===0)wing(s*x,y+2,z-3,6,3,3,'scalehide',s*(j<8?48:-24))
    if([0,7,14,20,23].includes(j)){
     const drift=j===0?0:j===7?8:j===14?12:j===20?12:3
     const drop=y-(j===0?36:j===7?28:j===14?25:j===20?24:23)
     const slant=Math.atan2(drift,drop)/rad
     for(let k=0;k<4;k++){
      const t=(k+.5)/4
      wing(s*(x+drift*t),y-drop*t,z+drift*t*.21-1,5-Math.floor(k/2),Math.ceil(drop/4)+2,5-k,'mail',s*slant)
     }
     wing(s*(x+drift+1),y-drop-2,z,2,9,3,'tusk',s*slant)
     wing(s*x,y,z-4,6,6,4,'coil',45)
    }
   }
   for(let j=1;j<8;j++){
    shoulder(s*(19+4*j),65+j*5,-6+j*.86,3,10,4,'quill',s*36,25)
   }
   for(let j=0;j<4;j++)shoulder(s*(50+1.5*j),105+3*j,6+j,6-j,6,6-j,'tusk',-s*24,13)
   for(const [k,y,z] of [[0,39,-15],[1,32,22]]){
    const leg=joint(p,bone,'claw_'+side(s)+'_'+k,s*14,y+6,z)
    leg(s*18,y,z,12,20,15,'scalehide',s*18,-24)
    leg(s*21,y-9,z+3,11,11,13,'mail',s*18)
    leg(s*21,y-15,z-2,8,14,9,'rock',0,34)
    leg(s*21,y-20,z-6,12,7,12,'mail',0,-12)
    for(let i=0;i<3;i++)leg(s*(22+i),y+4-4*i,z,5,6,14,'mail',s*22,-24)
    leg(s*26,y-9,z+4,3,6,6,'coil',45)
    for(const a of [-1,0,1]){
     leg(s*21+4*a,y-21,z-12,3,5,8,'rock',0,-18)
     leg(s*21+4*a,y-24,z-15,2,6,3,'tusk',-a*9,-18)
    }
    leg(s*21,y-18,z+2,3,6,5,'bone',0,38)
   }
  }
  for(let j=0;j<11;j++){
   const z=36+6*j,y=40-7.6*j+.56*j*j,x=.49*j*j
   const tail=joint(p,bone,'spine_'+j,x,y,z)
   const w=20-Math.round(1.5*j)
   tail(x,y,z,w,w,13,'scalehide',0,0,j*5)
   tail(x,y+w*.36,z,w+2,5,7,'mail',0,0,j*5)
   tail(x,y+w*.55+2,z,3,10,4,'quill',0,32)
   for(const s of sides)tail(x+s*w*.48,y,z,3,4,8,'vein',0,0,j*5)
   for(const s of sides)tail(x+s*w*.42,y+3,z,3,7,5,'mail',-s*37,30,j*5)
   if(j===10)for(const s of sides)tail(x+4,y+s*5,z+4,5,5,20,'tusk',0,-s*21,52)
  }
 }
 addRig(product,products,eclipseEngine)
}
