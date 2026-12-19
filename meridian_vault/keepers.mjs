// The stack keepers: a second menagerie of ten small creatures built to the repository style guide.
// Each starts from a vanilla body plan, carries one exaggerated vault feature and keeps around ten bones.
import {TAU,clamp,smooth,hump,hold,sides,sink,stride,brace,recoil,diagonal,quad} from './kit.mjs'
const {sin,cos,PI,max,abs}=Math

// Sitting on the haunches: the front rises, the rear legs fold and every paw stays on the floor.
function sit(q,w,{pitch,lift,front,back}){
 q.turn('heart',pitch*w)
 q.move('heart',0,lift*w,0)
 brace(q,pitch*w,[...front.map(n=>[n,-4]),...back.map(n=>[n,5])],1)
}

export const gaits={
 sextant_corgi:{
  idle:[3.2,(q,u)=>{
   sink(q,.16*(1-cos(TAU*u)),quad)
   q.turn('head',2*sin(TAU*2*u),10*sin(TAU*u),12*hump(u,.5,.7))
   for(const s of sides)q.turn('ear'+(s+2),-8*hump(u,.28,.36)*(s<0?1:.5),0,s*3*sin(TAU*u-.7))
   q.turn('tail',0,24*sin(TAU*8*u)*hump(u,.08,.36))
   q.turn('index',0,0,10*sin(TAU*u-1.1))
  }],
  walk:[.7,(q,u)=>{
   stride(q,u,diagonal,{swing:28,length:4,lift:.8})
   q.turn('heart',1.5*sin(TAU*2*u),0,2*sin(TAU*u))
   q.turn('head',-3*sin(TAU*2*u+.6),4*sin(TAU*u))
   for(const s of sides)q.turn('ear'+(s+2),-10-5*sin(TAU*2*u-.5))
   q.turn('tail',0,20*sin(TAU*2*u-.8))
   q.turn('index',0,0,8*sin(TAU*u-1.4))
  }],
  sight:[2.6,(q,u)=>{
   const w=hold(u,0,.16,.82,.98),aim=hold(u,.2,.36,.66,.8)
   sit(q,w,{pitch:16,lift:.4,front:['leg11','leg31'],back:['leg13','leg33']})
   q.turn('head',26*w-4*aim,10*sin(TAU*2*u)*aim)
   for(const s of sides)q.turn('ear'+(s+2),6*w)
   q.turn('index',0,0,-38*aim+6*hump(u,.68,.76))
   q.turn('sextant',-10*w)
   q.turn('tail',0,26*sin(TAU*6*u)*hump(u,.78,.98))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,5*k);q.move('heart',0,0,1.2*k)
   q.turn('head',10*k,-12*k)
   for(const s of sides)q.turn('ear'+(s+2),-24*k)
   q.turn('index',0,0,24*k)
  }
 },
 chime_dachshund:{
  idle:[3.6,(q,u)=>{
   sink(q,.12*(1-cos(TAU*u)),quad)
   const sniff=hump(u,.2,.26)+hump(u,.3,.36),shake=hump(u,.7,.86)
   q.turn('head',4*sniff-3*sin(TAU*u),8*sin(TAU*u-.3)+14*sin(TAU*10*u)*shake)
   q.turn('heart',0,0,5*sin(TAU*10*u-.4)*shake)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*(4*sin(TAU*u-1)+18*sin(TAU*10*u-1)*shake))
   for(let i=0;i<3;i++)q.turn('bell'+i,0,0,4*sin(TAU*u-i*.6)+24*sin(TAU*10*u-1.2-i*.4)*shake)
   q.turn('tail',0,10*sin(TAU*2*u-.8))
  }],
  walk:[.6,(q,u)=>{
   stride(q,u,diagonal,{swing:30,length:3,lift:.6})
   q.turn('heart',0,0,2.5*sin(TAU*u))
   q.turn('head',-2*sin(TAU*2*u+.6),4*sin(TAU*u))
   for(const s of sides)q.turn('ear'+(s+2),-6*sin(TAU*2*u-.8),0,s*6*sin(TAU*2*u-1))
   for(let i=0;i<3;i++)q.turn('bell'+i,0,0,-12*sin(TAU*u-1-i*.4))
   q.turn('tail',4,14*sin(TAU*u-.9))
  }],
  ring:[2.4,(q,u)=>{
   const w=hold(u,.1,.22,.64,.8),wind=hump(u,0,.18)
   sink(q,.5*wind,quad)
   q.turn('heart',-3*wind,0,9*sin(TAU*7*u)*w)
   q.turn('head',-6*wind+4*w,24*sin(TAU*7*u-.3)*w)
   for(const s of sides)q.turn('ear'+(s+2),-10*w,0,s*(36*sin(TAU*7*u-.9)*w+10*w))
   for(let i=0;i<3;i++)q.turn('bell'+i,0,0,40*sin(TAU*7*u-1.4-i*.5)*hold(u,.14,.26,.76,.96))
   q.turn('tail',0,18*sin(TAU*7*u-1.2)*w)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',4*k,0,-6*k);q.move('heart',0,0,1.4*k)
   q.turn('head',12*k,10*k)
   for(const s of sides)q.turn('ear'+(s+2),-20*k,0,s*14*k)
   for(let i=0;i<3;i++)q.turn('bell'+i,0,0,-30*k)
  }
 },
 bookend_bulldog:{
  idle:[3.6,(q,u)=>{
   const pant=hump(u,.18,.62)
   sink(q,.18*(1-cos(TAU*u))+.12*pant*(1-cos(TAU*8*u)),quad)
   q.turn('jaw',-7*pant*(1-cos(TAU*8*u))/2)
   q.turn('head',2*sin(TAU*u),9*sin(TAU*u-.4)*(1-pant))
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*10*hump(u,.7,.78))
   q.turn('tail',0,22*sin(TAU*12*u)*hump(u,.76,.94))
  }],
  walk:[1,(q,u)=>{
   stride(q,u,diagonal,{swing:20,length:5.5,lift:.8})
   q.turn('heart',0,3*sin(TAU*u),4*sin(TAU*u))
   q.turn('head',-2*sin(TAU*2*u+.6),-5*sin(TAU*u))
   q.turn('jaw',-3-2*sin(TAU*2*u-.5))
   q.turn('tail',0,16*sin(TAU*2*u-.7))
  }],
  brace:[2.6,(q,u)=>{
   const w=hold(u,0,.16,.8,.96),snap=hump(u,.34,.46)+hump(u,.52,.64)
   sink(q,1.4*w,quad)
   for(const s of sides)for(const a of sides)q.move('leg'+(s+2)+(a+2),s*.3*w,0,0)
   q.turn('heart',-4*w,0,1.5*sin(TAU*9*u)*snap)
   q.turn('head',-10*w+6*snap,4*sin(TAU*2*u)*w)
   q.turn('jaw',-30*snap)
   for(const s of sides)q.turn('ear'+(s+2),0,0,-s*14*w)
   q.turn('tail',0,0,10*w)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',4*k,0,4*k);q.move('heart',0,0,1*k)
   q.turn('head',10*k,-10*k)
   q.turn('jaw',-18*k)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*20*k)
  }
 },
 astrolabe_cat:{
  idle:[3.6,(q,u)=>{
   sink(q,.14*(1-cos(TAU*u)),quad)
   q.turn('head',2*sin(TAU*u),12*hold(u,.1,.2,.4,.5)-6*sin(TAU*u))
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*16*hump(u,s<0?.62:.66,s<0?.68:.72))
   q.turn('tail',0,8*sin(TAU*u),6*sin(TAU*u-.4))
   q.turn('tail_tip',10*sin(TAU*u-1.2),0,10*sin(TAU*u-1.4))
   q.turn('ring',0,90*sin(TAU*u-1.8),6*sin(TAU*2*u))
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:24,length:6,lift:.9})
   q.turn('heart',1.5*sin(TAU*2*u))
   q.turn('head',-2*sin(TAU*2*u+.6),3*sin(TAU*u))
   q.turn('tail',-4,10*sin(TAU*u-.6))
   q.turn('tail_tip',8*sin(TAU*2*u-1.2),0,8*sin(TAU*u-1.4))
   q.turn('ring',8*sin(TAU*2*u-1.8),20*sin(TAU*u-2))
  }],
  bat:[2.6,(q,u)=>{
   const w=hold(u,0,.14,.84,.98)
   sit(q,w,{pitch:14,lift:.3,front:['leg11','leg31'],back:['leg13','leg33']})
   const swipe=hump(u,.3,.42)+hump(u,.5,.62)
   q.turn('leg31',70*hold(u,.24,.32,.64,.74)+20*swipe,0,-20*swipe)
   q.move('leg31',0,1.2*hold(u,.24,.32,.64,.74),0)
   q.turn('head',-8*w+18*hold(u,.18,.28,.66,.76),-14*hold(u,.18,.28,.66,.76))
   for(const s of sides)q.turn('ear'+(s+2),-12*hold(u,.2,.3,.66,.76))
   q.turn('tail',-14*w,0,6*sin(TAU*3*u)*w)
   q.turn('tail_tip',-16*w)
   q.turn('ring',0,720*smooth((u-.36)/.5),18*swipe)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,-5*k);q.move('heart',0,.4*k,1.2*k)
   q.turn('head',10*k,12*k)
   for(const s of sides)q.turn('ear'+(s+2),-26*k)
   q.turn('tail',20*k);q.turn('tail_tip',16*k)
   q.turn('ring',0,40*k)
  }
 },
 ledger_mole:{
  idle:[3.2,(q,u)=>{
   const hands=['hand1','hand3','leg13','leg33']
   sink(q,.12*(1-cos(TAU*u)),hands)
   const sniff=hump(u,.14,.2)+hump(u,.22,.28)+hump(u,.3,.36)
   q.turn('head',5*sniff,6*sin(TAU*u-.3),4*sin(TAU*12*u)*sniff)
   const knead=hump(u,.56,.86)
   for(const s of sides)q.turn('hand'+(s+2),10*knead*max(0,sin(TAU*4*u+(s<0?0:PI))))
   q.turn('ledger',0,0,3*sin(TAU*u-1))
   q.turn('tail',0,14*sin(TAU*u-1.2))
  }],
  walk:[.9,(q,u)=>{
   stride(q,u,[['hand1',0],['leg33',0],['hand3',PI],['leg13',PI]],{swing:22,length:2.5,lift:.6})
   q.turn('heart',0,4*sin(TAU*u),3*sin(TAU*u))
   q.turn('head',-3*sin(TAU*2*u+.5),-4*sin(TAU*u))
   q.turn('ledger',0,0,-4*sin(TAU*u-.9))
   q.turn('tail',0,12*sin(TAU*u-1.4))
  }],
  dig:[2.4,(q,u)=>{
   const w=hold(u,0,.14,.8,.96),scoop=hold(u,.16,.24,.72,.82)
   q.turn('heart',-8*w)
   q.move('heart',0,-.6*w,0)
   brace(q,-8*w,[['hand1',-3],['hand3',-3],['leg13',4],['leg33',4]],1)
   for(const s of sides){
    const a=TAU*5*u+(s<0?0:PI)
    q.turn('hand'+(s+2),-44*scoop*max(0,sin(a))+10*scoop,0,-s*10*scoop)
    q.move('hand'+(s+2),0,.8*scoop*max(0,sin(a)),0)
   }
   q.turn('head',-14*w+6*sin(TAU*5*u)*scoop)
   q.turn('ledger',0,0,6*sin(TAU*5*u-1)*scoop)
   q.turn('tail',0,18*sin(TAU*5*u-1.4)*scoop)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,5*k);q.move('heart',0,.4*k,1*k)
   q.turn('head',14*k)
   for(const s of sides)q.turn('hand'+(s+2),26*k,0,s*12*k)
   q.turn('ledger',0,0,-10*k)
  }
 },
 candle_snail:{
  idle:[4,(q,u)=>{
   q.turn('shell',0,0,2*sin(TAU*u-.6))
   q.turn('head',2*sin(TAU*u),10*sin(TAU*u-.3))
   const peek=hump(u,.58,.8)
   q.size('stalks',1,1-.5*peek,1)
   q.turn('stalks',6*sin(TAU*u-.8),0,8*sin(TAU*2*u-1))
   const f=1+.12*sin(TAU*7*u)+.1*sin(TAU*11*u+1)
   q.size('flame',1-.08*sin(TAU*7*u),f,1-.08*sin(TAU*7*u))
   q.turn('flame',0,0,6*sin(TAU*5*u))
  }],
  walk:[2,(q,u)=>{
   const r=sin(TAU*2*u)
   q.size('foot',1,1,1+.06*r)
   q.move('head',0,0,-.6*r)
   q.move('shell',0,.25*abs(sin(TAU*2*u)),.3*sin(TAU*2*u-.8))
   q.turn('shell',2*sin(TAU*2*u-1),0,1.5*sin(TAU*u))
   q.turn('stalks',-6+5*sin(TAU*2*u-1.2),0,6*sin(TAU*u))
   q.turn('flame',-8*sin(TAU*2*u-1.6),0,5*sin(TAU*3*u))
  }],
  snuff:[2.8,(q,u)=>{
   const tuck=hold(u,.04,.2,.56,.72),out=1-smooth((u-.26)/.08),relight=smooth((u-.6)/.1)
   q.move('head',0,-.8*tuck,2.6*tuck)
   q.turn('head',-12*tuck)
   q.size('stalks',1,1-.7*tuck,1)
   const flame=max(.05,out*(1+.3*hump(u,.1,.24)))*(u<.5?1:0)+max(.05,relight*(1+.4*hump(u,.66,.8)))*(u<.5?0:1)
   q.size('flame',flame,flame,flame)
   q.turn('shell',0,0,6*sin(TAU*4*u)*hump(u,.28,.5))
   q.turn('candle',0,0,-4*hump(u,.6,.74))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.move('head',0,0,1.6*k)
   q.turn('shell',0,0,8*k);q.move('shell',0,0,.8*k)
   q.size('stalks',1,1-.6*k,1)
   q.size('flame',1-.5*k,1-.5*k,1-.5*k)
  }
 },
 telescope_meerkat:{
  idle:[3.2,(q,u)=>{
   sink(q,.14*(1-cos(TAU*u)),quad)
   const left=hold(u,.12,.15,.3,.33),right=hold(u,.38,.41,.56,.59)
   q.turn('head',4*left+4*right,30*left-30*right)
   q.turn('tail',4*sin(TAU*u),12*sin(TAU*u-.8))
   q.move('tube',0,0,-1.4*hump(u,.7,.92))
  }],
  walk:[.6,(q,u)=>{
   stride(q,u,diagonal,{swing:26,length:4,lift:.8})
   q.turn('heart',3*sin(TAU*2*u))
   q.turn('head',-4*sin(TAU*2*u+.6),3*sin(TAU*u))
   q.turn('tail',8+4*sin(TAU*2*u-1),10*sin(TAU*u-1.2))
  }],
  lookout:[2.8,(q,u)=>{
   const rear=hold(u,0,.16,.8,.96),scan=hold(u,.26,.36,.66,.76),pitch=48*rear
   q.turn('heart',pitch)
   q.move('heart',0,4.2*sin(pitch*PI/180),0)
   brace(q,pitch,[['leg13',4],['leg33',4]],1)
   for(const name of ['leg11','leg31'])q.turn(name,-pitch+50*rear)
   q.turn('head',-pitch*.9,40*sin(TAU*1.5*(u-.26))*scan)
   q.move('tube',0,0,-3*scan)
   q.turn('tail',-30*rear,0,8*sin(TAU*2*u)*rear)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',8*k,0,-5*k);q.move('heart',0,.6*k,1*k)
   q.turn('head',12*k,16*k)
   q.turn('tail',22*k)
   q.move('tube',0,0,1*k)
  }
 },
 orbit_lemur:{
  idle:[3.6,(q,u)=>{
   sink(q,.16*(1-cos(TAU*u)),quad)
   q.turn('head',3*sin(TAU*2*u),14*sin(TAU*u-.3),8*hump(u,.6,.74))
   q.turn('tail',0,0,5*sin(TAU*u-.5))
   q.turn('tail_tip',-30*hump(u,.78,.96),0,8*sin(TAU*u-1.2))
   q.turn('rings',0,360*u)
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:24,length:6,lift:1})
   q.turn('heart',2*sin(TAU*2*u))
   q.turn('head',-3*sin(TAU*2*u+.6),4*sin(TAU*u))
   q.turn('tail',-6,0,6*sin(TAU*u-.7))
   q.turn('tail_tip',-10+6*sin(TAU*2*u-1.3))
   q.turn('rings',0,360*u)
  }],
  salute:[2.8,(q,u)=>{
   const w=hold(u,0,.16,.82,.98),open=hold(u,.2,.32,.66,.78)
   sit(q,w,{pitch:30,lift:1,front:['leg11','leg31'],back:['leg13','leg33']})
   for(const s of sides){
    const leg='leg'+(s+2)+1
    q.turn(leg,40*open,0,s*62*open)
    q.move(leg,0,1.6*open,0)
   }
   q.turn('head',-22*w+10*open,0,6*sin(TAU*u)*open)
   q.turn('tail',-12*w,0,8*sin(TAU*2*u)*w)
   q.turn('tail_tip',-20*w)
   q.turn('rings',0,720*smooth((u-.1)/.8))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,5*k);q.move('heart',0,0,1.2*k)
   q.turn('head',12*k,-12*k)
   q.turn('tail',16*k,0,-10*k);q.turn('tail_tip',-20*k)
  }
 },
 nib_squid:{
  idle:[3.2,(q,u)=>{
   q.move('heart',0,1.2*sin(TAU*u),0)
   q.turn('heart',2*sin(TAU*u+.4),6*sin(TAU*u),2*sin(TAU*2*u+.8))
   for(const s of sides)q.turn('fin'+(s+2),0,0,s*(6*sin(TAU*2*u-.6)+18*hump(u,.6,.7)))
   for(let i=0;i<4;i++){
    const a=i*PI/2+PI/4,lag=.6+i*.3
    q.turn('arm'+i,10*cos(a)*sin(TAU*u-lag),0,10*sin(a)*sin(TAU*u-lag))
    q.turn('tip'+i,12*cos(a)*sin(TAU*u-lag-.8),0,12*sin(a)*sin(TAU*u-lag-.8))
   }
  }],
  walk:[1.6,(q,u)=>{
   const push=hump(u,0,.3)+hump(u,.5,.8)
   q.move('heart',0,.8*sin(TAU*2*u-1.2),0)
   q.turn('heart',-14,0,3*sin(TAU*u))
   for(const s of sides)q.turn('fin'+(s+2),0,0,s*(10+14*sin(TAU*2*u)))
   for(let i=0;i<4;i++){
    q.turn('arm'+i,-16+10*push*(i<2?1:-1)+6*sin(TAU*2*u-1-i*.3))
    q.turn('tip'+i,-12+8*sin(TAU*2*u-1.8-i*.3))
   }
  }],
  scribe:[2.6,(q,u)=>{
   const w=hold(u,0,.14,.82,.96),pen=hold(u,.18,.28,.7,.8)
   q.turn('heart',16*w,0,3*sin(TAU*u)*w)
   q.move('heart',0,-1.2*w,0)
   for(const s of sides)q.turn('fin'+(s+2),0,0,s*(8+10*sin(TAU*3*u))*w)
   for(let i=0;i<4;i++){
    const a=i*PI/2+PI/4,lead=i===0||i===1
    const loop=TAU*2*(u-.18)-(i===1?.5:0)
    q.turn('arm'+i,lead?-40*pen+18*cos(loop)*pen:10*w*cos(a),0,lead?18*sin(loop)*pen:10*w*sin(a))
    q.turn('tip'+i,lead?-14*pen+12*cos(loop-.6)*pen:8*w*cos(a),0,lead?12*sin(loop-.6)*pen:8*w*sin(a))
   }
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',10*k,0,8*k);q.move('heart',0,-1.2*k,1*k)
   for(const s of sides)q.turn('fin'+(s+2),0,0,s*24*k)
   for(let i=0;i<4;i++)q.turn('tip'+i,0,0,(i%2?1:-1)*20*k)
  }
 },
 windup_bear:{
  idle:[3.2,(q,u)=>{
   sink(q,.18*(1-cos(TAU*u)),quad)
   q.turn('key',0,0,-360*smooth((u-.1)/.5))
   q.turn('head',2*sin(TAU*u),6*sin(TAU*u-.4),10*hump(u,.68,.84))
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*14*hump(u,.7,.78))
  }],
  walk:[.8,(q,u)=>{
   stride(q,u,diagonal,{swing:22,length:5,lift:.8})
   q.turn('heart',0,2*sin(TAU*u),5*sin(TAU*u))
   q.turn('head',0,-3*sin(TAU*u),-4*sin(TAU*u-.4))
   q.turn('key',0,0,-360*u)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*4*sin(TAU*2*u-.8))
  }],
  wind:[2.6,(q,u)=>{
   const w=hold(u,.18,.28,.78,.92),turns=smooth(u/.9)
   q.turn('key',0,0,-1080*turns)
   const march=TAU*4*(u-.18)
   for(const s of sides){
    const lift=w*max(0,sin(march+(s<0?0:PI)))
    q.turn('leg'+(s+2)+1,36*lift)
    q.move('leg'+(s+2)+1,0,1.4*lift,0)
   }
   q.move('heart',0,.4*w*abs(sin(march)),0)
   q.turn('heart',0,0,5*w*sin(march))
   q.turn('head',4*w,0,-6*w*sin(march-.5))
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*8*w*sin(march-.9))
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',6*k,0,6*k);q.move('heart',0,0,1.2*k)
   q.turn('head',10*k,-10*k)
   q.turn('key',0,0,40*k)
   for(const s of sides)q.turn('ear'+(s+2),0,0,s*20*k)
  }
 }
}

