const times=(n,f)=>Object.fromEntries(Array.from({length:n+1},(_,i)=>[(i/20).toFixed(2),f(i/n).map(x=>+x.toFixed(3))]))
const mul=(v,k)=>v.map(a=>a*k)
const wave=x=>Math.sin(2*Math.PI*x)
const ease=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,x)))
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
 for(const moving of [false,true]){
  const key=add(moving?'walk':'idle',moving?20:52,true)
  key('body',t=>[0,p.ground?(moving?.7:.2)*Math.abs(wave(t)):(moving?1.6:1)*wave(t),0],'position')
  key('body',t=>[moving&&!p.ground?-9:1.6*wave(t),3*wave(t),wave(t)*(moving?4:1.6)])
  for(const [name,{wave:w,phase}] of Object.entries(p.joints)){
   if(name==='lid')continue
   key(name,t=>mul(w,wave(t-phase)*(moving?(name.startsWith('boot')?4:1.55):name.startsWith('boot')?.04:1)))
  }
 }
 const act=add(p.action,32)
 const drive=t=>ease((t-.16)/.29)-ease((t-.68)/.32)
 const strike=t=>p.action==='bite'?ease(t/.34)-1.35*ease((t-.34)/.1)+.35*ease((t-.59)/.41):drive(t)
 act('body',t=>[p.action==='bite'?-6*strike(t):4*wave(t),-8*wave(t),0])
 act('body',t=>[0,p.ground?0:(p.action==='jet'?4:1.4)*drive(t),p.action==='bite'?-4*drive(t):0],'position')
 for(const [name,{accent,phase}] of Object.entries(p.joints)){
  if(name.startsWith('pin')){
   const a=+name.slice(3)*Math.PI/4
   act(name,t=>mul([Math.sin(a),Math.cos(a),0],3*drive(t)),'position')
  }else if(name==='lid')act(name,t=>mul(accent,drive(t)))
  else act(name,t=>mul(accent,strike(t)-(p.action==='bite'?0:.18*wave(t-phase)*Math.sin(Math.PI*t))))
  const {reach}=p.joints[name]
  if(reach)act(name,t=>mul(reach,drive(t)),'position')
 }
 const hit=add('hit',9)
 hit('body',t=>mul([16,0,-11],Math.sin(Math.PI*t**.6)))
 hit('body',t=>[0,1.3*Math.sin(t*Math.PI),2*Math.sin(t*Math.PI)],'position')
 return clips
}
