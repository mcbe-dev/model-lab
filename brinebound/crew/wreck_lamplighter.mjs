import {corners} from '../../_build/depth.mjs'
import {ramp,fade,wave,bump,shudder,bone} from './curves.mjs'
import {plant,stand,stride,speed} from './gait.mjs'

const {sin,cos,asin,atan2,hypot,exp,PI}=Math,deg=180/PI

export const finishes={
 // Heavy canvas: long soft creases that run on across the cubes and a stitched seam down each side.
 suit:({x,y,W,H,side,at:[X,Y,Z]})=>{
  if(side[0]==='x'&&x===W>>1&&H>3)return ['seal',y%2?3:2]
  const fold=sin(Y*.95+Math.abs(X)*.5+sin(Z*.6)*.8)
  return ['seal',fold<-.72?2:fold>.93?4:3]
 },
 // Leather patch with a dashed row of thread inside its edge.
 patch:({x,y,W,H})=>(x===1||x===W-2)!==(y===1||y===H-2)&&(x+y)%2&&x&&y&&x<W-1&&y<H-1?['pearl',2,true]:['oak',2],
 leather:({y,H,side,wave})=>side!=='top'&&side!=='bottom'&&H>3&&y===H-2?['oak',0]:['oak',wave>1.1?3:wave<-1.2?1:2],
 glove:({x,W,side,wave})=>side==='front'&&x%2&&x<W-1?['oak',0]:['oak',wave>1.1?3:2],
 lead:({wave})=>['foam',wave>1.2?2:wave<-1.3?0:1],
 // Copper dome under verdigris: one riveted seam and bare metal where the green has rubbed off.
 dome:({x,y,H,side,wave})=>{
  if(side!=='top'&&side!=='bottom'&&H>8&&y===2)return x%3===1?['bronze',4,true]:['reef',0,true]
  return wave<-1.62?['bronze',2]:['reef',wave>.95?3:wave<-1.1?1:2]
 },
 // Cast bronze with a bolt every fourth texel along its rim.
 bolted:({x,y,W,H,side,wave})=>W>5&&x%4===1&&(H<3||side==='front'||side==='back')&&y===H-1?['gold',4,true]:['bronze',wave>1.2?3:wave<-1.2?1:2],
 tank:({x,y,H,side,wave})=>side!=='top'&&side!=='bottom'&&(y===2||y===H-3)?['dark',x%3?2:3]:wave<-1.4?['reef',2]:['bronze',wave>1?3:wave<-.98?1:2],
 belt:({x,y,H})=>y===H>>1&&x%3===1?['gold',1,true]:['oak',1],
 rope:({x,y})=>['pearl',[1,2,4,3][(x+y)%4],true],
 rib:({x,y,W,H})=>y%3===1?['gold',x?3:4,true]:['bronze',2],
 // Pressure gauge: a pale face with a needle in the red.
 dial:({x,y,side})=>side!=='back'?['dark',2]:x===1&&y===1||x===2&&y===0?['dark',1,true]:['pearl',x===0&&y===2?2:4,true],
 hose:({x,y,W,H})=>['dark',(W>H?x:y)%2?4:2],
 sash:({x,wave})=>['rose',x%3===1?1:wave>.9?3:2],
 hem:({x,y,H})=>y===H-2?['gold',2]:['rose',x%3===1?1:2]
}