// Death clips use the shared poser from death.mjs: turn, move and land.
const bounce=(u,at,width)=>max(0,1-abs(u-at)/width)**2
const shudder=(u,until,cycles,phase=0)=>sin(TAU*cycles*u+phase)*(1-smooth(u/until))
const drop=t=>clamp(t)**2
// Fold four legs as the body rolls onto its right flank.
function flank(p,u,{start,kneel}){
 const roll=smooth((u-start)/.32)
 for(const s of sides)for(const a of sides){
  const front=a<0
  p.turn('leg'+(s+2)+(a+2),front?-34*kneel*(1-roll)+14*roll:12*kneel*(1-roll)-10*roll,0,s*8*roll)
 }
 return roll
}
export const deaths={
 sextant_corgi:[2.2,'The corgi yelps, its short legs fold and it rolls onto its side. The sextant arm swings shut.',(p,u)=>{
  const yelp=hold(u,0,.1,.16,.3),kneel=smooth((u-.14)/.22),roll=flank(p,u,{start:.32,kneel})
  p.turn('heart',6*yelp-8*kneel*(1-roll),0,82*roll-4*bounce(u,.68,.07))
  p.turn('head',16*yelp-12*smooth((u-.55)/.3),0,-16*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-18*yelp+8*roll)
  p.turn('index',0,0,30*yelp-10*smooth((u-.3)/.3)+6*bounce(u,.62,.06))
  p.land()
 }],
 chime_dachshund:[2.2,'The bells jangle once more. The long dog lies down on its side and the bells fall still.',(p,u)=>{
  const jolt=hold(u,0,.1,.16,.3),lie=smooth((u-.25)/.35),fold=smooth((u-.18)/.3)
  p.turn('heart',-4*fold*(1-lie),0,82*lie-4*bounce(u,.68,.07))
  p.turn('head',10*jolt-12*smooth((u-.55)/.3),0,-16*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-12*jolt,0,s*16*lie)
  for(let i=0;i<3;i++)p.turn('bell'+i,0,0,30*shudder(u,.8,3,i)-60*lie)
  for(const s of sides)for(const a of sides)p.turn('leg'+(s+2)+(a+2),(a<0?-20:16)*fold*(1-lie)+(a<0?14:-10)*lie,0,s*6*lie)
  p.turn('tail',-10*lie,20*lie)
  p.land()
 }],
 bookend_bulldog:[2.2,'The bulldog huffs, its legs splay out and it flops onto its belly with its jaw on the floor.',(p,u)=>{
  const huff=hold(u,0,.1,.18,.32),splay=drop((u-.2)/.3)
  p.turn('jaw',-24*huff-10*smooth((u-.5)/.2))
  p.turn('heart',4*huff-3*splay+2*bounce(u,.52,.06))
  for(const s of sides)for(const a of sides)p.turn('leg'+(s+2)+(a+2),(a<0?-78:78)*splay,0,s*10*splay)
  p.turn('head',10*huff-16*smooth((u-.45)/.3),0,8*smooth((u-.6)/.3))
  for(const s of sides)p.turn('ear'+(s+2),0,0,s*16*splay)
  p.land()
 }],
 astrolabe_cat:[2.2,'The cat stiffens, settles onto its side and curls its tail around the still astrolabe ring.',(p,u)=>{
  const stiff=hold(u,0,.1,.16,.3),kneel=smooth((u-.14)/.24),roll=flank(p,u,{start:.34,kneel})
  p.turn('heart',4*stiff-6*kneel*(1-roll),0,80*roll-4*bounce(u,.7,.07))
  p.turn('head',12*stiff-12*smooth((u-.55)/.3),0,-14*smooth((u-.55)/.3))
  for(const s of sides)p.turn('ear'+(s+2),-20*stiff+8*roll)
  p.turn('tail',-30*smooth((u-.4)/.3),40*smooth((u-.45)/.35))
  p.turn('tail_tip',-30*smooth((u-.5)/.3))
  p.turn('ring',0,160*smooth(u/.7))
  p.land()
 }],
 ledger_mole:[2,'The mole flinches, rolls onto its back with its spade hands in the air and the ledger flaps shut beneath it.',(p,u)=>{
  const flinch=hold(u,0,.1,.16,.3),roll=smooth((u-.16)/.36),kick=sin(TAU*3*u)*hold(u,.45,.55,.65,.8)
  p.turn('heart',6*flinch,0,170*roll-6*bounce(u,.56,.07))
  p.turn('head',14*flinch-18*smooth((u-.5)/.3))
  for(const s of sides)p.turn('hand'+(s+2),30*roll+10*kick*s,0,-s*20*roll)
  for(const s of sides)p.turn('leg'+(s+2)+3,-20*roll-8*kick*s)
  p.turn('ledger',0,0,-12*flinch)
  p.land(smooth((u-.1)/.3))
 }],
 candle_snail:[2.4,'The flame gutters and goes out. The snail draws into its shell and the shell tips over onto its side.',(p,u)=>{
  const tuck=smooth(u/.3),tip=smooth((u-.4)/.3)
  p.move('head',0,-.8*tuck,2.8*tuck)
  p.turn('head',-14*tuck)
  p.move('stalks',0,-2.5*tuck,0)
  p.move('flame',0,-1.6*smooth((u-.08)/.22),0)
  p.turn('flame',0,0,30*shudder(u,.3,4))
  p.turn('shell',0,0,72*tip-6*bounce(u,.74,.07))
  p.turn('candle',0,0,8*tip)
  p.land()
 }],
 telescope_meerkat:[2.2,'The meerkat stands up in alarm, sways and topples onto its side with the telescope still drawn out.',(p,u)=>{
  const rear=hold(u,0,.14,.26,.46),pitch=40*rear,fall=smooth((u-.3)/.32)
  p.turn('heart',pitch,0,84*fall-4*bounce(u,.68,.07))
  p.move('heart',0,3*sin(pitch*PI/180),0)
  for(const name of ['leg11','leg31'])p.turn(name,-pitch+30*rear+16*fall)
  for(const name of ['leg13','leg33'])p.turn(name,-pitch-8*fall)
  p.turn('head',-pitch*.8-10*smooth((u-.55)/.3),20*rear,-12*smooth((u-.55)/.3))
  p.move('tube',0,0,-2.4*smooth(u/.3))
  p.turn('tail',-20*rear+10*fall,24*fall)
  p.land()
 }],
 orbit_lemur:[2.2,'The lemur sways, slumps onto its side and lays its ringed tail along the floor as the rings slow down.',(p,u)=>{
  const sway=shudder(u,.3,2),kneel=smooth((u-.1)/.24),roll=flank(p,u,{start:.3,kneel})
  p.turn('heart',-6*kneel*(1-roll),0,82*roll+6*sway-4*bounce(u,.66,.07))
  p.turn('head',-14*smooth((u-.5)/.3),0,-16*smooth((u-.5)/.3))
  p.turn('tail',-60*smooth((u-.36)/.32))
  p.turn('tail_tip',-30*smooth((u-.5)/.3))
  p.turn('rings',0,240*smooth(u/.8))
  p.land()
 }],
 nib_squid:[2.4,'The squid shudders and sinks. Its arms spread across the floor and the gold nib bows last.',(p,u)=>{
  const shiver=shudder(u,.4,5),sink=smooth((u-.15)/.55),spread=smooth((u-.25)/.45),bow=smooth((u-.55)/.3)
  p.turn('heart',6*shiver-16*bow+3*bounce(u,.86,.06),0,4*shiver)
  for(const s of sides)p.turn('fin'+(s+2),0,0,-s*20*spread)
  for(let i=0;i<4;i++){
   const a=i*PI/2+PI/4
   p.turn('arm'+i,-cos(a)*70*spread,0,sin(a)*70*spread)
   p.turn('tip'+i,-cos(a)*12*spread,0,sin(a)*12*spread)
  }
  p.land(sink)
 }],
 windup_bear:[2.2,'The key slows and stops. The toy bear takes one last stiff step and tips over onto its side.',(p,u)=>{
  const step=hold(u,0,.12,.2,.32),tip=drop((u-.3)/.32)
  p.turn('key',0,0,-200*smooth(u/.6))
  p.turn('leg11',30*step)
  p.turn('heart',2*step,0,86*tip-4*bounce(u,.64,.07)+3*shudder(u,.3,2))
  for(const s of sides)for(const a of sides)p.turn('leg'+(s+2)+(a+2),(a<0?16:-12)*tip,0,s*4*tip)
  p.turn('head',-8*tip,0,-10*smooth((u-.6)/.3))
  for(const s of sides)p.turn('ear'+(s+2),0,0,s*12*tip)
  p.land()
 }]
}

