import {TAU,clamp,smooth,hump,hold,sides} from '../kit.mjs'
import {side,effects,bay,helm,axle} from './bodywork.mjs'
import {revs,moves as base,deaths as wrecks,shove,ring} from './moves.mjs'
const {sin,cos,PI,floor,max,min,atan2}=Math

// The watch lies flat on the nose with twelve o'clock and the crown pointing forward.
const DIAL={y:10,z:-11}
// Gear train on each flank. Twelve teeth drive six, so the pinion turns twice as fast the other way.
const BIG={y:7,z:-1.7,r:3,teeth:12},PINION={y:9.8,z:-6.5,r:1.6,teeth:6}

// One stage of a gear with its teeth in the YZ plane. Every other tooth stands .3 out so no faces meet. Angles run from the top toward the rear, like a pitch.
function gear(b,x,s,{y,z,r,teeth},phase,tooth,plate){
 const wide=teeth>6
 for(let i=0;i<teeth;i++){
  const a=phase+i*360/teeth,t=a*PI/180
  b(tooth,x+s*(i%2*.3+(wide?0:.55)),y+r*cos(t),z+r*sin(t),1,2,1,0,a)
 }
 if(!wide){b(plate,x+s*1.15,y,z,1,2,2,0,phase);return}
 b(plate,x+s*.6,y,z,1,4,4,0,phase+45)
 b(plate,x+s*.9,y,z,1,4,4,0,phase)
}
// Two square plates an eighth of a turn apart make an eight-toothed rim.
function cog(b,X,y,z,s,r){
 const n=2*r-3
 b('bronze',X,y,z,1,n,n,0,45)
 b('gold',X+s*.4,y,z,1,n,n)
 b('ink',X+s*.75,y,z,1,n>3?2:1,n>3?2:1,0,45)
 b('ivory',X+s*1.1,y,z,1,1,1)
 b('jade',X+s*.7,y+n/2-.15,z,1,1,1)
}

// A hand that jumps to the next mark, recoils and waits for the next beat.
const tick=(x,n)=>{const v=clamp(x)*n,k=min(n-1,floor(v)),f=v-k;return (k+smooth((f-.3)/.2)+.09*ring(f,.48,.95,1.5))/n}
// The watch bow hangs on the neck and carries a short chain that trails behind every move.
function hang(q,ahead,out=0,lift=0){
 q.turn('bow',lift)
 q.turn('chain',ahead-lift,0,out)
 q.turn('fob',.6*ahead,0,.6*out)
}
const press=(q,k)=>q.move('crown',0,0,.8*k)
const sweep=(q,deg)=>q.turn('sweep',0,deg)

