process.chdir(import.meta.dirname)
import fs from 'node:fs'
import z from 'node:zlib'
fs.mkdirSync('previews',{recursive:true})
const int=n=>{let b=Buffer.alloc(4);b.writeUInt32BE(n);return b}
function chunk(k,b){let c=Buffer.concat([Buffer.from(k),b]);return Buffer.concat([int(b.length),c,int(z.crc32(c))])}
function paint(name,w,h,f){
 const buf=Buffer.alloc(h*(3*w+1))
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 const rgb=f(i,j)
 for(let c=0;c<3;c++)buf[j*(3*w+1)+1+i*3+c]=Math.min(255,Math.round(rgb[c]))
 }
 fs.writeFileSync('previews/'+name+'.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([int(w),int(h),Buffer.from([8,2,0,0,0])])),chunk('IDAT',z.deflateSync(buf)),chunk('IEND',Buffer.alloc(0))]))
}
function texture(dir){
 const b=fs.readFileSync('RP/textures/'+dir+'/tide.png'),n=b.readUInt32BE(16)
 const data=z.inflateSync(b.subarray(41,41+b.readUInt32BE(33)))
 for(let j=0;j<n;j++)if(data[j*(4*n+1)])throw Error('Expected unfiltered PNG')
 return (x,y)=>{let i=1+Math.floor(y)*(4*n+1)+4*Math.floor(x);return data[i+3]?[...data.subarray(i,i+3)]:null}
}
const tex=texture('entity'),icon=texture('items')
paint('tide-uv',768,456,(x,y)=>tex(x/12,y/12)??((x>>4^y>>4)&1?[43,49,62]:[36,42,54]))
paint('tide-icon',384,384,(x,y)=>icon(x/24,y/24)??[234,238,242])
const boxes=JSON.parse(fs.readFileSync('RP/models/entity/tide.geo.json'))['minecraft:geometry'][0].bones.flatMap(b=>b.cubes)
const a=.59,e=.32,s=Math.sin(a),c=Math.cos(a),p=Math.sin(e),q=Math.cos(e)
function render(x,y){
 const i=(x-400)/44,j=(450-y)/44
 const X=i*c-j*p*s,Y=7.5+j*q,Z=i*s+j*p*c
 let best=-Infinity,col
 for(const {origin:[l,b,f],size:[w,h,d],uv:[u,v]} of boxes){
 const tx=(l+w-X)/(s*q),ty=(b+h-Y)/p,tz=(f-Z)/(-c*q)
 const t=Math.min(tx,ty,tz)
 if(t<=best||t<Math.max(tx-w/(s*q),ty-h/p,tz-d/(c*q)))continue
 const dx=X+t*s*q-l,dy=Y+t*p-b,dz=Z-t*c*q-f
 const pixel=t===ty?tex(u+d+dx,v+d-dz):t===tz?tex(u+d+dx,v+d+h-dy):tex(u+d+w+dz,v+d+h-dy)
 if(pixel){best=t;col=pixel.map(k=>k*(t===ty?1.09:t===tx?.73:1))}
 }
 if(col)return col
 const m=1-.36*Math.exp(-(((x-411)/211)**2+((y-769)/56)**2))-.07*y/900
 return [238*m,243*m,247*m]
}
paint('tide-3d',800,900,(x,y)=>{
 const a=render(x+.25,y+.25),b=render(x+.75,y+.25),c=render(x+.25,y+.75),d=render(x+.75,y+.75)
 return a.map((k,i)=>(k+b[i]+c[i]+d[i])/4)
})

