import {TAU,clamp,smooth,hump,hold,shut,recoil,sides,drop} from '../kit.mjs'
import {poser,lowest} from '../joints.mjs'
import {cloth,brass} from '../surfaces.mjs'
const {sin,cos,PI,max,min,exp,abs}=Math

// A censer hangs from this point under each hand. The bowl is 10 px below it.
const hook=[12.3,17.8,-9.8]
// Hand positions of the resting body: [out, up, forward, pitch, yaw, roll], mirrored for the left hand.
const rest=[12.3,19.3,-7,0,0,0]
const blend=(a,b,k)=>rest.map((_,i)=>(a[i]??0)*(1-k)+(b[i]??0)*k)
const chain=k=>['arm'+k,'fore'+k,'hand'+k]
// Arms are solved against the resting body, so a gesture keeps its shape while the body sways.
function arms(q,right=rest,left=right){
 const f=poser(q.p)
 for(const [s,[x,y,z,pitch=0,yaw=0,roll=0]] of [[-1,right],[1,left]]){
  f.limb(chain(s+2),[s*x,y,z],{pole:[s,-.8,.4],flat:[pitch,s*yaw,s*roll]})
  for(const n of chain(s+2))(q.pose[n]??={}).rotation=[...f.pose[n].rotation]
 }
}
// Follow a list of [time, pose, ease] keys.
function path(t,keys){
 let n=1
 while(n<keys.length-1&&keys[n][0]<=t)n++
 const [a,from]=keys[n-1],[b,to,ease=smooth]=keys[n]
 return blend(from,to,ease(clamp((t-a)/(b-a))))
}
const blink=(q,u,seconds,...at)=>{for(const s of sides)q.size('eye'+(s+2),1,min(...at.map(a=>shut(u,a,seconds))),1)}
const squint=(q,k)=>{for(const s of sides)q.size('eye'+(s+2),1,k,1)}
// Zero is a closed mouth, one is a long open vowel.
const sing=(q,k)=>q.size('mouth',1-.12*k,.5+1.1*k,1)
const hem=[0,1,2,3]

