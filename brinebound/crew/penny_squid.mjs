import {clamp,ramp,fade,land,bump,spring,shudder,wave} from './curves.mjs'
const {sin,cos,floor,abs,hypot,atan2,asin}=Math,rad=Math.PI/180
// A spot in the ring of arms: azimuth from the front toward -X, distance from the axis and height.
const out=(a,r,y)=>[-r*sin(a*rad),y,-r*cos(a*rad)]
// Arms 2 and 6 are the long feeding tentacles. Arm 6 carries the penny like a handbag.
const hand=i=>i%4===2

export function model({start,joint,box,sides}){
 start('penny_squid','jet','The smallest courier wears a patinated thimble for a helmet and delivers one penny at a time. Its striped arms fan out and tuck under the visor for a jet hop.',38,19,.66,1.5,'#65bc99')
 box('hollow',0,12.5,0,11,6,10)
 box('scalp',0,16.8,0,9,3,8)
 box('skin',0,9.4,0,8,2,8)
 joint('eyes',[0,12.4,-5],'body')
 for(const s of sides)box('eye',s*3,12.4,-4.76,4,5,1)
 joint('pupils',[0,12.4,-5.3],'eyes')
 for(const s of sides)box('pupil',s*3,12.4,-5,2,3,1)
 // The lids wait inside the rim and slide down over the eyes.
 joint('lids',[0,19.2,-5.4],'eyes')
 for(const s of sides)box('lid',s*3,17.2,-5.25,4,4,1)
 for(const s of sides){
  joint('fin_'+(s<0?'l':'r'),[s*4,12,3.6],'body')
  box('fin',s*5.6,12.2,5.2,4,1,4,s*6,0,s*-45)
  box('fin',s*7.7,12.5,7.3,2,1,2,s*6,0,s*-45)
 }
 joint('thimble',[0,15.6,0],'body')
 // Crossed boxes cut the corners of every tier round. The offsets keep their tops off one plane.
 const tier=(paint,y,h,...boxes)=>boxes.forEach(([w,d],i)=>box(paint,0,y+h/2+[0,-.25,.25][i],0,w,h,d))
 tier('rim',15.2,2,[15,11],[13,13],[11,15])
 tier('band',17.2,2,[13,9],[12,12],[9,13])
 tier('wall',19.2,6,[10,10],[12,8],[8,12])
 tier('dome',25.2,2,[9,7],[7,9])
 tier('dome',27.2,1,[6,5],[5,6])
 for(let i=0;i<8;i++){
  const a=i*45
  let r=4.4,y=9.2
  const seg=(paint,w,l,t,tilt)=>{
   const s=sin(tilt*rad),c=cos(tilt*rad)
   box(paint,...out(a,r+s*l/2,y-c*l/2),w,l,t,0,tilt,a)
   r+=s*(l-.6);y-=c*(l-.6)
  }
  joint('arm'+i,out(a,r,y),'body')
  if(hand(i))seg('ring0',2,5,2,100)
  else seg('ring0',3,4,3,28)
  joint('tip'+i,out(a,r,y),'arm'+i)
  if(hand(i)){
   seg('ring2',2,4,2,132)
   const [R,Y]=[r+.6,y]
   seg('leaf',1,2,2,158)
   seg('leaf',1,3,4,164)
   seg('leaf',1,2,2,172)
   if(i===6){
    joint('string',out(a,R,Y),'tip6')
    box('thread',...out(a,R,Y-1.4),1,3,1)
    joint('penny',out(a,R,Y-2.6),'string')
    box('penny',...out(a,R,Y-5.6),6,4,1,0,0,-25)
    box('penny',...out(a,R,Y-5.6),4,6,1,0,0,-25)
   }
  }else{
   seg('ring1',2,4,2,62)
   seg('ring2',2,3,2,102)
   seg('ring1',1,3,1,152)
  }
 }
}
const mod=(n,m)=>(n%m+m)%m,hash=(a,b)=>{const v=sin(a*12.9+b*78.2)*43758.5;return v-floor(v)}
const across=(side,at)=>floor(side==='front'||side==='back'?at[0]:at[2])
// Candy stripes along an arm. The pale underside carries a row of suckers.
const ring=phase=>({x,y,W,side})=>{
 if(side==='top'||side==='bottom')return ['rose',2,true]
 const stripe=mod(y+phase,3)===2
 if(side==='back')return stripe?['pearl',4,true]:['blush',W>2&&x===1||W===2&&x===y%2?1:3,true]
 const shade=x===0?1:x===W-1&&W>2?-1:0
 return stripe?['pearl',3+shade,true]:['rose',2+shade+(side==='front'?1:0),true]
}
const coin=['.44443.','4422213','4231124','4231123','4222123','.33321.']
export const finishes={
 // Darkness under the visor in front, the squid's own shaded skin behind it.
 hollow:({x,y,W,side,at})=>{
  const deep=side==='front'?9:side==='back'?-9:1.5-at[2]-y%2
  if(deep>0)return ['dark',y<2?0:1,true]
  return y?['blush',y===1?0:hash(floor(at[0]),floor(at[2])+y*3)>.84?0:y<3?1:2,true]:['rose',0,true]
 },
 scalp:({x,y,side,at})=>side==='bottom'?['rose',0]:['blush',hash(floor(at[0]),floor(at[1]+at[2]*3))>.86?0:2],
 skin:()=>['blush',2],
 fin:({x,y,W,H,side,at})=>side==='top'||side==='bottom'?[...abs(at[0])>8?['rose',3]:['blush',x%2?2:3],true]:['rose',2,true],
 eye:({x,y,W,H})=>(x===0||x===W-1)&&(y===0||y===H-1)?['dark',0,true]:['light',y===0?2:y===H-1?3:4,true],
 pupil:({x,y})=>x||y?['dark',0,true]:['light',5,true],
 // Closed lids are bright enough to read under the visor and end in one curved lash line.
 lid:({x,y,W,H,side})=>{
  const rim=x===0||x===W-1
  if(side!=='front')return ['blush',y%2?1:2,true]
  if(y===H-1)return rim?['dark',0,true]:['rose',0,true]
  return y===H-2&&rim?['rose',0,true]:['blush',y?3:2,true]
 },
 rim:({x,y,W,H,side,at})=>{
  if(side==='bottom')return hypot(at[0],at[2])>6.4?['bronze',1,true]:['dark',(x+y)%2,true]
  if(side==='top')return ['bronze',3]
  const worn=hash(across(side,at),4)
  return worn<.12?['reef',y?2:4,true]:['bronze',y?2:worn>.8?5:4,true]
 },
 band:({x,y,side,at})=>side==='top'?['bronze',2]:hash(across(side,at),side.length+y*7)>.88?['bronze',3-y,true]:['reef',y?2:4,true],
 // Every dimple is a dark texel with the light caught on its lower lip. Copper shows where the patina is worn.
 wall:({x,y,W,H,side,at})=>{
  const c=across(side,at),wear=hash(c*1.7+side.length,y)
  if(side==='top'||side==='bottom')return ['reef',2]
  const edge=x===0||x===W-1
  if(edge&&wear>.62)return ['bronze',x?2:3,true]
  if(mod(c+(y>>1)*2,4)===0)return ['reef',y%2?4:0,true]
  if(y===H-1&&wear>.7)return ['bronze',2,true]
  return ['reef',x===0?3:2,true]
 },
 dome:({x,y,W,H,side,at})=>{
  const c=across(side,at),wear=hash(floor(at[0])+9,floor(at[2]))
  if(side==='top')return hypot(at[0],at[2])>3.4?wear>.8?['bronze',3,true]:['reef',4,true]
   :[...mod(floor(at[0])+floor(at[2])*2,4)===0?['reef',1]:['reef',3],true]
  return mod(c+2,4)===0&&H>1?['reef',y?4:0,true]:['reef',y?2:3,true]
 },
 ring0:ring(0),ring1:ring(1),ring2:ring(2),
 // Leaf ends are pale inside with a sucker in the middle and a bright margin outside.
 leaf:({x,y,W,side})=>side==='back'?[...W>2&&x&&x<W-1&&y===1?['blush',1]:['pearl',3],true]:['rose',!x?4:x===W-1?2:3-y%2,true],
 thread:({y})=>['pearl',y%2?2:4,true],
 penny:({x,y,W,H,side})=>{
  if(side!=='front'&&side!=='back')return ['gold',side==='top'?4:1,true]
  const X=x-(W-6)/2,Y=y-(H-6)/2
  return ['gold',+(coin[Y][X]==='.'?3:coin[Y][X]),true]
 }
}

