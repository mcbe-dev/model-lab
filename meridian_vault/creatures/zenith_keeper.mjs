import {TAU,clamp,smooth,hump,hold,shut,recoil,sides} from '../kit.mjs'
import {angles,frame,mix,sub,lowest} from '../joints.mjs'
import {cloth,visor,starmap,brass} from '../surfaces.mjs'
const {sin,cos,PI,abs,exp,min,max,hypot}=Math
const sky=starmap('gold')

const ease=(t,a,b)=>smooth((t-a)/(b-a))
// The world angles of a rotation in the order `flat` takes them.
const level=m=>{const [p,y,r]=angles(m);return [-p,y,-r]}
const blink=(q,u,...at)=>q.size('eye',1,min(...at.map(a=>shut(u,a,4.8))),1)

// Carry a wrist from wherever the relaxed arm left it to a goal.
function reach(q,s,w,goal,{flat=[0,0,0],pole=[s*.9,-.6,.5]}={}){
 if(w<=0)return
 const n=s+2,hand='hand'+n,now=q.at(hand),turn=level(frame(q.p,q.pose,hand).m)
 q.limb(['arm'+n,'fore'+n,hand],sub(mix(now,goal,w),[0,0,2.4*sin(PI*w)]),{flat:mix(turn,flat,w),pole:mix([s*.7,0,.4],pole,w)})
}
// The left hand closes around the grip of the staff, wherever the staff is and however it leans.
// The knuckles stay along the shaft and the palm turns to the elbow, so the wrist never folds sharply.
const palm=[23.9,25,-4.4]
function grip(q,w){
 if(w<=0)return
 const unit=v=>v.map(n=>n/hypot(...v)),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d]
 const spot=q.at('staff',palm),shaft=unit(sub(q.at('staff',[27,45,-4]),q.at('staff',[27,25,-4]))),from=sub(spot,sub(q.at('arm3'),[-3,9,0]))
 const k=from.reduce((n,v,i)=>n+v*shaft[i],0),down=unit(from.map((v,i)=>v-k*shaft[i])),y=down.map(v=>-v),z=cross(shaft,y)
 const hand=[0,1,2].map(i=>[shaft[i],y[i],z[i]]),shutting=ease(w,.75,1)
 reach(q,1,w,sub(spot,down.map(v=>3.3*v)),{flat:level(hand),pole:[.5,-1,.4]})
 q.turn('finger3',-14*w*(1-shutting)+88*shutting)
}
// The pauldrons ride on the upper arms: a raised arm lifts its plate instead of cutting through it.
function shrug(q){
 for(const s of sides){
  const n=s+2,m=frame(q.p,q.pose,'heart').m,v=sub(q.at('fore'+n),q.at('arm'+n))
  const [x,y,z]=[0,1,2].map(i=>m[0][i]*v[0]+m[1][i]*v[1]+m[2][i]*v[2])
  const out=Math.atan2(s*x,hypot(y,z))*180/PI-6,front=Math.atan2(-z,-y)*180/PI
  q.turn('guard'+n,.55*min(80,max(-30,front)),0,s*(.75*max(0,out)+.12*abs(front)))
  q.move('guard'+n,s*(.6+.022*max(0,out)+.016*abs(front)),.022*max(0,out)+.016*abs(front),0)
 }
}
// The panels of the robe swing away from the body.
function flare(q,k){
 q.turn('front',k);q.turn('back',-k)
 for(const s of sides){q.turn('flap'+(s+2),.8*k,0,s*.45*k);q.turn('side'+(s+2),0,0,s*k)}
}
// The relaxed arms hang with bent elbows and half-closed hands.
function relax(q,a=0){
 for(const s of sides){
  const n=s+2
  q.turn('arm'+n,1.5*sin(a+s),0,s*(2+1.1*sin(2*a-1.4)))
  q.turn('fore'+n,9+2*sin(a+1+s))
  q.turn('finger'+n,12+3*sin(a+s))
 }
}