export default {
 id:'vigil_cantor',action:'chime',
 story:'A choir of blue flames keeps time in the unlit stacks. The candle-headed cantor swings two censers beneath a turning crown of lights.',
 view:{span:66,center:27,yaw:.6,pitch:.15},size:{width:1,height:2.65},egg:['#f0d89c','#243249'],
 review:{touching:[['censer1','censer3']]},
 build({j,b,beam}){
  // The skirt: a dark core inside four loose panels.
  j('heart',0,15,0,null)
  b('ink',0,10.5,0,8,9,6)
  b('sash',0,15.2,0,12,2,10)
  j('hem0',0,15,-4.6);b('cloth',0,9.6,-5.2,11,11,1,0,6)
  j('hem2',0,15,4.6);b('cloth',0,9.4,5.3,11,11,1,0,-7)
  for(const s of sides){j('hem'+(s<0?1:3),s*5.6,15,0);b('cloth',s*6.3,9.8,.1,1,10,9,s*7)}
  // The chest bends on its own and wears a linen surplice with a pleated ruff.
  j('chest',0,16,0)
  b('cloth@plain',0,20,0,10,9,8)
  b('linen',0,24.4,0,13,7,10)
  b('ruff',0,28.6,0,11,2,9)
  b('gold',0,27.2,-5.3,3,2,1)
  j('stole',0,26.4,-5.2,'chest')
  b('stole',0,19,-5.9,5,15,1,0,1)
  // The head is a candle. The wax runs over the brow and the face glows from inside.
  j('mask',0,29.5,0,'chest')
  b('tallow',0,34.6,0,9,10,8)
  b('melt',0,39.8,0,10,5,9)
  b('ink',0,43.4,0,2,3,2)
  for(const s of sides)b('hole',s*2.4,35.2,-3.8,3,3,1)
  for(const s of sides){
   j('eye'+(s+2),s*2.2,35,-4,'mask')
   b('jade',s*2.2,35.1,-4.2,2,2,1)
   j('brow'+(s+2),s*2.6,37.4,-4.4,'mask')
   b('tallow@brow',s*2.6,37.4,-4.5,3,1,1,-s*12)
  }
  j('mouth',0,33,-4,'mask')
  b('throat',0,32.2,-3.8,3,2,1)
  b('jade',0,32,-4.1,1,1,1)
  // A round crown of lights floats around the candle. Four dials face outward and four small candles stand between them.
  j('crown',0,41.8,0,'mask')
  const R=9.6
  for(const s of sides){
   b('brass',0,41.8,s*R,8,2,2)
   b('brass',s*R,41.8,0,2,2,8)
   b('gold',0,41.8,s*(R+1.2),4,4,1,45);b('jade',0,41.8,s*(R+1.7),2,2,1,45)
   b('gold',s*(R+1.2),41.8,0,1,4,4,0,45);b('jade',s*(R+1.7),41.8,0,1,2,2,0,45)
   for(const a of sides){
    const r=R*.7071
    b('brass',s*r,42.15,a*r,8,2,2,0,0,a*s*45)
    b('gold',s*r,43.5,a*r,3,2,3,0,0,45)
    b('tallow',s*r,45.4,a*r,2,3,2)
    b('jade',s*r,47.4,a*r,1,1,1,0,0,45)
   }
  }
  for(const s of sides){
   // Wide choir sleeves. The hand carries the chain of a censer.
   j('arm'+(s+2),s*6.2,25,0,'chest')
   b('cloth@plain',s*8.7,22.7,.2,4,8,5,s*45)
   j('fore'+(s+2),s*11,20.5,.5,'arm'+(s+2))
   b('cloth@plain',s*11.6,19.8,-2.1,5,5,6)
   b('sleeve',s*11.7,16.8,-1.9,4,3,5)
   b('cuff',s*11.7,19.5,-5.2,6,6,1)
   j('hand'+(s+2),s*rest[0],rest[1],rest[2],'fore'+(s+2))
   b('tallow@fist',s*12.3,19.2,-8.3,3,3,3)
   j('censer'+(s+2),s*hook[0],hook[1],hook[2],'hand'+(s+2))
   b('gold',s*12.3,16.7,hook[2],2,1,2)
   for(const e of sides)beam('link',[s*12.3+e*.6,16.6,hook[2]],[s*12.3+e*2.7,8.8,hook[2]],1)
   b('pierced',s*12.3,7.8,hook[2],6,2,6)
   b('coals',s*12.3,8.4,hook[2],4,1,4)
   b('brass',s*12.3,6.2,hook[2],4,2,4)
   b('prism',s*12.3,4.7,hook[2],2,2,2,0,0,45)
  }
 },
 paints:{
  cloth:cloth(),brass,
  sleeve:cloth('robe','gold'),
  sash:['gold',({x,y,w,side,ramps})=>side==='top'||side==='bottom'?ramps.bronze[(x+y)%3?2:3]:ramps.gold[y?x%3===1?1:2:x%4===0?5:4]],
  // White linen in soft pleats. The hem is worked in lace, so its lowest row is open.
  linen:['ivory',({x,y,w,h,side,patch,ramps})=>{
   const c=ramps.ivory
   if(side==='bottom')return ramps.robe[(x+y)%3?1:2]
   if(side==='top')return c[patch%5===0?3:4]
   if(y===h-1)return x%4===3?'00000000':ramps.gold[x%4===1?4:3]
   if(y===h-2)return x%4===1?ramps.robe[3]:c[4]
   const fold=(x+(y>3?1:0))%4
   return c[y===0?5:fold===0?5:fold===3?2:fold===2?3:4]
  }],
  ruff:['ivory',({x,y,w,h,side,ramps})=>{
   const c=ramps.ivory
   if(side==='bottom')return c[(x+y)%4<2?1:2]
   if(side==='top')return c[(x+y)%4<2?5:3]
   return c[x%3===0?2:y?3:5]
  }],
  // Candle wax with old runs down the sides. It is translucent near the flame and grey at the foot.
  tallow:['wax',({x,y,w,h,side,patch,mark,ramps})=>{
   const c=ramps.wax
   if(mark==='brow')return c[5]
   if(mark==='fist'&&side==='front')return c[[5,2,4][y]-(x===2?1:0)]
   if(side==='bottom')return c[patch%3?1:2]
   if(side==='top')return c[patch%4===0?5:4]
   const run=(x*7+w*3)%5
   let t=run===0?5:run===2?3:4
   if(y>h-3&&h>4)t-=1
   if(patch%11===3)t-=1
   return c[max(1,t)]
  }],
  melt:['wax',({x,y,w,h,side,patch,ramps})=>{
   const c=ramps.wax
   if(side==='bottom')return '00000000'
   if(side==='top'){const e=min(x,y,w-1-x,h-1-y);return e===0?c[5]:e===1?c[3]:c[patch%3?4:5]}
   const run=side==='front'?[4,3,2,2,3,2,2,1,3,5]:[3,5,2,4,1,3,5,2,4,2],end=run[x%10]
   if(y>end)return '00000000'
   return c[y===end&&end>1?3:x%4===1?4:5]
  }],
  stole:['robe',({x,y,w,h,side,patch,ramps})=>{
   if(side!=='front')return ramps.robe[patch%3?1:2]
   if(x===0||x===w-1)return ramps.gold[y%5===2?4:3]
   if(y===h-1)return ramps.gold[x===2?5:3]
   if(y===0)return ramps.gold[4]
   // A flame over three bars of plainsong.
   const art=['','','.#.','.#.','###','#.#','.#.','','###','','###','','###',''][y]??''
   return art[x-1]==='#'?ramps.jade[y<7?3:2]:ramps.robe[patch%5===0?1:2]
  }],
  // Eyes and mouth are carved into the wax. The cut corners round them off.
  hole:['ink',({i,j,side,ramps})=>side==='front'?i||j?ramps.ink[0]:'00000000':undefined],
  throat:['ink',({y,side,ramps})=>side==='front'||side==='back'?ramps.ink[y?1:0]:ramps.ink[1]],
  // The mouth of a sleeve: a gold band around a dark lining.
  cuff:['gold',({x,y,i,j,side,ramps})=>side!=='front'?side==='back'?ramps.robe[(x+y)%3?1:2]:ramps.gold[x%3===1?4:3]:i&&j?ramps.ink[(x+y)%3?1:2]:ramps.gold[y===0?5:x%3===1?4:3]],
  link:['gold',({y,ramps})=>ramps.gold[y%2?1:4]],
  // The rim of a censer is pierced, so the coals shine through.
  pierced:['gold',({x,y,w,h,side,ramps})=>{
   const c=ramps.gold
   if(side==='bottom')return c[(x+y)%3?1:2]
   if(side==='top')return min(x,y,w-1-x,h-1-y)===0?c[x%3===1?5:4]:ramps.ink[1]
   return y===0?c[x%3===1?5:4]:x%2?c[2]:ramps.jade[1]
  }],
  coals:['ink',({x,y,side,ramps})=>side==='top'?[ramps.jade[3],ramps.ink[2],ramps.jade[1],ramps.ink[3]][(x*3+y*5)%4]:ramps.ink[(x+y)%2?1:2]]
 },
 loose:{
  hem0:{to:[0,4.5,-5.8],stiff:70,damp:6,air:1.4,limit:20,axis:'x'},
  hem2:{to:[0,4.2,6],stiff:70,damp:6,air:1.4,limit:24,axis:'x'},
  hem1:{to:[-6.9,5,0],stiff:80,damp:6,air:.6,limit:14},
  hem3:{to:[6.9,5,0],stiff:80,damp:6,air:.6,limit:14},
  stole:{to:[0,12,-6],stiff:320,damp:14,air:.2,limit:10,axis:'x',except:['death']},
  censer1:{to:[-hook[0],7.8,hook[2]],gravity:1,damp:2.6,air:.5,limit:150,except:['chime','death']},
  censer3:{to:[hook[0],7.8,hook[2]],gravity:1,damp:2.6,air:.5,limit:150,except:['chime','death']}
 },
 clips:{
  idle:[4.8,(q,u)=>{
   // It sings two long phrases over the dark shelves and marks the time with small turns of the wrists.
   const breath=sin(TAU*u),first=hold(u,.08,.16,.36,.46),second=hold(u,.56,.63,.8,.92),song=first+second
   q.move('heart',0,.8*sin(TAU*u-.6),0)
   q.turn('heart',.8*breath,0,1.2*sin(TAU*u+1))
   q.turn('chest',1.5*song-.8,2*first-2*second,0)
   q.turn('mask',5*song-2,8*first-9*second,-3*first+3*second)
   sing(q,.2+song*(.7+.25*sin(TAU*6*u)))
   for(const s of sides)q.move('brow'+(s+2),0,.5*song,0)
   blink(q,u,4.8,.05,.5,.54,.95)
   const beat=.6*sin(TAU*4*u)*song
   arms(q,[12.3,19.3+.8*first+beat,-7-.5*first],[12.3,19.3+.8*second-beat,-7-.5*second])
  }],
  walk:[1.5,(q,u)=>{
   // A slow procession: it leans into the glide and the censers swing in turn beside the robe.
   const a=TAU*u
   q.move('heart',.5*sin(a),.5*sin(2*a),0)
   q.turn('heart',-6+.8*sin(2*a+.8),2*sin(a),2*sin(a-.5))
   q.turn('chest',-2,-3*sin(a),-1.4*sin(a-.5))
   q.turn('mask',6-1.2*sin(2*a),1.5*sin(a),-1.6*sin(a-.9))
   sing(q,.45+.35*sin(2*a))
   arms(q,[12.8,19.6+.6*cos(a),-7-2.2*sin(a)],[12.8,19.6-.6*cos(a),-7+2.2*sin(a)])
  }],
  chime:[2.8,(q,u,t)=>{
   // Both censers rise before the face and ring against each other three times, a little louder each time.
   const lift=hold(t,.05,.5,2.2,2.7),rings=[.95,1.55,2.15],outer=[30,24,20]
   let phi
   if(t<rings[0])phi=t<.55?-30*smooth((t-.15)/.4):-30+66*((t-.55)/.4)**2
   else if(t<rings[2]){const n=t<rings[1]?0:1,s=(t-rings[n])/.6;phi=36-(36+outer[n+1])*4*s*(1-s)}
   else phi=36*exp(-3.2*(t-rings[2]))*cos(9*(t-rings[2]))*(1-smooth((t-2.5)/.3))
   const peal=max(...rings.map(r=>t<r-.06?0:exp(-7*max(0,t-r))))*(t<2.7?1:0)
   q.move('heart',0,1.6*lift-.7*peal,0)
   q.turn('heart',2.5*lift)
   q.turn('chest',3*lift-1.5*peal)
   q.turn('mask',5*lift+4*peal,0,5*lift*sin(TAU*(t-.95)/1.2))
   sing(q,.15+.6*lift+.35*peal)
   for(const s of sides)q.move('brow'+(s+2),0,.7*lift,0)
   blink(q,u,2.8,.08,.9)
   arms(q,blend(rest,[9.2,29,-11.6],lift))
   for(const s of sides)q.aim('censer'+(s+2),0,0,-s*phi)
  }],
  hit:[.5,(q,u)=>{
   const k=recoil(u)
   q.move('heart',.4*k,.7*k,2.2*k)
   q.turn('heart',7*k,0,-3*k)
   q.turn('chest',4*k,5*k)
   q.turn('mask',-9*k,8*k,-6*k)
   squint(q,1-.8*hump(u,-.15,.6));sing(q,.2+.8*hump(u,-.1,.7))
   for(const s of sides)q.move('brow'+(s+2),0,-.6*k,0)
   arms(q,blend(rest,[13.4,22.5,-7.6],k),blend(rest,[13.6,21.6,-7.2],k))
  }],
  echo:(q,u,t)=>{
   // One censer strikes forward, the other answers.
   const back=[13.4,27,-7],strike=[9.6,22,-12.6]
   const a=path(t,[[0,rest],[.5,back],[.8,strike,drop],[1.15,[11.5,20.5,-9.5]],[1.9,rest],[2.3,rest]])
   const c=path(t,[[0,rest],[.6,rest],[1.2,back],[1.5,strike,drop],[1.75,[11.5,20.5,-9.5]],[2.25,rest],[2.3,rest]])
   const one=hold(t,.2,.5,.6,.85),two=hold(t,.9,1.2,1.3,1.55),hit1=hump(t,.7,1.15),hit2=hump(t,1.4,1.9)
   q.move('heart',0,.8*one+.8*two-.6*hit1-.6*hit2,-.8*hit1-.8*hit2)
   q.turn('heart',2*one+2*two-4*hit1-4*hit2)
   q.turn('chest',3*one+3*two-3*hit1-3*hit2,-9*one+12*hit1+9*two-12*hit2)
   q.turn('mask',3*hit1+3*hit2,6*one-8*hit1-6*two+8*hit2)
   sing(q,.15+.5*one+.5*two+.85*hit1+.85*hit2)
   blink(q,u,2.3,.12,.92)
   arms(q,a,c)
  },
  stasis:(q,u,t)=>{
   // It rises with open arms and presses the air down three times, holding one long note.
   const open=hold(t,.1,.75,2.35,2.95),press=max(...[1,1.6,2.2].map(h=>t<h?hump(t,h-.22,h+.22):hump(t,h-.22,h+.5)))
   q.move('heart',0,2.4*open-1.5*press,0)
   q.turn('heart',2*open-2.5*press)
   q.turn('chest',4*open-5*press)
   q.turn('mask',6*open-6*press,0,2*sin(TAU*u*1.5)*open)
   sing(q,.15+.65*open+.3*press)
   for(const s of sides)q.move('brow'+(s+2),0,.7*open-.5*press,0)
   blink(q,u,3,.06,.95)
   arms(q,blend(blend(rest,[15.6,27,-8],open),[15,20.5,-9],press))
  },
  cross:(q,u,t)=>{
   // The hands gather before the chest and fling open along both arms of the cross.
   const gather=hold(t,.1,.8,.9,1.2),burst=hold(t,.98,1.2,1.4,1.95)
   q.move('heart',0,-1*gather+1.8*burst,0)
   q.turn('heart',-3*gather+4*burst)
   q.turn('chest',-7*gather+7*burst)
   q.turn('mask',-6*gather+7*burst)
   sing(q,.1+.95*burst);squint(q,1-.35*gather+.15*burst)
   for(const s of sides)q.move('brow'+(s+2),0,-.6*gather+.8*burst,0)
   arms(q,path(t,[[0,rest],[.8,[8.4,27,-11.6]],[.95,[8,27.5,-11.6]],[1.2,[17.4,26.5,-6.5],drop],[1.45,[17,25.5,-7]],[1.95,rest],[2,rest]]))
  }
 },
 death:[2.4,'The censers sink to the floor and their flames go out one by one. The robe settles, the cantor folds forward and the last light leaves the wick as the crown winds down.',(q,u,t)=>{
  const jolt=hump(t,0,.4),sink=smooth((t-.2)/.7),fold=drop(clamp((t-.85)/.75)),nod=t>1.6?exp(-6*(t-1.6))*sin(14*(t-1.6)):0,fall=smooth((t-.15)/1.1),dim=smooth((t-1.25)/.45)
  q.turn('heart',5*jolt,0,2*jolt)
  q.turn('chest',5*jolt-50*fold+2.5*nod,0,3*fold)
  q.turn('mask',8*jolt-24*fold+4*nod,0,-7*fold)
  q.turn('stole',40*fold)
  sing(q,.9*jolt+.5*(1-smooth((t-.5)/.6)))
  squint(q,1-.9*dim)
  for(const s of sides)q.move('brow'+(s+2),0,-.8*dim,0)
  q.land(sink,'heart',['mask','crown','chest','stole',...sides.flatMap(s=>[...chain(s+2),'censer'+(s+2),'eye'+(s+2),'brow'+(s+2)]),'mouth'])
  for(const s of sides){
   const k=s+2,from=q.at('chest',[s*rest[0],rest[1],rest[2]])
   const to=[s*(11.4+.5*(s>0)),1.6,-13.4-.8*(s>0)]
   q.limb(chain(k),from.map((v,i)=>v+(to[i]-v)*fall),{pole:[s,-.8+.4*fall,.4],flat:[0,s*12*fall,0]})
   // The bowl touches down first and slides outward while the hand comes to rest.
   let roll=8*sin(9*t)*(1-smooth(t/.7))
   q.aim('censer'+k,0,0,s*roll)
   while(lowest(q.p,q.pose,n=>n==='censer'+k)<0&&roll<118)q.aim('censer'+k,0,0,s*++roll)
  }
 }]
}
