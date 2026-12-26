// Brinebound: verdigris plates in a bronze frame, coral arms and the valve of a drowned gate.
import {golem,both,turns} from './golem.mjs'
import {ramp,tone,panel,plate,shell,lit,across,span} from './paints.mjs'
import {hold,smooth} from './kit.mjs'
const reef=ramp('17343e 205052 31746b 509b7d 83c697 b5e1a5'),bronze=ramp('542932 884134 b85a30 e78039 ffb652 ffe195')
const rose=ramp('741d40 a72449 d83356 f95266 ff8076 ffc497'),dark=ramp('0d121f 121d27 192937 283943 384856 536364'),lamp=ramp('d98a22 f4b83a ffdf57 fff08a fffbd0')
const foam=ramp('74899b 9fb2bf cbd9de eef5f2')
// Bronze corner posts with a rivet at each end, and weed that climbs out of the bilge.
const frame=f=>{
 if(f.side===5)return
 const a=f.side===4?f.i:across(f),b=f.side===4?f.D-1-f.k:f.j,w=span(f),h=f.side===4?f.D:f.H,x=Math.min(a,w-1-a),y=Math.min(b,h-1-b)
 if(f.side!==4&&b>=5&&b<8&&f.side!==3)return
 if(x<2&&y<2)return tone(bronze,x+y===0?2:x+y===2?4.6:3)
 if(x===0||f.side===4&&y===0)return tone(bronze,2+(f.noise(3,2)>.6?1:0))
 if(f.side!==4&&b>8&&h-b<1.6+f.noise(21,2)*3)return tone(reef,2+(f.noise(4,2)-.5)*2.4)
}
const shellRule=shell({up:reef,low:dark,eye:lamp,slot:dark,band:bronze,seed:3,deco:frame})
export default golem({
 id:'tidewreck_golem',theme:'brinebound',style:'stomp',color:'#31746b',overlay:'#f95266',
 story:'A gatekeeper cast from the bronze of a drowned lock. Coral has grown over both arms, and the valve on its head still tries to hold back the tide.',
 habit:'Now and then it gives its valve a full turn, just to be sure.',
 paints:{
  body:shellRule,nose:plate(bronze,{seed:4,base:2.6}),lid:plate(reef,{seed:8,base:1.6,stroke:false}),
  // Coral skin with pale polyps in pairs and a darker underside.
  arm:f=>{const n=f.noise(6,2);return n>.84&&f.wall?tone(rose,4.6):plate(rose,{seed:5,base:2.5})(f)},
  cuff:plate(bronze,{seed:6,base:2.7,stroke:false}),
  rim:plate(bronze,{seed:7,base:2.4}),stem:plate(dark,{seed:2,base:3}),spoke:plate(rose,{seed:9,base:3,stroke:false}),
  shell:f=>f.side===4&&f.X<1&&f.Y<1?dark[1]:tone(foam,2.2-(f.j)*.6+(f.noise(3,1)-.5)*1.6)
 },
 build({part,body,cap,top,w,d}){
  cap(0,top,0,8,2,8,'rim')
  cap(0,top+2,0,2,2,2,'stem')
  const valve=part('wheel_valve','cap',[0,top+4,0])
  valve(0,top+4,0,10,2,2,'spoke');valve(0,top+4,0,2,2,10,'spoke')
  body(4,top,4,3,2,3,'shell');body(5.5,top,1,2,1,2,'shell')
  body(-w/2-.5,top-12,4,2,3,3,'shell')
 },
 topper(q){
  const {t}=q
  if(q.action==='idle')q.turn('wheel_valve',0,360*smooth((t-2.9)/.9),0)
  if(q.action==='attack')q.turn('wheel_valve',0,turns(q,{attack:1}),0)
  if(q.action==='hit')q.turn('wheel_valve',0,-50*hold(t,0,.08,.14,.42),0)
  if(q.action==='wake')q.turn('wheel_valve',0,360*smooth((t-.4)/.8),0)
 },
 fall:{at:[5,-15],turn:[24,30,0]}
})
