// Netherglow Wilds: netherrack with charcoal markings, glowstone in the crown and a flame on top.
import {golem} from './golem.mjs'
import {ramp,tone,plate,shell,lit,across,span} from './paints.mjs'
import {wave} from './kit.mjs'
const hide=ramp('3d0711 5c0a16 7d0e1c 9c1524 b8222f d04048'),flank=ramp('3a0716 5a0a1f 780d2b 8f1236 a51a4c b32a68'),char=ramp('0b0607 150a0b 210e10 32141a 48202a 63303a')
const stone=ramp('c9702f f39a4a ffc06a fff07a ffff9a fffdd0'),fire=ramp('e24716 ff6a24 ff8f3c ffb760 ffe08a fffdd0')
// Pearls of glowstone in loose clusters, with a charcoal bed around them.
const pearls={
 2:['..............','...........yw.','..........wyp.','...........p..','......y.......',,,,'....yw........','...wyyp...y...','....pp...wyp..','..........p...','..............','..............'],
 3:['..............','..yw......y...','..pyw....wyp..','...p......p...','..............','.......w......','......wyw.....','.....wyyyp....','......pyp.....','.......p......','...y......w...','..wyp....yyp..','...p......p...','..............'],
 4:['..............','..y........y..','.wyp......wyp.','..p........p..','..............','..............','..............','..............','..............','..............','...yw....wy...','...pp....pp...','..............','..............']
}
const glint={y:3.6,w:5,p:1.6}
const vein=f=>{
 const rows=pearls[f.side===0?2:f.side]
 if(f.side===1)return f.j===4?tone(char,1.6+(f.noise(3,2)-.5)*2):undefined
 if(!rows)return
 const r=f.side===4?f.D-1-f.k:f.j,c=f.side===3||f.side===4?f.i:f.k,at=(x,y)=>rows[y]?.[x]
 const v=glint[at(c,r)]
 if(v)return lit(stone,v)
 if([[1,0],[-1,0],[0,1],[0,-1]].some(([x,y])=>glint[at(c+x,r+y)]))return tone(char,1.6+f.noise(2,1))
}
const tongue=f=>lit(fire,4.8-(f.H-1-f.j<1?0:0)-f.j*1.0+(f.noise(4,1)-.5)*1.6)
export default golem({
 id:'glowstone_golem',theme:'netherglow_wilds',style:'float',color:'#9c1524',overlay:'#ffff9a',
 story:'A lump of netherrack that caught fire and enjoyed it. Glowstone settles wherever it naps, so it gets a little brighter every year.',
 habit:'The flame on its crown leans against every movement and burns down to ash in its sleep.',
 fireproof:true,
 paints:{
  body:shell({up:hide,low:flank,eye:stone,slot:char,band:char,seed:3,deco:vein}),
  nose:plate(char,{seed:3,base:3}),lid:plate(char,{seed:8,base:2.4,stroke:false}),
  arm:f=>f.wall&&f.j>10?lit(fire,f.j===12?3.6:1.6+f.noise(2,1)):f.side===5?lit(fire,3+f.noise(2,1)*2):plate(f.j>7?char:hide,{seed:5,base:2.6})(f),
  cuff:f=>f.wall&&(across(f)+f.side)%4===1&&f.j===1?lit(stone,3.6):plate(char,{seed:6,base:2.6,stroke:false})(f),
  bed:f=>f.noise(3,2)>.42?lit(stone,1+f.noise(5,1)*4):tone(char,1.4+f.noise(2,1)*2),
  tongue
 },
 build({part,cap,top}){
  cap(0,top,0,8,2,8,'bed')
  const flame=part('flame','cap',[0,top+2,0])
  flame(-1.5,top+2,1,3,4,2,'tongue');flame(1.5,top+2,-.5,2,6,3,'tongue');flame(-1.5,top+2,-2,2,3,2,'tongue')
  const tip=part('flame_tip','flame',[1.5,top+7.5,-.5])
  tip(1,top+7.5,-.5,1,3,2,'tongue')
 },
 topper(q){
  const {u,action:a}=q
  if(['idle','walk','run','sleep'].includes(a)){
   const n={idle:6,walk:3,run:2,sleep:2}[a],k=a==='sleep'?.3:1
   q.turn('flame',5*k*wave(u,0,n),0,6*k*wave(u,0,n*2));q.turn('flame_tip',10*k*wave(u,0,n*2),0,12*k*wave(u,0,n))
   }
  if(a==='run')q.turn('flame',14,0,0)
 },
 follow:[{bone:'flame',hz:2.2,damp:.35,limit:22,gain:.35},{bone:'flame_tip',hz:3,damp:.3,limit:26,gain:.3}],
 fall:{at:[4,-15],turn:[96,20,0]}
})
