import {PNG} from 'pngjs'
import {patch} from './rigs/face.mjs'
const hex=text=>text.split(' ').map(h=>parseInt(h+'ff',16))
// Preview scenery: netherrack, blackstone, magma and lava in 16-texel blocks.
const ground={
 netherrack:hex('4a1018 5e1620 741d28 8a2831 9c343b'),
 blackstone:hex('120e13 1a151b 231c24 2d252e 382f39'),
 magma:hex('3a100c 5a1a10 8c2c12 e2601a ffae3c'),
 lava:hex('d2480c ea6412 fb8420 ffa838 ffd060')
}
function surface(kind,x,y,seed){
 const list=ground[kind],a=patch(x,y,seed,2),b=patch(x+7,y+3,seed+5,4)
 if(kind==='magma'){const v=Math.abs(patch(x,y,seed,3)-.5);return list[v<.1?4:v<.2?3:a>.6?1:a>.3?0:2]}
 return list[Math.max(0,Math.min(4,Math.round(a*2.4+b*2-.2)))]
}
// The exported rigs on the shore of a lava lake, with one hound asleep on magma.
export function renderScene(camera,products){
 const w=1720,h=1100,{im,place,shade,project,scale}=camera(w,h,-.5,.46,215,20,'scene')
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const t=y/h,k=4*(y*w+x),g=Math.max(0,1-Math.hypot((x-w*.7)/w,(y-h*.25)/h)*1.5)
  im.data.set([96+90*g+40*t,24+40*g+8*t,34+26*g+6*t,255],k)
 }
 const kinds=['netherrack','blackstone','magma','lava']
 for(const kind of kinds){
  const cubes=[],n=6,tex=new PNG({width:64*n,height:32})
  for(let v=0;v<n;v++)for(let y=0;y<32;y++)for(let x=0;x<64;x++)tex.data.writeUInt32BE(surface(kind,x,y,v*13+3),4*(y*tex.width+v*64+x))
  // Lava and the cracks of magma shine by themselves.
  if(kind==='lava'||kind==='magma')for(let i=0;i<tex.data.length;i+=4)if(kind==='lava'||tex.data[i]>200)tex.data[i+3]=32
  for(let i=-12;i<=13;i++)for(let j=-11;j<=16;j++){
   const lake=i>=1+Math.round(Math.sin(j*1.3))&&j>=2,rock=i<=-3&&j<=2-(i&1)
   const nap=i>=1&&i<=3&&j>=-1&&j<=1,own=lake?'lava':nap?'magma':rock?'blackstone':'netherrack'
   if(own!==kind)continue
   let y=lake?-3:0
   if(!lake&&!nap&&j>=10)y=16*Math.round((j-9)*.6*patch(i,j,3,2)+.3)
   for(let level=y;level>=0||level===y;level-=16)cubes.push({origin:[i*16-8,level-16,j*16-8],size:[16,16,16],uv:[64*Math.abs((i*5+j*3)%n),0]})
  }
  const set={id:'scenery',bones:[{name:'set',pivot:[0,0,0],cubes}],clips:{},sheets:[tex]}
  place(set,'',0)
 }
 const crew=new Map(products.map(p=>[p.id,p])),seen=new Set()
 function put(id,x,z,turn,factor,clip,t){
  const p=crew.get(id)
  if(!p?.clips[clip])throw Error('Missing scene pose '+id+' '+clip)
  seen.add(id)
  const [a,b]=project([x,0,z])
  shade(a,b,15*factor*scale,8*factor*scale,.7,[24,4,10])
  place(p,clip,t,[x,0,z],factor,turn)
 }
 // From back to front, so that no shadow falls on a creature already drawn.
 put('cinderbell_jelly',42,103,-.4,1.1,'idle',1)
 put('cinder_wraith',72,83,-.3,1.1,'idle',1.2)
 put('glowdust_moth',1,116,-.35,1.1,'walk',.9)
 put('slagfin_shark',110,56,-.75,1.1,'walk',.5)
 put('glowcap_shambler',-11,74,-.4,1.1,'idle',.4)
 put('glowfuse_creeper',19,51,-.3,1.1,'idle',.4)
 put('ashcrest_strutter',70,17,-.7,1.1,'idle',.3)
 put('kiln_imp',97,-4,-.2,1.1,'idle',.3)
 put('glowcore_golem',-51,77,-.3,1.1,'idle',.4)
 put('foxhound',35,2,-.35,1.1,'sleep',1)
 put('blister_toad',-6,4,-.4,1.1,'idle',.6)
 put('emberhorn_ram',-41,23,-.8,1.1,'walk',.3)
 put('caldera_tortoise',70,-53,-.2,1.1,'idle',.4)
 put('ember_gnasher',-86,22,-.7,1.1,'run',.3)
 put('foxhound',-45,-26,-.2,1.1,'idle',0)
 put('kiln_beetle',20,-62,-.5,1.1,'idle',.4)
 put('slagclaw_crab',35,-98,-.35,1.1,'idle',.3)
 put('coil_hermit',-32,-78,-.55,1.1,'idle',.9)
 put('fissure_worm',-93,-51,-.75,1.1,'idle',.4)
 if(seen.size!==crew.size)throw Error('Incomplete Netherglow Wilds scene')
 bloom(im,w,h)
 return im
}
// A soft glow around everything that burns.
function bloom(im,w,h){
 let light=new Float32Array(w*h)
 for(let i=0;i<w*h;i++){const k=4*i;if(im.data[k]>225&&im.data[k+1]>95)light[i]=im.data[k+1]/255}
 for(const r of [10,18,30])for(const [n,m,at] of [[h,w,(a,b)=>a*w+b],[w,h,(a,b)=>b*w+a]]){
  const out=new Float32Array(w*h)
  for(let a=0;a<n;a++){
   let sum=0
   for(let b=-r;b<m;b++){
    if(b+r<m)sum+=light[at(a,b+r)]
    if(b>r)sum-=light[at(a,b-r-1)]
    if(b>=0)out[at(a,b)]=sum/(2*r+1)
   }
  }
  light=out
 }
 for(let i=0;i<w*h;i++)for(const [c,gain] of [120,52,14].entries())im.data[4*i+c]=Math.min(255,im.data[4*i+c]+light[i]*gain)
}
