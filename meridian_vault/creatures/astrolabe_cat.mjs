import {TAU,clamp,smooth,hump,hold,bounce,recoil,shut,sides} from '../kit.mjs'
import {quadruped,limb,keys,topple} from '../rig.mjs'
const {sin,cos,atan2,asin,PI}=Math
// The tail arch: how far each segment leans back, its length and its thickness.
const arch=[[68,5,3],[40,5,3],[9,5,3],[-26,4.4,2],[-62,4.3,2],[-104,3,2]]
const tail=arch.map((_,i)=>'tail'+(i+1))
// Bend one joint of the tail: a positive curl opens the arch backward, a positive side leans it to +X.
const wag=(q,i,curl,side=0)=>{const a=arch[i][0]*PI/180;q.turn(tail[i],curl,side*sin(a),-side*cos(a))}
// Tip the whole arch over around its root, so it can lie down on either side of the body.
const tip=(q,angle)=>{
 const a=angle*PI/180,l=arch[0][0]*PI/180,y=cos(l),z=sin(l),s=sin(a),c=cos(a),k=1-c,deg=180/PI
 q.turn('tail1',atan2(y*z*k,c+z*z*k)*deg,asin(y*s)*deg,atan2(z*s,c)*deg)
}
// The tail pose that brings the ring around the right side of the head, within reach of a paw.
const reach=[[-91,11,27],[0,4,12],[21,3,3],[26,1,1],[26,13,-7],[18,4,-2]]
// The hoop hangs a little turned toward the light, and the inner ring rolls about its own axis.
const stars=(q,turns)=>{q.turn('hoop',0,-24);q.turn('inner',0,360*turns+40)}
// Eight bars make an octagon around a point.
const octagon=(b,paint,y,z,r,[w,h,d])=>{for(let i=0;i<8;i++)b(paint,r*sin(i*TAU/8),y+r*cos(i*TAU/8),z,w,h,d,-i*45)}
const bands=(w,rows)=>{const r=rows.map(c=>c.repeat(w));return {front:r,side:r,back:r}}

