import {sides,side,key,hold,beat,wave,smooth,mix,step,gaits,tau} from './kit.mjs'
import {rotation,linear,add} from './matrix.mjs'
import {patch,rock,violet,gem,ivory} from './paints.mjs'
// A moon pug. Matte violet stands in for the fawn coat, basalt for the mask, ears, legs and the trace
// along the spine. All of its weight sits in the head and the chest, and it knows it.
const V=violet,R=rock,ink='05030b',pitch='0a0611',tar='10091b'
const {sin,cos,abs,min,PI}=Math,deg=PI/180
const each=fn=>{for(const s of sides)fn(s,side(s))}

// ---------------------------------------------------------------- paint
// Short coat. The bands follow the height above the floor, so all boxes share one light, and their
// edges break into tufts two texels wide. `top` is the height of the box's upper edge.
const pelt=(top,seed=1,{rim=4,pale=9.2,mid=6.4,low=4.5}={})=>f=>{
 if(f.face==='bottom')return V[(f.edge>0||min(f.w,f.h)<3)&&f.noise(seed)>.35?1:0]
 if(f.face==='top')return V[f.edge===0&&(min(f.w,f.h)>3||f.i===0||f.i===f.W-1)?f.noise(seed)>.25?4:3:f.noise(seed+2)>.86?4:f.noise(seed+2)<.16?2:3]
 if(f.y===0&&f.h>1)return V[rim]
 const y=top-f.y-.5-patch(f.around,0,seed,2)*2.2
 return V[y>pale?3:y>mid?2:y>low?1:0]
}
// The trace: a dark stripe along the spine with a soft border.
const traced=(rule,half=1.5)=>f=>{
 const d=abs(f.i+.5-f.W/2),w=half+(patch(f.k,0,11,2)>.55?.5:0)
 if(f.face==='top'&&d<w)return R[d<1?4:5]
 if(f.face==='top'&&d<w+1)return V[1]
 return rule(f)
}
// Basalt skin with a worn sheen on the upper edges.
const hide=(seed=5,{rim=6,lit=0}={})=>f=>{
 const n=f.noise(seed)
 if(f.face==='bottom')return R[n>.6?2:1]
 if(f.face==='top')return R[f.edge===0&&min(f.w,f.h)>2?rim:n>.5?5:4]
 if(f.y===0&&f.h>1)return R[rim]
 const v=(f.y+n*1.4)/f.h-lit
 return R[v<.5?4:v<.85?3:2]
}
// A roll of skin: lit along its back, deep in shade where it meets the next one.
const roll=(seed=1,deep=0)=>f=>{
 const n=patch(f.around,0,seed,2)
 if(f.face==='bottom')return V[f.noise(seed)>.5?1:0]
 if(f.face==='top')return V[f.k<2||n>.7?4:3]
 if(f.y===0)return V[4]
 if(f.y===f.h-1)return V[n>.8?deep+1:deep]
 return V[f.y===1&&n>.2?3:2]
}
const paints={
 pug_chest:traced(pelt(13,1)),pug_barrel:traced(pelt(12.6,3)),pug_hips:traced(pelt(11.8,4)),
 pug_shoulder:pelt(11.6,2),pug_flank:pelt(11.8,5),pug_rump:pelt(10.6,6),
 pug_breast:pelt(10.6,7,{rim:3,pale:9.4,mid:6.8}),
 pug_roll:traced(pelt(14.8,8,{pale:12,mid:8.6,low:7}),1),
 pug_nape:traced(roll(9,1),1),
 pug_skull:f=>f.face==='front'?R[f.noise(2)>.5?2:1]:pelt(17.5,9,{pale:14,mid:10,low:8})(f),
 pug_cheek:pelt(15,10,{pale:12.6,mid:9.4,low:8}),
 pug_crown:pelt(18.6,11,{pale:14}),
 pug_brow:roll(12),pug_brow_2:roll(13,1),
 // The thumb mark, a dark crease that every pug wears between its brows.
 pug_thumb:f=>f.face==='front'?R[f.y===0?5:f.y===f.h-1?1:3]:R[f.face==='top'?5:2],
 pug_lid:f=>f.face==='top'?R[f.k===0?6:4]:f.face==='bottom'?R[f.noise(1)>.5?1:0]:R[f.h>1?f.y===0?4:f.y<f.h-2?2:3:min(f.i,f.W-1-f.i)<2?3:5],
 // The front of the muzzle only shows in the gap between the two lips.
 pug_muzzle:f=>f.face==='front'?f.X<2?ink:R[2]:hide(3)(f),
 // A wet black nose: a glint along its top, two nostrils that run out to the sides.
 pug_nose:f=>f.face==='front'?f.y===0?R[f.X<1?6:3]:f.X<1?tar:ink:f.face==='top'?R[f.k===0?f.X<1?6:4:2]:f.side<4&&f.y===1&&f.k===0?ink:tar,
 pug_jaw:f=>{
  if(f.face==='top')return f.edge===0?R[4]:f.noise(1)>.5?ink:tar
  if(f.face==='bottom')return R[f.noise(2)>.5?2:1]
  return R[f.y===0?6:f.face==='front'&&f.X<1?2:f.X<2?4:3]
 },
 pug_tongue:f=>V[f.face==='top'?f.i===1?3:4:2],
 pug_tooth:f=>ivory[f.face==='bottom'?3:5],
 pug_ear:hide(9),
 pug_leg:f=>f.side<4&&f.y<4+patch(f.around,0,4,2)*1.6?V[1]:hide(10)(f),
 pug_shank:hide(14),
 pug_haunch:f=>{
  const wall=f.side<4&&f.side%2===0
  if(wall&&f.y===f.h-1)return V[0]
  if(wall&&(f.k===0||f.k===f.D-1)&&f.y>0)return V[f.y>3?0:1]
  return pelt(9.4,15,{pale:7.4,mid:5,low:3.6})(f)
 },
 pug_paw:f=>{
  const cleft=f.i%2===1
  if(f.face==='front')return f.y===0?R[cleft?1:5]:cleft?R[0]:ivory[f.i===2?2:1]
  if(f.face==='top')return R[f.k<2?cleft?2:6:f.edge===0?5:4]
  if(f.face==='bottom')return f.edge===0?tar:f.noise(3)>.5?V[0]:pitch
  return R[f.y===0?5:3]
 },
 // The outer face of every link is its top, so the rings run round the curl.
 pug_curl:f=>{
  if(f.face==='top')return V[f.i===0||f.i===f.W-1?4:3]
  if(f.face==='bottom')return V[0]
  return V[f.side%2===0?f.y===0?4:1:2]
 },
 // Crater rims: pale where they face the light, dark on the walls that look down.
 pug_rim:f=>V[f.face==='bottom'?0:f.face==='top'||f.side%2===0?4:2],
 pug_rim_top:f=>V[f.face==='top'?4:f.face==='bottom'?0:2],
 pug_pit:f=>f.edge===0?R[2]:f.noise(5)>.5?R[0]:ink,
 pug_glow:f=>f.edge===0?R[f.noise(4)>.6?2:1]:gem[f.x+f.y===3?3:f.x+f.y===2?2:1]
}
each((s,name)=>{
 // Texels counted from the middle of the face outwards.
 const out=f=>s>0?f.i:f.W-1-f.i
 paints['pug_fold_'+name]=f=>{
  if(f.face==='top')return V[4]
  if(f.face==='bottom')return V[0]
  if(f.face!=='front')return V[f.y===0?4:f.y<f.h*.5?3:f.y<f.h-2?2:1]
  return V[f.y===0?4:out(f)===0?f.y>2?0:1:f.y<f.h*.6?3:2]
 }
 paints['pug_pouch_'+name]=f=>{
  if(f.face==='top')return V[4]
  if(f.face==='bottom')return V[f.x%2?1:0]
  if(f.y===0)return V[4]
  if(f.y===f.h-1)return V[1]
  return V[f.face==='front'&&out(f)===0?1:f.y===1?3:2]
 }
 // The roll that wraps the nose, with a crease through its middle.
 paints['pug_wrap_'+name]=f=>{
  if(f.face==='top')return V[f.k===0?4:3]
  if(f.face==='bottom')return V[f.x%2?1:0]
  if(f.face!=='front')return V[f.y===0?3:1]
  return V[f.y===0?out(f)<1?2:4:out(f)>2?1:out(f)<1?0:2]
 }
 // Upper lip with a few whisker moles. The inner column is the split under the nose.
 paints['pug_jowl_'+name]=f=>{
  if(f.face==='top')return R[f.k===0?6:5]
  if(f.face==='bottom')return f.noise(2)>.5?tar:pitch
  if(f.face==='front'){
   const o=out(f)
   if(o===0)return R[f.y<2?3:2]
   if(f.y===2&&(o===2||o===4))return R[1]
   return R[[5,6,5,3][f.y]]
  }
  return R[f.y===2&&f.k===1?1:[6,5,3,2][f.y]]
 }
 paints['pug_flap_'+name]=f=>{
  const outer=f.face===name
  if(f.face==='top')return R[6]
  if(f.face==='bottom')return R[2]
  if(outer)return R[f.y===0?6:f.k===0?5:f.y===f.h-1?3:f.y===1?5:4]
  if(f.face==='front')return R[f.y===0?6:f.y===f.h-1?3:5]
  return f.face==='back'?R[3]:V[f.y===0?1:0]
 }
})

