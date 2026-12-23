// The Serket Scorpion: an obsidian scorpion sworn to the goddess Serket. Eight legs with high knees carry a low
// armored back, two raised pincers guard the face and a ringed tail holds a drop of glowing venom over the head.
import {sides,side,wave,smooth,hold,beat,ring,step,mix} from './kit.mjs'
import {mul,rotation,euler,about} from './matrix.mjs'
import {colors,ramp,tone,plate,glow,draw} from './paints.mjs'
const {gold,turq,light}=colors,{sin,cos,PI,min,max,abs}=Math
// Obsidian runs from deep plum to pale lavender. The sheen on faces that look up turns blue.
const obs=ramp('140d28 22164a 38276e 5b42a6 9c86e4 e6dcff'),sheen=ramp('13122e 1e1d50 303481 4a59bb 86a4f0 e0ebff')
// Beaten gold with a glint on every fifth texel of a narrow face.
const hammered=plate(gold,{base:2.6,seed:11,mottle:.6})
const beaten=f=>f.side===5?tone(gold,(f.x+f.y)%4===1?1:2):!f.wall&&min(f.w,f.h)<4&&f.x%5===1?tone(gold,4):hammered(f)
// Glossy shell: a calm dark field, one crisp lit edge and at most one short glint near the corner.
// Row 0 is the upper edge of a wall and the rear edge of a face that looks up.
const shell=(list,{base=2,glint=false,rim=2,foot=1,under=.8,top=sheen}={})=>f=>{
 if(f.side===5)return tone(list,base-under+(f.edge===0?-1:0))
 const own=f.wall?list:top
 if(f.y===0&&f.h>1)return tone(own,base+rim)
 if(glint&&f.w>4&&f.h>4&&(f.x===1&&f.y>1&&f.y<f.h-2||f.x===2&&f.y===2))return tone(own,base+1)
 return tone(own,base-(f.h>2&&f.y===f.h-1?foot:0)+(f.w>5&&(f.x===0||f.x===f.w-1)?-.5:0))
}
// A leg or an arm. Its outer and upper edge catches the light. Row 0 lies at the far end, which is brighter.
const limb=(list,{base=2,line=2,tip=.6}={})=>f=>{
 if(!f.wall)return tone(list,base+(f.edge===0?.6:0))
 const up=f.wx>0?f.i:f.W-1-f.i,far=f.j<f.H/2,t=base+(far?tip:0)
 if(f.side%2===0)return tone(list,up===0?t+line-(far?0:1):t-1)
 return tone(list,t+(up===0?line:up===f.W-1&&f.W>2?-1:0))
}
const back=shell(sheen,{base:2,foot:.6})
const key={g:gold[2],G:gold[3],Y:gold[4],o:gold[1],t:turq[3],T:light[2],L:light[4],l:light[1],w:light[5],k:obs[0],d:obs[1]}
// The venom shines through a rounded window in the bulb.
const window=['.......','..lTT..','.lTLLT.','.TLwLT.','.lTLTl.','..lTl..','.......']
// The scarab from above, rear end first. A seam parts the wing cases.
const beetle=['.GoG.','GGoGG','GYoYG','YGoGY','ooooo','.GYG.']
const wing=['GGGGG','GTtTG','GtTtG','GGGGG']
const angles=[-50,-22,12,46,78,104,130],lengths=[6.2,6,5.8,5.7,5.6,5.4],rad=PI/180
const along=([x,y,z],a,n)=>[x,y+cos(a*rad)*n,z-sin(a*rad)*n]
// Joints of the tail as [0,y,z]. Angles count from straight up toward the front.
const joints=lengths.reduce((l,n,i)=>[...l,along(l.at(-1),angles[i],n)],[[0,11.6,13]])
const stinger=[[126,3.4],[148,3.4],[172,3.4]].reduce((l,[a,n])=>[...l,along(l.at(-1),a,n)],[joints[6]])
const tail=['tail_1','tail_2','tail_3','tail_4','tail_5','bulb','sting']
// Hip, knee and floor mark of the left legs, front to rear.
const limbs=[
 {hip:[6.3,8.3,-2.5],knee:[12.8,15.4,-5.8],tip:[17.8,0,-8.4]},
 {hip:[6.6,8.3,2],knee:[13.8,16.2,1.8],tip:[20,0,1.4]},
 {hip:[6.6,8.3,6.6],knee:[13.8,16.2,9.8],tip:[20,0,11.4]},
 {hip:[6.2,8.3,11],knee:[12.4,15.6,18.4],tip:[17.2,0,22]}]