export default {
 id:'astrolabe_cat',action:'bat',
 story:'A pale vault cat that hangs a brass astrolabe from the tip of its tail. It bats the ring to set the stars turning.',
 view:{span:39,center:14.5,yaw:.66,pitch:.2},size:{width:.7,height:1.2},egg:['#dbe3e8','#4f6a8c'],
 limbs:quadruped,
 springs:{
  ear1:{hz:3.6,damp:.4,limit:16},ear3:{hz:3.6,damp:.4,limit:16},
  ring:{hz:2.4,damp:.6,limit:18,hang:1},bell:{hz:3,damp:.2,limit:35,hang:.7}
 },
 ramps:{
  coat:'7483a0 9dadc4 c5d1de dbe4ea ebf1f3 fdfefd',
  milk:'9a98a8 c2c1ca e2e2e0 f6f5ef fffef8 ffffff'
 },
 inks:{a:'5d7a9d',M:'fbfaf4',h:'4a4a6b',H:'b8707c',u:'64618a'},
 surfaces:{
  // Amber around a tall slit, under a dark upper lid.
  iris({x,y,W,side}){
   if(side!=='front')return '34446b'
   if(y===0)return '34446b'
   if(x===(W-1)/2)return '14152a'
   return y===1?(x===0?'fff3c4':'f7c04a'):'e39a33'
  }
 },
 marks:{
  face:{front:[
   '..a.aa.a..',
   '..a.aa.a..',
   '....aa....',
   '..........',
   '....MM....',
   '..MMMMMM..',
   '.aMMMMMMa.'],
   side:[
   '.......',
   '.......',
   '.......',
   '..aaa..',
   '.......',
   '..aaa..',
   '.......'],
   top:[
   '..........',
   'aaa....aaa',
   '..........',
   '....aa....',
   '..a.aa.a..',
   '..a.aa.a..',
   '..a.aa.a..']},
  muzzle:{front:['....','.uu.']},
  ear4:{front:['.hh.','.HH.']},
  ear3:{front:['.h.']},
  chest:{side:[
   '.aa..a',
   '.aa..a',
   '.aa..a',
   '.aa..a',
   '..a...',
   '......'],
   top:[
   'aaaaaa',
   '..aa..',
   '..aa..',
   'aaaaaa',
   'aaaaaa',
   '......']},
  loin:{side:[
   'aa..aa..',
   'aa..aa..',
   'aa..aa..',
   'aa..aa..',
   '........'],
   top:[
   '..a..',
   '..a..',
   'aaaaa',
   'aaaaa',
   '..a..',
   '..a..',
   'aaaaa',
   'aaaaa']},
  collar:{front:['.......','.......','yGyGyGy'],side:['.....','.....','yGyGy'],back:['.......','.......','yGyGyGy']},
  haunch:{side:['....','aaa.','.aa.','....','aa..']},
  arm:{side:['...','...','...','aaa','...'],front:['..','..','..','aa','..']},
  shin:{side:['..','aa','..','aa','..'],front:['..','aa','..','aa','..'],back:['..','aa','..','aa','..']},
  thick:bands(3,['.','.','a','a','.','.']),
  thin:bands(2,['.','.','a','a','.']),
  end:{...bands(2,['a','a','a','a','a']),top:['aa','aa']}
 },
 build({j,b}){
  j('torso',0,10,4)
  b('fur:coat@loin',0,9.75,3.5,5,5,8)
  j('chest',0,11,0,'torso')
  b('fur:coat@chest',0,9.75,-2.5,6,6,6)
  b('fur:milk',0,9.25,-5.25,4,5,2)
  b('fur:coat',0,12.5,-4.5,5,4,4,0,20)
  b('cloth:robe@collar',0,12.75,-5,7,3,5,0,20)
  j('bell',0,11.5,-7.6,'chest')
  b('plate:gold',0,10.5,-7.9,2,2,2)
  j('head',0,14,-5,'chest')
  b('fur:coat@face',0,17.5,-8.5,10,7,7)
  b('fur:milk@muzzle',0,15.25,-12.5,4,2,2)
  b('plain:rose',0,16,-13.25,2,1,1)
  for(const s of sides)b('fur:milk',s*5.25,15.75,-10.25,1,3,3,s*-8)
  j('eyes',0,17.5,-12,'head')
  for(const s of sides)b('iris:ink',s*2.5,17.5,-11.8,3,3,1)
  for(const s of sides){
   j('ear'+(s+2),s*3,21,-7.5,'head')
   // Four steps make a pointed ear that leans outward.
   for(const [w,h,out,up] of [[4,2,0,.4],[3,1,.3,1.9],[2,1,.6,2.9],[1,1,.9,3.9]])b('fur:coat'+(w>2?'@ear'+w:''),s*(3+.98*out+.2*up),21+.98*up-.2*out,-7.5,w,h,2,s*-11)
  }
  let y=11,z=7
  arch.forEach(([lean,long,w],i)=>{
   const a=lean*PI/180,n=w>2?6:5
   j(tail[i],0,y,z,i?tail[i-1]:'torso')
   j('fluff'+(i+1),0,y+long/2*cos(a),z+long/2*sin(a),tail[i])
   b('fur:coat@'+(i===5?'end':w>2?'thick':'thin'),0,y+long/2*cos(a),z+long/2*sin(a),w,n,w,0,lean)
   y+=long*cos(a);z+=long*sin(a)
  })
  j('ring',0,y,z,'tail6')
  b('plate:gold',0,y-1,z,1,2,1)
  const c=y-7
  j('hoop',0,y-1,z,'ring')
  octagon(b,'plate:gold',c,z,5,[4,1,2])
  j('inner',0,c,z,'hoop')
  octagon(b,'plate:copper',c,z,3.4,[3,1,1])
  j('star',0,c,z,'hoop')
  b('star',0,c,z,2,2,2)
  b('jade',0,c,z,3,3,1,45)
  for(const s of sides){
   limb(j,b,(s+2)+'1',{parent:'chest',hip:[s*2.25,9,-3.5],knee:[s*2.25,5.5,-2.7],ankle:[s*2.25,2,-3.5],thigh:['fur:coat@arm',2,3],shin:['fur:coat@shin',2,2],paw:['fur:milk',3,3]})
   limb(j,b,(s+2)+'3',{parent:'torso',hip:[s*2,9,5.5],knee:[s*2,5.5,4.7],ankle:[s*2,2,5.8],thigh:['fur:coat@haunch',3,4],shin:['fur:coat@shin',2,2],paw:['fur:milk',3,3]})
  }
 },
 clips:{
  idle:[4.5,(q,u)=>{
   const up=hold(u,.46,.55,.72,.82),flick=hump(u,.2,.25)+hump(u,.26,.31)
   q.move('torso',0,-.16*(1-cos(TAU*2*u)),0)
   q.turn('chest',-.8*(1-cos(TAU*2*u)))
   // A glance aside, then a long look over the shoulder at its own stars.
   q.turn('head',keys(u,[0,0],[.1,2],[.3,2],[.4,0],[.46,-4],[.56,16,'out'],[.72,16],[.84,0],[1,0]),keys(u,[0,0],[.09,17,'out'],[.32,17],[.42,0],[.46,4],[.56,-50,'out'],[.72,-50],[.84,0],[1,0]),-8*up)
   q.size('eyes',1,shut(u,.07,4.5)*(1-.88*hold(u,.61,.64,.66,.69))*shut(u,.8,4.5))
   q.turn('ear1',-6*flick,24*flick,-10*flick)
   q.turn('ear3',-8*up,-12*hump(u,.35,.45))
   for(let i=0;i<6;i++)wag(q,i,1.2*(sin(TAU*u-.5*i)+sin(.5*i))+(i>3?-8*hump(u,.12,.42):0),1.6*(sin(TAU*u-.6*i)+sin(.6*i)))
   stars(q,u)
  }],
  walk:[.65,(q,u)=>{
   q.walk(u,{gait:'amble',duty:.62,reach:3.2,lift:1.6,toe:24,bob:.3,pitch:1,roll:1.6,yaw:2})
   for(const s of sides)for(const a of [1,3])q.foot('leg'+(s+2)+a,{x:-.45*s})
   const a=TAU*(u-.31)
   q.turn('chest',-1*sin(2*a),-3.4*cos(a),-3*cos(a))
   q.turn('head',1.2*sin(2*a-.6),1.6*cos(a),1.4*cos(a))
   for(let i=0;i<6;i++)wag(q,i,.6*sin(2*TAU*u-.5*i),2.1*sin(TAU*u-.6*i))
   stars(q,.06*sin(TAU*u))
  }],
  bat:[3.2,(q,u,t)=>{
   const [first,second]=[1.4,1.9],low=hold(t,.2,.36,.6,.78),sit=hold(t,.58,.92,2.62,3.06),part=(from,for_)=>1-(1-clamp((t-from)/for_))**2
   const out=i=>hold(t,.46+.03*i,1.18+.012*i,2.46-.03*i,3.04-.02*i),near=hold(t,.56,.76,2.84,3.04),far=hold(t,.76,.94,2.66,2.86)
   // It looks up, crouches with a wiggle, then sits up and turns aside to make room for the ring.
   q.turn('torso',32*sit-7*low,-28*sit+3.4*sin(TAU*5.5*t)*hold(t,.3,.36,.56,.64));q.move('torso',0,-3.4*sit-1.3*low,1*sit+.5*low);q.turn('chest',-4*sit-2*low)
   q.foot('leg31',{x:3*near,z:near,yaw:-20*near,y:5*near*(1-near)})
   q.foot('leg11',{x:3*far,z:-.6*far,yaw:-20*far,y:5*far*(1-far)+1.5*hump(t,.98,1.2)})
   const gaze=keys(t,[0,[0,0,0]],[.16,[17,10,0],'out'],[.36,[17,10,0]],[.55,[6,16,0]],[.95,[-30,20,3],'out'],[1.35,[-30,20,3]],[1.55,[-31,31,-4],'out'],[1.85,[-32,20,3]],[2.07,[-27,34,-6],'out'],[2.4,[-32,22,4]],[2.62,[-32,22,4]],[3,[0,0,0]],[3.2,[0,0,0]])
   q.turn('head',...gaze)
   q.size('eyes',1,shut(u,.8,3.2))
   for(let i=0;i<6;i++)q.turn(tail[i],...reach[i].map(v=>v*out(i)))
   // The right paw: raised, struck, followed through, twice.
   q.limp(hold(t,1,1.18,2.4,2.62),'leg11')
   const up=[42,24,-2,57,-5],hit=[41,59,-19,30,-12],past=[68,66,-22,3,-38]
   const arm=keys(t,[1,[0,0,0,0,0]],[1.27,up],[1.33,up],[first,hit,'in'],[first+.1,past,'out'],[1.67,up],[1.82,up],[second,hit,'in'],[second+.1,past,'out'],[2.15,past],[2.34,up],[2.62,[4,0,0,10,0]])
   q.turn('leg11',arm[0],arm[1],arm[2]);q.turn('shin11',arm[3]);q.turn('paw11',arm[4])
   stars(q,part(first,.7)+2*part(second,1.3))
   q.turn('hoop',0,0,keys(t,[first,0],[first+.22,-26,'out'],[second,0,'in'],[second+.25,-40,'out'],[2.42,4],[2.64,-13],[2.9,0]))
  }],
  hit:[.4,(q,u)=>{
   const k=recoil(u)
   q.turn('torso',15*k);q.turn('chest',-31*k);q.move('torso',0,1.3*k,1.2*k)
   q.turn('head',16*k,-14*k,5*k)
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   for(const s of sides)q.turn('ear'+(s+2),50*k,0,-s*34*k)
   q.firm(k,'ear1','ear3')
   for(let i=0;i<6;i++){wag(q,i,(i?-3:12)*k);if(i<5)q.size('fluff'+(i+1),1+.45*k,1,1+.45*k)}
   stars(q,0)
  }]
 },
 death:[2.4,'The cat stiffens and rolls onto its side. Its tail sinks around the astrolabe, whose rings fall flat and stop.',(q,u)=>{
  const shock=hold(u,0,.06,.12,.24),rest=smooth((u-.46)/.2),{roll}=topple(q,u),fall=smooth((u-.3)/.3)
  q.turn('torso',5*shock);q.turn('chest',-6*shock);q.move('heart',-5*roll,0,-2*roll)
  q.turn('head',14*shock-8*rest,0,5*bounce(u,.57,.06));q.move('head',3*roll,0,0)
  q.size('eyes',1,1-.88*Math.max(hold(u,0,.05,.12,.2),smooth((u-.5)/.08)))
  for(const s of sides)q.turn('ear'+(s+2),30*shock+14*rest)
  for(let i=0;i<5;i++)q.size('fluff'+(i+1),1+.4*shock,1,1+.4*shock)
  // The tail stays up while the body rolls, then it drops in front of it with the ring leaning on its bow.
  const drop=clamp((u-.48)/.2)**2
  for(const s of sides){q.turn('leg'+(s+2)+3,(s<0?46:30)*rest);q.turn('shin'+(s+2)+3,-22*rest)}
  tip(q,-90*roll-90*drop+7*bounce(u,.73,.05))
  ;[14,-9,-6,-1,1,12].forEach((v,i)=>q.turn(tail[i],v*drop))
  q.move('tail1',-1.2*drop,0,0);q.move('ring',-.6*drop,0,0)
  q.firm(roll,'ear1','ear3');q.firm(Math.max(drop,.5*smooth((u-.3)/.1)),'ring')
  stars(q,0)
  q.turn('ring',-23*drop);q.turn('hoop',0,-86*drop);q.turn('inner',0,140*drop)
  q.land(1,'ring','hoop','inner','star')
 }]
}
