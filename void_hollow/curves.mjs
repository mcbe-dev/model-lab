// Motion curves shared by the machines and the racing karts. Times may be seconds or shares of
// a clip, as long as one call keeps to one of them.
export const {sin,cos,PI,min,max,abs,exp,tanh}=Math
export const tau=2*PI
export const clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x))
export const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const eases={
 smooth,
 linear:x=>x,
 in:x=>x*x,                                    // builds up and arrives at full speed
 snap:x=>x**3,                                 // held back, then thrown
 out:x=>1-(1-x)**2,                            // leaves at full speed and stops softly
 over:x=>1+2.7*(x-1)**3+1.7*(x-1)**2,          // runs past its goal once and comes back
 step:x=>x<1?0:1
}
const mixed=(a,b,u)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*u):a+(b-a)*u
// Key poses: key(t,[[0,0],[.3,-4,'out'],[.5,9,'snap'],[1,0]]). The name is the ease into that key.
// Values are numbers or arrays.
export function key(t,list){
 let [from,a]=list[0]
 if(t<=from)return a
 for(const [to,b,ease='smooth'] of list.slice(1)){
  if(t<=to)return mixed(a,b,eases[ease]((t-from)/(to-from)))
  from=to;a=b
 }
 return a
}
// Rise over a..b, stay, fall over c..d.
export const hold=(t,a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)))
// One arc of height 1 that starts at `from` and lasts `length`, such as a hop.
export const arc=(t,from,length)=>{const u=clamp((t-from)/length);return 4*u*(1-u)}
// A single beat around `at`.
export const bump=(t,at,width)=>max(0,1-((t-at)/width)**2)
// A whole number of cycles per loop, so the first and last frame match.
export const wave=(u,phase=0,cycles=1)=>sin(tau*(cycles*u+phase))
// A damped swing that starts with an impact. Fade it out before a clip ends.
export const ring=(t,at,cycles=3,damp=5)=>t<=at?0:sin(tau*cycles*(t-at))*exp(-damp*(t-at))
// 1 until the last `lead` of the clip, then down to 0.
export const fade=(t,lead=.12,length=1)=>1-smooth((t-length+lead)/lead)
// The same curve a little later, for parts that follow the frame. Loops wrap around.
export const late=(curve,u,lag)=>curve(max(0,u-lag))
export const lateLoop=(curve,u,lag)=>curve((u-lag+1)%1)
