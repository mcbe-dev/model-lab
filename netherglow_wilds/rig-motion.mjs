// Motion review for the jointed creatures. Every clip is sampled at 20 Hz, together with the blends between
// clips. The review looks for parts that cut into each other, joints that open, feet that slide or sink, limbs
// that cannot reach their mark, loops with a kink and one-shots that end off the standing pose.
//   node rig-motion.mjs foxhound
import {mul,apply,cross,dot,sub} from './rigs/matrix.mjs'
import {solid,isLoop,lying,boneMatrices,cubeMatrix,corners} from './rigs/kit.mjs'
const {min,max,abs,hypot,round}=Math
const zero=[0,0,0]
function boxes(bones,pose){
 const mats=boneMatrices(bones,pose)
 return bones.flatMap(bone=>bone.cubes.map(cube=>{
  const m=mul(mats[bone.name],cubeMatrix(cube)),list=corners(cube,m)
  return {bone:bone.name,cube,corners:list,axes:[0,1,2].map(i=>[m[i],m[4+i],m[8+i]]),
   lo:[0,1,2].map(i=>min(...list.map(p=>p[i]))),hi:[0,1,2].map(i=>max(...list.map(p=>p[i])))}
 }))
}
// Separating axis test. Positive is the smallest overlap, negative the widest gap found.
function depth(a,b){
 let best=Infinity
 for(let i=0;i<3;i++)best=min(best,a.hi[i]-b.lo[i],b.hi[i]-a.lo[i])
 if(best<=-3)return best
 const axes=[...a.axes,...b.axes]
 for(const u of a.axes)for(const v of b.axes){const c=cross(u,v),l=hypot(...c);if(l>1e-4)axes.push(c.map(x=>x/l))}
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
const turnTo=(a,b,u)=>a.map((v,i)=>v+((((b[i]-v)%360)+540)%360-180)*u)
const blend=(a,b,u)=>Object.fromEntries(Object.keys(a).map(k=>[k,{position:a[k].position.map((v,i)=>v+(b[k].position[i]-v)*u),rotation:turnTo(a[k].rotation,b[k].rotation,u)}]))
export function review(p,{limit=.9,joint=.8}={}){
 const bones=solid(p.bones),stand=p.pose('idle',0),rest=boxes(bones,stand),found=new Map(),notes=[]
 const flag=(key,amount,text)=>{const old=found.get(key);if(!old||old.amount<amount)found.set(key,{amount,text})}
 const parent=new Map(bones.map(b=>[b.name,b.parent])),line=n=>{const l=[];while(n){l.push(n);n=parent.get(n)}return l}
 const touch=p.rig.touch??[],may=(a,b,clip)=>touch.some(([x,y,only])=>only===clip&&(a.startsWith(x)&&b.startsWith(y)||a.startsWith(y)&&b.startsWith(x)))
 const pairs=[]
 for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++){
  const a=rest[i].bone,b=rest[j].bone
  // Neighbors at a joint fold into each other when it bends. Thick limbs need more room for that.
  const near=parent.get(a)===b||parent.get(b)===a,kin=line(a).includes(b)||line(b).includes(a)
  if(a===b||may(a,b))continue
  const base=max(0,depth(rest[i],rest[j]))
  pairs.push([i,j,base,near&&base>0?max(limit*2.4,.7*max(min(...rest[i].cube.size),min(...rest[j].cube.size))):kin?limit*2.4:limit,a,b])
 }
 // Boxes that belong together at each joint while standing.
 const held=bones.filter(b=>b.parent&&b.cubes.length).flatMap(b=>{
  const mine=rest.flatMap((x,i)=>x.bone===b.name?[i]:[]),up=line(b.parent).slice(0,2).flatMap(n=>rest.flatMap((x,i)=>x.bone===n?[i]:[]))
  const list=mine.flatMap(i=>up.map(j=>[i,j,depth(rest[i],rest[j])])).filter(x=>x[2]>-.3)
  return list.length?[[b.name,b.parent,list]]:[]
 })
 function look(pose,where,ground=true){
  const list=boxes(bones,pose),clip=where.split(' ')[0]
  for(const [i,j,base,most,a,b] of pairs){
   const x=list[i],y=list[j]
   if(min(x.hi[0]-y.lo[0],y.hi[0]-x.lo[0],x.hi[1]-y.lo[1],y.hi[1]-x.lo[1],x.hi[2]-y.lo[2],y.hi[2]-x.lo[2])<most)continue
   const more=depth(x,y)-base
   if(more>most&&!may(a,b,clip))flag(clip+a+b,more,where+': '+a+' cuts '+more.toFixed(1)+' into '+b+' ('+x.cube.paint+' '+x.cube.size.join('x')+' / '+y.cube.paint+' '+y.cube.size.join('x')+')')
  }
  for(const [child,up,near] of held){
   // Pieces that hover on their own have no joint to keep shut.
   if(p.rig.adrift?.includes(child)||clip==='death'&&p.rig.drops?.includes(child))continue
   const gap=-max(...near.map(([i,j])=>depth(list[i],list[j])))
   if(gap>joint)flag(clip+child+'open',gap,where+': '+child+' leaves '+up+' by '+gap.toFixed(1))
  }
  if(ground&&!p.rig.sinks||ground&&clip!=='death'){
   const low=list.reduce((m,b)=>b.lo[1]<m.lo[1]?b:m)
   // Halfway between two strides a leg swings through its longest line, so a blend may dip for a tick or two.
   // A block that rolls dips deeper when it is stopped on an edge. Such a rig sets its own sag.
   if(low.lo[1]<(where.endsWith('blend')?-(p.rig.sag??1.4):-.45))flag(clip+'floor',-low.lo[1],where+': '+low.bone+' sinks '+(-low.lo[1]).toFixed(1)+' into the floor')
  }
  return list
 }
 for(const action of p.actions){
  const L=p.lengths[action],ticks=round(L*20),frames=Array.from({length:ticks+1},(_,i)=>p.pose(action,i/20)),poses=frames.map(f=>full(bones,f)),loop=isLoop(action)
  const lists=poses.map((pose,i)=>look(pose,action+' at '+(i/20).toFixed(2)))
  // Fastest corner per tick, and the change of speed across the seam.
  const speed=lists.slice(1).map((l,i)=>max(...l.map((b,k)=>max(...b.corners.map((c,n)=>hypot(...sub(c,lists[i][k].corners[n])))))))
  const top=max(...speed),at=speed.indexOf(top)
  if(action!=='death'&&top>p.span*.22)flag(action+'fast',top,action+' at '+(at/20).toFixed(2)+': a part moves '+top.toFixed(1)+' units in one tick')
  if(loop){
   const turn=i=>max(...lists[i].map((b,k)=>max(...b.corners.map((c,n)=>hypot(...c.map((v,q)=>lists[(i+1)%ticks][k].corners[n][q]-2*v+lists[(i-1+ticks)%ticks][k].corners[n][q]))))))
   const all=Array.from({length:ticks},(_,i)=>turn(i)),usual=all.slice(1).sort((a,b)=>b-a)[Math.floor(ticks*.03)]??0
   if(all[0]>max(.35,usual*1.6))flag(action+'seam',all[0],action+': the loop jerks at its seam ('+all[0].toFixed(2)+' against '+usual.toFixed(2)+')')
   if(top<.05)flag(action+'still',1,action+' does not move')
  }else for(const i of action==='death'||action==='settle'?[0]:action==='wake'?[ticks]:[0,ticks])for(const b of bones){
   const v=full(bones,p.pose(action,i/20))[b.name],s=stand[b.name]??{position:zero,rotation:zero}
   const off=max(...v.position.map((n,k)=>abs(n-s.position[k])),...turnTo(s.rotation,v.rotation,1).map((n,k)=>abs(n-s.rotation[k])))
   if(off>4)flag(action+b.name+i,off,action+(i?' ends':' starts')+' with '+b.name+' '+off.toFixed(2)+' off the standing pose')
  }
  // A planted foot moves back at one speed and never strays. Its lowest corners are the contact.
  for(const [name,{foot,knee,hip,toe,tip}] of Object.entries(p.rig.legs??{})){
   const parts=[foot??knee??hip,...toe?[toe]:[]],down=i=>{const g=frames[i].goals?.[name];return g&&g.y<.05&&g.hang<.01&&g.free<.01},moves=[]
   for(let i=0;i<ticks;i++)if(down(i)&&down(i+1)){
    const best=lists[i].flatMap((b,k)=>parts.includes(b.bone)?b.corners.flatMap((c,n)=>c[1]<.35&&lists[i+1][k].corners[n][1]<.35?[sub(lists[i+1][k].corners[n],c)]:[]):[])
    if(best.length)moves.push([i,...best.reduce((m,d)=>hypot(d[0],d[2])<hypot(m[0],m[2])?d:m)])
   }
   if(!moves.length)continue
   const mid=loop?moves.map(d=>d[3]).sort((a,b)=>a-b)[moves.length>>1]:0
   const worst=moves.reduce((m,d)=>hypot(d[1],d[3]-mid)>hypot(m[1],m[3]-mid)?d:m),off=hypot(worst[1],worst[3]-mid)
   if(loop&&off>.45)flag(action+name+'slide',off,action+' at '+(worst[0]/20).toFixed(2)+': planted '+name+' slides '+off.toFixed(2)+' per tick')
   const pace=p.rig.pace?.[action]
   // A pointed leg tilts over its tip, so its corners fall behind the pace. check.mjs measures the tip itself.
   if(pace&&!tip&&abs(mid*ticks-pace.distance)>pace.distance*.06)flag(action+'pace',1,action+': feet cover '+(mid*ticks).toFixed(1)+' units per cycle but its distance is '+pace.distance)
  }
  const short=max(...frames.map(f=>f.short??0))
  if(short>.35)flag(action+'reach',short,action+' at '+(frames.findIndex(f=>f.short===short)/20).toFixed(2)+': a limb is '+short.toFixed(1)+' too short for its mark')
  notes.push(action.padEnd(8)+L.toFixed(2)+'s  fastest '+top.toFixed(1)+' at '+(at/20).toFixed(2)+(action==='attack'?', strike at '+(p.strike*L).toFixed(2):''))
  if(action==='death'){
   const end=lists.at(-1),high=max(...end.map(b=>b.hi[1])),air=bones.filter(b=>b.cubes.length).map(b=>[b.name,min(...end.filter(x=>x.bone===b.name).map(x=>x.lo[1]))]).filter(([,y])=>y>1.5)
   notes.push('         rests '+high.toFixed(0)+' high, off the floor: '+(air.map(([n,y])=>n+' '+y.toFixed(1)).join(', ')||'nothing'))
  }
 }
 // Halfway poses of every transition the controller can take.
 for(const a of ['idle','walk','run'])for(const b of p.actions.filter(x=>x!==a&&!(lying.includes(x)&&(x!=='settle'||a!=='idle'))))for(const f of [0,.25,.5,.75])for(const g of isLoop(b)?[0,.5]:[0]){
  const from=full(bones,p.still(a,p.lengths[a]*f)),to=full(bones,p.still(b,p.lengths[b]*g+(g?0:.05)))
  for(const u of [.35,.7])look(blend(from,to,u),a+'>'+b+' blend')
 }
 // The three resting clips have to meet in one lying pose.
 for(const [a,x,b,y] of [['settle',1,'sleep',0],['sleep',0,'wake',0]]){
  const [from,to]=[full(bones,p.pose(a,p.lengths[a]*x)),full(bones,p.pose(b,p.lengths[b]*y))]
  for(const {name} of bones){
   const off=max(...to[name].position.map((n,k)=>abs(n-from[name].position[k])),...turnTo(from[name].rotation,to[name].rotation,1).map((n,k)=>abs(n-from[name].rotation[k])))
   if(off>4)flag(a+b+name,off,a+' meets '+b+' with '+name+' '+off.toFixed(2)+' off')
  }
 }
 return {problems:[...found.values()].sort((a,b)=>b.amount-a.amount).map(v=>v.text),notes}
}
// Checks on the standing model that the full build would reject later.
export function inspect(p){
 const out=[],bones=solid(p.bones),cubes=p.bones.flatMap(b=>b.cubes)
 for(const c of cubes){
  if(c.size.some(v=>!Number.isInteger(v)||v<1))out.push('Box '+c.paint+' has a fractional or zero size '+c.size)
  if(!c.uv)continue
  const [w,h,d]=c.size,[u,v]=c.uv
  for(const [a,b,W,H,face] of [[d,0,w,d,'top'],[w+d,0,w,d,'bottom'],[0,d,d,h,'right'],[d,d,w,h,'front'],[w+d,d,d,h,'left'],[w+2*d,d,w,h,'back']]){
   if(W*H<16)continue
   const seen=new Set()
   for(let y=0;y<H;y++)for(let x=0;x<W;x++)seen.add(p.tex.data.readUInt32BE(4*((v+b+y)*p.tex.width+u+a+x)))
   if(seen.size===1)out.push('Flat '+face+' of '+c.paint+' '+c.size.join('x'))
  }
 }
 const all=boxes(bones,p.pose('idle',0)),low=min(...all.map(b=>b.lo[1]))
 if(abs(low-(p.rig.hover??0))>.3)out.push('Stands '+low.toFixed(2)+' off the floor')
 const [w,h,d]=[0,1,2].map(i=>max(...all.map(b=>b.hi[i]))-min(...all.map(b=>b.lo[i])))
 return {problems:out,notes:[bones.length+' bones, '+cubes.length+' boxes, '+[w,h,d].map(v=>v.toFixed(0)).join(' x ')+' units wide, high and deep']}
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
