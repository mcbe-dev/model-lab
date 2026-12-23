import {clamp,ramp,fade,land,bump,spring,wave,shudder,bone} from './curves.mjs'
import {step,speed} from './gait.mjs'
import {corners} from '../../_build/depth.mjs'
const {sin,cos,atan2,asin,acos,hypot,min,max,round,floor,abs,PI}=Math,rad=PI/180
const plus=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k),minus=(a,b)=>plus(a,b,-1)
const apply=(m,v)=>m.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2])
const flip=m=>[0,1,2].map(i=>m.map(r=>r[i]))
const times=(a,b)=>flip(flip(b).map(c=>apply(a,c)))
// Rows of a rotation in degrees, about X, then Y, then Z, with the signs motion keys use.
function matrix([x,y,z]){
 const [sa,ca,sb,cb,sc,cc]=[x,y,z].flatMap(v=>[sin(v*rad),cos(v*rad)])
 return [[cc*cb,cc*sb*sa-sc*ca,cc*sb*ca+sc*sa],[sc*cb,sc*sb*sa+cc*ca,sc*sb*ca-cc*sa],[-sb,cb*sa,cb*ca]]
}
const angles=m=>[atan2(m[2][1],m[2][2]),asin(clamp(-m[2][0],-1,1)),atan2(m[1][0],m[0][0])].map(v=>v/rad)
// The way an arm part points: yaw 0 is ahead and turns toward -X, rise lifts the outer end.
const along=(yaw,rise)=>[-sin(yaw*rad)*cos(rise*rad),sin(rise*rad),-cos(yaw*rad)*cos(rise*rad)]
const facing=(yaw,rise,roll=0)=>times(matrix([rise,yaw,0]),matrix([0,0,roll]))

// Arms from the root out. A part gives its heading (0 ahead, 90 to the side, 180 behind), rise, length and
// thickness. The third part of a floor arm lies flat on the seabed.
const plans={
 front:[4.8,8.2,30,[[30,2,9,6],[30,-40,9,5],[44,0,6,4],[62,14,4.6,3],[78,62,4,2]]],
 side:[4.8,8.2,108,[[108,2,9,6],[108,-40,9,5],[99,0,6,4],[85,14,4.6,3],[70,62,4,2]]],
 back:[4.8,8.2,150,[[150,2,9,6],[150,-40,9,5],[136,0,6,4],[118,14,4.6,3],[104,62,4,2]]],
 hoist:[6,10.8,64,[[68,10,10,5],[84,62,11,5],[84,104,10,4],[84,48,7,3],[84,-6,8,3]]],
 turn:[6,10.8,64,[[68,4,11,5],[86,38,9,5],[86,104,8,4]]]
}
function trace(plan,s,name){
 const [r,y,at,parts]=plans[plan],joints=[[s*r*sin(at*rad),y,-r*cos(at*rad)]]
 parts.forEach(([yaw,rise,length])=>joints.push(plus(joints.at(-1),along(-s*yaw,rise),length)))
 return {plan,s,name,joints,bones:parts.map((_,i)=>name+'_'+(i+1)),parts:parts.map(([yaw,rise,length,t])=>({yaw:-s*yaw,rise,length,t}))}
}
const feet=['front','side','back'].flatMap(plan=>[-1,1].map(s=>trace(plan,s,plan+'_'+(s<0?'l':'r'))))
const hoist=trace('hoist',1,'hoist'),turn=trace('turn',-1,'turn')
// The key leans outward. on() finds a spot at u along its shaft and v across it.
const lean=14,palm=turn.joints.at(-1)
const on=(u,v=0)=>[palm[0]-u*sin(lean*rad)+v*cos(lean*rad),palm[1]+u*cos(lean*rad)+v*sin(lean*rad),palm[2]]

