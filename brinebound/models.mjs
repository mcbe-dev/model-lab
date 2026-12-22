import {crew} from './crew/index.mjs'
export const products=[]
let p,b
const sides=[-1,1],rad=Math.PI/180
function start(id,action,story,span,center,width,height,color,yaw=.48,pitch=.26,ground=false){
 p={id,title:id.split('_').map(s=>s[0].toUpperCase()+s.slice(1)).join(' '),action,story,span,center,collision:{width,height},color,yaw,pitch,ground,mob:true,bones:[],joints:{}}
 products.push(p)
 joint('root',[0,0,0],null)
 joint('body',[0,center,0])
 return p
}
function joint(name,pivot,parent='root',wave=[0,0,0],accent=[0,0,0],phase=0,reach){
 b={name,pivot,cubes:[],...(parent?{parent}:{})}
 p.bones.push(b)
 // Reach slides a bone along its track during the signature motion.
 if(parent&&name!=='body')p.joints[name]={wave,accent,phase,...(reach?{reach}:{})}
}
function use(name){b=p.bones.find(v=>v.name===name)}
function box(paint,x,y,z,w,h,d,rz=0,rx=0,ry=0,inflate=0){
 b.cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],...(inflate?{inflate}:{}),...(rz||rx||ry?{pivot:[x,y,z],rotation:[-rx,ry,-rz]}:{})})
}
function line(m,x,y,X,Y,z,t,d=t){
 box(m,(x+X)/2,(y+Y)/2,z,Math.round(Math.hypot(X-x,Y-y)) +1,t,d,Math.atan2(Y-y,X-x)/rad)
}
function port(x,y,z,r,eyes=false){
 const n=r*2-1
 box('dark',x,y,z,n,n,2)
 for(let i=0;i<8;i++){
  const a=i*45
  box('bronze',x+r*Math.sin(a*rad),y+r*Math.cos(a*rad),z-.6,Math.ceil(.84*r),r>5?2:1,2,-a)
 }
 if(eyes){
  for(const s of sides)box('light',x+s*r*.48,y,z-1.1,2,3,1)
 }else box('light',x,y,z-1,n-2,n-2,1)
 for(const s of (eyes?sides:[0])){
  box('dark',x,y+s*r*.38,z-1.6,n,1,1)
  box('dark',x+s*r*.2,y,z-1.85,1,n,1)
 }
}
function helmet(y,r){
 const w=2*r
 box('reef',0,y,0,w-4,w,w-3)
 box('reef',0,y,0,w,w-5,w-4)
 box('bronze',0,y,0,w-5,w-5,w)
 for(const s of sides){
  box('bronze',s*(r-2),y,0,1,w-3,w-2)
  box('bronze',s*r,y,0,2,r+1,r+1)
  box('dark',s*(r+1),y,0,1,r,r)
  box('light',s*(r+1.4),y,0,1,r-2,r-2)
  box('dark',s*(r+1.8),y,0,1,1,r)
  box('dark',s*(r+1.85),y,0,1,r,1)
 }
 box('bronze',0,y+r,0,r+1,2,r+1)
 box('dark',0,y+r+1,0,r,1,r)
 for(const s of sides)box('light',s*1.5,y+r+1.4,0,2,1,r-2)
 box('bronze',0,y-r+.3,0,w-1,3,w-2)
 box('reef',0,y-r+.3,0,w,2,w-1)
 for(const s of [-2,-1,0,1,2])box(s%2?'gold':'bronze',s*r*.36,y-r+.3,-r,2,2,2)
 port(0,y,-r-.7,r-2,r>7)
}
function lamp(x,y,z){
 box('light',x,y,z,4,5,4)
 for(const s of sides){
  box('bronze',x,y+s*2.7,z,5,1,5)
  for(const t of sides)box('dark',x+s*2,y,z+t*2,1,5,1)
 }
 box('oak',x,y+4,z,2,2,2)
}
// The second crew follows the root style guide: one exaggerated feature, a calm body, small wide-set
// eyes with one catchlight texel and a blink bone, and stride legs that swing only while walking.
function eyes(x,y,z,parent,side=false){
 for(const s of sides){
  joint('blink_'+(s<0?'l':'r'),[s*x,y,z],parent)
  box('dark',s*x,y,z,1,1,1)
  if(side)box('shine',s*x,y,z+1,1,1,1)
  else box('shine',s*(x+1),y,z,1,1,1)
 }
 use(parent)
}
const tag=s=>s<0?'l':'r'
// The first three crews live one to a file in crew/.
for(const {model,ticks,finishes} of Object.values(crew)){
 model({start,joint,use,box,line,port,helmet,lamp,eyes,tag,sides,rad})
 Object.assign(p,ticks&&{ticks},finishes&&{finishes})
}
// The fourth crew is machinery in the mold of Cinder Foundry's Ember Rotor: a harbor appliance that runs
// itself, one lit porthole for a face, verdigris plate with bronze trim and rose enamel, ivory blades with
// dark bands and one part that spins. Spinning bones start with wheel_ so their loops may close whole
// turns away. Their water and smoke use stock particles at an outlet locator.
function rotor(name,x,y,z,reach){
 joint(name,[x,y,z],'body')
 box('dark',x,y,z,5,2,5)
 box('rose',x,y+1.5,z,3,1,3)
 for(const s of sides){
  box('rose',x+s*5,y,z,5,1,3)
  box('blade',x+s*(7.5+reach/2),y,z,reach,1,3)
  box('rose',x,y,z+s*5,3,1,5)
  box('blade',x,y,z+s*(7.5+reach/2),3,1,reach)
 }
}
function stockOutlet(effect,x,y,z){p.stockEmitter={effect,point:[x,y,z]}}
function rivets(y,z,dx,dy){
 for(const s of sides)for(const t of sides)box('gold',s*dx,y+t*dy,z,1,1,1)
}
// A straight bar between two points, whichever way it leans.
function strut(paint,[x,y,z],[X,Y,Z],t,d=t){
 const [a,b,c]=[X-x,Y-y,Z-z],n=Math.hypot(a,b,c)
 box(paint,(x+X)/2,(y+Y)/2,(z+Z)/2,Math.max(1,Math.round(n)),t,d,Math.atan2(b,a)/rad,0,-Math.asin(c/n)/rad)
}
// Eight bars close into a ring of radius r around (x, y, z). It faces forward, or sideways with axis 'x',
// or up with axis 'y'. The small inflate closes the corners that whole-number sizes leave open. Every other
// bar sits a quarter unit back along the axis, so the overlapping ends never share a plane.
function hoop(paint,x,y,z,r,t=2,depth=2,axis='z',skip=()=>false){
 const side=.8284*(r+t/2),n=Math.max(1,Math.floor(side+.6)),g=+Math.max(0,(side-n)/2).toFixed(2)
 for(let i=0;i<8;i++){
  const a=i*45,s=r*Math.sin(a*rad),c=r*Math.cos(a*rad),o=i%2?.25:0
  if(skip(a))continue
  if(axis==='z')box(paint,x+s,y+c,z+o,n,t,depth,-a,0,0,g)
  else if(axis==='x')box(paint,x+o*Math.sign(-x||1),y+c,z+s,depth,t,n,0,a,0,g)
  else box(paint,x+s,y-o,z+c,n,depth,t,0,0,a,g)
 }
}
// The one lit porthole. (x, y, z) sits on the hull face and out is -1 on the bow or +1 on the stern. The lens
// is recessed one unit behind its bolted ring.
function porthole(x,y,z,r,out=-1,glass='lens'){
 const n=2*r-1
 box(glass,x,y,z+out*.25,n,n,1)
 hoop('collar',x,y,z+out*.75,r,r>2?2:1,2)
}
function sidelight(s,x,y,z,r,glass='lamp'){
 const n=2*r-1
 box(glass,x+s*.25,y,z,1,n,n)
 hoop('collar',x+s*.5,y,z,r,1,1,'x')
}
// An eight-sided tire from four crossed slabs, so it rolls without digging its corners in. The hub plate is
// painted round. A brake drum closes the inner side of a wheel that sits beside the hull.
function roller(x,r,z,w,faces=[Math.sign(x)]){
 const D=2*r,s=Math.round(.43*D),n=Math.max(3,D-4)
 box('rubber',x,r,z,w,D,s);box('rubber',x,r,z,w,s,D)
 for(const a of [45,-45])box('rubber',x,r,z,w,D,s,0,a,0,-.25)
 for(const f of faces){
  box('hub',x+f*w/2,r,z,1,n,n)
  box('gilt',x+f*(w/2+.5),r,z,1,n%2?1:2,n%2?1:2)
 }
 if(faces.length===1)box('iron',x-faces[0]*(w/2-.25),r,z,1,n-1,n-1)
}
function wheels(r,x,zs,paint,rim){
 for(const s of sides)for(const [i,z] of zs.entries()){
  joint('wheel_'+tag(s)+(zs.length>1?i:''),[s*x,r,z],'body')
  rim(s*x,r,z,s)
 }
 use('body')
}
start('bilge_rotor','pump','A bilge pump that grew a rotor and climbed out of the hold. It hovers along the quay, peers through its one porthole and works its side handle to pump the puddles dry.',46,20,1,1.7,'#31746b',.62,.26)
box('reef',0,20,0,12,12,12)
box('rose',0,24.5,0,13,3,13)
box('bronze',0,15,0,13,2,13)
box('dark',0,13,0,8,2,8)
box('bronze',0,27,0,6,2,6)
box('dark',0,29,0,3,2,3)
port(0,19.5,-6.7,4)
rivets(19.5,-6.4,5,4)
box('rose',0,20,7,8,7,2)
for(const y of [18,20,22])box('dark',0,y,8.2,6,1,1)
box('bronze',8.5,19,1,4,9,4)
box('reef',8.5,24.5,1,5,2,5)
box('bronze',-7.5,17,-1,3,2,2)
box('bronze',-9.5,15.5,-1,2,5,2)
box('reef',-9.5,13.5,-1,3,1,3)
joint('handle',[8.5,25,1],'body')
box('dark',8.5,27.5,1,1,5,1)
box('pearl',8.5,30.5,-1.5,1,1,6)
rotor('wheel_rotor',0,31,0,10)
stockOutlet('water_drop',-9.25,11.75,-.75)
p.note='The rotor turns three times per idle loop and twice per one-second travel loop.'

