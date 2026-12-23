import {clamp,wave,ease,ramp,fade,land,bump,shudder} from './curves.mjs'

const {sin,cos,atan2,asin,hypot,abs,round,PI}=Math,rad=PI/180
// Everything hangs in rings around the bell. A part faces outward along its azimuth, leans out by a tilt and
// hangs straight down at zero, so the model and the clips share one set of angles.
const times=(a,b)=>a.map(r=>[0,1,2].map(j=>r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j]))
const flip=m=>[0,1,2].map(i=>m.map(r=>r[i]))
const about={
 x:v=>[[1,0,0],[0,cos(v*rad),-sin(v*rad)],[0,sin(v*rad),cos(v*rad)]],
 y:v=>[[cos(v*rad),0,sin(v*rad)],[0,1,0],[-sin(v*rad),0,cos(v*rad)]],
 z:v=>[[cos(v*rad),-sin(v*rad),0],[sin(v*rad),cos(v*rad),0],[0,0,1]]
}
const turn=(...parts)=>parts.map(([axis,v])=>about[axis](v)).reduce(times)
const angles=m=>[atan2(m[2][1],m[2][2]),asin(clamp(-m[2][0],-1,1)),atan2(m[1][0],m[0][0])].map(v=>v/rad)
// Swings a part of the ring outward and sideways from its rest pose.
const swing=(a,out,side=0,twist=0)=>turn(['y',a],['x',-out],['z',side],['y',twist-a])

const petals=[0,1,2,3,4,5].flatMap(i=>[{name:'petal'+i,i,a:i*60+30},{name:'skirt'+i,i,a:i*60,low:true}])
const chain=(name,i,a,r,y,bends,lengths)=>({i,a,r,y,parts:lengths.map((l,j)=>({name:name+i+'_'+j,l,bend:bends[j]}))})
const threads=[[8,7,6],[6,5],[7,6,5],[5,5],[8,7,5],[7,5],[7,6,6],[6,6]].map((l,i)=>chain('thread',i,i*45,6.4,24.2,l[2]?[15,1,-15]:[19,-8],l))
const arms=[0,1,2,3].map(i=>chain('arm',i,i*90+22.5,1.8,12.6,[9,-3],[5,5-i%2]))

export function model({start,joint,box}){
 start('rose_medusa','pulse','A rose that breathes light. Two tiers of petals fold over a lemon lantern, and each strong pulse closes the bloom, shoots it upward and draws its eight beaded filaments in under the bell.',47,19,.9,2.2,'#ff5084',.52,.12)
 const put=(paint,a,r,y,w,h,d,tilt=0,twist=0,inflate=0)=>{
  const [x,ry,z]=angles(turn(['y',a],['x',-tilt],['y',twist]))
  box(paint,r*sin(a*rad),y,r*cos(a*rad),w,h,d,z,x,ry,inflate)
 }
 // Hangs a plate from a point and returns the point at its lower end.
 const hang=(paint,a,[r,y],w,l,d,tilt,twist=0,inflate=0)=>{
  const s=sin(tilt*rad),c=cos(tilt*rad)
  put(paint,a,r+s*l/2,y-c*l/2,w,l,d,tilt,twist,inflate)
  return [r+s*l,y-c*l]
 }
 const at=(a,[r,y])=>[r*sin(a*rad),y,r*cos(a*rad)]
 joint('bell',[0,25,0],'body')
 box('bell',0,27,0,12,6,8)
 box('bell',0,27,0,8,6,12)
 box('bell',0,27,0,10,6,10)
 box('bell',0,31,0,10,2,7)
 box('bell',0,31,0,7,2,10)
 box('bell',0,32.5,0,8,1,5)
 box('bell',0,32.5,0,5,1,8)
 joint('bud',[0,33,0],'bell')
 box('heart',0,34.2,0,3,3,3)
 // Four leaves wind around the bud, each tucked behind the next.
 for(const i of [0,1,2,3])put('bud',i*90,2.4,34-i%2*.3,4,2,1,-24,18)
 for(const {name,a,low} of petals){
  const root=low?[5.6,26.3]:[4.8,30.8],kind=low?'skirt':'petal'
  joint(name,at(a,root),'bell')
  // The shoulder runs out from the bell, the cup drops from it and the pale rim curls away again.
  const edge=hang(kind+'_root',a,root,low?8:6,low?4:3,1,low?56:62,10)
  const [r,y]=hang(kind,a,[edge[0]-.3,edge[1]+.3],low?10:7,4,1,low?20:18,10)
  hang('curl',a,[r-.3,y+.2],low?8:5,2,1,low?72:72,10)
 }
 joint('core',[0,20,0],'body')
 for(const y of [22.5,13.8]){
  box('rib',0,y,0,7,1,5)
  box('rib',0,y,0,5,1,7)
 }
 box('rib',0,12.9,0,3,1,3)
 for(const x of [-1,1])for(const z of [-1,1])box('rib',x*2.8,18.2,z*2.8,1,8,1)
 joint('glow',[0,18,0],'core')
 box('light',0,18.1,0,3,7,3)
 box('light',0,18,0,5,5,5)
 for(const {i,a,r,y,parts} of arms){
  let end=[r,y]
  parts.forEach(({name,l,bend},j)=>{
   joint(name,at(a,end),j?parts[j-1].name:'body')
   // Short plates twisted against each other make the ruffle.
   const mid=hang('frill',a,end,j?2:3,3,1,bend,28)
   end=hang('frill',a,mid,j?2:3,l-3,1,bend,-28)
  })
 }
 for(const {i,a,r,y,parts} of threads){
  let end=[r,y]
  parts.forEach(({name,l,bend},j)=>{
   joint(name,at(a,end),j?parts[j-1].name:'body')
   if(j)put('gold',a,...end,1,1,1,bend,0,.1)
   end=hang(i%2?'stem':'thread',a,end,1,l,1,bend,0,-.12)
   if(j<parts.length-1)return
   if(i%2)hang('leaf',a,end,2,3,1,bend)
   else put('light',a,end[0],end[1]-.4,1,1,1,bend,0,.3)
  })
 }
}