// ---------------------------------------------------------------- pose helpers
const ears=(q,out,back=0)=>each((s,n)=>q.turn('ear_'+n,back,0,-s*out))
const jowls=(q,out,back=0)=>each((s,n)=>q.turn('jowl_'+n,back,0,-s*out))
// Air in the barrel: the breast comes forward and the flanks bulge.
const puff=(q,k)=>{q.move('breast',0,.3*k,-.8*k);each((s,n)=>q.move('flank_'+n,s*.7*k,0,0))}
// Positive winds the curl up, negative lets it spring open.
const curl=(q,wind,lean=0,yaw=0)=>{q.turn('tail_0',wind,yaw,lean);for(const i of [1,2,3])q.turn('tail_'+i,wind*.8,0,0)}
// Steps of one foot: [[from,to,z,lift,x],...]. Between two steps it stands still.
function paces(t,list){
 let z=0,x=0
 for(const [a,b,to,lift=1.3,out=0] of list){
  if(t<=a)break
  const p=(t-a)/(b-a)
  if(p<1)return {x:mix(x,out,smooth(p)),y:lift*sin(PI*p),z:mix(z,to,smooth(p)),pitch:16*sin(PI*p)*(to>z?-.6:1)}
  z=to;x=out
 }
 return {x,z}
}
const clips={
 idle(q){
  const {t,u}=q,b=wave(u,-.05,3),late=wave(u,-.14,3)
  // The famous tilt: a short dip the other way, over, and a long look.
  const tilt=key(t,[[.8,0],[.95,-.1],[1.25,1.06],[1.4,1],[2.4,1],[2.7,-.05],[2.85,0]])
  const snuff=hold(t,3.1,3.2,3.5,3.7),beatOf=snuff*sin(tau*5*(t-3.1))
  const wag=hold(t,3.95,4.1,4.45,4.7)*sin(tau*4*(t-3.95))
  puff(q,.28+.28*b)
  q.move('chest',0,.16*b,0);q.turn('chest',-.9*b,0,-2*tilt)
  q.move('body',.3*tilt,-.12*tilt,0);q.turn('hips',.5*b,0,2.6*wag)
  q.turn('neck',.9*late+1.5*snuff,-3*tilt,6*tilt)
  q.turn('head',.8*late-3*tilt+4*snuff+1.8*beatOf,4*tilt,12*tilt)
  q.move('brow',0,.35*tilt-.3*max0(beatOf),0)
  jowls(q,2+2*late+9*max0(beatOf)+3*snuff);q.turn('jaw',1.5*max0(-beatOf))
  each((s,n)=>q.turn('ear_'+n,0,0,-s*(1.5*late+(s>0?13:5)*tilt)))
  q.turn('ear_right',0,0,20*beat(t,4.65,.12)+11*beat(t,4.83,.08))
  curl(q,1.5*late,13*wag,5*wag)
 },
 walk(q){
  const {u}=q,c=(at,n=1)=>cos(tau*n*(u-at))
  for(const n in gaits.trot)q.foot(n,step(u,{at:gaits.trot[n],duty:.5,stride:5,lift:2,roll:22,heel:15}))
  q.move('body',-.4*c(.28),.05+.5*c(.03,2),0);q.move('head',0,.3,-.25);q.turn('body',1.2*c(.12,2),0,0)
  q.turn('chest',1.6*c(.3,2),4.5*c(.02),-4*c(.27))
  q.turn('hips',-1.2*c(.2,2),-5.5*c(.05),6.5*c(.3))
  q.turn('neck',-1.5,-2.4*c(.02),2*c(.27));q.turn('head',-2.5+2.2*c(.22,2),-2*c(.06),2.6*c(.33))
  puff(q,.3+.2*c(.3,2))
  ears(q,6+8*c(.2,2),3);jowls(q,4+7*c(.22,2),2);q.turn('jaw',1.5+1.5*c(.25,2))
  curl(q,-2+4*c(.25,2),9*c(.42),0)
 },
 run(q){
  const {u}=q,c=(at,n=1)=>cos(tau*n*(u-at)),beats={right_1:0,left_1:.15,right_0:.2,left_0:.4}
  for(const n in beats)q.foot(n,step(u,{at:beats[n],duty:.36,stride:6.6,lift:n.endsWith('0')?2.8:2.4,roll:22,heel:15}))
  // The fore paws work further ahead, so the hind paws land behind them.
  each((s,n)=>{q.foot(n+'_0',{z:-1.1});q.foot(n+'_1',{z:.1})})
  // Nose up while the hind legs push, nose down while the forehand carries the weight.
  const rock=7*c(.56),bend=7*c(.95)
  q.move('body',0,.35+.75*c(.88),-.6*c(.3));q.turn('body',rock,2,-2.5*c(.2))
  q.turn('chest',bend*.8,3,2*c(.3));q.turn('hips',-bend*1.1,-3,4*c(.1))
  q.turn('neck',-.45*(rock+bend*.8)+2,-3,0);q.turn('head',-.4*(rock+bend*.8)+3*c(.7),-2,2*c(.2))
  puff(q,.4+.3*c(.8))
  ears(q,16+16*c(.45),14+8*c(.1));jowls(q,9+13*c(.5),5);q.turn('jaw',5+4*c(.5))
  curl(q,-7+7*c(.7),5*c(.2),0)
 },
 jump(q){
  const {t}=q,go=smooth((t-.1)/.1),off=smooth((t-.17)/.1)
  q.move('body',0,key(t,[[0,0],[.1,-1.4],[.24,2],[.5,1.3]]),key(t,[[0,0],[.1,.9],[.28,-1],[.5,-.4]]))
  q.turn('body',key(t,[[0,0],[.1,3],[.25,-14,'out'],[.5,-6]]))
  q.turn('chest',key(t,[[0,0],[.1,3],[.25,-7],[.5,3]]));q.turn('hips',key(t,[[0,0],[.1,-7],[.27,11],[.5,-9]]))
  q.turn('neck',key(t,[[0,0],[.1,1],[.25,7],[.5,1]]));q.turn('head',key(t,[[0,0],[.1,-1],[.27,6],[.5,-3]]))
  each((s,n)=>{
   q.foot(n+'_0',{hang:go,y:1.9*go,z:key(t,[[.1,0],[.26,-2.4],[.5,-.9]]),pitch:go*(s>0?26:18)})
   q.foot(n+'_1',{hang:off,y:2.1*smooth((t-.28)/.2),z:key(t,[[.17,0],[.3,2.8],[.5,-.6]]),pitch:key(t,[[.12,0],[.28,48],[.5,16]])})
  })
  puff(q,go*.6);ears(q,24*go,8*go);jowls(q,14*go,4*go)
  curl(q,key(t,[[0,0],[.1,7],[.3,-10],[.5,-5]]))
 },
 attack(q){
  const {t}=q
  const z=key(t,[[.15,0],[.65,.5],[.92,.9],[1,-.5,'in'],[1.18,1.9],[1.26,1.9],[1.5,-9.7,'in'],[1.55,-9.4],[1.7,-5.2,'out'],[1.94,-5],[2.05,-2.4,'out'],[2.29,0]])
  const y=key(t,[[.2,0],[.34,.5],[.42,-.5,'in'],[.5,.4],[.6,-.5,'in'],[.9,.7],[1,-.7,'in'],[1.18,-.9],[1.26,-.95],[1.4,-.3],[1.5,1],[1.58,2.5,'out'],[1.7,-.4,'in'],[1.77,-1.7],[1.9,.5],[1.98,-.6,'in'],[2.03,.7],[2.1,0],[2.3,0]])
  const nose=key(t,[[.6,0],[.88,-5],[1.02,2.5],[1.2,4],[1.3,3],[1.5,-13,'in'],[1.6,-7],[1.74,4],[1.88,-3],[2.02,3.5],[2.16,0]])
  const breath=key(t,[[.6,0],[.9,1.2],[.98,-.1,'in'],[1.15,.7],[1.45,1.3],[1.58,.2],[1.75,0],[1.9,1],[2.02,-.2],[2.15,0]])
  q.move('body',0,y,z);q.turn('body',nose,0,key(t,[[.2,0],[.34,-2.5],[.46,2.5],[.64,0]]))
  q.turn('chest',key(t,[[1.1,0],[1.25,4],[1.5,-7,'in'],[1.6,3],[1.8,0]]))
  q.turn('hips',key(t,[[1,0],[1.2,-11],[1.28,-11],[1.43,12,'in'],[1.6,-8],[1.8,-3],[2.1,0]]))
  puff(q,breath)
  // The head is pulled back and up in time, so the chest hits first.
  q.move('head',0,key(t,[[1.36,0],[1.5,.6],[1.62,0]]),key(t,[[1.34,0],[1.5,.8,'in'],[1.58,-.5],[1.75,0]]))
  q.turn('neck',key(t,[[.6,0],[.88,-6],[1.02,4],[1.2,4],[1.34,3],[1.5,-4],[1.62,5],[1.76,1],[1.88,-6],[2.02,5],[2.18,0]]))
  const shake=hold(t,2.03,2.09,2.2,2.36)*sin(tau*5*(t-2.03))
  q.turn('head',key(t,[[.2,0],[.45,5],[.62,4],[.88,-8],[1.02,6],[1.14,1],[1.25,3],[1.36,1],[1.5,-7],[1.64,7],[1.76,-2],[1.88,-10],[2.02,8],[2.14,0]]),13*shake,9*shake)
  const huff=beat(t,1.03,.12),sneeze=hold(t,1.93,1.99,2.02,2.16)
  q.turn('jaw',9*huff+22*sneeze+12*beat(t,1.54,.1)+4*beat(t,1.88,.08))
  q.move('brow',0,key(t,[[.2,0],[.5,-.4],[.85,.6],[1.02,-.5],[1.4,-.5],[1.52,.7],[1.75,0],[1.9,.8],[1.99,-.6],[2.15,0]]),0)
  jowls(q,-4*hold(t,.65,.88,.92,.98)+hold(t,.96,1.02,1.08,1.24)*(15+13*cos(tau*5*(t-1)))+26*beat(t,1.56,.12)+34*sneeze+12*abs(shake))
  ears(q,8*hold(t,.65,.88,.95,1)+16*huff+key(t,[[1.26,0],[1.5,30,'in'],[1.6,-4],[1.72,14],[1.85,0]])+22*sneeze,key(t,[[1.26,0],[1.48,20],[1.58,-16],[1.75,0]]))
  curl(q,key(t,[[.6,0],[1.2,7],[1.28,7],[1.5,-12,'in'],[1.6,8],[1.8,0]])-9*sneeze,8*hold(t,1.05,1.15,1.22,1.3)*sin(tau*4*(t-1.05)))
  // Paws: two stamps, one leap, a landing, the hop of the sneeze and two steps home.
  const air=smooth((t-1.27)/.07)*(1-smooth((t-1.63)/.07)),kick=smooth((t-1.41)/.05)*(1-smooth((t-1.65)/.07))
  each((s,n)=>{
   const d=s>0?0:.18,home=s>0?0:.11,land=t>1.45
   const fore=land?paces(t,[[0,.01,-5.2],[1.94,2.05,-2.4,.9],[2.06+home,2.18+home,0]]):paces(t,[[.24+d,.42+d,-.7,2,s*.5]])
   const hind=land?paces(t,[[0,.01,-5.2],[1.94,2.05,-2.4,.9],[2.17-home,2.29-home,0]]):{}
   for(const k of ['x','z'])fore[k]=(fore[k]??0)*(1-air)
   hind.z=(hind.z??0)*(1-kick)
   q.foot(n+'_0',fore);q.foot(n+'_0',{hang:air,y:1.2*air,z:air*key(t,[[1.27,0],[1.4,-3.2],[1.5,.6],[1.64,-1]]),pitch:air*key(t,[[1.3,0],[1.42,-20],[1.52,26],[1.64,0]])})
   q.foot(n+'_1',hind);q.foot(n+'_1',{hang:kick,y:.9*kick,z:kick*key(t,[[1.42,3],[1.5,2.6],[1.64,-1]]),pitch:key(t,[[1.32,0],[1.44,44],[1.54,36],[1.66,0]])})
  })
 },
 ranged(q){
  const {t}=q
  const air=key(t,[[.2,0],[.34,-.2],[1.1,1],[1.22,1.06],[1.4,-.1],[1.5,-.25],[1.65,-.1],[1.8,0]])
  const push=key(t,[[1.25,0],[1.4,-.4],[1.54,1],[1.7,.7],[2.1,0]]),flap=hold(t,1.35,1.4,1.55,2.05)
  const smack=hold(t,2.1,2.2,2.4,2.55)*sin(tau*3.3*(t-2.1))
  q.move('body',0,.9*air-.5*max0(push),.9*air+1.5*push);q.turn('body',-5*air-2.5*push)
  q.turn('chest',-4*air);q.turn('hips',5*air+2*push)
  puff(q,1.25*air)
  q.turn('neck',-6*air+4*push);q.turn('head',-10*air+5*flap-3*max0(push)+1.5*smack,0,3*smack)
  q.move('head',0,.4*air,key(t,[[1.3,0],[1.4,-.8,'in'],[1.6,.3],[1.9,0]]))
  q.move('brow',0,.7*air-.5*flap,0)
  q.turn('jaw',18*flap+4*max0(smack))
  // The jowls are sucked in with the breath and flutter in the huff.
  each((s,n)=>q.turn('jowl_'+n,6*flap,0,-s*(-7*max0(air)+flap*(24+20*cos(tau*5*(t-1.4)+(s>0?0:.9)))+4*smack)))
  ears(q,13*max0(air)+26*hold(t,1.36,1.43,1.5,1.85),14*flap-6*max0(air))
  curl(q,7*max0(air)-9*hold(t,1.36,1.44,1.5,1.8),5*smack)
 },
 hit(q){
  const {t}=q,k=key(t,[[0,0],[.1,1,'out'],[.2,.6],[.34,-.12],[.45,0]]),up=key(t,[[0,0],[.1,1,'out'],[.26,-.35],[.42,0]])
  q.move('body',0,.8*up,1.8*k);q.turn('body',-6*k,3*k,-3*k)
  q.turn('chest',-5*k);q.turn('hips',6*k)
  q.turn('neck',-4*k,-4*k);q.turn('head',-5*k,-6*k,7*k);q.move('brow',0,.8*k,0)
  q.turn('jaw',13*max0(k));ears(q,24*k,-8*k);jowls(q,20*k);curl(q,-12*k,8*k);puff(q,.5*k)
 },
 summon(q){
  const {t}=q,ball=[.4,.47,.54,.6].map(a=>1-smooth((t-a)/.34))
  const shake=a=>hold(t,.78+a,.85+a,.98+a,1.13+a)*sin(tau*5*(t-.78-a))
  q.move('body',0,-2.2*ball[1],0);q.turn('body',0,0,0)
  q.turn('chest',9*ball[1],0,7*shake(.03));q.turn('hips',-12*ball[2],0,8*shake(.07))
  q.turn('neck',11*ball[0],0,4*shake(.01));q.turn('head',13*ball[0]-6*beat(t,.86,.16),14*shake(0),11*shake(0))
  each((s,n)=>{for(const i of [0,1])q.foot(n+'_'+i,{hang:ball[2],y:1.7*ball[2],z:(i?-1.4:.9)*ball[2]})})
  puff(q,.7*beat(t,.88,.2));ears(q,-5*ball[0]+16*abs(shake(.02)));jowls(q,20*abs(shake(.02)))
  curl(q,9*ball[3],13*shake(.06))
 },
 death(q){
  const {t}=q
  // It sits, sways once to each side and goes over like a toy with its legs stuck out.
  const sit=key(t,[[0,0],[.06,-.1],[.26,1,'in'],[.32,.92],[.38,1]])*(1-smooth((t-.62)/.26))
  const r=key(t,[[.3,0],[.44,7],[.58,-9],[.62,-10],[.86,-90,'in'],[.91,-86.5,'out'],[.96,-90,'in']])
  const over=smooth((t-.6)/.28)
  q.move('body',-2*over,key(t,[[0,0],[.26,-1.8],[.6,-1.8],[.7,1.4],[.77,2.1],[.86,-1.2],[1,-1.2]]),.4*sit)
  q.turn('body',-27*sit,0,r)
  q.turn('chest',5*sit);q.turn('neck',10*sit,0,key(t,[[.28,0],[.46,8],[.62,-6],[.8,6],[.96,4]]))
  q.turn('head',11*sit-5*over,0,key(t,[[.28,0],[.48,10],[.64,-9],[.82,8],[.95,2]]))
  each((s,n)=>{
   const h=smooth((t-(s>0?.6:.66))/.14)
   q.foot(n+'_0',{hang:h,x:s<0?.6*h:0})
   q.foot(n+'_1',{hang:h,x:s<0?.6*h:1.2*sit,z:-4.2*sit,yaw:-s*16*sit,pitch:-8*sit})
  })
  ears(q,10*beat(t,.3,.14)-6*over);q.turn('ear_right',0,0,-6*over);jowls(q,14*beat(t,.28,.1))
  q.turn('jaw',12*over);curl(q,-9*over,4*over)
 }
}
const max0=x=>x>0?x:0

