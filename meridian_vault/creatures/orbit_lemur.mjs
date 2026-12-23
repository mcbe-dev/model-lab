import {TAU,smooth,hump,hold,bounce,recoil,shut,sides} from '../kit.mjs'
import {quadruped,limb,keys,ring,topple} from '../rig.mjs'
const {sin,cos,PI}=Math
const mist='272c42 3f4965 5f6d8a 8593aa abb8c6 d3dce0',pearl='6b708c 9aa0b4 c8ccd2 e8e8e2 f8f5ea ffffff',night='0f0c18 1a1626 282238 3a324d 534968 766a8c'
// The tail as a chain: length, thickness, lean from upright (positive leans back) and the way it faces.
// The hook turns toward the -X shoulder, so the hero view sees the whole question mark.
const tail=[['tail',6,5,55,0],['brush',7,6,30,6],['plume',7,6,10,16],['crook',7,7,-2,28],['curl',6,7,-30,42],['hook',6,7,-76,50],['tip',5,6,-122,50]]
// Three orbits: the tail bone that carries each, height along the bone, radius, tilt and the bead.
const orbits=[
 {on:'brush',up:.7,r:6.2,bar:5,lean:10,tilt:14,way:1,at:215,bead:['plain:copper',2]},
 {on:'plume',up:.66,r:8.5,bar:7,lean:-4,tilt:-12,way:-1,at:150,bead:['lamp:jade',3]},
 {on:'crook',up:.68,r:6.9,bar:6,lean:-10,tilt:11,way:1,at:300,bead:['plain:ivory',2]}]
// Joints of the tail and centres of the rings, worked out once for the boxes and the springs.
let at=[0,13.4,7]
const links=tail.map(([name,h,w,lean,way])=>{
 const a=lean*PI/180,c=way*PI/180,[x,y,z]=at,on=v=>[x+v*sin(a)*sin(c),y+v*cos(a),z+v*sin(a)*cos(c)]
 at=on(h-1.6)
 return {name,h,w,lean,way,base:[x,y,z],on}
})
const chain=links.map(l=>l.name),hubs=orbits.map(o=>{const l=links.find(l=>l.name===o.on);return l.on((l.h-1.6)*o.up)})
const orbit=(q,turns,{wide=[1,1,1],rise=[0,0,0],tip=1}={})=>orbits.forEach(({lean,tilt,way,at},i)=>{
 q.move('orbit'+i,0,rise[i],0);q.turn('orbit'+i,-lean*tip,0,tilt*tip);q.turn('ring'+i,0,at+way*360*(turns[i]??turns));q.size('ring'+i,wide[i],1,wide[i])
})
// Where the fallen tail and its rings come to rest: turns of every tail joint, then shift, lean and turns of every ring.
const bow=[[37,0,0],[37,-5,-3.5],[36,-7,-9.5],[33,-7.5,-15.5],[47,1,-33.5],[50.5,19,-52.5],[43.5,23.5,-55]]
const laid=[
 {move:[.4,-.9,-.4],lean:[28.3,-27.8,39.7],turns:1.528},
 {move:[2.2,0,.2],lean:[22,0,45.5],turns:1.292},
 {move:[1.1,-1.4,-.5],lean:[12.8,27.8,51.1],turns:1.292}]
// Shut the eyes for longer: they sink into the head and the painted lids show.
const close=(q,w)=>q.size('eyes',1,1-.88*w,1-.95*w)
// Curl a joint of the hook further down (positive) or open it, in the plane in which it hangs.
const curl=(q,bone,a)=>q.turn(bone,-.64*a,0,.77*a)