export function model({start,joint,box,line,port,lamp,sides,tag,rad}){
 start('wreck_lamplighter','signal','A small, tired diver under an enormous brass helmet swings a caged lamp high beside it to signal the crew. The rope across the chest and the torn red sash mark the old salvage guild.',60,22.5,1.1,2.7,'#795038',.46,.19,true)
 // A cube that runs from one point down to another, so bent limbs stay whole.
 const limb=(paint,a,b,w,d,over=0)=>{
  const v=b.map((n,i)=>n-a[i]),L=hypot(...v)
  box(paint,...a.map((n,i)=>n+v[i]/2),w,Math.round(L)+over,d,atan2(v[0],-v[1])/rad,asin(-v[2]/L)/rad)
 }
 // Hips and belt
 box('suit',0,15,.5,10,4,7)
 box('belt',0,17.8,.5,11,2,8)
 box('gold',-1,17.8,-3.9,4,3,1)
 box('dark',-1,17.8,-4.4,2,1,1)
 joint('torso',[0,18.5,.5],'body')
 box('suit',0,20,.5,9,3,7)
 box('suit',0,23.6,.3,11,6,8,0,-5)
 // Corselet: a bolted yoke over the shoulders
 box('bolted',0,26.6,.2,13,2,10)
 for(const s of sides)box('bolted',s*7.3,25.9,.4,4,2,8,-s*20)
 // Lead chest plate under the guild rope, which runs from the free shoulder to the hip below the lamp
 box('lead',0,22.7,-4.3,8,6,2)
 for(const s of sides)box('dark',s*2.5,25.4,-4.8,1,2,1)
 line('rope',-5,19.4,5,25,-5.7,2,2)
 box('rope',-5,19.5,-5.5,3,3,3,15)
 box('rope',-7,18.4,-5.8,1,3,1,-40)
 // Air tank on a back frame
 box('oak',0,22,5,7,8,1)
 box('tank',0,21,8,7,11,5)
 box('tank',0,21,8,9,9,3)
 box('bronze',0,26.9,8,4,1,3)
 box('gold',0,27.9,8.4,2,2,2)
 box('bronze',0,22,10.6,5,5,1)
 box('dial',0,22,11.1,3,3,1)
 joint('hose',[2,27.9,8.6],'torso')
 for(const [a,b] of [[[1.5,28,8.6],[6,29.2,10]],[[6,29.2,10],[9.4,32,9]],[[9.4,32,9],[8.2,36,6.6]]])limb('hose',a,b,2,2,1)
 joint('visor',[0,28,-.4],'torso')
 {
  const y=35,z=-.8
  box('bolted',0,y-7.2,z,14,2,14)
  box('dome',0,y,z,12,16,13)
  box('dome',0,y,z,16,11,12)
  box('dome',0,y,z,11,12,16)
  box('bronze',0,y+8.4,z,6,1,6)
  box('gold',0,y+9.2,z,2,1,2)
  for(const s of sides){
   box('bronze',s*8.3,y,z,2,8,8)
   box('dark',s*9.1,y,z,1,6,6)
   box('light',s*9.4,y,z,1,4,4)
   box('dark',s*9.7,y,z,1,1,5)
   box('dark',s*9.7,y,z,1,5,1)
  }
  port(0,y,z-8.4,6)
  // A riveted rib down the back and the exhaust valve beside it
  box('rib',0,y+.5,z+8.2,2,12,1)
  box('bronze',-4,y-2,z+8.3,4,4,1)
  box('dark',-4,y-2,z+8.9,2,2,1)
 }
 for(const s of sides){
  const t=tag(s),hip=[s*4,16,.5],knee=[s*4.6,10.5,-1.3],heel=[s*5,5,.5]
  joint('thigh_'+t,hip,'body')
  limb('suit',[hip[0],16.5,.5],knee,5,6,1)
  joint('shin_'+t,knee,'thigh_'+t)
  limb('suit',knee,heel,5,5,1)
  box('patch',knee[0],10.4,-3.4,4,4,2)
  joint('boot_'+t,heel,'shin_'+t)
  box('leather',s*5,4.4,.4,6,5,7)
  box('bronze',s*5,6.8,.4,7,1,8)
  box('leather',s*5,3,-3.6,6,3,4)
  box('bronze',s*5,2.7,-6,7,3,3)
  box('lead',s*5,1,-1.4,8,2,13)
  box('gold',s*5,4.8,-3.4,4,1,1)
 }
 // The lamp arm carries its forearm level so the lamp hangs clear of the boots. The other arm hangs tired.
 for(const s of sides){
  const t=tag(s),L=s<0,top=[s*7,25.4,.5],elbow=L?[-10.2,18.4,1]:[10,18,1.4],wrist=L?[-12,18,-6]:[11.4,12,-2]
  joint('arm_'+t,top,'torso')
  limb('suit',[s*7.4,26,.5],elbow,5,5,1)
  joint('fore_'+t,elbow,'arm_'+t)
  limb('suit',elbow,wrist,4,5,1)
  box('patch',elbow[0]+s*.6,elbow[1],elbow[2]+1.6,4,4,3)
  joint('glove_'+t,wrist,'fore_'+t)
  if(L){
   box('bronze',-11.9,18,-5.4,6,6,2)
   box('glove',-12.2,17.8,-8.8,5,5,5)
   box('glove',-9.7,18.4,-8.8,2,2,4)
  }else{
   box('bronze',11.3,12.4,-1.9,6,2,6)
   box('glove',11.6,9,-2.6,5,5,5)
   box('glove',9.4,9.2,-4,2,4,2)
  }
 }
 joint('lantern',[-12.2,15.4,-8.8],'glove_l')
 box('bronze',-12.2,14.8,-8.8,3,1,1)
 lamp(-12.2,9.6,-8.8)
 box('bronze',-12.2,12.8,-8.8,6,1,6)
 box('bronze',-12.2,6.4,-8.8,6,1,6)
 // A waist cloth knotted over the hip. The tail hangs in three lengths and ends in torn strips.
 joint('sash_a',[6,17.8,-3.6],'body')
 box('sash',6,17.6,-4.6,4,3,2,12)
 box('sash',6,14.4,-4.8,4,5,1)
 joint('sash_b',[6,12.2,-4.8],'sash_a')
 box('sash',6,10.4,-4.9,5,4,1)
 joint('sash_c',[6,8.6,-4.9],'sash_b')
 box('hem',4.6,7.2,-5,2,4,1)
 box('hem',6.4,7.8,-5.3,2,3,1)
 box('sash',7.8,8,-5,1,2,1)
 joint('hook',[-5.4,17.4,-4.4],'body')
 box('dark',-5.4,15.4,-4.8,1,4,1)
 box('bronze',-5.4,13.2,-5.4,1,1,3)
 box('bronze',-5.4,14.2,-6.4,1,1,1)
}

