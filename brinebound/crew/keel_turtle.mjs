import {clamp,mul,ease,wave,ramp,fade,bump} from './curves.mjs'
import {stand,step,speed} from './gait.mjs'

const {sin,cos,atan2,asin,exp,hypot,round,floor,abs,PI}=Math,deg=PI/180
// The dinghy is drawn level and then propped up by the bow. Everything about it turns on the foot of the transom.
const prop=9,hinge=[0,2.4,15.5]
export function model({start,joint,use,box,sides}){
 start('keel_turtle','tuck','An old sea turtle wears an overturned dinghy as its shell. A brass keel runs down the spine and lamplit portholes glow on both flanks. When startled it tucks its head and flippers beneath the planks, drops the hull and peeks out from under the bow.',53,8,1.4,1.1,'#7c4a33',.62,.3,true)
 // The plastron lies on the floor. The hull above it stays hollow, so the turtle has somewhere to go.
 box('belly',0,1,1.5,13,2,11)
 box('belly',0,1,-6,10,2,4)
 box('belly',0,1,8.5,10,2,3)
 joint('shell',hinge,'body')
 // Heights count from the gunwale. A plank leans in by lean and faces outward by turn before the hull is propped.
 const hull=(paint,x,y,z,w,h,d,lean=0,turn=0)=>{
  const [a,b,c]=[prop,turn,lean].map(v=>v*deg)
  const r=[
   [cos(b),sin(b)*sin(c),sin(b)*cos(c)],
   [sin(a)*sin(b),cos(a)*cos(c)-sin(a)*cos(b)*sin(c),-cos(a)*sin(c)-sin(a)*cos(b)*cos(c)],
   [-cos(a)*sin(b),sin(a)*cos(c)+cos(a)*cos(b)*sin(c),-sin(a)*sin(c)+cos(a)*cos(b)*cos(c)]
  ]
  const Z=z-hinge[2]
  box(paint,x,hinge[1]+y*cos(a)-Z*sin(a),hinge[2]+y*sin(a)+Z*cos(a),w,h,d,
   atan2(r[1][0],r[0][0])/deg,atan2(r[2][1],r[2][2])/deg,asin(-r[2][0])/deg)
 }
 // One course of planks around the hull. The outline runs from the transom to the stem along its outer face.
 // Every other plank sits a hair higher, which keeps the faces apart where two ends lap.
 const course=(paint,y,h,t,lean,...points)=>{
  for(const s of sides)points.slice(1).forEach(([X,Z],i)=>{
   const [x,z]=points[i],l=hypot(X-x,Z-z),nx=(z-Z)/l,nz=(X-x)/l
   hull(paint,s*((x+X)/2-nx*t/2),y+i%2*.26,(z+Z)/2-nz*t/2,round(l)+1,h,t,lean,s*atan2(-nx,-nz)/deg)
  })
 }
 course('rail',.5,1,2,4,[9.9,15.5],[11.1,8],[11.1,-2],[7.9,-8],[0,-13.1])
 course('sheer',2.4,4,2,6,[9.2,15.5],[10.5,8],[10.5,-2],[7.4,-8],[0,-12.4])
 course('strake',5.4,3,2,8,[8,15.5],[9.2,8],[9.2,-1.5],[6.6,-7.5],[0,-11.3])
 course('strake2',7.8,3,2,10,[6.2,15.5],[7.2,8],[7.2,-1],[5,-6.2],[0,-9.5])
 hull('garboard',0,9.7,7,11,2,17)
 hull('garboard',0,9.4,-3.2,8,2,5)
 // Transom boards, a name board nobody can read any more and the stub of the rudder.
 for(const [y,h,w] of [[2.3,4,18],[5.4,3,16],[7.8,3,12],[9.4,2,10]])hull('stern',0,y,15.5,w,h,2)
 hull('board',0,7.4,16.8,10,3,1)
 hull('rudder',0,3.4,18,2,6,3)
 for(const y of [1.8,4.8])hull('brass',0,y,17,3,1,2)
 hull('keel',0,12,6.7,2,3,19)
 // Closes the wedge between the keel and the planks where the stem begins to curve down.
 hull('rudder',0,10.6,-3.6,1,2,5)
 for(const [y,z,Y,Z] of [[12.2,-2.4,9.8,-9],[10,-8.8,5.2,-12.3],[5.6,-12.1,.4,-13.6]])
  hull('keel',0,(y+Y)/2,(z+Z)/2,2,2,round(hypot(y-Y,z-Z))+1,-atan2(y-Y,z-Z)/deg)
 for(const s of sides){
  for(const z of [.5,8.5]){
   hull('brass',s*10.2,4,z,3,3,5)
   hull('brass',s*10.2,4,z,3,5,3)
   hull('lens',s*11.3,4,z,1,3,3)
  }
 }
 hull('patch',8.6,6.6,4.5,2,3,5,0,0)
 hull('patch',-3.4,11,2,4,1,5,0,12)
 for(const [x,y,z,w] of [[5.8,9.7,-2.4,2],[5.1,9.4,-4.4,1],[-7.8,7.3,11.6,2],[-6,9.7,9.6,2],[3.4,11.2,12.5,2],[4.4,11,10.6,1]])hull('barnacle',x,y,z,w,w,w)
 // Seaweed drapes over the planks. Only the tips below the gunwale swing.
 for(const [n,s,z] of [['l',1,4.5],['r',-1,4.5],['b',1,13.2]]){
  const x=z>8?10.1:11.1,y=2.4+(15.5-z)*sin(prop*deg)
  hull('weed',s*(x-.2),2.8,z,1,4,2,s*6)
  hull('weed',s*(x-1.4),5,z+.6,1,3,1,s*8)
  hull('weed',s*(x+.6),.9,z-.3,1,2,2)
  joint('weed_'+n,[s*(x+.3),y+.2,z],'shell')
  // The aft strand is cut short above the hind flipper.
  if(n==='b')box('weed',s*(x+.6),y-.2,z-.5,1,2,1)
  else{
   box('weed',s*(x+.3),y-.8,z-.8,1,2,1)
   box('weed',s*(x+.6),y-.4,z+.3,1,2,1)
  }
  use('shell')
 }
 joint('neck',[0,3.8,-4],'body')
 box('skin',0,3.9,-7,5,4,7)
 joint('nape',[0,4.2,-10],'neck')
 box('skin',0,4.4,-12.5,6,4,6)
 joint('head',[0,4.8,-14.3],'nape')
 box('hide',0,6.3,-18.4,8,5,7)
 box('crown',0,8.7,-18.2,6,2,5)
 box('beak',0,5.7,-23,6,3,2)
 box('beak',0,5.4,-24.4,4,3,1)
 box('hook',0,3.7,-24.8,2,1,1)
 joint('jaw',[0,4,-16.3],'head')
 box('jaw',0,3.1,-20.1,6,1,7)
 // The eyes sit on the corners of the skull and look forward and out from under heavy lids.
 for(const s of sides){
  joint('eye_'+(s<0?'r':'l'),[s*3.7,6.4,-21.4],'head')
  box('eye',s*3.7,6.4,-21.5,2,2,2)
  joint('lid_'+(s<0?'r':'l'),[s*3.8,8.5,-20.4],'head')
  box('brow',s*3.8,8.5,-20.8,3,2,4,-s*10)
 }
 for(const s of sides){
  const t=s<0?'r':'l'
  joint('arm_'+t,[s*6.5,2,-3.5],'body')
  box('fin',s*9.4,1.9,-4.5,7,2,4,0,0,s*20)
  joint('paddle_'+t,[s*12.3,1.3,-5.6],'arm_'+t)
  box('fin',s*14.6,1,-4.4,6,2,5,0,0,-s*26)
  box('fin',s*18.4,.8,-2.1,4,1,4,0,0,-s*34)
  box('fin',s*20.6,.5,-.2,3,1,3,0,0,-s*44)
  joint('hind_'+t,[s*5.5,1.5,12],'body')
  box('fin',s*8.2,.8,13.6,6,1,4,0,0,-s*34)
  box('fin',s*11.2,.5,15.8,3,1,3,0,0,-s*42)
 }
 joint('tail',[0,2,11.5],'body')
 box('skin',0,1.5,14,3,1,5)
 box('skin',0,1.2,17.5,1,1,3)
}

