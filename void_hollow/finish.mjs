import {rock as stone,gem as light,ivory as horn} from './void_watcher/palette.mjs'
// Finishes for the machines and the racing karts. Four material families keep the parts
// apart at a glance: basalt frames, violet enamel shells, lilac steel for everything
// mechanical and dark rubber. Ivory and glowing crystal stay on small points.
// styles.mjs registers the table, so a finish here also replaces an older style of that name.
export {stone,light,horn}
export const steel=['221b2d','342a46','544365','746080','a491a9','c3afba']
export const plum=['35223f','57365d','754c80','9467a0']
export const coat=['51265d','794079','824596','a562bb']
// Repeatable patches. A cell spans a few texels, so wear reads as clusters and not as noise.
export const patch=(x,y,side,cw=3,ch=2)=>{
 const row=Math.floor(y/ch),cell=Math.floor((x+row%2)/cw)
 const n=Math.sin(cell*127.1+row*311.7+side*74.7)*43758.5453
 return n-Math.floor(n)
}
// No face stays one tone. A plain one gets worn patches and a shaded foot, one step along its ramp.
const ramps=[steel,plum,coat,stone,light,horn]
export const worn=paint=>{
 const plain=new Map()
 return (side,x,y,w,h,size)=>{
  const tone=paint(side,x,y,w,h,size),key=[side,w,h,size].join()
  if(w*h<16)return tone
  if(!plain.has(key)){
   const all=Array.from({length:w*h},(_,i)=>paint(side,i%w,Math.floor(i/w),w,h,size))
   plain.set(key,all.every(t=>t===tone))
  }
  if(!plain.get(key)||x+y===0||(h===1||y<h-1)&&patch(x,y,side)>.3)return tone
  const ramp=ramps.find(r=>r.includes(tone)),i=ramp.indexOf(tone)
  return ramp[i?i-1:1]
 }
}
const rim=(x,y,w,h)=>Math.min(x,y,w-1-x,h-1-y)
// Position along the longer side, and across it.
const run=(x,y,w,h)=>w>=h?{q:x,n:w,a:y,m:h}:{q:y,n:h,a:x,m:w}
export const finishes={
 // Matte violet enamel: a lit upper lip, a shaded foot, soft worn patches and steel rivets.
 enamel(side,x,y,w,h){
  const edge=rim(x,y,w,h)
  if(edge===0)return (side<4?y===0:x+y<(w+h)/2)?coat[3]:x===0||y===0?coat[2]:coat[0]
  if(w>=6&&h>=5&&(x===1||x===w-2)&&(y===1||y===h-2))return steel[y===1?5:4]
  if(side<4&&y===h-2&&h>=5)return coat[x%5===2?0:1]
  const n=patch(x,y,side)
  if(n<.16)return coat[1]
  if(n>.93&&w>5)return coat[0]
  if(n>.84&&x+y<(w+h)/2)return coat[3]
  return coat[2]
 },
 // Milled steel plate with a bright upper bevel and a bolt in each corner.
 steel(side,x,y,w,h){
  const edge=rim(x,y,w,h),lit=x+y<(w+h)/2
  if(w===1||h===1)return steel[lit?4:3]
  if(edge===0)return steel[lit?(y===0?5:4):1]
  if(w>=6&&h>=6&&(x===1||x===w-2)&&(y===1||y===h-2))return steel[1]
  const n=patch(x,y,side)
  return steel[n<.25?2:n>.88?4:3]
 },
 // A tube: one bright line along its length, dark collars and a black bore at the ends.
 pipe(side,x,y,w,h){
  if(w===h&&w<=4)return rim(x,y,w,h)===0?steel[x+y<w?4:2]:stone[0]
  const {q,n,a,m}=run(x,y,w,h)
  if(q===0||q===n-1)return steel[a===0?5:a===m-1?2:4]
  if(m===1)return steel[q%4===3?1:3]
  if(q%5===4)return steel[a===0?3:1]
  return steel[a===0?4:a===m-1?1:a===1&&m>2?5:2]
 },
 // A coil spring: lit turns with dark gaps, slanted by one texel.
 spring(side,x,y,w,h){
  if(side>=4&&w<=3&&h<=3)return steel[2]
  const {q,a,m}=run(x,y,w,h)
  return (q+(a>=m/2?1:0))%2?stone[1]:steel[a===0?5:3]
 },
 // Rubber: a shoulder, one pale line around the sidewall and grooves across the tread.
 // A tire is made from crossed bars, so distance from the short ends is distance from the road.
 tire(side,x,y,w,h){
  if(side===0||side===2){
   const {q,n}=run(x,y,w,h),d=Math.min(q,n-1-q)
   return stone[d===0?3:d===1?6:d===2?2:3]
  }
  const {q,n,a,m}=run(x,y,w,h),d=Math.min(q,n-1-q)
  if(w<=5&&h<=6)return stone[y%2?1:x===0||x===w-1?4:5]
  return stone[d===0?5:d===1?1:d===2?4:a===0||a===m-1?3:2]
 },
 // A wheel disc: an enamel ring, a dark gap, four spokes and a steel boss.
 rim(side,x,y,w,h){
  if(side!==0&&side!==2)return coat[0]
  const edge=rim(x,y,w,h),X=Math.abs(x+.5-w/2),Y=Math.abs(y+.5-h/2)
  if(edge===0)return x+y<(w+h)/2?coat[3]:coat[2]
  if(Math.max(X,Y)<=1)return steel[X+Y<.8?5:4]
  if(Math.min(X,Y)<=(w%2?0:.5))return coat[2]
  return stone[0]
 },
 // Louvers: a lit lip over each dark slot.
 vent(side,x,y,w,h){
  if(x===0||x===w-1)return stone[x?2:5]
  if(y===0)return stone[6]
  return stone[[5,0,1][y%3]]
 },
 // Upholstery in dusty plum with pressed ribs and a piped edge.
 seat(side,x,y,w,h){
  const edge=rim(x,y,w,h)
  if(edge===0)return y===0&&side<4?plum[3]:x===0?plum[2]:plum[0]
  if(side===5||side===3)return plum[1]
  if(x%3===0)return plum[0]
  return plum[x%3===1&&y<h*.6?3:2]
 },
 // Slanted service bands in violet and basalt.
 stripe(side,x,y,w,h){
  const band=Math.floor((x+y+(side%2))/2)%2
  if(h>1&&y===h-1)return band?coat[0]:stone[0]
  return band?coat[y===0?3:2]:stone[y===0?4:1]
 },
 // Banded ring segments: basalt courses with violet collars at both ends.
 band(side,x,y,w,h){
  const {q,n,a,m}=run(x,y,w,h),d=Math.min(q,n-1-q)
  if(d===0)return coat[a===0?3:a===m-1&&m>1?0:2]
  return stone[a===0?6:a===m-1&&m>1?1:q%3===0?2:4]
 },
 // The inside of an opening: black at the top, where the lip casts its shadow.
 bore(side,x,y,w,h){
  if(y===0||x===0&&w>2)return stone[0]
  return y===h-1&&h>2?stone[2]:stone[(x+y)%5===0?1:0]
 }
}