start('screw_sub','dive','A one-seat salvage submarine that learned to steer itself. It cruises a hand above the seabed with its screw turning and noses into a dive whenever the periscope spots something shiny.',44,16,1,1.3,'#509b7d',.78,.24)
box('reef',0,16,0,10,10,18)
box('reef',0,16,0,8,12,16)
box('reef',0,16,0,12,8,16)
box('reef',0,16,-10,8,8,2)
box('rose',0,22.5,-1,4,1,12)
for(const z of [-5,5]){
 box('bronze',0,16,z,11,11,2)
 box('bronze',0,16,z,13,9,2)
 box('bronze',0,16,z,9,13,2)
}
port(0,16,-11.7,4)
box('reef',0,24.5,1,6,5,7)
box('bronze',0,27.5,1,7,1,8)
box('reef',0,16,10,8,8,2)
box('reef',0,16,12,6,6,2)
box('dark',0,16,14,2,2,2)
box('rose',0,16,10.5,15,1,3)
box('rose',0,16,10.5,1,13,3)
for(const s of sides)box('gold',s*6.5,16,-8,1,2,2)
joint('periscope',[0,27,2],'body')
box('bronze',0,30,2,2,6,2)
box('bronze',0,33,1,2,2,4)
box('light',0,33,-1.5,1,1,1)
joint('wheel_screw',[0,16,15.5],'body')
box('bronze',0,16,15.5,3,3,1)
for(const s of sides){
 box('blade',0,16+s*4,15.5,2,5,1)
 box('blade',s*4,16,15.5,5,2,1)
}
stockOutlet('water_bubble',.25,16.25,17.25)
p.note='The screw turns three times per idle loop and four times per one-second travel loop.'