export default {
 id:'crater_pug',
 description:'A stocky, self-important pug that climbed out of a moon crater. Heavy brow wrinkles and hanging jowls frame its recessed eye, two tiny teeth stand up from the underbite, and pale-rimmed craters dent its violet coat below a tight curl of a tail.',
 attack:'The pug stamps both front paws, huffs once, then barrels forward, rams chest first and bounces off with a sneeze that shakes its whole head.',
 center:9,span:36,
 props:{friend:true,airborne:false,collision:{width:.8,height:1.1},movement:'A bouncy rolling trot on short sturdy legs, with hips and chest swaying against each other and the jowls lagging behind. It runs in a heavy rocking canter with flying ears.'},
 lengths:{idle:5,walk:.6,run:.55},
 paints,
 legs:Object.fromEntries(sides.flatMap(s=>[0,1].map(i=>[side(s)+'_'+i,{hip:'leg_'+side(s)+'_'+i,...i&&{knee:'shank_'+side(s)},foot:'foot_'+side(s)+'_'+i}]))),
 follow:[
  {bone:['ear_left','ear_right'],hz:2.8,damp:.3,limit:26},
  {bone:'jowl_left',hz:3.2,damp:.34,limit:18,tip:[3,-5,0]},
  {bone:'jowl_right',hz:3.2,damp:.34,limit:18,tip:[-3,-5,0]},
  {bone:'tail_1',hz:3,damp:.3,limit:12}
 ],
 // Short legs slide in their sockets: the upper ends move inside the chest, the neck roll and the loose
 // flank skin, and a folded hind leg goes up under the haunch.
 touch:[['chest','leg'],['breast','leg'],['neck','leg'],['flank','leg'],['body','leg'],['flank','shank'],['body','shank'],['hips','shank']],
 build(part){
  // Parallel faces keep a quarter unit apart, so the build never has to swell a box.
  const body=part('body',null,[0,9,2])
  body(0,5.6,3,10,8,8,'pug_barrel')
  const chest=part('chest','body',[0,9.5,0])
  chest(0,5,-2,11,9,6,'pug_chest')
  chest(0,6.6,-2.2,12,6,5,'pug_shoulder')
  const breast=part('breast','chest',[0,9,-5])
  breast(0,5.6,-5.5,8,6,2,'pug_breast')
  const hips=part('hips','body',[0,9.5,5])
  hips(0,5.9,6.6,9,7,6,'pug_hips')
  hips(0,6.6,9.6,7,5,2,'pug_rump')
  // Craters: a floor plate below a raised rim. Four bars carry the rim, four lower blocks round it off.
  const crater=(bone,at,n,size,floor,rim='pug_rim')=>{
   const [a,b]=[0,1,2].filter(k=>k!==n),r=(size-1)/2,o=size-2,out=Math.sign(at[n])
   const box=(du,dv,su,sv,up,paint)=>{
    const c=at.slice(),d=[0,0,0]
    c[a]+=du;c[b]+=dv;c[n]+=out*(up-.5);d[a]=su;d[b]=sv;d[n]=1
    bone(c[0],c[1]-d[1]/2,c[2],...d,paint)
   }
   box(0,0,o,o,.25,floor)
   for(const s of sides){
    box(s*r,0,1,o,1,rim);box(0,s*r,o,1,1,rim)
    if(size>5)for(const k of sides)box(s*r,k*r,1,1,.5,rim)
   }
  }
  const flank={}
  each((s,n)=>{
   flank[n]=part('flank_'+n,'body',[s*4,9.5,3.2])
   flank[n](s*4.25,6.3,3.2,3,6,6,'pug_flank')
  })
  crater(flank.left,[5.75,9,3.5],0,6,'pug_glow')
  crater(flank.right,[-5.75,9.3,3.9],0,5,'pug_pit')
  crater(body,[-2.3,13.6,2.9],1,5,'pug_pit','pug_rim_top')
  // A thick roll of skin sits between the head and the shoulders.
  const neck=part('neck','chest',[0,10.5,-3.4])
  neck(0,7.8,-3.9,13,8,3,'pug_roll',[10,0,0])
  neck(0,13,-2,10,3,3,'pug_nape',[16,0,0])
  const head=part('head','neck',[0,11.5,-5])
  head(0,8.5,-7,12,10,6,'pug_skull')
  head(0,9,-6.8,14,7,4,'pug_cheek')
  head(0,17.6,-6.9,8,2,5,'pug_crown')
  head(0,9,-10.5,8,8,1,'iris')
  head(0,5.7,-9.9,8,3,4,'pug_muzzle')
  head(0,8,-11.2,10,1,2,'pug_lid')
  head(0,6.72,-12.4,4,2,2,'pug_nose')
  const brow=part('brow','head',[0,17.5,-10])
  brow(0,17.2,-11.75,2,3,2,'pug_thumb')
  const jaw=part('jaw','head',[0,6.4,-9])
  jaw(0,3.9,-12,6,2,4,'pug_jaw')
  jaw(0,5.15,-11.6,3,1,2,'pug_tongue')
  each((s,n)=>{
   head(s*4.5,9,-11,1,8,2,'pug_lid')
   head(s*5.7,8.8,-10.2,2,8,3,'pug_fold_'+n,[0,0,-s*7])
   head(s*6.1,6.8,-9.9,3,4,3,'pug_pouch_'+n,[0,0,s*14])
   brow(s*3.05,16.9,-10.9,6,2,3,'pug_brow',[0,0,s*7])
   brow(s*2.55,18.5,-9.7,5,2,3,'pug_brow_2',[0,0,s*9])
   head(s*3.7,7,-12.05,4,2,2,'pug_wrap_'+n,[0,0,-s*12])
   jaw(s*2.1,5.7,-13.2,1,1,1,'pug_tooth')
   const jowl=part('jowl_'+n,'head',[s*2.6,8.4,-10.8])
   jowl(s*2.9,4.5,-11.25,5,4,3,'pug_jowl_'+n,[0,0,-s*6])
   // Button ears: a root on the corner of the skull and a flap folded forward.
   const ear=part('ear_'+n,'head',[s*4.6,18,-7.2])
   ear(s*5.3,17,-7.2,4,2,5,'pug_ear',[0,0,s*20])
   ear(s*7.2,13.6,-8,2,4,4,'pug_flap_'+n,[-6,0,-s*8])
   ear(s*7.4,12.3,-8.6,1,2,2,'pug_ear',[-6,0,-s*8])
   const fore=part('leg_'+n+'_0','chest',[s*3.5,7,-1.8])
   // The upper leg runs up into the chest, so the shoulder stays closed in every stride.
   fore(s*3.3,1,-1.5,4,7,4,'pug_leg')
   const paw=part('foot_'+n+'_0','leg_'+n+'_0',[s*3.5,1,-1.8])
   paw(s*3.5,0,-2.6,5,2,5,'pug_paw')
   const hind=part('leg_'+n+'_1','hips',[s*3.5,9,6.8])
   hind(s*3.8,4.4,6.8,3,6,6,'pug_haunch',[-10,0,0])
   const shank=part('shank_'+n,'leg_'+n+'_1',[s*3.5,4.9,5.6])
   shank(s*3.5,1,7.1,3,5,3,'pug_shank')
   const back=part('foot_'+n+'_1','shank_'+n,[s*3.5,1,7.2])
   back(s*3.6,0,6.6,5,2,4,'pug_paw')
  })
  // The curl: eight links on a spiral that leans towards the left, with the bead in its middle.
  const yaw=14,C=[0,15.8,7.6],R=rotation([0,yaw,0])
  const on=(a,r,x)=>add(C,linear(R,[x,r*sin(a*deg),r*cos(a*deg)]))
  let put
  for(let i=0;i<8;i++){
   const a=-70+44*i,r=2.9-.11*i,[x,y,z]=on(a,r,-.9+.25*i)
   if(i%2===0)put=part('tail_'+i/2,i?'tail_'+(i/2-1):'hips',on(a-22,r,-.9+.25*i))
   put(x,y-1,z,i?2:3,2,3,'pug_curl',[a-90,yaw,0])
  }
  const [x,y,z]=on(238,.35,.75)
  put(x,y-1,z,2,2,2,'crystal',[0,yaw,0])
 },
 pose:q=>clips[q.action](q)
}
