import {TAU,clamp,smooth,hump,hold,sides,drop,bounce} from '../kit.mjs'
import {effects,bay,roof,helm,axle,side} from './bodywork.mjs'
import {revs,shove,ring,steer,body,gates as swing} from './moves.mjs'
const {sin,cos,PI,abs,floor,max}=Math

// Surfaces of its own: oxblood and night-blue bindings, ruled page edges, drawer fronts, spines, glass and wire rims.
const red=['32121c','561b25','842c2e','b04433','d0654a','eda274']
const night=['141c30','1b2a42','27405c','365873','4d7690','7ea3b2']
const mottle=(x,y,w,h)=>{const k=floor(x/2)*71+floor((y+x%2)/3)*43+w*11+h*7;return k%7===1?1:k%5===0?-1:0}
const shade=(c,{x,y,w,h,i,j})=>c[Math.max(0,Math.min(5,(y===0?4:y===h-1&&h>1?1:i===0?2:3)+(y&&i?mottle(x,y,w,h):0)))]
// A cover board: a gold rule inside the edge, gold corners and a blind stamped diamond on large faces.
const board=c=>['robe',s=>{
 const {x,y,w,h,i,j,side,ramps}=s,g=ramps.gold
 if(side!=='top'&&side!=='bottom'||w<6||h<6)return shade(c,s)
 if(i+j<3)return g[i+j===0?2:i+j===1?4:3]
 if(i===0||j===0)return c[y===0?4:2]
 if(i===1||j===1)return g[(x+y)%4?2:3]
 const d=abs(x-(w-1)/2)+abs(y-(h-1)/2)
 if(d<1.6)return g[4]
 if(d<2.6)return c[1]
 return c[3+mottle(x,y,w,h)]
}]
// Gathered sheets seen from the edge: thin lines, a few loose leaves and a warm shadow at the bottom.
const pages=['ivory',({x,y,w,h,side,ramps})=>{
 const c=ramps.ivory
 if(side==='top'||side==='bottom')return c[y%2?4:3]
 const slip=(floor(x/3)*5+y*3)%7
 return c[y%2?slip===2?1:2:slip===0?5:slip===3?3:4]
}]
// A written page: ruled lines, a red margin and columns of figures.
const folio=['ivory',({x,y,w,h,i,j,ramps})=>{
 if(w<4||h<4)return ramps.ivory[(x+y)%3?4:3]
 if(i===0||j===0)return ramps.ivory[3]
 if(x===2)return red[3]
 if(y%2===0&&(x*5+y*3)%7>1)return ramps.robe[x>w-3?2:4]
 return ramps.ivory[5]
}]
// A drawer front: a gold lip around a recessed panel with a paper label.
const drawer=['robe',({x,y,w,h,i,j,side,ramps})=>{
 const g=ramps.gold
 if(h<4||w<4||side==='top'||side==='bottom')return night[2+mottle(x,y,w,h)]
 if(i===0||j===0)return g[y===0?4:y===h-1?1:3]
 if(i===1&&j===1)return night[1]
 return night[(y===1?1:3)+(mottle(x,y,w,h)>0?1:0)]
}]
// A book spine: raised gold bands across oxblood leather.
const spine=['copper',s=>{
 const {y,h,x,ramps}=s
 if(h>4&&(y===1||y===h-2))return ramps.gold[x%3===1?4:3]
 return shade(red,s)
}]
const glass=['robe',({x,y,w,h})=>{
 const v=(x+y)%6
 return ['3b6472','56868f','7fb0b0','b4d8d0','e4f6ea'][y===0?3:v===1?4:v===2?3:v===0?2:1+(y<h/2?0:-1)]
}]
const grille=['ink',s=>{
 const {x,y,h,side,ramps}=s
 if(side!=='front')return shade(ramps.bronze,s)
 return x%2?ramps.ink[y%3===2?1:0]:ramps.gold[y<2?3:y===h-1?1:2]
}]
// A number plate: two groups of figures between thin gold rules.
const plate=['ivory',s=>{
 const {x,y,w,h,side,ramps}=s
 if(side!=='front')return shade(ramps.gold,s)
 if(y===0||y===h-1)return ramps.gold[y?2:4]
 return x&&x<w-1&&x!==3?ramps.robe[2]:ramps.ivory[4]
}]
const trim=['gold',s=>shade(s.ramps.gold,s)]
// A wire wheel drawn round: the corners take the color of the tire and four bent spokes show the turn.
const lace=['..gg..','.gi.g.','g.iiig','giii.g','.g.ig.','..gg..']
const wire=['gold',({x,y,w,h,ramps})=>{
 if(w<3||h<3){const k=max(x,y),n=max(w,h);return k<2||k>n-3?ramps.ink[1]:ramps.gold[2]}
 const c=lace[y]?.[x]
 if(c==='g')return ramps.gold[y<2?5:y>3?2:4]
 if(c==='i')return ramps.ivory[(x+y)%3?4:3]
 return ramps.ink[x>0&&x<w-1&&y>0&&y<h-1&&(x+y)%5?0:1]
}]
const paints={oxblood:board(red),night:board(night),coach:['copper',s=>shade(red,s)],navy:['robe',s=>shade(night,s)],pages,folio,drawer,spine,glass,grille,plate,trim,wire}

