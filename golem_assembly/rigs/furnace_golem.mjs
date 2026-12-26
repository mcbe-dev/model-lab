// Cinder Foundry: riveted red plate over black iron, a fire behind the slot and a chimney on top.
import {golem} from './golem.mjs'
import {ramp,tone,plate,shell,lit,across,span} from './paints.mjs'
import {wave,beat} from './kit.mjs'
const iron=ramp('16121a 201b24 2b252f 38313c 474049 5a525c'),red=ramp('2e0e14 4a161a 6a2022 8a2e2c a53e36 c05648'),steel=ramp('47444c 605d66 7b7880 96939a b0adb2 d0cdce')
const lava=ramp('d24408 fa8e16 fdb626 fed84a fff2a0'),ivory=ramp('6e4e3c 9c7650 c69e6c e2c08c f2d9a8')
// Rivets in the corners of the red plates, a grate on each side and a vent in the back.
const works=f=>{
 if(f.side===5)return
 const a=across(f),w=span(f)
 if(f.side===4){const x=Math.min(f.i,f.W-1-f.i),y=Math.min(f.k,f.D-1-f.k);return x===1&&y===1?steel[4]:x===1&&y===2?red[0]:undefined}
 const x=Math.min(a,w-1-a)
 if((f.j===2||f.j===10)&&x===1)return tone(steel,f.j===2?4:3)
 if((f.j===3||f.j===11)&&x===1)return tone(f.j===3?red:iron,0)
 if(f.side===1)return f.j===12&&a>3&&a<10?a%2?lit(lava,1.4):iron[0]:undefined
 if(f.j>=4&&f.j<=10&&a>=4&&a<=9){
  if(f.j===4||f.j===10||a===4||a===9)return tone(steel,f.j===4?3.4:a===4?2.6:1.4)
  return a%2?tone(iron,1):lit(lava,3.6-(10-f.j)*.55+f.noise(3,1))
 }
}
const stripes=f=>f.wall?((across(f)+f.j)>>1)%2?tone(ivory,2.8+(f.noise(2,1)-.5)):tone(iron,1.4):plate(iron,{seed:3})(f)
export default golem({
 id:'furnace_golem',theme:'cinder_foundry',style:'stomp',color:'#8a2e2c',overlay:'#fdb626',
 story:'A stove from the foundry that never closed. When the last shift went home it stayed on duty and kept its own fire going.',
 habit:'Its chimney pumps twice when it knocks on the ground, and the fire behind the grates never rests.',
 fireproof:true,
 paints:{
  body:shell({up:red,low:iron,eye:lava,slot:iron,band:steel,seed:5,deco:works}),
  nose:plate(steel,{seed:3,base:2.8}),lid:plate(iron,{seed:8,base:2.4,stroke:false}),
  arm:f=>{const a=across(f);return f.wall&&(a===1||a===4)&&f.j===2?steel[4]:f.wall&&f.j===3&&(a===1||a===4)?iron[0]:f.wall&&f.j<1?tone(red,3):plate(iron,{seed:5,base:3})(f)},cuff:stripes,
  // The mouth of a chimney is open: a lit core under a dark rim.
  pipe:f=>f.side===4&&f.edge>0?f.edge>1?lit(lava,2.6+f.noise(2,1)*1.4):iron[0]:plate(steel,{seed:7,base:2})(f),
  flue:plate(red,{seed:9,base:2.6}),
  stub:f=>f.side===4&&f.edge>0?iron[0]:plate(iron,{seed:7,base:3})(f)
 },
 build({part,cap,body,top}){
  body(4.5,top,4,3,3,3,'stub')
  cap(0,top,0,5,3,5,'flue')
  cap(0,top+3,0,6,2,6,'pipe')
 },
 topper(q){
  const {t,action:a}=q
  if(a==='idle')q.move('cap',0,-1.2*(beat(t,3.12,.13)+beat(t,3.4,.13))+.2*Math.max(0,wave(q.u,0,4)),0)
  if(a==='walk'||a==='run')q.move('cap',0,-1*beat(q.u,.6,.14),0)
  if(a==='attack')q.move('cap',0,-1.6*beat(t,q.strike+.04,.12)+1*beat(t,.35,.2),0)
  if(a==='wake')q.move('cap',0,-1.2*(beat(t,.24,.1)+beat(t,.6,.12)),0)
 },
 fall:{at:[4,-15],turn:[96,24,0]}
})