// Petals run from a deep root to a pale rim. The bands bow and the veins fan out, so no line crosses another squarely.
const petal=(deep,fresh,from)=>({x,y,W,H,side})=>{
 if(side==='top'||side==='bottom')return [fresh,3,true]
 if(W===1)return [fresh,from?y>1?4:3:2,true]
 const off=abs(x-(W>>1)),vein=off===0&&y<H-1||off===(from?2:1)+y&&off<W/2
 // The inner side only catches the lantern near its rim.
 if(side==='front')return [deep,(from&&y>1?2:1)-(vein?1:0),true]
 const lit=y+off*.45,tone=from?2+(lit>1.4)+(lit>3.6):1+(lit>1.6)+(lit>3.4)
 return [fresh,vein?tone-1:tone,true]
}
export const finishes={
 petal:petal('pink','pink',2),
 petal_root:petal('rose','pink',0),
 skirt:petal('pink','pink',2),
 skirt_root:petal('rose','rose',0),
 curl:({x,y,W,side})=>side==='front'?['pink',x===(W>>1)?2:3,true]:side==='top'?['pink',4,true]:side==='bottom'||y===0?['pink',5,true]:['blush',x%4===1?5:4,true],
 // Eight soft bands run down the bell from the bud.
 bell:({x,y,W,H,side,at:[u,v,w]})=>{
  if(side==='bottom')return ['rose',(x+y)%4?1:0,true]
  const turnAt=((atan2(u,w)/PI*4)%1+1)%1,band=abs(turnAt-.5)<.2
  const freckle=(round(u*3)*7+round(w*3)*5+round(v)*11)%23===0
  if(freckle)return ['blush',4,true]
  return ['pink',(side==='top'?3:y===0?3:y>2?1:2)-(band?1:0)+(side==='top'&&!band&&hypot(u,w)<4?1:0),true]
 },
 heart:({side,x,y})=>['rose',side==='top'?(x+y)%2?1:2:1,true],
 bud:({x,y,W,side})=>side==='top'?['blush',4,true]:side==='front'?['rose',1,true]:['pink',y?(x===0||x===W-1?3:2):4,true],
 // The arms are pale at the ruffled hem and deep along the fold.
 frill:({x,y,W,side})=>W===1||side==='top'||side==='bottom'?['blush',y%2?3:4,true]:x?['pink',(y===2?1:2)+(x===1?1:0),true]:['blush',y===1?5:4,true],
 // Dull gold keeps the ribs apart from the flame behind them.
 rib:({x,y,W,H,side})=>['gold',side==='top'?W>1&&x%2?2:3:side==='bottom'?x%2:(W>H?x:y)%3===1?2:1,true],
 thread:({y,H})=>['blush',y%3===2?2:y>H/2?4:3,true],
 stem:({y})=>['pink',y%3===2?1:2+(y%3?1:0),true],
 leaf:({x,y,side})=>['reef',side==='bottom'?3:side==='top'?5:x%2?3:y===2?3:4,true]
}