export function model({start,joint,box,line,helmet,sides}){
 start('abyssal_keymaster','unlock','Eight arms guard the floodgate. The port arm hoists an anchor while the starboard arm turns the gate key.',80,18,2.1,2.3,'#cb3253',.34,.3)
 // Suckers stand out from the underside of the raised arms, u px from the joint.
 const cup=({parts,joints},i,u,size)=>{
  const {yaw,rise,t}=parts[i],[x,y,z]=plus(plus(joints[i],along(yaw,rise),u),along(yaw,rise-90),t/2+.25)
  box('cup',x,y,z,size,1,size,0,rise,yaw)
 }
 function arm(a){
  a.parts.forEach(({yaw,rise,length,t},i)=>{
   const [x,y,z]=plus(a.joints[i],along(yaw,rise),length/2)
   joint(a.bones[i],a.joints[i],i?a.bones[i-1]:'body')
   box('hide',x,feet.includes(a)&&!rise?t/2:y,z,t,t,round(length)+2,0,rise,yaw)
   if(a===hoist&&(i===1||i===2))for(const u of [2.5,6,9.5].slice(0,4-i))cup(a,i,u,4-i)
   if(a===turn&&i)for(const u of [2.5,6])cup(a,i,u,4-i)
  })
 }
 for(const a of feet){
  arm(a)
  const {yaw,rise}=a.parts.at(-1),[x,y,z]=plus(a.joints.at(-1),along(yaw,rise+76),1.4)
  box('hide',x,y,z,2,2,4,0,rise+76,yaw)
 }
 joint('mantle',[0,9,0],'body')
 box('hide',0,6.5,0,13,8,13)
 box('skirt',0,10.5,0,22,3,14)
 box('skirt',0,10.5,0,14,3,22)
 box('skirt',0,10.5,0,18,3,18)
 box('skirt',0,12.5,0,18,2,12)
 box('skirt',0,12.5,0,12,2,18)
 // The web hangs between the arm roots.
 for(const [yaw,w] of [[0,9],[69,11],[-69,11],[129,7],[-129,7],[180,9]]){
  const [x,,z]=along(yaw,0)
  box('web',x*8.8,6.6,z*8.8,w,2,8,0,-64,yaw)
 }
 joint('helmet',[0,14,0],'body')
 box('bronze',0,14,0,18,2,14)
 box('bronze',0,14,0,14,2,18)
 helmet(26,10)
 // A gate valve feeds air in at the back.
 box('dark',0,26,10.4,9,9,1)
 box('bronze',0,26,11.5,4,4,3)
 for(let a=0;a<360;a+=45)box('rose',4*sin(a*rad),26+4*cos(a*rad),13.6,4,2,2,-a)
 for(const a of [0,90])box('gold',0,26,13.5,7,1,1,a)
 box('gold',0,26,14,2,2,2)
 for(const s of sides)for(const t of sides)box('gold',s*6,26+t*6,10,2,2,1)
 // Dark lids wait above the eyes and slide down to blink.
 joint('lids',[0,29.1,-12],'helmet')
 for(const s of sides)box('dark',s*3.84,29.1,-12.05,3,3,1)
 // anchor
 arm(hoist)
 const [hx,hy,hz]=hoist.joints.at(-1),X=hx-.6,Y=hy-8.4
 joint('chain',[X,hy,hz],'hoist_5')
 box('bronze',X,hy,hz,2,4,4)
 for(const s of sides)box('bronze',X+s,hy-3.8,hz,1,4,1)
 box('bronze',X,hy-5.4,hz,1,1,1)
 joint('anchor',[X,hy-5.5,hz],'chain')
 for(let a=0;a<360;a+=45)box('reef',X+2.4*sin(a*rad),Y+2.4*cos(a*rad),hz,2,1,2,-a)
 box('bronze',X,Y-4.5,hz,11,2,2)
 for(const s of sides)box('gold',X+s*6,Y-4.5,hz,2,3,3)
 box('reef',X,Y-8.5,hz,2,12,2)
 box('gold',X,Y-3.4,hz,3,1,3)
 box('reef',X,Y-14.5,hz,3,3,3,45)
 for(const s of sides){
  line('reef',X,Y-14.5,X+s*4,Y-13,hz,3)
  line('reef',X+s*4,Y-13,X+s*6.4,Y-9.2,hz,2)
  box('bronze',X+s*6,Y-9,hz,4,3,1,s*55)
 }
 // key
 arm(turn)
 joint('grip',palm,'turn_3')
 box('hide',...on(1),4,3,5,lean)
 joint('key',on(5.5),'grip')
 for(let a=0;a<360;a+=45)box('gold',...on(5.5+4*cos(a*rad),4*sin(a*rad)),4,2,3,lean-a)
 box('dark',...on(5.5),6,6,1,lean)
 box('light',...on(5.5),3,3,2,lean)
 box('gold',...on(14.5),2,12,2,lean)
 box('bronze',...on(10.5),4,2,4,lean)
 box('bronze',...on(13.5),3,1,3,lean)
 box('gold',...on(18,-2.5),3,6,2,lean)
 box('gold',...on(20,-5),2,2,2,lean)
 box('gold',...on(16,-5),2,2,2,lean)
}

