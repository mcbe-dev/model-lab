import {sculpt,apply,matrix,angles} from './kit.mjs'
import {frame,rigOf} from './motion.mjs'
import {ramps} from './paint.mjs'
import {wave,ramp,fade,pulse,key,ring,land,clamp} from './curves.mjs'

// Two ramps of its own: a warm golden coat, and a redder orange for the vest so that the two stay apart.
const tones=text=>text.split(' ').map(h=>parseInt(h+'ff',16))
ramps.honey=tones('86491f b5702a d99639 efb555 f9cf7e ffe6ad')
ramps.vest=tones('94290f c5410f ee621b ff842e ffa95a ffce90')
// Gold with a deeper back. Chest, belly and cheeks fade to cream.
const coat=({y,z,n})=>{
 const belly=y+n<10.4&&z>-1,bib=z<-5.4&&y+n<14.6,cheek=z<-8.6&&y+.8*n<18.9&&y>14
 return belly||bib||cheek?['sand',4]:['honey',y+n>15.2&&y<18&&z>-4?2:3]
}
const limb=({y,z,n})=>y+1.3*n<3.4?['sand',4]:['honey',y+n<7&&z<4?2:3]
// Teal dock line with a white strand laid in.
const line=({i,j})=>[['white',4],['reef',2],['reef',3],['reef',3]][(i+j)%4].concat('hide')
export const model=sculpt({id:'tow_retriever',action:'tug',
 story:'A golden retriever in an orange life vest brings the tow line ashore. It bites down on the rope, sits back into the pull and hauls the fender in jerk by jerk.',
 span:46,center:12,size:[.9,1.5],color:'#efb555',yaw:.62,pitch:.2,
 paints:{coat,limb,line,fray:({i})=>['sand',i%2?4:2,'hide'],cream:['sand',4],ear:({y,n})=>['honey',y+n<18.4?1:2],nose:['dark',1,'cast'],lip:['dark',0,'flat'],
  vest:['vest',3,'cloth'],pad:['vest',3,'cast'],band:['white',4,'cloth'],strap:['navy',2,'cast'],brass:['bronze',3,'cast'],
  fender:({y})=>[y>4.6&&y<7?'white':'rose',y>4.6&&y<7?4:2,'cast']},
 inks:{u:['umber',2]}},
({bone,box,within,eyes,sides,tag})=>{
 bone('trunk',[0,11,1])
 // A deep chest, a tucked waist and strong quarters.
 box('coat',[0,12.3,-2.3],[8,8,8])
 box('coat',[0,12.7,3.7],[7,6,5])
 box('coat',[0,12.75,6.3],[8,7,5])
 box('coat',[0,12.6,8.7],[6,5,2],{pitch:10})
 // Long cream hair on the chest and under the belly.
 box('cream',[0,11.3,-7],[5,6,2],{pitch:-12})
 box('cream',[0,8.1,-5.6],[4,3,3],{pitch:-24})
 box('cream',[0,9.4,3.4],[4,2,6],{pitch:-6})
 // Vest: shell, back panel, quilted float pads, two reflective bands, a belly strap with buckles and a grab handle.
 box('vest',[0,13.7,-1.2],[10,7,9])
 box('vest',[0,17.05,-1.7],[7,1,7])
 box('vest',[0,14.4,-6],[9,4,2],{pitch:-18})
 for(const s of sides)box('pad',[s*5.35,13.9,-1.05],[1,5,5])
 for(const z of [-4.35,2.25])box('band',[0,13.9,z],[11,8,1])
 box('strap',[0,8.75,2.4],[9,2,2])
 for(const s of sides)box('brass',[s*4.75,8.75,2.4],[1,2,3],{inflate:-.25})
 box('strap',[0,19.5,-1.1],[2,1,6])
 for(const z of [-3.3,1.1])box('strap',[0,18.4,z],[1,2,1])
 box('light',[2.5,17.8,.3],[1,1,2])
 for(const s of sides)for(const f of [1,-1]){
  const k=(f>0?'f':'b')+tag(s),x=s*2.75,z=f>0?-3.4:6
  bone('leg_'+k,[x,f>0?10.4:11,z],'trunk')
  box('limb',[x+s*.45,f>0?7.7:9.1,z],f>0?[3,6,4]:[3,7,5])
  // Feathered backs.
  box('cream',[x+s*.65,f>0?6.7:7.9,z+(f>0?2.3:2.7)],[2,f>0?4:5,1],{pitch:f>0?8:14})
  bone('shin_'+k,[x,5,z+(f>0?-.3:1.1)],'leg_'+k)
  box('limb',[x,3.8,z+(f>0?0:.7)],[3,5,3],{inflate:-.12})
  bone('paw_'+k,[x,1.6,z+(f>0?0:.8)],'shin_'+k)
  box('cream',[x,1,z-(f>0?.7:0)],[3,2,5],{inflate:.2,art:{front:['...','u.u']}})
 }
 // The tail plume leaves the back level and sweeps up to a cream tip.
 bone('tail',[0,14.8,8.6],'trunk')
 within([0,14.7,8.6],{pitch:-8},()=>{
  box('coat',[0,0,1.6],[3,3,5])
  box('cream',[0,-1.8,2.9],[2,2,4],{inflate:-.15})
  bone('tail_tip',[0,0,3.8],'tail')
  within([0,0,3.8],{pitch:-24},()=>{
   box('coat',[0,.1,2],[3,3,5],{inflate:.3})
   box('cream',[0,-1.9,2.9],[2,2,5],{inflate:.15})
   box('cream',[0,.6,5.6],[2,3,3],{pitch:-18,inflate:-.15})
  })
 })
 bone('neck',[0,14.6,-4],'trunk')
 box('coat',[0,16.6,-5.9],[6,7,6],{pitch:-30})
 box('cream',[0,14.6,-8.1],[4,5,2],{pitch:-26})
 bone('head',[0,17.8,-7],'neck')
 box('coat',[0,20.4,-9],[9,7,7])
 box('coat',[0,19.4,-8.8],[10,4,6])
 box('coat',[0,23.9,-8.7],[7,1,5])
 box('coat',[0,16.1,-10.7],[7,3,4])
 // A square cream muzzle below a clear stop, with soft lips that hang over the rope.
 box('cream',[0,18,-14.7],[5,3,5])
 box('nose',[0,19.1,-17.4],[3,2,1])
 for(const s of sides){
  box('cream',[s*2.55,16.7,-14.7],[2,3,4],{roll:s*6})
  box('cream',[s*2.7,22.6,-12.5],[3,1,1],{roll:-s*6})
 }
 eyes([2.8,20.7,-12.5],'head',{w:2,h:2})
 bone('jaw',[0,15.6,-11.6],'head')
 box('cream',[0,13.7,-14],[4,2,5],{inflate:.1})
 box('lip',[0,15.4,-13.6],[3,2,3])
 for(const s of sides){
  bone('ear_'+tag(s),[s*4.4,22.8,-8.2],'head')
  box('ear',[s*5,22.3,-8.2],[2,2,4],{roll:-s*26})
  box('ear',[s*5.9,19.8,-8.5],[1,5,4],{roll:s*8})
  box('ear',[s*6.15,17.1,-8.5],[1,2,3],{roll:-s*5})
 }
 // The tow rope lies across the bite. One end is knotted and frayed, the other carries the fender.
 bone('rope',[0,15.5,-16],'head')
 box('line',[0,15.5,-16],[9,2,2])
 bone('tassel',[-4.6,15.5,-16],'rope')
 box('line',[-5.1,15.3,-16],[3,3,3],{pitch:20,roll:12})
 box('line',[-5.3,12.9,-16],[2,3,2],{inflate:-.15})
 box('fray',[-5.3,10.9,-16],[2,2,2],{yaw:20,inflate:.3})
 bone('line',[4.6,15.5,-16],'rope')
 box('line',[5,14.8,-16],[2,3,2],{roll:38,inflate:.35})
 box('line',[5.6,12,-16],[2,5,2])
 box('line',[5.6,10.1,-16],[3,2,3],{yaw:18})
 bone('fender',[5.6,9.6,-16],'line')
 box('brass',[5.6,8.9,-16],[2,1,2])
 box('fender',[5.6,5.8,-16],[4,6,4],{inflate:.1})
 box('fender',[5.6,5.85,-16],[5,5,3],{inflate:.05})
 box('fender',[5.6,5.85,-16],[3,5,5],{inflate:.05})
})
const put=(q,name)=>{const rig=rigOf(q.p),b=rig[name],f=frame(rig,q.pose,b.parent);return {f,at:apply(f.turn,b.pivot).map((v,i)=>v+f.shift[i]),pivot:b.pivot}}
// When the mouth sinks, the fender comes to lie on the floor in front and the line stays taut.
const reach=12.9
const taut=(q,k=1,floor=2.7)=>q.turn('line',k*Math.acos(clamp((put(q,'line').at[1]-floor)/reach,0,1))*180/Math.PI)
export const loose={ear_l:{hz:2.8,damp:.34,swing:.8,limit:30},ear_r:{hz:2.8,damp:.34,swing:.8,limit:30},tail_tip:{hz:2,damp:.4,swing:.4,limit:16},
 tassel:{hz:2,damp:.4,hang:1,swing:.4,limit:50},line:{hz:1.7,damp:.3,hang:1,swing:.5,limit:70},fender:{hz:2,damp:.4,swing:.4,limit:22}}
