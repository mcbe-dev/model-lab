// Parts that the machines and karts share. kit() takes the box helpers from models.mjs and returns them together
// with the parts below, so a member lists what it needs in the arguments of its model().
//
// Units are model pixels, 16 to a block. The bow points to -z and the floor is y = 0. Every size is a whole number.
// The surfaces (plate, brass, enamel and so on) are drawn in plates.mjs.
export function kit(dsl){
 const {joint,use,box,tag,sides,rad}=dsl
 const {sin,cos,atan2,asin,hypot,sign,abs,round,floor,max,min}=Math
 let p
 const start=(...a)=>p=dsl.start(...a)

 // ---- plain shapes ----------------------------------------------------------------------------------------
 // A straight bar between two points, whichever way it leans.
 function strut(paint,[x,y,z],[X,Y,Z],t,d=t){
  const [a,b,c]=[X-x,Y-y,Z-z],n=hypot(a,b,c)
  return box(paint,(x+X)/2,(y+Y)/2,(z+Z)/2,max(1,round(n)),t,d,atan2(b,a)/rad,0,-asin(c/n)/rad)
 }
 // A box whose local x and y axes point along u and v, for plates that lean in two directions at once.
 function slab(paint,[x,y,z],[w,h,d],u,v,inflate=0){
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>{const n=hypot(...a);return a.map(c=>c/n)}
  const X=unit(u),k=dot(v,X),Y=unit(v.map((c,i)=>c-k*X[i])),Z=X[0]*Y[1]-X[1]*Y[0]
  return box(paint,x,y,z,w,h,d,atan2(X[1],X[0])/rad,atan2(Y[2],Z)/rad,-asin(max(-1,min(1,X[2])))/rad,inflate)
 }
 // Eight bars close into a ring of radius r around (x, y, z). It faces forward, or sideways with axis 'x', or up
 // with axis 'y'. The small inflate closes the corners that whole-number sizes leave open. Every other bar sits a
 // quarter unit back along the axis, so the overlapping ends never share a plane. skip(angle) leaves bars out.
 function hoop(paint,x,y,z,r,t=2,depth=2,axis='z',skip=()=>false){
  const side=.8284*(r+t/2),n=max(1,floor(side+.6)),g=+max(0,(side-n)/2).toFixed(2)
  for(let i=0;i<8;i++){
   const a=i*45,s=r*sin(a*rad),c=r*cos(a*rad),o=i%2?.25:0
   if(skip(a))continue
   if(axis==='z')box(paint,x+s,y+c,z+o,n,t,depth,-a,0,0,g)
   else if(axis==='x')box(paint,x+o*sign(-x||1),y+c,z+s,depth,t,n,0,a,0,g)
   else box(paint,x+s,y-o,z+c,n,depth,t,0,0,a,g)
  }
 }
 // An upright eight-sided drum from four crossed slabs. The diagonal pair sits a quarter unit lower, so the ledges
 // that show around a narrower ring never share a plane.
 function staves(paint,x,y,z,r,h){
  const D=2*r,s=round(.8284*r)
  box(paint,x,y,z,D,h,s);box(paint,x,y,z,s,h,D)
  for(const a of [45,-45])box(paint,x,y-.25,z,D,h,s,0,0,a)
 }

 // The same drum on its side, for a hull that runs from bow to stern.
 function barrel(paint,x,y,z,r,d){
  const D=2*r,s=round(.8284*r)
  box(paint,x,y,z,D,s,d);box(paint,x,y,z,s,D,d)
  for(const a of [45,-45])box(paint,x,y,z-.25,D,s,d,a)
 }

 // ---- machine parts ---------------------------------------------------------------------------------------
 // The one lit porthole. (x, y, z) sits on the hull face and out is -1 on the bow or +1 on the stern. The lens is
 // recessed one unit behind its bolted ring.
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
 function roller(x,r,z,w,faces=[sign(x)]){
  const D=2*r,s=round(.43*D),n=max(3,D-4)
  box('rubber',x,r,z,w,D,s);box('rubber',x,r,z,w,s,D)
  for(const a of [45,-45])box('rubber',x,r,z,w,D,s,0,a,0,-.25)
  for(const f of faces){
   box('hub',x+f*w/2,r,z,1,n,n)
   box('gilt',x+f*(w/2+.5),r,z,1,n%2?1:2,n%2?1:2)
  }
  if(faces.length===1)box('iron',x-faces[0]*(w/2-.25),r,z,1,n-1,n-1)
 }
 // Wheels of radius r in pairs at ±x. rim(x, y, z, side) builds each one on its own wheel_ bone.
 function wheels(r,x,zs,rim){
  for(const s of sides)for(const [i,z] of zs.entries()){
   joint('wheel_'+tag(s)+(zs.length>1?i:''),[s*x,r,z],'body')
   rim(s*x,r,z,s)
  }
  use('body')
 }
 // A stock emitter: smoke, water_drop or water_bubble. A machine may set p.stockEmitter.bone, the bone that
 // carries it, and p.stockEmitter.times, the seconds at which each clip lets one go.
 function stockOutlet(effect,x,y,z){p.stockEmitter={effect,point:[x,y,z]}}

 // ---- kart parts ------------------------------------------------------------------------------------------
 // The body bone carries the whole kart from the floor for spins, slides and drops. The sprung chassis rides on it,
 // so suspension moves never push a wheel through the floor. Every hidden part (booster, nitro stage, launcher and
 // flag mast) is parked fully inside a closed housing and only comes out when a clip moves it, so no clip has to
 // hide it.
 function kartStart(id,story,span,color,{seat,collision=[1.3,1.1],yaw=.66,pitch=.34,film={yaw:2.6,pitch:.42},...rest}){
  start(id,'boost',story,span,7,collision[0],collision[1],color,yaw,pitch,true)
  p.film=film
  use('body').pivot=[0,0,0]
  joint('chassis',[0,4,0],'body')
  p.joints={}
  // sagFront and sagRear tell how far each end sinks in the breakdown when an axle beam stops it early.
  p.kart={seat,wheels:[],rear:[],parked:[],portals:new Set(),middle:7,drop:11,...rest}
  return p
 }
 // A portal is a surface cube that a parked part passes through on its way out, such as a hatch well.
 const portal=cube=>p.kart.portals.add(cube)
 // Mark every cube of a bone that sits above a parked part's housing inside its footprint, so the part may pass
 // through it on the way out.
 function portalsAbove(bone,x,z,wx,wz,from){
  for(const c of bone.cubes){
   const [cx,cz]=[c.origin[0]+c.size[0]/2,c.origin[2]+c.size[2]/2]
   if(c.origin[1]>=from-.01&&abs(cx-x)<(c.size[0]+wx)/2-.01&&abs(cz-z)<(c.size[2]+wz)/2-.01)portal(c)
  }
 }
 // Parked bones start inside a housing. Clips move them to their working spot.
 function parked(name,park,parent){
  joint(name,park,parent)
  p.kart.parked.push(name)
 }
 function tire(name,x,r,z,w,parent){
  joint(name,[x,r,z],parent)
  // A center wheel, as on the cycle, shows its hub on both sides.
  roller(x,r,z,w,x?[sign(x)]:sides)
  p.kart.wheels.push({name,x,r,z,w})
 }
 // Front wheels steer on knuckles. A short bronze kingpin arm faces the body.
 function axle(front,x,r,z,w){
  for(const s of sides){
   if(front){
    joint('knuckle_'+tag(s),[s*x,r,z],'body')
    box('bronze',s*(x-w/2-.5),r,z,1,2,2)
    tire('wheel_f'+tag(s),s*x,r,z,w,'knuckle_'+tag(s))
   }else{
    tire('wheel_r'+tag(s),s*x,r,z,w,'body')
    p.kart.rear.push({x:s*x,r,z,w})
   }
  }
  use('chassis')
 }
 // Empty driver seat: a buttoned cushion and back in a brass shell. The space above the cushion and ahead of it
 // stays clear for the rider.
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
  // Two long spokes cross under the hub. Four short grips stand on the rim between them. They sit a little forward
  // of the rim, so no two faces share a plane.
  box('timber',0,y,z-.3,1,9,1);box('timber',0,y,z-.3,9,1,1)
  for(const a of [45,135,225,315])box('timber',4*sin(a*rad),y+4*cos(a*rad),z-.3,1,2,1,-a)
  box('gilt',0,y,z-.3,2,2,2)
  use('chassis')
 }
 // Two hatch plates hinge at the deck edges over a dark well. Under them the booster housing sits parked. Stage two
 // (nitro tube, tanks and the long flame) is parked inside the booster.
 function boosterRig({x=0,y,z,top,hw,len,nozzle=[0,0,3.5],core=2.6}){
  portal(box('dark',x,top,z,2*hw-2,1,len-2))
  portalsAbove(use('chassis'),x,z+1.5,6,6,y+2)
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
  const deck=use(parent)
  portal(box('dark',0,top,z,3,1,lid-1))
  portalsAbove(deck,0,z,3,lid-1,y+1.5)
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
 // panels that lie side by side in the housing and slide out of each other once they are up. The housing has to hide
 // everything within 2.5 of y and from .5 left to 3.5 right of x.
 function mastRig({x,y,z,top,reach=[7,5]}){
  portal(box('iron',x+1.5,top+.5,z,5,1,2))
  portalsAbove(use('chassis'),x+1.25,z,4,1.6,y+2)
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
   box('screw',x+R*sin(a*rad),y+R*cos(a*rad),z,wide,reach,1,-a,0,30)
  }
  box('brass',x,y,z,2,2,2)
  box('gilt',x,y,z+1.25,1,1,1)
  use('chassis')
 }
 return {...dsl,start,strut,slab,hoop,staves,barrel,porthole,sidelight,roller,wheels,stockOutlet,
  kartStart,portal,portalsAbove,parked,tire,axle,seat,helm,boosterRig,launcherRig,mastRig,fan}
}