// Soft blotches in two sizes, staggered so that no two rows line up.
const blotch=(x,y)=>{
 const row=floor(y/4),u=((x+row*3)%7+7)%7,v=((y%4)+4)%4
 return u<2&&v<2||u===4&&v===2
}
export const finishes={
 // Rose hide with darker blotches on top, a pale underside and a row of suckers along the lower edge.
 hide:({x,y,W,H,w,h,d,side,wave})=>{
  if(side==='bottom'){
   const u=W>4?(x-(W-4)/2+4)%3:x,v=y%3
   return W>3&&v<2&&u<2?['blush',u+v?5:1]:['blush',3]
  }
  if(side==='top')return ['rose',blotch(x,y)?1:2+(wave>.9?1:0)]
  if(side==='front'||side==='back')return y>=H-1&&H>1?['blush',3]:['rose',2]
  const pale=H>4?2:1
  if(y>=H-pale)return H>4&&y===H-2?x%3===1?['blush',5]:['blush',2]:['blush',x%3===1?4:3]
  return ['rose',blotch(x+2,y+1)?1:2]
 },
 // Fine folds run down the mantle and end in a pale hem.
 skirt:({x,y,W,H,side})=>{
  if(side==='bottom')return ['blush',2]
  if(side==='top')return ['rose',blotch(x,y)?1:2]
  return y===H-1?['blush',x%4===2?2:4]:['rose',x%4===2?1:2]
 },
 web:({x,y,W,H,side})=>{
  if(side==='bottom')return ['blush',2]
  if(side==='top')return y>=H-1?['blush',3]:['rose',x%3===1?1:2]
  return ['blush',3]
 },
 cup:({x,y,W,H,side})=>side==='bottom'?x>0&&x<W-1&&y>0&&y<H-1?['rose',0,true]:['blush',4]:['blush',3]
}

