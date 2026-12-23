import {TAU,clamp,smooth,hump,hold,shut,recoil,sides,drop,bounce} from '../kit.mjs'
import {poser,step} from '../joints.mjs'
import {brass,visor} from '../surfaces.mjs'
const {sin,cos,exp,abs,max,min,floor,PI}=Math

const leg=k=>['leg'+k,'shin'+k,'foot'+k]
// Keep both boots under the moved body. `at` shifts one boot: [x, lift, z, pitch].
function stand(q,at={}){
 for(const s of sides){
  const k=s+2,[dx=0,y=0,dz=0,pitch=0]=at[k]??[]
  q.move('leg'+k,0,-.01*dz*dz,.2*dz)
  q.plant(leg(k),[s*6.5+dx,y,1.5+dz],{pole:[0,0,-1],flat:[pitch,0,0]})
 }
}
// The seven pipes: place, bore and height above the wind chest. Two towers flank the gable.
const pipes=[[-11.4,4,17],[-7,3,13],[-3.5,3,11],[0,3,9],[3.5,3,11],[7,3,13],[11.4,4,17]]

// A mallet head is a felt drum 10.5 px above the grip. At a strike the stick leans in by 50 degrees and the
// edge of the drum meets the lip of the resting bell.
const lean=50*PI/180,strikes=[[.75,1],[1.35,-1],[1.95,1]]
const poses={
 rest:[14.5,17.5,-6.5,-6,0,-8],
 raised:[17.6,21.5,-5,-4,0,-38],
 struck:[4.5+2.5*cos(lean)+2*sin(lean)+10.5*sin(lean),33+2.5*sin(lean)-2*cos(lean)-10.5*cos(lean),-3.5,0,0,50],
 rebound:[17,24.4,-4.3,0,0,12]
}
const blend=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
// Arms are solved against the resting body, so the mallets keep their aim while the body moves.
// Each pose is [out, up, forward, pitch, yaw, lean toward the middle] for the right hand and mirrored for the left.
function arms(q,right,left=right){
 const f=poser(q.p)
 for(const [s,[x,y,z,pitch,yaw,roll]] of [[-1,right],[1,left]]){
  const k=s+2,chain=['arm'+k,'fore'+k,'mallet'+k]
  f.limb(chain,[s*x,y,z],{pole:[s,-.9,.5],flat:[pitch,s*yaw,s*roll]})
  for(const n of chain)(q.pose[n]??={}).rotation=[...f.pose[n].rotation]
 }
}
// Follow a list of [time, pose, ease] keys.
function path(t,keys){
 let n=1
 while(n<keys.length-1&&keys[n][0]<=t)n++
 const [a,from]=keys[n-1],[b,to,ease=smooth]=keys[n]
 return blend(from,to,ease(clamp((t-a)/(b-a))))
}
const blink=(q,u,...at)=>{for(const s of sides)q.size('eye'+(s+2),1,min(...at.map(a=>shut(u,a,4.8))),1)}
const squint=(q,k)=>{for(const s of sides)q.size('eye'+(s+2),1,k,1)}
const glance=(q,x,y=0)=>{for(const s of sides)q.move('eye'+(s+2),x,y,0)}

