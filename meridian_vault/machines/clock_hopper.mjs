// A mantel clock that hops on a coil spring and rings two bells with its own hammers.
import {TAU,clamp,smooth,bounce,shudder,recoil,sides} from '../kit.mjs'
const {sin,cos,PI,max,min,abs,exp,floor}=Math
const rad=PI/180

// A curve through [time,value] keys that never overshoots a key. With loop it closes on itself.
function curve(keys,loop=false){
 const k=loop?[...keys.slice(-2).map(([t,v])=>[t-1,v]),...keys,...keys.slice(0,2).map(([t,v])=>[t+1,v])]:keys
 const slope=k.slice(1).map(([t,v],i)=>(v-k[i][1])/(t-k[i][0]))
 const rate=k.map((_,i)=>{const a=slope[i-1]??0,b=slope[i]??0;return a*b<=0?0:2*a*b/(a+b)})
 return u=>{
  let i=0
  while(i<k.length-2&&u>k[i+1][0])i++
  const [a,p]=k[i],[b,q]=k[i+1],w=b-a,t=clamp((u-a)/w),s=1-t
  return p*(1+2*t)*s*s+w*rate[i]*t*s*s+q*t*t*(3-2*t)-w*rate[i+1]*t*t*s
 }
}
// An escapement step: a quick jump with a small overshoot, then rest until the next one.
const tick=v=>{const n=floor(v),f=v-n;return n+(f<.25?1.12*smooth(f/.25):1+.12*(1-smooth((f-.25)/.2)))}

// The coil spans from the foot plate to the cup under the case.
const PLATE=3.2,CUP=10.7,JOINT=5,coils=[0,1,2,3],share=i=>(i+.5)/coils.length
// Place the case over the foot and lay the coils between them, so the spring follows every squash and lean.
// squash moves the case along the rod, pitch and roll lean it, foot tips the foot, wave runs along the coil.
function spring(q,{squash=0,pitch=0,roll=0,foot=0,wave=0}){
 q.move('case',0,squash,0)
 q.turn('case',pitch,0,roll)
 q.turn('foot',foot)
 const top=CUP-JOINT,base=PLATE-1.5
 const from=[0,1.5+base*cos(foot*rad),base*sin(foot*rad)]
 const to=[-top*sin(roll*rad),JOINT+squash+top*cos(pitch*rad)*cos(roll*rad),top*sin(pitch*rad)]
 const flat=6*(1-clamp((CUP-PLATE+squash-4.3)/3.2))
 for(const i of coils){
  const f=share(i),w=f+wave*f*(1-f),at=from.map((v,n)=>v+(to[n]-v)*w)
  q.move('coil'+i,at[0],at[1]-(PLATE+(CUP-PLATE)*f),at[2])
  q.turn('coil'+i,foot+(pitch-foot)*f,0,roll*f-flat)
 }
}
// A bell trembles after each strike and dies down.
const tremble=(t,size=5)=>t<0?0:size*exp(-t*7)*cos(TAU*5*t)