export default {
 id:'orbit_lemur',action:'salute',
 story:'A grey lemur whose tail carries three brass orbit rings. It sits up to greet the morning lamps with its arms open.',
 view:{span:51,center:20.2,yaw:.6,pitch:.2},size:{width:.7,height:1.4},egg:['#8593aa','#1a1626'],
 limbs:quadruped,
 springs:{
  ear1:{hz:4,damp:.4,limit:18},ear3:{hz:4,damp:.4,limit:18},
  ...Object.fromEntries(chain.map((n,i)=>[n,{hz:3,damp:.5-.02*i,limit:7}])),
  ...Object.fromEntries(hubs.map(([x,y,z],i)=>['orbit'+i,{hz:2,damp:.4,limit:6,tip:[x,y+8,z]}]))
 },
 ramps:{mist,pearl,night,amber:'1a1626 7a3d12 c9812c f0a93a ffd06a fff1bb'},
 surfaces:{
  // Calm grey fur. The belly and the lower edge of the flanks are white.
  pelt({x,y,W,H,side,seed,hash}){
   const white=pearl.split(' '),r=hash(x+2*seed,(y+x%2)>>1,seed)
   if(side==='bottom')return x===0||x===W-1?3:white[r<.2?2:3]
   if(side==='top')return x===0||x===W-1?3:r<.14?2:r>.86?4:3
   if(side!=='back'&&y>=H-1-(x*2+seed)%3%2)return white[y===H-1?2:3]
   return y===0?4:r<.12?2:r>.9?4:3
  },
  // The same fur for the limbs, darker toward the hands.
  down({x,y,W,H,side,seed,hash}){
   const r=hash(x+2*seed,y>>1,seed)
   return side==='bottom'?1:side==='top'?3:y===0?4:y>=H-2?2:r<.14?2:r>.86?4:3
  },
  // Shaded corners make the haunch read as a round muscle.
  haunch({x,y,W,H,side,seed,hash}){
   const i=Math.min(x,W-1-x)+Math.min(y,H-1-y),r=hash(x+2*seed,y>>1,seed)
   return side==='bottom'?x%2+1:side==='top'?r<.2?2:3:side==='front'?r<.2?1:2:i===0?2:y===H-1?2:y<2&&i>1?4:r<.1?2:3
  },
  brass({side}){return side==='bottom'?4:side==='top'?5:4},
  // One band of the tail. White fur ends in loose locks over the dark band below.
  band({x,y,W,H,side,seed,hash,ramp}){
   const r=hash(x+seed,y>>1,seed)
   if(side==='top'||side==='bottom')return r<.2?2:3
   if(y===H-1&&ramp[5]==='ffffff'&&(x*2+seed)%5<2)return night.split(' ')[3]
   return y===0?4:y===H-1?2:r<.16?2:r>.86?4:3
  }
 },
 inks:{w:'f8f5ea',k:'1a1626',K:'282238',h:'c8ccd2',a:'f0a93a',A:'ffd06a',Y:'fff1bb',o:'c9812c',p:'a98a9c',P:'8a6c84'},
 marks:{
  // The dark patches carry the pale curve of a closed lid. It shows when the eyes sink behind it.
  face:{front:[
   '..........',
   '.ww....ww.',
   'wkkkwwkkkw',
   'kkkkwwkkkk',
   'khkhwwhkhk',
   'kkhkwwkhkk',
   'wkkkwwkkkw',
   'wwwwwwwwww'],
   side:[
   '.......',
   '.......',
   'w......',
   'kw.....',
   'kww....',
   'kww....',
   'www....',
   'wwww...']},
  eye:{front:['YAa','Aka','aoo']},
  muzzle:{front:['kk','32'],side:['k43','322'],top:['34','43','kk']},
  ear:{front:['_www_','wwpww','wppPw','wpPPw','.www.'],back:['_===_','==-==','=-==-','==-==','====='],side:['__','..','..','..','..'],top:['_..._','_..._']},
  hand:{front:['434','2k2'],bottom:['ppp','1P1','p1p']},foot:{front:['434','2k2']}
 },
 build({j,b}){
  j('torso',0,10,2)
  b('pelt:mist',0,10,-2.6,6,6,7)
  b('pelt:mist',0,11.4,4,6,7,7,0,-6)
  b('fur:pearl',0,9.5,-6,4,5,2)
  b('fur:pearl',0,12.4,-6.9,5,4,4,0,-24)
  j('head',0,13,-5.5,'torso')
  b('fur:mist@face',0,17,-9.1,10,8,7)
  b('haunch:mist',0,21.3,-8.6,8,1,5)
  b('fur:pearl',0,13.75,-13.3,4,2,2)
  b('fur:night@muzzle',0,14,-14.75,2,2,3)
  for(const s of sides){j('ruff'+(s+2),s*4,14.8,-9.8,'head');b('fur:pearl',s*4.3,14.8,-9.8,3,3,3,0,0,s*45)}
  j('eyes',0,16.5,-12.4,'head')
  b('eye:amber@eye',-2.5,16.5,-12.4,3,3,1)
  b('eye:amber@eye',2.5,16.5,-12.4,3,3,1)
  for(const s of sides){
   j('ear'+(s+2),s*4,19.6,-7.6,'head')
   b('fur:pearl@ear',s*5.4,21.2,-7.6,5,5,2,-s*28)
  }
  links.forEach(({name,h,w,lean,way,base,on},n)=>{
   j(name,...base,n?chain[n-1]:'torso')
   b(n%2?'band:pearl':'band:night',...on(h/2-.8),w,h,w,0,lean,way)
   if(name==='tip')b('band:night',...on(h),4,2,4,0,lean,way)
   orbits.forEach(({on:bone,r,bar,bead:[paint,size]},i)=>{
    if(bone!==name)return
    const [x,y,z]=hubs[i]
    j('orbit'+i,x,y,z,name);j('ring'+i,x,y,z,'orbit'+i)
    for(let k=0;k<8;k++)b('brass:gold',x+r*sin(k*TAU/8),y+k%2*.25,z+r*cos(k*TAU/8),bar,1,1,0,0,k*45)
    b(paint,x,y,z+r+.75,size,size,size)
   })
  })
  for(const s of sides){
   limb(j,b,(s+2)+'1',{hip:[s*2.2,9,-4],knee:[s*2.2,5.4,-3.2],ankle:[s*2.2,2,-4],thigh:['down:mist',3,3],shin:['down:mist',2,2],paw:['plain:night@hand',3,3]})
   j('leg'+(s+2)+'3',s*2.75,11,5.4)
   b('haunch:mist',s*2.75,10,5.2,3,6,6,0,10)
   b('down:mist',s*2.75,7.2,4,2,5,4,0,24)
   j('shin'+(s+2)+'3',s*2.75,6.4,3.4,'leg'+(s+2)+'3')
   b('down:mist',s*2.75,4.4,5,2,6,2,0,-34)
   j('paw'+(s+2)+'3',s*2.75,2,6.6,'shin'+(s+2)+'3')
   b('plain:night@foot',s*2.75,1,5.4,3,2,5)
  }
 },
 clips:{
  idle:[4.5,(q,u)=>{
   const [yaw,tilt,up]=keys(u,[.09,[0,0,0]],[.125,[17,7,1],'out'],[.27,[17,7,1]],[.31,[-19,-13,3],'out'],[.5,[-19,-13,3]],[.545,[0,0,0]],[.68,[0,0,0]],[.73,[-7,5,15],'out'],[.85,[-7,5,15]],[.91,[0,0,0]])
   const breath=1-cos(TAU*2*u),call=hold(u,.6,.7,.8,.92)
   q.move('torso',.012*yaw,-.16*breath,0);q.turn('torso',.4*breath,.1*yaw,.06*yaw)
   q.turn('head',up-.6*breath,yaw,tilt)
   q.size('eyes',1,shut(u,.105,4.5)*shut(u,.29,4.5)*shut(u,.56,4.5)*shut(u,.9,4.5))
   q.turn('ear1',-20*hump(u,.4,.44)-20*hump(u,.445,.485),0,0);q.turn('ear3',-20*hump(u,.17,.21),0,0)
   // The hook beckons once and the lemur looks up at it.
   const sway=k=>1-cos(TAU*k*u)
   q.turn('tail',.8*sway(1),0,1.5*sway(1));q.turn('plume',0,0,-2*sway(2))
   curl(q,'curl',-9*call-1.2*sway(2));curl(q,'hook',-13*call-1.6*sway(2))
   curl(q,'tip',-24*call+20*(hump(u,.7,.76)+hump(u,.76,.82))-2.4*sway(2))
   orbit(q,u)
  }],
  // Four strides to one turn of the rings.
  walk:[2.2,(q,u)=>{
   const c=TAU*4*u
   q.walk(u,{gait:'trot',cycles:4,duty:.55,reach:2.9,lift:1.8,toe:26,bob:.45,pitch:1.6,roll:2,yaw:2})
   q.turn('head',-2-2.2*sin(2*c-1),-2*sin(c+1.2),-1.4*cos(c-.6))
   // The flag leans against each step and the sway climbs from the root to the hook.
   chain.forEach((n,i)=>q.turn(n,i?.8*sin(2*c-.6*i):-4,0,(i<3?2.2:1.3)*sin(c-.55*i)))
   orbit(q,u)
  }],
  salute:[3.4,(q,u)=>{
   const sit=keys(u,[.03,0],[.09,-.07],[.22,1.04],[.27,1],[.8,1],[.92,-.03],[.97,0]),air=hold(u,.09,.13,.86,.9)
   const open=keys(u,[.2,0],[.32,1.07,'out'],[.38,1],[.75,1],[.83,0]),bask=hold(u,.32,.4,.72,.8)
   const grow=keys(u,[.22,0],[.4,1.08],[.46,1],[.74,1],[.88,0]),breath=sin(TAU*2*(u-.4)/.34)*bask,step=keys(u,[.09,0],[.2,1],[.8,1],[.92,0])
   q.turn('torso',64*sit+4*bask+1.2*breath,-14*sit);q.move('torso',0,-2.6*sit,1*sit)
   q.turn('head',-54*sit+10*bask+2*breath)
   q.limp(air,'leg11','leg31')
   for(const s of sides){
    const k=s+2
    q.move('leg'+k+'1',s*.6*open,0,-.6*open);q.turn('leg'+k+'1',18*air,0,air*s*(114*open+3*breath));q.turn('shin'+k+'1',-34*air*(1-open));q.turn('paw'+k+'1',10*air,0,-air*s*96*open)
    q.foot('leg'+k+'3',{x:s*1.2*step,z:-1.5*step,y:.9*(hump(u,.08,.21)+hump(u,.79,.93)),yaw:-s*14*step})
    q.foot('leg'+k+'1',{y:4*hold(u,.07,.13,.88,.95),z:-1*hold(u,.09,.13,.88,.95)})
   }
   q.size('eyes',1,shut(u,.05,3.4));close(q,hold(u,.34,.38,.72,.77))
   // The question mark opens into a tall plume and the rings climb it, wider and wider.
   q.move('tail',0,1.6*sit,1.2*sit);q.turn('tail',-50*sit+11*grow);q.turn('brush',-24*grow);q.turn('plume',-2*grow)
   curl(q,'curl',-22*grow);curl(q,'hook',-42*grow);curl(q,'tip',-48*grow)
   orbit(q,2*smooth((u-.1)/.84),{wide:[1,1-.08*grow,1+.24*grow],rise:[6*grow,9.5*grow,10.5*grow]})
   q.firm(.7*bask,...chain)
  }],
  hit:[.4,(q,u)=>{
   const k=recoil(u)
   q.move('torso',0,-1.2*k,1.5*k);q.turn('torso',5*k,0,-4*k)
   q.turn('head',12*k,-15*k,-7*k)
   close(q,hold(u,0,.1,.6,.9))
   for(const s of sides)q.turn('ear'+(s+2),-26*k,0,s*8*k)
   // The whip runs up the tail, joint after joint, and tips every ring another way.
   chain.forEach((n,i)=>{const w=hump(u,.02+.06*i,.52+.07*i);i<4?q.turn(n,(i?-6:-12)*w,0,3*w):curl(q,n,-15*w)})
   orbit(q,0)
   orbits.forEach((o,i)=>{const w=sin(TAU*1.5*u)*(1-u);q.turn('orbit'+i,[10,-9,8][i]*w,0,[-8,10,-9][i]*w)})
   q.firm(1,...chain,'orbit0','orbit1','orbit2')
  }]
 },
 death:[2.4,'The lemur sways, slumps onto its side and lays its ringed tail along the floor while the rings slow down and settle around it.',(q,u,t)=>{
  const shock=hold(u,0,.06,.1,.2),{kneel,roll}=topple(q,u),rest=smooth((u-.46)/.16)
  q.turn('torso',6*shock,0,7*sin(TAU*u/.3)*hump(u,.02,.3))
  // Short arms and long hind legs: the rump sinks first so that all four hands stay down.
  const sag=kneel*(1-roll)
  q.turn('torso',23*sag);q.turn('head',-20*sag);for(const s of sides){q.turn('leg'+(s+2)+'1',-10*sag);q.turn('shin'+(s+2)+'1',-6*sag)}
  // The head is wider than the body, so the neck lifts it and the lower ear folds away.
  q.turn('head',14*shock-10*rest,0,-5*shock+4*bounce(u,.57,.06));q.move('head',1.4*roll,0,0);q.move('ruff1',1.6*roll,0,0)
  q.move('heart',-14*roll,0,-5*roll)
  q.turn('ear1',-22*shock,0,-34*roll);q.move('ear1',1.4*roll,0,0);q.turn('ear3',-22*shock,0,-8*rest)
  close(q,Math.max(hold(u,0,.05,.1,.18),smooth((u-.5)/.08)))
  // The tail comes down a moment after the body, joint after joint, in a wide bow around the feet.
  bow.forEach((v,i)=>{const w=smooth((u-.32-.014*i)/(.23+.012*i));q.turn(chain[i],...v.map(a=>a*w))})
  q.turn('tail',0,6*hump(u,.4,.6)+2*hump(u,.6,.7),-60*(roll-smooth((u-.36)/.18)))
  const spin=1-(1-smooth(u/.72))**1.5
  orbit(q,laid.map(l=>l.turns*spin),{tip:0})
  // Each ring leans over the tail with its lower edge on the floor and rattles once.
  orbits.forEach(({lean,tilt},i)=>{
   const w=smooth((u-[.33,.33,.35][i])/.19),k=ring(t,1.32,3,5),{move,lean:to}=laid[i]
   q.move('orbit'+i,...move.map(v=>v*w));q.move('orbit'+i,.12+.7*Math.abs(k)+[1.9,.4,.2][i]*hump(u,.41,.51),0,0)
   q.turn('orbit'+i,-lean*(1-w)+to[0]*w,to[1]*w,tilt*(1-w)+to[2]*w+[4,-3,-4][i]*k)
  })
  q.firm(roll,'ear1','ear3',...chain,'orbit0','orbit1','orbit2')
  q.land(1,'ear1','ear3',...chain,'ring0','ring1','ring2')
 }]
}
