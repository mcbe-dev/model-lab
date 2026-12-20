// Kart racers. Every kart shares one clip set and one controller layout, scaled to its own parts.
//
// Base states (one at a time): idle, start, drive, reverse, boost, nitro, spin, slip, bump, airborne, land,
// respawn, item, show, finish, hit and death.
// Layers (added on top): roll turns the wheels from the measured speed, steer_left and steer_right turn the
// front wheels and lean the chassis, drift_left and drift_right slide the whole kart, drift_sparks stages the sparks, and accel
// and brake shift the suspension.
//
// Rules that keep the clips joined up:
// - No base clip touches a wheel spin. The roll layer integrates the signed speed, so the wheels never wind
//   backwards when a state changes and their speed never jumps.
// - Base clips start and end on the rest pose (or on whole turns), so controller blends meet cleanly.
// - Layer clips hold a constant pose or a seamless cycle. The controllers fade them in and out.
// - Hidden parts sit inside closed housings at rest. A clip moves them out and brings them back.
// - The kart is a machine. Nothing rears, sniffs or breathes. Motion comes from springs, engine, gravity and
//   impacts.
const times=(n,f)=>Object.fromEntries(Array.from({length:n+1},(_,i)=>[(i/20).toFixed(2),f(i/20).map(x=>+x.toFixed(3))]))
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>.5-.5*Math.cos(Math.PI*clamp(x))
const ramp=(s,a,b)=>ease((s-a)/(b-a))
const window_=(s,a,b,c,d)=>ramp(s,a,b)*(1-ramp(s,c,d))
const bump=(s,a,b)=>Math.sin(Math.PI*clamp((s-a)/(b-a)))
const frac=x=>(x%1+1)%1
const sub=(a,b)=>a.map((v,i)=>v-b[i])
const mul=(v,k)=>v.map(a=>a*k)
const TAU=2*Math.PI
// A spring settle: zero at a, a kick of size 1 at the impact, decaying wobble that ends at rest by b.
const settle=(s,a,b,cycles=2)=>{const u=clamp((s-a)/(b-a));return u<=0||u>=1?0:Math.sin(TAU*cycles*u)*(1-u)**2}
export const kartOrder=['idle','start','drive','reverse','roll','rev','steer_left','steer_right','drift_left','drift_right','drift_sparks','accel','brake',
 'boost','nitro','spin','slip','bump','airborne','land','respawn','item','show','finish','hit','death']
