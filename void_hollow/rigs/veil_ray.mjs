// A manta of basalt and violet cloth. Four plates per wing bend one after another, so a wave can roll
// from the shoulder to the tip. One drawing runs across all plates in the animal's own coordinates.
import {sides,side,key,hold,beat,wave,smooth,mix,clamp,tau} from './kit.mjs'
import {rock,violet,gem,ivory,patch} from './paints.mjs'
const {sin,cos,abs,min,max,floor,hypot,PI}=Math
// Joints of a wing, measured along the cloth, and the angle of each link above the horizon at rest.
const joints=[6.5,11,15,20],reach=25.5,rest=[-6,5,18,35],axis=[0,1,2,5]
// link, inner edge, width, front, back, thickness. The front edge bulges first and then sweeps back to the tip.
const plates=[
 [0,5.5,3,-8,10,4],[0,8.5,3,-8,9,3],
 [1,10.5,3,-7,9,2],[1,13.5,2,-5,8,2],
 [2,14.5,3,-4,8,2],[2,17.5,3,-2,8,2],
 [3,19.5,2,0,9,1],[3,21.5,2,3,10,1],[3,23.5,2,6,11,1]
]
// Lobes of the loose hem: link, inner edge, width, front, back. Wide and narrow lobes alternate as scallops.
const lobes=[[0,6,3,9,13],[0,9,2,8,11],[1,11,3,8,12],[1,14,1,7,10],[2,15,3,7,11],[2,18,2,7,10]]
const bend=(from,angles,lengths)=>{let [a,b]=from;return angles.map((r,i)=>{const at=[a,b];a+=lengths[i]*cos(r*PI/180);b+=lengths[i]*sin(r*PI/180);return at})}
const elbows=bend([6.5,11],rest,joints.map((v,i)=>(joints[i+1]??reach)-v))
// The whip hangs a little and rises again towards the sting. Joints as [z,y].
const droop=[-9,-5,1,8,14],spine=bend([12,11],droop,[3.5,4,4,4,3])
// Height of a drawn line at a distance from the spine.
const line=(list,u)=>{
 let [a,b]=list[0]
 for(const [c,d] of list){if(u<=c)return c===a?d:b+(d-b)*(u-a)/(c-a);a=c;b=d}
 return b
}
// One broad chevron per wing. Both meet behind the neck and run out into the tips.
const chevron=[[0,-3],[5,-5],[8,-5],[12,-4],[16,-1.5],[20,2],[23,6],[25,9]],tail=[[0,1],[3,3],[7,4.5],[12,4],[16,4.5],[20,6],[23,8.5],[25,10.5]]
const paleFront=[[0,-6],[6,-5.5],[11,-4.5],[15,-2],[19,1],[22,5],[25,9]],paleBack=[[0,9],[6,8],[11,7],[15,6],[19,6],[22,8],[25,10]]
function back(u,z){
 const d=z-line(chevron,u),e=line(tail,u)-z
 if(d>=0&&e>=0)return violet[e<1.1+1.3*abs(sin(PI*u/5))?2:3]
 return rock[patch(floor(u),floor(z)+40,11,3)>.62?4:5]
}
function under(u,z){
 const d=min(z-line(paleFront,u),line(paleBack,u)-z)
 return d<0?rock[d<-1?3:4]:violet[d<1?1:d<2.6?2:3]
}
const darker={[rock[6]]:rock[4],[rock[5]]:rock[3],[rock[4]]:rock[2],[rock[3]]:rock[2],[violet[4]]:violet[2],[violet[3]]:violet[1],[violet[2]]:violet[1],[violet[1]]:violet[0]}
const lit={[rock[5]]:rock[6],[rock[4]]:rock[6],[violet[3]]:violet[4],[violet[2]]:violet[3]}
const paints={}
for(const s of sides){
 for(const [n,[,a,w,z0,z1]] of plates.entries())paints['ray_plate_'+side(s)+n]=f=>{
  const u=a+(s>0?f.i:w-1-f.i)+.5,z=z0+f.k+.5,next=plates[n+1]?.[3]??z1
  // The front edge catches the light. Where the next plate starts further back, the side does too.
  const edge=f.k===0||u>a+w-1&&z<next
  if(f.face==='bottom')return edge?rock[4]:under(u,z)
  // The hem starts on the plates with a scalloped inner line and widens at the tip.
  const hem=z1-z<.6+1.2*abs(sin(PI*(u-1)/5))+max(0,u-20)*.35
  const top=edge?rock[6]:hem?violet[u>19&&z1-z<1.6?4:3]:back(u,z)
  return f.face==='top'?top:f.j===0?lit[top]??top:darker[top]??rock[2]
 }
}
// Boxes on the midline take the same drawing. z0 is the front of the box.
const cloth=(z0,bottom)=>f=>{
 const u=abs(f.i+.5-f.W/2),z=z0+f.k+.5,c=back(u,z)
 return f.face==='top'?c:f.face==='bottom'?bottom(f,u,z):f.j===0?lit[c]??c:darker[c]
}
Object.assign(paints,{
 ray_hem:f=>{
  const corner=f.W>2&&f.k===f.D-1&&(f.i===0||f.i===f.W-1)
  if(f.face==='bottom')return violet[corner||f.k<2?1:2]
  return violet[f.k<1?2:corner||f.k<2?3:4]
 },
 ray_core:cloth(-8,(f,u)=>u>6?rock[3]:violet[f.k<2||f.k>f.D-3?1:2]),
 ray_nape:cloth(-7,f=>rock[2+(f.edge>0)]),
 ray_loin:cloth(1,f=>rock[2+(f.edge>0)]),
 ray_ridge:f=>f.side<4?rock[f.j===0?6:3]:f.face==='bottom'?rock[2+(f.k%4>1)]:rock[f.k===0?6:f.k%4===3?3:f.X<1?6:5],
 ray_belly:f=>{
  const u=abs(f.i+.5-f.W/2)
  if(f.face==='top')return violet[f.edge>0?0:1]
  if(f.face!=='bottom')return violet[f.j===0?3:f.noise(3)>.5?2:1]
  // Four gill slits on each side lean back and outwards.
  const g=f.k-2-(u>3?1:0)
  if(u>1&&u<4&&g>=0&&g<10&&g%3===0)return rock[3]
  return violet[f.edge===0?2:3]
 },
 ray_skull:f=>f.face==='top'?rock[f.edge===0?5:4]:f.face==='bottom'?rock[1+(f.edge>1)]:rock[f.j===0?6:f.j>f.H-3?2:f.noise(6)>.6?5:4],
 // A basalt wedge opens towards the neck and splits the violet hood.
 ray_hood:f=>{
  const wedge=f.k-1.6>f.X*1.7
  if(f.face==='top')return wedge?rock[f.X<1?4:5]:violet[f.k===0?4:f.X>f.W/2-1||f.k>f.D-3?2:3]
  if(f.face==='bottom')return rock[1+(f.edge>0)]
  return f.face==='back'?rock[f.j===0?5:3]:violet[f.j===0?4:f.k>f.D-3?1:2]
 },
 ray_basalt:f=>{
  if(f.face==='bottom')return rock[f.k===0||f.k===f.D-1?2:3]
  if(f.face==='top')return rock[f.k===0?6:f.noise(4)>.6?4:5]
  return rock[f.j===0?6:f.j===f.H-1?2:f.noise(5)>.62?5:4]
 },
 ray_cheek:f=>{
  if(f.side>=4)return rock[f.k===0?5:f.k<4?3:2]
  if(f.j===0)return rock[6]
  return rock[f.j===f.H-1?2:f.k<1?5:f.k<3?4:3]
 },
 ray_chin:f=>{
  if(f.face==='bottom')return violet[f.edge===0?1:f.k<3?3:2]
  if(f.face==='top')return rock[f.k===0?5:f.edge===0?3:0]
  return f.face==='front'?f.j===0?rock[f.X>f.W/2-2?5:6]:f.X<f.W/2-1?rock[0]:violet[2]:f.j===0?rock[5]:violet[1]
 },
 // Head fins: basalt outside, violet lining, a pale rolled lip along the top.
 ray_fin_right:f=>paddle(f,'left'),
 ray_fin_left:f=>paddle(f,'right'),
 ray_tail:f=>{
  const band=f.k>=f.D-1
  if(f.face==='top'||f.side<4&&f.j===0)return band?violet[2]:rock[f.k<1?4:6]
  return band?violet[1]:rock[f.face==='bottom'?2:3]
 },
 ray_barb:f=>ivory[f.k===0?1:f.j===0?4:3]
})
function paddle(f,inner){
 if(f.face===inner)return violet[f.j===0?4:f.j===f.H-1?1:f.k<1?3:2]
 if(f.side>=4)return f.face==='top'?rock[f.k<1?5:6]:violet[f.k%3===1?0:1]
 return rock[f.j===0?6:f.j===f.H-1?2:f.k<f.D/2?5:4]
}
// Raise the links of one wing above their rest shape, root to tip. Angles are measured against the body.
// Twist lowers the front edge, sweep swings the wing forward.
const none=[0,0,0,0]
const lift=(q,s,up,twist=none,sweep=none)=>{
 let a=0
 for(let i=0;i<4;i++){q.turn('wing_'+side(s)+'_'+i,twist[i],s*sweep[i],-s*(up[i]-a));a=up[i]}
}
// The same with angles above the horizon.
const spread=(q,s,angle,twist,sweep)=>lift(q,s,angle.map((v,i)=>v-rest[i]),twist,sweep)
// A stroke rolls outwards: every link starts later and swings wider. The way down is quicker.
const roll=(u,lag)=>sin(tau*(u-lag)-.3*sin(tau*(u-lag)))
const push=(u,lag)=>-cos(tau*(u-lag))
const curl=(q,s,x,y,cx,cy)=>{const n=side(s);q.turn('fin_'+n,x,s*y,0);q.turn('curl_'+n,cx,s*cy,0);q.turn('tip_'+n,cx*.6,s*cy*.8,0)}
export default {
 id:'veil_ray',
 description:'A basalt manta with huge violet cape wings, two curled head fins and a whip tail with a crystal sting. It glides through the dark like a falling cloth.',
 attack:'The ray raises both wings until the tips nearly meet above its back, holds still, then slaps them down so hard that the blow throws it up and forward.',
 center:11,span:54,
 props:{friend:true,airborne:true,slow:true,collision:{width:1.6,height:.9},movement:'A wave rolls through the four links of each wing from the shoulder to the tip. The body heaves against the stroke and the tail follows last.'},
 lengths:{idle:4,fly:1.8},
 paints,
 follow:[
  {bone:sides.flatMap(s=>[0,1,2].map(i=>'hem_'+side(s)+'_'+i)),hz:2.7,damp:.42,limit:20},
  {bone:'tail_4',hz:2.4,damp:.45,limit:16},
  {bone:sides.map(s=>'tip_'+side(s)),hz:2.8,damp:.35,limit:18}
 ],
 build(part){
  const body=part('body',null,[0,11,1])
  body(0,8,1,14,5,18,'ray_core')
  body(0,13,-2.5,10,3,9,'ray_nape')
  body(0,13,5.5,8,2,9,'ray_loin')
  body(0,15,-1.5,4,2,8,'ray_ridge')
  body(0,14,5,2,2,7,'ray_ridge')
  body(0,6,1,10,2,14,'ray_belly')
  body(0,9,11,9,3,4,'ray_basalt')
  // The dorsal fin of a manta sits right before the tail. Here it is a shard.
  body(0,13,9.5,3,2,4,'ray_basalt')
  body(0,13,10,2,4,3,'crystal',[-34,0,0])
  for(const s of sides){
   body(s*6.5,9,-6.5,3,5,5,'ray_basalt')
   body(s*4,10,13.5,3,1,4,'ray_hem',[0,-s*16,s*8])
  }
  const head=part('head','body',[0,11,-5])
  head(0,8,-8,10,9,7,'ray_skull')
  head(0,8,-11.75,8,8,1,'iris')
  head(0,16,-9.25,8,2,8,'ray_hood')
  for(const s of sides){
   head(s*4.75,15,-9.75,3,2,7,'ray_basalt',[0,0,s*10])
   head(s*5.25,8,-10,2,8,6,'ray_cheek')
  }
  const jaw=part('jaw','head',[0,8,-6])
  jaw(0,6,-9.75,10,2,7,'ray_chin')
  for(const s of sides){
   const n=side(s),fin=part('fin_'+n,'head',[s*6.75,10.5,-10]),fold=part('curl_'+n,'fin_'+n,[s*6.75,10,-14]),tip=part('tip_'+n,'curl_'+n,[s*6.3,9.4,-17.25])
   fin(s*6.75,8,-12,2,5,5,'ray_fin_'+n,[5,0,0])
   fold(s*6.55,7.6,-15.6,2,4,4,'ray_fin_'+n,[9,s*8,0])
   tip(s*5.7,7.6,-18.3,2,3,3,'ray_fin_'+n,[2,s*26,0])
   for(let i=0;i<4;i++){
    const [x,y]=elbows[i],r=rest[i]*PI/180,name='wing_'+n+'_'
    const wing=part(name+i,i?name+(i-1):'body',[s*x,y,axis[i]])
    const place=(put,a,w,z0,z1,h,paint)=>{
     const d=a+w/2-joints[i]
     put(s*(x+d*cos(r)),y+d*sin(r)-h/2,(z0+z1)/2,w,h,z1-z0,paint,[0,0,-s*rest[i]])
    }
    plates.forEach(([k,a,w,z0,z1,h],j)=>k===i&&place(wing,a,w,z0,z1,h,'ray_plate_'+n+j))
    const mine=lobes.filter(l=>l[0]===i)
    if(!mine.length)continue
    const mid=mine[0][1]+1.5-joints[i]
    const hem=part('hem_'+n+'_'+i,name+i,[s*(x+mid*cos(r)),y+mid*sin(r),mine[0][3]+.5])
    for(const [,a,w,z0,z1] of mine)place(hem,a,w,z0,z1,1,'ray_hem')
   }
  }
  // Whip tail: each link slips into the one before it.
  let up='body'
  for(const [i,[w,h,d]] of [[3,3,4],[2,2,5],[2,2,5],[1,1,5],[1,1,3]].entries()){
   const [z,y]=spine[i],a=droop[i]*PI/180,link=part('tail_'+i,up,[0,y,z]);up='tail_'+i
   const place=(d0,w,h,d,paint,x=0,yaw=0)=>link(x,y+(d0+d/2)*sin(a)-h/2,z+(d0+d/2)*cos(a),w,h,d,paint,[droop[i],yaw,0])
   place(-.5,w,h,d,'ray_tail')
   if(i===4){place(2,2,2,4,'crystal');place(5.5,1,1,2,'pink');for(const s of sides)place(1,1,1,3,'ray_barb',s*1.2,s*20)}
  }
 },
 pose(q){
  const {t,u}=q
  const both=(angle,twist,sweep)=>sides.forEach(s=>spread(q,s,angle,twist,sweep))
  // The tail in angles above the horizon, measured from its rest curve. It ignores the pitch of the body.
  const whip=(up,pitch=0)=>{let a=pitch;up.forEach((v,i)=>{q.turn('tail_'+i,v-a);a=v})}
  const swish=list=>list.forEach((v,i)=>q.turn('tail_'+i,0,v))
  // x dips a head fin, y turns it inwards. cx and cy do the same for its two outer links.
  const fins=(x,y,cx=0,cy=0)=>sides.forEach(s=>curl(q,s,x,y,cx,cy))
  const links=[0,1,2,3,4]
  if(q.action==='fly'){
   const lag=[0,.07,.15,.24],wide=[15,25,37,50],mean=[-2,3,9,16],pitch=-3.4*wave(u,-.35)
   both(lag.map((l,i)=>mean[i]+wide[i]*roll(u,l)),lag.map(l=>3.4*push(u,l+.03)),lag.map(l=>1.4*push(u,l+.06)))
   q.move('body',0,-1.7*roll(u,.1),.6*wave(u,.1))
   q.turn('body',pitch)
   q.turn('head',2.6*wave(u,-.39))
   q.turn('jaw',2+2*wave(u,-.2))
   whip(links.map(i=>(5+2.6*i)*wave(u,.15-.1*i)),pitch)
   fins(3*wave(u,-.3),2+2*wave(u,-.45),5*wave(u,-.42),3+3*wave(u,-.5))
  }else if(q.action==='idle'){
   const lag=[0,.08,.17,.27],wide=[4,8,14,21],bank=hold(t,1,1.85,2.3,3.4),pitch=2+1.5*wave(u,-.3)
   for(const s of sides)spread(q,s,lag.map((l,i)=>rest[i]+[1,2,2,2][i]+wide[i]*(roll(u,l)+.22*wave(u,.1-l,2))+s*bank*(3+2*i)),lag.map(l=>1.5*push(u,l+.03)),none)
   q.move('body',1.2*bank,-1.1*roll(u,.1),0)
   q.turn('body',pitch,-4*bank,10*bank)
   q.turn('head',-2-1.1*wave(u,-.36),-4*hold(t,.8,1.6,2.1,3.1),-6*bank)
   q.turn('jaw',1.5+1.5*wave(u,-.2,2))
   whip(links.map(i=>(2.4+1.7*i)*wave(u,.15-.09*i)),pitch)
   swish(links.map(i=>2.4*hold(t,1.1+.12*i,2+.1*i,2.4+.12*i,3.45+.1*i)+(.8+.8*i)*wave(u,-.2-.08*i)))
   // The head fins roll in one after the other, as if they tasted the air.
   for(const [s,at] of [[1,.55],[-1,.8]]){const c=beat(t,at,.5)+beat(t,at+2.55,.42)*.7;curl(q,s,-5*c,7*c,12*c,20*c)}
  }else if(q.action==='attack'){
   // Up in a wave, held with the tips almost touching, then down on the floor within a quarter second.
   both([
    [[0,rest[0]],[.25,-15],[.9,46],[1.16,50],[1.4,-14,'in'],[1.53,-20,'out'],[1.78,3],[2.08,-9],[2.36,rest[0]]],
    [[.05,rest[1]],[.3,-6],[.98,84],[1.17,89],[1.3,68,'in'],[1.45,-28,'linear'],[1.57,-38,'out'],[1.86,11],[2.14,1],[2.4,rest[1]]],
    [[.1,rest[2]],[.36,8],[1.05,112],[1.19,119],[1.32,94,'in'],[1.48,-38,'linear'],[1.61,-54,'out'],[1.93,27],[2.2,15],[2.43,rest[2]]],
    [[.14,rest[3]],[.42,28],[1.1,130],[1.21,141],[1.34,112,'in'],[1.5,-38,'linear'],[1.66,-68,'out'],[2,47],[2.26,33],[2.46,rest[3]]]
   ].map(q.key),[0,1,2,3].map(i=>q.key([[.2,0],[.7,-3],[1.15,0],[1.4,5,'in'],[1.6,2],[1.85,-3],[2.3,0]])))
   const pitch=q.key([[0,0],[.28,4],[.95,-8],[1.24,-11],[1.5,8,'in'],[1.7,-14,'out'],[2.02,4],[2.4,0]])
   q.drift(0,q.key([[0,0],[.3,1],[.95,-1.5],[1.24,-1.2],[1.44,-.6],[1.5,0,'in'],[1.72,7,'out'],[1.92,5.4],[2.42,0]]),q.key([[0,0],[.95,1.8],[1.24,2.6],[1.5,.4,'in'],[1.76,-7,'out'],[1.92,-7.4],[2.44,0]]))
   q.turn('body',pitch)
   q.turn('head',q.key([[0,0],[.95,7],[1.24,9],[1.5,-7,'in'],[1.74,9,'out'],[2.06,-3],[2.42,0]]))
   q.turn('jaw',q.key([[.3,0],[1,5],[1.3,6],[1.52,20,'in'],[1.8,8],[2.2,0]]))
   whip(links.map(i=>q.key([[.04*i,0],[.95+.03*i,3+2*i],[1.26,2+2*i],[1.52+.03*i,10+3*i,'in'],[1.74+.04*i,-20-4*i],[2.06+.04*i,6+2*i],[2.34+.025*i,0]])),pitch)
   fins(q.key([[0,0],[1,-9],[1.24,-11],[1.5,8,'in'],[1.8,-4],[2.3,0]]),q.key([[0,0],[1,-9],[1.24,-11],[1.5,6,'in'],[1.8,-2],[2.3,0]]),q.key([[.05,0],[1,-6],[1.26,-8],[1.53,14,'in'],[1.86,-6],[2.36,0]]),q.key([[.05,0],[1,-10],[1.28,-12],[1.54,12,'in'],[1.9,0],[2.36,0]]))
  }else if(q.action==='ranged'){
   // The wings brace low like a tent. The snap leaves the body as one ripple through the cape.
   both([
    [[.05,rest[0]],[.4,-3],[.95,-19],[1.22,-23],[1.4,0,'in'],[1.55,14,'out'],[1.86,-13],[2.16,-2],[2.45,rest[0]]],
    [[.1,rest[1]],[.45,9],[1.02,-20],[1.24,-26],[1.4,4,'in'],[1.62,30,'out'],[1.95,-10],[2.26,10],[2.54,rest[1]]],
    [[.15,rest[2]],[.5,24],[1.08,-20],[1.26,-28],[1.42,6,'in'],[1.7,50,'out'],[2.04,-2],[2.36,26],[2.62,rest[2]]],
    [[.2,rest[3]],[.55,42],[1.12,-17],[1.28,-26],[1.45,2,'in'],[1.78,74,'out'],[2.13,12],[2.46,46],[2.7,rest[3]]]
   ].map(q.key),[0,1,2,3].map(i=>q.key([[.2,0],[1,3],[1.25,3],[1.45,-4],[1.9,2],[2.4,0]])))
   const pitch=q.key([[0,0],[.9,4],[1.22,5],[1.4,0,'in'],[1.6,-10,'out'],[2.05,4],[2.55,0]])
   q.drift(0,q.key([[0,0],[.45,-.5],[1.2,.9],[1.4,.7],[1.62,2],[2.1,-.7],[2.6,0]]),q.key([[0,0],[1.2,1.4],[1.4,.2,'in'],[1.6,4.4,'out'],[2.55,0]]))
   q.turn('body',pitch)
   q.turn('head',q.key([[0,0],[.9,-3],[1.22,-4],[1.4,0,'in'],[1.6,-3,'out'],[2.05,1],[2.55,0]]))
   q.turn('jaw',q.key([[.2,0],[1.2,9],[1.42,16,'in'],[1.8,3],[2.3,0]]))
   whip(links.map(i=>q.key([[.1+.04*i,0],[1.1+.03*i,-5-2*i],[1.3,-6-2*i],[1.48+.03*i,9+2*i,'in'],[1.84+.04*i,-9-2*i],[2.24+.04*i,4+i],[2.62+.03*i,0]])),pitch)
   fins(q.key([[.1,0],[.7,-5],[1.28,-7],[1.44,3,'in'],[1.75,-4],[2.3,0]]),q.key([[.1,0],[.7,5],[1.28,8],[1.44,-13,'in'],[1.8,-5],[2.4,0]]),q.key([[.15,0],[.75,-4],[1.3,-6],[1.47,6,'in'],[1.9,-3],[2.5,0]]),q.key([[.15,0],[.75,9],[1.3,14],[1.46,-20,'in'],[1.95,-4],[2.5,0]]))
  }else if(q.action==='hit'){
   const k=q.key([[0,0],[.1,1,'out'],[.2,.8],[.45,0]]),l=q.key([[.03,0],[.15,1,'out'],[.25,.7],[.47,0]])
   lift(q,1,[-13*k,-35*k,-58*l,-72*l])
   lift(q,-1,[12*k,19*k,24*l,30*l])
   q.move('body',-1.8*k,-.4*k,1.2*k)
   q.turn('body',-4*k,5*k,-16*k)
   q.turn('head',4*k,-7*k,9*l)
   swish(links.map(i=>(i+2)*2*(i<2?k:l)))
   curl(q,1,-6*k,10*k,8*l,20*l);curl(q,-1,-4*k,-5*k,4*l,-8*l)
  }else if(q.action==='summon'){
   // The cape is wrapped around the belly. It opens from the shoulders and shakes out at the tips.
   both([[-64,.42],[-100,.5],[-122,.58],[-140,.66]].map(([v,a],i)=>q.key([[a,v],[a+.34,rest[i]+9+3*i],[min(1.14,a+.5),rest[i]-3],[1.2,rest[i]]])))
   const wrap=q.key([[.4,1],[.86,-.25],[1.06,.08],[1.2,0]])
   q.move('body',0,q.key([[.4,0],[.8,1.6],[1.18,0]]))
   q.turn('body',15*wrap)
   q.turn('head',12*wrap)
   whip(links.map(i=>q.key([[.44+.04*i,-14-9*i],[.84+.04*i,7],[1.02+.03*i,-3],[1.2,0]])),15*wrap)
   fins(8*wrap,10*wrap,12*wrap,26*wrap)
  }else if(q.action==='death'){
   // One last lift, then it glides down like a leaf. Root, middle and tip of the wings settle in turn.
   const pitch=q.key([[0,0],[.2,-7],[.42,5],[.56,-2],[.68,0]])
   q.move('body',0,q.key([[0,0],[.16,.9],[.54,-6,'in'],[.62,-5.5],[.72,-6]]),q.key([[0,0],[.54,-3.4,'linear'],[.8,-4,'out']]))
   q.turn('body',pitch,0,q.key([[0,0],[.2,8],[.4,-6],[.56,0]]))
   q.turn('head',q.key([[.1,0],[.35,-5],[.56,3],[.72,0]]))
   for(const s of sides){
    const d=s>0?0:.04
    spread(q,s,[[-34,.6],[-20,.7],[-1.5,.8],[-5,.92]].map(([v,a],i)=>q.key([[.02*i,rest[i]],[.24+.03*i,rest[i]+18+5*i],[a-.2+d,rest[i]+16+7*i],[a+d,v,'in']])))
   }
   whip([[-21,.72],[-25,.8],[-4,.88],[-8,.95],[-7,1.02]].map(([v,a],i)=>q.key([[.06*i,0],[.34+.03*i,12+4*i],[a-.2,10+4*i],[a,v,'in']])),pitch)
   fins(q.key([[.2,0],[.55,-8],[.78,3,'in']]),q.key([[.2,0],[.55,-5],[.85,6]]),q.key([[.25,0],[.6,-9],[.86,3,'in']]),q.key([[.3,0],[.65,-4],[.95,12]]))
  }
 }
}
