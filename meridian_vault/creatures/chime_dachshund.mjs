import {TAU,smooth,hump,hold,bounce,recoil,shut,sides} from '../kit.mjs'
import {limb,keys,ring,topple} from '../rig.mjs'
const {sin,cos,min,max}=Math
const legs=Object.fromEntries(sides.flatMap(s=>sides.map(a=>{
 const k=''+(s+2)+(a+2)
 return ['leg'+k,{shin:'shin'+k,paw:'paw'+k,bend:[0,0,-a]}]
})))
const bells=['bell1','bell2','bell3'],ears=['ear1','ear3','lobe1','lobe3'],tail=['tail1','tail2','tail3']
// A wave that enters at the chest and leaves at the hips. `v` gives the angle at 0 chest, 1 middle, 2 hips.
const wave=(q,v,k)=>{
 const f=(bone,x)=>q.turn(bone,k==='pitch'?x:0,k==='yaw'?x:0,k==='roll'?x:0)
 f('torso',v(1));f('chest',v(0)-v(1));f('hips',v(2)-v(1))
}

export default {
 id:'chime_dachshund',action:'ring',
 story:'A long dachshund with three brass bells on a rail along its back. It shakes them to call the archivists.',
 view:{span:51,center:10.5,yaw:.78,pitch:.24},size:{width:.8,height:1.2},egg:['#2a1c22','#e08a45'],
 limbs:legs,
 springs:{
  ear1:{hz:2.4,damp:.32,limit:34,guard:[1,0,0]},ear3:{hz:2.4,damp:.32,limit:34,guard:[-1,0,0]},
  lobe1:{hz:2,damp:.28,limit:38,guard:[1,0,0]},lobe3:{hz:2,damp:.28,limit:38,guard:[-1,0,0]},
  tail1:{hz:3.4,damp:.4,limit:16},tail2:{hz:3,damp:.36,limit:20},tail3:{hz:2.6,damp:.32,limit:26},
  bell1:{hz:1.5,damp:.14,limit:50,hang:.85},bell2:{hz:1.8,damp:.14,limit:50,hang:.85},bell3:{hz:2.2,damp:.14,limit:50,hang:.85},
  clap1:{hz:3.6,damp:.2,limit:13,hang:.5},clap2:{hz:3.2,damp:.2,limit:13,hang:.5},clap3:{hz:2.8,damp:.2,limit:13,hang:.5}
 },
 ramps:{
  coat:'150f1a 241a26 362833 4f3c47 7a646c bfabab',
  tan:'4e1f18 7c3820 aa5a30 cd7f47 e8a86c fbd6a4',
  velvet:'29131a 432022 63332d 85493a ad7054 dba783'
 },
 surfaces:{
  // A short glossy coat: one crisp lit line under the back, a calm dark flank and a dim belly.
  gloss({x,y,W,H,w,h,side,seed,hash}){
   const r=hash((x+seed)>>2,y,seed),ridge=h>w
   if(side==='bottom')return hash(x,y>>2,seed)<.3?0:1
   if(side==='top'){
    const i=min(x,W-1-x)
    if(i===0)return ridge?3:hash(x,(y+seed)>>2,seed)<.4?5:4
    return i===1&&W>5?3:2
   }
   if(y===0)return ridge||W<12?(H>2?4:3):3
   if(y===H-1&&H>2)return 1
   return y<H*.4?(r<.25?2:3):y>H-3&&r<.3?1:2
  },
  // Long soft ears: a lit front edge that runs down both parts and a dark rear.
  flap({x,y,W,H,side}){
   if(side==='bottom')return 1
   if(side==='top')return 4
   if(side==='front')return 3
   if(side==='back')return 2
   const i=side==='left'?W-1-x:x
   return i===0?(y>H-2?3:4):i<W/2+(H-y>3?.6:-.6)?3:2
  },
  // A gentle dark eye with a catchlight and a brown glow.
  iris({x,y,side}){return side!=='front'?'150f1a':x+y===0?'fff4d5':x*y?'a85e34':'150f1a'},
  // Cast brass: one polished streak down each face and a dark mouth under the rim.
  cast({x,y,W,H,side}){
   if(side==='bottom')return x*y&&x<W-1&&y<H-1?0:1
   if(side==='top')return x*y&&x<W-1?3:4
   const t=W<2?4:x===W-1?2:x===(W>3?1:0)+(W>4?1:0)?5:x>W/2?3:4
   return y===H-1&&H>1?max(1,t-1):t
  },
  clap({x,y}){return x+y<1?5:x+y<2?4:2},
  // Tan points: soft and quiet, a shade darker toward the floor.
  point({x,y,W,H,side,seed,hash}){
   if(side==='bottom')return hash(x>>1,y>>1,seed)<.4?1:2
   if(side==='top')return hash(x>>1,y>>1,seed)<.2?3:4
   if(y===0)return 4
   return y===H-1&&H>1?2:3
  }
 },
 marks:{
  band:{side:Array(6).fill('G..G'),top:['GyGGGGyG','........','........','GyGGGGyG']},
  sash:{side:Array(8).fill('G..G'),top:['GyGGyG','......','......','GyGGyG']},
  face:{front:[
   '.......',
   '.......',
   '.a...a.',
   '.......',
   '.......',
   'aa...aa',
   'aaa.aaa'],
   side:[
   '.......',
   '.......',
   '.......',
   '.......',
   '.......',
   'aaa....',
   'aaaa...']},
  bridge:{top:Array(8).fill('fdd'),side:['dddddddd','........','........']},
  cheek:{top:Array(5).fill('d')},
  bib:{front:[
   '.....',
   '.....',
   '.....',
   'aa.aa',
   'aa.aa',
   'aa.aa',
   'a...a',
   '.....']}
 },
 inks:{a:'cd7f47',d:'362833',f:'4f3c47'},
 build({j,b}){
  j('torso',0,8,1)
  b('gloss:coat',0,7.5,1,7,5,23)
  b('gloss:coat',0,7.5,1,5,7,22)
  for(const z of [-9.5,11.5]){
   b('cloth:robe@band',0,7.5,z,8,6,4)
   b('cloth:robe@sash',0,7.5,z,6,8,4)
  }
  j('frame',0,11,1,'torso')
  for(const s of sides){
   const z=1+s*10.5
   b('plate:gold',0,12,z,3,1,3)
   b('plate:gold',0,16.5,z,1,8,1)
   for(const [y,o,a] of [[21,.35,25],[21.75,1.5,95],[20.95,2.55,165]])b('plain:gold',0,y,z+s*o,1,2,1,0,s*a)
  }
  b('plate:gold',0,19.5,1,1,1,20)
  const bells=[[-6,2,2,3],[-.4,3,3,4],[6.6,3,4,5]]
  bells.forEach(([z,w,h,rim],i)=>{
   j('bell'+(i+1),0,19.5,z,'frame')
   b('cast:gold',0,18.5,z,1,1,1,0,0,45)
   b('cast:gold',0,18-h/2,z,w,h,w,0,0,45)
   b('cast:gold',0,17.5-h,z,rim,1,rim,0,0,45)
   j('clap'+(i+1),0,18-h/2,z,'bell'+(i+1))
   b('clap:jade',0,16.25-h,z,i?2:1,2,i?2:1,0,0,45)
  })
  j('chest',0,8,-9.5,'torso')
  b('gloss:coat',0,7.5,-13,7,6,8)
  b('gloss:coat@bib',0,7.25,-13.25,5,8,8)
  j('hips',0,8,11.5,'torso')
  b('gloss:coat',0,7.5,15,7,5,8)
  b('gloss:coat',0,7.5,15.25,5,7,8)
  j('neck',0,9,-13.5,'chest')
  b('gloss:coat',0,11.5,-15,5,7,5,0,-30)
  j('head',0,14,-15.5,'neck')
  b('gloss:coat@face',0,16.5,-18,7,7,7)
  for(const s of sides)b('point:tan@cheek',s*1.75,13.1,-23.1,1,3,5,0,-7,s*13)
  b('point:tan@bridge',0,13,-24.8,3,3,8,0,-7)
  b('plain:ink',0,12.9,-29.1,3,2,1)
  j('jaw',0,12.5,-21,'head')
  b('point:tan',0,11.6,-24.4,3,1,7)
  j('eyes',0,16,-21.5,'head')
  for(const s of sides)b('iris:coat',s*2.75,16,-21.3,2,2,1)
  for(const s of sides){
   j('ear'+(s+2),s*3.5,19,-16,'head')
   b('flap:velvet',s*4.7,16.6,-16,2,5,3,s*10)
   j('lobe'+(s+2),s*5.1,14.4,-16,'ear'+(s+2))
   b('flap:velvet',s*5.2,11.9,-16,2,6,5,-s*3)
   b('flap:velvet',s*5.05,8.6,-16,2,1,3,-s*3)
  }
  j('tail1',0,10,18,'hips')
  b('gloss:coat',0,10.8,20,2,2,5,0,-30)
  j('tail2',0,12,22,'tail1')
  b('plain:coat',0,13.4,22.8,1,1,4,0,-55)
  j('tail3',0,15,23.8,'tail2')
  b('plain:coat',0,16.8,24.3,1,1,4,0,-70)
  for(const s of sides)for(const a of sides){
   const z=a<0?-15:17
   limb(j,b,''+(s+2)+(a+2),{hip:[s*2.75,7,z],knee:[s*2.75,4.2,z-a*1.2],ankle:[s*2.75,2,z],thigh:['gloss:coat',3,4],shin:['point:tan',3,3],paw:['point:tan',4,5],parent:a<0?'chest':'hips'})
  }
 },
 clips:{
  idle:[4,(q,u,t)=>{
   const breath=1-cos(TAU*2*u),look=hold(u,.5,.61,.76,.88)
   q.move('torso',0,-.13*breath,0)
   q.turn('chest',.8*sin(TAU*2*u));q.turn('hips',-.6*sin(TAU*2*u))
   // Two short sniffs with the nose up, then a look back at the bell that moved by itself.
   const up=hold(u,.06,.13,.3,.38),sniff=hump(u,.13,.18)+hump(u,.2,.25)
   q.turn('neck',9*up,-14*look);q.turn('head',13*up+5*sniff-3*look,7*hold(u,.08,.14,.3,.4)-32*look,-8*look)
   q.turn('chest',0,-5*look)
   // The inner ear drapes over the shoulder.
   q.turn('ear3',0,0,48*look);q.turn('lobe3',0,0,-14*look);q.firm(hold(u,.5,.61,.93,.99),'ear3','lobe3')
   q.size('eyes',1,shut(u,.08,4)*shut(u,.5,4)*shut(u,.84,4))
   q.turn('tail1',4*up,7*sin(TAU*2*u));q.turn('tail2',0,8*sin(TAU*2*u-.7));q.turn('tail3',0,9*sin(TAU*2*u-1.4)+10*look*sin(TAU*8*u))
   q.firm(hold(u,.4,.44,.86,.97),'bell2')
   q.turn('bell2',0,0,22*ring(t,1.78,1.5,1.1)*(1-smooth((u-.82)/.12)))
  }],
  walk:[.5,(q,u)=>{
   q.walk(u,{gait:'amble',duty:.6,reach:2.4,lift:1.1,toe:16,bob:.25})
   const a=TAU*u
   wave(q,i=>4.5*sin(a-1.25*i),'yaw');wave(q,i=>2.8*sin(2*a-1.3*i),'pitch');wave(q,i=>3*sin(a+.9-1.1*i),'roll')
   q.turn('neck',1.5*sin(2*a-2),-2*sin(a));q.turn('head',2-1.8*sin(2*a-.5),-2.5*sin(a),-2.4*sin(a+.9))
   q.turn('tail1',4,7*sin(a-3.4));q.turn('tail2',2*sin(2*a),8*sin(a-4.2));q.turn('tail3',0,8*sin(a-5))
  }],
  ring:[2.6,(q,u,t)=>{
   const plant=hold(t,.05,.3,1.3,1.6),low=hold(t,.1,.38,1.2,1.5),proud=hold(t,1.34,1.62,2.2,2.55)
   for(const s of sides)for(const a of ['1','3']){
    const d=.05*(+a+s)
    q.foot('leg'+(s+2)+a,{x:.7*s*hold(t,.04+d,.14+d,1.42+d,1.54+d),y:.6*hump(t,.02+d,.16+d)+.6*hump(t,1.4+d,1.56+d)})
   }
   q.move('torso',0,-.55*plant+.25*proud,0)
   // The twist enters at the head and leaves at the tail a third of a second later.
   const twist=(late,size)=>size*sin(TAU*4*(t-.42-late))*hold(t,.38+late,.5+late,1.04+late,1.3+late)
   wave(q,i=>twist(.1+.09*i,13+i),'roll');wave(q,i=>.35*twist(.14+.09*i,12),'yaw')
   q.turn('chest',-3*low+3*proud)
   q.turn('neck',-14*low+10*proud,twist(.04,8));q.turn('head',-7*low+9*proud+2*ring(t,1.62,2.5,5),twist(0,10),twist(0,30))
   q.size('eyes',1,1-.88*hold(t,.34,.42,1.24,1.4))
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*22*hold(t,.4,.62,1.05,1.35))
   q.turn('tail1',10*proud-8*low,twist(.36,26));q.turn('tail2',6*proud,twist(.4,24));q.turn('tail3',0,twist(.44,22)+9*proud*sin(TAU*3*t))
   // Each bell starts when the wave passes under it and rings down on its own.
   q.firm(hold(t,.5,.6,2.35,2.6),...bells)
   bells.forEach((bell,i)=>{q.turn(bell,0,0,[58,54,50][i]*ring(t,.56+.16*i,[2.2,1.85,1.55][i],.95)*(1-smooth((t-1.9)/.6)))})
  }],
  hit:[.4,(q,u,t)=>{
   const k=recoil(u)
   // The back sags between the planted legs.
   q.move('torso',0,-1*k,1.2*k);q.turn('chest',9*k,-4*k);q.turn('hips',-8*k)
   q.turn('neck',5*k,-8*k);q.turn('head',8*k,-13*k,8*k)
   for(const s of sides)q.turn('ear'+(s+2),-14*k,0,s*28*k)
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   q.firm(smooth((u-.55)/.3),...ears)
   q.turn('tail1',-20*k);q.turn('tail2',-14*k)
   q.firm(1,...bells)
   bells.forEach((bell,i)=>{q.turn(bell,0,0,(i%2?-26:28)*sin(TAU*(1.5-.12*i)*u)*(1-smooth((u-.35)/.6)))})
  }]
 },
 death:[2.4,'The bells jangle once more. The long dog lies down on its side and the bells fall still.',(q,u,t)=>{
  const yelp=hold(u,0,.07,.13,.25),rest=smooth((u-.48)/.2),{roll}=topple(q,u)
  q.turn('chest',7*yelp);q.turn('hips',-4*yelp)
  // The neck stretches out along the floor and lifts the wide head off the lower ear.
  q.turn('neck',9*yelp-24*roll-4*rest);q.turn('head',12*yelp+8*rest,0,5*bounce(u,.57,.06));q.move('neck',2.2*roll,0,0)
  q.size('eyes',1,1-.88*max(hold(u,0,.05,.12,.2),smooth((u-.4)/.06)))
  q.turn('tail1',-22*roll,8*roll);q.turn('tail2',14*roll,14*roll);q.turn('tail3',18*roll)
  // The upper ear sinks onto the neck.
  q.turn('ear3',0,0,-7*rest);q.turn('lobe3',0,0,-13*rest)
  q.firm(roll,...ears,...tail)
  // The frame tips on its straps until the bar lies on the floor behind the back.
  q.turn('frame',0,0,13*smooth((u-.4)/.12)-4*bounce(u,.57,.05))
  q.firm(1,...bells)
  bells.forEach((bell,i)=>{
   q.turn(bell,0,45*roll,(34-4*i)*ring(t,.04+.05*i,2.2-.3*i,2)*(1-roll))
  })
  q.land(1,'frame',...bells,'clap1','clap2','clap3',...ears,...tail)
 }]
}