export default {
 id:'clock_hopper',action:'chime',version:[1,1,0],
 story:'A mantel clock that hops on one coil spring. It keeps the reading room on time and rings the hour on its own two bells.',
 view:{span:56,center:21,yaw:.56,pitch:.2},size:{width:.8,height:2},egg:['#98643e','#9effdf'],
 build({j,b}){
  j('foot',0,1.5,0)
  b('ink',0,.5,0,12,1,12)
  b('bronze',0,1.7,0,15,2,9)
  b('bronze',0,2,0,9,2,15)
  b('ink',0,1.3,0,13,2,13)
  b('gold',0,2.8,0,9,1,9)
  for(const s of sides){
   b('enamel',s*7,2.5,0,3,3,5)
   b('enamel',0,2.2,s*7,5,3,3)
  }
  b('ink',0,5,0,4,4,4)
  // The coil narrows toward the case, so its turns still show when they are pressed together.
  for(const i of coils){
   const y=PLATE+(CUP-PLATE)*share(i)
   j('coil'+i,0,y,0)
   b('gold',0,y,0,10-i,1,10-i,6)
  }
  j('case',0,JOINT,0)
  b('blade',0,7.6,0,2,8,2)
  b('ink',0,11.7,0,6,2,6)
  b('bronze',0,12.7,0,17,2,12)
  for(const s of sides)b('gold',s*6.2,14,0,4,1,11)
  b('gold',0,14,4,7,1,3)
  b('bronze',0,23,0,14,20,9)
  for(const s of sides){
   b('gold',s*6.9,23.4,-4.2,2,18,2)
   b('enamel',s*7.6,23.4,.4,2,16,7)
   b('gold',s*8.4,25,.4,1,6,5)
   b('jade',s*8.8,25,.4,1,4,3)
  }
  b('enamel',0,24,4.9,10,14,1)
  b('gold',0,24,5.7,3,3,1)
  // The dial sits deep in an eight-sided drum, so both hands turn behind its rim.
  b('window',0,25,-4.2,11,11,2)
  for(const s of sides){
   b('gold',0,25+s*6.1,-6,6,2,4)
   b('gold',s*6.1,25,-6,2,6,4)
   for(const r of sides)b('bronze',s*4.6,25+r*4.6,-5.6,5,3,4,-45*s*r)
   b('ivory',0,25+s*6.1,-7.9,2,1,1)
   b('ivory',s*6.1,25,-7.9,1,2,1)
  }
  // The pendulum window under the dial.
  b('ink',0,15.9,-4.4,7,5,1)
  for(const s of sides)b('gold',s*4,16,-5.6,1,5,2)
  b('bronze',0,33.4,0,17,2,12)
  b('enamel',0,34.4,0,14,1,9)
  b('gold',0,34.9,-4.6,5,2,2)
  j('pendulum',0,19.3,-5.8,'case')
  b('gold',0,17.4,-5.8,1,3,1)
  b('star',0,15.3,-6.1,3,2,1)
  j('hour',0,25,-6,'case')
  b('ink',-1.47,25.85,-6,1,3,1,60)
  j('minute',0,25,-7.4,'case')
  b('ink',1.9,26.1,-7.4,1,5,1,-60)
  b('gold',0,25,-7.2,1,1,2)
  j('key',0,24,6.5,'case')
  b('bronze',0,24,7,1,1,2)
  for(const s of sides)b('gold',s*1.9,24,8,3,3,1)
  for(const s of sides){
   j('bell'+(s+2),s*5,34.4,0,'case')
   b('bronze',s*5,34.8,0,2,2,2)
   b('gold',s*5,35.8,0,6,1,6)
   b('copper',s*5,37.2,0,5,3,5)
   b('ivory',s*5,38.8,0,2,1,2)
  }
  for(const s of sides){
   j('hammer'+(s+2),0,34.5,s*1.7,'case')
   b('ink',0,35.7,s*1.7,1,3,1)
   b('jade',0,37.9,s*1.7,2,2,2)
  }
 },
 clips:{
  // The pendulum swings six times and the minute hand steps at every turn of the swing.
  idle:[4.8,(q,u)=>{
   const nod=curve([[0,0],[.5,0],[.56,-1.3],[.61,.35],[.66,-.15],[.71,0],[1,0]])(u)
   const swing=sin(TAU*6*u),beat=30*(tick(12*u+.5)-tick(.5))
   spring(q,{squash:nod-.35*(1-cos(TAU*2*u))/2,roll:.9*sin(TAU*u)-.35*swing,pitch:.8*sin(TAU*u+1)-.8*sin(1),wave:-.12*nod})
   q.turn('pendulum',0,0,18*swing)
   q.turn('minute',0,0,-beat)
   q.turn('key',0,0,beat)
   // One soft stroke per loop: the hammer draws back while the case dips and taps the bell on the rebound.
   q.turn('hammer3',0,0,curve([[0,0],[.5,0],[.57,14],[.61,-20],[.645,-6],[.68,-10],[.74,0],[1,0]])(u))
   q.turn('bell3',0,0,tremble((u-.61)*4.8,4))
  }],
  // One hop per loop. The foot lands level ahead of the case, the case rides over it and springs off again.
  walk:[.8,(q,u)=>{
   const squash=curve([[.02,-1.9],[.12,-3],[.26,2.6],[.46,-.6],[.7,1.4],[.84,-2.9]],true)(u)
   const lean=curve([[.1,-4],[.28,-11],[.5,-5],[.74,3]],true)(u)
   const air=clamp((u-.26)/.46),h=6.5*4*air*(1-air)
   q.move('heart',0,h,-14*sin(lean*rad))
   spring(q,{squash,pitch:lean,foot:curve([[.26,0],[.36,-13],[.56,3],[.7,0]],true)(u),wave:curve([[.12,0],[.24,.22],[.5,-.15],[.76,-.25],[.9,.1]],true)(u)})
   const lag=curve([[.14,-1],[.32,1],[.56,-.4],[.76,-.6],[.88,1]],true)(u)
   q.turn('pendulum',0,0,15*sin(TAU*u))
   q.turn('minute',0,0,7*lag)
   q.turn('hour',0,0,-4*lag)
   q.turn('key',0,0,-14*lag)
   for(const s of sides){
    q.turn('hammer'+(s+2),0,0,s*7*lag)
    q.move('bell'+(s+2),0,-.25*lag,0)
   }
  }],
  // Two bounces strike one bell each. Then the clock stands tall on its spring, both hammers trill and the bells ring down.
  chime:[2.4,(q,u)=>{
   const t=2.4*u,hop=(a,b,h)=>{const v=clamp((u-a)/(b-a));return 4*h*v*(1-v)}
   const squash=curve([[0,0],[.1,-2.6],[.15,1.6],[.22,-.4],[.28,1],[.335,-2.7],[.4,1.8],[.47,-.4],[.53,1],[.585,-3],[.66,2.9],[.7,2.3],[.8,2.6],[.87,-1.3],[.92,.6],[.96,-.2],[1,0]])(u)
   const ring=smooth((u-.61)/.04)*(1-smooth((u-.8)/.17)),beat=TAU*5*(t-1.5)
   const a=curve([[0,0],[.1,12],[.24,14],[.292,-19],[.34,-8],[.44,0],[.6,0],[1,0]])(u),b=curve([[0,0],[.1,-10],[.32,-10],[.49,-14],[.542,19],[.59,8],[.64,0],[1,0]])(u)
   q.move('heart',0,hop(.145,.29,4.5)+hop(.395,.54,5.5),0)
   spring(q,{squash,roll:2.2*sin(beat)*ring+curve([[0,0],[.29,0],[.34,-3],[.44,0],[.54,0],[.59,3],[.66,0],[1,0]])(u),
    foot:0,wave:.2*sin(TAU*4*u)*(1-smooth(u/.9))})
   q.turn('hammer3',0,0,a-13*(1+sin(beat))*ring+7*ring)
   q.turn('hammer1',0,0,b+13*(1-sin(beat))*ring-7*ring)
   q.turn('bell3',0,0,tremble(t-.7,6)+4*ring*cos(beat*2))
   q.turn('bell1',0,0,-tremble(t-1.3,6)-4*ring*cos(beat*2))
   q.turn('minute',0,0,-720*curve([[0,0],[.08,-.015],[.7,.93],[.84,1.012],[.9,1],[1,1]])(u))
   q.turn('hour',0,0,-360*curve([[0,0],[.08,0],[.74,.96],[.86,1],[1,1]])(u))
   q.turn('key',0,0,360*curve([[0,0],[.1,-.05],[.78,.97],[.88,1],[1,1]])(u))
   q.turn('pendulum',0,0,20*sin(TAU*3*u)*(1-.3*u))
  }],
  // The case is knocked over its planted foot, the spring bends and pulls it upright again.
  hit:(q,u)=>{
   const k=recoil(u)
   spring(q,{squash:-2.2*sin(PI*u)**2,pitch:9*k,roll:8*k,wave:.2*sin(TAU*u)})
   q.turn('pendulum',0,0,-17*k)
   q.turn('minute',0,0,22*k)
   q.turn('hour',0,0,-9*k)
   q.turn('key',0,0,-25*k)
   for(const s of sides){
    q.turn('hammer'+(s+2),0,0,-13*k)
    q.turn('bell'+(s+2),0,0,3*sin(TAU*2*u)*(1-u))
   }
  }
 },
 death:[2.2,'The hands race and stop as the spring gives way. The clock leans, topples onto its side and lies still with its bells silent.',(p,u)=>{
  const lean=smooth((u-.1)/.2),t=clamp((u-.2)/.38),fall=t**2.4,knock=bounce(u,.655,.075)
  const roll=5*lean+82.8*fall-5*knock
  spring(p,{squash:curve([[0,0],[.1,-2.9],[.17,-1.4],[.24,-2.5],[.58,1.2],[.66,-.6],[.74,0],[1,0]])(u),
   roll:3*shudder(u,.3,6)-6*lean*(1-fall)})
  p.turn('heart',0,0,roll)
  // The case tips over the edge of the foot, then the foot skids out from under it.
  p.move('heart',7.5*(cos(roll*rad)-1)-21*sin(roll*rad)+23*smooth(t)*fall,0,0)
  p.turn('minute',0,0,-360*smooth(u/.46)+14*bounce(u,.63,.06))
  p.turn('hour',0,0,-90*smooth(u/.5))
  p.turn('key',0,0,220*smooth(u/.5))
  p.turn('pendulum',0,0,16*shudder(u,.4,4)-21*fall+9*knock)
  for(const s of sides){
   p.turn('hammer'+(s+2),0,0,s*10*shudder(u,.4,5)+24*fall-14*knock)
   p.turn('bell'+(s+2),0,0,tremble((u-.58)*2.2,6)*(1-smooth((u-.6)/.2)))
  }
  p.land()
 }]
}