// A wire wheel with a brass hub and a red knock-off nut.
const spokes=(b,X,y,z,s,r)=>{
 b('wire',X,y,z,1,2*r-2,2*r-2)
 b('trim',X+s*.45,y,z,1,2,2)
 b('coach',X+s*.9,y,z,1,1,1,0,45)
}
const lean=(y,z,pitch)=>{
 const a=pitch*PI/180
 return (dy,dz)=>[y+dy*cos(a)-dz*sin(a),z+dy*sin(a)+dz*cos(a)]
}
const leaves=[1,2,3]

// The compass needle keeps its heading while the car turns under it, then hunts and settles.
const needle={
 idle:u=>13*sin(TAU*u)+5*sin(TAU*2*u),
 walk:u=>6*sin(TAU*2*u)+3*sin(TAU*3*u),
 reverse:u=>-9*sin(TAU*2*u)-4*sin(TAU*3*u),
 start:u=>16*ring(u,.05,.8,5)-38*ring(u,.79,1,1.5),
 steer_left:u=>-34*smooth(u/.9),
 steer_right:u=>34*smooth(u/.9),
 drift_left:u=>-46*smooth(u/.2)-9*sin(TAU*4*u)*smooth(u/.2),
 drift_right:u=>46*smooth(u/.2)+9*sin(TAU*4*u)*smooth(u/.2),
 boost:u=>26*ring(u,.13,.95,4),
 nitro:u=>22*ring(u,.08,.4,3)+30*ring(u,.3,.98,5),
 ramp:u=>14*ring(u,.14,.62,2)-34*ring(u,.62,1,2.5),
 bump:u=>50*ring(u,.1,1,3),
 slip:u=>-34*sin(TAU*2*u-.7*smooth(u/.12))*(1-smooth(u)),
 spin:u=>-360*smooth((u-.06)/.74)-40*ring(u,.8,1,1.5),
 launch:u=>360*smooth((u-.08)/.6)+36*ring(u,.62,1,2),
 respawn:u=>-30*sin(TAU*1.4*u)*(1-smooth(u/.36))+44*ring(u,.36,1,3),
 item:u=>18*ring(u,.36,.98,3),
 show_off:u=>30*ring(u,.04,.5,4)+34*ring(u,.62,1,3),
 finish:u=>-34*hold(u,.5,.7,.78,.98)+20*ring(u,.14,.5,4),
 hit:u=>40*ring(u,.02,1,1.5)
}
// How far the top ledger lifts, in degrees. It is shut unless a shock or the driver opens it.
const lid={
 start:u=>4*shove(u,.05,.03,.09)+5*shove(u,.26,.03,.09)+6*shove(u,.47,.03,.1),
 ramp:u=>13*hump(u,.2,.62)+7*shove(u,.64,.04,.14),
 bump:u=>46*shove(u,.1,.12,.34)+6*shove(u,.57,.04,.12),
 launch:u=>20*hump(u,.08,.58)+9*shove(u,.61,.04,.12),
 respawn:u=>9*hump(u,.02,.36)+8*shove(u,.37,.05,.13),
 finish:u=>18*shove(u,.56,.07,.16)+4*shove(u,.8,.03,.08),
 hit:u=>9*shove(u,.05,.2,.5)
}
const extra=(q,u,key)=>{
 q.turn('compass',0,needle[key]?.(u)??0)
 if(lid[key])q.turn('hood',0,0,lid[key](u))
}
const moves=Object.fromEntries(Object.keys(needle).map(key=>[key,(q,u,K,base)=>{base[key](q,u,K);extra(q,u,key)}]))
// The hood opens like a book and its leaves riffle over and back before the two hops.
moves.show_off=(q,u,K,base)=>{
 base.show_off(q,u,K)
 extra(q,u,'show_off')
 q.turn('hood',0,0,86*hold(u,.04,.16,.46,.56)+3*ring(u,.16,.34,2)+5*shove(u,.565,.02,.05))
 leaves.forEach((n,i)=>q.turn('leaf_'+n,0,0,(78-9*i)*hold(u,.13+.05*i,.23+.05*i,.36+.035*(2-i),.45+.035*(2-i))))
}