start('paddle_tug','toot','A harbor tug that came ashore on its own paddle wheels. It rolls along the quay at a steady clip and gives a cheerful toot from its funnel whenever it passes another boat.',57,9,1.2,1.5,'#d83356',.7,.24,true)
box('rose',0,8,0,10,5,20)
box('rose',0,4.5,0,8,2,18)
box('rose',0,8.5,-11.5,6,4,3)
box('bronze',0,11,0,11,1,21)
box('dark',0,6.5,-10.5,11,1,1)
box('reef',0,15.5,-3,8,8,7)
box('rose',0,20.5,-3,10,2,9)
port(0,15.5,-7.2,3)
box('bronze',0,15,6,4,7,4)
box('rose',0,16,6,5,2,5)
box('dark',0,19.5,6,3,2,3)
for(const s of sides){
 box('reef',s*7.5,14.5,0,3,2,12)
 box('reef',s*7.5,16.5,0,3,2,7)
 box('gold',s*9.25,14.5,0,1,1,1)
}
wheels(6.5,7.5,[0],'rose',(x,y,z,s)=>{
 box('rose',x,y,z,2,13,5)
 box('rose',x,y,z,2,5,13)
 box('rose',x,y,z,2,9,9,0,45)
 box('blade',x+s*1.25,y,z,1,11,2)
 box('blade',x+s*1.25,y,z,1,2,11)
 box('bronze',x+s*2,y,z,1,3,3)
})
stockOutlet('smoke',.25,21.75,6.25)
p.wheel=6.5
p.note='The carriage rolls level on two paddle wheels. Each wheel makes one full turn per one-second travel loop, about 2.6 blocks of rolling.'

