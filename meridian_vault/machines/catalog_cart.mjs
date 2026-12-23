// A rolling card catalog with a reading lamp.
// The chassis, fenders and wheels stay on the floor. The cabinet rocks above them on four springs.
import {TAU,smooth,hump,hold,drop,bounce,shudder,recoil,sides} from '../kit.mjs'
import {bob} from './parts.mjs'
const {sin,cos,exp,min,PI}=Math

// Wheel radius, hub center and half the wheelbase.
const R=4,HUB=8.1,BASE=6.3
const wheelAt=(s,a)=>'wheel'+(s+2)+(a+2)
// Twelve drawers: three columns from front to back and two rows on each flank.
const drawers=sides.flatMap(s=>[0,1].flatMap(row=>[0,1,2].map(col=>({s,row,col,name:'drawer'+(s+2)+row+col}))))
const pull=(q,{name,s},v)=>q.move(name,s*v,0,0)
// The lamp: arm hinge, elbow and shade hinge follow from the two rest angles.
const LEAN=20,RISE=14,TILT=28,rad=a=>a*PI/180
const A=[24,6.3],B=[A[0]+6*cos(rad(LEAN)),A[1]+6*sin(rad(LEAN))],C=[B[0]+7*sin(rad(RISE)),B[1]-7*cos(rad(RISE))]
// Something strikes the case at x=0: it jumps, swings back and dies away.
const knock=(x,w=.03)=>x<=0?0:exp(-x/w)*sin(1.9*x/w)*2

// Half sizes and turns of the loose wheel's boxes, to rest it on the floor at any lean.
const treads=[0,1,2,3,4,5].map(i=>({turn:30*i,width:i%2?2:3}))
const tire=[...treads.map(({turn,width})=>[0,width/2,4,1,turn]),[-1.5,.5,2,2,0]]
function rideHeight(spin,lean){
 let low=0
 for(const [x,w,h,d,turn] of tire)for(const i of sides)for(const j of sides)for(const k of sides){
  const a=rad(spin+turn),y=j*h*cos(a)-k*d*sin(a)
  low=min(low,y*cos(rad(lean))+(x+i*w)*sin(rad(lean)))
 }
 return -low
}

// The roller blind over the window: 1 is shut. The front slat stops halfway and the rear one goes on to the sill.
const blind=(q,k)=>{q.move('slat1',0,-2.1*k,0);q.move('slat2',0,-3.9*k,0)}
// The cabinet on its springs after a push at x=0, in seconds. The first swing peaks near 1.
const sway=(x,w=.17)=>x<=0?0:1.9*exp(-x/w)*sin(TAU*x/.56)

