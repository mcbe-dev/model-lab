import {sides,side,key,hold,beat,wave,smooth,mix,clamp,step,tau} from './kit.mjs'
import {mul,rotation,euler,about,apply,linear,invert,turnBack,turnOnly,arc,add,sub,boneMatrix} from './matrix.mjs'
import {rock,violet,gem,ivory,patch} from './paints.mjs'
const {sin,cos,max,min,abs,floor,PI}=Math,rad=PI/180

// ---- body frame ----
// The teardrop body is carried at an angle, chest high and tail low. v runs up from the hub, u back.
const TILT=-24,HUB=[0,10,1.6],BACK=[0,sin(TILT*rad),cos(TILT*rad)],NECK=[0,10.4,-.8],HEAD=[0,13.4,-3.2]
const slant=(v,u,t=TILT)=>[HUB[1]+v*cos(t*rad)+u*sin(t*rad),HUB[2]-v*sin(t*rad)+u*cos(t*rad)]
const lay=put=>(x,v,u,w,h,d,paint,turn=[0,0,0])=>{
 const [y,z]=slant(v,u)
 put(x,y-h/2,z,w,h,d,paint,euler(mul(rotation([TILT,0,0]),rotation(turn))).map(n=>+n.toFixed(2)))
}

// ---- paint ----
// One letter is one color: 0-6 basalt, a-e violet, A-H crystal, p-u ivory.
const ink={}
for(const [ramp,letters] of [[rock,'0123456'],[violet,'abcde'],[gem,'ABCDEFGH'],[ivory,'pqrstu']])ramp.forEach((c,i)=>ink[letters[i]]=c)
// Drawn faces. Rows run down, or back from the front edge on top and bottom. Columns run back from the
// front edge on the flanks and from right to left elsewhere. A short row is mirrored and
// its last letter fills the middle. With s the columns
// run from the inner edge outwards and `in` is the flank that faces the body, so both sides match.
const art=(maps,rest,s=0)=>f=>{
 const flank=f.side===0||f.side===2,hidden=s&&flank&&f.side!==(s>0?2:0)
 const map=flank?hidden&&maps.in||maps.side:maps[f.face]
 if(!map)return rest(f)
 const row=map[min(map.length-1,f.side>=4?f.k:f.j)],n=flank?f.k:s<0?f.W-1-f.i:f.i
 return ink[row[n<row.length?n:min(row.length-1,max(0,(flank?f.D:f.W)-1-n))]]
}
const pair=(name,make)=>Object.fromEntries(sides.map(s=>[name+'_'+side(s),make(s)]))
// Body feathers lie like shingles: calm vanes, and every third row ends in paired light tips.
const plumage=([dark,low,mid,tip],{seed=1,row=3}={})=>f=>{
 const j=f.side<4?f.y:f.k,line=floor(j/row),x=(f.side<4?f.around:f.i)+line%2*2,c=x%3
 if(f.face==='bottom')return j%row===row-1&&c?mid:dark
 if(j%row===row-1)return c===2?dark:tip
 if(j%row===0&&line&&c===2)return low
 return f.noise(seed,3)>.6?low:mid
}
const coat=plumage([rock[2],rock[4],rock[5],rock[6]]),dark=plumage([rock[1],rock[2],rock[3],rock[4]],{seed:5}),cape=plumage([violet[1],violet[2],violet[3],violet[4]],{seed:3}),mantle=plumage([violet[1],violet[2],violet[3],violet[4]],{seed:3,row:2})
// Smooth head feathers: light from above, a few soft clusters.
const sleek=f=>{
 if(f.face==='bottom')return rock[f.edge?1:2]
 if(f.face==='top')return rock[f.edge===0?6:5]
 const share=(f.j+.5+(f.noise(4,2)>.6?1.4:0))/f.H
 return rock[f.j===0||share<.3?6:share<.68?5:share<.9?4:3]
}
const paints={
 crow_coat:coat,crow_dark:dark,crow_cape:cape,crow_mantle:mantle,crow_sleek:sleek,
 crow_skull:f=>f.face==='front'?rock[f.edge?0:1]:sleek(f),
 crow_bib:art({front:['4555','5545','6626','c2c2'],side:['44','55','65','c3'],top:['5666'],bottom:['1212'],back:['3','3','2']},coat),
 crow_beard:art({front:['bccb','cdbc','ddbd','decd','bdab'],side:['bb','cc','dc','cb','ba'],back:['a','a','b'],top:['cc'],bottom:['ab']},cape),
 crow_ruff:art({side:['b5c','c5c','d4d','d4c','b3b'],front:['cb','cc','dc','db','ba'],back:['b','c','b'],top:['55'],bottom:['a']},cape),
 crow_crown:art({top:['5666','5665','4656','5655','4545','4454'],side:['666555','544444'],back:['5554','4443'],front:['5665','4554'],bottom:['1212']},sleek),
 crow_ear:art({side:['4555','445c','34cd','4cdd','3bcd'],in:['4'],front:['5','4'],back:['5','d','e','d','c'],top:['4','5','5','5'],bottom:['b']},sleek),
 crow_brow:art({front:['eeedd','cddcb'],side:['ddd','ccb'],in:['cbb','bba'],top:['edddc','dcddc','cdccb'],bottom:['a1a1a'],back:['dcdcb','bbabb']},cape,1),
 crow_cheek:art({front:['6','5','5','5','4','4','4','3'],side:['655','554','544','544','443','443','44c','3cb'],back:['4','4','3'],top:['6','5','5'],bottom:['2']},sleek),
 crow_lore:art({front:['6dcb','5cba','4bba'],side:['5d5','4c4','3b3'],top:['5','4','3'],bottom:['12','22','12'],back:['1','2']},sleek),
 crow_bill:art({top:['56','56','46'],side:['666','515','322'],front:['34','23','12'],bottom:['01','12','12'],back:['1','2']},sleek),
 crow_culmen:art({top:['565','565','465','465'],side:['6666','5554','3222'],front:['464','343','222'],bottom:['010','121'],back:['1']},sleek),
 crow_dagger:art({top:['r','6','6'],side:['r65','332'],front:['s','q'],bottom:['q','1','1'],back:['1']},sleek),
 crow_point:art({top:['t','s'],side:['tr','rq'],front:['t'],bottom:['r','q'],back:['3']},sleek),
 crow_jaw:art({top:['2b','1c','1b'],side:['5444','3322'],front:['34','23'],bottom:['12','22'],back:['1']},sleek),
 crow_hook:art({top:['2','b','b'],side:['54443'],front:['5'],bottom:['12'],back:['1']},sleek),
 crow_shard:art({side:['GFE','FED','EDC','DCB','CBA'],front:['GF','FE','FD','DC','CB'],back:['ED','DC','DC','CB','BA'],top:['GF','FF','FE'],bottom:['A']},sleek),
 crow_spike:art({side:['HG','GF','FE'],front:['H','G','G'],back:['F','F','E'],top:['H','G'],bottom:['D']},sleek),
 ...pair('crow_patch',s=>art({side:['eede','dddd','dcdc','cdcd','bcbc'],in:['bcbb','cbcb','bcbb'],front:['ed','dd','dc','cc','cb'],back:['dd','dc','cb'],top:['de','ee','de','dd'],bottom:['ab']},cape,s)),
 ...pair('crow_covert',s=>art({side:['665d5','555c4','5d45d','4c44c'],in:['cbccb','bccbc','cbccb','bbabb'],front:['56','45'],back:['56','45','cc','34'],top:['56','55','56','55','45'],bottom:['12']},coat,s)),
 ...pair('crow_second',s=>art({side:['6665555','cccccdd','5555444','bbccccd'],in:['2233322','ccbcccb','1223322','bbcbccd'],front:['5','c'],back:['5','d','4','e'],top:['6','5','5','5','5','4','d'],bottom:['b','c','c','c','c','d','d']},coat,s)),
 ...pair('crow_wrist',s=>art({side:['66555','cccdd'],in:['ccbcc','bbabb'],front:['56','cd'],back:['45','cd'],top:['55','45'],bottom:['bc','ab']},coat,s)),
 ...pair('crow_primary',s=>art({side:['5555554444','4444444433','bbcccccdde'],in:['ccccccccbb','3333333222','2222221111'],front:['4','5','c'],back:['3','4','e'],top:['5','5','4','4','4','4','4','4','4','3'],bottom:['b','c','c','c','c','c','c','d','d','e']},coat,s)),
 ...pair('crow_quill',s=>art({side:['444444433','333333332','bbccccdde'],in:['cccccccbb','333333322','222221111'],front:['4','5','c'],back:['3','4','e'],top:['4','4','4','4','4','4','4','4','3'],bottom:['b','c','c','c','c','c','d','d','e']},coat,s)),
 ...pair('crow_plume',s=>art({top:['5b','5c','4c','5c','4c','5c','4c','4d','de'],side:['bcccccdde'],in:['333333333'],bottom:['2b','2b','1b','2b','1b','2b','2c','cc','cd'],back:['de'],front:['4']},coat,s)),
 crow_pin:art({top:['5','5','4','5','4','5','4','5','d','e'],side:['4444444cde'],bottom:['2','2','1','2','1','2','2','c','c'],back:['e'],front:['4']},coat),
 crow_vent:art({bottom:['cbc','bcb','cbc','dcd'],side:['bccd','abbc'],back:['ded','cbc'],top:['b','c']},cape),
 crow_shank:f=>rock[f.face==='front'?(f.j%2?3:6):f.j%2?2:4],
 crow_toe:f=>f.k===0?ivory[f.face==='top'?2:1]:rock[f.face==='top'?(f.k%2?5:4):f.face==='bottom'?1:3],
 crow_spur:f=>f.k===f.D-1?ivory[f.face==='top'?2:1]:rock[f.face==='top'?(f.k%2?5:4):f.face==='bottom'?1:3]
}