// A part writes its angles in the order the clip plays, so each key picks the reading closest to the last one.
const pose=(k,name,f)=>{
 let last
 k(name,t=>{
  const [x,y,z]=angles(f(t))
  if(!last||!t)return last=[x,y,z]
  const near=v=>v.map((n,i)=>n+360*round((last[i]-n)/360)),far=v=>v.reduce((s,n,i)=>s+abs(n-last[i]),0)
  const a=near([x,y,z]),b=near([x+180,180-y,z+180])
  return last=far(a)<=far(b)?a:b
 })
}
// Follows a driver through water like a damped spring of the given rate in Hz. Chained, each follower lags more.
// A loop runs until it repeats itself.
const trail=(k,f,rate,damp=.55,loop=false)=>{
 const n=k.ticks*10,h=.005,w=2*PI*rate,out=[]
 let y=f(0),v=0
 for(let pass=loop?5:1;pass--;)for(let i=0;i<n;i++){
  out[i]=y
  v+=h*(w*w*(f(i/n)-y)-2*damp*w*v)
  y+=h*v
 }
 out[n]=loop?out[0]:y
 return t=>out[round((loop?((t%1)+1)%1:clamp(t))*n)]
}
// Eases through a list of [time, value] keys.
const through=keys=>t=>{
 const j=keys.findIndex(([at])=>at>=t)
 if(j<1)return keys.at(j<0?-1:0)[1]
 const [[a,x],[b,y]]=[keys[j-1],keys[j]]
 return x+(y-x)*ease((t-a)/(b-a))
}
// One swimming stroke from open to closed and back. The push takes the given share of the cycle.
const stroke=(u,push=.26)=>{
 u=((u%1)+1)%1
 return .5-.5*cos(PI*(u<push?u/push:1+(u-push)/(1-push)))
}
// Writes a chain of segments from their swings in the frame of the body: out(t,j) and side(t,j) per string, stream(t,j)
// and roll(t,j) as a common pitch and roll that let everything trail one way. root moves the first joint.
const string=(k,{a,parts},{out,side=()=>0,stream=()=>0,roll=()=>0,yaw=()=>0,root=()=>[0,0]})=>{
 const whole=(t,j)=>times(turn(['x',stream(t,j)],['z',roll(t,j)],['y',yaw(t,j)]),swing(a,out(t,j),side(t,j)))
 parts.forEach(({name},j)=>pose(k,name,t=>j?times(flip(whole(t,j-1)),whole(t,j)):whole(t,0)))
 k(parts[0].name,t=>{const [r,y]=root(t);return [r*sin(a*rad),y,r*cos(a*rad)]},'position')
}
const wide=.15,tall=.12
// The bell squeezes in and stretches up. Its petals ride along and the threads keep their place under the rim.
const squeeze=(k,c)=>k('bell',t=>[1-wide*c(t),1+tall*c(t),1-wide*c(t)],'scale')
const rim=c=>t=>[-6.4*wide*c(t),-.12*c(t)]
const flash=(k,f)=>k('glow',t=>[1+f(t),1+.5*f(t),1+f(t)],'scale')