// Seconds per clip, and the drift wrap: drift plays to its end and then repeats its last 0.6 s.
export const drift={length:3,wrap:.5}
export const actions={start:2,boost:1.8,nitro:3.2,spin:1.6,slip:1.6,bump:1,respawn:1.6,item:1.4,show:2.4,finish:2.6}
export function kartClips(p){
 const k=p.kart,bike=!!k.bike,clips={}
 const rollTurns=k.rollTurns
 const add=(name,len,loop=false,extra={})=>{
  const bones={},n=Math.round(len*20)
  clips['animation.modelling.'+p.id+'.'+name]={animation_length:len,loop:loop===true?true:loop||'hold_on_last_frame',...extra,bones}
  return (bone,f,channel='rotation')=>{
   const target=bones[bone]??={}
   target[channel]=times(n,s=>{const v=f(s);return channel==='rotation'?[-v[0],v[1],-v[2]]:v})
  }
 }
 const has=name=>p.bones.some(b=>b.name===name)
 // ---- shared pieces -------------------------------------------------------------------------------------
 const {booster:B}=k
 const rise=B.top+1.5-(B.y-2.5)
 // Stage one: the hatches swing out, then the booster rises through the well and slides back.
 function deploy(key,{hatch,stage1,stage2=()=>0,flame0=()=>0,flame1=()=>0}){
  key('hatch_l',s=>[0,0,150*hatch(s)])
  key('hatch_r',s=>[0,0,-150*hatch(s)])
  key('booster',s=>[0,rise*stage1(s),1.5*stage1(s)],'position')
  key('booster',s=>[-4*bump(stage1(s),0,1)*(1-stage2(s)),0,0])
  // Stage two telescopes out of the booster's tail and pushes two tanks out of its sides.
  key('nitro',s=>[0,0,4.5*stage2(s)],'position')
  key('tank_l',s=>[-4.5*stage2(s),.5*stage2(s),0],'position')
  key('tank_r',s=>[4.5*stage2(s),.5*stage2(s),0],'position')
  key('tank_l',s=>[-12*ramp(stage2(s),.5,1),0,0])
  key('tank_r',s=>[-12*ramp(stage2(s),.5,1),0,0])
  // Flames start at the nozzle, stretch backward and flicker between 88 and 100 percent.
  flameKeys(key,'flame_0l',flame0,[0,0,6.5],9,1.3)
  flameKeys(key,'flame_0r',flame0,[0,0,6.5],9,1.3)
  flameKeys(key,'flame_1',flame1,[0,0,6],11,1.8)
 }
 function flameKeys(key,name,f,out,rate,stretch=1){
  key(name,s=>mul(out,f(s)>.001?1:0),'position')
  key(name,s=>{const v=f(s)*(.88+.12*Math.cos(TAU*rate*s));return [v,v,v*stretch]},'scale')
 }
 const hatchesShut=key=>deploy(key,{hatch:()=>0,stage1:()=>0})
 // Engine buzz on the sprung chassis. Even cycle counts keep loops seamless.
 const buzz=(s,len,amp,cycles)=>amp*Math.cos(TAU*cycles*s/len)
  // Exhaust: three puffs leave the tailpipe, grow, drift back and fade by scale before they jump home.
 function puffs(key,len,cycles,strength=()=>1,travel=[0,3,7]){
  for(let i=0;i<3;i++){
   const out=sub(k.exhaust[i%k.exhaust.length],k.fxPark),f=s=>frac(cycles*s/len+i/3)
   key('puff_'+i,s=>out.map((v,j)=>v+travel[j]*f(s)),'position')
   key('puff_'+i,s=>{const v=+(strength(s)*ease(f(s)/.15)*(1-ease((f(s)-.45)/.55))).toFixed(3);return [v,v,v]},'scale')
  }
 }
 // Clips without exhaust keep the puffs shrunk at the tailpipe, so a blend never slides one through the body.
 const noPuffs=key=>{for(let i=0;i<3;i++){const out=sub(k.exhaust[i%k.exhaust.length],k.fxPark);key('puff_'+i,()=>out,'position');key('puff_'+i,()=>[0,0,0],'scale')}}
 // Rotation about a point: the whole kart turns about its middle instead of the floor.
 const about=(c,[ax,ay,az])=>{
  const r=[ax,ay,az].map(v=>v*Math.PI/180)
  let [x,y,z]=c
  ;[y,z]=[Math.cos(r[0])*y-Math.sin(r[0])*z,Math.sin(r[0])*y+Math.cos(r[0])*z]
  ;[x,z]=[Math.cos(r[1])*x+Math.sin(r[1])*z,-Math.sin(r[1])*x+Math.cos(r[1])*z]
  ;[x,y]=[x*Math.cos(r[2])-y*Math.sin(r[2]),x*Math.sin(r[2])+y*Math.cos(r[2])]
  return sub(c,[x,y,z])
 }
 const mid=[0,k.middle,0]
 // ---- base loops ----------------------------------------------------------------------------------------
 {
  const len=2,key=add('idle',len,true)
  key('chassis',s=>[0,buzz(s,len,.12,20),0],'position')
  key('chassis',s=>[.3*Math.sin(TAU*s/len),0,.35*Math.sin(TAU*2*s/len)])
  puffs(key,len,2,()=>.7,k.puffTravel??[0,2.5,4])
  hatchesShut(key)
 }
 {
  // Pre-race revving: three throttle blips squat the rear on the springs and blast the exhaust.
  const len=actions.start,key=add('start',len,true)
  const blip=s=>bump(s,.15,.55)+bump(s,.85,1.15)+1.3*bump(s,1.35,1.85)
  key('chassis',s=>[0,buzz(s,len,.12+.18*blip(s),20)-.35*blip(s),.4*blip(s)],'position')
  key('chassis',s=>[1.4*blip(s),0,.8*blip(s)*Math.cos(TAU*8*s/len)])
  puffs(key,len,4,s=>.6+.9*blip(s),k.puffTravel??[0,3,9])
  hatchesShut(key)
 }
 for(const [name,dir] of [['drive',1],['reverse',-1]]){
  const len=1,key=add(name,len,true)
  // Road texture: two incommensurate-looking bumps that still close on the loop.
  const road=s=>.22*Math.sin(TAU*3*s)+.12*Math.sin(TAU*7*s+1)
  key('chassis',s=>[0,road(s)*(dir>0?1:.6),0],'position')
  key('chassis',s=>[dir>0?.5*Math.sin(TAU*2*s):-.6+.3*Math.sin(TAU*2*s),0,.6*Math.sin(TAU*s)])
  puffs(key,len,dir>0?3:2,()=>dir>0?1:.8,k.puffTravel?k.puffTravel.map((v,i)=>i===2?v+(dir>0?4:0):v):dir>0?[0,2,9]:[0,3,3])
  hatchesShut(key)
 }
 // ---- layers --------------------------------------------------------------------------------------------
 {
  // One loop of the roll clip turns the rear wheels a whole number of times. Front wheels with a smaller
  // radius turn proportionally more, also a whole number. The game advances this clip by the signed speed.
  const len=rollTurns,key=add('roll',len,true,{anim_time_update:`math.mod(q.anim_time + q.delta_time * v.rate + ${len}, ${len})`})
  for(const w of k.wheels){
   const turns=Math.round(rollTurns*k.rearRadius/w.r)
   key(w.name,s=>[-360*turns*s/len,0,0])
  }
 }
 if(has('wheel_fan')){
  // The engine fan spins at the engine speed the game tracks in v.rpm, so it never jumps between states.
  const key=add('rev',1,true,{anim_time_update:'math.mod(q.anim_time + q.delta_time * v.rpm + 1, 1)'})
  key('wheel_fan',s=>[0,0,-360*s])
 }
 for(const [side,sign] of [['left',1],['right',-1]]){
  // Turning left swings the front toward +x, so the yaw is negative. The chassis leans to the outside.
  const key=add('steer_'+side,2,true)
  if(bike){
   key('body',()=>[0,0,-18*sign])
   key('fork',()=>[0,-9*sign,0])
   key('chassis',()=>[0,0,0])
  }else{
   for(const t of ['l','r'])key('knuckle_'+t,()=>[0,-22*sign,0])
   key('chassis',()=>[0,0,3*sign])
   key('chassis',()=>[0,-.2,0],'position')
  }
  if(has('helm'))key('helm',()=>[0,0,-70*sign])
 }
 for(const [side,sign] of [['left',1],['right',-1]]){
  const key=add('drift_'+side,drift.length,true)
  // The rear steps out: the whole kart yaws into the turn while the front wheels counter-steer.
  if(bike){
   key('body',()=>[0,-14*sign,-24*sign])
   key('fork',()=>[0,8*sign,0])
  }else{
   key('body',()=>[0,-24*sign,0])
   for(const t of ['l','r'])key('knuckle_'+t,()=>[0,12*sign,0])
   key('chassis',()=>[0,0,4*sign])
  }
  key('chassis',s=>[0,-.4+.12*Math.sin(TAU*2*s),0],'position')
  if(has('helm'))key('helm',()=>[0,0,40*sign])
 }
 {
  // Smoke and sparks run in their own instant layer: they pop out when a drift starts and vanish when it
  // ends, so a fading blend never drags a spark back through the body.
  const {length:len,wrap}=drift,key=add('drift_sparks',len,'hold_on_last_frame',{
   anim_time_update:`q.anim_time + q.delta_time >= ${len} ? q.anim_time + q.delta_time - ${wrap} : q.anim_time + q.delta_time`})
  // Tire smoke rolls off each rear wheel every quarter second.
  for(const w of k.rear){
   const t=w.x<0?'l':'r',contact=[w.x,.8,w.z+w.r*.5]
   for(let i=0;i<2;i++){
    const f=s=>frac(s/.25+i/2),out=sub(contact,k.fxPark)
    key('smoke_'+t+i,s=>out.map((v,j)=>v+[w.x<0?-1.5:1.5,3,6][j]*f(s)),'position')
    key('smoke_'+t+i,s=>{const v=+(ease(f(s)/.2)*(1-ease((f(s)-.5)/.5))*(1-.3*i)).toFixed(3);return [v,v,v]},'scale')
   }
   // Sparks change color the longer the drift lasts: blue, then orange, then violet.
   const stages={a:[.45,.6,1.25,1.4],b:[1.25,1.4,2.3,2.45],c:[2.3,2.45,9,9]}
   for(const [stage,[a,b,c,d]] of Object.entries(stages)){
    const spot=[w.x+(w.x<0?-.5:.5),.6,w.z+w.r+.5],out=sub(spot,k.fxPark)
    const jitter=s=>[.4*Math.sin(TAU*s/.1),.3*Math.cos(TAU*s/.25),.5*Math.sin(TAU*s/.5)]
    key('spark_'+stage+t,s=>window_(s,a,b,c,d)>.001?out.map((v,j)=>v+jitter(s)[j]):[0,0,0],'position')
    key('spark_'+stage+t,s=>{const v=+(window_(s,a,b,c,d)*(.7+.3*Math.abs(Math.cos(TAU*s/.25)))*(stage==='c'?1.35:stage==='b'?1.15:1)).toFixed(3);return [v,v,v]},'scale')
   }
  }
 }
 {
  // Throttle squats the rear springs. Braking dives the front springs. Both are a degree or two.
  const a=add('accel',2,true)
  a('chassis',()=>[1.2,0,0]);a('chassis',()=>[0,-.3,.3],'position')
  const b=add('brake',2,true)
  b('chassis',()=>[-2.2,0,0]);b('chassis',()=>[0,-.3,-.5],'position')
 }
 // ---- one-shot actions ----------------------------------------------------------------------------------
 {
  const len=actions.boost,key=add('boost',len)
  deploy(key,{hatch:s=>window_(s,0,.18,1.5,1.72),stage1:s=>window_(s,.1,.36,1.32,1.58),flame0:s=>window_(s,.34,.44,1.2,1.32)})
  // Thrust shoves the chassis back on its springs, then it rides a steady buzz until the flame dies.
  key('chassis',s=>[0,buzz(s,len,.15*window_(s,.34,.4,1.2,1.32),36),.4*window_(s,.34,.48,1.2,1.5)],'position')
  key('chassis',s=>[1.3*window_(s,.34,.48,1.2,1.5),0,0])
  noPuffs(key)
 }
 {
  // Nitro runs stage one exactly like the boost, then continues into stage two.
  const len=actions.nitro,key=add('nitro',len)
  const st2=s=>window_(s,.55,.85,2.45,2.72)
  deploy(key,{hatch:s=>window_(s,0,.18,2.9,3.12),stage1:s=>window_(s,.1,.36,2.68,2.94),stage2:st2,
   flame0:s=>window_(s,.34,.44,.8,.9),flame1:s=>window_(s,.82,.95,2.36,2.48)})
  const thrust=s=>.55*window_(s,.34,.48,.8,.95)+window_(s,.85,1,2.36,2.6)
  key('chassis',s=>[0,buzz(s,len,.2*thrust(s),64),.5*thrust(s)],'position')
  key('chassis',s=>[1.6*thrust(s),0,0])
  noPuffs(key)
 }
 {
  // Banana spin: two whole turns that slow to a stop, a skip off the springs as it starts.
  const len=actions.spin,key=add('spin',len)
  const turn=s=>{const u=clamp(s/1.3);return 720*(1-(1-u)**2.6)}
  key('body',s=>[0,turn(s),0])
  key('body',s=>[0,1.4*bump(s,.02,.3),0],'position')
  key('chassis',s=>[3*settle(s,.25,1.6,2.5),0,(bike?-6:4)*bump(s,0,1.3)])
  hatchesShut(key)
  noPuffs(key)
 }
 {
  // Oil slick: the tail fishtails left and right in shrinking swings.
  const len=actions.slip,key=add('slip',len)
  key('body',s=>[0,32*settle(s,0,1.5,2.5),bike?-14*settle(s,0,1.5,2.5):0])
  key('chassis',s=>[0,0,-4*settle(s,.05,1.55,2.5)])
  hatchesShut(key)
  noPuffs(key)
 }
 {
  // Wall bump: the kart stops dead and bounces back, the front springs bottom out and recover.
  const len=actions.bump,key=add('bump',len)
  key('body',s=>[0,0,2.6*(ramp(s,0,.07)-ramp(s,.12,.55))],'position')
  key('chassis',s=>[-4.5*bump(s,0,.18)+1.6*settle(s,.18,.9,1.5),0,2.5*settle(s,.02,.7,4)])
  key('chassis',s=>[0,-.6*bump(s,0,.2),0],'position')
  hatchesShut(key)
  noPuffs(key)
 }
 {
  // Airborne: the springs extend and the chassis lifts on them, held until touchdown.
  const len=.5,key=add('airborne',len)
  key('chassis',s=>[0,1.2*ramp(s,0,.35),0],'position')
  key('chassis',s=>[-1*ramp(s,0,.35),0,0])
  hatchesShut(key)
  noPuffs(key)
 }
 {
  // Landing: from the extended springs the chassis slams down, rebounds once and settles.
  const len=.8,key=add('land',len)
  key('chassis',s=>[0,1.2*(1-ramp(s,0,.08))-1.8*bump(s,.04,.28)+.5*bump(s,.28,.5)-.15*bump(s,.5,.7),0],'position')
  key('chassis',s=>[-1*(1-ramp(s,0,.08))+1.5*bump(s,.04,.3)-.5*bump(s,.3,.55),0,0])
  hatchesShut(key)
  noPuffs(key)
 }
 {
  // Respawn: the kart drops in from above with the springs extended, lands and settles.
  const len=actions.respawn,key=add('respawn',len),drop=k.drop,hit=.6
  key('body',s=>[0,s<hit?drop*(1-(s/hit)**2):0,0],'position')
  key('chassis',s=>[0,s<hit?1.2:1.2*(1-ramp(s,hit,hit+.08))-1.9*bump(s,hit+.03,hit+.3)+.55*bump(s,hit+.3,hit+.55)-.15*bump(s,hit+.55,hit+.75),0],'position')
  key('chassis',s=>[s<hit?-1:-(1-ramp(s,hit,hit+.08))+1.6*bump(s,hit+.03,hit+.3)-.4*bump(s,hit+.3,hit+.55),0,0])
  hatchesShut(key)
  noPuffs(key)
 }
 {
  // Item: a lid opens, the launcher rises, fires forward with a recoil, and stows itself.
  const {launcher:L}=k,len=actions.item,key=add('item',len)
  const up=s=>window_(s,.12,.38,.92,1.15),lift=L.top+2.1-(L.y-1.5)
  key('lid',s=>[0,0,118*window_(s,0,.15,1.12,1.32)])
  key('launcher',s=>[0,lift*up(s),.8*bump(s,.58,.72)*up(s)],'position')
  key('launcher',s=>[4*up(s)-6*bump(s,.58,.7),0,0])
  key('chassis',s=>[-1.4*bump(s,.58,.8),0,0])
  key('chassis',s=>[0,0,.6*bump(s,.58,.8)],'position')
  hatchesShut(key)
  noPuffs(key)
 }
 {
  // Show-off: hydraulic pumps bounce the chassis, rock it nose and tail, the fan screams and the hatches clap.
  const len=actions.show,key=add('show',len),env=s=>window_(s,0,.2,2,2.4)
  key('chassis',s=>[0,1.6*Math.abs(Math.sin(TAU*1.5*s/2))*env(s),0],'position')
  key('chassis',s=>[3*Math.sin(TAU*3*s/2.4)*env(s),0,0])
  key('hatch_l',s=>[0,0,40*bump(s,.6,1)+40*bump(s,1.2,1.6)])
  key('hatch_r',s=>[0,0,-40*bump(s,.6,1)-40*bump(s,1.2,1.6)])
  puffs(key,len,6,s=>.5+env(s),[0,4,8])
 }
 {
  // Finish: a two-stage mast telescopes out of its housing and waves the checkered pennant, then stows.
  const {mast:M}=k,len=actions.finish,key=add('finish',len)
  const m1=s=>window_(s,.1,.4,2.05,2.32),m2=s=>window_(s,.32,.55,1.9,2.12),wave=s=>window_(s,.55,.7,1.8,1.95)
  key('mast',s=>[0,M.reach[0]*m1(s),0],'position')
  key('mast2',s=>[0,M.reach[1]*m2(s),0],'position')
  key('flag',s=>[0,0,0],'position')
  // The pennant streams backward and flutters, never swinging toward the rider.
  key('flag',s=>[0,-(30+22*Math.sin(TAU*3*(s-.55)/1.25))*wave(s),0])
  key('chassis',s=>[0,.5*bump(s,.1,.5)+.4*bump(s,.5,.9),0],'position')
  puffs(key,len,5,s=>window_(s,.4,.6,1.8,2.2),[0,5,6])
  hatchesShut(key)
 }
 {
  // Hit by an item: launched up, one barrel roll about the kart's middle, a hard landing and a settle.
  const len=1.6,key=add('hit',len),air=.85
  const roll=s=>360*ease(clamp((s-.05)/.72))*(bike?-1:1)
  key('body',s=>[0,0,roll(s)])
  key('body',s=>{const c=about(mid,[0,0,roll(s)]);return [c[0],c[1]+9*bump(s,0,air),c[2]]},'position')
  key('chassis',s=>[0,-1.6*bump(s,air,air+.2)+.5*bump(s,air+.2,air+.4),0],'position')
  key('chassis',s=>[2*bump(s,air,air+.25)-.6*bump(s,air+.25,air+.5),0,0])
  hatchesShut(key)
  noPuffs(key)
 }
 {
  // Breakdown: three engine coughs, the hatches pop on a puff of smoke, the springs give out and the chassis
  // sinks onto the floor pan. The kart keeps its wheels on the ground.
  const len=2.4,key=add('death',len)
  const cough=s=>bump(s,.05,.2)+bump(s,.35,.5)+.7*bump(s,.65,.8)
  key('chassis',s=>[0,.5*cough(s)-k.sag*ramp(s,.9,1.5),0],'position')
  key('chassis',s=>[-1.2*cough(s)-1.5*ramp(s,.9,1.6),0,(bike?0:2.2)*ramp(s,1,1.7)])
  key('hatch_l',s=>[0,0,35*ramp(s,.8,.9)-10*ramp(s,1.4,1.9)])
  key('hatch_r',s=>[0,0,-30*ramp(s,.82,.92)+8*ramp(s,1.45,1.95)])
  // Smoke leaves the well through the popped hatches.
  const out=sub([B.x,B.top+1,B.z],k.fxPark)
  for(let i=0;i<3;i++){
   const a=.8+.25*i,pipe=sub(k.exhaust[i%k.exhaust.length],k.fxPark)
   key('puff_'+i,s=>s<a-.05?pipe:out.map((v,j)=>v+[0,9,3][j]*clamp((s-a)/1.1)),'position')
   key('puff_'+i,s=>{const u=clamp((s-a)/1.1);const v=+(1.4*ease(u/.2)*(1-ease((u-.5)/.5))).toFixed(3);return [v,v,v]},'scale')
  }
  if(bike){
   // The cycle loses its balance and lays down on its left side, resting on the bar end and the tail.
   key('body',s=>[0,0,-80*(ramp(s,1.1,1.75)-.06*bump(s,1.75,2.05))])
   floor(p,clips['animation.modelling.'+p.id+'.death'])
  }
 }
 return clips
}
// Lift the whole kart wherever a pose would push a part through the floor. Lifts only, so resting contact stays.
function floor(p,clip){
 const {sin,cos,PI}=Math,parked=new Set(p.kart.parked)
 const turn=([x,y,z],[a,b,c])=>{
  ;[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z]
  ;[x,z]=[cos(b)*x+sin(b)*z,-sin(b)*x+cos(b)*z]
  return [x*cos(c)-y*sin(c),x*sin(c)+y*cos(c),z]
 }
 const frame=clip.bones.body.position??=Object.fromEntries(Object.keys(clip.bones.body.rotation).map(t=>[t,[0,0,0]]))
 for(const time of Object.keys(frame)){
  const tf={}
  let low=Infinity
  for(const {name,pivot,parent,cubes} of p.bones){
   const tr=clip.bones[name]??{},r=(tr.rotation?.[time]??[0,0,0]).map((v,i)=>v*(i===1?1:-1)*PI/180),m=name==='body'?[0,0,0]:tr.position?.[time]??[0,0,0]
   tf[name]=v=>{const w=turn(sub(v,pivot),r).map((n,i)=>n+pivot[i]+m[i]);return parent?tf[parent](w):w}
   if(parked.has(name)||parked.has(parent))continue
   for(const c of cubes)for(const a of [0,1])for(const b of [0,1])for(const d of [0,1])low=Math.min(low,tf[name]([c.origin[0]+a*c.size[0],c.origin[1]+b*c.size[1],c.origin[2]+d*c.size[2]])[1])
  }
  frame[time]=[frame[time][0],+Math.max(frame[time][1],-low).toFixed(3),frame[time][2]]
 }
}
// Offline previews show each clip as the game would show it: the roll layer at a plausible speed, and layer
// clips over the drive loop, fading in and out the way their controllers blend.
export const previews={
 idle:{roll:0,rev:1.5},start:{roll:0,rev:6},drive:{roll:2,rev:3},reverse:{roll:-2,rev:2},roll:{roll:0},rev:{roll:0,rev:0},
 steer_left:{base:'drive',roll:2},steer_right:{base:'drive',roll:2},drift_left:{base:'drive',roll:2},drift_right:{base:'drive',roll:2},
 accel:{base:'drive',roll:2},brake:{base:'drive',roll:2},
 boost:{roll:s=>2+2*ease((s-.35)/.4)-2*ease((s-1.2)/.4),rev:s=>3+4*ease(s/.4)-4*ease((s-1.3)/.4)},
 nitro:{roll:s=>2+3*ease((s-.8)/.5)-3*ease((s-2.4)/.5),rev:s=>3+5*ease(s/.4)-5*ease((s-2.6)/.5)},
 spin:{roll:s=>1.5*(1-clamp(s/1.3))},slip:{roll:2},bump:{roll:s=>s<.07?2:0},airborne:{roll:2},land:{roll:2},
 respawn:{roll:0},item:{roll:1},show:{roll:0,rev:6},finish:{roll:1},hit:{roll:0},death:{roll:0,rev:s=>1.5*(1-clamp(s/1.6))}
}
export const fade=(name,s,len)=>name.startsWith('drift')?ramp(s,0,.3)*(1-ramp(s,len-.35,len)):ramp(s,0,.3)*(1-ramp(s,len-.3,len))
// ---- game wiring -------------------------------------------------------------------------------------------
// The client tracks signed speed, turn rate, acceleration and air time. The behavior pack sets the action and
// drift properties from events, so a race script or a command block can drive every clip.
export const acts=['none',...Object.keys(actions)]
export function kartClient(p,ctl){
 const k=p.kart,circ=(2*Math.PI*k.rearRadius/16).toFixed(3),act="q.property('modelling:act')",is=a=>act+" == '"+a+"'"
 const pre=[
  'v.hurt = (v.hp ?? q.health) > q.health; v.hp = q.health;',
  // Forward speed is the travel along the facing. Its sign survives slow creeping.
  't.fwd = q.position_delta(0) * -math.sin(q.body_y_rotation) + q.position_delta(2) * math.cos(q.body_y_rotation); v.dir = t.fwd > 0.002 ? 1 : (t.fwd < -0.002 ? -1 : (v.dir ?? 1));',
  `v.rate = (v.rate ?? 0) + ((q.property('modelling:dying') ? 0 : v.dir * q.ground_speed / ${circ}) - (v.rate ?? 0)) * math.min(1, q.delta_time * 10);`,
  `v.rpm = (v.rpm ?? 1.5) + ((q.property('modelling:dying') ? 0 : 1.5 + 0.4 * q.ground_speed + ((${is('boost')} || ${is('nitro')} || ${is('start')} || ${is('show')}) ? 5 : 0)) - (v.rpm ?? 1.5)) * math.min(1, q.delta_time * 3);`,
  // Turn rate in degrees per second, wrapped across the 180 degree seam. Positive steer means left.
  't.yaw = math.mod(q.body_y_rotation - (v.yaw ?? q.body_y_rotation) + 540, 360) - 180; v.yaw = q.body_y_rotation;',
  'v.steer = (v.steer ?? 0) + (math.clamp(-t.yaw / math.max(q.delta_time, 0.001) / 90, -1, 1) * (q.ground_speed > 0.5) - (v.steer ?? 0)) * math.min(1, q.delta_time * 6);',
  't.acc = (q.ground_speed - (v.speed ?? q.ground_speed)) / math.max(q.delta_time, 0.001); v.speed = q.ground_speed; v.acc = (v.acc ?? 0) + (t.acc - (v.acc ?? 0)) * math.min(1, q.delta_time * 5);',
  'v.air = q.is_on_ground ? 0 : (v.air ?? 0) + q.delta_time;'
 ]
 const dead={death:"!q.is_alive || q.property('modelling:dying')"},hurt={hit:'v.hurt'},b={blend_transition:.2,blend_via_shortest_path:true}
 const moving='q.ground_speed > 0.3',fwd=moving+' && v.dir > 0',back=moving+' && v.dir < 0'
 const triggers=Object.keys(actions).map(a=>({[a]:is(a)}))
 const done=[{drive:'q.all_animations_finished && '+fwd},{reverse:'q.all_animations_finished && '+back},{idle:'q.all_animations_finished'}]
 const states={
  idle:{animations:['idle'],...b,transitions:[dead,hurt,...triggers,{drive:fwd},{reverse:back},{airborne:'v.air > 0.2'}]},
  drive:{animations:['drive'],...b,transitions:[dead,hurt,...triggers,{idle:'q.ground_speed < 0.15'},{reverse:back},{airborne:'v.air > 0.2'}]},
  reverse:{animations:['reverse'],...b,transitions:[dead,hurt,...triggers,{idle:'q.ground_speed < 0.15'},{drive:fwd},{airborne:'v.air > 0.2'}]},
  airborne:{animations:['airborne'],...b,transitions:[dead,hurt,...triggers.filter(t=>!t.respawn),{land:'q.is_on_ground'}]},
  land:{animations:['land'],...b,transitions:[dead,hurt,...done]},
  // The pre-race rev loops until the start property is cleared.
  start:{animations:['start'],...b,transitions:[dead,hurt,...triggers.filter(t=>!t.start),{idle:'!('+is('start')+')'}]},
  // A nitro requested during a boost waits for the boost to stow, so the two stages always join up.
  boost:{animations:['boost'],...b,transitions:[dead,{nitro:'q.all_animations_finished && '+is('nitro')},...done]},
  nitro:{animations:['nitro'],...b,transitions:[dead,...done]},
  hit:{animations:['hit'],...b,transitions:[dead,...done]},
  death:{animations:['death'],...b}
 }
 for(const a of ['spin','slip','bump','respawn','item','show','finish'])states[a]={animations:[a],...b,transitions:[dead,hurt,...done]}
 const layer=(name,list)=>['controller.animation.modelling.'+p.id+'.'+name,list]
 const controllers=Object.fromEntries([
  [ctl,{initial_state:'idle',states}],
  layer('steer',{initial_state:'straight',states:{
   straight:{transitions:[{left:'v.steer > 0.3'},{right:'v.steer < -0.3'}],blend_transition:.25,blend_via_shortest_path:true},
   left:{animations:['steer_left'],transitions:[{straight:'v.steer < 0.15'}],blend_transition:.25,blend_via_shortest_path:true},
   right:{animations:['steer_right'],transitions:[{straight:'v.steer > -0.15'}],blend_transition:.25,blend_via_shortest_path:true}}}),
  // Drift follows the drift property, or a hard turn at speed when no race script sets it.
  layer('drift',{initial_state:'grip',states:{
   grip:{transitions:[{left:"q.property('modelling:drift') == 'left' || (v.steer > 0.85 && q.ground_speed > 6)"},{right:"q.property('modelling:drift') == 'right' || (v.steer < -0.85 && q.ground_speed > 6)"}],blend_transition:.3,blend_via_shortest_path:true},
   left:{animations:['drift_left'],transitions:[{grip:"q.property('modelling:drift') != 'left' && (v.steer < 0.6 || q.ground_speed < 4)"}],blend_transition:.3,blend_via_shortest_path:true},
   right:{animations:['drift_right'],transitions:[{grip:"q.property('modelling:drift') != 'right' && (v.steer > -0.6 || q.ground_speed < 4)"}],blend_transition:.3,blend_via_shortest_path:true}}}),
  layer('sparks',{initial_state:'off',states:{
   off:{transitions:[{on:"q.property('modelling:drift') != 'none' || (math.abs(v.steer) > 0.85 && q.ground_speed > 6)"}]},
   on:{animations:['drift_sparks'],transitions:[{off:"q.property('modelling:drift') == 'none' && (math.abs(v.steer) < 0.6 || q.ground_speed < 4)"}]}}}),
  layer('pitch',{initial_state:'level',states:{
   level:{transitions:[{accel:'v.acc > 2.5 && q.ground_speed > 0.5'},{brake:'v.acc < -4'}],blend_transition:.25,blend_via_shortest_path:true},
   accel:{animations:['accel'],transitions:[{level:'v.acc < 1'}],blend_transition:.25,blend_via_shortest_path:true},
   brake:{animations:['brake'],transitions:[{level:'v.acc > -1.5'}],blend_transition:.25,blend_via_shortest_path:true}}})
 ])
 const animate=['roll',...p.bones.some(b=>b.name==='wheel_fan')?['rev']:[],'state','steer','drift','sparks','pitch']
 const names={state:ctl,...Object.fromEntries(['steer','drift','sparks','pitch'].map(n=>[n,'controller.animation.modelling.'+p.id+'.'+n]))}
 return {controllers,pre,animate,names}
}
export function kartBehavior(p,clips){
 const k=p.kart,timer=a=>'modelling:act_'+a,all=Object.keys(actions).filter(a=>a!=='start').map(timer)
 const groups=Object.fromEntries(Object.keys(actions).filter(a=>a!=='start').map(a=>[timer(a),{'minecraft:timer':{time:+(actions[a]-.3).toFixed(2),looping:false,time_down_event:{event:'modelling:act_end',target:'self'}}}]))
 const events=Object.fromEntries(Object.keys(actions).map(a=>['modelling:'+a,{remove:{component_groups:all},...a==='start'?{}:{add:{component_groups:[timer(a)]}},set_property:{'modelling:act':a}}]))
 events['modelling:act_end']={remove:{component_groups:all},set_property:{'modelling:act':'none'}}
 for(const side of ['left','right'])events['modelling:drift_'+side]={set_property:{'modelling:drift':side}}
 events['modelling:drift_end']={set_property:{'modelling:drift':'none'}}
 const [sx,sz]=[0,-k.seat.z/16],sy=+(k.seat.y/16-.18).toFixed(3)
 return {
  properties:{'modelling:dying':{type:'bool',default:false,client_sync:true},
   'modelling:act':{type:'enum',values:acts,default:'none',client_sync:true},
   'modelling:drift':{type:'enum',values:['none','left','right'],default:'none',client_sync:true}},
  // The driving group holds everything the death event takes away: the seat, the controls and the motor.
  driving:{'minecraft:movement':{value:.32},'minecraft:input_ground_controlled':{},
   'minecraft:rideable':{seat_count:1,family_types:['player'],interact_text:'action.interact.ride.horse',pull_in_entities:false,seats:[{position:[sx,sy,+sz.toFixed(3)]}]}},
  groups,events
 }
}
