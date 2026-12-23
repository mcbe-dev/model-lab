import {sculpt,matrix,angles,apply} from './kit.mjs'
import {frame,rigOf} from './motion.mjs'
import {wave,ramp,fade,pulse,bump,key,ring,land,spring,clamp} from './curves.mjs'

// The five arms by heading: front left, left, back, right, front right. Arm 0 does the pointing.
const headings=[36,108,180,-108,-36]
// Calm rose with a shaded foot, pale along the sole. Underneath, a groove with tube feet runs down each arm.
// The wide lower boxes show a light rim beside the narrower ridge on top of them.
const hide=rim=>({x,y,z,n,normal})=>{
 if(normal[1]<-.6){
  const turn=Math.atan2(-x,-z)*180/Math.PI-36,off=(turn-72*Math.round(turn/72))*Math.PI/180
  return Math.hypot(x,z)>3&&Math.abs(Math.hypot(x,z)*Math.sin(off))<.8?['blush',2,'flat']:['blush',4,'hide']
 }
 if(normal[1]>.7)return [rim,(rim==='coral'?3:2)-(n<-.7),'flat']
 return y<1.3?['blush',4,'flat']:['rose',y+.3*n<2.4||n<-.72?2:3,'flat']
}
export const model=sculpt({id:'compass_starfish',action:'point',
 story:'A five-armed starfish carries a brass ship\'s compass on its back and creeps along on its arm tips. When the needle settles on a wreck, it rears one arm and points the way.',
 span:38,center:5.6,size:[1.4,.8],color:'#f27a64',yaw:.6,pitch:.58,
 paints:{skin:hide('coral'),ridge:hide('rose'),tipped:['coral',3,'hide'],face:['rose',3,'flat'],knob:['pearl',4,'cast'],
  brass:['gold',2,'cast'],drum:['reef',3,'cast'],card:['pearl',4,'flat'],north:['rose',2,'flat'],south:['navy',2,'flat']},
 inks:{m:['rose',0],q:['pink',4]}},
({bone,box,within,eyes,sides})=>{
 bone('trunk',[0,4,0])
 box('skin',[0,5.1,0],[9,5,9])
 box('skin',[0,4.7,0],[9,5,9],{yaw:45})
 headings.forEach((yaw,i)=>within([0,0,0],{yaw},()=>{
  bone('arm_'+i,[0,4.6,-3.4],'trunk')
  box('skin',[0,4.1,-5.9],[7,4,6],{pitch:-10})
  box('ridge',[0,5.5,-5.8],[5,3,6],{pitch:-13,inflate:-.05})
  box('knob',[0,7,-7.6],[2,1,2],{pitch:-13,inflate:.1})
  bone('mid_'+i,[0,3.5,-8.5],'arm_'+i)
  box('skin',[0,2.9,-9.9],[5,4,4],{pitch:-13,inflate:.3})
  box('ridge',[0,4.3,-9.8],[3,3,3],{pitch:-17,inflate:.2})
  box('knob',[0,5.9,-10.5],[2,1,2],{pitch:-17,inflate:-.15})
  bone('tip_'+i,[0,2,-11.5],'mid_'+i)
  box('skin',[0,1.6,-12.4],[4,3,3],{inflate:.1})
  box('knob',[0,3.55,-12.6],[1,1,1],{inflate:.1})
  bone('curl_'+i,[0,1.9,-13.6],'tip_'+i)
  box('tipped',[0,2.3,-14.3],[3,2,3],{pitch:30})
  box('tipped',[0,3.5,-15.2],[2,2,2],{pitch:52,inflate:.1})
 }))
 bone('head',[0,5.6,-4],'trunk')
 box('face',[0,6.6,-6.9],[8,7,4],{pitch:12,art:{front:['........','........','........','........','qq....qq','..m..m..','...mm...']}})
 box('ridge',[0,5,-5.7],[8,4,3],{pitch:8,inflate:-.3})
 box('ridge',[0,9.5,-5.7],[6,2,3],{pitch:12})
 for(const s of sides)box('knob',[s*2.6,10.5,-7.3],[2,1,1],{pitch:12,roll:-s*12})
 eyes([2.4,8,-8.75],'head',{w:2,h:3,pitch:12})
 // The compass: a teal drum let into the back, a round brass bezel and a white dial that lies a little deeper.
 bone('compass',[0,7,1.4],'trunk')
 within([0,0,1.4],{},()=>{
  for(let i=0;i<4;i++)box('drum',[0,8.4-.3*(i%2),0],[5,3,12],{yaw:i*45,inflate:-.05})
  for(let i=0;i<8;i++)within([0,10.4-.3*(i%2),0],{yaw:i*45},()=>box('brass',[0,0,-6.24],[6,2,2],{art:{top:['GGggGG','yyyyyy']}}))
  // North faces the bow, over the eyes. Rows run from the back to the front.
  box('card',[0,10.2,0],[10,1,10],{art:{top:['....NN....','..........','..Z....Z..','..........','N........N','N........N','..........','..Z....Z..','....RR....','...RRRR...']}})
  bone('wheel_needle',[0,11,0],'compass')
  within([0,11.6,0],{yaw:36},()=>{
   for(const [paint,k] of [['north',-1],['south',1]]){
    box(paint,[0,0,k*1.4],[3,1,2])
    box(paint,[0,-.3,k*2.75],[2,1,2])
    box(paint,[0,-.6,k*3.95],[1,1,2])
   }
   box('brass',[0,.2,0],[1,2,1],{inflate:.2})
  })
 })
})
export const loose={compass:{hz:3.4,damp:.4,swing:.35,limit:5},...Object.fromEntries(headings.map((_,i)=>['curl_'+i,{hz:3.2,damp:.3,swing:.6,limit:16}]))}

