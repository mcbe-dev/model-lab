export const order='summon idle walk run jump fly glide attack defense defense_idle defense_attack defense_end healing hit death'.split(' ')
const blend=3,hold=6
export function playlist(clips, passes={}){
 const rank=k=>order.includes(k)?order.indexOf(k):order.indexOf('hit')-.5
 let frames=0
 const entries=Object.keys(clips).sort((a,b)=>rank(a)-rank(b)).map((key,i)=>{
  const ticks=Math.round(20*clips[key].animation_length)
  if(!ticks)throw Error('Missing duration for '+key)
  const start=frames
  // Aim for 2.5 seconds of uninterrupted motion, with a single lead-in.
  const auto=clips[key].loop===true&&ticks<40?Math.min(5,Math.max(2,Math.round(50/ticks))):1
  const repeats=Object.hasOwn(passes,key)?passes[key]:auto
  if(!Number.isInteger(repeats)||repeats<1||repeats>5)throw Error('Invalid pass count for '+key)
  const lead=i?blend:0
  frames+=ticks*repeats+lead
  return {key,ticks,start,lead,repeats}
 })
 return {entries,frames:frames+hold}
}

// Source ticks include the transition into a segment and the final hold.
export function sampleReel({entries,frames},tick){
 tick=Math.min(frames,Math.max(0,tick))
 const index=entries.findLastIndex(e=>tick>=e.start)
 const entry=entries[index],{start,ticks,lead,repeats}=entry
 const local=tick-start-lead
 return {
  entry,next:entries[index+1]??entries[0],
  previous:local<0?entries[index-1]:null,
  blend:local<0?(local+lead)/lead:1,
  time:local>=ticks*repeats?ticks/20:Math.max(0,local)%ticks/20
 }
}