export const acts={
 // It breathes, looks up at its human with a wag, shifts its grip on the rope and looks back out to sea.
 idle:[4,(q,t,u)=>{
  const breath=wave(u*3),up=pulse(u,.08,.17,.4,.49),sea=pulse(u,.55,.64,.84,.95),wag=pulse(u,.16,.22,.42,.5)*wave(u*10)
  const chew=pulse(u,.62,.65,.67,.7)+pulse(u,.71,.74,.76,.79)
  q.move('trunk',0,.18*breath)
  q.turn('trunk',.6*breath,0,1.4*wag)
  q.turn('neck',5*up-breath)
  q.turn('head',6*up-2*sea,-15*up+17*sea,-7*up)
  q.turn('jaw',-8*chew)
  q.move('rope',0,-.35*chew)
  q.turn('tail',-8*pulse(u,.12,.2,.44,.54),22*wag+3*wave(u*2))
  q.blink(t,.3,1.95,3.5)
 }],
 walk:[.55,(q,t,u)=>{
  q.walk(u,{fl:0,br:.04,fr:.5,bl:.54},{stride:7,lift:2,duty:.56})
  q.move('trunk',0,-.3+.45*wave(2*u+.1))
  q.turn('trunk',1.2*wave(2*u+.3),2.2*wave(u),2*wave(u+.2))
  q.turn('neck',-3+2*wave(2*u+.5))
  q.turn('head',3+2*wave(2*u+.7),-2.2*wave(u),-1.8*wave(u+.2))
  q.turn('tail',2+3*wave(2*u),12*wave(u+.1))
 },{travel:12.5}],
 // Plant the paws, sit back, three jerks that each gain a little, one big yank, then a proud head and a wag.
 tug:[2.4,(q,t,u)=>{
  const sit=pulse(t,.08,.42,1.58,1.88),starts=[.55,.85,1.15],jerk=starts.reduce((s,a)=>s+pulse(t,a,a+.1,a+.14,a+.28),0)
  const gain=starts.reduce((s,a)=>s+ramp(t,a,a+.13),0)*fade(t,1.56,1.9)
  const wind=pulse(t,1.4,1.5,1.52,1.62),yank=pulse(t,1.52,1.68,1.76,2.04),proud=pulse(t,1.72,1.92,2.1,2.38),shake=pulse(t,.5,.6,1.3,1.42)*wave(3.33*(t-.55))
  q.move('trunk',0,-2.9*sit-.3*jerk+.5*yank,sit+.6*gain+1.5*jerk-1.6*wind+1.3*yank)
  q.turn('trunk',-7*sit-2*jerk-2*wind+10*yank,0,3*shake)
  q.turn('neck',-12*sit+9*jerk-8*wind+18*yank+5*proud)
  q.turn('head',10*sit+5*jerk+4*yank+5*proud,17*shake-14*yank-8*proud,8*shake-6*yank)
  q.turn('tail',16*sit-14*yank-12*proud,22*proud*wave(2.6*(t-1.72)))
  taut(q,pulse(t,.1,.38,1.5,1.74))
  q.shut(.7*jerk+pulse(t,1.5,1.56,1.7,1.78))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.move('trunk',0,-.9*jolt,1.6*jolt)
  q.turn('trunk',6*jolt,0,-4*jolt)
  q.turn('neck',7*jolt)
  q.turn('head',7*jolt,-12*jolt,8*jolt)
  q.turn('tail',20*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 death:[2.4,(q,t,u)=>{
  const sag=ramp(u,.08,.34),drop=land(u,.36,.62,.76),rest=ramp(u,.58,.88)
  q.move('trunk',0,-2.6*sag-4.2*drop,.6*sag)
  q.turn('trunk',-7*sag+7*drop,0,4*wave(2*u/.3)*fade(u,.12,.3)+4*rest)
  for(const k of ['fl','fr'])q.foot(k,{z:-7.6*drop})
  for(const [k,s] of [['bl',-1],['br',1]])q.foot(k,{x:s*2.4*drop,z:-2*drop})
  q.turn('neck',-12*sag-20*rest)
  q.turn('head',6*sag+20*rest,8*rest,4*rest)
  q.turn('tail',10*sag+36*rest,12*wave(3*u)*fade(u,.2,.5))
  // The bite opens, the rope drops out and lies where it falls, turned aside so that the fender rests next to the paws.
  const slip=ramp(u,.2,.3),fall=ramp(u,.22,.42)**1.6
  q.turn('jaw',-16*pulse(u,.16,.24,.5,.8))
  const {f,at,pivot}=put(q,'rope'),want=at.map((v,i)=>v+([1.5,2.3,-21][i]-v)*fall),back=[0,1,2].map(i=>f.turn.map(r=>r[i]))
  q.move('rope',...apply(back,want.map((v,i)=>v-f.shift[i])).map((v,i)=>v-pivot[i]))
  q.turn('rope',...angles(back).map(v=>v*slip))
  q.turn('tassel',80*fall)
  taut(q)
  q.shut(ramp(u,.6,.74))
 },{pin:.7,summary:'The death clip lets the rope slip out of the jaws, sinks the retriever onto its belly and lays its chin on its paws beside the fender.'}]
}