// Render the two attachable poses in grip space, before the player arm transform.
const held=JSON.parse(fs.readFileSync('RP/models/entity/tide_held.geo.json'))['minecraft:geometry'][0].bones
const grip=held.find(b=>b.name==='grip_root').pivot
const hold=JSON.parse(fs.readFileSync('RP/animations/tide.animation.json')).animations['animation.modelling.tide.hold'].bones.grip_root
for(const first of [true,false]){
 const resolve=value=>Number(value.split('?')[1].split(':')[first?0:1])
 const [rx,ry,rz]=hold.rotation.map(v=>-resolve(v)*Math.PI/180)
 const {cos,sin}=Math
 function inverse([x,y,z]){
  ;[x,y]=[x*cos(rz)-y*sin(rz),x*sin(rz)+y*cos(rz)]
  ;[x,z]=[x*cos(ry)+z*sin(ry),z*cos(ry)-x*sin(ry)]
  return [x,y*cos(rx)-z*sin(rx),y*sin(rx)+z*cos(rx)]
 }
 const direction=inverse([s*q,p,-c*q])
 const cubes=held.flatMap(b=>b.cubes??[])
 paint(first?'tide-hold-first':'tide-hold-third',448,448,(x,y)=>{
  const i=(x+.5-224)/20,j=(224-y-.5)/20
  const point=inverse([i*c-j*p*s,j*q,i*s+j*p*c]).map((v,k)=>v+grip[k])
  // Center the camera on the transformed lantern, keeping its orientation.
  const center=[0,7.5,0].map((v,k)=>v-grip[k])
  const local=point.map((v,k)=>v+center[k])
  let nearest=-Infinity,color=[234,238,242]
  for(const {origin,size,uv:[u,v]} of cubes){
   const low=origin.map((a,k)=>(a-local[k])/direction[k])
   const high=low.map((a,k)=>a+size[k]/direction[k])
   const exits=low.map((a,k)=>Math.max(a,high[k]))
   const t=Math.min(...exits),axis=exits.indexOf(t)
   if(t<=nearest||low.some((a,k)=>Math.min(a,high[k])>t))continue
   const [w,h,d]=size,[a,b,f]=local.map((n,k)=>Math.max(.0001,Math.min(size[k]-.0001,n+direction[k]*t-origin[k])))
   const positive=direction[axis]>0
   const pixel=axis===0?tex(u+(positive?d+w+f:d-f),v+d+h-b):
    axis===1?tex(u+d+(positive?0:w)+a,v+d-f):tex(u+(positive?2*d+2*w-a:d+a),v+d+h-b)
   if(pixel){color=pixel.map(n=>n*(axis===1?1.05:axis===0?.75:.96));nearest=t}
  }
  return color
 })
}

// Orthographic views in Bedrock coordinates. Draw far faces first.
const views = {
 front: [0,1,-3], back: [0,1,3], left: [2,1,-1],
 right: [2,1,1], top: [0,2,2], bottom: [0,2,-2]
}
for (const [name,[horizontal,vertical,axis]] of Object.entries(views)) {
 const depth=Math.abs(axis)-1
 const distance=box=>axis*(box.origin[depth]+(axis>0?box.size[depth]:0))
 const sorted=[...boxes].sort((a,b)=>distance(b)-distance(a))
 const side=vertical===1, scale=side?40:72
 paint('tide-'+name,640,640,(i,j)=>{
   const x=((i+.5)-320)/scale*(['back','left'].includes(name)?-1:1)
   const y=(320-(j+.5))/scale*(name==='bottom'?-1:1)+(side?7.5:0)
   for(const {origin,size,uv:[u,v]} of sorted){
     const a=x-origin[horizontal], b=y-origin[vertical]
     if(a<0||b<0||a>=size[horizontal]||b>=size[vertical])continue
     const [w,h,d]=size
     let pixel
     switch(name){
       case 'front': pixel=tex(u+d+a,v+d+h-b); break
       case 'back': pixel=tex(u+2*d+2*w-a,v+d+h-b); break
       case 'left': pixel=tex(u+d-a,v+d+h-b); break
       case 'right': pixel=tex(u+d+w+a,v+d+h-b); break
       case 'top': pixel=tex(u+d+a,v+d-b); break
       case 'bottom': pixel=tex(u+d+w+a,v+d-b); break
     }
     if(pixel)return pixel
   }
   return [234,238,242]
 })
}
