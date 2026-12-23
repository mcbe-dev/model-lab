import {cycle} from '../../_motion/gaits.mjs'
export const durations={summon:2.4,idle:4,glide:1.6,attack:2.8,hit:.6,death:2.4}
const {sin,cos,abs,sign,min,max,atan2,hypot,round,PI}=Math
const zero=[0,0,0]
const ease=(t,a,b)=>{const f=max(0,min(1,(t-a)/(b-a)));return f*f*(3-2*f)}
// Monotone cubic through a few key poses. It eases at every turn and never overshoots a key.
function curve(keys){
 const slopes=keys.map(([,v],i)=>v.map((_,c)=>{
  if(!i||i===keys.length-1)return 0
  const d=j=>(keys[j+1][1][c]-keys[j][1][c])/(keys[j+1][0]-keys[j][0]),a=d(i-1),b=d(i)
  return a*b>0?2*a*b/(a+b):0
 }))
 return t=>{
  if(t<=keys[0][0])return keys[0][1]
  if(t>=keys.at(-1)[0])return keys.at(-1)[1]
  const i=keys.findIndex(([at])=>at>t)-1,[a,p]=keys[i],[b,q]=keys[i+1],w=b-a,f=(t-a)/w
  return p.map((v,c)=>v*(1+2*f)*(1-f)**2+q[c]*f*f*(3-2*f)+w*(slopes[i][c]*f*(1-f)**2-slopes[i+1][c]*f*f*(1-f)))
 }
}
const frames=(length,fn,step=1)=>Array.from({length:round(length*20/step)+1},(_,i)=>[i*step/20,fn(i*step/20)])
const flow=(length,keys)=>frames(length,curve(keys))
// Every satellite keeps its own radius, phase, delay and tilt.
const own=[
 {X:15.8,Y:12.5,p:0,lag:.35,tilt:3},
 {X:16.6,Y:11.8,p:1.9,lag:.6,tilt:-5},
 {X:15.6,Y:11.8,p:3.7,lag:.8,tilt:5},
 {X:16.9,Y:11.5,p:5.2,lag:.5,tilt:-3}
]
// Rounded square around the shell, so an orbit never cuts across a corner.
const square=(a,x,y)=>{
 const r=(abs(cos(a)/x)**6+abs(sin(a)/y)**6)**(-1/6)
 return [r*cos(a),r*sin(a)]
}
export function animate(clip,moons){
 const idle=clip('idle',4,true),attack=clip('attack',durations.attack,'hold_on_last_frame')
 const hit=clip('hit',durations.hit,'hold_on_last_frame'),fall=clip('death',durations.death,'hold_on_last_frame')
 const wave=fn=>frames(4,t=>fn(PI*(t%4)/2),2)
 const scale=(fn,b,keys)=>fn(b,'scale',keys.map(([t,k])=>[t,[k,k,k]]))
 const glide=clip('glide',durations.glide,true)
 const summon=clip('summon',durations.summon,'hold_on_last_frame')
 for(const [put,end] of [[idle,4],[attack,durations.attack],[glide,durations.glide]])scale(put,'portal',[[0,0],[end,0]])
 // Sink the rim into the ground as it widens, keeping the top just above the floor.
 const aperture=[[0,0],[.75,0],[1,.95],[1.35,3.25],[2.05,3.25],[2.25,1.45],[2.4,0]]
 scale(fall,'portal',aperture)
 fall('portal','position',aperture.map(([t,k])=>[t,[0,-.92*k,0]]))
 fall('portal','rotation',[[0,zero],[.75,zero],[2.4,[0,-210,0]]])
 scale(summon,'portal',[[0,0],[.1,.65],[.3,2.1],[.75,2.1],[.95,1.6],[1.15,0],[2.4,0]])
 summon('portal','rotation',[[0,zero],[1.15,[0,165,0]],[2.4,[0,165,0]]])
 scale(summon,'bolt',[[0,0],[2.4,0]])
 const rise=curve([[0,[0,-32,0]],[.2,[0,-32,0]],[.85,[0,.4,0]],[1,[0,1.2,0]],[1.2,zero],[1.45,[0,-.65,0]],[1.7,[0,.8,0]],[2,zero],[2.4,zero]])
 summon('core','position',frames(2.4,rise))
 summon('core','rotation',flow(2.4,[[0,zero],[.6,[4,0,0]],[1,[-3,0,0]],[1.35,[-5,0,-4]],[1.75,[3,0,3]],[2.1,[-1,0,-.8]],[2.4,zero]]))
 const stream=fn=>cycle(durations.glide,fn)
 const surge=(t,lag=0)=>.8*sin(t-lag)
 glide('core','position',stream(t=>[.3*sin(t+.8),surge(t),-1]))
 glide('core','rotation',stream(t=>[10+3*cos(t),0,4*sin(t)]))
 scale(glide,'bolt',[[0,0],[durations.glide,0]])
 const breath=(t,lag=0)=>1.3*sin(2*t-lag)
 idle('core','position',wave(t=>[.5*sin(t),breath(t),0]))
 idle('core','rotation',wave(t=>[2.6*sin(2*t),6*sin(t),1.8*sin(2*t)]))
 attack('core','position',flow(2.8,[[0,zero],[.25,[0,-.6,1]],[.45,[0,-1,2]],[1.3,[0,-1.3,3]],[1.8,[0,-1,3.2]],[1.95,[0,.4,-1]],[2.1,[0,1,4]],[2.35,[0,.4,.8]],[2.55,[0,-.3,-.5]],[2.8,zero]]))
 attack('core','rotation',flow(2.8,[[0,zero],[.45,[-6,0,-4]],[1.4,[-9,0,-7]],[1.8,[-8,0,-5]],[1.95,[7,0,2]],[2.1,[-11,0,0]],[2.4,[3,0,.8]],[2.6,[-1,0,-.3]],[2.8,zero]]))
 // The flinch is additive. The base clip continues to advance under it.
 hit('core','position',flow(.6,[[0,zero],[.1,[.8,.6,3.2]],[.2,[.5,.3,2]],[.35,[-.25,-.2,-.55]],[.5,[0,.08,.12]],[.6,zero]]))
 hit('core','rotation',flow(.6,[[0,zero],[.1,[-10,7,-8]],[.2,[-7,5,-5]],[.35,[2.5,-2.5,3]],[.5,[-.8,.8,-.8]],[.6,zero]]))
 // Tip away first, fall onto one side, rock once and sink.
 fall('core','rotation',flow(2.4,[[0,zero],[.4,[0,0,-8]],[.85,[0,0,22]],[1.3,[0,0,92]],[1.5,[0,0,84]],[1.7,[0,0,90]],[2.4,[0,0,90]]]))
 fall('core','position',flow(2.4,[[0,zero],[.4,[0,1,0]],[.85,[0,-2,0]],[1.35,[0,-9,0]],[1.5,[0,-8.4,0]],[1.7,[0,-15,0]],[2.05,[0,-32,0]],[2.4,[0,-32,0]]]))
 for(const [i,[x,y,z]] of moons.entries()){
  const b='satellite_'+i,s=sign(x),h=sign(y),{X,Y,p,lag,tilt}=own[i]
  const from=([a,b,c])=>[a-x,b-y,c-z],wide=[.2,0,0,1.1][i]
  // Hovering, each one draws a slow figure of eight and repeats the breath of the core later.
  const hover=t=>[s*(X+.8*sin(t+p)),h*(Y+.7*sin(2*t+p))+.8*breath(t,lag),z+2*cos(t+p)]
  const sway=t=>[6*sin(t+p+1),s*5+8*sin(t+p),tilt+4*sin(2*t+p)]
  idle(b,'position',wave(t=>from(hover(t))))
  idle(b,'rotation',wave(sway))
  const home=hover(0),still=sway(0)
  // Flying, the four string out behind the shell at different distances.
  const wake=[6,9,12,7][i]
  glide(b,'position',stream(t=>from([s*(X+[.7,.5,1.2,.4][i]+.7*sin(t+p)),h*(Y-1)+.9*surge(t,lag+.5)+.6*sin(t+p),wake+1.6*cos(t+p)])))
  glide(b,'rotation',stream(t=>[8+6*sin(t+p),s*16+5*cos(t+p),h*s*8+tilt+5*sin(t+p+.8)]))
  // Nest each satellite inside the opaque core until the portal has closed.
  const go=h>0?1.3:1.45,late=[0,.05,.05,0][i]
  const out=curve([[go,zero],[go+.1,[s*5,h*1.5,0]],[go+.25+late,[s*17,h*5,z*.4]],[go+.45+late,[s*19,h*11,z*.9]],[go+.65+late,[s*(X-.3),h*(Y+.8),z]],[2.4,home]])
  summon(b,'position',frames(2.4,t=>{const [dx,dy,dz]=out(t),up=t<go?rise(t)[1]:0;return from([dx,dy+up,dz])}))
  summon(b,'rotation',flow(2.4,[[0,zero],[go+.1,zero],[go+.4+late,[h*10,s*34,s*h*26]],[go+.7+late,[-h*3,-s*6,-s*h*6]],[2.4,still]]))
  // Charging, they lean in around the orb and wind it up. The shot throws them out and back.
  const drag=[0,.08,.12,.05][i],twist=[1,.8,.9,.5][i],late2=t=>max(0,t-drag*sin(PI*t/2.8))
  const ring=curve([[0,[X,Y,z]],[.3,[X+1.5,h>0?Y+.6:Y-.4,z*.5+1]],[.6,[X+.3,Y,-7]],[1,[13.4+wide,12.4,-15.5]],[1.4,[12.8+wide,11.8,-17.5]],[1.85,[13.8+wide,12.9,-18.5]],[1.95,[15.9+wide,13.2,-17]],[2.2,[18.6,h>0?13.4:Y-.5,z*.5-1]],[2.5,[X-.1,Y+.2,z+2]],[2.8,[X,Y,z]]])
  const turn=curve([[0,[0]],[.4,[-7]],[1.2,[4]],[1.85,[15]],[2.1,[6]],[2.5,[-3]],[2.8,[0]]])
  const offset=from(home).map((v,c)=>v+[x,y,z][c]-[s*X,h*Y,z][c])
  attack(b,'position',frames(2.8,t=>{
   const u=late2(t),[rx,r,rz]=ring(u),ry=h<0?min(r,12.6):r,k=cos(PI*min(1,u/.5)/2)**2+ease(u,2.3,2.8)
   const base=atan2(h*ry,s*rx),[px,py]=square(base+twist*turn(u)[0]*PI/180,rx,ry),[qx,qy]=square(base,rx,ry)
   // The lower pair never dips below the ground it hovers over.
   const height=h*ry+py-qy+offset[1]*k
   return from([s*rx+px-qx+offset[0]*k,h<0?max(height,-12.5):height,rz+offset[2]*k])
  }))
  attack(b,'rotation',frames(2.8,t=>curve([[0,still],[.35,[-h*6,-s*10,h*s*14]],[1,[h*14,s*22,0]],[1.85,[h>0?20:-12,s*28,h*s*4]],[2.1,[h>0?-18:10,-s*30,h>0?-s*22:s*12]],[2.4,[h*5,s*12,s*h*6]],[2.8,still]])(late2(t))))
  // A blow shoves the near side first.
  const d=[.05,.05,.1,.1][i],shove=[1,.8,.9,1.2][i]
  hit(b,'position',flow(.6,[[0,zero],[d,zero],[d+.1,[s*2.6*shove,h>0?.8*shove:.3,2.8]],[d+.2,[s*1.7*shove,h>0?.5*shove:.2,1.8]],[.5,[-s*.15,0,-.3]],[.6,zero]]))
  hit(b,'rotation',flow(.6,[[0,zero],[d,zero],[d+.1,[h*12,s*16,-s*h*15]],[.4,[-h*3,-s*5,s*h*5]],[.6,zero]]))
  // Each one loses suspension at its own time, drops, bounces and slips through the rift.
  const land=[1.35,1.45,1.1,1.2][i],side=sign(z),start=[.55,.6,.45,.55][i],top=home[1]+18
  const height=t=>{
   const slack=1.2*ease(t,0,.35)-.6*ease(t,.35,start)
   if(t<start)return top+slack
   if(t<land)return top+.6-(top+.6-4.3)*((t-start)/(land-start))**2
   const n=t-land
   if(n<.25)return 4.3+(h>0?2.6:1.5)*(1-((n-.125)/.125)**2)
   return 4.3-14*max(0,min(1,(t-land-.3)/(1.98-land-.3)))**2
  }
  const slide=t=>ease(t,.1,land)
  fall(b,'position',frames(2.4,t=>[s*[17.9,17.6,17.4,18][i]*slide(t)+home[0]*(1-slide(t))-x,height(t)-18-y,side*9.5*slide(t)+home[2]*(1-slide(t))-z]))
  const roll=s*h*(h>0?180:90)
  fall(b,'rotation',frames(2.4,t=>{
   const f=max(0,min(1,(t-start)/(land-start)))**1.4,n=t-land,rock=n>0&&n<.25?s*h*7*sin(PI*n/.25):0
   return [still[0]*(1-f),still[1]*(1-f)+(i%2?14:-9)*f,still[2]*(1-f)+roll*f+rock]
  }))
 }
 // Hide the bolt while resetting its position. Grow only at the muzzle.
 scale(idle,'bolt',[[0,0],[4,0]])
 scale(fall,'bolt',[[0,0],[durations.death,0]])
 attack('bolt','position',[[0,[0,0,-11]],[.45,[0,-1,-11]],[1,[0,-1,-14]],[1.7,[0,0,-17]],[1.95,[0,0,-18]],[2.05,[0,0,-24]],[2.35,[0,-2,-46]],[2.45,[0,-2,-52]],[2.8,[0,0,-11]]])
 scale(attack,'bolt',[[0,0],[.45,0],[.55,.12],[.85,.37],[1.2,.78],[1.55,1.22],[1.8,1.58],[1.95,1.75],[2.05,1.55],[2.35,1.15],[2.45,0],[2.8,0]])
 attack('bolt','rotation',[[0,zero],[.45,zero],[1.95,[35,45,225]],[2.45,[115,135,450]],[2.8,zero]])
}
