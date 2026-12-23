import {TAU,smooth,hump,hold,bounce,recoil,shut,sides,clamp} from '../kit.mjs'
import {keys,ring,tread} from '../rig.mjs'
const {sin,cos,PI}=Math
const rad=PI/180
// The hands stand like spades: high at the wrist, turned outwards, with the claw tips on the floor.
const splay=22,palm=-24,claw=-42,wrist=s=>[s*8.4,4.6,-.4]
// Steps from a point in the frame of a hand: across, above and ahead.
function spot(s,[x,y,z],pitch,u,v,w){
 const a=-s*splay*rad,p=pitch*rad
 return [x+u*cos(a)+v*sin(a)*sin(p)-w*sin(a)*cos(p),y+v*cos(p)+w*sin(p),z-u*sin(a)+v*cos(a)*sin(p)-w*cos(a)*cos(p)]
}
// The ledger lies slightly crooked on the back.
const wear=q=>q.turn('ledger',0,-9,-4)
const sniff=(q,w,n)=>{q.turn('nose',10*w*sin(TAU*n),16*w*cos(TAU*n));q.move('nose',.3*w*cos(TAU*n),.3*w*sin(TAU*n),0)}
// Crumbs rest inside the body. Each throw shrinks one, moves it to the hands and lets it fly in an arc.
const throws=[[1,-1,.42,7],[2,1,.64,8],[3,-1,.86,9],[4,1,1.08,7.5],[1,-1,1.28,8]]
function crumbs(q,t){
 for(const n of [1,2,3,4]){
  const [,s,at,top]=throws.find(([m,,at])=>m===n&&t<at+.72)??[n,0,9,0],k=(t-at)/.6
  const size=s?hold(k,0,.12,.8,1):1,way=clamp(k)
  q.size('crumb'+n,...Array(3).fill(s?Math.max(.01,size):1))
  if(s&&k>-.09)q.move('crumb'+n,s*(4+7*way),-3+top*4*way*(1-way)*1.6,-12+6*way)
  q.turn('crumb'+n,s?300*way:0,0,s?200*way:0)
 }
}

