// Five-bit rows keep the labels crisp without relying on platform fonts.
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./+- '
const rows=[
 [14,17,17,31,17,17,17],[30,17,17,30,17,17,30],[15,16,16,16,16,16,15],
 [30,17,17,17,17,17,30],[31,16,16,30,16,16,31],[31,16,16,30,16,16,16],
 [15,16,16,23,17,17,15],[17,17,17,31,17,17,17],[31,4,4,4,4,4,31],
 [7,2,2,2,2,18,12],[17,18,20,24,20,18,17],[16,16,16,16,16,16,31],
 [17,27,21,21,17,17,17],[17,25,21,19,17,17,17],[14,17,17,17,17,17,14],
 [30,17,17,30,16,16,16],[14,17,17,17,21,18,13],[30,17,17,30,20,18,17],
 [15,16,16,14,1,1,30],[31,4,4,4,4,4,4],[17,17,17,17,17,17,14],
 [17,17,17,17,17,10,4],[17,17,17,21,21,21,10],[17,17,10,4,10,17,17],
 [17,17,10,4,4,4,4],[31,1,2,4,8,16,31],
 [14,17,17,17,17,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],
 [30,1,1,14,1,1,30],[2,6,10,18,31,2,2],[31,16,16,30,1,1,30],
 [14,16,16,30,17,17,14],[31,1,2,4,8,8,8],[14,17,17,14,17,17,14],
 [14,17,17,15,1,1,14],[0,0,0,0,0,6,6],[1,1,2,4,8,16,16],
 [0,4,4,31,4,4,0],[0,0,0,31,0,0,0],[0,0,0,0,0,0,0]]
const colors=[0x111323,0xf7f6ff,0x999db9,0x77eed9,0x363952,0xc0b4ff,0xffbf56]
export const inks=colors.map(c=>[c>>16,c>>8&255,c&255])
export function remaining(entry,tick){
 if(!(entry.repeats>1))return 0
 const elapsed=Math.max(0,tick-entry.start-entry.lead)
 return Math.max(1,entry.repeats-Math.floor(elapsed/entry.ticks))
}
export const headerHeight=w=>49*(w>=720?3:2)
// Published collection reels use a fixed clock scale. Browser exports fit
// the clocks to the user-selected width, which can be much smaller.
export function reelHeader(im,entries,tick,total){
 return header(im,entries,tick,total,{fitClock:false})
}
export function header(im,entries,tick,total,{fitClock=true}={}){
 const index=entries.findLastIndex(e=>e.start<=tick)
 const current=entries[index],next=entries[index+1]
 const w=im.width,s=w>=720?3:2,pad=7*s,h=headerHeight(w)
 const data=typeof Buffer==='undefined'?new Uint8Array(w*h*4+im.data.length):Buffer.alloc(w*h*4+im.data.length)
 const pixels=new DataView(data.buffer,data.byteOffset,data.byteLength)
 data.set(im.data,w*h*4)
 function rect(x,y,width,height,color){
  const pixel=colors[color]*256+255
  for(let j=y;j<y+height;j++)for(let i=x;i<x+width;i++)pixels.setUint32((j*w+i)*4,pixel)
 }
 function label(value,y,size,color,right=false,offset=0){
  const text=(color===6?value:value.toUpperCase()).replaceAll('_',' ')
  const x=right?w-pad-(text.length*6-1)*size:pad+offset
  for(const [i,c] of [...text].entries()){
   const glyph=c==='x'?[0,0,17,10,4,10,17]:rows[alphabet.indexOf(c)]
   if(!glyph)throw Error('Unsupported label character '+c)
   glyph.forEach((bits,j)=>{
    for(let k=0;k<5;k++)if(bits&(16>>k))rect(x+(i*6+k)*size,y+j*size,size,size,color)
   })
  }
 }
 rect(0,0,w,h,0)
 label('NOW',4*s,s-1,3)
 label('NEXT',4*s,s-1,2,true)
 const count=remaining(current,tick)
 const extra=count?3:0
 const size=Math.max(1,Math.min(s,Math.floor((w-3*pad)/(6*(current.key.length+extra+(next??entries[0]).key.length)))))
 label(current.key,11*s,size,1)
 if(count)label('x'+count,11*s,size,6,false,(current.key.length+1)*6*size)
 label((next??entries[0]).key,11*s,size,2,true)
 const clock=t=>(t/20).toFixed(2)
 const end=next?.start??total
 const elapsed=clock(tick-current.start+1)+'/'+clock(end-current.start)+'S'
 const full='TOTAL '+clock(tick+1)+'/'+clock(total)+'S'
 const font=fitClock?Math.min(s,Math.floor((w-3*pad)/(6*(elapsed.length+full.length)))):s
 label(elapsed,23*s,font,3)
 label(full,23*s,font,2,true)
 const width=w-2*pad
 rect(pad,36*s,width,3*s,4)
 rect(pad,36*s,Math.round(width*(tick-current.start+1)/(end-current.start)),3*s,3)
 rect(pad,43*s,width,s,4)
 rect(pad,43*s,Math.round(width*(tick+1)/total),s,5)
 for(const e of entries.slice(1))rect(pad+Math.floor(width*e.start/total),42*s,s,3*s,0)
 return {width:w,height:im.height+h,data}
}
export const schedule=points=>points.map(([time,key])=>({start:Math.round(time*20),key}))