// The arms hang around a ring, so their turns are written as rotation vectors and converted to joint keys.
const about=v=>{
 const n=hypot(...v),[x,y,z]=v.map(a=>a/(n||1)),s=sin(n*rad),c=cos(n*rad),q=1-c
 return [[c+x*x*q,x*y*q-z*s,x*z*q+y*s],[y*x*q+z*s,c+y*y*q,y*z*q-x*s],[z*x*q-y*s,z*y*q+x*s,c+z*z*q]]
}
const dot=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j]))
const flip=A=>[0,1,2].map(j=>A.map(r=>r[j]))
const spun=([x,y,z])=>dot(about([0,0,z]),dot(about([0,y,0]),about([x,0,0])))
const keys=M=>[atan2(M[2][1],M[2][2]),asin(Math.max(-1,Math.min(1,-M[2][0]))),atan2(M[1][0],M[0][0])].map(v=>v/rad)
// Arm i turns by lift (the end rises outward), sway (sideways) and swirl (around the ring).
const turn=(i,[lift,sway=0,swirl=0])=>{
 const s=sin(i*45*rad),c=cos(i*45*rad)
 return about([c*lift-s*sway,swirl,-s*lift-c*sway])
}
// Writes body, arms and the penny. The string hangs plumb whatever carries it, turned only by swing.
const rig=(k,{body,arm,tip,swing=()=>[0,0,0],twist=()=>[0,0,0]})=>{
 k('body',body)
 for(let i=0;i<8;i++){
  k('arm'+i,t=>keys(turn(i,arm(i,t))))
  k('tip'+i,t=>keys(turn(i,tip(i,t))))
 }
 const carried=t=>dot(spun(body(t)),dot(turn(6,arm(6,t)),turn(6,tip(6,t))))
 k('string',t=>{const w=swing(t);return keys(dot(flip(carried(t)),w[0].length?w:about(w)))})
 k('penny',twist)
}
// The lid slides out of the rim and stretches the last bit.
const shut=(k,f)=>{
 k('lids',t=>[0,-4.3*f(t),0],'position')
 k('lids',t=>[1,1+.27*f(t),1],'scale')
}
// The fins duck when the thimble comes down on them and tuck in against the mantle.
const fins=(k,f,duck=()=>0,tuck=()=>0)=>{for(const s of [-1,1]){
 k('fin_'+(s<0?'l':'r'),t=>f(s,t))
 k('fin_'+(s<0?'l':'r'),t=>[-s*tuck(t,s),duck(t),-tuck(t,s)],'position')
}}
// Leans an arm toward the tail whatever side of the ring it grows on.
const trail=(i,b)=>[-b*cos(i*45*rad),b*sin(i*45*rad)]

