import {paint} from './paint.mjs'

// Stage the exported rigs together in front of the pyramid at dusk.
export function renderScene(camera,products){
 const w=1720,h=1100
 const {im,place,shade,project,scale}=camera(w,h,0,.26,176,32,'scene')
 let seed=1907
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 // A dusk sky: deep lapis overhead, a red-gold band at the horizon and a low cursed sun.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const t=y/h,k=4*(y*w+x)
  const glow=Math.max(0,1-Math.abs(t-.52)/.32)**2
  const sun=Math.max(0,1-Math.hypot(x-w*.5,y-h*.3)/260)**2
  im.data[k]=Math.min(255,14+120*glow+180*sun)
  im.data[k+1]=Math.min(255,18+52*glow+110*sun)
  im.data[k+2]=Math.min(255,52-20*glow+20*sun)
 }
 for(let i=0;i<160;i++)shade(w*rand(),h*.38*rand(),1.6,1.6,.4+rand()*.5,[255,240,210])
 const cubes=[]
 function box(paint,x,y,z,w,h,d,roll=0){
  cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],inflate:0,...(roll?{rotation:[0,0,roll]}:{})})
 }
 function stage(tint){
  const rig={bones:[{name:'set',pivot:[0,0,0],cubes}],clips:{}}
  rig.tex=paint(rig)
  for(let i=0;i<rig.tex.data.length;i+=4)for(let c=0;c<3;c++)rig.tex.data[i+c]*=tint[c]
  place(rig,'',0)
  cubes.length=0
 }
 // The great pyramid behind the court, a smaller one to each side, stepped in eight-pixel courses.
 for(const [cx,cz,base,top] of [[0,120,120,96],[-108,150,84,56],[112,140,76,48]]){
  for(let i=0;i*8<top;i++){
   const size=base*(1-i*8/top)
   box('sand',cx,4+i*8,cz,Math.max(4,Math.round(size)),8,Math.max(4,Math.round(size*.6)))
  }
  box('gold',cx,top+2,cz,8,6,6)
 }
 stage([.52,.42,.4])
 // Two obelisks and a colonnade frame the court.
 for(const s of [-1,1]){
  for(let j=0;j<6;j++)box('sand',s*62,5+10*j,52,8-j*.5|0,10,8-j*.5|0)
  box('gold',s*62,66,52,4,4,4)
  for(let i=0;i<3;i++){
   const x=s*(78+i*14)
   box('sand',x,22,30-i*6,7,44,7)
   box('lapis',x,45,30-i*6,10,3,10)
   box('turq',x,48,30-i*6,10,3,10)
  }
  box('sand',s*92,51,22,40,4,10)
 }
 stage([.7,.62,.6])
 // Sand floor and the paved court.
 for(let i=-6;i<=6;i++)for(let j=-3;j<=3;j++){
  box('sand',14*i,-4,14*j,14,8,14)
 }
 for(const s of [-1,1])for(let i=0;i<10;i++)box('sand',s*(70+rand()*20),1+rand()*1.5,-40+rand()*30,8+rand()*10|0,2,6+rand()*8|0)
 stage([.9,.8,.72])
 const crew=new Map(products.map(p=>[p.id,p]))
 const seen=new Set()
 function put(id,x,y,z,turn,factor,clip,t){
  const p=crew.get(id)
  if(!p?.clips[clip])throw Error('Missing scene pose '+id+' '+clip)
  seen.add(id)
  place(p,clip,t,[x,y,z],factor,turn)
 }
 for(const [x,z,r] of [[0,16,30],[-62,6,14],[64,6,10],[-40,-30,14],[-14,-46,10],[18,-46,12],[46,-30,12]]){
  const [a,b]=project([x,0,z])
  shade(a,b,r*scale,r*scale*.36,.85,[20,10,6])
 }
 put('pharaoh_colossus',0,0,16,0,.8,'summon',1.4)
 put('apep_serpent',-62,0,6,.6,.95,'attack',.5)
 put('sekhmet_lioness',64,0,6,-.5,1,'attack',.6)
 put('ammit_devourer',-40,0,-30,.55,1,'attack',.7)
 put('sha_stalker',-14,0,-46,.25,1,'walk',.3)
 put('serket_scorpion',18,0,-46,-.35,1,'attack',.55)
 put('babi_baboon',46,0,-30,-.6,1,'attack',.6)
 if(seen.size!==crew.size)throw Error('Incomplete Gilded Pyramid scene')
 // Bloom only the lemon lights actually visible after depth testing.
 const glow=new Float32Array(w*h)
 for(let i=0;i<w*h;i++){
  const k=4*i
  if(im.data[k]>200&&im.data[k+1]<170&&im.data[k+2]<110||im.data[k+1]>190&&im.data[k+2]>170&&im.data[k]<170)glow[i]=1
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
  for(const [c,gain] of [150,96,40].entries()){
   const k=i*4+c
   im.data[k]=Math.min(255,im.data[k]+amount*gain)
  }
 }
 return im
}
