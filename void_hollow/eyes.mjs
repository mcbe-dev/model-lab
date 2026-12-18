import {PNG} from 'pngjs'
import {rock,gem} from './void_watcher/palette.mjs'

// Half-width contours on a 12 px grid. Each digit is the number of rows
// covered from the top or bottom. Mirror the corners around the pupil.
const drawings=[
 [0,   '000000','000000'],
 [.10, '210000','100000'],
 [.20, '321000','210000'],
 [.30, '432111','321111'],
 [.40, '543222','432111'],
 [.50, '654333','543222'],
 [.60, '665444','554333'],
 [.70, '666555','555444'],
 [.80, '666665','555554'],
 [.90, '666666','555555']
]
export const seam=['51265d','824596','a562bb']
export function reserve(bones,watch=false){
 const face=c=>watch?c.size[0]===16:['eye','iris'].includes(c.paint)
 const parent=bones.find(b=>b.cubes.some(face)),source=parent.cubes.find(face)
 const [w,h]=source.size,round=w===38
 const H=watch?12:round?22:h-2-(source.paint==='iris'?h%2:0)
 const W=watch?12:round?22:Math.min(w-2,H+((w-H)&1))
 const cubes=drawings.map((_,i)=>({size:[W,H,0],uv:[64+i%2*24,Math.floor(i/2)*12],paint:'lid_'+i}))
 bones.push({name:'lid_slot',cubes})
 return {parent,source,round,cubes}
}
const rgba=hex=>parseInt(hex+'ff',16)
export function paintFrames(im,bones,{parent,source,round,cubes}){
 if(bones.pop().name!=='lid_slot')throw Error('Missing eye UV reservation')
 const {origin:[x,y,z],size:[w,h,d],uv:[u,v]}=source
 const [W,H]=cubes[0].size
 const left=(w-W)/2,top=Math.floor((h-H)/2),front=z-(source.inflate||0)
 const base=y+h-top-H,pivot=[x+w/2,base+H/2,front],mid=Math.floor(H/2)
 const addr=(a,b)=>4*(b*im.width+a)
 for(let i=0;i<W;i++){
  const edge=Math.min(i,W-1-i),col=Math.min(5,Math.floor(edge*12/W))
  const line=rgba(seam[col===0?0:col<3?1:2])
  for(let j=0;j<H;j++){
   const src=addr(u+d+left+i,v+d+top+j)
   const outside=round&&Math.hypot(i+.5-W/2,j+.5-H/2)>11
   const iris=im.data.readUInt32BE(src)
   const bevel=Math.min(edge,j,H-1-j)
   const stone=rgba(rock[bevel===0?1:j<mid?3:2])
   const closed=j===mid?line:j===mid-1?rgba(rock[0]):stone
   for(const [n,[,upper,lower]] of drawings.entries()){
    const a=Math.round(upper[col]*mid/6),b=H-1-Math.round(lower[col]*(H-mid-1)/5)
    // Redraw the pupil in successively smaller pixel clusters. Pull its
    // upper edge down first, then restore the violet iris behind it.
    const pupil=iris===rgba('080411')||round&&iris===rgba(rock[0])&&Math.max(Math.abs(i+.5-W/2),Math.abs(j+.5-H/2))<5
    const rx=(round?5:W/6)*[1,1,1,.95,.82,.66,.52,.28,0,0][n]
    const ry=(round?5:H/6)*[1,1,.95,.76,.62,.48,.32,0,0,0][n]
    const ink=pupil&&(n<2||Math.abs(i+.5-W/2)<=rx&&Math.abs(j+.5-H/2-(n>=3 ? .4 : 0))<=ry)
    let color=pupil&&!ink?rgba(gem[j<mid?2:3]):iris
    if(a===b)color=j===mid&&n===9&&col>=4?rgba(gem[3]):closed
    else if(j<a||j>b)color=j===a-1?rgba(rock[0]):j===b+1?rgba(rock[4]):stone
    else if(n&&!ink&&j===a&&a>0)color=rgba(gem[col<2?0:1])
    else if(n&&!ink&&j===b&&b<H-1)color=rgba(gem[col<2?2:4])
    const [U,V]=cubes[n].uv
    for(const k of [i,2*W-1-i])im.data.writeUInt32BE(outside?0:color,addr(U+k,V+j))
   }
   if(!outside)im.data.writeUInt32BE(closed,src)
  }
 }
 const layers=cubes.map((cube,i)=>{
  cube.origin=[x+left,base,front+(i ? .04 : -.04)]
  return {name:'lid_'+i,parent:parent.name,pivot,cubes:[cube]}
 })
 bones.push(...layers)
 return layers
}

// Swap rigid drawings across the opaque face. No scaling or UV deformation.
export function frameKeys(i,clip,length,id){
 let timeline
 if(clip==='death')timeline=[...drawings.map(([t],n)=>[t,n]),[.95,10]]
 if(clip==='summon'){
  const start=id==='void_watcher' ? .65 : length*.50
  const step=id==='void_watcher' ? .10 : length/20
  timeline=[[0,10],...drawings.map((_,n)=>[start+n*step,9-n])]
 }
 if(clip==='idle'){
  // Stagger the blink between species. Reopening takes longer than closing.
  const start=Math.round(length*20*(.42+[...id].reduce((a,c)=>a+c.charCodeAt(0),0)%23/100))/20
  timeline=[[0,0],...[3,7,10,10,8,5,2,0].map((n,k)=>[start+.05*k,n])]
 }
 const depth=n=>(i===0 ? .08 : 0)-(n===i ? .08 : 0)
 const key=(t,z)=>[+t.toFixed(2),[0,0,z]]
 let z=depth(timeline[0][1])
 const keys=[key(0,z)]
 for(const [t,n] of timeline.slice(1)){
  if(z===depth(n))continue
  keys.push(key(t-.01,z),key(t,depth(n)))
  z=depth(n)
 }
 keys.push(key(length,z))
 return keys
}

const wakeTimes=id=>id==='void_watcher'?[1.40,1.60,1.80,2,2.20]:
 [.60,.73,.86,1,1.14].map(t=>['rift_wyrm','rift_wyrmling','eclipse_engine','eclipse_seed'].includes(id)?2*t:t)
export const wakeStage=(id,t)=>wakeTimes(id).filter(at=>at>t+1e-6).length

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
 const awake=wakeTimes(id).reduce((expr,t,i)=>'(v.void_wake >= '+t.toFixed(2)+' ? '+(4-i)+' : '+expr+')','5')
 const index=steps.slice(1).reduce((expr,[t,n])=>'(v.void_fade >= '+t.toFixed(2)+' ? '+n+' : '+expr+')','0')
 return {textures,controller:{arrays:{textures:{'Array.energy':array}},textures:['Array.energy[(v.void_fade > 0 ? '+index+' : '+awake+')]']}}
}
export const timerScripts=dead=>({initialize:['v.void_fade = 0.0;','v.void_wake = 0.0;'],
 pre_animation:['v.void_wake = math.min(3.0, v.void_wake + q.delta_time);','v.void_fade = ('+dead+') ? math.min(2.0, v.void_fade + q.delta_time) : 0.0;']})