export const ticks={idle:80,walk:30,action:60,hit:9}
const legs=['l','r'].map((t,i)=>({joints:{['thigh_'+t]:'xz',['shin_'+t]:'x-'},foot:'boot_'+t,guess:{['thigh_'+t]:[8,0,0],['shin_'+t]:[-14,0,0]},at:i/2}))
const gait={reach:17,duty:.6,lift:3.4,toe:12,peel:28,shift:.4}
export const pace=speed(ticks.walk,gait)

// Rows of a rotation in degrees and back, with the signs motion keys use.
const matrix=v=>{
 const [a,b,c]=v.map(n=>n/deg),[sa,ca,sb,cb,sc,cc]=[sin(a),cos(a),sin(b),cos(b),sin(c),cos(c)]
 return [[cc*cb,cc*sb*sa-sc*ca,cc*sb*ca+sc*sa],[sc*cb,sc*sb*sa+cc*ca,sc*sb*ca-cc*sa],[-sb,cb*sa,cb*ca]]
}
const flip=m=>m.map((r,i)=>m.map(q=>q[i]))
const apply=(m,v)=>m.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2])
const plus=(a,b)=>a.map((v,i)=>v+b[i]),minus=(a,b)=>a.map((v,i)=>v-b[i]),scale=(v,n)=>v.map(a=>a*n)
const unit=v=>scale(v,1/(hypot(...v)||1)),level=(v,n)=>minus(v,scale(n,v[0]*n[0]+v[1]*n[1]+v[2]*n[2]))
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
// A frame whose first axis runs along a and whose second leans toward b.
const axes=(a,b)=>{const x=unit(a),y=unit(level(b,x));return flip([x,y,cross(x,y)])}
const times=(a,b)=>flip(flip(b).map(c=>apply(a,c)))
const angles=m=>[atan2(m[2][1],m[2][2]),asin(Math.max(-1,Math.min(1,-m[2][0]))),atan2(m[1][0],m[0][0])].map(v=>v*deg)
// Where a bone stands at key i, from the tracks written so far.
function stands(k,p,name,i){
 if(!name)return {m:matrix([0,0,0]),t:[0,0,0]}
 const b=bone(p,name),track=k.bones[name]??{},key=(i/20).toFixed(2),up=stands(k,p,b.parent,i)
 const [x,y,z]=track.rotation?.[key]??[0,0,0],move=track.position?.[key]??[0,0,0],m=matrix([-x,y,-z])
 const from=apply(m,b.pivot),t=apply(up.m,b.pivot.map((v,j)=>v+move[j]-from[j]))
 return {m:times(up.m,m),t:t.map((v,j)=>v+up.t[j])}
}
// Writes a joint's turns from matrices. Of the equal angles it keeps those nearest to the last key.
function write(k,name,turns){
 let last=[0,0,0]
 const keys=turns.map(m=>{
  const [x,y,z]=angles(m),near=v=>v.map((a,j)=>a-360*Math.round((a-last[j])/360)),far=v=>hypot(...v.map((a,j)=>a-last[j]))
  const [one,two]=[near([x,y,z]),near([x+180,180-y,z+180])]
  return last=far(one)<=far(two)?one:two
 })
 k(name,t=>keys[Math.round(t*k.ticks)])
}
const clip=(k,f)=>Array.from({length:k.ticks+1},(_,i)=>f(i/k.ticks,i))
// Turns a hanging part by its angles to the world, so gravity holds it upright however the arm turns. With a
// place, [x, height of its lowest corner, z], it leaves its hinge for that spot.
function hang(k,p,name,turn,place){
 const b=bone(p,name),points=b.cubes.flatMap(corners).map(c=>minus(c,b.pivot))
 const keys=clip(k,(t,i)=>{
  const {m,t:o}=stands(k,p,b.parent,i),r=turn(t),want=r[0].length?r:matrix(r),at=place?.(t)
  if(at)at[1]-=Math.min(...points.map(c=>apply(want,c)[1]))
  return {turn:times(flip(m),want),move:at&&minus(apply(flip(m),minus(at,o)),b.pivot)}
 })
 write(k,name,keys.map(q=>q.turn))
 if(place)k(name,t=>keys[Math.round(t*k.ticks)].move,'position')
}
// Puts a wrist on a spot in the world, a shift from its rest place, and bends the elbow toward the pole. Both
// joints keep their rest turn when the shift is zero and the pole is not given.
function grasp(k,p,s,shift,pole=()=>null){
 const [B,C,D]=['arm_','fore_','glove_'].map(n=>bone(p,n+s)),u=minus(C.pivot,B.pivot),f=minus(D.pivot,C.pivot),r=minus(D.pivot,B.pivot)
 const a=hypot(...u),b=hypot(...f),keys=clip(k,(t,i)=>{
  const {m,t:o}=stands(k,p,B.parent,i),move=k.bones['arm_'+s]?.position?.[(i/20).toFixed(2)]??[0,0,0]
  const from=plus(o,apply(m,plus(B.pivot,move))),way=minus(plus(D.pivot,shift(t)),from),d=Math.min(hypot(...way),a+b-.02),n=unit(way)
  const {to=[0,0,0],by=0}=pole(t)??{},out=unit(plus(scale(unit(level(u,unit(r))),1-by),scale(to,by))),bend=unit(level(out,n))
  const along=(a*a-b*b+d*d)/(2*d),elbow=plus(scale(n,along),scale(bend,Math.sqrt(Math.max(0,a*a-along*along))))
  const upper=times(axes(elbow,n),flip(axes(u,r))),lower=times(axes(minus(scale(n,d),elbow),n),flip(axes(f,r)))
  return [times(flip(m),upper),times(flip(upper),lower)]
 })
 write(k,'arm_'+s,keys.map(q=>q[0]))
 write(k,'fore_'+s,keys.map(q=>q[1]))
}
// How far a leg has raised its thigh, for cloth and tools that it pushes along.
const pushed=(k,leg)=>t=>Math.max(0,-k.bones['thigh_'+leg].rotation[(((t%1+1)%1*k.ticks|0)/20).toFixed(2)][0])

