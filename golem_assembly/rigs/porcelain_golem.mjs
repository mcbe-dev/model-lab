// Moonglaze Court: a ginger jar with arms. White glaze, cobalt brushwork, gold seams and a lid that clinks.
import {golem} from './golem.mjs'
import {ramp,tone,plate,shell,lit,across,span} from './paints.mjs'
import {beat,ring,hold} from './kit.mjs'
const marble=ramp('a99a9f c2b3b3 d6c8c2 e6d8cc f3e7da fffaf0'),cobalt=ramp('101a54 18246c 222e84 2a3a9c 3649b6 4a62d8'),petal=ramp('2c4cc0 4468ee 6c90fc 94b4fe')
const gold=ramp('5c3a1a 8a5a22 b88232 dcaa48 f2d070 fff0b0'),glow=ramp('1aa4e8 3cccf8 74ecfe a8f8ff ecffff')
// A lotus for the sides and the back: c cobalt, p the lighter wash inside a petal, g gold.
const lotus=[
 '..............',
 '......cc......',
 '.....cppc.....',
 '..c..cppc..c..',
 '..pc.cppc.cp..',
 '..cpccppccpc..',
 '...cpcppcpc...',
 '....cpccpc....',
 '......gg......',
 '.c....cc....c.',
 '.cc..c..c..cc.',
 '..cccc..cccc..',
 'cccccccccccccc',
 'pcpcpcpcpcpcpc']
const brow=['cccccccccccccc','.p..p.cc.p..p.','......cc......']
const ink=f=>({c:()=>tone(cobalt,2+(f.noise(4,2)-.5)*3),p:()=>tone(petal,.6+(f.noise(5,1)>.5?1:0)),g:()=>gold[4]})
const brush=f=>{
 const a=across(f)
 let c
 if(f.side===4){const y=f.D-1-f.k,m=Math.min(f.i,y,f.W-1-f.i,f.D-1-y);c=m===0?'c':m===2&&(f.i+y)%2===0?'p':undefined}
 else if(f.side===5)return
 else if(f.side===1)c=f.j<3?brow[f.j][a]:f.j>=10?lotus[f.j][a]:undefined
 else if(f.side===3||a>1||f.j<5||f.j>7)c=lotus[f.j][a]
 return ink(f)[c]?.()??(f.side!==1&&f.wall?plate(marble,{seed:3,base:3.2})(f):undefined)
}
const ringed=(R,rows)=>f=>f.wall&&rows[f.j]?tone(cobalt,2+(f.noise(4,2)-.5)*2.4+(rows[f.j]===2&&across(f)%2?3:0)):plate(R,{seed:5,base:3.2})(f)
export default golem({
 id:'porcelain_golem',theme:'moonglaze_court',style:'stomp',color:'#f3e7da',overlay:'#2a3a9c',
 story:'A ginger jar from the moonlit garden that decided to guard its own tea. It has been mended with gold and walks more carefully since.',
 habit:'Its lid hops and clinks back into place whenever it knocks on the ground.',
 paints:{
  body:shell({up:marble,low:marble,eye:glow,slot:cobalt,liner:cobalt,seed:3,deco:brush}),
  nose:plate(gold,{seed:3,base:3}),lid:plate(cobalt,{seed:8,base:2.4,stroke:false}),
  arm:ringed(marble,{0:1,2:1,4:2,11:1}),cuff:plate(cobalt,{seed:6,base:2.6,stroke:false}),
  rim:plate(cobalt,{seed:7,base:2.8}),dome:f=>f.side===4&&Math.min(f.X,f.Y)<1?petal[1]:plate(marble,{seed:9,base:3.4})(f),knob:plate(gold,{seed:2,base:3.2,stroke:false})
 },
 build({cap,top}){
  cap(0,top,0,10,2,10,'rim')
  cap(0,top+2,0,8,2,8,'dome')
  cap(0,top+4,0,3,3,3,'knob',{turn:[0,45,0]})
 },
 topper(q){
  const {t,action:a}=q,hop=(at,h=1)=>{q.move('cap',0,h*beat(t,at,.12),0);q.turn('cap',5*h*ring(t,at-.1,5,9),0,4*h*ring(t,at-.06,4,9))}
  if(a==='idle'){hop(3.2,1.4)}
  if(a==='attack')hop(q.strike+.1,2.6)
  if(a==='hit')q.move('cap',0,2*hold(t,0,.08,.12,.34),0)
  if(a==='settle')hop(.9,1)
  if(a==='wake')hop(.9,1.6)
  if(a==='walk'||a==='run')q.move('cap',0,.9*beat(q.u,.64,.14),0)
 },
 fall:{at:[4,-15],turn:[118,20,0]}
})
