// Ammit, devourer of hearts: a huge crocodile head in a bristling lion mane, lion chest and forelegs in front and
// a round hippopotamus rump behind. A gold and lapis harness covers the seam where the two skins meet.
import {sides,side,wave,smooth,hold,beat,ring,step,gaits,clamp} from './kit.mjs'
import {colors,ramp,tone,plate,coat,scute,patch,relief} from './paints.mjs'
const {gold,lapis,turq,dark,linen,red,hide,croc,blaze}=colors
const {sin,cos,PI,max,min,floor}=Math
const violet=ramp('2a2133 43354f 5f4f6e 7c6a8a 9a88a8 bcabc8')
const pale=ramp('3b3a1e 5d5a2f 8a834b b3a868 d6cb90 eee6ba')
const mane=ramp('26120e 45210f 6d3513 9d5820 d08c36 f4c468')
const flesh=ramp('1c060a 380b12 5c131c 842029 b03a38 d2605a')
// A plain darker rim on undersides keeps small faces from going flat.
const rimmed=(rule,list,base)=>f=>f.side===5?tone(list,f.edge?base:base-1):rule(f)
// A lock of the mane: dark at the root, lit at the tip, with strands of uneven length.
const lock=(root,tip,seed)=>f=>{
 if(!f.wall)return tone(mane,f.side===4?tip:root)
 const own=patch(f.around,0,seed,2),d=clamp((f.y+floor(own*3))/(f.h+1))
 return tone(mane,tip+(root-tip)*d**.8+(f.w>2&&f.x===f.w-1?-.6:0))
}
const calm=coat(hide,{base:3.1,seed:3,size:3}),skin=coat(violet,{base:3.1,seed:6,size:3,rim:.3,foot:0,edge:0,top:.5})
const armor=scute(croc,{base:3.1,wide:4,tall:3}),smoothCroc=coat(croc,{base:3,seed:4,foot:.2})
const mouth=f=>tone(flesh,1.6+(f.Y<1?-.8:0)+(f.noise(4)>.7?.6:0))
export default {
 id:'ammit_devourer',color:'#c98839',size:{width:1.4,height:1.5},view:{span:58,center:12,yaw:.62,pitch:.2},
 story:'She waits beside the scales of the dead. A heart that weighs more than the feather is hers, and in the opened tomb she no longer waits for the verdict.',
 strike:.47,lengths:{idle:3.4,walk:1.2,attack:1.6,hit:.45,death:2.6},
 notes:{attack:'Crouches with a bristling mane and a gaping jaw, lunges, clamps shut and twists her head in a death roll.',death:'Roars once more, drops on her chin and slumps to one side.'},
 paints:{
  croc:f=>f.side===4?armor(f):f.side===5?mouth(f):f.y===f.h-1?tone(pale,3.2):f.y===f.h-2&&f.h>3?tone(croc,2):smoothCroc(f),
  cheek:rimmed(coat(croc,{base:3.2,seed:8}),croc,2),
  ridge:plate(croc,{base:3.7,seed:5,mottle:.4}),
  nose:f=>f.side===1&&f.y===0&&Math.abs(f.wx+.5)<2||f.side===4&&f.y===1&&Math.abs(f.wx+.5)>2?dark[1]:tone(croc,3.6+(f.side===4?.6:0)-(f.y===f.h-1?.8:0)),
  socket:coat(croc,{base:2,seed:2}),
  eye:f=>f.side<3&&f.X<.6?dark[0]:tone(blaze,f.side>3?2:f.y===0?2:f.y===1?4:3),
  jaw:f=>f.side===4?mouth(f):f.side===5?tone(pale,2+(f.noise(3)>.7?.6:0)):tone(pale,f.y===0?3.8:2.8+(f.noise(3)>.7?.6:0)-(f.y===f.h-1?.8:0)),
  tongue:f=>tone(flesh,f.side===4?3.6+(f.X<1?-.9:0)+(f.noise(2)>.7?.7:0):2.4+(f.noise(2)>.6?.8:0)),
  tooth:f=>tone(linen,f.wall?4.7-(f.y===0?.6:0):4),
  fang:f=>tone(linen,f.wall?4.7-(f.y===f.h-1?.8:0):4),
  hide:calm,limb:coat(hide,{base:3.5,seed:3,size:3,edge:.8}),fringe:f=>f.wall&&f.y>=f.h-1-floor(patch(f.around,0,5,2)*2)?tone(hide,2):calm(f),
  paw:coat(hide,{base:3.6,seed:9}),claw:plate(dark,{base:2.6,mottle:0}),
  brush:lock(3,1,3),lit:lock(1.6,3.6,5),lit_tip:lock(3.4,5,5),mid:lock(1,3,7),mid_tip:lock(2.7,4.6,7),deep:lock(.4,1.8,9),deep_tip:lock(1.6,3.4,9),
  skin,fold:coat(violet,{base:3.4,seed:9,foot:1.4}),back:coat(violet,{base:3.6,seed:2,size:3}),haunch:rimmed(coat(violet,{base:3.3,seed:7,size:3,edge:.8}),violet,2),
  belly:coat(ramp('3a2030 5a3346 7d4c5d 9d6a75 bb8b90 d6b0ae'),{base:2.8,seed:4,size:3}),strap:f=>f.wall&&(f.side%2?f.x===0||f.x===f.w-1:f.x===0||f.x===f.w-1)?tone(gold,2.4):tone(lapis,2.4+(f.wall&&f.y===0?-.8:0)+(f.noise(4,2)>.75?.7:0)),
  nail:f=>tone(linen,2.6+(f.y===0?1:0)),
  gold:plate(gold,{base:2.8,seed:5}),
  band:f=>f.side===4||f.side===5?(f.X<1&&f.Y<1?tone(gold,3):tone(lapis,2.8+(f.x===0||f.x===f.w-1?-1:0)+(f.y===1?.8:0))):tone(lapis,2+(f.x%3?0:.6)),
  gem:plate(turq,{base:3.4,mottle:.5}),
  heart:f=>tone(red,3.2+(f.y===0?.8:0)-(f.y===f.h-1?1:0)+(f.x===0?.6:0)),
  feather:f=>f.D>2&&f.side!==1&&f.side!==3&&f.X<.6?tone(gold,f.y>4?2:3):tone(linen,4.6-(f.y%3===2?1.5:0))
 },
 build(part){
  // Two crossed pairs of boxes make an eight-sided barrel, so rump and harness look round.
  const barrel=(box,y,z,r,d,paint)=>{
   const w=max(1,floor(r*.828+.5))
   // The ends stand a quarter unit apart, so no two of them share a plane.
   for(const [i,a] of [0,90,45,-45].entries())box(0,y-w/2,z+(i&1)*.25,floor(2*r),w,d-(i>>1),paint,{turn:[0,0,a]})
  }
  // Bars around the back from flank to flank. Every other bar stands a quarter unit behind, so no ends share a plane.
  const arch=(box,y,z,r,w,h,d,paint)=>{
   for(let i=0;i<5;i++){
    const a=45*(i-2)
    box(r*sin(a*PI/180),y+r*cos(a*PI/180)-h/2,z+(i&1)*.25,w,h,d,paint,{turn:[0,0,a]})
   }
  }
  const body=part('body','root',[0,13,11])
  // Three drums, each smaller than the last, round off the rump.
  barrel(body,13.4,12.4,8,9,'skin')
  barrel(body,13.6,16.6,6.5,6,'skin')
  barrel(body,13.4,18.2,5,5,'skin')
  body(0,20.7,13.2,8,1,5,'back')
  arch(body,13.4,10.8,7.8,8,2,2,'fold')
  body(0,5,13.7,8,3,6,'belly')
  const tail=part('tail','body',[0,17,20.6])
  tail(0,12.4,21.9,3,6,3,'back',{turn:[-24,0,0]})
  const tip=part('tail_tip','tail',[0,13,23.2])
  tip(0,9,23.6,2,5,2,'skin',{turn:[-10,0,0]})
  tip(0,5.4,24.2,3,4,3,'brush',{turn:[-6,0,0]})
  tip(0,4.4,24.3,2,2,2,'brush',{turn:[-6,0,0]})
  const chest=part('chest','body',[0,13,6])
  chest(0,8.6,-.6,13,11,10,'hide')
  chest(0,19,-.9,9,2,7,'hide')
  chest(0,5,-1.2,9,4,8,'fringe')
  chest(0,9,4.6,12,9,5,'hide')
  chest(0,5.9,5.2,8,4,8,'hide')
  // The harness runs from flank to flank. A girth strap closes it under the belly, inside the legs.
  arch(chest,13.2,5.4,7.9,7,2,4,'band')
  for(const z of [3.1,7.7])arch(chest,13.2,z,8.2,8,2,1,'gold')
  chest(0,5,5.4,10,5,4,'strap')
  chest(0,21,5.4,4,2,3,'gold')
  chest(0,22.4,5.4,2,1,2,'gem')
  for(const s of sides){
   const n=side(s)
   chest(s*9.4,14.8,5.4,1,3,3,'gem')
   const charm=part('charm_'+n,'chest',[s*10,15.4,6])
   charm(s*9.9,13.6,6,1,2,1,'gold')
   if(s>0){charm(10.3,9.2,6,1,5,3,'feather');charm(10.6,8.4,6.4,1,1,2,'feather')}
   else{charm(-10.3,11,6,1,3,4,'heart');charm(-10.6,10,6,1,1,2,'heart')}
   const blade=part('blade_'+n,'chest',[s*6,15,.5])
   blade(s*6.4,11.4,-.2,5,7,7,'hide')
   const arm=part('arm_'+n,'blade_'+n,[s*7,13,-.8])
   arm(s*7.2,6.4,.4,5,8,5,'limb')
   const fore=part('fore_'+n,'arm_'+n,[s*7.2,7.6,2.2])
   fore(s*7.2,2,.6,4,6,4,'limb')
   fore(s*7.2,6.2,3.5,3,4,2,'brush',{turn:[24,0,0]})
   const paw=part('paw_'+n,'fore_'+n,[s*7.2,2.6,-.4])
   paw(s*7.2,.25,-1.4,6,3,6,'paw')
   for(const t of [-1,0,1]){
    paw(s*7.2+t*2.1,0,-4.6-(t?0:.4),2,2,2,'paw')
    paw(s*7.2+t*2.1,.3,-6-(t?0:.4),1,1,1,'claw')
   }
   const thigh=part('thigh_'+n,'body',[s*6,11.5,15.6])
   thigh(s*7.1,6.4,15,6,9,6,'haunch')
   thigh(s*7.3,7.6,14.3,5,6,9,'haunch')
   const shin=part('shin_'+n,'thigh_'+n,[s*6.8,6.6,13.4])
   shin(s*6.9,2,15.8,5,6,5,'haunch')
   const foot=part('foot_'+n,'shin_'+n,[s*6.8,2.8,16.4])
   foot(s*6.8,0,15.8,6,3,6,'haunch')
   for(const t of [-1,0,1])foot(s*6.8+t*2,.3,12.6-(t?0:.3),1,2,1,'nail')
  }
  // Tufts radiate from the neck and lean back, each with a thinner lit point. Angle 0 is up, plus is her left.
  const neck=part('neck','chest',[0,15.5,-4])
  neck(0,10,-6.4,9,9,8,'cheek')
  const tuft=(box,a,r,z,long,w,lean,paint,comb=12)=>{
   const k=a*PI/180,c=(a+Math.sign(a)*comb)*PI/180,l=lean*PI/180,at=n=>[r*sin(k)+n*cos(l)*sin(c),15.6+r*cos(k)+n*cos(l)*cos(c),z+n*sin(l)]
   box.bar(at(0),at(long*.74),w,3,paint,{extra:0})
   box.bar(at(long*.55),at(long),3,2,paint+'_tip',{extra:0})
  }
  const front=part('mane','neck',[0,16,-6])
  for(const [a,n,comb] of [[20,7,-6],[60,7,20],[104,8,14],[150,6.5,4]])for(const s of sides)tuft(front,s*a,3.4,-7.8,n,5,16,'lit',comb)
  const top=part('ruff','neck',[0,18,-3])
  tuft(top,0,3.6,-5.4,10,5,24,'mid')
  for(const s of sides){tuft(top,s*36,3.6,-5.2,9.5,5,28,'mid',-4);tuft(top,s*18,4,-2,11,5,42,'deep',4)}
  for(const s of sides){
   const wing=part('ruff_'+side(s),'neck',[s*3,15.5,-3])
   tuft(wing,s*78,3.8,-5.2,10,5,28,'mid',18)
   tuft(wing,s*54,4,-2.4,11,5,42,'deep',8)
   tuft(wing,s*98,4,-3.4,9.5,5,38,'deep',10)
  }
  const beard=part('beard','neck',[0,12.5,-4])
  tuft(beard,180,3.2,-5.8,7.5,4,22,'mid')
  for(const s of sides)tuft(beard,s*142,3.4,-6.4,6,4,12,'mid',2)
  // The head is built level. Her upper jaw is green, the slim lower jaw pale.
  const head=part('head','neck',[0,14,-8])
  head(0,12.5,-12,10,5,8,'croc')
  head(0,17.3,-10.4,8,2,5,'cheek')
  head(0,14.6,-17.6,7,3,6,'cheek',{turn:[14,0,0]})
  head(0,12.2,-18,8,4,4,'croc')
  head(0,12.9,-21.6,6,3,5,'croc')
  head(0,12.2,-26,8,4,5,'croc')
  head(0,15.8,-25.3,4,1,3,'cheek')
  for(const s of sides){
   head(s*5,11.4,-10.2,2,5,5,'cheek')
   head(s*3.5,16.9,-12.4,4,4,5,'socket')
   head(s*3.7,20,-13.2,4,1,6,'ridge',{turn:[10,0,-s*10]})
   head(s*1.7,15.6,-26.6,2,2,2,'nose')
   for(const [i,z] of [-10.8,-8.2].entries())head(s*(1.7+i*.5),18.6,z,2,2,2,'ridge',{turn:[-14,0,0]})
   head(s*3.8,9.8,-27.6,1,3,1,'tooth')
   head(s*1.4,10.8,-28.4,1,2,1,'tooth')
   head(s*3.8,10.8,-24.9,1,2,1,'tooth')
   head(s*3.8,9.6,-18.5,1,3,2,'tooth')
   head(s*4.2,10.8,-16,1,2,1,'tooth')
  }
  // The eyes slide back under the brows, so she can blink and close them.
  const eyes=part('eyes','head',[0,18.7,-13])
  for(const s of sides)eyes(s*3.7,17.6,-14.9,3,3,3,'eye')
  const jaw=part('jaw','head',[0,12.6,-9.4])
  jaw(0,9.6,-13,7,3,8,'jaw')
  jaw(0,10,-20.4,5,2,8,'jaw')
  jaw(0,9.7,-25.4,6,2,4,'jaw')
  jaw(0,11.9,-18,3,1,12,'tongue')
  for(const s of sides){
   jaw(s*3,11.4,-22,1,3,2,'fang')
   jaw(s*2.8,11.4,-26.4,1,2,1,'fang')
   jaw(s*3.3,12,-13.6,1,2,1,'fang')
  }
 },
 legs:Object.fromEntries(sides.flatMap(s=>[
  ['front_'+side(s),{hip:'arm_'+side(s),knee:'fore_'+side(s),foot:'paw_'+side(s)}],
  ['rear_'+side(s),{hip:'thigh_'+side(s),knee:'shin_'+side(s),foot:'foot_'+side(s)}]])),
 follow:[
  {bone:['ruff','ruff_left','ruff_right','beard'],hz:2.2,damp:.3,limit:12},
  {bone:['tail','tail_tip'],hz:2,damp:.4,limit:13},
  {bone:['charm_left','charm_right'],hz:1.9,damp:.25,limit:24}],
 pace:{distance:8/.64,most:3},
 touch:[['mane','ruff'],['mane','beard'],['ruff','ruff'],['ruff','beard'],['ruff','chest'],['ruff','blade'],['beard','chest'],['mane','head'],['ruff','head'],['beard','head'],['beard','arm'],['beard','blade'],['ruff','arm'],['mane','chest']],
 pose(q){
  stance(q)
  motion[q.action](q)
  if(q.action!=='death')q.level('head',q.look,.85)
 }
}
const at=(name,s)=>name+'_'+side(s)
// Head low, jaw ajar, weight on the forelegs.
function stance(q){
 q.look=[7,0,0]
 q.move('body',0,-.8,0)
 q.turn('neck',6)
 q.turn('jaw',9)
}
// n>0 raises the mane, n<0 lays it flat.
function bristle(q,n){
 q.turn('ruff',n)
 for(const s of sides)q.turn(at('ruff',s),0,s*n)
 q.turn('beard',-n*.7)
}
// A wave that starts at zero, so the first frame of idle is the standing pose.
const sway=(u,phase=0,cycles=1)=>wave(u,phase,cycles)-wave(0,phase,cycles)
const motion={
 idle(q){
  const u=q.u,t=q.t,breath=sway(u,-.05)
  // Loose parts pass through the standing pose at the seam, where the other clips start.
  q.still=1-smooth(min(t,q.length-t)/.4)
  q.turn('chest',-.7*breath)
  bristle(q,3.5*sway(u,-.12))
  q.move('body',.8*sway(u,.1),0,0)
  q.turn('body',0,0,-1.1*sway(u,.1))
  for(const s of sides)q.move(at('blade',s),0,s*.5*sway(u,.1))
  q.turn('neck',1.4*sway(u,-.2))
  q.look[1]+=5*sway(u,.05)
  const gape=q.key([[0,0],[1.5,0],[2.15,1],[2.25,0,'snap'],[2.33,.42],[2.42,0,'snap'],[3.4,0]])
  q.turn('jaw',22*gape-6*hold(t,2.2,2.25,2.6,3))
  q.look[0]-=9*gape
  q.move('eyes',0,0,1.8*max(beat(t,.95,.1),beat(t,3,.1)))
  q.turn('tail',4*sway(u,.3),0,18*beat(t,2.6,.3)-14*beat(t,2.9,.28))
  q.turn('tail_tip',0,0,14*beat(t,2.75,.3)-12*beat(t,3.02,.24))
 },
 walk(q){
  const u=q.u
  q.move('body',.7*wave(u,-.05),-.6-.35*wave(u,.1,2),0)
  q.turn('body',0,2.4*wave(u,.2),3*wave(u,.22))
  q.turn('chest',0,-4*wave(u,.2),-4*wave(u,.12))
  for(const s of sides){
   for(const end of ['front','rear']){
    const name=end+'_'+side(s)
    q.foot(name,step(u,{at:gaits.walk[name],duty:.64,stride:8,...end==='front'?{shift:-.8,lift:2.2,heel:10,curl:10,toe:8}:{lift:1.7,heel:7,curl:5,toe:5}}))
   }
   q.move(at('blade',s),0,.9*wave(u,-gaits.walk['front_'+side(s)]+.05),0)
  }
  q.turn('neck',2,3*wave(u,.1))
  q.look=[8,6*wave(u,.05),2*wave(u,.2)]
  bristle(q,2.5*wave(u,.1,2))
  q.turn('beard',-7)
  q.turn('tail',0,0,9*wave(u,.1))
 },
 attack(q){
  const t=q.t,S=q.strike
  // back: crouch with the head drawn in. go: the lunge. gape: 1 is wide open, below 0 clamped.
  const back=q.key([[0,0],[.4,1],[S-.2,1.1],[S,0,'in']]),go=q.key([[0,0],[S-.2,0],[S,1,'in'],[1.08,.97],[1.48,0]])
  const gape=q.key([[0,0],[.1,-.1],[.42,.96],[S-.15,1],[S,-.16,'in'],[1.04,-.16],[1.18,.24],[1.48,0]])
  const bite=q.key([[0,0],[S-.1,0],[S+.05,1],[1.1,.8],[1.45,0]])
  q.move('body',0,-1.2*back-1.3*go,2.4*back-9*go)
  q.turn('body',2.5*back-1.5*go)
  q.turn('chest',4*back+3*bite)
  q.turn('neck',-15*back+7*bite)
  q.move('neck',0,.8*back,-2*go)
  q.turn('jaw',49*max(0,gape)+50*min(0,gape))
  // The death roll: the head wrenches one way, then the other, and the shoulders follow against it.
  const twist=q.key([[0,0],[S+.05,0],[S+.15,1,'out'],[S+.29,-.8],[S+.4,.15],[S+.5,0]])
  q.look=[7-44*back+1*bite-12*beat(t,1.2,.24),0,36*twist]
  q.turn('tail',14*go,0,10*twist)
  q.turn('neck',0,-6*twist,8*twist)
  q.turn('chest',0,0,-4*twist)
  bristle(q,20*hold(t,.1,.42,S-.02,S+.3))
  for(const s of sides){
   const late=s*.04,f=q.key([[0,0],[S-.17,0],[S,1],[1.14+late,1],[1.34+late,0]]),lift=beat(t,S-.08,.1)*1.8+beat(t,1.24+late,.1)*1.6
   q.foot('front_'+side(s),{z:-9*f,y:lift})
   const h=q.key([[0,0],[S-.1,0],[S+.08,1],[1.2-late,1],[1.4-late,0]]),rise=beat(t,S-.01,.1)*1.4+beat(t,1.3-late,.1)*1.4
   q.foot('rear_'+side(s),{z:-8*h,y:rise})
  }
 },
 hit(q){
  const k=q.key([[0,0],[.09,1,'out'],[.24,.4],[.45,0]]),shake=ring(q.t,.04,7,7)*(1-smooth((q.t-.3)/.15))
  q.move('body',0,-.6*k,1.6*k)
  q.turn('chest',0,6*k,-4*k)
  q.look=[7-8*k,26*k,-10*k]
  q.turn('neck',-4*k,10*k)
  q.turn('jaw',q.key([[0,0],[.08,16],[.16,-8,'in'],[.3,-6],[.45,0]]))
  bristle(q,14*shake)
 },
 death(q){
  const t=q.t,drop=(a,b)=>clamp((t-a)/(b-a))**2
  const roar=hold(t,.04,.36,.72,1),fall=drop(.72,1.08),rump=drop(1.02,1.4),slump=q.key([[0,0],[1.3,0],[1.85,1,'in'],[2,.94],[2.15,1]])
  const down=max(.62*fall,rump),knock=1.6*beat(t,1.18,.1)
  q.turn('jaw',q.key([[0,0],[.34,40],[.64,41],[1.05,-9,'in'],[1.5,-7],[2.4,6]]))
  bristle(q,16*roar-14*smooth((t-1)/.6))
  q.turn('chest',15*fall*(1-.5*rump),0,-4*slump)
  q.move('body',0,0,-2*fall)
  q.turn('body',5*fall*(1-rump),0,28*slump)
  q.turn('neck',-15*roar+6*fall)
  q.rest(['body','chest'],down)
  for(const s of sides){
   // She falls to her left. Those legs slide out from under her, the right ones fold where they stand.
   q.foot('front_'+side(s),{x:s*6*fall+(s>0?2.8:2)*slump,z:-4.5*fall+(s>0?1:2)*slump,yaw:-s*16*fall,roll:s>0?0:-12*slump})
   q.foot('rear_'+side(s),{x:s*4.5*rump+(s>0?2.2:1)*slump,z:-rump-(s>0?1:0)*slump,yaw:-s*18*rump})
  }
  // The head starts above the floor and drops until the chin meets it.
  q.level('head',[7-32*roar*(1-fall)-24*fall,0,46*slump],.92)
  q.lay('head',0,50,fall)
  q.turn('head',-4*knock)
  q.lay('beard',0,80,fall)
  q.level('charm_left',[0,0,0],slump)
  q.turn('tail',10*rump)
  q.move('eyes',0,0,1.8*smooth((t-1.95)/.3))
 }
}
