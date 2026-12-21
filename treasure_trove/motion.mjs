// Reward sequence: idle, unlock, open, opened, close. Hit plays only from idle.
// The floating topper keeps its own period, phase and delay so it never moves
// in step with the chest, its wings or its loot.
const times=(n,f)=>Object.fromEntries(Array.from({length:n+1},(_,i)=>[(i/20).toFixed(2),f(i/n).map(x=>+x.toFixed(3)+0)]))
const mul=(v,k)=>v.map(a=>a*k)
const wave=(x,n=1,phase=0)=>Math.sin(2*Math.PI*(n*x+phase))
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>.5-.5*Math.cos(Math.PI*clamp(x))
const out=x=>1-(1-clamp(x))**3
// Overshoots by about ten percent before settling.
const back=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2}
const span=(t,a,b)=>clamp((t-a)/(b-a))
const bump=(t,a,b)=>Math.sin(Math.PI*span(t,a,b))**2
// A lid has a physical stop. A heavy slab takes longer to release and rebounds less.
const hingeProfiles={flat:{travel:.50,overshoot:2,rebound:2},barrel:{travel:.43,overshoot:3,rebound:3},peak:{travel:.47,overshoot:4,rebound:4}}
const softWave=(t,n=1)=>wave(t,n)**3
const hover=(t,n=1)=>(1-Math.cos(2*Math.PI*n*t))*.5
export const LID=108,RISE=9,LIFT=8,GROW=1.25,TURN=90,DRAW=6
// Spinners turn with the entity clock plus a per-clip offset. Every offset
// starts at zero and ends on whole turns, so a state blend never has to
// unwind a ring or a propeller. The base turns 150 degrees a second per turn.
const ramps={
 idle:{length:2.4,turns:0,f:'0',js:()=>0},
 unlock:{length:1.5,turns:1,f:'math.pow(t.u, 2)',js:u=>u*u},
 open:{length:1.4,turns:2,f:'t.u * t.u * (3 - 2 * t.u)',js:u=>u*u*(3-2*u)},
 // No extra turns while open: a late close would otherwise start mid-turn.
 opened:{length:2,turns:0,f:'0',js:()=>0},
 close:{length:.9,turns:1,f:'1 - math.pow(1 - t.u, 3)',js:u=>1-(1-u)**3},
 hit:{length:.45,turns:0,f:'0',js:()=>0}
}
export const SPIN=150
export function spinExpr(clip,turns,sign=1){
 const {length,turns:n,f}=ramps[clip]
 const base='math.mod(q.life_time * '+SPIN*turns+', 360)'
 const k=sign<0?'-':''
 if(!n)return k+base
 return 't.u = math.clamp(q.anim_time / '+length+', 0, 1); return '+k+'('+base+' + '+360*n*turns+' * ('+f+'));'
}
// The offline renderer adds the clock separately and keeps each offset in
// (-180, 180] so blends between clips take the short way, as in game.
export function spinOffset(clip,turns,time){
 const {length,turns:n,js}=ramps[clip]??ramps.idle
 const a=360*n*turns*js(Math.max(0,Math.min(1,time/length)))
 return ((a%360)+540)%360-180
}
export const clipNames=['idle','unlock','open','opened','close','hit']
export function animate(p){
 const clips={}
 const add=(name,n,loop='hold_on_last_frame')=>{
  const bones={}
  clips['animation.modelling.'+p.id+'.'+name]={animation_length:n/20,loop,bones}
  const key=(bone,f,channel='rotation')=>{
   const target=bones[bone]??={}
   target[channel]=times(n,t=>{
    const v=f(t)
    return channel==='rotation'?[-v[0],v[1],-v[2]]:v
   })
  }
  key.raw=(bone,channel,v)=>{(bones[bone]??={})[channel]=v}
  return key
 }
 const hinge=hingeProfiles[p.lidStyle]
 const joints=Object.entries(p.joints)
 const each=(kind,fn)=>{for(const [name,j] of joints)if(j.kind===kind)fn(name,j)}
 const axis=(a,v)=>a==='x'?[v,0,0]:a==='y'?[0,v,0]:[0,0,v]
 const spin=(key,clip)=>each('spin',(name,{axis:a,turns})=>{
  // Bedrock negates X and Z rotations, as in add() below.
  const sign=spinExpr(clip,turns,a==='y'?1:-1)
  key.raw(name,'rotation',a==='x'?[sign,'0','0']:a==='y'?['0',sign,'0']:['0','0',sign])
 })
 const hidden=key=>{key('key',()=>[0,0,0],'scale')}
 const held=key=>{key('key',()=>[1,1,1],'scale');key('key',()=>[0,0,TURN])}

 const idle=add('idle',48,true)
 idle('topper',t=>[.45*wave(t,1,.1),.8*wave(t,1,.62),.35*wave(t,2,.3)],'position')
 idle('topper',t=>[3*wave(t,3,.15),18*wave(t,1,.4),2*wave(t,2,.7)])
 // The latch and shell stay seated; only the floating topper can flutter at rest.
 idle('lid',()=>[0,0,0])
 each('wing',(name,{side,floating})=>idle(name,t=>[0,0,side*(floating?12*wave(t,5,.35):0)]))
 each('petal',(name,{open})=>idle(name,t=>mul(open,.05*(1-Math.cos(4*Math.PI*t)))))
 each('sway',name=>idle(name,t=>[2*wave(t,1,.25),0,4*wave(t,2,.6)]))
 hidden(idle)
 spin(idle,'idle')

 // The key seats and turns against the latch. A small hinge release follows;
 // the floating topper notices it late, without moving the planted shell.
 const unlock=add('unlock',30)
 unlock('key',t=>{const s=back(span(t,0,.14));return [s,s,s]},'scale')
 unlock('key',t=>[0,0,-DRAW*(1-ease(span(t,.14,.4)))],'position')
 unlock('key',t=>[0,0,TURN*ease(span(t,.43,.69))+3*bump(t,.65,.81)])
 unlock('lid',t=>[2.5*bump(t,.69,.94),0,0])
 unlock('topper',t=>[0,-1.4*bump(t,.5,.72)+2.6*bump(t,.72,1),0],'position')
 unlock('topper',t=>[-6*bump(t,.74,1),0,9*bump(t,.6,.78)-5*bump(t,.82,1)])
 each('wing',(name,{side,floating})=>unlock(name,t=>[0,0,side*(floating?26*Math.sin(6*Math.PI*span(t,.72,1)):20*bump(t,.66,.8)-8*bump(t,.8,.95))]))
 each('sway',name=>unlock(name,t=>[0,0,16*Math.sin(3*Math.PI*span(t,.68,1))*(1-span(t,.68,1))]))
 each('petal',(name,{open})=>unlock(name,t=>mul(open,.12*bump(t,.72,1))))
 spin(unlock,'unlock')

 const open=add('open',28)
 // The case remains planted as the hinge opens and settles.
 const hingeOpen=t=>LID*ease(span(t,.08,.08+hinge.travel))+hinge.overshoot*bump(t,.08+hinge.travel*.83,.74)
 open('lid',t=>[hingeOpen(t),0,0])
 // Wait until the mouth is clear before lifting the reward, then settle it once.
 open('loot',t=>[0,RISE*ease(span(t,.36,.84))+.55*bump(t,.76,1),0],'position')
 open('loot',t=>[0,180*ease(span(t,.36,1)),0])
 open('loot',t=>{const s=1+(GROW-1)*ease(span(t,.42,.93));return [s,s,s]},'scale')
 // The topper ducks as the lid swings, then rises after the loot.
 open('topper',t=>[0,-1.3*bump(t,.04,.38)+LIFT*ease(span(t,.47,.98)),0],'position')
 open('topper',t=>[5*bump(t,.44,.86),720*ease(span(t,.45,1)),0])
 open('topper',t=>{const s=1+.2*ease(span(t,.50,1));return [s,s,s]},'scale')
 each('wing',(name,{side,floating})=>open(name,t=>[0,0,side*(floating?22*softWave(span(t,.48,1),2):25*bump(t,.29,.79))]))
 each('petal',(name,{open:o})=>open(name,t=>mul(o,ease(span(t,.47,.96))+.045*bump(t,.79,1))))
 each('sway',name=>open(name,t=>[14*Math.sin(Math.PI*2.5*t)*(1-t),0,-10*Math.sin(Math.PI*3*t)*(1-t)]))
 held(open)
 spin(open,'open')

 const opened=add('opened',40,true)
 // The hinge is parked; the hovering reward and its topper carry the motion.
 opened('lid',()=>[LID,0,0])
 opened('loot',t=>[0,RISE+.65*hover(t),0],'position')
 opened('loot',t=>[0,180+7*softWave(t),0])
 opened('loot',()=>[GROW,GROW,GROW],'scale')
 opened('topper',t=>[.35*softWave(t),LIFT+.8*hover(t,2),.25*softWave(t,2)],'position')
 opened('topper',t=>[2*softWave(t,3),720+10*softWave(t),1.5*softWave(t,2)])
 opened('topper',()=>[1.2,1.2,1.2],'scale')
 each('wing',(name,{side,floating})=>opened(name,t=>[0,0,side*(floating?16*softWave(t,5):0)]))
 each('petal',(name,{open:o})=>opened(name,t=>mul(o,1+.04*hover(t,2))))
 each('sway',name=>opened(name,t=>[3*softWave(t),0,6*softWave(t)]))
 held(opened)
 spin(opened,'opened')

 const close=add('close',18)
 // Let the loot sink first. The lid never closes through its seat; it rebounds
 // slightly upward once and parks, with no squash or motion of the shell.
 const seat=t=>LID*(1-ease(span(t,.32,.72)))+hinge.rebound*bump(t,.72,.94)
 close('key',t=>{const s=1-ease(span(t,0,.28));return [s,s,s]},'scale')
 close('key',t=>[0,0,-3*out(span(t,0,.28))],'position')
 close('key',t=>[0,0,TURN*(1-span(t,0,.2))])
 close('lid',t=>[seat(t),0,0])
 close('loot',t=>[0,RISE*(1-ease(span(t,0,.43))),0],'position')
 close('loot',t=>[0,180+180*ease(span(t,0,.43)),0])
 close('loot',t=>{const s=GROW-(GROW-1)*ease(span(t,0,.42));return [s,s,s]},'scale')
 close('topper',t=>[0,LIFT*(1-ease(span(t,.3,1)))+.8*bump(t,.6,.8),0],'position')
 close('topper',t=>[-5*bump(t,.62,.9),720+360*out(span(t,.1,1)),0])
 close('topper',t=>{const s=1.2-.2*ease(span(t,.3,1));return [s,s,s]},'scale')
 each('wing',(name,{side,floating})=>close(name,t=>[0,0,side*(floating?20*Math.sin(Math.PI*6*t)*(1-t):24*Math.sin(Math.PI*4*t)*(1-t))]))
 each('petal',(name,{open:o})=>close(name,t=>mul(o,1-ease(span(t,0,.55)))))
 each('sway',name=>close(name,t=>[0,0,12*Math.sin(Math.PI*3*t)*(1-t)]))
 spin(close,'close')

 const hit=add('hit',9)
 hit('lid',t=>[(hinge.rebound+3)*bump(t,0,.69),0,0])
 hit('topper',t=>[0,0,8*bump(t,.22,1)])
 hidden(hit)
 spin(hit,'hit')
 return clips
}
