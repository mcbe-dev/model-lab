// A hover raft with a stern fan and a chart table on deck.
import {TAU,smooth,hump,hold,drop,bounce,recoil,sides} from '../kit.mjs'
import {bob,motes,tuck} from './parts.mjs'
const {sin,cos,PI,min}=Math
const falling=['mote0','mote1','mote2']

export default {
 id:'chart_skiff',action:'survey',
 story:'A hover raft with a stern fan and a chart table on deck. It drifts along the map galleries and turns slowly to take its bearings.',
 view:{span:52,center:8,yaw:.7,pitch:.26},size:{width:1.2,height:1.2},egg:['#bf904e','#243249'],
 build({j,b}){
  b('bronze',0,7,0,14,4,20)
  b('ink',0,4.5,0,10,1,16)
  b('ivory',0,9.5,1,12,1,18)
  for(const s of sides)b('gold',s*7,10.5,0,1,1,18)
  b('ink',0,13.5,-5,10,7,6)
  b('window',0,13.5,-8.5,9,7,2)
  b('enamel',0,17.5,-5,11,1,7)
  j('lamp',0,18,-5)
  b('gold',0,19,-5,1,2,1)
  b('jade',0,20.5,-5,2,2,2)
  j('chart',0,10,4)
  b('gold',0,11,4,1,2,1)
  b('wax',0,12.5,4,7,1,5)
  b('azure',0,13.5,4,1,1,4)
  // A round guard of eight enamel segments around the stern fan.
  for(let i=0;i<8;i++){
   const a=i*PI/4
   b('enamel',8.5*sin(a),12+8.5*cos(a),12.5,7,2,2,-i*45)
  }
  b('ink',0,12,10.5,4,4,1)
  j('fan',0,12,11.2)
  b('enamel',0,12,11.2,5,5,2)
  b('gold',0,12,10,3,3,1)
  b('blade',0,16,11.2,2,7,1)
  b('blade',0,8,11.2,2,7,1)
  b('blade',4,12,11.2,7,2,1)
  b('blade',-4,12,11.2,7,2,1)
  falling.forEach((name,i)=>{
   const z=-5+i*5
   j(name,0,3,z)
   b(i===1?'star':'jade',0,3,z,2,1,2)
  })
 },
 clips:{
  idle:[2,(q,u)=>{
   q.move('heart',0,.9*bob(u))
   q.turn('heart',1.5*bob(u,.25),0,2*bob(u,.5))
   q.turn('fan',0,0,720*u)
   motes(q,u,falling,{cycles:2,fall:4})
  }],
  walk:[1,(q,u)=>{
   q.move('heart',0,.5*bob(u,0,2))
   q.turn('heart',3,0,2*bob(u))
   q.turn('fan',0,0,1080*u)
   motes(q,u,falling,{cycles:2,fall:3,drift:[0,8]})
  }],
  survey:[3,(q,u)=>{
   const turn=smooth((u-.1)/.7),lean=hump(u,.1,.8)
   q.turn('heart',2*lean,360*turn,-8*lean)
   q.move('heart',0,1.5*lean,0)
   q.turn('fan',0,0,1440*u)
   q.turn('chart',0,40*sin(TAU*u)*lean)
   q.turn('lamp',-20*lean,0,0)
   motes(q,u,falling,{cycles:3,fall:4})
  }],
  hit:(q,u)=>{
   const k=recoil(u)
   q.turn('heart',-8*k,0,14*k)
   q.turn('fan',0,0,360*u)
   q.turn('lamp',18*k)
   motes(q,u,falling,{cycles:1,fall:4})
  }
 },
 death:[2,'The fan winds down. The skiff loses its lift, drops onto its keel and lists to one side.',(p,u)=>{
  const fall=drop(u/.4),list=smooth((u-.36)/.3)
  tuck(p,falling,5)
  p.turn('heart',-6*hold(u,0,.12,.2,.36)+2*bounce(u,.44,.1),0,14*list-3*bounce(u,.72,.1))
  p.turn('fan',0,0,720*(1-(1-min(1,u/.6))**2))
  p.turn('lamp',24*list)
  p.land(fall)
 }]
}