start('winch_crawler','haul','A salvage winch on four wheels with a crane arm bolted to the cab. It trundles along the wreck line, lowers its hook over the side and reels up whatever it catches.',46,8,1.1,1.8,'#b85a30',.68,.24,true)
box('rose',0,6,0,12,4,18)
box('bronze',0,8.5,0,13,1,19)
box('dark',0,3.5,0,10,1,14)
box('reef',0,13.5,-4,10,9,8)
box('bronze',0,18.5,-4,11,1,9)
port(0,13.5,-8.7,3)
for(const s of sides)box('bronze',s*5.5,12,5,1,6,6)
box('dark',0,9.5,5,8,1,4)
joint('wheel_drum',[0,12.5,5],'body')
box('rose',0,12.5,5,9,5,5)
box('blade',0,12.5,5,10,1,6)
box('blade',0,12.5,5,10,6,1)
joint('boom',[0,19,-2],'body')
box('bronze',0,23,-2,2,8,2)
box('bronze',0,27.5,-8,2,2,14)
box('reef',0,27.5,-15,3,3,3)
box('rose',0,25,-4,1,3,5,0,40)
joint('cable',[0,26,-15],'boom')
box('dark',0,23,-15,1,6,1)
joint('hook',[0,20,-15],'boom')
box('reef',0,19.5,-15,3,2,3)
box('bronze',0,17,-15,1,3,1)
box('bronze',.5,15.5,-15,2,1,1)
box('bronze',1,16.5,-15,1,1,1)
wheels(3.5,7,[-5,6],'dark',(x,y,z,s)=>{
 box('dark',x,y,z,2,7,3)
 box('dark',x,y,z,2,3,7)
 box('dark',x,y,z,2,5,5)
 box('blade',x+s*.6,y,z,1,5,1)
 box('blade',x+s*.6,y,z,1,1,5)
 box('bronze',x+s*1.2,y,z,1,2,2)
})
p.wheel=3.5
p.note='The carriage rolls level on four separate wheels. Each wheel makes two full turns per one-second travel loop while the winch drum stays still.'

start('beacon_buoy','flash','A channel buoy that slipped its mooring and took up hopping on a spring. It bounces along the harbor mouth, and its beacon spins up to flash a warning at anything that comes too close.',46,13,.8,1.8,'#f95266',.6,.24,true)
box('reef',0,7.5,0,12,1,12)
box('rose',0,10,0,10,4,10)
box('rose',0,10,0,12,2,8)
box('pearl',0,13.5,0,11,3,11)
box('rose',0,17,0,10,4,10)
box('rose',0,17,0,8,2,12)
box('bronze',0,20,0,8,2,8)
port(0,13.5,-6.4,3)
for(const s of sides)for(const t of sides)box('bronze',s*3.5,24,t*3.5,1,6,1)
box('reef',0,27.5,0,9,1,9)
box('gold',0,29,0,2,2,2)
box('light',0,23.5,0,3,4,3)
joint('wheel_lamp',[0,23.5,0],'body')
for(const s of sides)box('bronze',s*2.5,23.5,0,1,5,4)
joint('foot',[0,6,0],'body')
box('dark',0,7,0,2,7,2)
box('bronze',0,6,0,5,1,5)
box('dark',0,4.5,0,3,2,3)
box('bronze',0,3,0,5,1,5)
box('reef',0,1,0,8,2,8)
p.note='The beacon shutter turns twice per idle loop. Each travel loop is one hop on the spring foot.'

start('bell_strider','vent','An old diving bell that grew two piston legs and walked out of the sea. It strides the wreck on long brass shins and vents a rush of bubbles from its crown when it stops to look around.',58,26,1,2.5,'#205052',.6,.22,true)
box('reef',0,28,0,12,10,12)
box('reef',0,34,0,10,2,10)
box('reef',0,36,0,6,2,6)
box('bronze',0,38,0,3,2,3)
box('bronze',0,22.5,0,14,2,14)
box('dark',0,21,0,12,1,12)
box('rose',0,32.5,0,13,2,13)
port(0,26.5,-6.7,4)
for(const s of sides){
 box('bronze',s*6.5,27,0,1,5,5)
 box('dark',s*7,27,0,1,3,3)
}
box('dark',0,34,7.5,2,2,5)
box('dark',0,31,10,2,6,2)
for(const s of sides){
 joint('leg_'+tag(s),[s*4,22,0],'body')
 box('bronze',s*4,18,0,4,8,4)
 box('rose',s*4,13.5,0,5,2,5)
 joint('shin_'+tag(s),[s*4,13,0],'leg_'+tag(s))
 box('foam',s*4,8,0,2,10,2)
 box('bronze',s*4,1.5,-1,5,3,7)
 box('pearl',s*4,1,-5,5,2,1)
}
stockOutlet('water_bubble',.25,39.75,.25)
p.note='The legs carry the bell in a stiff two-beat stride.'