export const idle=(k,p)=>{
 // Two heavy breaths while the weight settles from one leg to the other and back.
 const breath=t=>.5-.5*cos(4*PI*t),lean=t=>wave(t),look=t=>26*ramp(t,.3,.42)*fade(t,.56,.66)-20*ramp(t,.68,.78)*fade(t,.86,.94)
 k('body',t=>[-1.2,2*wave(t-.05),2*lean(t)])
 k('body',t=>[-1.3*lean(t),-.7+.25*cos(4*PI*t),0],'position')
 stand(k,p,legs)
 k('torso',t=>[-2+3*breath(t),.12*look(t-.03),-2.6*lean(t-.04)])
 k('torso',t=>[0,.5*breath(t),0],'position')
 k('visor',t=>[2-3.4*breath(t-.05)-4*bump(t,.3,.62),look(t),1.4*lean(t-.1)])
 k('hose',t=>[1.5*breath(t-.1),.12*look(t),0])
 for(const s of [-1,1]){
  const n=s<0?'l':'r'
  k('arm_'+n,t=>[2-3*breath(t-.06),0,s*(1+3*breath(t-.04))+(s>0?2:0)])
  k('arm_'+n,t=>[0,.5*breath(t-.03),0],'position')
  k('fore_'+n,t=>[s<0?-3+3*breath(t-.12):2+3*breath(t-.14),0,0])
  k('glove_'+n,t=>[s<0?0:-3+4*breath(t-.2),0,0])
 }
 hang(k,p,'lantern',t=>[4*wave(2*t-.3),0,5*wave(t-.2)+2*wave(3*t)])
 k('sash_a',t=>[4+1.5*wave(2*t-.2),0,2*wave(t-.2)])
 k('sash_b',t=>[2+2.5*wave(2*t-.32),0,3*wave(t-.3)])
 k('sash_c',t=>[1+4*wave(2*t-.44),0,4*wave(t-.4)])
 k('hook',t=>[2+2*wave(2*t-.3),0,2*wave(t-.25)])
}