export function keepers({make,tag,legs}){
 {
  const {j,b}=make('sextant_corgi','sight','A low corgi that carries a brass sextant on its saddle. It sits back and sights the lamps to tell the hour.',40,9,.7,1,.5,.2)
  b('copper',0,8,1,8,6,14)
  b('ivory',0,5.5,0,6,1,11)
  b('ivory',0,8,-5.5,6,4,2)
  legs(j,b,{x:2.5,front:-4,back:6,hip:5,material:'copper',paw:'ivory',width:2,depth:2,pawHeight:2})
  j('head',0,10,-6)
  b('copper@eyes',0,12.5,-9,8,6,6)
  b('ivory',0,10.5,-13,4,3,3)
  b('ink',0,11.5,-14.6,2,1,1)
  b('ivory',0,15,-12.1,2,2,1)
  for(const s of sides){
   j('ear'+(s+2),s*2.5,15.5,-9,'head')
   b('copper',s*3,17.5,-9,3,4,2,-s*12)
   b('wax',s*3,17.5,-10.1,1,2,1,-s*12)
  }
  j('tail',0,9,8)
  b('ivory',0,10,8.5,3,3,2,0,20)
  j('sextant',0,11,2)
  b('bronze',0,11.5,2,6,1,6)
  b('gold',0,14,2,1,4,1)
  b('bronze',0,16.5,2,7,1,2)
  for(const s of sides)b('gold',s*3,16,2,1,2,1,s*30)
  j('index',0,15.5,2,'sextant')
  b('gold',0,18,1,1,5,1)
  b('jade',0,20.5,1,2,2,2)
  tag('sextant_corgi',['#c8692f','#fff4d5'])
 }
 {
  const {j,b}=make('chime_dachshund','ring','A long dachshund with three brass bells on a rail along its back. It shakes them to call the archivists.',40,7,.6,.9,.5,.2)
  b('ink',0,7,1,6,5,18)
  b('wax',0,4.5,1,4,1,14)
  legs(j,b,{x:2,front:-6,back:8,hip:4,material:'ink',paw:'wax',width:2,depth:2,pawHeight:1})
  j('head',0,8,-8)
  b('ink@eyes',0,9.5,-11,6,5,5)
  b('wax',0,8,-15,3,2,4)
  b('ink',0,8.5,-17.5,1,1,1)
  b('gold',0,11,-11,4,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*3,11,-11,'head')
   b('bronze',s*3.5,8.5,-11,1,5,3)
  }
  j('tail',0,8,10)
  b('ink',0,9,12.5,1,1,5,0,25)
  b('wax',0,10,14.5,1,1,1,0,25)
  for(const z of [-6,8])b('bronze',0,11.5,z,1,4,1)
  b('gold',0,14,1,1,1,16)
  for(let i=0;i<3;i++){
   const z=-3+i*4
   j('bell'+i,0,13.5,z)
   b('gold',0,12,z,2,2,2)
   b('jade',0,10.5,z,1,1,1)
  }
  tag('chime_dachshund',['#2b243b','#e2a95a'])
 }
 {
  const {j,b}=make('bookend_bulldog','brace','A stout bulldog with a brass bookend jaw. It braces against the end of a shelf so no volume falls.',40,12,.8,1.1,.5,.2)
  b('wax',0,9,1,12,8,12)
  b('ivory',0,8,-5.2,8,6,2)
  b('ivory',0,5,1,8,1,9)
  b('gold',0,13.2,-3,13,1,3)
  legs(j,b,{x:4.5,front:-3,back:5,hip:6,material:'wax',paw:'ivory',width:3,depth:3,pawHeight:2})
  j('head',0,12,-5)
  b('wax@eyes',0,14,-8.5,10,7,6)
  b('ivory',0,12.5,-12,6,3,2)
  b('ink',0,13.5,-13.2,2,1,1)
  b('bronze',0,17,-11.6,6,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*4,17,-8,'head')
   b('bronze',s*4.5,18,-8,2,2,2,s*20)
  }
  j('jaw',0,11,-7,'head')
  b('gold',0,10.5,-10.5,8,2,5)
  for(const s of sides)b('ivory',s*2.5,12,-12.5,1,1,1)
  j('tail',0,12,7)
  b('wax',0,13,7.5,2,2,2,0,30)
  tag('bookend_bulldog',['#f0d89c','#865134'])
 }
 {
  const {j,b}=make('astrolabe_cat','bat','A pale vault cat that hangs a brass astrolabe ring from its tail. It bats the ring to set the stars turning.',44,10,.6,1.1,.5,.2)
  b('ivory',0,9,1,6,6,12)
  b('wax',0,6.5,0,4,1,10)
  legs(j,b,{x:2,front:-3.5,back:5,hip:7,material:'ivory',paw:'ink',width:2,depth:2,pawHeight:2})
  j('head',0,12,-5)
  b('ivory@eyes',0,14,-8,7,6,6)
  b('ink',0,12.5,-11.5,3,2,2)
  b('wax',0,12,-12.6,1,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*2.5,16.5,-8,'head')
   b('ink',s*2.5,18,-8,2,3,2,-s*10)
  }
  j('tail',0,11,6.5)
  b('ivory',0,14,7.5,2,7,2,0,-10)
  j('tail_tip',0,17.5,8,'tail')
  b('ink',0,19,7,2,3,2,0,30)
  b('gold',0,20.5,5.2,1,1,2)
  j('ring',0,20,4.5,'tail_tip')
  b('gold',0,20.5,4,5,1,1)
  b('gold',0,16.5,4,5,1,1)
  for(const s of sides)b('gold',s*2,18.5,4,1,3,1)
  b('jade',0,18.5,4,1,1,1)
  tag('astrolabe_cat',['#ece0bc','#1e192e'])
 }
 {
  const {j,b}=make('ledger_mole','dig','A velvet mole in tiny gold spectacles. It digs out lost ledgers and carries the latest one on its back.',36,6,.7,.6,.55,.28)
  b('robe',0,5,1,8,5,11)
  b('robe',0,4,-3.5,7,4,3)
  j('head',0,5,-5)
  b('robe@eyes',0,5.5,-7.5,6,4,4)
  b('gold',0,7.8,-9.6,5,1,1)
  b('wax',0,5,-10.5,2,2,3)
  b('copper',0,5.5,-12.3,2,1,1)
  for(const s of sides){
   j('hand'+(s+2),s*4,4,-3)
   b('wax',s*5,1.5,-4,3,3,3)
   b('ivory',s*5,.5,-6,3,1,1)
  }
  for(const s of sides){
   j('leg'+(s+2)+3,s*2.5,3,5)
   b('robe',s*2.5,1.5,5,2,3,2)
  }
  j('tail',0,5,6.5)
  b('wax',0,5,7.5,1,1,2)
  j('ledger',0,8,2)
  b('bronze',0,8,2,6,1,5)
  b('ivory',0,9,2,5,1,4)
  b('vermillion',0,8.5,4.6,1,2,1)
  tag('ledger_mole',['#243249','#f0d89c'])
 }
 {
  const {j,b}=make('candle_snail','snuff','A snail that carries a marked candle clock on its shell. It snuffs the flame when it rests and lights it again to wake.',36,3,.6,1.2,.5,.22)
  j('foot',0,1,0)
  b('wax',0,1.5,0,5,3,14)
  b('wax',0,1,8,3,2,3)
  j('head',0,3,-6)
  b('wax@eyes',0,4.5,-8,5,4,3)
  b('ivory',0,3,-9.3,3,1,1)
  j('stalks',0,6,-8,'head')
  for(const s of sides){
   b('wax',s*1.5,8,-8,1,4,1)
   b('jade',s*1.5,10.5,-8,1,1,1)
  }
  j('shell',0,4,2)
  b('bronze',0,8,2.5,6,9,8)
  b('bronze',0,8,2.5,6,7,10)
  b('gold',0,8,2.5,7,3,3)
  b('ink',0,4,2.5,5,1,8)
  j('candle',0,12.5,2.5,'shell')
  b('ivory',0,15,2.5,3,5,3)
  b('gold',0,14,2.5,4,1,4)
  b('ink',0,17.9,2.5,1,1,1)
  j('flame',0,18,2.5,'candle')
  b('jade',0,19,2.5,2,2,1)
  b('star',0,20.5,2.5,1,2,1)
  tag('candle_snail',['#f0d89c','#16c7aa'])
 }
 {
  const {j,b}=make('telescope_meerkat','lookout','A meerkat lookout with a brass telescope strapped to its back. It stands tall and draws the tube out to watch the dark aisles.',40,8,.5,1.1,.5,.2)
  b('wax',0,8,1,5,5,12)
  b('ivory',0,5.8,0,3,1,10)
  legs(j,b,{x:1.5,front:-4,back:4,hip:5,material:'wax',paw:'ink',width:2,depth:2,pawHeight:1})
  j('head',0,9,-5)
  b('wax@eyes',0,11,-8,5,4,4)
  b('ivory',0,10,-11,2,2,2)
  b('ink',0,10.5,-12.2,1,1,1)
  for(const s of sides)b('ink',s*2.6,12.5,-8,1,1,1)
  j('tail',0,8,7)
  b('wax',0,7,10.5,1,1,8,0,-20)
  b('ink',0,5.8,14,1,1,2,0,-20)
  j('scope',0,10.5,0)
  b('bronze',0,11.5,2,3,3,6)
  b('gold',0,11.5,5.5,4,4,1)
  b('ink',0,10.4,2,4,1,1)
  j('tube',0,11.5,-1,'scope')
  b('gold',0,11.5,-1,2,2,4)
  b('jade',0,11.5,-3.2,2,2,1)
  tag('telescope_meerkat',['#d6bf86','#865134'])
 }
 {
  const {j,b}=make('orbit_lemur','salute','A grey lemur whose tail carries three brass orbit rings. It sits up to greet the morning lamps with its arms open.',44,11,.6,1.3,.5,.2)
  b('ivory',0,9,1,6,6,11)
  b('wax',0,6.5,0,4,1,9)
  legs(j,b,{x:2,front:-3.5,back:4.5,hip:7,material:'ivory',paw:'ink',width:2,depth:2,pawHeight:2})
  j('head',0,12,-5)
  b('ivory@eyes',0,13.5,-7.5,6,5,5)
  b('ink',0,12,-11,2,2,3)
  for(const s of sides){
   j('ear'+(s+2),s*2.5,16,-7,'head')
   b('ivory',s*3,16.5,-7,2,2,1)
  }
  j('tail',0,11,6)
  b('ink',0,15,7.5,2,9,2)
  j('rings',0,15,7.5,'tail')
  for(const y of [12,15,18])b('gold',0,y,7.5,4,1,4)
  j('tail_tip',0,19.5,7.5,'tail')
  b('ink',0,21.5,7,2,4,2,0,-15)
  b('ivory',0,23.7,6.5,2,1,2,0,-15)
  tag('orbit_lemur',['#aaa987','#e2a95a'])
 }
 {
  const {j,b}=make('nib_squid','scribe','A floating squid with a gold pen nib for a mantle. It writes the night log in the air with two of its arms.',44,20,.6,1.8,.5,.26)
  b('robe',0,24.5,0,6,7,6)
  b('robe',0,29.5,0,4,3,4)
  b('gold',0,32,0,2,2,2)
  b('ink',0,26,-3.1,1,4,1)
  b('ivory@eyes',0,19.5,0,7,4,7)
  b('gold',0,21.5,0,8,1,8)
  for(const s of sides){
   j('fin'+(s+2),s*3,27,0)
   b('teal',s*4.5,27,0,3,4,1,-s*15)
  }
  for(let i=0;i<4;i++){
   const x=(i%2?1:-1)*2,z=(i<2?-1:1)*2
   j('arm'+i,x,18,z)
   b('robe',x,15,z,1,6,1)
   b('gold',x,12,z,2,1,2)
   j('tip'+i,x,11.5,z,'arm'+i)
   b('ink',x,9.5,z,1,4,1)
  }
  tag('nib_squid',['#243249','#f8d78c'])
 }
 {
  const {j,b}=make('windup_bear','wind','A wind-up bear cub with a brass key in its back. It marches in place to wind itself whenever the key runs down.',40,10,.7,1.2,.5,.2)
  b('bronze',0,9,1,10,8,12)
  b('wax',0,8,-5.2,6,5,2)
  b('gold',0,13.2,1,11,1,13)
  legs(j,b,{x:3.5,front:-3,back:5,hip:6,material:'bronze',paw:'ink',width:3,depth:3,pawHeight:2})
  j('head',0,13,-5)
  b('bronze@eyes',0,15,-8.5,8,7,6)
  b('wax',0,13.5,-12,4,3,2)
  b('ink',0,14.5,-13.2,2,1,1)
  for(const s of sides){
   j('ear'+(s+2),s*3.5,18.5,-8,'head')
   b('bronze',s*3.5,19.5,-8,3,3,1)
   b('wax',s*3.5,19.5,-8.6,1,1,1)
  }
  j('key',0,10,8.5)
  b('gold',0,10,8.5,1,1,3)
  for(const s of sides)b('gold',s*2,10,10.5,2,4,1)
  b('gold',0,10,10.5,2,1,1)
  b('jade',0,10,10.5,1,1,1)
  tag('windup_bear',['#98643e','#fff1bb'])
 }
}