const own={
 // The stopwatch hand beats four times per turn.
 idle(q,u){
  sweep(q,360*tick(u,4))
  hang(q,3*sin(TAU*u),4*sin(TAU*u+1)-4*sin(1))
 },
 walk(q,u){sweep(q,1080*u);hang(q,-13+3*sin(TAU*2*u),3*sin(TAU*u))},
 reverse(q,u){sweep(q,-1080*u);hang(q,8+2*sin(TAU*3*u),2.5*sin(TAU*u))},
 // A stopwatch start: each throttle blip clicks the crown and throws the hand on by four hours.
 start(q,u,K){
  base.start(q,u,K)
  let click=0,turn=0
  for(const at of [.05,.26,.47]){click=max(click,shove(u,at,.03,.09));turn+=120*(smooth((u-at-.015)/.06)+.07*ring(u,at+.07,at+.19,1.5))}
  const go=shove(u,.79,.05,.17)
  press(q,max(click,shove(u,.745,.03,.07)))
  sweep(q,turn+720*smooth((u-.78)/.2))
  hang(q,7*ring(u,.05,.7,5)-24*go+7*ring(u,.9,1,1),0,5*click-4*go)
 },
 drift_left(q,u,K){base.drift_left(q,u,K);trail(q,u,1)},
 drift_right(q,u,K){base.drift_right(q,u,K);trail(q,u,-1)},
 boost(q,u,K){
  base.boost(q,u,K)
  const push=shove(u,.13,.07,.5)
  sweep(q,720*smooth((u-.05)/.85))
  hang(q,-25*push+7*ring(u,.6,1,2),2.5*sin(TAU*6*u)*push,3*push)
 },
 nitro(q,u,K){
  base.nitro(q,u,K)
  const push=max(shove(u,.08,.05,.3),1.2*shove(u,.3,.06,.5))
  sweep(q,1440*smooth((u-.03)/.92))
  hang(q,-25*push+7*ring(u,.75,1,2),2.5*sin(TAU*10*u)*push,3*push)
 },
 // The bow floats up at the top of the jump and slaps down on landing.
 ramp(q,u,K){
  base.ramp(q,u,K)
  const air=sin(PI*clamp((u-.14)/.48))
  sweep(q,720*smooth((u-.05)/.85))
  hang(q,-20*hump(u,.05,.4)+24*hump(u,.36,.66)+12*ring(u,.64,1,2),0,16*air*air+5*ring(u,.62,.95,2.5))
 },
 // The bow is the bumper. It is driven back on its neck and knocks the crown in, which stops the hand.
 bump(q,u,K){
  base.bump(q,u,K)
  const stop=shove(u,.1,.03,.25)
  press(q,stop);q.move('bow',0,0,.45*stop)
  sweep(q,360*(smooth(u/.1)*.25+.75*smooth((u-.55)/.4))+14*ring(u,.1,.45,3))
  hang(q,38*shove(u,.1,.07,.2)+16*ring(u,.3,1,2.5),0,7*ring(u,.1,.7,3))
 },
 slip(q,u,K){base.slip(q,u,K);sweep(q,720*smooth(u));hang(q,-8*hump(u,0,1),-24*sin(TAU*2*u-.5)*(1-smooth(u))*smooth(u/.1))},
 spin(q,u,K){base.spin(q,u,K);sweep(q,720*smooth(u/.9));hang(q,30*hold(u,.02,.16,.5,.84)+9*ring(u,.76,1,1.5),8*hump(u,.1,.8),8*hold(u,.02,.16,.5,.84))},
 launch(q,u,K){
  base.launch(q,u,K)
  sweep(q,1080*smooth(u))
  hang(q,26*sin(TAU*1.5*u)*hold(u,.02,.15,.5,.62)+14*ring(u,.6,1,2.5),20*sin(TAU*1.2*u)*hold(u,.02,.15,.5,.62),14*hump(u,.05,.6)+5*ring(u,.6,.95,3))
 },
 respawn(q,u,K){
  const air=1-smooth((u-.3)/.07)
  base.respawn(q,u,K)
  sweep(q,360*smooth((u-.36)/.5))
  hang(q,8*sin(TAU*2*u)*air+15*ring(u,.36,1,2.5),7*sin(TAU*1.4*u)*air,12*air*(1-air*.3)*1+6*ring(u,.37,.9,3))
 },
 // Pressing the crown is what opens a pocket watch, and here it opens the engine hatch.
 item(q,u,K){
  base.item(q,u,K)
  press(q,hold(u,0,.045,.1,.2))
  sweep(q,360*smooth((u-.1)/.75))
  hang(q,-16*shove(u,.36,.06,.3)+6*ring(u,.62,1,1.5))
 },
 // The key winds itself up in four clicks, each one loading the springs, then it lets go.
 show_off(q,u,K){
  base.show_off(q,u,K)
  let wound=0,strain=0
  for(const at of [.03,.14,.25,.36]){wound+=90*(smooth((u-at)/.06)-.12*hump(u,at+.05,at+.1));strain=max(strain,shove(u,at,.03,.07))}
  const free=clamp((u-.54)/.42),back=smooth(free/.15)*.12*(1-free)+1-(1-free)**1.8
  q.turn('stem',0,0,wound-720*back)
  q.move('stem',0,0,.5*strain+.9*hump(u,.46,.56))
  sweep(q,-.5*wound+540*back)
  hang(q,9*sin(TAU*4*u)*hold(u,.02,.12,.44,.56)+14*ring(u,.72,1,2),8*sin(TAU*4*u+1)*hold(u,.02,.12,.44,.56),9*(hump(u,.6,.72)+hump(u,.78,.9)))
 },
 // A flyback finish: one click stops the hand on the lap time, the next sends it back to twelve.
 finish(q,u,K){
  base.finish(q,u,K)
  press(q,max(shove(u,.5,.025,.08),shove(u,.76,.025,.08)))
  sweep(q,600*(1-(1-clamp(u/.53))**1.5)-240*smooth((u-.775)/.05)+16*ring(u,.82,.97,2))
  hang(q,-12*hump(u,.04,.5)+24*shove(u,.54,.08,.2)+7*ring(u,.72,1,2))
 },
 hit(q,u,K){base.hit(q,u,K);const k=sin(PI*u)*(1-u);hang(q,-26*k,-16*k,7*k);press(q,.6*k)}
}
// The shared steering column yaws the wheel against its own lean, so the rim wobbles. Mirror that part back.
const moves=Object.fromEntries(Object.keys(base).map(key=>[key,(q,u,K)=>{
 ;(own[key]??base[key])(q,u,K)
 const turn=q.pose.helm?.rotation
 if(turn)turn[1]=-turn[1]
}]))
function trail(q,u,s){
 const a=smooth(u/.12)
 hang(q,0,s*(20*a+3*sin(TAU*3*u-1)*a))
}

