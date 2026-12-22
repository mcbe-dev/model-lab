import {wave,ramp,cue,fall,out,chime,follow,settle,spin} from './moves.mjs'
// A harbor tug on two paddle wheels, with a keel roller under the bow and one under the stern.
export function model({start,joint,use,box,hoop,porthole,stockOutlet,tag,sides,rad}){
 const p=start('paddle_tug','toot','A harbor tug that came ashore on its own paddle wheels. It rolls along the quay at a steady clip and gives a cheerful toot from its funnel whenever it passes another boat.',48,16,1.2,1.8,'#d83356',.7,.24,true)
 // The body turns about the paddle shaft, so the hull can rock without lifting its wheels.
 use('body').pivot=[0,7.5,0]
 box('iron',0,4,.5,9,2,21)
 box('enamel',0,7.5,1,11,5,20)
 box('enamel',0,8.5,-11.5,8,7,5)
 box('brass',0,10.5,1.5,12,1,20)
 box('brass',0,12.5,-11.75,9,1,5)
 box('deck',0,10.75,1.5,10,1,18)
 // A rope fender wraps the bow under the porthole.
 box('rope',0,9.5,-14.5,7,3,2)
 for(const s of sides)box('rope',s*4.4,9.5,-11.75,2,3,6,0,0,-s*8)
 box('plate',0,16.5,-3,11,11,8)
 box('enamel',0,23,-3,13,2,10)
 porthole(0,16.5,-7,4)
 // Paddle boxes: five bars arch over each wheel and leave its face open.
 for(const s of sides)hoop('plate',s*7.5,7.5,0,9.25,1,4,'x',a=>a>100&&a<260)
 box('brass',0,11.75,5,8,1,7)
 box('copper',0,14.5,5,6,7,6)
 // Towing bitts with a few turns of line.
 for(const s of sides)box('iron',s*2,13,9.5,1,4,1)
 box('brass',0,13.5,9.5,7,1,1)
 box('rope',0,13.5,9.5,3,2,2)
 joint('funnel',[0,18,5],'body')
 box('copper',0,22,5,5,11,5)
 box('ivory',0,23.5,5,6,3,6)
 box('iron',0,28,5,6,1,6)
 box('gilt',0,29,8.75,2,1,1)
 joint('flap',[0,29,8],'funnel')
 box('brass',0,29,4.75,6,1,7)
 joint('whistle',[4,24,.5],'body')
 box('brass',4,26,.5,1,5,1)
 box('gilt',4,28,.5,2,2,2)
 joint('rudder',[0,7,11.25],'body')
 box('plate',0,6.5,13,1,7,3)
 box('brass',0,10.5,12,2,1,2)
 for(const s of sides){
  joint('wheel_'+tag(s),[s*7.5,7.5,0],'body')
  box('brass',s*7.5,7.5,0,4,3,3)
  box('gilt',s*9.75,7.5,0,1,1,1)
  hoop('brass',s*8.25,7.5,0,5.25,1,1,'x')
  for(let i=0;i<4;i++)box('enamel',s*8.5,7.5,0,1,10,1,0,22.5+45*i)
  for(let i=0;i<8;i++)box('float',s*7.5,7.5+6*Math.cos(i*45*rad),6*Math.sin(i*45*rad),3,3,1,0,45*i)
 }
 // Two sprung keel rollers carry the bow and the stern. They turn three times while a paddle wheel turns once.
 for(const [name,wheel,z] of [['truck_bow','wheel_bow',-9.5],['truck_stern','wheel_stern',8.5]]){
  joint(name,[0,2.5,z],'body')
  for(const s of sides)box('brass',s*3,3,z,1,4,3)
  joint(wheel,[0,2.5,z],name)
  box('rubber',0,2.5,z,5,5,2);box('rubber',0,2.5,z,5,2,5)
  for(const a of [45,-45])box('rubber',0,2.5,z,5,5,2,0,a,0,-.25)
  box('gilt',0,2.5,z,8,1,1)
 }
 stockOutlet('smoke',.25,29.25,5)
 p.stockEmitter.bone='funnel'
 // The keel rollers spring up into wells in the hull.
 p.travel=['truck_bow','truck_stern','wheel_bow','wheel_stern'].map(part=>['body',part])
 p.wheel=7.5
 p.stockEmitter.times={idle:[1.2,1.3,2.5],walk:[.1,.45,.85,1.2],toot:[.44,.5,.78,.84,.9,...Array.from({length:12},(_,i)=>1.16+i*.06)],death:[.14,.2,.42]}
 p.note='The hull rides on springs above two paddle wheels and two keel rollers. A paddle wheel makes one turn per travel loop and a keel roller three, so both rims keep the pace of the ground.'
}

