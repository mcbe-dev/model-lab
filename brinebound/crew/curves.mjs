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
export const bone=(p,name)=>p.bones.find(b=>b.name===name)
// Turn a joint so the far end rises (positive) or droops along its outward direction.
export const lift=([x,,z],deg)=>{const r=Math.hypot(x,z)||1;return [-z/r*deg,0,x/r*deg]}
export const legs=(p,f)=>Object.keys(p.joints).filter(n=>n.startsWith('stride')).forEach(n=>f(n,p.bones.find(b=>b.name===n).pivot))
export const side=n=>n.endsWith('l')||/l\d$/.test(n)?-1:1
// Rise over a..b, hold, then fall over c..d.
export const pulse=(t,a,b,c,d)=>ramp(t,a,b)-ramp(t,c,d)
// A struck spring from time 0 on: swings at hz and dies away.
export const ring=(t,hz=6,decay=7)=>t<=0?0:Math.sin(2*Math.PI*hz*t)*Math.exp(-decay*t)
// Smooth keyframes: key(t,[0,0],[.3,12],[.5,-4],[1,0]) with numbers or arrays as values. The curve eases
// through every peak and hold and never overshoots a key.
export function key(t,...keys){
 const many=Array.isArray(keys[0][1])
 const one=n=>{
  const at=keys.map(k=>k[0]),v=keys.map(k=>many?k[1][n]:k[1]),last=at.length-1
  if(t<=at[0])return v[0]
  if(t>=at[last])return v[last]
  const i=at.findIndex((a,j)=>j<last&&t<at[j+1]),h=j=>at[j+1]-at[j],d=j=>(v[j+1]-v[j])/h(j)
  const slope=j=>!j||j===last||d(j-1)*d(j)<=0?0:(h(j-1)+h(j))*3/((2*h(j)+h(j-1))/d(j-1)+(h(j)+2*h(j-1))/d(j))
  const s=(t-at[i])/h(i),m=h(i)
  return (1+2*s)*(1-s)**2*v[i]+s*(1-s)**2*m*slope(i)+s*s*(3-2*s)*v[i+1]+s*s*(s-1)*m*slope(i+1)
 }
 return many?keys[0][1].map((_,n)=>one(n)):one()
}
// Head travel of a walking bird, twice per stride: a quick thrust forward, then the head holds its place
// while the body catches up. Runs from -1 (forward) to 1.
export const strut=(u,thrust=.32)=>{
 const c=(2*u%1+1)%1
 return c<thrust?1-2*ease(c/thrust):-1+2*(c-thrust)/(1-thrust)
}
