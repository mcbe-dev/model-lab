import {TAU,smooth,hump,hold,bounce,recoil,shut,sides} from '../kit.mjs'
import {limb,keys,ring} from '../rig.mjs'
const {sin,cos,min,max}=Math
// Bowed legs: every knee points outward as well as along the body.
const legs=Object.fromEntries(sides.flatMap(s=>sides.map(a=>{
 const k=''+(s+2)+(a+2)
 return ['leg'+k,{shin:'shin'+k,paw:'paw'+k,bend:[s*.2,0,-a]}]
})))
const books=['book1','book2','book3','book4']
// Lean the row: `a(i)` is the angle of book i, positive to the back. A leaning book rides up on its lower edge.
const lean=(q,a)=>books.forEach((b,i)=>{const v=a(i);q.turn(b,v);q.move(b,0,Math.abs(sin(v/57.3))*(i%2?.9:1.4),0)})
// How high an ankle must lift so that a rear paw tipped onto its toes by v degrees stays above the floor.
const tip=v=>2*cos(v/57.3)+3.1*sin(v/57.3)-2
// A snort blows both jowls outward.
const puff=(q,v)=>{for(const s of sides){q.turn('jowl'+(s+2),6*v,0,s*17*v);q.size('jowl'+(s+2),1+.1*v,1,1+.06*v)}}

