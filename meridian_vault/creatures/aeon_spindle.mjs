import {TAU,clamp,smooth,hump,hold,shut,recoil,sides,drop,poser} from '../kit.mjs'
import {brass,cloth,starmap,visor} from '../surfaces.mjs'
const {sin,cos,PI,exp,abs,hypot,atan2}=Math

// The hourglass turns about the X axis through its neck. Its corners sweep a radius of 13.1 px, so the yoke,
// the head and the ring all stay outside of that circle.
const C=22,ring={radius:17.5,z:8.5}
const flip=u=>180*(TAU*u-sin(TAU*u))/TAU
// Sand in each bulb: `top` rests on the neck, `low` lies on the cap, `neck` fills the funnel, `fall` is the stream.
// `level` is the share of the sand in bulb a, `up` is 1 while bulb a is above and 0 while bulb b is.
const parts=['top','low','neck','fall']
const amount=(level,up)=>({top:level*up,low:level*(1-up),neck:clamp(level*12)*up,fall:clamp((1-level)*40)*clamp((1-up)*4-3)})
const upright=angle=>clamp(.5+.9*cos(angle*PI/180))
function sand(q,up,level=.5){
 for(const [side,n] of [['a',amount(level,up)],['b',amount(1-level,1-up)]]){
  for(const k of ['top','low'])q.size(side+'_'+k,clamp(n[k]*20),n[k],clamp(n[k]*20))
  for(const k of ['neck','fall'])q.size(side+'_'+k,n[k],n[k],n[k])
 }
}
// The lids rest a little lowered, which gives the single eye its calm look.
function lids(q,open){q.move('lid_up',0,-3.2*(1-open),0);q.move('lid_low',0,2*(1-open),0)}
const look=(q,x,y)=>q.move('iris',1.6*x,.9*y,0)
const calm=.8

