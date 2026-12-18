// Reward sequence: idle, shake, open, opened, close. Hit plays only from idle.
const times=(n,f)=>Object.fromEntries(Array.from({length:n+1},(_,i)=>[(i/20).toFixed(2),f(i/n).map(x=>+x.toFixed(3)+0)]))
const mul=(v,k)=>v.map(a=>a*k)
const wave=(x,n=1)=>Math.sin(2*Math.PI*n*x)
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>.5-.5*Math.cos(Math.PI*clamp(x))
const out=x=>1-(1-clamp(x))**3
// Overshoots by about ten percent before settling.
const back=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2}
const span=(t,a,b)=>clamp((t-a)/(b-a))
export const LID=108,RISE=9,LIFT=8,GROW=1.25
// Spinners turn continuously. Each clip starts where the previous one stops,
// and the close ends on a multiple of 1080 degrees so a blend to rest stays on
// whole turns.
export function spinPlan(turns){
 const idle=360*turns,shake=idle+90*turns,open=shake+720*turns,opened=open+720*turns
 const close=Math.ceil((opened+180*turns)/1080)*1080
 return {idle:[0,idle],shake:[idle,shake],open:[shake,open],opened:[open,opened],close:[opened,close]}
}
export const clipNames=['idle','shake','open','opened','close','hit']
export function animate(p){
 const clips={}
 const add=(name,n,loop='hold_on_last_frame')=>{
  const bones={}
  clips['animation.modelling.'+p.id+'.'+name]={animation_length:n/20,loop,bones}
  return (bone,f,channel='rotation')=>{
   const target=bones[bone]??={}
   target[channel]=times(n,t=>{
    const v=f(t)
    return channel==='rotation'?[-v[0],v[1],-v[2]]:v
   })
  }
 }
 const joints=Object.entries(p.joints)
 const each=(kind,fn)=>{for(const [name,j] of joints)if(j.kind===kind)fn(name,j)}
 const axis=(a,v)=>a==='x'?[v,0,0]:a==='y'?[0,v,0]:[0,0,v]
 const spin=(key,clip,t,f=x=>x)=>each('spin',(name,{axis:a,turns})=>{
  const [from,to]=spinPlan(turns)[clip]
  key(name,t=>axis(a,from+(to-from)*f(t)))
 })

 const idle=add('idle',48,true)
 idle('topper',t=>[0,.8*wave(t),0],'position')
 idle('topper',t=>[3*wave(t,2),18*wave(t),0])
 // The lid lifts twice for a peek at the glow inside.
 idle('lid',t=>[4*Math.sin(Math.PI*span(t,.5,.62))+2.5*Math.sin(Math.PI*span(t,.66,.76)),0,0])
 each('wing',(name,{side})=>idle(name,t=>[0,0,side*12*wave(t,2)]))
 each('petal',(name,{open})=>idle(name,t=>mul(open,.05*(1-Math.cos(2*Math.PI*t)))))
 each('sway',name=>idle(name,t=>[5*wave(t),0,8*wave(t)]))
 spin(idle,'idle',t=>t)

 const shake=add('shake',16)
 const decay=t=>(1-t)**1.4
 shake('body',t=>[0,0,6*wave(t,3)*decay(t)])
 shake('body',t=>[0,.9*Math.abs(Math.sin(3*Math.PI*t))*decay(t),0],'position')
 shake('lid',t=>[7*Math.abs(Math.sin(4*Math.PI*t))*decay(t),0,0])
 shake('topper',t=>[.5*wave(t,4)*decay(t),0,0],'position')
 shake('topper',t=>[0,0,10*wave(t,3)*decay(t)])
 each('wing',(name,{side})=>shake(name,t=>[0,0,side*18*wave(t,3)*decay(t)]))
 each('sway',name=>shake(name,t=>[0,0,16*wave(t,3)*decay(t)]))
 spin(shake,'shake',t=>t*t)

 const open=add('open',28)
 // Squash, pop, then the lid swings past its stop and settles.
 open('body',t=>{
  const s=-.08*Math.sin(Math.PI*span(t,0,.16))+.06*Math.sin(Math.PI*span(t,.16,.4))
  return [1-s*.6,1+s,1-s*.6]
 },'scale')
 open('lid',t=>[LID*back(span(t,.14,.62)),0,0])
 open('loot',t=>[0,RISE*back(span(t,.24,.8)),0],'position')
 open('loot',t=>[0,180*out(span(t,.24,1)),0])
 open('loot',t=>{const s=1+(GROW-1)*out(span(t,.3,.9));return [s,s,s]},'scale')
 open('topper',t=>[0,LIFT*back(span(t,.12,.7)),0],'position')
 open('topper',t=>[0,720*out(span(t,.1,1)),0])
 open('topper',t=>{const s=1+.2*out(span(t,.1,.8));return [s,s,s]},'scale')
 each('wing',(name,{side})=>open(name,t=>[0,0,side*34*Math.sin(Math.PI*4*t)*Math.sin(Math.PI*t)]))
 each('petal',(name,{open:o})=>open(name,t=>mul(o,back(span(t,.3,.85)))))
 each('sway',name=>open(name,t=>[14*Math.sin(Math.PI*2.5*t)*(1-t),0,-10*Math.sin(Math.PI*3*t)*(1-t)]))
 spin(open,'open',t=>t*t*(3-2*t))

 const opened=add('opened',40,true)
 opened('lid',t=>[LID+2.5*wave(t),0,0])
 opened('loot',t=>[0,RISE+.8*wave(t),0],'position')
 opened('loot',t=>[0,180+10*wave(t),0])
 opened('loot',()=>[GROW,GROW,GROW],'scale')
 opened('topper',t=>[0,LIFT+.9*wave(t),0],'position')
 opened('topper',t=>[3*wave(t,2),720+14*wave(t),0])
 opened('topper',()=>[1.2,1.2,1.2],'scale')
 each('wing',(name,{side})=>opened(name,t=>[0,0,side*24*wave(t,4)]))
 each('petal',(name,{open:o})=>opened(name,t=>mul(o,1+.06*wave(t))))
 each('sway',name=>opened(name,t=>[6*wave(t),0,10*wave(t)]))
 spin(opened,'opened',t=>t)

 const close=add('close',18)
 // The loot sinks before the lid slams and bounces once.
 const slam=t=>t<.6?LID*(1-ease(span(t,.12,.6))**1.6):-3*Math.sin(Math.PI*span(t,.6,.82))
 close('lid',t=>[slam(t),0,0])
 close('loot',t=>[0,RISE*(1-ease(span(t,0,.5))),0],'position')
 close('loot',t=>[0,180+180*ease(span(t,0,.5)),0])
 close('loot',t=>{const s=GROW-(GROW-1)*ease(span(t,0,.45));return [s,s,s]},'scale')
 close('topper',t=>[0,LIFT*(1-ease(span(t,.1,.9))),0],'position')
 close('topper',t=>[0,720+360*out(span(t,0,1)),0])
 close('topper',t=>{const s=1.2-.2*ease(span(t,.1,.9));return [s,s,s]},'scale')
 close('body',t=>{const s=-.06*Math.sin(Math.PI*span(t,.58,.86));return [1-s*.6,1+s,1-s*.6]},'scale')
 each('wing',(name,{side})=>close(name,t=>[0,0,side*24*Math.sin(Math.PI*4*t)*(1-t)]))
 each('petal',(name,{open:o})=>close(name,t=>mul(o,1-ease(span(t,0,.55)))))
 each('sway',name=>close(name,t=>[0,0,12*Math.sin(Math.PI*3*t)*(1-t)]))
 spin(close,'close',out)

 const hit=add('hit',9)
 hit('body',t=>mul([-10,0,-8],Math.sin(Math.PI*t**.6)))
 hit('body',t=>[0,.8*Math.sin(Math.PI*t),1.2*Math.sin(Math.PI*t)],'position')
 hit('lid',t=>[12*Math.sin(Math.PI*t),0,0])
 hit('topper',t=>[0,0,14*Math.sin(Math.PI*t)])
 return clips
}