export const ticks={idle:72,walk:18,action:48,hit:10}
const gait={reach:10,duty:.58,lift:4}
export const pace=speed(ticks.walk,gait)
// Where a bone stands at key i, from the tracks written so far.
function frame(k,p,name,i){
 if(!name)return {m:matrix([0,0,0]),t:[0,0,0]}
 const {parent,pivot}=bone(p,name),{m,t}=frame(k,p,parent,i),track=k.bones[name]??{},key=(i/20).toFixed(2)
 const [x,y,z]=track.rotation?.[key]??[0,0,0],r=matrix([-x,y,-z]),move=track.position?.[key]??[0,0,0]
 return {m:times(m,r),t:plus(t,apply(m,minus(plus(pivot,move),apply(r,pivot))))}
}
const world=({m,t},v)=>plus(t,apply(m,v))
// Two sets of angles give every rotation. The one nearest to the last key keeps the tween short.
function near([x,y,z],last){
 const close=v=>v.map((a,i)=>a-360*round((a-last[i])/360)),far=v=>v.reduce((s,a,i)=>s+abs(a-last[i]),0)
 const [a,b]=[close([x,y,z]),close([x+180,180-y,z+180])]
 return far(b)<far(a)-1e-6?b:a
}
// Turns a bone to an angle of the world, or of a base bone, whatever carries it. at() also sets the place of its pivot.
function aim(k,p,name,to,{base,at}={}){
 const {parent,pivot}=bone(p,name)
 let last=[0,0,0]
 const keys=Array.from({length:k.ticks+1},(_,i)=>{
  const t=i/k.ticks,f=frame(k,p,parent,i),back=flip(f.m),goal=to(t,i)
  last=near(angles(times(back,base?times(frame(k,p,base,i).m,goal):goal)),last)
  return [last,at&&minus(apply(back,minus(at(t,i),f.t)),pivot)]
 })
 k(name,t=>keys[round(t*k.ticks)][0])
 if(at)k(name,t=>keys[round(t*k.ticks)][1],'position')
}
// Points each part along its heading and rise. A roll turns it about its own length.
const point=(k,p,{bones,parts},to,base)=>bones.forEach((name,i)=>aim(k,p,name,(t,n)=>{
 const [yaw,rise,roll]=to(t,n)[i]
 return times(facing(yaw,rise,roll),flip(facing(parts[i].yaw,parts[i].rise)))
},{base}))
// Raised arms ride on the body. Offsets add to the plan: heading toward the back, rise, roll.
const flex=(k,p,arm,to)=>point(k,p,arm,t=>{const o=to(t);return arm.parts.map(({yaw,rise},i)=>[yaw-arm.s*(o[i]?.[0]??0),rise+(o[i]?.[1]??0),o[i]?.[2]??0])},'body')
// Floor arms answer to the seabed. The first two parts bend so that the third keeps its spot whatever the body does.
// spot() gives the shift of that spot outward, up and back, and offsets for the last three parts.
const crawl=(k,p,spot)=>feet.forEach(arm=>{
 const {s,parts,joints}=arm,[a,b]=parts.map(v=>v.length)
 point(k,p,arm,(t,i)=>{
  const {x=0,y=0,z=0,curl=[]}=spot(t,arm)
  const from=world(frame(k,p,'body',i),joints[0]),goal=plus(joints[2],[s*x,y,z]),d=minus(goal,from)
  const flat=hypot(d[0],d[2]),span=min(hypot(flat,d[1]),a+b-.01),yaw=atan2(-d[0],-d[2])/rad
  const first=atan2(d[1],flat)/rad+acos((a*a+span*span-b*b)/(2*a*span))/rad,e=minus(goal,plus(from,along(yaw,first),a))
  return [[yaw,first],[yaw,atan2(e[1],hypot(e[0],e[2]))/rad],...[2,3,4].map(n=>{
   const [turn=0,rise=0,roll=0]=curl[n-2]??[]
   return [parts[n].yaw-s*turn,parts[n].rise+rise,roll]
  })]
 })
})
// The key points along a heading and rise and rolls about its shaft. At rest that is 90, 76 and 90.
const keyed=(yaw,rise,roll)=>times(times(facing(yaw,rise,roll),matrix([-90,0,0])),matrix([0,0,-lean]))
const blend=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
const mix=(a,b,k)=>a.map((v,i)=>blend(v,b[i],k))
// The chain and the anchor hang straight down and swing by these angles.
const hang=(k,p,link,load)=>{
 aim(k,p,'chain',t=>matrix(link(t)))
 aim(k,p,'anchor',t=>matrix(load(t)))
}
const lag={front_l:0,side_r:.17,back_l:.36,back_r:.52,side_l:.68,front_r:.83}