// The fifth crew races. Each kart is a machine in the same mold as the fourth crew: porthole lamps,
// verdigris plate, bronze trim, rose enamel and ivory blade spokes. The body bone carries the whole kart for
// spins, slides and drops. The sprung chassis rides on it, so suspension moves never push a wheel through the
// floor. Every hidden part (booster, nitro stage, launcher, flag mast and all smoke, spark and flame cubes)
// is parked fully inside a closed housing and only comes out when a clip moves it, so no clip has to hide it.
function kartStart(id,story,span,color,{seat,collision=[1.3,1.1],yaw=.66,pitch=.34,film={yaw:2.6,pitch:.42},...rest}){
 start(id,'boost',story,span,7,collision[0],collision[1],color,yaw,pitch,true)
 p.film=film
 // The body bone carries the whole kart from the floor. The sprung chassis rides on it.
 p.bones[1].pivot=[0,0,0]
 joint('chassis',[0,4,0],'body')
 p.joints={}
 p.kart={seat,wheels:[],rear:[],parked:[],portals:new Set(),middle:7,drop:11,sag:1,...rest}
}
// A portal is a surface cube that a parked part passes through on its way out, such as a hatch well.
const portal=()=>p.kart.portals.add(b.cubes.at(-1))
// Mark every cube of the current bone that sits above a parked part's housing inside its footprint, so the
// part may pass through it on the way out.
function portalsAbove(x,z,wx,wz,from){
 for(const c of b.cubes){
  const [cx,cz]=[c.origin[0]+c.size[0]/2,c.origin[2]+c.size[2]/2]
  if(c.origin[1]>=from-.01&&Math.abs(cx-x)<(c.size[0]+wx)/2-.01&&Math.abs(cz-z)<(c.size[2]+wz)/2-.01)p.kart.portals.add(c)
 }
}
// Parked bones start inside a housing. Clips move them by `out` to their working spot.
function parked(name,park,parent,out){
 joint(name,park,parent)
 p.kart.parked.push(name)
 if(out)p.kart.fx??={},p.kart.fx[name]=out
}
function tire(name,x,r,z,w,parent){
 joint(name,[x,r,z],parent)
 // A center wheel, as on the cycle, shows its hub on both sides.
 roller(x,r,z,w,x?[Math.sign(x)]:sides)
 p.kart.wheels.push({name,x,r,z,w})
}
// Front wheels steer on knuckles. A short bronze kingpin arm faces the body.
function axle(front,x,r,z,w){
 if(front)for(const s of sides){
  const k='knuckle_'+tag(s)
  joint(k,[s*x,r,z],'body')
  box('bronze',s*(x-w/2-.5),r,z,1,2,2)
  tire('wheel_f'+tag(s),s*x,r,z,w,k)
 }else for(const s of sides){
  tire('wheel_r'+tag(s),s*x,r,z,w,'body')
  p.kart.rear.push({x:s*x,r,z,w})
 }
 use('chassis')
}
// Empty driver seat: a buttoned cushion and back in a brass shell. The space above the cushion and ahead of
// it stays clear for the rider.
function seat(z,y,paint='quilt'){
 box(paint,0,y-1,z,8,2,6)
 box('iron',0,y-2.5,z,6,1,5)
 box(paint,0,y+4,z+3.5,8,8,2)
 for(const s of sides){box('brass',s*4.5,y+4,z+3.5,1,9,3);box('brass',s*4.5,y+1,z+.5,1,3,5)}
 box('brass',0,y+4,z+4.75,8,7,1)
}
// A ship's wheel on a short column. It turns with the steer layer.
function helm(y,z){
 box('iron',0,y-2.5,z-1.5,2,5,1)
 box('brass',0,y,z-1.5,3,3,1)
 joint('helm',[0,y,z],'chassis')
 hoop('brass',0,y,z,3,1,1)
 // Two long spokes cross under the hub. Four short grips stand on the rim between them. They sit a little
 // forward of the rim, so no two faces share a plane.
 box('timber',0,y,z-.3,1,9,1);box('timber',0,y,z-.3,9,1,1)
 for(const a of [45,135,225,315])box('timber',4*Math.sin(a*rad),y+4*Math.cos(a*rad),z-.3,1,2,1,-a)
 box('gilt',0,y,z-.3,2,2,2)
 use('chassis')
}
// Two hatch plates hinge at the deck edges over a dark well. Under them the booster housing sits parked.
// Stage two (nitro tube, tanks and the long flame) is parked inside the booster.
function boosterRig({x=0,y,z,top,hw,len,nozzle=[0,0,3.5],core=2.6}){
 box('dark',x,top,z,2*hw-2,1,len-2)
 portal()
 portalsAbove(x,z+1.5,6,6,y+2)
 for(const s of sides){
  joint('hatch_'+tag(s),[x+s*hw,top+1,z],'chassis')
  box('plate',x+s*hw/2,top+1,z,hw,1,len)
  box('hazard',x+s*.75,top+1.5,z,1,1,len-1)
 }
 parked('booster',[x,y,z],'chassis')
 box('enamel',x,y,z-.5,5,3,6)
 box('brass',x,y,z-2,6,4,1)
 box('brass',x,y,z+2,6,4,1)
 for(const s of sides){box('iron',x+s*1.5,y,z+3,2,2,1);box('gilt',x+s*2.5,y,z,1,1,2)}
 box('hazard',x,y+1.75,z,3,1,3)
 parked('nitro',[x,y,z],'booster')
 box('enamel',x,y,z,3,3,5)
 box('brass',x,y,z+2,4,4,1)
 box('iron',x,y,z+core,2,2,1)
 for(const s of sides){
  parked('tank_'+tag(s),[x,y,z],'booster')
  box('verdigris',x,y,z,2,2,5)
  box('gilt',x,y,z-3,1,1,1)
  for(const t of sides)box('brass',x,y,z+t*1.5,3,3,1)
 }
 // Flame pivots sit at the front of the flame, so the flame grows backward from the nozzle.
 for(const s of sides){
  parked('flame_0'+tag(s),[x+s*1.5,y,z-3],'booster')
  box('flare',x+s*1.5,y,z-1,2,2,4)
  box('light',x+s*1.5,y,z-.5,1,1,5)
 }
 parked('flame_1',[x,y,z-3],'nitro')
 box('flare',x,y,z,4,4,5)
 box('light',x,y,z+.5,2,2,6)
 box('violet',x,y,z-.5,3,3,3)
 p.kart.booster={x,y,z,top,nozzle,core}
 use('chassis')
}
// The item launcher pops up through a lid in the nose and fires forward.
function launcherRig({y,z,top,lid=6,parent='chassis'}){
 use(parent)
 box('dark',0,top,z,3,1,lid-1)
 portal()
 portalsAbove(0,z,3,lid-1,y+1.5)
 joint('lid',[-2,top+1,z],parent)
 box('enamel',0,top+1,z,4,1,lid)
 box('gilt',1,top+1.5,z,1,1,2)
 parked('launcher',[0,y,z+1],parent)
 box('brass',0,y,z+1,3,3,3)
 box('iron',0,y,z,2,2,3)
 box('gilt',0,y,z-1.6,1,1,1)
 p.kart.launcher={y,z,top}
 use('chassis')
}
// A two-stage mast with a checkered tin pennant is parked in the deck for the finish line. The pennant is three
// panels that lie side by side in the housing and slide out of each other once they are up.
function mastRig({x,y,z,top,reach=[7,5]}){
 box('iron',x+1.5,top+.5,z,5,1,2)
 portal()
 portalsAbove(x+1.25,z,4,1.6,y+2)
 parked('mast',[x,y,z],'chassis')
 box('brass',x,y,z,1,5,1)
 parked('mast2',[x,y,z],'mast')
 box('gilt',x,y,z,1,5,1)
 let parent='mast2'
 for(const [i,dz] of [0,.25,-.25].entries()){
  const name='flag'+(i||'')
  parked(name,[x+.5,y,z],parent)
  box('flag',x+2,y,z+dz,3,5,1)
  parent=name
 }
 p.kart.mast={x,y,z,top,reach}
 use('chassis')
}
// A cast bronze screw driven by the engine. The rev layer turns it about its shaft.
function fan(x,y,z,reach,blades=3,wide=3){
 joint('wheel_fan',[x,y,z],'chassis')
 for(let i=0;i<blades;i++){
  const a=i*360/blades,R=reach/2+.5
  box('screw',x+R*Math.sin(a*rad),y+R*Math.cos(a*rad),z,wide,reach,1,-a,0,30)
 }
 box('brass',x,y,z,2,2,2)
 box('gilt',x,y,z+1.25,1,1,1)
 use('chassis')
}