// A bump that shakes loose parts after each footfall. The boots land at 0 and .5.
const jolt=(t,late,rate=2,damp=6)=>{const u=((2*(t-late))%1+1)%1;return exp(-damp*u)*wave(rate*u)}

export const walk=(k,p)=>{
 const over=t=>wave(t-.04),swing=t=>cos(2*PI*t)
 k('body',t=>[-5-1.4*cos(4*PI*(t-.04)),-9*swing(t),4.5*over(t)])
 k('body',t=>[-1.9*over(t),-1.5-1.1*cos(4*PI*(t-.07))-.7*jolt(t,.01),0],'position')
 stride(k,p,legs,gait)
 k('torso',t=>[-4+2.5*jolt(t,.03),14*swing(t-.05),-2.4*over(t-.05)])
 k('visor',t=>[7-4*jolt(t,.05),-6*swing(t-.07),-3*over(t-.1)+2*jolt(t,.05)])
 k('hose',t=>[3*jolt(t,.08),0,0])
 k('arm_l',t=>[-1-12*swing(t-.07),0,-6+2*jolt(t,.04)])
 k('fore_l',t=>[13-5*swing(t-.12)+3*jolt(t,.05),0,0])
 k('glove_l',t=>[0,0,0])
 k('arm_r',t=>[4+22*swing(t-.07),0,9-2*jolt(t,.04)])
 k('fore_r',t=>[12+12*swing(t-.14),0,0])
 k('glove_r',t=>[6*swing(t-.2),0,0])
 hang(k,p,'lantern',t=>[10*swing(t-.2)+7*jolt(t,.05),0,6*wave(t-.15)])
 const lift=pushed(k,'r'),knee=pushed(k,'l')
 k('sash_a',t=>[4+lift(t)+5*jolt(t,.06),0,2*over(t-.1)])
 k('sash_b',t=>[-.4*lift(t-.06)+8*jolt(t,.09),0,3*over(t-.16)])
 k('sash_c',t=>[-.4*lift(t-.12)+12*jolt(t,.12),0,4*over(t-.22)])
 k('hook',t=>[4+knee(t)+8*jolt(t,.06),0,3*over(t-.12)])
}