export default {
 id:'aeon_spindle',action:'invert',
 story:'The spindle inverts an ivory hourglass inside a revolving brass gimbal to reclaim the missing minute.',
 view:{span:58,center:24.5,yaw:.6,pitch:.12},size:{width:1.5,height:2.8},egg:['#34455b','#16c7aa'],
 review:{feet:{},touching:[['glass','heart']]},
 build({j,b,beam}){
  // The yoke: a crossbar, two graduated posts and a bearing at the end of each.
  j('heart',0,C,0,null)
  b('brass',0,C+15.2,0,24,3,5)
  b('gold',0,C+15.2,-2.6,15,1,1)
  for(const s of sides){
   b('post',s*11.5,C+7.5,0,3,14,4)
   b('sky',s*12.6,C+16.8,0,6,4,8,-s*20)
   b('gold',s*13.3,C+18.8,0,4,1,6,-s*20)
   b('brass',s*11.7,C,0,5,8,6)
   b('inlay',s*11.7,C,0,4,6,8)
   b('gold',s*11.6,C-4.6,0,3,2,3)
   // A bracket holds the ring in a brass gate behind each shoulder.
   b('bronze',s*12.2,C+12.3,4,2,2,5)
   b('inlay',s*12.4,C+12.4,ring.z,5,5,5,45)
  }
  for(const s of sides){
   // The handwheels drive the hourglass.
   j('crank'+(s+2),s*15,C,0,'heart')
   b('bronze',s*15.1,C,0,2,4,4)
   b('ivory',s*14.8,C,0,1,10,2)
   b('ivory',s*15.2,C,0,1,2,10)
   for(const [y,z] of [[5,0],[-5,0],[0,5],[0,-5]])b('gold',s*15.7,C+y,z,2,2,2,0,45)
   // Two ribbons hang from the bearings.
   j('tail'+(s+2),s*11.7,C-4.4,.6,'heart')
   b('ribbon@plain',s*11.7,C-7.6,.6,4,7,1)
   j('tailtip'+(s+2),s*11.7,C-10.8,.6,'tail'+(s+2))
   b('ribbon',s*11.7,C-13.9,.6,5,7,1)
  }
  // The head is a small observatory with one eye.
  j('mask',0,C+17,.5,'heart')
  b('sky',0,C+18.2,-.5,10,8,8)
  b('visor',0,C+18.2,-4.7,8,6,1)
  b('gold',0,C+22.4,-.4,8,1,6)
  b('brass',0,C+23.2,-.4,4,2,4)
  b('prism',0,C+24.9,-.4,2,3,2,0,0,45)
  for(const s of sides)b('gold',s*5.2,C+18.4,-.5,1,4,4,0,45)
  j('iris',0,C+18,-5,'mask')
  b('iris',0,C+18,-5.1,4,4,1)
  j('lid_up',0,C+21,-5,'mask')
  b('lid',0,C+21.6,-6.1,8,2,1)
  j('lid_low',0,C+15,-5,'mask')
  b('lid',0,C+14.7,-6.1,8,2,1)
  // The ring: twelve graduated bars, joined by knuckles. A sun and a gem mark opposite hours.
  j('gimbal',0,C,ring.z,'heart')
  const at=(i,r=ring.radius)=>[r*sin(TAU*i/12),C+r*cos(TAU*i/12),ring.z]
  for(let i=0;i<12;i++){
   const p=at(i),n=at(i+1),mid=p.map((v,k)=>(v+n[k])/2),angle=atan2(-(n[0]-p[0]),n[1]-p[1])*180/PI
   b('hoop',...mid,2,8,2,angle)
   if(i%6)b(i%3?'gold':'ivory',...p,3,3,3,-30*i)
   else b(i?'jade':'gold',...p,4,4,4,-30*i)
  }
  // The hourglass: two caps on four ivory columns, two glass bulbs and a gold collar on the axle.
  j('glass',0,C,0,'heart')
  b('bronze',0,C,0,20,2,2)
  b('gold',0,C,0,5,3,5)
  for(const s of sides)for(const a of sides)b('ivory',s*4.9,C,a*4.9,1,18,1)
  for(const k of sides){
   b('dial',0,C+k*10,0,12,2,12)
   b('gold',0,C+k*10,0,11,1,11,0,0,45)
   b('dial@boss',0,C+k*11.5,0,6,1,6)
   b('bulb',0,C+k*6,0,8,6,8)
   b('bulb@neck',0,C+k*2.3,0,4,2,4)
  }
  for(const [n,k] of [['a',1],['b',-1]]){
   j(n+'_top',0,C+k*3.4,0,'glass');b('sand',0,C+k*5.9,0,6,5,6)
   j(n+'_low',0,C+k*8.9,0,'glass');b('sand',0,C+k*6.2,0,5,5,5)
   j(n+'_neck',0,C+k*2,0,'glass');b('sand',0,C+k*2.7,0,2,2,2)
   j(n+'_fall',0,C+k*1,0,'glass');b('sand',0,C+k*4.5,0,1,7,1)
  }
 },
 paints:{
  brass,visor,sky:starmap('gold'),ribbon:cloth('robe','gold'),
  // Graduated posts: a dark inlay between brass edges with a gold hour mark at every third pixel.
  post:['bronze',({x,y,w,h,side,patch,ramps})=>{
   if(side==='top'||side==='bottom')return undefined
   if(x===0||x===w-1)return ramps.bronze[y===0?5:x?2:4]
   if(y<2||y>h-3)return ramps.gold[y%2?2:4]
   return y%3===1?ramps.gold[x===1?4:3]:ramps.robe[patch%5===0?2:1]
  }],
  // Navy enamel set in a gold rim with one ivory point, for the bearings and the gates of the ring.
  inlay:['gold',({x,y,w,h,i,j,side,patch,ramps})=>{
   if(!i||!j)return ramps.gold[y===0||x===0?4:patch%5===0?1:2]
   const cx=x===(w>>1)||w%2===0&&x===(w>>1)-1,cy=y===(h>>1)||h%2===0&&y===(h>>1)-1
   return cx&&cy?ramps.ivory[x+y===((w-1)>>1)+((h-1)>>1)?5:3]:cx||cy?ramps.robe[4]:ramps.robe[patch%3?2:1]
  }],
  // Fine ticks run along the ring, with a long ivory mark in the middle of each bar.
  hoop:['bronze',({x,y,w,h,side,ramps})=>{
   if(side==='top'||side==='bottom')return undefined
   if(y===3||y===4)return ramps.ivory[x?3:5]
   return y%2?ramps.gold[x?2:3]:ramps.bronze[x?1:2]
  }],
  // Caps: worn brass with ivory hour marks around the rim. The boss carries a small jade cross.
  dial:['gold',({x,y,w,h,i,j,side,mark,patch,ramps})=>{
   if(mark==='boss'){
    if(side!=='top'&&side!=='bottom')return ramps.gold[x%2?4:2]
    if(!i||!j)return ramps.gold[y?2:4]
    return i===2&&j===2?ramps.jade[3]:i===2||j===2?ramps.robe[2]:ramps.robe[1]
   }
   if(side!=='top'&&side!=='bottom')return y?ramps.bronze[x%3===1?4:2]:ramps.gold[x%3===1?5:3]
   if(!i||!j)return ramps.gold[y===0||x===0?4:2]
   if(i===1&&j>3||j===1&&i>3||i===2&&j===2)return ramps.ivory[4]
   return ramps.bronze[patch%7===1?4:patch%5===0?2:3]
  }],
  // Clear glass: only the edges and a few slanted reflections are drawn, the rest is cut out.
  bulb:['robe',({x,y,w,h,i,j,side,mark,ramps})=>{
   const c=ramps.robe
   if(side==='top'||side==='bottom')return !i||!j?c[(x+y)%3?4:3]:'00000000'
   if(!i||!j)return y===0||x===0?c[5]:c[(x+y)%4?4:3]
   if(mark==='neck')return '00000000'
   if(x+y===3)return ramps.ivory[5]
   if(x===3&&y===1||x===w-2&&y===h-2)return c[5]
   return '00000000'
  }],
  // Glowing grains, brighter on the surface.
  sand:['jade',({x,y,w,h,side,patch,ramps})=>{
   const c=ramps.jade
   if(side==='top'||side==='bottom')return c[(x*3+y*5)%7<2?5:(x+y)%3?4:3]
   return c[(x*5+y*3)%7===0?5:(x*3+y*7)%5===0?2:y%3?3:4]
  }],
  // A round iris with a dark pupil and one spark of light.
  iris:['jade',({x,y,w,h,i,j,side,ramps})=>{
   if(!i&&!j)return '00000000'
   if(side!=='front')return ramps.jade[1+(x+y)%2]
   if(i===1&&j===1)return x===1&&y===1?ramps.star[5]:ramps.ink[0]
   return ramps.jade[y===0?4:y===3?2:3]
  }],
  lid:['bronze',({x,y,w,h,side,ramps})=>side==='front'?y===0?ramps.gold[x%4===1?5:4]:ramps.gold[x%4===2?1:2]:undefined]
 },
 loose:{
  tail1:{to:[-11.7,C-10.8,.6],stiff:26,gravity:.35,damp:3.2,air:1.3,limit:26,except:['death']},
  tail3:{to:[11.7,C-10.8,.6],stiff:26,gravity:.35,damp:3.2,air:1.3,limit:26,except:['death']},
  tailtip1:{to:[-11.7,C-17.4,.6],stiff:20,gravity:.35,damp:2.6,air:1.5,limit:26,except:['death']},
  tailtip3:{to:[11.7,C-17.4,.6],stiff:20,gravity:.35,damp:2.6,air:1.5,limit:26,except:['death']}
 },
 clips:{
  idle:[4.8,(q,u)=>{
   // It drifts like something that has all the time in the world, watches the sand run and looks up again.
   const a=TAU*u,down=hold(u,.1,.2,.42,.52),aside=hold(u,.6,.67,.8,.88)
   q.move('heart',.6*sin(a+1),1.1*sin(a*2),.4*cos(a))
   q.turn('heart',1.4*sin(a*2+.8),3*sin(a),1.6*sin(a+.6))
   q.turn('mask',-9*down+1.5*sin(a*2-.5),10*aside-3*sin(a),-4*aside)
   look(q,-.8*aside,-.9*down+.2*aside)
   lids(q,(calm-.14*down+.12*aside)*shut(u,.06,4.8)*shut(u,.55,4.8)*shut(u,.91,4.8))
   sand(q,1)
  }],
  walk:[1.5,(q,u)=>{
   // It leans into the drift and pulls itself along with a slow surge.
   const a=TAU*u
   q.move('heart',0,1.2*sin(a),-.9*cos(a))
   q.turn('heart',-9+2.6*sin(a+.9),0,2*sin(a+.3))
   q.turn('mask',7-2.2*sin(a+.5),0,-1.6*sin(a+.3))
   look(q,0,.2);lids(q,calm+.06)
   sand(q,1)
  }],
  invert:[1.6,(q,u)=>{
   // The handwheels bite, the hourglass goes over and the whole yoke answers its weight.
   const turned=flip(u),ready=hump(u,0,.34),swing=hump(u,.24,.78),land=hump(u,.72,1)
   q.turn('glass',turned)
   for(const s of sides)q.turn('crank'+(s+2),2*turned)
   q.move('heart',0,-1.1*ready+2.4*swing-.9*land,.8*swing)
   q.turn('heart',-3.5*ready+6*swing-3*land)
   q.turn('mask',-7*ready-5*swing+7*land)
   look(q,0,-.9*ready-.4*swing+.5*land)
   lids(q,(calm+.2*hold(u,.05,.2,.7,.85))*shut(u,.9,1.6))
   sand(q,upright(turned))
  }],
  hit:[.5,(q,u)=>{
   const k=recoil(u)
   q.move('heart',.5*k,.8*k,2.6*k)
   q.turn('heart',9*k,5*k,-5*k)
   q.turn('mask',7*k,-8*k,6*k)
   lids(q,calm*(1-.95*hump(u,-.2,.75)))
   sand(q,1)
  }]
 },
 death:[2.4,'The spindle wobbles wider like a dying top, sinks onto its ring and falls on its back. The ring rattles flat like a dropped coin and the eye closes.',(q,u,t)=>{
  const wide=17*smooth(t/.95),turn=TAU*(.95*t+.42*t*t),fall=drop((t-1)/.52),after=t>1.52?t-1.52:0
  const rattle=after?9*exp(-4.2*after)*(1-smooth((t-2)/.36)):0,spin=TAU*(2.1*after+1.6*after*after)
  q.turn('heart',wide*sin(turn)*(1-fall)+90*fall-rattle*abs(cos(spin)),0,wide*(1-cos(turn))*.6*(1-fall)+rattle*sin(spin))
  q.move('heart',0,1.6*hump(t,0,.5),-4*fall)
  q.turn('mask',8*hump(t,0,.6)-9*smooth((t-1.5)/.4),0,-10*sin(turn)*hump(t,.1,1.3))
  look(q,.9*sin(turn*1.3)*hump(t,.1,1.4),.5*hump(t,.9,1.5)-.9*smooth((t-1.5)/.3))
  lids(q,1+.18*hump(t,.05,1.1)-calm*smooth((t-1.55)/.5))
  for(const s of sides){
   q.turn('crank'+(s+2),-120*smooth(t/1.4)+30*smooth(t/1.4))
   const limp=smooth((t-1.15)/.5),swing=12*sin(turn+.8)*(1-fall)*smooth(t/.4)
   q.turn('tail'+(s+2),swing-17*limp,0,.6*swing);q.turn('tailtip'+(s+2),swing-13*limp)
  }
  q.land(smooth((t-.4)/.45))
 }],
 // Pictures have no clock to read, so they show the glass half drained. `turned` is the pose after a flip.
 preview(clip,t){
  const q=poser()
  sand(q,clip==='turned'?0:clip==='invert'?upright(flip(clamp(t/1.6))):1)
  return q.pose
 },
 // In the game the sand follows the real angle of the glass: whatever is above runs into whatever is below.
 wire({client,states,clips}){
  const {initialize,pre_animation}=client.scripts
  initialize.push('v.sand = 0.5;','v.flow = 1.0;')
  states.death.on_entry.push('v.flow = 0.0;')
  pre_animation.push('v.sand_up = math.clamp(0.5 + 0.9 * math.cos(v.flip_angle), 0.0, 1.0);',
   'v.sand = math.clamp(v.sand - v.flow * q.delta_time * 0.15 * math.cos(v.flip_angle), 0.0, 1.0);')
  for(const [side,level,up,down] of [['a','v.sand','v.sand_up','(1.0 - v.sand_up)'],['b','(1.0 - v.sand)','(1.0 - v.sand_up)','v.sand_up']]){
   const wide=v=>'math.min(1.0, 20.0 * '+v+')',top=level+' * '+up,low=level+' * '+down
   const neck='math.min(1.0, 12.0 * '+level+') * '+up
   // The stream falls into the lower bulb while the other one still holds sand.
   const rest=side==='a'?'(1.0 - v.sand)':'v.sand',fall='v.flow * math.min(1.0, 40.0 * '+rest+') * math.clamp(4.0 * '+down+' - 3.0, 0.0, 1.0)'
   for(const clip of Object.values(clips)){
    clip.bones[side+'_top']={scale:{'0.00':[wide(top),top,wide(top)]}}
    clip.bones[side+'_low']={scale:{'0.00':[wide(low),low,wide(low)]}}
    clip.bones[side+'_neck']={scale:{'0.00':[neck,neck,neck]}}
    clip.bones[side+'_fall']={scale:{'0.00':[fall,fall,fall]}}
   }
  }
 }
}
