import {TAU,smooth,hump,hold,shut,recoil,sides,clamp} from '../kit.mjs'
const {sin,cos,PI,max,min,abs,floor,round}=Math

// Half of the disc seen from above. A straight run joins the listed points: distance from the spine, front, back.
const outline=[[6,-10.5,12.5],[12,-9,9.5],[18,-5.5,7.5],[24,-.5,7],[29,5,9],[34,12,12.5]]
const along=k=>x=>{
 const n=max(1,min(outline.length-1,outline.findIndex(([a])=>a>=x))),a=outline[n-1],b=outline[n]
 return a[k]+(b[k]-a[k])*(x-a[0])/(b[0]-a[0])
}
const lead=along(1),trail=along(2)
// Every plate of a fin: segment, height, depth range. The plates get thinner toward the tip and toward the
// trailing edge, and overlap by a pixel in depth like the scales of a fan.
const Y=16.6,sheets=[
 {key:'a',n:0,h:3,z:[-10.5,-.5]},{key:'b',n:0,h:2,z:[-1.5,6.5]},{key:'c',n:0,h:1,z:[5.5,12.5]},
 {key:'d',n:1,h:2,z:[-9,2]},{key:'e',n:1,h:1,z:[1,10]},
 {key:'f',n:2,h:1,z:[-5.5,7.5]},{key:'g',n:3,h:1,z:[-.5,9.5]},{key:'h',n:4,h:1,z:[5,13]}
]
const byKey=Object.fromEntries(sheets.flatMap(o=>sides.map(s=>[o.key+(s+2),{...o,s,x:[outline[o.n][0],outline[o.n+1][0]]}])))
const segment=(s,n)=>n<4?'fin'+(s+2)+'_'+n:'tip'+(s+2)
const hash=(...v)=>{let n=17;for(const k of v)n=((n*31+k*7919+11)%104729+104729)%104729;return n}

// The night sky across both fins: one star in most cells of a grid, thin lines join neighbors to figures.
const star=(a,b)=>{const k=hash(a,b,5);return k%4===0?null:[a*5+k%4,b*5+floor(k/5)%4,k]}
function sky(x,z,ramps,patch){
 const a=floor(x/5),b=floor(z/5)
 for(let i=a-1;i<=a+1;i++)for(let j=b-1;j<=b+1;j++){
  const s=star(i,j)
  if(s&&s[0]===x&&s[1]===z)return s[2]%5?ramps.ivory[5]:ramps.jade[3]
 }
 for(let i=a-1;i<=a+1;i++)for(let j=b-1;j<=b+1;j++)for(const [c,d] of [[1,0],[0,1]]){
  const s=star(i,j),t=star(i+c,j+d)
  if(!s||!t||hash(i,j,c)%5<2)continue
  const l=max(abs(t[0]-s[0]),abs(t[1]-s[1]))
  for(let n=1;n<l;n++)if(round(s[0]+(t[0]-s[0])*n/l)===x&&round(s[1]+(t[1]-s[1])*n/l)===z)return ramps.robe[4]
 }
 return ramps.robe[patch%7===1?3:patch%5===0?1:2]
}

// Joint angles of both fins: `f` gives degrees for segment n on side s, upward is positive.
function beat(q,f,twist=()=>0){
 for(const s of sides)for(let n=0;n<5;n++)q.turn(segment(s,n),twist(n,s),0,s*f(n,s))
}
// A wave that starts at the shoulder and reaches the tip later and larger.
const wave=(phase,size,lag=.6,reach=[1,.72,.78,.95,1.1])=>n=>size*reach[n]*sin(phase-lag*n)
const blink=(q,u,length,...at)=>{for(const s of sides)q.size('eye'+(s+2),1,min(...at.map(a=>shut(u,a,length))),1)}
// The slow hover of the idle pose. Short clips keep its first moment as their base, so nothing jumps between them.
function hover(q,u){
 const a=TAU*2*u
 beat(q,wave(a,5,.75,[1,.8,1,1.3,1.6]),n=>n>1?1.6*cos(a-.75*n):0)
 q.move('heart',0,.6*cos(a),.3*sin(TAU*u))
 q.turn('body',.8*sin(a-.6)+.5,0,1.6*sin(TAU*u))
 q.turn('mask',-.8*sin(a-1))
 for(const s of sides)q.turn('horn'+(s+2),2.5*sin(a-1.4),s*3*sin(TAU*u+.8))
}
const tail=['tail','tail_mid','tail_low','tail_tip','tail_end']

