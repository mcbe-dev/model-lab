// Surfaces the custodians share. Each entry is a base ramp and a function that repaints single pixels.
// The function sees the pixel, its face and the tone the house style already chose for it.
const {floor,abs,max,min,round}=Math
const hash=(...v)=>{let n=17;for(const k of v)n=(n*31+k*7919+11)%104729;return n}
const wall=side=>side!=='top'&&side!=='bottom'

// Heavy vault cloth: long folds that wander by a pixel, a shadow under the belt and a stitched hem.
// `cloth@plain` leaves out the hem, for a panel that continues into another one.
export const cloth=(ramp='robe',trim='gold')=>[ramp,({x,y,w,h,side,mark,ramps})=>{
 const c=ramps[ramp],g=ramps[trim]
 if(!wall(side))return c[(x*3+y*5)%7<2?1:2]
 if(mark!=='plain'&&h>4){
  if(y===h-1)return g[x%4===1?4:3]
  if(y===h-2)return c[x%4===1?4:1]
 }
 const fold=(x+(floor(y/6)%2)+hash(w,h)%3)%5
 const t=fold===0?4:fold===1?3:fold===3?1:2
 return c[y===0?max(1,t-1):t]
}]
// A dark face plate. It stays quiet so that the glowing eyes on their own boxes carry the look.
export const visor=['ink',({x,y,w,h,i,j,side,ramps})=>{
 if(side!=='front')return undefined
 if(i===0||j===0)return ramps.ink[y===0?3:2]
 return ramps.ink[x+y===4||x+y===5&&w>7?2:x+y>w+h-6?0:1]
}]
// Night-blue enamel with a small constellation on every large face. The stars sit on a jittered grid, so none touch.
function sky(w,h,seed){
 const stars=[]
 for(let a=0;a*5+3<w+1;a++)for(let b=0;b*5+3<h+1;b++){
  const k=hash(a,b,w,h,seed)
  if(k%5===0)continue
  const x=a*5+1+k%3,y=b*5+1+floor(k/7)%3
  if(x>0&&y>0&&x<w-1&&y<h-1)stars.push([x,y,k])
 }
 return stars
}
const maps=new Map()
export const starmap=(rim='gold')=>['robe',({x,y,w,h,i,j,side,mark,patch,box,ramps})=>{
 const edge=rim&&(i===0||j===0)
 if(edge)return ramps[rim][y===0||x===0?4:2]
 const base=ramps.robe[patch%7===1?3:patch%5===0?1:2]
 if(w<5||h<5)return base
 const key=[w,h,side,mark,...box].join()
 if(!maps.has(key))maps.set(key,sky(w,h,hash(side.length,mark?.length??0,...box)))
 const stars=maps.get(key)
 for(const [a,b,k] of stars)if(a===x&&b===y)return k%4?ramps.ivory[5]:ramps.jade[3]
 // Thin lines join each star to the next one in its column of the chart.
 for(let n=1;n<stars.length;n++){
  const [a,b]=stars[n-1],[c,d]=stars[n]
  if(abs(a-c)>5||abs(b-d)>5)continue
  const l=max(abs(c-a),abs(d-b))
  for(let s=1;s<l;s++)if(round(a+(c-a)*s/l)===x&&round(b+(d-b)*s/l)===y)return ramps.robe[4]
 }
 return base
}]
// Overlapping feathers or scales: rows of rounded tips, each with a light edge over a dark gap.
export const plume=(ramp='ivory',tip='robe')=>[ramp,({x,y,w,h,side,ramps})=>{
 const c=ramps[ramp]
 if(!wall(side))return undefined
 const row=floor(y/3),k=(x+(row%2?2:0))%4,v=y%3
 if(y>=h-2)return ramps[tip][y===h-1?2:3]
 return c[v===0?k===0?2:4:v===1?k===0?1:k===2?5:4:k===2?4:k===0?1:2]
}]
// Old brass with a wide quiet field, worn edges and a rivet in every corner of a large face.
export const brass=['bronze',({x,y,w,h,i,j,patch,ramps})=>{
 const c=ramps.bronze
 if(w>4&&h>4&&i===1&&j===1)return ramps.gold[4]
 if(y===0)return c[x%5<2?5:4]
 if(y===h-1)return c[1]
 if(i===0)return c[x?2:4]
 return c[patch%7===1?4:patch%5===0?2:3]
}]
