import {TAU,smooth,hump,hold,bounce,recoil,sides,quad,diagonal,sink,stride} from '../kit.mjs'
const {sin,cos,PI}=Math

export default {
 id:'cog_hedgehog',action:'curl',
 story:'A hedgehog with brass cog teeth for spines. When startled it curls into a gear and rolls away.',
 view:{span:32,center:6,yaw:.55,pitch:.3},size:{width:.6,height:.6},egg:['#bf904e','#2b243b'],
 build({j,b,legs}){
  b('ink',0,4.5,.5,8,5,10)
  b('ivory',0,3,-.5,6,2,9)
  legs(j,b,{x:3,front:-3,back:4,hip:2.5,material:'ink',paw:'wax',width:2,depth:2,pawHeight:1})
  j('cog',0,7,1)
  b('bronze',0,7.5,1,10,5,11)
  for(let i=-2;i<=2;i++){
   // One unit deep, so each tooth stands apart instead of merging into a plank.
   b('gold',0,10.6,1+i*2.4,2,2,1,45)
   for(const s of sides)b('gold',s*5.2,8.6,1+i*2.4,2,2,1,45)
  }
  b('jade',0,10.5,1,4,1,2)
  j('head',0,4,-4)
  b('wax@eyes',0,4.5,-6.5,6,5,5)
  b('wax',0,3.5,-10,2,2,3)
  b('ink',0,4,-11.6,2,1,1)
  for(const s of sides)b('wax',s*2.5,7.5,-6.5,2,2,1)
 },
 clips:{
  idle:[3.2,(q,u)=>{
   sink(q,.14*(1-cos(TAU*u)),quad)
   const sniff=hump(u,.2,.26)+hump(u,.28,.34)+hump(u,.36,.42)
   q.turn('head',3*sniff+2*sin(TAU*u),12*hold(u,.5,.58,.72,.8))
   const bristle=1+.06*hump(u,.84,.96)
   q.size('cog',bristle,bristle,bristle)
  }],
  walk:[.5,(q,u)=>{
   stride(q,u,diagonal,{swing:32,length:2.5,lift:.6})
   q.turn('heart',2*sin(TAU*2*u),0,2*sin(TAU*u))
   q.turn('head',-3*sin(TAU*2*u+.5))
  }],
  curl:[2.6,(q,u)=>{
   const ball=hold(u,.02,.2,.74,.9),roll=smooth((u-.22)/.48)
   q.turn('heart',-360*roll)
   q.move('heart',0,2.4*ball,-6*sin(PI*roll)*0)
   q.turn('head',-46*ball)
   q.move('head',0,1*ball,2.2*ball)
   for(const s of sides)for(const a of sides){
    q.move('leg'+(s+2)+(a+2),-s*.8*ball,2*ball,-a*1.6*ball)
   }
   q.size('cog',1+.08*ball,1+.08*ball,1+.08*ball)
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',-4*k,0,5*k);q.move('heart',0,0,1*k)
   q.turn('head',-18*k);q.move('head',0,0,1.2*k)
   q.size('cog',1+.1*k,1+.1*k,1+.1*k)
  }
 },
 death:[2,'The hedgehog curls into its cog shell and tips onto its side.',(p,u)=>{
  const ball=smooth(u/.25),tip=smooth((u-.3)/.3)
  p.turn('head',-46*ball)
  p.move('head',0,1*ball,2.2*ball)
  for(const s of sides)for(const a of sides)p.move('leg'+(s+2)+(a+2),-s*.8*ball,2*ball,-a*1.6*ball)
  p.turn('heart',-20*ball,0,88*tip-5*bounce(u,.62,.07))
  p.land()
 }]
}
