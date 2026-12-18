import {PNG} from 'pngjs'
import {rock,gem} from './void_watcher/palette.mjs'

// Reserve one box UV island, then divide it into paired vertical strips.
export function reserve(bones,watch=false){
 const face=c=>watch?c.size[0]===16:['eye','iris'].includes(c.paint)
 const parent=bones.find(b=>b.cubes.some(face)),source=parent.cubes.find(face)
 const [w,h]=source.size,round=w===38
 const height=watch?12:round?22:h-2-(source.paint==='iris'?h%2:0)
 const width=watch?12:round?22:Math.min(w-2,height+(widthParity(w,height)))
 const island={size:[width,height,0],uv:[0,64],paint:'lid'}
 bones.push({name:'lid_slot',cubes:[island]})
 return {island,parent,source,round}
}
function widthParity(w,h){return (w-h)&1}
export const seam=['51265d','824596','a562bb']
export function splitEye(im,bones,{island,parent,source,round}){
 if(bones.pop().name!=='lid_slot')throw Error('Missing eye UV reservation')
 const {origin:[x,y,z],size:[w,h,d],uv:[u,v]}=source
 const {size:[W,H],uv:[U,V]}=island
 const left=(w-W)/2,top=Math.floor((h-H)/2),front=z-(source.inflate||0)-.016
 const base=y+h-top-H,pivot=[x+w/2,base+H/2,front],layers=[]
 const addr=(a,b)=>4*(b*im.width+a)
 for(let i=0;i<W;i++){
  const edge=Math.min(i,W-1-i)
  const layer=layers[edge]??={name:'lid_'+edge,parent:parent.name,pivot,cubes:[]}
  layer.cubes.push({origin:[x+left+i,base,front],size:[1,H,0],uv:[U+2*i,V],paint:'lid'})
  for(let j=0;j<H;j++){
   const src=addr(u+d+left+i,v+d+top+j)
   const outside=round&&Math.hypot(i+.5-W/2,j+.5-H/2)>11
   const color=outside?0:im.data.readUInt32BE(src)
   for(let k=0;k<2;k++)im.data.writeUInt32BE(color,addr(U+2*i+k,V+j))
   if(outside)continue
   const closed=j===Math.floor(H/2)?seam[edge===0?0:edge<W/4?1:2]:
    rock[Math.min(edge,j,H-1-j)===0?1:j<H/2?3:2]
   im.data.writeUInt32BE(parseInt(closed+'ff',16),src)
  }
 }
 bones.push(...layers)
 return layers
}
export function foldKeys(i,count){
 const start=.04+.19*i/(count-1)
 return Array.from({length:19},(_,k)=>{
  const p=k/18
  return [+(start+.72*p).toFixed(2),[1,+(1-p*p*(3-2*p)).toFixed(4),1]]
 })
}

// Recovery peaks decrease. Keep the stone relief even after the last pulse.
const steps=[[0,0],[.2,2],[.3,1],[.4,3],[.5,2],[.6,4],[.75,3],[.85,4],[1,5]]
export const stage=t=>steps.findLast(([time])=>time<=t+1e-6)[1]
export const levels=[1,.76,.51,.30,.13,0]
export function energy(im,bones,id,save){
 const mask=new Map(),colors=gem.map(c=>parseInt(c+'ff',16))
 for(const {name,cubes} of bones){
  if(/^(portal|bolt|lid_)/.test(name))continue
  for(const {uv:[u,v],size:[w,h,d]} of cubes){
   for(let j=0;j<h+d;j++)for(let i=j<d?d:0;i<(j<d?d+2*w:2*(d+w));i++){
    const pos=4*((j+v)*im.width+i+u),tone=colors.indexOf(im.data.readUInt32BE(pos))
    if(tone>=0)mask.set(pos,tone)
   }
  }
 }
 if(!mask.size)throw Error('Missing energy mask '+id)
 const textures={},array=[]
 levels.forEach((amount,n)=>{
  const key=n?'fade'+n:'default',path='textures/entity/'+id+(n?'_'+key:'')
  textures[key]=path
  array.push('Texture.'+key)
  if(!n)return
  const data=Buffer.from(im.data)
  for(const [pos,tone] of mask){
   const dark=rock[1+Math.floor(tone/3)]
   for(let k=0;k<3;k++){
    const end=parseInt(dark.slice(2*k,2*k+2),16)
    data[pos+k]=Math.round(end+(data[pos+k]-end)*amount)
   }
  }
  save('RP/'+path+'.png',PNG.sync.write({...im,data}))
 })
 const index=steps.slice(1).reduce((expr,[t,n])=>'(v.void_fade >= '+t.toFixed(2)+' ? '+n+' : '+expr+')','0')
 return {textures,controller:{arrays:{textures:{'Array.energy':array}},textures:['Array.energy['+index+']']}}
}
export const timerScripts=dead=>({initialize:['v.void_fade = 0.0;'],
 pre_animation:['v.void_fade = ('+dead+') ? math.min(2.0, v.void_fade + q.delta_time) : 0.0;']})