export const idle=(k,p)=>{
 const breath=t=>wave(t-.05),look=t=>ramp(t,.5,.58)*fade(t,.76,.88)
 k('body',t=>[0,.4*breath(t),0],'position')
 k('body',t=>[.7*wave(t-.2),0,.8*wave(t-.35)])
 k('mantle',t=>[0,0,0])
 k('mantle',t=>[1+.035*breath(t),1-.03*breath(t),1+.035*breath(t)],'scale')
 k('helmet',t=>[1.2*wave(t-.3)-3*look(t),20*look(t),1.5*wave(t-.45)+3*look(t)])
 const blink=t=>bump(t,.44,.5)+bump(t,.9,.96)
 k('lids',t=>[0,-3*blink(t),0],'position')
 crawl(k,p,(t,{name})=>{
  const c=d=>wave(t-lag[name]-d)
  return {curl:[[2*c(0),0],[12*c(.13),4+7*c(.13)],[22*c(.28),4+26*c(.28)]]}
 })
 flex(k,p,hoist,t=>[0,1,2,3,4].map(i=>[1.5*wave(t-.1-.08*i),[1,1.6,2.4,3,4][i]*wave(t-.12-.09*i)]))
 hang(k,p,t=>[2*wave(t-.5),0,3*wave(t-.55)],t=>[4*wave(t-.62),5*wave(t-.7),5.5*wave(t-.67)])
 flex(k,p,turn,t=>[0,1,2].map(i=>[2*wave(t-.3-.1*i),[1,2.5,4][i]*wave(t-.35-.1*i)]))
 const glint=t=>ramp(t,.1,.2)-ramp(t,.32,.46)+.18*bump(t,.46,.56)
 aim(k,p,'grip',t=>matrix([0,0,2*wave(t-.55)]),{base:'body'})
 k('key',t=>angles(times(times(matrix([0,0,lean]),matrix([0,-34*glint(t),0])),matrix([0,0,-lean]))))
}

export const walk=(k,p)=>{
 const start={front_l:0,side_r:.05,back_l:.1,front_r:.5,side_l:.55,back_r:.6}
 k('body',t=>[0,-.6+.3*wave(2*t-.1),-.9*wave(2*t-.05)],'position')
 k('body',t=>[-4+1.2*wave(2*t-.2),2.5*wave(t-.1),1.8*wave(t-.05)])
 k('mantle',t=>[0,0,0])
 k('mantle',t=>[1-.03*wave(2*t-.15),1+.03*wave(2*t-.15),1-.03*wave(2*t-.15)],'scale')
 k('helmet',t=>[3+1.6*wave(2*t-.4),-2.5*wave(t-.15),-2.6*wave(t-.2)])
 k('lids',t=>[0,0,0],'position')
 crawl(k,p,(t,{name,plan})=>{
  const u=((t-start[name])%1+1)%1,v=clamp((u-gait.duty)/(1-gait.duty)),{y,z}=step(t-start[name],gait)
  // In the air the tip trails, then uncurls ahead. On the floor it relaxes.
  const trail=y*(1-v),unroll=y*v,ease=d=>wave(t-start[name]-d)
  return {x:{front:-2.8,side:-1.2,back:-2}[plan],y,z:z+{front:2.4,side:-.2,back:-1.6}[plan],
   curl:[[0,-6*trail+4*unroll],[{front:-6,side:12,back:22}[plan]+8*ease(.1),-12*trail+6*unroll],[{front:-10,side:22,back:36}[plan]+14*ease(.2),-22*trail+4*unroll+12*ease(.25)]]}
 })
 flex(k,p,hoist,t=>[0,1,2,3,4].map(i=>[3+2*wave(t-.1*i),[1,1.5,2.5,3,4][i]*wave(2*t-.15-.1*i)]))
 hang(k,p,t=>[-6+3*wave(2*t-.4),0,2*wave(t-.3)],t=>[-9+5*wave(2*t-.55),4*wave(t-.5),4*wave(t-.45)])
 flex(k,p,turn,t=>[0,1,2].map(i=>[5+2*wave(t-.1*i),[1,2,3.5][i]*wave(2*t-.2-.12*i)]))
 aim(k,p,'grip',t=>matrix([5+4*wave(2*t-.5),0,2*wave(t-.4)]),{base:'body'})
 k('key',t=>[0,0,0])
}

