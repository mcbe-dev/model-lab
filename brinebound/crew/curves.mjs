// Timing curves over normalized clip time, 0 at the start and 1 at the end.
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
export const mul=(v,k)=>v.map(a=>a*k)
export const wave=x=>Math.sin(2*Math.PI*x)
export const ease=x=>.5-.5*Math.cos(Math.PI*clamp(x))
export const ramp=(t,a,b)=>ease((t-a)/(b-a))
export const fade=(t,a,b)=>1-ramp(t,a,b)
export const beat=(t,n)=>wave(n*t)
export const shudder=(t,end=.22,rate=7)=>wave(rate*t)*fade(t,0,end)
// A soft landing: the curve arrives at b, rebounds slightly and settles by c.
export const land=(t,a,b,c=b+.18)=>ramp(t,a,b)-.1*Math.sin(Math.PI*clamp((t-b)/(c-b)))
// Rises and falls once between a and b.
export const bump=(t,a,b)=>Math.sin(Math.PI*ramp(t,a,b))
// Zero before a, then a damped swing that settles on one. Use it for follow-through on lids, lamps and tails.
export const spring=(t,a,rate=4,damp=6)=>t<a?0:1-Math.exp(-damp*(t-a))*Math.cos(2*Math.PI*rate*(t-a))
// One foot of a walk cycle. In stance it travels straight back at ground speed, then it lifts and swings
// forward. Returns the fore-aft position from 1 (front) to -1 (back) and the lift from 0 to 1.
export const step=(t,phase=0,duty=.6)=>{
 const u=((t-phase)%1+1)%1
 if(u<duty)return {at:1-2*u/duty,lift:0}
 const v=(u-duty)/(1-duty)
 return {at:-1+2*ease(v),lift:Math.sin(Math.PI*v)}
}
export const bone=(p,name)=>p.bones.find(b=>b.name===name)
// Turn a joint so the far end rises (positive) or droops along its outward direction.
export const lift=([x,,z],deg)=>{const r=Math.hypot(x,z)||1;return [-z/r*deg,0,x/r*deg]}
export const legs=(p,f)=>Object.keys(p.joints).filter(n=>n.startsWith('stride')).forEach(n=>f(n,p.bones.find(b=>b.name===n).pivot))
export const side=n=>n.endsWith('l')||/l\d$/.test(n)?-1:1
