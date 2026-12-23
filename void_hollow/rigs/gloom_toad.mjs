import {sides,side,hold,beat,wave,smooth,clamp,tau} from './kit.mjs'
import {rock,violet,gem,ivory} from './paints.mjs'
// A squat toad: two eyelid domes over one eye, a very wide mouth, bowed arms and hind legs folded in a Z.
// The throat sac is a set of nested boxes that wait inside the chest. They slide down, forwards and apart,
// so the ball grows without any scaling.
const {floor,round,sin,cos,PI,abs,hypot,exp,max}=Math
const fore=['left_0','right_0'],hind=['left_1','right_1'],out=name=>name.startsWith('left')?1:-1

// Paint
const lattice=(x,y,z,s)=>{
 let h=Math.imul(x*374761393+y*668265263+z*1103515245+s*1442695041|0,1274126177)
 h=Math.imul(h^h>>>13,1103515245)
 return ((h^h>>>16)>>>0)/4294967296
}
// Smooth noise in box coordinates, so a mark runs on around every corner.
const cloud=(x,y,z,s)=>{
 const X=floor(x),Y=floor(y),Z=floor(z),a=smooth(x-X),b=smooth(y-Y),c=smooth(z-Z)
 let v=0
 for(let n=0;n<8;n++)v+=lattice(X+(n&1),Y+(n>>1&1),Z+(n>>2),s)*(n&1?a:1-a)*(n>>1&1?b:1-b)*(n>>2?c:1-c)
 return v
}
const tone=(ramp,v)=>ramp[round(clamp(v,0,ramp.length-1))]
// Belly hide: matte violet, paler in the middle of each face, with a few soft spots.
const hide=({seed=1,base=2.2,fall=1.3}={})=>f=>{
 const v=cloud(f.i/3+.4,f.j/3+.4,f.k/3+.4,seed+20)
 return tone(violet,base+(f.face==='top'?.6:f.face==='bottom'?-.7:.7-fall*f.j/f.H)+(v>.6?-1:v<.36?.8:0))
}
// Toad skin on lit basalt. A patch is a ball in box coordinates: pale halo, dark drawn edge, deep violet
// heart. `belly` is the height where the skin gives way to violet hide, `line` the pale stripe of the spine.
const skin=({seed=1,base=4.7,fall=1.8,spots=[],bars=0,belly=0,line=0,warts=.3}={})=>f=>{
 const n=cloud(f.i/3+.2,f.j/3+.2,f.k/3+.2,seed)
 if(belly){
  const at=belly+2.4*cloud(f.i/3,0,f.k/3,seed+9)-1.2
  if(f.face==='bottom'||f.side<4&&f.j>=at)return f.side<4&&f.j-at<1?violet[0]:hide({seed,base:1.9})(f)
  if(f.side<4&&at-f.j<1)return rock[1]
 }
 const mid=abs(f.i+.5-f.W/2)
 if(line&&(f.face==='top'||f.side%2===1)&&mid<line+1)return mid<line?violet[n>.55?3:2]:rock[2]
 let t=base+(f.face==='top'?1:f.face==='bottom'?-2.4:.6-fall*f.j/f.H)+(n>.64?.7:n<.36?-.7:0)
 for(const [i,j,k,r] of spots){
  const d=hypot(f.i+.5-i,f.j+.5-j,f.k+.5-k)/r+(n-.5)*.5
  if(d<.62)return violet[f.face==='top'?1:0]
  if(d<1)return rock[f.face==='top'?2:1]
  if(d<1.35)t+=.7
 }
 if(bars&&(f.k+floor(2*cloud(f.i/3,f.j/3,1,seed+5)))%bars<2)return f.face==='top'?violet[1]:f.face==='bottom'?rock[1]:violet[0]
 return tone(rock,t+(f.face==='bottom'?0:wart(f,seed,warts)))
}
// A painted wart: two by two texels, lit from the upper left, with a shadow below.
const wart=(f,seed,often)=>{
 const a=f.side<4?f.around:f.x,A=floor(a/5),B=floor(f.y/5),h=lattice(A,B,f.side<4?0:1,seed+40)
 if(h>often)return 0
 const x=a-5*A-floor(h*97)%3,y=f.y-5*B-floor(h*53)%2
 if(x>=0&&x<2&&y>=0&&y<2)return x+y?.8:1.6
 return x>=0&&x<3&&y>0&&y<3?-1:0
}
// Pleats run down the throat. The sliding parts carry a glowing seam where they leave the inner box, so the
// light appears only while the toad sings.
const pleat=({base=2.8,seam}={})=>f=>{
 if(seam&&seam(f))return gem[f.noise(4)>.5?4:3]
 const a=f.side<4?(f.side%2?f.i:f.k):f.i,fold=a%3
 return tone(violet,base+(fold===2?-1:fold===0?.5:0)+(f.side<4?.6-1.1*f.j/f.H:f.face==='top'?.6:-.8))
}
const paints={
 toad_shoulder:skin({seed:3,line:1,base:5,spots:[[2.6,0,3.6,2.9],[10.6,0,4.8,2.7]],warts:.22}),
 toad_loin:skin({seed:5,line:1,base:5,spots:[[2.2,0,3.6,2.9],[10,0,2.6,2.6]],warts:0}),
 toad_hips:skin({seed:9,line:1,base:4.9,spots:[[10.4,0,3,2.6]],warts:.12}),
 toad_rump:skin({seed:13,line:1,base:4.7,warts:0}),
 toad_flank:skin({seed:11,belly:3.6,warts:.3}),
 toad_side:skin({seed:23,base:5,belly:3.8,spots:[[2,0,2.4,2.4],[2,1,6.6,1.8]],warts:.3}),
 toad_skull:skin({seed:31,base:4.8,warts:.3}),
 toad_crown:skin({seed:33,base:5,line:1,warts:0}),
 toad_post:f=>{
  // The frame of the eye: lit on the outside, dark where it drops into the socket.
  if(f.face==='bottom')return rock[1]
  return tone(rock,(f.face==='top'?5.4:5.2-2*f.j/f.H)+(f.noise(5)>.68?-1.2:0))
 },
 toad_jowl:f=>f.face==='bottom'?rock[f.k%4<2?1:2]:skin({seed:37,base:5.1,fall:1.6,spots:[[3.6,1,3.4,1.9]],warts:.35})(f),
 toad_corner:skin({seed:39,base:4.2,warts:0}),
 toad_gland:f=>{
  // A pale swelling with offset rows of pores.
  const a=f.side<4?f.around:f.x,pore=(a+2*(f.y&2))%4===1&&f.y%2===1&&f.edge>0
  return pore?violet[0]:tone(violet,(f.face==='top'?2.3:1.9-1.4*f.j/f.H)-(f.face==='bottom'?f.k%4<2?1:2.4:0)+(f.edge===0&&f.face==='top'?-.6:0)+(f.noise(3,3)>.7?.6:0))
 },
 toad_wart:f=>tone(rock,f.face==='top'?6:f.j?3.5:5.2),
 toad_spark:f=>gem[f.face==='top'?6:f.j?3:5],
 toad_lid:f=>{
  // Heavy eyelid: a crease above a thick rim that hangs over the eye.
  if(f.face==='bottom')return rock[f.noise(2)>.5?2:1]
  if(f.face==='top')return violet[f.edge===0&&f.noise(5)>.4?2:3]
  return violet[f.j===0?4:f.j===1?f.noise(5,3)>.75?2:1:f.noise(6,3)>.4?3:2]
 },
 toad_dome:f=>f.face==='bottom'?violet[f.k%2]:violet[f.face==='top'?f.x===0&&f.y===0?3:4:f.side===3?2:3],
 toad_lip:f=>{
  // Upper lip: a lit edge above, the shadow of the mouth below, two nostrils on the long front box.
  if(f.face==='bottom')return f.W<9&&f.k%4<2&&f.i===1||f.W>9&&f.k===1&&f.i%4<2?violet[0]:'05030b'
  const m=abs(f.i+.5-f.W/2),a=f.side%2?f.i:f.k
  if(f.face==='top')return f.W>9&&m>1&&m<3&&f.k===1?'080411':tone(rock,(f.k?5:6)-(f.noise(3)>.75?1:0))
  if(f.j===f.H-1)return '05030b'
  return tone(rock,a%5<1?3.4:a%5===1?6:5)
 },
 toad_jaw:f=>{
  // Matte violet with a pale lower lip. Inside it is dark flesh.
  if(f.face==='top')return f.edge===0?violet[2]:violet[f.noise(8)>.6?1:0]
  if(f.side<4&&f.j===0)return violet[f.around%7<2?3:2]
  return hide({seed:41,base:1.8,fall:.8})(f)
 },
 toad_chin:f=>{
  if(f.face==='top')return f.k===0?violet[4]:f.k===1?violet[1]:'05030b'
  if(f.side<4&&f.j===0)return violet[f.noise(9,3)>.8?3:4]
  return tone(violet,f.face==='bottom'?f.noise(4,3)>.5?1.6:.4:(f.noise(4,3)>.6?3:2)-(f.i===0||f.i===f.W-1?1:0))
 },
 toad_tongue:f=>f.face==='top'&&f.X<1?violet[1]:tone(violet,2.7+(f.face==='top'?.6:-.8)+(f.noise(3)>.6?.6:0)),
 toad_belly:hide({seed:5,base:2}),
 toad_breast:hide({seed:7,base:1.9}),
 toad_throat:pleat({base:2.7}),
 toad_sac:pleat({base:3}),
 toad_sac_left:pleat({base:3.3,seam:f=>f.i<2}),
 toad_sac_right:pleat({base:3.3,seam:f=>f.i>f.W-3}),
 toad_sac_front:pleat({base:3.4,seam:f=>f.k===2}),
 toad_sac_low:pleat({base:3.1,seam:f=>f.side<4&&f.j===1}),
 toad_thigh:skin({seed:47,base:6,fall:1.7,spots:[[2.4,.6,2.2,2.3],[2.4,.4,7.4,2.2]],warts:.3}),
 toad_haunch:skin({seed:49,base:5.6,spots:[[1.5,0,3,1.7]],warts:0}),
 toad_shin:f=>f.side===1?rock[f.j===0?4:f.j===3?1:f.i===1?3:2]:skin({seed:53,base:4.6,bars:5,warts:0})(f),
 toad_heel:skin({seed:55,base:4.2,warts:0}),
 toad_arm:skin({seed:59,base:5.7,spots:[[3,0,2,1.7]],warts:0}),
 toad_fore:f=>f.side<4&&(f.j===1||f.j===2)&&f.noise(3,3)>.2?violet[0]:tone(rock,(f.face==='top'?5:4.8-.6*f.j)+(f.noise(6)>.7?.8:0)),
 toad_hand:f=>tone(rock,(f.face==='top'?5.4:f.face==='bottom'?1:3.4)-(f.noise(3)>.7?1:0)),
 toad_web:f=>{
  // Toes run through a violet web.
  if(f.face==='bottom')return rock[f.noise(2)>.5?2:1]
  if(f.i%2===0)return tone(rock,f.face==='top'?5.4-(f.k%4===3?1:0):3)
  return violet[f.face==='top'?f.k%4===1?2:1:0]
 },
 toad_toe:f=>f.face==='front'?violet[3]:tone(rock,f.face==='top'?f.k?5.4:3:f.face==='bottom'?1:f.k?3.4:2),
 toad_finger:f=>f.face==='front'?ivory[2]:tone(rock,f.face==='top'?f.k?5.4:3:f.face==='bottom'?1:f.k?3.4:2)
}