export default {
 id:'brass_carillon',action:'toll',
 story:'A walking pipe organ strikes its temple bell with alternating mallets. The ivory pipes rise in a travelling chord.',
 view:{span:66,center:25,yaw:.62,pitch:.15},size:{width:1.6,height:2.8},egg:['#2b243b','#e2a95a'],
 pace:20,
 review:{feet:{foot1:[-6.5,0,1.5],foot3:[6.5,0,1.5]},touching:[['mallet1','bell'],['mallet3','bell']]},
 build({j,b,beam}){
  // The case: a lacquered cabinet between a brass plinth and a cornice.
  j('heart',0,19,1,null)
  b('brass',0,13,1,22,2,14)
  b('lacquer',0,20,1,20,12,12)
  b('brass',0,27,1,22,2,14)
  // The console is the face: a gold frame, a dark music desk and the stops on both sides.
  b('gold',0,21.6,-5.1,14,8,1)
  b('visor',0,21.9,-5.5,12,7,1)
  for(const s of sides){
   j('eye'+(s+2),s*3.1,22.2,-6,'heart')
   b('jade',s*3.1,22.2,-6.1,2,3,1)
   j('brow'+(s+2),s*3.1,24.7,-6.2,'heart')
   b('gold',s*3.2,24.7,-6.4,4,1,1,-s*6)
   for(let n=0;n<3;n++){
    j('stop'+(s+2)+n,s*8.5,17.6+2.9*n,-5,'heart')
    b('knob',s*8.5,17.6+2.9*n,-5.4,2,2,2)
   }
  }
  // The keyboard is the lower jaw.
  j('jaw',0,16,-4.6)
  b('lacquer@plain',0,15.3,-7.4,14,1,5)
  b('keys',0,16.3,-7.2,12,1,4)
  b('sharps',0,17.2,-6.5,12,1,2)
  for(const s of sides)b('brass',s*6.9,16.8,-7.7,1,3,5)
  // The wind chest overhangs the case and holds the pipes.
  j('chest',0,28,5.9,'heart')
  b('lacquer@plain',0,29.5,5.9,28,3,5)
  for(const s of sides)b('gold',s*12.2,26.9,5.9,3,3,3,45)
  pipes.forEach(([x,w,h],i)=>{
   j('pipe'+i,x,31,5.9,'chest')
   b('pipe',x,28+(h+3)/2,5.9,w,h+3,w)
   b('gold',x,31+h,5.9,w+1,2,w+1)
   b('ink',x,31.8+h,5.9,w-1,1,w-1)
  })
  // The gable stands on two posts and shelters the bell.
  j('gable',0,28,2.5,'heart')
  for(const s of sides)b('brass',s*7,35,2,2,14,2)
  b('gold',0,40.6,2,13,1,1)
  b('brass',0,42.7,-2.3,2,2,11)
  for(const s of sides)b(s<0?'shingle@right':'shingle@left',s*4.9,43.2,-2.5,11,2,12,-s*24)
  b('gold',0,46.3,-2.5,3,1,13)
  b('prism',0,47.8,-7.4,2,2,2)
  b('gold',0,47.3,2.4,1,1,1)
  j('bell',0,41.7,-3.5,'gable')
  b('ink',0,40.5,-3.5,2,3,2)
  b('bellmetal',0,38,-3.5,5,2,5)
  b('bellmetal',0,35.5,-3.5,7,3,7)
  b('bellmetal',0,33,-3.5,9,2,9)
  j('clapper',0,37,-3.5,'bell')
  b('ink',0,31.6,-3.5,2,2,2)
  // Leather bellows breathe on the back.
  j('bellows',0,20.5,7,'heart')
  for(let n=0;n<5;n++)b(n%2?'leather@wide':'leather',0,20.5,7.5+n,n%2?15:13,n%2?11:9,1)
  b('lacquer',0,20.5,12.5,17,12,1)
  b('gold',0,23.4,13.4,5,1,1)
  for(const s of sides){
   const k=s+2,x=s*6.5
   j('leg'+k,x,15.5,1.5,'heart')
   b('brass',x,12,.2,4,8,4,0,-21)
   j('shin'+k,x,9,-1,'leg'+k)
   b('gold',x,8.9,-1.5,5,3,3)
   b('rod',x,6.1,.2,3,6,3,0,24)
   j('foot'+k,x,3.5,1.5,'shin'+k)
   b('ink',x,4.7,1.5,5,2,5)
   b('ivory',x,2.5,0,7,3,9)
   b('brass',x,.5,-.2,8,1,11)
   j('arm'+k,s*11.6,19.5,3,'heart')
   b('gold',s*11.2,19.5,3,3,5,5)
   beam('brass',[s*12.2,19,2.6],[s*14.5,13.6,-1.1],3)
   j('fore'+k,s*14.5,13.8,-1,'arm'+k)
   b('ink',s*14.5,13.8,-1,4,4,4)
   beam('rod',[s*14.5,13.8,-1],[s*14.5,17.3,-6.2],2)
   j('mallet'+k,s*14.5,17.5,-6.5,'fore'+k)
   b('gold',s*14.5,17.5,-6.5,3,3,3)
   b('haft',s*14.5,20.2,-6.5,2,11,2)
   b('gold',s*14.5,25.6,-6.5,3,1,3)
   b('felt',s*14.5,28,-6.5,5,4,5)
   b('gold',s*14.5,30.4,-6.5,3,1,3)
  }
 },
 paints:{
  brass,visor,
  // Lacquered wood: long grain, a gold inlay one pixel inside the edge and a lozenge in the middle.
  lacquer:['ink',({x,y,w,h,i,j,side,mark,ramps})=>{
   const c=ramps.ink
   if(mark!=='plain'&&side!=='top'&&side!=='bottom'&&w>9&&h>9){
    if(i===0||j===0)return c[y===0?5:y===h-1?1:3]
    if(i===1&&j===1)return ramps.gold[5]
    if(i===1||j===1)return ramps.gold[(x+y)%7===3?2:3]
    const a=abs(x-(w-1)/2)+abs(y-(h-1)/2)
    if(a>=2&&a<3)return ramps.gold[y<h/2?4:2]
   }
   const grain=(y*5+floor((x+y*2)/5)*3)%7
   return c[(y===0?1:0)+(grain<2?3:grain===4?1:2)]
  }],
  // Pewter and ivory pipes: a lit seam down the tube and a dark mouth with a lip near the foot.
  pipe:['ivory',({x,y,w,h,side,patch,ramps})=>{
   const c=ramps.ivory
   if(side==='top'||side==='bottom')return undefined
   const m=h-y
   if(side==='front'||side==='back'){
    if(m===7)return ramps.ink[x===0||x===w-1?3:0]
    if(m===8)return c[x===0||x===w-1?3:5]
    if(m===6)return c[x===0||x===w-1?2:4]
    if(m===11&&x>0&&x<w-1)return ramps.gold[3]
   }
   if(m===5)return ramps.bronze[x===w-1?2:3]
   const t=x===0?2:x===w-1?1:x===1?4:3
   return c[max(0,t+(patch%9===2?-1:patch%11===5?1:0))]
  }],
  keys:['ivory',({x,y,h,side,ramps})=>side==='top'?ramps.ivory[x%2?3:y===h-1?5:4]:side==='front'?ramps.ivory[x%2?1:3]:undefined],
  // Black keys in groups of two and three. The gaps between them are cut out.
  sharps:['ink',({x,y,w,side,ramps})=>{
   if(side==='left'||side==='right'||side==='bottom'||w!==12||!'.#.#..#.#.#.'.split('').map(c=>c==='#')[x])return '00000000'
   return ramps.ink[side==='top'?2+y:0]
  }],
  knob:['ivory',({x,y,side,ramps})=>side==='front'?ramps.ivory[[5,4,3,2][y*2+x]]:side==='top'?ramps.ivory[4]:ramps.gold[y?1:2]],
  // Cast bell metal: a bright shoulder, a band of worn letters and a dark edge under the lip.
  bellmetal:['gold',({x,y,w,h,i,side,patch,ramps})=>{
   const c=ramps.gold
   if(side==='top')return c[i&&y&&y<h-1?3:5]
   if(side==='bottom')return ramps.bronze[(x+y)%3?0:1]
   if(h===3&&y===1)return i===0?c[2]:x%2?c[1]:c[4]
   if(y===h-1)return h===2&&w===9?c[x%4===1?2:1]:c[2]
   return c[x===2?5:i===0?3:patch%5===0?3:4]
  }],
  // Slate shingles in staggered courses with a gold verge.
  shingle:['robe',({x,y,w,h,side,mark,ramps})=>{
   if(side!=='top')return side==='bottom'?ramps.bronze[(x+y)%4?1:2]:ramps.gold[y?2:x%5===2?5:4]
   const down=mark==='left'?x:w-1-x,row=floor(down/3),k=(y+(row%2)*2)%4
   if(y===0||y===h-1)return ramps.gold[y?3:2]
   return ramps.robe[down%3===2?k?1:0:k===0?1:down%3===0?(y*3+row)%5===0?5:4:3]
  }],
  leather:['copper',({x,y,w,h,side,mark,ramps})=>{
   const c=ramps.copper
   if(mark!=='wide')return c[(x*3+y)%5?0:1]
   if(side==='front'||side==='back')return c[(x+y)%3?1:2]
   return c[(x+y*2)%4===1?4:(x+y)%7===3?2:3]
  }],
  rod:['gold',({x,y,w,h,side,ramps})=>side==='top'||side==='bottom'?undefined:y%3===2?ramps.bronze[1]:ramps.gold[x===0?4:x===w-1?2:3]],
  haft:['bronze',({x,y,side,ramps})=>side==='top'||side==='bottom'?undefined:ramps.copper[(y+x)%4===0?1:x?2:3]],
  // Red felt with a stitched seam.
  felt:['copper',({x,y,w,h,side,patch})=>{
   if(side==='top'||side==='bottom')return (x+y)%3?'b0432f':'c75238'
   if(y===0)return x%3===1?'e07a55':'cf5c3f'
   if(y===h-1)return '7f2f2c'
   if(y===1&&x%2)return 'f0b36a'
   return patch%5===0?'963b33':patch%7===1?'c75238':'b0432f'
  }]
 },
 loose:{
  bell:{to:[0,33,-3.5],gravity:1,damp:1.2,limit:26,axis:'x',except:['toll']},
  clapper:{to:[0,31,-3.5],gravity:1,damp:1.6,limit:14}
 },
 clips:{
  idle:[4.8,(q,u,t)=>{
   // Two slow breaths of the bellows. It shifts its weight, looks aside and taps the time with one mallet.
   const breath=(1-cos(TAU*2*u))/2,shift=sin(TAU*u),look=hold(u,.14,.2,.38,.44),tap=hump(u,.56,.63)+hump(u,.66,.73)+hump(u,.76,.83)
   q.move('heart',.5*shift,-.5+.45*breath,0)
   q.turn('heart',.8*breath-.4,1.5*look,-1.1*shift)
   q.size('bellows',1,1,.82+.34*breath)
   pipes.forEach((_,i)=>q.move('pipe'+i,0,.9*max(0,sin(TAU*2*u-i*.62))**2,0))
   glance(q,-.7*look+.5*hold(u,.5,.54,.84,.9))
   for(const s of sides)q.move('brow'+(s+2),0,.3*look*(s<0?1:.2)+.25*breath,0)
   q.turn('jaw',-2*breath)
   blink(q,u,.06,.46,.5,.92)
   arms(q,blend(poses.rest,[14.5,18,-7,-6,0,-8],breath),blend(blend(poses.rest,[14.5,17.8,-6.6,-6,0,-8],breath),[15,19.2,-6.8,-24,0,-4],tap))
   stand(q)
  }],
  walk:[.8,(q,u)=>{
   // A heavy stomp. The body sways over the standing leg and the pipes hop late after every step.
   const beat=v=>((u-v)%1+1)%1,dip=bounce(beat(.05)<.5?beat(.05):beat(.05)-1,0,.24)+bounce(beat(.55)<.5?beat(.55):beat(.55)-1,0,.24)
   q.move('heart',1.2*sin(TAU*u),-.7-1.1*dip,0)
   q.turn('heart',-1.5+2*sin(TAU*2*u-.6),3*cos(TAU*u),-3*sin(TAU*u))
   q.size('bellows',1,1,1-.16*dip)
   pipes.forEach((_,i)=>{
    let y=0
    for(const at of [.08,.58]){const k=beat(at+.018*((i*3)%7));if(k<.34)y=max(y,(1.1+.17*((i*5)%7))*sin(PI*k/.34))}
    q.move('pipe'+i,0,y,0)
   })
   q.turn('jaw',-5*dip)
   const swing=cos(TAU*u),late=sin(TAU*2*u-1.6)
   arms(q,[14.6,17.8+.7*late,-6.5-2*swing,-8+7*swing,0,-9+3*late],[14.6,17.8+.7*late,-6.5+2*swing,-8-7*swing,0,-9+3*late])
   const pace={duty:.6,reach:4.8,lift:2.8,toe:15},a=step(u,{phase:0,...pace}),b=step(u,{phase:.5,...pace})
   stand(q,{3:[0,a.y,a.z,a.pitch],1:[0,b.y,b.z,b.pitch]})
  }],
  toll:[3,(q,u,t)=>{
   // It pulls out the stops, fills the bellows and strikes left, right, left. Every strike starts a chord.
   const {rest,raised,struck,rebound}=poses,half=blend(rest,raised,.55)
   arms(q,
    path(t,[[0,rest],[.35,rest],[.95,half],[1.15,raised],[1.35,struck,drop],[1.5,rebound,k=>1-(1-k)**2],[1.95,half],[2.75,rest],[3,rest]]),
    path(t,[[0,rest],[.55,raised],[.75,struck,drop],[.9,rebound,k=>1-(1-k)**2],[1.4,half],[1.75,raised],[1.95,struck,drop],[2.1,rebound,k=>1-(1-k)**2],[2.75,rest],[3,rest]]))
   const past=strikes.filter(([at])=>t>=at-1e-6),[at,s]=past.at(-1)??[0,0],since=t-at
   q.turn('bell',0,0,-s*15*exp(-.9*since)*sin(PI*since/.6)*(1-smooth((t-2.3)/.65)))
   const full=hold(t,.05,.6,2.2,2.8),jolt=s?exp(-9*since)*cos(16*since)*(1-smooth((t-2.4)/.4)):0
   q.move('heart',0,-.5+1.1*full-.9*jolt,0)
   q.turn('heart',2.4*full-1.6*jolt,0,-s*1.8*(s?exp(-5*since)*sin(PI*since/.6):0))
   q.size('bellows',1,1,.82+.42*hump(t,0,1.1)*(t<.55?1:0)+(t>=.55?.42*max(0,...strikes.map(([a])=>hump(t,a-.3,a+.3)),t<.75?1:0):0))
   pipes.forEach((_,i)=>q.move('pipe'+i,0,3*max(0,...strikes.map(([a,side])=>hump(t,a+.04*(side>0?6-i:i),a+.04*(side>0?6-i:i)+.44))),0))
   for(const side of sides)for(let n=0;n<3;n++)q.move('stop'+(side+2)+n,0,0,-1.5*hold(t,.08+.09*n+(side>0?.04:0),.2+.09*n+(side>0?.04:0),2.35+.08*n,2.5+.08*n))
   q.turn('jaw',-9*max(0,...strikes.map(([a])=>hump(t,a-.05,a+.5))))
   squint(q,1+.12*hold(t,.1,.3,.6,.7)-.6*max(0,...strikes.map(([a])=>hump(t,a-.12,a+.4))))
   for(const side of sides)q.move('brow'+(side+2),0,.6*full-.7*max(0,...strikes.map(([a])=>hump(t,a-.12,a+.4))),0)
   stand(q)
  }],
  hit:[.5,(q,u)=>{
   const k=recoil(u),shake=hump(u,0,.7)
   q.move('heart',.3*k,-.5-.8*k,1.7*k)
   q.turn('heart',6*k,3*k,-3*k)
   q.size('bellows',1,1,.82-.25*shake)
   pipes.forEach((_,i)=>q.move('pipe'+i,0,2.6*hump(u,.02+.05*((i*3)%5),.45+.09*((i*4)%6)),0))
   for(const side of sides)for(let n=0;n<3;n++)q.move('stop'+(side+2)+n,0,0,-1.2*hump(u,.05*n,.6+.08*n))
   q.turn('jaw',-12*shake)
   squint(q,1-.8*hump(u,-.15,.6))
   for(const s of sides)q.move('brow'+(s+2),0,-.7*shake,0)
   const out=[16.5,20.5,-6,10,0,-26]
   arms(q,blend(poses.rest,out,k),blend(poses.rest,out,.8*k))
   stand(q)
  }]
 },
 death:[2.4,'The knees buckle and the organ drops onto its own feet. The pipes sink into the chest, then it tips onto its side, the limbs go slack and the bell falls silent.',(q,u,t)=>{
  const buckle=drop(clamp((t-.15)/.45)),jolt=t>.6?exp(-7*(t-.6))*cos(18*(t-.6)):0,tip=t>1.05?drop(clamp((t-1.05)/.65)):0,crash=t>1.7?exp(-7*(t-1.7))*abs(cos(11*(t-1.7))):0
  const sway=hold(t,.62,.8,.9,1.1),slack=smooth((t-1.4)/.5)
  q.move('heart',0,-6*buckle,1.2*buckle)
  q.turn('heart',4*hump(t,0,.4)-2*buckle*(1-tip))
  q.size('bellows',1,1,1-.3*smooth((t-.5)/.4))
  pipes.forEach((_,i)=>q.move('pipe'+i,0,1.8*max(0,jolt)*(i%2?1:.4)-(.6+.35*((i*3)%5))*smooth((t-.6-.03*i)/.3),0))
  q.turn('jaw',-16*smooth((t-.55)/.3))
  squint(q,1-.9*smooth((t-1.75)/.4)-.5*hump(t,.5,.9))
  const fall=smooth((t-.2)/.6),low=[13,12,-9,-70,0,0]
  // Once it lies on its side, the upper mallet swings down in front of the face.
  const hang=t>1.5?1-exp(-7*(t-1.5))*cos(11*(t-1.5)):0
  arms(q,blend(blend(poses.rest,low,fall),[13.4,12,-9.4,-78,42,0],hang),blend(poses.rest,[12.6,13,-9.5,-62,0,0],fall))
  // The legs fold under the seat, tip over with the body and then relax.
  stand(q)
  for(const k of [1,3])for(const n of leg(k)){const r=q.pose[n].rotation;r.forEach((v,i)=>r[i]=v*(1-(k===3?.75:.5)*slack))}
  q.move('heart',15*tip)
  q.turn('heart',0,0,3.5*sway-(90-5*crash)*tip)
  q.land(smooth((t-.35)/.25))
 }]
}