// Clip times inside the functions are in seconds.
export const ticks={idle:56,walk:30,action:52,hit:12}
// One turn of a paddle wheel per walk loop, in pixels per second.
export const pace=+(2*Math.PI*7.5/1.5).toFixed(3)
const deg=180/Math.PI
// Poses the sprung hull, then sets the paddle wheels and the keel rollers back on the floor below it. A push from the
// bow rolls them backward and roll is the distance they cover on the spot.
function ride(k,p,{pitch,sink=()=>0,push=()=>0,roll=()=>0}){
 k('body',t=>[pitch(t),0,0])
 k('body',t=>[0,sink(t),push(t)],'position')
 const turn=(t,r)=>[(push(t)-roll(t))/r*deg,0,0]
 for(const [name,x] of [['wheel_l',-7.5],['wheel_r',7.5]])settle(k,p,name,t=>({at:[x,7.5,push(t)],turn:turn(t,7.5)}))
 for(const [end,z] of [['bow',-9.5],['stern',8.5]]){
  settle(k,p,'truck_'+end,t=>({at:[0,2.5,z+push(t)]}))
  settle(k,p,'wheel_'+end,t=>({turn:turn(t,2.5)}))
 }
}
export function idle(k,p){
 const at=f=>t=>f(2.8*t)
 // The boiler ticks over. Once per loop it hiccups and pops the funnel cap.
 const hiccup=at(s=>cue(s,[1.12,0],[1.2,1,out],[1.36,-.45],[1.52,.2],[1.7,0]))
 const pitch=t=>.7*wave(t)+.22*wave(9*t)+1.7*hiccup(t)
 ride(k,p,{pitch,sink:t=>-.18-.18*wave(t-.2)-.3*hiccup(t)})
 k('funnel',t=>[follow(2.8,u=>-1.6*pitch(u),{rate:2.4,damp:.2,loop:true})(t),0,.5*wave(9*t-.2)])
 k('flap',at(s=>[cue(s,[1.12,0],[1.2,30,out],[1.32,4,fall],[1.4,11,out],[1.48,0,fall],[2.38,0],[2.46,9,out],[2.54,0,fall],[2.6,4],[2.66,0]),0,0]))
 k('rudder',at(s=>[0,cue(s,[.2,0],[.6,11],[1.2,11],[1.5,-7],[2.2,-7],[2.6,0]),0]))
 k('whistle',t=>[0,Math.max(0,.5*hiccup(t)),0],'position')
}
export function walk(k,p){
 const pitch=t=>1.2+1.1*wave(2*t)
 ride(k,p,{pitch,sink:t=>-.3-.25*wave(2*t-.3),roll:t=>2*Math.PI*7.5*t})
 const lag=follow(1.5,t=>2-1.8*wave(2*t),{rate:2.6,damp:.25,loop:true})
 k('funnel',t=>[lag(t),0,.9*wave(2*t-.1)])
 k('flap',t=>[7+6*Math.max(0,wave(4*t+.08)),0,0])
 k('rudder',t=>[0,8*wave(t),0])
 k('whistle',t=>[1.5*wave(2*t-.3),0,0])
}
export function ritual(k,{p}){
 const at=f=>t=>f(2.6*t)
 // Two short toots and one long one. Before each the hull squats and the funnel swells.
 const blasts=[[.42,.52,.75],[.76,.9,.95],[1.14,1.84,1.25]]
 const blow=at(s=>blasts.reduce((v,[a,b,n])=>v+n*cue(s,[a,0],[a+.06,1,out],[b,.86],[b+.14,0]),0))
 const squat=at(s=>cue(s,[0,0],[.3,1],[.42,1],[.5,0])+cue(s,[.6,0],[.72,.55],[.8,0])+cue(s,[.94,0],[1.1,1],[1.2,0]))
 const roar=at(s=>cue(s,[1.14,0],[1.24,1],[1.8,1],[1.94,0])),buzz=t=>roar(t)*wave(2.6*8*t)
 ride(k,p,{pitch:at(s=>-2.6*squat(s/2.6)+4.4*blow(s/2.6)+.7*buzz(s/2.6)-cue(s,[1.9,0],[2.08,2.4],[2.26,-.8],[2.42,.3],[2.58,0])),
  sink:t=>-.85*squat(t)-.3*blow(t),push:t=>1.1*blow(t)})
 k('funnel',t=>[-2*blow(t),0,1.2*buzz(t)])
 k('funnel',t=>{const y=1-.13*squat(t)+.2*blow(t)+.02*buzz(t),x=1+.09*squat(t)-.07*blow(t);return [x,y,x]},'scale')
 k('flap',at(s=>[blasts.reduce((v,[a,b,n])=>v+n*cue(s,[a,0],[a+.06,66,out],[a+.13,46],[b,54],[b+.12,0,fall],[b+.19,12,out],[b+.27,0,fall]),0)+9*roar(s/2.6)*wave(6*s),0,0]))
 k('whistle',t=>[0,1.3*blow(t)-.4*squat(t)+.2*buzz(t),0],'position')
 k('rudder',at(s=>[0,cue(s,[1.14,0],[1.3,-14],[1.8,-12],[2.1,6],[2.4,0]),0]))
}
export function hit(k,p){
 const at=f=>t=>f(.6*t)
 const jolt=at(s=>cue(s,[0,0],[.09,1,out],[.26,-.38],[.42,.14],[.6,0]))
 ride(k,p,{pitch:t=>7*jolt(t),sink:t=>-.5*Math.abs(jolt(t)),push:t=>2.6*jolt(t)})
 k('funnel',at(s=>[cue(s,[0,0],[.07,-2.5],[.2,17,out],[.36,-2.5],[.48,5],[.6,0]),0,0]))
 k('flap',at(s=>[cue(s,[0,0],[.1,34,out],[.24,0,fall],[.31,12,out],[.4,0,fall]),0,0]))
 k('rudder',at(s=>[0,cue(s,[0,0],[.1,16,out],[.32,-9],[.6,0]),0]))
}
export const death=[2.8,'The death clip sputters out one last weak toot and throws the starboard paddle wheel off its shaft. The wheel falls flat on the quay and the tug drops onto that paddle box, where it leans on its keel rollers while the other wheel spins down in the air.',(k,p)=>{
 const at=f=>t=>f(2.8*t)
 const toot=at(s=>cue(s,[.06,0],[.13,.6,out],[.24,.15],[.3,.35],[.44,0]))
 // The tug tips over the outer edge of the keel rollers until the paddle box takes the weight.
 const lean=at(s=>cue(s,[.6,0],[.68,1.5],[1.16,32.6,fall],[1.27,27.5,out],[1.42,32.6,fall],[1.5,31.2],[1.6,32.6]))
 k('body',t=>[1.6*toot(t),0,-lean(t)])
 k('body',t=>{const a=lean(t)/deg;return [4*(1-Math.cos(a))+7.5*Math.sin(a)-3*ramp(t,.22,.45),4*Math.sin(a)+7.5*Math.cos(a)-7.5,0]},'position')
 k('funnel',at(s=>[-3*toot(s/2.8),0,-cue(s,[.7,0],[1.16,-4],[1.3,17],[1.46,9],[1.62,14],[1.8,12.5])]))
 k('funnel',t=>{const y=1+.09*toot(t);return [1-.04*toot(t),y,1-.04*toot(t)]},'scale')
 k('flap',at(s=>[60*toot(s/2.8)+cue(s,[1.1,0],[1.2,38,out],[1.36,6,fall],[1.46,17],[1.6,12]),0,0]))
 k('rudder',at(s=>[0,cue(s,[.7,0],[1.2,-24],[1.4,-14],[1.6,-20]),0]))
 spin(k,'wheel_l',[1,0,0],at(s=>-250*out((s-.75)/1.6)))
 // The loose wheel is thrown clear, rolls a little way and falls over onto its hub.
 settle(k,p,'wheel_r',at(s=>{
  const z=cue(s,[.6,0],[1.5,-9,out]),flat=cue(s,[.8,0],[1.32,80.5,fall],[1.4,73,out],[1.5,80.5,fall],[1.57,77.5],[1.66,80.5]),a=flat/deg
  const y=Math.max(7.5*Math.cos(a)+1.5*Math.sin(a),.5*Math.cos(a)+2.75*Math.sin(a))
  return {at:[cue(s,[.56,7.5],[.7,11.5,out],[1.4,20,out]),y,z],turn:[z/7.5*deg,0,-flat]}
 }))
}]
