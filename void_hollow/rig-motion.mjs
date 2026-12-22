// Motion review for the jointed creatures. Every clip is sampled at 20 Hz, together with the blends
// between clips. The review looks for parts that cut into each other, joints that open, feet that slide
// or sink, legs that cannot reach their mark, loops with a kink and one-shots that end off the rest pose.
//   node rig-motion.mjs lantern_kit
import {boneMatrices,cubeMatrix,mul,apply,cross,dot,sub} from './rigs/matrix.mjs'
import {solid,shown} from './rigs/kit.mjs'
const {min,max,abs,hypot,round}=Math
const zero=[0,0,0]
export function boxes(bones,pose){
 const mats=boneMatrices(bones,pose)
 return bones.flatMap(bone=>bone.cubes.map(cube=>{
  const m=mul(mats[bone.name],cubeMatrix(cube)),mid=cube.origin.map((o,i)=>o+cube.size[i]/2)
  const corners=[...Array(8).keys()].map(n=>apply(m,mid.map((v,i)=>v+(n>>i&1?1:-1)*cube.size[i]/2)))
  return {bone:bone.name,cube,corners,center:apply(m,mid),axes:[0,1,2].map(i=>[m[i],m[4+i],m[8+i]]),
   lo:[0,1,2].map(i=>min(...corners.map(p=>p[i]))),hi:[0,1,2].map(i=>max(...corners.map(p=>p[i])))}
 }))
}
// Separating axis test. Positive is the smallest overlap, negative the widest gap found.
export function depth(a,b){
 let rough=Infinity
 for(let i=0;i<3;i++)rough=min(rough,a.hi[i]-b.lo[i],b.hi[i]-a.lo[i])
 if(rough<=-3)return rough
 const axes=[...a.axes,...b.axes]
 for(const u of a.axes)for(const v of b.axes){const c=cross(u,v),l=hypot(...c);if(l>1e-4)axes.push(c.map(x=>x/l))}
 let best=Infinity
 for(const ax of axes){
  let p=Infinity,q=-Infinity,r=Infinity,s=-Infinity
  for(const c of a.corners){const d=dot(c,ax);p=min(p,d);q=max(q,d)}
  for(const c of b.corners){const d=dot(c,ax);r=min(r,d);s=max(s,d)}
  best=min(best,min(q,s)-max(p,r))
 }
 return best
}
const full=(bones,pose)=>Object.fromEntries(bones.map(b=>[b.name,{position:pose[b.name]?.position??zero,rotation:pose[b.name]?.rotation??zero}]))
// Shortest-path blend, as the controllers do it.
const turnTo=(a,b,u)=>a.map((v,i)=>{let d=(b[i]-v)%360;if(d>180)d-=360;if(d<-180)d+=360;return v+d*u})
const blend=(a,b,u)=>Object.fromEntries(Object.keys(a).map(k=>[k,{position:a[k].position.map((v,i)=>v+(b[k].position[i]-v)*u),rotation:turnTo(a[k].rotation,b[k].rotation,u)}]))
export function review(p,{limit=.9,joint=.7,quiet=false}={}){
 const bones=solid(p.bones),found=new Map(),rest=boxes(bones,{}),notes=[]
 const flag=(key,amount,text)=>{const old=found.get(key);if(!old||old.amount<amount)found.set(key,{amount,text})}
 const parent=new Map(bones.map(b=>[b.name,b.parent])),line=n=>{const l=[];while(n){l.push(n);n=parent.get(n)}return l}
 const allowed=new Set((p.rig?.touch??[]).flatMap(([a,b])=>[a+'|'+b,b+'|'+a]))
 const may=(a,b)=>[...allowed].some(k=>{const [x,y]=k.split('|');return a.startsWith(x)&&b.startsWith(y)})
 const pairs=[]
 for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++){
  const a=rest[i].bone,b=rest[j].bone
  if(a===b)continue
  const kin=line(a).includes(b)||line(b).includes(a)
  pairs.push([i,j,max(0,depth(rest[i],rest[j])),kin,a,b])
 }
 // Boxes that belong together at each joint while standing.
 const held=bones.filter(b=>b.parent&&b.cubes.length).flatMap(b=>{
  const mine=rest.flatMap((x,i)=>x.bone===b.name?[i]:[]),up=line(b.parent).slice(0,2).flatMap(n=>rest.flatMap((x,i)=>x.bone===n?[i]:[]))
  const list=mine.flatMap(i=>up.map(j=>[i,j,depth(rest[i],rest[j])])).filter(x=>x[2]>-.3)
  return list.length?[[b.name,b.parent,list]]:[]
 })
 function look(pose,where,floor=true){
  const list=boxes(bones,pose)
  for(const [i,j,base,kin,a,b] of pairs){
   if(min(list[i].hi[0]-list[j].lo[0],list[j].hi[0]-list[i].lo[0],list[i].hi[1]-list[j].lo[1],list[j].hi[1]-list[i].lo[1],list[i].hi[2]-list[j].lo[2],list[j].hi[2]-list[i].lo[2])<limit)continue
   const more=depth(list[i],list[j])-base
   if(more>(kin?limit*2.4:limit)&&!may(a,b))flag(where.split(' ')[0]+a+b,more,where+': '+a+' cuts '+more.toFixed(1)+' into '+b+' ('+list[i].cube.paint+' / '+list[j].cube.paint+')')
  }
  for(const [child,up,near] of held){
   const gap=-max(...near.map(([i,j])=>depth(list[i],list[j])))
   if(gap>joint)flag(where.split(' ')[0]+child+'open',gap,where+': '+child+' leaves '+up+' by '+gap.toFixed(1))
  }
  if(floor){
   const low=list.reduce((m,b)=>b.lo[1]<m.lo[1]?b:m)
   if(low.lo[1]<-.45)flag(where.split(' ')[0]+'floor',-low.lo[1],where+': '+low.bone+' sinks '+(-low.lo[1]).toFixed(1)+' into the floor')
  }
  return list
 }
 const loops=[],shots=[]
 for(const action of p.rig.actions){
  const L=p.lengths[action],ticks=round(L*20),frames=Array.from({length:ticks+1},(_,i)=>shown(p,action,i/20)),poses=frames.map(f=>full(bones,f))
  const loop=!['attack','ranged','hit','death','summon','jump'].includes(action);(loop?loops:shots).push(action)
  const lists=poses.map((pose,i)=>look(pose,action+' at '+(i/20).toFixed(2),!['death','summon'].includes(action)))
  // Fastest corner per tick, and the change of speed across the seam.
  const speed=lists.slice(1).map((l,i)=>max(...l.map((b,k)=>max(...b.corners.map((c,n)=>hypot(...sub(c,lists[i][k].corners[n])))))))
  const top=max(...speed),at=speed.indexOf(top)
  if(!['death','summon'].includes(action)&&top>p.span*.2)flag(action+'fast',top,action+' at '+(at/20).toFixed(2)+': a part moves '+top.toFixed(1)+' units in one tick')
  if(loop){
   const turn=i=>max(...lists[i].map((b,k)=>max(...b.corners.map((c,n)=>hypot(...c.map((v,q)=>lists[(i+1)%ticks][k].corners[n][q]-2*v+lists[(i-1+ticks)%ticks][k].corners[n][q]))))))
   const all=Array.from({length:ticks},(_,i)=>turn(i)),usual=all.slice(1).sort((a,b)=>b-a)[Math.floor(ticks*.03)]??0
   if(all[0]>max(.35,usual*1.6))flag(action+'seam',all[0],action+': the loop jerks at its seam ('+all[0].toFixed(2)+' against '+usual.toFixed(2)+')')
   if(top<.05)flag(action+'still',1,action+' does not move')
  }
  if(['attack','ranged','hit','summon'].includes(action))for(const i of action==='summon'?[ticks]:[0,ticks])for(const [name,v] of Object.entries(full(bones,p.pose(action,i/20)))){
   const off=max(...v.position.map(abs),...v.rotation.map(abs))
   if(off>.02)flag(action+name+i,off,action+(i?' ends':' starts')+' with '+name+' '+off.toFixed(2)+' off the rest pose')
  }
  // Planted feet slide back at one speed and never stray.
  for(const name of Object.keys(p.rig?.legs??{})){
   const foot=p.rig.legs[name].foot,down=i=>{const f=frames[i].feet?.[name];return f&&f.y<.05&&f.hang<.01}
   const spot=i=>{const m=boneMatrices(bones,poses[i])[foot];return apply(m,bones.find(b=>b.name===foot).pivot)}
   const drift=[]
   for(let i=0;i<ticks;i++)if(down(i)&&down(i+1)){const a=spot(i),b=spot(i+1);drift.push([i,b[0]-a[0],b[2]-a[2]])}
   if(!drift.length)continue
   const mid=drift.map(d=>d[2]).sort((a,b)=>a-b)[drift.length>>1]
   const worst=drift.reduce((m,d)=>hypot(d[1],d[2]-mid)>hypot(m[1],m[2]-mid)?d:m),off=hypot(worst[1],worst[2]-mid)
   if(loop&&off>.3)flag(action+name+'slide',off,action+' at '+(worst[0]/20).toFixed(2)+': planted '+name+' slides '+off.toFixed(2)+' per tick')
  }
  const short=max(...frames.map(f=>f.short??0))
  if(short>.35)flag(action+'reach',short,action+' at '+(frames.findIndex(f=>f.short===short)/20).toFixed(2)+': a leg is '+short.toFixed(1)+' too short for its mark')
  if(!quiet)notes.push(action.padEnd(8)+L.toFixed(2)+'s  fastest '+top.toFixed(1)+' at '+(at/20).toFixed(2))
 }
 // Halfway poses of every transition the controller can take.
 for(const a of loops)for(const b of [...loops.filter(x=>x!==a),...shots.filter(x=>x!=='summon')])for(const f of [0,.25,.5,.75])for(const g of loops.includes(b)?[0,.5]:[0]){
  const from=full(bones,shown(p,a,round(p.lengths[a]*f*20)/20)),to=full(bones,shown(p,b,round((p.lengths[b]*g+(g?0:.05))*20)/20))
  for(const u of [.35,.7])look(blend(from,to,u),a+'>'+b+' blend',b!=='death')
 }
 return {problems:[...found.values()].sort((a,b)=>b.amount-a.amount).map(v=>v.text),notes}
}
// Checks on the standing model that the full build would reject later.
export function inspect(p){
 const out=[],bones=solid(p.bones),cubes=bones.flatMap(b=>b.cubes)
 for(const c of cubes){
  if(c.size.some(v=>!Number.isInteger(v)||v<1))out.push('Box '+c.paint+' has a fractional or zero size '+c.size)
  const [w,h,d]=c.size,[u,v]=c.uv
  for(const [a,b,W,H,face] of [[d,0,w,d,'top'],[w+d,0,w,d,'bottom'],[0,d,d,h,'right'],[d,d,w,h,'front'],[w+d,d,d,h,'left'],[w+2*d,d,w,h,'back']]){
   if(W*H<12)continue
   const seen=new Set()
   for(let y=0;y<H;y++)for(let x=0;x<W;x++)seen.add(p.tex.data.readUInt32BE(4*((v+b+y)*p.tex.width+u+a+x)))
   if(seen.size===1)out.push('Flat '+face+' of '+c.paint+' '+c.size.join('x'))
  }
 }
 const eyes=cubes.filter(c=>['iris','eye'].includes(c.paint))
 if(eyes.length!==1)out.push(eyes.length+' eyes, expected one')
 const low=min(...boxes(bones,{}).map(b=>b.lo[1]))
 if(!p.airborne&&abs(low)>.3)out.push('Stands '+low.toFixed(2)+' off the floor')
 const horn=new Set('543950 815975 a87a92 cfa49f e9cbbb fff1cf'.split(' ').map(c=>parseInt(c+'ff',16)))
 let area=0,pale=0
 for(const c of cubes){const [w,h,d]=c.size,[u,v]=c.uv;for(let y=0;y<h+d;y++)for(let x=0;x<2*(w+d);x++){const q=p.tex.data.readUInt32BE(4*((v+y)*p.tex.width+u+x));if(q&255){area++;pale+=horn.has(q)}}}
 if(pale/area>.05)out.push('Ivory covers '+(100*pale/area).toFixed(0)+'% of the surface. Keep it to small points')
 return {problems:out,notes:[bones.length+' bones, '+cubes.length+' boxes, ivory '+(100*pale/area).toFixed(1)+'%']}
}
if(process.argv[1]===import.meta.filename){
 const {load}=await import('./rig-look.mjs')
 for(const id of process.argv.slice(2)){
  const p=await load(id),a=inspect(p),b=review(p)
  console.log(id,a.notes[0]);for(const n of b.notes)console.log('  '+n)
  const all=[...a.problems,...b.problems]
  for(const t of all)console.log('! '+t)
  console.log(id,all.length?all.length+' problems':'clean')
  if(all.length)process.exitCode=1
 }
}