// ---- model ----
function build(part){
 const body=part('body',null,HUB),b=lay(body)
 b(0,0,.4,7,6,8,'crow_coat')
 b(0,-.2,-3.4,8,6,5,'crow_coat',[9,0,0])
 b(0,3.05,-.5,5,2,7,'crow_mantle')
 b(0,.5,5,5,4,4,'crow_coat',[-5,0,0])
 b(0,-2.9,-.2,5,2,7,'crow_dark')
 b(0,-1.5,5.6,3,2,4,'crow_vent',[6,0,0])
 // Breast feathers hang like two loose shingles.
 const chest=part('chest','body',[0,...slant(1.6,-4.6)]),c=lay(chest)
 c(0,-2.1,-5,6,4,2,'crow_bib',[4,0,0])
 c(0,.8,-5.7,7,4,2,'crow_bib',[-10,0,0])
 const neck=part('neck','body',NECK)
 neck(0,9.8,-2,6,6,5,'crow_coat',[8,0,0])
 const hackle=part('hackle','neck',[0,11.6,-4.4])
 hackle(0,6.8,-5.9,4,5,2,'crow_beard',[-15,0,0])
 for(const s of sides)hackle(s*2.9,8,-4.6,2,5,3,'crow_ruff',[-12,0,s*-11])
 const nape=part('nape','neck',[0,17,-.2])
 nape(0,13.6,.6,5,4,2,'crow_ruff',[26,0,0])
 // head
 const head=part('head','neck',HEAD),[,hy,hz]=[0,HEAD[1]-12.8,HEAD[2]+2.4],h=(x,y,z,...rest)=>head(x,y+hy,z+hz,...rest)
 h(0,10.4,-4.6,9,9,4,'crow_skull')
 h(0,11.4,-1.9,7,7,3,'crow_sleek')
 h(0,10.9,-7.1,8,8,1,'iris')
 h(0,18.7,-3.7,7,2,6,'crow_crown')
 h(0,20.2,-3.2,3,1,7,'crow_cape')
 for(const s of sides){
  h(s*2.5,18.8,-6.9,5,2,3,'crow_brow',[0,0,s*-12])
  h(s*4.75,10.6,-6.6,1,8,3,'crow_cheek')
  // Ear feathers are swept back and break the edge of the skull.
  h(s*4.7,13.4,-3.5,1,5,4,'crow_ear',[16,s*7,0])
 }
 h(0,7.9,-6.6,8,3,3,'crow_lore')
 h(0,7.8,-9,4,3,3,'crow_bill',[2,0,0])
 h(0,7.6,-11.6,3,3,4,'crow_culmen',[6,0,0])
 h(0,7.6,-14.2,2,2,3,'crow_dagger',[14,0,0])
 h(0,7.2,-16,1,1,2,'crow_point',[20,0,0])
 const jaw=part('jaw','head',[0,8.4+hy,-6+hz])
 jaw(0,6.4+hy,-8.4+hz,3,2,4,'crow_jaw')
 jaw(0,6.8+hy,-11.8+hz,2,1,5,'crow_hook',[-2,0,0])
 // Mohawk of three leaning shards. Each grows from the crown along its own direction.
 ;[[-6,-7,4],[-3.6,-27,5],[-1.2,-50,4]].forEach(([z,a,l],i)=>{
  const o=[20.6+hy,z+hz],shard=part('crest_'+i,'head',[0,...o]),dy=cos(a*rad),dz=-sin(a*rad),at=(l,off=0)=>[o[0]+dy*l-dz*off,o[1]+dz*l+dy*off]
  const [y0,z0]=at(l/2-.4),[y1,z1]=at(l+.6,.35)
  shard(0,y0-l/2,z0,2,l,3,'crow_shard',[a,0,0])
  shard(0,y1-1.5,z1,1,3,2,'crow_spike',[a,0,0])
 })
 // tail fan
 const tail=part('tail','body',[0,...slant(.6,5.8)]),t=lay(tail)
 t(0,.75,10.4,2,1,10,'crow_pin',[4,0,0])
 for(const s of sides)for(const i of [0,1]){
  const plume=part('plume_'+side(s)+'_'+i,'tail',[s*(.7+.6*i),...slant(.5-.3*i,6.2)])
  lay(plume)(s*(1.7+1.35*i),.42-.33*i,10-.7*i,2,1,9,'crow_plume_'+side(s),[4,s*(4+5*i),0])
 }
 for(const s of sides){
  const n=side(s)
  // Folded wing. The arm hangs from the shoulder, the hand lies back along its lower edge.
  const wing=part('wing_'+n,'body',[s*3.6,...slant(2.6,-2.8)]),w=lay(wing)
  w(s*4.9,.1,-2.9,2,5,4,'crow_patch_'+n,[8,0,s*-6])
  w(s*4.55,.9,.7,2,4,5,'crow_covert_'+n)
  w(s*4.5,1.1,4,1,4,7,'crow_second_'+n)
  const hand=part('hand_'+n,'wing_'+n,[s*4.3,...slant(-1.6,-4)]),p=lay(hand)
  p(s*4.6,-2.1,-1.6,2,2,5,'crow_wrist_'+n)
  p(s*4.2,-1.3,3.4,1,3,10,'crow_primary_'+n)
  const tip=part('tip_'+n,'hand_'+n,[s*4,...slant(-2.8,-2.6)])
  lay(tip)(s*3.8,-2.7,4.2,1,3,10,'crow_primary_'+n,[-2,0,0])
  // Hidden under the folded wing. It closes the gap between arm and hand once the wing opens.
  const quill=part('quill_'+n,'hand_'+n,[s*4,...slant(-.6,-3)])
  lay(quill)(s*3.95,-.35,2.6,1,3,9,'crow_quill_'+n)
  // legs
  const x=s*2.4
  const thigh=part('thigh_'+n,'body',[x,8.8,.8])
  thigh(x,4.6,1.8,3,5,4,'crow_dark',[26,0,0])
  thigh(x,3.9,2.8,2,3,2,'crow_dark',[30,0,0])
  const shin=part('shin_'+n,'thigh_'+n,[x,4.4,3.2])
  shin(x,.2,1.8,1,5,1,'crow_shank',[-38,0,0])
  shin(x,3.7,3.3,2,1,2,'crow_shank',[-38,0,0])
  const foot=part('foot_'+n,'shin_'+n,[x,.9,.4])
  foot(x,.5,.5,2,1,2,'crow_shank')
  const toe=part('toe_'+n,'foot_'+n,[x,.5,-.2])
  toe(x,0,-1.7,1,1,4,'crow_toe')
  for(const o of sides)toe(x+o*1.25,.25,-1.2,1,1,3,'crow_toe',[0,-o*(o===s?28:20),0])
  const spur=part('spur_'+n,'foot_'+n,[x,.5,1])
  spur(x,0,2.2,1,1,3,'crow_spur')
 }
}