export const ticks={idle:72,walk:28,jet:36,action:36,hit:10}

export const idle=(k,p)=>{
 // The pupils go first, the thimble follows, the body last. The free tentacle waves hello meanwhile.
 const look=(t,d=0)=>ramp(t,.44+d,.5+d)*fade(t,.74+d,.8+d)
 rig(k,{
  body:t=>[1.4*wave(2*t-.2),-9*look(t,.08),1.8*wave(t-.1)-2*look(t,.08)],
  arm:(i,t)=>hand(i)?[5*wave(t-.2-i/8)+(i===2?3*look(t,.05):0),3*wave(t-.3)]:[3+6*wave(2*t-i/8),3*wave(2*t-i/8-.3)],
  tip:(i,t)=>hand(i)?[7*wave(t-.36-i/8)+(i===2?look(t,.05)*(17*wave(6*t)-7):0),3*wave(t-.45)]:[5+11*wave(2*t-i/8-.17),3*wave(2*t-i/8-.42)],
  swing:t=>[7*wave(2*t-.4),0,5*wave(t-.3)],
  twist:t=>[5*wave(2*t-.55),14*wave(t-.1),0]
 })
 k('body',t=>[.4*wave(t-.15),.8*wave(2*t)+.3*wave(t-.2),0],'position')
 k('thimble',t=>[1.6*wave(2*t-.36),-5*look(t,.04),-8*look(t,.04)+1.2*wave(t-.25)])
 k('thimble',t=>[0,.25*wave(2*t-.08)+.25+.5*look(t,.04),0],'position')
 k('pupils',t=>[.8*look(t),.3*look(t),0],'position')
 shut(k,t=>bump(t,.26,.34)+bump(t,.75,.83))
 fins(k,(s,t)=>[0,0,s*(4+12*wave(4*t-(s<0?.08:0)))])
}