export default {
 id:'equinox_ray',action:'bank',
 story:'A sky ray sweeps dust from the star charts with articulated porcelain fins. Its tail marks true north.',
 view:{span:76,center:16,yaw:.57,pitch:.52},size:{width:1.4,height:1.3},egg:['#243249','#f8d78c'],
 review:{},
 build({j,b,beam}){
  // `heart` carries the heading, `body` leans inside it.
  j('heart',0,Y,0,null)
  j('body',0,Y,0)
  b('hull',0,Y,-1,14,5,22)
  b('spine',0,Y+2.4,-.5,10,2,19)
  b('belly',0,Y-2.9,-1,10,2,18)
  b('hull',0,Y,11,12,3,5)
  // A compass rose on the back and a small fin at the root of the tail.
  b('gold',0,Y+3.6,-1,6,1,6,0,0,45)
  b('star',0,Y+4.2,-1,3,1,3,0,0,45)
  b('fin',0,Y+4.2,8.4,1,3,5,0,-24)
  j('mask',0,Y,-10.5,'body')
  b('head',0,16.9,-13.3,12,5,5)
  for(const s of sides)b('ink',s*6.8,17.2,-13.4,2,3,3)
  for(const s of sides){
   j('eye'+(s+2),s*7.4,17.3,-13.4,'mask')
   b('jade',s*7.9,17.3,-13.4,1,2,2)
   j('horn'+(s+2),s*5.2,16.4,-15,'mask')
   b('horn',s*5.6,16.3,-18,2,3,6,0,0,s*6)
   b('horn@tip',s*4.6,15.7,-21.6,1,2,4,0,-10,s*22)
  }
  for(const s of sides){
   for(let n=0;n<5;n++){
    const [x,f,r]=outline[n],[x1,f1,r1]=outline[n+1],plates=sheets.filter(o=>o.n===n),h=plates[0].h
    j(segment(s,n),s*x,Y,(f+r)/2,n?segment(s,n-1):'body')
    for(const o of plates)b('wing@'+o.key+(s+2),s*(x+x1)/2,Y,(o.z[0]+o.z[1])/2,x1-x,o.h,o.z[1]-o.z[0])
    // Porcelain closes the leading edge, a thin seam closes the trailing edge.
    beam('rim@'+(s+2),[s*(n?x-.4:x+.7),Y,f],[s*(x1+.4),Y,f1],h+1,n>3?1:2)
    beam('seam',[s*x,Y+(n%2?.3:-.3),r-.3],[s*(n<4?x1:x1-1.4),Y+(n%2?.3:-.3),n<4?r1-.3:r1-1.2],1,1)
    // A gold rib lies along each of the inner joints and follows the slope of the plates.
    if(n&&n<4){
     const front=[0,1.5,1,.5][n]+.45,rear=.95,z0=f+.9,z1=r-1.1,length=round(z1-z0)
     b('rib',s*x,Y+(front+rear)/2-.5,(z0+z1)/2,1,1,length,0,Math.atan2(front-rear,length)*180/PI)
    }
   }
  }
  const ends=[9.5,14.5,20.5,26.5,32.5]
  tail.forEach((name,n)=>{
   j(name,0,Y,ends[n],n?tail[n-1]:'body')
   if(n===0)b('whip',0,Y,12.9,4,2,6)
   else if(n<4)b('whip',0,Y,ends[n]+3,n<3?2:1,n<3?2:1,6)
   else{
    b('gold',0,Y,34.6,1,1,5)
    b('jade',0,Y+.3,37.6,3,1,3,0,0,45)
   }
  })
 },
 paints:{
  // One plate of a fin. The corners outside the outline are cut away, so the edge runs in single texels.
  wing:['robe',({x,y,w,h,side,mark,patch,ramps})=>{
   const o=byKey[mark],last=o.z[1]>=trail(o.x[0])-.1||o.z[1]>=trail(o.x[1])-.1
   const far=k=>o.s>0?o.x[0]+k+.5:o.x[1]-k-.5
   const wall=()=>h>1&&y===h-1?ramps.ivory[2+patch%2]:ramps.robe[patch%3?1:2]
   if(side==='left'||side==='right'){
    // The hinge walls end where the outline ends, so nothing stands off the fin.
    const X=(side==='left')===(o.s>0)?o.x[1]:o.x[0],Z=o.z[0]+(side==='left'?x:w-1-x)+.5
    return Z<lead(X)||Z>trail(X)?'00000000':wall()
   }
   const X=far(side==='back'?w-1-x:x)
   if(side==='front')return lead(X)>o.z[0]+1?'00000000':wall()
   if(side==='back')return trail(X)<o.z[1]-1?'00000000':last?ramps.ivory[3]:wall()
   const Z=side==='top'?o.z[1]-y-.5:o.z[0]+y+.5,ahead=Z-lead(X),behind=trail(X)-Z
   if(ahead<-.2||behind<-.2)return '00000000'
   if(side==='top'){
    if(behind<1)return ramps.ivory[patch%3?4:3]
    if(behind<2)return ramps.robe[1]
    // Pale shoulder marks, as on every manta.
    const mark=ahead-2.6-.12*(X-6),reach=5.4*(1-(X-6)/11)
    if(X<17&&mark>0&&mark<reach)return ramps.ivory[mark<1||mark>reach-1?3:patch%7===1?5:4]
    return sky(o.s*floor(X)+(o.s<0?-1:0),floor(Z),ramps,patch)
   }
   if(behind<2.2)return ramps.robe[behind<1?3:4]
   if(hash(floor(X/2),floor(Z/2),3)%11===0)return ramps.robe[5]
   return ramps.ivory[patch%7===1?5:patch%5===0?3:4]
  }],
  // The leading edge: a thin porcelain line on top, a graduated gold scale under it and the pale belly below.
  // The bar lies on its side, so its flanks are the top and the bottom of the fin.
  rim:['ivory',({x,y,w,h,side,mark,patch,ramps})=>{
   const right=mark==='1'
   if(side==='top'||side==='bottom')return ramps.ivory[3-(x+y)%2]
   if(side==='front'){
    const deep=right?w-1-x:x
    if(deep===0)return ramps.ivory[patch%5?4:5]
    if(deep===1&&w>2)return y%3===1?ramps.gold[4]:ramps.robe[patch%3?2:3]
    return ramps.ivory[patch%7===1?4:patch%5===0?2:3]
   }
   if(side==='back')return ramps.robe[patch%3?1:2]
   if((side==='left')===right)return (side==='right'?w-1-x:x)?ramps.robe[patch%3?2:3]:ramps.ivory[patch%5?4:5]
   return ramps.ivory[patch%7===1?5:patch%5===0?3:4]
  }],
  seam:['ivory',({y,ramps})=>ramps.ivory[y%5===2?3:y%5===4?5:4]],
  hull:['robe',({x,y,w,h,side,patch,ramps})=>{
   if(side==='top')return ramps.robe[patch%7===1?3:patch%5===0?1:2]
   if(side==='bottom')return ramps.ivory[patch%7===1?5:patch%5===0?3:4]
   return y===0?ramps.robe[3]:y<h-2?ramps.robe[patch%5?2:1]:y===h-2?ramps.gold[x%4?3:4]:ramps.ivory[patch%5?3:4]
  }],
  // The meridian runs down the back with a tick every third degree.
  spine:['robe',({x,y,w,h,side,patch,ramps})=>{
   if(side==='bottom')return ramps.robe[patch%3?1:2]
   if(side!=='top')return y?ramps.gold[x%3===1?4:2]:ramps.robe[3]
   const c=x<w/2?x:w-1-x
   if(c===4)return ramps.gold[y%3===1?4:3]
   if(c===3&&y%3===1)return ramps.gold[2]
   if(c===0||y===0||y===h-1)return ramps.ivory[(x+y)%5?4:3]
   return ramps.robe[patch%7===1?3:patch%5===0?1:2]
  }],
  // Five gill slits on each side of a pale, freckled belly.
  belly:['ivory',({x,y,w,h,side,patch,ramps})=>{
   if(side==='top')return ramps.ivory[patch%3?2:3]
   if(side!=='bottom')return ramps.ivory[y?2:patch%5?4:3]
   const c=x<w/2?x:w-1-x,k=y-3-(c>1?1:0)
   if(c>0&&c<4&&k>=0&&k<10)return k%2?ramps.ivory[4]:ramps.ink[c===2?3:4]
   if(hash(c,y,x<w/2?1:2)%13===0&&y>12)return ramps.robe[4]
   return ramps.ivory[patch%7===1?5:patch%5===0?3:4]
  }],
  head:['robe',({x,y,w,h,side,patch,ramps})=>{
   const c=x<w/2?x:w-1-x
   if(side==='top')return y===h-1?ramps.ivory[4]:ramps.robe[patch%7===1?3:patch%5===0?1:2]
   if(side==='bottom')return ramps.ivory[patch%5?4:3]
   if(side==='front')return y===0?ramps.robe[3]:y===1?ramps.ivory[c>4?5:4]:y===h-1?ramps.ivory[3]:c<1?ramps.robe[3]:y===2?ramps.ink[0]:ramps.ink[c>3?1:2]
   return y===0?ramps.robe[3]:y===h-1?ramps.ivory[3]:ramps.robe[2]
  }],
  horn:['robe',({x,y,w,h,side,box,mark,ramps})=>{
   const [,,d]=box
   if(side==='front')return ramps.ivory[y?3:5]
   if(side==='top')return y===h-1?ramps.ivory[4]:mark!=='tip'&&y===0?ramps.gold[4]:ramps.robe[3-y%2]
   if(side==='bottom')return ramps.ivory[3+(x+y)%2]
   if(side==='back')return ramps.robe[1]
   // The flank next to the front face starts the horn, the other end carries the gold band.
   const z=side==='right'?w-1-x:x
   if(mark!=='tip'&&z>=d-1)return ramps.gold[y?2:4]
   return y===h-1?ramps.ivory[3]:z===0?ramps.ivory[4]:ramps.robe[y===0?4:2+(z%3===1?1:0)]
  }],
  rib:['gold',({x,y,w,h,side,ramps})=>{
   if(side==='top')return ramps.gold[y%4===1?5:4]
   if(side==='bottom')return ramps.gold[y%4===1?3:2]
   return ramps.gold[x%4===1?4:3-x%2]
  }],
  fin:['robe',({x,y,w,h,side,ramps})=>side==='top'||side==='back'||side==='front'?ramps.ivory[4-y%2]:y===0?ramps.ivory[4]:ramps.robe[(x+y)%3?2:3]],
  // The tail is a graduated rule: dark degrees between pale ones, a gold ring at each joint.
  whip:['robe',({x,y,w,h,side,box,ramps})=>{
   const [bw,bh,d]=box
   if(side==='front'||side==='back')return ramps.gold[y?2:3]
   const z=side==='top'?h-1-y:side==='bottom'?y:side==='right'?w-1-x:x
   if(z===0)return ramps.gold[side==='bottom'?2:4]
   if(z%2===0&&bw<4)return ramps.ivory[side==='bottom'?3:4]
   return ramps.robe[side==='top'?3:side==='bottom'?1:2]
  }]
 },
 loose:{
  tail:{to:[0,Y,14.5],stiff:150,damp:10,air:1,limit:22,except:['death']},
  tail_mid:{to:[0,Y,20.5],stiff:110,damp:8,air:1,limit:24,except:['death']},
  tail_low:{to:[0,Y,26.5],stiff:90,damp:7,air:1,limit:26,except:['death']},
  tail_tip:{to:[0,Y,32.5],stiff:80,damp:6,air:1,limit:26,except:['death']},
  tail_end:{to:[0,Y,37],stiff:80,damp:6,air:1,limit:26,except:['death']}
 },
 // The fins rest in a shallow arch: up from the shoulder, down again toward the tips.
 stance(q){beat(q,n=>[7,-1,-3,-5,-6][n])},
 clips:{
  idle:[4.8,(q,u)=>{
   // It hangs in the air with two slow ripples per loop and turns its head to follow a star.
   const look=hold(u,.18,.34,.56,.74)
   hover(q,u)
   q.turn('heart',0,5*look)
   q.turn('body',0,0,-3*look)
   q.turn('mask',0,4*look)
   for(const s of sides)q.turn('horn'+(s+2),0,s*5*hump(u,.6,.86))
   blink(q,u,4.8,.14,.62,.67)
  }],
  walk:[1.6,(q,u)=>{
   // One full beat. The body sinks into the middle of the upstroke and is carried up by the downstroke.
   const a=TAU*u
   beat(q,wave(a,21,.62),(n,s)=>n?2.4*cos(a-.62*n):0)
   q.move('heart',0,2*cos(a),-.6*sin(a))
   q.turn('body',-3+3*sin(a-.5))
   q.turn('mask',2-2.4*sin(a-.8))
   for(const s of sides)q.turn('horn'+(s+2),-2+3*sin(a-1.3),s*3*sin(a-.9))
  }],
  bank:[3.2,(q,u)=>{
   // A full circle flown on one wing. It climbs with two strong beats, leans in, glides and flares out.
   const turn=smooth((u-.1)/.78),phi=TAU*turn,lean=hold(u,.08,.26,.7,.92),R=12
   const gather=hump(u,0,.14),flare=hump(u,.8,1),a=TAU*3*u
   hover(q,0)
   q.move('heart',-R+R*cos(phi),-1.4*gather+12*lean+2.2*hump(u,.72,1),-R*sin(phi))
   q.turn('heart',0,360*turn)
   q.turn('body',-3*gather+6*hump(u,.1,.4)-4*hump(u,.6,.84)+3*flare,0,36*lean)
   const power=hold(u,.02,.12,.42,.62)+.7*hold(u,.72,.8,.9,1)
   beat(q,(n,s)=>wave(a,15,.6)(n)*power+lean*(s<0?[8,3,2,2,3][n]:[-4,-2,-2,-3,-4][n]))
   q.turn('mask',3*gather,5*lean)
   for(const s of sides)q.turn('horn'+(s+2),4*flare-3*lean,s*6*gather)
   blink(q,u,3.2,.05,.93)
  }],
  hit:[.5,(q,u)=>{
   const k=recoil(u),late=recoil(clamp(u*1.25-.25))
   hover(q,0)
   q.move('heart',0,-2.2*k,2.4*k)
   q.turn('body',11*k,0,-7*k)
   beat(q,n=>[26,11,9,0,0][n]*k+[0,0,6,16,20][n]*late)
   q.turn('mask',-7*k,8*k)
   for(const s of sides){q.turn('horn'+(s+2),8*k,s*14*k);q.size('eye'+(s+2),1,1-.75*hump(u,0,.5),1)}
  }]
 },
 death:[2.4,'The ray stalls, flutters down and drapes its fins on the floor.',(q,u)=>{
  const stall=hold(u,0,.1,.2,.36),flutter=hold(u,.1,.2,.4,.56),fall=clamp((u-.1)/.46)**1.7,flat=smooth((u-.5)/.2),rest=smooth((u-.7)/.2)
  const a=TAU*7*u
  q.turn('body',15*stall-6*hump(u,.26,.52),0,13*sin(TAU*1.9*(u-.1))*flutter)
  q.move('heart',2.4*sin(TAU*1.9*(u-.1)+1)*flutter,3*stall,1.6*stall)
  q.turn('heart',0,10*smooth((u-.12)/.44))
  // Both fins lose their rhythm, are blown upward by the fall and then settle from the shoulder to the tips.
  beat(q,(n,s)=>{
   const blown=hold(u,.26,.44,.5+.03*n,.6+.045*n),down=smooth((u-.5-.03*n)/.14)
   const droop=[-19,8,8,1,4][n],slap=[-1,2,4,7,9][n]*hump(u,.64+.03*n,.82+.03*n)
   return 13*stall*[1,.6,.5,.3,.3][n]+wave(a+(s>0?1.2:0),11,.8)(n)*flutter*(1-.5*fall)+[15,8,8,9,9][n]*blown+droop*down+slap
  })
  q.turn('mask',-8*stall+3*hump(u,.56,.72))
  for(const s of sides){q.turn('horn'+(s+2),6*stall-9*flat,s*(8*stall-6*rest));q.size('eye'+(s+2),1,1-.88*rest,1)}
  const drop=smooth((u-.52)/.26),lash=hold(u,.2,.4,.5,.66)
  tail.forEach((name,n)=>q.turn(name,[13,-7,-6,0,0][n]*drop-[6,6,7,7,6][n]*lash,[4,5,6,5,4][n]*smooth((u-.5)/.4)+6*sin(TAU*1.9*u-n*.7)*flutter*.7))
  q.land(fall)
 }]
}