export const ritual=(k,{p})=>{
 // Bend and wind up, throw the lamp overhead, swing it like a railway signal, then lower it.
 const dip=t=>ramp(t,0,.12)*fade(t,.13,.24),up=t=>ramp(t,.13,.3)*fade(t,.77,.95),hold=t=>ramp(t,.27,.36)*fade(t,.7,.8)
 // Two slow arcs. One is the hand at its outer end.
 const arc=t=>hold(t)*sin(4*PI*(t-.3)/.44),over=t=>bump(t,.26,.4),back=t=>bump(t,.88,1),wide=t=>bump(t,.12,.32)+bump(t,.76,.95)
 k('body',t=>[-7*dip(t)+3*up(t)-2*back(t),9*dip(t)-7*up(t),-4*up(t)-2.5*arc(t)])
 k('body',t=>[1.8*up(t)-1*arc(t),-2.2*dip(t)-.4*up(t)-1*back(t),0],'position')
 stand(k,p,legs)
 k('torso',t=>[-9*dip(t)+5*up(t)+2*over(t),10*dip(t)-6*up(t),-6*up(t)-3*arc(t-.02)])
 k('visor',t=>[-6*dip(t)+8*up(t-.03),6*dip(t)+26*up(t-.03)+7*arc(t-.04),4*up(t)])
 k('hose',t=>[2*up(t),3*up(t),0])
 k('arm_l',t=>[-2.4*up(t),1.4*up(t),0],'position')
 k('arm_r',t=>[1.6*up(t-.02),-.8*up(t-.02),0],'position')
 grasp(k,p,'l',t=>[-6*up(t)-4.5*arc(t)-5*wide(t)+1*dip(t),21.5*up(t)-.8*arc(t)**2+1*over(t)-3*dip(t),3*up(t)-4*wide(t)+5*dip(t)],t=>({to:[-.8,-.5,.9],by:up(t)}))
 // The wrist bends outward so the lamp hangs clear of the forearm.
 k('glove_l',t=>[-30*up(t),-40*up(t),0])
 k('arm_r',t=>[-10*dip(t)-14*up(t),0,8*dip(t)+36*up(t-.02)-5*arc(t-.05)])
 k('fore_r',t=>[14*up(t-.05)+6*dip(t),0,0])
 k('glove_r',t=>[8*up(t-.05),0,0])
 hang(k,p,'lantern',t=>[16*hold(t)-16*dip(t)+26*bump(t,.15,.34)-16*bump(t,.8,.98),0,-12*hold(t)-28*arc(t-.035)-18*bump(t,.22,.4)-14*bump(t,.76,.92)+8*bump(t,.88,1)])
 const lift=pushed(k,'r'),knee=pushed(k,'l')
 k('sash_a',t=>[lift(t)+4*dip(t)+8*bump(t,.16,.4),0,-5*up(t)-5*arc(t-.08)])
 k('sash_b',t=>[-.3*lift(t)+6*bump(t,.2,.46),0,-6*arc(t-.12)])
 k('sash_c',t=>[8*bump(t,.24,.52),0,-8*arc(t-.16)])
 k('hook',t=>[knee(t)+4*dip(t)+4*bump(t,.2,.4),0,6*up(t-.05)-4*arc(t-.1)])
}

export const hit=(k,p)=>{
 const blow=t=>ramp(t,0,.24)*fade(t,.3,.94),late=t=>bump(t,.12,.95),rock=t=>sin(3*PI*t)*(1-t)*ramp(t,0,.2)*fade(t,.8,.94)
 k('body',t=>[11*blow(t),-7*blow(t),4*blow(t)])
 k('body',t=>[1*blow(t),-1.6*blow(t),3.4*blow(t)],'position')
 stand(k,p,legs,(t,leg)=>leg.at?{}:{z:4.5*ramp(t,.02,.36)*fade(t,.6,.98),y:1.6*bump(t,.02,.38)+1.4*bump(t,.6,.98)})
 k('torso',t=>[9*blow(t-.04),-6*blow(t-.04),0])
 k('visor',t=>[-14*rock(t)+6*late(t),8*rock(t-.05),5*late(t)])
 k('hose',t=>[-6*late(t),0,0])
 k('arm_l',t=>[26*blow(t-.03),0,-20*blow(t-.05)])
 k('fore_l',t=>[14*late(t),0,0])
 k('glove_l',t=>[0,0,0])
 k('arm_r',t=>[24*blow(t-.03),0,28*blow(t-.05)])
 k('fore_r',t=>[24*late(t),0,0])
 k('glove_r',t=>[-12*late(t),0,0])
 hang(k,p,'lantern',t=>[24*rock(t-.06),0,-16*rock(t)])
 const lift=pushed(k,'r'),knee=pushed(k,'l')
 k('sash_a',t=>[lift(t)+12*late(t),0,0])
 k('sash_b',t=>[14*bump(t,.2,1),0,0])
 k('sash_c',t=>[16*bump(t,.28,1),0,0])
 k('hook',t=>[knee(t)+12*late(t),0,0])
}

