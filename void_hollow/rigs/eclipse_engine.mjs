// Eclipse Engine: a mechanical eclipse. Twelve vanes ride on sliding rods in a groove around an iron shell,
// a violet dial turns behind the bezel and two ivory horns are bolted to the fixed brow.
import {sides,clamp,smooth,mix,key,wave,beat,hold} from './kit.mjs'
import {rock,gem,violet} from './paints.mjs'
import {mul,linear,turnBack,about,euler} from './matrix.mjs'
const rad=Math.PI/180,{sin,cos,max,min,floor}=Math
const tidy=v=>v.map(n=>+n.toFixed(3)+0)
// Boxes are placed by their center. The turns are (z, x, y) in the preview's right-handed space.
const joint=put=>(x,y,z,w,h,d,paint,rz=0,rx=0,ry=0)=>put(...tidy([x,y-h/2,z]),w,h,d,paint,rx||ry||rz?tidy([-rx,ry,-rz]):undefined)
const pitch=30,hub=62,reach=47
const iron=n=>rock[clamp(n,0,6)]
// Forged iron: a lit outer edge, a sunk line inside large faces and a calm field in two close tones.
const forged=({base=4,seed=1,line=false}={})=>f=>{
 const n=f.noise(seed,3),field=n>.72?base:n>.2?base-1:base-2
 if(f.face==='bottom')return iron(f.edge?field-2:1)
 if(f.face==='top'){
  if(f.edge===0)return iron(f.y===f.h-1||f.x===0?6:f.y===0?3:5)
  if(line&&f.edge===1)return iron(1)
  if(line&&f.edge===2&&f.X>f.w/2-3&&f.Y>f.h/2-3)return iron(6)
  return iron(field)
 }
 if(f.y===0)return iron(6)
 if(f.y===f.h-1&&f.h>2)return iron(1)
 if(f.x===0)return iron(5)
 if(f.x===f.w-1)return iron(base-2)
 if(line&&f.edge===1&&f.h>6)return iron(1)
 return iron(field)
}
const shellPlate=forged({base:4,seed:3,line:true})
// Matte violet enamel: a lit rim, one shaded line inside it and a field split into two clean tones.
const enamel=f=>{
 const top=f.face==='top',upper=top?f.h-1-f.y:f.y
 if(f.face==='bottom')return violet[f.noise(5)>.6?1:0]
 if(top||f.face==='front'){
  if(upper===0)return violet[4]
  if(f.x===0)return violet[3]
  if(f.x===f.w-1||upper===f.h-1)return violet[0]
  if(f.edge===1&&min(f.w,f.h)>=8)return violet[1]
  return violet[f.x-f.w/2>(f.h/2-upper)*.6?2:3]
 }
 if(f.y===0)return violet[3]
 if(f.edge===0)return violet[0]
 return violet[f.noise(5)>.6?2:1]
}
const paints={
 eng_shell:f=>{
  // One violet inlay runs across the outer face of every large plate.
  if(f.face==='top'&&f.h>=12&&f.x>2&&f.x<f.w-3){
   const row=f.y-floor(f.h/2)
   if(row===-1)return iron(1)
   if(row===0)return violet[f.X<3?3:2]
   if(row===1)return iron(5)
  }
  return shellPlate(f)
 },
 eng_step:forged({base:5,seed:4}),
 eng_leaf:forged({base:5,seed:4,line:true}),
 eng_iron:forged({base:4,seed:7}),
 eng_dark:forged({base:2,seed:9}),
 // The underside of a vane shows when the wheel opens: a riveted plate around the rod's lit socket.
 eng_hull:f=>{
  if(f.face!=='bottom')return forged({base:3,seed:9})(f)
  if(f.edge===0)return iron(5)
  if(f.edge===1)return iron(1)
  if(f.X<4&&f.Y<3)return f.X<3&&f.Y<2?gem[f.Y<1?4:2]:violet[1]
  if(f.X<1)return violet[f.Y>f.h/2-4?1:2]
  if(f.X>f.w/2-3&&f.Y>f.h/2-3)return iron(6)
  return iron(f.noise(3,3)>.5?3:2)
 },
 eng_core:f=>{
  if(f.face==='top'){
   const y=f.Y
   return y<1?gem[5]:y<2?gem[3]:y<3?gem[1]:violet[0]
  }
  return iron(f.edge===0?2:f.noise(2)>.5?1:0)
 },
 eng_enamel:enamel,
 // The seams glow from the bottom of a violet groove.
 eng_seam:f=>{
  const across=f.side===4||f.side===1||f.side===3||f.side===5?f.X:f.edge
  const n=f.noise(4,2)
  return across<1?gem[n>.6?4:3]:violet[n>.5?1:0]
 },
 eng_gap:f=>f.edge===0?violet[0]:gem[f.noise(6,3)>.55?2:1],
 eng_stud:f=>{
  if(f.face!=='front')return forged({base:4,seed:8})(f)
  if(f.edge===0)return iron(f.y===0?6:f.x===0?5:2)
  return gem[f.y===1?6:4]
 },
 // A pane of hot glass behind an iron frame.
 eng_pane:f=>{
  if(f.face!=='front'&&f.face!=='back')return iron(f.around%3?1:2)
  const d=max(f.X/(f.w/2),f.Y/(f.h/2))
  return gem[d>.86?1:d>.64?3:d>.42?5:d>.24?6:7]
 },
 eng_vent:f=>{
  if(f.face!=='back'&&f.face!=='front')return iron((f.x+f.y)%3?1:2)
  const d=Math.hypot(f.X,f.Y)/(f.w/2)
  return gem[clamp(6-floor(d*5.2)-(f.noise(3,2)>.7?1:0),0,6)]
 },
 eng_rod:f=>{
  if(f.side>=4)return iron(f.edge?3:5)
  const row=f.y%4
  return row===3?gem[f.X<1?6:4]:row===0?iron(6):iron(f.x===0?5:f.x===f.w-1?2:4)
 }
}
export default {
 id:'eclipse_engine',center:62,span:154,paints,
 description:'A mechanical eclipse with a stepped iron shell, a recessed mechanical iris and twelve orbiting vanes on glowing rods. A violet dial turns behind the bezel.',
 attack:'**Meridian laser** · Twelve vanes separate as the focusing collar turns. A white-hot beam burns through three violet rings.',
 props:{adult:true,boss:true,airborne:true,collision:{width:5.2,height:7.2},movement:'Two swept ivory horns sit in sockets on the fixed brow. The twelve metal vanes turn continuously, advancing three slots each quarter turn. The inner dial counter-rotates at twice the speed. The vanes spread away from the shell before discharge.'},
 lengths:{idle:3.2},
 turning:(action,t)=>{const v={idle:28.125,fly:56.25,summon:37.5,attack:45,ranged:45,death:28.125,hit:28.125}[action]*t;return {rotor:[0,0,-v],dial:[0,0,2*v]}},
 build(part){
  const center=[0,hub,0]
  const core=joint(part('body',null,center))
  const ring=(put,n,r,z,w,h,d,paint,{offset=0,tilt=0,skip=[]}={})=>{
   for(let i=0;i<n;i++){
    if(skip.includes(i))continue
    const a=i*360/n+offset
    put(r*sin(a*rad),hub+r*cos(a*rad),z,w,h,d,typeof paint==='function'?paint(i):paint,-a,tilt)
   }
  }
  // An eight-sided disc of four crossing slabs.
  const disc=(put,r,z,d,paint)=>{for(let i=0;i<4;i++)put(0,hub,z+i*.3,2*r,Math.round(2*r*.414),d,paint,i*45+90)}
  core(0,62,-36,38,38,10,'iris')
  // The fixed outer step of the bezel hides the corners of the lens.
  ring(core,24,25.6,-38,7,3,14,'eng_step')
  for(const s of sides){
   core(s*15.7,82.1,-46.4,10,8,5,'eng_iron',-s*38)
   core(s*15.4,81.5,-49,8,5,8,'eng_step',-s*34)
   core(s*16,82,-49,6,7,6,'tusk',-s*32)
   core(s*19,86,-50,5,6,5,'tusk',-s*30)
   core(s*21,90,-50,4,5,4,'tusk',-s*17)
   core(s*22,94,-49,3,5,3,'tusk',-s*6)
   core(s*22,97,-48,2,3,2,'tusk',s*7)
  }
  // Two barrels slide out of the bezel. The outer one leaves room for the brow.
  ring(joint(part('collar','body',[0,hub,-41])),24,22.5,-43.9,6,2,5,'eng_iron',{skip:[2,3,21,22]})
  ring(joint(part('focus','collar',[0,hub,-41])),16,19.4,-44.6,8,3,6,'eng_enamel')
  // The dial runs free between the bezel and the rim.
  const dial=joint(part('dial','body',center))
  ring(dial,12,30.5,-38,15,5,7,'eng_enamel')
  ring(dial,12,31.2,-38.5,3,4,8,i=>i%2?'eng_iron':'eng_stud',{offset:15})
  const shell=joint(part('shell','body',center))
  disc(shell,33,-28.9,4,'eng_dark')
  ring(shell,12,37.7,-23.8,19,6,15,'eng_shell')
  ring(shell,12,37.2,-25.9,4,4,17,'eng_seam',{offset:15})
  ring(shell,12,33.2,-10.6,20,9,12,'eng_dark')
  ring(shell,12,27.3,0,15,3,10,'eng_core')
  ring(shell,12,33.2,11.6,20,9,14,'eng_dark')
  ring(shell,12,37.7,24.6,19,6,13,'eng_shell')
  ring(shell,12,37.2,25.6,4,4,13,'eng_seam',{offset:15})
  disc(shell,33,29,4,'eng_gap')
  ring(joint(part('crown','shell',[0,hub,-31])),12,36.9,-32.8,17,4,7,'eng_step')
  // Rear dome: two tiers of leaning plates over a glowing core.
  ring(shell,12,33,34.4,16,4,13,'eng_shell',{tilt:51})
  disc(shell,23,36.6,4,'eng_gap')
  ring(shell,12,22,40.2,10,3,12,'eng_leaf',{tilt:71})
  const bell=joint(part('bell','shell',[0,hub,42]))
  disc(bell,18,42.4,3,'eng_iron')
  ring(bell,8,13.2,44.6,13,5,12,'eng_step')
  bell(0,hub,45,22,22,2,'eng_vent')
  for(let i=0;i<4;i++)bell(0,hub-7.8+5.2*i,48,21,2,4,'eng_iron',0,-28)
  bell(0,hub,50,3,22,2,'eng_step')
  ring(bell,4,18.6,44.6,6,5,6,'eng_enamel')
  part('rotor','body',center)
  for(let i=0;i<12;i++){
   const a=i*pitch,t=a*rad,pivot=tidy([reach*sin(t),hub+reach*cos(t),0])
   const vane=joint(part('gear_'+i,'rotor',pivot))
   const on=box=>(r,z,w,h,d,style,dx=0,lean=0)=>box(r*sin(t)+dx*cos(t),hub+r*cos(t)-dx*sin(t),z,w,h,d,style,-a+lean)
   const put=on(vane)
   put(47,.5,14,13,22,'eng_hull')
   for(const s of sides){
    put(47.2,0,3,15,25,'eng_iron',8.4*s,-12*s)
    put(47.6,0,1,9,15,'eng_enamel',10.1*s,-12*s)
    put(52.8,-12.5,4,6,6,'eng_step',9.4*s,-12*s)
    put(51,12,4,8,5,'eng_step',9*s,-12*s)
   }
   // A deep iron window with a glowing pane.
   put(52.2,-12.3,14,3,4,'eng_step')
   put(41.8,-12.3,12,3,4,'eng_iron')
   for(const s of sides)put(47,-12.3,3,8,4,'eng_iron',5.8*s)
   put(47,-11.6,9,8,2,'eng_pane')
   put(47,13,10,9,4,'eng_iron')
   put(47,15.2,6,4,2,'eng_pane')
   put(55,0,16,3,19,'eng_enamel')
   put(57.5,0,8,3,14,'eng_step')
   if(i%3===0)put(60,0,4,3,9,'eng_iron')
   const rod=on(joint(part('rod_'+i,'gear_'+i,pivot)))
   rod(37.9,0,5,15,3,'eng_rod')
   rod(32,0,7,3,5,'eng_iron')
  }
 },
 pose
}
// Slide a vane along its radius, tip its outer end forward and let the rod follow at its own pace.
function vane(q,i,{out=0,lean=0,twist=0,roll=0,along=0,z=0}){
 const a=i*pitch*rad,R=[sin(a),cos(a),0],T=[cos(a),-sin(a),0],name='gear_'+i
 q.move(name,R[0]*out+T[0]*along,R[1]*out+T[1]*along,z)
 const m=mul(about(T.map(v=>-v),lean*rad),mul(about(R,twist*rad),about([0,0,1],roll*rad))),back=turnBack(m)
 q.turn(name,...euler(m))
 q.turn('rod_'+i,...euler(back))
 q.move('rod_'+i,...linear(back,R.map((v,k)=>-v*out*.4-T[k]*along)))
}
const all=[...Array(12).keys()]
// The lens stays level with its beam, so a vane that passes close to the floor draws in like a cam follower.
const cam=(i,t,rate)=>mix(1,.33,smooth((-cos((i*pitch-rate*t)*rad)-.83)/.13))
// Fine tremble at two unrelated rates.
const buzz=(t,n=0)=>sin(t*71+n*2.1)*.6+sin(t*113+n*1.3)*.4
function pose(q){
 const {action,t,u}=q
 if(action==='idle'){
  q.move('body',0,4.4+1.9*wave(u,-.25),0)
  q.turn('body',2.2*wave(u,.1),2.4*wave(u,.35),1.8*wave(u,.35))
  q.move('collar',0,0,-.7-.7*wave(u,.05))
  q.move('focus',0,0,-.9-.9*wave(u,-.08))
  q.move('dial',0,0,.7*wave(u,.45))
  q.move('bell',0,0,.7+.7*wave(u,.3))
  for(const i of all)vane(q,i,{out:1.7+1.7*wave(u,-i/3),lean:2.5+2.5*wave(u,-i/3-.12)})
 }
 if(action==='fly'){
  q.move('body',0,7+1.6*wave(u,-.1),-1+.8*wave(u,.2))
  q.turn('body',8+1.6*wave(u,.15),1.6*wave(u,.4),2.4*wave(u))
  q.move('collar',0,0,-1.2+.4*wave(u,.1))
  q.move('dial',0,0,.6*wave(u,.3))
  q.move('bell',0,0,2+.8*wave(u,.5,2))
  for(const i of all)vane(q,i,{out:4.6+1.5*wave(u,-i/3),lean:-10+3*wave(u,-i/3-.15)})
 }
 if(action==='attack'){
  const burn=hold(t,1.95,2.05,3.2,3.4),shake=burn*.35
  q.move('body',0,q.key([[0,0],[.3,.8],[.75,4.6],[1.55,4],[1.92,4.6],[2.1,5.4,'out'],[3.4,4.8],[3.95,0]]),
   q.key([[0,0],[.5,2.5],[1.5,-1],[1.95,-3,'in'],[2.12,5.5,'out'],[2.6,3.6],[3.25,3.2],[3.55,-1],[3.95,0]])+shake*.6*buzz(t,3))
  q.turn('body',q.key([[0,0],[.5,-4],[1.5,1.5],[1.95,2.4],[2.12,-2,'out'],[2.6,-1],[3.25,-.6],[3.55,2],[3.95,0]])+shake*.5*buzz(t,1),0,
   q.key([[0,0],[.6,-5],[1.5,2],[1.9,0],[3.3,0],[3.6,2],[3.95,0]])+shake*.5*buzz(t,5))
  // The barrels rack forward in two hard steps and lock.
  q.move('collar',0,0,q.key([[0,0],[.3,.4],[.95,.4],[1.12,-4.6,'snap'],[1.24,-3.8],[3.4,-3.8],[3.75,0]])+shake*.3*buzz(t,7))
  q.move('focus',0,0,q.key([[0,0],[.3,.2],[1.4,.2],[1.57,-4.7,'snap'],[1.7,-3.9],[3.3,-3.9],[3.6,0]])+shake*.5*buzz(t,8))
  q.move('dial',0,0,q.key([[0,0],[.6,2.2],[1.6,2.2],[1.9,-1.2,'snap'],[3.35,-1.2],[3.8,0]]))
  q.move('crown',0,0,q.key([[0,0],[1.6,0],[1.9,-2,'snap'],[3.35,-2],[3.85,0]]))
  q.move('bell',0,0,q.key([[0,0],[.6,.4],[1.9,.4],[2.08,5,'out'],[2.5,3.4],[3.3,3.4],[3.85,0]])+shake*.5*buzz(t,9))
  for(const i of all){
   const d=i*.028
   const out=q.key([[0,0],[.3+d,0],[.72+d,9.4,'out'],[.9+d,8.4],[1.55,8.4],[1.92,11,'snap'],[3.28+d,10.4],[3.58+d,0,'in'],[3.64+d,.7,'out'],[3.69+d,0,'in']])
   const lean=q.key([[0,0],[.75+d,0],[1.35+d,14],[1.6,14],[1.92,22,'snap'],[3.12+d,21],[3.42+d,0]])
   vane(q,i,{out:out*cam(i,t,45)+shake*.8*buzz(t,i),lean:lean+shake*1.6*buzz(t,i+4)})
  }
 }
 if(action==='ranged'){
  // Each vane is thrown in turn and the wheel leans after it.
  const lap=q.key([[0,0],[.35,0],[1.75,1,'linear'],[4,1]]),on=hold(t,.25,.55,1.6,1.9),a=lap*330*rad
  q.move('body',1.6*on*sin(a),q.key([[0,0],[.35,.8],[.75,4.8],[1.8,4],[2.05,4.4],[2.6,4.8],[3.3,4.4],[3.95,0]])+1.2*on*cos(a),q.key([[0,0],[.4,1.5],[1.8,-2],[1.95,-2.5],[2.1,5,'out'],[2.7,.6],[3.4,0]]))
  q.turn('body',-5*on*cos(a)+q.key([[0,0],[1.7,0],[1.95,3],[2.1,-2.6,'out'],[2.7,1],[3.4,0]]),5*on*sin(a),q.key([[0,0],[1.7,-4],[2.1,5,'out'],[2.9,-1],[3.6,0]]))
  q.move('collar',0,0,q.key([[0,0],[1.6,1*.4],[1.95,.4],[2.05,-4,'out'],[2.6,-1],[3.2,0]]))
  q.move('focus',0,0,q.key([[0,0],[1.95,.2],[2.1,-3.6,'out'],[2.7,-.6],[3.3,0]]))
  q.move('dial',0,0,q.key([[0,0],[1.7,2.4],[1.95,2.4],[2.06,-1.6,'out'],[2.6,0]]))
  q.move('crown',0,0,q.key([[0,0],[1.95,0],[2.06,-2,'out'],[2.7,0]]))
  q.move('bell',0,0,q.key([[0,0],[1.9,0],[2.08,4.6,'out'],[2.9,0]]))
  for(const i of all){
   const at=.4+i*.115,close=2.55+i*.085
   const out=q.key([[0,0],[at,0],[at+.12,11.5,'out'],[at+.27,6.4],[1.9,6.4],[2.05,10.6,'out'],[2.4,8.4],[close,8.2],[close+.3,0,'in'],[close+.37,.7,'out'],[close+.43,0,'in']])
   const lean=q.key([[0,0],[at+.05,0],[at+.17,18,'out'],[at+.35,8],[1.88,6],[2.05,-14,'out'],[2.4,5],[close,3],[close+.22,0]])
   vane(q,i,{out:out*cam(i,t,45),lean})
  }
 }
 if(action==='hit'){
  const e=q.key([[0,0],[.08,1,'out'],[.22,-.35],[.36,.12],[.5,0]]),r=q.key([[0,0],[.1,1,'out'],[.3,.45],[.48,0]])
  q.move('body',0,3.4*r,4.2*e)
  q.turn('body',-7*e,3*e,4*e)
  q.move('collar',0,0,-1.6*r)
  q.move('focus',0,0,-1.2*r)
  q.move('dial',0,0,1.6*e)
  q.move('bell',0,0,1.8*r)
  for(const i of all)vane(q,i,{out:r*(2.4+1.2*buzz(t,i*3)),lean:r*5*buzz(t,i),along:r*.5*buzz(t,i+6)})
 }
 if(action==='death'){
  // A last surge, then the float gives out. The wheel drops on its lowest vane and lists.
  q.move('body',q.key([[0,0],[.8,-1],[1.4,4,'in'],[3.2,6]]),
   q.key([[0,0],[.16,-.5],[.55,9],[.8,8.4],[1.32,1.6,'in'],[1.46,4.2,'out'],[1.62,2.4,'in'],[3.2,2.4]]),q.key([[0,0],[.5,2],[1.4,-2],[3.2,-3]]))
  q.turn('body',q.key([[0,0],[.3,-5],[.8,-3],[1.36,6,'in'],[1.5,4],[2.4,9]])+.8*hold(t,.1,.3,.9,1.3)*buzz(t,2),0,
   q.key([[0,0],[.3,3],[.6,-3],[.85,2],[1.36,12,'in'],[1.52,10],[2.6,16]])+.8*hold(t,.1,.3,.9,1.3)*buzz(t,1))
  q.move('collar',0,0,q.key([[0,0],[.4,.4],[1.34,.3],[1.5,-3.6,'out'],[1.7,-3.2]]))
  q.move('focus',0,0,q.key([[0,0],[1.34,.2],[1.56,-3.9,'out'],[1.75,-3.5]]))
  q.move('dial',0,0,q.key([[0,0],[.5,1.6],[1.36,1.6],[1.5,-1,'out'],[2,0]]))
  q.move('bell',0,0,q.key([[0,0],[1.34,0],[1.5,3.4,'out'],[1.8,2.4]]))
  const roll=q.key([[0,0],[1.36,12],[2.6,16]])
  for(const i of all){
   // The floor holds the lowest vanes in. The others slip out and flop forward one after another.
   const at=.35+((i*5)%12)*.075,down=cos((i*pitch-28.125*t+roll)*rad),free=smooth((down+.82)/.7)
   const slip=q.key([[0,0],[at,0],[at+.3,1,'in'],[at+.4,.78,'out'],[at+.52,1,'in']]),thud=beat(t,1.44,.14)
   const turn=sin((i*pitch-28.125*t+roll)*rad)
   vane(q,i,{out:free*(slip*(6.4+(i%3)*.9)+thud*2.4),lean:free*(slip*(17+(i%2)*7)+thud*5),along:free*slip*turn*1.1})
  }
 }
 if(action==='summon'){
  q.turn('body',q.key([[0,-14],[1.4,-9],[1.9,4],[2.2,-1],[2.38,0]]),q.key([[0,-50],[1.7,-6],[2,3],[2.3,0]]),q.key([[0,10],[1.5,-4],[2,1.5],[2.35,0]]))
  q.move('body',0,q.key([[0,0],[1.5,0],[1.85,4],[2.38,0]]),0)
  q.move('collar',0,0,q.key([[0,.4],[1.7,.4],[1.86,-4,'out'],[2.05,-3],[2.35,0]]))
  q.move('focus',0,0,q.key([[0,.2],[1.78,.2],[1.94,-3.8,'out'],[2.1,-3],[2.35,0]]))
  q.move('dial',0,0,q.key([[0,2.4],[1.6,2.4],[1.85,-1.4,'out'],[2.3,0]]))
  q.move('bell',0,0,q.key([[0,0],[1.7,0],[1.86,3.4,'out'],[2.3,0]]))
  for(const i of all){
   const d=(i%3)*.06
   vane(q,i,{out:q.key([[0,8.2],[1.15+d,8.2],[1.55+d,11.5],[1.92+d,9],[2.24+d/2,0,'in'],[2.3+d/2,.5,'out'],[2.38,0]]),
    lean:q.key([[0,-68],[1.1+d,-66],[1.6+d,16],[1.85+d,6],[2.15+d,0]])})
  }
 }
}
