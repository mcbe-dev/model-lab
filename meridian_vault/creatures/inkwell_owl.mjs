import {TAU,smooth,hump,hold,clamp,sides} from '../kit.mjs'
import {keys,ring} from '../rig.mjs'
const {sin,cos,PI,abs}=Math
// Drawn for the +X side. The other side gets the mirror image.
const flip=rows=>rows.map(r=>[...r].reverse().join(''))
// The spot at a distance along a stick that leans out by `roll` and back by `pitch`.
const along=([x,y,z],s,roll,pitch,d)=>{
 const a=roll*PI/180,b=pitch*PI/180
 return [x+s*sin(a)*cos(b)*d,y+cos(a)*cos(b)*d,z+sin(b)*d]
}

// A slim goose quill: a wide vane above the shaft, a narrow one below it and notches where the barbs split.
const vane=[
 '44g3',
 '_4g4',
 '34g3',
 '44g_',
 '_3g_']
const tip=[
 '__4_',
 '_44_',
 '34g_',
 '44g3',
 '_4g4',
 '34g3']
const down='7d6a62 b0997f d3bf98 e8d8b0 f7eccb fffae6'.split(' ')
// One row of rounded belly feathers. Neighbouring rows are 9 and 7 wide, so their tips alternate.
const feather=(X,y,W)=>{
 const k=(X+(W===7?2:0))%4
 return y===2?(k===2?1:5):y===1?(k===2?2:4):k===2?3:2
}
// Calm plumage with sparse rows of small chevrons, the shorthand for feather tips.
const plumage=({x,y,W,H,side})=>{
 const row=(y+1)/3|0,v=(y+1)%3,m=(((x-(W-1)/2|0)+(row&1)*3)%6+6)%6
 const t=v===1&&(m===5||m===1)||v===2&&m===0?2:3
 if(side==='bottom')return (x+y)%5<2?0:1
 return side!=='top'&&y===H-1&&H>3?2:t
}
// Navy lids drop behind the lenses, one per eye.
const lids=(q,a,b=a)=>{q.size('lid1',1,1+4.3*a);q.size('lid3',1,1+4.3*b)}
const blink=(u,at,length)=>hump(u,at-.09/length,at+.09/length)