export const ritual=(k,{p})=>{
 const draw=t=>ramp(t,.03,.2)*fade(t,.24,.31),push=t=>ramp(t,.24,.31)*fade(t,.74,.93)
 const first=t=>ramp(t,.37,.41)+.12*bump(t,.41,.46),second=t=>ramp(t,.49,.53)+.12*bump(t,.53,.59)
 const face=t=>ramp(t,.02,.16)*fade(t,.78,.96),heave=t=>ramp(t,.5,.6)*fade(t,.76,.96)+.14*bump(t,.6,.7)
 const out=t=>fade(t,.8,.97)*ramp(t,.04,.2)
 k('body',t=>[0,.3*draw(t)-.5*push(t)+1.1*heave(t),1.4*draw(t)-1.8*push(t)],'position')
 k('body',t=>[2*draw(t)-3*push(t)+2*heave(t),6*face(t),-2*draw(t)-3*push(t)+4*heave(t)])
 k('mantle',t=>[0,0,0])
 k('mantle',t=>{const s=.04*draw(t)-.05*heave(t);return [1+s,1-s,1+s]},'scale')
 k('helmet',t=>[-2*draw(t)-4*push(t)+4*heave(t),24*ramp(t,0,.12)*fade(t,.8,.98),5*face(t)-4*(first(t)+second(t))*fade(t,.76,.92)])
 k('lids',t=>[0,-1.4*ramp(t,.3,.36)*fade(t,.6,.68)-3*bump(t,.86,.93),0],'position')
 crawl(k,p,(t,{name})=>{
  const g=ramp(t-lag[name]*.05,.2,.32)*fade(t,.72,.92)
  return {curl:[[0,0],[-8*g,3*g],[-14*g,20*g-8*bump(t,.5,.64)]]}
 })
 const back=[[14,8],[30,10],[4,-8]],ahead=[[-16,8],[-54,4],[-74,-88]]
 flex(k,p,turn,t=>mix(mix([[0,0],[0,0],[0,0]],back,draw(t)),ahead,push(t)))
 aim(k,p,'grip',t=>keyed(...blend([90,76,90],[9,13,90],out(t))),{base:'body'})
 aim(k,p,'key',t=>{
  const roll=90*(1-ramp(t,.06,.2)*(1-.5*first(t)-.5*second(t)))
  return keyed(...blend([90,76],[9,13],out(t)),roll)
 },{base:'body'})
 flex(k,p,hoist,t=>[[4,16],[0,14],[0,-8],[0,-2],[0,10]].map(([a,b],i)=>[a*heave(t-.012*i),b*heave(t-.012*i)-3*bump(t,.4,.52)]))
 const sway=(t,d)=>12*(spring(t,.52+d,3.2,5)-ramp(t,.52+d,.66+d))*fade(t,.86,1)
 hang(k,p,t=>[.5*sway(t,0),0,sway(t,0)],t=>[.7*sway(t,.03),0,1.3*sway(t,.03)])
}

export const hit=(k,p)=>{
 const jolt=(t,a=0)=>bump(t,a,a+.55)-.25*bump(t,a+.5,1),blow=t=>ramp(t,0,.2)*fade(t,.25,.85)
 k('body',t=>[0,-1.6*blow(t),1.6*blow(t)],'position')
 k('body',t=>[6*blow(t),0,-5*blow(t)])
 k('mantle',t=>[0,0,0])
 k('mantle',t=>[1+.07*blow(t),1-.1*blow(t),1+.07*blow(t)],'scale')
 k('helmet',t=>[13*jolt(t),-6*jolt(t,.05),-9*jolt(t,.05)])
 k('helmet',t=>[0,-.8*blow(t),0],'position')
 k('lids',t=>[0,-3*ramp(t,0,.14)*fade(t,.45,.7),0],'position')
 crawl(k,p,t=>({x:-2.2*blow(t),curl:[[0,0],[-14*blow(t),16*blow(t)],[-22*jolt(t,.1),42*jolt(t,.1)]]}))
 flex(k,p,hoist,t=>[[0,4],[0,8],[0,12],[0,-10],[0,-20]].map(([a,b],i)=>[a,b*jolt(t,.05*i)]))
 hang(k,p,t=>[10*jolt(t,.12),0,8*jolt(t,.12)],t=>[14*jolt(t,.22),0,13*jolt(t,.22)])
 flex(k,p,turn,t=>[[6,6],[8,14],[0,16]].map(([a,b],i)=>[a*jolt(t,.05*i),b*jolt(t,.05*i)]))
 aim(k,p,'grip',t=>matrix([16*jolt(t,.2),0,-12*jolt(t,.2)]),{base:'body'})
 k('key',t=>[0,0,0])
}