export default {
 id:'ledger_mole',action:'dig',
 story:'A velvet mole in tiny gold spectacles. It digs out lost ledgers and carries the latest one on its back.',
 view:{span:34,center:6.5,yaw:.6,pitch:.26},size:{width:.9,height:.9},egg:['#443a76','#ee9a98'],
 limbs:{
  leg11:{shin:'shin11',paw:'paw11',bend:[-1,.3,.8]},leg31:{shin:'shin31',paw:'paw31',bend:[1,.3,.8]},
  leg13:{paw:'paw13'},leg33:{paw:'paw33'}
 },
 springs:{
  tail:{hz:3,damp:.4,limit:20},ribbon:{hz:2,damp:.25,limit:40,hang:.7},bow:{hz:1.7,damp:.25,limit:45,hang:.6}
 },
 ramps:{
  mole:'17132e 272150 3b3373 534b96 7067b6 9d94da',
  muzzle:'4d3f6e 75639a 9d8bbd c2b2d6 ddd0e8 f4ecf6',
  pink:'6a2540 9c4258 cf6a78 ec8f92 f8b5ad ffdccf',
  leather:'23070f 440d1a 6b1626 8e2230 b23a3e d8685a',
  strap:'2a1720 46262a 653b30 85553a b07d4c dcae72'
 },
 surfaces:{
  // Velvet: a calm nap with a sheen along the upper edge. Only tall flanks get a dark hem.
  nap({x,y,W,H,side,seed,hash}){
   const r=hash((x+(y>>1))>>1,y>>1,seed)
   // A pale belly shows when the mole rolls over.
   if(side==='bottom'){
    if(W<10||H>8&&y>H-2)return r<.3?1:2
    const edge=Math.min(x,W-1-x)
    return edge>2?r<.3?'b3a3cc':'c2b2d6':edge>1?'8d7fb0':2
   }
   if(side==='top')return y===0||r>.8?4:3
   if(y===0)return hash(x>>1,1,seed)<.25?5:4
   if(y===1&&H>4)return hash(x>>1,2,seed)<.35?4:3
   if(y===H-1&&H>2)return H>5?1:2
   if(y===H-2&&H>5)return hash(x>>1,3,seed)<.6?2:3
   return r<.08?2:r>.93?4:3
  },
  // Bare skin of hands, feet and nose: one soft tone with a lit rim.
  skin({x,y,W,H,side}){
   if(side==='bottom')return x&1?1:2
   if(side==='top')return 3
   return y===0?4:y===H-1&&H>1?2:3
  },
  // The snout grows paler towards the nose and has a soft chin.
  snout({y,H,side}){
   if(side==='bottom')return y&1?1:2
   if(side==='top')return y===0?2:y===H-1?4:3
   return y===0?4:y===H-1&&H>2?2:3
  },
  // A claw brightens towards its tip.
  claw({x,y,W,H,side}){
   if(side==='bottom')return 1
   if(side==='top')return y===0?2:y===H-1?5:4
   return side==='front'?5:3
  },
  // A leather strap with a stitched edge.
  belt({x,y,W,H,side}){
   if(side==='bottom')return x&1?1:0
   return side==='top'?x%3?2:3:y===0&&H>1?3:1
  }
 },
 marks:{
  // Round spectacles: the corners and the glass are cut out, the big dark eyes shine through.
  ring:{front:['_yGG_','y___G','G___g','G___g','_ggg_'],back:['_GGG_','G___G','G___G','G___G','_ggg_'],top:['_GGG_'],bottom:['_ggg_'],side:['_','G','G','g','_']},
  pupil:{front:['Wkk','lkk','kkP']},
  // The lamp strap is only painted on, so the brow under it stays quiet.
  brow:{front:['aAAAAAAAa','.........','.........','.........','.........','.........','.........','.........','.........'],
   side:['AAAAAA','......','......','......','......','......','......','......','......'],
   back:['AAAAAAAAA','.........','.........','.........','.........','.........','.........','.........','.........']},
  lamp:{front:['GJG','JsJ','gJg'],top:['GGG','yyG'],side:['GG','GG','gg']},
  whisker:{side:['....','.1.1','....']},
  palm:{top:['........','........','..-..-..','..-..-..','++-++-++']},
  buckle:{side:['GyG','G0G','ggg']},
  cover:{top:['yG....Gy','G......G','........','........','........','G......G','yG....Gy'],
   bottom:['wwwwwwww','wnnwnnnw','wwwwwwww','wnnnwnnw','wwwwwwww','wnwnnnww','wwwwwwww']},
  bow:{side:['..','..','..','_.']}
 },
 inks:{a:'dcae72',A:'85553a',P:'5f58a0',l:'a9a2dc'},
 build({j,b}){
  j('torso',0,5,4)
  b('nap:mole',0,5.25,3,12,8,9)
  b('nap:mole',0,9.75,3,10,3,7)
  b('nap:mole',0,5.1,9,10,7,5)
  b('nap:mole',0,4.6,11.7,8,5,1)
  b('belt:strap',0,5.25,3.3,13,9,2)
  b('belt:strap',0,10.75,3.3,11,2,2)
  j('tail',0,5,11.4,'torso')
  b('skin:pink',0,5,13,2,2,3)
  j('head',0,6,-1,'torso')
  b('nap:mole@brow',0,7,-4,9,9,6)
  b('snout:muzzle@whisker',0,3.6,-8.5,5,3,4,0,5)
  b('snout:muzzle',0,3.5,-11.5,3,2,3,0,8)
  j('nose',0,3.8,-12.6,'head')
  b('skin:pink',0,4,-13.4,2,2,2,0,8)
  j('eyes',0,6,-6.8,'head')
  for(const s of sides)b('eye:ink@pupil',s*3,6,-6.8,3,3,1)
  j('specs',0,6,-7.3,'head')
  for(const s of sides){
   b('plain:gold@ring',s*3,6,-7.3,5,5,1)
   b('plain:gold',s*5,7,-5.3,1,1,3)
  }
  b('plain:gold',0,7,-7.3,1,1,1)
  j('lamp',0,11.5,-6,'head')
  b('plain:gold@lamp',0,12.2,-6.6,3,3,2,0,-6)
  for(const s of sides){
   const k=(s+2)+'1',w=wrist(s),yaw=-s*splay
   j('leg'+k,s*5,6.4,2,'torso')
   b('nap:mole',s*6.9,6.6,1.2,6,6,6,-s*10,-8,yaw)
   j('shin'+k,s*8.4,5.8,2.2,'leg'+k)
   b('nap:mole',...spot(s,w,palm,0,.4,-.8),6,4,4,0,palm,yaw)
   j('paw'+k,...w,'shin'+k)
   b('skin:pink@palm',...spot(s,w,palm,0,0,2.5),8,2,5,0,palm,yaw)
   for(const c of [-1,0,1])b('claw:cream',...spot(s,spot(s,w,palm,c*2.9,0,4.6),claw,0,0,1.5),2,1,4,0,claw,yaw-c*7)
  }
  for(const s of sides){
   const k=(s+2)+'3'
   j('leg'+k,s*3.9,3.8,9,'torso')
   b('nap:mole',s*4.9,3,9,3,4,4)
   j('paw'+k,s*4.9,1,9,'leg'+k)
   b('skin:pink',s*4.9,.5,8,3,1,5)
  }
  j('ledger',0,11,3.3,'torso')
  b('plain:leather',0,11.6,3.3,8,1,7)
  b('page:ivory',0,13.45,3.2,7,3,6)
  b('plain:leather',0,13.4,6.5,8,3,1)
  for(const s of sides)b('belt:strap',s*4.25,13.4,3.05,1,4,2)
  b('plain:gold@buckle',4.55,13.4,3.3,1,3,3)
  j('cover',0,15,6.8,'ledger')
  b('plain:leather@cover',0,15.3,3.3,8,1,7)
  b('belt:strap',0,15.6,3.3,9,1,2)
  // The glowing line hides between the pages until the cover opens.
  j('line',-3,14.6,2.6,'cover')
  b('jade',0,14.6,2.6,6,1,1)
  j('ribbon',4,13,5.7,'ledger')
  b('plain:copper',4.8,11.5,5.7,0,4,2,28)
  j('bow',5.6,10,5.7,'ribbon')
  b('plain:copper@bow',6.1,8.3,5.7,0,4,2,10)
  for(const [n,m] of [[1,'plain:umber'],[2,'plain:ivory'],[3,'plain:umber'],[4,'plain:ivory']]){
   j('crumb'+n,n-2.5,5,3,'torso')
   b(m,n-2.5,5,3,2,n&1?2:1,2)
  }
 },
 clips:{
  idle:[4.4,(q,u)=>{
   wear(q)
   const push=keys(u,[.56,0],[.64,1],[.74,1],[.83,0]),nudge=keys(u,[.64,0],[.68,1,'out'],[.75,1],[.8,0])
   const peer=hold(u,.1,.17,.27,.33),look=keys(u,[.06,0],[.13,16],[.27,16],[.36,-14],[.5,-14],[.58,-5],[.76,-5],[.86,0])
   q.move('torso',.7*push,-.17*(1-cos(TAU*2*u)),-.5*peer);q.turn('torso',0,0,-3*push)
   q.turn('head',keys(u,[.06,0],[.13,-3],[.27,-3],[.36,6],[.5,6],[.6,-2],[.68,4,'out'],[.76,3],[.86,0]),look,-4*push)
   q.move('head',0,0,-.7*peer)
   sniff(q,hold(u,.14,.18,.24,.3)+hold(u,.38,.41,.47,.52)+hold(u,.88,.91,.94,.98),u*22)
   // Half blind: it narrows its eyes to see further.
   q.size('eyes',1,shut(u,.05,4.4)*shut(u,.34,4.4)*shut(u,.84,4.4)*(1-.4*peer))
   // The far hand pushes the spectacles up, so the face stays in view.
   q.foot('leg11',{x:-1.5*push,y:1.6*push+.9*nudge,z:-1.9*push,pitch:46*push+6*nudge,yaw:-52*push,roll:-8*push})
   q.move('specs',0,-.5*hold(u,.3,.36,.64,.68)+.5*nudge,0)
   q.turn('tail',0,16*sin(TAU*10*u)*hold(u,.38,.42,.48,.54))
  }],
  walk:[1,(q,u)=>{
   wear(q)
   q.walk(u,{gait:{leg11:0,leg31:.5},duty:.6,reach:2.8,lift:2,spread:2,bob:.3,roll:4,yaw:5})
   q.walk(u,{gait:{leg13:.25,leg33:0},cycles:2,duty:.6,reach:1.4,lift:.9,toe:10})
   // The hand opens outwards on its way forward and digs in on landing.
   for(const s of sides){
    const {lift}=tread(u-(s<0?0:.5),.6)
    q.foot('leg'+(s+2)+'1',{pitch:16*lift,yaw:-s*16*lift})
   }
   q.move('torso',0,0,.35*sin(TAU*2*u))
   q.turn('head',2*sin(TAU*2*u-.6),-7*sin(TAU*(u+.05)),-3*sin(TAU*u))
   sniff(q,.8,u*4)
   q.turn('tail',4*sin(TAU*2*u),14*sin(TAU*u))
  }],
  dig:[3.2,(q,u,t)=>{
   wear(q)
   const lean=keys(u,[0,0],[.07,-.6],[.13,1,'out'],[.46,1],[.54,0]),busy=hold(u,.1,.14,.44,.48),beat=(u-.12)*3.2/.44
   const open=keys(u,[.55,0],[.63,112,'out'],[.68,100],[.82,100],[.86,0,'in'])
   const read=hold(u,.52,.6,.84,.88)
   q.move('torso',0,lean>0?-.2*lean:-.5*lean,-1.4*lean)
   q.turn('torso',-3.5*lean,3*busy*sin(TAU*beat),4*busy*cos(TAU*beat))
   for(const s of sides){
    // One hand scoops down and back while the other one swings forward.
    const a=TAU*(beat+(s<0?0:.5)),k=busy
    q.foot('leg'+(s+2)+'1',{x:-s*1.6*k,y:k*(3.1+1.4*cos(a))+5*k*(1-k),z:k*(-1.6+2.6*sin(a)),pitch:k*(14+25*cos(a)),yaw:s*16*k})
   }
   q.turn('head',Math.max(lean,0)+12*read-12*hump(u,.86,.93)-7*hump(u,.92,.99),-4*busy*sin(TAU*beat),8*read)
   sniff(q,busy+.7*hold(u,.62,.66,.76,.8),u*16)
   q.size('eyes',1,(1-.55*busy)*shut(u,.52,3.2)*(1-.88*hold(u,.84,.86,.9,.94)))
   q.turn('tail',10*busy,24*busy*sin(TAU*2*beat))
   q.turn('cover',open);q.move('ledger',0,.5*bounce(u,.87,.03),0)
   q.size('line',keys(u,[.5,1],[.54,.05],[.63,.05],[.75,1]))
   crumbs(q,t)
  }],
  hit:[.4,(q,u)=>{
   wear(q)
   const k=recoil(u)
   q.move('torso',0,-.6*k,1.8*k);q.turn('torso',-3*k,0,4*k)
   q.move('head',0,-.5*k,1*k);q.turn('head',-5*k,-10*k,5*k)
   q.size('eyes',1,1-.88*hold(u,0,.1,.6,.9))
   q.move('specs',0,.8*k,0);q.turn('specs',0,0,-8*k)
   q.turn('cover',10*k);q.move('ledger',0,.5*k,0);q.turn('tail',-24*k)
  }]
 },
 death:[2.2,'The mole flinches and rolls onto its side with its spade hands in the air. They sink, the ledger flaps shut and the spectacles slip.',(q,u,t)=>{
  wear(q)
  const shock=hold(u,0,.06,.12,.22),roll=keys(u,[.16,0],[.24,-7],[.42,100,'in'],[.5,84],[.58,90],[.64,88]),r=smooth((u-.24)/.18),sink=keys(u,[.52,0],[.7,1,'in'],[.75,.9],[.8,1])
  q.turn('torso',8*shock);q.move('torso',0,.3*shock,1*shock)
  // The pitch swings the belly towards the viewer while the mole rolls.
  q.turn('heart',20*r,0,roll)
  q.limp(smooth((u-.2)/.08))
  const flinch=smooth((u-.12)/.08);q.foot('leg11',{x:2*flinch,y:4*flinch,pitch:12*flinch});q.foot('leg31',{y:1.6*flinch,pitch:8*flinch})
  q.turn('head',14*shock-12*r-9*sink,0,3*r);q.move('head',-.6*r,0,0)
  // The lower arm is pulled in while the body passes over it, then it flops out on the floor.
  const fold=smooth((u-.18)/.12),tuck=hold(u,.14,.21,.36,.46)
  q.turn('leg11',0,0,84*fold);q.move('leg11',1.5*fold+3.5*tuck,3.4*tuck,8*tuck);q.turn('shin11',34*fold);q.turn('paw11',-6*fold)
  q.turn('leg31',0,0,16*r-80*sink)
  q.turn('leg13',14*r,0,8*r);q.turn('leg33',-16*r,0,-8*r)
  q.size('eyes',1,1-.88*Math.max(hold(u,0,.05,.12,.2),smooth((u-.44)/.08)))
  q.turn('specs',0,0,14*smooth((u-.4)/.1))
  q.turn('cover',keys(u,[.22,0],[.4,46],[.5,60],[.6,0,'in'])+3*ring(t,1.33,5,8))
  q.firm(r,'tail')
  // The hands slip away under the body for a moment and must not push it up.
  q.land(1,'ribbon','bow',...(u<.3?['leg11','shin11','paw11','leg31','shin31','paw31']:[]))
 }]
}