// Hull Racer: a lifeboat hull cut down into a kart.
kartStart('hull_racer','A lifeboat hull that the salvage crew cut down, bolted to four wheels and fitted with a booster from a wrecked torpedo. One porthole lamp leads the way and the deck hatches hide a nitro stage behind the seat.',46,'#31746b',
 {seat:{z:2,y:6},exhaust:[[4.5,8,16.9],[-4.5,8,16.9]],rollTurns:2,rearRadius:4.5})
axle(true,9,3,-10,3)
axle(false,9,4.5,10,3)
box('reef',0,3,4,14,2,20)
box('reef',0,3,-10,10,2,12)
box('dark',0,2,0,10,1,26)
for(const s of sides){
 box('reef',s*5.5,5.5,2,3,5,14)
 box('bronze',s*5.5,8.5,2,3,1,14)
 box('rose',s*7,5.5,2,1,2,10)
 box('gold',s*7.1,5.5,-2,1,1,1);box('gold',s*7.1,5.5,4,1,1,1)
}
// A solid bow ahead of the rider's feet carries the lamp and hides the item launcher.
box('reef',0,6.5,-12,10,7,10)
box('reef',0,5.5,-12,12,5,8)
for(const s of sides){box('rose',s*4.5,10.5,-12,1,1,8);box('gold',s*6.1,5.5,-15,1,1,1);box('gold',s*5.1,8.5,-15,1,1,1)}
box('bronze',0,11,-8,4,2,2)
box('bronze',0,3.5,-17.5,14,2,1)
port(0,7,-17.6,3)
seat(2,6)
helm(12.5,-6.5)
box('reef',0,6,11,12,6,8)
for(const s of sides)box('rose',s*4.5,9.5,11,3,1,8)
box('bronze',0,3.5,15.5,14,2,1)
for(const s of sides){box('bronze',s*4.5,8,15.5,2,2,1);box('dark',s*4.5,8,16.2,1,1,1)}
box('dark',0,5.5,15.6,1,1,2)
boosterRig({y:6,z:11,top:10,hw:4,len:8})
launcherRig({y:7,z:-12.5,top:10})
mastRig({x:0,y:9,z:5.5,top:14.5})
fan(0,5.5,17.2,4,3,3)
p.note='The wheels make one turn per meter of rolling driven by the measured speed, so they never wind backwards between states.'

