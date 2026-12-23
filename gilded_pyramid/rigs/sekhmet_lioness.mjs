// The Sekhmet Lioness: a shadow of the lion-headed goddess of war. A tall slim fighter in red scale armor
// carries the sun disk over her brow, a bronze khopesh in the right hand and a small shield on the left arm.
import {sides,side,wave,smooth,hold,beat,step,gaits} from './kit.mjs'
import {mul,turnBack,turnOnly,rotation,euler,unit,cross,add,sub,times,apply,invert,linear,arc,about,spin,between} from './matrix.mjs'
import {colors,ramp,tone,plate,pleat,glow,mural,on,relief} from './paints.mjs'
const {gold,lapis,turq,dark,red,blaze}=colors
const {max,min,sin,cos,abs,hypot,acos,asin,atan2,PI}=Math
const hide=ramp('43260f 74481d a06e30 c8934a dfb06c f3d49c'),cream=ramp('8d6c42 b9945f d8bb8b ecd9b0 f7ebcd fffaeb')
const bronze=ramp('4a2010 7d4316 b8742a de9f3e f3c56c ffe6ae'),steel=ramp('c9a878 ecd9ac fbf1d0 fffbe8 ffffff ffffff')
// Smooth short fur: one calm tone with a few wide patches.
const pelt=(list,{base=3,seed=3,much=.6,...light}={})=>f=>tone(list,base+relief(f,{rim:.6,foot:.6,edge:0,...light})+(f.noise(seed,4)>.74?much:0))
const skin=pelt(hide,{base:3}),leaf=f=>tone(gold,2.9+relief(f,{edge:0})+(f.side===4&&f.edge===0&&(f.x+f.y)%5<2?.8:0)+(f.noise(5)>.78?.4:0))
// Broad scales in two close tones: a dark seam below each row and a short notch between neighbors.
const scales=(base=2.9)=>f=>{
 if(!f.wall)return tone(red,base-(f.side===5?1.2:.2)+(f.noise(7,2)>.6?.8:0))
 const line=Math.floor(f.wy/3),x=((f.around+(line&1)*2)%4+4)%4,r=((f.wy%3)+3)%3
 return tone(red,base+(r===0?-.8:r===1&&x===0?-.8:r===2&&x===2?.7:0))
}
// Every underside gets a darker rim, so no plate ends in one flat color.
const dim=(c,k)=>[24,16,8].reduce((n,b)=>n+Math.round((c>>>b&255)*k)*2**b,255)
const shaded=rules=>Object.fromEntries(Object.entries(rules).map(([n,rule])=>[n,f=>f.side===5&&(min(f.w,f.h)>2?f.edge===0:f.x*f.y===0||f.x+f.y===f.w+f.h-2)&&n!=='sun'?dim(rule(f),.84):rule(f)]))
const key={k:dark[1],K:hide[1],E:blaze[4],e:blaze[3],o:blaze[2],w:blaze[5],h:cream[3],d:hide[2]}
// Slanted eyes under a heavy brow. Dark tears run from the inner corners past the muzzle.
const face=[
 '...........',
 '...........',
 'kkkk...kkkk',
 'koww...wwok',
 'kkoe...eokk',
 '.kkkk.kkkk.',
 '..k.....k..',
 '..k.....k..',
 '.hh.....hh.',
 '.hh.....hh.']
