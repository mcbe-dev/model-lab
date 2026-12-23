// Crystal Snail: a slow, dignified snail under a real spiral shell.
// The shell is one growing tube. It starts at the glowing heart, winds around it twice, gets thicker
// with every turn and opens over the neck. The soft foot crawls on a wave from the tail to the head.
import {sides,side,key,hold,beat,wave,smooth,mix,solid,corners,boneMatrices,cubeMatrix} from './kit.mjs'
import {mul} from './matrix.mjs'
import {rock,violet,gem,ivory} from './paints.mjs'
const {sin,cos,atan2,exp,PI,min,max,abs,floor}=Math
const rad=PI/180
// Middle of the spiral in y and z. Angles run from the back over the top to the front.
const heart=[8.6,5.4],mouth=188,grow=2**(1/8)
const reach=a=>8.6*grow**((a-mouth)/45)
// Segments of 45 degrees from the mouth inwards: width, depth, length and the rows left free by the next turn.
const tube=[[10,6,6,4],[9,5,7,4],[9,5,6,4],[9,5,6,3],[9,5,5,3],[9,4,5,3],[10,4,4,3],[10,4,4,2],
 [11,4,4,2],[11,3,4,2],[12,3,3,2],[12,3,3,2],[12,2,3,2]]
// Crystals on the rim: angle, width, height, sideways offset and lean.
const crystals=[[122,2,3,.6,9],[93,2,4,-.7,-10],[63,3,5,.5,7],[33,3,7,-.4,-6]]
// A box on the rim of the spiral. Its top looks outwards and its front towards the mouth.
const along=(put,a,r,w,h,l,paint,{x=0,t=0,turn=[0,0,0]}={})=>{
 const s=sin(a*rad),c=cos(a*rad),m=r-h/2
 put(x,heart[0]+m*s+t*c-h/2,heart[1]+m*c-t*s,w,h,l,paint,[a-90+turn[0],turn[1],turn[2]])
}
// Links of the foot from the head to the tail: bone, parent, joint, front end, back end, width, height.
// Neighbours differ in width and every other sole sits a quarter unit higher. Faces that share a plane
// are pushed apart by the export, which would swell the boxes and sink the soles.
const links=[
 ['foot_front_1','foot_front_0',-7,-12.5,-6.5,7,2],
 ['foot_front_0','body',-2.5,-8,-2,8,3],
 ['body',null,1,-3,4,9,3],
 ['foot_rear_0','body',4,3,8,7,3],
 ['foot_rear_1','foot_rear_0',7.5,7,12,5,2],
 ['foot_rear_2','foot_rear_1',11.5,11,15,3,2]
]
// Paint. Shell rows count from the outer edge inwards, columns from the mouth back.
const whorl=wide=>f=>{
 const line=f.k%3===2
 if(f.face==='left'||f.face==='right'){
  if(f.j>=wide)return rock[1]
  if(f.j===wide-1)return rock[line?1:2]
  if(f.j===0)return violet[line?3:4]
  if(wide===4&&f.j===2)return rock[line?3:4]
  return violet[line?2:3]
 }
 if(f.face==='top')return f.X>f.W/2-1?violet[line?3:4]:f.X>f.W/2-2?violet[line?1:2]:rock[2]
 if(f.face==='bottom')return rock[f.k%3===2?0:1]
 return f.j===0?violet[3]:violet[f.j<wide?1:0]
}
const keel=f=>{
 if(f.face==='top')return f.k===0?violet[4]:f.k===f.D-1?rock[3]:f.X>f.W/2-1?violet[3]:violet[f.noise(4)>.55?3:2]
 if(f.side<4)return f.j===0?violet[f.k===0?4:3]:violet[1]
 return rock[f.edge?1:2]
}
const lip=f=>{
 if(f.face==='bottom')return f.edge===0?violet[f.k===0?4:3]:f.edge===1?rock[1]:rock[(f.x+f.y)%4?0:1]
 if(f.face==='top')return f.edge===0?violet[4]:violet[f.noise(2)>.5?3:2]
 return violet[f.j===0?4:(f.i+f.k)%4===3?2:3]
}
const socket=f=>rock[f.edge===0?3:0]
const glow=f=>f.side===0||f.side===2?gem[f.y===0?f.k===1?7:6:f.k===1?5:4]:gem[f.X>f.W/2-1?4:2]
// A crystal grows from a dark root to a pale tip. One facet catches the light.
const crystal=f=>{
 if(f.face==='top')return gem[f.edge===0&&f.w>2?5:f.x===0||f.w<3?7:6]
 if(f.face==='bottom')return gem[f.edge===0?0:1]
 const r=(f.j+.5)/f.H,facet=f.x===0?1:f.x===f.w-1?-1:0
 const flash=abs(f.x-f.y+floor(f.H*.3))<1&&r<.7?1:0
 return gem[min(7,max(0,(r<.22?5:r<.5?4:r<.78?3:1)+facet+flash))]
}
const skin=f=>{
 const row=floor(f.y/3),c=(f.around+(row&1)*2)%4,r=f.y%3
 if(f.face==='bottom')return rock[f.k%3?2:1]
 if(f.face==='top'){
  const n=f.noise(5)
  return n>.86?ivory[1]:rock[f.edge===0?6:n>.5?5:4]
 }
 if(f.y===0)return f.noise(3,3)>.72?ivory[1]:rock[6]
 if(f.y===f.h-1)return rock[2]
 return rock[c===0||r===2?3:r===0?5:4]
}
// The sole shows the crawling wave from below. Its sides stay dark above the pale skirt.
const sole=f=>{
 if(f.face==='bottom')return f.X>f.W/2-1?violet[1]:rock[f.k%4<2?4:2]
 if(f.face==='top')return rock[f.edge===0?5:f.noise(6)>.5?4:3]
 return rock[f.j===0?5:f.j===f.H-1?1:f.noise(7)>.6?3:2]
}
const skirt=f=>{
 const fold=f.k%3
 if(f.face==='bottom')return violet[fold===2||f.i%4===3?0:1]
 if(f.face==='top')return violet[fold===2?1:f.i===0||f.i===f.W-1?4:3]
 return violet[fold===2?2:4]
}
const ball=f=>{
 if(f.face==='bottom')return rock[f.edge===0?1:2]
 if(f.face==='top')return f.edge===0?rock[5]:f.noise(9)>.8?ivory[0]:rock[4]
 const n=f.noise(8,3)
 if(f.j===0)return rock[6]
 if(f.j===1&&n>.6)return ivory[1]
 return rock[f.j>f.H-3?1:n>.6?4:3]
}
const lids=f=>{
 if(f.side<4)return violet[f.H===1?f.i%3===2?3:4:f.j===0?4:f.j===f.H-1?1:f.i%4===3?2:3]
 return f.face==='top'?violet[f.edge===0?4:3]:rock[1+(f.x+f.y)%2]
}
// The crown carries a seam from the lid to the back of the ball.
const crown=f=>f.face==='bottom'?rock[1+(f.i&1)]:f.side<4?violet[f.k===0?4:f.i%3===2?1:2]:violet[f.X<1?f.k%2?1:2:f.edge===0?4:3]
const pouch=f=>f.side<4?f.H===1?violet[f.i%3===1?2:3]:f.j===0?violet[4]:violet[f.i%3===1?1:2]:f.face==='top'?violet[f.k===0?4:3]:rock[1+(f.x&1)]
const cuff=f=>f.side<4?violet[f.around%3===2?1:3]:f.face==='top'?violet[f.edge===0?4:2]:rock[f.edge===0?1:2]
const cheek=f=>rock[f.side<4&&f.j===0?6:f.side<4&&f.j===f.H-1?2:f.k===0?5:3]
const stem=f=>{
 if(f.side>=4)return rock[f.edge===0?3:4]
 return f.j%3===0?rock[6]:f.j%3===1?rock[f.noise(3)>.6?5:4]:rock[2]
}
const feeler=f=>f.face==='front'?ivory[4]:violet[f.k<1?4:f.face==='bottom'?1:3]
// Motion. The foot is laid along a path: path(z) gives the lift and the shift of the sole at that place.
// Every link turns and slides so that its ends stay on the path. Returns the pitch of the body.
const front=[['foot_front_0',-2.5,-7],['foot_front_1',-7,-12.5]],rear=[['foot_rear_0',4,7.5],['foot_rear_1',7.5,11.5],['foot_rear_2',11.5,15]]
function lay(q,path){
 const at=z=>{const [y,d]=path(z);return [y,z+d]},slope=(a,b)=>atan2(b[0]-a[0],b[1]-a[1])
 const mid=mix(at(-2.5),at(4),3.5/6.5),pitch=slope(at(-2.5),at(4))
 q.move('body',0,mid[0],mid[1]-1);q.turn('body',pitch/rad)
 for(const list of [front,rear]){
  let from=mid,z=1,turn=pitch
  for(const [name,a,b] of list){
   const to=at(a),y=to[0]-from[0]-(a-z)*sin(turn),d=to[1]-from[1]-(a-z)*cos(turn)
   q.move(name,0,y*cos(turn)-d*sin(turn),d*cos(turn)+y*sin(turn))
   const next=b<a?slope(at(b),to):slope(to,at(b))
   q.turn(name,(next-turn)/rad)
   from=to;z=a;turn=next
  }
 }
 return pitch/rad
}
// One wave runs from the tail to the head. Lifted parts swing forward, resting parts push back.
const ripple=(u,lift,stride,size)=>z=>{
 const a=2*PI*(u+z/size)
 return [lift*max(0,sin(a))**1.5,stride*.45*(cos(a)+cos(3*a)/9)]
}
const join=(...paths)=>z=>paths.reduce((s,f)=>{const [y,d]=f(z);return [s[0]+y,s[1]+d]},[0,0])
// Pull the foot together around the middle.
const gather=k=>z=>[.9*k,-(z-1)*.3*k]
// The stalk telescopes into the head, then the neck slips back below the shell.
function draw(q,stalk,neck=0){
 q.move('eye',0,-2.5*stalk,0);q.move('stalk_1',0,-2.5*stalk,0);q.move('stalk_0',0,-2*stalk,0)
 q.move('neck_1',0,-.8*neck,2.2*neck);q.move('neck_0',0,-.6*neck,2.4*neck)
}
function feel(q,s,pitch,yaw,back=0){
 q.turn('feeler_'+side(s),pitch,yaw);q.move('feeler_'+side(s),0,0,back)
}
// The eye looks around. The stalk starts, the eye arrives last and turns furthest.
const gaze=(q,look)=>['stalk_0','stalk_1','eye'].forEach((name,n)=>q.turn(name,...look(q.t-.09*n).map(v=>v*[.2,.3,.5][n])))
// Soft edge of the foot. It lifts and drops a little behind the sole.
const frill=(q,amp,cycles,size)=>{
 for(const s of sides)for(let n=0;n<5;n++)q.turn('skirt_'+side(s)+'_'+n,0,0,-s*amp*(.5+.5*wave(q.u,links[n][2]/size-.12+(s>0?.06:0),cycles)))
}
// Lobes tuck under their neighbours when the foot draws together.
const tuck=(q,k)=>{for(const s of sides)q.move('skirt_'+side(s)+'_1',0,-.35*k,-.2*k)}
// Set the lowest corner of the turned body on the floor.
let bones
function rest(q){
 const mats=boneMatrices(bones,q.bones)
 q.move('body',0,-min(...bones.flatMap(b=>b.cubes.flatMap(c=>corners(c,mul(mats[b.name],cubeMatrix(c))).map(v=>v[1])))),0)
}
export default {
 id:'crystal_snail',
 description:'A slow, dignified snail under a real spiral shell. Basalt bands follow the violet whorls to a glowing heart, crystals rise along the rim, and the single big eye rides on a thick stalk.',
 attack:'The snail draws its eye down, lowers its shell and gathers its foot like a spring. Then it shoves forward and rams with the rim of the shell.',
 center:10.5,span:35,
 props:{friend:true,airborne:false,heavy:true,collision:{width:.85,height:1.25},
  movement:'A muscular wave runs along the foot from the tail to the head. The shell rocks a beat late and the eye sways on its stalk.'},
 actions:['idle','walk','run','attack','ranged','hit','summon','death'],
 lengths:{idle:5,walk:1.4,run:.8},
 paints:{snail_whorl_4:whorl(4),snail_whorl_3:whorl(3),snail_whorl_2:whorl(2),snail_keel:keel,snail_lip:lip,snail_socket:socket,
  snail_heart:glow,snail_crystal:crystal,snail_skin:skin,snail_sole:sole,snail_skirt:skirt,snail_ball:ball,snail_lids:lids,snail_cheek:cheek,snail_crown:crown,snail_pouch:pouch,snail_cuff:cuff,
  snail_stem:stem,snail_feeler:feeler},
 follow:[{bone:['feeler_tip_left','feeler_tip_right'],hz:2.6,damp:.42,limit:35}],
 // The soft body telescopes: the stalk slides into the head, and both sink into the mouth of the shell.
 touch:[['stalk','eye'],['neck','stalk'],['neck','eye'],['neck_1','foot_front_1'],['body','neck'],['body','stalk'],['body','eye'],
  ['shell','neck'],['shell','stalk'],['shell','eye']],
 build(part,p){
  const at={}
  for(const n of [2,1,0,3,4,5]){
   const [name,parent,z,a,b,w,h]=links[n]
   const put=at[name]=part(name,parent,[0,1,z])
   put(0,n===1||n===3||n===5?.25:0,(a+b)/2,w,h,b-a,'snail_sole')
   if(n<5)for(const s of sides){
    const x=s*(w/2+.3)
    part('skirt_'+side(s)+'_'+n,name,[s*(w/2-.5),.5,(a+b)/2])(x,n&1?.1:.38,(a+b)/2,3,1,b-a-1,'snail_skirt',[0,s*(n===0?-6:n>2?7:0),s*(n&1?-4:-13)])
   }
  }
  at.foot_front_1(0,.15,-12.6,6,1,2,'snail_skirt',[-12,0,0])
  at.foot_rear_1(0,1.5,9.5,3,1,3,'snail_skin')
  // Soft body that rises into the mouth of the shell.
  at.body(0,2.3,-1.6,7,4,5,'snail_skin',[-20,0,0])
  const shell=part('shell','body',[0,3.5,3])
  tube.forEach(([w,h,l,wide],k)=>{
   const a=mouth-45*k
   along(shell,a,reach(a),w,h,l,'snail_whorl_'+wide,{t:k?0:-.8})
   if(k<6)along(shell,a,reach(a)+1,6,2,l-1,'snail_keel',{t:k?0:-.6})
  })
  shell(0,4.2,-1.8,11,2,7,'snail_lip',[-34,0,0])
  shell(0,heart[0]-2,heart[1],12,4,4,'snail_socket')
  shell(0,heart[0]-1,heart[1],14,2,2,'snail_heart')
  crystals.forEach(([a,w,h,x,lean],n)=>{
   const r=reach(a)+.2,s=sin(a*rad),c=cos(a*rad)
   const put=part('crystal_'+n,'shell',[x,heart[0]+r*s,heart[1]+r*c])
   along(put,a,r+h,w,h,w,'snail_crystal',{x:x+lean/14,turn:[0,0,lean]})
   along(put,a-9,r+h*.55,1+(n>1),max(2,h-3),1+(n>1),'snail_crystal',{x:x-lean/5,turn:[0,0,-lean*2.4]})
  })
  const low=part('neck_0','foot_front_0',[0,3,-3.5])
  low(0,1.6,-5.4,6,5,6,'snail_skin',[-16,0,0])
  const head=part('neck_1','neck_0',[0,4.5,-7.5])
  head(0,2.4,-9.2,5,4,5,'snail_skin',[-6,0,0])
  head(0,2.2,-11.6,4,3,2,'snail_skin')
  for(const s of sides){
   part('feeler_'+side(s),'neck_1',[s*1.8,4,-12])(s*2.2,3.4,-13,1,1,3,'snail_feeler',[8,s*-22,0])
   part('feeler_tip_'+side(s),'feeler_'+side(s),[s*2.7,3.6,-14.2])(s*2.95,3.1,-14.9,1,1,2,'snail_feeler',[16,s*-18,0])
  }
  part('stalk_0','neck_1',[0,6,-9.2])(0,5.6,-9.2,4,4,4,'snail_stem')
  part('stalk_1','stalk_0',[0,8.8,-9.2])(0,8.6,-9.2,3,5,3,'snail_stem')
  // The eye ball narrows in steps towards the back and sits in a small cuff.
  const eye=part('eye','stalk_1',[0,13,-9.2])
  eye(0,11.3,-9.3,4,1,4,'snail_cuff')
  eye(0,13,-9.9,8,8,5,'snail_ball')
  eye(0,14,-9.9,10,6,4,'snail_ball')
  eye(0,12,-10.15,6,10,4,'snail_ball')
  eye(0,14,-6.4,6,6,3,'snail_ball')
  eye(0,15,-4.8,4,4,1,'snail_ball')
  eye(0,13,-13,8,8,1,'iris')
  // Lid, cheeks and chin follow a circle around the iris in steps of one unit. Neighbours lie at least
  // a quarter unit apart in depth.
  eye(0,22.1,-10.2,5,1,4,'snail_crown')
  eye(0,21.4,-10.5,8,1,6,'snail_crown')
  eye(0,20.6,-12.9,4,1,3,'snail_lids')
  for(const s of sides){
   eye(s*3.4,20.3,-12.6,4,1,3,'snail_lids',[0,0,s*9])
   eye(s*4.9,18.6,-12.3,2,2,3,'snail_lids',[0,0,s*24])
   eye(s*5,14.8,-12.6,2,4,3,'snail_cheek')
   eye(s*4.5,13,-12.3,2,2,3,'snail_cheek',[0,0,s*-24])
  }
  eye(0,12.3,-12.6,7,1,3,'snail_pouch')
  eye(0,11.6,-12.2,5,1,3,'snail_pouch')
  bones=solid(p.bones)
 },
 pose(q){
  const {t,u,action}=q
  if(action==='idle'){
   const inside=hold(t,2.75,3.25,3.6,4.6),breath=wave(u,0,2)
   lay(q,z=>[0,.4*inside*smooth(-z/12)])
   q.turn('shell',-.8*breath+1.2*inside,0,.7*wave(u,.1));q.move('shell',0,.14+.14*breath,0)
   q.turn('neck_0',.8*wave(u,-.1,2)+3*inside);q.turn('neck_1',1.1*wave(u,-.2,2)-3*inside)
   draw(q,.72*inside)
   gaze(q,t=>[3*wave(t/5,.2,2)-6*hold(t,.5,1,1.7,2.3),key(t,[[.35,0],[1,26],[1.6,24],[2.35,-22],[2.7,-18],[3.1,0]]),4*wave(t/5,.05)+key(t,[[.35,0],[1,-7],[1.6,-6],[2.35,6],[2.7,5],[3.1,0]])])
   for(const s of sides)feel(q,s,10*wave(u,s*.17,s<0?3:2)-6,s*8*wave(u,.1+s*.2,s<0?2:3),1.3*hold(t,2.8+.05*s,3.1,3.8,4.4+.1*s))
   frill(q,5,1,24)
  }else if(action==='walk'||action==='run'){
   const run=action==='run',size=run?21:25,shift=run?1.8:1.6
   const wavy=ripple(u,run?.6:.45,shift,size)
   const pitch=lay(q,join(wavy,z=>[0,run?(z-1)*.02:0])),own=wavy(1)[1]
   // The heavy shell follows late.
   q.turn('shell',-pitch*.8+(run?3:1)+(run?2.6:1.8)*wave(u,-.2),0,(run?1.8:2.2)*wave(u,.12))
   q.move('shell',0,.25+.25*wave(u,-.05),-own*.6-(run?.6:0))
   q.turn('neck_0',(run?4:2)-pitch*.4+1.5*wave(u,.3));q.turn('neck_1',(run?2:0)+1.5*wave(u,.18))
   q.move('neck_0',0,0,-own*.5-(run?1:.2));q.move('neck_1',0,run?.5:0,run?-.8:0)
   q.turn('stalk_0',(run?8:2)+1.6*wave(u,.05),0,2*wave(u,-.02));q.turn('stalk_1',(run?-3:0)+2.2*wave(u,-.07),0,2.4*wave(u,-.12))
   q.turn('eye',(run?-11:-4)-3*wave(u,-.1),0,-3*wave(u,-.16))
   for(const s of sides)feel(q,s,(run?-14:-4)+7*wave(u,s*.2),s*(run?-6:6*wave(u,.3+s*.12)))
   frill(q,run?11:8,1,size)
  }else if(action==='attack'){
   // Eye down, shell forward, foot together, then one long shove. The tail arrives last.
   const low=hold(t,.15,.75,1.78,2.34),coil=hold(t,.5,1.2,1.3,1.5),strike=hold(t,1.3,1.5,1.62,2.05)
   const go=t=>key(t,[[.4,0],[1.22,2.2],[1.3,2.4],[1.5,-6.6,'in'],[1.58,-5.4,'out'],[1.7,-5.6],[2.25,0]])
   const pitch=lay(q,join(gather(.6*coil),z=>[1.3*coil*beat(z,6,9),go(t-(z-1)*.0045)]))
   q.turn('shell',-pitch+key(t,[[.2,0],[.6,-6],[1.2,18],[1.3,16],[1.5,36,'in'],[1.6,28,'out'],[1.7,30],[2.12,0]]),0,key(t,[[1.5,0],[1.56,3],[1.66,-2.5],[1.8,1.2],[2,0]]))
   q.move('shell',0,1.2*coil+2.4*strike,-1.5*coil-3.5*strike)
   draw(q,low,low)
   // The head ducks, so the crown slips below the rim before the shell comes down over it.
   const duck=hold(t,.35,.95,1.74,2.2)
   q.move('eye',0,1.2*duck,2*low+2.6*duck+1.2*strike);q.turn('eye',4*low+34*duck);q.turn('neck_0',-3*coil)
   for(const s of sides)feel(q,s,-10*low,s*-10*low,1.5*low)
   frill(q,10*coil,1,24)
  }else if(action==='ranged'){
   // The shell winds back and trembles, then throws its shards over the resting eye.
   const wind=hold(t,.2,1.1,1.3,1.4),shake=hold(t,.55,1.2,1.34,1.42),after=t-1.4
   const pitch=lay(q,z=>[0,key(t,[[.2,0],[1.2,.9],[1.32,.9],[1.4,-.6,'in'],[1.55,1.6,'out'],[2.4,0]])*smooth((14-z)/20)])
   q.turn('shell',-pitch+key(t,[[.15,0],[1.1,-14],[1.25,-16],[1.4,8,'in'],[1.55,-5,'out'],[1.78,2.5],[2,-1],[2.2,0]]),0,shake*1.1*sin(t*62))
   q.move('shell',0,key(t,[[.2,0],[1.2,.5],[1.32,.5],[1.4,.8,'in'],[1.7,0]]),key(t,[[.2,0],[1.2,1.2],[1.26,1.3],[1.4,-.9,'in'],[1.56,.6,'out'],[2,0]]))
   for(let n=0;n<4;n++){
    const kick=after>0?exp(-after*6)*sin(after*32-n*.6):0
    q.turn('crystal_'+n,shake*4*sin(t*55+n*2)+8*kick*smooth((2.6-t)/.6),0,shake*3.5*sin(t*47+n*1.7))
   }
   const back=key(t,[[1.38,0],[1.5,1,'out'],[1.75,.55],[2.45,0]])
   q.turn('neck_0',-5*back);q.turn('stalk_0',-1.5*wind-6*back);q.turn('stalk_1',1.5*wind-7*back);q.turn('eye',10*back+2*wind)
   draw(q,.28*back)
   for(const s of sides)feel(q,s,-10*wind+16*back,s*(-8*wind+16*back),.8*back)
   frill(q,7*hold(t,.3,1,1.9,2.6),2,24)
  }else if(action==='hit'){
   const snap=key(t,[[0,0],[.1,1,'out'],[.18,.92],[.45,0]]),late=key(t,[[.03,0],[.14,1,'out'],[.22,-.35],[.32,.15],[.45,0]])
   lay(q,z=>[0,.9*snap*smooth((6-z)/14)])
   draw(q,.5*snap,.12*snap)
   q.turn('stalk_0',-5*snap);q.turn('stalk_1',-3*late);q.turn('eye',4*snap+3*late,0,7*late)
   q.turn('shell',-6*late,0,-4*late);q.move('shell',0,.5*snap,.6*snap)
   for(const s of sides)feel(q,s,-14*snap,s*18*snap,1.8*snap)
   frill(q,9*snap,0,24)
  }else if(action==='summon'){
   // A closed shell rises. The foot spreads first, the eye comes up last and shakes off the dust.
   const foot=1-smooth((t-.4)/.45),head=key(t,[[0,1],[.55,1],[.95,-.12],[1.08,.05],[1.2,0]]),dust=hold(t,.6,.7,.8,1.15)
   lay(q,gather(foot))
   q.turn('shell',10*foot,0,dust*5*sin((t-.6)*30));q.move('shell',0,-.1*foot,0)
   draw(q,head,max(0,head))
   q.move('eye',0,0,2*max(0,head));q.turn('eye',10*max(0,head),0,-dust*6*sin((t-.7)*30))
   for(const s of sides)feel(q,s,-12*max(0,head)-8*dust,s*-10*max(0,head),1.5*max(0,head))
   frill(q,16*foot,0,24);tuck(q,foot)
  }else if(action==='death'){
   // Everything soft shrinks into the shell. Without a foot the shell tips over, rocks once and lies still.
   const head=key(t,[[0,0],[.12,-.12,'out'],[.5,1]]),foot=smooth((t-.15)/.4)
   lay(q,gather(foot))
   draw(q,head,max(0,head));q.move('eye',.8*smooth((t-.6)/.3),0,2*max(0,head));q.turn('eye',8*foot)
   q.turn('shell',key(t,[[0,0],[.14,-7,'out'],[.5,4],[.8,0]]))
   const roll=key(t,[[.34,0],[.44,-4],[.78,88,'in'],[.87,76,'out'],[.95,82],[1.01,80]])
   q.turn('body',0,-14*smooth((t-.4)/.45),roll);q.move('body',-3*smooth((t-.4)/.45),0,0)
   for(const s of sides)feel(q,s,-12*foot,s*-10*foot,1.5*foot)
   frill(q,22*foot,0,24);tuck(q,foot)
   rest(q)
  }
 }
}