export const ticks={idle:80,walk:32,action:42,hit:10}
export const idle=(k,p)=>{
 // Two shallow strokes of different strength, then a rest in which the bloom looks around.
 const c=t=>{const u=((t+.2)%1+1)%1;return u<.46?stroke(u/.46,.3):u<.9?.62*stroke((u-.46)/.44,.3):0}
 const go=f=>trail(k,f,1.6,.6,true),near=trail(k,c,2.6,.45,true),mid=go(c),far=go(mid),end=go(far),after=[mid,far,end]
 const look=t=>bump(((t%1)+1)%1,.6,.92)
 squeeze(k,t=>.62*c(t))
 k('body',t=>[1.6*wave(t-.15),7*wave(t),1.8*wave(t-.4)])
 k('body',t=>[.7*wave(t-.1),2.2*mid(t)-.8,.5*wave(t-.35)],'position')
 k('bell',t=>[-5*look(t),0,4*look(t-.03)])
 k('bud',t=>[0,16*near(t)-14*look(t-.04),0])
 k('core',t=>[-2.2*wave(t-.32)+2*look(t-.08),0,-2.4*wave(t-.55)])
 flash(k,t=>.1*near(t)+.12*look(t-.05))
 for(const {name,i,a,low} of petals)pose(k,name,t=>swing(a,(low?-9:-6)*near(t-(low?.03:0)-i*.006)+1.6*wave(t-i/6),0))
 for(const s of arms)string(k,s,{out:(t,j)=>1-5*after[j](t)+3*wave(t-s.i*.23-j*.16),side:(t,j)=>(5+4*j)*wave(t-s.i*.31-j*.18)})
 for(const s of threads)string(k,s,{root:rim(t=>.62*c(t)),
  out:(t,j)=>2-[6,8,10][j]*after[j](t)+[2,6,11][j]*wave(t-s.i*.37-j*.17),
  side:(t,j)=>[3,7,12][j]*wave(t-s.i*.29-j*.19)})
}
export const walk=(k,p)=>{
 const c=t=>stroke(t),go=(f,rate=2.2)=>trail(k,f,rate,.55,true),near=go(c,4),mid=go(c),far=go(mid),end=go(far),after=[mid,far,end]
 squeeze(k,c)
 k('body',t=>[-36-7*near(t),2.5*wave(t-.1),2*wave(t-.3)])
 k('body',t=>[0,1.6*mid(t)-.5,2-4*mid(t)],'position')
 k('bell',t=>[-4*c(t)+3*mid(t),0,0])
 k('bud',t=>[4*mid(t),20*near(t),0])
 k('core',t=>[-5+9*mid(t),0,2*wave(t-.45)])
 flash(k,t=>.16*near(t))
 for(const {name,i,a,low} of petals)pose(k,name,t=>swing(a,(low?6:4)-(low?17:11)*near(t-(low?.05:.01)-(i%3)*.012)))
 for(const s of arms)string(k,s,{out:(t,j)=>2-6*after[j](t),side:(t,j)=>5*wave(t-s.i*.27-j*.2),stream:(t,j)=>-6-7*j+[6,11][j]*(after[j](t)-.5)})
 for(const s of threads)string(k,s,{root:rim(c),
  out:(t,j)=>[7,9,10][j]-[16,20,24][j]*after[j](t)+[2,6,9][j]*Math.max(0,-cos(s.a*rad)),
  side:(t,j)=>[2,5,9][j]*wave(t-s.i*.37-j*.2),
  stream:(t,j)=>-[4,11,17][j]+[5,10,16][j]*(after[j](t)-.5)})
}
export const ritual=(k,{p})=>{
 // Inhale wide, slam shut, hold the closed bud, then a small second beat.
 const c=through([[0,0],[.24,-.85],[.29,-.85],[.38,1.2],[.5,1.05],[.62,-.2],[.7,.5],[.86,-.08],[1,0]])
 const calm=f=>t=>f(t)*fade(t,.84,1),near=calm(trail(k,c,4.5,.4)),mid=calm(trail(k,c,2.6,.5)),far=calm(trail(k,mid,2.6,.5)),end=calm(trail(k,far,2.6,.5)),after=[mid,far,end]
 squeeze(k,c)
 k('body',t=>[0,through([[0,0],[.28,-10],[.5,16],[.75,4],[1,0]])(t),0])
 k('body',t=>[0,through([[0,0],[.28,-1.8],[.48,5.6],[.62,4.2],[.74,4.6],[1,0]])(t),0],'position')
 k('bell',t=>[-3*near(t)*fade(t,.7,1),0,0])
 k('bud',t=>[0,40*near(t),0])
 k('core',t=>[0,-10*mid(t),0])
 flash(k,t=>.26*Math.max(0,near(t))-.1*bump(t,.05,.34))
 for(const {name,i,a,low} of petals)pose(k,name,t=>{const v=near(t-(low?.02:0)-i*.004);return swing(a,(v<0?low?-42:-34:low?-15:-11)*v)})
 for(const s of arms)string(k,s,{out:(t,j)=>[-7,-3][j]*after[j](t),side:(t,j)=>[4,9][j]*after[j](t)})
 for(const s of threads)string(k,s,{root:rim(c),out:(t,j)=>(s.parts[2]?[-17,-13,-17]:[-12,-6])[j]*after[j](t),side:(t,j)=>[0,8,13][j]*after[j](t)})
}
export const hit=(k,p)=>{
 const kick=through([[0,0],[.2,1],[.55,-.3],[.8,.08],[1,0]]),late=through([[0,0],[.1,0],[.4,1],[.75,-.22],[1,0]]),last=through([[0,0],[.15,0],[.55,1],[.85,-.12],[1,0]]),after=[kick,late,last]
 k('body',t=>[13*kick(t),-6*late(t),-13*kick(t)])
 k('body',t=>[-1.6*kick(t),-.6*kick(t),2.4*kick(t)],'position')
 k('bell',t=>[1-.14*kick(t),1+.06*kick(t),1-.08*kick(t)],'scale')
 k('bell',t=>[5*late(t),0,-8*kick(t)])
 k('bud',t=>[10*late(t),0,-14*late(t)])
 k('core',t=>[-9*late(t),0,9*late(t)])
 flash(k,t=>-.12*kick(t))
 // The side that takes the blow folds in and the far side flares.
 for(const {name,a,low} of petals)pose(k,name,t=>swing(a,(cos((a-140)*rad)>0?-1:1)*(low?12:11)*abs(cos((a-140)*rad))*(low?.6*kick(t)+.4*late(t):kick(t))))
 for(const s of arms)string(k,s,{out:()=>0,stream:(t,j)=>-[9,15][j]*after[j+1](t),roll:(t,j)=>-[9,17][j]*after[j+1](t)})
 for(const s of threads)string(k,s,{root:t=>[-1.6*Math.max(0,cos((s.a-140)*rad))*kick(t),0],out:()=>0,stream:(t,j)=>-[8,18,28][j]*after[j](t),roll:(t,j)=>-[6,20,34][j]*after[j](t)})
}
export const death=[2.4,'The death clip gives two weakening pulses before the bell loses its tension and sinks to the seabed, where the filaments splay flat and the billowing petals drop one after another over the lantern.',(k,p)=>{
 const c=through([[0,0],[.1,.8],[.2,-.15],[.29,.42],[.42,0],[1,0]])
 const near=trail(k,c,4,.45),mid=trail(k,c,2.4,.5),far=trail(k,mid,2.4,.5),end=trail(k,far,2.4,.5),after=[mid,far,end]
 const sink=t=>land(t,.3,.68,.84),slack=t=>ramp(t,.56,.86)
 k('bell',t=>[1-wide*c(t)+.08*slack(t),1+tall*c(t)-.04*slack(t),1-wide*c(t)+.08*slack(t)],'scale')
 k('body',t=>[0,14*ramp(t,.2,.9),0])
 k('body',t=>[0,2.4*mid(t)*fade(t,.3,.5)-22*sink(t),0],'position')
 k('bell',t=>[3*shudder(t,.4,4)-5*ramp(t,.62,.9),0,5*ramp(t,.62,.9)])
 k('bud',t=>[-16*ramp(t,.7,.96),20*near(t),14*ramp(t,.7,.96)])
 // The soft cage gives way with the bell, so the lantern stays hidden beneath it.
 k('core',t=>[1-.2*ramp(t,.42,.7),1-.42*ramp(t,.42,.7),1-.2*ramp(t,.42,.7)],'scale')
 k('core',t=>[0,9.6*ramp(t,.42,.7),0],'position')
 k('core',t=>[0,-8*ramp(t,.4,.8),0])
 flash(k,t=>.14*near(t)-.35*ramp(t,.6,.95))
 for(const {name,i,a,low} of petals){
  // The sinking bell billows its petals, then they drop one after another until they rest on the filaments.
  const from=(low?.58:.64)+(i*5%6)*.035
  pose(k,name,t=>swing(a,-(low?14:9)*near(t)+(low?46:32)*ramp(t,.36,.58)-(low?20-i%3*2:17-i%2*3)*land(t,from,from+.13,from+.2)))
 }
 // Flat on the floor every segment lies at a right angle to its rest, turned along the floor into a loose curl.
 const lie=(s,a0,b0,turnBy)=>string(k,s,{
  out:(t,j)=>-10*after[j](t)*fade(t,.3,.6)+(90-s.parts[j].bend)*ramp(t,a0+j*.05,b0+j*.06),
  yaw:(t,j)=>(s.i%2?-1:1)*turnBy[j]*ramp(t,a0+.1,b0+.12+j*.05),
  root:t=>[-.8*c(t)*fade(t,.3,.5),s.drop*ramp(t,a0,b0)]})
 for(const s of arms)lie({...s,drop:9.9},.4,.7,[10,45])
 for(const s of threads)lie({...s,drop:-1.7},.36,.68,[14,66,122])
},.62]