const by=(a,b)=>a.map(r=>[0,1,2].map(j=>r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j])),flip=m=>[0,1,2].map(i=>m.map(r=>r[i]))
const add=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]),mix=(a,b,k)=>a.map((v,i)=>v+k*(b[i]-v)),deg=180/Math.PI
// Poses the arms last, once the trunk has its place. plan(i) gives for each arm the offset of its foot: x, y, z,
// `out` along the arm and `toe` for a raised tip. An arm that lets go blends by `free` into `raise`, `bend` and
// `hook`: the turns of its three joints as [rise, swing, roll] along its own heading. `curl` rolls up the end.
function brace(q,plan=()=>({})){
 const rig=rigOf(q.p),{turn,shift}=frame(rig,q.pose,'trunk'),home=flip(turn)
 headings.forEach((yaw,i)=>{
  const {x=0,y=0,z=0,out=0,toe=0,curl=0,free=0,raise=[0,0,0],bend=[0,0,0],hook=[0,0,0]}=plan(i),to=matrix([0,yaw,0]),fro=flip(to)
  const along=r=>by(to,by(matrix(r),fro)),local=v=>apply(fro,v),[hip,knee,ankle]=['arm_','mid_','tip_'].map(n=>rig[n+i].pivot)
  const goal=add(add(ankle,[x,y,z]),apply(to,[0,0,-out])),v=local(add(apply(home,add(goal,shift,-1)),hip,-1))
  // Two links in the upright plane of the arm. The knee always rises.
  const a=local(add(knee,hip,-1)),b=local(add(ankle,knee,-1)),A=Math.hypot(...a),B=Math.hypot(...b),d=Math.hypot(v[0],v[2])
  const D=clamp(Math.hypot(d,v[1]),Math.abs(A-B)+.1,A+B-.01),e=Math.atan2(v[1],d)+Math.acos(clamp((A*A+D*D-B*B)/(2*A*D),-1,1))
  const s=D/Math.hypot(d,v[1]),f=Math.atan2(v[1]*s-A*Math.sin(e),d*s-A*Math.cos(e)),swing=Math.atan2(-v[0],-v[2])*deg
  const first=(e-Math.atan2(a[1],-a[2]))*deg,both=(f-Math.atan2(b[1],-b[2]))*deg
  const arm=along([first,swing,0]),mid=along([both-first,0,0]),tip=by(flip(by(turn,by(arm,mid))),along([toe,0,0]))
  for(const [n,m,r] of [['arm_',arm,raise],['mid_',mid,bend],['tip_',tip,hook]])q.turn(n+i,...mix(angles(m),angles(along(r)),free))
  q.turn('curl_'+i,...angles(along([curl,0,0])))
 })
}
// One arm in the creep: it rides the floor backwards, peels off with a hanging tip and lands with the tip up.
const step=(c,{stride,lift,duty})=>{
 c=(c%1+1)%1
 if(c<duty)return {z:stride*(c/duty-.5)}
 const s=(c-duty)/(1-duty),v=stride*(1-duty)/duty
 return {z:stride*(.5-s*s*(3-2*s))+v*(s*(1-s)**2+s*s*(s-1)),y:lift*Math.sin(Math.PI*s)**1.2,toe:-20*Math.sin(2*Math.PI*s)*Math.sin(Math.PI*s),curl:16*Math.sin(Math.PI*s)**2}
}
export const acts={
 // It breathes, the needle trembles and hunts for north, and now and then an arm lifts its tip and taps.
 idle:[4,(q,t,u)=>{
  const breath=wave(u*2),look=key(u,[0,0],[.3,0],[.38,10],[.56,10],[.66,-8],[.8,-8],[.9,0],[1,0])
  const tap=[key(u,[.44,0],[.5,1],[.535,.25],[.57,.9],[.64,0]),0,0,pulse(u,.72,.78,.84,.92),key(u,[.08,0],[.14,1],[.175,.2],[.21,.9],[.28,0])]
  q.move('trunk',0,.2*breath)
  q.turn('trunk',.8*breath,0,.06*look)
  q.turn('head',2.5*pulse(u,.3,.38,.8,.9)-.8*breath,look,look*.25)
  q.turn('wheel_needle',0,key(u,[0,0],[.05,-12],[.1,8],[.15,-4],[.2,0],[.34,0],[.42,46],[.5,22],[.57,33],[.64,-26],[.71,10],[.78,-9],[.84,4],[.9,-2],[.96,0],[1,0])+1.8*wave(u*14)*pulse(u,.2,.3,.9,1))
  brace(q,i=>({curl:3+3*wave(u*2-.2*i)+34*tap[i],toe:20*tap[i],y:1.2*tap[i]}))
  q.blink(t,.5,2.15,3.4)
 }],
 // A creep: two arms at a time lift and reach, in a wave that runs around the disc. The disc rocks away from
 // them and the compass stays level in its gimbals.
 walk:[.8,(q,t,u)=>{
  const gait={stride:4.2,lift:2.3,duty:.6},pitch=3*wave(u+.05),roll=3.6*wave(u+.3)
  q.move('trunk',.5*wave(u+.1),.55+.3*wave(2*u),.3*wave(2*u+.2))
  q.turn('trunk',1+pitch,2*wave(u+.35),roll)
  q.turn('compass',-.6*pitch,0,-.6*roll)
  q.turn('head',-1-2*wave(u),-3*wave(u+.35),-2.6*wave(u+.25))
  q.turn('wheel_needle',0,11*wave(u+.5)+4*wave(2*u))
  brace(q,i=>({out:-2.2,...step(u+.2*i,gait)}))
 },{travel:7}],
 // The needle races through two turns, overshoots and rocks to rest on a bearing. The arm on that side coils up
 // and shoots out along it, with the whole body leaning after it.
 point:[2.4,(q,t,u)=>{
  const gather=pulse(t,.05,.4,1.95,2.34),strain=pulse(t,.08,.34,.7,.96),coil=pulse(t,.92,1.14,1.18,1.36)
  const aim=key(t,[1.16,0],[1.36,1.12],[1.5,.96],[1.62,1],[1.94,1],[2.3,0]),drop=bump(t,2.12,2.4)
  q.move('trunk',-1.1*aim+.6*coil,.5*strain+.7*coil+.1*aim-.4*drop,-1.5*aim+.8*coil)
  q.turn('trunk',2*strain+5*coil-7*aim,0,2.4*strain*wave(t*2.6)-5*coil+7*aim)
  q.turn('compass',-2*coil+4*aim,0,2*coil-4*aim)
  q.turn('head',4*strain-3*coil+4*aim,-5*coil+10*aim,-2.4*strain*wave(t*2.6-.1)-3*aim)
  q.turn('wheel_needle',0,key(t,[0,0],[.14,-24],[.86,792],[1,714],[1.12,744],[1.24,730],[1.34,734],[1.95,734],[2.18,711],[2.3,724],[2.4,720]))
  brace(q,i=>i?{out:-1.7*gather,curl:16*strain+8*aim}:{out:-1.7*gather,free:pulse(t,.9,1.1,1.94,2.3),curl:16*strain+30*coil-20*aim,
   raise:[24*coil+28*aim,14*aim+6*coil,0],bend:[46*coil+10*aim,0,0],hook:[40*coil+6*aim,0,0]})
  q.shut(.5*strain)
  q.blink(t,1.66)
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.2,1],[.48,.4],[1,0])
  q.move('trunk',0,-.5*jolt,1.5*jolt)
  q.turn('trunk',9*jolt,0,-3*jolt+3*ring(t,4,10)*fade(u,.6,1))
  q.turn('head',7*jolt,-8*jolt,6*jolt)
  q.turn('wheel_needle',0,-75*jolt)
  brace(q,i=>{
   const front=i===0||i===4
   return {curl:44*jolt,y:front?1.6*jolt:0,toe:front?24*jolt:0,out:i===2?1.2*jolt:front?-1*jolt:0}
  })
  q.shut(pulse(u,0,.14,.6,.9))
 }],
 // The needle runs down, all five arms curl up in a last twitch and then flop flat, one after another.
 death:[2.4,(q,t,u)=>{
  const sink=land(u,.08,.3,.42),slump=ramp(u,.62,.9)
  q.move('trunk',0,-2.2*sink)
  q.turn('trunk',3*bump(u,.02,.2),0,5*wave(3*u/.24)*fade(u,.08,.24)*ramp(u,0,.06))
  q.turn('head',6*pulse(u,.1,.2,.4,.6)-8*slump,0,-7*slump)
  q.turn('compass',0,-6*slump,4*slump)
  q.turn('wheel_needle',0,520*(1-(1-ramp(u*.5,0,.45))**3))
  brace(q,i=>{
   const n=[2,0,4,1,3][i],twitch=ramp(u,.24+.012*n,.42+.012*n),flop=land(u,.5+.05*n,.6+.05*n,.72+.05*n),up=twitch*(1-flop)
   return {free:up,raise:[24,0,0],bend:[44,0,0],hook:[44,0,0],curl:40*up-8*flop,out:.4*sink}
  })
  q.shut(.3*ramp(u,.1,.2)+.7*ramp(u,.6,.74))
 },{pin:.7,summary:'The death clip winds the needle down to a stop, curls all five arms up in a last twitch and lets them flop flat one after another.'}]
}