// A curve through all its points that neither stops nor overshoots between them. Flat stretches stay flat.
// Both ends may be given a slope, so a foot can leave the ground at the speed of the ground.
const glide=(t,list,s0=0,s1=0)=>{
 const n=list.length-1
 if(t<=list[0][0])return list[0][1]
 if(t>=list[n][0])return list[n][1]
 let i=1
 while(list[i][0]<t)i++
 const slope=k=>(list[k][1]-list[k-1][1])/(list[k][0]-list[k-1][0])
 const bend=k=>{if(!k)return s0;if(k===n)return s1;const a=slope(k),b=slope(k+1);return a*b<=0?0:2*a*b/(a+b)}
 const [t0,a]=list[i-1],[t1,b]=list[i],h=t1-t0,x=(t-t0)/h,y=1-x
 return a*(1+2*x)*y*y+b*x*x*(3-2*x)+h*(bend(i-1)*x*y*y-bend(i)*x*x*y)
}
const cycle=(u,list)=>glide(u,[-1,0,1].flatMap(n=>list.map(([t,v])=>[t+n,v])))

// Fill the throat. 0 is slack, 1 a taut ball. The air bag drops out of the chest first, then rolls forwards.
function swell(q,v){
 const w=clamp(v,0,1.15)
 q.move('sac',0,-4.8*w**.7,-5.2*w**1.4)
 for(const s of sides)q.move('sac_'+side(s),s*2.4*w,-.2*w,0)
 q.move('sac_front',0,-.2*w,-2.4*w)
 q.move('sac_low',0,-1.6*w,-.2*w)
}
// Pump the trunk up. The flanks and glands slide outwards.
function puff(q,v){
 for(const s of sides){q.move('flank_'+side(s),s*.9*v,.2*v,0);q.move('gland_'+side(s),s*.4*v,.5*v,0)}
}
// Knees spread and slide back while the trunk sinks between them. The soft flanks give way.
function squat(q,v){
 for(const s of sides){q.move('thigh_'+side(s)+'_1',s*1.1*v,-.8*v,1.2*v);q.move('flank_'+side(s),-s*.2*v,.6*v,0);q.move('gland_'+side(s),-s*.3*v,.8*v,-.3*v)}
}
// Shoulders open to make room for the wide jaw.
const shrug=(q,v)=>{for(const s of sides)q.move('arm_'+side(s)+'_0',s*v,0,.4*v)}
// Squash the brows over the eye.
const frown=(q,v)=>{for(const s of sides){q.move('brow_'+side(s),-.2*s*v,-.8*v,-.2*v);q.turn('brow_'+side(s),3*v,0,-4*s*v)}}
const place=(q,list,to)=>{for(const name of list){const v={...to};for(const k of ['x','yaw','roll'])if(v[k])v[k]*=out(name);q.foot(name,v)}}
// A sole that rolls over its toes carries the ankle up and forwards.
const reach=name=>name.endsWith('1')?11:4
const heel=(name,a)=>{const r=a*PI/180;return a>0?[reach(name)*sin(r)-1.3*(1-abs(cos(r))),reach(name)*(cos(r)-1)]:[0,0]}

