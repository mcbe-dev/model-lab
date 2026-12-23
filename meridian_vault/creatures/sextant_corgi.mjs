import {TAU,smooth,hump,hold,bounce,recoil,shut,sides} from '../kit.mjs'
import {quadruped,limb,keys,ring,topple} from '../rig.mjs'
const {sin,cos,PI}=Math
// The sextant hangs from this hub. Its arc runs around it at radius R.
const hub=23,R=9,back=5.5

export default {
 id:'sextant_corgi',action:'sight',
 story:'The corgi carries a brass sextant on its saddle. It sits back and sights the lamps to tell the hour.',
 view:{span:40,center:12.8,yaw:.76,pitch:.2},size:{width:.8,height:1.3},egg:['#f0a032','#fff4d5'],
 limbs:quadruped,
 springs:{
  ear1:{hz:3,damp:.35,limit:24,guard:[1,0,0]},ear3:{hz:3,damp:.35,limit:24,guard:[-1,0,0]},
  flap1:{hz:3,damp:.3,limit:15},flap3:{hz:3,damp:.3,limit:15},
  tongue:{hz:3,damp:.3,limit:30},tail:{hz:3.4,damp:.35,limit:20},
  sextant:{hz:4,damp:.3,limit:7},index:{hz:3,damp:.25,limit:12}
 },
 ramps:{honey:'7a3a1c b0601f dd8a28 f3a53c fcc163 ffe2a0',milk:'8a705a bda483 e3cba0 f6e6c0 fff4d8 ffffff'},
 surfaces:{
  // A plush coat: a lit back, a calm flank and a ragged cream belly line.
  plush({x,y,W,H,w,h,side,seed,hash}){
   if(side==='bottom')return hash(x>>1,y>>1,seed)<.4?'e3cba0':'f6e6c0'
   if(side==='top'){
    const r=hash(x,y+(x*3)%5>>2,seed)
    return x===0||x===W-1?3:r<.2?3:r>.9?5:4
   }
   if(H>5&&y>=H-1-(hash(x>>1,2,seed)<.5?1:0))return hash(x,y,seed)<.3?'e3cba0':'f6e6c0'
   if(y===0)return 4
   const r=hash(x,(y+(x*2)%5)>>2,seed)
   return y===1&&r>.6?4:r<.14?2:3
  },
  // The upper leg: plain orange that melts into the flank.
  haunch({x,y,W,H,side,seed,hash}){return side==='bottom'?1:y===H-1&&H>2?2:hash(x,y>>1,seed)<.16?2:3},
  // Soft white fluff in tufts with a shaded hem.
  fluff({x,y,W,H,side,seed,hash}){
   const r=hash(x,(y+(x*3)%5)>>2,seed)
   if(side==='bottom')return r<.4?1:2
   if(side==='top')return r<.2?3:4
   if(y===0)return 4
   if(y===H-1&&H>2)return hash(x>>1,3,seed)<.5?1:2
   return r<.12?2:r>.84?4:3
  },
  // The limb of the sextant: an ivory scale with one dark tick per texel pair between brass edges.
  limb({x,y,W,H,side}){
   if(side==='bottom')return 1
   if(side==='top')return 4
   return y?3:4
  }
 },
 inks:{U:'f0a590',h:'8a5a35',I:'fff4d8',E:'f6e6c0',D:'e3cba0'},
 marks:{
  face:{front:[
   '....II....',
   '..I.II.I..',
   '....II....',
   '....II....',
   '....II....',
   'E...II...E',
   'EEIIIIIIEE',
   'EEIIIIIIEE'],
   side:[
   '.......',
   '.......',
   '.......',
   '.......',
   '.......',
   'E......',
   'EEE....',
   'EEEEE..'],
   top:[
   '..........',
   '..........',
   '..........',
   '..........',
   '....II....',
   '....II....',
   '....II....']},
  cheek:{front:['.E','EE','EI','EE'],side:['E...','EEE.','EIEE','DEDE'],back:['..','EE','EE','DE']},
  muzzle:{front:['......','h....h','.hhhh.']},
  ear:{front:['.UUU.','.UUU.','.UUU.','.UUU.','.EUE.'],top:['.....','.UUU.']},
  flap:{front:['....','UUU.','UUU.','UUU.']},
  lens:{front:['jJj','JSJ','jJj']},
  rump:{back:['+hhh+','.....','.....','.....','.....','.....']},
  saddle:{side:['.......','.w..J..','..J...w','GyGGGyG'],
   top:['GyGGyGGyGGG','...........','..w....J...','....J....w.','.J.....w...','...w.....J.','GyGGyGGyGGG']},
  scale:{side:['kIk','GGG'],front:['11','11'],back:['11','11']}
 },
 build({j,b}){
  j('torso',0,7,0)
  b('plush:honey',0,8.2,0,9,7,14,0,1)
  b('fluff:milk',0,8.2,-6.8,8,7,3)
  b('cloth:robe@saddle',0,10.6,5,11,4,7)
  j('hips',0,8,6.5,'torso')
  b('plush:honey',0,8.5,9,10,7,6,0,-2)
  for(const s of sides){b('fluff:milk',s*2.5,7.7,12,5,6,3,s*7);b('fluff:milk',s*2.6,7.4,13.3,4,4,2,s*7)}
  j('tail',0,11.4,11.4,'hips')
  b('fluff:milk',0,12.2,12.2,3,3,3,0,-30)
  j('head',0,11.5,-6,'torso')
  b('plush:honey@face',0,15,-9.5,10,8,7)
  for(const s of sides)b('plush:honey@cheek',s*4.5,12.9,-9.4,2,4,4,s*18)
  b('fluff:milk@muzzle',0,12.75,-14,6,3,3)
  b('plain:ink',0,13.8,-15.4,2,1,1)
  j('jaw',0,11.3,-12.6,'head')
  b('fluff:milk',0,10.8,-13.7,4,1,3)
  j('tongue',0,11,-14.6,'jaw')
  b('plain:rose',0,10,-15.4,2,2,1)
  j('eyes',0,15,-13,'head')
  for(const s of sides){j('eye'+(s+2),s*3,15.1,-13,'eyes');b('eye:ink',s*3,15.1,-12.8,2,2,1)}
  for(const s of sides){
   const k=s+2
   j('ear'+k,s*3.2,18.6,-8.4,'head')
   b('plush:honey@ear',s*3.8,21,-8.4,5,5,2,-s*14)
   j('flap'+k,s*4.2,21.4,-8.4,'ear'+k)
   b('plush:honey@flap',s*4.45,23.5,-8.15,4,4,2,45-s*14)
  }
  j('sextant',0,12.4,back,'torso')
  b('plate:gold',0,13,back,4,2,4)
  for(let i=-3;i<4;i++){
   const a=i*16*PI/180
   b('plain:gold@scale',i%2?.15:-.15,hub-R*cos(a),back+R*sin(a),2,2,3,0,-i*16)
  }
  for(const s of sides)b('plain:bronze',0,hub-4.7*cos(PI/4),back+s*4.7*sin(PI/4),1,9,1,0,-s*45)
  j('index',0,hub,back,'sextant')
  b('plain:ivory',1.85,hub-5*cos(.2),back-5*sin(.2),1,10,1,0,11.5)
  b('plate:gold',2.2,hub-9*cos(.2),back-9*sin(.2),1,3,2,0,11.5)
  j('scope',0,hub,back,'sextant')
  b('plate:gold',0,hub,back,4,3,3)
  b('cloth:robe',0,hub+2.2,back-.5,3,3,7)
  b('plate:gold',0,hub+2.2,back-4.6,5,5,2)
  b('plate:gold',0,hub+2.2,back+3.6,2,2,2)
  j('glass',0,hub+2.2,back-5.4,'scope')
  b('lamp:jade@lens',0,hub+2.2,back-5.4,3,3,1)
  for(const s of sides)for(const a of sides){
   const z=a<0?-4.5:8.6,x=s*(a<0?3.25:3.75)
   limb(j,b,''+(s+2)+(a+2),{hip:[x,8,z],knee:[x,4.4,z-a*1.2],ankle:[x,2,z],thigh:['haunch:honey',3,a<0?4:5,a<0?0:1],shin:['fluff:milk',2,3],paw:['fluff:milk',4,4],parent:a<0?'torso':'hips'})
  }
 },
 clips:{
  idle:[4,(q,u,t)=>{
   const breath=1-cos(TAU*2*u),pant=hold(t,.05,.3,1,1.25)+hold(t,3.3,3.5,3.75,3.95),puff=(1-cos(TAU*4*t))/2*pant
   // Something ticks: the tongue slips in, the ears go up and the head tilts one way, then the other.
   const hush=hold(t,1.3,1.42,2.85,2.97),tilt=keys(t,[1.35,0],[1.6,1,'back'],[2,1],[2.35,-1],[2.42,-.92],[2.72,-.92],[2.98,0]),aside=keys(t,[1.35,0],[1.6,-14],[2,-14],[2.35,4],[2.72,4],[2.98,0])
   const wag=hold(t,2.95,3.1,3.45,3.7),shake=sin(TAU*4*(t-2.95))
   q.move('torso',0,-.13*breath-.2*puff-.35*wag,0)
   q.turn('head',-1.5*pant+2*puff+5*hush,aside+3*wag*shake,17*tilt);q.move('head',0,.35*hush,0)
   q.turn('jaw',-5*pant-7*puff);q.turn('tongue',-9*puff)
   q.move('tongue',0,1.8*hush,1.1*hush)
   for(const s of sides){
    // The ear on the lower side folds over at the tip.
    const low=Math.max(0,s*-tilt)
    q.turn('ear'+(s+2),5*hush-8*wag,-s*10*hush,-s*5*hush);q.turn('flap'+(s+2),-30*low+4*puff)
   }
   q.size('eyes',1,shut(t,.62,1)*shut(t,1.4,1)*shut(t,2.18,1)*shut(t,3.05,1))
   // The bottom answers with a happy wiggle.
   q.turn('hips',0,11*wag*shake,-4*wag*shake);q.turn('tail',0,30*wag*sin(TAU*4*(t-3)))
  }],
  walk:[.4,(q,u)=>{
   const a=TAU*u,beat=sin(2*a-.6)
   q.walk(u,{gait:'trot',duty:.52,reach:1.9,lift:1.3,toe:22,bob:.55,pitch:1.6,roll:2.2})
   // The bottom swings against the shoulders.
   q.turn('torso',0,-3*sin(a));q.turn('hips',1.5*sin(2*a),12*sin(a),-4*cos(a))
   q.turn('head',4-2.5*beat,2*sin(a),-2*cos(a));q.move('head',0,.25*beat,0)
   q.turn('jaw',-9+4*beat);q.turn('tongue',10*sin(2*a-1.6),0,5*sin(a))
   for(const s of sides){q.turn('ear'+(s+2),6*sin(2*a-1.5),0,s*3*sin(2*a-1.5));q.turn('flap'+(s+2),14*sin(2*a-2.6))}
   q.turn('tail',0,16*sin(a-.8));q.turn('sextant',0,0,1.5*sin(2*a-1));q.turn('index',3*sin(2*a+1))
  }],
  sight:[2.8,(q,u,t)=>{
   const dip=hump(t,0,.24),sit=keys(t,[.12,0],[.42,1.05,'in'],[.52,.94],[.62,1],[2.12,1],[2.2,1.04],[2.48,-.12],[2.66,0]),step=hold(t,.14,.36,2.2,2.42),hop=hump(t,.14,.36)+hump(t,2.2,2.42)
   const aim=hold(t,.5,.75,1.72,1.86),bark=keys(t,[1.89,0],[1.98,1,'out'],[2.02,1],[2.16,0]),nod=hump(t,1.8,1.98),wag=hold(t,1.95,2.05,2.4,2.65),squint=hold(t,.62,.74,1.66,1.74)
   q.turn('torso',-4*dip+18.5*sit+1.5*bark);q.move('torso',0,-.8*dip+.82*sit+.6*bark,.6*dip+.8*sit)
   q.turn('hips',6*sit,5*wag*sin(TAU*4*t));q.turn('tail',0,26*wag*sin(TAU*4*t-.7))
   // The bottom drops between the hind paws, which take one short step forward.
   for(const s of sides)q.foot('leg'+(s+2)+'3',{x:s*.5*step,y:1.1*hop,z:-1.6*step})
   q.foot('leg11',{y:.8*bark});q.foot('leg31',{y:.8*bark})
   q.turn('head',8*dip-12*sit+26*aim+12*bark-4*nod,0,-7*aim);q.move('head',0,.5*bark,0)
   q.turn('jaw',-33*bark);q.move('tongue',0,.6*bark,1.2*bark)
   // The ears lean forward, clear of the spyglass, and fly back with the bark.
   for(const s of sides){q.turn('ear'+(s+2),-15*aim+8*sit+10*bark,0,-s*5*aim);q.turn('flap'+(s+2),-6*aim)}
   // The sextant stays level while the back tilts. The arm sweeps its scale, stops and settles.
   q.turn('sextant',-14*sit)
   q.turn('scope',keys(t,[.55,0],[.85,14],[1.1,14],[1.42,28,'back'],[1.9,28],[2.4,0]))
   q.turn('index',keys(t,[.6,0],[.92,-54],[1.02,-54],[1.34,22],[1.9,22],[2.35,0])+7*ring(t,1.34,3.5,5))
   q.firm(hold(t,.5,.6,2.35,2.6),'index')
   q.size('glass',1+.3*hump(t,1.4,1.7),1+.3*hump(t,1.4,1.7),1)
   q.size('eye3',1,1-.88*squint);q.size('eyes',1,shut(t,.18,1)*(1-.88*hold(t,1.9,1.96,2.04,2.12))*shut(t,2.5,1))
  }],
  hit:[.4,(q,u)=>{
   const k=recoil(u**.75),yelp=hold(u,0,.12,.55,.9)
   // The long body bounces back over its planted feet with a tucked bottom.
   q.move('torso',0,-1*k,1.7*k);q.turn('torso',7*k,0,3*k);q.turn('hips',-9*k,-7*k)
   q.turn('head',9*k,-14*k,9*k);q.turn('jaw',-24*yelp);q.move('tongue',0,.6*yelp,1.2*yelp)
   // Flat ears, squeezed eyes, a rattling sextant.
   for(const s of sides)q.turn('ear'+(s+2),34*k,0,-s*20*k)
   q.firm(1,'ear1','ear3')
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   q.turn('sextant',-7*k,0,-5*sin(TAU*2*u)*(1-u));q.turn('index',26*k*sin(TAU*1.5*u+.6));q.turn('tail',-24*k)
  }]
 },
 death:[2.4,'The corgi yelps, its short legs fold and it rolls onto its side. The spyglass comes to rest on its eyepiece, still pointing at the stars, and the sextant arm swings shut.',(q,u,t)=>{
  const yelp=hold(u,0,.06,.12,.24),rest=smooth((u-.47)/.2),{kneel,roll}=topple(q,u,{sink:1.2}),tuck=kneel*(1-roll)
  q.turn('torso',7*yelp);q.move('torso',0,.3*yelp,0);q.turn('hips',-6*yelp)
  // Such short legs fold less, so the paws stay out of the belly.
  for(const s of sides){
   const k=s+2
   q.turn('leg'+k+1,16*tuck);q.turn('shin'+k+1,-38*tuck);q.turn('paw'+k+1,22*tuck)
   q.turn('leg'+k+3,-10*tuck);q.turn('shin'+k+3,26*tuck);q.turn('paw'+k+3,-16*tuck)
  }
  // The head is a little wider than the body, so the neck lifts it off the lower cheek.
  q.turn('head',20*yelp-8*rest,0,5*bounce(u,.57,.06));q.move('head',.8*roll,0,0)
  q.turn('jaw',-26*yelp-9*rest);q.move('tongue',0,.6*yelp,1.2*yelp);q.turn('tongue',0,0,-62*rest)
  q.size('eyes',1,1-.88*Math.max(hold(u,0,.05,.12,.2),smooth((u-.42)/.07)))
  // The lower ear lies flat on the floor and the upper one sinks last.
  q.turn('ear1',26*yelp,0,18*yelp-20*roll);q.turn('ear3',26*yelp,0,-18*yelp+keys(u,[.5,0],[.62,14],[.7,9]))
  q.turn('tail',-20*yelp)
  q.firm(1,'sextant','index');q.firm(roll,'ear1','ear3','flap1','flap3','tail','tongue')
  q.turn('sextant',-6*yelp,0,keys(u,[.27,0],[.42,-7],[.54,3,'in'],[.58,.8],[.63,3]))
  q.turn('scope',0,keys(u,[.34,0],[.54,-80,'in'],[.6,-71],[.66,-77]))
  q.turn('index',14*ring(t,.04,2,2)*(1-roll)+keys(u,[.3,0],[.5,-42],[.74,33.5,'in'],[.79,27],[.84,33.5]))
  q.land(1,'sextant','index','scope','glass','ear1','ear3','flap1','flap3','tongue','tail')
 }]
}
