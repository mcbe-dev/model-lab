import {TAU,clamp,smooth,hump,hold,recoil,sides,drop} from '../kit.mjs'
import {poser} from '../joints.mjs'
import {cloth,visor,starmap,brass} from '../surfaces.mjs'
const {sin,cos,PI,abs,exp,max,min,asin}=Math

// The balance stands on a pole behind the hood. Its pans hang from the ends of the beam.
const axle=[0,47,6.9],arm=20,hook=1.5,hang=20.5
// The judge squints at rest. Only a verdict opens the eyes.
const calm=.45
const eyes=(q,k)=>{for(const s of sides)q.size('eye'+(s+2),1,k/calm,1)}
// Hands are solved against the resting body: [out, up, forward, pitch, yaw, roll] of the right wrist, mirrored for the left.
const open=[7.6,23,-6.9,0,0,0]
const blend=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
const shift=(a,...by)=>a.map((v,i)=>v+(by[i]??0))
function arms(q,right,left=right){
 const f=poser(q.p)
 for(const [s,[x,y,z,pitch,yaw,roll]] of [[-1,right],[1,left]]){
  const k=s+2,chain=['arm'+k,'fore'+k,'hand'+k]
  f.limb(chain,[s*x,y,z],{pole:[s*.8,-.5,.7],flat:[pitch,s*yaw,s*roll]})
  for(const n of chain)(q.pose[n]??={}).rotation=[...f.pose[n].rotation]
 }
}
// The beam tips and the open hands copy it. A positive tilt raises the sunstone.
function weigh(q,tilt,hands=1){
 q.turn('balance',0,0,tilt)
 const y=.16*tilt*hands
 arms(q,shift(open,0,-y,.1*y,0,0,-.6*tilt*hands),shift(open,0,y,-.1*y,0,0,.6*tilt*hands))
}