// An oil slick from rest: the tail swings twice and the front wheels catch it.
moves.slip=(q,u,K)=>{
 const fade=1-smooth(u)
 q.turn('heart',0,24*sin(TAU*2*u)*fade)
 steer(q,K,-18*sin(TAU*2*u-.5*smooth(u/.12))*fade)
 body(q,K,{roll:-1.1*sin(TAU*2*u-.35*smooth(u/.12))*fade})
 extra(q,u,'slip')
}

export default {
 id:'ledger_roadster',version:[1,1,0],paints,
 story:'A long-nosed vault roadster bound like a book. Two ledgers form its hood, the top one opens on its spine, a fan turns in the open radiator below a compass needle and the booster waits behind the gates of a strapped ledger case.',
 view:{span:50,center:8,yaw:1.05,pitch:.3},size:{width:1.4,height:1},egg:['#243249','#b74932'],seat:[0,7,1],
 spins:{fan:{axis:2,rate:revs}},moves,
 death:[2.2,'The engine coughs twice and dies. The left front wheel pops off and falls flat, the chassis drops onto that corner and the hood ledger bursts open and stays ajar on a loose leaf.',
  (p,u,K)=>{
   const {r,w}=K.front,F=K.feel,cough=Math.max(shove(u,.02,.03,.11),shove(u,.18,.03,.11))
   // The wheel leaves level through the open side of the wing, then the corner has room to fall.
   const fly=clamp((u-.32)/.26),out=8*(1-(1-fly)**2),sag=drop((u-.42)/.1),thud=bounce(u,.545,.045)
   p.turn('body',F.pitch*1.1*cough-K.slump[0]*sag+1.1*thud,0,F.roll*1.2*cough*(u<.17?1:-1)-K.slump[1]*sag+1.3*thud)
   p.move('body',0,-F.dip*cough-K.sag*sag+.4*thud,0)
   swing(p,K,.85*Math.min(1,1.8*Math.max(shove(u,.01,.04,.17),shove(u,.17,.04,.17)))+.55*smooth((u-.46)/.14))
   const puff=Math.max(shove(u,.05,.03,.07),shove(u,.21,.03,.07))
   p.move('booster',0,-.2*puff,K.out*.4*puff)
   p.turn('hatch',K.hatch*(.5*smooth((u-.5)/.08)+.1*ring(u,.58,.82,2)))
   const flat=smooth((u-.46)/.18),left=1-clamp((u-.64)/.2)
   const tip=90*flat-9*abs(sin(TAU*1.5*clamp((u-.64)/.2)))*left,a=tip*PI/180
   p.move('hub_fl',out,r*cos(a)+(w/2+1)*sin(a)-r,-2.5*fly)
   // Pitch comes first in a bone, so on the flat wheel it is a twist about the vertical.
   p.turn('hub_fl',50*smooth(fly),-26*smooth(fly)*(1-flat),tip)
   const splay=smooth((u-.44)/.1)
   for(const n of ['hub_fr','wheel_rl','wheel_rr'])p.turn(n,0,0,(n.endsWith('l')?-1:1)*5*splay)
   p.turn('fan',0,0,180*(1-(1-Math.min(1,u/.5))**2))
   // The hood ledger bursts open on the impact, drops back and stays ajar on its first leaf.
   p.turn('hood',0,0,5*shove(u,.03,.03,.09)+6*shove(u,.19,.03,.09)+58*shove(u,.52,.08,.17)+15*smooth((u-.58)/.14)+4*ring(u,.76,.84,1))
   p.turn('leaf_1',0,0,40*shove(u,.54,.08,.18)+9*smooth((u-.6)/.14))
   p.turn('compass',0,24*ring(u,.03,.4,3)+105*smooth((u-.5)/.22)+30*ring(u,.62,.84,2))
   p.land()
  }],
 spec:{sag:.9,slump:[5.2,5],out:5,tank:[0,5],splay:22,hatch:105,orbRise:13,spinner:'compass',spin:'yaw',spinSign:1},
 build({j,b,K}){
  j('body',0,5,0,'heart')
  // Frame, tub and running boards.
  b('ink',0,4,-2,8,2,27)
  b('ink',0,4.2,-.7,12,1,6)
  // The lower ledger is bound in oxblood with its spine on the right, the upper one opens on the left.
  b('oxblood',0,4.8,-11.1,10,1,11)
  b('pages',.3,5.8,-10.9,9,1,10)
  b('spine',-4.7,5.8,-10.9,1,1,10)
  b('oxblood',0,6.8,-11.1,10,1,11)
  b('night',0,7.8,-10.9,9,1,10)
  b('pages',.2,9.8,-11,8,3,9)
  b('navy',-4,9.8,-10.9,1,3,10)
  // An open radiator shell. The fan turns with the engine in front of the slats.
  for(const s of sides)b('trim',s*3.6,8.6,-17.5,1,10,3)
  b('gold',0,13.9,-17.2,9,1,3)
  b('trim',0,4.5,-17.4,7,1,2)
  b('grille',0,9.2,-16.5,6,9,1)
  b('gold',0,14.8,-17.8,3,1,3)
  // One bumper across the nose, bolted to two irons that run back into the frame.
  b('gold',0,4.3,-20.4,16,1,1)
  for(const s of sides){
   b('ink',s*2.4,3.9,-17.6,1,1,6)
   b('trim',s*8.6,4,-19.8,2,1,1,0,0,s*40)
  }
  b('plate',0,4.5,-20.8,7,3,1)
  // Cowl, windshield and dials.
  b('navy',0,8.2,-5.2,11,7,2)
  b('gold',0,11.9,-5.2,8,1,1)
  const at=lean(12,-5.5,20),w=(paint,x,dy,dz,W,h,d)=>{const [y,z]=at(dy,dz);b(paint,x,y,z,W,h,d,0,20)}
  for(const s of sides)w('gold',s*4,2.6,0,1,5,1)
  w('glass',0,2.4,.35,7,4,1)
  w('gold',0,4.95,.3,7,1,1)
  for(const s of sides)b('ivory',s*3.4,10.4,-4.4,2,2,1)
  // Drawer-front doors with a leather roll on top.
  for(const s of sides){
   b('drawer',s*5.4,7,-.9,2,4,8)
   b('coach',s*5.4,9.3,-.9,1,1,7)
   b('gold',s*6.6,7,-.9,1,1,2)
  }
  b('coach',0,5.5,1.1,6,1,6)
  b('bronze',0,8.5,4.6,7,6,1)
  b('coach',0,8.5,4.1,5,5,1)
  b('gold',0,11.7,4.3,5,1,1)
  for(const s of sides)b('bronze',s*3.3,6.3,1.3,1,2,5)
  // Swept fenders run into the boards, so both wings are one line from lamp to tail.
  for(const s of sides){
   b('coach',s*8.6,10.4,-12,5,1,5)
   b('coach',s*5.7,9.6,-12,2,1,4)
   b('coach',s*8.6,9.2,-15.6,4,1,4,0,-45)
   b('coach',s*8.3,8.7,-7.8,5,1,5,0,42)
   b('coach',s*8.1,5.8,-5.8,4,4,1)
   b('bronze',s*8.4,3.6,-1.5,4,1,9)
   b('gold',s*10.4,3.9,-1.5,1,1,7)
   b('coach',s*8.1,5.9,2.9,4,4,1)
   b('coach',s*8.3,8.5,4.2,5,1,4,0,-45)
   b('coach',s*8.2,10,8,7,1,6)
   b('coach',s*8.3,8.4,12,5,1,4,0,45)
   // Headlamps stand on the wings and are tied to the radiator.
   b('bronze',s*7.4,11.2,-14.9,1,2,1)
   b('bronze',s*5,12.4,-16.9,2,1,1)
   b('trim',s*7.2,13.1,-15.6,3,3,3)
   b('star',s*7.2,13.1,-17,2,2,1)
  }
  // The case: a thick ledger with straps. It holds the booster, the canisters and the orb.
  b('oxblood',0,4.5,8.7,11,1,7)
  b('pages',0,8,9,10,6,6)
  for(const s of sides)for(const z of [7.4,10.2]){
   b('navy',s*5.1,8,z,1,6,1)
   b('gold',s*5.4,7,z,1,1,2)
  }
  roof(j,b,{y:11.5,width:11,front:5.4,back:12.4,tankX:2.5,plate:'coach',lid:'night'})
  // The top ledger: a cover on its spine with three written leaves below it.
  j('hood',-4.5,11.4,-11,'body')
  b('night',0,11.8,-10.9,9,1,10)
  leaves.forEach((n,i)=>{
   j('leaf_'+n,-4,10.9,-11,'body')
   b('folio',.1,10.6-.3*i,-11,7,1,8-i)
  })
  j('fan',0,9.2,-18,'body')
  b('jade',0,9.2,-17.85,5,1,1)
  b('teal',0,9.2,-18.15,1,5,1)
  b('star',0,9.2,-18.45,2,2,1)
  helm(j,b,K,{y:9.9,z:-1.9})
  j('compass',0,16.1,-18,'body')
  b('jade',0,15.7,-18,2,1,2,0,0,45)
  b('coach',0,16.1,-19.8,1,1,3)
  b('ivory',0,16.1,-17,1,1,2)
  // Two spines close the back of the case. They swing apart before the booster slides out.
  K.gate={axis:'yaw',swing:112}
  j('stern',0,8,11.9,'body')
  b('bronze',0,11,12.2,9,1,1)
  b('bronze',0,5,12.2,9,1,1)
  for(const s of sides)b('bronze',s*3.5,8,11.9,1,5,1)
  for(const s of sides){
   j('gate_'+side(s),s*3,8,12.8,'body')
   b('spine',s*1.5,8,12.5,3,6,1)
   b('gold',s*.8,8,12.9,1,2,1)
  }
  bay(j,b,K,{y:8,back:12,center:9,bell:4,tankX:2.5,tankY:9.5})
  axle(j,b,K,{front:true,x:9.2,z:-12,r:4,w:3,rim:spokes})
  axle(j,b,K,{x:9,z:8,r:4,w:4,rim:spokes})
  j('axles',0,4,0,'heart')
  b('bronze',0,4,-12,14,1,1)
  b('bronze',0,4,8,13,1,1)
  effects(j,b,9,4,8)
 }
}