export default {
 id:'sekhmet_lioness',color:'#c98839',size:{width:.9,height:2.6},view:{span:78,center:30,yaw:.5,pitch:.16},
 story:'A shadow of Sekhmet, the lion-headed goddess of war. It walks the halls of the pyramid without a sound and answers every theft with a single sweep of its bronze khopesh.',
 strike:.48,lengths:{idle:3.2,walk:.95,attack:1.6,hit:.45,death:2.7},
 notes:{attack:'She lifts the khopesh behind her head, points the shield at her target, then steps in with one diagonal cut.',death:'The khopesh slips from her hand, she sinks to her knees and tips onto her side.'},
 paints:shaded({
  skin,cream:pelt(cream,{base:3.4,seed:5,much:.5}),brow:pelt(hide,{base:3.6,rim:.8}),bridge:pelt(hide,{base:3.4,seed:6,much:.5}),
  face:mural(pelt(hide,{base:3.2,seed:9}),key,{x:-5,y:43,rows:face}),
  muzzle:f=>f.wall&&f.y===f.h-1?dark[2]:pelt(hide,{base:4,seed:6,much:.5})(f),
  nose:f=>tone(dark,2+(f.y===0?2:0)),
  ruff:f=>tone(hide,f.wall?(f.y>f.h-3?1.6:2.5)+(f.y>f.h-4&&f.around%3===0?-.6:0)+(f.noise(4,3)>.75?.5:0):f.side===4?2.8+f.noise(4):1.4),
  ear:on({front:f=>f.edge>0?tone(cream,1.6+(f.y>1?.8:0)):tone(hide,3.4),back:f=>tone(dark,1+(f.y===0?1:0)),rest:f=>tone(hide,f.k>0?.6:3)}),
  wig:f=>f.wall&&((f.wy%4)+4)%4===0?tone(gold,2.7+(f.noise(6)>.7?.6:0)):tone(lapis,2.7+relief(f,{rim:.5,foot:.5,edge:0})+(f.noise(6,3)>.7?.5:0)+(f.side===4&&f.y===0?1:0)),
  wigtop:plate(lapis,{base:2.8,seed:6,mottle:.4}),band:plate(gold,{base:3,seed:2,mottle:.4,edge:0}),gold:leaf,scales:scales(),hips:scales(2.3),
  // Rows of long beads on the sides, broad rings on the top.
  collar:f=>{const n=f.wall?f.y+(f.h===2?0:1):min(f.x,f.w-1-f.x,f.y+1,f.h-f.y);return tone([turq,gold,lapis,red][n%4],2.9+(f.wall&&f.around%4===3?-1:0)-(f.side===5?1:0)+(f.noise(4,3)>.7?.4:0))},
  bracer:f=>f.wall&&f.y>0&&f.y<f.h-1?tone(lapis,2.8+(f.noise(4,3)>.7?.6:0)):leaf(f),
  greave:f=>f.wall&&f.y===1?tone(lapis,3.4):tone(gold,2.7+relief(f,{rim:1,foot:1,edge:0})+(f.face==='front'&&f.x===1?.7:0)),
  belt:f=>f.wall&&f.y===1&&f.around%4<2?tone(lapis,3):leaf(f),
  silk:pleat(red,null,{base:2.7,wide:4}),veil:pleat(red,leaf,{base:2.7,foot:2,wide:4}),
  turq:plate(turq,{base:3.2,seed:4,mottle:.6}),
  sandal:f=>tone(hide,f.wall?.8:f.edge===0?.3:1.4),
  toes:f=>f.face==='front'?tone(hide,f.x%2?1.6:3.6):skin(f),
  sun:glow(blaze,{base:2,power:3.4}),
  grip:f=>tone(red,f.wall?((f.y+Math.floor(f.around/3))%3===0?1:2.6):2),
  bronze:f=>tone(bronze,3.1+(f.wall?(f.x===0?.9:0)+(f.noise(3,3)>.62?.6:0):-.6)),edge:f=>tone(steel,2+(f.noise(3,3)>.6?1:0)),
  shield:f=>f.side===2?tone(red,2.6+(f.y<3?.7:0)+(f.noise(2,4)>.7?.6:0)):tone(hide,1.2+(f.noise(2)>.7?.7:0)),
  tuft:f=>tone(hide,f.wall?(f.around%3===0?-.4:.6):f.noise(5)>.6?1:0)
 }),
 build(part){
  const body=part('body','root',[0,24,0])
  body(0,21.2,0,8,4,6,'hips')
  body(0,24.4,0,8,2,7,'belt')
  body(0,23.9,-5,3,3,1,'gold')
  for(const [name,y,z,w] of [['front',25.4,-4.2,5],['back',23.4,4.2,6]]){
   part('cloth_'+name+'_0','body',[0,y,z])(0,y-7.8,z,w,8,1,'silk')
   part('cloth_'+name+'_1','cloth_'+name+'_0',[0,y-7.5,z])(0,y-16.6,z+Math.sign(z)*.25,w+1,9,1,'veil')
  }
  const chest=part('chest','body',[0,26,0])
  chest(0,26.1,0,5,3,5,'scales')
  chest(0,28.2,0,9,6,6,'scales')
  chest(0,32,0,11,2,8,'collar')
  chest(0,30.2,-3.1,8,2,1,'collar')
  chest(0,33.4,.6,5,3,5,'skin')
  for(const s of sides){
   const n=side(s)
   const lap=part('lappet_'+n,'chest',[s*4.4,35.8,-3.6])
   lap(s*4.6,28.4,-4.9,3,8,2,'wig',{turn:[-9,0,0]})
   lap(s*4.6,27.4,-5.6,4,1,3,'gold',{turn:[-9,0,0]})
   const arm=part('arm_'+n,'chest',[s*6.9,31.6,0])
   arm(s*6.9,23.6,0,4,9,4,'skin')
   arm(s*7.2,30.4,0,5,3,5,'hips')
   arm(s*7.3,29.8,0,6,1,6,'gold')
   const fore=part('forearm_'+n,'arm_'+n,[s*6.9,24.4,0])
   fore(s*6.9,17,0,3,8,4,'skin')
   fore(s*6.9,17.8,0,4,4,5,'bracer')
   const hand=part('hand_'+n,'forearm_'+n,[s*6.9,17.4,0])
   hand(s*6.9,13,-.3,4,5,5,'skin')
   hand(s*5.1,14,-2.1,2,3,2,'skin')
   const thigh=part('thigh_'+n,'body',[s*2.8,24,0])
   thigh(s*2.8,16,0,5,7,5,'skin')
   thigh(s*2.8,12.4,-.2,4,6,5,'skin')
   thigh(s*3,20,0,5,4,6,'scales')
   thigh(s*3.05,19.4,0,6,1,6,'gold',{inflate:.2})
   const shin=part('shin_'+n,'thigh_'+n,[s*2.8,13.6,-.2])
   shin(s*2.8,8.4,.5,4,6,4,'skin')
   shin(s*2.8,2,.4,3,8,3,'skin')
   shin(s*2.8,5.4,-1.7,3,8,1,'greave')
   shin(s*2.8,3.2,.4,4,2,4,'gold')
   const foot=part('foot_'+n,'shin_'+n,[s*2.8,2.8,.4])
   foot(s*2.8,1,-1.2,4,2,7,'toes')
   foot(s*2.8,0,-1.2,5,1,8,'sandal')
   foot(s*2.8,1.7,-1.4,5,2,1,'gold')
  }
  const head=part('head','chest',[0,35,.8])
  head(0,36.4,-.5,11,8,8,'face')
  head(0,34.2,-.4,8,3,6,'face')
  head(0,34.8,-5.6,5,4,3,'muzzle')
  head.bar([0,42.4,-4.3],[0,38.6,-6.4],3,2,'bridge')
  head(0,37.8,-7.2,3,1,1,'nose')
  head(0,36.8,-7,1,1,1,'nose')
  head(0,33.4,-5.2,3,2,3,'cream')
  for(const s of sides){
   head(s*1.5,34.9,-6.9,3,3,1,'cream')
   head(s*3.3,41.4,-4.6,5,2,2,'brow',{turn:[0,0,-s*14]})
   head(s*6.1,35.6,-1,2,8,6,'ruff',{turn:[0,0,-s*6]})
   const ear=part('ear_'+side(s),'head',[s*5.4,44,0]),lean={turn:[0,0,s*26],about:[s*5.4,44,0]}
   ear(s*5.4,43.4,0,5,4,2,'ear',lean)
   ear(s*5.4,47.1,0,3,1,2,'ear',lean)
  }
  head(0,35.2,4.4,11,10,4,'wig')
  head(0,44.6,.8,10,1,10,'wigtop')
  head(0,43.3,-.4,12,2,9,'band')
  const wig=part('wig','head',[0,36,6])
  wig(0,28.6,5.8,7,8,3,'wig')
  wig(0,27.8,5.8,8,1,4,'gold')
  const disk=part('disk','head',[0,45,1])
  disk(0,44.4,1,5,2,4,'gold')
  disk.hoop(0,51,1,5,8,2,2,'gold')
  disk(0,47,1,8,8,1,'sun')
  disk(0,47,1.3,8,8,1,'sun',{turn:[0,0,45]})
  disk(0,43.6,-5.4,2,3,2,'turq')
  disk(0,46,-5.6,4,3,1,'turq')
  disk(0,48.6,-6.4,2,2,3,'turq')
  // The khopesh points forward in the bind pose. s runs along the blade, e toward the cutting edge.
  const blade=part('khopesh','hand_right',[-6.9,15.4,-.5]),at=(s,e)=>[-6.9,15.4-e,-.5-s]
  blade.bar(at(-4.4,0),at(4,0),2,2,'grip',{extra:0})
  blade.bar(at(-5.6,0),at(-3.6,0),3,3,'gold',{extra:0})
  blade.bar(at(3.4,0),at(4.4,0),3,5,'gold',{extra:0})
  blade.bar(at(4,0),at(11.4,0),1,2,'bronze',{extra:0})
  const line=[[10.6,.2],[14,3.4],[18,5.2],[22,4.6],[25,1.6],[26,-2.2]]
  line.slice(1).forEach(([s,e],i)=>{
   const [a,b]=line[i],n=hypot(s-a,e-b),k=[1.9,2.4,2.5,2.2,1.5][i],u=(e-b)/n*k,v=(s-a)/n*k
   blade.bar(at(a,b),at(s,e),2,[3,4,4,3,2][i],'bronze')
   blade.bar(at(a-u,b+v),at(s-u,e+v),1,2,'edge')
  })
  // A round-topped shield strapped across the forearm. It stands upright when the arm is bent.
  const shield=part('shield','forearm_left',[9.2,20.5,0])
  shield(9.4,16.5,.5,1,8,10,'shield')
  shield(9.4,17.5,-5.5,1,6,2,'shield')
  for(const y of [15.6,24.4])shield(9.4,y,.5,2,1,11,'gold')
  shield(9.4,16.5,6,2,8,1,'gold')
  shield(9.4,17.5,-7,2,6,1,'gold')
  for(const y of [-1,1])shield.bar([9.4,20.5+y*4.4,-4.8],[9.4,20.5+y*3,-6.4],2,1,'gold')
  shield(10.1,18.5,-.5,1,4,4,'gold')
  shield(10.6,19.5,-.5,1,2,2,'turq')
  let z=3
  for(let i=0;i<4;i++){
   const t=part('tail_'+i,i?'tail_'+(i-1):'body',[0,25,z])
   t(0,24,z+3,2,2,7,'skin')
   if(i===3){t(0,23,z+7,4,4,5,'tuft');t(0,23.5,z+10,2,3,3,'tuft')}
   z+=6
  }
 },
 legs:Object.fromEntries(sides.map(s=>[side(s),{hip:'thigh_'+side(s),knee:'shin_'+side(s),foot:'foot_'+side(s)}])),
 arms:Object.fromEntries(sides.map(s=>[side(s)+'_hand',{hip:'arm_'+side(s),knee:'forearm_'+side(s),foot:'hand_'+side(s),bend:-1,pole:[s*.8,-.6,.5]}])),
 follow:[
  {bone:['cloth_front_0','cloth_back_0'],hz:3.4,damp:.5,limit:3},
  {bone:['cloth_front_1','cloth_back_1'],hz:2.6,damp:.45,limit:5},
  {bone:['lappet_right','lappet_left','wig'],hz:3,damp:.45,limit:8},
  {bone:['tail_2','tail_3'],hz:2,damp:.45,limit:24}],
 pace:{distance:12.4/.6,most:3.2},
 touch:[['lappet','head']],
 // Her weapon slips from the hand as she dies.
 drops:['khopesh'],
 pose(q){
  stance(q)
  motion[q.action](q)
  if(q.action!=='death'){q.level('head',q.look,q.steady??.85);feet(q)}
  drape(q)
 }
}
const at=(name,s)=>name+'_'+side(s),tail=[0,1,2,3].map(i=>'tail_'+i),sway={amp:8,grow:1.2,lag:.13}
// Left foot ahead, weight on the right one, shield up and khopesh low.
function stance(q){
 const w=q.action==='walk'?0:1
 q.look=[0,-4*w,0]
 q.move('body',-.4*w,-1.3,.6*w)
 q.turn('body',3,9*w,0)
 q.turn('chest',3,11*w,0)
 if(w){
  q.foot('left',{z:-3,x:.6})
  q.foot('right',{z:3.2,x:-1.6,yaw:26})
 }
 q.turn('arm_right',16,0,13)
 q.turn('forearm_right',-58)
 q.turn('hand_right',14)
 q.turn('khopesh',38,20,0)
 q.turn('arm_left',-14,10,-20)
 q.turn('forearm_left',-78,0,0)
 q.turn('tail_0',-16);q.turn('tail_1',4);q.turn('tail_2',26);q.turn('tail_3',30)
 // The swing of the tail is already under way when a clip leaves the standing pose.
 if(w&&q.action!=='idle')tail.forEach((n,i)=>q.turn(n,0,sway.amp*sway.grow**i*wave(0,-sway.lag*i)))
}
// Legs are solved here as well, so the cloth can hang over the knees.
const joints=s=>[[s*2.8,24,0],[s*2.8,13.6,-.2],[s*2.8,2.8,.4]]
const frame=(q,name='body')=>{
 const o=q.spot(name,[0,0,0]),[x,y,z]=[[1,0,0],[0,1,0],[0,0,1]].map(v=>sub(q.spot(name,v),o))
 return [x[0],y[0],z[0],o[0],x[1],y[1],z[1],o[1],x[2],y[2],z[2],o[2]]
}
function bend(q,s,ankle,facing){
 const [H,K,F]=joints(s),up=frame(q),a=sub(K,H),b=sub(F,K),A=hypot(...a),B=hypot(...b),rest=sub(F,H),R=hypot(...rest)
 const aim=sub(apply(invert(up),ankle),H),D=max(abs(A-B)+.02,min(A+B-.02,hypot(...aim))),n=[-1,0,0]
 const angle=(x,y,z)=>acos(max(-1,min(1,(x*x+y*y-z*z)/(2*x*y))))
 const thigh=mul(arc(rest,aim),about(n,angle(A,R,B)-angle(A,D,B))),shin=about(n,angle(A,B,R)-angle(A,B,D))
 const put=(name,m)=>{q.turn(name);q.bones[name].rotation=euler(m)}
 put(at('thigh',s),thigh);put(at('shin',s),shin)
 put(at('foot',s),mul(turnBack(mul(turnOnly(up),mul(thigh,shin))),facing))
}
const outline=[[0,-5.2],[0,2.8],[1,-5.2],[3,-4.7],[3,2.3],[3.7,-1.9]]
function sole(s,{x,y,z,pitch,yaw,roll}){
 const F=joints(s)[2],facing=rotation([pitch,yaw,roll]),flat=rotation([0,yaw,0]),edge=sub([F[0],0,pitch>0?-5.2:2.8],F)
 const off=linear(facing,edge),still=linear(flat,edge),low=min(...outline.map(([h,d])=>linear(facing,sub([F[0],h,d],F))[1]))
 return [[F[0]+x+still[0]-off[0],y-low,F[2]+z+still[2]-off[2]],facing]
}
function feet(q){for(const s of sides)bend(q,s,...sole(s,q.foot(side(s))))}
// Front and back edge of the leg at a few heights, in the standing model.
const profile={thigh:[[24,-3,3],[19.4,-3.3,3.3],[16,-2.7,2.5],[12.4,-2.7,2.3]],shin:[[14.4,-1.5,2.5],[13.4,-2.2,2.5],[8.4,-2.2,2.5],[5.2,-2.2,2.4],[3.2,-1.6,2.4]],foot:[[3,-4.7,2.3],[0,-5.2,2.8]]}
// Front and back panels hang straight down until a thigh, a knee or a shin pushes them outward.
function drape(q){
 const back=invert(frame(q)),rad=PI/180
 const soft=list=>{const k=2.5,m=max(...list);return m+k*Math.log(list.reduce((n,v)=>n+Math.exp((v-m)/k),0))}
 for(const [name,y,z,way] of [['front',25.4,-4.2,1],['back',23.4,4.2,-1]]){
  // Angle at which a panel of length n from [Y,Z] lies over a corner of a leg.
  const clear=([Y,Z],n)=>v=>{
   const dy=Y-v[1],dz=(Z-v[2])*way,L=max(.9,hypot(dy,dz))
   return atan2(dz,dy)/rad+asin(.9/L)/rad-90*smooth((L-n)/3)-90*smooth((.6-dy)/1.5)
  }
  const legs=sides.map(s=>Object.fromEntries(Object.entries(profile).map(([n,list])=>{
   const m=mul(back,frame(q,at(n,s)))
   return [n,list.map(([h,a,b])=>apply(m,[s*2.8,h,way>0?a:b]))]
  })))
  // A panel that reaches the floor folds outward instead of passing through.
  const body=frame(q),lift=([Y,Z],n,a,room)=>{
   const low=v=>apply(body,[0,Y-n*cos(v*rad),Z-way*n*sin(v*rad)])[1]-room
   if(q.action!=='death'||low(a)>=0)return a
   let b=min(170,a+100)
   for(let k=0;k<14;k++){const m=(a+b)/2;if(low(m)<0)a=m;else b=m}
   return b
  }
  const first=lift([y,z],7.5,min(80,soft([1,...legs.flatMap(l=>[...l.thigh,...l.shin,...l.foot].map(clear([y,z],8)))])),1.2)
  const end=[y-7.5*cos(first*rad),z-way*7.5*sin(first*rad)]
  const second=lift(end,9.2,min(80,soft([0,...legs.flatMap(l=>[...l.thigh,...l.shin,...l.foot].map(clear(end,9)))])),.9)
  q.turn('cloth_'+name+'_0',-way*first)
  q.turn('cloth_'+name+'_1',-way*(second-first))
 }
}
// A grasp says where the right fist is, seen from the shoulder in world axes, how the khopesh is turned and where
// the elbow points. grasp() reads the one of the current pose, wield() brings the arm to another one.
const grasp=q=>{
 const own=q.spot('arm_right')
 return {at:sub(q.spot('hand_right'),own),turn:turnOnly(frame(q,'khopesh')),pole:unit(linear(turnBack(turnOnly(frame(q,'chest'))),sub(q.spot('forearm_right'),own)))}
}
const wield=(q,{at,turn,pole})=>{
 const [pitch,yaw,roll]=euler(mul(turn,turnBack(rotation(q.bones.khopesh.rotation))))
 q.hand('right_hand',{at:add(q.spot('arm_right'),at),pitch,yaw,roll,pole})
}
const pointed=(blade,edge)=>{
 const b=unit(blade),n=unit(cross(edge,b)),e=cross(b,n)
 return [n[0],-e[0],-b[0],0,n[1],-e[1],-b[1],0,n[2],-e[2],-b[2],0]
}
// The fist swings around the shoulder instead of crossing it.
const share=(a,b,u)=>{
 const [axis,angle]=spin(arc(a.at,b.at)),n=hypot(...a.at),m=hypot(...b.at)
 return {at:times(linear(about(axis,angle*u),a.at),1+(m/n-1)*u),turn:between(a.turn,b.turn,u),pole:unit(add(times(a.pole,1-u),times(b.pole,u)))}
}
// Even speed with a soft start and a soft stop. rise and fall are shares of the way in time.
const glide=(x,rise=.25,fall=.25)=>{
 const v=1/(1-(rise+fall)/2)
 return x<=0?0:x>=1?1:x<rise?v*x*x/2/rise:x>1-fall?1-v*(1-x)**2/2/fall:v*(x-rise/2)
}
// The cut runs in one leaning plane. 0 degrees point at the target, 90 up to her right, -90 down to her left.
const ahead=unit([.04,-.1,-1]),aloft=unit([-.6,.8,0])
const swing=a=>add(times(ahead,cos(a*PI/180)),times(aloft,sin(a*PI/180)))
const motion={
 idle(q){
  const u=q.u,t=q.t,play=hold(t,1.7,2,2.3,2.8)
  q.move('body',.3*wave(u,-.25),-.12*wave(u,-.2))
  q.turn('chest',1.3*wave(u,0),1.2*wave(u,-.1))
  for(const s of sides)q.turn(at('arm',s),1.4*wave(u,-.08),0,-s*1.2*wave(u,-.05))
  q.turn('khopesh',-10*play+26*beat(t,2.2,.3),0,-26*play)
  q.turn('hand_right',-8*play)
  q.look[0]+=wave(u,.1)+3*play;q.look[1]+=9*play;q.look[2]+=-4*play
  q.turn('ear_left',0,-22*beat(t,.9,.14)-14*beat(t,1.15,.12))
  q.turn('ear_right',0,24*beat(t,2.75,.15))
  q.chain(tail,1,sway)
 },
 walk(q){
  const u=q.u
  q.move('body',.6*wave(u,-.05),-.3-.4*cos(4*PI*(u-.06)))
  q.turn('body',2,6*wave(u,.25),-2.6*wave(u,-.05))
  q.turn('chest',2,-13*wave(u,.24),3.2*wave(u,-.03))
  for(const s of sides){
   const own=gaits.biped[side(s)],p=((u-own)%1+1)%1
   q.foot(side(s),{...step(u,{at:own,duty:.6,stride:12.4,shift:-.6,lift:3.4,heel:18,curl:26,toe:14}),x:-s*.7+s*.8*hold(p,.6,.78,.84,1)})
   q.turn(at('arm',s),-(s<0?14:8)*wave(u,own+.27),0,-s*2)
   q.turn(at('forearm',s),-6+6*wave(u,own+.35))
  }
  q.chain(tail,1,{...sway,phase:.1})
 },
 attack(q){
  const t=q.t,S=q.strike
  const up=q.key([[0,0],[.38,1],[.5,1.06],[S,0]]),cut=q.key([[0,0],[.34,0],[S,.88],[1,1,'out'],[1.12,.97],[1.55,0]])
  q.move('body',0,-.8*up-2*cut,1.8*up-6*cut)
  q.turn('body',-2*up+6*cut,8*up-22*cut)
  q.turn('chest',-6*up+10*cut,18*up-30*cut,-4*up+6*cut)
  const go=q.key([[0,0],[.44,0],[S-.03,1],[1.16,1],[1.46,0]])
  q.foot('left',{z:-6.6*go,y:2.6*beat(t,.59,.14)+1.6*beat(t,1.31,.15)})
  q.foot('right',{pitch:26*cut})
  // Shield arm: points at the target, then pulls back as the cut comes through.
  const aim=hold(t,.05,.4,.5,.78)
  q.turn('arm_left',-60*aim+26*cut,-8*aim,8*aim-16*cut)
  q.move('arm_left',aim)
  q.move('arm_right',-1.5*hold(t,.1,.35,.85,1.05))
  q.turn('lappet_left',0,0,14*aim);q.turn('lappet_right',0,0,-14*hold(t,.45,.65,.85,1.1))
  q.turn('forearm_left',62*aim)
  // Khopesh: up over the right shoulder, one even cut through the leaning plane, then over the front into guard.
  const guard=grasp(q)
  q.turn('khopesh',q.key([[.1,0],[.42,12],[S,26],[.96,30],[1.15,30],[1.5,0]]))
  const plane=(arm,far,blade,pole)=>({at:times(swing(arm),far),turn:pointed(swing(blade),swing(blade-90)),pole:unit(pole)})
  const lean=3*glide((t-.35)/.1),c=glide((t-.43)/.62,.29,.3),far=q.key([[.42,10],[S,13.4],[.96,12],[1.12,11.6]])
  const over=plane(80+lean,10,98+1.6*lean,[-.8,-.5,.3]),through=plane(83-118*c,far,103-144*c,[-.8,-.5+.3*c,.3]),level={at:[-3,-7.5,-12],turn:pointed([-.1,.05,-1],[0,-1,0]),pole:unit([-.8,-.6,.2])}
  const back=glide((t-1.1)/.45,.35,.35)
  wield(q,t<.43?share(guard,over,glide(t/.42,.3,.3)):t<1.1?through:share(share(through,level,back),share(level,guard,back),back))
  q.turn('wig',20*up+6*cut)
  q.look=[-2*up+4*cut,-4-4*cut,0]
  tail.forEach((n,i)=>q.turn(n,5*up-6*cut,(-10*up+14*cut)*(.6+.2*i)))
 },
 hit(q){
  const k=q.key([[0,0],[.12,1,'out'],[.2,.92],[.45,0]])
  q.move('body',0,-.8*k,1.4*k)
  q.turn('chest',-10*k,-17*k,-4*k)
  q.turn('arm_left',22*k,0,-14*k)
  q.turn('forearm_left',22*k)
  q.turn('arm_right',-8*k,0,10*k)
  q.look=[-10*k,-4+8*k,6*k]
 },
 death(q){
  const t=q.t
  const jolt=beat(t,.17,.15),sag=glide((t-.15)/.65,.5,.15),bow=smooth((t-.55)/.5),tip=glide((t-1.2)/.55,.8,.06),flop=glide((t-1.7)/.3,.6,.1),last=smooth((t-1.75)/.6),reach=smooth((t-1.15)/.45)
  q.level('head',q.look,.85*(1-smooth(t/.5)))
  q.move('body',.4*sag-2*tip,-10.3*sag-.4*bow,1.5*jolt-7.6*sag)
  q.turn('body',-6*jolt+4*sag,-12*sag)
  q.turn('chest',-10*jolt+8*sag+6*bow,-8*sag)
  q.turn('head',-12*jolt+20*bow)
  // Both knees fold until she kneels on her toes. On the floor the legs curl up loosely.
  for(const s of sides){
   const own=smooth((t-.12)/.6)
   bend(q,s,...sole(s,{...q.foot(side(s)),x:s*.6,z:s>0?-3+11*own:3.2+4.8*own,y:1.2*beat(own,.5,.5),yaw:26*(s<0)*(1-own),pitch:78*own}))
   q.foot(side(s),{free:1})
   const curl={thigh:s>0?-28:-22,shin:s>0?64:52,foot:26}
   for(const n in curl){const b=q.bones[at(n,s)];b.rotation=euler(between(rotation(b.rotation),rotation([curl[n],0,0]),smooth((t-1.25)/.6)))}
  }
  const set=(name,to,w)=>{const b=q.bones[name];b.rotation=b.rotation.map((v,i)=>v+(to[i]-v)*w)}
  // Arms: the right one opens and drops, then stretches out along the floor. The shield arm falls across.
  set('arm_right',[10,0,8],sag);set('forearm_right',[-22,0,0],sag);set('hand_right',[-6,0,0],sag)
  set('arm_left',[-6,0,-10],sag);set('forearm_left',[-34,0,0],sag)
  set('arm_right',[-84,16,0],tip);set('forearm_right',[-14,0,-20],tip);set('hand_right',[-6,0,0],tip)
  set('arm_left',[-75,0,0],reach);set('forearm_left',[-10,0,0],reach)
  q.turn('arm_left',0,32*flop)
  q.turn('lappet_right',0,0,-6*tip);q.turn('lappet_left',0,0,28*reach+20*flop)
  q.move('arm_right',.4*tip,-1.2*tip)
  q.turn('body',0,0,-82*tip)
  q.turn('chest',0,0,3*tip)
  q.rest(['body','chest','arm_right',...sides.flatMap(s=>['thigh','shin','foot'].map(n=>at(n,s)))],smooth((t-.6)/.25))
  q.lay('head',2,-11,flop)
  tail.forEach((n,i)=>q.turn(n,0,[0,-2,24,2][i]*last))
  q.lay('tail_0',1,-60,last)
  const slip=smooth((t-.12)/.42)**2
  q.loose('khopesh',[-13,1.5+12*slip*(1-slip),-16],[24,0,90],slip)
  q.still=smooth((t-1.3)/.3)
 }
}
