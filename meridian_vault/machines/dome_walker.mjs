// A walking observatory: a shuttered dome on a toothed turntable, carried by four jointed brass legs.
import {TAU,clamp,smooth,hump,hold,drop,bounce,sides} from '../kit.mjs'
import {keys,ring} from '../rig.mjs'
const {sin,cos,PI,hypot,atan2,asin,acos,sqrt,max,min,exp,abs}=Math
const deg=180/PI

// Legs. `s` is the side (+1 left) and `a` the end (-1 front). The knees point away from the body.
const heart=[0,22,0],hip={x:10.5,y:17,z:6},knee={y:13,z:13},ankle={y:3.5,z:10.5}
const legs=sides.flatMap(s=>sides.map(a=>({s,a,key:''+(s+2)+(a+2)})))
const upper=hypot(knee.y-hip.y,knee.z-hip.z),lower=hypot(ankle.y-knee.y,ankle.z-knee.z)
const wrap=v=>v-TAU*Math.round(v/TAU)
// World turn of a pose rotation: pitch about X, then yaw about Y, then roll about Z, in radians.
function basis(x,y,z){
 const [sa,ca,sb,cb,sc,cc]=[sin(x),cos(x),sin(y),cos(y),sin(z),cos(z)]
 return [[cc*cb,cc*sb*sa-sc*ca,cc*sb*ca+sc*sa],[sc*cb,sc*sb*sa+cc*ca,sc*sb*ca-cc*sa],[-sb,cb*sa,cb*ca]]
}
const times=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j]))
const turned=A=>[0,1,2].map(i=>A.map(r=>r[i]))
const frame=({rotation:r=[0,0,0]}={})=>basis(-r[0]/deg,r[1]/deg,-r[2]/deg)
// Two-bone solver. Call it after the body is posed: each foot goes to its rest spot plus {x,y,z} in the
// world, stays level (plus `toe` degrees of pitch) and the knee bends to reach it.
function stand(q,feet=()=>({})){
 // `loose` lets a foot slide sideways under its hip.
 const body=q.pose.heart??{},R=frame(body),back=turned(R),at=body.position??[0,0,0]
 for(const leg of legs){
  const {s,a,key}=leg,{x=0,y=0,z=0,toe=0,loose=0}=feet(leg)
  const goal=[s*hip.x+x-heart[0]-at[0],ankle.y+y-heart[1]-at[1],a*ankle.z+z-heart[2]-at[2]]
  const reach=()=>back.map((r,i)=>r[0]*goal[0]+r[1]*goal[1]+r[2]*goal[2]+heart[i]-[s*hip.x,hip.y,a*hip.z][i])
  goal[0]-=loose*reach()[0]/R[0][0]
  const [dx,dy,dz]=reach(),under=dy>0?1:-1,roll=atan2(-under*dx,under*dy),down=under*hypot(dx,dy)
  const far=max(abs(upper-lower)+.05,min(upper+lower-.02,hypot(down,dz)))
  const thigh=atan2(dz,down)-a*acos((upper**2+far**2-lower**2)/(2*upper*far))
  const shin=atan2(dz-upper*sin(thigh),down-upper*cos(thigh))
  const swing=wrap(thigh-atan2(a*(knee.z-hip.z),knee.y-hip.y)),bend=wrap(shin-atan2(a*(ankle.z-knee.z),ankle.y-knee.y)-swing)
  q.turn('leg'+key,swing*deg,0,roll*deg)
  q.turn('shin'+key,bend*deg)
  const M=times(turned(times(R,basis(swing+bend,0,roll))),basis(toe/deg,0,0))
  q.turn('foot'+key,atan2(M[2][1],M[2][2])*deg,asin(max(-1,min(1,-M[2][0])))*deg,atan2(M[1][0],M[0][0])*deg)
 }
}