// Two jets per loop, the second one weaker. Each shape is zero where the jets join.
const pulse=(t,lag=0)=>{const q=mod(t-lag,1);return [mod(2*q,1),q<.5?1:.76]}
const flare=(t,lag)=>{const [u,a]=pulse(t,lag);return a*bump(u,0,.36)}
const push=(t,lag)=>{const [u,a]=pulse(t,lag);return a*ramp(u,.2,.4)*fade(u,.62,1)}
const surge=(t,lag)=>{const [u,a]=pulse(t,lag);return a*ramp(u,.26,.5)*fade(u,.52,1)}
export const walk=(k,p)=>{
 rig(k,{
  body:t=>[-9-13*surge(t)+5*flare(t),3*wave(t-.15),3.5*wave(t-.05)],
  arm:(i,t)=>{
   const f=flare(t),g=push(t)
   if(i===2)return [6*f-22*g,0,44*push(t,.02)]
   if(i===6)return [8*f+4*g,0,-14*push(t,.02)]
   const [lift,sway]=trail(i,8+30*g)
   return [lift+22*f-16*g,sway]
  },
  tip:(i,t)=>{
   const f=flare(t,.05),g=push(t,.05)
   if(i===2)return [10*f-44*g,0,20*g]
   if(i===6)return [8*f-6*g,0,-8*g]
   const [lift,sway]=trail(i,8+18*g)
   return [lift+20*f-34*g,sway]
  },
  swing:t=>[-8-24*surge(t,.05)+12*flare(t,.03),0,0],
  twist:t=>[-8*surge(t,.1),10*wave(t),0]
 })
 k('body',t=>[0,1.4+1.8*surge(t,.02)-.6*flare(t),1-2.8*surge(t)],'position')
 k('thimble',t=>[5+8*surge(t,.03)-5*flare(t,.04),0,-2.5*wave(t-.14)])
 k('thimble',t=>[0,.3-.5*push(t)+.6*flare(t,.02),0],'position')
 k('pupils',t=>[0,.4,0],'position')
 shut(k,t=>.28*surge(t,-.03))
 fins(k,(s,t)=>[0,-s*20*surge(t),s*(14*flare(t)-10*push(t))])
}

export const ritual=k=>{
 const squash=(t,d=0)=>ramp(t,d,.17+d)*fade(t,.2+d,.27+d)
 const fire=(t,d=0)=>ramp(t,.21+d,.29+d)*fade(t,.4+d,.53+d)
 const chute=(t,d=0)=>ramp(t,.4+d,.54+d)*fade(t,.74+d,.96+d/2)
 const stretch=t=>ramp(t,.21,.27)*fade(t,.33,.5)
 // Fast off the mark, slowing to a hang at the top, then a slow drift down.
 const rise=t=>(1-(1-clamp((t-.21)/.25))**2.6)*fade(t,.58,.97)
 const wobble=(t,d=0)=>bump(t,.46+d,.98)*wave(2.1*(t-.5-d))
 rig(k,{
  body:t=>[-3*squash(t)+5*fire(t),0,7*wobble(t)],
  arm:(i,t)=>hand(i)?[14*squash(t)-(i===2?70:34)*fire(t)+4*chute(t)+4*chute(t)*wave(3*t-i/8)]
   :[40*squash(t)-24*fire(t)+(i%7<2?36:44)*chute(t)+5*chute(t)*wave(4*t-i/8)],
  tip:(i,t)=>hand(i)?[14*squash(t,.03)-(i===2?56:0)*fire(t,.03)-8*chute(t,.03)+8*chute(t)*wave(3*t-i/8-.2)]
   :[16*squash(t,.03)-42*fire(t,.03)-26*chute(t,.03)+9*chute(t)*wave(4*t-i/8-.2)],
  swing:t=>[0,0,20*squash(t,.04)-8*fire(t,.05)+30*bump(t,.38,.6)-3*bump(t,.55,.76)+8*bump(t,.72,.92)],
  twist:t=>[0,36*bump(t,.4,.95)*wave(1.5*t),0]
 })
 // The stretch turns on the body's middle, so it also has to lift the streaming arms off the floor.
 k('body',t=>[0,-1.6*squash(t)+7*rise(t)+3.2*stretch(t),0],'position')
 k('body',t=>{const s=squash(t),l=stretch(t);return [1+.1*s-.08*l,1-.14*s+.12*l,1+.1*s-.08*l]},'scale')
 // The thimble is late: it presses down at take-off and leaves the head at the top.
 const lid=t=>-2.6*squash(t,.02)-.8*stretch(t)+2.4*bump(t,.4,.6)-.8*bump(t,.58,.68)+.8*bump(t,.66,.78)
 k('thimble',t=>[0,lid(t),0],'position')
 k('thimble',t=>[-4*bump(t,.4,.64),0,9*wobble(t,.05)])
 k('pupils',t=>[0,-.5*squash(t)+.8*ramp(t,.19,.25)*fade(t,.45,.55)-.8*chute(t,.03),0],'position')
 shut(k,t=>.35*squash(t)+bump(t,.8,.9))
 fins(k,(s,t)=>[0,0,s*(-6*squash(t)-24*fire(t)+chute(t)*(10+16*wave(7*t)))],t=>Math.min(0,lid(t)+.6),t=>1.6*squash(t))
}