export const death=[2.7,'The death clip lets the lamp slip from the hand, buckles the knees and topples the diver forward onto hands and helmet while the lamp rolls out of reach.',(k,p)=>{
 const sag=t=>ramp(t,.02,.2),kneel=t=>ramp(t,.16,.36),tip=t=>ramp(t,.52,.74)**1.3-.04*bump(t,.74,.86),lie=t=>ramp(t,.56,.78)
 // Once down, the whole body falls about the knees.
 const fall=t=>74*tip(t),arm=11.5,q=t=>fall(t)/deg
 k('body',t=>[-6*sag(t)*fade(t,.3,.5)+3*shudder(t,.2,4)+5*bump(t,.36,.54)-fall(t),0,3*bump(t,.1,.4)])
 k('body',t=>[0,-1*sag(t)-6.2*kneel(t)+3.5*bump(t,.16,.36)+2.2*lie(t)+arm*(cos(q(t))-1),3*kneel(t)-arm*sin(q(t))],'position')
 for(const leg of legs)plant(k,p,leg,t=>({x:(leg.at?2:-2)*ramp(t,.14,.3),z:28*ramp(t,.14,.36)-1.5*lie(t),y:-3.4*lie(t),pitch:-155*ramp(t,.14,.36)-3*lie(t)}))
 k('torso',t=>[-8*sag(t)*fade(t,.36,.5)+4*bump(t,.4,.54)-4*bump(t,.7,.9),0,0])
 k('visor',t=>[-12*sag(t)*fade(t,.4,.54)+10*bump(t,.4,.58)+4*lie(t),-46*ramp(t,.6,.84),0])
 k('hose',t=>[0,0,0])
 const reach=t=>ramp(t,.5,.72)
 grasp(k,p,'l',t=>[0,-8*ramp(t,.04,.18)-5.8*reach(t),4*ramp(t,.04,.18)-18*reach(t)])
 k('glove_l',t=>[-20*ramp(t,.05,.2)*fade(t,.5,.7),0,0])
 grasp(k,p,'r',t=>[3*reach(t),-2*sag(t)-4.4*reach(t),-1*sag(t)-17*reach(t)])
 k('glove_r',t=>[-12*sag(t)*fade(t,.5,.7),0,0])
 // The lamp drops upright, teeters, falls on its side and rolls ahead.
 const drop=t=>Math.min(1,Math.max(0,(t-.05)/.08))**2,over=t=>ramp(t,.17,.27),roll=t=>1-(1-ramp(t,.22,.86))**1.5
 hang(k,p,'lantern',t=>times(matrix([0,14*roll(t),0]),matrix([0,-290*roll(t),90*over(t)-5*bump(t,.12,.19)])),
  t=>[-12.2-8*over(t),5.9*(1-drop(t))+1.2*bump(t,.13,.19),-8.8-2*drop(t)-15*roll(t)])
 const lift=pushed(k,'r'),knee=pushed(k,'l'),flat=t=>fade(t,.56,.74)
 k('sash_a',t=>[lift(t)*flat(t),0,0])
 // The tail lies on the floor while he kneels and slides out to his side as he falls.
 k('sash_b',t=>[-.5*lift(t)*flat(t)+26*ramp(t,.24,.4)*fade(t,.52,.66)-4*lie(t),0,70*ramp(t,.46,.6)-15*ramp(t,.7,.86)])
 k('sash_c',t=>[-.3*lift(t)*flat(t)+50*ramp(t,.26,.42)*fade(t,.52,.66)-8*lie(t),0,20*bump(t,.46,.86)])
 k('hook',t=>[knee(t)*flat(t),0,0])
},.8]