// In death the telescope slides out of its cradle, tips over the front lip of the turntable and leans there
// with the bell on the floor. `free` is the length of barrel left behind the lip and `tip` 1 is contact.
const lips=[[28.9,-7.5],[28.6,-8.5],[27.95,-10]]
function spill(p,first,second,free,tip){
 const [H,D]=[p.pose.heart,p.pose.dome],[A,B]=[frame(H),frame(D)],[h,d]=[H.position??[0,0,0],D.position??[0,0,0]]
 const height=(x,y,z)=>{const v=[0,1,2].map(i=>B[i][0]*x+B[i][1]*(y-27.5)+B[i][2]*z+d[i]+(i===1?27.5:0));return A[1][0]*v[0]+A[1][1]*(v[1]-heart[1])+A[1][2]*v[2]+heart[1]+h[1]}
 const cradle=angle=>{
  const [s,c]=[sin(angle),cos(angle)],along=28.6*-s+8.5*c-free,over=max(...lips.map(([y,z])=>y*c-z*s))+2.1
  return {y:over*c-along*s,z:-over*s-along*c,s,c}
 }
 const low=angle=>{const {y,z,s,c}=cradle(angle);return min(...[[2.5,10.9],[2,11.6],[1,12.1]].flatMap(([k,l])=>sides.map(i=>height(i*k,y-k*c-(l+first+second)*s,z+k*s-(l+first+second)*c))))}
 let [a,b]=[0,1.3];for(let i=0;i<30;i++){const m=(a+b)/2;if(low(m)>.03)a=m;else b=m}
 const {y,z}=cradle(a*tip)
 p.turn('scope',-a*tip*deg);p.move('scope',0,y-31,z-.5)
 p.move('tube',0,0,-first);p.move('lens',0,0,-second)
}

// The dome turns in steps of one tooth pair and its pinion runs the other way, 12 teeth on 8.
function dial(q,yaw){
 q.turn('dome',0,yaw)
 q.turn('pinion',0,-1.5*yaw)
}
// Slide both shutter doors apart. 1 is fully open.
const open=(q,k)=>{for(const s of sides)q.move('shutter'+(s+2),s*3*k,0,0)}
const scope=(q,pitch,first,second=first)=>{
 q.turn('scope',pitch)
 q.move('tube',0,0,-first)
 q.move('lens',0,0,-second)
}