// Bathy Buggy: a bathysphere crew cab on four balloon tires with snorkel exhausts.
kartStart('bathy_buggy','A dune buggy built around the open crew ring of a retired bathysphere. It rides high on four balloon tires, breathes through two snorkel stacks and keeps its booster in the engine bell behind the seat.',54,'#509b7d',
 {seat:{z:1,y:9},exhaust:[[6.5,19.5,5.5],[-6.5,19.5,5.5]],puffTravel:[0,7,4],rollTurns:1,rearRadius:5,middle:9})
axle(true,10,5,-10,3)
axle(false,10,5,10,3)
box('reef',0,6,1,14,2,24)
box('dark',0,4.5,1,10,1,20)
// The crew ring: two curved side walls with portholes either side of the seat.
for(const s of sides){
 box('reef',s*6,10,.5,2,6,11)
 box('reef',s*5.5,10,.5,3,4,11)
 box('bronze',s*6,13.5,.5,3,1,11)
 for(const z of [-3,3])box('gold',s*7.2,12,z,1,1,1)
 box('dark',s*7.2,9,-3.5,1,2,2)
 box('light',s*7.4,9,-3.5,1,1,1)
}
box('reef',0,8.5,-12,12,7,8)
box('reef',0,7.5,-12,12,5,6)
box('bronze',0,12.5,-12,10,1,6)
box('bronze',0,5.5,-16.5,16,2,1)
for(const s of sides)port(s*3.5,8.5,-16.7,2)
box('rose',0,11.5,-16.2,10,1,1)
box('bronze',0,13,-10,4,2,2)
seat(1,9)
helm(15,-8)
box('reef',0,9.5,11,12,7,8)
box('reef',0,9,11,10,7,9)
for(const s of sides){box('rose',s*4.5,13.5,11,3,1,8);box('bronze',s*6.5,16,5.5,2,6,2);box('dark',s*6.5,19.25,5.5,1,1,1);box('reef',s*6.5,18.5,5.5,3,1,3)}
box('bronze',0,6.5,15.5,14,2,1)
box('dark',0,9.5,15.6,1,1,2)
boosterRig({y:9.5,z:11,top:13,hw:4,len:8})
launcherRig({y:8.5,z:-13,top:13})
mastRig({x:0,y:12,z:4.5,top:17.5})
fan(0,9.5,16.6,2)
p.note='The balloon tires turn once per 1.96 meters, driven by the measured speed.'

// Anchor Dragster: a long, low rail with a ship's anchor for a rear wing.
kartStart('anchor_dragster','A long, low dragster with tiny front wheels, fat rear slicks and a ship\'s anchor bolted across its tail. The flukes curl up beside the slicks and the booster fires straight over the anchor stock.',52,'#d83356',
 {seat:{z:2,y:5},exhaust:[[4.5,6.5,15.4],[-4.5,6.5,15.4]],rollTurns:1,rearRadius:5,film:{yaw:2.45,pitch:.42}})