// The tilt that lets a hanging anchor stand and then topple as its ring comes down, so it never cuts the floor.
function topple(k,p){
 const {pivot,cubes}=bone(p,'anchor'),all=cubes.flatMap(corners).map(c=>minus(c,pivot))
 const low=a=>min(...all.map(c=>apply(matrix([a,0,0]),c)[1]))
 return i=>{
  const ring=world(frame(k,p,'chain',i),pivot)[1]
  let a=0
  while(a<90&&ring+low(a)<0)a+=.25
  return a
 }
}

export const death=[2.6,'The death clip shudders through the mantle, lets the gate key slip to the floor, drops and topples the anchor and slumps the helmet onto the mantle while the arms go slack one after another.',(k,p)=>{
 const sink=t=>land(t,.34,.62,.76),quake=t=>shudder(t,.28,8)
 k('body',t=>[.5*quake(t),-2.4*ramp(t,.34,.62),0],'position')
 k('body',t=>[2*bump(t,0,.2),2*quake(t),2.5*quake(t)])
 k('mantle',t=>[0,0,0])
 k('mantle',t=>[1+.08*sink(t),1-.06*sink(t),1+.08*sink(t)],'scale')
 k('helmet',t=>[4*quake(t-.03)-8*land(t,.46,.7,.84),-14*ramp(t,.42,.72),-3*quake(t-.05)-20*land(t,.48,.74,.9)])
 k('helmet',t=>[-1.5*ramp(t,.5,.74),-1.2*ramp(t,.5,.74),0],'position')
 // The eyes flicker and go out.
 k('lids',t=>[0,-3*(bump(t,.04,.14)+.6*bump(t,.3,.4)+ramp(t,.6,.86)),0],'position')
 const order=['front_l','back_r','side_l','front_r','back_l','side_r']
 crawl(k,p,(t,{name,s})=>{
  const a=.34+.055*order.indexOf(name),g=land(t,a,a+.24,a+.36),q=quake(t-.02)
  return {x:1.2*ramp(t,a,a+.2),curl:[[6*g,0],[10*g,-24*g+5*q,50*s*g],[16*g,-68*ramp(t,a+.04,a+.3)+14*q,90*s*g]]}
 })
 // The anchor pulls its arm down first from the hand, then the whole arm follows.
 flex(k,p,hoist,t=>[[-16,-27.2],[-26,-75],[-8,-107],[-44,-48],[-74,4]].map(([a,b],i)=>[a*ramp(t,.26,.52),b*ramp(t,.38-.03*i,.66-.01*i)+[2,3,4,6,8][i]*quake(t-.03*i)]))
 aim(k,p,'chain',t=>matrix([-77*ramp(t,.48,.64),0,8*quake(t-.1)]))
 const tilt=topple(k,p)
 aim(k,p,'anchor',(t,i)=>matrix([tilt(i),-24*ramp(t,.46,.66),12*quake(t-.14)]))
 flex(k,p,turn,t=>[[-4,-22.4],[-2,-55],[34,-103]].map(([a,b],i)=>[a*ramp(t,.3,.6),b*ramp(t,.28+.04*i,.6+.03*i)+[2,4,6][i]*quake(t-.04*i)]))
 aim(k,p,'grip',t=>matrix([0,0,0]),{base:'turn_3'})
 // The key slides out of the slack grip, drops, bounces once and lies flat.
 const fall=t=>clamp((t-.24)/.18)**2,slip=t=>ramp(t,.2,.44)
 aim(k,p,'key',t=>keyed(...blend([90,76,90],[14,0,0],slip(t))),{at:t=>{
  const [x,y,z]=blend(on(5.5),[-28,1.5,-15],slip(t))
  return [x,on(5.5)[1]+(1.5-on(5.5)[1])*fall(t)+1.6*bump(t,.42,.52),z]
 }})
},.94]