export default {
 id:'dome_walker',action:'sight',version:[1,1,0],
 story:'A small observatory on four jointed brass legs. It walks to the open skylights, plants its feet and opens the dome to look for the evening star.',
 view:{span:52,center:22,yaw:.58,pitch:.2},size:{width:1.1,height:2.2},egg:['#2b243b','#bf904e'],
 build({j,b}){
  // Undercarriage: belly lamp, chassis and the two hip axles.
  b('ink',0,16,0,14,3,14)
  b('bronze',0,14,0,8,2,9)
  b('jade',0,13,0,4,1,4)
  for(const a of sides)b('bronze',0,16.2,a*5.7,18,2,2)
  // Octagonal cabin between an ink-banded sill and an enamel cornice.
  b('ink',0,21,0,15,8,11)
  b('ink',0,21.2,0,11,8,15)
  b('ink',0,21.35,0,13,8,13)
  b('blade',0,18.3,0,17,1,12)
  b('blade',0,18,0,12,1,17)
  b('enamel',0,25.6,0,18,2,12)
  b('enamel',0,25.2,0,12,2,18)
  b('gold',0,24.8,0,16,2,16)
  b('ink',0,26.5,0,10,2,10)
  b('window',0,21.4,-8.4,10,7,2)
  for(const s of sides){
   b('bronze',s*7.9,21.8,0,1,5,5)
   b('jade',s*8.3,21.8,0,1,3,3)
   for(const a of sides)b('bronze',s*6.8,21.4,a*6.8,1,6,1)
  }
  b('bronze',0,21.2,7.6,6,5,1)
  b('gold',-1.8,21.2,8.3,1,2,1)
  // The drive that turns the dome.
  b('bronze',8.7,24,8.7,4,3,4)
  b('ink',8.7,26.2,8.7,2,2,2)
  j('pinion',8.7,27.4,8.7)
  b('gold',8.7,27.4,8.7,4,1,4)
  b('gold',8.7,27.7,8.7,4,1,4,0,0,45)
  b('jade',8.7,28.5,8.7,2,1,2)

  // Toothed turntable and the stepped shell, open along a slit that runs from the front over the crown.
  j('dome',0,27.5,0)
  b('gold',0,27.8,0,17,1,9)
  b('gold',0,28.1,0,9,1,17)
  b('ink',0,28.4,-3,6,1,9)
  for(let i=0;i<12;i++){
   const t=i*PI/6
   b('gold',8.5*sin(t),27.45,8.5*cos(t),2,1,3,0,0,30*i)
  }
  for(const s of sides){
   b('enamel',s*5.5,29.7,0,5,3,8)
   b('enamel',s*4.8,29.4,0,3,3,13)
   b('enamel',s*4.6,30,0,2,3,15)
   b('enamel',s*5.3,32.6,0,4,3,7)
   b('enamel',s*4.7,33.05,0,2,3,11)
   b('enamel',s*4.1,35.15,0,2,2,7)
   // Ribs over the flank.
   b('gold',s*8.2,30,0,1,3,3)
   b('gold',s*7.2,33.3,0,1,4,2,s*28)
   b('gold',s*5.6,35.1,0,3,1,1,-s*32)
  }
  b('enamel',0,30.3,5.2,9,3,6)
  b('enamel',0,33.3,4.6,8,3,4)
  b('enamel',0,35.4,3,7,2,4)
  b('gold',0,30,8.4,3,3,1)
  b('gold',0,33.4,7.1,2,4,1,0,-28)
  b('gold',0,36.1,5.2,1,1,3,0,32)
  b('gold',0,36.6,3.4,5,1,4)
  b('gold',0,37.6,3.4,2,1,2)
  b('star',0,38.5,3.4,1,1,1)

  // Telescope: a fixed barrel with two draw tubes and the lens bell. The glint rays hide in the bell.
  j('scope',0,31,.5,'dome')
  b('gold',0,31,-4,4,4,9)
  b('ink',0,31,.3,7,2,2)
  j('tube',0,31,-4,'scope')
  b('ivory',0,31,-4.2,3,3,8)
  j('lens',0,31,-4,'tube')
  b('bronze',0,31,-4.4,2,2,8)
  b('ink',0,31,-9.4,5,5,2)
  b('gold',0,31,-10.6,4,4,1)
  b('star',0,31,-11.1,2,2,1)
  j('glint',0,31,-9.5,'lens')
  b('star',0,31,-9.5,3,1,1)
  j('flare',0,31,-9.4,'lens')
  b('star',0,31,-9.4,1,3,1)

  // Shutter doors lie just outside the shell and meet over the slit.
  for(const s of sides){
   j('shutter'+(s+2),s*1.7,34,-6,'dome')
   b('ivory',s*1.7,35.2,-5.6,3,5,1,0,45)
   b('ivory',s*1.95,37,-1.4,3,1,5)
   b('gold',s*1.7,36.1,-6.2,1,2,1,0,45)
  }

  for(const {s,a,key} of legs){
   const x=s*hip.x,out=s*1.78
   const mid=[(hip.y+knee.y)/2,a*(hip.z+knee.z)/2],tilt=a*deg*atan2(hip.y-knee.y,knee.z-hip.z),lean=a*deg*atan2(knee.z-ankle.z,knee.y-ankle.y)
   j('leg'+key,x,hip.y,a*hip.z)
   b('gold',x,hip.y,a*hip.z,4,5,5)
   b('bronze',x,hip.y,a*hip.z,5,4,4,0,45)
   b('jade',x+s*2.6,hip.y,a*hip.z,1,2,2)
   b('ink',x,mid[0],mid[1],3,3,8,0,tilt)
   b('enamel',x+out,mid[0],mid[1],1,4,5,0,tilt)
   j('shin'+key,x,knee.y,a*knee.z,'leg'+key)
   b('gold',x,knee.y,a*knee.z,4,4,4,0,lean)
   b('ink',x,knee.y,a*knee.z,5,2,2,0,lean)
   const down=k=>[knee.y+(ankle.y-knee.y)*k,a*(knee.z+(ankle.z-knee.z)*k)]
   b('bronze',x,...down(.45),3,5,3,0,lean)
   b('gold',x,...down(.71),4,1,4,0,lean)
   b('ivory',x,...down(.77),2,5,2,0,lean)
   j('foot'+key,x,ankle.y,a*ankle.z,'shin'+key)
   b('ink',x,ankle.y,a*ankle.z,5,2,2)
   b('gold',x,2.4,a*ankle.z,4,1,4)
   b('bronze',x,1.02,a*ankle.z,6,2,6)
   for(const e of sides)b('ink',x+e*1.7,.9,a*(ankle.z+3.1),2,1,2)
  }
 },
 clips:{
  idle:[3,(q,u)=>{
   const t=3*u,yaw=keys(u,[.03,0],[.17,30],[.38,30],[.51,0],[.54,0],[.68,-30],[.85,-30],[.98,0])
   // Every stop of the heavy dome knocks the body round a little on its planted feet.
   const knock=[.17,.51,.68,.98].reduce((v,at,i)=>v+[1,-1,-1,1][i]*(ring(t,3*at-.06,3.4,6)+ring(t+3,3*at-.06,3.4,6)),0)
   q.move('heart',0,-.35*(1-cos(TAU*u)),0)
   q.turn('heart',0,.9*knock,.5*knock)
   stand(q)
   dial(q,yaw)
   const focus=hold(u,.2,.26,.32,.38),again=hold(u,.7,.75,.8,.85)
   scope(q,0,1.6*focus+.8*again,1.2*focus+2*again)
   open(q,.16*hold(u,.18,.21,.36,.4)+.16*hold(u,.68,.71,.82,.86))
  }],
  walk:[1.2,(q,u)=>{
   const lag=cos(TAU*(u+.05)),step=(4*u+.02)%1,thump=step<.7?sin(PI*step/.7)**2:0
   q.move('heart',-2*lag,-1.1-.55*thump,.4*sin(2*TAU*u))
   q.turn('heart',-1.5+1.1*sin(2*TAU*u+.6),1.6*sin(TAU*u),2.4*lag)
   // The feet cover the ground at the walking speed of the entity: 20.4 units per second.
   const duty=.62,reach=7.6
   stand(q,({s,a})=>{
    const t=(u+({'1,1':0,'1,-1':.75,'-1,1':.5,'-1,-1':.25})[[s,a]])%1
    if(t<duty)return {z:-reach+2*reach*t/duty}
    const k=(t-duty)/(1-duty)
    // The foot already moves back with the floor when it leaves and when it lands.
    const back=2*reach*(1-duty)/duty*k*(1-k)*(1-2*k)
    return {z:reach-2*reach*smooth(k)+back,y:3.4*sin(PI*k**.9)**1.5,toe:9*sin(PI*k)*(1.7*k-1)}
   })
   dial(q,-2.4*sin(TAU*(u-.08)))
   scope(q,0,.35*(1+sin(2*TAU*u-.6)))
  }],
  sight:[3,(q,u)=>{
   const t=3*u
   const sink=keys(u,[0,0],[.05,-.5],[.13,3.9,'in'],[.17,3.1],[.21,3.4],[.85,3.4],[.94,-.45],[1,0])
   q.move('heart',0,-sink,0)
   const kick=ring(t,1.2,4,7)+ring(t,1.42,4,7)
   q.turn('heart',keys(u,[.24,0],[.34,2.2],[.8,2.2],[.9,0])-.9*kick,0,0)
   stand(q)
   const parted=keys(u,[.12,0],[.16,.22,'snap'],[.19,.22],[.26,1.06],[.29,1],[.86,1],[.93,.12],[.94,.12],[.97,0,'in'])
   open(q,parted)
   const raised=keys(u,[.24,0],[.33,45],[.36,41],[.39,42],[.5,42],[.57,49],[.7,40],[.76,42],[.84,-.6],[.87,0])
   const first=keys(u,[.33,0],[.4,5.3,'in'],[.42,4.7],[.44,5],[.74,5],[.8,0,'in']),second=keys(u,[.4,0],[.47,5.3,'in'],[.49,4.7],[.51,5],[.7,5],[.75,0,'in'])
   scope(q,raised,first,second)
   dial(q,keys(u,[.44,0],[.54,-24],[.57,-22],[.72,16],[.75,16],[.84,0,'back']))
   const flash=hump(u,.56,.7)
   // The star shows in the lens: two thin rays shoot out of the bell, turn and sink back.
   // They wind back to rest unseen.
   const out=smooth(hump(u,.55,.71)*4)
   for(const [ray,x,y] of [['glint',1.4,-.5],['flare',-.5,1.4]]){
    q.move(ray,0,0,-2.7*out)
    q.size(ray,1+x*flash,1+y*flash,1)
    q.turn(ray,0,0,50*smooth((u-.56)/.14)*(1-smooth((u-.73)/.22)))
   }
  }],
  hit:(q,u)=>{
   const jolt=sin(PI*min(1,u*1.25))*(1-.35*u)*(u<.8?1:0)-.16*hump(u,.72,1)
   q.move('heart',0,-1.6*jolt,2.3*jolt)
   q.turn('heart',6.5*jolt,-3*jolt,-6*jolt)
   stand(q)
   dial(q,-15*hump(u,.05,.97))
   q.move('lens',0,0,-1.6*hump(u,.15,.9))
   open(q,.3*hump(u,.05,.8))
  }
 },
 death:[2.4,'The front left knee gives way and the observatory crashes onto that corner. The rear left leg folds next, then both right legs. The dome jumps off its teeth and the telescope slides out over the edge until its lens rests on the floor.',(p,u)=>{
  const t=2.4*u
  // Falls of the front left corner, the rear left corner and the right side.
  const one=drop((u-.12)/.16),two=drop((u-.38)/.1),three=drop((u-.5)/.12),strain=hold(u,.28,.31,.35,.4)*sin(TAU*9*u)
  const thud=1.4*bounce(u,.67,.045),knock=1.2*bounce(u,.505,.03)
  p.turn('heart',-13*one+8*two+1*three+.8*strain-thud,3*one-1*two,-12*one-2.5*two+10.5*three+.6*strain+knock-thud)
  // Height of the lowest corner of the undercarriage over the floor.
  const clear=keys(u,[.12,12.5],[.28,4.4,'in'],[.31,5.1],[.34,4.7],[.38,4.7],[.48,1.6,'in'],[.505,2.1,'out'],[.53,1.6,'in'],[.62,0,'in'],[.665,.8,'out'],[.71,0,'in'])
  const R=frame(p.pose.heart),low=min(...[[2.1,12.44,2.1],[4,13,4.5],[7,14.5,7]].flatMap(([x,y,z])=>sides.flatMap(i=>sides.map(k=>R[1][0]*i*x+R[1][1]*(y-heart[1])+R[1][2]*k*z))))
  p.move('heart',0,clear-low-heart[1],0)
  const slip={
   '31':[[.11,0],[.27,5,'in'],[.5,5],[.62,6,'in']],
   '33':[[.14,0],[.28,2,'in'],[.38,2],[.48,9.6,'in'],[.51,10,'out']],
   '11':[[.14,0],[.28,.8,'in'],[.49,.8],[.58,8.2,'in'],[.65,9,'out']],
   '13':[[.14,0],[.28,.8,'in'],[.5,.8],[.6,8.2,'in'],[.67,9,'out']]
  },give={'31':.12,'33':.36,'11':.48,'13':.5}
  stand(p,({a,key})=>({z:a*keys(u,...slip[key]),loose:smooth((u-give[key])/.14)}))
  const off=drop((u-.54)/.1),dome=8*off-2*bounce(u,.69,.05)
  p.turn('dome',-dome,keys(u,[0,0],[.08,8],[.13,4],[.27,-6],[.5,-6],[.68,4,'out']),-.6*dome)
  p.move('dome',0,8*sin(dome*1.15/deg),-.4*off)
  p.turn('pinion',0,keys(u,[0,0],[.08,-12],[.13,-6],[.27,9],[.5,9],[.62,30,'out']))
  // The first crash shakes the doors and the draw tubes loose, the last one throws the telescope out.
  const out=keys(u,[.26,0],[.31,.24,'out'],[.5,.28],[.6,.45,'in'],[.69,1,'out'],[.75,1],[.775,.9,'out'],[.81,1])
  p.move('shutter1',-3.5*keys(u,[.25,0],[.3,.35,'out'],[.5,.35],[.6,1,'in'],[.64,.88],[.68,1]),0,0)
  p.move('shutter3',2.6*keys(u,[.25,0],[.3,.12,'out'],[.5,.12],[.61,1,'in'],[.65,.86],[.69,1]),0,0)
  spill(p,6.2*out,6.2*out,keys(u,[.56,9],[.7,3.5]),drop((u-.61)/.14))
 }]
}
