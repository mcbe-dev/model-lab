import {TAU,smooth,hump,hold,bounce,recoil,sides,quad,sink,brace} from '../kit.mjs'
const {sin,cos,PI,max}=Math

export default {
 id:'chart_ferret',action:'unroll',
 story:'A ferret courier that carries rolled star charts across the stacks. It sits up to unroll one for anyone who asks.',
 view:{span:46,center:11,yaw:.5,pitch:.22},size:{width:.7,height:1.1},egg:['#f0d89c','#2b243b'],
 build({j,b,legs}){
  b('wax',0,6.5,1,6,5,18)
  b('ivory',0,4.5,0,4,1,14)
  legs(j,b,{x:2,front:-6,back:8,hip:4.5,material:'ink',paw:'ink',width:2,depth:2,pawHeight:1})
  j('head',0,7.5,-7)
  b('wax@eyes',0,8.5,-10.5,6,5,5)
  b('ink',0,9,-13.1,6,1,1)
  b('ivory',0,7,-14,3,2,3)
  b('ink',0,7.5,-15.6,1,1,1)
  for(const s of sides)b('ink',s*2.5,11.5,-10,2,2,1)
  j('tail',0,6.5,10)
  b('wax',0,6.5,13.5,3,3,7)
  j('tail_tip',0,6.5,17,'tail')
  b('ink',0,6.5,18.5,3,3,3)
  j('scroll',0,10.5,2)
  b('ivory',0,10.5,2,10,3,3)
  for(const s of sides)b('gold',s*5.5,10.5,2,1,4,4)
  b('vermillion',0,10.5,.2,2,2,1)
  b('bronze',0,9,2,7,1,4)
  j('sheet',0,10.5,2,'scroll')
  b('azure',0,14.5,2.5,8,8,1)
 },
 clips:{
  idle:[3.2,(q,u)=>{
   sink(q,.16*(1-cos(TAU*u)),quad)
   const glance=hold(u,.1,.18,.3,.38)-hold(u,.42,.5,.62,.7)
   q.turn('head',6*hump(u,.74,.8)+6*hump(u,.82,.88),28*glance)
   q.turn('tail',2*sin(TAU*u),12*sin(TAU*u-.8))
   q.turn('tail_tip',0,14*sin(TAU*u-1.6))
   q.size('sheet',1,.125,1)
  }],
  walk:[.6,(q,u)=>{
   const a=TAU*u
   for(const [name,phase] of [['leg11',0],['leg31',.5],['leg13',PI],['leg33',PI+.5]]){
    q.turn(name,30*sin(a+phase))
    q.move(name,0,1*max(0,cos(a+phase))**2,0)
   }
   q.turn('heart',5*sin(a+.3))
   q.move('heart',0,.6*max(0,sin(a))-.4,0)
   q.turn('head',-5*sin(a+.6))
   q.turn('tail',6*sin(a-1),10*sin(a/1-1.2))
   q.turn('tail_tip',8*sin(a-1.8))
   q.size('sheet',1,.125,1)
  }],
  unroll:[2.6,(q,u)=>{
   const rear=hold(u,0,.18,.78,.95),open=hold(u,.2,.4,.62,.78)
   const pitch=34*rear
   q.turn('heart',pitch)
   q.move('heart',0,6.5*sin(pitch*PI/180),0)
   brace(q,pitch,[['leg13',8],['leg33',8]],1)
   for(const name of ['leg11','leg31'])q.turn(name,-pitch+26*rear)
   q.turn('head',-22*rear,8*sin(TAU*2*u)*open)
   q.turn('scroll',-pitch*.6)
   q.size('sheet',1,.125+.875*open,1)
   q.turn('tail',-18*rear,10*sin(TAU*3*u)*rear)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',5*k,0,-6*k);q.move('heart',0,.6*k,1.2*k)
   q.turn('head',12*k,14*k)
   q.turn('tail',20*k,0)
   q.size('sheet',1,.125,1)
  }
 },
 death:[2.2,'The ferret startles, drops onto its side and lets the tail fall. The rolled chart stays strapped to its back.',(p,u)=>{
  const start=hold(u,0,.1,.16,.3),flop=smooth((u-.22)/.3),limp=smooth((u-.5)/.3)
  p.turn('heart',6*start,0,-84*flop+4*bounce(u,.56,.07))
  p.turn('head',12*start-10*limp,0,12*limp)
  for(const s of sides)for(const a of sides)p.turn('leg'+(s+2)+(a+2),(a<0?20:-16)*start*(1-flop)+(a<0?10:-8)*flop,0,-s*6*flop)
  p.turn('tail',8*start-6*limp,20*limp)
  p.turn('tail_tip',0,16*limp)
  p.land()
  p.move('heart',0,2*start,0)
 }]
}