const noise=(a,b=0)=>{const v=sin(a*12.99+b*78.23)*43758.55;return v-floor(v)}
// Clinker planks: long grain, a butt joint with nails at both ends, a lit top edge and tar on the hidden faces.
const plank=(mat,base,chip=0)=>({x,y,W,H,side})=>{
 if(side==='back'||side==='bottom')return ['dark',noise(x>>1,y)>.6?1:0,true]
 if(side==='top')return [mat,base]
 if(side!=='front')return ['oak',2+(y+x)%2]
 if(H>2&&y===1&&(x===1||x===W-2))return ['bronze',4,true]
 if(noise(x>>1,y+W)<chip)return ['oak',y===H-1?1:3,true]
 const run=noise((x+3*y)>>2,y*7+W)
 return [mat,base+(run>.72?1:run<.24?-1:0)]
}
// Worn brass: a bright strip where hands and sand rubbed it, seams between the castings and verdigris below.
const brass=({x,y,W,H,w,d,side,at})=>{
 const along=d>=w?(side==='top'||side==='bottom'?y:x):x
 const across=d>=w?x:y
 if(side==='top')return along%7===6?['bronze',1,true]:['bronze',across?noise(along>>1,3)>.5?3:2:noise(along>>1)>.3?4:3]
 if(side==='bottom')return ['bronze',0]
 if(noise(along>>1,y)<.2&&y>0)return ['reef',2+(x+y)%2,true]
 return ['bronze',along%7===6?1:2]
}
export const finishes={
 rail:brass,keel:brass,brass:({x,y,W,H,wave})=>['bronze',wave>.78?3:2],
 sheer:plank('rose',2,.13),strake:plank('oak',3),strake2:plank('oak',3,.08),garboard:({x,y,W,side})=>{
  if(side==='bottom')return ['dark',noise(x,y>>1)>.6?1:0,true]
  if(side!=='top')return ['oak',2]
  if(x%4===0)return ['oak',1,true]
  return ['oak',(y+3*(x>>2))%9===0?1:noise(x,y>>2)>.62?3:2]
 },
 stern:({x,y,W,H,side})=>side==='front'||side==='bottom'?['dark',noise(x>>1,y)>.6?1:0,true]:side==='back'&&y===1&&(x===1||x===W-2)?['bronze',4,true]:['oak',noise(x>>2,y+W)>.6?3:2],
 board:({x,y,W,H,side})=>side==='back'&&y===1&&x>0&&x<W-1&&x%4!==3?['oak',x%4===1?0:1,true]:['pearl',2],
 rudder:({x,y,H,side})=>side.startsWith('x')&&y===H-1?['reef',2]:['oak',3-(y%3===2?1:0)],
 patch:({x,y,W,H,side})=>side!=='bottom'&&(x===0||x===W-1)&&(y===0||y===H-1)?['bronze',4,true]:['seal',noise(x>>1,y)>.55?4:3],
 lens:({x,y,W,H,side})=>side!=='front'&&W===3&&H===3?x===1&&y===1?['light',5,true]:x===1||y===1?['light',3,true]:['light',x+y<2?4:2,true]:['bronze',1,true],
 barnacle:({x,y,W,H,side})=>side==='top'&&W>1?['pearl',x+y===1?1:4,true]:['pearl',3-y],
 weed:({x,y,H})=>['reef',y===H-1?4:(x+y)%2?1:2,true],
 // Skin: big plates on the crown with dark seams, small scales on the cheeks and a pale throat.
 hide:({x,y,W,H,side,wave})=>{
  if(side==='bottom')return ['pearl',2]
  if(side==='top'){const c=abs(x-(W-1)/2);return c<1&&y%3===2||c>=1&&c<2&&y%3!==2?['reef',1,true]:['reef',c<1?4:3]}
  if(y===H-1)return ['pearl',1+(x%2),true]
  return ['reef',(x+(y>>1)*2)%4===0&&y>0?1:y===0?3:2+(wave>.5?1:0)]
 },
 skin:({x,y,W,H,side})=>side==='bottom'?['pearl',2-(y%2)]:side==='top'?['reef',y%2?1:3,true]:side.startsWith('x')?y===H-1?['pearl',2-(x%2),true]:['reef',x%2?1:2+(y===0?1:0),true]:['reef',2],
 fin:({x,y,W,H,w,d,side})=>{
  if(side==='bottom')return ['pearl',3-(x%3===0?1:0)]
  if(side!=='top')return y===H-1&&H>1?['pearl',2,true]:['reef',2]
  if(y===0)return ['pearl',3-(x%3===0?1:0),true]
  return (x+(y>>1&1)*2)%4===0?['reef',1,true]:['reef',y===H-1?4:3,true]
 },
 // Scaled skin on the snout, then horn with a dark cutting edge.
 beak:({x,y,W,H,side})=>{
  if(side==='top')return ['reef',(x+y)%3?3:2]
  if(y===0)return side==='front'&&W===4&&(x===1||x===2)?['reef',0,true]:['reef',3,true]
  return y===H-1?['pearl',0,true]:['pearl',noise(x,3)>.6?1:2]
 },
 crown:({x,y,W,H,side})=>{
  if(side!=='top')return ['reef',y?1:3,true]
  const c=abs(x-(W-1)/2)
  return c<1&&y%3===2||c>=1&&c<2&&y%3!==2?['reef',1,true]:['reef',c<1?4:3]
 },
 hook:({y,side})=>['pearl',side==='top'?3:y?1:2,true],
 jaw:({side})=>['blush',side==='bottom'?4:3],
 // Heavy lids with a fold across them.
 brow:({x,y,W,H,side})=>side==='top'?['reef',y%3===2?2:4,true]:['reef',y?side==='front'||x%3?2:1:4,true],
 // The pupil wraps around the front corner of the eye.
 eye:({x,y,side,at})=>side==='x+'&&x===0||side==='x-'&&x===1||side==='front'&&at[0]*(x-.5)>0?['dark',0,true]:side.startsWith('x')||side==='front'?['light',y?3:5,true]:['dark',0,true],
 belly:({x,y,W,H,side})=>side==='top'?['dark',x===0||y===0||x===W-1||y===H-1?2:1,true]:side==='bottom'?x===W>>1||y%5===4?['blush',1,true]:['pearl',3]:y===H-1?['blush',2+(x%5===4?-1:1),true]:['pearl',x%5===4?1:3,true]
}
// Follows keys of [time,value]. A key may bring its own curve for the way there.
const path=(t,...keys)=>{
 const n=keys.findIndex(([a])=>a>=t)
 if(n<1)return n?keys.at(-1)[1]:keys[0][1]
 const [a,from]=keys[n-1],[b,to,curve=ease]=keys[n]
 return from+(to-from)*curve((t-a)/(b-a))
}
const pair=[[1,'l'],[-1,'r']]
const fall=u=>u*u,snap=u=>1-(1-u)**3
const front=pair.map(([s,c])=>({s,joints:{['arm_'+c]:'yz',['paddle_'+c]:'yz'},tip:[s*18.4,0,-2.1]}))
const back=pair.map(([s,c])=>({s,joints:{['hind_'+c]:'yz'},tip:[s*10.6,0,15.2]}))
// Lays the lowest edge of the tilted plastron at the given height.
const belly=(k,{pitch=()=>0,roll=()=>0,yaw=()=>0,rise=()=>0,z=()=>0})=>{
 k('body',t=>[pitch(t),yaw(t),roll(t)])
 k('body',t=>{
  const a=pitch(t)*deg,c=roll(t)*deg
  return [0,rise(t)-8+8*cos(a)*cos(c)+Math.max(-8*sin(a),10*sin(a))+6.5*abs(sin(c)),z(t)]
 },'position')
}
// The hull turns on the foot of the transom. A roll lifts it by as much as the low side would sink.
const hull=(k,pitch,roll,y)=>{
 k('shell',t=>[pitch(t),0,roll(t)])
 k('shell',t=>[0,y(t)+10.5*abs(sin(roll(t)*deg)),0],'position')
}
// Slides the head in along the neck. The two neck folds take up part of the way.
const retract=(k,slide,drop=()=>0,side=()=>0)=>{
 k('neck',t=>[0,.7*drop(t),13.9*slide(t)],'position')
 k('nape',t=>[0,0,2.2*clamp(slide(t))],'position')
 k('head',t=>[side(t),.3*drop(t),1.8*clamp(slide(t))],'position')
}
// The lids also draw in under the brow when the head has to pass beneath the planks.
const blink=(k,shut,tuck=()=>0)=>{for(const [s,c] of pair)k('lid_'+c,t=>[-s*1.2*clamp(tuck(t)),-1.6*shut(t)-.3*clamp(tuck(t)),0],'position')}
const weeds=(k,swing)=>{for(const [n,s,d] of [['weed_l',1,0],['weed_r',-1,.06],['weed_b',1,.11]])k(n,t=>swing(t-d,s))}
// Fold 0 is spread on the floor, 1 is stowed between the plastron and the planks.
const stow=(k,s,c,fold,hind)=>{
 const up=t=>ramp(fold(t),0,.4)
 k('arm_'+c,t=>[0,-s*110*fold(t),0])
 k('arm_'+c,t=>[-s*.5*fold(t),1.2*up(t),.5*fold(t)],'position')
 k('paddle_'+c,t=>[0,s*48*fold(t),0])
 k('paddle_'+c,t=>[0,.9*up(t),0],'position')
 k('hind_'+c,t=>[0,-s*146*hind(t),0])
 k('hind_'+c,t=>[s*2.7*hind(t),0,.3*hind(t)],'position')
}
export const ticks={idle:72,walk:28,tuck:52,action:52,hit:10}
const crawl={reach:15,duty:.6,lift:2,toe:0,peel:0}
export const pace=speed(ticks.walk,crawl)
export const idle=(k,p)=>{
 const breath=t=>.5-.5*cos(2*PI*t)
 belly(k,{})
 hull(k,t=>1.1*breath(t),t=>0,t=>.35*breath(t))
 retract(k,t=>.012*wave(t-.1))
 const look=t=>path(t,[0,0],[.12,0],[.2,1],[.38,1],[.5,-.8],[.66,-.8],[.8,0],[1,0])
 k('neck',t=>[2*wave(t-.2),7*look(t+.02>1?t:t+.02),0])
 k('nape',t=>[1.5*wave(t-.3),9*look(t),0])
 k('head',t=>[-2*wave(t-.35),13*look(t-.03<0?t:t-.03),4*look(t)])
 k('jaw',t=>[-3*bump(t,.7,.9),0,0])
 blink(k,t=>path(t,[.4,0],[.44,1],[.49,1],[.55,0]))
 weeds(k,t=>[0,0,3*wave(t)])
 k('tail',t=>[0,9*wave(t-.15),0])
 const dig=t=>clamp((t-.58)/.28)
 stand(k,p,front,(t,{s})=>s>0?{y:.9*abs(sin(3*PI*dig(t))),z:1.8*sin(3*PI*dig(t))**2*sin(6*PI*dig(t)),x:.8*sin(PI*dig(t))}:{})
 stand(k,p,back)
}
export const walk=(k,p)=>{
 const turn=t=>((t%1)+1)%1
 // The hull is thrown forward during the stroke and lies still on the sand while the flippers swing.
 const shove=t=>{const v=turn(t-.04);return 5*(.5-ramp(v,0,.66)+clamp((v-.66)/.34))}
 belly(k,{pitch:t=>5*bump(turn(t),.02,.6)-1.2*bump(turn(t),.55,.8),rise:t=>1.8*bump(turn(t),.05,.66),z:shove})
 hull(k,t=>1.6*bump(turn(t),.6,.95)-1*bump(turn(t),.05,.45),t=>0,t=>0)
 const pump=t=>bump(turn(t-.06),0,.7)
 retract(k,t=>-.13*pump(t)+.03*bump(turn(t),.7,1))
 k('neck',t=>[6*pump(t)-5*bump(turn(t),.62,.98),0,0])
 k('nape',t=>[4*pump(t-.05)-4*bump(turn(t-.04),.62,.98),0,0])
 k('head',t=>[-7*pump(t-.08)+5*bump(turn(t-.06),.62,.98),0,0])
 k('jaw',t=>[-9*bump(turn(t),.62,.95),0,0])
 blink(k,t=>.5*bump(turn(t),.1,.6))
 // The returning flippers brush the strands aside.
 weeds(k,(t,s)=>[14*wave(t-.15),0,s*(4*wave(t)+34*bump(turn(t),.42,.95))])
 k('tail',t=>[0,8*wave(t-.2),0])
 stand(k,p,front,(t,{s})=>{const at=step(t,crawl);return {...at,z:at.z-1.5,x:-s*2+(at.planted?0:s*1.5*sin(PI*(turn(t)-.6)/.4))}})
 stand(k,p,back,t=>step(t-.8,{reach:8.75,duty:.35,lift:.7,toe:0,peel:0,shift:.5}))
}
export const hit=(k,p)=>{
 const pull=t=>path(t,[0,0],[.2,.38,snap],[.45,.36],[.8,-.03],[1,0])
 belly(k,{z:t=>path(t,[0,0],[.2,1.8,snap],[.45,1.6],[1,0])})
 hull(k,t=>path(t,[0,0],[.2,4.5,snap],[.45,3],[.75,3.4],[.9,-.8],[1,0]),t=>path(t,[0,0],[.15,-4,snap],[.35,3],[.55,-1.6],[.75,.7],[1,0]),t=>0)
 retract(k,pull,t=>-path(t,[0,0],[.15,1.3],[.5,1.3],[.85,0]))
 k('neck',t=>[0,0,0])
 k('nape',t=>[path(t,[0,0],[.25,3],[.8,-2],[1,0]),path(t,[0,0],[.3,-4],[1,0]),0])
 k('head',t=>[path(t,[0,0],[.25,-3],[.75,3],[1,0]),path(t,[0,0],[.3,-7],[.8,2],[1,0]),0])
 k('jaw',t=>[-10*bump(t,0,.5),0,0])
 blink(k,t=>path(t,[0,0],[.15,1],[.6,1],[1,0]))
 weeds(k,(t,s)=>[0,0,s*24*bump(t,.1,.9)])
 k('tail',t=>[0,18*wave(1.5*t)*fade(t,.2,1),0])
 // The flippers flinch inward one after the other and slap down again.
 stand(k,p,front,(t,{s})=>{const v=bump(t,s>0?0:.06,s>0?.8:.9);return {x:-s*2.4*v,y:1.1*v,z:2.6*v}})
 stand(k,p,back)
}
export const ritual=(k,{p})=>{
 const closed=-prop
 belly(k,{})
 hull(k,
  t=>path(t,[0,0],[.04,-2],[.1,7,snap],[.25,7],[.29,closed,fall],[.31,closed+1.6],[.33,closed,fall],[.5,closed],[.57,8.8],[.74,8.8],[.8,8.8],[.87,6],[.95,-1.2],[1,0]),
  t=>(t>.29&&t<.5?2.6*exp(-22*(t-.29))*sin(2*PI*9*(t-.29)):0)+path(t,[.5,0],[.57,5],[.74,5],[.8,0]),
  t=>path(t,[0,0],[.1,.5],[.25,.5],[.29,-hinge[1],fall],[.75,-hinge[1]],[.83,0],[1,0]))
 const slide=t=>path(t,[0,0],[.05,-.05],[.09,-.03],[.18,1],[.52,1],[.6,.6],[.74,.6],[.77,.62],[.91,-.03],[1,0])
 const peek=t=>path(t,[.56,0],[.61,1],[.66,1],[.7,-1],[.74,-1],[.79,0])
 retract(k,slide,t=>-.6*ramp(slide(t),.2,.6))
 k('neck',t=>[0,0,0])
 k('nape',t=>[path(t,[0,0],[.05,9],[.12,0],[1,0]),5*peek(t),0])
 k('head',t=>[path(t,[0,0],[.05,8],[.12,0],[.54,0],[.6,-4],[.75,-4],[.84,0],[1,0]),15*peek(t),3*peek(t)])
 k('jaw',t=>[-14*bump(t,.02,.12),0,0])
 blink(k,t=>path(t,[0,0],[.03,-.2],[.1,1],[.55,1],[.6,.1],[.8,.1],[.86,.8],[.92,0],[1,0]),slide)
 // The strands are caught under the gunwale and splay flat on the sand, then drip off it again.
 for(const [n,s,d] of [['weed_l',1,0],['weed_r',-1,.02],['weed_b',1,.04]]){
  k(n,t=>[0,0,s*path(t,[.05,0],[.1,-14],[.25,0],[.285,96],[.5,96],[.58+d,-12],[.65+d,8],[.72+d,0],[.86,0],[.93,-7],[1,0])])
  k(n,t=>[0,.8*path(t,[.25,0],[.285,1],[.5,1],[.56,0]),0],'position')
 }
 k('tail',t=>[0,85*path(t,[.13,0],[.21,1],[.86,1],[.95,0]),0])
 k('tail',t=>mul([-4,1.3,-.3],path(t,[.19,0],[.25,1],[.82,1],[.88,0])),'position')
 for(const [s,c] of pair){
  const d=s>0?0:.03
  stow(k,s,c,t=>path(t,[.1+d,0],[.19+d,1],[.8-d,1],[.95-d,0]),t=>path(t,[.15+d,0],[.22+d,1],[.8,1],[.93,0]))
 }
}
export const death=[2.4,'The death clip raises the head for a last breath, lets the neck sink until one cheek rests on the seabed, spreads the flippers flat and settles the hull to one side.',(k,p)=>{
 belly(k,{})
 hull(k,t=>3.4*bump(t,.02,.5)-path(t,[.42,0],[.62,.6,fall],[.68,-.5],[.76,0],[1,0]),t=>-path(t,[.42,0],[.66,6,fall],[.74,4.6],[.84,5.4],[1,5.4]),t=>-path(t,[.42,0],[.66,.8,fall],[1,.8]))
 retract(k,t=>-.1*path(t,[0,0],[.22,1],[1,1]))
 k('neck',t=>[path(t,[0,0],[.22,3],[.34,3],[.6,0,fall],[.68,1.2],[.76,0],[1,0]),6*ramp(t,.35,.7),0])
 k('nape',t=>[path(t,[0,0],[.25,6],[.36,6],[.62,5,fall],[1,5]),8*ramp(t,.35,.7),14*ramp(t,.45,.75)])
 k('head',t=>[path(t,[0,0],[.28,22],[.4,24],[.64,-5],[1,-5]),10*ramp(t,.4,.75),36*path(t,[.5,0],[.72,1,fall],[.78,.92],[.86,1],[1,1])])
 k('jaw',t=>[-14*bump(t,.05,.42)-3*ramp(t,.7,.9),0,0])
 blink(k,t=>path(t,[.3,0],[.55,.6],[.6,.5],[.8,1],[1,1]))
 // The seaweed on the low side is pressed flat.
 weeds(k,(t,s)=>[0,0,s>0?50*ramp(t,.5,.66)+8*bump(t,.6,1):-9*bump(t,.5,.95)])
 k('tail',t=>[0,20*ramp(t,.4,.8),0])
 // The belly never moves, so turns about the upright axis alone keep every blade flat on the sand.
 for(const [s,c] of pair){
  const at=s>0?.38:.46
  k('arm_'+c,t=>[0,-s*(16*ramp(t,at,at+.3)-5*bump(t,.06,.36)),0])
  k('paddle_'+c,t=>[0,s*(24*ramp(t,at+.08,at+.42)-6*bump(t,.1,.4)),0])
  k('hind_'+c,t=>[0,-s*12*ramp(t,at+.12,at+.44),0])
 }
},.8]
