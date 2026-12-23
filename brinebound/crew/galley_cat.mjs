import {sculpt} from './kit.mjs'
import {wave,ramp,fade,pulse,key,ring,land} from './curves.mjs'

// A mackerel tabby: broad dark hoops slant over the back and flanks, a line runs down the spine, the belly is white.
const band=(v,every,wide)=>((v/every)%1+1)%1<wide
const fur=['slate',4,'hide'],dark=['slate',-1,'hide'],snow=['white',4,'hide']
const coat=({x,y,z,n})=>{
 if(y+.5*n<8.3)return snow
 return Math.abs(x)<1&&y>12.4||band(z+.4*(y-10)-1.2,4.4,.44)?dark:fur
}
// The crown carries three lines from the forehead to the nape, each cheek two swept bars over a white chin.
const face=({x,y,z,n,normal})=>{
 const a=Math.abs(x)
 if(y+.4*n<13.6-.25*Math.max(0,z+10))return snow
 if(normal[1]>.7)return a<.6||Math.abs(a-2.5)<.6?dark:fur
 if(normal[2]<-.7)return fur
 return z>-11.4&&band(y-13.9+.3*z,3.2,.46)?dark:fur
}
const limb=({y,n})=>y+.3*n<4.2?snow:band(y-5.3,3.5,.48)?dark:fur
const brush=({j,side})=>side==='top'||side==='bottom'||j===1||j===2?dark:fur
export const model=sculpt({id:'galley_cat',action:'stretch',
 story:'A grey tabby keeps the galley free of mice in a sailor collar and a red neckerchief. After a nap it sets its front paws far forward, yawns with the rump and tail in the air and then stretches and shakes a hind leg.',
 span:39,center:12,size:[.7,1.3],color:'#9aabb7',yaw:.62,pitch:.2,
 paints:{coat,face,limb,brush,tip:['slate',-1,'hide'],snow,ear:['slate',1,'hide'],sail:['navy',2,'cloth'],scarf:['rose',2,'cloth'],nose:['pink',2,'flat'],fang:['white',5,'flat']},
 inks:{m:['slate',0],i:['pink',3],I:['pink',4],e:['gold',4],E:['gold',3],g:['gold',2],q:['slate',4],l:['pink',1],r:['rose',0]}},
({bone,box,within,eyes,sides,tag})=>{
 bone('trunk',[0,10,0])
 box('coat',[0,9.9,-3.2],[6,7,7])
 box('coat',[0,9.6,-2.9],[7,5,5])
 box('coat',[0,10.35,1.7],[5,5,6])
 box('snow',[0,9,-6.5],[4,5,2],{pitch:-12})
 // The hips are their own bone, so that the spine can arch.
 bone('hips',[0,11,2.4],'trunk')
 box('coat',[0,10.2,5.7],[6,6,6])
 box('coat',[0,10.75,5.5],[5,7,5],{inflate:-.3})
 box('coat',[0,9.9,8.8],[4,4,1])
 const toes={art:{front:['...','q.q']}}
 for(const s of sides){
  const f='f'+tag(s),b='b'+tag(s)
  // The shoulder blade slides under the collar and carries the foreleg.
  bone('blade_'+tag(s),[s*2.4,10,-4],'trunk')
  box('coat',[s*2.85,10,-3.7],[2,5,4],{pitch:8})
  bone('leg_'+f,[s*2.4,9.6,-4],'blade_'+tag(s))
  box('limb',[s*2.6,7.9,-4],[3,5,3])
  bone('shin_'+f,[s*2.4,5.5,-3.6],'leg_'+f)
  box('limb',[s*2.45,4.35,-3.95],[2,4,2],{inflate:.1})
  bone('paw_'+f,[s*2.4,1.6,-4],'shin_'+f)
  box('snow',[s*2.45,1.2,-4.6],[3,2,4],{inflate:.2,...toes})
  bone('leg_'+b,[s*2.4,10,5.9],'hips')
  box('limb',[s*2.75,8.3,6],[3,6,5],{pitch:12})
  box('limb',[s*2.6,8.9,5.8],[3,4,6],{pitch:12,inflate:-.3})
  bone('shin_'+b,[s*2.4,4.9,8.1],'leg_'+b)
  box('limb',[s*2.5,4.2,7.6],[2,4,3],{pitch:-14,inflate:.1})
  bone('paw_'+b,[s*2.4,1.6,7.1],'shin_'+b)
  box('snow',[s*2.5,1.2,6.5],[3,2,4],{inflate:.2,...toes})
 }
 // Four links carry the tail up into a hook.
 bone('tail',[0,12,8.6],'hips')
 within([0,12,8.6],{pitch:62},()=>{
  box('brush',[0,2,0],[3,5,3],{inflate:-.1})
  within([0,4.2,0],{pitch:-32},()=>{
   bone('tail_b',[0,0,0],'tail')
   box('brush',[0,2,0],[2,5,2],{inflate:.15})
   within([0,4.2,0],{pitch:-34},()=>{
    bone('tail_c',[0,0,0],'tail_b')
    box('brush',[0,2,0],[2,5,2],{inflate:-.1})
    within([0,4,0],{pitch:-48},()=>{
     bone('tail_tip',[0,0,0],'tail_c')
     box('tip',[0,1.5,0],[2,4,2],{inflate:.15})
    })
   })
  })
 })
 // The sailor collar lies over the shoulders: a square flap behind, two lapels that meet at the knot.
 bone('collar',[0,13,-4],'trunk')
 box('sail',[0,13.65,-2.6],[8,1,7],{pitch:-4,art:{top:['........','.WWWWWW.','.W....W.','.W....W.','.W....W.','.W....W.','.W....W.']}})
 for(const s of sides){
  box('sail',[s*4.2,11.8,-2.7],[1,4,7],{roll:s*8,art:{[s>0?'right':'left']:['.......','.......','WWWWWWW','.......']}})
 }
 // The lapels hinge at the neck, so that a reaching foreleg pushes them up instead of cutting through.
 bone('lapels',[0,13.2,-6.9],'collar')
 for(const s of sides)box('sail',[s*2.3,11.3,-7.3],[3,5,1],{roll:-s*28,pitch:-8})
 bone('scarf',[0,10,-8],'trunk')
 box('scarf',[0,10.1,-8.5],[2,2,2])
 for(const s of sides)box('scarf',[s*1.3,7.9,-8.4],[2,4,1],{roll:s*17,pitch:-6})
 bone('head',[0,13.4,-6.4],'trunk')
 box('coat',[0,13.1,-6.8],[5,5,5],{pitch:-34})
 // The red texels are the back of the mouth. Muzzle and jaw cover them until the cat yawns.
 box('face',[0,15.6,-9.6],[9,7,7],{art:{front:['.mm...mm.','.m.m.m.m.','....m....','.........','.........','...rrr...','...rrr...']}})
 box('face',[0,19.3,-9.3],[7,1,5],{art:{front:['.m...m.']}})
 for(const s of sides)box('face',[s*4.5,14,-9.9],[2,3,4],{roll:s*16})
 // A short white muzzle with a cleft under the nose. It lifts and the jaw drops to show two fangs and the tongue.
 bone('muzzle',[0,14.4,-13],'head')
 box('snow',[0,13.4,-13.9],[5,2,2],{art:{front:['..l..','..l..'],bottom:['rrrrr','rrrrr']}})
 box('nose',[0,14.5,-14.5],[2,1,1],{inflate:.05})
 for(const s of sides)box('fang',[s*1.1,12,-14.3],[1,1,1],{inflate:-.15,quiet:true})
 eyes([2.75,15.95,-13.1],'head',{w:3,h:3,rows:['WKE','eKE','gKg']})
 bone('jaw',[0,12.3,-12.4],'head')
 box('snow',[0,11.85,-13.6],[3,1,3],{art:{top:['rir','rIr','rir']}})
 for(const s of sides){
  // A square on its corner gives the ear its point. The outer edge stands steeper than the inner one.
  bone('ear_'+tag(s),[s*2.9,18.8,-9],'head')
  within([s*2.8,18.9,-9],{roll:-s*15,pitch:-4},()=>{
   box('ear',[0,.5,.3],[4,2,2])
   box('ear',[0,1.7,-.05],[3,3,2],{roll:s*45,inflate:.1,art:{front:s>0?['...','ii.','Ii.']:['...','.ii','.iI']}})
  })
 }
})
export const loose={ear_l:{hz:3.6,limit:18},ear_r:{hz:3.6,limit:18},tail_tip:{hz:2.6,limit:26},scarf:{hz:3.2,damp:.35,limit:24}}
export const acts={
 // It breathes, looks aside with one ear turned, blinks slowly and washes a paw. Then the tail tip flicks twice.
 idle:[4,(q,t,u)=>{
  const breath=wave(u*2),step=pulse(t,1.8,2.15,3,3.35),wash=pulse(t,2.05,2.4,2.8,3.12),lap=wash*wave((t-2.3)*2)
  q.move('trunk',-.5*step,.12*breath)
  q.turn('trunk',.5*breath,0,2*step)
  q.turn('head',-.8*breath-11*wash+4*lap,key(t,[0,0],[.2,0],[.5,20],[1.05,20],[1.4,0],[4,0])-7*wash,-7*wash)
  q.foot('fr',{x:-.3*wash,y:.8*pulse(t,1.88,1.98,3.17,3.27)+4.6*wash,z:-6.6*pulse(t,1.93,2.2,2.95,3.22),pitch:-26*wash})
  q.turn('jaw',-12*wash+4*lap)
  q.turn('lapels',26*wash)
  q.turn('scarf',0,0,-13*wash)
  q.turn('ear_r',0,-32*pulse(t,.3,.42,.95,1.15))
  q.turn('tail',1.5*wave(u),4*wave(u+.1),0)
  q.turn('tail_c',0,0,6*wave(u))
  q.turn('tail_tip',0,0,34*pulse(t,3.2,3.35,3.4,3.55)-30*pulse(t,3.4,3.6,3.65,3.9))
  q.shut(pulse(t,1.2,1.45,1.55,1.8)+.75*pulse(t,2.15,2.4,2.9,3.15))
  q.blink(t,.2)
 }],
 // A four-beat stalk: each hind paw lands in the print of the front paw, and the head floats level.
 walk:[.7,(q,t,u)=>{
  q.walk(u,{bl:0,fl:.79,br:.5,fr:.29},{stride:7.4,lift:1.2,duty:.62,toe:18})
  // A shoulder rises over its planted leg. The other one sinks and lets the elbow pass the chest.
  for(const [k,s,at] of [['l',-1,.79],['r',1,.29]]){
   const swing=Math.max(0,wave(u+at-.56))
   q.move('blade_'+k,.2*s*swing,.45*wave(u+at-.08)-.9*swing)
  }
  q.move('trunk',0,-.45+.25*wave(2*u))
  q.turn('trunk',.9*wave(2*u+.2),3*wave(u+.1),3*wave(u+.35))
  q.turn('hips',-1*wave(2*u+.2),-6*wave(u+.1),-4*wave(u+.35))
  q.turn('head',-.9*wave(2*u+.2),-3*wave(u+.1),-3*wave(u+.35))
  q.turn('tail',-14,5*wave(u+.3),0)
  q.turn('tail_b',-6,0,5*wave(u+.15))
  q.turn('tail_c',-4,0,7*wave(u))
 },{travel:11.94}],
 // The front paws step out one after the other, the chest sinks between them and it yawns under a raised tail.
 // Then it flows forward over the paws, draws out one hind leg, shakes it and steps back into its stance.
 stretch:[2.4,(q,t,u)=>{
  const bow=pulse(t,.12,.66,1.2,1.56),flow=pulse(t,1.24,1.6,1.94,2.28),yawn=pulse(t,.62,.88,1.12,1.34)
  const leg=pulse(t,1.34,1.62,1.92,2.15),shake=wave((t-1.6)*4)*pulse(t,1.58,1.68,1.84,1.98)
  q.move('trunk',0,-2.35*bow-1.4*pulse(t,1.24,1.6,1.84,2.12),.8*bow-3.8*flow)
  q.turn('trunk',-26*bow+3*flow)
  q.turn('hips',9*bow+5*flow)
  // A paw is off the floor whenever it travels. The shoulder blades glide forward and lengthen the reach.
  for(const [k,s,out,home] of [['l',-1,.1,2.06],['r',1,.24,1.9]]){
   q.move('blade_'+k,0,0,-1.3*bow-.6*flow)
   q.turn('blade_'+k,22*bow)
   q.foot('f'+k,{x:.7*s*(pulse(t,out,out+.18,out+.2,out+.38)+pulse(t,home,home+.1,home+.14,home+.24)),z:-6.8*pulse(t,out,out+.36,home,home+.24),y:.9*pulse(t,out-.02,out+.1,out+.26,out+.38)+.6*pulse(t,home-.02,home+.06,home+.18,home+.26)})
  }
  q.foot('br',{z:4.6*leg,y:2.5*leg+4.8*leg*(1-leg)+shake,pitch:-145*leg+26*shake})
  q.move('leg_br',0,-4*leg*(1-leg)-.3*leg,.5*leg)
  q.turn('collar',9*bow)
  q.turn('lapels',44*pulse(t,.1,.5,1.24,1.6))
  q.turn('scarf',84*pulse(t,.08,.42,1.24,1.6))
  q.size('scarf',1-.3*bow,1,1)
  q.turn('head',24*bow+25*yawn-5*flow,0,5*yawn)
  q.turn('muzzle',18*yawn)
  q.turn('jaw',-56*yawn)
  q.turn('tail',-12*bow+10*flow)
  q.turn('tail_b',-6*bow+6*flow)
  q.turn('tail_c',12*bow)
  q.turn('tail_tip',16*bow,0,16*wave((t-.7)*1.4)*pulse(t,.7,.9,1.1,1.4))
  for(const k of ['ear_l','ear_r'])q.turn(k,20*yawn,0,k==='ear_l'?20*yawn:-20*yawn)
  q.shut(pulse(t,.52,.72,1.26,1.46)+.6*pulse(t,1.56,1.7,1.9,2.08))
 }],
 hit:[.4,(q,t,u)=>{
  const jolt=key(u,[0,0],[.22,1],[.5,.45],[1,0])
  q.move('trunk',0,-1*jolt,1.6*jolt)
  q.turn('trunk',7*jolt,0,-4*jolt+3*ring(t,3.6,9))
  q.turn('hips',-10*jolt)
  q.turn('head',10*jolt,-10*jolt,8*jolt)
  q.turn('tail',-24*jolt)
  q.turn('jaw',-16*jolt)
  for(const s of [-1,1])q.turn('ear_'+(s<0?'l':'r'),26*jolt,0,-s*26*jolt)
  q.shut(pulse(u,0,.15,.6,.9))
 }],
 // It sways, sinks, rolls onto its side and curls up: paws drop to the floor, chin and tail close the circle.
 death:[2.5,(q,t,u)=>{
  const sway=wave(3*u/.36)*fade(u,.12,.36),sink=ramp(u,.2,.42),roll=land(u,.4,.64,.78),curl=ramp(u,.56,.94)
  q.turn('trunk',-6*sink+6*roll-8*curl,0,7*sway+88*roll)
  q.move('trunk',0,-4*sink-3*roll,0)
  q.turn('hips',27*curl)
  q.turn('leg_fl',-30*sink+44*curl),q.turn('shin_fl',40*sink-56*curl)
  q.turn('leg_fr',-30*sink+58*curl,0,-13*curl),q.turn('shin_fr',40*sink-52*curl)
  q.turn('leg_bl',30*sink+22*curl),q.turn('shin_bl',-20*sink-36*curl)
  q.turn('leg_br',30*sink+8*curl,0,-13*curl),q.turn('shin_br',-20*sink-30*curl)
  q.turn('head',-10*sink-30*curl,0,-8*curl)
  q.move('head',1.5*roll)
  q.turn('scarf',0,0,-14*curl)
  q.turn('tail',72*curl,-30*curl),q.turn('tail_b',76*curl),q.turn('tail_c',74*curl),q.turn('tail_tip',74*curl)
  q.shut(ramp(u,.6,.76))
 },{pin:.64,summary:'The death clip sways, sinks and rolls the cat onto its side, where it curls up loosely with the tail around its paws.'}]
}
