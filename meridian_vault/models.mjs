import {secondWatch} from './watch.mjs'
import {menagerie} from './menagerie.mjs'
import {install} from './custodians.mjs'
export const products=[]
function rig(id,story,span,center,width,height,yaw=.44,pitch=.24,action){
 const bones=[],p={id,action,title:id.split('_').map(x=>x[0].toUpperCase()+x.slice(1)).join(' '),story,span,center,collision:{width,height},bones,mob:true,yaw,pitch}
 products.push(p)
 let current
 function joint(name,x=0,y=center,z=0,parent='heart'){
  current={name,pivot:[x,y,z],cubes:[],...(parent?{parent}:{})}
  bones.push(current)
 }
 function box(paint,x,y,z,w,h,d,roll=0,pitch=0,yaw=0){
  const inflate=({bronze:.014,ivory:.024,gold:.042,jade:.06,star:.07,face:.05,robe:.008,sigil:.016}[paint]??0)
  current.cubes.push({paint,...(inflate?{inflate}:{}),origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],...(roll||pitch||yaw?{rotation:[-pitch,yaw,-roll],pivot:[x,y,z]}:{})})
 }
 function dial(x,y,z,r){
  box('gold',x,y,z,r,r,2,45)
  box('ink',x,y,z-1,r-1,r-1,1,45)
  box('jade',x,y,z-1.6,r-2,r-2,1,45)
  if(r>=5)box('star',x,y,z-2.2,2,2,1,45)
 }
 joint('heart',0,center,0,null)
 return [joint,box,dial]
}
const sides=[-1,1]
if(!install(rig,products,'zenith_keeper')){
 const [j,b,d]=rig('zenith_keeper','An independent astrolabe floats beside the keeper and channels its attacks.',78,27,1.5,3)
 b('ink',0,26,0,15,16,9)
 b('gold',0,20,0,17,3,10)
 b('bronze',0,30,0,19,5,11)
 b('robe',0,14,1,12,11,7)
 b('sigil',0,12,-3,6,13,2)
 b('gold',0,5,-3,6,2,2)
 d(0,26,-6,7)
 for(const s of sides){
  b('ivory',s*7,27,-5,4,13,3,-s*17)
  b('gold',s*6,21,-5,4,3,4,-s*17)
  b('robe',s*8,13,2,5,15,7,s*14)
  b('gold',s*9.6,6,2,5,2,8,s*14)
 }
 j('mask',0,33,0)
 b('ink',0,38,-1,11,11,10)
 b('face',0,38,-6,9,9,2)
 b('gold',0,44,-1,13,2,11)
 b('ivory',0,45,-1,9,2,8)
 d(0,45,-7,4)
 for(const s of sides)b('bronze',s*6,44,-1,2,10,3,-s*22)
 j('orrery',0,35,8)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,x=Math.sin(a),y=Math.cos(a)
  b('bronze',17*x,35+17*y,8,9,2,2,-30*i)
  b('gold',17*x,35+17*y,7,4,4,2,45-30*i)
  b(i%3?'ivory':'jade',17*x,35+17*y,6,2,2,1,45-30*i)
 }
 for(const s of sides){
  j('arm'+(s+2),s*12,30,0)
  b('ink',s*13,24,0,5,13,5,s*9)
  b('ivory',s*13,30,0,9,8,12,s*18)
  b('gold',s*14,27,0,10,3,13,s*18)
  b('bronze',s*15,17,-2,7,10,8)
  b('gold',s*15,21,-2,8,3,9)
  d(s*15,16,-6,4)
  for(let i=-1;i<=1;i++)b('ivory',s*15+i*2.4,10+Math.abs(i)*.8,-4,2,5,4,0,15)
 }
 j('staff',27,25,-4,null)
 b('bronze',27,25,-4,2,43,2)
 for(const y of [3,12,19,37])b('gold',27,y+3,-4,4,3,4)
 for(const s of sides)b('ivory',27+s*4,45,-4,3,12,3,-s*24)
 d(27,48,-4,5)
}
if(!install(rig,products,'solstice_hart')){
 const [j,b,d]=rig('solstice_hart','This stag carries the two branches of the solar calendar. Its antlers dip to trace the shortest day.',61,22,1.2,1.85,.66,.15)
 b('ink',0,16,0,11,10,22)
 b('ivory',0,20,1,13,5,20)
 b('robe',0,17,2,14,9,9)
 b('gold',0,13,2,15,1,10)
 b('bronze',0,21,-10,8,14,8,0,-23)
 b('ivory',0,22,-13,7,13,5,0,-23)
 for(const s of sides)for(const a of sides){
  b('ivory',s*5,14,a*8.3,5,8,6)
  b('gold',s*5,10,a*8.3,4,2,4)
 }
 j('tail',0,19,10);b('ivory',0,18,13,5,5,7,0,28)
 j('mask',0,26,-12)
 b('ink',0,28,-14,9,8,10)
 b('ivory',0,30,-14,10,5,11)
 b('face',0,28.5,-19,9,5,2)
 b('bronze',0,25,-20,6,3,5)
 b('ink',0,25,-22,5,3,2)
 d(0,32,-20,4)
 for(const s of sides){
  b('robe',s*7,30,-12,6,3,3,s*24)
  b('bronze',s*5,35,-13,3,9,3,-s*24)
  b('gold',s*10,39,-13,10,2,2,s*12)
  for(let i=0;i<3;i++){
   const x=s*(7+i*4),y=41+i,roll=-s*10
   const a=roll*Math.PI/180
   const tipX=x-3*Math.sin(a),tipY=y+3*Math.cos(a)
   b('gold',x,y,-13,2,6,2,roll)
   // Seat each crystal on a level cap above the inclined tine.
   b('bronze',tipX,tipY+.35,-13,3,1,3)
   b('prism',tipX,tipY+1.75,-13,2,2,2)
  }
 }
 for(const s of sides)for(const a of sides){
  const x=s*5,z=a*8.3
  j('leg'+(s+2)+(a+2),x,9.5,z)
  b('bronze',x,6.5,z,3,7,3)
  b('ink',x,2,z-.5,4,4,5)
  b('jade',x,3,z-3,3,1,1)
 }
}
if(!install(rig,products,'escapement_crab')){
 const [j,b,d]=rig('escapement_crab','A six-legged mechanic tests worn gear teeth with two hinged pincers.',60,10,1.45,1.1,.48,.42)
 b('ink',0,8,0,18,8,14)
 b('bronze',0,11,0,20,3,16)
 b('ivory',0,14,0,17,4,13)
 b('face',0,9,-8,9,7,2)
 j('gear',0,16,0)
 b('bronze',0,16,0,10,2,10)
 b('jade',0,17,0,6,2,6,0,0,45)
 for(let i=0;i<8;i++)b('gold',6*Math.sin(i*Math.PI/4),17,6*Math.cos(i*Math.PI/4),3,3,4,0,0,i*45)
 for(const s of sides){
  for(let i=0;i<3;i++){
   const z=i*6-4
   j('leg'+(s+2)+i,s*8,8,z)
   b('bronze',s*12,8,z,9,3,3,-s*8)
   b('ivory',s*16,5,z,4,8,4,s*24)
   b('ink',s*17.5,1.5,z,3,3,3)
  }
  j('arm'+(s+2),s*7,9,-5)
  b('bronze',s*10,9,-10,5,5,12,0,0,-s*26)
  b('robe',s*13,10,-15,9,8,9)
  b('gold',s*13,10,-12,10,9,3)
  b('ivory',s*16,10,-21,4,6,8,0,0,s*14)
  b('jade',s*13,14,-16,4,1,4,0,0,45)
  j('claw'+(s+2),s*10,10,-17,'arm'+(s+2))
  b('gold',s*9,10,-21,3,5,8,0,0,-s*12)
 }
}
if(!install(rig,products,'equinox_ray')){
 const [j,b,d]=rig('equinox_ray','A sky ray sweeps dust from the star charts with articulated porcelain fins. Its tail marks true north.',76,16,1.4,1.3,.57,.52)
 b('ink',0,16,0,14,8,25)
 b('ivory',0,19,-2,16,5,19)
 b('bronze',0,21,-1,10,2,18)
 b('ivory',0,22,-1,8,2,16)
 b('gold',0,23,0,8,2,8,0,0,45)
 b('jade',0,24,0,5,2,5,0,0,45)
 b('face',0,16,-13,11,7,2)
 for(const s of sides){
  b('gold',s*7,16,-14,3,4,10,0,12,-s*18)
  b('jade',s*8.5,17,-19,2,2,3)
 }
 for(const s of sides){
  // Overlapping chords carry the travelling wave from nose to trailing edge.
  for(let i=0;i<4;i++){
   const x=s*(10+4*i),front=-12+i*3,back=12-i,depth=back-front
   j('fin'+(s+2)+'_'+i,s*(8+4*i),17,(front+back)/2,i?'fin'+(s+2)+'_'+(i-1):'heart')
   b('ink',x,16,(front+back)/2,4,3,depth)
   b('ivory',x,18,(front+back)/2,4,2,depth)
   b('gold',x,18,front,4,3,2)
   b(i%2?'gold':'bronze',x,18.8,back-2,4,1,2)
   b('jade',x,19,front+4,2,1,2,0,0,45)
  }
  j('tip'+(s+2),s*24,17,5,'fin'+(s+2)+'_3')
  b('bronze',s*27,17,6,8,3,6,0,0,-s*22)
  b('ivory',s*27,18.5,6,7,1,5,0,0,-s*22)
  b('gold',s*31,17,8,4,2,3,0,0,-s*22)
 }
 j('tail',0,16,11)
 b('gold',0,16,15,4,4,8)
 j('tail_mid',0,16,18,'tail')
 b('bronze',0,16,21,3,3,7)
 j('tail_end',0,16,24,'tail_mid')
 b('gold',0,16,27,2,2,7)
 b('jade',0,16,30,5,2,5,0,0,45)
}
if(!install(rig,products,'vellum_hare')){
 const [j,b,d]=rig('vellum_hare','A walking courier listens for a chime with two long ears and presents a sealed almanac.',41,16,1,1.6,.53,.21)
 b('robe',0,10,0,10,10,8)
 b('gold',0,7,0,11,2,9)
 b('ivory',0,11,5,13,6,5)
 for(const s of sides){
  b('bronze',s*6,11,5,2,7,6)
 }
 for(const s of sides){
  j('foot'+(s+2),s*3,6,0)
  b('ink',s*3,4,0,4,6,4)
  b('gold',s*3,1,-1,4,2,6)
 }
 j('mask',0,15,0)
 b('ivory',0,19,0,15,11,12)
 b('bronze',0,18,-6,13,9,2)
 b('face',0,18,-7,11,7,2)
 b('gold',0,23,-6,13,2,3)
 b('jade',0,24,-7.6,2,2,1,45)
 for(const s of sides){
  j('ear'+(s+2),s*4,23,0,'mask')
  b('ivory',s*6,28,0,4,11,4,-s*20)
  b('robe',s*6,28,-2,2,8,1,-s*20)
 }
 j('parcel',0,12,0)
 for(const s of sides)b('bronze',s*6,10,-4,3,4,8),b('ivory',s*6,10,-8.3,3,4,3)
 b('robe',0,9,-8,10,7,3)
 for(const y of [6,12])b('gold',0,y,-8,11,1,4)
 d(0,9,-10,4)
}
if(!install(rig,products,'vigil_cantor')){
 const [j,b,d]=rig('vigil_cantor','A choir of blue flames keeps time in the unlit stacks. The cantor swings two censers beneath a double brass crown.',59,24,1,2.65)
 b('ink',0,15,0,10,20,9)
 b('robe',0,11,0,13,12,11)
 b('gold',0,6,0,13,1,12)
 b('sigil',0,12,-6,7,19,2)
 b('bronze',0,23,0,12,6,11)
 for(const y of [20,26])b('gold',0,y,0,13,2,12)
 b('wax',0,32,0,9,13,9)
 b('ink',0,39,0,2,3,2)
 j('crown',0,32,0)
 for(const s of sides){
  for(const [r,y] of [[11,32],[8,28.7]]){
   b('bronze',s*r,y,0,2,3,2*r-2)
   b('bronze',0,y,s*r,2*r+2,3,2)
  }
  for(const a of sides){
   b('gold',s*11,33,a*11,4,4,4)
   b('jade',s*11,35,a*11,3,2,3)
  }
 }
 // Each rail carries the same outward-facing dial. Turn the side inlays
 // around X so their diamond faces lie in the YZ plane.
 for(const s of sides){
  for(const [material,radius,span,depth] of [
   ['gold',12,5,2],['ink',13,4,1],['jade',13.6,3,1],['star',14.2,2,1]
  ]){
   b(material,0,32,s*radius,span,span,depth,45)
   b(material,s*radius,32,0,depth,span,span,0,45)
  }
 }
 for(const s of sides){
  j('arm'+(s+2),s*5,20,0)
  b('robe',s*8,16,0,5,10,7,s*25)
  b('bronze',s*10,12,0,6,2,8,s*25)
  j('censer'+(s+2),s*10,12,0,'arm'+(s+2))
  b('ink',s*10,9,0,1,6,1)
  b('gold',s*10,7,0,5,2,5)
 }
}
secondWatch(rig,id=>install(rig,products,id))
menagerie(rig,products)
for(const p of products){
 p.grounded=/hart|crab|hare|carillon/.test(p.id)
 p.action??=({zenith_keeper:'calibrate',solstice_hart:'bow',escapement_crab:'pinch',equinox_ray:'bank',vellum_hare:'present',vigil_cantor:'chime'})[p.id]
 if(!p.custodian)for(const bone of p.bones)for(const c of bone.cubes){
  if(p.id==='solstice_hart'&&c.paint==='robe'&&c.size[0]===14)c.paint='vermillion'
  if(p.id==='vellum_hare'&&bone.name==='parcel'&&c.paint==='robe')c.paint='vermillion'
  if(p.id==='zenith_keeper'&&c.paint==='ivory'&&c.size[0]===9)c.paint='azure'
 }
}