// ---- motion ----
const both=['left','right']
// Wings. `open` rolls the arm out and swings the hand forward around the wrist, `lift` beats the whole
// wing up, `bend` lets the hand lag behind the arm and `fan` splays the outer feathers.
function wing(q,n,{open=0,lift=0,sweep=0,bend=0,hand=open,fan=hand}={}){
 const s=n==='left'?1:-1
 q.turn('wing_'+n,...euler(mul(about(BACK,s*(86*open+lift)*rad),about([1,0,0],sweep*rad))))
 q.turn('hand_'+n,...euler(mul(about(BACK,s*bend*rad),about([1,0,0],80*hand*rad))))
 q.turn('tip_'+n,-22*fan);q.turn('quill_'+n,30*fan)
}
const wings=(q,o)=>both.forEach(n=>wing(q,n,o))
// Tail: spread the fan, raise it, swing it.
function fan(q,open=0,lift=0,sway=0){
 q.turn('tail',lift,sway)
 for(const s of sides)for(const i of [0,1])q.turn('plume_'+side(s)+'_'+i,0,s*open*(10+12*i))
}
const curl=(q,n,k)=>{q.turn('toe_'+n,48*k);q.turn('spur_'+n,-50*k)}
const crest=(q,a)=>[0,1,2].forEach(i=>q.turn('crest_'+i,a*(1-.2*i)))
// A bird carries its head through space on its own path. `to` and `turn` are offsets from the standing
// head in the creature's frame, whatever the body does below. The neck takes half of the way.
function gaze(q,to=[0,0,0],turn=[0,0,0],share=.5){
 const body=boneMatrix({pivot:HUB},q.bones.body),want=rotation(turn),goal=add(add(HEAD,to),q.shift)
 const need=linear(turnBack(body),sub(goal,apply(body,HEAD))),lean=euler(mul(turnBack(body),want)).map(v=>v*share)
 q.turn('neck',...lean)
 const turned=boneMatrix({pivot:NECK},{position:[0,0,0],rotation:lean})
 q.move('neck',...sub(need,sub(apply(turned,HEAD),HEAD)).map(v=>v*share))
 const neck=mul(body,boneMatrix({pivot:NECK},q.bones.neck))
 q.move('head',...sub(apply(invert(neck),goal),HEAD))
 q.turn('head',...euler(mul(turnBack(neck),want)))
}
// Two-footed hops: [start, landing, distance, height]. Legs load before each push and give on landing.
function hops(q,list){
 let z=0,air=0,load=0
 for(const [a,b,dz,h] of list){
  const k=clamp((q.t-a)/(b-a))
  z+=dz*k;air+=4*h*k*(1-k);load+=beat(q.t,a-.03,.11)+1.2*beat(q.t,b+.05,.12)
 }
 q.drift(0,0,z)
 for(const n of both){q.foot(n,{y:air*(n==='left'?1:.86),z:-.3*air,pitch:9*air});curl(q,n,.9*clamp((air-1)/1.4))}
 q.move('body',0,air*.85-load)
 return {air,load}
}
const clips={
 idle(q){
  const {t,u}=q,br=wave(u,0,2)
  // Jerky glances. The head snaps, then holds quite still.
  const [yaw,roll,nod]=q.key([[.6,[0,0,0]],[.72,[-30,-9,2]],[1.35,[-30,-9,2]],[1.45,[-12,3,-7]],[1.95,[-12,3,-7]],[2.08,[27,12,3]],[2.6,[27,12,3]],[2.72,[0,0,0]]])
  // Two quick pecks at the breast feathers.
  const down=hold(t,3.15,3.35,3.85,4.05),nib=beat(t,3.5,.08)+beat(t,3.7,.08)
  // A shiver runs through the plumage, wings first, tail last.
  const puff=hold(t,4.15,4.3,4.5,4.72),shake=puff*sin((t-4.15)*tau*5.5)
  q.move('body',0,.14*br-.3*down);q.turn('body',-1.5*down,0,2.4*shake);q.turn('chest',-1.4*br-4*puff+8*down)
  const a=abs(yaw)/30
  gaze(q,[0,.1*wave(u,-.06,2)+.8*a+1.5*down+.3*puff,-1.3*a-4.4*down+.7*nib],[nod+30*down+9*nib,yaw+17*down,roll+9*down-4*shake],.5+.25*down)
  q.turn('jaw',11*nib);q.turn('hackle',-9*puff+14*down);crest(q,9*puff-5*a)
  both.forEach((n,i)=>wing(q,n,{open:.1*puff+.012*br*(i?1:.6),lift:3*shake*(i?1:-1),hand:.05*puff}))
  fan(q,.45*beat(t,2.92,.17)+.5*hold(t,4.4,4.5,4.6,4.8),11*beat(t,2.88,.14)-5*beat(t,3.08,.12)+1.2*wave(u,-.12,2),9*sin((t-4.4)*tau*5)*hold(t,4.4,4.5,4.65,4.9))
 },
 // The strut. Feet are set one before the other, the body rocks over the standing leg. The head waits in
 // space while the body walks up to it and thrusts forward as the next foot comes down.
 walk(q){
  const {u}=q,stride=7,duty=.6
  for(const [n,at] of [['left',0],['right',.5]]){
   const f=step(u,{at,duty,stride,lift:3.6,roll:30,heel:28}),s=n==='left'?1:-1
   q.foot(n,{...f,x:-.7*s,yaw:s*-3});curl(q,n,f.down?0:clamp((f.y-.4)/2.6)*.8)
  }
  const sway=wave(u,-.05),bob=.2+.55*wave(u,-.35,2)
  q.move('body',.85*sway,bob,.25*wave(u,-.1,2));q.turn('body',1.6*wave(u,-.2,2),-4*wave(u,.12),6.5*sway)
  const H=.6,A=H*stride/(4*duty),p=(2*u-.28+1)%1,k=clamp((p-H)/(1-H)),thrust=sin(PI*k)
  // The range lies in front of the standing head, otherwise the skull would back into the shoulders.
  gaze(q,[.35*sway,.7-.5*thrust,(p<H?-A+2*A*p/H:mix(A,-A,smooth(k)))-1.5],[4*thrust,0,1.5*sway])
  q.turn('chest',-2*wave(u,-.3,2))
  both.forEach((n,i)=>wing(q,n,{open:.025+.02*wave(u,i*.5-.1),lift:1.2*wave(u,-.2,2)}))
  fan(q,.05,2.5*wave(u,-.3,2),7*wave(u,-.25))
 },
 // Two-footed bounds. The wings press down at the push and stay half open for balance.
 run(q){
  const {u}=q
  for(const [n,at] of [['left',0],['right',.06]]){
   const f=step(u,{at,duty:.34,stride:7.6,lift:3.8,roll:18,heel:22})
   q.foot(n,f);curl(q,n,f.down?0:clamp((f.y-.8)/3)*.5)
  }
  const rise=-wave(u,.07)
  q.move('body',0,1+1.8*rise);q.turn('body',7+6*wave(u,.22),2,2*wave(u,.1))
  gaze(q,[0,1.2+1.2*-wave(u,.03),-1.6-.8*wave(u,.3)],[3+4*wave(u,.12),0,0])
  const beatUp=wave(u,-.02)
  both.forEach((n,i)=>wing(q,n,{open:.5+.1*beatUp,lift:10+17*wave(u,-.02-i*.03),bend:-12*wave(u,-.2),hand:.36+.08*beatUp}))
  fan(q,.35+.2*wave(u,-.3),5+7*wave(u,-.2))
 },
 // Crouch, wings snap up, one deep beat throws the crow off the floor. The last frame glides.
 jump(q){
  const {t}=q
  q.move('body',0,q.key([[0,0],[.1,-2],[.24,2.2,'out'],[.5,1.6]]));q.turn('body',q.key([[0,0],[.1,9],[.26,-13],[.5,3]]))
  gaze(q,[0,q.key([[0,0],[.1,-.9],[.26,3.2],[.5,2]]),q.key([[0,0],[.1,-1],[.22,-2.2],[.5,-1.6]])],[q.key([[0,0],[.1,5],[.26,-9],[.5,2]]),0,0])
  wings(q,{open:q.key([[0,0],[.25,.92,'linear'],[.5,.93]]),lift:q.key([[0,0],[.24,36,'linear'],[.42,-28],[.5,2]]),hand:q.key([[.04,0],[.28,.85,'linear'],[.38,1],[.5,.92]]),bend:q.key([[.1,0],[.28,-20],[.4,16],[.5,-3]])})
  for(const n of both){q.foot(n,{hang:smooth((t-.12)/.08),y:q.key([[.15,0],[.22,-.6],[.5,2.2]]),z:q.key([[.15,0],[.24,1.5],[.5,.6]]),pitch:q.key([[.1,0],[.22,30],[.5,14]])});curl(q,n,smooth((t-.18)/.2))}
  fan(q,smooth((t-.03)/.2),q.key([[0,0],[.12,-9],[.3,10],[.5,2]]))
 },
 // Two hops, wings thrown high, a lunge that ends beak first, a shake, two hops home.
 attack(q){
  const {t}=q,{air}=hops(q,[[.25,.45,-3.4,2.4],[.6,.8,-3.4,2.6],[1.35,1.5,-3,1.5],[1.95,2.1,5,2],[2.15,2.3,4.8,1.7]])
  const up=q.key([[.8,0],[1.18,1],[1.28,1.08],[1.48,0]]),beatDown=q.key([[.78,0],[1.12,42],[1.22,45],[1.46,-12],[1.64,-14],[1.95,0]]),stab=q.key([[1.33,0],[1.5,1,'in'],[1.58,1.06],[1.68,.8],[1.95,0]])
  q.turn('body',-15*up+17*stab-1.2*air);q.move('body',0,.6*up-2*stab,1.1*up-.6*stab)
  const shiver=hold(t,1.7,1.78,1.9,2.02)*sin((t-1.7)*tau*7)
  gaze(q,[0,1.8*up-2*stab+.7*air,1*up-5*stab-.4*air],[-15*up+20*stab,0,5*up+7*shiver],.5)
  q.turn('jaw',12*up)
  const open=q.key([[.72,0],[1.08,1],[1.55,1],[1.95,0]]),flap=.16*min(1,air/2)*(1-open)
  both.forEach((n,i)=>wing(q,n,{open:open*.97+flap,lift:beatDown+6*shiver*(i?1:-1),hand:q.key([[.8,0],[1.15,1],[1.5,.9],[1.85,0]])+flap*.4,bend:-14*beat(t,1,.2)+10*beat(t,1.42,.22)}))
  fan(q,.9*open+.25*min(1,air/2),7*up+9*stab,7*shiver)
  crest(q,-10*up+14*stab)
 },
 // Shard caw. The crow leans in with bristling hackles, draws breath and calls three times, each weaker.
 ranged(q){
  const {t}=q,lean=hold(t,.2,.85,2.25,2.6),breath=q.key([[.9,0],[1.26,1],[1.4,0,'in']])
  const call=q.key([[1.3,0],[1.4,1,'in'],[1.5,.85],[1.66,0]])+.6*beat(t,1.85,.13)+.4*beat(t,2.12,.12),kick=beat(t,1.5,.1)
  q.turn('body',10*lean-4*breath+5*call);q.move('body',0,-.7*lean+.6*breath-.4*call,.4*lean+.5*breath-.5*call)
  gaze(q,[0,.4*breath-.2*lean+.5*kick,-.9*lean+1.3*breath-.5*call+1.4*kick],[-3*lean-6*breath-3*call-5*kick,0,0],.5)
  q.turn('jaw',2*lean+30*call);q.turn('hackle',-13*lean-8*call);crest(q,-6*lean-9*breath+16*call)
  q.turn('chest',-5*breath)
  both.forEach((n,i)=>wing(q,n,{open:.2*lean+.06*breath+.12*call,lift:3*call*(i?1:.7),hand:.12*lean+.08*call}))
  fan(q,.7*lean+.3*call,-7*call+4*breath)
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.2,.62],[.45,0]]),o=q.key([[0,0],[.15,.42,'linear'],[.3,.26],[.45,0]])
  q.move('body',.3*k,1.1*k,1.5*k);q.turn('body',-6*k,4*k,3*k)
  gaze(q,[.4*k,2*k,.7*k],[-9*k,15*k,9*k])
  both.forEach((n,i)=>wing(q,n,{open:o*(i?1:.85),lift:8*k+11*sin(q.t*tau*5+i)*k,hand:o*.4,sweep:-9*k}))
  q.turn('jaw',17*k);crest(q,-12*k);fan(q,.7*k,7*k)
 },
 // Rises as a ball with the beak on its breast, then opens from head to tail and shakes the dust off.
 summon(q){
  const {t}=q,k=1-smooth((t-.45)/.42),w=1-smooth((t-.55)/.45),shake=hold(t,.82,.9,1.05,1.18)*sin((t-.82)*tau*7)
  q.move('body',0,-2.2*k);q.turn('body',9*k,0,2*shake)
  gaze(q,[0,-2.4*k,-.5*k],[18*k,0,8*k-6*shake])
  wings(q,{open:.34*beat(t,.92,.2),lift:4*shake,hand:.2*beat(t,.95,.2),sweep:-5*w})
  fan(q,.7*beat(t,.98,.18),-9*w,6*shake);crest(q,-22*k)
 },
 // Rears back with flailing wings, staggers, keels over and stays on its back. One wing falls open,
 // the feet curl.
 death(q){
  const {t}=q,fall=key(t,[[.4,0],[.8,1,'in'],[.87,.97],[.94,1]]),reel=hold(t,.02,.2,.36,.66),limp=smooth((t-.58)/.36)
  const turn=mul(rotation([0,10*fall,166*fall]),rotation([-14*reel+24*fall,0,0]))
  q.turn('body',...euler(turn))
  q.move('body',-1.5*fall,q.key([[0,0],[.12,.4],[.4,1.4],[.58,.8],[.8,-4.4,'in'],[.87,-4],[.94,-4.4]]),2*reel*(1-fall)+1.5*fall)
  gaze(q,[-.5*fall+.8*reel*sin(t*tau*2.5),-5.5*fall+1.8*reel,-6*fall-.4*reel],[-12*reel*(1-fall),8*reel*sin(t*tau*2.5),96*fall],.5-.2*fall)
  both.forEach((n,i)=>{
   const at=.12+.16*i,k=clamp((t-at)/.14),h=smooth((t-.4)/.14)
   q.foot(n,{z:2.6*smooth(k)*(1-h),y:1.4*sin(PI*k)*(1-h)+2.4*limp,hang:h,x:(i?-.4:.4)*limp,pitch:24*limp});curl(q,n,1.25*limp)
  })
  const flail=reel*sin(t*tau*4)
  wing(q,'left',{open:.5*reel*(1-limp)+.96*limp,lift:14*reel+16*flail-12*limp,hand:.2*reel*(1-limp)+.7*limp,sweep:-14*reel})
  wing(q,'right',{open:.5*reel*(1-limp)+.06*limp,lift:14*reel-14*flail,hand:.2*reel*(1-limp),sweep:-14*reel})
  fan(q,.6*reel+.3*limp,9*reel);q.turn('jaw',14*reel+10*limp);crest(q,22*fall)
  // Throat and breast feathers give way to the head as it rolls over.
  q.turn('hackle',12*fall);q.move('hackle',0,-.6*fall-.4*reel-.8*beat(t,.6,.12),.6*fall+.4*reel+.6*beat(t,.6,.12))
  q.turn('chest',10*fall+12*beat(t,.55,.2));q.turn('nape',25*fall)
 }
}
export default {
 id:'shard_crow',
 description:'A clever, swaggering crow of basalt feathers. A mohawk of three leaning crystal shards stands above its single eye and its strong dagger beak.',
 attack:'The crow hops twice, throws its wings high and stabs down with the dagger beak.',
 center:12,span:40,
 props:{friend:true,airborne:false,collision:{width:.7,height:1.3},bird:true,movement:'A proud two-legged strut. The head stays still while a foot is planted and then thrusts forward. It hurries in two-footed hops with half-open wings.'},
 lengths:{idle:5,walk:.9,run:.55},
 paints,
 legs:Object.fromEntries(both.map(n=>[n,{hip:'thigh_'+n,knee:'shin_'+n,foot:'foot_'+n,toe:'toe_'+n}])),
 follow:[
  {bone:'hackle',hz:3.2,damp:.3,limit:13},
  {bone:['crest_0','crest_1','crest_2'],hz:4.5,damp:.42,limit:14}
 ],
 touch:[['jaw','head']],
 build,
 pose(q){clips[q.action](q)}
}
