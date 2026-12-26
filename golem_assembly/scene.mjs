import {PNG} from 'pngjs'
import {patch} from './rigs/face.mjs'
const hex=text=>text.split(' ').map(h=>parseInt(h+'ff',16))
// Preview scenery: a court of pale stone tiles with a darker border and a plinth for each golem of the back row.
const ground={
 tile:hex('7f93a8 8da1b5 9cb0c2 abbdcd bccbd8'),
 slab:hex('55677d 62758b 70849a 7f93a8 90a4b6'),
 plinth:hex('4a5a70 586a80 687b91 7a8ea3 a9bccb')
}
function surface(kind,x,y,seed){
 const list=ground[kind],X=x%16,Y=y%16,a=patch(x,y,seed,3),b=patch(x+7,y+3,seed+5,5)
 if(y>=16||kind!=='plinth'){
  if(X===0||Y===0)return list[4]
  if(X===15||Y===15)return list[0]
 }
 return list[Math.max(0,Math.min(4,Math.round(a*1.8+b*1.6+.2)))]
}
// The ten golems in two rows. The back row stands on plinths, hovering ones in between.
export function renderScene(camera,products){
 const w=1720,h=980,{im,place,shade,project,scale}=camera(w,h,-.2,.44,208,21,'scene')
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const t=y/h,g=Math.max(0,1-Math.hypot((x-w*.42)/w,(y-h*.2)/h)*1.3)
  im.data.set([112+70*g+34*t,170+52*g+16*t,214+30*g,255],4*(y*w+x))
 }
 const row=[-3,-1.5,0,1.5,3].map(i=>i*24)
 for(const kind of ['slab','tile','plinth']){
  const n=6,cubes=[],tex=new PNG({width:64*n,height:32})
  for(let v=0;v<n;v++)for(let y=0;y<32;y++)for(let x=0;x<64;x++)tex.data.writeUInt32BE(surface(kind,x,y,v*13+3),4*(y*tex.width+v*64+x))
  const add=(i,k,j)=>cubes.push({origin:[i*16-8,k*16-16,j*16-8],size:[16,16,16],uv:[64*Math.abs((i*5+j*3+k)%n),0]})
  if(kind==='plinth')for(let i=-6;i<=6;i++)for(let j=2;j<=3;j++)add(i,1,j)
  else for(let i=-7;i<=7;i++)for(let j=-3;j<=4;j++){
   const edge=Math.abs(i)===7||j===-3||j===4
   if(edge===(kind==='slab'))add(i,0,j)
  }
  place({id:'scenery',bones:[{name:'set',pivot:[0,0,0],cubes}],clips:{},sheets:[tex]},'',0)
 }
 const crew=new Map(products.map(p=>[p.id,p])),seen=new Set()
 function put(id,x,y,z,turn,clip,t){
  const p=crew.get(id)
  if(!p?.clips[clip])throw Error('Missing scene pose '+id+' '+clip)
  seen.add(id)
  const [a,b]=project([x,y,z])
  shade(a,b,20*scale,9*scale,.5,[40,54,78])
  place(p,clip,t,[x,y,z],1.2,turn)
 }
 put('tidewreck_golem',row[0],16,40,.3,'idle',1.4)
 put('orrery_golem',row[1],16,40,.2,'idle',.4)
 put('furnace_golem',row[2],16,40,.05,'attack',.4)
 put('riftstone_golem',row[3],16,40,-.1,'idle',2.5)
 put('sandstone_golem',row[4],16,40,-.15,'idle',1.6)
 put('porcelain_golem',row[0],0,-14,.45,'walk',.3)
 put('glacier_golem',row[1],0,-20,.3,'walk',.5)
 put('steamer_golem',row[2],0,-14,.05,'idle',3.15)
 put('airmail_golem',row[3],0,-20,-.3,'run',.2)
 put('glowstone_golem',row[4],0,-14,-.2,'idle',.2)
 if(seen.size!==crew.size)throw Error('Incomplete Golem Assembly scene')
 return im
}