const keeper={
 id:'zenith_keeper',action:'calibrate',
 story:'An independent astrolabe floats beside the keeper and channels its attacks.',
 view:{span:78,center:27},size:{width:1.5,height:3},egg:['#292338','#e2a95a'],
 review:{touching:[['hand3','staff'],['finger3','staff']]},
 build({j,b,beam}){
  // The trunk: an ink case behind a star chart, framed by a gorget, a belt and two ivory bands.
  j('heart',0,26,0,null)
  b('ink',0,27,0,13,13,9)
  b('chart',0,27.3,-4.9,11,11,2)
  b('chart@back',0,27,4.9,10,10,2)
  b('brass',0,33.6,.3,15,3,11)
  b('gold',0,20.2,0,14,3,10)
  b('brass@buckle',0,20.2,-5.4,5,4,2)
  b('ink',0,35,0,6,3,6)
  for(const s of sides){
   b('brass@rib',s*6.6,27,-2.3,2,10,6)
   b('stole',s*6.2,27.4,-6.7,3,13,1,-s*15)
  }
  // The gem that fires the beams.
  b('gold',0,26,-6.2,7,7,2,45)
  b('jade',0,26,-7.3,5,5,1,45)
  b('star',0,26,-8.25,3,3,1,45)
  // The robe: six loose panels over a dark lining.
  j('skirt',0,19.4,0)
  b('cloth@plain',0,12.6,0,10,13,7)
  j('front',0,19.2,-4.6)
  b('tabard',0,11.6,-5.3,7,16,1)
  j('back',0,19.2,4.6)
  b('chart@cape',0,11.6,5.5,11,16,1,0,-6)
  for(const s of sides){
   j('flap'+(s+2),s*5,19.2,-3.8)
   b('cloth@flap',s*6.5,11.9,-4,6,15,1,s*4,0,-s*24)
   j('side'+(s+2),s*6.6,19.2,1)
   b('cloth@side',s*7.9,12,1.2,1,14,7,s*9)
  }
  for(const s of sides){
   const n=s+2,roll=-s*14,r=roll*PI/180
   // Boxes of the pauldron share one tilt.
   const lean=(y,x=0)=>[s*13.2+x*cos(r)-y*sin(r),33+x*sin(r)+y*cos(r)]
   j('guard'+n,s*9,33.5,0)
   b('shell',...lean(0),-.6,11,6,10,roll)
   b('gold',...lean(-2.7),-.6,12,2,11,roll)
   b('gold@fin',...lean(3.6),-.6,3,2,8,roll)
   j('arm'+n,s*11.6,31,0)
   b('cloth@sleeve',s*12.6,26.2,0,5,10,5,s*7)
   j('fore'+n,s*13.3,21.4,0,'arm'+n)
   b('gold',s*13.4,20.8,0,7,3,7)
   b('brass@fore',s*13.6,15.6,-.2,6,9,6)
   b('enamel',s*13.6,15.9,-3.4,4,6,1)
   b('gold',s*13.6,11.6,-.2,7,2,7)
   j('hand'+n,s*13.7,10.8,-.2,'fore'+n)
   b('ivory@palm',s*13.7,8.7,-.3,5,4,4)
   b('ivory@thumb',s*10.5,8.1,-1.2,2,4,2,-s*14)
   j('finger'+n,s*13.7,7,-.3,'hand'+n)
   for(const i of [-1,1])b('ivory@finger',s*13.7+i*1.3,5+i*s*.2,-.4,2,4,2)
  }
  // A hood with a dark plate, one star for an eye and the horns of the moon for a crown.
  j('mask',0,35.5,0)
  b('cloth@hood',0,40.2,.4,11,11,10)
  b('visor',0,39.7,-4.9,9,9,2)
  for(const s of sides)b('brass@cheek',s*5.3,38.9,-5,2,10,3)
  b('gold',0,45.6,.2,13,3,11)
  b('gold',0,46.9,-5.4,5,5,2)
  b('jade',0,47,-6.7,3,3,1,45)
  for(const s of sides){
   beam('gold',[s*5.4,45.4,.4],[s*8.8,49.2,.2],3)
   beam('ivory',[s*8.4,48.4,.2],[s*8.6,53.4,-.7],2)
  }
  j('eye',0,39.7,-6.2,'mask')
  b('teal',0,39.7,-6.3,1,7,1)
  b('teal',0,39.7,-6.65,5,1,1)
  b('jade',0,39.7,-7,3,3,1,45)
  b('star',0,39.7,-7.4,1,1,1)
  // The sky dial turns on a bracket behind the shoulders. Its worlds keep uneven distances.
  j('mount',0,32,6)
  b('brass',0,31.4,6.5,3,5,2)
  b('gold',0,35.4,8.1,4,4,3)
  j('orrery',0,35,9.5,'mount')
  const round=(deg,r)=>[r*sin(deg*PI/180),35+r*cos(deg*PI/180)]
  for(let i=0;i<12;i++)b('arc',...round(i*30+15,17),i%2?9.3:9.7,9,2,2,-i*30-15)
  for(const deg of [0,130,205])b('bronze',...round(deg,9.5),9.6,1,13,1,-deg)
  b('sun',...round(0,17),9.4,6,6,3)
  b('moon',...round(130,17),9.5,4,4,4,-130)
  b('world',...round(205,17),9.5,3,3,3,-205)
  b('copper',...round(285,17),9.5,3,3,3,-285)
  // The staff: a wired shaft with a leather grip, a gold foot and an astrolabe in an ivory cradle.
  j('staff',27,25,-4,null)
  b('wood',27,22,-4,2,36,2)
  b('gold',27,5.8,-4,4,3,4)
  b('ivory@tip',27,3.4,-4,2,3,2)
  b('gold',27,13,-4,3,2,3)
  b('gold',27,19.4,-4,4,2,4)
  b('grip',27,25,-4,3,9,3)
  b('gold',27,30.6,-4,4,2,4)
  b('gold',27,39.4,-4,4,3,4)
  for(const s of sides)beam('ivory',[27+s*1.4,39.8,-4],[27+s*7.4,45.4,-4],2)
  for(let i=0;i<8;i++){
   const a=i*PI/4
   b('arc@rim',27+6.6*sin(a),48+6.6*cos(a),i%2?-3.8:-4.2,6,2,3,-i*45)
  }
  b('dial',27,48,-3.7,10,10,1)
  b('gold',27,56,-4,3,3,2)
  b('bronze',27,58,-4,1,2,1)
  j('rule',27,48,-5,'staff')
  b('ivory@rule',27,48,-5.2,10,1,1)
  b('jade',27,48,-5.9,3,3,2,45)
  b('star',27,48,-6.9,1,1,1)
 },
 paints:{
  cloth:cloth('robe','gold'),visor,brass,
  chart:[sky[0],f=>f.w===1?f.ramps.gold[f.y%5===2?3:2]:sky[1](f)],
  // Worn ivory with a gold rim. One enamel band runs around it and opens for a lozenge in the middle.
  shell:['ivory',({x,y,w,h,i,j,side,patch,ramps})=>{
   if(side==='bottom')return ramps.bronze[patch%3?1:0]
   if(i===0||j===0)return ramps.gold[y===0||x===0?4:2]
   const X=abs(x-(w-1)/2),Y=abs(y-(h-1)/2),glaze=ramps.ivory[patch%7===1?5:patch%5===0?3:4]
   if(side==='top'){
    if(X>=1.5&&X<3)return patch%6===2?'2f8f8c':'168585'
    return glaze
   }
   if(X+Y<1.6)return ramps.gold[X+Y<1?5:3]
   if(X+Y<2.6)return glaze
   return Y<1?(patch%6===2?'2f8f8c':y<h/2?'168585':'13585d'):glaze
  }],
  // Pale bands with a woven middle and a cut fringe.
  stole:['ivory',({x,y,w,h,side,patch,ramps})=>{
   if(side!=='front'&&side!=='back')return ramps.ivory[2]
   if(y===h-1)return x%2?ramps.ivory[2]:'00000000'
   if(y===h-2||y===0)return ramps.gold[3]
   if(x===1)return y%4===2?'168585':y%4===0?'a37643':ramps.ivory[3]
   return ramps.ivory[patch%5===0?3:4]
  }],
  // The front panel shows the path from a star to its orbit and ends in a point.
  tabard:['robe',({x,y,w,h,side,patch,ramps})=>{
   if(side!=='front'&&side!=='back')return ramps.gold[y%5===2?3:2]
   const X=abs(x-(w-1)/2),end=h-1-y
   if(X>1.5*end+1)return '00000000'
   if(X===3||X>1.5*(end-1)+1)return ramps.gold[y%4===1?4:3]
   if(side==='front'){
    const ring=X+abs(y-9)
    if(ring===2)return ramps.jade[2]
    if(!X&&(y===9||y===3))return ramps.jade[4]
    if(X+abs(y-3)===1)return ramps.teal[3]
    if(!X&&(y===5||y===6||y===12))return ramps.teal[2]
   }
   return ramps.robe[patch%7===1?3:patch%5===0?1:2]
  }],
  // A graduated ring: a dark tick every third pixel under a bright rim.
  arc:['gold',({x,y,w,side,ramps})=>{
   if(side==='top')return ramps.gold[x%3===1?5:4]
   if(side==='bottom')return ramps.gold[x%3===1?2:1]
   if(side==='left'||side==='right')return ramps.gold[2]
   return x%3===1?ramps.ink[y?1:3]:ramps.gold[y?2:4]
  }],
  // Dark wood wound with one gold wire.
  wood:['bronze',({x,y,side,patch,ramps})=>{
   if(side==='top'||side==='bottom')return undefined
   const turn=['front','left','back','right'].indexOf(side)
   if((y+turn*2+x)%9===0)return ramps.gold[4]
   return ramps.bronze[(x?1:2)+(patch%5===0?1:0)]
  }],
  grip:['ink',({x,y,side,ramps})=>side==='top'||side==='bottom'?undefined:ramps.ink[(x+y)%3===0?4:(x+y)%3===1?3:2]],
  // The plate of the astrolabe: a scale of hours around a small sky.
  dial:['robe',({x,y,w,h,side,ramps})=>{
   if(side!=='front'&&side!=='back')return ramps.gold[2]
   const X=x-(w-1)/2,Y=y-(h-1)/2,r=hypot(X,Y)
   if(r>3.9)return (x+y)%2?ramps.ivory[4]:ramps.ivory[2]
   if(r>3.1)return ramps.ink[2]
   if((x*7+y*5)%11===3)return ramps.ivory[5]
   return ramps.robe[Y<X?2:3]
  }],
  // The worlds on the dial.
  sun:['gold',({x,y,w,h,i,j,side,ramps})=>{
   if(side!=='front'&&side!=='back')return ramps.gold[(x+y)%2?3:4]
   if(i+j===0)return ramps.gold[1]
   if(i>1&&j>1)return ramps.star[5]
   return i>0&&j>0?ramps.gold[5]:ramps.gold[(x+y)%2?4:2]
  }],
  moon:['ivory',({x,y,side,ramps})=>side==='bottom'?ramps.ink[(x+y)%3?2:3]:x+y<2?ramps.ink[3]:ramps.ivory[x+y===3?5:x*y===6?3:4]],
  world:['teal',({x,y,side})=>side==='bottom'?'13585d':(x+2*y)%5<2?'d5c8a0':(x+y)%2?'1f8f8f':'168585']
 },
 loose:{
  front:{to:[0,4,-5.3],stiff:62,damp:7,air:1,limit:34,axis:'x',except:['death']},
  back:{to:[0,4,6.3],stiff:48,damp:6,air:1.1,limit:36,axis:'x',except:['death']},
  flap1:{to:[-7,4.5,-4],stiff:58,damp:7,air:1,limit:30,except:['death']},
  flap3:{to:[7,4.5,-4],stiff:58,damp:7,air:1,limit:30,except:['death']},
  side1:{to:[-9,5,1.2],stiff:54,damp:6.5,air:.9,limit:32,except:['death']},
  side3:{to:[9,5,1.2],stiff:54,damp:6.5,air:.9,limit:32,except:['death']}
 },
 clips:{
  idle:[4.8,(q,u)=>{
   // It looks up at its astrolabe, then weighs a little starlight in its open hand.
   const a=TAU*u,gaze=hold(u,.1,.19,.37,.46),weigh=hold(u,.5,.64,.83,.97)
   q.move('heart',.35*sin(a+.9),.8*sin(a),0)
   q.turn('heart',.9*sin(2*a-.7)+1.2*weigh,-3.5*gaze+3*weigh,.7*sin(a+.4))
   q.turn('mask',4*gaze-11*weigh-.9*sin(2*a-.7),-19*gaze+13*weigh,-3*gaze)
   q.move('eye',1.1*hold(u,.08,.13,.36,.41)-.9*hold(u,.48,.54,.82,.89),.5*gaze-.8*weigh,0)
   q.turn('mount',1.1*sin(a-1.2),0,.8*sin(a-.6))
   blink(q,u,.05,.44,.52,.92)
   relax(q,a)
   q.turn('arm1',20*weigh,-8*weigh,-3*weigh)
   q.turn('fore1',58*weigh)
   q.turn('finger1',22*weigh+6*hump(u,.68,.78))
  }],
  walk:[3,(q,u)=>{
   // It glides: the trunk leans into the way, the head stays level and arms, robe and dial trail behind.
   const a=TAU*u
   q.move('heart',.5*sin(a),.4*sin(2*a+.5),0)
   q.turn('heart',-7+.7*sin(2*a),2.4*sin(a),1.7*sin(a-.6))
   q.turn('mask',5.5-.6*sin(2*a),-2*sin(a),-1.4*sin(a-.6))
   q.turn('mount',-2.5+1.2*sin(2*a-1),0,-1.5*sin(a-1.2))
   blink(q,u,.3,.8)
   for(const s of sides){
    const n=s+2
    q.turn('arm'+n,-13+5*s*sin(a-.4),0,s*(4+1.5*sin(2*a-1)))
    q.turn('fore'+n,20+5*s*sin(a-1))
    q.turn('finger'+n,14+4*sin(a+s))
   }
  }],
  calibrate:[3,(q,u,t)=>{
   // Both hands take an unseen wheel and pull it round twice. The dial behind the shoulders turns with them.
   const up=hold(t,.05,.6,2.25,2.9),let_go=hump(t,1.2,1.58),check=hold(t,2.05,2.3,2.5,2.9)
   const pull=32-64*ease(t,.62,1.24)+64*ease(t,1.26,1.54)-64*ease(t,1.56,2.16)+32*ease(t,2.2,2.6),a=pull*PI/180
   q.move('heart',-.03*pull*up,-.7*up,-.6*up)
   q.turn('heart',-2.5*up+3*check,.09*pull*up,.1*pull*up)
   q.turn('mask',-7*up+19*check,-.12*pull*up,-.14*pull*up)
   q.move('eye',-.02*pull*up,.8*check,0)
   q.size('eye',1+.18*check,1+.18*check,1)
   blink(q,u,.04,.48,.93)
   q.turn('mount',2*up,0,.06*pull*up)
   relax(q)
   for(const s of sides){
    const n=s+2
    reach(q,s,up,[s*(8.6+2*let_go)*cos(a),27+s*8.6*sin(a),-13.5+3*let_go],{flat:[142,-s*10,.7*pull],pole:[s*1.2,-.8,.3]})
    q.turn('finger'+n,-34*up*(1-let_go)-12*up)
   }
  }],
  hit:[.5,(q,u)=>{
   const k=recoil(u),late=recoil(clamp((u-.12)/.88))
   q.move('heart',-.5*k,-.8*k,3.4*k)
   q.turn('heart',9*k,5*k,-3*k)
   q.turn('mask',-14*k+16*late,-7*k,4*k)
   q.turn('mount',-6*late,0,3*late)
   q.size('eye',1+.2*hump(u,0,.5),1-.8*hump(u,0,.5),1)
   relax(q)
   for(const s of sides){
    const n=s+2
    q.turn('arm'+n,20*k,0,s*17*k)
    q.turn('fore'+n,18*late)
    q.turn('finger'+n,-34*k)
   }
  }],
  // The trunk is still from the impact until the beam is gone, so the beam leaves the gem.
  lance:(q,u,t)=>{
   const take=hold(t,.02,.32,1.58,1.86),draw=hold(t,.28,.82,.94,1.1),thrust=hold(t,.94,1.1,1.5,1.84)
   const free=hold(t,.12,.6,1.48,1.86),buzz=t<1.1?0:sin(t*62)*(1-ease(t,1.1,1.5)),after=hump(t,1.5,1.9)
   q.move('heart',0,1.2*draw-.8*after,2.4*draw+.6*after)
   q.turn('heart',4*draw,-14*draw,0)
   q.turn('mask',-3*draw-7*thrust+1.2*buzz,12*draw,0)
   q.size('eye',1+.25*thrust-.1*draw,1-.35*draw+.3*thrust,1)
   q.turn('mount',3*draw+5*thrust+buzz,0,0)
   relax(q)
   q.move('staff',-3*draw-7.5*thrust,3*draw+3.5*thrust,1.5*draw-9*thrust+.5*buzz)
   q.turn('staff',9*draw-40*thrust+.8*buzz,4*thrust,-3*draw)
   q.turn('rule',0,0,-720*ease(t,.1,1.86))
   grip(q,take)
   reach(q,-1,free,mix([-10.5,28,-12],[-13.5,25,-15],thrust),{flat:[128,12,0]})
   q.turn('finger1',-20*free-16*thrust)
  },
  pulse:(q,u,t)=>{
   const take=hold(t,.02,.27,1.3,1.64),near=hold(t,.14,.58,1.3,1.68),fall=clamp((t-.75)/.15)**2
   const lift=ease(t,.22,.68)*(1-fall),slam=hold(t,.78,.9,1.18,1.66),ring=t<.9?0:exp(-7*(t-.9))*sin(46*(t-.9))
   q.move('heart',0,2.6*lift-2.6*slam+.5*ring,.8*lift-1.2*slam)
   q.turn('heart',5*lift-8*slam,-6*near,2*lift-1.5*slam)
   q.turn('mask',7*lift-9*slam+2*ring,3*near,0)
   q.size('eye',1+.2*slam,1+.15*lift-.75*hump(t,.82,1.02)+.2*slam,1)
   q.turn('mount',-5*lift+7*slam+3*ring,0,0)
   flare(q,24*ease(t,.86,.96)*(1-ease(t,1,1.4)))
   relax(q)
   // The foot of the staff meets the floor at the impact and stays there.
   q.move('staff',-5.5*near,12*lift-1.7*hold(t,.8,.9,1.3,1.6),-7*near)
   q.turn('staff',0,0,1.4*ring)
   q.turn('rule',0,0,-360*ease(t,.1,1.6))
   grip(q,take)
   q.turn('arm1',42*lift-14*slam,0,-13*lift-9*slam)
   q.turn('fore1',46*lift+18*slam)
   q.turn('finger1',30*lift-36*slam)
  },
  trident:(q,u,t)=>{
   const w=hold(t,.05,.52,1.6,1.96),open=ease(t,1.06,1.2),gather=hold(t,.05,.52,1.06,1.2),burst=hold(t,1.06,1.2,1.6,1.96)
   const shiver=gather*ease(t,.5,.8)*sin(t*70),buzz=t<1.2?0:sin(t*58)*(1-ease(t,1.2,1.6))
   q.move('heart',0,-1.6*gather,.8*gather)
   q.turn('heart',-7*gather,0,.35*shiver)
   q.turn('mask',-9*gather+8*burst+buzz,0,.6*shiver)
   q.size('eye',1+.3*burst,1-.45*gather+.35*burst,1)
   q.turn('mount',4*gather-5*burst+buzz,0,0)
   flare(q,-3*gather+15*burst*(1-ease(t,1.25,1.7)))
   relax(q)
   q.move('staff',-1.5*gather+2.5*burst,6*gather+7*burst+.4*buzz,5*gather-3*burst)
   q.turn('staff',-5*gather-6*burst,0,9*gather-15*burst+buzz)
   q.turn('rule',0,0,-720*ease(t,.1,1.9))
   for(const s of sides){
    const n=s+2
    reach(q,s,w,mix([s*6.4,24.5+.3*shiver,-13.5],[s*21.5,27.5+.3*buzz,-10.5],open),{flat:mix([128,s*16,0],[98,-s*30,0],open),pole:[s*1.1,-.8,.4]})
    q.turn('finger'+n,-10*gather-30*burst)
   }
  }
 },
 death:[2.4,'The sky dial runs down and the staff loses its lift and clatters to the floor. The keeper sinks into its robe, braces both hands and bows until its eye goes dark.',(q,u,t)=>{
  const jolt=hold(t,0,.1,.2,.5),sink=ease(t,.32,1.12),bow=ease(t,1,1.8),dark=ease(t,1.5,2.1)
  // The staff topples past the front of the robe, knocks twice and lies still.
  const tip=88*clamp((t-.12)/.72)**2-7*hump(t,.84,1.08)-2.5*hump(t,1.08,1.22),run=23*sin(tip*PI/180)
  q.turn('staff',-tip,42*ease(t,.1,.6),0)
  q.move('staff',1-.67*run,0,-.74*run-5*ease(t,.1,.7))
  q.land(ease(t,.08,.3),'staff')
  q.turn('heart',5*jolt-3*sink-23*bow,0,1.5*jolt)
  q.move('heart',0,1.4*jolt-11.4*sink,1.2*jolt)
  q.size('skirt',1,1-.66*sink,1)
  // The panels spread over the floor as the keeper kneels.
  q.turn('front',57*sink+24*bow);q.turn('back',-50*sink+24*bow)
  for(const s of sides){
   const n=s+2
   q.turn('flap'+n,48*sink+20*bow,0,s*8*sink)
   q.turn('side'+n,0,0,s*50*sink)
  }
  q.turn('mask',9*jolt-5*sink-24*bow-2*hump(t,1.75,2))
  q.turn('mount',-4*jolt+9*bow)
  q.size('eye',1+.2*jolt-.3*dark,1+.2*jolt-.35*bow-.55*dark,1)
  const arms=sides.flatMap(s=>['arm','fore','hand','finger'].map(n=>n+(s+2)))
  const low=lowest(q.p,q.pose,n=>!arms.includes(n)&&!['staff','rule'].includes(n))
  q.move('heart',0,-low*(low<0?1:ease(t,.7,1.1)),0)
  for(const s of sides){
   q.turn('arm'+(s+2),10*jolt,0,s*12*jolt)
   reach(q,s,ease(t,.34,1.02),[s*15.6,2.3,-11-1.5*bow],{flat:[86,-s*12,0],pole:[s*1.2,.3,.6]})
   q.turn('finger'+(s+2),-14*jolt-4*sink)
  }
 }]
}
const dressed=move=>(q,u,t)=>{move(q,u,t);shrug(q)}
for(const [key,clip] of Object.entries(keeper.clips))keeper.clips[key]=typeof clip==='function'?dressed(clip):[clip[0],dressed(clip[1])]
keeper.death[2]=dressed(keeper.death[2])
export default keeper