export const hit=k=>{
 const shock=(t,d=0)=>ramp(t,d,.22+d)*fade(t,.4+d,.72+d),pop=(t,d=0)=>bump(t,.55+d,.98)
 rig(k,{
  body:t=>[13*shock(t)-4*pop(t),0,-7*shock(t)+2*pop(t)],
  arm:(i,t)=>hand(i)?[(i===2?-26:-12)*shock(t)+6*pop(t)]:[6*shock(t)+8*pop(t)],
  tip:(i,t)=>hand(i)?[(i===2?34:20)*shock(t,.04)-8*pop(t)]:[50*shock(t,.04)-14*pop(t)],
  swing:t=>[-22*shock(t,.08)+10*pop(t),0,8*shock(t,.08)]
 })
 const lid=t=>-3.6*shock(t)+1.5*pop(t)
 k('body',t=>[0,-.6*shock(t)+.9*pop(t),2.4*shock(t)],'position')
 k('thimble',t=>[0,lid(t),0],'position')
 k('thimble',t=>[-6*shock(t,.05)+4*pop(t),0,5*shock(t,.05)])
 shut(k,t=>shock(t))
 fins(k,(s,t)=>[0,0,s*(-14*shock(t)+16*pop(t))],t=>Math.min(0,lid(t)+.6),t=>2.2*shock(t))
}

// How each arm lies once the squid is on its side: lift, sway and swirl of the arm, then of its tip.
const limp=[[-13,-36,-25,-59,-28,-21],[-83,-21,-18,-54,-27,-10],[-85,-38,86,-52,-37,35],[-76,32,37,-33,14,19],[10,41,11,-60,18,-3],[39,34,-22,-12,17,-38],[-18,-19,4,2,-28,43],[19,-56,-7,-26,-1,24]]
export const death=[2.5,'The death clip sputters through half a jet, tips the squid over and rolls its thimble to a stop with the arms limp and the penny flat on the floor.',(k,p)=>{
 const fire=(t,d=0)=>bump(t,.06+d,.24+d)+.5*bump(t,.22+d,.34+d),fall=t=>land(t,.3,.6,.76),roll=(t,d=0)=>spring(t,.56+d,2.2,8)
 // The lower arms hit the floor first and the upper ones flop down over them.
 const flop=(i,t,d=0)=>{const a=.4+.02*[2,3,4,3,2,1,0,1][i]+d;return land(t,a,a+.24)}
 rig(k,{
  body:t=>[3*shudder(t,.34,9),16*roll(t),-98*fall(t)],
  arm:(i,t)=>{const q=flop(i,t);return [limp[i][0]*q-22*fire(t),limp[i][1]*q,limp[i][2]*q]},
  tip:(i,t)=>{const q=flop(i,t,.04);return [limp[i][3]*q-30*fire(t,.03),limp[i][4]*q,limp[i][5]*q]},
  swing:t=>{const q=ramp(t,.52,.7);return dot(about([0,-90*q,0]),about([90*q,0,0]))}
 })
 k('body',t=>[3*ramp(t,.3,.6),3.5*bump(t,.08,.4)-7.6*ramp(t,.32,.6),1.9*roll(t)],'position')
 k('thimble',t=>[0,-16*roll(t,.03),0])
 // The loose thimble slips a little off the head and sinks towards the floor.
 k('thimble',t=>[ramp(t,.52,.68),-1*fire(t)+1.4*ramp(t,.52,.66),0],'position')
 shut(k,t=>.35*bump(t,0,.2)+ramp(t,.5,.72))
 fins(k,(s,t)=>[0,0,-s*20*ramp(t,.4,.7)],()=>0,(t,s)=>(s>0?2.6:0)*ramp(t,.45,.65))
},.6]
