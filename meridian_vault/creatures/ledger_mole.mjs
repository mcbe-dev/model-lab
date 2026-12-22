import {TAU,smooth,hump,hold,bounce,recoil,sides,sink,stride,brace} from '../kit.mjs'
const {sin,cos,PI,max}=Math

export default {
 id:'ledger_mole',action:'dig',
 story:'A velvet mole in tiny gold spectacles. It digs out lost ledgers and carries the latest one on its back.',
 view:{span:36,center:6,yaw:.55,pitch:.28},size:{width:.7,height:.6},egg:['#243249','#f0d89c'],
 build({j,b,legs}){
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
 },
 clips:{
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
 death:[2,'The mole flinches, rolls onto its back with its spade hands in the air and the ledger flaps shut beneath it.',(p,u)=>{
  const flinch=hold(u,0,.1,.16,.3),roll=smooth((u-.16)/.36),kick=sin(TAU*3*u)*hold(u,.45,.55,.65,.8)
  p.turn('heart',6*flinch,0,170*roll-6*bounce(u,.56,.07))
  p.turn('head',14*flinch-18*smooth((u-.5)/.3))
  for(const s of sides)p.turn('hand'+(s+2),30*roll+10*kick*s,0,-s*20*roll)
  for(const s of sides)p.turn('leg'+(s+2)+3,-20*roll-8*kick*s)
  p.turn('ledger',0,0,-12*flinch)
  p.land(smooth((u-.1)/.3))
 }]
}