export default {
 id:'inkwell_owl',action:'swivel',
 story:'A night clerk in brass spectacles. It swivels its head to read two shelves at once.',
 view:{span:39,center:14,yaw:.48,pitch:.2},size:{width:.8,height:1.4},egg:['#34476a','#e2a95a'],
 limbs:{leg1:{shin:'shin1',paw:'paw1',bend:[0,0,1]},leg3:{shin:'shin3',paw:'paw3',bend:[0,0,1]}},
 springs:{
  quill1:{hz:2.6,damp:.3,limit:26},quill3:{hz:2.6,damp:.3,limit:26},
  plume1:{hz:2.2,damp:.28,limit:30},plume3:{hz:2.2,damp:.28,limit:30},
  tail:{hz:3,damp:.45,limit:14},well:{hz:2.6,damp:.2,limit:34,hang:.7}
 },
 ramps:{
  night:'10172a 1d2943 2b3e60 385073 547093 86a3ba',down,
  honey:'6b2f1c 9a4c22 cc7a2c eda345 fbc96b ffe9a8'
 },
 surfaces:{
  vane:plumage,
  scale:({x,y,W,side})=>side==='bottom'?(x%2?1:2):side==='front'?feather(abs(x-(W-1)/2),y,W):y===2?4:3
 },
 marks:{
  pupil:{front:['wkk','kkk','kku']},
  vane3:{front:vane},vane1:{front:flip(vane)},
  tip3:{front:tip},tip1:{front:flip(tip)},
  well:{front:['kJk','TsT','jJj','ktk']},
  rim:{front:['5555','4444']},hi:{front:['555']},mid:{front:['443']},lo:{front:['322']},
  brow:{front:[
   '55.......55',
   '.555...555.',
   '...55.55...',
   '....555....',
   '.....5.....',
   '...........',
   '...........',
   '...........',
   '...........']},
  crown:{front:['444444444',...Array(10).fill('.........')],side:['444444444',...Array(10).fill('.........')],back:['444444444',...Array(10).fill('.........')]},
  // Coverts with a row of pale tips above the long flight feathers.
  wing:{side:[
   '44444..',
   '.......',
   '..5...5',
   '.......',
   '5...5..',
   '-.-.-.-',
   'w-w-w-w'],front:['44','..','..','..','..','..','ww']},
  flight:{side:[
   '.-.-.',
   '.-.-.',
   '.-.-.',
   '.-.-.',
   'wdwdw'],back:['.','.','.','.','w']}
 },
 build({j,b}){
  j('torso',0,6,0)
  b('vane:night',0,6.5,.25,11,7,9)
  b('vane:night',0,9.5,.25,9,3,7)
  b('vane:night',0,3,.5,9,2,7)
  j('belly',0,6,-4,'torso')
  // Three rows of feathers overlap like shingles.
  b('scale:down',0,3.75,-3.9,7,3,1,0,14)
  b('scale:down',0,6,-4.2,9,3,1,0,14)
  b('scale:down',0,8.25,-4.5,7,3,1,0,14)
  j('well',0,10,-5.5,'torso')
  b('plain:ink@well',0,6.5,-5.9,3,4,2)
  b('plain:gold',0,8.9,-5.6,2,1,2)
  j('tail',0,5,4.5,'torso')
  b('vane:night',0,3.5,6,5,1,6,0,35)
  for(const s of sides){
   const k=s+2
   j('wing'+k,s*5,10,-1,'torso')
   b('vane:night@wing',s*6,6.75,.25,2,7,7,s*7,-12)
   j('tip'+k,s*6.25,5,3,'wing'+k)
   b('vane:night@flight',s*6.4,4.25,4.25,1,5,5,s*7,-30)
  }
  for(const s of sides){
   const k=s+2
   j('leg'+k,s*2.5,6,.5,'torso')
   b('vane:night',s*2.5,3.5,.75,3,3,4)
   j('shin'+k,s*2.5,3,1.75,'leg'+k)
   b('plain:honey',s*2.5,1.75,1.1,1,2,1)
   j('paw'+k,s*2.5,1,.5,'shin'+k)
   b('plain:honey',s*2.5,.5,-1.25,1,1,3)
   for(const a of sides)b('plain:honey',s*2.5+a*1.2,.75,-.75,1,1,3,0,0,-a*24)
  }
  j('neck',0,12,0,'torso')
  j('head',0,13,0,'neck')
  b('vane:night@brow',0,14.5,0,11,9,11)
  b('vane:night',0,14.5,0,13,7,9)
  b('vane:night@crown',0,14.5,0,9,11,9)
  b('plain:honey',0,11,-6.75,2,2,2,45)
  j('eyes',0,13.5,-5.25,'head')
  for(const s of sides)b('plain:down',s*4,13.5,-5.25,5,5,1)
  j('pupils',0,13.5,-5.5,'head')
  for(const s of sides)b('plain:ink@pupil',s*4,13.5,-5.5,3,3,1)
  for(const s of sides){
   j('lid'+(s+2),s*4,16.25,-5.25,'head')
   b('plain:night',s*4,15.75,-5.25,5,1,2)
  }
  j('specs',0,13.5,-5.5,'head')
  for(const s of sides){
   // Diagonal segments stand a quarter unit in front of the straight ones.
   // A thick upper rim doubles as a brow.
   b('plain:gold@rim',s*4,16.55,-6.05,4,2,2)
   for(let i=1;i<8;i++)b('plain:gold@'+['mid','mid','lo','lo','lo','mid','hi'][i-1],s*4+3*sin(i*TAU/8),13.5+3*cos(i*TAU/8),-6-(i%2)*.25,3,1,1,-i*45)
   b('plain:gold',s*7,14.5,-1.25,1,1,9)
  }
  b('plain:gold',0,14.5,-6.5,2,1,1)
  for(const s of sides){
   const k=s+2,root=[s*4.5,18,1]
   j('quill'+k,...root,'head')
   b('plain:gold',...along(root,s,44,12,1.5),1,4,1,-s*44,12)
   b('plain:down@vane'+k,...along(root,s,44,12,4.5),4,5,0,-s*44,12)
   const top=along(root,s,44,12,6.5)
   j('plume'+k,...top,'quill'+k)
   b('plain:down@tip'+k,...along(top,s,58,16,3),4,6,0,-s*58,16)
  }
 },
 clips:{
  idle:[4.4,(q,u)=>{
   const puff=hold(u,.67,.7,.79,.86),breath=.5-.5*cos(TAU*2*u)
   q.size('belly',1+.03*puff,1+.03*breath,1+.16*breath+.3*puff);q.move('torso',0,.16*breath+.5*puff,0)
   // Owls snap from one pose to the next and then hold it for a long time.
   q.turn('neck',0,keys(u,[0,0],[.1,0],[.135,-40,'snap'],[.36,-40],[.4,26,'snap'],[.58,26],[.625,0,'snap'],[1,0]))
   const tilt=keys(u,[0,0],[.2,0],[.23,-18,'snap'],[.36,-18],[.4,12,'snap'],[.58,12],[.625,0,'snap'],[1,0])
   q.turn('head',keys(u,[0,0],[.36,0],[.4,-4,'snap'],[.58,-4],[.625,0,'snap'],[1,0]),0,tilt)
   // The neck stretches with every look, so the wide head clears the shoulders.
   q.move('neck',0,.9*hold(u,.1,.13,.58,.64)+.05*abs(tilt),0)
   q.move('pupils',keys(u,[0,0],[.08,0],[.1,.5,'snap'],[.14,0],[.34,0],[.36,-.5,'snap'],[.42,0],[1,0]),0,0)
   lids(q,Math.max(blink(u,.12,4.4),blink(u,.29,4.4),blink(u,.5,4.4),.35*puff,blink(u,.92,4.4)),Math.max(blink(u,.12,4.4),blink(u,.31,4.4),.35*puff,blink(u,.92,4.4)))
   // A shuffle settles the feathers.
   const shake=sin(TAU*30*u)*puff
   q.turn('torso',0,3*shake,2*shake);q.turn('head',0,-3*shake,-2*shake)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*(13*puff+7*sin(TAU*30*u+s)*puff))
   q.turn('tail',2*breath-6*puff,12*sin(TAU*30*u-1)*puff)
  }],
  walk:[.8,(q,u)=>{
   q.walk(u,{gait:'biped',duty:.625,reach:1.8,lift:1,toe:20,bob:-.2,roll:5,yaw:3})
   const a=cos(TAU*(u-.3125)),step=(2*u+.82)%1,part=.62
   q.move('torso',-.6*a,.1,0);q.turn('torso',-2)
   // The head waits in space while the body passes under it, then thrusts to its next place.
   q.move('neck',.8*a,.7-.15*cos(TAU*2*(u-.3)),step<part?-.9+1.8*step/part:.9-1.8*smooth((step-part)/(1-part)))
   q.turn('head',2+3*hump(step,part,1),-3*a,-5*a)
   for(const s of sides)q.turn('wing'+(s+2),0,0,s*(2+2*sin(TAU*2*u-1)))
   q.turn('tail',2*sin(TAU*2*u),-7*a)
  }],
  swivel:[2.8,(q,u,t)=>{
   const tall=hold(u,.03,.1,.84,.96)
   const yaw=-keys(u,[0,0],[.05,-12],[.15,94,'out'],[.18,90],[.215,90],[.235,80,'snap'],[.285,80],[.305,92,'snap'],[.36,96],[.64,-140],[.82,-140],[.93,9],[1,0])
   // The neck stretches, so the wide head turns freely above the folded wings.
   q.move('torso',0,-.4*hump(u,0,.12),0);q.move('neck',0,1.9*tall,0)
   q.turn('torso',0,.05*yaw);q.turn('neck',0,yaw)
   q.turn('head',-5*hold(u,.1,.15,.34,.42)-6*hump(u,.4,.62),0,keys(u,[0,0],[.65,0],[.69,20,'back'],[.8,20],[.86,0],[1,0]))
   q.move('pupils',.5*hold(u,0,.03,.08,.12)+keys(u,[.17,0],[.19,.6,'snap'],[.225,.6],[.245,-.5,'snap'],[.285,-.5],[.305,.6,'snap'],[.34,.6],[.37,-.6],[.56,-.6],[.64,0])+.5*hold(u,.79,.81,.86,.92),0,0)
   lids(q,Math.max(blink(u,.05,2.8),blink(u,.33,2.8),blink(u,.755,2.8),blink(u,.95,2.8)),Math.max(blink(u,.05,2.8),blink(u,.33,2.8),blink(u,.735,2.8),blink(u,.95,2.8)))
   for(const s of sides)q.turn('wing'+(s+2),0,0,-s*2*tall)
   q.turn('tail',3*tall,-.1*yaw)
  }],
  hit:[.4,(q,u)=>{
   const k=keys(u,[0,0],[.2,1,'snap'],[.36,.9],[.76,-.12],[1,0])
   q.turn('torso',7*k,0,-4*k);q.move('torso',0,-.2*k,1.1*k)
   q.turn('neck',0,14*k);q.turn('head',4*k,0,7*k);q.move('neck',0,.8*k,.5*k)
   lids(q,hold(u,0,.1,.55,.85))
   q.move('specs',0,.7*k,-.3*k);q.turn('specs',0,0,-6*k)
   for(const s of sides){
    q.turn('wing'+(s+2),0,0,s*34*k);q.turn('tip'+(s+2),-16*k)
    q.turn('quill'+(s+2),-10*k,0,s*14*k)
   }
   q.turn('tail',-14*k)
  }]
 },
 death:[2.4,'The owl ruffles up, its head droops and it topples sideways with one wing spread on the floor. The spectacles slip.',(q,u,t)=>{
  const shock=hold(u,0,.05,.13,.26),droop=smooth((u-.16)/.16),fall=keys(u,[0,0],[.34,0],[.41,-5],[.54,90,'in'],[.585,83,'out'],[.63,90,'in'],[1,90]),down=clamp(fall/90),flat=smooth((u-.44)/.12)
  q.turn('heart',0,0,fall);q.move('heart',-3*down,0,0)
  q.limp(smooth((u-.38)/.06))
  q.move('torso',0,(.8*shock-.9*droop)*(1-down),0)
  q.turn('torso',5*shock-9*droop*(1-down),0,3*sin(TAU*2.2*t)*droop*(1-down))
  q.size('belly',1,1,1+.7*shock)
  q.move('neck',0,1.1*shock+1.2*droop,-1.7*droop)
  q.turn('head',6*shock-19*droop+9*down,0,-8*droop*(1-down)+4*ring(t,1.32,3,6))
  q.size('pupils',1-.2*shock,1-.2*shock)
  lids(q,Math.max(.5*droop,smooth((u-.5)/.06)))
  for(const s of sides){
   const k=s+2
   q.turn('quill'+k,8*shock-6*droop,0,-s*14*shock+s*14*droop*(1-down))
   q.turn('leg'+k,(s<0?16:-22)*flat);q.turn('shin'+k,(s<0?-20:30)*flat);q.turn('paw'+k,-34*flat)
  }
  q.turn('wing3',0,0,44*shock-5*flat);q.turn('wing1',62*flat,0,-44*shock)
  q.move('wing1',.4*flat,-3*flat,-2.5*flat);q.turn('tip1',34*flat)
  q.turn('quill1',0,0,-54*flat);q.turn('quill3',0,0,26*flat)
  // The spectacles slide off the beak towards the floor.
  const slip=keys(u,[0,0],[.55,0],[.66,1,'out'],[1,1])
  q.move('specs',.5*slip,-1.5*slip-.5*droop,-1.4*slip);q.turn('specs',0,0,-7*slip)
  q.turn('tail',18*shock-10*flat)
  q.firm(down,'quill1','plume1','tail','well')
  q.land(1,'quill1','plume1','quill3','plume3')
 }]
}