axle(true,6,2.5,-17,2)
axle(false,9,5,9,4)
box('rose',0,3,2,8,2,18)
box('rose',0,3,-13,6,2,12)
box('dark',0,2,-4,4,1,28)
box('rose',0,6,-13,6,4,14)
box('rose',0,5.5,-13,8,3,10)
box('bronze',0,8.5,-14,4,1,10)
box('rose',0,5,-21,4,2,2)
port(0,6,-20.6,2)
for(const s of sides){box('bronze',s*3.5,7.5,-17,1,1,4);box('gold',s*4.1,5.5,-9,1,1,1)}
// Side rails around the cockpit.
for(const s of sides){box('rose',s*4.5,6,2,1,4,10);box('bronze',s*4.5,8.5,2,1,1,10)}
box('bronze',0,9.5,-9,4,1,2)
seat(2,5,'reef')
helm(11,-7.5)
box('reef',0,7,10,10,6,8)
box('reef',0,7,10,8,8,6)
for(const s of sides){box('bronze',s*4.5,6.5,14.5,2,2,1);box('dark',s*4.5,6.5,14.6,1,1,2);box('rose',s*4,10.5,10,2,1,8)}
box('bronze',0,4,14.5,10,2,1)
box('dark',0,7,14.4,1,1,2)
// The anchor lies across the tail below the flame line: stock as a bumper bar, flukes curling up at the ends.
box('bronze',0,3.5,16,4,3,2)
box('bronze',0,4,17.5,16,1,1)
for(const s of sides){line('rose',s*3,3,s*8,6,17.5,2,2);box('rose',s*8.5,7,17.5,2,3,2);box('gold',s*8.5,9,17.5,1,1,1)}
box('rose',0,3,18.5,6,2,1)
box('gold',0,6,16.5,2,2,2)
// The core sits a little deeper so it clears the hull's back face while parked.
boosterRig({y:7,z:10.5,top:10,hw:4,len:7,core:2.4})
launcherRig({y:6,z:-13,top:9})
mastRig({x:0,y:8,z:5.5,top:13.5})
fan(0,7,15.4,2)
p.note='The rear slicks turn once per 1.96 meters and the small front wheels twice, both driven by the measured speed.'

// Torpedo Cycle: a practice torpedo with a saddle, two wheels and a lamp on the fork.
kartStart('torpedo_cycle','A practice torpedo that the crew fitted with a saddle, two wheels and a steering fork. The porthole lamp turns with the bars, and the tail fairing hides the booster that once drove the torpedo.',46,'#205052',
 {seat:{z:3,y:13},exhaust:[[3,13,16.9],[-3,13,16.9]],rollTurns:1,rearRadius:4.5,bike:true,collision:[.8,1.2],film:{yaw:2.5,pitch:.38}})
joint('fork',[0,4.5,-12],'body')
for(const s of sides){box('bronze',s*2.5,9,-12,1,9,2);box('dark',s*2.5,4.5,-12,1,2,2)}
box('reef',0,12,-13,6,5,5)
box('bronze',0,14,-9.5,2,2,3)
box('dark',0,15,-8.5,10,1,1)
for(const s of sides)box('dark',s*5.5,15,-8.5,2,2,2)
port(0,12,-15.8,2)
tire('wheel_f',0,4.5,-12,3,'fork')
use('body')
tire('wheel_r',0,4.5,12,3,'body')
p.kart.rear.push({x:0,r:4.5,z:12,w:3})
use('chassis')
box('reef',0,8,0,6,6,13)
box('reef',0,8,0,8,4,12)
box('rose',0,8,-5.5,7,5,1)
box('rose',0,8,5.5,7,5,1)
for(const s of sides){box('bronze',s*4.1,8,0,1,2,8);box('gold',s*4.2,8,-3,1,1,1);box('gold',s*4.2,8,3,1,1,1)}
box('dark',0,4.5,0,4,1,10)
box('rose',0,12,2,5,2,7)
box('dark',0,11,-4,4,2,3)
box('reef',0,15,11,8,6,9)
box('reef',0,15,11.5,6,5,10)
for(const s of sides){box('rose',s*4.1,15,11,1,2,7);box('bronze',s*3,13,16,2,2,1);box('dark',s*3,13,16.4,1,1,1)}
box('dark',0,15,16.1,1,1,2)
box('bronze',0,12,7.5,2,1,4)
boosterRig({y:15,z:11.5,top:18,hw:4,len:7})
launcherRig({y:12,z:-13,top:14.5,lid:4,parent:'fork'})
mastRig({x:0,y:15,z:7,top:18})
fan(0,15,17.1,2)
p.note='Both wheels turn once per 1.77 meters, driven by the measured speed. The bike leans into turns instead of turning a pair of front wheels.'