export default {
 id:'vesper_arbiter',action:'weigh',
 story:'The arbiter weighs a stolen minute against a sunstone. Its suspended pans stay level as the beam tips.',
 view:{span:74,center:29.5,yaw:.6,pitch:.15},size:{width:1.4,height:3.25},egg:['#232d40','#f3c66e'],
 review:{feet:{},touching:[]},
 build({j,b,beam}){
  // A narrow judge in a bell-shaped gown. The skirt is a dark core behind four loose panels.
  j('heart',0,22,0,null)
  b('gown@plain',0,27.5,0,11,9,8)
  b('brass',0,23,0,12,2,9)
  // Star chart pauldrons, a stiff collar and one emblem that clasps the stole.
  for(const s of sides){
   b('pauldron',s*7.2,31.3,.2,6,3,9,-s*17)
   b('gold',s*9.5,29.1,.2,3,1,10,-s*17)
  }
  b('gold',0,32.4,.2,8,1,7)
  b('ink',0,33.4,.4,5,2,5)
  b('gold',0,26.3,-5.3,5,5,1,45)
  b('jade',0,26.3,-5.9,3,3,1,45)
  j('skirt',0,22,0,'heart')
  b('lining',0,15.5,0,9,13,7)
  j('hem_front',0,22,-4.6,'heart')
  for(const s of sides)b('gown',s*3.1,13,-5.4,5,18,1,s*5,6)
  j('hem_back',0,22,4.6,'heart')
  b('gown',0,13,5.8,11,18,1,0,-8)
  for(const s of sides){
   j('hem'+(s+2),s*5.6,22,0,'heart')
   b('gown',s*7.2,13.5,.2,1,17,7,s*10)
  }
  // The stole carries the ruling and hangs from the clasp.
  j('stole',0,24.5,-5.4,'heart')
  b('stole',0,14.8,-7.3,4,19,1,0,6)
  // The hood is a long ivory wig over a dark face.
  j('mask',0,33.5,.6,'heart')
  b('veil@crown',0,42.6,.2,10,3,10)
  for(const s of sides)b('veil',s*4.4,37.3,.9,2,8,9)
  b('veil',0,37.3,4.8,7,8,1)
  b('visor',0,37.4,-.1,7,8,6)
  b('gold',0,41.3,-5.1,9,1,1)
  b('gold',0,43.4,-5.5,3,3,1,45)
  b('jade',0,43.4,-6.1,2,2,1,45)
  // Two rolled curls frame the chin like a judge's wig.
  for(const s of sides)b('curl',s*4.8,31.7,-5.6,3,7,2,s*4)
  for(const s of sides){
   j('eye'+(s+2),s*1.8,37.6,-3,'mask')
   b('jade',s*1.8,37.6,-3.3,2,2,1)
      // Short horns grow out of the hood.
   j('horn'+(s+2),s*4.6,42.4,.8,'mask')
   beam('horn',[s*4.6,42,.8],[s*9.6,43.6,-.2],3)
   beam('horn',[s*8.9,43,0],[s*11.2,48,-1.6],2)
   b('gold',s*7,42.9,.3,1,4,4,s*18)
  }
  for(const s of sides){
   j('arm'+(s+2),s*6.8,31,0,'heart')
   beam('gown@plain',[s*7,30.6,0],[s*9.6,24,1.4],4)
   j('fore'+(s+2),s*9.6,24.2,1.4,'arm'+(s+2))
   beam('sleeve',[s*7.6,22.7,-6],[s*9.7,24.2,2.2],5)
   j('hand'+(s+2),s*7.5,22.5,-6.5,'fore'+(s+2))
   b('ivory',s*7.4,22.6,-7.9,3,2,3)
   b('ivory',s*7.4,22.9,-10.6,3,1,3,0,14)
   b('ivory',s*5.6,23.5,-8.3,1,2,2,-s*12)
  }
  // The pole, its brackets and the dial of the needle belong to the body.
  j('pole',0,24,6.9,'heart')
  b('banded',0,35,6.9,2,23,2)
  for(const y of [25.6,30.6])b('brass',0,y,5.6,6,2,4)
  b('gold',...axle,5,5,4,45)
  b('jade',0,47,4.8,2,2,1,45)
  b('dial',0,51.7,8,11,6,1)
  j('balance',...axle,'pole')
  b('banded@beam',0,47,6.9,20,3,2)
  for(const s of sides){
   b('banded@beam',s*14.6,47,6.9,11,2,3)
   b('gold',s*20,46.6,6.9,2,4,4)
  }
  b('needle',0,51.8,6.6,1,7,1)
  for(const s of sides){
   const x=s*arm,at=(a,y,c)=>[x+a,y,axle[2]+c]
   j('pan'+(s+2),x,axle[1]-hook,axle[2],'balance')
   b('gold',...at(0,44.9,0),2,3,1)
   b('gold',...at(0,43.2,0),8,1,6)
   for(const a of sides)for(const c of sides)beam('chain',at(a*4.4,31,c*3.3),at(a*3.3,43,c*2.3),1)
   b('dish',...at(0,30.5,0),11,1,9)
   b('brass',...at(0,29,0),8,2,6)
   b('ink',...at(0,27.4,0),5,2,4)
   b('jade',...at(0,26,0),2,2,2)
   if(s<0){
    // The stolen minute: a small hourglass between two gold plates.
    b('gold',...at(0,31.6,0),6,1,6)
    b('gold',...at(0,38.6,0),6,1,6)
    b('sand@low',...at(0,33.5,0),3,3,3)
    b('sand@high',...at(0,36.7,0),3,3,3)
    for(const a of sides)for(const c of sides)b('bronze',...at(a*2.2,35.1,c*2.2),1,6,1)
   }else{
    // The sunstone burns in a claw.
    b('gold',...at(0,31.7,0),4,1,4)
    b('sunstone',...at(0,35.2,0),5,5,5,45)
    b('star',...at(0,35.2,-2.4),2,2,1,45)
    b('star',...at(0,35.2,2.4),2,2,1,45)
   }
  }
 },
 paints:{
  gown:cloth('robe','gold'),
  lining:cloth('ink','ink'),
  // Wide cuffs with a copper lining at the open end.
  sleeve:['robe',({x,y,w,h,side,ramps})=>{
   const c=ramps.robe
   if(side==='bottom')return x===0||y===0||x===w-1||y===h-1?ramps.gold[3]:ramps.copper[(x+y)%2?1:2]
   if(side==='top')return c[(x+y)%3?2:3]
   if(y===h-1)return ramps.gold[x%4===1?4:3]
   if(y===h-2)return ramps.copper[x%3?3:2]
   return c[[2,3,2,1,3][(x+(y>4?1:0))%5]]
  }],
  visor,brass,pauldron:starmap('gold'),
  // Long wax-white hair or wool: soft vertical locks with a gold edge on the crown.
  veil:['ivory',({x,y,w,h,side,mark,ramps})=>{
   const c=ramps.ivory
   if(side==='bottom')return c[(x+y)%3?1:2]
   if(side==='top')return c[(x*3+Math.floor(y/2)*5)%7<2?3:(x+y*2)%5?4:5]
   if(mark==='crown'&&y===h-1)return ramps.gold[x%4===1?4:3]
   const lock=(x*2+Math.floor((y+x%3)/3))%5
   return c[max(1,(lock===0?5:lock===3?2:lock===1?4:3)-(y===h-1?1:0))]
  }],
  // Rolled curls: a bright roll over a dark gap, three pixels each.
  curl:['ivory',({x,y,w,side,ramps})=>{
   const c=ramps.ivory,k=(y+(x===0||x===w-1?1:0))%3
   if(side==='top'||side==='bottom')return c[(x+y)%2?3:2]
   return c[k===0?5:k===1?3:1]
  }],
  horn:['ivory',({x,y,h,side,ramps})=>{
   if(side==='top')return ramps.gold[(x+y)%2?4:3]
   if(side==='bottom')return ramps.ivory[(x+y)%2?1:2]
   return ramps.ivory[y%3===2?1:x===0?4:3]
  }],
  // The ruling: ink lines on vellum between gold borders, a drop of jade light at the foot.
  stole:['wax',({x,y,w,h,side,ramps})=>{
   if(side!=='front'&&side!=='back')return ramps.gold[(x+y)%3?2:3]
   if(y===h-1)return x%2?'00000000':ramps.gold[3]
   if(y===h-2||y===0)return ramps.gold[x%3?3:4]
   if(side==='back')return ramps.wax[(x+y)%3?1:2]
   if(x===0||x===w-1)return ramps.gold[y%5===2?4:3]
   if(y>h-6&&y<h-2)return (x+y)%2?ramps.jade[3]:ramps.teal[2]
   return y%3===1?ramps.ink[(x*7+y*3)%5?3:4]:ramps.wax[(x+y)%4?4:3]
  }],
  // Gold rods with dark inlaid bands.
  banded:['gold',({x,y,w,h,side,mark,ramps})=>{
   const long=mark==='beam',n=long?abs(x-(w-1)/2):y,k=Math.floor(n)%6,edge=long?y===0:x===0
   if(long&&(side==='left'||side==='right')||!long&&(side==='top'||side==='bottom'))return ramps.gold[(x+y)%2?3:4]
   if(k===4)return ramps.ink[edge?3:1]
   if(k===3||k===5)return ramps.gold[edge?5:4]
   if(side==='bottom')return ramps.gold[(x+y)%3?1:2]
   return ramps.gold[side==='top'?(n%3?4:5):edge?4:(long?y===h-1:x===w-1)?1:2+(k%2)]
  }],
  // Open links with a hole in every other pixel.
  chain:['bronze',({x,y,side,ramps})=>side==='top'||side==='bottom'?ramps.bronze[3]:y%3===2?'00000000':(side==='front'||side==='back')===(y%6<3)?ramps.gold[y%3?2:4]:ramps.bronze[y%3?2:3]],
  // A shallow bowl seen from above: a bright rim around a dark, worn hollow.
  dish:['gold',({x,y,w,h,i,j,side,ramps})=>{
   if(side!=='top')return ramps.gold[side==='bottom'?(x+y)%3?1:2:x%4===1?5:3]
   const e=min(i,j)
   if(e===0)return i===0&&j===0?ramps.gold[2]:ramps.gold[(x+y)%4===1?5:4]
   if(e===1)return ramps.bronze[y===1||x===1?1:4]
   return ramps.bronze[(x*3+y*5)%7<2?3:2]
  }],
  // Sand lies deep in the lower bulb and only a pinch is left above.
  sand:['ivory',({x,y,h,side,mark,ramps})=>{
   const glass=ramps.teal
   if(side==='top')return mark==='low'?ramps.wax[(x+y)%2?4:3]:glass[(x+y)%2?4:3]
   if(side==='bottom')return glass[(x+y)%2?1:2]
   const full=mark==='low'?y>=1:y===h-1&&x===1
   return full?ramps.wax[y===h-1?2:(x+y)%2?4:3]:x===0&&y===0?ramps.star[3]:glass[x===2?2:3]
  }],
  // Facets of warm fire around a white heart.
  sunstone:['copper',({x,y,w,h,ramps})=>{
   const a=x-(w-1)/2,c=y-(h-1)/2,r=max(abs(a),abs(c))
   if(r===0)return ramps.star[4]
   if(r===1)return ramps.copper[a+c<0?5:4]
   return a+c<-1?ramps.copper[5]:a+c>1?ramps.copper[2]:ramps.copper[a>c?3:4]
  }],
  // A half moon gauge with ink ticks. Its corners are cut away.
  dial:['ivory',({x,y,w,h,side,ramps})=>{
   if(side==='left'||side==='right')return y<3?'00000000':ramps.gold[y%2?2:3]
   if(side==='top')return x<2||x>w-3?'00000000':ramps.gold[x%2?4:3]
   if(side==='bottom')return ramps.gold[x%3?1:2]
   const a=x-(w-1)/2,c=h-1-y,r=Math.hypot(a,c*.95)
   if(r>5.7)return '00000000'
   if(r>4.6)return ramps.gold[c>4?5:abs(a)>3?3:4]
   if(y===h-1)return ramps.gold[2]
   if(side==='back')return ramps.bronze[(x+y)%3?2:3]
   if(r>3.4&&(a===0||abs(a)===c||abs(a)===3))return ramps.ink[1]
   return ramps.ivory[(x*3+y)%5?4:3]
  }],
  needle:['copper',({y,ramps})=>y<2?ramps.jade[y?2:4]:ramps.copper[y%3?3:2]]
 },
 loose:{
  pan1:{to:[-arm,30,axle[2]],gravity:1,damp:1.6,air:.5,limit:400,except:['death']},
  pan3:{to:[arm,30,axle[2]],gravity:1,damp:1.6,air:.5,limit:400,except:['death']},
  hem_front:{to:[0,5,-6],stiff:130,damp:9,air:.15,limit:14,axis:'x',except:['death']},
  hem_back:{to:[0,5,7],stiff:70,damp:7,air:1,limit:26,axis:'x',except:['death']},
  hem1:{to:[-8,5,0],stiff:90,damp:7,air:.7,limit:18,except:['death']},
  hem3:{to:[8,5,0],stiff:90,damp:7,air:.7,limit:18,except:['death']},
  stole:{to:[0,6,-8],stiff:110,damp:8,air:.2,limit:14,axis:'x',except:['death']}
 },
 stance(q){for(const s of sides)q.size('eye'+(s+2),1,calm,1)},
 clips:{
  idle:[4.8,(q,u)=>{
   // The beam never quite settles. The judge listens to one side, then to the other, with half-closed eyes.
   const tilt=4.5*sin(TAU*u)+1.4*sin(TAU*2*u),lean=sin(TAU*(u-.06)),peek=hold(u,.6,.64,.72,.76)
   q.move('heart',0,.55*sin(TAU*2*u),0)
   q.turn('heart',.6*sin(TAU*(2*u-.1)),0,-.7*lean)
   q.turn('mask',-2-1.6*cos(TAU*2*u),-7*lean,2.5*lean)
   weigh(q,tilt)
   eyes(q,calm+.4*peek-.3*hump(u,.2,.26))
  }],
  walk:[1.6,(q,u)=>{
   // It glides, leaning into the way, and the gown trails.
   q.move('heart',.3*sin(TAU*u),.5*sin(TAU*2*u),0)
   q.turn('heart',-7+.9*sin(TAU*(2*u-.12)),1.4*sin(TAU*u),1.5*sin(TAU*u))
   q.turn('mask',5-1.2*sin(TAU*(2*u-.2)),-2*sin(TAU*u),-1.2*sin(TAU*u))
   q.turn('hem_back',-9);for(const s of sides)q.turn('hem'+(s+2),-5)
   weigh(q,-1.3*sin(TAU*u)+2*sin(TAU*(u-.1)),.8)
   eyes(q,.7)
  }],
  weigh:[3,(q,u,t)=>{
   // The beam swings in shrinking arcs. Then the sunstone sinks, the eyes open and the hand calls the verdict.
   const go=smooth((t-.2)/.25),swing=-16*go*exp(-.95*max(0,t-.3))*sin(TAU*max(0,t-.3)/.74)*(1-smooth((t-1.75)/.3))
   const call=hold(t,1.86,2.06,2.5,2.92),ring=t>2.02?exp(-6*(t-2.02))*sin(15*(t-2.02)):0
   const tilt=swing-13*call+4*ring,shutEyes=hold(t,.1,.3,1.7,1.86),gaze=smooth((t-.3)/.3)*(1-smooth((t-1.8)/.2))
   q.move('heart',0,.7*hold(t,.1,.5,1.7,1.9)+1.5*call-.6*hump(t,1.7,2),0)
   q.turn('heart',-2*gaze+3.5*call,0,.12*tilt)
   q.turn('mask',-5*gaze+6*call,-.45*swing-9*call,.3*tilt)
   q.turn('balance',0,0,tilt)
   // The left hand presses down with the heavier pan, the right hand rises.
   const right=blend(shift(open,0,-.14*tilt,0,0,0,-.75*tilt),[10.2,25.2,-8,34,10,0],call),left=blend(shift(open,0,.14*tilt,0,0,0,.75*tilt),[8.8,21.4,-7.4,-12,0,0],call)
   arms(q,right,left)
   eyes(q,calm-.3*shutEyes+.8*call)
  }],
  hit:[.5,(q,u)=>{
   const k=recoil(u)
   q.move('heart',.4*k,.6*k,2*k)
   q.turn('heart',8*k,3*k,-3*k)
   q.turn('mask',-9*k,7*k,5*k)
   q.turn('balance',0,0,11*k)
   const up=[10,25.4,-7.4,28,8,-10]
   arms(q,blend(open,up,.8*k),blend(open,up,k))
   eyes(q,calm+.55*hump(u,-.2,.7))
  }]
 },
 death:[2.4,'The beam tips and the arbiter sinks into its gown. One pan crashes to the floor, the hood bows and the eyes close.',(q,u,t)=>{
  // The gown spreads as the body comes down: the panels keep their hems on the floor.
  const shock=hump(t,0,.4),down=drop(clamp((t-.3)/.55)),knock=t>.85?exp(-7*(t-.85))*abs(sin(13*(t-.85))):0,bow=smooth((t-.75)/.75),rest=smooth((t-1.35)/.5)
  const pitch=4*shock-24*bow
  q.move('heart',0,1.2*shock-15*down+1.2*knock,1.2*shock+1.5*bow)
  q.turn('heart',pitch,0,2*sin(TAU*t/.8)*hold(t,.1,.3,.7,1))
  q.turn('mask',6*shock-22*bow,-6*bow,-7*rest)
  q.size('skirt',1,1-.78*down,1)
  // The cloth gathers: every panel leans out and shortens so that its hem stays on the floor. So does the stole.
  const lean=38*smooth((t-.3)/.5)
  for(const [n,k,pitch,roll,length] of [['hem_front',.8,1,0,18.2],['hem_back',1,-1,0,18.2],['hem1',.3,0,-1,17.4],['hem3',.3,0,1,17.4],['stole',.95,1,0,19.4]]){
   const a=k*lean
   q.aim(n,pitch*a,0,roll*a)
   q.size(n,1,min(1,(q.at(n)[1]-.7)/(length*cos((a+7)*PI/180))),1)
  }
  const limp=[9.2,20.6,-8.8,14,10,-6]
  arms(q,blend(blend(open,[10,25.4,-7.4,28,8,-10],shock),limp,smooth((t-.5)/.6)),blend(blend(open,[10,25.8,-7.4,28,8,-10],shock),limp,smooth((t-.58)/.6)))
  eyes(q,calm+.6*hump(t,0,.9)-.36*rest)
  q.land(smooth((t-.6)/.3),'heart',['pan1','pan3'])
  // One pan reaches the floor and carries the end of the beam. The other one swings until it hangs still.
  const top=(q.at('pole',axle)[1]-hang)/cos(pitch*PI/180)
  let fit=.5
  for(let n=0;n<5;n++)fit=asin(clamp((top-hook*cos(fit))/arm))
  const fall=drop(clamp((t-.45)/.6)),clang=t>1.05?exp(-6*(t-1.05))*abs(sin(12*(t-1.05))):0,wild=9*sin(TAU*t/.6)*hold(t,.05,.2,.4,.6)
  q.turn('balance',0,0,wild-fit*180/PI*(fall-.16*clang))
  const sway=t>.4?exp(-1.9*(t-.4))*sin(7*(t-.4)):0
  q.aim('pan1',0,0,16*sway);q.aim('pan3',0,0,-14*sway*(1-smooth((t-.95)/.12)))
 }]
}
