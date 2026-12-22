// Motion review for the garden machines. It samples every clip at 20 Hz with several phases
// of the turning parts, the hit reaction over every other clip and the blends between states.
// It rejects parts that cut into each other, parts below the floor, clips that do not
// close and poses that jump between two ticks.
// node machine-motion.mjs [id,id]
import {products} from './models.mjs'
import {turnAt} from './machines.mjs'
import {boxes,depth,inside,mix,label} from './overlap.mjs'
const lengths={idle:3.2,walk:.8,run:.5,jump:.5,fly:.6,attack:2.5,ranged:2.8,hit:.5,summon:1.2,death:2.4}
const blend={ground:.1,air:.18,attack:.18,ranged:.15}
const full=(p,pose)=>Object.fromEntries(p.bones.map(({name})=>[name,{position:[0,0,0],rotation:[0,0,0],...pose?.[name],scale:[1,1,1]}]))
const add=(a,b)=>Object.fromEntries(Object.entries(a).map(([name,v])=>[name,{position:v.position.map((x,i)=>x+b[name].position[i]),rotation:v.rotation.map((x,i)=>x+b[name].rotation[i]),scale:v.scale}]))
export function reviewMachine(p,{limit=.25,growth=1.25}={}){
 const {spin,pose}=p.machine,parts=Object.keys(spin),problems=[],seen=new Set(),cuts=new Map()
 const loops=p.airborne?['idle','fly']:['idle','walk','run'],own=[...loops,...(p.airborne?[]:['jump']),'attack','ranged']
 // Pose of the rig without the turning parts, and the same pose with a phase on each of them.
 const still=(clip,u)=>full(p,pose(clip,u))
 const turned=(base,clip,t,phase)=>{
  const out={...base}
  parts.forEach((part,i)=>{out[part]={...base[part],rotation:[0,1,2].map(k=>k===spin[part].axis?turnAt(p,part,clip,t)+phase*(i+1):0)}})
  return out
 }
 const rest=boxes(p.bones,full(p,{})),baseline=new Map()
 for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++){
  if(rest[i].bone===rest[j].bone)continue
  const d=depth(rest[i],rest[j])
  if(d>limit)baseline.set(i+','+j,d)
 }
 // One line per pair of cubes, with the worst moment and every clip that shows it.
 const cut=(key,d,where,at)=>{
  const c=cuts.get(key)??{d:0,clips:new Set()}
  if(d>c.d)Object.assign(c,{d,worst:where+' '+at})
  c.clips.add(where)
  cuts.set(key,c)
 }
 const report=(key,text)=>{if(!seen.has(key)){seen.add(key);problems.push(p.id+' '+text)}}
 function check(where,shown,at,floor=true){
  const list=boxes(p.bones,shown)
  for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
   const a=list[i],b=list[j]
   if(a.bone===b.bone)continue
   const d=depth(a,b),before=baseline.get(i+','+j)
   // Joints overlap by design. A part that turns gets less slack than one that leans.
   if(d<=limit||before!==undefined&&d<=before+(!!spin[a.bone]!==!!spin[b.bone]?.5:growth))continue
   if(before===undefined&&(inside(a,b)||inside(b,a)))continue
   cut(label(a)+' cuts into '+label(b),d,where,at)
  }
  if(!floor)return
  const low=list.reduce((n,b)=>b.lo[1]<n.lo[1]?b:n)
  if(low.lo[1]<-.6)cut(label(low)+' sinks below the floor',-low.lo[1],where,at)
 }
 for(const clip of [...own,'hit','summon','death']){
  const L=lengths[clip],ticks=Math.round(L*20)
  let last
  for(let f=0;f<=ticks;f++){
   const t=f/20,base=still(clip,loops.includes(clip)&&f===ticks?0:t/L)
   if(clip!=='hit')for(const phase of parts.length?[0,31,62]:[0])check(clip,turned(base,clip,t,phase),t.toFixed(2)+'s',!['summon','death'].includes(clip))
   if(last)for(const [name,b] of Object.entries(base)){
    const spun=Math.max(...b.rotation.map((v,i)=>Math.abs(v-last[name].rotation[i]))),moved=Math.hypot(...b.position.map((v,i)=>v-last[name].position[i]))
    if(spun>40||moved>9)report(clip+name+'jump',clip+': '+name+' jumps '+(spun>40?spun.toFixed(0)+' degrees':moved.toFixed(1)+' units')+' in one tick at '+t.toFixed(2)+'s')
   }
   last=base
  }
  // Loops close and single clips start and end at rest.
  const ends=loops.includes(clip)?[[still(clip,0),still(clip,1-1e-7),'does not close its loop on ']]:
   [[still(clip,0),full(p,{}),clip==='summon'?'':'starts off rest on '],[still(clip,1),full(p,{}),clip==='jump'||clip==='death'?'':'ends off rest on ']]
  for(const [a,b,text] of ends)if(text)for(const name of Object.keys(a)){
   const off=Math.max(...['position','rotation'].flatMap(c=>a[name][c].map((v,i)=>Math.abs(v-b[name][c][i]))))
   if(off>.02)report(clip+name+text,clip+' '+text+name+' by '+off.toFixed(2))
  }
  for(const u of [0,1])if(['summon','death'].includes(clip)&&u===(clip==='death'?1:0))for(const [name,v] of Object.entries(still(clip,u)))
   if(v.position.some(x=>Math.abs(x)>1e-3))report(clip+name+'portal',clip+': '+name+' needs a zero position under the portal')
 }
 // The hit reaction adds to whatever plays.
 for(const clip of own)for(let i=0;i<5;i++)for(let f=1;f<10;f+=2){
  const u=i/5,t=u*lengths[clip]
  check('hit over '+clip,turned(add(still(clip,u),still('hit',f/10)),clip,t,17*f),(f/20).toFixed(2)+'s of the hit, '+t.toFixed(2)+'s of '+clip)
 }
 // Blends between states, from several moments of the first clip.
 for(const from of own)for(const to of [...own.filter(c=>c!==from),'death'])for(let i=0;i<8;i++)for(const w of [.3,.6]){
  if(from==='attack'&&to!=='death'&&to!=='ranged'&&to!=='idle')continue
  if(from==='ranged'&&to!=='death'&&to!=='attack'&&to!=='idle')continue
  const u=i/8,t=u*lengths[from],span=to==='attack'?blend.attack:to==='ranged'?blend.ranged:p.airborne?blend.air:blend.ground
  const base=mix(still(from,u),still(to,Math.min(1,w*span/lengths[to])),w)
  check('blend '+from+' to '+to,turned(base,from,t,23*i),t.toFixed(2)+'s of '+from+', weight '+w)
 }
 for(const [key,{d,worst,clips}] of [...cuts].sort((a,b)=>b[1].d-a[1].d)){
  const list=[...clips]
  problems.push(p.id+' '+key+' by '+d.toFixed(2)+', worst in '+worst+' ('+list.slice(0,4).join(', ')+(list.length>4?' and '+(list.length-4)+' more':'')+')')
 }
 return problems
}
if(process.argv[1]===import.meta.filename){
 const only=process.argv[2]?.split(',')
 let total=0
 for(const p of products.filter(p=>p.machine&&(!only||only.includes(p.id)))){
  const problems=reviewMachine(p)
  total+=problems.length
  for(const text of problems)console.log(text)
  console.log(p.id,problems.length?problems.length+' problems':'clean')
 }
 if(total)process.exitCode=1
}
