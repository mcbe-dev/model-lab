import {paint} from './paint.mjs'

// Stage every exported chest in one treasure vault.
export function renderScene(camera,products){
 const w=1720,h=1000
 const {im,place,shade,project,scale}=camera(w,h,0,.62,196,34,'scene')
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const t=y/h,k=4*(y*w+x),q=Math.max(0,1-Math.hypot((x/w-.5)*1.4,t-.35))
  im.data.set([10+34*q,8+20*q,20+44*q,255],k)
 }
 const cubes=[]
 const box=(paint,x,y,z,w,h,d,roll=0)=>cubes.push({paint,origin:[x-w/2,y-h/2,z-d/2],size:[w,h,d],...(roll?{rotation:[0,0,roll]}:{})})
 function stage(tint){
  const rig={bones:[{name:'vault',pivot:[0,0,0],cubes}],clips:{}}
  rig.tex=paint(rig)
  for(let i=0;i<rig.tex.data.length;i+=4)for(let c=0;c<3;c++)rig.tex.data[i+c]*=tint[c]
  place(rig,'',0)
  cubes.length=0
 }
 // Back wall with three arches and gold-capped pillars.
 for(let i=-6;i<=6;i++){
  box('slate',i*16,30,96,16,60,8)
  if(i%3===0){box('slate',i*16,30,90,8,62,6);box('gold',i*16,62,88,10,3,8);box('gold',i*16,1,88,10,3,8)}
 }
 for(const c of [-48,0,48])for(let i=-5;i<=5;i++){
  const a=i*Math.PI/12
  box('gold',c+16*Math.sin(a),26+16*Math.cos(a),91,5,3,3,i*15)
 }
 stage([.5,.5,.62])
 for(let i=-7;i<=7;i++)for(let j=-4;j<=6;j++)box((i+j)%2?'slate':'obsidian',14*i,-3,14*j,14,6,14)
 stage([.62,.6,.72])
 let seed=91
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 // Coin drifts between the chests.
 for(let n=0;n<260;n++){
  const a=rand()*Math.PI*2,r=Math.sqrt(rand())
  const [cx,cz]=[[-60,-34],[60,-34],[0,-40],[-95,28],[95,28]][n%5]
  box(n%17?'gold':n%2?'ruby':'emerald',cx+Math.cos(a)*r*16,1+(1-r)*3*rand(),cz+Math.sin(a)*r*9,3,1,3)
 }
 stage([1,1,1])
 for(const [x,z] of [[-60,-34],[60,-34],[0,-40]]){const [a,b]=project([x,0,z]);shade(a,b,20*scale,7*scale,.3,[255,200,90])}
 const spots=[['tidelock_coffer',-75,58,'opened',0.00,0.5],['astral_reliquary',-45,58,'opened',0.29,0.3],['rift_casket',-15,58,'idle',0.58,0.1],['lotus_jewel_box',15,58,'opened',0.87,-0.1],['forge_strongbox',45,58,'idle',0.16,-0.3],['glacier_chest',75,58,'opened',0.45,-0.5],['lacquer_treasure_box',-75,0,'opened',0.74,0.5],['airmail_strongbox',-45,0,'idle',0.03,0.3],['geode_chest',-15,0,'opened',0.32,0.1],['royal_regalia_chest',15,0,'idle',0.61,-0.1],['heartwing_chest',45,0,'opened',0.90,-0.3],['emerald_jackpot',75,0,'opened',0.19,-0.5]]
 const crew=new Map(products.map(p=>[p.id,p])),seen=new Set()
 for(const [id,x,z,clip,t,turn] of spots){
  const p=crew.get(id)
  if(!p?.clips[clip])throw Error('Missing scene pose '+id+' '+clip)
  seen.add(id)
  const [a,b]=project([x,0,z]);shade(a,b,11*scale,4*scale,.7,[4,3,10])
  place(p,clip,t,[x,0,z],1.15,turn)
 }
 if(seen.size!==crew.size)throw Error('Incomplete Treasure Trove scene')
 return im
}
