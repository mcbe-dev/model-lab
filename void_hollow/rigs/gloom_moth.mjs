// Gloom Moth: a furry violet face and ruff in front of four eyespotted wings.
import {key,side,sides,wave,hold,beat,smooth,clamp,tau} from './kit.mjs'
import {rock,gem,ivory,violet,coat} from './paints.mjs'
import {rotation,linear,mul,add,euler} from './matrix.mjs'
// One picture per wing. Column 0 lies one unit inside the hinge, the first row is the leading edge.
// 0-6 basalt, a-e matte violet, s-z glowing violet, both from dark to light.
const tone={...Object.fromEntries([...'0123456'].map((c,i)=>[c,rock[i]])),...Object.fromEntries([...'abcde'].map((c,i)=>[c,violet[i]])),...Object.fromEntries([...'stuvwxyz'].map((c,i)=>[c,gem[i]]))}
const wings={
 fore:{hinge:[3,16.5,3.5],sweep:[9,18],top:34,fold:12,strips:[[0,4,13,8],[4,4,9,12],[8,4,5,16],[12,4,2,19],[16,4,0,20],[20,3,1,16],[23,2,3,8]],art:[
  '................6666.....',
  '................3333666..',
  '............6666dddd333..',
  '............3333dddddee66',
  '............dddddddddee34',
  '........6666dddddddddee34',
  '........3333ddeeeedd33334',
  '........ccc3de2222e3dee34',
  '........cc3de22uu22edee34',
  '....6666c3cde2uwyu2ecee34',
  '....33333ccde2uxwu2ecee22',
  '....bbb3cccde22uu22ee34..',
  '....bb3cccc33e2222e3e34..',
  '6666b3bcc33dcceeeece334..',
  '33333bb33ccccccccccee33..',
  '4333a33cccccccccccce334..',
  '33333bbcccccccccccce222..',
  '34433333333333333334.....',
  '443bbbbccccccccc3334.....',
  '43333333333333332222.....',
  '2222222222222222.........'
 ]},
 hind:{hinge:[3,11.5,2.25],sweep:[7,14],top:13,fold:8,strips:[[0,4,2,6],[4,4,0,10],[8,4,0,12],[12,3,1,12],[15,2,3,5]],art:[
  '....55555555.....',
  '....bbcccccc555..',
  '5555bbcccccce34..',
  '333bbbcceeeece355',
  '3b33333e2222ece34',
  '33bb3bce2wy2ece34',
  '3333bbce2xw2ece34',
  '2222b3cee222ecc22',
  '....33ccceeeec3..',
  '....2233ccccc33..',
  '........3333c33..',
  '........2222c33..',
  '............322..'
 ]}
}
const strip=(name,s,n)=>'moth_'+name+'_'+side(s)+'_'+n
const paints={
 moth_coat:coat(rock,{seed:3,dark:2,mid:3,light:4,rim:5}),
 // The cap behind the face stays in deep plum, so the lighter ring of tufts frames the eye.
 moth_fur:coat(violet,{seed:3,dark:0,mid:1,light:2,rim:3}),
 moth_tuft:f=>f.face==='bottom'?violet[f.x<f.w/2?1:2]:coat(violet,{seed:5,dark:2,mid:3,light:3,rim:4})(f),
 moth_socket:f=>rock[f.face==='front'?f.y===0?2:1:(f.x+2*f.y)%7<3?3:2],
 moth_limb:coat(rock,{seed:4,dark:2,mid:3,light:4,rim:5}),
 // Each ring of the abdomen starts with a band of short fur.
 moth_ring:f=>f.face!=='bottom'&&f.y<2?violet[f.y?1:f.noise(2,5)>.5?3:2]:coat(rock,{seed:6,dark:3,mid:4,light:4,rim:5})(f),
 moth_barb:f=>violet[f.y===0?4:3],
 moth_point:f=>ivory[f.y===0||f.face==='top'?5:4]
}
for(const [name,{strips,art}] of Object.entries(wings))for(const s of sides)strips.forEach(([col,,top],n)=>{
 paints[strip(name,s,n)]=f=>tone[art[top+f.j][col+(s>0?f.i:f.W-1-f.i)]]
})
// Boxes in a turned frame, given by their center.
const frame=(bone,at,angles)=>{
 const m=rotation(angles)
 return (x,y,z,w,h,d,paint,turn=[0,0,0])=>{
  const c=add(at,linear(m,[x,y,z]))
  bone(c[0],c[1]-h/2,c[2],w,h,d,paint,euler(mul(m,rotation(turn))))
 }
}
// Every wing follows one sweep of time. Zero is the standing pose, positive swings forward.
// The tips and the hind wings repeat the stroke a moment later.
const flap=(q,sweep,lift=0,lag=.055)=>{
 const [now,late,last]=[0,1,2].map(n=>sweep(q.t-n*lag)),bend=v=>clamp(v,-26,26)
 for(const s of sides){
  q.turn('fore_'+side(s),0,s*now,-s*lift)
  q.turn('foretip_'+side(s),0,s*bend(late-now),0)
  q.turn('hind_'+side(s),0,s*late*.94,s*lift*.4)
  q.turn('hindtip_'+side(s),0,s*bend(last-late),0)
 }
}
const abdomen=(q,x,y=0)=>[.3,.35,.35].forEach((k,i)=>q.turn('abdomen_'+i,x*k,y*k,0))
const legs=(q,x,out=0)=>{for(const s of sides)for(const i of [0,1])q.turn('leg_'+side(s)+'_'+i,x*(i?1.2:1),0,s*out)}
const clips={
 idle(q,t,u){
  // Five uneven beats, then the wings close behind the back and show their undersides.
  const shut=t=>hold(t,2.35,2.8,3.02,3.42)
  const phase=t=>5*t/4+.16*wave(t/4)+.05*wave(t/4,.2,2)-.05*Math.sin(tau*.2)
  flap(q,t=>20*Math.sin(tau*phase(t))*(1-shut(t))-60*shut(t),4*wave(u,.1))
  const sink=hold(t,2.55,3.1,3.14,3.75)
  q.move('body',.7*wave(u,.05),1.1*wave(u)+.5*Math.sin(tau*(phase(t)-.2))-.9*sink,.5*wave(u,.3))
  q.turn('body',3*wave(u,.1)+5*sink,2.5*wave(u,.6),1.6*wave(u,.35))
  q.turn('head',-2*wave(u,.15)-4*sink,key(t,[[0,0],[.5,0],[.85,13],[1.6,13],[2,-7],[2.5,-7],[3.2,0]]),key(t,[[0,0],[.6,0],[.95,-7],[1.6,-7],[2.1,4],[2.5,4],[3.2,0]]))
  abdomen(q,-6*wave(u,.05,2)-10*sink,5*wave(u,.4))
  legs(q,4*wave(u,.2,2)+8*sink)
 },
 fly(q,t,u){
  flap(q,t=>-7+29*wave(t/.6),5)
  q.move('body',0,1.4*wave(u,-.07),0)
  q.turn('body',24+3.5*wave(u,.2),0,0)
  q.turn('head',-17-3*wave(u,.14),0,0)
  abdomen(q,14-9*wave(u,.05))
  legs(q,5+4*wave(u,-.1))
 },
 attack(q,t){
  // Two climbing strokes, a tight fold, the dive, then the wings flare open to brake.
  const fold=hold(t,.75,1.15,1.6,1.9)
  const pitch=key(t,[[0,0],[.6,-7],[1.05,-14],[1.16,-13],[1.5,27],[1.66,27],[2.02,-11],[2.3,3],[2.5,0]])
  flap(q,t=>key(t,[[0,0],[.22,15],[.46,-22],[.68,12],[.98,-44],[1.2,-60],[1.5,-64],[1.6,-60],[2.05,22],[2.22,-10],[2.38,0]]),7*fold)
  q.move('body',0,key(t,[[0,0],[.22,-.6],[.68,2.6],[1.05,4.2],[1.16,4.1],[1.5,-1.4],[1.66,-1.6],[2.02,1.5],[2.5,0]]),key(t,[[0,0],[.68,1.8],[1.05,4],[1.16,3.8],[1.5,-8.5],[1.66,-9],[2.1,-3.5],[2.5,0]]))
  q.turn('body',pitch,0,0)
  q.turn('head',-.45*pitch,0,0)
  abdomen(q,-.35*pitch+8*fold)
  legs(q,.5*Math.max(0,pitch)-10*beat(t,1.98,.3))
  for(const s of sides)q.turn('antenna_'+side(s),-22*fold,0,0)
 },
 ranged(q,t){
  // The wings spread wide and shiver while dust gathers in front of the eye.
  const load=hold(t,.15,.95,1.36,1.46),shiver=hold(t,.5,1.1,1.34,1.42)
  const kick=key(t,[[1.38,0],[1.52,1,'out'],[1.8,.55],[2.3,0]])
  flap(q,t=>key(t,[[0,0],[.35,-22],[.95,13],[1.36,15],[1.64,-26],[1.94,16],[2.2,-11],[2.42,6],[2.64,0]])+2.6*Math.sin(tau*9*t)*hold(t,.5,1.1,1.34,1.42),9*load,.05)
  q.move('body',0,.9*load+.12*shiver*Math.sin(tau*9*t+1)-1*kick,.8*load+4.2*kick)
  q.turn('body',-3*load-13*kick,0,0)
  q.turn('head',2*load-6*kick,0,0)
  abdomen(q,-12*load+22*kick)
  legs(q,-8*load+9*kick,-4*load)
  for(const s of sides)q.turn('antenna_'+side(s),-10*load,0,s*8*load)
 },
 hit(q,t){
  const jolt=key(t,[[0,0],[.1,1,'out'],[.3,-.2],[.48,0]])
  flap(q,t=>17*key(t,[[0,0],[.11,1],[.26,-.35],[.38,0]]),0,.05)
  q.move('body',0,.6*Math.abs(jolt),2.2*jolt)
  q.turn('body',-11*jolt,4*jolt,4*jolt)
  q.turn('head',-7*jolt,-5*jolt,-4*jolt)
  abdomen(q,18*jolt)
 },
 death(q,t){
  // The strokes fail, it tips over backwards and lands on its wings. Legs and abdomen curl up last.
  const fall=key(t,[[0,0],[.22,.05],[.42,.02],[.9,1,'in'],[.98,.94],[1.08,1]]),tip=smooth((t-.3)/.56),limp=smooth((t-.86)/.3)
  flap(q,t=>key(t,[[0,0],[.12,-22],[.28,18],[.42,-14],[.56,8],[.86,30],[1.06,2],[1.15,4]]),-6*limp,.05)
  for(const s of sides){
   q.turn('foretip_'+side(s),0,s*14*limp,0)
   q.turn('hindtip_'+side(s),0,s*8*limp,0)
   q.turn('antenna_'+side(s),-30*limp,0,s*10*limp)
  }
  q.move('body',0,-11*fall,-4*tip)
  q.turn('body',-84*tip,0,0)
  q.turn('head',10*tip-28*limp,0,15*limp)
  abdomen(q,-46*limp)
  legs(q,-34*limp,-9*limp)
 },
 summon(q,t){
  // It rises with closed wings, throws them open at the top and settles.
  const shut=1-smooth((t-.62)/.26),pop=beat(t,.92,.2)
  flap(q,t=>key(t,[[.42,-62],[.84,14],[.98,-5],[1.08,0]]),6*shut,.05)
  q.move('body',0,2.2*pop,0)
  q.turn('body',10*shut-5*pop,0,0)
  q.turn('head',12*shut-4*pop,0,0)
  abdomen(q,-26*shut+8*pop)
  legs(q,-18*shut)
  for(const s of sides)q.turn('antenna_'+side(s),-24*shut,0,0)
 }
}
export default {
 id:'gloom_moth',center:22,span:56,paints,
 description:'A nocturnal pollinator drawn to the luminous gills of Duskcap. Four spotted wings fold around its violet face.',
 attack:'The wings lift, fold into a narrow dive and flare on recovery.',
 props:{},
 actions:['idle','fly','attack','ranged','hit','death','summon'],
 lengths:{fly:.6},
 build(open){
  // Everything hovers two units above the floor.
  const part=(name,parent,[x,y,z])=>{
   const put=open(name,parent,[x,y+2,z])
   return (x,y,...rest)=>put(x,y+2,...rest)
  }
  const b=part('body',null,[0,15,1])
  b(0,11,1,10,8,7,'moth_coat')
  b(0,12,1,8,6,10,'moth_coat')
  b(0,18,1.5,8,3,6,'moth_fur')
  // Ruff: tufts fan out under the chin and lie down the nape between the wings.
  for(const [x,y,z,tip,lean] of [[0,14,-4.6,-18,0],[3.4,14.6,-4.2,-16,24],[6,16.4,-3,-12,52]])for(const s of x?sides:[1]){
   const f=frame(b,[s*x,y,z],[tip,0,-s*lean])
   f(0,0,0,4,6,3,'moth_tuft')
  }
  b(0,17,5.2,5,5,3,'moth_tuft',[16,0,0])
  const h=part('head','body',[0,19,-1])
  h(0,17.5,-5.5,12,12,9,'moth_fur')
  h(0,17.6,-9.4,12,12,1,'moth_socket')
  h(0,19.5,-5,14,8,7,'moth_fur')
  h(0,29,-5,8,2,6,'moth_coat')
  h(0,18.5,-10,10,10,1,'iris')
  h(0,28.4,-10.75,8,3,3,'moth_tuft')
  h(0,15.8,-10.5,6,3,3,'moth_tuft')
  for(const s of sides){
   h(s*5.6,26.6,-10.6,5,3,3,'moth_tuft',[0,0,s*40])
   h(s*6.8,19.6,-10.5,3,8,3,'moth_tuft')
   h(s*5.4,17.2,-10.4,5,3,3,'moth_tuft',[0,0,-s*40])
   const at=[s*3,30,-6],up=[12,0,s*24]
   const a=part('antenna_'+side(s),'head',at),f=frame(a,at,up)
   f(0,2,0,1,5,1,'moth_limb')
   const top=add(at,linear(rotation(up),[0,4,0]))
   const k=part('antennatip_'+side(s),'antenna_'+side(s),top),g=frame(k,top,[22,0,s*44])
   g(0,3.5,0,1,8,1,'moth_limb')
   for(const [y,l] of [[1,3],[3.5,4],[6,3]])for(const e of sides)g(e*(l/2+.3)*.7,y+l*.35,0,1,l,1,'moth_barb',[0,0,e*45])
  }
  // The abdomen curls forward, one ring after another.
  let at=[0,11.6,1.5],up='body'
  for(const [i,[w,l,d,curl]] of [[8,4,7,0],[7,4,6,-14],[5,4,5,-30]].entries()){
   const k=part('abdomen_'+i,up,at)
   frame(k,at,[curl,0,0])(0,.4-l/2,0,w,l,d,'moth_ring')
   at=add(at,linear(rotation([curl,0,0]),[0,.8-l,0]))
   up='abdomen_'+i
  }
  for(const s of sides)for(const [i,[x,y,z,fore,out]] of [[2.4,12.6,-2.6,-38,12],[3.4,11.8,-.6,-24,20]].entries()){
   const n='leg_'+side(s)+'_'+i,hip=[s*x,y,z],turn=[fore,0,-s*out]
   const k=part(n,'body',hip)
   frame(k,hip,turn)(0,-1.7,0,2,4,2,'moth_limb')
   const knee=add(hip,linear(rotation(turn),[0,-3.4,0]))
   frame(k,knee,[fore+46,0,-s*out*.4])(0,-1.7,0,1,4,1,'moth_limb')
  }
  for(const [name,w] of Object.entries(wings))for(const s of sides){
   const [x,y,z]=w.hinge,root=part(name+'_'+side(s),'body',[s*x,y,z])
   const inner=frame(root,[s*x,y,z],[0,-s*w.sweep[0],0])
   const mid=w.top-w.art.length/2
   const crease=add([s*x,mid,z],linear(rotation([0,-s*w.sweep[0],0]),[s*(w.fold-1),0,0]))
   const outer=frame(part(name+'tip_'+side(s),name+'_'+side(s),crease),crease,[0,-s*w.sweep[1],0])
   w.strips.forEach(([col,wide,top,high],n)=>{
    const c=col+wide/2,h=w.top-top-high/2
    if(col<w.fold)inner(s*(c-1),h-y,0,wide,high,1,strip(name,s,n))
    else outer(s*(c-w.fold),h-mid,0,wide,high,1,strip(name,s,n))
   })
  }
 },
 follow:[
  {bone:'antenna_left',hz:2.9,damp:.34,limit:16,gain:.6},
  {bone:'antenna_right',hz:3.4,damp:.36,limit:16,gain:.6},
  {bone:'antennatip_left',hz:3.8,damp:.34,limit:16,gain:.55},
  {bone:'antennatip_right',hz:3.3,damp:.32,limit:16,gain:.55},
  {bone:['abdomen_1','abdomen_2'],hz:2.3,damp:.34,limit:16,gain:.8},
  {bone:['leg_left_0','leg_right_1'],hz:2.6,damp:.36,limit:9,gain:.5},
  {bone:['leg_right_0','leg_left_1'],hz:3.1,damp:.36,limit:9,gain:.5}
 ],
 pose:q=>clips[q.action](q,q.t,q.u)
}