const [length,,fall]=wrecks.car
const death=[length,'The engine coughs twice and the mainspring lets go: the key whirls and the stopwatch hand spins loose. The left front wheel pops off and falls flat, the chassis drops onto that corner and the bow clanks down with its chain, hatch and gates hanging open.',
 (p,u,K)=>{
  fall(p,u,K)
  // The shared wind-down turns every part by half a turn. Keep the gear pair in mesh and give the key more.
  const cough=max(shove(u,.02,.03,.11),shove(u,.18,.03,.11))
  p.move('booster',0,0,-K.out*.25*cough)
  const e=1-(1-min(1,u/.5))**2,late=1-(1-min(1,u/.62))**2
  for(const s of sides){p.turn('gear_'+side(s),-240*e);p.turn('pinion_'+side(s),-60*e)}
  p.turn('key',0,0,-180*e+630*late)
  p.turn('sweep',0,580*late)
  p.turn('bow',-9*smooth((u-.47)/.05)+6*ring(u,.5,.8,2.5))
  p.turn('chain',12*ring(u,.05,.5,3)+20*ring(u,.5,.84,2.5)+42*smooth((u-.47)/.1),0,6*smooth((u-.47)/.1))
  p.turn('fob',34*smooth((u-.49)/.1)+16*ring(u,.55,.85,2))
 }]