export default {
 id:'bookend_bulldog',action:'brace',
 story:'A stout bulldog with a brass bookend jaw. It braces against the end of a shelf so no volume falls.',
 view:{span:36,center:11.2,yaw:.64,pitch:.2},size:{width:.95,height:1.4},egg:['#d9b08c','#8a3440'],
 limbs:legs,
 springs:{
  jowl1:{hz:2.4,damp:.26,limit:22,guard:[1,0,0]},jowl3:{hz:2.4,damp:.26,limit:22,guard:[-1,0,0]},
  ear1:{hz:3,damp:.35,limit:20},ear3:{hz:3,damp:.35,limit:20},
  tag:{hz:2.6,damp:.2,limit:30,hang:.7},tail:{hz:3.6,damp:.35,limit:16},
  book1:{hz:3.6,damp:.3,limit:5},book2:{hz:3.2,damp:.3,limit:5},book3:{hz:3.4,damp:.3,limit:5},book4:{hz:3,damp:.3,limit:5}
 },
 ramps:{
  brass:'4a2a1c 7f4b22 b47a30 dca043 f7cb66 fff0ae',
  coat:'4a2c30 80504a ae7a62 cfa07e e6c4a0 f8e4c6',
  white:'7a6a72 a99a9a d2c5ba ece2d0 f9f3e2 ffffff',
  mask:'231722 3a2630 553a40 76534f 9c7466 c29a82',
  navy:'111a2c 1b2b44 27405e 37587a 5279a0 86a8c6',
  wine:'2c0f1c 4c1828 742537 9c3a45 c25a5a e59a86',
  pine:'0f2a2a 174240 215c54 32786a 53998a 92c6b2',
  tome:'3a2016 5f3620 8a5530 b27a45 d3a266 efcf98'
 },
 surfaces:{
  // A short tight coat: calm flanks, a lit back line and a warm belly.
  short({x,y,W,H,side,seed,hash}){
   const r=hash((x+seed)>>1,y>>1,seed)
   if(side==='bottom')return r<.3?1:2
   if(side==='top')return x===0||x===W-1?3:r<.16?3:4
   if(y===0)return H>2?(r<.35?5:4):4
   if(y===H-1&&H>2)return r<.5?1:2
   return y===1&&H>4&&r>.8?4:y===H-2&&H>4&&r<.4?2:3
  },
  // Polished brass: a hot upper lip, a mirror band and a dark lower edge.
  brass({x,y,W,H,side,seed,hash}){
   if(side==='bottom')return hash(x>>1,y>>1,seed)<.3?1:2
   if(side==='top')return y===H-1?5:x===0||x===W-1?4:3
   if(y===H-1&&H>1)return 1
   const g=x-y-1
   if(side==='front'&&(g===0||g===1||g===3))return 5
   return y===0?4:x===0||x===W-1?2:3
  },
  // A bound book: a spine with gold bands on the visible flank and ivory pages on every cut edge.
  book({x,y,W,H,h,d,side}){
   const leaf=k=>d>2?k>0&&k<d-1:k===1
   if(side==='top')return x>=W-1||!leaf(H-1-y)?(x>=W-1?4:3):x%3===1?'e6d2a8':'fff4d5'
   if(side==='bottom')return leaf(y)?1:2
   if(side==='right')return y===0?4:y===1||y===H-2?'e2a95a':d>2&&x===1&&y>2&&y<H-3?'f8d78c':x===W-1?2:3
   if(side==='left')return leaf(W-1-x)&&y<H-1&&y?(y%3===1?'d9c69c':'f5e7c4'):y?2:3
   return y===0?4:x===0||x===W-1||y===H-1?2:3
  }
 },
 inks:{a:'553a40',h:'9c7466',f:'f9f3e2',l:'ece2d0',z:'ae7a62',Z:'80504a'},
 marks:{
  face:{front:[
   '....zffz....',
   '....zffz....',
   '.zzzzffzzzz.',
   'zhhhhffhhhhz',
   'zhhhhaahhhhz',
   'zhhhhaahhhhz',
   '.haaaaaaaah.',
   '..hhffffhh..',
   '..hffffffh..'],
   side:[
   '........',
   '........',
   'z.......',
   'hz......',
   'hz......',
   'hz......',
   'hz......',
   'z.......',
   '........']},
  lip:{front:['hhhaahhh','kkkkkkkk','kkkkkkkk'],side:['h..','k..','k..'],top:['33333333','33333333','33444433']},
  bib:{front:[
   '..ffffff..',
   '.ffffffff.',
   '.ffffffff.',
   '.ffffffff.',
   '..ffffff..',
   '..ffffff..',
   '...ffff...'],bottom:['1122222211','1111221111']},
  toes:{front:['.....','.-.-.']},
  strap:{side:Array(10).fill('GrG')},
  jowl:{side:['....','....','.2..','...2','.2..','....']},
  // One clean mirror band and a rivet at either end keep the big jaw calm.
  jaw:{front:['4445544444','53355333.5','1355333331','1111111111'],side:['4444444','3333353','3333313','1111111']},
  saddle:{side:['GyGGyGGyGGyGG','rrRrrRrrRrrRr'],top:['yGGGGGGGGy',...Array(11).fill('GrrrrrrrrG'),'yGGGGGGGGy']},
  plate:{front:['..y..y..','........','...oo...','..oYYo..','...oo...'],back:['..y..y..','........','...oo...','..oYYo..','...oo...']}
 },
 build({j,b}){
  j('torso',0,9.5,2)
  b('short:coat',0,10,-3,13,9,9)
  b('short:coat',0,9.5,5.25,10,8,9)
  b('short:white@bib',0,8.5,-7.75,10,7,2)
  b('cloth:robe@strap',0,10,.4,14,10,3)
  // The neck roll keeps the head joined to the chest when it pushes forward.
  b('short:coat',0,13,-7.25,9,6,4)
  j('saddle',0,14,1.5,'torso')
  b('cloth:robe@saddle',0,14.5,1.5,10,2,13)
  for(const [n,z] of [['end1',-4.5],['end3',7.5]]){
   j(n,0,15,z,'saddle')
   b('plate:gold@plate',0,18,z,8,5,1)
   b('plate:gold',0,20.9,z,4,1,1)
   b('lamp:jade',0,21.8,z,2,1,1)
  }
  const shelf=[['navy',7,8,3,-2.4],['wine',6,6,2,.35],['pine',7,7,3,3.1],['tome',6,6,2,5.4]]
  shelf.forEach(([c,w,h,d,z],i)=>{
   j(books[i],0,15.5,z,'saddle')
   b('book:'+c,0,15.5+h/2,z,w,h,d,0,i===3?7:0)
  })
  j('tag',0,8.5,-9,'torso')
  b('plate:gold',0,6.5,-9.1,3,3,1)
  b('lamp:jade',0,6.5,-9.5,1,1,1)
  j('tail',0,12,9.5,'torso')
  b('short:coat',0,12.7,10.4,3,3,3,0,-20)
  b('short:mask',.6,14.2,11.3,2,2,2,20,-35)
  j('head',0,13.5,-6.5,'torso')
  b('short:coat@face',0,15,-11,12,9,8)
  b('short:mask@lip',0,12.75,-15.5,8,3,3)
  b('plain:ink',0,15,-15.6,4,2,2)
  j('jaw',0,11.5,-9.5,'head')
  b('brass:brass@jaw',0,10,-14.75,10,4,7)
  for(const s of sides)b('plain:ivory',s*3,12.8,-17.6,2,2,1)
  j('eyes',0,15.5,-15,'head')
  for(const s of sides)b('eye:ink',s*4,15.5,-14.8,2,2,1)
  j('brow',0,17.4,-15,'head')
  for(const s of sides)b('short:coat',s*3.4,17.5,-14.9,5,2,2,s*11)
  for(const s of sides){
   j('jowl'+(s+2),s*5.2,14,-13,'head')
   b('short:white@jowl',s*5.9,11.6,-13.4,3,6,4,s*4)
   j('ear'+(s+2),s*4.2,19.2,-9,'head')
   b('short:mask',s*5.1,19.8,-9,3,2,4,-s*12)
   b('short:mask',s*6.8,18.6,-9.3,2,4,3,s*10)
  }
  for(const s of sides){
   limb(j,b,(s+2)+'1',{hip:[s*5,9,-3.5],knee:[s*5.7,5.2,-2.6],ankle:[s*5.2,2,-3.6],thigh:['short:coat',5,5],shin:['short:coat',4,4],paw:['short:white@toes',5,6,.8]})
   limb(j,b,(s+2)+'3',{hip:[s*3.75,8.5,6.5],knee:[s*4.25,5,5.6],ankle:[s*3.85,2,6.7],thigh:['short:coat',4,6],shin:['short:coat',3,4],paw:['short:white@toes',5,5]})
  }
 },
 clips:{
  idle:[4,(q,u,t)=>{
   const breath=1-cos(TAU*2*u),look=hold(u,.34,.43,.56,.67),snort=hump(u,.17,.23),chew=keys(u,[.72,0],[.77,1,'out'],[.83,1],[.87,-.8],[.92,-.8],[.97,0])
   q.move('torso',0,-.17*breath,0);q.turn('torso',.7*sin(TAU*2*u-.6))
   // One snort, a slow look over the shoulder, then the heavy jaw is shifted into place.
   q.turn('head',4*hump(u,.09,.2)-9*snort+.8*sin(TAU*2*u-1.2)-3*look,-26*look,-5*look+1.5*chew);q.move('head',0,0,-.7*snort)
   puff(q,snort)
   q.move('jaw',.8*chew,0,0);q.turn('jaw',-7*snort-3*hump(u,.72,.96),0,3*chew)
   q.move('brow',0,-.35*hold(u,.34,.43,.56,.67)-.4*snort,0)
   q.size('eyes',1,shut(u,.2,4)*shut(u,.36,4)*shut(u,.63,4)*shut(u,.94,4))
   q.turn('ear3',0,0,9*hump(u,.4,.45));q.turn('tail',0,12*sin(TAU*6*u)*hold(u,.44,.48,.58,.64))
   lean(q,i=>(i%2?-2.4:-1.7)*ring(t,.8+.05*i,2.4,3))
  }],
  walk:[.7,(q,u)=>{
   q.walk(u,{gait:'amble',duty:.62,reach:2.8,lift:1.4,toe:16,bob:.35,roll:4.2,yaw:2.6,pitch:1})
   const a=TAU*u
   q.move('torso',.5*cos(a-1.95),.35,0)
   // The heavy head stays level and nods late.
   q.turn('head',-3-1.8*sin(2*a-2.6),-3.2*sin(a-.4),-3.4*cos(a-1.95));q.turn('jaw',-1.2-1.2*sin(2*a-3.4))
   q.turn('tail',0,11*sin(a-1.4))
   lean(q,i=>1.6*sin(2*a-1.2-.3*i))
  }],
  brace:[2.8,(q,u,t)=>{
   const notice=hold(t,.46,.58,.72,.94),low=hold(t,.76,1.04,2.05,2.38),back=hold(t,.98,1.08,1.36,1.5),shove=hold(t,1.36,1.54,1.86,2.25)
   const huff=hump(t,2,2.3),proud=hold(t,2.26,2.42,2.5,2.74),shake=hold(t,1.02,1.12,1.4,1.52)*sin(TAU*t*20/3)
   // The row tips forward book by book, then its full weight comes, then the dog shoves it upright again from the front.
   lean(q,i=>-(i===3?28:22)*keys(t,[.12+.05*(3-i),0],[.36+.05*(3-i),.7,'in'],[.98,.7],[1.08,1,'out'],[1.42+.03*i,1],[1.64+.04*i,0,'back']))
   q.turn('end1',-23*keys(t,[.3,0],[.51,.68,'in'],[.98,.68],[1.08,1,'out'],[1.42,1],[1.64,0,'back'])+1.2*shake)
   q.turn('end3',6*ring(t,1.72,3,6))
   q.turn('torso',3*notice-3*hump(t,.5,.66)-1*low+4*back-1*shove,0,1.1*shake)
   q.move('torso',0,-1.3*low+.3*shove,.9*back-1.6*shove)
   for(const s of sides){
    const d=s>0?0:.09,step=hold(t,.78+d,.92+d,2.2+d,2.34+d)
    q.foot('leg'+(s+2)+'1',{x:s*1.5*step,z:-1.7*step,y:1.1*hump(t,.76+d,.94+d)+.9*hump(t,2.18+d,2.36+d)})
   }
   q.turn('head',6*notice-14*low+4*back+6*shove-6*huff+5*proud+.9*shake,-22*notice,-6*notice);q.move('head',0,-1.1*low,-1.2*notice-.7*low+.5*back-.5*shove)
   q.turn('jaw',-8*notice-9*huff+3*back);q.move('jaw',0,0,-.6*back)
   puff(q,huff);q.firm(.5*notice,'jowl1','jowl3')
   q.size('eyes',1,(1+.18*notice)*(1-.8*hold(t,.98,1.08,1.62,1.8))*shut(t/2.8,2.4/2.8,2.8));q.move('brow',0,.5*notice-.6*low+.3*proud,0)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*(12*notice-10*low))
   q.turn('tail',10*notice,8*shake+16*sin(TAU*5*t)*hold(t,2.2,2.3,2.5,2.7))
  }],
  hit:[.4,(q,u)=>{
   const k=recoil(u)
   // Too heavy to be pushed: only the head tucks in and the loose parts wobble.
   q.move('torso',0,-.6*k,.6*k);q.turn('torso',1.5*k,0,2*k)
   q.turn('head',-14*k,-10*k,7*k);q.move('head',0,-.5*k,.8*k)
   q.turn('jaw',4*k);q.move('brow',0,-.6*k,0);puff(q,.9*k)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*14*k)
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   lean(q,i=>(6+i)*k);q.turn('end3',7*k);q.turn('tail',-16*k)
  }]
 },
 death:[2.4,'It huffs, its legs splay out and it flops onto its belly with its jaw on the floor. The books topple against each other but stay on the harness.',(q,u,t)=>{
  const huff=hold(u,0,.08,.14,.26),sag=smooth((u-.14)/.19),slip=smooth((u-.32)/.14)**1.5,rest=smooth((u-.46)/.12)
  q.turn('torso',3*huff-3*sag*(1-slip)+2.4*bounce(u,.52,.05),0,1.6*sin(TAU*5*t)*sag*(1-slip))
  q.move('torso',0,-1.8*sag-3.7*slip,0)
  // The feet slip away on the floor, the front pair forward and the rear pair backward, until the belly lands. Then the legs lie loose.
  q.limp(smooth((u-.42)/.05))
  for(const s of sides){
   const f=s+2+'1',h=s+2+'3'
   q.foot('leg'+f,{x:s*(1.2*sag+3.1*slip),z:-5.6*slip,y:.9*min(1,2.5*slip),yaw:-s*38*slip})
   q.foot('leg'+h,{x:s*(1.2*sag+2.1*slip),z:5.9*slip,y:tip(75*slip),pitch:-75*slip,yaw:s*30*slip})
   q.turn('leg'+f,72,-s*38,0);q.turn('paw'+f,-70)
   q.turn('leg'+h,-82,s*30,0);q.turn('shin'+h,16);q.turn('paw'+h,-68)
  }
  q.turn('head',9*huff-3*sag-4*rest+3*bounce(u,.6,.05),0,3*rest);q.move('head',0,-.6*sag-1.1*rest,-.5*rest)
  q.turn('jaw',-13*huff);puff(q,.8*huff+.7*rest+.5*hump(u,.74,.88));q.move('brow',0,.4*huff-.5*rest,0)
  q.size('eyes',1,1-.88*max(hold(u,.02,.06,.1,.18),smooth((u-.44)/.08)))
  q.firm(rest,'jowl1','jowl3','tag')
  for(const s of sides)q.turn('ear'+(s+2),0,0,s*8*rest)
  q.turn('tail',-14*rest)
  // The landing starts the row: each book knocks over the next until the rear bookend holds them.
  lean(q,i=>(i===3?14:21)*keys(u,[.5+.035*i,0],[.6+.035*i,1,'in'],[.63+.035*i,.88],[.67+.035*i,1]))
  q.turn('end3',18*keys(u,[.68,0],[.73,1,'out'],[.77,.85],[.82,1]))
  q.land(1,'jowl1','jowl3','ear1','ear3','tag','tail',...books)
 }]
}
