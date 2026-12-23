import {sculpt} from './kit.mjs'
import {wave,ramp,pulse,bump,key,ring,land} from './curves.mjs'

// A fawn coat with clear white fields: blaze, chest and four socks.
const coat=({x,y,z,n})=>{
 const blaze=z<-6.4&&y>10&&Math.abs(x)+.3*n<1.7,chest=z<-4.6&&y<11&&Math.abs(x)+.7*n<4.4,sock=y+.5*n<3.3,belly=z>-1&&y+.8*n<6.4&&Math.abs(x)<3.4
 return blaze||chest||sock||belly?['white',4]:['russet',4]
}
export const model=sculpt({id:'captain_bulldog',action:'salute',
 story:'A stout old bulldog skippers the harbor tug in a white captain\'s cap, a corncob pipe clamped in the corner of its jowls. It lifts one paw to the peak to salute every passing ship.',
 span:46,center:11.2,size:[1,1.3],color:'#e59b5b',yaw:.6,pitch:.2,
 paints:{coat,fold:['russet',2],ear:({y,n})=>[y+n<14.6?'umber':'russet',2],lip:['white',4],chin:['russet',3],mouth:['rose',0,'flat'],nose:['dark',1,'cast'],tooth:['white',5,'flat'],
  crown:['white',4,'cloth'],band:['navy',2,'cloth'],peak:['tar',1,'cast'],gilt:['gold',3,'cast'],coatcloth:['navy',2,'cloth'],
  cob:({i,j})=>['gold',(i+j)%2?3:2,'flat'],stem:['umber',3,'cast'],char:['umber',2,'cast']},
 inks:{u:['umber',1]}},
({bone,box,bar,within,eyes,sides,tag})=>{
 bone('trunk',[0,8,1.5])
 // Barrel chest in front, narrow hips behind.
 box('coat',[0,8.35,-2.95],[13,6,7])
 box('coat',[0,8.9,-2.2],[10,9,6])
 box('coat',[0,7.1,-6.6],[8,6,2],{pitch:-6})
 box('coat',[0,9.3,2.6],[9,7,5])
 box('coat',[0,9.1,6.1],[8,6,4])
 box('coat',[0,8.3,7.7],[6,5,2])
 box('coat',[0,13.1,-.9],[7,1,6],{pitch:-6})
 for(const s of sides)box('coat',[s*6.1,8.4,-3.1],[3,6,6],{roll:s*8})
 for(const s of sides){
  const f='f'+tag(s),b='b'+tag(s)
  bone('leg_'+f,[s*5.6,8.1,-3.6],'trunk')
  box('coat',[s*6.05,5.7,-3.7],[4,6,4],{roll:s*11})
  bone('shin_'+f,[s*6.3,3.9,-3.1],'leg_'+f)
  box('coat',[s*6.1,2.9,-3.75],[3,3,3],{roll:-s*8,inflate:.1})
  bone('paw_'+f,[s*6,1.7,-3.7],'shin_'+f)
  box('coat',[s*6,1,-4.4],[4,2,5],{yaw:-s*8,art:{front:['....','.uu.']}})
  bone('leg_'+b,[s*3.2,7.8,5.4],'trunk')
  box('coat',[s*3.6,6.3,5.3],[3,6,5],{roll:s*5})
  bone('shin_'+b,[s*3.5,4,6.7],'leg_'+b)
  box('coat',[s*3.5,3,6.7],[3,3,3],{inflate:-.1})
  bone('paw_'+b,[s*3.5,1.7,6.4],'shin_'+b)
  box('coat',[s*3.5,1,5.7],[3,2,4],{inflate:.15,art:{front:['...','u.u']}})
 }
 bone('tail',[0,11.2,7.8],'trunk')
 box('coat',[0,11.6,8.4],[3,2,2],{pitch:20})
 box('fold',[.6,12.5,8.9],[2,2,1],{roll:-20})
 // The coat collar: a navy band around the neck, two flaps over the shoulders and two gilt buttons in front.
 bone('collar',[0,11.6,-4.6],'trunk')
 box('coatcloth',[0,12.6,-4.9],[11,3,3],{pitch:-14,inflate:-.25})
 for(const s of sides){
  box('coatcloth',[s*5.7,10.4,-5.9],[3,5,3],{roll:s*12,pitch:-9})
  box('coatcloth',[s*4.4,13.3,-2.6],[5,1,4],{roll:-s*10,pitch:-6})
  box('coatcloth',[s*2.5,7.3,-7.7],[4,4,1],{roll:-s*14,pitch:-8})
  box('gilt',[s*2.7,6.5,-8.35],[2,2,1],{roll:-s*14,pitch:-8})
 }
 bone('head',[0,11,-5.5],'trunk')
 box('coat',[0,11.6,-6.3],[9,7,4])
 box('coat',[0,14.6,-9.65],[11,7,7],{inflate:.1})
 box('coat',[0,18.3,-9.3],[9,1,6])
 for(const s of sides)box('coat',[s*5.4,12.9,-9.3],[3,6,6],{roll:s*6})
 // The pushed-in muzzle: a broad nose low between the eyes, a white pad under it and a fold above it.
 box('lip',[0,12.2,-13.55],[6,3,3])
 box('nose',[0,13.3,-15],[4,2,2],{art:{front:['....','K..K']}})
 box('fold',[0,14.95,-13.65],[3,1,1])
 for(const s of sides)box('fold',[s*3.5,17,-13.4],[4,1,1],{roll:s*10})
 eyes([3.9,15.2,-13.25],'head')
 for(const s of sides){
  bone('jowl_'+tag(s),[s*3.4,13,-13.2],'head')
  box('lip',[s*3.9,10.9,-13.8],[4,5,4],{roll:s*8,yaw:-s*9,pitch:-3,art:{front:['....',s<0?'.s..':'..s.',s<0?'...s':'s...','....','....']}})
  box('lip',[s*4.7,8.3,-13.4],[3,2,3],{roll:s*15,yaw:-s*4,pitch:-7})
 }
 // The lower jaw juts out in front of the lips and carries two teeth.
 bone('jaw',[0,10.6,-9.2],'head')
 box('chin',[0,9.4,-14.4],[5,2,5],{inflate:-.12})
 box('mouth',[0,10.55,-14.7],[4,1,3],{inflate:.05})
 for(const s of sides)box('tooth',[s*1.25,11.4,-16.15],[1,2,1],{inflate:-.05})
 // The corncob pipe: the bit sits between the lips, the stem runs forward and the bowl stands on its far end.
 bone('pipe',[-2.4,11.2,-15],'head')
 within([-2.4,11.3,-15.1],{pitch:-12,yaw:48},()=>{
  box('stem',[0,0,-1.9],[1,1,5],{inflate:.1})
  box('stem',[0,-.05,-3.9],[1,1,3],{inflate:.35})
  within([0,-.35,-6.1],{pitch:8},()=>{
   box('stem',[0,-.3,0],[2,1,2],{inflate:.12})
   box('cob',[0,1.55,0],[3,3,3],{inflate:-.12})
   box('char',[0,3.3,0],[3,1,3],{inflate:.13,art:{top:['uuu','uKu','uuu']}})
  })
 })
 for(const s of sides){
  bone('ear_'+tag(s),[s*5.4,17.2,-7.3],'head')
  box('ear',[s*6.1,17,-7.2],[2,2,3],{roll:-s*20})
  box('ear',[s*7.2,15.8,-7.6],[1,3,3],{roll:s*10})
 }
 bone('hat',[0,18.7,-9.3],'head')
 within([0,18.85,-9.4],{pitch:5,roll:-4},()=>{
  box('band',[0,.7,0],[11,2,9])
  within([0,1.6,0],{pitch:6},()=>{
   box('crown',[0,1,0],[13,2,9],{inflate:.25})
   box('crown',[0,.95,0],[10,2,12],{inflate:-.05})
   box('crown',[0,2.5,.2],[11,1,8])
   box('gilt',[0,.9,-6.3],[3,3,1],{art:{front:['.y.','yNy','gGg']}})
  })
  box('peak',[0,-.1,-5.6],[8,1,3],{pitch:-8})
  for(const s of sides)box('peak',[s*4.4,-.4,-4.9],[2,1,3],{roll:-s*24,pitch:-9})
  box('gilt',[0,.8,-4.7],[10,1,1])
 })
})
export const loose={jowl_l:{hz:3.2,limit:24},jowl_r:{hz:3.2,limit:24},ear_l:{hz:3.6,limit:40},ear_r:{hz:3.6,limit:40},hat:{hz:3.5,damp:.5,swing:.2,limit:5},collar:{hz:3.5,damp:.5,swing:.15,limit:4}}
export const acts={
 // Heavy breathing, one slow suspicious look, and a chew that moves the pipe.
 idle:[4,(q,t,u)=>{
  const breath=wave(u*3),look=key(u,[0,0],[.14,0],[.26,-20],[.56,-20],[.68,9],[.78,9],[.9,0],[1,0]),chew=pulse(u,.72,.76,.88,.93)*wave(8*u)
  q.move('trunk',0,.3*breath)
  q.turn('trunk',.9*breath)
  q.turn('head',-1.4*breath-4*pulse(u,.16,.26,.54,.62),look,-look*.2)
  q.turn('jaw',-3-3*breath+4*chew)
  q.turn('pipe',2*breath+6*chew,5*chew)
  q.blink(t,.4,3.2)
  q.shut(.55*pulse(u,.2,.28,.5,.58)+pulse(u,.36,.39,.41,.45))
 }],
 // A rolling waddle: the chest swings over each planted foreleg, the head stays behind and evens it out.
 walk:[.5,(q,t,u)=>{
  q.walk(u,{fl:0,br:.05,fr:.5,bl:.55},{stride:4.8,lift:1.3,duty:.6,toe:10,side:.4})
  q.move('trunk',-.7*wave(u-.05),-.5+.28*wave(2*u+.62))
  q.turn('trunk',1.2*wave(2*u+.9),4*wave(u),6*wave(u-.05))
  q.turn('head',2*wave(2*u+.5),-3.5*wave(u),-4*wave(u-.1))
  q.turn('jaw',-3+3*wave(2*u))
  q.turn('pipe',3*wave(2*u+.2))
  q.turn('tail',0,14*wave(u))
 },{travel:8}],
 // A dip, then it sits back with the chest out. The paw swings out past the jowl and up to the edge of the peak,
 // the head leans over to meet it. A proud tremble, the paw snaps down and a nod closes the greeting.
 salute:[2.2,(q,t)=>{
  const dip=bump(t,0,.24),up=pulse(t,.2,.6,1.46,1.64),out=pulse(t,.24,.48,1.52,1.66),reach=pulse(t,.34,.66,1.44,1.62)
  const proud=wave(3.4*t)*pulse(t,.72,.84,1.26,1.4),stamp=bump(t,1.65,1.95),nod=bump(t,1.68,2.12)
  if(t>.24&&t<1.66)q.free('fr')
  q.move('trunk',0,-.7*dip-1.4*up-.6*stamp,.4*dip+1.25*up)
  q.turn('trunk',-2*dip+24.5*up+.5*proud-1.5*stamp,-up,2.8*up)
  q.turn('head',-5*dip-16.9*up-.8*proud-10*nod,-21.6*up,-24*up)
  q.move('head',-up,.3*up,-up)
  q.turn('hat',-6*up,0,-7.5*up)
  q.turn('leg_fr',61*reach,21*reach,96.5*out)
  q.move('leg_fr',.8*out,-.2*out,.3*out)
  q.turn('shin_fr',11*reach,-5*reach,53*reach)
  q.move('shin_fr',0,-reach)
  q.turn('paw_fr',-63*reach+2*proud,-19*reach,-9.5*reach)
  q.move('paw_fr',0,-.7*reach)
  q.turn('jaw',-4*dip+3*up-7*nod)
  q.turn('pipe',5*up-5*nod)
  q.turn('tail',0,11*wave(3*t)*pulse(t,1.6,1.75,1.95,2.2))
  q.blink(t,1.7)
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.move('trunk',0,-.7*jolt,1.5*jolt)
  q.turn('trunk',5*jolt,0,-3*jolt+2*ring(t,4,9))
  q.turn('head',9*jolt,-9*jolt,7*jolt)
  q.turn('jaw',-10*jolt)
  q.turn('pipe',12*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 death:[2.4,(q,t,u)=>{
  const fold=ramp(u,.12,.4),drop=land(u,.36,.6,.76),rest=ramp(u,.58,.88)
  q.move('trunk',0,-2*fold-2.4*drop)
  for(const [k,s] of [['fl',-1],['fr',1]])q.turn('leg_'+k,30*fold-10*drop,0,s*76*drop),q.turn('paw_'+k,-20*fold+10*drop)
  for(const [k,s] of [['bl',-1],['br',1]])q.turn('leg_'+k,-14*fold-66*drop,0,s*16*drop)
  q.turn('head',-8*rest)
  q.move('head',0,-1.6*rest)
  q.turn('hat',-16*rest)
  q.shut(ramp(u,.6,.74))
 },{pin:.66,summary:'The death clip lets the knees give way, drops the bulldog onto its belly with its legs splayed, slides the cap over its eyes and lets the pipe roll onto the planks.'}]
}