const pair=(name,rate)=>Object.fromEntries(sides.map(s=>[name+side(s),{axis:0,rate}]))
const engine={...revs,start:720,boost:900,nitro:1080,show_off:0,finish:360,launch:540}
export default {
 id:'chronograph_kart',
 story:'A wind-up kart built around a pocket watch that lies open on the nose. Its bow is the bumper, a crown click starts the stopwatch hand, gears run along both flanks and a brass key turns over the engine.',
 version:[1,1,0],
 view:{span:51,center:11,yaw:.95,pitch:.42},size:{width:1.4,height:1.2},egg:['#98643e','#9effdf'],seat:[0,7,1.6],
 spins:{
  hour:{axis:1,rate:{idle:0,walk:180,reverse:-90,start:240,boost:300,nitro:420,spin:240,finish:180,show_off:240}},
  minute:{axis:1,rate:{idle:0,walk:360,reverse:-180,start:600,boost:900,nitro:1080,ramp:480,slip:480,spin:600,launch:600,item:360,finish:480,show_off:720}},
  key:{axis:2,rate:engine},
  ...pair('gear_',{idle:0,walk:-180,reverse:90,start:-240,boost:-270,nitro:-280,ramp:-180,slip:-180,spin:-180,launch:-180,item:-180,finish:-180}),
  ...pair('pinion_',{idle:0,walk:360,reverse:-180,start:480,boost:540,nitro:560,ramp:360,slip:360,spin:360,launch:360,item:360,finish:360})
 },
 spec:{out:5,tank:[0,5],splay:22,hatch:-105,orbRise:14},moves,death,
 build({j,b,K}){
  const {y:Y,z:Z}=DIAL
  j('body',0,5,0,'heart')
  // Chassis, nose wedge and splitter.
  b('ink',0,4,-1,9,2,26)
  b('enamel',0,5.6,-12,8,2,8)
  b('gold',0,3.7,-16.6,9,1,2)
  b('bronze',0,5.2,-15.7,6,2,2)
  // The watch case and its gold bezel: two rings of eight panels. Every other panel sits .3 lower.
  for(let i=0;i<8;i++){
   const a=i*45,t=a*PI/180,low=i%2*.3
   b('enamel',6*sin(t),7.7-low,Z-6*cos(t),6,3,2,0,0,-a)
   b('gold',5.7*sin(t),10.3-low,Z-5.7*cos(t),5,2,2,0,0,-a)
  }
  b('ink',0,7.5,Z,9,2,9,0,0,22.5)
  // The dial: a porcelain plate over a second one turned by an eighth.
  b('azure',0,Y-1,Z,9,2,9)
  b('ivory',0,Y-1.35,Z,9,2,9,0,0,45)
  for(let i=0;i<12;i++){
   const a=i*30,t=a*PI/180
   const m=i%3?4.1:4.4
   b(i%3?'ink':'jade',m*sin(t),Y-.2,Z-m*cos(t),1,1,1,0,0,-a)
  }
  // Neck of the crown.
  b('bronze',0,7.8,-17.4,3,2,2)
  b('gold',0,8,-18.2,4,3,1)
  // Side sills behind the gears.
  for(const s of sides){
   b('enamel',s*5,6.6,-1,2,4,9)
   b('gold',s*5,8.9,-.5,1,1,7)
   b('ink',s*5.8,8.6,-5.8,1,3,3)
   b('ivory',s*6.2,5.7,2.6,1,1,1)
  }
  b('ink',0,6.4,-5.2,6,3,3)
  // A leather bucket seat in a porcelain shell.
  b('copper',0,5.7,1.3,6,1,6)
  b('ivory',0,8.5,5.1,6,6,1)
  b('copper',0,8.7,4.6,4,5,1)
  b('gold',0,12.1,5.2,4,1,1)
  for(const s of sides)b('ivory',s*3.4,6.5,1.4,1,2,5)
  // Engine block with ribs, and the pedestal of the winding key.
  b('ink',0,8.3,9.2,10,6,6)
  for(const s of sides){
   b('enamel',s*5.1,8.2,9.2,1,4,4)
   for(const z of [7.1,9.2,11.3])b('gold',s*5.6,8.2,z,1,5,1)
   b('bronze',s*5,11.65,9.3,1,1,7)
   b('bronze',s*3,11.95,6.6,3,1,1)
  }
  b('bronze',0,13.8,11.4,2,5,2)
  b('gold',0,12.3,11.3,3,1,3)
  b('ink',0,17,11.7,3,3,2)
  j('hatch',0,12.1,6.4,'body')
  b('gold',0,11.6,8.15,3,1,3)
  b('ivory',0,12.2,8.8,1,1,1)
  helm(j,b,K,{y:11.6,z:-3.2,column:2})
  // The hands, one above the other.
  j('hour',0,Y,Z,'body')
  b('ink',0,Y-.15,Z-1.2,1,1,3)
  j('minute',0,Y,Z,'body')
  b('ink',0,Y+1.1,Z-1.6,1,1,5)
  j('sweep',0,Y,Z,'body')
  b('copper',0,Y+2.35,Z-1.1,1,1,7)
  b('gold',0,Y+2.65,Z,2,1,2)
  b('copper',0,Y+2.35,Z+2.9,2,1,1)
  // The crown presses in, the bow hinges on the neck.
  j('crown',0,8,-19,'body')
  b('bronze',0,8,-19.2,2,2,2)
  b('gold',0,8,-20.4,4,3,2)
  b('ivory',0,8,-20.5,3,4,1)
  b('jade',0,8,-21.2,1,1,1)
  j('bow',0,7.7,-17.8,'body')
  for(const s of sides){
   b('gold',s*3.2,7.5,-18.8,1,2,4)
   b('gold',s*2.6,7.5,-21.7,1,1,3,0,0,s*45)
  }
  b('gold',0,7.5,-23,4,2,1)
  j('chain',0,7.2,-22.7,'bow')
  b('bronze',0,6.2,-22.7,1,2,1)
  b('gold',0,5.1,-23,2,1,1)
  j('fob',0,4.7,-22.7,'chain')
  b('bronze',0,4.3,-22.4,1,1,1)
  b('jade',0,3.5,-22.7,2,2,1,45)
  // The winding key on its shaft.
  j('stem',0,17,12.7,'body')
  b('bronze',0,17,13.2,1,1,3)
  j('key',0,17,14.6,'stem')
  b('copper',0,17,14.7,2,2,2)
  for(const s of sides){
   for(const e of sides)b('gold',s*2.2,17+e*1.5,14.8,3,1,1)
   b('gold',s*4.6,17,15.1,2,3,1)
  }
  // Direction from the big gear to its pinion, for the mesh.
  const phi=atan2(PINION.z-BIG.z,PINION.y-BIG.y)*180/PI
  for(const s of sides){
   j('gear_'+side(s),s*6.8,BIG.y,BIG.z,'body')
   gear(b,s*6.8,s,BIG,phi+15,'gold','bronze')
   b('ink',s*8,BIG.y,BIG.z,1,2,2)
   b('jade',s*8.3,BIG.y,BIG.z,1,1,1)
   j('pinion_'+side(s),s*6.8,PINION.y,PINION.z,'body')
   gear(b,s*6.8,s,PINION,phi,'ivory','copper')
  }
  // Rear gates in a brass frame.
  K.gate={axis:'yaw',swing:112}
  j('stern',0,8,12.2,'body')
  b('bronze',0,11.3,12.6,9,1,1)
  b('bronze',0,4.6,12.6,9,1,1)
  for(const s of sides){
   b('bronze',s*3.5,8,12.3,1,6,1)
  }
  for(const s of sides){
   j('gate_'+side(s),s*3,8,13.1,'body')
   b('enamel',s*1.5,8,12.85,3,6,1)
   b('gold',s*2.2,8,13.2,1,4,1)
   b('ivory',s*.7,8,13.25,1,2,1)
  }
  bay(j,b,K,{y:8.2,back:12.1,center:8.4,bell:4,tankX:2.5,tankY:9.5,tank:4})
  axle(j,b,K,{front:true,x:9.4,z:-10,r:3,w:3,rim:cog})
  axle(j,b,K,{x:9,z:8,r:4,w:4,rim:cog})
  j('axles',0,3,0,'heart')
  b('bronze',0,3,-10,14,1,1)
  b('bronze',0,4,8,13,1,1)
  effects(j,b,9,4,8)
 }
}