const flip=(v,s)=>[v[0]*s,v[1],v[2]]
const shoulder=[6,8.5,-11.5],elbow=[13.6,7.4,-18.4],wrist=[17.4,12.4,-17.2]
const tetrapod=(s,i)=>(i%2===0)===(s>0)?0:.5
export default {
 id:'serket_scorpion',color:'#38276e',size:{width:1.4,height:1.2},view:{span:72,center:15,yaw:.56,pitch:.36},
 story:'An obsidian scorpion sworn to the goddess Serket. It guards the lower chambers with raised pincers and strikes over its own head.',
 strike:.47,lengths:{idle:3,walk:.5,attack:1.6,hit:.4,death:2.5},
 notes:{
  attack:'It rears back, snaps both pincers shut and stabs over its head into the ground between them.',
  death:'It scrabbles, flips onto its back and curls its legs in while the tail sinks to the floor.'},
 paints:{
  plate:f=>f.face==='top'&&f.y>0&&f.y===(abs(f.x-(f.w-1)/2)<1.1?3:2)&&abs(f.x-(f.w-1)/2)<3?gold[3]:back(f),
  skirt:back,
  core:shell(obs,{base:1.4,rim:.6}),
  belly:shell(obs,{base:3,rim:1,under:.2,top:obs}),
  shield:back,
  face:shell(obs,{base:2}),
  brow:shell(obs,{base:1.4,rim:3,top:sheen}),
  leg:limb(obs,{base:2,line:1.4,tip:.6}),
  shin:limb(obs,{base:2.6,line:1.2,tip:0}),
  point:limb(obs,{base:3,line:1,tip:.4}),
  nail:f=>obs[f.wall&&f.j<1||f.side===4?5:4],
  gold:beaten,
  claw:shell(obs,{base:2,glint:true,under:-.2}),
  finger:shell(obs,{base:2.4,rim:1.8,under:-.2}),
  teeth:f=>tone(obs,(f.wall?f.around:f.y)%2===0?3:5),
  tail:shell(obs,{base:2,glint:true,top:obs}),
  ridge:shell(obs,{base:3,rim:1.4,top:obs}),
  bulb:draw(shell(obs,{base:1.6,rim:2,top:obs}),key,{face:'side',rows:window}),
  eye:draw(glow(light,{base:2.8,power:3}),key,{rows:['TLLT','LwwL','TLLT']}),
  drop:glow(light,{base:1.6,power:3.4}),
  scarab:draw(beaten,key,{face:'top',rows:beetle}),
  wing:draw(beaten,key,{face:'top',rows:wing}),
  jaw:shell(obs,{base:3.2,rim:1.4,top:obs}),
  gem:glow(light,{base:1.4,power:2.4})
 },
 build(part){
  const body=part('body','root',[0,9,2])
  body(0,5,3.6,9,3,19,'belly')
  body(0,6.6,3.4,12,5,18,'core')
  const rump=part('rump','body',[0,10,10])
  ;[[-1.4,11.2,10],[2.4,11.7,9],[6.1,11.4,8],[9.7,10.6,7],[13,9.4,5]].forEach(([z,y,top],i)=>{
   const b=i<4?body:rump,w=i<3?4:3
   b(0,y,z,top,3,5,'plate',{turn:[8,0,0]})
   for(const s of sides)b(s*(top/2+w*.33),y-.9,z,w,3,5,'skirt',{turn:[8,0,s*34]})
  })
  const head=part('head','body',[0,9.5,-4])
  head(0,6,-8,14,5,9,'face')
  head(0,10.4,-8,10,3,9,'shield',{turn:[14,0,0]})
  for(const s of sides)head(s*5.7,9.6,-8,4,3,8,'shield',{turn:[14,0,s*30]})
  head(0,8.6,-12.3,15,1,1,'gold')
  // Two burning eyes under a slanted brow.
  head(0,9.4,-12,10,3,3,'face')
  for(const s of sides){
   head(s*2.7,9.2,-13.3,4,3,2,'eye',{turn:[0,0,-s*14]})
   head(s*2.9,12,-12.7,5,1,4,'brow',{turn:[6,0,-s*18]})
  }
  // A golden scarab spreads its wings over the head shield.
  head(0,12.8,-6.2,5,2,6,'scarab',{turn:[14,0,0]})
  head(0,12.4,-9.9,3,2,2,'gem',{turn:[14,0,0]})
  for(const s of sides)head(s*4,12.7,-6.5,5,1,4,'wing',{turn:[14,-s*24,s*10]})
  for(const s of sides){
   const jaw=part('jaw_'+side(s),'head',[s*2.2,7.5,-11.5])
   jaw(s*2.1,4.6,-13,3,4,4,'jaw')
   jaw(s*1.6,3.2,-14,2,3,2,'point')
   const arm=part('arm_'+side(s),'head',flip(shoulder,s))
   arm.bar(flip(shoulder,s),flip(elbow,s),4,4,'leg')
   const fore=part('forearm_'+side(s),'arm_'+side(s),flip(elbow,s))
   fore.bar(flip(elbow,s),flip(wrist,s),5,5,'leg')
   const [X,Y,Z]=flip(wrist,s),claw=part('claw_'+side(s),'forearm_'+side(s),[X,Y,Z])
   claw(X,Y-3.5,Z-3.4,8,7,7,'claw')
   claw(X,Y-4,Z-1.6,9,8,2,'gold')
   claw(X+s*2.5,Y-3,Z-8.6,4,6,5,'finger',{turn:[0,-s*12,0]})
   claw(X+s*2.8,Y-2.5,Z-12.4,3,5,5,'finger',{turn:[0,s*14,0]})
   claw(X+s*1.7,Y-1.5,Z-15.2,2,3,3,'point',{turn:[0,s*30,0]})
   claw(X+s*.5,Y-1.5,Z-9,1,3,5,'teeth',{turn:[0,-s*12,0]})
   const finger=part('finger_'+side(s),'claw_'+side(s),[X-s*2.4,Y,Z-5.6])
   finger(X-s*2.6,Y-2.5,Z-8.4,3,5,6,'finger',{turn:[0,s*10,0]})
   finger(X-s*2.7,Y-2,Z-12.2,2,4,4,'finger',{turn:[0,-s*14,0]})
   finger(X-s*2,Y-1,Z-14.6,1,2,3,'point',{turn:[0,-s*28,0]})
   finger(X-s*1,Y-1.5,Z-8.8,1,3,5,'teeth',{turn:[0,s*10,0]})
   limbs.forEach(({hip,knee,tip},i)=>{
    const [h,k,t]=[hip,knee,tip].map(v=>flip(v,s)),n='_'+(i+1)+'_'+side(s)
    const upper=part('upper'+n,'body',h)
    upper.bar(h,k,4,3,'leg')
    const lower=part('lower'+n,'upper'+n,k)
    lower.bar(mix(k,t,-.1),mix(k,t,.12),4,3,'leg',{extra:0})
    lower.bar(mix(k,t,.08),mix(k,t,.5),3,2,'shin',{extra:0})
    lower.bar(mix(k,t,.36),mix(k,t,.43),3,2,'gold',{extra:0}).inflate=.4
    lower.bar(mix(k,t,.46),mix(k,t,.86),2,2,'point',{extra:0})
    lower.bar(mix(k,t,.84),mix(k,t,.975),1,1,'nail',{extra:0})
   })
  }
  tail.slice(0,5).forEach((name,i)=>{
   const seg=part(name,i?tail[i-1]:'rump',joints[i]),a=joints[i],b=joints[i+1],w=[8,7,6,6,5][i],n=along([0,0,0],angles[i]-90,w/2)
   const out=(p,k)=>p.map((v,q)=>v+n[q]*k)
   seg.bar(a,b,w,w-(i<2?1:0),'tail')
   seg.bar(mix(a,b,.82),mix(a,b,.98),w+1,w+(i<2?0:1),'gold',{extra:0})
   // A spike on the outer side of every segment.
   seg.bar(out(mix(a,b,.2),.9),out(mix(a,b,.72),1.25),2,3,'ridge',{extra:0})
  })
  const bulb=part('bulb','tail_5',joints[5])
  bulb.bar(mix(joints[5],joints[6],-.05),mix(joints[5],joints[6],1.15),6,7,'bulb')
  const sting=part('sting','bulb',joints[6])
  sting.bar(stinger[0],stinger[1],4,4,'tail')
  sting.bar(stinger[1],stinger[2],3,3,'point')
  sting.bar(stinger[2],stinger[3],2,2,'point')
  const tip=stinger[3],drop=part('drop','sting',tip)
  drop(tip[0],tip[1]-1.4,tip[2],1,2,1,'drop')
  drop(tip[0],tip[1]-3.2,tip[2],2,2,2,'drop')
  sting.locator('venom',tip)
 },
 legs:Object.fromEntries(sides.flatMap(s=>limbs.map(({tip},i)=>[side(s)+'_'+(i+1),{hip:'upper_'+(i+1)+'_'+side(s),knee:'lower_'+(i+1)+'_'+side(s),tip:flip(tip,s),splay:true}]))),
 arms:Object.fromEntries(sides.map(s=>[side(s)+'_claw',{hip:'arm_'+side(s),knee:'forearm_'+side(s),foot:'claw_'+side(s),pole:[s,-.5,.4]}])),
 follow:[{bone:'drop',hz:2.4,damp:.25,limit:35}],
 pace:{distance:5/.57,most:2.6},
 touch:[],
 pose(q){
  // Clips fill these lists. The joints are set once at the end.
  q.coil=angles.map(a=>a)
  q.sway=tail.map(()=>0)
  q.claw=Object.fromEntries(sides.map(s=>[s,{x:0,y:0,z:0,pitch:-52,yaw:-12,roll:0,open:32,level:.5}]))
  q.move('body',0,-.6,0)
  motion[q.action](q)
  tail.forEach((name,i)=>{
   const own=q.coil[i]-angles[i],up=i?q.coil[i-1]-angles[i-1]:0
   const a=angles[i]*rad
   // The sway swings a joint sideways at a right angle to its own direction.
   q.turn(name,...euler(mul(rotation([own-up,0,0]),about([0,sin(a),cos(a)],q.sway[i]*rad))))
  })
  // A dying body comes down on its shell.
  if(q.fall)q.rest(['body','rump','head','tail_1'],q.fall)
  // Pincers are aimed from the head. They turn with it, less so while level is above 0.
  const o=q.spot('head',[0,0,0]),[x,y,z]=[[1,0,0],[0,1,0],[0,0,1]].map(v=>q.spot('head',v).map((n,i)=>n-o[i]))
  const facing=[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0],lean=euler(facing)[0]
  for(const s of sides){
   const c=q.claw[s],[pitch,yaw,roll]=euler(mul(facing,rotation([c.pitch-lean*c.level,s*c.yaw,s*c.roll])))
   q.turn('finger_'+side(s),0,s*(c.open-8),0)
   q.hand(side(s)+'_claw',{at:q.spot('head',[s*(wrist[0]+c.x),wrist[1]+c.y,wrist[2]+c.z]),pitch,yaw,roll})
  }
 }
}
const each=f=>sides.forEach(s=>limbs.forEach((l,i)=>f(side(s)+'_'+(i+1),s,i)))
// Fold a leg in its own plane. lift raises the upper leg, fold bends the knee, below 0 is down and inward.
const tuck=(q,s,i,lift,fold)=>{
 const {hip,tip}=limbs[i],dx=(tip[0]-hip[0])*s,dz=tip[2]-hip[2],l=Math.hypot(dx,dz),axis=[-dz/l,0,dx/l],end='_'+(i+1)+'_'+side(s)
 const yaw=Math.atan2(s,(i-1.5)*.12)-Math.atan2(dx,dz)
 q.turn('upper'+end,...euler(mul(about([0,1,0],yaw),about(axis,lift*rad))))
 q.turn('lower'+end,...euler(about(axis,fold*rad)))
}
const bend=(q,list,w=1)=>list.forEach((a,i)=>q.coil[i]+=(a-angles[i])*w)
const cocked=[-60,-38,-8,30,68,106,136],stab=[14,45,70,87,99,110,124]
const motion={
 idle(q){
  const u=q.u,t=q.t,flick=hold(t,1.55,1.8,2.15,2.6),tap=beat(t,1.95,.12)
  q.move('body',.25*wave(u,.1),.22*wave(u),0)
  q.turn('body',.5*wave(u,.2))
  tail.slice(0,5).forEach((n,i)=>{q.sway[i]+=(1.6+i*.5)*wave(u,-.09*i)})
  q.sway[5]-=3.5*wave(u,-.3);q.sway[6]-=2*wave(u,-.3)
  bend(q,cocked,.45*flick)
  q.coil[5]-=10*flick-26*tap;q.coil[6]-=14*flick-44*tap
  for(const s of sides){
   const c=q.claw[s]
   c.open+=-18*hold(t,s>0?.2:1.3,s>0?.55:1.65,s>0?.75:1.85,s>0?1.3:2.4)
   c.y+=.35*wave(u,s>0?.1:.3);c.pitch+=2*wave(u,s>0?.15:.4)
   q.turn('jaw_'+side(s),0,s*5*wave(u,.05,4)*hold(t,.3,.6,1.1,1.5))
  }
 },
 walk(q){
  const u=q.u
  each((n,s,i)=>q.foot(n,step(u,{at:tetrapod(s,i)+i*.02,duty:.57,stride:5,lift:4.6})))
  q.move('body',.4*wave(u,.1),.2*wave(u,.1,2),0)
  q.turn('body',0,1.2*wave(u,.05),1*wave(u,.12))
  tail.slice(0,5).forEach((n,i)=>{q.sway[i]+=(1.4+i*.7)*wave(u,-.1*i-.1);q.coil[i]+=-1.5*i+1.2*wave(u,-.08*i,2)})
  for(const s of sides){
   const c=q.claw[s]
   c.y+=.5*wave(u,s>0?.1:.6);c.z+=.5*wave(u,s>0?.3:.8);c.open-=6
  }
 },
 attack(q){
  const t=q.t,T=q.strike
  const rear=q.key([[0,0],[.3,1],[.46,1.08],[.64,0],[1.6,0]])
  const lunge=q.key([[0,0],[.46,0],[.68,1],[1.04,1],[1.44,0]])
  const shake=ring(t,T,11,7)
  q.move('body',0,.6*rear+1.2*lunge,1.4*rear-5*lunge)
  q.turn('body',-8*rear+14*lunge+.6*shake)
  q.turn('rump',-6*rear+10*lunge)
  q.turn('head',-3*rear-6*lunge)
  const whip=min(1,max(0,(t-.48)/(T-.48)))**1.2,free=q.key([[1.02,1],[1.34,-.12],[1.5,.03],[1.6,0]])
  tail.forEach((n,i)=>{
   const coil=q.key([[0,0],[.34+i*.012,1],[.5,1.06]])*(1-whip),hit=t<1.02+(6-i)*.006?whip:free
   q.coil[i]+=(cocked[i]-angles[i])*coil+(stab[i]-angles[i])*hit
   q.sway[i]+=shake*.8
  })
  for(const s of sides){
   // The pincers snap shut in front, then pull back and make room for the sting.
   const c=q.claw[s],snap=q.key([[0,0],[.42,0],[.62,1],[1.06,1],[1.45,0]]),part=q.key([[0,0],[.6,0],[T,1],[1.06,1],[1.4,0]])
   c.x+=.8*rear-7*snap+5*part;c.y+=1.4*rear-2.6*snap;c.z+=.6*rear-3*snap+5*part
   c.yaw+=-14*rear+32*snap;c.pitch+=-8*rear+40*snap;c.open+=16*rear-24*snap
  }
 },
 hit(q){
  const k=q.key([[0,0],[.1,1,'out'],[.16,.94],[.4,0]])
  q.move('body',0,-2.2*k,2.4*k)
  q.turn('body',-5*k,3*k)
  bend(q,cocked,.6*k)
  for(const s of sides){const c=q.claw[s];c.x-=6*k;c.y+=3*k;c.z+=1*k;c.pitch-=20*k;c.yaw+=26*k;c.open-=18*k}
 },
 death(q){
  const t=q.t,wild=hold(t,0,.12,.5,.75),fold=smooth((t-.55)/.25),limp=smooth((t-.82)/.42)
  const sunk=smooth((t-.88)/.34),over=q.key([[0,0],[.7,0],[1.15,1.03,'in'],[1.3,.985],[1.45,1]]),twitch=beat(t,1.72,.12)
  q.move('body',0,-1.2*wild,0)
  q.turn('body',3.5*wild*wave(t*2.4),4*wild*wave(t*1.6,.2),180*over+4*wild*wave(t*3))
  each((n,s,i)=>{
   const p=wave(t*3.2,tetrapod(s,i)+i*.1)*wild,last=smooth((t-.95-i%2*.12)/.55)
   q.foot(n,{z:1.8*p,y:max(0,p)*3,free:fold})
   tuck(q,s,i,-34-28*last-6*twitch,-4-(20+4*(i%2))*last-10*twitch)
  })
  q.fall=fold
  bend(q,cocked,hold(t,0,.15,.45,.8));bend(q,[-104,-106,-104,-98,-92,-86,-80],limp*(1-sunk));bend(q,[-91,-90,-89,-89,-90,-92,-112],limp*sunk)
  tail.forEach((n,i)=>{q.sway[i]+=12*wave(t*2.2,-.1*i)*wild+[10,18,25,29,31,28,20][i]*limp})
  for(const s of sides){
   const c=q.claw[s]
   c.level=.5*(1-limp);c.x+=.6*limp;c.y-=1.7*limp;c.pitch+=46*limp;c.yaw-=14*limp;c.open+=8*limp-24*wild*max(0,wave(t*3,s*.25))
  }
 }
}
