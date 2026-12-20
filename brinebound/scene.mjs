import {paint} from './paint.mjs'

// Stage the exported rigs together in one orthographic view.
export function renderScene(camera,products){
 const w=1720,h=1100
 const {im,place,shade,project,scale}=camera(w,h,0,.31,194,25,'scene')
 let seed=714
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 // Shafts of filtered light and suspended plankton behind the lock.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=(x+.43*y)/w,t=y/h
  const sun=(.5+.5*Math.cos(u*34))**6+.42*(.5+.5*Math.sin(u*112))**5
  const light=(1-t)**2*(.55+sun*.4)*(1-Math.abs(x/w-.5))
  const k=4*(y*w+x)
  for(const [i,v] of [32,100,95].entries())im.data[k+i]+=v*light
 }
 for(let i=0;i<220;i++)shade(w*rand(),h*rand(),5,5,rand()*.6,[122,235,223])
 for(const [x,y] of [[170,378],[655,185],[1050,222],[1510,509],[64,600],[1285,366]]){
  for(let i=0;i<5;i++){
   const a=x+rand()*42,b=y-i*26,r=5+rand()*10
   shade(a,b,r,r,.65,[100,222,229])
   shade(a,b,r*.66,r*.66,.9,[16,75,83])
   shade(a-r*.33,b-r*.44,4,4,.82,[198,255,249])
  }
 }
 const cubes=[]
 function box(paint,x,y,z,w,h,d,roll=0){
  cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],inflate:0,
   ...(roll?{rotation:[0,0,roll]}:{})})
 }
 function stage(tint){
  const rig={bones:[{name:'gate',pivot:[0,0,0],cubes}],clips:{}}
  rig.tex=paint(rig)
  for(let i=0;i<rig.tex.data.length;i+=4)for(let c=0;c<3;c++)rig.tex.data[i+c]*=tint[c]
  place(rig,'',0)
  cubes.length=0
 }
 // Recessed floodgate and two broken piers.
 for(const s of [-1,1]){
  for(let i=0;i<5;i++){
   const x=s*(45+9*i),height=[54,34,22,28,41][i]
   box('reef',x,height/2,48,9,height,11)
   box('bronze',x,height,48,10,3,13)
   for(let y=8;y<height;y+=13)box('dark',x,y,42,9,1,2)
  }
  for(let j=0;j<5;j++){
   box('reef',s*40,5+10*j,43,12,10,14)
   box('bronze',s*40,10*j,43,14,2,16)
  }
 }
 for(let i=-6;i<=6;i++){
  const a=i*Math.PI/12
  box('reef',40*Math.sin(a),45+23*Math.cos(a),43,11,8,12,i*15)
  box('bronze',40*Math.sin(a),45+23*Math.cos(a),36,5,5,3,45+i*15)
 }
 stage([.18,.44,.52])
 shade(w/2,h*.35,w*.86,h*.72,.46,[12,79,91])
 shade(w/2,h*.37,w*.27,h*.52,.55,[9,46,65])
 for(let i=-6;i<=6;i++)for(let j=-6;j<=2;j++){
  box('reef',14*i,-4,14*j,14,8,14)
  if(j===-6){
   box('bronze',14*i,-4,-91,14,7,1)
   box('dark',14*i,-4,-92,10,4,1)
   box('gold',14*i,-4,-93,2,2,2,45)
  }
 }
 for(const s of [-1,1]){
  for(let i=0;i<4;i++){
   const x=s*(68+4*i),y=9+rand()*13
   box('reef',x,y/2,-7,2,Math.round(y),2,10*s)
   box('reef',x-s*2,y,-7,3,7,2,-25*s)
  }
  for(let i=0;i<3;i++){
   const x=s*(71+3*i)
   box('rose',x,5+i,-31,2,10+2*i,2,12*s)
   box('pink',x-s*2,10+i*2,-31,3,4,3,-20*s)
  }
  for(let i=0;i<8;i++)box('gold',s*(65+rand()*8),1+Math.floor(i/4),-40+rand()*6,3,1,3)
 }
 stage([.49,.61,.69])
 const crew=new Map(products.map(p=>[p.id,p]))
 const seen=new Set()
 function put(id,x,y,z,turn,factor,clip,t){
  const p=crew.get(id)
  if(!p?.clips[clip])throw Error('Missing scene pose '+id+' '+clip)
  seen.add(id)
  place(p,clip,t,[x,y,z],factor,turn)
 }
 for(const [x,z,r] of [[0,8,44],[-51,-26,17],[-17,-29,21],[17,-34,13],[49,-24,19]]){
  const [a,b]=project([x,0,z])
  shade(a,b,r*scale,r*scale*.36,.92,[1,10,21])
 }
 put('abyssal_keymaster',1,28,10,-.12,1.16,'unlock',.83)
 put('lantern_maw',-62,48,14,-.88,.94,'bite',.47)
 put('rose_medusa',55,46,15,.45,1.14,'idle',.53)
 put('rose_medusa',74,32,6,-.38,.69,'pulse',.88)
 put('wreck_lamplighter',-51,0,-25,.29,1.08,'signal',.77)
 put('coffer_crab',-16,0,-31,-.29,.91,'reveal',.8)
 put('penny_squid',16,0,-35,-.34,.96,'idle',.72)
 put('tide_mine',49,1,-24,.46,1,'arm',.57)
 put('bellwing_ray',-58,33,0,.22,.6,'toll',.5)
 put('keel_turtle',-30,0,-50,.5,.66,'idle',.3)
 put('cannon_eel',31,0,-50,-.55,.7,'lunge',.4)
 // The second crew gathers on the seabed in front of the gate.
 put('harbor_walrus',-62,0,-62,.55,.62,'bellow',.5)
 put('pearl_clam',-38,0,-72,.25,.68,'reveal',.8)
 put('compass_starfish',-14,0,-74,.1,.75,'point',.5)
 put('salt_terrier',6,0,-70,-.2,.8,'idle',.4)
 put('bosun_gull',24,0,-74,-.5,.8,'call',.5)
 put('bilge_rat',42,0,-70,-.45,.8,'sniff',.5)
 put('keg_hermit',62,0,-66,-.7,.72,'idle',.3)
 put('sextant_otter',76,0,-46,-.6,.8,'sight',.6)
 put('anchor_seahorse',-74,14,-30,.4,.66,'idle',.4)
 put('porthole_puffer',-26,18,-34,-.3,.7,'idle',.6)
 // The third crew lines the front of the quay.
 put('buoy_sea_lion',-80,0,-80,.6,.62,'balance',.5)
 put('tow_retriever',-58,0,-86,.45,.66,'tug',.45)
 put('periscope_mudskipper',-40,0,-84,.3,.8,'idle',.3)
 put('lifebuoy_corgi',-22,0,-88,.2,.7,'wiggle',.5)
 put('coral_nudibranch',-6,0,-84,.1,.85,'ripple',.5)
 put('captain_bulldog',12,0,-88,-.15,.68,'salute',.55)
 put('rivet_lobster',30,0,-84,-.3,.8,'snip',.5)
 put('galley_cat',46,0,-88,-.45,.75,'stretch',.55)
 put('deckhand_puffin',64,0,-84,-.6,.78,'flap',.5)
 put('bell_snail',82,0,-80,-.7,.72,'idle',.4)
 // The machines work the flanks and the open water above the gate.
 put('bilge_rotor',-28,50,16,.4,.7,'idle',.3)
 put('screw_sub',40,52,18,-.9,.72,'walk',.4)
 put('beacon_buoy',-88,0,-10,.5,.66,'flash',.6)
 put('paddle_tug',-80,0,-38,.75,.62,'walk',.3)
 put('bell_strider',86,0,-4,-.6,.66,'vent',.5)
 put('winch_crawler',82,0,-30,-.8,.6,'haul',.5)
 // The racing crew waits on a starting grid under the gate, tails to the viewer.
 put('hull_racer',-21,0,14,2.75,.6,'start',.6)
 put('bathy_buggy',-7,0,18,3.0,.56,'start',1.1)
 put('anchor_dragster',8,0,18,3.25,.56,'nitro',1.6)
 put('torpedo_cycle',22,0,14,3.5,.62,'start',.4)
 if(seen.size!==crew.size)throw Error('Incomplete Brinebound scene')
 // Bloom only the lemon lights actually visible after depth testing.
 const glow=new Float32Array(w*h)
 for(let i=0;i<w*h;i++){
  const k=4*i
  if(im.data[k]>175&&im.data[k+1]>185&&im.data[k+1]>=im.data[k]&&im.data[k+2]<195)glow[i]=1
 }
 const pass=new Float32Array(w*h)
 for(const r of [12,20,28]){
  for(let y=0;y<h;y++){
   let sum=0
   for(let x=-r;x<w;x++){
    if(x+r<w)sum+=glow[y*w+x+r]
    if(x>r)sum-=glow[y*w+x-r-1]
    if(x>=0)pass[y*w+x]=sum/(2*r+1)
   }
  }
  for(let x=0;x<w;x++){
   let sum=0
   for(let y=-r;y<h;y++){
    if(y+r<h)sum+=pass[(y+r)*w+x]
    if(y>r)sum-=pass[(y-r-1)*w+x]
    if(y>=0)glow[y*w+x]=sum/(2*r+1)
   }
  }
 }
 for(let i=0;i<w*h;i++){
  const amount=glow[i]
  if(amount<.001)continue
  for(const [c,gain] of [145,138,24].entries()){
   const k=i*4+c
   im.data[k]=Math.min(255,im.data[k]+amount*gain)
  }
 }
 return im
}