export default {
 id:'catalog_cart',action:'file',version:[1,1,0],
 story:'A card catalog on four sprung wheels with a jointed reading lamp for a head. It reads each returned card, files it and rolls to whoever needs the next one.',
 view:{span:46,center:15,yaw:.6,pitch:.22},size:{width:1,height:1.3},egg:['#98643e','#4df4ce'],
 build({j,b}){
  // Chassis: a dark deck on two axles, with fenders, a striped bumper and headlamps.
  b('ink',0,7.4,0,12,3,19)
  b('bronze',0,4.6,0,6,3,7)
  b('gold',0,4.5,0,7,1,3)
  for(const a of sides){
   b('bronze',0,R,a*BASE,13,2,2)
   for(const s of sides)b('ink',s*4,5.2,a*BASE,2,2,3)
  }
  b('enamel',0,7.4,-10,11,4,2)
  b('blade',0,6.1,-11.4,13,2,1)
  for(const s of sides){
   b('gold',s*3.7,8.4,-11,3,3,1)
  }
  b('enamel',0,7.4,9.9,11,4,1)
  b('gold',0,6.8,10.9,3,2,2)
  for(const s of sides){
   b('copper',s*4.2,7.6,10.2,2,1,1)
   for(const a of sides){
    b('enamel',s*8.2,9.1,a*BASE,5,1,5)
    for(const e of sides)b('enamel',s*8.4,7.75,a*BASE+e*3.75,4,1,4,0,e*45)
    b('gold',s*5,9.7,a*BASE,2,2,2)
   }
   b('bronze',s*7.6,6.7,0,4,1,3)
  }

  j('beams',0,8.4,-11.4)
  for(const s of sides)b('jade',s*3.7,8.4,-11.4,1,1,1)

  // Cabinet: a dark case behind bronze posts, a sill and a stepped cornice.
  j('body',0,10.3,0)
  b('ink',0,16,0,13,11,16)
  b('gold',0,10.8,0,16,1,19)
  b('enamel',0,21.3,0,17,1,20)
  b('gold',0,22,0,15,1,18)
  b('bronze',0,22.4,0,13,1,16)
  for(const s of sides){
   for(const a of sides){
    b('bronze',s*6.7,16,a*7.9,2,10,2)
    b('gold',s*6.3,23.2,a*7.9,1,2,1)
   }
  }
  b('window',0,16,-8.4,10,8,3)
  // A hood over the window hides two slats that drop like an eyelid.
  b('enamel',0,19.2,-10.2,11,3,2)
  b('enamel',0,16,8.2,10,10,1)
  // A library ladder hangs on the back.
  for(const s of sides)b('gold',s*3,16,9.2,1,9,1)
  for(const y of [13,15.5,18])b('ivory',0,y,8.9,6,1,1)
  // The card slot, two books and a desk bell on the roof.
  b('ink',0,22.7,-4.6,8,1,2)
  for(const a of sides)b('gold',0,22.9,-4.6+a*1.4,9,1,1)
  b('gold',0,23.2,A[1],5,1,4)
  b('ink',4.8,23.3,2.5,4,1,4)
  b('vermillion',-4.2,23.5,2,4,1,6)
  b('enamel',-4.3,24.5,1.8,4,1,5,0,0,12)

  for(const {s,row,col,name} of drawers){
   const y=13.5+5*row,z=(col-1)*4.6
   j(name,s*6.5,y,z,'body')
   b('bronze',s*3.7,y-.8,z,5,2,3)
   b('ivory',s*3.7,y+.7,z,4,2,2)
   b('bronze',s*6.7,y,z,1,4,4)
   b('ivory',s*7.1,y+.6,z,1,2,3)
   b('copper',s*7.5,y-1.1,z,1,1,2)
  }
  j('slat1',0,19,-10.2,'body')
  b('bronze',0,19,-10.2,8,2,1)
  j('slat2',0,19,-9.9,'body')
  b('bronze',0,19,-9.9,8,2,1)
  j('card',0,19.6,-4.6,'body')
  b('azure',0,16.1,-4.6,7,7,1)
  b('copper',1.6,19.8,-4.6,2,1,1)
  j('bell',4.8,22.9,2.5,'body')
  b('gold',4.8,24.2,2.5,3,1,3)
  b('gold',4.8,24.9,2.5,1,1,1)

  j('lamp',0,22.9,A[1],'body')
  b('ink',0,23.9,A[1],4,1,3)
  j('arm',0,...A,'lamp')
  b('bronze',0,(A[0]+B[0])/2,(A[1]+B[1])/2,3,6,2,0,LEAN)
  j('neck',0,...B,'arm')
  b('ink',0,...B,4,2,2,0,45)
  b('gold',0,(B[0]+C[0])/2,(B[1]+C[1])/2,2,2,7,0,RISE)
  j('bulb',0,...C,'neck')
  const shade=(paint,dy,w,h,d)=>b(paint,0,C[0]+dy*cos(rad(TILT))+.5*sin(rad(TILT)),C[1]+dy*sin(rad(TILT))-.5*cos(rad(TILT)),w,h,d,0,TILT)
  b('ink',0,...C,3,2,2,0,TILT)
  shade('enamel',-1.5,6,2,6)
  shade('gold',-2.9,7,1,7)
  j('glow',0,...C,'bulb')
  shade('jade',-3.4,5,1,5)

  // The left front wheel sits on its own root, so it can leave the cart.
  j('loose',HUB,R,-BASE,null)
  for(const s of sides)for(const a of sides){
   const x=s*HUB,z=a*BASE
   j(wheelAt(s,a),x,R,z,s>0&&a<0?'loose':'heart')
   // Six crossed bars make a round twelve-sided tire that rolls without a visible bump.
   for(const {turn,width} of treads)b('ink',x,R,z,width,8,2,0,turn)
   b('bronze',x-s*1.5,R,z,1,4,4)
   b('bronze',x+s*1.25,R,z,1,5,5,0,45)
   b('bronze',x+s*1.5,R,z,1,5,5)
   b('ivory',x+s*1.85,R,z,1,4,1)
   b('ivory',x+s*1.85,R,z,1,1,4)
   b('gold',x+s*2.2,R,z,1,2,2)
  }
 },
 spins:{wheels:{bones:sides.flatMap(s=>sides.map(a=>wheelAt(s,a))),axis:0,radius:R,rate:{walk:-360}}},
 clips:{
  idle:[4,(q,u)=>{
   // The lamp looks to one side, then to the other. In between a drawer peeks out and snaps shut.
   const look=hold(u,.06,.16,.34,.46)-hold(u,.6,.7,.84,.96)
   const nod=hump(u,.14,.24)+hump(u,.68,.78)
   const peek=hold(u,.38,.46,.52,.56),snap=knock(u-.55,.02)
   q.turn('lamp',0,30*look)
   q.turn('arm',1.5*bob(u,0,1)*sin(PI*u))
   q.turn('neck',-3*nod)
   q.turn('bulb',-7*nod+3*snap)
   q.move('drawer311',3*peek)
   q.turn('body',0,0,.6*snap)
   // The blind blinks at the snap and once more before the loop closes.
   blind(q,hump(u,.54,.61)+hump(u,.91,.97))
  }],
  walk:[1,(q,u)=>{
   // The wheels carry the cart. Only the sprung cabinet sways, and the lamp trails behind it.
   q.turn('body',-1.2+.3*bob(u,0,2),0,.9*bob(u))
   q.turn('lamp',0,5*bob(u,.1))
   q.turn('arm',3+1.5*bob(u,.4,2),0,-2*bob(u,-.12))
   q.turn('neck',2+2*bob(u,.3,2))
   q.turn('bulb',-4+3*bob(u,.15,2),0,-3*bob(u,-.2))
   for(const d of drawers)pull(q,d,.25+.2*bob(u,.17*d.col+.4*d.row+(d.s>0?0:.5)))
  }],
  file:[2.8,(q,u,t)=>{
   // The lamp looks at each bank of drawers and it opens. A card rises, the lamp bends over it, and it drops back.
   // Then the banks slam one after the other from back to front, and each one throws the cabinet over to the far side.
   let roll=0,trail=0
   for(const d of drawers){
    const {s,row,col}=d,bank=s>0?0:1
    const from=.1+.26*bank+.07*col+.04*row,shut=1.8+.4*bank+.1*(2-col)+.05*row
    const out=smooth((t-from)/.24)+.1*hump(t,from+.16,from+.46)+.16*hump(t,shut-.4,shut-.1)
    pull(q,d,(row?2.8:4.4)*out*(1-drop((t-shut+.15)/.15))+.6*hump(t,shut,shut+.15))
    // An open bank weighs its side down. The slam kicks the other way.
    roll+=s*(.95*sway(t-shut)-.2*out*(t<shut?1:0))
    trail+=s*sway(t-shut-.07)
   }
   const end=1-smooth((t-2.6)/.2)
   const rise=smooth((u-.22)/.1)+.06*hump(u,.29,.39),fall=drop((u-.53)/.07),card=rise*(1-fall)
   const read=hold(u,.3,.38,.5,.57),back=hump(u,.17,.33),ding=knock(u-.595,.03)
   const scan=sin(TAU*2*(u-.37)/.14)*hold(u,.36,.39,.48,.51)
   const slam=hump(t,1.95,2.25)+hump(t,2.35,2.65)
   q.turn('body',-.8*ding*end,0,roll*end)
   q.move('card',0,9.1*card)
   q.turn('lamp',0,-24*hump(t,0,.42)+24*hump(t,.3,.76)+9*scan)
   q.turn('arm',7*back-13*read-3*ding*end,0,-1.1*trail*end)
   q.turn('neck',4*back+25*read-4*ding*end)
   q.turn('bulb',-19*read+6*back+5*ding*end,0,-2*trail*end)
   q.size('glow',1+.14*read,1,1+.14*read)
   q.move('bell',0,-.35*hump(u,.58,.63)+.25*hump(u,.62,.68))
   // The blind squints while the lamp reads and flinches at each slam.
   blind(q,.45*read+.6*slam)
  }],
  hit:(q,u)=>{
   // The blow rocks the cabinet on its springs. The lamp whips behind it and every drawer rattles.
   const k=recoil(u),late=recoil(smooth((u-.1)/.9))
   q.turn('body',-2.5*k,0,4*k)
   q.turn('arm',-7*late,0,-6*late)
   q.turn('neck',-9*late)
   q.turn('bulb',14*late,0,-10*late)
   for(const d of drawers)pull(q,d,(d.row?1.5:1)*hump(u,.05+.06*d.col,.6+.1*d.col))
   q.move('bell',0,.25*hump(u,.1,.5))
   blind(q,.9*hump(u,0,.75))
  }
 },
 death:[2,'An axle nut snaps and the front wheel rolls away, then topples flat. The cabinet drops onto that corner, the drawers slide out downhill and the lamp goes dark and droops onto the roof as the blind rattles down over the window.',(p,u)=>{
  const jolt=shudder(u,.16,2),slump=drop((u-.13)/.17),knockdown=bounce(u,.35,.06)
  const tilt=17*slump-1.8*knockdown*(u>.3?1:0)
  // The corner drops around the line between the two wheels beside it.
  p.turn('heart',-.785*tilt,0,-.618*tilt)
  p.move('heart',0,-1.5*slump,0)
  p.turn('body',1.2*jolt,0,1.5*jolt-1.5*slump+2*knockdown)
  p.land()
  for(const s of sides)for(const a of sides)if(s<0||a>0)p.turn(wheelAt(s,a),-(s<0&&a>0?150:20)*smooth((u-.1)/.6))
  for(const d of drawers){
   const {s,row,col}=d,from=.24+.03*col+.04*row
   const slide=drop((u-from)/.16)-.12*bounce(u,from+.21,.05)
   pull(p,d,s>0?[4.6,3.2][row]*slide*[1,.55,.8][(col+row)%3]:.5*hump(u,.3,.42))
  }
  // The lamp flickers out while its joints give way one after the other.
  const flicker=u<.3?hump(u,.06,.12)+hump(u,.16,.21):smooth((u-.3)/.04)
  const sag=drop((u-.3)/.22),hang=drop((u-.36)/.22)
  p.move('glow',0,1.6*cos(rad(TILT))*min(1,flicker),1.6*sin(rad(TILT))*min(1,flicker))
  p.move('beams',0,0,.6*min(1,flicker))
  blind(p,drop((u-.36)/.12)-.3*hump(u,.48,.56))
  p.turn('arm',-6*sag+4*jolt)
  p.turn('neck',-17*sag+3*bounce(u,.56,.05))
  p.turn('bulb',-10*hang+6*bounce(u,.62,.05)-5*bounce(u,.7,.04))
  // The wheel slips off its axle, rolls on and falls over with its hub up.
  const slip=smooth((u-.04)/.14),run=smooth((u-.12)/.5),fall=drop((u-.42)/.24)
  const lean=6*hump(u,.05,.2)-5*hump(u,.2,.4)+90*fall-7*bounce(u,.72,.06)
  const spin=-6*run/R*180/PI,yaw=24*smooth((u-.06)/.14)
  p.turn('loose',0,yaw)
  p.move('loose',4.4*slip+6*run*sin(rad(yaw)),rideHeight(spin,lean)-R,-6*run*cos(rad(yaw)))
  p.turn(wheelAt(1,-1),spin,0,lean)
 }]
}