// One foot of a hop. It stands from `down`-1 to `up`, so it slides back at the speed of the ground, rolls
// over the toes and flies through the `air` keys [phase,ankle height,ankle z,pitch,x] to its next mark.
function leg(q,name,{D,mark,down,up,roll=.1,push=20,lag=0,wide=0,air}){
 let p=q.u-lag
 while(p>=down)p--
 while(p<down-1)p++
 const s=out(name),ground=n=>D*(n+lag-mark)
 if(p<=up){
  const a=push*smooth((p-up+roll)/roll)
  return q.foot(name,{x:s*wide,z:ground(p)+heel(name,a)[1],y:a>.5?.06:0,pitch:a})
 }
 const [y0,z0]=heel(name,push),at=(n,a,b,s0,s1)=>glide(p,[[up,a],...air.map(k=>[k[0],k[n]??0]),[down,b]],s0,s1)
 const a=at(3,push,0)
 q.foot(name,{y:at(1,y0,0)-heel(name,a)[0],z:at(2,ground(up)+z0,ground(down-1),D,D),pitch:a,x:s*(wide+at(4,0,0)),hang:.02})
}

export default {
 id:'gloom_toad',
 description:'A grumpy, broad basalt toad with heavy violet eyelids, warty poison glands and a pleated throat sac that swells into a glowing ball when it sings in the dark.',
 attack:'The toad puffs itself up, crouches deep, leaps and drops into a belly slam with all four limbs splayed.',
 center:8,span:36,
 props:{friend:true,airborne:false,collision:{width:1,height:.9},movement:'It travels in short hops with a rest in between. The hind legs push, the bowed forelegs land first and the long feet gather under the belly.'},
 lengths:{idle:5,walk:1.2,run:.7,jump:.5,hit:.5},
 paints,
 legs:{
  left_0:{hip:'arm_left_0',knee:'fore_left_0',foot:'hand_left_0'},right_0:{hip:'arm_right_0',knee:'fore_right_0',foot:'hand_right_0'},
  left_1:{hip:'thigh_left_1',knee:'shin_left_1',foot:'foot_left_1'},right_1:{hip:'thigh_right_1',knee:'shin_right_1',foot:'foot_right_1'}
 },
 follow:[{bone:'sac',hz:3.2,damp:.24,limit:8}],
 touch:[['throat','sac'],['flank','thigh'],['flank','arm'],['flank','shin']],
 build(part){
  const body=part('body',null,[0,5,3])
  body(0,2,1.4,15,7,11,'toad_flank')
  body(0,1.4,1.2,11,2,9,'toad_belly')
  body(0,2.6,-4.6,13,8,4,'toad_breast')
  body(0,8.7,-1.2,13,4,8,'toad_shoulder',[-12,0,0])
  body(0,7.3,4.4,12,4,7,'toad_loin',[-22,0,0])
  body(-3.4,12,.6,2,1,2,'toad_wart',[-12,20,-4])
  body(3.2,10.9,3.4,2,2,2,'toad_spark',[-20,-15,0])
  const hips=part('hips','body',[0,5.5,5])
  hips(0,2.6,7.4,13,6,6,'toad_hips',[-26,0,0])
  hips(0,2.4,10,8,4,3,'toad_rump',[-36,0,0])
  hips(3,8,7.8,2,1,2,'toad_wart',[-26,-20,8])
  hips(-3.4,8.5,7,2,2,2,'toad_spark',[-26,15,-6])
  // Head: a narrow brow over broad jowls. The lower jaw juts out, so the mouth reads as one long line.
  const head=part('head','body',[0,8.5,-4])
  head(0,6,-6.4,12,8,7,'toad_skull')
  head(0,6,-10,8,8,1,'iris')
  head(0,13.6,-7.2,7,1,8,'toad_crown',[3,0,0])
  head(0,4.3,-10.3,12,2,3,'toad_lip')
  const jaw=part('jaw','head',[0,4.6,-3.6])
  jaw(0,2.4,-6.8,15,2,8,'toad_jaw')
  jaw(0,2.7,-11.2,10,2,3,'toad_chin')
  jaw(0,3.8,-7.4,7,1,6,'toad_tongue')
  part('throat','jaw',[0,3,-4])(0,.8,-6.6,10,3,7,'toad_throat')
  const sac=part('sac','jaw',[0,7.3,-1.8])
  sac(0,3,-3,10,5,6,'toad_sac')
  part('sac_front','sac',[0,5,-4])(0,3.5,-3.8,8,4,4,'toad_sac_front')
  part('sac_low','sac',[0,4,-3])(0,3.3,-3.1,8,3,5,'toad_sac_low')
  for(const s of sides){
   const n=side(s)
   part('sac_'+n,'sac',[s*3,5,-3])(s*2.8,3.6,-3.2,4,4,5,'toad_sac_'+n)
   const brow=part('brow_'+n,'head',[s*4.5,13,-6.5])
   brow(s*5.5,12.3,-8.2,5,3,6,'toad_lid',[5,-6*s,-12*s])
   brow(s*5.7,14.9,-7.8,3,1,4,'toad_dome',[5,-6*s,-12*s])
   head(s*4.9,6.3,-9.6,2,7,3,'toad_post')
   head(s*6.2,5.2,-6.6,4,6,7,'toad_jowl',[0,-20*s,6*s])
   head(s*7.3,3.7,-7.2,3,2,8,'toad_lip',[-9,-23*s,0])
   head(s*8.3,3.3,-4.1,2,3,3,'toad_corner',[0,-10*s,-6*s])
   part('gland_'+n,'body',[s*5.8,11,-1])(s*5.8,11,-2.3,4,3,6,'toad_gland',[-13,-9*s,16*s])
   part('flank_'+n,'body',[s*6,8,1])(s*7.6,2.2,1.9,4,6,8,'toad_side',[0,0,-8*s])
   // Bowed foreleg: the elbow stands out, the toes turn in.
   const arm=part('arm_'+n+'_0','body',[s*6.7,7,-3.2])
   arm(s*9.4,4.3,-3.2,6,4,4,'toad_arm',[0,0,20*s])
   const low=part('fore_'+n+'_0','arm_'+n+'_0',[s*11.5,5,-3])
   low(s*10.7,.8,-4,3,5,3,'toad_fore',[-14,0,22*s])
   const hand=part('hand_'+n+'_0','fore_'+n+'_0',[s*9.6,1.2,-5])
   hand(s*9.3,0,-5.4,4,1,3,'toad_hand',[0,28*s,0])
   for(const [x,z,a] of [[10.3,-7.2,8],[8.6,-7.4,30],[7.2,-6.5,55]])hand(s*x,0,z,1,1,3,'toad_finger',[0,a*s,0])
   // Hind leg folded in a Z: thigh forwards, shin back, long foot forwards again.
   const thigh=part('thigh_'+n+'_1','hips',[s*4.6,6,7])
   thigh(s*8,3.4,3.4,5,6,10,'toad_thigh',[-5,-32*s,0])
   thigh(s*8.3,8.7,3,3,1,7,'toad_haunch',[-5,-32*s,0])
   const shin=part('shin_'+n+'_1','thigh_'+n+'_1',[s*10.6,6,-.8])
   shin(s*10.6,2.1,3.6,3,4,10,'toad_shin',[-28,3*s,0])
   const foot=part('foot_'+n+'_1','shin_'+n+'_1',[s*10.4,1.4,8.2])
   foot(s*10.4,0,7.8,3,2,3,'toad_heel')
   foot(s*10.7,0,3.4,5,1,7,'toad_web',[0,-6*s,0])
   for(const [x,z,a] of [[8.8,-.8,12],[11,-1.3,-6],[13.2,-.6,-22]])foot(s*x,0,z,1,1,3,'toad_toe',[0,a*s,0])
  }
 },
 pose(q){
  const {t,u,action}=q,G=(...list)=>glide(t,list),C=(...list)=>cycle(u,list)
  if(action==='idle'){
   // Breath, two bursts of throat flutter, and one slow croak: the flanks fill, then the air moves into the sac.
   const breath=wave(u,0,3),late=wave(u,-.05,3)
   const air=G([1.3,0],[1.75,1],[2.3,-.35],[3.1,-.35],[3.55,.6],[4.1,0])
   const rise=G([1.35,0],[1.6,-.22],[2.15,1],[3.15,1],[3.5,-.22],[3.8,0])
   const song=G([1.65,0],[2.25,1.05],[2.45,.97],[3,1],[3.25,.4],[3.45,0])
   const hum=hold(t,2.2,2.4,3,3.15)*sin(tau*5*t)
   const flutter=(hold(t,.25,.4,1,1.15)+hold(t,4.05,4.2,4.7,4.85))*(.5-.5*cos(tau*4*t))
   shrug(q,.9*max(0,rise))
   swell(q,song+.06*hum)
   q.move('throat',0,-.6*flutter,-.4*flutter)
   puff(q,.25*late+air)
   q.move('body',0,.12*breath+1.6*rise+.07*hum,.3*rise)
   q.turn('body',-.6*breath-9*rise)
   q.turn('head',.8*late-3*rise+G([3.3,0],[3.5,5],[3.75,0]),G([3.9,0],[4.15,-5],[4.6,-5],[4.85,0]),G([3.9,0],[4.2,2],[4.55,2],[4.85,0]))
   frown(q,beat(t,1.45,.2)+beat(t,3.55,.25)-.4*rise+.35*hold(t,4,4.2,4.5,4.8))
  }
  else if(action==='walk'){
   // One hop: rest, crouch, push, land on the hands, gather the hind legs, settle.
   const D=14,mark=.12
   for(const name of fore)leg(q,name,{D,mark,down:.66,up:.42,roll:.06,push:14,lag:name==='right_0'?.02:0,
    air:[[.5,3.4,.4,30,.8],[.58,3.2,-5,8,.7]]})
   for(const name of hind)leg(q,name,{D,mark,down:.82,up:.53,roll:.14,push:26,lag:name==='left_1'?.02:0,
    air:[[.6,7.8,5.4,42,-.4],[.7,4,-1.2,16,.4]]})
   const W=glide(u,[[0,0],[.24,0],[.36,-.03],[.44,.08],[.53,.36],[.66,.74],[.76,.89],[.88,1],[1,1]])
   q.move('body',0,C([.08,0],[.22,0],[.35,-1.4],[.44,.6],[.53,2.6],[.58,3],[.66,1.4],[.75,0],[.85,-1.4],[.96,.1]),D*(u-mark-W))
   q.turn('body',C([.08,0],[.22,0],[.35,-3],[.47,-14],[.55,-11],[.64,3],[.73,9],[.84,2],[.95,-1]),0,C([.6,0],[.7,1.6],[.82,-1.4],[.95,0]))
   q.turn('head',C([.1,0],[.24,0],[.37,4],[.49,7],[.6,2],[.74,-8],[.88,2],[.98,0]))
   q.turn('hips',C([.1,0],[.24,0],[.36,-5],[.52,9],[.66,2],[.8,-7],[.92,1],[1,0]))
   q.move('throat',0,1.3*C([.7,0],[.83,1],[.94,0])-.5*C([.94,0],[1.01,1],[1.1,.1],[1.17,.8],[1.25,0]))
   shrug(q,C([.38,0],[.48,1],[.64,1],[.82,0]))
   squat(q,C([.2,0],[.35,.8],[.46,0],[.7,0],[.84,.9],[1,0]))
   puff(q,C([.1,0],[.34,.6],[.55,-.3],[.7,.1],[.85,.7],[1,0]))
   frown(q,C([.2,0],[.35,.7],[.5,-.2],[.72,.1],[.84,.8],[1,0]))
  }
  else if(action==='run'){
   // Long leaps without a rest: the hands catch the fall, the hind feet land beside them and throw the body on.
   const D=30
   for(const name of fore)leg(q,name,{D,mark:-.5,down:.36,up:-.4,roll:.08,push:24,wide:1.9,lag:name==='right_0'?.03:0,
    air:[[-.28,3.4,1.7,44,.2],[-.08,4.6,0,40,.6],[.14,5.6,-3.4,10,1.1],[.27,3.2,-4.4,2,.6]]})
   for(const name of hind)leg(q,name,{D,mark:-.48,down:.5,up:-.12,roll:.16,push:20,wide:.5,lag:name==='left_1'?.03:0,
    air:[[.01,11.2,9,36,-1],[.13,11,8.2,36,-1],[.3,6,2.6,22,2.2],[.41,2.6,-1.6,6,2.3]]})
   q.move('body',0,C([-.1,2.4],[.02,5],[.12,5.8],[.24,3.4],[.36,.9],[.5,-.25],[.62,-.55],[.76,.4]),C([.2,-1.3],[.64,1.3]))
   q.turn('body',C([-.1,-18],[.02,-14],[.14,-5],[.27,3],[.38,6],[.52,2],[.66,-6],[.8,-14]),0,C([.3,0],[.42,2],[.56,-1.6],[.8,0]))
   q.turn('head',C([-.05,9],[.12,3],[.3,-5],[.42,-7],[.58,-1],[.78,8]))
   q.turn('hips',C([-.08,11],[.12,6],[.3,-1],[.46,-6],[.62,-4],[.8,4]))
   shrug(q,C([0,0],[.22,1.1],[.36,1.1],[.55,.3],[.75,0]))
   squat(q,C([.1,0],[.3,1.5],[.5,1.4],[.68,.6],[.85,0]))
   puff(q,C([0,-.3],[.36,.1],[.52,.6],[.75,.2]))
   frown(q,C([0,-.2],[.35,.3],[.52,1],[.75,.4]))
  }
  else if(action==='jump'){
   // Crouch, full extension, then the hind legs fold for the flight.
   q.move('body',0,G([0,0],[.1,-.7],[.22,3.4],[.34,5.8],[.5,5]),G([0,0],[.1,.8],[.24,-1.6],[.5,-1]))
   q.turn('body',G([0,0],[.1,2],[.22,-20],[.34,-21],[.5,-10]))
   q.turn('head',G([0,0],[.1,-2],[.25,10],[.5,6]))
   q.turn('hips',G([0,0],[.1,-4],[.25,9],[.36,12],[.5,2]))
   for(const name of hind){
    const s=out(name),a=G([.05,0],[.19,46],[.36,117],[.5,84])
    q.foot(name,{y:G([.06,0],[.19,7.8],[.34,10.7],[.5,9.4])-heel(name,a)[0],z:G([.06,0],[.19,4.1],[.34,8.8],[.5,5.4]),x:s*G([.05,0],[.15,.7],[.34,-1.2],[.5,-.2]),pitch:a,hang:t>.12?.02:0})
   }
   for(const name of fore){
    const s=out(name),a=G([.05,0],[.2,44],[.32,44],[.5,14])
    q.foot(name,{y:G([.05,0],[.2,5.2],[.34,8],[.5,6.2])-heel(name,a)[0],z:G([.05,0],[.2,.5],[.34,.7],[.5,-2.6]),x:s*G([.04,0],[.11,1.4],[.35,1.4],[.5,1]),pitch:a,hang:t>.08?.02:0})
   }
   squat(q,G([0,0],[.1,.8],[.22,0],[.34,0],[.5,.4]));shrug(q,G([0,0],[.1,.6],[.2,.9],[.4,.4]))
   q.move('throat',0,G([0,0],[.1,.8],[.25,0]),0)
   puff(q,G([0,0],[.1,.5],[.25,-.3],[.5,.1]));frown(q,G([0,0],[.1,1],[.25,-.3],[.5,0]))
  }
  else if(action==='attack'){
   // Puffs up on stiff legs, sinks into a crouch, leaps and lands flat on its belly at 1.50.
   const slam=t-1.5,ring=slam>0?exp(-4.5*slam)*(1-smooth((t-2.1)/.2)):0
   const wide=hold(t,1.32,1.44,1.9,2.2),jelly=ring*cos(tau*3.6*slam)
   puff(q,G([0,0],[.15,-.2],[.65,1.2],[.85,1.1],[1.2,.5],[1.4,.1],[1.5,.4],[1.9,.2],[2.12,-.6],[2.3,0])+1.1*jelly)
   squat(q,G([.9,0],[1.1,1.1],[1.2,1.2],[1.34,0],[1.46,0],[1.52,.25],[2,.3],[2.3,0]))
   shrug(q,G([.1,0],[.55,1],[.9,.9],[1.2,.3],[1.88,.4],[2.05,1.5],[2.17,1.3],[2.35,0]))
   swell(q,G([.1,0],[.7,.8],[.9,.7],[1.05,.1],[1.13,0]))
   q.move('throat',0,G([.95,0],[1.15,1.3],[1.28,1.3],[1.36,.2],[1.5,.9],[1.95,.8],[2.25,0]),0)
   q.move('body',0,G([0,0],[.15,-.3],[.6,2],[.85,1.8],[1.1,-1.1],[1.18,-1.3],[1.3,3],[1.38,5.6],[1.44,3.7],[1.5,-1.3],[1.57,-.8],[1.66,-.95],[1.78,-.9],[1.92,-1.05],[2.05,-.65],[2.22,.2],[2.35,0]),
    G([.1,0],[.6,.4],[1.1,1.3],[1.2,1.4],[1.38,-4],[1.5,-7],[1.9,-7],[2.05,-5.7],[2.29,0]))
   q.turn('body',G([0,0],[.6,-8],[.85,-7],[1.1,3],[1.19,3.5],[1.3,-14],[1.38,-10],[1.44,-3],[1.5,1],[1.6,-1],[1.95,0],[2.12,-4],[2.35,0]),
    0,1.8*hold(t,.3,.5,.7,1)*sin(tau*1.7*t)+3*ring*sin(tau*2.4*slam))
   q.turn('head',G([0,0],[.6,-5],[.9,-3],[1.2,-6],[1.35,10],[1.45,-4],[1.5,2],[1.6,-9],[1.8,-5],[2,-7],[2.3,0]),0,-3*ring*sin(tau*2.4*slam-.8))
   q.turn('hips',G([0,0],[.9,3],[1.2,-7],[1.35,11],[1.5,-1],[1.62,2.5],[1.9,0]))
   frown(q,G([0,0],[.3,.2],[1.15,1.1],[1.35,.2],[1.5,1.2],[1.75,.5],[2.3,0])+.4*jelly)
   for(const name of [...fore,...hind]){
    const s=out(name),back=name.endsWith('1'),n=[...fore,...hind].indexOf(name),home=1.88+.05*((n+2)%4)
    const x=3.4*s*glide(t,[[1.24,0],[1.44,1],[home,1],[home+.17,0]])
    const z=glide(t,[[1.23,0],[1.33,back?2.6:-1.4],[1.44,back?0:-7.6],[1.5,back?-3.6:-9.6],[home,back?-3.6:-9.6],[home+.17,0]])
    const a=glide(t,back?[[1.2,0],[1.29,30],[1.36,50],[1.44,22],[1.5,0]]:[[1.2,0],[1.3,30],[1.41,10],[1.5,0]])
    const y=glide(t,back?[[1.22,0],[1.29,5],[1.37,8.2],[1.44,4.4],[1.5,0]]:[[1.22,0],[1.3,5.6],[1.39,7.2],[1.45,4.2],[1.5,0]])
    const step=1.3*hold(t,home,home+.07,home+.1,home+.17)
    q.foot(name,{x,z,y:max(0,y-heel(name,a)[0])+step,pitch:a+8*step,yaw:-s*(back?24:-10)*wide,hang:y>.05?.02:0})
   }
  }
  else if(action==='ranged'){
   // Bubble hex: the sac fills while the charge grows and is squeezed empty at 1.40.
   const fill=G([.15,0],[.35,.15],[1.15,.85],[1.3,.92],[1.4,.35],[1.5,0]),lean=G([0,0],[.25,-.15],[1.1,1],[1.28,1.05],[1.4,.35],[1.52,-.7],[1.75,-.5],[2.4,0])
   const open=G([1.28,0],[1.4,1],[1.6,.85],[1.95,0]),hum=hold(t,.6,1,1.25,1.35)*sin(tau*5*t)
   shrug(q,.8*max(0,lean));squat(q,G([1.35,0],[1.52,1],[1.75,.8],[2.3,0]))
   swell(q,fill+.05*hum)
   puff(q,G([0,0],[.3,.9],[1.2,.1],[1.42,-.6],[1.8,.4],[2.5,0]))
   q.turn('jaw',15*open);q.move('throat',0,1.2*open,0)
   q.turn('head',-3*lean-8*open+G([1.4,0],[1.55,-5],[2,1],[2.5,0]))
   q.move('body',0,1.3*lean+.06*hum,G([0,0],[1.2,1],[1.4,-.5],[1.52,2],[1.8,1.5],[2.5,0]))
   q.turn('body',-6*lean+G([1.4,0],[1.55,-5],[1.9,-2],[2.5,0]))
   frown(q,G([0,0],[1.2,-.4],[1.4,.9],[1.7,.4],[2.4,0]))
  }
  else if(action==='hit'){
   // Flattens back into itself with both lids squeezed.
   const v=G([0,0],[.1,1],[.2,.75],[.45,0]),late=G([.02,0],[.15,1],[.28,.5],[.47,0])
   squat(q,1.1*v);shrug(q,.9*max(v,late));q.move('body',0,-.8*v,1.7*v);q.turn('body',-5*v,0,1.4*late)
   q.move('head',0,-.3*v,.5*late);q.turn('head',5*v,-1.2*late,-1.2*late)
   q.move('throat',0,.9*v,0);puff(q,.5*late);frown(q,1.2*v)
  }
  else if(action==='death'){
   // A last croak, the arms give way, the body settles on the sac and the chin sinks as the air leaves it.
   const fall=G([0,0],[.12,-.35],[.34,-.6],[.55,.55],[.68,1]),flat=G([.45,0],[.72,.6],[1.02,1]),slide=G([.32,0],[.75,.9],[.98,1])
   const air=G([.08,0],[.34,.85],[.44,.85],[.7,.35],[1,0])
   // The floor pushes the sac up and out while it empties.
   swell(q,air);q.move('sac',0,G([.32,0],[.42,1.4],[.5,3.2],[.6,4.2],[.7,3.3],[.85,1.3],[1,.3]),0)
   q.move('throat',0,1.6*G([.38,0],[.58,.9],[.72,1]),0);squat(q,fall>0?.7*fall:0)
   q.move('body',0,-1.35*fall,0);q.turn('body',G([0,0],[.32,-9],[.6,1.5],[.75,.4],[1,0]),0,G([.45,0],[.7,2],[1,0]))
   q.move('jaw',0,.1*flat,0);q.move('head',0,-.95*flat,.2*flat);q.turn('head',G([0,0],[.3,-6],[.65,4],[1,1]),3*flat,1.5*flat)
   for(const s of sides)q.move('gland_'+side(s),0,-.8*flat,0)
   q.turn('hips',G([.5,0],[.8,4],[1,3]))
   puff(q,G([0,0],[.15,.7],[.34,-.3],[.7,.5],[1,0]));frown(q,G([0,0],[.12,1],[.32,-.3],[.7,.9],[1,1.2]))
   place(q,fore,{x:3.4*slide,z:-2.4*slide,yaw:12*slide});place(q,hind,{x:2.6*slide,z:2.4*slide,yaw:-20*slide})
  }
  else if(action==='summon'){
   // Comes up as a closed lump, unfolds front first and shakes the dust off.
   const tuck=1-G([.5,0],[.82,1.12],[.98,1]),shake=hold(t,.72,.82,.92,1.15)*sin(tau*6*(t-.7))
   q.move('body',0,-1.2*tuck,0);q.turn('body',-4*(1-G([.62,0],[.9,1]))+G([.6,0],[.78,-5],[1.02,0]),0,2.6*shake)
   q.move('head',0,-.4*tuck,.1*tuck);q.turn('head',7*tuck,0,-3*hold(t,.76,.86,.95,1.17)*sin(tau*6*(t-.74)))
   q.move('throat',0,1.2*max(0,tuck),0)
   puff(q,G([.6,0],[.84,1],[1.15,0])-.4*tuck+.4*shake);frown(q,1.2*tuck)
   squat(q,.8*max(0,tuck));shrug(q,.5*max(0,tuck));place(q,fore,{z:.4*tuck});place(q,hind,{x:-.4*tuck,z:-.3*tuck})
  }
 }
}
