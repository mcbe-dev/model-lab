// Meridian Vault: ivory casing with gold bezels over an archive-blue base, blue fire in the slot and an orrery
// ring that never stops around its star.
import {golem,turns} from './golem.mjs'
import {ramp,tone,plate,shell,lit,across,span} from './paints.mjs'
import {wave} from './kit.mjs'
const ivory=ramp('85836d aaa987 d5c8a0 ece0bc fff4d5 fffdf0'),gold=ramp('59372c 865134 b97940 e2a95a f8d78c fff1bb')
const robe=ramp('101728 192234 243249 34455b 455e70 648497'),fire=ramp('02808e 09bdb8 29eede 84ffde edffef')
// A clock dial on each side and hour marks around the crown.
const dial=f=>{
 const a=across(f),w=span(f)
 if(f.side===4){const r=Math.hypot(f.i-6.5,f.k-6.5);return r>5&&r<6.4?tone(gold,3+(f.noise(2,2)-.5)*2):undefined}
 if(f.side===5)return
 if(f.j===4||f.j===8)return tone(gold,(f.j===4?3.6:2.4)+(f.noise(5,2)-.5)*1.6)
 if(f.side===1)return f.j===0&&a%4===1?gold[3]:undefined
 const r=Math.hypot(a-(w-1)/2,f.j-6.5)
 if(r<4.8&&r>3.5)return tone(gold,f.j<6?2.2:2.8)
 if(r<=3.5){
  const x=a-(w-1)/2,y=f.j-6.5
  if(Math.abs(x)<1&&Math.abs(y)<1)return lit(fire,3.4)
  return Math.abs(x)<1&&y<0||Math.abs(y)<1&&x>0&&x<3?tone(ivory,4):tone(robe,1.4+f.noise(3,2)*1.4)
 }
}
export default golem({
 id:'orrery_golem',theme:'meridian_vault',style:'float',color:'#ece0bc',overlay:'#09bdb8',
 story:'A clerk of the celestial archive in an ivory case. The ring over its head follows the only star it has ever been allowed to keep.',
 habit:'The gold ring turns around the star at all times and slows down only when the golem sleeps.',
 paints:{
  body:shell({up:ivory,low:robe,eye:fire,slot:robe,band:robe,wrap:1,seed:2,deco:dial}),
  nose:plate(gold,{seed:3,base:2.9}),lid:plate(ivory,{seed:8,base:1.8,stroke:false}),
  arm:f=>f.side<4&&Math.abs(across(f)-2.5)<1&&f.j>2&&f.j<7?tone(gold,f.j===3?4:2.8):plate(robe,{seed:5,base:2.8})(f),
  cuff:plate(gold,{seed:6,base:2.8,stroke:false}),rim:plate(gold,{seed:7,base:2.6}),ring:plate(gold,{seed:9,base:3,stroke:false}),
  star:f=>lit(fire,2.6+(f.j===0?1.2:0)-(f.side===5?1.4:0)+(f.noise(3,1)-.5)*1.6)
 },
 build({part,cap,top}){
  cap(0,top,0,6,2,6,'rim')
  const star=part('wheel_star','cap',[0,top+8,0])
  star(0,top+6.5,0,3,3,3,'star',{turn:[0,45,0]})
  const ring=part('wheel_ring','cap',[0,top+8,0])
  ring.hoop(0,top+8,0,5,8,1,2,'ring',{extra:0,w:4})
 },
 topper(q){
  const {u}=q
  q.turn('wheel_ring',0,turns(q,{idle:1,walk:1,run:1,attack:2,settle:1,wake:1,hit:1,death:1}),0)
  if(q.action==='idle')q.move('wheel_star',0,.5*wave(u,.2,2),0)
  q.turn('wheel_star',0,-turns(q,{idle:1,walk:1,run:1,attack:1,settle:1,wake:1}),0)
 },
 fall:{at:[5,-16],turn:[84,20,0]}
})
