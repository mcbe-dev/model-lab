import {sculpt} from './kit.mjs'
import {wave,ramp,fade,pulse,key,ring,land} from './curves.mjs'

// A wire coat: cream, with a russet saddle and a patch over one eye. Brows, whiskers and beard are salt white.
const coat=({x,y,z,n})=>{
 const saddle=z>-3.2&&y+1.5*n>10.9-.12*z,patch=z<-5.4&&x+.9*n>1&&y+.7*n>14.6
 return saddle||patch?['russet',3]:['sand',3]
}
export const model=sculpt({id:'salt_terrier',action:'shake',
 story:'A scruffy harbor terrier keeps watch in a yellow sou\'wester and a life-ring collar. After a dive it shakes the sea out of its coat from ears to tail.',
 span:42,center:11.5,size:[.8,1.3],color:'#e2c094',yaw:.62,pitch:.2,
 paints:{coat,ear:({y,n})=>[y+n<15.6?'umber':'russet',2],salt:['white',3],nose:['dark',1,'cast'],
  oil:['gold',2,'cast'],band:['bronze',1,'cast'],hoop:['rose',2,'cloth'],pale:['white',4,'cloth'],tongue:['pink',3,'hide'],mouth:['rose',0,'flat'],brass:['bronze',3,'cast']},
 inks:{u:['umber',1]}},
({bone,box,ring:hoop,within,eyes,sides,tag})=>{
 bone('trunk',[0,9,1])
 box('coat',[0,10.7,-2.6],[8,8,7])
 box('coat',[0,10.8,2],[7,7,6])
 box('coat',[0,10.6,5.4],[8,7,6])
 // Wet tufts break up the outline along the spine, the flanks and the chest.
 for(const [x,z,w] of [[1,-.6,3],[-1.2,2.2,3],[1.2,5,3]])box('coat',[x,14.4,z],[w,1,4],{pitch:-17})
 for(const s of sides)for(const [z,h,x] of [[-3.2,3,3.9],[-.7,4,3.7],[1.6,3,3.5]])box('coat',[s*x,7.5,z],[1,h,3],{roll:s*10,pitch:-8})
 box('coat',[0,7.2,-6.2],[4,4,2],{pitch:-16})
 box('coat',[0,8.4,8.4],[4,4,1],{pitch:14})
 for(const s of sides)for(const f of [1,-1]){
  const k=(f>0?'f':'b')+tag(s),x=s*2.6,z=f>0?-3.8:5.4
  bone('leg_'+k,[x,8.4,z],'trunk')
  box('coat',[x+s*.2,6.2,z],f>0?[3,6,4]:[3,6,5])
  bone('shin_'+k,[x,4.4,z+(f>0?-.3:.9)],'leg_'+k)
  box('sand',[x,3,z+(f>0?0:.7)],[3,4,3],{inflate:-.1})
  bone('paw_'+k,[x,1.6,z+(f>0?0:.6)],'shin_'+k)
  box('sand',[x,1,z-(f>0?.6:.1)],[3,2,4],{inflate:.12,art:{front:['...','u.u']}})
 }
 bone('tail',[0,12.8,7.4],'trunk')
 within([0,12.6,7.4],{pitch:-22},()=>{
  box('coat',[0,2.2,.4],[3,5,3])
  bone('tail_tip',[0,4.4,.4],'tail')
  box('salt',[0,5.8,.6],[2,4,2],{pitch:-8})
 })
 // The life ring rides on the shoulders: high behind the neck, low on the chest.
 bone('collar',[0,11.8,-4],'trunk')
 within([0,11.7,-4.4],{pitch:44},()=>hoop(['hoop','pale'],[0,0,0],5.4,{wide:3,deep:3,start:22.5}))
 box('brass',[0,7.4,-10],[2,2,1],{pitch:16})
 bone('head',[0,13.4,-6],'trunk')
 box('sand',[0,12.6,-6.2],[6,6,5],{pitch:-30})
 box('coat',[0,16.2,-9.6],[9,8,8])
 box('sand',[0,14.1,-14.8],[5,4,4])
 box('nose',[0,15.4,-17],[3,2,1])
 for(const s of sides){
  box('coat',[s*4.5,14,-9.6],[1,5,5],{roll:s*12})
  box('salt',[s*2.7,13.2,-15],[2,4,4],{roll:s*16,yaw:-s*8})
  box('salt',[s*2.8,18.9,-13.9],[4,1,2],{roll:-s*8,pitch:16})
 }
 eyes([2.7,17,-13.6],'head',{w:2,h:2})
 bone('jaw',[0,12.6,-12.4],'head')
 box('salt',[0,11.6,-14.4],[4,2,4],{inflate:-.15})
 box('salt',[0,9.9,-15],[3,3,2],{pitch:8})
 box('salt',[.4,9.5,-13.4],[2,2,2])
 box('tongue',[0,12.7,-15.2],[2,1,4],{inflate:-.1})
 for(const s of sides){
  bone('ear_'+tag(s),[s*4.2,19,-9],'head')
  box('ear',[s*5,18.4,-9],[2,2,4],{roll:-s*24})
  box('ear',[s*6.1,16.4,-9.4],[1,4,4],{roll:s*17})
 }
 bone('hat',[0,20,-9],'head')
 within([0,20.3,-9.2],{pitch:4},()=>{
  box('oil',[0,.4,.4],[13,1,11])
  box('oil',[0,.9,-6.2],[10,1,3],{pitch:24})
  box('oil',[0,-1.3,7.8],[11,1,6],{pitch:30})
  box('band',[0,1.4,0],[9,1,9],{inflate:.1})
  box('oil',[0,3,0],[9,3,9])
  box('oil',[0,5,0],[7,1,7])
  box('oil',[0,5.2,0],[1,1,9],{inflate:-.1})
 })
})
export const loose={ear_l:{hz:3.6,limit:50},ear_r:{hz:3.6,limit:50},tail_tip:{hz:3.4,limit:26},hat:{hz:3.5,damp:.5,swing:.25,limit:6},collar:{hz:3.5,damp:.5,swing:.3,limit:5}}
export const acts={
 // It breathes, pants, glances to both sides and wags in short bursts.
 idle:[4,(q,t,u)=>{
  const breath=wave(u*3),look=key(u,[0,0],[.12,0],[.2,19],[.4,19],[.48,-17],[.66,-17],[.76,0],[1,0]),wag=pulse(u,.42,.5,.78,.88)
  q.move('trunk',0,.18*breath)
  q.turn('trunk',.6*breath,0,1.6*wag*wave(u*14))
  q.turn('head',-1.2*breath+4*pulse(u,.1,.18,.44,.5),look,look*.18)
  q.turn('tail',4*wave(u*2),30*wag*wave(u*14)+5*wave(u*2),0)
  q.turn('jaw',-9*pulse(u,.5,.56,.92,.98)*(1+.35*wave(u*12)))
  q.blink(t,.45,1.9,3.5)
 }],
 walk:[.5,(q,t,u)=>{
  q.walk(u,{fl:0,br:.04,fr:.5,bl:.54},{stride:6.4,lift:1.8,duty:.58})
  q.move('trunk',0,-.35+.4*wave(2*u+.1))
  q.turn('trunk',1.4*wave(2*u+.3),2.5*wave(u),2.4*wave(u+.2))
  q.turn('head',-2+2.6*wave(2*u+.55),-2.5*wave(u),-2*wave(u+.2))
  q.turn('tail',-6+3*wave(2*u),16*wave(u+.1),0)
  q.turn('jaw',-7+3*wave(2*u))
 },{travel:11}],
 // Brace, then a shake that starts at the nose and runs to the tail, then a pleased settle.
 shake:[1.8,(q,t,u)=>{
  const brace=pulse(t,0,.24,1.35,1.6),spin=(from,to)=>ramp(t,from,from+.12)*fade(t,to-.2,to)
  const twist=(lag,from,to,size)=>size*spin(from,to)*wave(4*(t-lag))
  q.move('trunk',0,-1.3*brace)
  q.turn('trunk',-3*brace,0,twist(.03,.34,1.34,15))
  q.turn('head',-6*brace+6*pulse(t,1.34,1.5,1.6,1.78),twist(0,.24,1.18,9),twist(0,.24,1.2,26))
  q.turn('tail',10*brace,twist(.07,.44,1.5,24),twist(.07,.44,1.5,20))
  q.turn('jaw',-10*spin(.3,1.3))
  q.shut(pulse(t,.2,.3,1.24,1.36))
 }],
 hit:[.35,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.move('trunk',0,-.8*jolt,1.4*jolt)
  q.turn('trunk',6*jolt,0,-4*jolt+3*ring(t,4,9))
  q.turn('head',9*jolt,-10*jolt,8*jolt)
  q.turn('tail',-34*jolt)
  q.turn('jaw',-12*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // One weak shake, then the forelegs slide apart and it lies down on its belly with the chin on the planks.
 death:[2.2,(q,t,u)=>{
  const fold=ramp(u,.22,.5),drop=land(u,.4,.7,.84),rest=ramp(u,.62,.92)
  q.turn('trunk',-8*fold+8*drop,0,12*wave(4*u/.28)*fade(u,.1,.3))
  q.move('trunk',0,-3*fold-3.6*drop,0)
  for(const [k,s] of [['fl',-1],['fr',1]])q.turn('leg_'+k,50*fold-14*drop,0,s*72*drop),q.turn('shin_'+k,-12*fold+16*drop),q.turn('paw_'+k,-34*fold+20*drop)
  for(const k of ['bl','br'])q.turn('leg_'+k,-14*fold-70*drop,k==='bl'?-14*drop:14*drop),q.turn('shin_'+k,24*fold-24*drop)
  q.turn('head',10*pulse(u,0,.12,.2,.34)-8*fold+5*rest,15*rest,-6*rest)
  q.move('head',0,-3.4*rest,-1.6*rest)
  q.turn('hat',-14*rest,0,5*rest)
  q.turn('tail',-56*ramp(u,.45,.8),18*wave(3*u)*fade(u,.2,.5))
  q.turn('jaw',-10*pulse(u,.05,.15,.5,.8))
  q.shut(ramp(u,.6,.74))
 },{pin:.7,summary:'The death clip gives one last weak shake, slides the forelegs apart and lays the terrier down on its belly with its chin on the planks and the hat over its eyes.'}]
}
