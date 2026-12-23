import {sculpt} from './kit.mjs'
import {wave,ramp,fade,pulse,key,ring,land} from './curves.mjs'

// Fox orange above, white below. Behind the ring the orange thins out to a saddle over cream trousers.
const coat=({x,y,z,n})=>{
 if(z>3)return y+.9*n<10.6-.2*(z-3)?['sand',5]:['bronze',3,'hide']
 return y+.8*n<7||z<-6.4&&y+n<11.4?['white',4]:['bronze',3,'hide']
}
// A white blaze that widens down to the cheeks and the muzzle.
const mask=({x,y,z,n})=>{
 const blaze=z<-7.5&&Math.abs(x)<(y>16.4?.6:1.6),cheek=z<-8.6&&y+.7*n<14.7
 return blaze||cheek||y<12.8?['white',4]:['bronze',3,'hide']
}
// Half an ear: pink inside, with an orange rim along its outer edge.
const shell=rim=>({side,i,W})=>side==='front'&&i!==(rim<0?0:W-1)?['pink',4,'hide']:['bronze',3,'hide']
export const model=sculpt({id:'lifebuoy_corgi',action:'wiggle',
 story:'A short-legged corgi patrols the pier with a life ring round its waist. When a friend comes ashore it bows and wiggles its fluffy rump until the ring swings like a hula hoop.',
 span:42,center:12,size:[1,1.5],color:'#e78039',yaw:.7,pitch:.22,
 paints:{coat,mask,shell_l:shell(-1),shell_r:shell(1),ear:['bronze',3,'hide'],sock:['white',4],cream:['sand',5],
  red:['rose',2,'hide'],pale:['white',4,'hide'],nose:['dark',1,'cast'],tongue:['pink',3,'hide'],strap:['reef',3,'cast'],tag:['gold',3,'cast']},
 inks:{u:['sand',1]}},
({bone,box,bar,within,eyes,sides,tag})=>{
 bone('trunk',[0,8,5])
 box('coat',[0,8.9,-4.6],[8,6,6],{inflate:.3})
 box('coat',[0,8.7,-4.35],[6,8,5])
 box('coat',[0,8.9,.3],[8,6,7])
 box('coat',[0,9,1],[5,8,7])
 for(const s of sides)box('coat',[s*3.9,8.8,-4.9],[2,5,4],{roll:s*5,pitch:-6})
 // The bib puffs out like a prow and tucks in below.
 box('sock',[0,9.2,-7.9],[7,4,2],{pitch:9})
 box('sock',[0,6.7,-7.1],[5,4,2],{pitch:-26})
 // A teal collar parts the white face from the white bib.
 box('strap',[0,12.1,-7],[7,1,6],{pitch:-20,inflate:.3})
 bone('charm',[0,10.9,-10.2],'trunk')
 box('tag',[0,10.1,-10.3],[2,2,1])
 // The life ring sits in the waist between the shoulders and the rump: sixteen staves, two to a band of color.
 bone('ring',[0,12.8,1.1],'trunk')
 const hub=[0,8.95,1.1]
 within(hub,{},()=>{
  const spot=(deg,r,z)=>[r*Math.sin(deg*Math.PI/180),r*Math.cos(deg*Math.PI/180),z]
  for(let i=0;i<16;i++){
   const a=11.25+i*22.5
   box(i&2?'pale':'red',spot(a,5.9,0),[3,3,3],{roll:-a,...i&1?{inflate:.25}:{}})
  }
  // The grab line is lashed on at four points and hangs clear in between.
  for(let a=0;a<360;a+=90){
   box('rope',spot(a,6.25,0),[1,4,4],{roll:-a})
   bar('rope',spot(a,8,-.15),spot(a+45,8.9,-.15),1,1,0)
   bar('rope',spot(a+90,8,.15),spot(a+45,8.9,.15),1,1,0)
  }
 })
 // The rump is a bone of its own, so the hips can swing while the shoulders hold still.
 bone('rump',[0,8.6,3.4],'trunk')
 box('coat',[0,9.05,6.9],[10,6,6])
 box('coat',[0,9.3,6.75],[8,8,5])
 box('coat',[0,8.8,6.55],[6,5,8])
 for(const s of sides)box('cream',[s*2.25,8.3,10.2],[4,6,2],{pitch:8,roll:s*6})
 bone('tail',[0,12,9.4],'rump')
 box('coat',[0,12.8,10.1],[3,3,2],{pitch:28})
 box('sock',[0,14.1,11.2],[2,2,2],{pitch:28})
 for(const s of sides)for(const f of [1,-1]){
  const k=(f>0?'f':'b')+tag(s),x=s*(f>0?2.5:2.9),z=f>0?-5:6.8
  bone('leg_'+k,[x,7.2,z],f>0?'trunk':'rump')
  if(f>0)box('coat',[x+s*.3,5.6,z-.2],[4,4,4])
  else box('coat',[x+s*.85,6.6,z+.2],[3,5,5])
  // The knee sits well off the leg's line, so a short leg lifts by sliding up into the coat, not by folding.
  bone('shin_'+k,[x,4,z+(f>0?-2.2:2.8)],'leg_'+k)
  box('sock',[x,3,z+(f>0?0:.6)],[3,3,3],{inflate:-.15})
  bone('paw_'+k,[x,1.6,z+(f>0?0:.5)],'shin_'+k)
  box('sock',[x,1,z-(f>0?.5:0)],[3,2,4],{inflate:.12,art:{front:['...','u.u']}})
 }
 bone('head',[0,12.4,-6.6],'trunk')
 box('sock',[0,11.8,-6.4],[6,5,4],{pitch:-26,inflate:.25})
 box('mask',[0,15.2,-10.3],[9,6,7])
 box('mask',[0,15.1,-10.2],[7,7,6])
 for(const s of sides)box('mask',[s*4.3,13.8,-9.9],[2,4,4],{roll:s*12})
 // A fox muzzle in three steps down to the nose.
 box('sock',[0,13.35,-14.65],[6,3,3])
 box('sock',[0,12.95,-16.1],[4,3,4])
 box('nose',[0,14.1,-18.3],[3,2,1])
 eyes([2.7,15.8,-13.8],'head',{w:2,h:2})
 bone('jaw',[0,12,-13.4],'head')
 box('sock',[0,11,-15.6],[3,1,4])
 box('tongue',[0,11.65,-15.7],[2,1,4])
 box('tongue',[0,10.8,-18.1],[2,2,1],{pitch:-10})
 // Each ear is a cupped pair of slats that lean together under a pointed tip.
 for(const s of sides){
  bone('ear_'+tag(s),[s*3.2,18,-9.6],'head')
  within([s*3.2,17.6,-9.6],{roll:-s*12,yaw:-s*12},()=>{
   box('shell_l',[-.6,2.6,0],[3,6,2],{roll:-15,yaw:-9})
   box('shell_r',[.6,2.6,.3],[3,6,2],{roll:15,yaw:9})
   box('ear',[0,5.75,.15],[2,2,2],{roll:45})
  })
 }
})
export const loose={ear_l:{hz:3.6,limit:24},ear_r:{hz:3.6,limit:24},ring:{hz:3.3,damp:.3,swing:.6,limit:8},tail:{hz:3.6,limit:20,swing:.5},charm:{hz:3.4,limit:22,swing:.7}}
export const acts={
 idle:[4,(q,t,u)=>{
  const breath=wave(u*3),pant=pulse(u,.02,.08,.36,.42)+pulse(u,.68,.74,.92,.98),tilt=pulse(u,.42,.48,.62,.68),wag=pulse(u,.7,.76,.9,.97)
  q.move('trunk',0,.15*breath)
  q.turn('trunk',.6*breath)
  q.turn('rump',0,9*wag*wave(u*12),4*wag*wave(u*12+.1))
  q.turn('tail',0,26*wag*wave(u*12-.08))
  q.turn('head',-1.2*breath+3*tilt,key(u,[0,0],[.1,0],[.17,16],[.34,16],[.42,0],[1,0]),-17*tilt)
  q.turn('jaw',-7*pant*(1+.5*wave(u*12)))
  q.turn('ear_l',0,-34*pulse(u,.12,.16,.3,.36))
  q.turn('ear_r',0,30*pulse(u,.2,.24,.36,.41))
  q.blink(t,.5,1.65,3.2)
 }],
 walk:[.5,(q,t,u)=>{
  q.walk(u,{fl:0,br:.03,fr:.5,bl:.53},{stride:5,lift:1.2,duty:.54,toe:10})
  q.move('trunk',0,-.3+.3*wave(2*u+.1))
  q.turn('trunk',1.2*wave(2*u+.3),3*wave(u),2*wave(u+.2))
  q.turn('rump',0,-10*wave(u+.05),-6*wave(u+.25))
  q.turn('head',2.4*wave(2*u+.55),-2.5*wave(u),-2*wave(u+.2))
  q.turn('tail',0,-14*wave(u+.1))
  q.turn('jaw',-7+3*wave(2*u))
 },{travel:9.26}],
 // A play bow, then the hips swing the ring round like a hula hoop until the whole dog bounces back up.
 wiggle:[2.2,(q,t,u)=>{
  const perk=pulse(t,0,.16,.2,.36),bow=pulse(t,.2,.46,1.6,1.8),hop=pulse(t,1.7,1.84,1.86,2),sway=ramp(t,.42,.6)*fade(t,1.42,1.68),w=lag=>wave((t-.45-lag)/.3)*sway
  q.move('trunk',.5*w(0),.7*bow-.4*perk+1.5*hop)
  q.turn('trunk',-18*bow+3*perk+5*hop)
  q.move('rump',.7*w(.01))
  q.turn('rump',0,15*w(0),10*w(.05))
  q.turn('tail',10*bow,34*w(.04))
  q.move('ring',-1.1*w(.02),.9*bow)
  q.turn('ring',0,-7*w(.03),-14*w(.05))
  q.turn('head',20*bow+6*perk-4*hop,-5*w(.02),9*bow*wave((t-.45)/1.2))
  q.turn('jaw',-13*pulse(t,.36,.5,1.6,1.8))
  for(const k of ['fl','fr'])q.foot(k,{z:-3.4*bow,y:.8*pulse(t,.2,.29,.33,.44)+1.3*hop})
  for(const k of ['bl','br'])q.foot(k,{y:1*hop})
  q.shut(pulse(t,.5,.6,1.4,1.52))
 }],
 hit:[.35,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.move('trunk',0,-.6*jolt,1.4*jolt)
  q.turn('trunk',5*jolt,0,-4*jolt+3*ring(t,4,9))
  q.turn('rump',0,-8*jolt)
  q.turn('head',8*jolt,-10*jolt,8*jolt)
  q.turn('jaw',-10*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // The rump drops first and the forelegs hold. Then it topples onto its side with its face to the front.
 death:[2.2,(q,t,u)=>{
  const sit=ramp(u,.1,.3),tip=land(u,.42,.64,.8),rest=ramp(u,.56,.86),up=sit*(1-ramp(u,.42,.64))
  q.turn('trunk',20*up,0,90*tip+4*wave(5*u)*fade(u,.1,.36))
  q.move('trunk',-3*tip,-3.45*up,-.4*up)
  for(const [k,s] of [['fl',-1],['fr',1]])q.turn('leg_'+k,-20*up+12*tip*s+6*tip)
  for(const [k,s] of [['bl',-1],['br',1]])q.turn('leg_'+k,45*up-10*tip+10*s*tip,0,s*14*up),q.turn('paw_'+k,-62*up)
  q.move('ring',2.6*tip,1.2*up)
  q.turn('head',-8*up-36*rest,0,-4*rest)
  q.turn('ear_l',0,0,-24*tip)
  q.turn('tail',0,20*wave(6*u)*fade(u,.7,.95))
  q.turn('jaw',-10*rest)
  q.shut(ramp(u,.6,.74))
 },{pin:.46,summary:'The death clip sits the corgi down, tips it over onto its side with the short legs sticking out and lets the life ring settle on the planks around it.'}]
}
